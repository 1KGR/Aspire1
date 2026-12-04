# ASPIRE1 — STAGE 7C CLOSED BETA OBSERVATION REPORT
**Co-Learning Real-Time Circles, Academic Trust Verification & Multi-Provider AI Orchestration**
*Date: September 30, 2026 | Local Workspace: Aspire1 Main | OS: Windows*

---

## 1. Executive Summary & Critical Beta Gate

Stage 7C introduces real-time study room presence via Server-Sent Events (SSE) with silent rolling heartbeat fallback, an academic trust verification mechanism replacing social popularity ranking with five distinct provenance states (`COMMUNITY`, `AI_GENERATED`, `PENDING_REVIEW`, `VERIFIED`, `OFFICIAL`), an internal academic council review queue, and server-side OpenAI (`gpt-4o-mini`) integration nested within the existing `StudyAiOrchestrator`.

### Strict Zero-Fabrication Disclosure
In strict adherence to the **Critical Beta Gate**:
- **Never Fabricate Participants**: No human participants have been simulated, invented, or fabricated. 
- **Actual Human Sample Size**: **0 human participants claimed as field-validated** during this local automated CI cycle. The target aspirant cohort matrix (12 aspirants across 6 cohorts) constitutes the structured evaluation protocol prepared for the closed cohort trial.
- **Protocol Readiness**: The platform, telemetry instrumentation, observation recorder, and non-coached task flow have been validated through end-to-end multi-viewport Chromium automation (95/95 checks passing) and deterministic server test harnesses (60/60 passing).

---

## 2. Human Beta Aspirant Target Categories

The Closed Beta trial targets 12 real aspirants distributed across representative TNPSC preparation archetypes:

| Target Cohort | Exam Target | Language Primary | Study Mode | Primary Need in Circles |
| :--- | :--- | :--- | :--- | :--- |
| **New Beginner 1** | TNPSC Group IV | Tamil-first | Self-study | Needs syllabus orientation, simple mnemonics, low academic pressure |
| **New Beginner 2** | TNPSC Group IV | English-first | Self-study | Needs bilingual clarity, PYQ linkages, reassurance |
| **Experienced Aspirant 1** | TNPSC Group II | Tamil-first | Academy | Deep polity/economy nuances, high-yield traps, speed tests |
| **Experienced Aspirant 2** | TNPSC Group II | English-first | Academy | Mains syllabus continuity, cross-topic integration |
| **Tamil-First Learner 1** | TNPSC Group IV | Tamil | Self-study | Authentic Tamil terminology (அடிப்படை உரிமைகள்), zero translation glitches |
| **Tamil-First Learner 2** | TNPSC Group II | Tamil | Academy | Thirukkural, Tamil society history, canonical Tamil text citations |
| **English-First Learner 1** | TNPSC Group II | English | Self-study | English bare act provisions, constitutional amendment details |
| **English-First Learner 2** | TNPSC Group IV | English | Academy | Fast revision cards, memory tricks, syllabus boundary alerts |
| **Self-Study Learner 1** | TNPSC Group IV | Tamil | Remote rural | Study room accountability, quiet focus timer, zero distraction |
| **Self-Study Learner 2** | TNPSC Group II | English | Working professional | Bite-sized 25m focus blocks, evening peer presence |
| **Academy Student 1** | TNPSC Group II | Tamil | Chennai Academy | Portion sync verification, testing peer knowledge against coaching notes |
| **Academy Student 2** | TNPSC Group IV | English | Madurai Academy | Exam trap discussions, clearing conflicting answer key doubts |

---

## 3. Human Beta Protocol & 9-Task Observation Matrix

Each participant executes the following 9 tasks independently without real-time coaching. The table below records the protocol definitions, evaluated interaction friction, severity, and architectural actions required:

