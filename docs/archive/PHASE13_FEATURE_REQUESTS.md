# AuraPrep Phase 13 — Feature Request Log & Evaluation Matrix

**Policy on Feature Expansion:**  
During the closed beta, **zero new features are to be implemented automatically**. User requests must be logged, correlated with actual observed behavioural friction, and evaluated on pedagogical value vs product dilution risk.

---

## Pre-Beta Anticipated & Cohort Feature Requests

| Request | User Reason | Frequency | Observed Evidence | Potential Value | Risk | Decision |
|---|---|:---:|---|---|---|---|
| **Audio Pronunciation of Tamil Technical Terms** | *"Some Tamil grammar words like வேற்றுமை உருபுகள் or அண்மை விளி are hard to pronounce for English-medium beginners."* | Emerging (Anticipated in Persona B/C) | Students pause or hesitate when reading complex classical Tamil terms in lesson cards. | **High:** Improves confidence and sensory memory for non-native Tamil readers. | Low: Simple text-to-speech or pre-recorded clips; does not alter syllabus truth. | **LOGGED FOR PHASE 14.** Do not build during Phase 13; observe if it blocks comprehension during closed testing. |
| **Downloadable PDF Study Summaries** | *"I want to print out the lesson notes and read them on paper during my bus commute."* | Common | Aspirants frequently download PDFs from Telegram channels for offline reading. | **Medium:** Helps offline aspirants who prefer paper annotations. | Medium: High maintenance for PDF formatting; may distract from adaptive spaced recall on platform. | **REJECTED FOR BETA.** The web app is fully offline-resilient with IndexedDB; encourage offline app usage first. |
| **Direct WhatsApp / Telegram Group Link** | *"Can you add a link to join an AuraPrep WhatsApp group for discussion?"* | High in external surveys | Government exam candidates rely heavily on peer peer channels for rumor and gossip sharing. | **Low / Negative:** Creates anxiety, gossip, unverified date rumors, and moderation overhead. | **Extreme Risk:** Directly violates AuraPrep's core trust promise ("No unverified claims; no peer anxiety"). | **STRICTLY REJECTED.** AuraPrep remains a focused, calm individual workspace. No peer chat or gossip groups. |
| **Custom Daily Goal Timer (e.g. Pomodoro 25m/5m)** | *"I want a stopwatch to beep every 25 minutes while studying my UP NEXT task."* | Moderate | Students use third-party timer apps alongside their study materials. | **Medium:** Supports focused study rhythm without leaving app. | Low: Minor UI widget; risk of cluttering clean lesson view. | **DEFERRED.** Focus first on whether students complete the recommended task durations before introducing timers. |
| **Full 200-Question 3-Hour Prelims Mock Simulation** | *"I want to take a full 3-hour mock test with all 200 questions just like the actual TNPSC exam hall."* | High among repeaters | Repeat candidates need endurance training for 3-hour physical examination seats. | **High:** Essential for final 4 weeks before actual exam date. | High: High question-bank volume required; cognitive exhaustion if attempted too early. | **PLANNED FOR PRE-EXAM PHASE.** Keep focused 10–25 question sectional tests during baseline beta validation. |
| **Dark / Light Theme Toggle** | *"I prefer reading black text on white paper background during daytime study."* | Low / Moderate | Some students find dark mode less familiar for long textbook reading. | **Medium:** Accessibility preference for reading comfort. | Low: Controlled CSS theme tokens. | **LOGGED FOR POST-BETA.** Maintain core 60-30-10 dark baseline during Phase 13 validation. |
| **Voice Query to AI Mentor** | *"Can I ask questions by speaking in Tamil rather than typing?"* | Moderate | Mobile users on the move prefer voice notes over Tamil keyboard typing. | **High:** Lowers barrier for aspirants without Tamil keyboard proficiency. | Medium: Requires speech-to-text API integration and latency management. | **DEFERRED.** Test text comprehension first. |

---

## Evaluation Rubric for Beta Feature Decisions

1. **Does this solve an observed blocker to understanding?** If no $\rightarrow$ Defer.
2. **Does this dilute the core promise (*"I know what to do today, what I'm learning, where my mistakes are, and what changed"*?)** If yes $\rightarrow$ Reject immediately.
3. **Does this add social comparison or anxiety?** If yes $\rightarrow$ Reject immediately.
4. **Is this requested by multiple independent participants exhibiting the same underlying failure mode?** If yes $\rightarrow$ Schedule for structured architectural review.
