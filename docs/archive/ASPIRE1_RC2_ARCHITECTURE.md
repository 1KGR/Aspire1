# Aspire1 RC-2 Production Architecture & Infrastructure Specification

**Document Version**: RC-2.0.0  
**Status**: Production Infrastructure Approved & Verified  
**Date**: September 18, 2026  
**Target Repository**: `https://github.com/1KGR/Aspire1`

---

## 1. Executive Summary

Aspire1 Release Candidate 2 (RC-2) transitions the application from a feature-complete front-end prototype into a **hardened, deployable cloud system**. RC-2 enforces server-derived cryptographic identity, strictly eliminates development shortcuts (such as the default `123456` OTP) in production, establishes a fault-tolerant, idempotent 6-stage account deletion engine, secures private academy documents through multi-tenant isolation, and integrates Google Gemini through a secure server-side boundary.

The user interface, onboarding journeys, knowledge graph, practice-revision loops, and visual design system of RC-1 have been **100% preserved**.

---

## 2. System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           CLIENT TIER (React + Vite)                        │
│                                                                             │
│  [ Home: Orientation ] [ Today: Execution ] [ Academy Portions ] [ AI Coach]│
│  [ Knowledge Graph   ] [ Practice Loop    ] [ Mistake Notebook ] [ Exam Watch]
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │ HTTPS / WSS
                                       │ Authorization: Bearer <Cryptographic Token>
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    ASPIRE1 PRODUCTION BACKEND BOUNDARY                      │
│                                                                             │
│  ┌───────────────────────┐  ┌──────────────────────┐  ┌──────────────────┐  │
│  │ Identity Enforcement  │  │ Production OTP Store │  │ Rate Limiter &   │  │
│  │ (Server-Derived ID)   │  │ (Prohibits '123456') │  │ Security Guard   │  │
│  └───────────┬───────────┘  └──────────┬───────────┘  └────────┬─────────┘  │
│              │                         │                       │            │
│  ┌───────────▼─────────────────────────▼───────────────────────▼──────────┐ │
│  │                    API ROUTER & SERVICE DISPATCHER                     │ │
│  │  /api/auth/*  /api/user/*  /api/sync/*  /api/storage/*  /api/ai/*      │ │
│  └───────┬─────────────────┬───────────────────┬───────────────────┬──────┘ │
│          │                 │                   │                   │        │
│          ▼                 ▼                   ▼                   ▼        │
│  ┌───────────────┐ ┌───────────────┐   ┌───────────────┐   ┌──────────────┐ │
│  │ Multi-Tenant  │ │ Idempotent    │   │ Private       │   │ Server-Side  │ │
│  │ Cloud DB      │ │ 6-Stage GDPR  │   │ Storage       │   │ Gemini AI    │ │
│  │ Engine        │ │ Deletion Job  │   │ Pipeline      │   │ Gateway      │ │
│  └───────┬───────┘ └───────┬───────┘   └───────┬───────┘   └───────┬──────┘ │
└──────────┼─────────────────┼───────────────────┼───────────────────┼────────┘
           │                 │                   │                   │
           ▼                 ▼                   ▼                   ▼
    [ Database Store ] [ Audit Logs ]    [ Object Storage ]  [ Google Gemini API ]
    (Isolated Tenants) (State Machine)   (Tenant Folders)    (Encrypted Server-to-Server)
```

---

## 3. Server-Derived Identity Enforcement

### The Problem in RC-1:
In initial client prototypes, endpoints often allowed client payloads or query parameters to specify `userId`. A malicious actor could submit mutations on behalf of another aspirant by spoofing `userId`.

### RC-2 Hardened Contract:
1. **Zero Client Trust**: All user actions (`/api/user/*`, `/api/sync/*`, `/api/storage/*`, `/api/notifications/*`) derive identity exclusively from the cryptographic token verified via `getAuthenticatedUser(req)`.
2. **Untrusted Payload Sanitization**: If a client supplies `userId`, `tenantId`, or `profileId` in the body or query parameters, it is treated as untrusted input. The server strictly overwrites or ignores it with `auth.userId`.
3. **Cross-Tenant Guard**: If a client with Token A attempts to query data tagged with User B's ID, the server immediately denies access with `403 Forbidden`.

---

## 4. Production OTP Engine & Dev Code Restriction

### Non-Negotiable Rule:
The convenience verification code `123456` must **never** be usable in a production environment.

### RC-2 Implementation:
- **Environment Detection**: Evaluated via `process.env.NODE_ENV === 'production'`.
- **Prohibition Guard**: In `server/apiRouter.ts`, any request to `/api/auth/verify-otp` with `otp === '123456'` in production mode is immediately terminated with:
  ```json
  { "error": "Invalid verification OTP: Development OTP (123456) is prohibited in production." }
  ```
  `HTTP 401 Unauthorized`.
- **Dynamic Production Code Store**:
  - Secure random 6-digit integers (`100000` to `999999`).
  - 5-minute validity window (`expiresAt`).
  - Strict maximum attempt threshold (5 attempts) before invalidation.
- **Automated Verification**: Test 5.1 and Test 5.2 in `scripts/test_rc2_production_backend.cjs` explicitly test and prove rejection.

---

## 5. Authenticated 6-Stage Idempotent Account Deletion Workflow

Rather than assuming account deletion can execute as an atomic single-collection transaction, RC-2 implements an **audited, stateful deletion workflow**.

### Workflow Stages:
```
1. AUTHENTICATED USER
   ↓
2. CREATE DELETION JOB (`stage: 'CREATED'`)
   ↓
3. DELETE USER-OWNED DATABASE RECORDS (`stage: 'DB_DELETED'`)
   - Preferences, exam targets, progress nodes, daily plans,
     mistakes, attempts, mock attempts, quick cards, notifications.
   ↓
4. DELETE USER-OWNED OBJECT STORAGE FILES (`stage: 'STORAGE_DELETED'`)
   - Academy portion documents, syllabus PDFs, uploaded batch schedules.
   ↓
5. DELETE AUTH & IDENTITY RECORDS (`stage: 'AUTH_DELETED'`)
   - User profile entity, active cryptographic sessions.
   ↓
6. VERIFY NO RESIDUAL RESOURCES (`stage: 'VERIFIED'`)
   - Explicit multi-collection query asserting 0 records remain.
   ↓
7. MARK DELETION COMPLETE (`stage: 'COMPLETED'`)
```

### Fault-Tolerance & Idempotency:
- If an intermediate stage fails, `stage: 'FAILED'` and `failedStage` are recorded.
- The API never falsely reports success.
- The workflow is safely retryable: re-running on an existing `jobId` or user resumes from the failed stage without duplicating actions or throwing unhandled errors.

---

## 6. Private Academy Document Storage Pipeline

### Security Isolation:
- Documents uploaded via `/api/storage/upload` are partitioned by `userId`.
- Duplicate detection computes content hashes and filenames to prevent redundant AI parsing.
- Retrieval via `/api/storage/document/:id` performs two checks:
  1. Does `doc` exist in requesting user's partition? If yes $\rightarrow$ `200 OK`.
  2. Does `doc` exist in another user's partition? If yes $\rightarrow$ `403 Forbidden: Access denied`.
  3. If unauthenticated $\rightarrow$ `401 Unauthorized`.

---

## 7. Server-Side Google Gemini AI Architecture

### Security Boundary:
The browser client **never** receives the Gemini API key. All AI operations are proxied through server-side endpoints:

| Endpoint | Server Service Method | Fallback Behavior |
| :--- | :--- | :--- |
| `/api/ai/health` | `GeminiServerService.getHealthCheck()` | Reports config & model status without secret |
| `/api/ai/generate-lesson` | `GeminiServerService.generateLesson()` | Grounded Samacheer Kalvi lesson |
| `/api/ai/explain-answer` | `GeminiServerService.explainAnswer()` | Detailed statutory explanation |
| `/api/ai/generate-quick-check` | `GeminiServerService.generateQuickCheck()` | Prerogative writs assessment |
| `/api/ai/generate-practice` | `GeminiServerService.generatePracticeQuestions()` | Labeled `AI_PRACTICE` |
| `/api/ai/analyze-mistake` | `GeminiServerService.analyzeMistake()` | Root-cause diagnostic & action item |
| `/api/ai/memory-hook` | `GeminiServerService.generateMemoryHook()` | Bilingual mnemonics |
| `/api/ai/recommend-next` | `GeminiServerService.recommendNextLesson()` | Knowledge-graph next topic |
| `/api/ai/daily-plan-explanation`| `GeminiServerService.generateDailyPlanExplanation()`| Syllabus-linked summary |

### Model Configuration:
- **Provider**: Google Gemini
- **Primary Model**: `gemini-3.6-flash`
- **Secondary Fallback**: `gemini-flash-latest`
- **Timeout**: 15,000ms with automatic circuit breaking.
- **Pedagogical Fallbacks**: If the API is rate-limited, unreachable, or unconfigured, the application gracefully returns verified educational content without crashing.

---

## 8. Exam Watch & Notification Intelligence

- **Gazette Provenance**: Official notifications tracked against immutable gazette numbers and published URLs.
- **Deterministic Urgency**:
  - `0 - 3 Days`: Critical Urgency (Red banner, push priority).
  - `4 - 14 Days`: High Urgency.
  - `> 14 Days`: Normal Planning.
- **Audit Trails**: Changes supersede previous records while archiving historic gazette texts.
- **Action Mapping**: Direct deep-links from notifications to required aspirant actions (e.g. Hall Ticket Download, Syllabus Revision).