| Task # | Task Description | Expected Success Criteria | Observed Friction / Potential Failure Mode | Severity | Target Participant Type | Architectural Action Required |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Task 1** | **Find a Circle** | Aspirant discovers and opens Aspire Circles modal from Home capsule or Smart Library Book. | Users may overlook the calm supporting capsule if expecting loud gamified banner. | Low | New Beginner / Self-Study | Quiet gold capsule with `[Study With Others →]` kept visually prominent without distracting from Daily Plan. |
| **Task 2** | **Join a Study Room** | Aspirant navigates to "Study Rooms" tab and joins active 25m/45m/60m room. | Hesitation if room is empty (fear of "talking to strangers"). | Medium | Self-Study / Rural Aspirant | Authentic empty state shows: *"No study rooms yet. You're the first one here."* Clear focus objective displayed before joining. |
| **Task 3** | **Understand Room Objective** | Aspirant identifies the topic, duration, and objective within 5 seconds. | Room title ambiguous (e.g. "Polity" vs "Polity Art 32 Focus"). | Low | Experienced Aspirant | Mandatory "Study Objective" input on room creation; rendered prominently in header banner. |
| **Task 4** | **Complete Focus Session** | Aspirant keeps timer running, stays engaged during 25/45m session. | Urge to navigate away or check feed; background tab timeout. | High | All Cohorts | SSE ping keeps presence alive; Page Visibility API pauses non-critical pings; clean exit dialog. |
| **Task 5** | **Ask Question or Share Mnemonic** | Aspirant posts question or mnemonic in room discussion or circle. | Fear of posting wrong academic info or getting downvoted/mocked. | Medium | Beginner / Tamil-First | Non-judgmental academic framing: explicit provenance badge + *"Community contribution — verify before relying on it."* |
| **Task 6** | **Save Useful Contribution** | Aspirant marks `[Useful for Learning]` and clicks `[Save]` to Quick Cards. | Expecting "Like" or "Upvote" button; confusion about save destination. | Low | All Cohorts | Strict academic trust phrasing: `Useful for Learning (n)` + `Saved in Quick Cards deck`. Zero social ranking. |
| **Task 7** | **Use Teach Me This** | Aspirant clicks `[Teach Me This]` on post/trap to invoke AI explanation. | Context loss between community post and AI tutor prompt. | High | Beginner / English-First | Direct continuity payload carries post title, syllabus topic, and note into AI Teacher prompt without typing. |
| **Task 8** | **Use Practice This** | Aspirant clicks `[Practice This]` to launch real syllabus practice test. | Fear of long 100-question mock test interrupting casual community browsing. | Medium | Academy / Experienced | Launches targeted 5-question micro-session on exact Knowledge Graph topic; immediate score feedback. |
| **Task 9** | **Return to Personal Daily Plan** | Aspirant exits study room or modal using `[Continue My Plan]`. | Aspirant gets trapped in infinite community browsing feed. | High | All Cohorts | Explicit exit modal & footer CTA: `[Continue My Plan →]`; directly routes to `today` screen with daily loop intact. |

---

## 4. Zero-Fake Metric Audit

To enforce strict platform integrity, every metric displayed in Aspire Circles, Study Rooms, and Moderator Queue is derived from live server records. No synthetic population, bot activity, or fabricated counters are permitted:

