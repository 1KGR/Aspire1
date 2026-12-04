# Aspire1 Security Architecture & Vulnerability Disclosure

This document describes the security policies, tenant isolation rules, authentication contracts, and cryptographic standards enforced across Aspire1.

---

## 1. Security Architecture Principles

### A. Server-Derived Identity
- **Contract**: The server exclusively derives user identity (`userId`, `role`, `tenantId`) from the validated cryptographic Bearer token.
- **Rule**: Client-supplied `userId`, `profileId`, or `accountId` parameters in request bodies or query strings are treated as **untrusted input**.
- **Enforcement**:
  - `server/apiRouter.ts`: All mutations and queries operate against `auth.userId`.
  - Forged IDs sent in `/api/sync/push` or `/api/sync/pull` are overwritten by `auth.userId` or rejected with `403 Forbidden`.

### B. Development OTP Prohibition in Production
- **Contract**: The development convenience OTP `123456` is strictly disabled in production environments.
- **Enforcement**:
  - In `server/apiRouter.ts`, whenever `isProduction` is active, any attempt to verify with `123456` immediately returns `401 Unauthorized`.
  - Automated test in `scripts/test_rc2_production_backend.cjs` (Test 5.2) verifies this rejection.
  - Real 6-digit random verification codes with 5-minute expirations and a 5-attempt rate limit are enforced via `CloudDatabase.verifyProductionOtp`.

### C. Zero Client Secret Exposure (Gemini & Credentials)
- **Contract**: API keys, database URLs, and cryptographic secrets exist strictly server-side.
- **Enforcement**:
  - Secrets are loaded from `.env` via native Node.js `process.loadEnvFile()`.
  - Vite client bundles are verified to contain zero references to `GEMINI_API_KEY` or raw API credentials.
  - API responses from `/api/health` and `/api/ai/health` report configuration status (`configured: true`) and model metadata, but **never** return or log the API key.

### D. Multi-Tenant Storage & Document Isolation
- **Contract**: Academy portion documents and notes uploaded by User A are strictly inaccessible to User B.
- **Enforcement**:
  - `GET /api/storage/document/:id` performs strict ownership validation against `auth.userId`.
  - If a document exists in another user's storage partition, the server returns `403 Forbidden: Cross-user access prohibited`.
  - Unauthenticated requests return `401 Unauthorized`.

### E. Authenticated 6-Stage Idempotent Deletion Workflow
- **Contract**: Account deletion is not assumed to be a single atomic transaction. It operates as a multi-stage, recoverable workflow:
  $$\text{AUTHENTICATED USER} \rightarrow \text{CREATE DELETION JOB} \rightarrow \text{DELETE DB RECORDS} \rightarrow \text{DELETE STORAGE FILES} \rightarrow \text{DELETE AUTH RECORD} \rightarrow \text{VERIFY NO RESIDUAL RESOURCES} \rightarrow \text{MARK COMPLETED}$$
- **Safety**:
  - If any stage fails, the server records the failed stage, never falsely reports success, and enables safe retry.
  - Step 5 explicitly verifies that 0 records remain across all production collections (`users`, `preferences`, `exam_targets`, `progress`, `daily_plans`, `mistakes`, `attempts`, `mock_attempts`, `cards`, `academy_docs`, `notifications`, `sessions`).
  - Active sessions are immediately invalidated and revoked.

---

## 2. Reporting a Vulnerability

If you discover a potential security issue within Aspire1:
1. Please do **NOT** open a public GitHub issue.
2. Email details to `security@aspire1.app` (or contact the repository maintainers directly).
3. Include reproduction steps, environment details, and expected vs actual behavior.
