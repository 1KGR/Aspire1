export type BetaEventName =
  | 'AUTH_STARTED'
  | 'AUTH_COMPLETED'
  | 'ONBOARDING_STARTED'
  | 'ONBOARDING_COMPLETED'
  | 'ONBOARDING_PLAN_ACCEPTED'
  | 'EXAM_SELECTED'
  | 'ACADEMY_CONNECTED'
  | 'TARGET_SET'
  | 'TARGET_CONFIGURED'
  | 'EXAM_ATTENDANCE_CONFIRMED'
  | 'DIAGNOSTIC_STARTED'
  | 'DIAGNOSTIC_COMPLETED'
  | 'TODAY_PLAN_OPENED'
  | 'DAILY_PLAN_VIEWED'
  | 'TODAY_VIEWED'
  | 'UP_NEXT_VIEWED'
  | 'TASK_STARTED'
  | 'TASK_COMPLETED'
  | 'TASK_SKIPPED'
  | 'LESSON_STARTED'
  | 'LESSON_COMPLETED'
  | 'PRACTICE_STARTED'
  | 'PRACTICE_COMPLETED'
  | 'QUESTION_ANSWERED'
  | 'MISTAKE_IDENTIFIED'
  | 'MISTAKE_CREATED'
  | 'MISTAKE_REVIEWED'
  | 'MISTAKE_CLASSIFIED'
  | 'REVISION_COMPLETED'
  | 'RETEST_STARTED'
  | 'RETEST_COMPLETED'
  | 'EXAM_DETAILS_VIEWED'
  | 'EXAM_VIEWED'
  | 'SOURCE_VIEWED'
  | 'EXAM_ALERT_OPENED'
  | 'NOTIFICATION_VIEWED'
  | 'NOTIFICATION_ACTIONED'
  | 'WHAT_CHANGED_VIEWED'
  | 'AI_COACH_OPENED'
  | 'AI_COACH_PROMPT_USED'
  | 'SESSION_STARTED'
  | 'SESSION_ENDED'
  | 'PLAN_RECOVERY_STARTED'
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
  | 'TEACHER_SESSION_COMPLETED'
  // Stage 7A Retention Events
  | 'FIRST_LEARNING_COMPLETED'
  | 'FIRST_PRACTICE_COMPLETED'
  | 'FIRST_MISTAKE_FIXED'
  | 'FIRST_RETEST_PASSED'
  | 'FIRST_REVISION_COMPLETED'
  | 'RETURNED_TO_OPEN_LOOP'
  | 'MILESTONE_COMPLETED'
  // Stage 7C Retention Actions
  | 'PRACTICE_SESSION_COMPLETED'
  | 'RETEST_PASSED'
  | 'MISTAKE_REPAIRED'
  | 'TIMED_EXAM_COMPLETED'
  | 'OPEN_LOOP_RESOLVED'
  // Stage 7B Community Events
  | 'STUDY_ROOM_CREATED'
  | 'STUDY_ROOM_JOINED'
  | 'STUDY_ROOM_COMPLETED'
  | 'COMMUNITY_POST_CREATED'
  | 'COMMUNITY_REPLY_CREATED'
  | 'COMMUNITY_KNOWLEDGE_SAVED'
  | 'COMMUNITY_TEACH_ME_USED'
  | 'COMMUNITY_PRACTICE_USED'
  | 'COMMUNITY_REPORT_SUBMITTED';

export interface BetaEvent {
  id: string;
  participantId: string;
  cohort?: string;
  eventName: BetaEventName;
  timestamp: string;
  route: string;
  examId?: string;
  sessionId?: string;
  durationMs?: number;
  metadata?: Record<string, string | number | boolean>;
}

export interface BetaEventBatch {
  participantId: string;
  cohort?: string;
  events: BetaEvent[];
  clientTimestamp: string;
}

export interface BetaAnalyticsConfig {
  enabled: boolean;
  participantId: string;
  cohort?: string;
  batchSize: number;
  flushIntervalMs: number;
}

