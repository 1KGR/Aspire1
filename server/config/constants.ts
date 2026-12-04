/**
 * Aspire1 Server Constants
 * Rate limits, file constraints, and fixed values.
 * These are not environment-specific — they define system behaviour contracts.
 */

export const RATE_LIMITS = {
  /** Authentication endpoints: login, OTP send, OTP verify */
  auth: {
    windowMs: 15 * 60 * 1000,  // 15 minutes
    max: 10,                    // 10 requests per window per IP
  },
  /** OTP send specifically: stricter to prevent SMS abuse */
  otpSend: {
    windowMs: 15 * 60 * 1000,  // 15 minutes
    max: 3,                     // 3 OTP sends per window per IP
  },
  /** AI-powered endpoints: lesson, practice, coach, explanation, diagnosis */
  ai: {
    windowMs: 60 * 1000,        // 1 minute
    maxFree: 20,                 // 20 req/min on free tier (matches Gemini free quota)
    maxPaid: 100,                // 100 req/min on paid tier
    maxConservative: 10,         // 10 req/min for conservative cost control
  },
  /** Academy document uploads */
  upload: {
    windowMs: 60 * 60 * 1000,   // 1 hour
    max: 10,                     // 10 uploads per hour per user
  },
  /** Full data export */
  export: {
    windowMs: 60 * 60 * 1000,   // 1 hour
    max: 2,                      // 2 exports per hour per user
  },
  /** Account deletion: one attempt per hour — idempotent if retried */
  deletion: {
    windowMs: 60 * 60 * 1000,   // 1 hour
    max: 1,                      // 1 deletion job per hour
  },
  /** General API fallback */
  general: {
    windowMs: 60 * 1000,        // 1 minute
    max: 200,                   // 200 general requests per minute per IP
  },
} as const;

export const FILE_CONSTRAINTS = {
  maxSizeBytes: 10 * 1024 * 1024,  // 10 MB
  allowedMimeTypes: new Set([
    'application/pdf',
    'text/plain',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ]),
  pathPrefix: 'tenants',  // tenants/{userId}/academy/{fileId}
} as const;

export const SESSION = {
  tokenLengthBytes: 48,
  defaultTtlSeconds: 24 * 60 * 60,       // 24 hours
  extendedTtlSeconds: 7 * 24 * 60 * 60,  // 7 days ("remember me")
} as const;

export const OTP = {
  devCode: '123456',
  lengthDigits: 6,
  maxAttempts: 5,
} as const;

export const AI_CACHE = {
  maxEntries: 100,
  ttlMs: 60 * 60 * 1000,  // 1 hour
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  PAYLOAD_TOO_LARGE: 413,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

export const LOG_REDACT_HEADERS = new Set([
  'authorization',
  'x-api-key',
  'cookie',
  'set-cookie',
]);

export const LOG_REDACT_BODY_PATHS = new Set([
  'password',
  'otp',
  'token',
  'apiKey',
  'secret',
  'accessToken',
  'refreshToken',
]);

export const DELETION_STAGES = [
  'CREATED',
  'DB_DELETED',
  'STORAGE_DELETED',
  'AUTH_DELETED',
  'VERIFIED',
  'COMPLETED',
] as const;

export type DeletionStage = typeof DELETION_STAGES[number] | 'FAILED';
