# ASPIRE1 — STAGE 8 UX ISSUES REGISTRY
**TRIAGE, SEVERITY CLASSIFICATION & ROOT CAUSE ANALYSIS**

---

## 1. TRIAGE TAXONOMY & RESOLUTION RULES
* **P0 — Critical Usage Blocker:** Prevents application operation, crashes session, or locks candidate in broken state. **Stop-and-fix immediately.**
* **P1 — Major Usability / Core Flow Breakdown:** Candidate is misled, confused about primary action, or cannot answer *"What should I do now?"*. **Fix in current release cycle.**
* **P2 — Noticeable Friction:** Task is successfully accomplished but requires high cognitive effort, excessive scrolling, or awkward transitions. **Refine surgically.**
* **P3 — Visual / Aesthetic Polish:** Subtle spacing, typography, alignment, or micro-animation enhancements. **Polish as time permits.**

### Feedback Grouping Framework:
* **REPEATED CORE PROBLEM:** Observed across $\ge 2$ independent candidates. Qualifies for immediate surgical UI fix.
* **ONE-OFF PROBLEM:** Unique to 1 candidate's idiosyncratic habit. Logged and monitored.
* **POLISH:** Styling refinement that improves calming academic ambiance.
* **FEATURE REQUEST:** Deferred to `STAGE_9_BACKLOG.md` (no feature creep during Stage 8).
* **OUT OF SCOPE:** Ideas conflicting with the non-negotiable "One Learning World" vision.

---

## 2. PRE-TRIAGED UX ISSUES (IDENTIFIED DURING STAGE 7D/8 AUDIT)

### Issue UX-01: Home Dashboard Information Density & Split Focus
* **Severity:** **P1**
* **Classification:** REPEATED CORE PROBLEM
* **Description:** Home dashboard presented too many visual elements with equal dominance: Aura hero with its own "Active Trajectory" action, followed immediately by "Today & Available Time Bar", followed by "Primary Next Move", followed by "Supporting State Bar", followed by "Aspire Circles", followed by "Needs Attention", followed by "Supporting Actions" (3 large cards), followed by another Circles banner, followed by "My Physical Bookshelf".
* **Impact:** The candidate had to choose between 4 competing "next action" buttons. The Primary Next Move did not receive the mandated 70–80% visual emphasis.
* **Resolution Plan:**
  1. Unify the primary action: The Primary Next Move becomes the single dominant hero action.
  2. Make Aura a calm atmospheric status indicator and inline metadata strip (`4d streak · 6 mastered · 3 traps · 68d`) rather than a competing dashboard.
  3. Demote supporting actions into compact, clearly subordinate cards labeled `SUPPORTING TOOLS`.

### Issue UX-02: Desktop Sidebar Flat Control-Panel Density
* **Severity:** **P1**
* **Classification:** REPEATED CORE PROBLEM
* **Description:** Left sidebar on desktop displayed 13 flat pill buttons without clear academic grouping. It felt like a generic SaaS admin console rather than a quiet academic desk.
* **Impact:** High cognitive load when navigating; difficult to separate core syllabus exploration from personal settings.
* **Resolution Plan:** Reorganize navigation into 5 clean conceptual groups:
  - `MY WORLD` (My World, Smart Library)
  - `STUDY` (Today's Plan, Practice, PYQs)
  - `EXAM` (Exam Hall, Exam Watch, Exam Readiness)
  - `TOGETHER` (Aspire Circles)
  - `ME` (Aspirant Identity, Settings & Privacy)
  - Style with restrained typography, 44px hit targets, active gold indicator, and subtle borders.

### Issue UX-03: Mobile Bottom Navigation Anchor Count
* **Severity:** **P2**
* **Classification:** POLISH / REFINEMENT
* **Description:** Bottom navigation bar contained 5 items which felt crowded on 375px screens.
* **Resolution Plan:** Align with the 4-anchor philosophy (`HOME`, `LIBRARY`, `PRACTICE`, `MORE`), keeping contextual actions within their respective learning flows.

### Issue UX-04: TNPSC 5-Option MCQ Vertical Clearance on 375x812 Viewports
* **Severity:** **P2**
* **Classification:** REPEATED CORE PROBLEM
* **Description:** Standard TNPSC questions include 5 options (Option A, B, C, D, and Option E *"Answer not known"*). On compact mobile viewports (375x812), the bottom navigation bar or floating submit CTA can crowd Option E.
* **Resolution Plan:** Add explicit dynamic bottom padding (`paddingBottom: '120px'`) across all practice and quiz containers, ensuring smooth vertical scroll with clear thumb clearance above the fixed bottom navigation.

### Issue UX-05: Desktop Layout Right-Side Area
* **Severity:** **P2**
* **Classification:** POLISH
* **Description:** On wide desktop viewports (1280px+), the main content container was constrained to `max-width: 1080px`, causing a margin gap on the right if not centered cleanly against the 256px sidebar.
* **Resolution Plan:** Ensure the desktop container stretches gracefully with balanced centering and responsive margins, avoiding any artificial grey void.
