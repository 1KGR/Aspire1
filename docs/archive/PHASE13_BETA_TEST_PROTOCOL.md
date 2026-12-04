# AuraPrep Phase 13 — Closed Beta Testing Protocol & Moderator Guide

**Protocol Code:** AURAPREP-BETA-P13  
**Audience:** Real TNPSC Aspirants (5 to 10 participants)  
**Total Evaluation Period:** 7 Days (Day 1 Live Session + Independent Study Days 2–6 + Day 7 Debrief)  
**Session Length:**  
- **Day 1 Session:** 45 minutes (Onboarding + Tasks 1–10 + Post-Session Questions)  
- **Days 2–6:** Unmoderated natural study (15–60 min / day at student's own rhythm)  
- **Day 7 Session:** 25 minutes (Structured debrief interview)

---

## 1. Participant Recruitment & Selection

### Recruitment Criteria
Recruit 5 to 10 real aspirants preparing for the Tamil Nadu Public Service Commission examinations (Group II / IIA / IV). Ensure realistic representation across:
- **Beginners:** First-time aspirants studying independently at home.
- **Academy Enrolled:** Students attending offline or online coaching institutes (e.g. Suresh, Shankar, KingMakers).
- **Language Profiles:** Tamil-medium learning students and English-medium students preparing with Tamil general studies.
- **Time Constraints:** Full-time aspirants (2–4 hours/day) and working professionals (30–60 min/day).

---

## 2. Participant Consent & Ethical Guidelines

Prior to handing over the testing device, the moderator must read the following consent statement:
> *"Thank you for testing AuraPrep. We are testing the application, NOT testing you. There are no right or wrong answers. If you feel confused or stuck, that is a flaw in our design, not in your ability. Your study data is completely private, anonymous, and will not be shared with any coaching institute or public forum. You may stop testing at any time."*

### Privacy Handling
- Assign each participant an anonymous research identifier (e.g., `ASP-01`).
- Ensure no personal identity information (real phone numbers, passwords, real Aadhaar/OTR numbers) is entered into the test environment.
- Remind the participant that beta telemetry collects only anonymous navigation clicks and can be turned off in the Privacy screen.

---

## 3. Test Environment Setup

- **Device:** Standard Android mobile device (viewport 360px–412px) or laptop browser running Chrome.
- **Network:** Normal 4G mobile hotspot or standard broadband connection (to test real-world network latency).
- **Environment:** Quiet study setting (desk or library environment) without distractions.
- **Initial State:** Clean browser instance with clean cache or freshly reset participant session (`Permissions & Privacy -> Reset Beta Session`).

---

## 4. Strict Test Moderator Directives

### What the Moderator Must NEVER Do:
1. ❌ **Do NOT tell the user where to click.** Never point at a button or say *"Click the gold card."*
2. ❌ **Do NOT defend the UI.** If the participant says *"I don't know what this means,"* do not explain why the developers built it that way.
3. ❌ **Do NOT correct the user immediately.** If they take an unexpected navigation route, silently observe where they go and how they recover.
4. ❌ **Do NOT answer questions prematurely.** If the student asks *"Should I click this?"*, reflect the question back: *"What do you think will happen if you tap it?"*

### Allowed Moderator Prompts:
- *"What are you looking for right now?"*
- *"What did you expect to happen when you tapped that?"*
- *"What would you do next?"*
- *"Take your time — read the screen just as you would when studying alone."*

---

## 5. Day 1 Observational Procedure (Tasks 1 to 10)

The moderator gives only the prompt enclosed in quotes and records the result on the [`PHASE13_BETA_OBSERVATION_LOG.md`](file:///C:/Users/GURU_2204/.gemini/antigravity-ide/scratch/exam-prep-platform/PHASE13_BETA_OBSERVATION_LOG.md).

### TASK 1: Exam Selection
- **Prompt:** *"Please configure the application for the exam you are preparing for."*
- **Observation:** Does the participant distinguish Target Year from Experience Attempt? Is language selection understood?
- **Target Time:** $\le 90\text{ seconds}$.

### TASK 2: Determine Daily Focus
- **Prompt:** *"Looking at your home screen, show me what you think you should study right now."*
- **Observation:** Does the student immediately spot the **UP NEXT** card? Do they read the "Why this task?" reason?
- **Target Time:** $\le 10\text{ seconds}$.

### TASK 3: Start Recommended Lesson
- **Prompt:** *"Start the recommended lesson on Indian Polity Writs and review the key concept."*
- **Observation:** Do they read the concept explanation? Do they notice the memory hook / mnemonic? Do they complete the Quick Check?
- **Target Time:** $\le 3\text{ minutes}$.

### TASK 4: Answer Practice Question
- **Prompt:** *"Proceed to the practice section and solve the official past-year question."*
- **Observation:** Do they notice the official source badge (TNPSC Group II 2024 Q.42)? Do they engage with the question calmly?
- **Target Time:** $\le 2\text{ minutes}$.

### TASK 5: Mistake Diagnosis
- **Prompt:** *(If answered incorrectly or deliberately testing error flow)* *"Show me what you would do after getting this question wrong."*
- **Observation:** Does the student understand the mistake classification (Concept Gap vs Careless Error)? Do they see the Samacheer Kalvi textbook page citation? Do they attempt a retest?
- **Target Time:** $\le 90\text{ seconds}$.

### TASK 6: Upcoming Exam Milestones
- **Prompt:** *"Find out when your upcoming exam is scheduled and what stages remain in the exam cycle."*
- **Observation:** Do they navigate to Exam Calendar or Exam Details? Do they understand the 12-step official timeline?
- **Target Time:** $\le 30\text{ seconds}$.

### TASK 7: Official Trust & Provenance Check
- **Prompt:** *"Tell me whether this exam information is official government information or generated by an AI."*
- **Observation:** Does the student locate the official gazette notification citation? Do they understand the distinction between official commission announcements and AI teaching explanations?
- **Target Time:** $\le 30\text{ seconds}$.

### TASK 8: Change Detection Check
- **Prompt:** *"Check if there have been any recent official announcements or syllabus updates for your exam."*
- **Observation:** Do they spot the "Since Your Last Visit / What Changed" card on Home?
- **Target Time:** $\le 20\text{ seconds}$.

### TASK 9: Action Completion
- **Prompt:** *"The commission requires an action regarding your application. Show me what action you need to take."*
- **Observation:** Do they tap the action button? Does the button update to `✓ Action Completed`? Do they feel assured?
- **Target Time:** $\le 30\text{ seconds}$.

### TASK 10: Non-Punitive Recovery
- **Prompt:** *"Imagine you fell sick and missed two days of study. Show me what you would do now."*
- **Observation:** Do they see the "Welcome back — zero backlog, no guilt" banner? Does tapping "Start Fresh" reduce their anxiety?
- **Target Time:** $\le 20\text{ seconds}$.

---

## 6. Day 1 Post-Session Debrief Interview

Ask these exact 3 questions at the conclusion of Day 1:
1. *"What was confusing or frustrating during your session?"*
2. *"What felt genuinely useful compared to studying with PDF guides or Telegram channels?"*
3. *"What did you expect to happen on any screen that didn't happen?"*

---

## 7. Days 2 to 6 Natural Usage Guidelines

- Participants are given access to AuraPrep on their own phone or laptop.
- **Do NOT send artificial reminder emails, spam notifications, or calls.**
- Allow participants to voluntarily open the app or choose not to study.
- Automated anonymous events (`TODAY_VIEWED`, `TASK_COMPLETED`, `LESSON_STARTED`) record natural voluntary retention.

---

## 8. Day 7 Final Evaluation Interview

Conduct a 20-minute structured exit interview:
1. *"What did AuraPrep help you do over the past week?"*
2. *"What did you still use another app, textbook, or website for?"*
3. *"What made you want to come back on the days you studied?"*
4. *"What made you want to stop or close the app?"*
5. *"If you could completely remove one feature or section, what would it be?"*
6. *"If you were in charge of AuraPrep, what is the very first thing you would fix?"*
