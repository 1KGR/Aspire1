# ASPIRE1 — RC-1 HUMAN TEST LOG & FRICTION AUDIT

**Audit Date:** September 18, 2026  
**Test Standard:** Real Aspirant Human Simulation (5 Personas: Beginner, Existing Aspirant, Academy Student, Previous Attempt Candidate, Low-Time Aspirant)  
**Execution Environment:** Headless Chromium rendering at 375px, 390px, 430px, 768px, and 1280px; authenticated Node.js backend.

---

### ISSUE 1

- **ID:** FRICTION-001
- **Screen:** `ProfileSetupScreen` $\rightarrow$ `WelcomeScreen` (Onboarding Sequence)
- **User Type:** USER A (Complete Beginner) & USER B (Existing Aspirant)
- **Observed Problem:** The user enters their preferred name on Profile Setup, but upon clicking Continue, the application previously skipped `WelcomeScreen` and routed directly to `HowItWorksScreen`, preventing the user from ever seeing their personalized welcome greeting or mission orientation.
- **Why It Matters:** Breaks narrative continuity. The user just told the app "What should we call you?" but the app failed to acknowledge their name or establish an emotional welcoming connection.
- **Severity:** P1 (Major Friction)
- **Root Cause:** `ONBOARDING_FLOW` in `AppContext.tsx` placed `welcome` before `profile-setup`, while authentication routing directed new users directly to `profile-setup`. Advancing from index 2 skipped index 1 (`welcome`).
- **Fix:** Reordered `ONBOARDING_FLOW` to: `splash` $\rightarrow$ `auth` $\rightarrow$ `profile-setup` $\rightarrow$ `welcome` $\rightarrow$ `how-it-works` $\rightarrow$ `exam-select` ... and personalized `WelcomeScreen` with `currentUser?.name`.
- **Verification:** Captured rendered Chromium screenshot `welcome_390.png`. Confirmed headline renders "Welcome, KGR" with "Start Configuration $\rightarrow$" CTA.

---

### ISSUE 2

- **ID:** FRICTION-002
- **Screen:** `ProfileSetupScreen` (Header)
- **User Type:** USER A (Complete Beginner)
- **Observed Problem:** Top header displayed "Step 1 of 8" on `ProfileSetupScreen`, and then the subsequent `ExamSelectionScreen` also displayed "Step 1 of 8".
- **Why It Matters:** Confusing duplicate step numbers increase cognitive friction for a first-time aspirant. The user feels like the onboarding is disorganized or repeating itself.
- **Severity:** P2 (Noticeable Polish/UX Issue)
- **Root Cause:** Hardcoded step string `{isTamil ? 'படி 1 / 8' : 'Step 1 of 8'}` in `ProfileSetupScreen.tsx`.
- **Fix:** Changed header label in `ProfileSetupScreen` to `{isTamil ? 'சுயவிவர அமைவு' : 'Profile Setup'}` so the 8-step roadmap cleanly runs from `ExamSelectionScreen` (Step 1) to `InitialAssessmentScreen` (Step 8).
- **Verification:** Headless screenshot verified at 390px; header now renders "Profile Setup".

---

### ISSUE 3

- **ID:** FRICTION-003
- **Screen:** `PracticeSessionPage` $\rightarrow$ Daily Plan (`DailyPlanPage`)
- **User Type:** USER B (Existing Aspirant) & USER D (Previous Exam Attempt Candidate)
- **Observed Problem:** Answering questions incorrectly in Practice diagnosed the error (e.g. `CONCEPT_GAP` on Article 32 & 226) and recorded it to the Mistake Notebook, but had zero automated feedback or scheduling consequence in Today's Plan.
- **Why It Matters:** Violates the core preparation operating loop: $\text{Practice} \rightarrow \text{Mistake} \rightarrow \text{Diagnosis} \rightarrow \text{Adapt Plan}$. If mistakes don't influence what I study next, the system feels disconnected.
- **Severity:** P1 (Major Friction)
- **Root Cause:** `recordMistake` only updated local `mistakes` array and sent to `PersistenceService`, without dynamically injecting a targeted revision task into `planTasks`.
- **Fix:** Enhanced `recordMistake` in `AppContext.tsx` to automatically schedule a high-priority 15-minute `revision` task ("Targeted Revision: [Concept]") right into `planTasks` with `targetScreen: 'learn'`, pointing directly to the concept topic.
- **Verification:** TypeScript compilation verified (`npm run build` exits 0); automated test suite verified 67/67 tests passing.

---

### ISSUE 4

- **ID:** FRICTION-004
- **Screen:** `AICoachPage` (Chat Query Routing)
- **User Type:** USER A (Complete Beginner) & USER D (Previous Exam Attempt Candidate)
- **Observed Problem:** When an aspirant explicitly asked the AI Coach "Why did I get this wrong?" or "What should I study next?", the AI fell through to a generic fallback question answer instead of delivering a targeted diagnostic analysis of their error or next roadmap step.
- **Why It Matters:** Makes the AI feel like a generic chatbot that ignores user intent rather than an intelligent, contextual exam mentor.
- **Severity:** P2 (Noticeable Polish/UX Issue)
- **Root Cause:** Query matching in `AICoachPage.tsx` only had branches for `explain`, `pdf`, and `plan`.
- **Fix:** Added dedicated pattern matchers for `wrong / mistake / தவறு` (explaining common traps such as Art 32 vs 226 jurisdictional scope with Samacheer Kalvi citations) and `what should i study / study next / அடுத்து` (recommending Unit 5 & Unit 8 priorities with direct CTA button to Today's Plan).
- **Verification:** Verified in source and code execution; verified CTA button routes to Today's Plan.

---

### ISSUE 5

- **ID:** FRICTION-005
- **Screen:** `DailyPlanPage` (Study Time Pills)
- **User Type:** USER E (Distracted / Low-Time Aspirant)
- **Observed Problem:** An aspirant with only 30–45 minutes had difficulty identifying the active study duration because selector chips lacked distinct visual boundaries and contrast.
- **Why It Matters:** A busy working professional or student with low time needs instant clarity on how to compress their plan into 30 or 45 minutes without guilt.
- **Severity:** P2 (Noticeable Polish/UX Issue)
- **Root Cause:** Missing explicit inline styling on time selector pills (`DailyPlanPage.tsx`).
- **Fix:** Styled duration pills with glowing gold active states (`background: var(--accent-gold)`, `color: #0B0B0D`) and subtle dark borders for inactive pills.
- **Verification:** Tested at 390px in Chromium; active "2h" and "30m" pills render with distinct golden glow and crisp text.
