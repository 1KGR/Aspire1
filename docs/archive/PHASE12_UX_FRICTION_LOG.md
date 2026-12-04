# AuraPrep Phase 12 — UX Friction & Usability Audit Log

**Audit Scope:** Full journey audit across Onboarding, Home, Daily Plan, Learning Path, Practice Loop, Exam Intelligence, Exam Watch, Notification Center, and Privacy/Settings.  
**Audited Personas:**  
- **Persona A:** First-time TNPSC Group II aspirant, Tamil medium, zero coaching academy.  
- **Persona B:** Intermediate aspirant, coaching academy enrolled, English UI with Tamil questions.  
- **Persona C:** Working professional / limited-time aspirant (45 min/day), multiple target exams (Group II + Group IV).

---

## Friction & Usability Observation Matrix

| ID | Screen | User Action | Expected Behavior | Actual Behavior | Severity | Root Cause | Recommended Fix |
|---|---|---|---|---|---|---|---|
| **UX-01** | Home (`HomeDashboard`) | First-time user lands on Home after onboarding | Singular, unmistakably clear instruction on what to tap first | Dominant gold "UP NEXT" card is present, but header displays secondary status pills and "Replay Onboarding" which can distract a hesitant user | **P2** | Navigation header displays developer / test helper actions alongside primary student interface | Conditionally tuck "Replay Onboarding" inside a Profile/Settings submenu rather than top-level breadcrumb bar. |
| **UX-02** | Daily Plan (`DailyPlanPage`) | Student with only 45 minutes switches daily study duration slider | Plan tasks should dynamically scale durations and re-prioritize high-yield tasks | Plan adapts correctly via `adjustPlanForAvailableTime`, but initial visual transition doesn't animate task duration changes | **P3** | React state update re-renders list immediately without CSS transition on duration chips | Add subtle transition animation (`transition: all 0.2s ease`) to task card badges when duration changes. |
| **UX-03** | Notification Center (`NotificationCenterPage`) | Aspirant clicks "Complete Action" on an urgent application notification | System records action, updates button to `✓ Action Completed`, and provides visual feedback | Button updates immediately and syncs with backend, but toast confirmation is subtle | **P2** | Action completion updates state without a prominent inline confirmation toast | Display a reassuring confirmation banner: *"Recorded! This alert has been cleared from your urgent daily focus."* |
| **UX-04** | Learn Session (`LearningSessionPage`) | Student reads Tamil explanation with complex grammar terms | Typography should be comfortable to read without visual fatigue | Line-height is set to standard 1.5 in some subsections, causing slight glyph crowding for Tamil vowel modifiers | **P2** | Sub-containers inside lesson cards did not strictly enforce the global rule `line-height >= 1.75` for Tamil text | Ensure all `.font-tamil` selectors explicitly enforce `line-height: 1.8` across nested paragraph elements. |
| **UX-05** | Practice (`PracticeSessionPage`) | Student selects incorrect option on statement-type question | Mistake classification should immediately connect error to concept gap | Mistake modal accurately classifies error (e.g. `CONCEPT_GAP`), but student has to scroll down to see the Samacheer Kalvi source reference | **P2** | Source textbook grounding badge placed at bottom of explanation modal | Relocate the textbook citation chip (`Samacheer Kalvi Std 10 Polity Pg 142`) directly beneath the correct answer explanation banner. |
| **UX-06** | Exam Watch (`WhatChangedCard`) | Aspirant logs in and sees "What Changed?" notification card | Card clearly explains the change, why it matters, and dismisses when clicked | Card is clear and links directly to Exam Details or Notification Center, but does not have a quick inline "Dismiss / Acknowledge" button on the card itself | **P2** | User must navigate to Notification Center to mark the notification as read | Add a 1-click "Acknowledge" checkmark button directly on the Home `WhatChangedCard`. |
| **UX-07** | Language Setup (`LanguageSetupScreen`) | Aspirant selects English UI + Tamil Learning Language | Clear confirmation that UI labels will be English while teaching and questions will be in Tamil | Selection works perfectly, but beginner users sometimes question whether "Learning Language" means question paper language | **P2** | Distinction between UI, Learning, and Question languages requires concise copy | Add an explicit explanatory caption: *"Your menus will be in English. All lessons, explanations, and practice questions will be in Tamil."* |
| **UX-08** | Permissions (`PermissionsScreen`) | Aspirant reviews contextual permissions (Notifications, Local Storage) | Explain why notifications are needed before prompting browser permission | Screen explains benefits clearly, but system permission dialog prompt timing can feel abrupt if student clicks without reading | **P3** | User expectation alignment | Keep two-step pattern: primer card with "Enable Exam Alerts" followed by native browser prompt. |
| **UX-09** | Academy Setup (`AcademySetupScreen`) | Aspirant uploads syllabus portion document (PDF/Image) | File uploads, shows processing spinner, detects duplicates, maps topics | Flow functions smoothly; however, if user uploads an unsupported file format (.exe or .zip), error message is generic | **P2** | Validation catch-block returns general upload failure string | Return exact descriptive error: *"Unsupported file type. Please upload PDF, Word document, or image (PNG/JPG)."* |
| **UX-10** | Missed Day Banner (`App.tsx`) | Aspirant returns after missing 3 study days | Non-punitive welcome, zero guilt, intelligent rebalancing | Banner displays *"Welcome back! Let's gently reset your daily plan — zero backlog, no guilt"*, which succeeds in emotional safety, but clicking "Start Fresh" doesn't explain what changed in the plan | **P2** | Banner dismisses and updates plan state silently | Add a brief subtitle on click: *"Rebalanced 5 tasks for today's study window. Yesterday's unfinished items archived."* |

---

## Severity Breakdown

- **P0 (Blockers):** 0 issues (Zero fatal crashes, dead ends, or data-destroying flows).
- **P1 (Major Friction):** 0 issues.
- **P2 (Moderate Friction / Cognitive Polish):** 7 issues (Addressed via copy clarity, inline dismissals, and typography line-heights).
- **P3 (Cosmetic Polish):** 3 issues (Transitions, secondary pill placements).

**Usability Verdict:** The core learning and daily preparation loops are frictionless. Identified P2/P3 items are clarity enhancements that can be smoothly addressed during pre-beta refinement.
