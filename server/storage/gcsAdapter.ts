/**
 * Aspire1 Object Storage Adapter
 * Routes file operations to Google Cloud Storage (GCS) or local filesystem.
 * Activated by STORAGE_PROVIDER=gcs environment variable.
 * 
 * Path convention: tenants/{userId}/academy/{fileId}
 * Bucket: NEVER publicly accessible — all access via signed URLs.
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { getConfig } from '../config/environment';
import { FILE_CONSTRAINTS } from '../config/constants';
import { logger } from '../middleware/requestLogger';

export interface UploadResult {
  fileId: string;
  storagePath: string;
  provider: 'gcs' | 'local';
  sizeBytes: number;
  mimeType: string;
  uploadedAt: string;
}

export interface StorageDeleteResult {
  deleted: boolean;
  fileId: string;
  filesRemoved: number;
}

// ---- GCS Client (lazy-loaded) ----
let gcsStorage: any | null = null;
let gcsInitAttempted = false;

function getGcsClient(): any | null {
  if (gcsInitAttempted) return gcsStorage;
  gcsInitAttempted = true;

  const cfg = getConfig();
  if (cfg.storageProvider !== 'gcs') return null;
  if (!cfg.gcsBucket) {
    logger.warn('[Storage] GCS_BUCKET not configured — falling back to local storage');
    return null;
  }

  try {
    const { Storage } = require('@google-cloud/storage');
    const options: any = {};
    if (cfg.gcsProjectId) options.projectId = cfg.gcsProjectId;
    if (cfg.googleApplicationCredentials) {
      options.keyFilename = cfg.googleApplicationCredentials;
    }
    gcsStorage = new Storage(options);
    logger.info('[Storage] GCS client initialized', {
      bucket: cfg.gcsBucket,
      project: cfg.gcsProjectId ?? 'default',
    });
    return gcsStorage;
  } catch (err: any) {
    logger.error('[Storage] GCS initialization failed', { error: err?.message ?? String(err) });
    return null;
  }
}

function getStoragePath(userId: string, fileId: string): string {
  return `${FILE_CONSTRAINTS.pathPrefix}/${userId}/academy/${fileId}`;
}

function getLocalPath(userId: string, fileId: string): string {
  return path.resolve(process.cwd(), 'server', 'storage', 'uploads', userId, fileId);
}

// ---- MIME Validation ----
export function validateMimeType(mimeType: string): boolean {
  return FILE_CONSTRAINTS.allowedMimeTypes.has(mimeType as any);
}

export function validateFileSize(sizeBytes: number): boolean {
  return sizeBytes <= FILE_CONSTRAINTS.maxSizeBytes;
}

// ---- Storage Adapter ----
export const storageAdapter = {
  /**
   * Upload a file to storage.
   * Path: tenants/{userId}/academy/{fileId}
   * User isolation enforced by path prefix.
   */
  async uploadFile(
    userId: string,
    fileId: string,
    buffer: Buffer,
    mimeType: string
  ): Promise<UploadResult> {
    const cfg = getConfig();
    const gcs = getGcsClient();
    const storagePath = getStoragePath(userId, fileId);

    if (gcs && cfg.gcsBucket) {
      // GCS upload
      const bucket = gcs.bucket(cfg.gcsBucket);
      const file = bucket.file(storagePath);

      await file.save(buffer, {
        metadata: {
          contentType: mimeType,
          metadata: {
            userId,
            fileId,
            uploadedAt: new Date().toISOString(),
          },
        },
        resumable: false,
      });

      logger.info('[Storage] File uploaded to GCS', {
        userId,
        fileId,
        sizeBytes: buffer.length,
        path: storagePath,
      });

      return {
        fileId,
        storagePath,
        provider: 'gcs',
        sizeBytes: buffer.length,
        mimeType,
        uploadedAt: new Date().toISOString(),
      };
    }

    if (cfg.storageProvider === 'gcs' && (!gcs || !cfg.gcsBucket)) {
      if (cfg.env === 'production' || process.env.NODE_ENV === 'production') {
        throw new Error(
          '[Storage Error] GCS storage is required in production (STORAGE_PROVIDER=gcs), but GCS bucket/credentials are unconfigured. Local fallback is forbidden in production.'
        );
      }
    }

    // Local filesystem fallback
    const localPath = getLocalPath(userId, fileId);
    const dir = path.dirname(localPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(localPath, buffer);

    logger.info('[Storage] File saved to local filesystem', {
      userId,
      fileId,
      sizeBytes: buffer.length,
      path: localPath,
    });

    return {
      fileId,
      storagePath: localPath,
      provider: 'local',
      sizeBytes: buffer.length,
      mimeType,
      uploadedAt: new Date().toISOString(),
    };
  },

  /**
   * Delete a single file for a user.
   * Enforces user isolation — path always scoped to userId.
   */
  async deleteFile(userId: string, fileId: string): Promise<StorageDeleteResult> {
    const cfg = getConfig();
    const gcs = getGcsClient();
    const storagePath = getStoragePath(userId, fileId);

    if (gcs && cfg.gcsBucket) {
      try {
        await gcs.bucket(cfg.gcsBucket).file(storagePath).delete();
        logger.info('[Storage] Deleted GCS file', { userId, fileId });
        return { deleted: true, fileId, filesRemoved: 1 };
      } catch (err: any) {
        if (err?.code === 404) {
          return { deleted: false, fileId, filesRemoved: 0 };
        }
        throw err;
      }
    }

    // Local fallback
    const localPath = getLocalPath(userId, fileId);
    if (fs.existsSync(localPath)) {
      fs.unlinkSync(localPath);
      return { deleted: true, fileId, filesRemoved: 1 };
    }
    return { deleted: false, fileId, filesRemoved: 0 };
  },

  /**
   * Delete ALL files for a user (called during account deletion).
   * Lists all objects under tenants/{userId}/ and deletes them.
   */
  async deleteAllUserFiles(userId: string): Promise<StorageDeleteResult> {
    const cfg = getConfig();
    const gcs = getGcsClient();
    const prefix = `${FILE_CONSTRAINTS.pathPrefix}/${userId}/`;

    if (gcs && cfg.gcsBucket) {
      const bucket = gcs.bucket(cfg.gcsBucket);
      const [files] = await bucket.getFiles({ prefix });
      const count = files.length;

      if (count > 0) {
        await Promise.all(files.map((f: any) => f.delete().catch(() => {})));
        logger.info('[Storage] Deleted all GCS files for user', { userId, count });
      }

      return { deleted: count > 0, fileId: '*', filesRemoved: count };
    }

    // Local fallback
    const userDir = path.resolve(process.cwd(), 'server', 'storage', 'uploads', userId);
    if (fs.existsSync(userDir)) {
      const files = fs.readdirSync(userDir);
      fs.rmSync(userDir, { recursive: true, force: true });
      return { deleted: true, fileId: '*', filesRemoved: files.length };
    }

    return { deleted: false, fileId: '*', filesRemoved: 0 };
  },

  /**
   * Generate a time-limited signed URL for private file access.
   * GCS only — local fallback returns a placeholder.
   */
  async getSignedUrl(userId: string, fileId: string, expirySeconds: number = 3600): Promise<string | null> {
    const cfg = getConfig();
    const gcs = getGcsClient();
    const storagePath = getStoragePath(userId, fileId);

    if (gcs && cfg.gcsBucket) {
      try {
        const [url] = await gcs.bucket(cfg.gcsBucket).file(storagePath).getSignedUrl({
          version: 'v4',
          action: 'read',
          expires: Date.now() + expirySeconds * 1000,
        });
        return url;
      } catch (err: any) {
        logger.warn('[Storage] Signed URL generation failed', {
          userId,
          fileId,
          error: err?.message ?? String(err),
        });
        return null;
      }
    }

    // Local: direct path (dev only)
    const localPath = getLocalPath(userId, fileId);
    return fs.existsSync(localPath) ? `file://${localPath}` : null;
  },

  getStorageStatus(): { provider: string; configured: boolean } {
    const cfg = getConfig();
    const gcs = getGcsClient();
    return {
      provider: cfg.storageProvider,
      configured: cfg.storageProvider === 'local' || (!!gcs && !!cfg.gcsBucket),
    };
  },
};
