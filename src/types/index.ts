export type ScreenName =
  | 'splash'
  | 'auth'
  | 'auth-phone'
  | 'auth-verify'
  | 'profile-setup'
  | 'welcome'
  | 'how-it-works'
  | 'exam-select'
  | 'target-year'
  | 'knowledge-level'
  | 'study-time'
  | 'academy-setup'
  | 'language-setup'
  | 'permissions'
  | 'assessment'
  | 'plan-preview'
  | 'home'
  | 'exam-calendar'
  | 'exam-details'
  | 'learn'
  | 'subject'
  | 'topic'
  | 'learning-session'
  | 'today'
  | 'practice'
  | 'practice-session'
  | 'mock-test'
  | 'mock-result'
  | 'permissions-privacy'
  | 'notification-center'
  | 'ai-coach'
  | 'settings'
  | 'profile'
  | 'smart-library'
  | 'brand-reveal'
  | 'pyq-archive'
  | 'exam-mode'
  | 'moderator'
  | 'mock-hub'
  | 'book-reader'
  | 'group-play'
  | 'exam-readiness'
  | 'thirukkural-vault'
  | 'tn-schemes'
  | 'samacheer-mapping'
  | 'archaeology'
  | 'daily-gazette'
  | 'offline-vault'
  | 'knowledge-graph'
  | 'peer-cohort'
  | 'study-circles'
  | 'tamil-eligibility'
  | 'cutoff-predictor'
  | 'pyq-trend'
  | 'current-on-trend'
  | 'spaced-repetition'
  | 'mains-studio'
  | 'interview-board'
  | 'state-merit'
  | 'mock-hall-ticket'
  | 'printable-omr'
  | 'mock-arena'
  | 'box-facts'
  | 'otr-eligibility'
  | 'admin-tamil'
  | 'aptitude-shortcuts'
  | 'key-challenge'
  | 'counseling-advisor'
  | 'cv-checklist'
  | 'go-tracker'
  | 'book-back'
  | 'omr-simulator'
  | 'admin-machinery'
  | 'egov-services'
  | 'tnpsc-bulletin'
  | 'district-profile'
  | 'social-justice'
  | 'tnpsc-annual-planner'
  | 'tn-budget-survey'
  | 'tn-freedom-struggle'
  | 'general-english-vault'
  | 'tn-ecology-wildlife'
  | 'tn-statutory-commissions'
  | 'ancient-epigraphy'
  | 'tn-science-tech'
  | 'tn-agriculture-irrigation'
  | 'tn-folk-culture'
  | 'tn-welfare-schemes'
  | 'tn-revenue-administration'
  | 'interstate-water-disputes'
  | 'tn-industrial-corridors'
  | 'interview-board'
  | 'tn-minerals-energy'
  | 'tn-public-health';

export * from './examWatch';
export * from './teacher';
export * from './preparation';

export type UILanguage = 'en' | 'ta';
export type LearningLanguage = 'ta' | 'en';

export interface ExamOption {
  id: string;
  code: string;
  name: string;
  nameTa: string;
  level: string;
  posts: string;
  selected: boolean;
}

export type KnowledgeLevel =
  | 'foundations'
  | 'intermediate'
  | 'revision'
  | 'starting_zero'
  | 'know_basics'
  | 'prepared_before'
  | 'already_attempting';

export type DailyStudyHours =
  | '30m'
  | '45m'
  | '1h'
  | '1.5h'
  | '2h'
  | '3h'
  | '5h';

export interface AcademyState {
  hasAcademy: boolean;
  name: string;
  batch: string;
  uploadedFileName?: string;
  extractedPortion?: string;
}

export interface PermissionState {
  notifications: 'prompt' | 'granted' | 'denied';
  camera: 'prompt' | 'granted' | 'denied';
  microphone: 'prompt' | 'granted' | 'denied';
  storage: 'prompt' | 'granted' | 'denied';
}

export interface AssessmentQuestion {
  id: string;
  subject: string;
  subjectTa: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
}

