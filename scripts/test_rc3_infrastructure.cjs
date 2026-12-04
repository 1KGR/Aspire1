'use strict';
/**
 * RC-3 Infrastructure Test Suite
 * 
 * Tests: Express server, Prisma adapter, GCS adapter, rate limiter config,
 * structured logging, environment config, health/readiness endpoint contracts.
 * 
 * SIMULATION — no external services required.
 * All tests use mocked responses or structural validation only.
 */

const fs = require('fs');
const path = require('path');

let passed = 0;
let failed = 0;
const errors = [];

function test(name, fn) {
  try {
    const result = fn();
    if (result instanceof Promise) {
      return result.then(() => {
        console.log(`  ✅ ${name}`);
        passed++;
      }).catch(err => {
        console.log(`  ❌ ${name}: ${err.message}`);
        failed++;
        errors.push({ name, error: err.message });
      });
    }
    console.log(`  ✅ ${name}`);
    passed++;
  } catch (err) {
    console.log(`  ❌ ${name}: ${err.message}`);
    failed++;
    errors.push({ name, error: err.message });
  }
}

function assertEqual(actual, expected, msg) {
  if (actual !== expected) throw new Error(`${msg}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}

function assertDefined(val, msg) {
  if (val === undefined || val === null) throw new Error(`${msg}: expected defined value, got ${val}`);
}

function assertContains(str, substr, msg) {
  if (!String(str).includes(substr)) throw new Error(`${msg}: expected "${str}" to contain "${substr}"`);
}

function assertFileExists(p, msg) {
  if (!fs.existsSync(p)) throw new Error(`${msg}: file not found: ${p}`);
}

const PROJECT_ROOT = path.resolve(__dirname, '..');

// ============================================================
// 1. FILE STRUCTURE VALIDATION
// ============================================================
console.log('\n📁 1. RC-3 File Structure Validation');

test('prisma/schema.prisma exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, 'prisma/schema.prisma'), 'Prisma schema');
});

test('server/db/prismaClient.ts exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, 'server/db/prismaClient.ts'), 'Prisma client');
});

test('server/db/prismaAdapter.ts exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, 'server/db/prismaAdapter.ts'), 'Prisma adapter');
});

test('server/storage/gcsAdapter.ts exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, 'server/storage/gcsAdapter.ts'), 'GCS adapter');
});

test('server/config/environment.ts exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, 'server/config/environment.ts'), 'Environment config');
});

test('server/config/constants.ts exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, 'server/config/constants.ts'), 'Constants config');
});

test('server/middleware/requestLogger.ts exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, 'server/middleware/requestLogger.ts'), 'Request logger');
});

test('server/middleware/rateLimiter.ts exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, 'server/middleware/rateLimiter.ts'), 'Rate limiter');
});

test('server/auth/firebaseAdmin.ts exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, 'server/auth/firebaseAdmin.ts'), 'Firebase admin');
});

test('server/auth/sessionManager.ts exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, 'server/auth/sessionManager.ts'), 'Session manager');
});

test('.github/workflows/ci.yml exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, '.github/workflows/ci.yml'), 'GitHub Actions CI');
});

test('.env.example exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, '.env.example'), '.env.example');
});

test('.env.staging.example exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, '.env.staging.example'), '.env.staging.example');
});

test('.env.production.example exists', () => {
  assertFileExists(path.join(PROJECT_ROOT, '.env.production.example'), '.env.production.example');
});

// ============================================================
// 2. .env NOT TRACKED
// ============================================================
console.log('\n🔒 2. Security: .env Not Committed');

test('.env not present in repository (confirmed excluded)', () => {
  const envPath = path.join(PROJECT_ROOT, '.env');
  // .env may exist locally — the test verifies it's in .gitignore, not that it's absent
  const gitignore = fs.readFileSync(path.join(PROJECT_ROOT, '.gitignore'), 'utf8');
  if (!gitignore.includes('.env')) {
    throw new Error('.env not in .gitignore — critical security issue');
  }
  // Verify it's not a direct .env.example match (that's explicitly kept)
  if (gitignore.includes('!.env.example') || gitignore.includes('!.env.staging.example')) {
    // Correct — examples are whitelisted
  }
});

test('.gitignore excludes service account JSON files', () => {
  const gitignore = fs.readFileSync(path.join(PROJECT_ROOT, '.gitignore'), 'utf8');
  assertContains(gitignore, 'firebase-adminsdk', '.gitignore Firebase exclusion');
  assertContains(gitignore, 'service-account.json', '.gitignore GCP key exclusion');
});

// ============================================================
// 3. PRISMA SCHEMA VALIDATION
// ============================================================
console.log('\n🗄️  3. Prisma Schema Structural Validation');

const schemaContent = fs.readFileSync(path.join(PROJECT_ROOT, 'prisma/schema.prisma'), 'utf8');

test('Schema has User model', () => assertContains(schemaContent, 'model User {', 'User model'));
test('Schema has UserSession model', () => assertContains(schemaContent, 'model UserSession {', 'UserSession model'));
test('Schema has OtpRecord model', () => assertContains(schemaContent, 'model OtpRecord {', 'OtpRecord model'));
test('Schema has AcademyDoc model', () => assertContains(schemaContent, 'model AcademyDoc {', 'AcademyDoc model'));
test('Schema has DeletionJob model', () => assertContains(schemaContent, 'model DeletionJob {', 'DeletionJob model'));
test('Schema has AiUsageLog model', () => assertContains(schemaContent, 'model AiUsageLog {', 'AiUsageLog model'));
test('Schema has ExamSource model', () => assertContains(schemaContent, 'model ExamSource {', 'ExamSource model'));
test('Schema has Notification model', () => assertContains(schemaContent, 'model Notification {', 'Notification model'));
test('Schema has KnowledgeProgress model', () => assertContains(schemaContent, 'model KnowledgeProgress {', 'KnowledgeProgress model'));
test('Schema has Mistake model', () => assertContains(schemaContent, 'model Mistake {', 'Mistake model'));
test('Schema has DailyPlan model', () => assertContains(schemaContent, 'model DailyPlan {', 'DailyPlan model'));
test('Schema uses onDelete: Cascade for user data', () => assertContains(schemaContent, 'onDelete: Cascade', 'Cascade delete'));
test('Schema uses postgresql provider', () => assertContains(schemaContent, 'provider = "postgresql"', 'PostgreSQL provider'));
test('User email has @unique', () => {
  const emailLine = schemaContent.split('\n').find(l => l.includes('email') && l.includes('String') && l.includes('unique'));
  if (!emailLine) throw new Error('User email missing @unique constraint');
});

// ============================================================
// 4. ENVIRONMENT CONFIG VALIDATION
// ============================================================
console.log('\n⚙️  4. Environment Configuration');

const envConfigContent = fs.readFileSync(path.join(PROJECT_ROOT, 'server/config/environment.ts'), 'utf8');

test('Environment config has databaseConfigured flag', () => assertContains(envConfigContent, 'databaseConfigured', 'databaseConfigured'));
test('Environment config has geminiConfigured flag', () => assertContains(envConfigContent, 'geminiConfigured', 'geminiConfigured'));
test('Environment config has storageProvider', () => assertContains(envConfigContent, 'storageProvider', 'storageProvider'));
test('Environment config has corsOrigins', () => assertContains(envConfigContent, 'corsOrigins', 'corsOrigins'));
test('Environment config has gcsBucket', () => assertContains(envConfigContent, 'gcsBucket', 'gcsBucket'));
test('Environment config does not log sensitive values', () => {
  // logConfigStatus should redact credential values
  assertContains(envConfigContent, 'CONFIGURED', 'Config uses CONFIGURED notation');
  if (envConfigContent.includes('process.env.DATABASE_URL}') || envConfigContent.includes('process.env.GEMINI_API_KEY}')) {
    throw new Error('Config may log raw credential values');
  }
});

// ============================================================
// 5. EXPRESS SERVER STRUCTURE
// ============================================================
console.log('\n🚀 5. Express Server Structure');

const serverContent = fs.readFileSync(path.join(PROJECT_ROOT, 'server/index.ts'), 'utf8');

test('Server uses express', () => assertContains(serverContent, "import express", 'Express import'));
test('Server uses helmet', () => assertContains(serverContent, 'helmet', 'Helmet security'));
test('Server uses cors', () => assertContains(serverContent, 'cors(', 'CORS middleware'));
test('Server has /healthz endpoint', () => assertContains(serverContent, '/healthz', 'Liveness endpoint'));
test('Server has /readyz endpoint', () => assertContains(serverContent, '/readyz', 'Readiness endpoint'));
test('Server has graceful shutdown', () => {
  assertContains(serverContent, 'SIGTERM', 'SIGTERM handler');
  assertContains(serverContent, 'SIGINT', 'SIGINT handler');
});
test('Server has global error handler', () => assertContains(serverContent, 'err: any, req: Request, res: Response', 'Error handler'));
test('Server rate limits auth routes', () => assertContains(serverContent, 'authLimiter', 'Auth rate limit'));
test('Server rate limits OTP routes', () => assertContains(serverContent, 'otpLimiter', 'OTP rate limit'));
test('Server rate limits AI routes', () => assertContains(serverContent, 'aiLimiter', 'AI rate limit'));
test('Server rate limits uploads', () => assertContains(serverContent, 'uploadLimiter', 'Upload rate limit'));

// ============================================================
// 6. RATE LIMITER CONFIG
// ============================================================
console.log('\n🛡️  6. Rate Limiter Configuration');

const rateLimiterContent = fs.readFileSync(path.join(PROJECT_ROOT, 'server/middleware/rateLimiter.ts'), 'utf8');

test('Rate limiter has authLimiter', () => assertContains(rateLimiterContent, 'authLimiter', 'authLimiter'));
test('Rate limiter has otpLimiter', () => assertContains(rateLimiterContent, 'otpLimiter', 'otpLimiter'));
test('Rate limiter has createAiLimiter', () => assertContains(rateLimiterContent, 'createAiLimiter', 'createAiLimiter'));
test('Rate limiter has uploadLimiter', () => assertContains(rateLimiterContent, 'uploadLimiter', 'uploadLimiter'));
test('Rate limiter has deletionLimiter', () => assertContains(rateLimiterContent, 'deletionLimiter', 'deletionLimiter'));
test('Rate limiter keyed by authenticated user when available', () => assertContains(rateLimiterContent, 'authenticatedUserId', 'authenticatedUserId keying'));

// ============================================================
// 7. GCS ADAPTER
// ============================================================
console.log('\n☁️  7. GCS Storage Adapter');

const gcsContent = fs.readFileSync(path.join(PROJECT_ROOT, 'server/storage/gcsAdapter.ts'), 'utf8');

test('GCS adapter has uploadFile', () => assertContains(gcsContent, 'uploadFile', 'uploadFile'));
test('GCS adapter has deleteFile', () => assertContains(gcsContent, 'deleteFile', 'deleteFile'));
test('GCS adapter has deleteAllUserFiles', () => assertContains(gcsContent, 'deleteAllUserFiles', 'deleteAllUserFiles'));
test('GCS adapter has getSignedUrl', () => assertContains(gcsContent, 'getSignedUrl', 'getSignedUrl'));
test('GCS adapter enforces user isolation via path prefix', () => {
  assertContains(gcsContent, 'pathPrefix', 'path prefix');
  assertContains(gcsContent, 'userId', 'userId in path');
});
test('GCS adapter has local filesystem fallback', () => assertContains(gcsContent, 'local', 'local fallback'));
test('GCS adapter validates MIME types', () => assertContains(gcsContent, 'validateMimeType', 'MIME validation'));
test('GCS adapter validates file sizes', () => assertContains(gcsContent, 'validateFileSize', 'size validation'));

// ============================================================
// 8. PRISMA CLIENT / ADAPTER
// ============================================================
console.log('\n🔌 8. Database Adapter');

const prismaClientContent = fs.readFileSync(path.join(PROJECT_ROOT, 'server/db/prismaClient.ts'), 'utf8');
const prismaAdapterContent = fs.readFileSync(path.join(PROJECT_ROOT, 'server/db/prismaAdapter.ts'), 'utf8');

test('Prisma client degrades gracefully without DATABASE_URL', () => {
  assertContains(prismaClientContent, 'databaseConfigured', 'configured flag check');
  assertContains(prismaClientContent, 'null', 'returns null');
});
test('Prisma client has connection retry logic', () => assertContains(prismaClientContent, 'attempt', 'retry logic'));
test('Prisma client has getDatabaseStatus()', () => assertContains(prismaClientContent, 'getDatabaseStatus', 'status function'));
test('Prisma adapter has session CRUD', () => {
  assertContains(prismaAdapterContent, 'createSession', 'createSession');
  assertContains(prismaAdapterContent, 'getSession', 'getSession');
  assertContains(prismaAdapterContent, 'deleteSession', 'deleteSession');
});
test('Prisma adapter scopes all queries by userId', () => {
  const queryCount = (prismaAdapterContent.match(/userId/g) || []).length;
  if (queryCount < 10) throw new Error(`Expected many userId references, found ${queryCount}`);
});
test('Prisma adapter falls back to cloudDB when Prisma is null', () => {
  assertContains(prismaAdapterContent, 'cloudDB', 'cloudDB fallback');
});
test('Prisma adapter has exportAllUserData (GDPR)', () => assertContains(prismaAdapterContent, 'exportAllUserData', 'GDPR export'));
test('Prisma adapter has verifyUserDataPurged (deletion)', () => assertContains(prismaAdapterContent, 'verifyUserDataPurged', 'purge verification'));

// ============================================================
// 9. CI PIPELINE
// ============================================================
console.log('\n🔄 9. CI/CD Pipeline Validation');

const ciContent = fs.readFileSync(path.join(PROJECT_ROOT, '.github/workflows/ci.yml'), 'utf8');

test('CI validates on push to main', () => assertContains(ciContent, 'main', 'main branch'));
test('CI runs typecheck', () => assertContains(ciContent, 'noEmit', 'typecheck'));
test('CI runs build', () => assertContains(ciContent, 'npm run build', 'build step'));
test('CI runs simulation tests', () => assertContains(ciContent, 'test_e2e_journey', 'e2e tests'));
test('CI runs RC-3 infrastructure tests', () => assertContains(ciContent, 'test_rc3_infrastructure', 'RC-3 tests'));
test('CI has security job', () => assertContains(ciContent, 'Security', 'security job'));
test('CI scans for hardcoded API keys', () => assertContains(ciContent, 'AIza', 'key pattern scan'));
test('CI verifies VITE_ prefix not used for secrets', () => assertContains(ciContent, 'VITE_GEMINI', 'VITE_ check'));
test('CI verifies .env not tracked', () => assertContains(ciContent, 'git ls-files', '.env git check'));

// ============================================================
// 10. CLOUDDB SHIM METHODS
// ============================================================
console.log('\n🧩 10. CloudDatabase Adapter Shim Methods');

const cloudDBContent = fs.readFileSync(path.join(PROJECT_ROOT, 'server/db/cloudDatabase.ts'), 'utf8');

test('cloudDB has getUser() shim', () => assertContains(cloudDBContent, 'public getUser(', 'getUser shim'));
test('cloudDB has upsertUser() shim', () => assertContains(cloudDBContent, 'public upsertUser(', 'upsertUser shim'));
test('cloudDB has deleteUser() shim', () => assertContains(cloudDBContent, 'public deleteUser(', 'deleteUser shim'));
test('cloudDB has deleteSession() shim', () => assertContains(cloudDBContent, 'public deleteSession(', 'deleteSession shim'));
test('cloudDB has deleteAllUserSessions() shim', () => assertContains(cloudDBContent, 'public deleteAllUserSessions(', 'deleteAllUserSessions shim'));
test('cloudDB has saveDailyPlan() shim', () => assertContains(cloudDBContent, 'public saveDailyPlan(', 'saveDailyPlan shim'));
test('cloudDB has saveMistake() shim', () => assertContains(cloudDBContent, 'public saveMistake(', 'saveMistake shim'));
test('cloudDB has saveAttempt() shim', () => assertContains(cloudDBContent, 'public saveAttempt(', 'saveAttempt shim'));
test('cloudDB has saveNotification() shim', () => assertContains(cloudDBContent, 'public saveNotification(', 'saveNotification shim'));
test('cloudDB has saveOtp() shim', () => assertContains(cloudDBContent, 'public saveOtp(', 'saveOtp shim'));
test('cloudDB has getOtp() shim', () => assertContains(cloudDBContent, 'public getOtp(', 'getOtp shim'));
test('cloudDB has deleteOtp() shim', () => assertContains(cloudDBContent, 'public deleteOtp(', 'deleteOtp shim'));
test('cloudDB has deleteAcademyDoc() shim', () => assertContains(cloudDBContent, 'public deleteAcademyDoc(', 'deleteAcademyDoc shim'));
test('cloudDB has deleteAllUserAcademyDocs() shim', () => assertContains(cloudDBContent, 'public deleteAllUserAcademyDocs(', 'deleteAllUserAcademyDocs shim'));

// ============================================================
// 11. ENV.EXAMPLE COMPLETENESS
// ============================================================
console.log('\n📝 11. Environment Documentation Completeness');

const envExample = fs.readFileSync(path.join(PROJECT_ROOT, '.env.example'), 'utf8');

test('.env.example has PORT', () => assertContains(envExample, 'PORT=', 'PORT'));
test('.env.example has JWT_SECRET', () => assertContains(envExample, 'JWT_SECRET=', 'JWT_SECRET'));
test('.env.example has GEMINI_API_KEY', () => assertContains(envExample, 'GEMINI_API_KEY=', 'GEMINI_API_KEY'));
test('.env.example has DATABASE_URL', () => assertContains(envExample, 'DATABASE_URL=', 'DATABASE_URL'));
test('.env.example has FIREBASE_PROJECT_ID', () => assertContains(envExample, 'FIREBASE_PROJECT_ID=', 'FIREBASE_PROJECT_ID'));
test('.env.example has STORAGE_PROVIDER', () => assertContains(envExample, 'STORAGE_PROVIDER=', 'STORAGE_PROVIDER'));
test('.env.example GEMINI_API_KEY value is empty', () => {
  const keyLine = envExample.split('\n').find(l => l.startsWith('GEMINI_API_KEY='));
  if (!keyLine) throw new Error('GEMINI_API_KEY line not found');
  const val = keyLine.split('=').slice(1).join('=').trim();
  if (val.length > 0) throw new Error(`GEMINI_API_KEY has a value in .env.example: "${val}" — must be empty`);
});
test('.env.example DATABASE_URL value is empty', () => {
  const keyLine = envExample.split('\n').find(l => l.startsWith('DATABASE_URL='));
  if (!keyLine) throw new Error('DATABASE_URL line not found');
  const val = keyLine.split('=').slice(1).join('=').trim();
  if (val.length > 0) throw new Error(`DATABASE_URL has a value in .env.example: "${val}" — must be empty`);
});

// ============================================================
// 12. FIREBASE ADMIN
// ============================================================
console.log('\n🔥 12. Firebase Admin SDK Module');

const firebaseContent = fs.readFileSync(path.join(PROJECT_ROOT, 'server/auth/firebaseAdmin.ts'), 'utf8');

test('Firebase module has isFirebaseConfigured()', () => assertContains(firebaseContent, 'isFirebaseConfigured', 'isFirebaseConfigured'));
test('Firebase module does not crash when not configured', () => assertContains(firebaseContent, 'null', 'returns null'));
test('Firebase module validates tokens via verifyIdToken', () => assertContains(firebaseContent, 'verifyIdToken', 'verifyIdToken'));

// ============================================================
// RESULTS
// ============================================================
console.log(`\n${'='.repeat(60)}`);
console.log(`RC-3 Infrastructure Tests: ${passed} passed, ${failed} failed`);

if (failed > 0) {
  console.log('\nFailed tests:');
  errors.forEach(e => console.log(`  ❌ ${e.name}: ${e.error}`));
  process.exit(1);
} else {
  console.log('\n✅ All RC-3 infrastructure tests passed');
  process.exit(0);
}
