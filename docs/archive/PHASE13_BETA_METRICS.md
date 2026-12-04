# AuraPrep Phase 13 — Beta Event Metrics & Funnel Definitions

**Metric Status:** Pre-Test Baseline Specification  
**Current Real Data Status:** **NOT YET AVAILABLE** *(Awaiting live testing with 5–10 real TNPSC aspirants)*  
**Purpose:** Define exact operational telemetry schemas, behavioural funnel milestones, retention cohort metrics, and privacy compliance rules. Zero synthetic or vanity data is fabricated.

---

## 1. Beta Event Schema & Definitions

All events conform to the strongly-typed `BetaEvent` model defined in [`src/types/beta.ts`](file:///C:/Users/GURU_2204/.gemini/antigravity-ide/scratch/exam-prep-platform/src/types/beta.ts):

| Event Name | Trigger Condition | Associated Route | Allowed Minimal Metadata |
|---|---|---|---|
| `ONBOARDING_STARTED` | User taps "Get Started" on Splash or lands on Welcome screen | `welcome` | `{ referrer?: string }` |
| `ONBOARDING_COMPLETED` | User finishes Initial Diagnostic and taps "Go to Dashboard" | `assessment` | `{ knowledgeLevel, targetYear, dailyMinutes }` |
| `EXAM_SELECTED` | User selects or toggles target exam | `exam-select` | `{ examId: string }` |
| `TARGET_CONFIGURED` | User adjusts target examination year or attempt strategy | `target-year` | `{ targetYear: number, isExperienceAttempt: boolean }` |
| `DIAGNOSTIC_STARTED` | User enters initial diagnostic evaluation | `assessment` | `{ questionCount: number }` |
| `DIAGNOSTIC_COMPLETED` | User submits diagnostic assessment | `assessment` | `{ score: number, accuracyPct: number }` |
| `TODAY_VIEWED` | User views Home Dashboard or Daily Plan tab | `home` / `today` | `{ totalTasksCount: number, planDate: string }` |
| `UP_NEXT_VIEWED` | Dominant UP NEXT focus task is rendered on screen | `home` | `{ taskId: string, durationMinutes: number, priority: string }` |
| `TASK_STARTED` | User taps "Start Task" on UP NEXT or Daily Plan item | `home` / `today` | `{ taskId: string, taskType: string }` |
| `TASK_COMPLETED` | Task marked done via "Done" button or completion trigger | `home` / `today` | `{ taskId: string, xpAwarded: number }` |
| `LESSON_STARTED` | User initiates concept study session | `learning-session` | `{ topicId: string, subjectId: string }` |
| `LESSON_COMPLETED` | User finishes concept reading and Quick Check | `learning-session` | `{ topicId: string, timeSpentSeconds: number }` |
| `QUESTION_ANSWERED` | User submits answer to practice question or PYQ | `practice-session` | `{ isCorrect: boolean, isPyq: boolean, topicId: string }` |
| `MISTAKE_CREATED` | Incorrect answer is recorded and categorized | `practice-session` | `{ category: string, topicId: string }` |
| `MISTAKE_REVIEWED` | User opens Mistake Notebook to inspect explanation & trap | `practice` | `{ mistakeId: string, category: string }` |
| `RETEST_STARTED` | User triggers "Retry Similar Question" on mistake | `practice` | `{ topicId: string }` |
| `RETEST_COMPLETED` | User answers retest challenge question | `practice` | `{ isSuccess: boolean }` |
| `EXAM_VIEWED` | User views official exam details or calendar | `exam-details` | `{ examId: string }` |
| `SOURCE_VIEWED` | User views official gazette source provenance badge | `exam-details` | `{ sourceId: string }` |
| `NOTIFICATION_VIEWED`| User navigates to Notification Center | `notification-center`| `{ unreadCount: number }` |
| `NOTIFICATION_ACTIONED`| User completes urgent action from notification | `notification-center`| `{ notifId: string, actionType: string }` |
| `WHAT_CHANGED_VIEWED` | User inspects "Since Your Last Visit" change card on Home | `home` | `{ changeCount: number }` |
| `PLAN_RECOVERY_STARTED`| User clicks "Start Fresh" after missed study days | `home` | `{ daysMissed?: number }` |

---

## 2. Core Behavioural Funnel Definition

The onboarding-to-retention funnel tracks whether a student progresses from discovery to independent learning without intervention:

```text
STAGE 1: Onboarding Started      (ONBOARDING_STARTED)
   ↓
STAGE 2: Onboarding Completed    (ONBOARDING_COMPLETED)
   ↓
STAGE 3: First Plan Viewed       (TODAY_VIEWED / UP_NEXT_VIEWED)
   ↓
STAGE 4: First Task Started      (TASK_STARTED)
   ↓
STAGE 5: First Lesson Completed  (LESSON_COMPLETED)
   ↓
STAGE 6: First Question Answered (QUESTION_ANSWERED)
   ↓
STAGE 7: Mistake Reviewed        (MISTAKE_REVIEWED)
   ↓
STAGE 8: Returned Day 2          (Natural return without artificial spam)
   ↓
STAGE 9: Returned Day 3          (Voluntary study rhythm)
   ↓
STAGE 10: Retained Day 7         (Complete 7-day validation)
```

### Funnel Performance Baseline

| Stage | Baseline Goal | Actual Result (Pre-Beta) |
|---|:---:|:---:|
| **Stage 1 $\rightarrow$ 2 (Onboarding Completion)** | $\ge 80\%$ | **NOT YET AVAILABLE** |
| **Stage 2 $\rightarrow$ 3 (First Plan Discovery)** | $\ge 90\%$ | **NOT YET AVAILABLE** |
| **Stage 3 $\rightarrow$ 4 (Time to First Task Start)** | $\le 45\text{ seconds}$ | **NOT YET AVAILABLE** |
| **Stage 4 $\rightarrow$ 5 (First Lesson Completion)** | $\ge 70\%$ | **NOT YET AVAILABLE** |
| **Stage 5 $\rightarrow$ 6 (Immediate Practice Bridge)** | $\ge 65\%$ | **NOT YET AVAILABLE** |
| **Stage 6 $\rightarrow$ 7 (Mistake Loop Engagement)** | $\ge 60\%$ | **NOT YET AVAILABLE** |
| **Stage 8 (Day 2 Voluntary Return)** | $\ge 50\%$ | **NOT YET AVAILABLE** |
| **Stage 9 (Day 3 Habit Formation)** | $\ge 40\%$ | **NOT YET AVAILABLE** |
| **Stage 10 (Day 7 Closed Beta Retention)** | $\ge 35\%$ | **NOT YET AVAILABLE** |

---

## 3. Longitudinal Retention Metrics (7-Day Cohort)

Retention will be measured through natural voluntary logins recorded by the server session logger:

| Day | Definition | Measurement Criteria | Status |
|---|---|---|:---:|
| **Day 1** | Baseline Onboarding & Initial Study Session | Completed at least 1 UP NEXT task or lesson | **PENDING TEST** |
| **Day 2** | Next-Day Voluntary Return | Opens app $\ge 12\text{ hours}$ after Day 1 without push prompt | **PENDING TEST** |
| **Day 3** | Mid-Week Habit Formation | Completes scheduled revision or daily practice | **PENDING TEST** |
| **Day 4** | Resilience Check | Manages missed day or continues normal pacing | **PENDING TEST** |
| **Day 5** | Exam Intelligence Check | Views Exam Watch / What Changed card | **PENDING TEST** |
| **Day 6** | Weakness & Mistake Remediation | Retests previously failed concept | **PENDING TEST** |
| **Day 7** | Evaluation Interview Day | Completes final 6 debrief questions | **PENDING TEST** |

---

## 4. Task Completion & Usability Metrics

| Metric | Target Operational Definition | Baseline Result |
|---|---|:---:|
| **Time to First Meaningful Action** | Seconds elapsed from completing onboarding to tapping UP NEXT | **NOT YET AVAILABLE** |
| **UP NEXT Clarity Score** | Percentage of participants who correctly identify the singular priority task without asking the moderator | **NOT YET AVAILABLE** |
| **"Why This Task?" Discovery Rate** | Percentage of participants who read the provenance/reason badge | **NOT YET AVAILABLE** |
| **Daily Plan Abandonment Rate** | Proportion of sessions where a task was started but left incomplete for $>24\text{ hours}$ | **NOT YET AVAILABLE** |
| **Mistake Loop Conversion** | Ratio of `RETEST_COMPLETED` to `MISTAKE_CREATED` | **NOT YET AVAILABLE** |
| **Change Notice Comprehension** | Participant can articulate what changed in simple words during Task 8 | **NOT YET AVAILABLE** |

---

## 5. Privacy & Data Minimization Guarantees

1. **Anonymous Participant Identifiers:** All events use randomly generated keys (`part_<nanoid>`). No names, emails, phone numbers, or IP addresses are written to event records.
2. **Zero Sensitive Data Ingestion:**
   - Passwords and OTP codes are strictly excluded at service boundaries.
   - Private academy document texts are never duplicated into event metadata.
   - Raw conversational AI strings are never stored in analytics events.
3. **Opt-Out Mechanism:** Any participant can instantly disable all event logging from the Permissions & Privacy screen (`PermissionsPrivacyPage.tsx`).
4. **Isolated Partitioning:** Each participant's event log is quarantined; cross-participant event queries are blocked.