export type BetaFeedbackCategory =
  | 'Confusing'
  | 'Incorrect'
  | 'Difficult'
  | 'Helpful'
  | 'Trust concern'
  | 'UI problem'
  | 'Suggestion';

export interface BetaFeedbackSubmission {
  id: string;
  participantId: string;
  category: BetaFeedbackCategory;
  route: string;
  comment?: string;
  timestamp: string;
}

export interface TrustFeedbackSubmission {
  id: string;
  participantId: string;
  notificationId: string;
  understoodReason: 'YES' | 'UNCLEAR' | 'IRRELEVANT';
  trustedInfo?: 'YES' | 'DOUBTS' | 'NO';
  timestamp: string;
}

export interface LanguageFeedbackSubmission {
  id: string;
  participantId: string;
  uiLanguage: string;
  contentLanguage: string;
  naturalness: 'NATURAL' | 'AVERAGE' | 'AWKWARD';
  terminologyClarity: 'CLEAR' | 'CONFUSING';
  readability: 'GOOD' | 'STRAINED';
  switchingExperience: 'SEAMLESS' | 'CONFUSING';
  comment?: string;
  timestamp: string;
}

export interface BetaErrorLog {
  id: string;
  participantId: string;
  errorType: 'ROUTE_FAILURE' | 'API_ERROR' | 'AI_FALLBACK' | 'SYNC_FAILURE' | 'NOTIFICATION_ERROR' | 'UNHANDLED_EXCEPTION';
  route: string;
  message: string;
  durationMs?: number;
  timestamp: string;
}

export interface BetaFunnelStage {
  stage: string;
  event: BetaEventName;
  count: number;
  percentage: number | null; // null if not enough observations
}

export interface BetaDayRetention {
  day: number;
  eligibleAspirants: number;
  activeAspirants: number;
  retentionRate: number | null; // null if not enough observations
}

export interface BetaAggregatedMetrics {
  totalParticipants: number;
  totalSessions: number;
  funnels: {
    onboardingCompletion: { started: number; completed: number; ratePct: number | null };
    timeToFirstStudyActionMinutes: number | null;
    firstLessonCompletion: { started: number; completed: number; ratePct: number | null };
    firstPracticeCompletion: { started: number; completed: number; ratePct: number | null };
    firstRetestCompletion: { started: number; completed: number; ratePct: number | null };
    dailyPlanCompletion: { viewed: number; completed: number; ratePct: number | null };
    notificationActionRate: { viewed: number; actioned: number; ratePct: number | null };
    returnNextDay: { eligible: number; returned: number; ratePct: number | null };
    returnAfter7Days: { eligible: number; returned: number; ratePct: number | null };
    retention?: {
      d1: { eligible: number; returned: number; ratePct: number | null; display: string };
      d3: { eligible: number; returned: number; ratePct: number | null; display: string };
      d7: { eligible: number; returned: number; ratePct: number | null; display: string };
      d14: { eligible: number; returned: number; ratePct: number | null; display: string };
    };
  };
  activation?: {
    onboardingCompleted: number;
    firstLearningStarted: number;
    firstLearningCompleted: number;
    firstPracticeCompleted: number;
  };
  learning?: {
    conceptsLearned: number;
    practiceCompleted: number;
    mistakesFixed: number;
    retestsPassed: number;
    revisionsCompleted: number;
  };
  continuity?: {
    openLoopResumed: number;
    milestoneCompleted: number;
  };
  retention?: {
    d1: { eligible: number; returned: number; ratePct: number | null; display: string };
    d3: { eligible: number; returned: number; ratePct: number | null; display: string };
    d7: { eligible: number; returned: number; ratePct: number | null; display: string };
    d14: { eligible: number; returned: number; ratePct: number | null; display: string };
  };
  feedbackCounts: Record<BetaFeedbackCategory, number>;
  trustSummary: {
    totalResponses: number;
    understoodRatePct: number | null;
    trustedRatePct: number | null;
  };
  languageSummary: {
    totalSubmissions: number;
    tamilNaturalnessRatio: number | null;
    terminologyClarityRatio: number | null;
  };
  errorSummary: {
    totalErrors: number;
    errorsByType: Record<string, number>;
  };
}
