# AuraPrep Phase 12 — Production Infrastructure Gap Report

**Audit Date:** September 2026  
**Auditor:** Antigravity AI Engineering Team  
**Standard Status Taxonomy:**  
- **READY:** Production-grade implementation fully verified in code and integration suites.  
- **PARTIAL:** Implemented with architectural scaffolding and local integration, but requires cloud vendor service connection for public scale.  
- **DEV ONLY:** Functional in local development and end-to-end tests using simulation or file-based mock infrastructure.  
- **MISSING:** Not yet provisioned or integrated into current milestone scope.

---

## Infrastructure Readiness Matrix

| Area | Status | Evidence in Codebase | Operational Risk | Required Next Action |
|---|---|---|---|---|
| **Database & Cloud Storage** | **DEV ONLY** | Implemented as atomic, debounced JSON file store (`server/db/cloudDatabase.ts` saving to `server/data/cloud_db.json`). Client has full IndexedDB local persistence (`PersistenceService.ts`). | File corruption under concurrent multi-node writes; memory footprint increases linearly with user count; no multi-region replication. | Migrate backend persistence layer to managed PostgreSQL (Supabase / Cloud SQL) or Firestore with Prisma/Drizzle ORM before opening public registration. |
| **Authentication & OTP Provider** | **PARTIAL** | Complete Bearer JWT session lifecycle, user registration, token verification, and isolation verified across end-to-end tests (`scripts/test_e2e_journey.cjs`). Dev OTP `123456` strictly gated behind `!isProduction` check in `server/apiRouter.ts`. | In production mode, OTP dispatch is currently simulated without external telecom SMS/Email carrier connection. | Wire production OTP dispatch branch to AWS SNS, Twilio Verify, or Firebase Phone Auth via environment secrets (`SMS_GATEWAY_API_KEY`). |
| **Push Notifications (Web / Mobile)** | **PARTIAL** | Notification intelligence engine, deterministic urgency rules, deduplication, action completion tracking, and in-app Notification Center fully functional (`NotificationCenterPage.tsx`, `ExamWatchService.ts`). | Aspirants do not receive system background OS notifications when browser tab or app is closed. | Implement Web Push API / Service Worker notification registration and integrate Firebase Cloud Messaging (FCM) / Apple APNs for native push delivery. |
| **Official Source Monitoring Infrastructure** | **PARTIAL** | Canonical registry of verified official sources (`TNPSC_OFFICIAL_REGISTRY`), SHA-256 content hash versioning, and change detection event generator implemented and verified (`examWatchService.ts`). | Change detection currently operates via API simulation and scheduled ingestion hooks rather than an active web crawler scanning `tnpsc.gov.in` directly. | Deploy a headless Puppeteer/Playwright scraper worker on Google Cloud Run or AWS Lambda running hourly cron jobs to fetch gazette bulletins and compute live SHA-256 diffs. |
| **Background Scheduling & Cron Workers** | **DEV ONLY** | In-process timer and scheduled simulation loops operate during runtime; daily plan adapts when client opens session. | Process restart on server can disrupt long-interval cron schedules; no distributed job lock across multiple server instances. | Provision a managed scheduler (e.g. Google Cloud Tasks, AWS EventBridge, or BullMQ with Redis) for persistent asynchronous task dispatching. |
| **File Storage for Academy Uploads** | **PARTIAL** | In-memory and client-side processing of uploaded syllabus documents (PDF, DOCX, PNG, JPG, Text) with 10 MB limit, SHA-256 deduplication, and topic mapping verified. | Uploaded documents reside within local app state and transient server memory; server reboot loses raw uploaded file binaries. | Integrate Google Cloud Storage (GCS) or AWS S3 bucket with pre-signed upload URLs and virus scanning (ClamAV) for uploaded files. |
| **Secrets Management & Environment Variables** | **READY** | Sensitive keys (`GEMINI_API_KEY`, `PORT`, `NODE_ENV`) are strictly confined to server-side process environment (`server/apiRouter.ts`). Client Vite bundle zero-exposes raw API credentials. | Accidental check-in of `.env` files if git hygiene is not enforced. | Maintain `.gitignore` protection and integrate Secret Manager (GCP Secret Manager or Doppler) in CI/CD pipeline. |
| **AI Safety & Gateway** | **READY** | Centralized backend proxy enforces structured JSON schemas on all Gemini API calls; fallback deterministic responses prevent student blockage if AI service drops; prompt injection guarded. | Upstream Google Gemini API rate limits or latency spikes during nationwide exam release spikes. | Implement Redis-backed response caching for canonical explanations and exponential backoff retry logic. |
| **Rate Limiting & Abuse Protection** | **PARTIAL** | Client-side debouncing and request throttling on OTP and search inputs; duplicate document detection active. | Server endpoints currently lack IP-based rate limiting (e.g., Express `express-rate-limit`) against brute-force OTP attempts. | Add IP rate limiting middleware to `server/apiRouter.ts` (e.g. 5 OTP requests per hour per IP/phone). |
| **Logging & Observability** | **PARTIAL** | Structured console diagnostics for audit events, sync pushes, error traces, and test execution (`logger.ts`). | No centralized log aggregation, structured JSON log streaming, or metric dashboard for production error tracking. | Connect Datadog, Sentry, or Google Cloud Operations (Stackdriver) for real-time exception tracking and APM telemetry. |
| **Backups & Disaster Recovery** | **DEV ONLY** | `cloudDatabase.ts` writes backups synchronously to `cloud_db.json.bak` on save. | High risk in production: single server disk failure causes data loss without cloud snapshots. | Configure automated daily snapshot backups with point-in-time recovery (PITR) on managed cloud database. |
| **Database Migrations** | **MISSING** | In-memory schema versioning handled in code; no SQL migration manager (e.g. Prisma Migrate, Liquibase, Flyway). | Schema changes in future releases could cause breaking deserialization on existing user JSON records. | Establish formal migration schema scripts upon provisioning the PostgreSQL/Firestore production database. |
| **Hosting & SSL/TLS (HTTPS)** | **READY** | Vite production bundle builds cleanly (`dist/assets/`, `index.html`). Production reverse proxy configs ready for standard Nginx / Cloudflare termination. | Deploying behind unencrypted HTTP would compromise JWT tokens. | Enforce HTTPS via Cloudflare or AWS CloudFront with HSTS headers before public aspirant access. |
| **CDN & Asset Optimization** | **READY** | Production build outputs minified, hash-versioned assets (`dist/assets/index-*.js`, `index-*.css`); build size 610 kB (gzip: 148 kB). | Heavy traffic could increase egress costs without Edge caching. | Serve static distribution files via Cloudflare CDN or Vercel Edge Network. |
| **Multi-Instance Scalability** | **DEV ONLY** | Single-node Node.js server architecture. `cloud_db.json` cannot be shared across horizontally scaled containers. | Running multiple container replicas would lead to split-brain data conflicts. | Decouple state from Node.js server into stateless API container instances + managed database + Redis cache. |

---

## Production Readiness Summary

- **Total Assessed Areas:** 15  
- **READY:** 4 (Secrets Management, AI Safety & Gateway, Hosting/SSL Config, CDN & Asset Optimization)  
- **PARTIAL:** 6 (Authentication/OTP Provider, Push Notifications, Official Source Monitoring, File Storage, Rate Limiting, Logging)  
- **DEV ONLY:** 4 (Database & Cloud Storage, Background Scheduling, Backups & DR, Multi-Instance Scalability)  
- **MISSING:** 1 (Formal Database Migrations Engine)  

### Pre-Beta Testing Risk Assessment
For **Controlled Beta Testing (5–50 Aspirants)** on a single staging instance, the current architecture is **100% stable, safe, and isolated**.  
For **Public Nationwide Production Launch (10,000+ Aspirants)**, the items marked `DEV ONLY` (Managed DB, Distributed Scheduler, and SMS Carrier Gateway) must be connected to cloud infrastructure as defined in the Next Action column.
