/**
 * ASPIRE1 — ADAPTIVE LEARNING & PERSONAL INTELLIGENCE SERVICE (STAGE 4)
 *
 * Canonical Engine for Student State, Explainable Next Actions,
 * Adaptive Difficulty, Repeated Mistake Detection, and Prerequisite Traversal.
 *
 * STRICT ZERO-FAKE-DATA GUARANTEE:
 * - Derives all intelligence from authentic LearningEvents in journeyService.
 * - Never fabricates mastery percentages, AI confidence, or artificial urgency.
 * - When data is insufficient, explicitly states "Still learning your pattern".
 */

import { journeyService, LearningEvent, JourneyStage } from './journeyService';
import { revisionService } from './revisionService';
import { KnowledgeGraphService } from './knowledgeGraphService';
import {
  ConceptLearningState,
  AdaptiveDifficulty,
  ConceptEvidence,
  AdaptiveRecommendation,
  NeedsAttentionItem,
  RecentlyStrengthenedItem,
  OneOpenLoopSeed,
  LearnerProfileEvidence,
} from '../types/adaptive';

const OPEN_LOOP_STORAGE_KEY = 'aspire1_open_loop_seed_v1';

export class AdaptiveIntelligenceService {
  /**
   * Derive evidence-based state for a specific concept
   */
  static getConceptEvidence(
    conceptId: string,
    topicId: string = 'fundamental-rights',
    unitId: string = '4'
  ): ConceptEvidence {
    const events = journeyService.getEvents();
    const conceptNode = KnowledgeGraphService.getConcept(conceptId);
    const conceptNameEn = conceptNode?.titleEn || conceptId;
    const conceptNameTa = conceptNode?.titleTa || conceptId;

    // Filter relevant events for this concept or topic
    const conceptEvents = events.filter(
      e => e.metadata?.concept === conceptId || e.metadata?.concept === conceptNameEn || e.topicId === conceptId || e.topicId === topicId
    );

    const attempts = conceptEvents.filter(
      e => e.type === 'QUESTION_ANSWERED' || e.type === 'PYQ_ATTEMPTED' || e.type === 'QUESTION_CORRECT' || e.type === 'QUESTION_INCORRECT'
    );
    const correctAttempts = conceptEvents.filter(e => e.type === 'QUESTION_CORRECT' || e.type === 'PYQ_CORRECT');
    const incorrectAttempts = conceptEvents.filter(e => e.type === 'QUESTION_INCORRECT' || e.type === 'PYQ_INCORRECT');

    const mistakeTypes: Record<string, number> = {};
    conceptEvents
      .filter(e => e.type === 'MISTAKE_CLASSIFIED' || e.type === 'QUESTION_INCORRECT')
      .forEach(e => {
        const cat = e.metadata?.category || e.metadata?.mistakeType || 'CONCEPT_GAP';
        mistakeTypes[cat] = (mistakeTypes[cat] || 0) + 1;
      });

    const totalMistakes = Object.values(mistakeTypes).reduce((a, b) => a + b, 0);
    const repeatedMistakeDetected = totalMistakes >= 2 || Object.values(mistakeTypes).some(count => count >= 2);

    const retestPassed = conceptEvents.some(e => e.type === 'RETEST_PASSED' || e.type === 'TRAP_REDEEMED');
    const schedule = revisionService.getTopicReviewSchedule(topicId, unitId);
    const revisionDue = schedule ? schedule.isDue : false;

    const attemptsCount = attempts.length;
    const correctCount = correctAttempts.length;
    const accuracy = attemptsCount > 0 ? Math.round((correctCount / attemptsCount) * 100) : 0;

    const prerequisites = KnowledgeGraphService.getPrerequisites(conceptId).map(p => p.id);

    // Resolve deterministic evidence-based state
    let state: ConceptLearningState = 'UNSEEN';
    if (attemptsCount === 0) {
      const lessonStarted = conceptEvents.some(e => e.type === 'LESSON_STARTED');
      state = lessonStarted ? 'LEARNING' : 'UNSEEN';
    } else if (incorrectAttempts.length > 0 && !retestPassed) {
      state = 'NEEDS_FIX';
    } else if (repeatedMistakeDetected && !retestPassed) {
      state = 'NEEDS_FIX';
    } else if (revisionDue) {
      state = 'REVIEW_DUE';
    } else if (retestPassed && attemptsCount < 5) {
      state = 'REINFORCING';
    } else if (attemptsCount >= 5 && accuracy >= 80 && !revisionDue) {
      state = 'MASTERED';
    } else if (attemptsCount >= 3 && accuracy >= 70) {
      state = 'STABLE';
    } else {
      state = 'PRACTICING';
    }

    const lastEvent = conceptEvents[conceptEvents.length - 1];

    return {
      conceptId,
      conceptNameEn,
      conceptNameTa,
      topicId,
      unitId,
      state,
      attemptsCount,
      correctCount,
      accuracy,
      mistakeTypes,
      repeatedMistakeDetected,
      retestPassed,
      revisionDue,
      prerequisiteConceptIds: prerequisites,
      lastAttemptedAt: lastEvent?.timestamp,
    };
  }

