# ASPIRE1 — RC-2 ARCHITECTURE AUDIT: CURRENT vs TARGET

**Document Version:** 1.0.0  
**Phase:** RC-2 Real Product Infrastructure & Production Backend  
**Audit Date:** September 18, 2026  
**Status:** Architecture Audit Complete (Pre-Implementation Baseline)

---

## 1. Executive Assessment

Aspire1 has completed RC-1 acceptance with a fully functional frontend user experience, 67/67 automated tests passing, and a hardened simulation backend. In RC-2, the objective is to transition from **development/mock infrastructure** to **production-grade cloud services** while preserving the existing Aspire1 domain models, user experience, and 100% test pass rate.

The target architecture establishes a clean, decoupled server boundary:
$$\text{Real User} \rightarrow \text{Authenticated Identity (Firebase/JWT)} \rightarrow \text{Server Authorization} \rightarrow \text{Managed Database (Firestore/Cloud DB)} \rightarrow \text{Knowledge Graph} \rightarrow \text{Preparation Engine} \rightarrow \text{Gemini Services} \rightarrow \text{Exam Watch} \rightarrow \text{Secure Object Storage (GCS)} \rightarrow \text{Notifications} \rightarrow \text{Privacy Analytics}$$

---

## 2. Component-by-Component Audit: CURRENT vs TARGET

