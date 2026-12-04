import {
  PracticeQuestion,
  PracticeSessionConfig,
  MockTest,
  MockResult,
  PerformanceTrendPoint,
  MistakeType
} from '../types';
import {
  VERIFIED_QUESTION_BANK,
  INITIAL_PERFORMANCE_TRENDS
} from '../data/questionBank';
import { AUTHENTIC_PYQ_REPOSITORY } from '../data/pyqSyllabusData';
import { AcademicPYQ } from '../types/pyq';
import { AdaptiveRecommendation } from '../types/adaptive';

export interface AnswerEvaluation {
  isCorrect: boolean;
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  keyConceptEn?: string;
  keyConceptTa?: string;
  commonTrapEn?: string;
  commonTrapTa?: string;
  diagnosedMistake?: {
    type: MistakeType;
    reasonEn: string;
    reasonTa: string;
    suggestionEn: string;
    suggestionTa: string;
  };
}

function convertAcademicPyqToPracticeQuestion(pyq: AcademicPYQ): PracticeQuestion {
  const correctIdx = ['A', 'B', 'C', 'D', 'E'].indexOf(pyq.correctOption);
  return {
    id: pyq.id,
    examId: pyq.provenance?.paperName || pyq.paperName || 'tnpsc_official',
    year: pyq.provenance?.year || pyq.paperYear || '2024',
    subject: 'Indian Polity & Governance',
    unitId: pyq.unitId,
    topicId: pyq.intelligence?.relatedTopicId || pyq.topic || 'general-studies',
    concept: pyq.topic || pyq.theme || 'Constitutional Milestone',
    questionType: (pyq.questionType === 'assertion_reason' || pyq.questionType === 'ASSERTION_REASON')
      ? 'ASSERTION_REASON'
      : (pyq.questionType === 'match_table' || pyq.questionType === 'MATCH_FOLLOWING')
      ? 'MATCH_FOLLOWING'
      : (pyq.questionType === 'multi_statement' || pyq.questionType === 'STATEMENT_BASED')
      ? 'STATEMENT_BASED'
      : 'SINGLE_MCQ',
    sourceType: pyq.provenance?.type === 'OFFICIAL_PYQ' ? 'OFFICIAL_PYQ' : pyq.provenance?.type === 'AI_PRACTICE' ? 'AI_PRACTICE' : 'CURATED_PRACTICE',
    sourceReference: pyq.provenance?.badgeText || `${pyq.paperName} (${pyq.paperYear})`,
    verifiedAt: pyq.provenance?.verifiedAt || '2026-08-20',
    difficulty: pyq.intelligence?.repetitionFrequency && pyq.intelligence.repetitionFrequency > 3 ? 'HARD' : 'MEDIUM',
    questionEn: pyq.stemEn,
    questionTa: pyq.stemTa,
    optionsEn: pyq.options.map(o => o.textEn),
    optionsTa: pyq.options.map(o => o.textTa || o.textEn),
    correctIndex: correctIdx >= 0 ? correctIdx : 0,
    explanationEn: pyq.explanation?.whyEn || '',
    explanationTa: pyq.explanation?.whyTa || '',
    keyConceptEn: pyq.topic || pyq.theme,
    keyConceptTa: pyq.topic || pyq.theme,
    commonTrapEn: pyq.intelligence?.commonTrapEn,
    commonTrapTa: pyq.intelligence?.commonTrapTa,
  };
}