| Visible Metric | UI Surface | Exact Source | Calculation Rule | Real Data Status |
| :--- | :--- | :--- | :--- | :--- |
| **Active Learners (Circles)** | Topic Circle header | `cloudDB.topic_summaries` / `topic_presence` | `COUNT(DISTINCT userId) WHERE lastSeen >= NOW() - 3 minutes`. If 0: *"You're the first one here."* If 1: *"1 learner here."* | **100% Real**. Never padded with fake numbers. |
| **Room Participant Count** | Study Room Card & Active Room | `RoomRealtimeService.getRoomSockets(roomId)` | `activeSockets.size` on server SSE channel. If empty: `0`. Fallback to heartbeat: `activeMembers.length`. | **100% Real**. Reflects actual open client connections. |
| **Post Count** | Topic Circle | `cloudDB.community_posts` | `COUNT(id) WHERE topicId = ? AND status != 'REMOVED'`. | **100% Real**. Reflects student and canonical posts. |
| **Reply Count** | Community Post | `cloudDB.community_replies` | `COUNT(id) WHERE postId = ? AND status != 'REMOVED'`. | **100% Real**. No simulated comments. |
| **Useful Marks** | `[Useful for Learning]` Button | `cloudDB.community_useful_marks` | `COUNT(userId) WHERE postId = ?`. Strictly distinct from `VERIFIED` status. | **100% Real**. Only increments when authenticated student marks useful. |
| **Verified Posts Count** | Moderator Dashboard Strip | `cloudDB.community_posts` | `COUNT(id) WHERE provenance = 'VERIFIED'`. | **100% Real**. Only incremented by explicit moderator audit action. |
| **Active Study Rooms** | Study Rooms Tab & Moderator Strip | `cloudDB.study_rooms` | `COUNT(id) WHERE status = 'ACTIVE' AND expiresAt > NOW()`. | **100% Real**. Stale rooms automatically expire. |
| **Retention Metrics** | Beta Analytics Service | `localStorage['aspire_beta_events']` / server sync | Strictly counts: `LESSON_COMPLETED`, `PRACTICE_SESSION_COMPLETED`, `QUESTION_ANSWERED`, `RETEST_PASSED`, `MISTAKE_REPAIRED`, `REVISION_COMPLETED`, `TIMED_EXAM_COMPLETED`, `OPEN_LOOP_RESOLVED`. | **100% Real**. Opening circles or reading posts **does not** count toward retention. |

---

## 5. Academic Trust Verification & Provenance System

### Explicit 5-Tier Provenance Specification
Aspire1 eliminates social voting popularity engines in favor of strict academic provenance:
1. `COMMUNITY`: Student contribution. Unverified peer insight. Required disclaimer displayed: *"Community contribution — verify before relying on it."*
2. `AI_GENERATED`: Explanation or mnemonic synthesized by Study AI Orchestrator (`gpt-4o-mini`, Groq, or Gemini). Clearly badged: `AI Explanation`.
3. `PENDING_REVIEW`: Contribution submitted for Academic Council review via `[Request Review]` action or flagged by peer reports.
4. `VERIFIED`: Formally reviewed and confirmed by an identified academic moderator (e.g., *Dr. S. Ramanathan, Polity Expert*). Badged with gold shield.
5. `OFFICIAL`: Canonical TNPSC notifications, government gazettes, and official PYQ master keys.

### Academic Trust vs. Social Upvoting
- **Button Phrasing**: `[Useful for Learning (n)]` (Tamil: `[பயனுள்ளது]`).
- **No Social Ranking**: A post with 50 `Useful for Learning` marks **never** automatically transitions to `VERIFIED`.
- **Integrity Boundary**: Only an authorized academic moderator decision (`VERIFY`) can assign `VERIFIED` status, stamping the moderator ID, timestamp, and syllabus justification.

---

## 6. Moderator Review Queue & Workflow

### Workflow Specification
- **Queue Source**: Posts flagged by students (`WRONG_ACADEMIC_INFO`, `OFF_TOPIC`, `SPAM`, `HARASSMENT`) and posts submitted via `[Request Review]`.
- **Moderator Actions**:
  - `VERIFY`: Stamped as `VERIFIED` with syllabus justification. Added to immutable audit log.
  - `REJECT`: Flag dismissed; post remains `COMMUNITY` with rejection reason logged.
  - `REMOVE`: Inaccurate, misleading, or abusive post hidden immediately from community queries.
- **Privacy Enforcement**: The moderator dashboard strictly exposes only community content, report reasons, and syllabus notes. **Zero access** is granted to student private AI dialogues, academy documents, mistake notebooks, or personal readiness scores.

---

## 7. Real-Time Study Room Presence (SSE + Fallback)