| # | Architecture Domain | Current Implementation (RC-1) | Target Production Architecture (RC-2) | Transition Strategy & Security Boundary |
| :- | :--- | :--- | :--- | :--- |
| **1** | **Authentication & Identity** | Custom mock token in `server/apiRouter.ts`. Dev OTP `123456` or arbitrary 6-digit code. Client mock Google token `usr_google_*`. Session stored in `localStorage`. | Production Identity Provider (Firebase Auth / Production Auth Server). Real Google OAuth 2.0 with cryptographic verification. Real SMS gateway (Twilio / Firebase Phone Auth). Strictly zero dev OTP in production. | Server derives canonical identity exclusively from cryptographically verified Bearer tokens (`req.headers.authorization`). Client-supplied user IDs in request bodies or URLs are never trusted. |
| **2** | **Session Lifecycle** | 32-byte hex tokens stored in `cloud_db.json` `sessions` table. Client checks token existence; re-authenticates on expiry. | Signed JSON Web Tokens (JWT) / Firebase ID tokens with timestamped expiry, refresh token rotation, and server-side revocation on logout or account deletion. | Stateless token validation on each protected route with instant 401 Unauthorized rejection on tampering or expiration. |
| **3** | **Client Local Storage** | IndexedDB via `src/services/database.ts` (`auraDB`) with 11 object stores. Client operates offline, queuing mutations in `sync_queue`. | Retained as high-performance offline-first local cache. Enhanced with deterministic conflict resolution (server timestamp supremacy). | Local IndexedDB acts as cache and queue; cloud database remains canonical source of truth. |
| **4** | **Cloud Synchronization** | Periodic or explicit batch sync via `/api/sync/push` and `/api/sync/pull`. Server writes entities into `cloudDatabase.ts`. | Server-authoritative sync engine with incremental updates (`updatedAfter`), conflict resolution, and idempotent batch processing. | Client pushes pending offline mutations; server validates user ownership and merges without overwriting newer cloud state. |
| **5** | **Database Storage** | Single file JSON store (`server/data/cloud_db.json`) loaded into memory on server start, synchronously persisted with `fs.writeFileSync`. | Managed production database (Firebase Firestore / Cloud Datastore) with dedicated collections per entity: `users`, `profiles`, `exam_targets`, `plans`, `tasks`, `mistakes`, `attempts`, `mock_results`, `academy_docs`, `sources`, `changes`, `notifications`. | Multi-collection design with indexing, atomic transactions, and sub-collection isolation per user ID to guarantee sub-millisecond query performance. |
| **6** | **API Routing & Middleware** | Native Node.js `http.createServer` with URL string matching in `server/apiRouter.ts`. | Robust modular API router with middleware: CORS, helmet security headers, rate limiting (DDoS protection), payload size caps (10MB uploads / 1MB JSON), and central error handler. | All routes under `/api/*` enforce structured JSON responses with standard HTTP status codes (200, 400, 401, 403, 404, 500) and zero stack trace leakage. |
| **7** | **AI Services (Gemini)** | `server/geminiServerService.ts` calling `@google/genai` with `gemini-2.5-flash` using `GEMINI_API_KEY`. Knowledge graph grounding via `aiContextPipeline.ts`. | Hardened server-side AI boundary with rate limiting, prompt sanitization, structured output JSON schema validation, and pedagogical fallback cache. | Strictly zero client-side API keys. Gemini is explicitly bounded as an explainer/tutor, never as the authoritative source for official exam dates or PYQs. |
| **8** | **Academy Upload & Storage** | Simulated upload in `/api/storage/upload`. File metadata and extracted text stored in `cloud_db.json`. Base64 in-memory handling. | Production Cloud Object Storage (Google Cloud Storage / Firebase Storage). Authenticated uploads with size limits (10MB), MIME enforcement, and secure private paths (`tenants/{userId}/academy/{fileId}`). | Storage access via signed, time-limited URLs. Strict tenant isolation (User B cannot download User A's uploaded portion document). |
| **9** | **Academy Processing Pipeline** | Direct transition from upload to `MAPPED` with hardcoded Unit 5 topic mappings. | Explicit 8-stage processing pipeline: `UPLOADED` $\rightarrow$ `PROCESSING` $\rightarrow$ `EXTRACTED` $\rightarrow$ `NORMALIZED` $\rightarrow$ `MAPPING` $\rightarrow$ `MAPPED` (or `PARTIAL_MAPPING` / `FAILED`). | Truthful UI state reporting. System never claims full mapping if processing is incomplete or unaligned. |
| **10** | **Exam Watch Architecture** | In-memory source registry, manual change simulation via `/api/exam-watch/simulate-change`, and content hash tracking. | Automated scheduled source monitoring pipeline with scheduled fetchers, HTML/PDF content hash delta checks, and immutable version audit trails. | Changes classified into deterministic urgency windows (0–3 days = CRITICAL). Users receive contextual "What Changed" comparison alerts. |
| **11** | **Notification Engine** | In-app notification array in `cloud_db.json` with read/action endpoints. | Unified notification architecture: In-App Notification Center + Android Push Notification integration (Firebase Cloud Messaging - FCM). | Deduplication, quiet hours enforcement, fatigue controls, and user channel preferences (timelines, admit cards, results, daily habit). |
| **12** | **Preparation Engine & Plan** | Client service `preparationEngineService.ts` calculates tasks, 30m–5h compression, and guilt-free missed-day recalculation. Error loop now connects to plan. | Deterministic server-backed preparation engine with versioned plan snapshots surviving reloads, logout/login, and device changes. | Complete operational loop: $\text{Learn} \rightarrow \text{Practice} \rightarrow \text{Mistake} \rightarrow \text{Diagnosis} \rightarrow \text{Retest} \rightarrow \text{Revision Scheduling}$ enforced consistently. |
| **13** | **Analytics & Instrumentation** | `betaAnalyticsService.ts` posting sanitized event batches to `/api/beta/events`. Scrubbing of passwords, OTPs, and tokens. | Enterprise privacy-safe product analytics pipeline. Aggregated funnel metrics, performance latency tracking, and zero capture of private notes. | PII scrubbing verified by automated tests. Strictly no private AI conversation content sent to analytics. |
| **14** | **Data Governance & GDPR** | Endpoints `/api/user/export-data` and `/api/user/delete-account` in `apiRouter.ts`. | Cryptographically verified user data export (JSON archive) and true cascade account purge removing auth, profile, plans, mistakes, files, and preferences. | Verified tenant isolation: User A export never contains User B data. Account purge permanently deletes all cloud records and invalidates bearer tokens. |
| **15** | **Test Infrastructure** | 5 custom Node.js test scripts totaling 67 passing automated tests. | 67 existing tests preserved + New comprehensive RC-2 production backend test suite (`test_rc2_production_backend.cjs`). | Validates real token extraction, 403 cross-tenant isolation, MIME/size rejection, account deletion cascades, and production environment gating. |

---

## 3. Production Environment & Secrets Policy

1. **Environment Separation:**
   - `development`: Local Node.js server, mock OTP enabled, local testing fixtures.
   - `staging`: Deployed staging server, real token validation, sandbox database/storage, real Gemini API integration.
   - `production`: Deployed production cluster, production SMS gateway, production Firestore/Cloud Storage, strict rate limits, production Gemini key.
2. **Secrets Hygiene:**
   - Zero API keys in client JavaScript bundles (verified by inspecting Vite build output).
   - Server environment variables (`GEMINI_API_KEY`, `FIREBASE_SERVICE_ACCOUNT`, `JWT_SECRET`, `STORAGE_BUCKET`) loaded securely from `.env.local` or environment runtime.
   - `.env.example` provides sanitized templates with zero live credentials committed to source control.

---

## 4. Next Steps for RC-2 Implementation

Following this audit, the implementation proceeds systematically without altering the user-facing presentation layer:
1. **Server Architecture Hardening:** Modularize `server/apiRouter.ts` and `server/db/cloudDatabase.ts` into clean production data services supporting managed collection architectures.
2. **Strict Production Token Derivation:** Enforce server-side token identity resolution across all `/api/user/*`, `/api/sync/*`, and `/api/storage/*` routes.
3. **Academy Multi-Stage Processing Pipeline:** Implement the explicit 8-stage state machine with honest mapping feedback.
4. **Tenant Isolation & Security Suite:** Construct automated security tests proving cross-tenant access is rejected with HTTP 403/401.
5. **Full Test Suite Execution:** Verify 67/67 existing tests pass + new RC-2 production infrastructure tests pass.