export class PracticeIntelligenceService {
  /**
   * Builds an active set of practice questions filtered by config
   */
  static buildSession(config: PracticeSessionConfig): PracticeQuestion[] {
    const pyqQuestions = AUTHENTIC_PYQ_REPOSITORY.map(convertAcademicPyqToPracticeQuestion);
    // Combine base question bank with authentic PYQ repository
    const combinedBank = [...VERIFIED_QUESTION_BANK];
    for (const pq of pyqQuestions) {
      if (!combinedBank.some(existing => existing.id === pq.id)) {
        combinedBank.push(pq);
      }
    }

    let pool = [...combinedBank];

    if (config.mode === 'PYQ' || config.mode === 'PYQ_PRACTICE') {
      pool = pool.filter(q => q.sourceType === 'OFFICIAL_PYQ');
      if (config.filterExam) {
        pool = pool.filter(q => q.examId?.toLowerCase().includes(config.filterExam!.toLowerCase()));
      }
      if (config.filterYear) {
        pool = pool.filter(q => q.year === config.filterYear);
      }
      if (config.unitId) {
        pool = pool.filter(q => q.unitId === config.unitId);
      }
    } else if (config.mode === 'WEAKNESS') {
      // Prioritize questions marked HARD or topics known to have lower mastery
      pool = pool.filter(q => q.difficulty === 'HARD' || q.topicId.includes('dpsp') || q.topicId.includes('preamble') || !!q.commonTrapEn);
    } else if (config.mode === 'TOPIC' || config.mode === 'TOPIC_PRACTICE') {
      if (config.topicId) {
        const topicMatches = pool.filter(q => q.topicId === config.topicId || q.topicId.includes(config.topicId!) || (config.conceptTarget && q.concept?.includes(config.conceptTarget)));
        if (topicMatches.length > 0) pool = topicMatches;
      }
    } else if (config.mode === 'UNIT_PRACTICE') {
      if (config.unitId) {
        const unitMatches = pool.filter(q => q.unitId === config.unitId);
        if (unitMatches.length > 0) pool = unitMatches;
      }
    } else if (config.mode === 'RETRY_MISTAKES' || config.mode === 'MISTAKE_PRACTICE') {
      // Questions where conceptual traps are present or hard difficulty
      pool = pool.filter(q => !!q.commonTrapEn || q.difficulty === 'HARD');
    } else if (config.mode === 'REVISION_PRACTICE') {
      // Focus on high-yield conceptual verification questions
      pool = pool.filter(q => !!q.keyConceptEn || q.sourceType === 'OFFICIAL_PYQ');
    } else if (config.mode === 'TIMED_MICRO_TEST') {
      // Standard mixed prelims micro test
      pool = pool.filter(q => q.difficulty === 'MEDIUM' || q.difficulty === 'HARD');
    }

    if (config.filterDifficulty) {
      const diffMatches = pool.filter(q => q.difficulty === config.filterDifficulty);
      if (diffMatches.length > 0) pool = diffMatches;
    }

    if (config.filterProvenance) {
      pool = pool.filter(q => q.sourceType === config.filterProvenance);
    }

    // Limit count requested or available (default 5 for micro/quick, 10 for topic)
    const targetCount = config.questionCount || (config.mode === 'TOPIC_PRACTICE' ? 10 : 5);
    const count = Math.min(targetCount, pool.length);
    return pool.slice(0, count);
  }

  /**
   * Stage 4: Assembles an explainable Adaptive Practice Session derived from
   * the canonical AdaptiveRecommendation and target difficulty calibration.
   */
  static buildAdaptiveSession(rec: AdaptiveRecommendation): {
    sessionConfig: PracticeSessionConfig;
    questions: PracticeQuestion[];
    rationale: string;
  } {
    const diffFilter = rec.targetDifficulty === 'CHALLENGE' ? 'HARD' : rec.targetDifficulty === 'FOUNDATION' ? 'EASY' : 'MEDIUM';
    
    let mode: PracticeSessionConfig['mode'] = 'TOPIC_PRACTICE';
    if (rec.actionType === 'FIX' || rec.priorityCategory === 'REPEATED_MISTAKE') {
      mode = 'MISTAKE_PRACTICE';
    } else if (rec.actionType === 'REVISE' || rec.priorityCategory === 'REVISION_DUE') {
      mode = 'REVISION_PRACTICE';
    } else if (rec.priorityCategory === 'RECENT_FAILURE' || rec.priorityCategory === 'UNRESOLVED_TRAP') {
      mode = 'TIMED_MICRO_TEST';
    } else if (rec.actionType === 'PRACTICE') {
      mode = 'TOPIC_PRACTICE';
    }

    const sessionConfig: PracticeSessionConfig = {
      mode,
      titleEn: rec.titleEn,
      titleTa: rec.titleTa,
      topicId: rec.topicId,
      conceptTarget: rec.conceptId,
      questionCount: rec.estimatedMinutes ? Math.max(3, Math.min(10, Math.floor(rec.estimatedMinutes / 2))) : 5,
      filterDifficulty: diffFilter as any,
    };

    let questions = this.buildSession(sessionConfig);

    // Fallback if specific difficulty produced fewer than 3 questions
    if (questions.length < 3) {
      const relaxedConfig = { ...sessionConfig, filterDifficulty: undefined };
      questions = this.buildSession(relaxedConfig);
    }

    const rationale = `${rec.evidenceReasonEn} Calibrated to ${rec.targetDifficulty} level for ${rec.titleEn}.`;

    return {
      sessionConfig,
      questions,
      rationale,
    };
  }