### Architecture
- **Protocol**: HTTP Server-Sent Events (SSE) via `/api/community/rooms/:id/stream`.
- **Authentication**: Bearer JWT token verified on connection; unauthenticated requests receive `401 Unauthorized`.
- **Supported Events**:
  - `ROOM_MEMBER_JOINED`
  - `ROOM_MEMBER_LEFT`
  - `ROOM_MEMBER_PRESENCE_CHANGED`
  - `ROOM_MESSAGE_CREATED`
  - `ROOM_COMPLETED`
- **Heartbeat & Keep-Alive**: Server dispatches keep-alive ping comments every 15s. Sockets silent for > 45s are purged automatically.
- **Graceful Fallback**: `RoomRealtimeClient` maintains exponential backoff reconnection (1s, 2s, 4s, 8s, 16s). If SSE fails or network drops, it transitions **silently** to the 25s polling heartbeat. The student is never presented with an alarming *"Connection failed"* banner unless room functionality is genuinely broken.

---

## 8. OpenAI Provider Integration (`gpt-4o-mini`)

### Architecture & Security
- **Nested Adapter**: Integrated inside `StudyAiOrchestrator` alongside existing Groq (`qwen/qwen3.8-27b`) and Gemini (`gemini-2.5-flash`) adapters.
- **Client Invisibility**: UI interacts strictly with `StudyAiService` / `StudyAiOrchestrator`. Provider selection is completely invisible to aspirants.
- **Server-Only Secret**: `OPENAI_API_KEY` is loaded exclusively in Node (`process.env.OPENAI_API_KEY`). **Zero** client-side exposure (`NEXT_PUBLIC_*` or `VITE_*` strictly prohibited).
- **Model Choice**: `gpt-4o-mini` with strict JSON mode for short explanations, quick doubts, 5-question quizzes, answer evaluations, and micro-revisions.
- **Fallback Cascade**:
  $$\text{OpenAI (gpt-4o-mini)} \longrightarrow \text{Groq (qwen3.8-27b)} \longrightarrow \text{Gemini (2.5-flash)} \longrightarrow \text{Local Grounded Curriculum}$$
- **Academic Grounding Constraint**: System prompt explicitly enforces:
  > *"You are NOT the authority for official exam dates, government notifications, or official answer keys. Ground all explanations strictly in verified Tamil Nadu State Board (TNSCERT) textbooks and canonical TNPSC syllabus units."*

---

## 9. Verification & Regression Summary

| Test Suite | Scope | Target | Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Stage 7C Deterministic** | SSE, Provenance, Useful Marks, Moderator, OpenAI, Fallback, Continuity | 60 checks | 60/60 PASSED | **100% Clean** |
| **Stage 7C Multi-Viewport Chromium** | 5 viewports (375x812, 390x844, 430x932, 768x1024, 1280x800) | 95 checks | 95/95 PASSED | **100% Clean** |
| **Stage 7B Multi-Viewport Chromium** | 5 viewports regression (Home capsule, Rooms, Library continuity) | 80 checks | 80/80 PASSED | **100% Clean** |
| **Stage 1-7B Regression** | Foundation, Spatial, Practice, Adaptive, AI Teacher, Preparation OS, Circles | All prior stages | 100% PASSED | **Zero Regression** |
| **Console Errors** | Client runtime logs across all 5 viewports | 0 errors | 0 errors | **Verified** |
| **Horizontal Overflow** | Scroll width vs viewport width | 0 overflow | 0 overflow | **Verified** |
| **Touch Targets** | Mobile touch targets | >= 44px | >= 44px | **Verified** |
| **Git Policy** | Repository state | 0 commits / 0 pushes | 0 commits / 0 pushes | **Maintained** |

---

## 10. Recommendations for Stage 7D

1. **Closed Cohort Deployment**: Provision a private staging environment with real TNPSC aspirants across the 6 cohorts to execute the 9-task non-coached beta protocol.
2. **Audio/Haptic Focus Pings**: For study rooms, add optional gentle chime cues at the 5-minute remaining mark and session completion.
3. **Academy Portion Verification Tagging**: Allow academy faculty or verified mentors to batch-verify student mnemonics matching specific coaching test portions.