export interface DailyFocusTask {
  id: string;
  titleEn: string;
  titleTa: string;
  subject: string;
  durationMinutes: number;
  type: 'learn' | 'practice' | 'revision' | 'quiz';
  completed: boolean;
}

export interface UpcomingExamItem {
  id: string;
  titleEn: string;
  titleTa: string;
  group: string;
  daysRemaining: number;
  examDate: string;
  isOfficial: boolean; // Confirmed vs Estimated
  stage: string;
  applicationStatus: string;
}

export interface AICoachInsight {
  id: string;
  messageEn: string;
  messageTa: string;
  highlightConcept: string;
  recommendationType: 'revision' | 'practice' | 'motivation';
}

/* =========================================================
   PHASE 4: EXAM INTELLIGENCE SYSTEM TYPES
   ========================================================= */

export type DateStatus = 'OFFICIAL' | 'EXPECTED' | 'TENTATIVE' | 'NOT_ANNOUNCED';

export type ExamCategory =
  | 'TNPSC'
  | 'SSC'
  | 'UPSC'
  | 'BANKING'
  | 'RAILWAYS'
  | 'POLICE'
  | 'DEFENCE';

export type UserExamRelationship =
  | 'TARGET_ATTEMPT'
  | 'EXPERIENCE_ATTEMPT'
  | 'WATCHLIST';

export type ExamLifecycleStage =
  | 'NOT_ANNOUNCED'
  | 'NOTIFICATION_RELEASED'
  | 'APPLICATION_OPEN'
  | 'APPLICATION_CLOSING_SOON'
  | 'APPLICATION_CLOSED'
  | 'PREPARATION_PERIOD'
  | 'HALL_TICKET_STAGE'
  | 'EXAM_APPROACHING'
  | 'EXAM_DAY'
  | 'ANSWER_KEY_STAGE'
  | 'RESULT_STAGE'
  | 'NEXT_STAGE';

export interface ExamEvent {
  id: string;
  examId: string;
  title: string;
  titleTa: string;
  date: string;
  monthGroup: string; // e.g. "September 2026", "November 2026"
  status: DateStatus;
  source: string;
  lastVerified: string;
  isCurrentStage: boolean;
  nextActionPrompt?: string;
  isPassed?: boolean;
}

export interface DocumentChecklistItem {
  name: string;
  required: boolean;
  note: string;
}

export interface ExamDetail {
  id: string;
  code: string;
  name: string;
  nameTa: string;
  category: ExamCategory;
  relationship: UserExamRelationship;
  targetYear: number;
  currentStage: ExamLifecycleStage;
  currentStageLabel: string;
  currentStageDescription: string;
  nextMilestone: {
    title: string;
    date: string;
    daysRemaining?: number;
    status: DateStatus;
  };
  nextAction: {
    title: string;
    subtitle: string;
    ctaText: string;
    isUrgent?: boolean;
  };
  events: ExamEvent[];
  eligibility: {
    ageLimit: string;
    educationalQualification: string;
    attemptsLimit: string;
  };
  examPattern: {
    stagesCount: number;
    prelimsPattern: string;
    mainsPattern: string;
    negativeMarking: string;
  };
  documentChecklist: DocumentChecklistItem[];
  officialWebsite: string;
  preparationIntegration: {
    syllabusCoverage: number;
    pyqCoverage: number;
    accuracy: number;
  };
}

export interface ProcessGuideStep {
  stepNumber: string;
  titleEn: string;
  titleTa: string;
  whatHappensEn: string;
  whatHappensTa: string;
  whatYouDoEn: string;
  whatYouDoTa: string;
  keyTip: string;
}

export interface BeginnerGlossaryItem {
  id: string;
  questionEn: string;
  questionTa: string;
  answerEn: string;
  answerTa: string;
}

export interface NotificationChannelConfig {
  category: string;
  label: string;
  description: string;
  enabled: boolean;
  isUrgent: boolean;
}

/* =========================================================
   PHASE 5: LEARN PATH & AI TEACHING ENGINE TYPES
   ========================================================= */

