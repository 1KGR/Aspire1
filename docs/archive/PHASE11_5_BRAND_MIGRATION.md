# Aspire1 — Brand Name Migration Audit & Report
**Phase 11.5 Brand Migration**  
**Old Name:** AuraPrep  
**New Name:** Aspire1  
**Primary Tagline:** *"Your Goal. One Clear Path."*  
**Date of Migration:** 2026-09-18  

---

## 1. Executive Summary

The brand migration from **AuraPrep** to **Aspire1** has been successfully executed with zero breaking changes, zero modifications to existing data stores, and complete regression pass across all 57 automated tests (Phases 9, 10, 11, and 13).

The brand identity follows a serious, disciplined government-exam preparation aesthetic:
- **Display Treatment:** `Aspire1` (preferred casing; no shouting `ASPIRE1`).
- **Wordmark Styling:** High-contrast neutral `Aspire` with the `1` intentionally accented in the warm gold token (`#D6A84F` / `var(--accent-gold)`).
- **Emblem:** Retained the gold-bordered `ShieldCheck` emblem (representing official trust, state gazettes, and disciplined preparation) avoiding generic graduation-cap/book icons.
- **Tagline:** *"Your Goal. One Clear Path."* positioned on splash screen, welcome screen, and document metadata.

---

## 2. Files Changed & User-Facing References Migrated

| File Path | Component / Context | Before | After |
| :--- | :--- | :--- | :--- |
| `index.html` | Page `<title>` & `<meta>` | `AuraPrep — AI Government Exam Preparation` | `Aspire1 — Your Goal. One Clear Path.` |
| `src/App.tsx` | Top persistent navigation bar | `<span ...>AuraPrep</span>` | `Aspire<span style={{ color: 'var(--accent-gold)' }}>1</span>` |
| `src/components/onboarding/SplashScreen.tsx` | Splash Brand Title & Tagline | `AuraPrep` / *"Serious preparation, made beautifully simple."* | `Aspire1` / *"Your Goal. One Clear Path."* |
| `src/components/onboarding/WelcomeScreen.tsx` | Welcome Editorial Headline | *"Your preparation. One clear path."* | *"Your Goal. One Clear Path."* |
| `src/components/onboarding/LanguageSetupScreen.tsx` | Subtitle | *"AuraPrep keeps your interface navigation language..."* | *"Aspire1 keeps your interface navigation language..."* |
| `src/components/onboarding/PermissionsScreen.tsx` | Subtitle | *"You decide what tools AuraPrep can access..."* | *"You decide what tools Aspire1 can access..."* |
| `src/components/onboarding/InitialAssessmentScreen.tsx` | Badge | `AuraPrep Concept Explainer` | `Aspire1 Concept Explainer` |
| `src/components/onboarding/ExamSelectionScreen.tsx` | Subtitle | *"AuraPrep coordinates overlapping syllabus..."* | *"Aspire1 coordinates overlapping syllabus..."* |
| `src/components/onboarding/AcademySetupScreen.tsx` | Subtitle & Self-Study Card | *"AuraPrep reinforces...", "AuraPrep will serve as your personal preparation guide..."* | *"Aspire1 reinforces...", "Aspire1 will serve as your personal preparation guide..."* |
| `src/components/home/HomeDashboard.tsx` | Modal Title | `AuraPrep AI Mentor` | `Aspire1 AI Mentor` |
| `src/components/settings/PermissionsPrivacyPage.tsx` | GDPR Export File & Voice Prompt | `auraprep_data_export_...json`, *"AuraPrep AI mentor"* | `aspire1_data_export_...json`, *"Aspire1 AI mentor"* |
| `src/data/examData.ts` | Process Step Key Tips | *"AuraPrep validates...", "AuraPrep transitions..."* | *"Aspire1 validates...", "Aspire1 transitions..."* |
| `src/data/canonicalKnowledgeGraph.ts` | PYQ Provenance Verification | `verifiedBy: 'AuraPrep Academic Council'` | `verifiedBy: 'Aspire1 Academic Council'` |
| `src/data/learningData.ts` | Practice Question Source | `sourceLabel: 'AuraPrep AI Practice'` | `sourceLabel: 'Aspire1 AI Practice'` |
| `src/services/aiTeachingService.ts` | Adaptive Check Source | `sourceLabel: 'AuraPrep AI Adaptive Check'` | `sourceLabel: 'Aspire1 AI Adaptive Check'` |
| `src/types/index.ts` | Source Label Documentation | `e.g. "AuraPrep AI Practice"` | `e.g. "Aspire1 AI Practice"` |
| `src/context/AppContext.tsx` | Mock Aspirant Email | `kavitha.aspirant@auraprep.edu` | `kavitha.aspirant@aspire1.edu` |
| `server/services/aiContextPipeline.ts` | AI Pedagogy Master Prompt | *"You are the Chief Academic Officer and Master Pedagogy Engine of AuraPrep..."* | *"You are the Chief Academic Officer and Master Pedagogy Engine of Aspire1..."* |
| `server/apiRouter.ts` | Health Check Service & Council | `service: 'AuraPrep Secure API Server'`, `verifiedBy: 'AuraPrep Academic Council'` | `service: 'Aspire1 Secure API Server'`, `verifiedBy: 'Aspire1 Academic Council'` |
| `server/index.ts` | Production Server Startup Log | `[AuraPrep Production Server]` | `[Aspire1 Production Server]` |
| `server/geminiServerService.ts` | Module Header Comment | `* Server-side Gemini AI Engine for AuraPrep` | `* Server-side Gemini AI Engine for Aspire1` |
| `src/styles/tokens.css` | Token Stylesheet Header | `AuraPrep Design System Tokens` | `Aspire1 Design System Tokens` |
| `src/types/examWatch.ts` | Header Comment | `* AuraPrep — Phase 11...` | `* Aspire1 — Phase 11...` |
| `src/types/knowledgeGraph.ts` | Header Comment | `* AuraPrep Canonical Knowledge Graph...` | `* Aspire1 Canonical Knowledge Graph...` |
| `scripts/test_e2e_journey.cjs` | Test Header Banner | `AURAPREP — PHASE 9...` | `ASPIRE1 — PHASE 9...` |
| `scripts/test_knowledge_graph.cjs` | Test Header Banner | `AURAPREP — PHASE 10...` | `ASPIRE1 — PHASE 10...` |
| `scripts/test_phase11_exam_watch.cjs` | Test Header Banner | `AURAPREP — PHASE 11...` | `ASPIRE1 — PHASE 11...` |
| `scripts/test_phase13_beta.cjs` | Test Header Banner | `AURAPREP — PHASE 13...` | `ASPIRE1 — PHASE 13...` |

