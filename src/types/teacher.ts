/**
 * ASPIRE1 — AI TEACHER ARCHITECTURE TYPES (STAGE 5)
 * 
 * Defines the canonical TeacherContext, teaching modes, voice states,
 * session summary, and grounding structures.
 * 
 * Strict Zero-Fake Contract:
 * - Only includes fields that actually exist in the Aspire1 learning world.
 * - Never fabricates fake context, simulated rankings, or artificial authority.
 */

import { JourneyStage, LearningEventType } from '../services/journeyService';
import { ConceptLearningState, AdaptiveDifficulty } from './adaptive';
import { GroundedContextBundle, ConceptNode, CanonicalPYQNode } from './knowledgeGraph';

export type TeacherEntryPoint =
  | 'SMART_LIBRARY_BOOK'
  | 'BOOK_FOCUS'
  | 'TOPIC_PAGE'
  | 'LESSON'
  | 'PYQ'
  | 'PRACTICE_QUESTION'
  | 'MISTAKE'
  | 'RETEST'
  | 'DAILY_PLAN'
  | 'HOME_RECOMMENDATION'
  | 'GLOBAL_ACTION'
  | 'COMMUNITY_CIRCLE';

export type TeachingMode =
  | 'EXPLAIN'
  | 'TEACH_FROM_BASICS'
  | 'EXPLAIN_PYQ'
  | 'EXPLAIN_MISTAKE'
  | 'GIVE_SHORTCUT'
  | 'COMPARE_CONCEPTS'
  | 'GIVE_EXAMPLE'
  | 'QUIZ_ME'
  | 'RETEST_ME'
  | 'REVISION_MODE';

export type MistakeCategoryType =
  | 'CONCEPT_GAP'
  | 'MEMORY_GAP'
  | 'CARELESS_ERROR'
  | 'QUESTION_INTERPRETATION'
  | 'TIME_PRESSURE';

export type TeacherVoiceState =
  | 'READY'
  | 'LISTENING'
  | 'PROCESSING'
  | 'TEACHING'
  | 'PAUSED'
  | 'ERROR';

export interface PrerequisiteHopNode {
  concept: ConceptNode;
  hopLevel: number;
  parentConceptId: string;
}

export interface BottleneckAnalysisResult {
  hasBottleneck: boolean;
  targetConceptId: string;
  bottleneckConcept: ConceptNode | null;
  hopLevel: number;
  weakPrerequisites: ConceptNode[];
  explanationEn: string;
  explanationTa: string;
  recommendedAction: 'REPAIR_PREREQUISITE' | 'PROCEED_CURRENT';
}

export interface TeacherGroundingBundle extends GroundedContextBundle {
  multiHopPrerequisites?: ConceptNode[];
  bottleneckAnalysis?: BottleneckAnalysisResult;
  verifiedSourceLabelEn: string;
  verifiedSourceLabelTa: string;
  verifiedFacts?: string[];
}

export interface TeacherContext {
  exam?: string;
  targetYear?: number;
  examFamily?: string;
  subjectId?: string;
  subjectTitle?: string;
  unit?: string;
  unitId?: string;
  unitTitle?: string;
  theme?: string;
  topic?: string;
  topicId?: string;
  topicTitle?: string;
  concept?: string;
  conceptId?: string;
  conceptTitle?: string;
  lesson?: string;
  question?: string;
  questionText?: string;
  questionId?: string;
  pyqId?: string;
  pyqData?: CanonicalPYQNode;
  userChoice?: string;
  correctOption?: string;
  mistakeCategory?: MistakeCategoryType;
  journeyStage?: JourneyStage;
  bookId?: string;
  bookTitle?: string;
  bookState?: string;
  revisionState?: {
    isDue?: boolean;
    intervalDays?: number;
    lastStudiedAt?: string;
  };
  recentAttempts?: {
    total?: number;
    correct?: number;
    accuracy?: number;
  };
  currentSession?: {
    sessionId: string;
    startedAt: string;
    teachingMode: TeachingMode;
    stepsCompleted: number;
  };
  languagePreferences?: {
    uiLanguage: 'en' | 'ta';
    learningLanguage: 'en' | 'ta' | 'both';
  };
  learningState?: ConceptLearningState;
  availableGrounding?: TeacherGroundingBundle | null;
  language?: 'en' | 'ta' | 'both';
  entryPoint: TeacherEntryPoint;
  socraticQuestion?: string;
  bottleneckWarning?: BottleneckAnalysisResult;
}

export interface TeacherStepContent {
  stepNumber: number;
  titleEn: string;
  titleTa: string;
  explanationEn: string;
  explanationTa: string;
  examTrapEn?: string;
  examTrapTa?: string;
  mnemonicEn?: string;
  mnemonicTa?: string;
  exampleEn?: string;
  exampleTa?: string;
  shortcutEn?: string;
  shortcutTa?: string;
  sourceCitation?: string;
}

export interface TeacherQuickCheck {
  id: string;
  conceptId: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  adaptedHintEn?: string;
  adaptedHintTa?: string;
}

export interface TeacherSessionSummary {
  sessionId: string;
  conceptId: string;
  conceptTitleEn: string;
  conceptTitleTa: string;
  whatLearned: string[];
  whatFixed: string[];
  whatRemains: string[];
  nextAction: {
    titleEn: string;
    titleTa: string;
    ctaTextEn: string;
    ctaTextTa: string;
    actionType: 'PRACTICE' | 'RETEST' | 'REVISION' | 'JOURNEY';
    topicId?: string;
    unitId?: string;
  };
  durationSeconds: number;
  stepsCompleted: number;
  quickCheckPassed: boolean;
  retestPassed?: boolean;
}

export type Stage5LearningEventType =
  | 'TEACHER_OPENED'
  | 'TEACHER_EXPLANATION_VIEWED'
  | 'TEACHER_QUICK_CHECK_STARTED'
  | 'TEACHER_QUICK_CHECK_CORRECT'
  | 'TEACHER_QUICK_CHECK_INCORRECT'
  | 'TEACHER_REEXPLAINED'
  | 'TEACHER_PYQ_EXPLAINED'
  | 'TEACHER_MISTAKE_EXPLAINED'
  | 'TEACHER_RETEST_STARTED'
  | 'TEACHER_RETEST_PASSED'
  | 'TEACHER_RETEST_FAILED'
  | 'TEACHER_SESSION_COMPLETED';