export type LearningLevelId =
  | 'LEVEL_01_FOUNDATIONS'
  | 'LEVEL_02_CORE'
  | 'LEVEL_03_PYQ_READY'
  | 'LEVEL_04_EXAM_READY'
  | 'LEVEL_05_MASTERY';

export interface LearningLevelInfo {
  levelNumber: number;
  id: LearningLevelId;
  titleEn: string;
  titleTa: string;
  descriptionEn: string;
  descriptionTa: string;
}

export interface SubjectProgressNode {
  id: string;
  nameEn: string;
  nameTa: string;
  category: 'General Studies' | 'General Tamil' | 'Aptitude';
  currentLevelNumber: number; // 1 - 5
  levelLabelEn: string;
  levelLabelTa: string;
  progressPct: number;
  completedTopics: number;
  totalTopics: number;
  tierStatus: 'completed' | 'current' | 'locked';
  levelsState: ('completed' | 'current' | 'upcoming')[]; // 5 nodes
}

export type TopicStatus = 'completed' | 'current' | 'locked';

export interface TopicSummary {
  id: string;
  unitId: string;
  subjectId: string;
  titleEn: string;
  titleTa: string;
  levelNumber: number;
  status: TopicStatus;
  progressPct: number;
  conceptsCount: number;
  pyqCount: number;
  whyItMattersEn: string;
  whyItMattersTa: string;
  estimatedMinutes: number;
}

export interface UnitSummary {
  id: string;
  subjectId: string;
  sectionTier: 'FOUNDATIONS' | 'CORE' | 'EXAM_READY';
  titleEn: string;
  titleTa: string;
  topics: TopicSummary[];
}

export interface SubjectDetail {
  id: string;
  code: string;
  nameEn: string;
  nameTa: string;
  category: 'General Studies' | 'General Tamil' | 'Aptitude';
  currentLevelNumber: number;
  levelLabelEn: string;
  levelLabelTa: string;
  progressPct: number;
  units: UnitSummary[];
}

export interface LessonChunk {
  step: number;
  titleEn: string;
  titleTa: string;
  // 1: Quick Context
  contextEn: string;
  contextTa: string;
  // 2: Core Explanation
  explanationEn: string;
  explanationTa: string;
  // 3: Important Facts
  importantFactsEn: string[];
  importantFactsTa: string[];
  // 4: Common Confusions
  commonConfusionsEn: string[];
  commonConfusionsTa: string[];
  // 5: Memory Hook
  memoryHookEn: { mnemonic: string; meaning: string };
  memoryHookTa: { mnemonic: string; meaning: string };
  // 6: Real PYQ Connection
  examConnection: {
    examName: string;
    year: string;
    questionTextEn: string;
    questionTextTa: string;
    relevanceNoteEn: string;
    relevanceNoteTa: string;
  };
  // 7: Quick Check Question
  quickCheck: QuickCheckQuestion;
}

export type QuestionSourceType = 'OFFICIAL_PYQ' | 'AI_PRACTICE' | 'CURATED_PRACTICE';

export interface QuickCheckQuestion {
  id: string;
  concept: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  sourceType: QuestionSourceType;
  sourceLabel?: string; // e.g. "TNPSC Group II 2024" or "Aspire1 AI Practice"
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
}

export interface QuickCard {
  id: string;
  topicId: string;
  subjectId: string;
  concept: string;
  frontEn: string;
  frontTa: string;
  backEn: string;
  backTa: string;
  category: string;
  pyqReference?: string;
  status?: 'NEW' | 'GOT_IT' | 'REVIEW_LATER' | 'DIDNT_KNOW';
  repetitionCount?: number;
  easinessFactor?: number;
  intervalDays?: number;
  lastReviewedAt?: string;
  nextReviewDueAt?: string;
  leitnerBox?: 1 | 2 | 3 | 4 | 5;
  samacheerCitation?: {
    standard: number;
    subject: string;
    unitNumber: number;
    unitTitle: string;
    pageRange: string;
  };
}

export type MistakeType =
  | 'CONCEPT_GAP'
  | 'MEMORY_GAP'
  | 'CARELESS_ERROR'
  | 'QUESTION_INTERPRETATION'
  | 'TIME_PRESSURE';

