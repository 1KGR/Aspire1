/**
 * Aspire1 Session Manager
 * Manages opaque session tokens with configurable TTL.
 * Tokens are cryptographically random — no user data is decodable from the token.
 * Backed by the database adapter (Prisma or JSON fallback).
 */
import crypto from 'crypto';
import { SESSION } from '../config/constants';
import { logger } from '../middleware/requestLogger';
import { db } from '../db/prismaAdapter';

export interface SessionRecord {
  token: string;
  userId: string;
  provider: string;
  createdAt: string;
  expiresAt: string;
  firebaseUid?: string;
}

export interface CreateSessionOptions {
  userId: string;
  provider: string;
  firebaseUid?: string;
  rememberMe?: boolean;
}

/**
 * Generate a cryptographically secure opaque session token.
 * 48 bytes = 96 hex chars — not guessable, not decodable.
 */
function generateToken(): string {
  return crypto.randomBytes(SESSION.tokenLengthBytes).toString('hex');
}

export const sessionManager = {
  /**
   * Create a new session for an authenticated user.
   * Returns the opaque session token.
   */
  async createSession(options: CreateSessionOptions): Promise<string> {
    const token = generateToken();
    const now = new Date();
    const ttlSeconds = options.rememberMe
      ? SESSION.extendedTtlSeconds
      : SESSION.defaultTtlSeconds;
    const expiresAt = new Date(now.getTime() + ttlSeconds * 1000);

    const record: SessionRecord = {
      token,
      userId: options.userId,
      provider: options.provider,
      createdAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
      firebaseUid: options.firebaseUid,
    };

    await db.createSession(record);

    logger.info('[Session] Created', {
      userId: options.userId,
      provider: options.provider,
      expiresAt: expiresAt.toISOString(),
    });

    return token;
  },

  /**
   * Validate a session token. Returns session data or null if invalid/expired.
   */
  async getSession(token: string): Promise<SessionRecord | null> {
    if (!token || token.length !== SESSION.tokenLengthBytes * 2) return null;

    const session = await db.getSession(token);
    if (!session) return null;

    // Check expiry
    if (new Date(session.expiresAt) <= new Date()) {
      await db.deleteSession(token);
      logger.debug('[Session] Expired token rejected', { userId: session.userId });
      return null;
    }

    return session;
  },

  /**
   * Revoke a specific session token immediately.
   */
  async revokeSession(token: string): Promise<void> {
    await db.deleteSession(token);
    logger.info('[Session] Revoked single token');
  },

  /**
   * Revoke ALL sessions for a user (used on account deletion and security events).
   */
  async revokeAllUserSessions(userId: string): Promise<number> {
    const count = await db.deleteAllUserSessions(userId);
    logger.info('[Session] Revoked all user sessions', { userId, count });
    return count;
  },

  /**
   * Extend session TTL (sliding expiry on activity).
   */
  async extendSession(token: string, ttlSeconds: number = SESSION.defaultTtlSeconds): Promise<void> {
    const newExpiry = new Date(Date.now() + ttlSeconds * 1000);
    await db.updateSessionExpiry(token, newExpiry.toISOString());
  },
};
