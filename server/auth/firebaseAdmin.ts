/**
 * Aspire1 Firebase Admin SDK Integration
 * Server-side token validation for Google Sign-In and Phone OTP.
 * Gracefully degrades to JWT-session mode when credentials are not configured.
 */
import { getConfig } from '../config/environment';
import { logger } from '../middleware/requestLogger';

export interface FirebaseTokenPayload {
  uid: string;
  email?: string;
  phone?: string;
  provider: 'google.com' | 'phone' | 'password' | 'unknown';
  emailVerified: boolean;
}

type FirebaseAdminApp = any;
let firebaseApp: FirebaseAdminApp | null = null;
let initAttempted = false;

function initFirebaseAdmin(): FirebaseAdminApp | null {
  if (initAttempted) return firebaseApp;
  initAttempted = true;

  const cfg = getConfig();
  if (!cfg.firebaseConfigured) {
    logger.info('[FirebaseAdmin] Not configured — auth uses JWT sessions', {
      status: 'UNCONFIGURED',
    });
    return null;
  }

  try {
    // Dynamic import to avoid hard crash when firebase-admin is not installed
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const admin = require('firebase-admin');

    if (admin.apps.length > 0) {
      firebaseApp = admin.apps[0];
      return firebaseApp;
    }

    let credential: any;
    if (cfg.firebaseServiceAccountJson) {
      const serviceAccount = JSON.parse(cfg.firebaseServiceAccountJson);
      credential = admin.credential.cert(serviceAccount);
    } else {
      credential = admin.credential.applicationDefault();
    }

    firebaseApp = admin.initializeApp({
      credential,
      projectId: cfg.firebaseProjectId!,
    });

    logger.info('[FirebaseAdmin] Initialized successfully', {
      projectId: cfg.firebaseProjectId,
      status: 'CONFIGURED',
    });

    return firebaseApp;
  } catch (err: any) {
    logger.error('[FirebaseAdmin] Initialization failed', {
      error: err?.message ?? String(err),
      status: 'ERROR',
    });
    return null;
  }
}

/**
 * Verify a Firebase ID token from a client.
 * Returns structured payload on success, null on failure.
 * Never throws — all errors are caught and logged.
 */
export async function verifyFirebaseToken(idToken: string): Promise<FirebaseTokenPayload | null> {
  const app = initFirebaseAdmin();
  if (!app) return null;

  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const admin = require('firebase-admin');
    const decoded = await admin.auth(app).verifyIdToken(idToken);

    const provider = decoded.firebase?.sign_in_provider ?? 'unknown';
    return {
      uid: decoded.uid,
      email: decoded.email,
      phone: decoded.phone_number,
      provider: provider as FirebaseTokenPayload['provider'],
      emailVerified: decoded.email_verified ?? false,
    };
  } catch (err: any) {
    logger.warn('[FirebaseAdmin] Token verification failed', {
      error: err?.code ?? err?.message ?? 'unknown',
    });
    return null;
  }
}

/**
 * Revoke all Firebase refresh tokens for a user (called during account deletion).
 * This invalidates all active Firebase sessions across all devices.
 */
export async function revokeFirebaseTokens(uid: string): Promise<boolean> {
  const app = initFirebaseAdmin();
  if (!app) return false;

  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const admin = require('firebase-admin');
    await admin.auth(app).revokeRefreshTokens(uid);
    logger.info('[FirebaseAdmin] Revoked all tokens for user', { uid });
    return true;
  } catch (err: any) {
    logger.error('[FirebaseAdmin] Token revocation failed', {
      uid,
      error: err?.message ?? String(err),
    });
    return false;
  }
}

/**
 * Delete a Firebase Auth user record (final step of account deletion).
 */
export async function deleteFirebaseUser(uid: string): Promise<boolean> {
  const app = initFirebaseAdmin();
  if (!app) return false;

  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const admin = require('firebase-admin');
    await admin.auth(app).deleteUser(uid);
    logger.info('[FirebaseAdmin] Deleted Firebase Auth user', { uid });
    return true;
  } catch (err: any) {
    logger.error('[FirebaseAdmin] User deletion failed', {
      uid,
      error: err?.message ?? String(err),
    });
    return false;
  }
}

export function isFirebaseConfigured(): boolean {
  const app = initFirebaseAdmin();
  return app !== null;
}