export interface MistakeRecord {
  id: string;
  questionId: string;
  topicId: string;
  topicTitleEn: string;
  topicTitleTa: string;
  concept: string;
  userAnswerIndex: number;
  correctAnswerIndex: number;
  mistakeType: MistakeType;
  timestamp: string;
  noteEn: string;
  noteTa: string;
}

export interface MasteryEvaluation {
  topicId: string;
  understandingState: 'Strong' | 'Developing' | 'Needs Attention';
  recallState: 'Fresh' | 'Needs Review';
  pyqState: 'Mastered' | 'Improving' | 'Untested';
  xpGained: number;
}

/* =========================================================
   PHASE 6: PERSONAL PREPARATION ENGINE TYPES
   ========================================================= */

export type TaskStatus =
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'SKIPPED'
  | 'RESCHEDULED';

export type TaskPriority =
  | 'UP_NEXT'
  | 'IMPORTANT'
  | 'RECOMMENDED'
  | 'OPTIONAL';

export type TaskReasonType =
  | 'ACADEMY'
  | 'EXAM_URGENCY'
  | 'WEAKNESS'
  | 'REVISION'
  | 'SYLLABUS'
  | 'PYQ'
  | 'USER_REQUEST';

export type TaskType =
  | 'academy_sync'
  | 'learn'
  | 'practice'
  | 'weakness_fix'
  | 'revision'
  | 'daily_quiz'
  | 'urgent_deadline';

export interface DailyPlanTask {
  id: string;
  orderNumber: number;
  titleEn: string;
  titleTa: string;
  subtitleEn: string;
  subtitleTa: string;
  subject: string;
  topicId?: string;
  type: TaskType;
  durationMinutes: number;
  status: TaskStatus;
  priority: TaskPriority;
  reasonType: TaskReasonType;
  reasonEn: string;
  reasonTa: string;
  xpAward: number;
  targetScreen?: ScreenName;
  targetTopicId?: string;
}

export interface DailyPlanSummary {
  date: string;
  dateTa: string;
  totalMinutes: number;
  completedMinutes: number;
  totalTasks: number;
  completedTasks: number;
  streakDays: number;
  xpEarned: number;
  isAdjustedForMissedDay?: boolean;
  guiltFreeAdjustmentNoteEn?: string;
  guiltFreeAdjustmentNoteTa?: string;
}

export interface WeeklyPlanDay {
  dayName: string;
  dayShort: string;
  dayShortTa: string;
  dateNumber: number;
  isToday: boolean;
  isCompleted: boolean;
  isMissed: boolean;
  tasksCount: number;
}

export interface WeeklyTarget {
  focusSubjectsEn: string[];
  focusSubjectsTa: string[];
  sessionsTarget: number;
  sessionsDone: number;
  pyqsTarget: number;
  pyqsDone: number;
  revisionsTarget: number;
  revisionsDone: number;
}

export interface WeeklyReview {
  weekRange: string;
  consistencyScore: number; // 0-100%
  daysActive: number;
  questionsSolved: number;
  accuracyPct: number;
  topicsCompleted: number;
  weaknessProgress: {
    topicEn: string;
    topicTa: string;
    state: 'Improving' | 'Mastered' | 'Needs Review';
  }[];
  nextWeekPrioritiesEn: string[];
  nextWeekPrioritiesTa: string[];
}

/* =========================================================
   PHASE 7: PRACTICE & ASSESSMENT INTELLIGENCE TYPES
   ========================================================= */

export type QuestionType =
  | 'SINGLE_MCQ'
  | 'STATEMENT_BASED'
  | 'MATCH_FOLLOWING'
  | 'ASSERTION_REASON'
  | 'NUMERICAL_APTITUDE';