  /**
   * Non-punitive 3-tier answer evaluation & diagnostic classification
   */
  static evaluateAnswer(
    question: PracticeQuestion,
    selectedIndex: number,
    timeSpentSeconds: number
  ): AnswerEvaluation {
    const isCorrect = selectedIndex === question.correctIndex;

    const evalResult: AnswerEvaluation = {
      isCorrect,
      correctIndex: question.correctIndex,
      explanationEn: question.explanationEn,
      explanationTa: question.explanationTa,
      keyConceptEn: question.keyConceptEn,
      keyConceptTa: question.keyConceptTa,
      commonTrapEn: question.commonTrapEn,
      commonTrapTa: question.commonTrapTa,
    };

    if (!isCorrect) {
      evalResult.diagnosedMistake = this.diagnoseMistake(question, selectedIndex, timeSpentSeconds);
    }

    return evalResult;
  }

  /**
   * Diagnostic classifier that identifies WHY the mistake occurred
   */
  static diagnoseMistake(
    question: PracticeQuestion,
    _selectedIndex: number,
    timeSpentSeconds: number
  ): {
    type: MistakeType;
    reasonEn: string;
    reasonTa: string;
    suggestionEn: string;
    suggestionTa: string;
  } {
    // 1. Rushed answer
    if (timeSpentSeconds < 6) {
      return {
        type: 'CARELESS_ERROR',
        reasonEn: `Possible reason: Careless error (${timeSpentSeconds}s elapsed). Quick selection before reviewing all distractor options.`,
        reasonTa: `சாத்தியமான காரணம்: கவனக்குறைவு (${timeSpentSeconds}வி). அனைத்து வாய்ப்புகளையும் வாசிப்பதற்கு முன் விரைவாக தேர்வு செய்யப்பட்டது.`,
        suggestionEn: 'Read all options carefully, especially negative qualifiers ("NOT", "INCORRECT", "EXCEPT").',
        suggestionTa: 'அனைத்து விருப்பங்களையும் கவனமாகப் படியுங்கள், குறிப்பாக "அல்லாத", "தவறான" சொற்கள்.'
      };
    }

    // 2. High time pressure
    if (timeSpentSeconds > 70) {
      return {
        type: 'TIME_PRESSURE',
        reasonEn: `Possible reason: Time pressure (${timeSpentSeconds}s elapsed). Protracted deliberation indicates uncertainty between adjacent options.`,
        reasonTa: `சாத்தியமான காரணம்: நேர அழுத்தம் (${timeSpentSeconds}வி). அதிக நேரம் யோசித்ததால் குழப்பம் ஏற்பட்டிருக்கலாம்.`,
        suggestionEn: 'Practice elimination techniques for two-choice deadlocks under clock conditions.',
        suggestionTa: 'நேரக் கட்டுப்பாட்டில் இருக்கும் போது இரு வாய்ப்புகளில் ஒன்றை விரைவாகத் தேர்ந்தெடுக்கும் முறையைப் பழகுங்கள்.'
      };
    }

    // 3. Statement/Assertion with negative or complex qualifiers
    const qLower = (question.questionEn || '').toLowerCase();
    if (
      question.questionType === 'STATEMENT_BASED' ||
      question.questionType === 'ASSERTION_REASON' ||
      qLower.includes('not') ||
      qLower.includes('except') ||
      qLower.includes('incorrect')
    ) {
      return {
        type: 'QUESTION_INTERPRETATION',
        reasonEn: 'Possible reason: Question interpretation. Distracted by true statements instead of the negative exception or nuance.',
        reasonTa: 'சாத்தியமான காரணம்: வினாவை தவறாகப் புரிந்துகொள்ளுதல். எதிர்மறை வினாவைக் கவனிக்காமல் சரியான விடையைத் தேர்ந்தெடுத்திருக்கலாம்.',
        suggestionEn: 'Focus on multi-statement conditions and verify each statement independently.',
        suggestionTa: 'ஒவ்வொரு கூற்றையும் தனித்தனியாக சரிபார்த்து முடிவு செய்யுங்கள்.'
      };
    }

    // 4. Question with defined common trap or concept
    if (question.commonTrapEn) {
      return {
        type: 'CONCEPT_GAP',
        reasonEn: `Possible reason: Concept gap. ${question.commonTrapEn.slice(0, 80)}`,
        reasonTa: `சாத்தியமான காரணம்: கோட்பாட்டு இடைவெளி. பொதுவான குழப்ப பொறியில் சிக்கியது.`,
        suggestionEn: 'Review the foundational concept card in Learn Path before re-testing.',
        suggestionTa: 'மறுதேர்வு செய்வதற்கு முன் கற்றல் பாதையில் அடிப்படைக் கருத்தை மதிப்பாய்வு செய்யவும்.'
      };
    }

    // 5. Default memory / recall gap
    return {
      type: 'MEMORY_GAP',
      reasonEn: 'Possible reason: Memory gap. Understood the principle but recall latency on specific dates or article numbers.',
      reasonTa: 'சாத்தியமான காரணம்: நினைவாற்றல் இடைவெளி. குறிப்பிட்ட தேதிகள், சரத்துகள் அல்லது அமைப்புகளில் நினைவுகூர்தல் குழப்பம்.',
      suggestionEn: 'Add this card to Quick Cards for active spaced repetition review.',
      suggestionTa: 'இடைவெளி விட்டு நினைவுகூர இந்த வினாவை விரைவு அட்டைகளில் சேர்க்கவும்.'
    };
  }

