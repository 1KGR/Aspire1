/**
 * ASPIRE1 — PERSONAL PREPARATION OS & EXAM READINESS TYPES (STAGE 6)
 *
 * Strict Zero-Fake Contract:
 * - Evidence-driven preparation metrics rooted in real learning events.
 * - No fake readiness percentages (e.g. "82% exam ready"), no artificial countdowns.
 * - Deterministic, explainable readiness stages.
 */

import { ScreenName, ExamOption, DateStatus } from './index';

export type ReadinessStage =
  | 'SYLLABUS_IN_PROGRESS'
  | 'PRACTICE_BUILDING'
  | 'REVISION_ACTIVE'
  | 'MOCK_READINESS'
  | 'EXAM_READY';

export type DominantActionType =
  | 'CONTINUE_LEARNING'
  | 'PRACTICE'
  | 'FIX_MISTAKE'
  | 'RETEST'
  | 'REVISION'
  | 'PYQ'
  | 'TEACHER'
  | 'NEXT_SYLLABUS_MILESTONE'
  | 'EXAM_READINESS_TASK';

export interface PreparationDominantAction {
  id: string;
  actionType: DominantActionType;
  titleEn: string;
  titleTa: string;
  subtitleEn: string;
  subtitleTa: string;
  reasonEn: string;
  reasonTa: string;
  concreteEvidence: string[];
  whyThisDetailEn: string;
  whyThisDetailTa: string;
  estimatedMinutes: number;
  targetDifficulty: 'FOUNDATION' | 'STANDARD' | 'CHALLENGE';
  ctaTextEn: string;
  ctaTextTa: string;
  target: {
    subjectId: string;
    unitId: string;
    topicId: string;
    conceptId?: string;
    screen?: ScreenName;
    intent?: string;
  };
  nextStepSeed: {
    labelEn: string;
    labelTa: string;
    actionType: string;
  };
}

export interface SyllabusProgression {
  currentMilestone: {
    id: string;
    titleEn: string;
    titleTa: string;
    unitCode: string;
    completedConceptsCount: number;
    totalConceptsCount: number;
    status: 'IN_PROGRESS' | 'COMPLETED' | 'READY_FOR_NEXT';
  };
  nextMilestone: {
    id: string;
    titleEn: string;
    titleTa: string;
    unitCode: string;
    conceptsCount: number;
  } | null;
  totalConceptsAcrossSyllabus: number;
  completedConceptsCount: number;
  activeUnits: {
    unitId: string;
    titleEn: string;
    titleTa: string;
    completedTopics: number;
    totalTopics: number;
  }[];
  recentMilestonesCompletedCount: number;
}

export interface PreparationTimelineStep {
  stepId: string;
  labelEn: string;
  labelTa: string;
  subLabelEn?: string;
  subLabelTa?: string;
  status: 'DONE' | 'CURRENT' | 'NEXT' | 'LATER';
  date?: string;
  isOfficialDate?: boolean;
}

export interface ExamReadinessSummary {
  readinessState: ReadinessStage;
  readinessLabelEn: string;
  readinessLabelTa: string;
  readinessDescriptionEn: string;
  readinessDescriptionTa: string;
  criteria: {
    syllabusCoveragePassed: boolean;
    revisionStablePassed: boolean;
    practiceVolumePassed: boolean;
    highPriorityTrapsCleared: boolean;
    mockAssessmentPassed: boolean;
  };
  whereYouAre: {
    en: string;
    ta: string;
  };
  whatIsDone: {
    en: string[];
    ta: string[];
  };
  whatNeedsAttention: {
    en: string[];
    ta: string[];
  };
  whatToDoNext: {
    en: string;
    ta: string;
  };
  timeline: PreparationTimelineStep[];
}

export interface MultiExamContext {
  selectedExams: ExamOption[];
  isMultiExam: boolean;
  primaryTargetExam: ExamOption | null;
  experienceAttemptExams: ExamOption[];
  sharedSyllabusCount: number;
  sharedTopics: {
    topicId: string;
    titleEn: string;
    titleTa: string;
    exams: string[];
  }[];
}

export interface AcademyWorkloadContext {
  hasAcademy: boolean;
  name: string;
  portion: string;
  todayClass: string | null;
  testDate: string | null;
  isTestTomorrow: boolean;
  overlapsWithActiveTopic: boolean;
  isPortionAligned?: boolean;
  coachingNotesEn: string | null;
  coachingNotesTa: string | null;
}

export interface RecoveryPlanContext {
  isRecoveryActive: boolean;
  missedDaysCount: number;
  missedMinutes: number;
  recoveredMinutesTarget: number;
  calmMessageEn: string;
  calmMessageTa: string;
  prioritizedTaskIds: string[];
  deferredTasksCount: number;
}

export interface PreparationSupportingState {
  revisionDueCount: number;
  needsAttentionCount: number;
  nextMilestoneTitleEn: string;
  nextMilestoneTitleTa: string;
}

export interface PreparationState {
  greetingEn: string;
  greetingTa: string;
  availableStudyMinutes: number;
  spentMinutesToday: number;
  remainingMinutesToday: number;
  dominantAction: PreparationDominantAction;
  supportingState: PreparationSupportingState;
  syllabusProgression: SyllabusProgression;
  examReadiness: ExamReadinessSummary;
  multiExam: MultiExamContext;
  academy: AcademyWorkloadContext;
  recovery: RecoveryPlanContext;
  targetYear: number;
  isExperienceAttempt: boolean;
  verifiedOfficialExamDate: string | null;
  examDateStatus: DateStatus;
  daysRemainingToOfficialExam: number | null;
}