export interface PracticeQuestion {
  id: string;
  examId: string;
  year?: string;
  subject: string;
  unitId: string;
  topicId: string;
  concept: string;
  questionEn: string;
  questionTa: string;
  // Specific question type fields
  statementsEn?: string[];
  statementsTa?: string[];
  matchPairsEn?: { left: string; right: string }[];
  matchPairsTa?: { left: string; right: string }[];
  assertionEn?: string;
  assertionTa?: string;
  reasonEn?: string;
  reasonTa?: string;
  // Options & Solution
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  keyConceptEn?: string;
  keyConceptTa?: string;
  commonTrapEn?: string;
  commonTrapTa?: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  questionType: QuestionType;
  sourceType: QuestionSourceType;
  sourceReference?: string; // Required for OFFICIAL_PYQ
  verifiedAt?: string;
}

export type PracticeMode =
  | 'CONTINUE'
  | 'QUICK_PRACTICE'
  | 'TOPIC_PRACTICE'
  | 'UNIT_PRACTICE'
  | 'PYQ_PRACTICE'
  | 'MISTAKE_PRACTICE'
  | 'REVISION_PRACTICE'
  | 'TIMED_MICRO_TEST'
  | 'EXAM_MODE'
  | 'DAILY_CHALLENGE'
  | 'PYQ'
  | 'TOPIC'
  | 'WEAKNESS'
  | 'RETRY_MISTAKES'
  | 'EXAM_SPRINT'
  | 'BLITZ_DRILL'
  | 'MOCK';

export interface PracticeSessionConfig {
  mode: PracticeMode;
  titleEn: string;
  titleTa: string;
  topicId?: string;
  unitId?: string;
  subject?: string;
  questionCount: number;
  timeLimitMinutes?: number;
  negativeMarkingPerQuestion?: number;
  filterExam?: string;
  filterYear?: string;
  filterDifficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  filterProvenance?: 'OFFICIAL_PYQ' | 'AI_PRACTICE' | 'CURATED_PRACTICE';
  conceptTarget?: string;
}

export interface MockTest {
  id: string;
  titleEn: string;
  titleTa: string;
  category: 'TOPIC_MOCK' | 'SUBJECT_MOCK' | 'EXAM_PATTERN_MOCK' | 'FULL_MOCK';
  totalQuestions: number;
  durationMinutes: number;
  totalMarks: number;
  negativeMarking: string;
  sections: { name: string; questionCount: number }[];
  questions: PracticeQuestion[];
  examCadre?: 'GROUP_4' | 'GROUP_2' | 'GROUP_1' | 'TNUSRB' | 'SAMACHEER' | 'GENERAL_TAMIL' | 'GENERAL_ENGLISH' | 'GENERAL_STUDIES';
  isFree?: boolean;
  attemptsCount?: number;
  usersCount?: number;
  topRankerName?: string;
  topRankerScore?: string;
  descriptionEn?: string;
  descriptionTa?: string;
  year?: string;
}

export interface MockResult {
  mockId: string;
  titleEn: string;
  titleTa: string;
  score: number;
  totalMarks: number;
  accuracyPct: number;
  timeSpentSeconds: number;
  totalTimeSeconds: number;
  attemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  skippedCount: number;
  topicPerformance: {
    topicEn: string;
    topicTa: string;
    accuracyPct: number;
    total: number;
  }[];
  nextPrioritiesEn: string[];
  nextPrioritiesTa: string[];
}

export interface PerformanceTrendPoint {
  label: string;
  accuracyPct: number;
  date: string;
}

/* =========================================================
   PHASE 8: PRODUCTION FOUNDATION + REAL AI INTEGRATION TYPES
   ========================================================= */