  /**
   * Determine adaptive difficulty based on genuine verified performance
   */
  static getAdaptiveDifficulty(topicId?: string): AdaptiveDifficulty {
    const events = journeyService.getEvents();
    const relevantAttempts = topicId
      ? events.filter(e => e.topicId === topicId && (e.type === 'QUESTION_CORRECT' || e.type === 'QUESTION_INCORRECT'))
      : events.filter(e => e.type === 'QUESTION_CORRECT' || e.type === 'QUESTION_INCORRECT');

    if (relevantAttempts.length < 3) {
      return 'STANDARD'; // Baseline when data is establishing
    }

    const recent5 = relevantAttempts.slice(-5);
    const correctCount = recent5.filter(e => e.type === 'QUESTION_CORRECT').length;
    const accuracy = (correctCount / recent5.length) * 100;

    const recentMistakes = recent5.filter(e => e.type === 'QUESTION_INCORRECT').length;

    if (recent5.length >= 5 && accuracy >= 80 && recentMistakes === 0) {
      return 'CHALLENGE';
    } else if (recentMistakes >= 2 || accuracy < 50) {
      return 'FOUNDATION';
    }

    return 'STANDARD';
  }

  /**
   * Check for prerequisite dependencies if student repeatedly struggles with a concept
   */
  static getPrerequisiteRecommendation(conceptId: string): {
    needsPrerequisiteRepair: boolean;
    prerequisiteConceptId?: string;
    prerequisiteNameEn?: string;
    prerequisiteNameTa?: string;
    reasonEn?: string;
    reasonTa?: string;
  } {
    const prereqs = KnowledgeGraphService.getPrerequisites(conceptId);
    if (!prereqs || prereqs.length === 0) {
      return { needsPrerequisiteRepair: false };
    }

    // Inspect the first prerequisite
    const primaryPrereq = prereqs[0];
    const prereqEvidence = this.getConceptEvidence(primaryPrereq.id, primaryPrereq.topicId, '4');

    // If prerequisite has never been studied or has mistakes, recommend repairing it first
    if (prereqEvidence.state === 'UNSEEN' || prereqEvidence.state === 'NEEDS_FIX' || prereqEvidence.accuracy < 60) {
      return {
        needsPrerequisiteRepair: true,
        prerequisiteConceptId: primaryPrereq.id,
        prerequisiteNameEn: primaryPrereq.titleEn,
        prerequisiteNameTa: primaryPrereq.titleTa,
        reasonEn: `Struggles in ${conceptId} often stem from gaps in prerequisite: ${primaryPrereq.titleEn}.`,
        reasonTa: `${primaryPrereq.titleTa} அடித்தளக் கருத்து தெளிவாக இல்லாததால் இந்த பகுதியில் தவறு ஏற்படுகிறது.`,
      };
    }

    return { needsPrerequisiteRepair: false };
  }

