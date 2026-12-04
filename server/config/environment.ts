/**
 * Aspire1 Environment Configuration
 * Single source of truth for all environment variables across dev / staging / production.
 * Never logs secret values — only logs CONFIGURED / MISSING status.
 */

export type Environment = 'development' | 'staging' | 'production';
export type AiRpmPolicy = 'free' | 'conservative' | 'paid';
export type StorageProvider = 'local' | 'gcs' | 's3';
export type SmsProvider = 'mock' | 'firebase' | 'gupshup';

export interface AppConfig {
  // Runtime
  env: Environment;
  port: number;
  nodeEnv: string;

  // Server security
  jwtSecret: string;
  corsOrigins: string[];
  sessionTtlSeconds: number;

  // Database
  mongodbUri: string | null;
  databaseConfigured: boolean;

  // Firebase Auth
  firebaseProjectId: string | null;
  firebaseServiceAccountJson: string | null;
  firebaseConfigured: boolean;

  // Google Cloud Storage
  storageProvider: StorageProvider;
  gcsBucket: string | null;
  gcsProjectId: string | null;
  googleApplicationCredentials: string | null;
  storageConfigured: boolean;

  // Gemini AI
  geminiApiKey: string | null;
  geminiModel: string;
  geminiRpmPolicy: AiRpmPolicy;
  geminiTimeoutMs: number;
  geminiMaxRetries: number;
  geminiConfigured: boolean;

  // Groq AI (Fast Study Intelligence)
  groqApiKey: string | null;
  groqModel: string;
  groqFastModel: string;
  groqConfigured: boolean;

  // OpenAI (Study Intelligence & Reasoning)
  openaiApiKey: string | null;
  openaiModel: string;
  openaiConfigured: boolean;

  // SMS / OTP
  smsProvider: SmsProvider;
  smsApiKey: string | null;
  fcmServerKey: string | null;
  otpExpirySeconds: number;
  smsConfigured: boolean;

  // Exam Watch
  examWatchEnabled: boolean;
  examWatchIntervalMinutes: number;
}

function readEnv(key: string): string | null {
  const val = process.env[key];
  return val && val.trim() ? val.trim() : null;
}

function readEnvRequired(key: string, fallback: string): string {
  return readEnv(key) ?? fallback;
}

function buildConfig(): AppConfig {
  const nodeEnv = readEnvRequired('NODE_ENV', 'development');
  const env: Environment =
    nodeEnv === 'production' ? 'production'
    : nodeEnv === 'staging' ? 'staging'
    : 'development';

  const mongodbUri = readEnv('MONGODB_URI');
  const firebaseProjectId = readEnv('FIREBASE_PROJECT_ID');
  const firebaseServiceAccountJson = readEnv('FIREBASE_SERVICE_ACCOUNT_JSON');
  const gcsBucket = readEnv('GCS_BUCKET');
  const gcsProjectId = readEnv('GCP_PROJECT_ID');
  const googleApplicationCredentials = readEnv('GOOGLE_APPLICATION_CREDENTIALS');
  const geminiApiKey = readEnv('GEMINI_API_KEY');
  const smsApiKey = readEnv('SMS_API_KEY');
  const fcmServerKey = readEnv('FCM_SERVER_KEY');

  const storageProviderRaw = readEnv('STORAGE_PROVIDER') ?? 'local';
  const storageProvider: StorageProvider =
    storageProviderRaw === 'gcs' ? 'gcs'
    : storageProviderRaw === 's3' ? 's3'
    : 'local';

  const smsProviderRaw = readEnv('SMS_PROVIDER') ?? 'mock';
  const smsProvider: SmsProvider =
    smsProviderRaw === 'firebase' ? 'firebase'
    : smsProviderRaw === 'gupshup' ? 'gupshup'
    : 'mock';

  const rpmPolicyRaw = readEnv('AI_RPM_POLICY') ?? 'free';
  const geminiRpmPolicy: AiRpmPolicy =
    rpmPolicyRaw === 'paid' ? 'paid'
    : rpmPolicyRaw === 'conservative' ? 'conservative'
    : 'free';

  const corsOrigins =
    env === 'production'
      ? (readEnv('CORS_ORIGINS') ?? readEnv('CORS_ORIGIN') ?? 'https://aspire1.app').split(',')
      : ['http://localhost:5173', 'http://localhost:3001', 'http://127.0.0.1:5173'];

  const config: AppConfig = {
    env,
    port: parseInt(readEnvRequired('PORT', '3001'), 10),
    nodeEnv,
    jwtSecret: readEnvRequired('JWT_SECRET', 'dev-jwt-secret-change-in-production-min-32-chars'),
    corsOrigins,
    sessionTtlSeconds: parseInt(readEnvRequired('SESSION_TTL_SECONDS', '86400'), 10), // 24h default

    mongodbUri,
    databaseConfigured: !!mongodbUri,

    firebaseProjectId,
    firebaseServiceAccountJson,
    firebaseConfigured: !!(firebaseProjectId && firebaseServiceAccountJson),

    storageProvider,
    gcsBucket,
    gcsProjectId,
    googleApplicationCredentials,
    storageConfigured: storageProvider === 'local' || !!(gcsBucket && (googleApplicationCredentials || gcsProjectId)),

    geminiApiKey,
    geminiModel: readEnvRequired('GEMINI_MODEL', 'gemini-3.6-flash'),
    geminiRpmPolicy,
    geminiTimeoutMs: parseInt(readEnvRequired('AI_TIMEOUT', '15000'), 10),
    geminiMaxRetries: parseInt(readEnvRequired('AI_RETRY_POLICY', '3'), 10),
    geminiConfigured: !!geminiApiKey,

    groqApiKey: readEnv('GROQ_API_KEY'),
    groqModel: readEnvRequired('GROQ_MODEL', 'openai/gpt-oss-120b'),
    groqFastModel: readEnvRequired('GROQ_FAST_MODEL', 'qwen/qwen3.8-27b'),
    groqConfigured: !!readEnv('GROQ_API_KEY'),

    openaiApiKey: readEnv('OPENAI_API_KEY'),
    openaiModel: readEnvRequired('OPENAI_MODEL', 'gpt-4o-mini'),
    openaiConfigured: !!readEnv('OPENAI_API_KEY'),

    smsProvider,
    smsApiKey,
    fcmServerKey,
    otpExpirySeconds: parseInt(readEnvRequired('OTP_EXPIRY_SECONDS', '300'), 10),
    smsConfigured: smsProvider === 'mock' || !!(smsApiKey || fcmServerKey),

    examWatchEnabled: readEnv('EXAM_WATCH_ENABLED') !== 'false',
    examWatchIntervalMinutes: parseInt(readEnvRequired('EXAM_WATCH_INTERVAL_MINUTES', '60'), 10),
  };

  return config;
}