export interface UserProfile {
  id: string;
  name: string;
  displayName?: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  uiLanguage: UILanguage;
  learningLanguage: LearningLanguage;
  teachingLanguage?: LearningLanguage;
  questionLanguage?: LearningLanguage;
  explanationLanguage?: LearningLanguage;
  knowledgeLevel: KnowledgeLevel;
  dailyStudyMinutes: number;
  targetYear: number;
  attemptEarlierExamsAsExperience?: boolean;
  onboardingCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ExamRelationship = 'TARGET_ATTEMPT' | 'EXPERIENCE_ATTEMPT' | 'WATCHLIST';

export interface UserExamTarget {
  id: string;
  userId: string;
  examId: string;
  targetYear: number;
  relationship: ExamRelationship;
}

export interface UserPreferences {
  userId: string;
  uiLanguage: UILanguage;
  learningLanguage: LearningLanguage;
  notificationPreferences: {
    examAlerts: boolean;
    dailyReminders: boolean;
    revisionPings: boolean;
    academySyncUpdates: boolean;
  };
  reminderTime: string;
  motionPreference: 'normal' | 'reduced';
  themePreference: 'dark' | 'light' | 'paper' | 'system';
  aiExplanationDepth: 'concise' | 'detailed' | 'in_depth';
  updatedAt?: string;
}

export interface QuestionAttempt {
  id: string;
  userId: string;
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
  timeSpentSeconds: number;
  mistakeType?: MistakeType;
  timestamp: string;
}

export interface MockAttempt {
  id: string;
  userId: string;
  mockId: string;
  startedAt: string;
  completedAt: string;
  score: number;
  totalMarks: number;
  accuracyPct: number;
  attempted: number;
  correct: number;
  incorrect: number;
  skipped: number;
  markedForReview: number;
  topicBreakdown: {
    topicEn: string;
    topicTa: string;
    accuracyPct: number;
    total: number;
  }[];
}

export type DocumentProcessingStatus = 'UPLOADED' | 'PROCESSING' | 'MAPPED' | 'FAILED';

export interface AcademyDocument {
  fileId: string;
  userId: string;
  filename: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
  processingStatus: DocumentProcessingStatus;
  extractedText?: string;
  mappedTopics?: {
    topicId: string;
    topicNameEn: string;
    topicNameTa: string;
    confidence: number;
    confirmed: boolean;
  }[];
  userConfirmed: boolean;
}

export interface AICacheEntry {
  cacheKey: string;
  contentVersion: string;
  topicId: string;
  language: LearningLanguage;
  model: string;
  response: any;
  timestamp: number;
}

export type ExamSourceType =
  | 'OFFICIAL_NOTIFICATION'
  | 'OFFICIAL_ANNUAL_PLANNER'
  | 'OFFICIAL_SYLLABUS'
  | 'OFFICIAL_PYQ'
  | 'OTHER_VERIFIED_SOURCE';

export type ExamSourceStatus = 'OFFICIAL' | 'EXPECTED' | 'TENTATIVE' | 'NOT_ANNOUNCED';

export interface ExamSource {
  id: string;
  examId: string;
  sourceType: ExamSourceType;
  sourceUrl: string;
  sourceTitle: string;
  publishedAt: string;
  verifiedAt: string;
  verifiedBy: string;
  status: ExamSourceStatus;
}

export interface AuthSession {
  token: string;
  user: UserProfile;
  expiresAt: number;
  isDevMode: boolean;
}

export type SaveStatus = 'IDLE' | 'SAVING' | 'SAVED' | 'ERROR';

export type SyncStatus =
  | 'LOCAL_ONLY'
  | 'PENDING_SYNC'
  | 'SYNCING'
  | 'SYNCED'
  | 'SYNC_FAILED'
  | 'CONFLICT';

export interface SyncQueueItem {
  id: string;
  userId: string;
  entityType: 'profile' | 'preferences' | 'examTargets' | 'progress' | 'dailyPlan' | 'mistake' | 'attempt' | 'mockAttempt' | 'card' | 'document';
  operation: 'CREATE' | 'UPDATE' | 'DELETE';
  payload: any;
  timestamp: string;
  retryCount: number;
}

export interface SyncPushPayload {
  lastSyncedAt?: string;
  items: SyncQueueItem[];
}

export interface SyncPullResult {
  serverTimestamp: string;
  profile?: UserProfile;
  preferences?: UserPreferences;
  examTargets?: UserExamTarget[];
  progress?: any[];
  dailyPlans?: any[];
  mistakes?: any[];
  attempts?: any[];
  mockAttempts?: any[];
  cards?: any[];
  academyDocs?: any[];
}

export * from './beta';