  /**
   * Full evaluation of a completed Mock Test
   */
  static evaluateMock(
    mockTest: MockTest,
    userAnswers: Record<string, number>,
    _markedForReview: Set<string> | string[],
    timeSpentSeconds: number
  ): MockResult {
    let correctCount = 0;
    let incorrectCount = 0;
    let attemptedCount = 0;

    const topicStats: Record<string, { total: number; correct: number; topicTa: string }> = {};

    mockTest.questions.forEach(q => {
      const ans = userAnswers[q.id];
      const topicName = q.concept || q.topicId;
      if (!topicStats[topicName]) {
        topicStats[topicName] = { total: 0, correct: 0, topicTa: q.questionTa.slice(0, 20) + '...' };
      }
      topicStats[topicName].total += 1;

      if (ans !== undefined && ans !== null && ans !== -1) {
        attemptedCount += 1;
        if (ans === q.correctIndex) {
          correctCount += 1;
          topicStats[topicName].correct += 1;
        } else {
          incorrectCount += 1;
        }
      }
    });

    const skippedCount = mockTest.questions.length - attemptedCount;
    // Score calculation: 1.5 marks per correct answer (standard TNPSC prelims pattern)
    const marksPerQuestion = mockTest.totalMarks / mockTest.totalQuestions;
    const rawScore = correctCount * marksPerQuestion;
    const accuracyPct = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

    const topicPerformance = Object.entries(topicStats).map(([topicEn, stats]) => ({
      topicEn,
      topicTa: stats.topicTa,
      accuracyPct: Math.round((stats.correct / stats.total) * 100),
      total: stats.total
    }));

    // Generate actionable next priorities
    const weakestTopics = [...topicPerformance].sort((a, b) => a.accuracyPct - b.accuracyPct);
    const nextPrioritiesEn = [
      weakestTopics[0] ? `Revise ${weakestTopics[0].topicEn} (${weakestTopics[0].accuracyPct}% accuracy in this test)` : 'Review Fundamental Rights clauses',
      weakestTopics[1] ? `Targeted practice on ${weakestTopics[1].topicEn}` : 'Attempt 10 PYQs on Constitutional Amendments',
      'Retry missed questions in Practice Mistake Notebook'
    ];
    const nextPrioritiesTa = [
      weakestTopics[0] ? `${weakestTopics[0].topicEn} பகுதியை மறுபரிசீலனை செய்க (மதிப்பீடு: ${weakestTopics[0].accuracyPct}%)` : 'அடிப்படை உரிமைகள் விதிகளைத் திருத்துக',
      weakestTopics[1] ? `${weakestTopics[1].topicEn} தலைப்பில் இலக்கு பயிற்சி` : 'அரசியலமைப்பு திருத்தங்களில் 10 முந்தைய வினாக்களை முயற்சி செய்க',
      'தவறு செய்த வினாக்களை தவறு குறிப்பேட்டில் மீண்டும் செய்க'
    ];

    return {
      mockId: mockTest.id,
      titleEn: mockTest.titleEn,
      titleTa: mockTest.titleTa,
      score: Math.round(rawScore * 10) / 10,
      totalMarks: mockTest.totalMarks,
      accuracyPct,
      timeSpentSeconds,
      totalTimeSeconds: mockTest.durationMinutes * 60,
      attemptedCount,
      correctCount,
      incorrectCount,
      skippedCount,
      topicPerformance,
      nextPrioritiesEn,
      nextPrioritiesTa
    };
  }

  /**
   * Retrieves historical performance trend data
   */
  static getPerformanceTrends(): PerformanceTrendPoint[] {
    return INITIAL_PERFORMANCE_TRENDS;
  }
}