let _config: AppConfig | null = null;

export function getConfig(): AppConfig {
  if (!_config) {
    _config = buildConfig();
  }
  return _config;
}

/** Call once on server startup to log configuration status without exposing secret values */
export function logConfigStatus(logger: { info: (msg: string, meta?: any) => void; warn: (msg: string, meta?: any) => void }): void {
  const cfg = getConfig();

  logger.info('[Config] Aspire1 server configuration status', {
    environment: cfg.env,
    port: cfg.port,
    database: cfg.databaseConfigured ? 'CONFIGURED (MongoDB)' : 'MISSING — using JSON file fallback',
    firebase: cfg.firebaseConfigured ? 'CONFIGURED' : 'MISSING — auth uses JWT sessions',
    storage: `${cfg.storageProvider.toUpperCase()} — ${cfg.storageConfigured ? 'CONFIGURED' : 'MISSING — using local fs'}`,
    gemini: cfg.geminiConfigured ? `CONFIGURED (${cfg.geminiRpmPolicy} tier)` : 'MISSING — using educational fallbacks',
    groq: cfg.groqConfigured ? `CONFIGURED (${cfg.groqModel})` : 'MISSING — fallback to Gemini/offline',
    openai: cfg.openaiConfigured ? `CONFIGURED (${cfg.openaiModel})` : 'MISSING — optional high-reasoning provider',
    sms: `${cfg.smsProvider.toUpperCase()} — ${cfg.smsConfigured ? 'CONFIGURED' : 'mock mode'}`,
    examWatch: cfg.examWatchEnabled ? `ENABLED (every ${cfg.examWatchIntervalMinutes}min)` : 'DISABLED',
  });

  // Warn about insecure defaults in production
  if (cfg.env === 'production') {
    if (!cfg.databaseConfigured) logger.warn('[Config] CRITICAL: MONGODB_URI not set in production');
    if (!cfg.firebaseConfigured) logger.warn('[Config] WARNING: Firebase Auth not configured in production');
    if (cfg.jwtSecret.includes('dev-jwt-secret')) logger.warn('[Config] CRITICAL: JWT_SECRET is using development default in production');
    if (cfg.smsProvider === 'mock') logger.warn('[Config] WARNING: SMS provider is mock in production — OTP will not be sent');
  }
}