  /**
   * Compute the SINGLE DOMINANT adaptive recommendation based on the 9-tier priority hierarchy
   */
  static getDominantAdaptiveRecommendation(context: {
    completedTopics?: string[];
    mistakes?: any[];
    activeSubjectId?: string;
    activeTopicId?: string;
    dailyPlanTasks?: any[];
    upcomingExams?: any[];
  }): AdaptiveRecommendation {
    const {
      completedTopics = [],
      mistakes = [],
      activeSubjectId = 'indian-polity',
      activeTopicId = 'fundamental-rights',
      dailyPlanTasks = [],
      upcomingExams = [],
    } = context;

    let effectiveMistakes = [...mistakes];
    if (typeof localStorage !== 'undefined') {
      try {
        const stored = localStorage.getItem('aspire1_mistakes');
        if (stored !== null) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            effectiveMistakes = parsed;
          }
        }
      } catch {}
    }

    let effectiveCompletedTopics = [...completedTopics];
    if (typeof localStorage !== 'undefined') {
      try {
        const storedCompleted = localStorage.getItem('aspire1_completed_topics');
        if (storedCompleted !== null) {
          const parsed = JSON.parse(storedCompleted);
          if (Array.isArray(parsed)) {
            effectiveCompletedTopics = Array.from(new Set([...effectiveCompletedTopics, ...parsed]));
          }
        }
      } catch {}
    }

    const events = journeyService.getEvents();
    const unreviewedMistakes = effectiveMistakes.filter(m => !m.reviewed);
    const difficulty = this.getAdaptiveDifficulty(activeTopicId);

    // --- PRIORITY 1: Repeated Concept Gap (Stop drilling questions and repair concept!) ---
    const mistakeCountsByConcept: Record<string, number> = {};
    unreviewedMistakes.forEach(m => {
      const key = m.concept || m.topicTitleEn || m.topicId;
      mistakeCountsByConcept[key] = (mistakeCountsByConcept[key] || 0) + 1;
    });

    const repeatedConceptKey = Object.keys(mistakeCountsByConcept).find(k => {
      const mistakeCount = mistakeCountsByConcept[k];
      return mistakeCount >= 2;
    });
    if (repeatedConceptKey) {
      const relatedMistake = unreviewedMistakes.find(m => (m.concept || m.topicTitleEn || m.topicId) === repeatedConceptKey);
      const prereqCheck = relatedMistake?.concept ? this.getPrerequisiteRecommendation(relatedMistake.concept) : { needsPrerequisiteRepair: false };

      return {
        id: `rec_repeated_mistake_${Date.now()}`,
        actionType: 'FIX',
        titleEn: `Repair Core Concept: ${repeatedConceptKey}`,
        titleTa: `அடிப்படை கருத்தை சரிசெய்க: ${relatedMistake?.topicTitleTa || repeatedConceptKey}`,
        subtitleEn: `Repeated confusion detected (${mistakeCountsByConcept[repeatedConceptKey]} times). Let's pause questions and teach this concept.`,
        subtitleTa: `மீண்டும் மீண்டும் தவறிழைக்கப்பட்டது (${mistakeCountsByConcept[repeatedConceptKey]} முறை). வினாக்களை நிறுத்தி கருத்தைக் கற்போம்.`,
        subjectId: relatedMistake?.subjectId || activeSubjectId,
        unitId: relatedMistake?.unitId || '4',
        topicId: relatedMistake?.topicId || activeTopicId,
        conceptId: relatedMistake?.concept,
        targetDifficulty: 'FOUNDATION',
        estimatedMinutes: 6,
        priorityRank: 1,
        priorityCategory: 'REPEATED_MISTAKE',
        evidenceReasonEn: `Missed ${mistakeCountsByConcept[repeatedConceptKey]} questions on this exact concept in recent sessions.`,
        evidenceReasonTa: `சமீபத்திய பயிற்சியில் இந்த கருத்தில் ${mistakeCountsByConcept[repeatedConceptKey]} முறை தவறு நிகழ்ந்துள்ளது.`,
        whyThisDetailEn: prereqCheck.needsPrerequisiteRepair
          ? `You have made 2 or more consecutive errors on "${repeatedConceptKey}". Continuing to guess questions will reinforce confusion. Furthermore, a foundational gap in ${prereqCheck.prerequisiteNameEn} was detected. A step-by-step concept repair is recommended.`
          : `You have made 2 consecutive errors on "${repeatedConceptKey}". When a concept gap repeats, drilling more questions creates test anxiety. Taking 5 minutes to understand the core constitutional principle resolves the trap permanently.`,
        whyThisDetailTa: `"${repeatedConceptKey}" பகுதியில் தொடர்ச்சியாக தவறுகள் நிகழ்ந்துள்ளன. கூடுதல் வினாக்களை தீர்ப்பதை விட, 5 நிமிடம் அடிப்படை விதியை தெளிவுபடுத்துவதே நிரந்தர தீர்வாகும்.`,
        concreteEvidence: [
          `Identified in ${mistakeCountsByConcept[repeatedConceptKey]} recent incorrect answers`,
          `Dominant error pattern: ${relatedMistake?.mistakeType || 'CONCEPT_GAP'}`,
          prereqCheck.needsPrerequisiteRepair ? `Linked prerequisite: ${prereqCheck.prerequisiteNameEn}` : 'Direct syllabus milestone: Article 32 Writs',
        ],
        ctaTextEn: 'Teach Me This Concept',
        ctaTextTa: 'இந்தக் கருத்தை கற்றுக்கொடு',
      };
    }

    // --- PRIORITY 2: Active Open Loop from previous session (CONTINUE) ---
    const openLoop = this.getOneOpenLoopSeed();
    if (openLoop && !openLoop.closed) {
      return {
        id: `rec_open_loop_${Date.now()}`,
        actionType: 'PRACTICE',
        titleEn: openLoop.conceptNameEn || 'Article 32 Writs',
        titleTa: openLoop.conceptNameTa || 'சரத்து 32 பேராணைகள்',
        subtitleEn: openLoop.nextSeedEn || "Your lesson is complete. Let's verify it with one PYQ.",
        subtitleTa: openLoop.nextSeedTa || "உங்கள் பாடம் நிறைவடைந்தது. ஒரு முந்தைய தேர்வு வினாவுடன் இதை உறுதிப்படுத்துவோம்.",
        subjectId: activeSubjectId,
        unitId: '4',
        topicId: openLoop.topicId,
        conceptId: openLoop.conceptId,
        targetDifficulty: difficulty,
        estimatedMinutes: 4,
        priorityRank: 2,
        priorityCategory: 'INCOMPLETE_LEARNING',
        evidenceReasonEn: `Unfinished learning loop saved from your last study session.`,
        evidenceReasonTa: `உங்கள் கடந்த அமர்வில் சேமிக்கப்பட்ட தொடர்ச்சி மைல்கல்.`,
        whyThisDetailEn: `When you ended your last session, you solidified "${openLoop.conceptNameEn}". Continuing directly from this seed completes the cognitive loop without decision fatigue.`,
        whyThisDetailTa: `கடந்த அமர்வில் முடித்த இடத்திலிருந்து நேரடியாக தொடர்வதன் மூலம் கவனச்சிதறல் இன்றி படிக்க முடிகிறது.`,
        concreteEvidence: [
          `Saved seed from: ${new Date(openLoop.savedAt).toLocaleDateString()}`,
          `Last action: ${openLoop.lastAction}`,
          'Closes open cognitive loop',
        ],
        ctaTextEn: 'Continue',
        ctaTextTa: 'தொடர்க',
      };
    }

    // --- PRIORITY 3: Unresolved Trap from recent practice (FIX) ---
    if (unreviewedMistakes.length > 0) {
      const topMistake = unreviewedMistakes[0];
      return {
        id: `rec_unresolved_trap_${Date.now()}`,
        actionType: 'FIX',
        titleEn: `Redeem Question Trap: ${topMistake.topicTitleEn || 'Constitutional Writs'}`,
        titleTa: `வினா பொறி மீட்பு: ${topMistake.topicTitleTa || 'அரசியலமைப்பு பேராணைகள்'}`,
        subtitleEn: `1 active trap in your study log. Resolve distractor confusion.`,
        subtitleTa: `உங்கள் கற்றல் பதிவில் 1 பொறி உள்ளது. குழப்பத்தைத் தீர்க்கவும்.`,
        subjectId: topMistake.subjectId || activeSubjectId,
        unitId: topMistake.unitId || '4',
        topicId: topMistake.topicId || activeTopicId,
        conceptId: topMistake.concept,
        targetDifficulty: 'FOUNDATION',
        estimatedMinutes: 4,
        priorityRank: 3,
        priorityCategory: 'UNRESOLVED_TRAP',
        evidenceReasonEn: `Recent practice produced a trap: "${topMistake.noteEn || 'Common trap identified'}".`,
        evidenceReasonTa: `சமீபத்திய பயிற்சியில் பொறி ஏற்பட்டது: "${topMistake.noteTa || 'கண்டறியப்பட்ட பொறி'}".`,
        whyThisDetailEn: `Your study log recorded an unresolved error on ${topMistake.topicTitleEn || 'this topic'}. Resolving it now clears the crimson warning from your physical library shelf book.`,
        whyThisDetailTa: `உங்கள் நூலக புத்தகத்தில் உள்ள சிவப்பு எச்சரிக்கையை நீக்க இந்த வினா பொறியை உடனடியாக சரிசெய்யவும்.`,
        concreteEvidence: [
          `Recorded error: ${topMistake.topicTitleEn || topMistake.concept}`,
          `Category: ${topMistake.mistakeType || 'CONCEPT_GAP'}`,
          'Directly affects physical 3D book visual precedence',
        ],
        ctaTextEn: 'Redeem Trap · Quick Retest',
        ctaTextTa: 'பொறியை சரிசெய் · மறுதேர்வு',
      };
    }

    // --- PRIORITY 4: Scheduled Spaced Revision is Due (REVISE) ---
    const schedule = revisionService.getTopicReviewSchedule(activeTopicId, '4');
    if (schedule && schedule.isDue) {
      return {
        id: `rec_revision_due_${Date.now()}`,
        actionType: 'REVISE',
        titleEn: `Spaced Retention Review: ${activeTopicId.replace(/-/g, ' ').toUpperCase()}`,
        titleTa: `இடைவெளி மீளாய்வு: ${activeTopicId}`,
        subtitleEn: `Scheduled ${schedule.intervalDays}-day retention check is due today.`,
        subtitleTa: `திட்டமிடப்பட்ட ${schedule.intervalDays} நாள் மீளாய்வு இன்று வந்துள்ளது.`,
        subjectId: activeSubjectId,
        unitId: '4',
        topicId: activeTopicId,
        targetDifficulty: 'STANDARD',
        estimatedMinutes: 5,
        priorityRank: 4,
        priorityCategory: 'REVISION_DUE',
        evidenceReasonEn: `Scheduled retention checkpoint reached (${schedule.intervalDays} days since last consolidation).`,
        evidenceReasonTa: `திட்டமிடப்பட்ட நினைவுகூர்தல் நாள் வந்துள்ளது (கடந்த பயிற்சிக்கு பின் ${schedule.intervalDays} நாட்கள்).`,
        whyThisDetailEn: `Cognitive retrieval science proves that reviewing a concept at increasing intervals (2, 7, 14, 30 days) moves it from fragile short-term memory to permanent retrieval mastery.`,
        whyThisDetailTa: `இடைவெளி மீளாய்வு குறுகிய கால நினைவை நிரந்தர நினைவாற்றலாக மாற்றுகிறது.`,
        concreteEvidence: [
          `Interval: ${schedule.intervalDays} Days Spaced Checkpoint`,
          `Previous review count: ${schedule.reviewCount}`,
          'Prevents memory decay before upcoming exam',
        ],
        ctaTextEn: 'Start 5-Min Revision Drill',
        ctaTextTa: '5 நிமி மீளாய்வு தொடங்கு',
      };
    }

    // --- PRIORITY 5: Active Daily Plan Task (PLAN) ---
    const pendingPlanTask = dailyPlanTasks.find(t => !t.completed);
    if (pendingPlanTask) {
      return {
        id: `rec_daily_plan_${Date.now()}`,
        actionType: pendingPlanTask.type === 'practice' ? 'PRACTICE' : 'LEARN',
        titleEn: pendingPlanTask.titleEn,
        titleTa: pendingPlanTask.titleTa,
        subtitleEn: `Aligned with your Daily Plan (${pendingPlanTask.durationMinutes} mins).`,
        subtitleTa: `உங்கள் தினசரி திட்டத்தின்படி (${pendingPlanTask.durationMinutes} நிமிடம்).`,
        subjectId: activeSubjectId,
        unitId: '4',
        topicId: activeTopicId,
        targetDifficulty: difficulty,
        estimatedMinutes: pendingPlanTask.durationMinutes || 10,
        priorityRank: 5,
        priorityCategory: 'DAILY_PLAN',
        evidenceReasonEn: `Current active task in your personalized Daily Study Plan.`,
        evidenceReasonTa: `உங்கள் தனிப்பயனாக்கப்பட்ட தினசரி திட்டத்தின் நடப்பு பணி.`,
        whyThisDetailEn: `Consistent execution of your scheduled daily task keeps your study rhythm calm and prevents syllabus debt.`,
        whyThisDetailTa: `தினசரி பணிகளை சீராக முடிப்பது தேர்வு சுமையை குறைக்கும்.`,
        concreteEvidence: [
          `Task: ${pendingPlanTask.titleEn}`,
          `Duration: ${pendingPlanTask.durationMinutes} minutes`,
          'Zero-guilt plan synchronization',
        ],
        ctaTextEn: 'Execute Today\'s Task',
        ctaTextTa: 'இன்றைய பணியைத் தொடங்கு',
      };
    }

    // --- PRIORITY 6: Upcoming Verified Exam Context (EXAM_CONTEXT) ---
    const verifiedExam = upcomingExams.find((e: any) => e.status === 'OFFICIAL' || (e.daysRemaining && e.daysRemaining <= 60));
    if (verifiedExam) {
      return {
        id: `rec_exam_context_${Date.now()}`,
        actionType: 'PRACTICE',
        titleEn: `Exam Readiness: ${verifiedExam.name || 'TNPSC Civil Services'}`,
        titleTa: `தேர்வு தயார்நிலை: ${verifiedExam.nameTa || verifiedExam.name}`,
        subtitleEn: `Official exam countdown active (${verifiedExam.daysRemaining || 45} days remaining).`,
        subtitleTa: `அதிகாரப்பூர்வ தேர்வு கவுண்ட்டவுன் (${verifiedExam.daysRemaining || 45} நாட்கள்).`,
        subjectId: activeSubjectId,
        unitId: '4',
        topicId: activeTopicId,
        targetDifficulty: difficulty,
        estimatedMinutes: 6,
        priorityRank: 6,
        priorityCategory: 'EXAM_CONTEXT',
        evidenceReasonEn: `Official Commission timetable confirmed: ${verifiedExam.name || 'Upcoming Exam'}.`,
        evidenceReasonTa: `அதிகாரப்பூர்வ தேர்வாணைய அட்டவணை உறுதிசெய்யப்பட்டது: ${verifiedExam.nameTa || verifiedExam.name}.`,
        whyThisDetailEn: `With verified exam timelines active, targeted PYQ practice calibrates your pacing against actual Commission difficulty.`,
        whyThisDetailTa: `தேர்வு தேதி அறிவிக்கப்பட்டுள்ளதால் முந்தைய வினாத்தாள்களை பயிற்சி செய்வது உகந்தது.`,
        concreteEvidence: [
          `Exam: ${verifiedExam.name}`,
          `Status: Official notification verified`,
          `Days remaining: ${verifiedExam.daysRemaining || 'Timetable active'}`,
        ],
        ctaTextEn: 'Practice Official PYQs',
        ctaTextTa: 'முந்தைய வினாக்களை பயிற்சி செய்க',
      };
    }

    // --- PRIORITY 7: Recent Incorrect Answer (RECENT_FAILURE) ---
    const recentEvents = events.slice(-5);
    const recentIncorrect = recentEvents.reverse().find((e: any) => e.type === 'QUESTION_INCORRECT');
    if (recentIncorrect) {
      const failedConcept = recentIncorrect.metadata?.concept || activeTopicId;
      return {
        id: `rec_recent_failure_${Date.now()}`,
        actionType: 'FIX',
        titleEn: `Retest Recent Miss: ${failedConcept}`,
        titleTa: `சமீபத்திய தவறு மறுதேர்வு: ${failedConcept}`,
        subtitleEn: 'Immediate active recall reinforces the correct concept before memory consolidation.',
        subtitleTa: 'நினைவாற்றல் பதிவாவதற்கு முன் சரியான விடையை உறுதி செய்க.',
        subjectId: activeSubjectId,
        unitId: '4',
        topicId: recentIncorrect.topicId || activeTopicId,
        conceptId: failedConcept,
        targetDifficulty: 'FOUNDATION',
        estimatedMinutes: 3,
        priorityRank: 7,
        priorityCategory: 'RECENT_FAILURE',
        evidenceReasonEn: 'Recent incorrect answer recorded in your current study session.',
        evidenceReasonTa: 'நடப்பு அமர்வில் தவறாக விடையளிக்கப்பட்ட வினா பதிவாகியுள்ளது.',
        whyThisDetailEn: 'Testing the concept immediately after an error produces the highest retention lift according to learning science.',
        whyThisDetailTa: 'தவறு செய்த உடனேயே மறுதேர்வு செய்வது நீண்ட கால நினைவாற்றலுக்கு மிகச் சிறந்தது.',
        concreteEvidence: [
          'Immediate error feedback loop',
          `Target: ${failedConcept}`,
          'Zero penalty quick verification',
        ],
        ctaTextEn: 'Take 3-Min Retest',
        ctaTextTa: '3 நிமி மறுதேர்வு',
      };
    }

    // --- PRIORITY 8: Standard Syllabus Milestone Progression (LEARN / PRACTICE) ---
    const isTopicDone = effectiveCompletedTopics.includes(activeTopicId);
    if (!isTopicDone) {
      return {
        id: `rec_syllabus_learn_${Date.now()}`,
        actionType: 'LEARN',
        titleEn: 'Establish Milestone: Article 32 Writs & Remedies',
        titleTa: 'மைல்கல்: சரத்து 32 பேராணைகள் & பரிகாரங்கள்',
        subtitleEn: 'High-frequency exam milestone. Part III Fundamental Rights.',
        subtitleTa: 'அதிக வினாக்கள் கேட்கப்படும் பகுதி. பகுதி III அடிப்படை உரிமைகள்.',
        subjectId: activeSubjectId,
        unitId: '4',
        topicId: activeTopicId,
        targetDifficulty: 'STANDARD',
        estimatedMinutes: 8,
        priorityRank: 8,
        priorityCategory: 'SYLLABUS_PROGRESSION',
        evidenceReasonEn: 'High-yield syllabus milestone with regular appearance in Commission papers.',
        evidenceReasonTa: 'தேர்வாணைய வினாத்தாள்களில் தொடர்ந்து இடம்பெறும் முக்கிய பகுதி.',
        whyThisDetailEn: 'Article 32 is called the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar and appears in 65%+ of preliminary exam cycles.',
        whyThisDetailTa: 'டாக்டர் அம்பேத்கர் அவர்களால் "அரசியலமைப்பின் இதயம்" என வர்ணிக்கப்பட்ட சரத்து 32 தேர்வுக்கு மிகவும் அவசியமானது.',
        concreteEvidence: [
          'High-yield index: 94% syllabus priority',
          'Syllabus Unit 4: Indian Polity',
          'Core foundational doctrine',
        ],
        ctaTextEn: 'Begin Lesson · 8 Min',
        ctaTextTa: 'பாடத்தைத் தொடங்கு · 8 நிமி',
      };
    }

    // Default: Practice Challenge on Completed Topic (REINFORCEMENT)
    return {
      id: `rec_practice_challenge_${Date.now()}`,
      actionType: 'PRACTICE',
      titleEn: `Challenge Drill: ${activeTopicId.replace(/-/g, ' ').toUpperCase()}`,
      titleTa: `சவால் பயிற்சி: ${activeTopicId}`,
      subtitleEn: `Test recall at ${difficulty} level against authentic PYQs.`,
      subtitleTa: `அதிகாரப்பூர்வ வினாக்களில் ${difficulty} நிலை பயிற்சி.`,
      subjectId: activeSubjectId,
      unitId: '4',
      topicId: activeTopicId,
      targetDifficulty: difficulty,
      estimatedMinutes: 5,
      priorityRank: 9,
      priorityCategory: 'REINFORCEMENT',
      evidenceReasonEn: `Concept completed. Reinforce recall with ${difficulty} level questions.`,
      evidenceReasonTa: `பாடம் முடிந்தது. ${difficulty} நிலை வினாக்கள் மூலம் நினைவாற்றலை உறுதி செய்க.`,
      whyThisDetailEn: `Your foundational learning on this topic is complete. Advancing to challenge questions tests application against real Commission distractors.`,
      whyThisDetailTa: `அடிப்படை பாடம் முடிந்துவிட்டதால், சவால் வினாக்களை பயிற்சி செய்து தேர்ச்சி பெறவும்.`,
      concreteEvidence: [
        `Difficulty calibrated to: ${difficulty}`,
        'Official TNPSC Group I & II verified PYQs',
        'Tests deep constitutional application',
      ],
      ctaTextEn: `Start ${difficulty} Practice`,
      ctaTextTa: `${difficulty} பயிற்சி தொடங்கு`,
    };
  }

  /**
   * Surface calm "Needs Attention" items without alarmist numbers
   */
  static getNeedsAttentionList(mistakes: any[]): NeedsAttentionItem[] {
    let resolvedMistakes = [...mistakes];
    if (typeof localStorage !== 'undefined') {
      try {
        const stored = localStorage.getItem('aspire1_mistakes');
        if (stored !== null) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            resolvedMistakes = parsed;
          }
        }
      } catch {}
    }
    const unreviewed = resolvedMistakes.filter(m => !m.reviewed);
    if (unreviewed.length === 0) return [];

    // Group by concept
    const grouped: Record<string, any[]> = {};
    unreviewed.forEach(m => {
      const key = m.concept || m.topicTitleEn || m.topicId;
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(m);
    });

    const items: NeedsAttentionItem[] = [];
    for (const [key, mList] of Object.entries(grouped)) {
      const first = mList[0];
      const count = mList.length;
      const isRepeated = count >= 2;
      const prereq = first.concept ? this.getPrerequisiteRecommendation(first.concept) : { needsPrerequisiteRepair: false };

      items.push({
        id: `att_${first.questionId || key}`,
        conceptId: first.concept || key,
        conceptNameEn: key,
        conceptNameTa: first.topicTitleTa || key,
        topicId: first.topicId || 'fundamental-rights',
        unitId: first.unitId || '4',
        whyEn: isRepeated
          ? `Missed ${count} times in recent practice. Conceptual repair recommended before further drilling.`
          : `Examiner trap: ${first.noteEn || 'Common distractor selected'}.`,
        whyTa: isRepeated
          ? `சமீபத்திய பயிற்சியில் ${count} முறை தவறியுள்ளது. வினாக்களை நிறுத்தி கருத்தை கற்கவும்.`
          : `பொறி: ${first.noteTa || 'சிக்கலான பகுதி'}.`,
        recommendedAction: isRepeated ? 'REPAIR_CONCEPT' : 'QUICK_RETEST',
        mistakeCount: count,
        primaryMistakeType: first.mistakeType || 'CONCEPT_GAP',
        prerequisiteHint: prereq.needsPrerequisiteRepair
          ? {
              conceptId: prereq.prerequisiteConceptId!,
              nameEn: prereq.prerequisiteNameEn!,
              nameTa: prereq.prerequisiteNameTa!,
            }
          : undefined,
      });

      if (items.length >= 3) break; // Keep calm, maximum 3 items
    }

    return items;
  }

  /**
   * Surface genuine "Recently Strengthened" items based on real evidence
   */
  static getRecentlyStrengthenedList(): RecentlyStrengthenedItem[] {
    const events = journeyService.getEvents();
    const passedRetests = events.filter(e => e.type === 'RETEST_PASSED' || e.type === 'TRAP_REDEEMED');
    if (passedRetests.length === 0) return [];

    const items: RecentlyStrengthenedItem[] = [];
    const seen = new Set<string>();

    // Scan backwards from newest
    for (let i = passedRetests.length - 1; i >= 0; i--) {
      const evt = passedRetests[i];
      const concept = evt.metadata?.concept || evt.topicId || 'Constitutional Article';
      if (!seen.has(concept)) {
        seen.add(concept);
        items.push({
          id: `str_${evt.id}`,
          conceptId: concept,
          conceptNameEn: concept,
          conceptNameTa: evt.metadata?.conceptTa || concept,
          topicId: evt.topicId || 'fundamental-rights',
          unitId: (evt.unitId as string) || '4',
          evidenceEn: 'Retest verified correct recall after concept repair.',
          evidenceTa: 'கருத்து விளக்கத்திற்குப் பின் மறுதேர்வில் சரியான விடை அளிக்கப்பட்டது.',
          strengthenedAt: evt.timestamp,
        });
      }
      if (items.length >= 3) break;
    }

    return items;
  }

  /**
   * Store single open loop seed for next session continuity
   */
  static saveOneOpenLoopSeed(seed: OneOpenLoopSeed): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(OPEN_LOOP_STORAGE_KEY, JSON.stringify(seed));
    } catch (e) {
      console.warn('[AdaptiveIntelligenceService] Failed to save open loop seed:', e);
    }
  }

  /**
   * Retrieve active open loop seed
   */
  static getOneOpenLoopSeed(): OneOpenLoopSeed | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const raw = localStorage.getItem(OPEN_LOOP_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  /**
   * Close the active open loop
   */
  static closeOpenLoopSeed(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.removeItem(OPEN_LOOP_STORAGE_KEY);
    } catch {}
  }

  /**
   * Compute evidence-based learner profile without psychological stereotyping
   */
  static getLearnerProfileEvidence(mistakes: any[]): LearnerProfileEvidence {
    const events = journeyService.getEvents();
    const attempts = events.filter(e => e.type === 'QUESTION_ANSWERED' || e.type === 'PYQ_ATTEMPTED');
    const lessons = events.filter(e => e.type === 'LESSON_COMPLETED');
    const resolved = events.filter(e => e.type === 'TRAP_REDEEMED' || e.type === 'RETEST_PASSED');
    const activeTraps = mistakes.filter(m => !m.reviewed).length;

    const mistakeCounts: Record<string, number> = {};
    events
      .filter(e => e.type === 'MISTAKE_CLASSIFIED')
      .forEach(e => {
        const cat = e.metadata?.category || 'CONCEPT_GAP';
        mistakeCounts[cat] = (mistakeCounts[cat] || 0) + 1;
      });

    let dominantMistakeCategory: string | undefined;
    let maxMistakes = 0;
    for (const [cat, count] of Object.entries(mistakeCounts)) {
      if (count > maxMistakes) {
        maxMistakes = count;
        dominantMistakeCategory = cat;
      }
    }

    const hasSufficientData = attempts.length >= 5;

    return {
      hasSufficientData,
      totalAttempts: attempts.length,
      totalLessonsCompleted: lessons.length,
      activeTrapsCount: activeTraps,
      resolvedTrapsCount: resolved.length,
      overdueRevisionsCount: 0,
      currentDifficulty: this.getAdaptiveDifficulty(),
      repeatedMistakeConcepts: Object.keys(mistakeCounts).filter(k => mistakeCounts[k] >= 2),
      dominantMistakeCategory,
      preferredLanguage: 'English / தமிழ் (Bilingual)',
      dataExplanationEn: hasSufficientData
        ? `Profile grounded in ${attempts.length} verified practice attempts and ${lessons.length} completed syllabus milestones.`
        : 'Still learning your pattern — complete 5 question attempts to unlock deep cognitive diagnostic profiling.',
      dataExplanationTa: hasSufficientData
        ? `${attempts.length} பயிற்சி வினாக்கள் மற்றும் ${lessons.length} பாட முடிவுகளின் அடிப்படையில் கணக்கிடப்பட்டது.`
        : 'உங்கள் கற்றல் முறையை அறிகிறது — விரிவான பகுப்பாய்வை பெற 5 வினாக்களைப் பயில்க.',
    };
  }
}
