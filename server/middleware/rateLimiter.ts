/**
 * Aspire1 Rate Limiters
 * Per-route rate limiting using express-rate-limit.
 * Returns 429 with retryAfterSeconds in response body.
 */
import rateLimit from 'express-rate-limit';
import { getConfig } from '../config/environment';
import { RATE_LIMITS } from '../config/constants';

function retryAfterHandler(_req: any, res: any) {
  res.status(429).json({
    error: 'Too many requests. Please slow down.',
    retryAfterSeconds: Math.ceil(RATE_LIMITS.general.windowMs / 1000),
    code: 'RATE_LIMIT_EXCEEDED',
  });
}

/** Authentication endpoints: 10 requests / 15 min per IP */
export const authLimiter = rateLimit({
  windowMs: RATE_LIMITS.auth.windowMs,
  max: RATE_LIMITS.auth.max,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      error: 'Too many authentication attempts. Please wait 15 minutes.',
      retryAfterSeconds: Math.ceil(RATE_LIMITS.auth.windowMs / 1000),
      code: 'AUTH_RATE_LIMIT',
    });
  },
});

/** OTP send: 3 sends / 15 min per IP (stricter — SMS cost + abuse prevention) */
export const otpLimiter = rateLimit({
  windowMs: RATE_LIMITS.otpSend.windowMs,
  max: RATE_LIMITS.otpSend.max,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      error: 'Too many OTP requests. Please wait before requesting another code.',
      retryAfterSeconds: Math.ceil(RATE_LIMITS.otpSend.windowMs / 1000),
      code: 'OTP_RATE_LIMIT',
    });
  },
});

/** AI endpoints: per-tier rate limit */
export function createAiLimiter() {
  const cfg = getConfig();
  const max =
    cfg.geminiRpmPolicy === 'paid' ? RATE_LIMITS.ai.maxPaid
    : cfg.geminiRpmPolicy === 'conservative' ? RATE_LIMITS.ai.maxConservative
    : RATE_LIMITS.ai.maxFree;

  return rateLimit({
    windowMs: RATE_LIMITS.ai.windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
      // Rate limit per authenticated user, not per IP
      return (req as any).authenticatedUserId ?? req.ip ?? 'anonymous';
    },
    handler: (_req, res) => {
      res.status(429).json({
        error: 'AI request limit reached. Using educational fallback for this request.',
        retryAfterSeconds: 60,
        code: 'AI_RATE_LIMIT',
        fallbackAvailable: true,
      });
    },
  });
}

/** Academy upload: 10 uploads / hour per user */
export const uploadLimiter = rateLimit({
  windowMs: RATE_LIMITS.upload.windowMs,
  max: RATE_LIMITS.upload.max,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => (req as any).authenticatedUserId ?? req.ip ?? 'anonymous',
  handler: (_req, res) => {
    res.status(429).json({
      error: 'Upload limit reached. Maximum 10 uploads per hour.',
      retryAfterSeconds: Math.ceil(RATE_LIMITS.upload.windowMs / 1000),
      code: 'UPLOAD_RATE_LIMIT',
    });
  },
});

/** Data export: 2 exports / hour per user */
export const exportLimiter = rateLimit({
  windowMs: RATE_LIMITS.export.windowMs,
  max: RATE_LIMITS.export.max,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => (req as any).authenticatedUserId ?? req.ip ?? 'anonymous',
  handler: (_req, res) => {
    res.status(429).json({
      error: 'Export limit reached. Maximum 2 exports per hour.',
      retryAfterSeconds: Math.ceil(RATE_LIMITS.export.windowMs / 1000),
      code: 'EXPORT_RATE_LIMIT',
    });
  },
});

/** Account deletion: 1 deletion job / hour */
export const deletionLimiter = rateLimit({
  windowMs: RATE_LIMITS.deletion.windowMs,
  max: RATE_LIMITS.deletion.max,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => (req as any).authenticatedUserId ?? req.ip ?? 'anonymous',
  handler: (_req, res) => {
    res.status(429).json({
      error: 'Deletion already in progress. Please wait before retrying.',
      retryAfterSeconds: Math.ceil(RATE_LIMITS.deletion.windowMs / 1000),
      code: 'DELETION_RATE_LIMIT',
    });
  },
});

/** General API fallback: 200 requests / minute per IP */
export const generalLimiter = rateLimit({
  windowMs: RATE_LIMITS.general.windowMs,
  max: RATE_LIMITS.general.max,
  standardHeaders: true,
  legacyHeaders: false,
  handler: retryAfterHandler,
});
