/**
 * Aspire1 MongoDB Client
 * Singleton Mongoose connection with graceful fallback to JSON file store.
 */
import mongoose from 'mongoose';
import { logger } from '../middleware/requestLogger';

let isConnected = false;
let initAttempted = false;

export async function getMongoClient(): Promise<typeof mongoose | null> {
  if (initAttempted) return isConnected ? mongoose : null;
  initAttempted = true;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    logger.info('[Database] MONGODB_URI not configured — using JSON file store fallback', { status: 'UNCONFIGURED' });
    return null;
  }

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      isConnected = true;
      logger.info('[Database] MongoDB connected via Mongoose', { status: 'CONNECTED' });
      return mongoose;
    } catch (err: any) {
      logger.warn(`[Database] Connection attempt ${attempt} failed: ${err?.message}`);
      if (attempt < 3) await new Promise(r => setTimeout(r, 2000));
    }
  }

  logger.error('[Database] Failed to connect after 3 attempts — using JSON file fallback', { status: 'CONNECTION_FAILED' });
  return null;
}

export function getDatabaseStatus(): { configured: boolean; connected: boolean } {
  return { configured: !!process.env.MONGODB_URI, connected: isConnected };
}

export async function disconnectDatabase(): Promise<void> {
  if (isConnected) {
    await mongoose.disconnect().catch(() => {});
    isConnected = false;
  }
}
