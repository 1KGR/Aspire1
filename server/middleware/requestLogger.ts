/**
 * Aspire1 Structured Request Logger
 * Winston-based per-request logging with automatic secret redaction.
 * 
 * NEVER LOGS: Authorization header values, OTP codes, Gemini API key,
 * auth tokens, AI conversation content, academy document contents.
 */
import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';
import { LOG_REDACT_HEADERS, LOG_REDACT_BODY_PATHS } from '../config/constants';

// ---- Simple structured logger (no winston dep needed at runtime startup) ----
// We implement a lightweight structured logger that works without winston for
// early startup, then uses winston when available.

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  [key: string]: any;
}

function formatLog(entry: LogEntry): string {
  const isProduction = process.env.NODE_ENV === 'production';
  if (isProduction) {
    return JSON.stringify(entry);
  }
  // Colorized dev output
  const colors: Record<LogLevel, string> = {
    debug: '\x1b[37m',
    info: '\x1b[36m',
    warn: '\x1b[33m',
    error: '\x1b[31m',
  };
  const reset = '\x1b[0m';
  const color = colors[entry.level] ?? '';
  const { timestamp, level, message, ...meta } = entry;
  const metaStr = Object.keys(meta).length ? ' ' + JSON.stringify(meta) : '';
  return `${color}[${timestamp.slice(11, 23)}] [${level.toUpperCase()}] ${message}${metaStr}${reset}`;
}

export const logger = {
  log(level: LogLevel, message: string, meta: Record<string, any> = {}): void {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...meta,
    };
    const line = formatLog(entry);
    if (level === 'error') {
      console.error(line);
    } else if (level === 'warn') {
      console.warn(line);
    } else {
      console.log(line);
    }
  },
  debug(message: string, meta?: Record<string, any>): void { this.log('debug', message, meta); },
  info(message: string, meta?: Record<string, any>): void { this.log('info', message, meta); },
  warn(message: string, meta?: Record<string, any>): void { this.log('warn', message, meta); },
  error(message: string, meta?: Record<string, any>): void { this.log('error', message, meta); },
};

// ---- Request ID injection ----
declare global {
  namespace Express {
    interface Request {
      requestId: string;
      startTime: number;
      authenticatedUserId?: string;
    }
  }
}

export function requestIdMiddleware(req: Request, _res: Response, next: NextFunction): void {
  req.requestId = randomUUID();
  req.startTime = Date.now();
  next();
}

// ---- Redact sensitive headers ----
function redactHeaders(headers: Record<string, any>): Record<string, any> {
  const safe: Record<string, any> = {};
  for (const [key, value] of Object.entries(headers)) {
    safe[key] = LOG_REDACT_HEADERS.has(key.toLowerCase()) ? '[REDACTED]' : value;
  }
  return safe;
}

// ---- Determine if this request path should have body logged ----
function shouldLogBody(path: string): boolean {
  // Never log bodies for auth endpoints (contain OTP, tokens)
  if (path.startsWith('/api/auth')) return false;
  // Never log AI endpoints (contain user-private study content)
  if (path.startsWith('/api/ai')) return false;
  // Never log academy upload bodies (contain document contents)
  if (path.startsWith('/api/storage')) return false;
  return false; // Default: never log bodies — only log metadata
}

// ---- Request logging middleware ----
export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const requestId = req.requestId;

  // Log incoming request
  logger.debug('[Request] Incoming', {
    requestId,
    method: req.method,
    path: req.path,
    ip: req.ip,
    userAgent: req.get('user-agent'),
  });

  // Intercept response finish to log outcome
  const originalEnd = res.end.bind(res);
  (res as any).end = function (...args: any[]) {
    const latencyMs = Date.now() - req.startTime;
    const statusCode = res.statusCode;
    const level: LogLevel =
      statusCode >= 500 ? 'error'
      : statusCode >= 400 ? 'warn'
      : 'info';

    logger.log(level, '[Response]', {
      requestId,
      method: req.method,
      path: req.path,
      statusCode,
      latencyMs,
      userId: req.authenticatedUserId ?? undefined,
    });

    return originalEnd(...args);
  };

  next();
}
