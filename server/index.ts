/**
 * Aspire1 Production Server
 * Express application with security middleware, rate limiting, structured logging,
 * health/readiness endpoints, and graceful shutdown.
 */
import fs from 'fs';
import path from 'path';

// Secure server-side environment loading (must be first)
const envPath = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envPath) && typeof (process as any).loadEnvFile === 'function') {
  try { (process as any).loadEnvFile(envPath); } catch { /* already loaded */ }
}

import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { getConfig, logConfigStatus } from './config/environment';
import { logger, requestIdMiddleware, requestLogger } from './middleware/requestLogger';
import { generalLimiter, authLimiter, otpLimiter, createAiLimiter, uploadLimiter, exportLimiter, deletionLimiter } from './middleware/rateLimiter';
import { apiRouter } from './apiRouter';
import { RoomRealtimeService } from './services/roomRealtimeService';
import { getDatabaseStatus, disconnectDatabase } from './db/mongoClient';
import { storageAdapter } from './storage/gcsAdapter';
import { isFirebaseConfigured } from './auth/firebaseAdmin';

const cfg = getConfig();
const app = express();

// ---- Security Headers ----
app.use(helmet({
  contentSecurityPolicy: cfg.env === 'production' ? undefined : false,
  crossOriginEmbedderPolicy: false,
}));

// ---- CORS ----
app.use(cors({
  origin: cfg.corsOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false,
}));

// ---- Body Parsing ----
app.use(express.json({ limit: '1mb' }));

// ---- Request ID + Structured Logging ----
app.use(requestIdMiddleware);
app.use(requestLogger);

// ---- Global Rate Limit ----
app.use(generalLimiter);

// ============================================================
// LIVENESS — always responds while process is alive
// ============================================================
app.get('/healthz', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'alive',
    service: 'Aspire1',
    uptime: Math.floor(process.uptime()),
    pid: process.pid,
  });
});

// ============================================================
// READINESS — checks all dependencies
// ============================================================
app.get('/readyz', async (_req: Request, res: Response) => {
  const dbStatus = getDatabaseStatus();
  const storageStatus = storageAdapter.getStorageStatus();

  const isProd = cfg.env === 'production' || process.env.NODE_ENV === 'production';

  const checks = {
    db: dbStatus.configured
      ? (dbStatus.connected ? 'ok' : 'error')
      : (isProd ? 'missing_required' : 'unconfigured'),
    auth: isFirebaseConfigured() ? 'ok' : 'unconfigured',
    storage: storageStatus.configured ? 'ok' : (isProd && cfg.storageProvider === 'gcs' ? 'missing_required' : 'unconfigured'),
    ai: cfg.geminiConfigured ? 'ok' : 'unconfigured',
  };

  const criticalFailed =
    checks.db === 'error' ||
    checks.db === 'missing_required' ||
    (isProd && !dbStatus.configured);
  const ready = !criticalFailed;

  res.status(ready ? 200 : 503).json({
    ready,
    environment: cfg.env,
    checks,
    // Never expose: DATABASE_URL, credentials, keys
  });
});

// ============================================================
// API ROUTES with per-route rate limiting
// ============================================================

// Auth routes — stricter limits
app.use('/api/auth/phone/send-otp', otpLimiter);
app.use('/api/auth', authLimiter);

// AI routes — per-tier limits
const aiLimiter = createAiLimiter();
app.use('/api/ai', aiLimiter);

// Academy upload limit
app.use('/api/storage/upload', uploadLimiter);

// Data export limit
app.use('/api/user/export', exportLimiter);

// Account deletion limit
app.use('/api/user/delete', deletionLimiter);

// Real-time Study Room SSE Presence Stream
app.get('/api/community/rooms/:id/stream', (req: Request, res: Response) => {
  RoomRealtimeService.handleSseConnection(req, res, req.params.id);
});

// Mount all API routes
app.use('/api', apiRouter);

// ---- Serve Production Static Frontend Bundle (SPA) ----
const distPath = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api') || req.path === '/healthz' || req.path === '/readyz') {
      return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

// ---- 404 handler ----
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

// ---- Global error handler ----
app.use((err: any, req: Request, res: Response, _next: NextFunction) => {
  logger.error('[Server] Unhandled error', {
    requestId: req.requestId,
    path: req.path,
    error: err?.message ?? String(err),
    stack: cfg.env === 'development' ? err?.stack : undefined,
  });
  res.status(500).json({
    error: 'Internal server error',
    requestId: req.requestId,
  });
});

// ============================================================
// STARTUP
// ============================================================
const PORT = cfg.port;

const server = app.listen(PORT, async () => {
  logConfigStatus(logger);
  logger.info('[Aspire1] Server started', {
    port: PORT,
    environment: cfg.env,
    pid: process.pid,
  });
});

// ---- Graceful Shutdown ----
async function gracefulShutdown(signal: string): Promise<void> {
  logger.info(`[Aspire1] ${signal} received — starting graceful shutdown`);
  server.close(async () => {
    await disconnectDatabase();
    logger.info('[Aspire1] Server closed cleanly');
    process.exit(0);
  });
  // Force shutdown after 10 seconds
  setTimeout(() => {
    logger.warn('[Aspire1] Forced shutdown after timeout');
    process.exit(1);
  }, 10000);
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