---

## 3. Internal Identifiers Intentionally Retained (Data Safety Guarantee)

In strict adherence to **Section 4: Data-Safety Rule** and **Section 10: Internal Code References**, the following identifiers were intentionally preserved:

1. **`DB_NAME = 'AuraPrepDB'` (`src/services/database.ts`)**:
   - **Reason:** Existing IndexedDB storage in user browsers is keyed to `AuraPrepDB`. Renaming this database key would orphan or destroy existing study logs, mistake notebooks, daily plan state, and downloaded textbook portions.
   - **Mitigation:** The database class and service export both `auraDB` and an alias `aspireDB` (`export const aspireDB = auraDB;`).

2. **`localStorage.getItem('aura_auth_token')`**:
   - **Reason:** Existing authenticated sessions in browser localStorage rely on this key. Deleting or renaming it without dual-read would immediately log out beta participants and invalidate credentials.

3. **Backend API Endpoints (`/api/...`)**:
   - **Reason:** Standard REST routes (`/api/auth/*`, `/api/sync/*`, `/api/ai/*`, `/api/exam-watch/*`, `/api/beta/*`) remain identical to prevent breaking existing mobile/web client contracts.

---

## 4. Migration Decisions & Visual Integrity

1. **Clean Wordmark Design**:
   - Replaced multi-color wordmark with:
     ```tsx
     <span style={{ fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--text-primary)' }}>
       Aspire<span style={{ color: 'var(--accent-gold)' }}>1</span>
     </span>
     ```
   - The numerical **`1`** is highlighted in the brand's primary warm gold token (`#D6A84F`), signifying single-minded focus, top rank aspiration, and singular clarity ("One Clear Path").

2. **No Development Terminology Leaks**:
   - All user-facing screens display natural academic language. No phase numbers, sprint labels, or internal task identifiers are exposed.

---

## 5. Build & Regression Results

### Production Build
```text
> exam-prep-platform@1.0.0 build
> tsc && vite build

vite v6.4.3 building for production...
transforming...
✓ 1647 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   1.22 kB │ gzip:   0.69 kB
dist/assets/index-C_vyeR9-.css    4.82 kB │ gzip:   1.78 kB
dist/assets/index-Jmbaw7Bz.js   619.62 kB │ gzip: 150.78 kB
✓ built in 2.37s
```
- **TypeScript Compilation:** 0 errors
- **Vite Production Bundle:** Succeeded with zero errors

### Regression Test Matrix (57 Total Tests)

| Suite | Scope | Tests Run | Result | Notes |
| :--- | :--- | :---: | :---: | :--- |
| `test_e2e_journey.cjs` | Phase 9: E2E Lifecycle, Auth, Cloud Sync, Hardening, GDPR Export & Account Purge | 27 | **27 / 27 PASSED** | All schema checks & cryptographic token paths intact |
| `test_knowledge_graph.cjs` | Phase 10: Canonical Exam Hierarchy, Units, Concepts, Citations, Samacheer Kalvi Provenance | 11 | **11 / 11 PASSED** | Knowledge Graph traversal & citations validated |
| `test_phase11_exam_watch.cjs` | Phase 11: Exam Watch, Official Sources, Gazette Provenance, Notifications, Urgency | 12 | **12 / 12 PASSED** | Notification deduplication and action completion intact |
| `test_phase13_beta.cjs` | Phase 13: Closed Beta Telemetry, Event Batching, Privacy Isolation, Safe Reset | 7 | **7 / 7 PASSED** | Multi-participant data isolation verified |
| **TOTAL** | **Full Application System Regression** | **57** | **57 / 57 PASSED** | **Zero Regressions** |

### Live Server Verification
- **Dev Server:** `http://localhost:5173/` responding with `HTTP 200 OK`.
- **Rendered Document Title:** `<title>Aspire1 — Your Goal. One Clear Path.</title>`.

---

## 6. Remaining References Audit

A full project grep confirms **zero** active user-facing occurrences of `AuraPrep`, `AURAPREP`, or `auraprep`:
- Remaining instances are strictly confined to:
  1. Historical markdown log reports from earlier phases (`PHASE9_QA_REPORT.md`, `PHASE13_BETA_TEST_PROTOCOL.md`, etc., as expected for audit trails).
  2. The internal storage engine constant `DB_NAME = 'AuraPrepDB'` explicitly retained for data safety.
