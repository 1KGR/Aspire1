import React, { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';
import {
  ScreenName,
  UILanguage,
  LearningLanguage,
  ExamOption,
  KnowledgeLevel,
  DailyStudyHours,
  AcademyState,
  PermissionState,
  DailyFocusTask,
  UpcomingExamItem,
  AICoachInsight,
  NotificationChannelConfig,
  QuickCard,
  MistakeRecord,
  DailyPlanTask,
  DailyPlanSummary,
  WeeklyPlanDay,
  WeeklyTarget,
  WeeklyReview,
  PracticeSessionConfig,
  MockTest,
  MockResult,
  UserProfile,
  AuthSession,
  SaveStatus,
  SyncStatus,
  NotificationRecord,
  WhatChangedSummary,
  TeacherContext,
} from '../types';
import { INITIAL_EXAMS, INITIAL_DAILY_TASKS, UPCOMING_EXAMS, INITIAL_AI_INSIGHT } from '../data/mockData';
import { INITIAL_NOTIFICATION_CHANNELS } from '../data/examData';
import { SAMPLE_QUICK_CARDS, SAMPLE_MISTAKES_LIST } from '../data/learningData';
import { SAMPLE_MOCK_TESTS } from '../data/questionBank';
import { PersistenceService } from '../services/persistenceService';
import { AuthService } from '../services/authService';
import { SyncService } from '../services/syncService';
import { ExamWatchClientService } from '../services/examWatchClientService';
import {
  INITIAL_PLAN_TASKS,
  INITIAL_PLAN_SUMMARY,
  INITIAL_WEEKLY_DAYS,
  INITIAL_WEEKLY_TARGET,
  INITIAL_WEEKLY_REVIEW,
  PreparationEngineService,
} from '../services/preparationEngineService';
import { journeyService } from '../services/journeyService';
import { BetaAnalyticsService } from '../services/betaAnalyticsService';
import { LibraryBook, SMART_LIBRARY_BOOKS } from '../data/smartLibraryData';
import { arcadeAudio } from '../services/arcadeAudioService';

interface AppContextType {
  currentScreen: ScreenName;
  setScreen: (screen: ScreenName) => void;
  goBack: () => void;
  uiLanguage: UILanguage;
  setUiLanguage: (lang: UILanguage) => void;
  learningLanguage: LearningLanguage;
  setLearningLanguage: (lang: LearningLanguage) => void;
  exams: ExamOption[];
  toggleExam: (id: string) => void;
  targetYear: number;
  setTargetYear: (year: number) => void;
  knowledgeLevel: KnowledgeLevel;
  setKnowledgeLevel: (lvl: KnowledgeLevel) => void;
  dailyStudyHours: DailyStudyHours;
  setDailyStudyHours: (hrs: DailyStudyHours) => void;
  academyState: AcademyState;
  updateAcademyState: (patch: Partial<AcademyState>) => void;
  permissions: PermissionState;
  setPermission: (key: keyof PermissionState, status: 'granted' | 'denied') => void;
  dailyTasks: DailyFocusTask[];
  toggleTask: (id: string) => void;
  upcomingExams: UpcomingExamItem[];
  aiCoachInsight: AICoachInsight;
  assessmentAnswers: Record<string, number>;
  recordAssessmentAnswer: (questionId: string, optionIndex: number) => void;
  assessmentSubmitted: boolean;
  submitAssessment: () => void;
  streakDays: number;
  xpPoints: number;
  // Phase 4: Exam Intelligence states
  selectedExamDetailId: string;
  selectExamForDetails: (id: string) => void;
  notificationChannels: NotificationChannelConfig[];
  toggleNotificationChannel: (category: string) => void;
  // Phase 5: Learn Path & AI Teaching states
  activeSubjectId: string;
  setActiveSubjectId: (id: string) => void;
  activeTopicId: string;
  setActiveTopicId: (id: string) => void;
  navigateToSubject: (subjectId: string) => void;
  navigateToTopic: (subjectId: string, topicId: string) => void;
  startLearningSession: (topicId?: string) => void;
  completedTopicsList: string[];
  markTopicCompleted: (topicId: string) => void;
  mistakes: MistakeRecord[];
  recordMistake: (mistake: Omit<MistakeRecord, 'id' | 'timestamp'>) => void;
  redeemMistake: (questionIdOrTopicId: string) => void;
  quickCards: QuickCard[];
  updateCardStatus: (cardId: string, status: 'GOT_IT' | 'REVIEW_LATER' | 'DIDNT_KNOW') => void;
  addQuickCard: (card: QuickCard) => void;
  addXp: (amount: number) => void;
  // Phase 6: Personal Preparation Engine states & actions
  planTasks: DailyPlanTask[];
  planSummary: DailyPlanSummary;
  weeklyDays: WeeklyPlanDay[];
  weeklyTarget: WeeklyTarget;
  weeklyReview: WeeklyReview;
  targetStudyMinutes: number;
  spentMinutesToday: number;
  recordSpentMinutes: (minutes: number) => void;
  completePlanTask: (taskId: string) => void;
  skipPlanTask: (taskId: string) => void;
  reschedulePlanTask: (taskId: string) => void;
  compressPlanToDuration: (minutes: number) => void;
  triggerGuiltFreeRecalculation: () => void;
  // Phase 7: Practice & Assessment Intelligence states & actions
  activePracticeConfig: PracticeSessionConfig;
  setActivePracticeConfig: (config: PracticeSessionConfig) => void;
  startPracticeSession: (config: PracticeSessionConfig) => void;
  activeMockTest: MockTest | null;
  startMockTest: (mockId: string) => void;
  lastMockResult: MockResult | null;
  submitMockTestResult: (result: MockResult) => void;
  // Phase 8: Production Foundation & Persistence
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  authSession: AuthSession | null;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isFindAnythingOpen: boolean;
  setIsFindAnythingOpen: (open: boolean) => void;
  isStudyCirclesOpen: boolean;
  setIsStudyCirclesOpen: (open: boolean) => void;
  studyCirclesContext: { topicId?: string; fromBookId?: string; fromBookTitle?: string } | null;
  openStudyCircles: (opts?: { topicId?: string; fromBookId?: string; fromBookTitle?: string }) => void;
  closeStudyCircles: () => void;
  // Sidebar Collapse Navigation State
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebar: () => void;
  // 4D Arcade Sound & FX State
  isArcadeSoundEnabled: boolean;
  toggleArcadeSound: () => boolean;
  // Stage 5: AI Teacher Experience
  isAiTeacherOpen: boolean;
  teacherContext: TeacherContext | null;
  openAiTeacher: (context: TeacherContext) => void;
  closeAiTeacher: () => void;
  // Stage 14: Official TNPSC Mock Hall Ticket & 200-Q OMR Sheet Portal
  isMockHallTicketOpen: boolean;
  setIsMockHallTicketOpen: (open: boolean) => void;
  openMockHallTicket: () => void;
  closeMockHallTicket: () => void;
  isPrintableOmrOpen: boolean;
  setIsPrintableOmrOpen: (open: boolean) => void;
  openPrintableOmr: () => void;
  closePrintableOmr: () => void;
  // Stage 15: State-Level Community Merit Roster, Thirukkural Vault & TN Schemes
  isStateMeritOpen: boolean;
  setIsStateMeritOpen: (open: boolean) => void;
  openStateMerit: () => void;
  closeStateMerit: () => void;
  isThirukkuralVaultOpen: boolean;
  setIsThirukkuralVaultOpen: (open: boolean) => void;
  openThirukkuralVault: () => void;
  closeThirukkuralVault: () => void;
  isTnSchemesOpen: boolean;
  setIsTnSchemesOpen: (open: boolean) => void;
  openTnSchemes: () => void;
  closeTnSchemes: () => void;
  // Stage 16: Mains Descriptive Studio, Samacheer Mapping, Archaeology Heritage
  isMainsStudioOpen: boolean;
  setIsMainsStudioOpen: (open: boolean) => void;
  openMainsStudio: () => void;
  closeMainsStudio: () => void;
  isSamacheerMappingOpen: boolean;
  setIsSamacheerMappingOpen: (open: boolean) => void;
  openSamacheerMapping: () => void;
  closeSamacheerMapping: () => void;
  isArchaeologyOpen: boolean;
  setIsArchaeologyOpen: (open: boolean) => void;
  openArchaeology: () => void;
  closeArchaeology: () => void;
  // Stage 17: Oral Interview Board, Daily Current Affairs, Low Data Mode
  isInterviewBoardOpen: boolean;
  setIsInterviewBoardOpen: (open: boolean) => void;
  openInterviewBoard: () => void;
  closeInterviewBoard: () => void;
  isCurrentAffairsOpen: boolean;
  setIsCurrentAffairsOpen: (open: boolean) => void;
  openCurrentAffairs: () => void;
  closeCurrentAffairs: () => void;
  // Stage 18: Rural Offline Data Vault
  isOfflineVaultOpen: boolean;
  setIsOfflineVaultOpen: (open: boolean) => void;
  openOfflineVault: () => void;
  closeOfflineVault: () => void;
  isLowDataMode: boolean;
  toggleLowDataMode: () => void;
  // Stage 19: Intelligent Knowledge Graph & Bottleneck Diagnostics
  isKnowledgeGraphOpen: boolean;
  setIsKnowledgeGraphOpen: (open: boolean) => void;
  openKnowledgeGraph: (initialConceptId?: string) => void;
  closeKnowledgeGraph: () => void;
  knowledgeGraphInitialConceptId: string | null;
  // Stage 20: Real-Time Adaptive AI Mock Exam Arena & Forensic Diagnostic
  isMockArenaOpen: boolean;
  setIsMockArenaOpen: (open: boolean) => void;
  openMockArena: (mockId?: string) => void;
  closeMockArena: () => void;
  activeMockArenaId: string | null;
  // Stage 21: Peer Cohort Benchmarking & Mains Answer Peer Review Exchange
  isPeerCohortOpen: boolean;
  setIsPeerCohortOpen: (open: boolean) => void;
  openPeerCohort: () => void;
  closePeerCohort: () => void;
  // Stage 22: Compulsory Tamil Eligibility Test (G.O. Ms. No. 133 40% Gatekeeper)
  isTamilEligibilityOpen: boolean;
  setIsTamilEligibilityOpen: (open: boolean) => void;
  openTamilEligibility: () => void;
  closeTamilEligibility: () => void;
  // Stage 23: Statewide Cutoff Predictor & Multi-Shift Normalization
  isCutoffPredictorOpen: boolean;
  setIsCutoffPredictorOpen: (open: boolean) => void;
  openCutoffPredictor: () => void;
  closeCutoffPredictor: () => void;
  // Stage 24: 12-Year PYQ Forensic Trend Engine & Recurrence Heatmap
  isPyqTrendModalOpen: boolean;
  setIsPyqTrendModalOpen: (open: boolean) => void;
  openPyqTrendModal: () => void;
  closePyqTrendModal: () => void;
  // Stage 25: Adaptive Spaced Repetition (SRS) Leitner 5-Box Engine
  isSpacedRepetitionOpen: boolean;
  setIsSpacedRepetitionOpen: (open: boolean) => void;
  openSpacedRepetition: () => void;
  closeSpacedRepetition: () => void;
  // Stage 26: Samacheer "Do You Know?" Box Facts, Official OTR/PSTM Engine, Administrative Tamil
  isBoxFactsOpen: boolean;
  setIsBoxFactsOpen: (open: boolean) => void;
  openBoxFacts: () => void;
  closeBoxFacts: () => void;
  isOtrEligibilityOpen: boolean;
  setIsOtrEligibilityOpen: (open: boolean) => void;
  openOtrEligibility: () => void;
  closeOtrEligibility: () => void;
  isAdminTamilOpen: boolean;
  setIsAdminTamilOpen: (open: boolean) => void;
  openAdminTamil: () => void;
  closeAdminTamil: () => void;
  // Stage 27: Aptitude 25/25 Shortcuts Studio & Answer Key Objection Drafter
  isAptitudeShortcutsOpen: boolean;
  setIsAptitudeShortcutsOpen: (open: boolean) => void;
  openAptitudeShortcuts: () => void;
  closeAptitudeShortcuts: () => void;
  isKeyChallengeOpen: boolean;
  setIsKeyChallengeOpen: (open: boolean) => void;
  openKeyChallenge: () => void;
  closeKeyChallenge: () => void;
  // Stage 28: Official Department Counseling & Certificate Verification (CV) Vault
  isCounselingAdvisorOpen: boolean;
  setIsCounselingAdvisorOpen: (open: boolean) => void;
  openCounselingAdvisor: () => void;
  closeCounselingAdvisor: () => void;
  isCvChecklistOpen: boolean;
  setIsCvChecklistOpen: (open: boolean) => void;
  openCvChecklist: () => void;
  closeCvChecklist: () => void;
  isGoTrackerOpen: boolean;
  setIsGoTrackerOpen: (open: boolean) => void;
  openGoTracker: () => void;
  closeGoTracker: () => void;
  isBookBackOpen: boolean;
  setIsBookBackOpen: (open: boolean) => void;
  openBookBack: () => void;
  closeBookBack: () => void;
  isOmrSimulatorOpen: boolean;
  setIsOmrSimulatorOpen: (open: boolean) => void;
  openOmrSimulator: () => void;
  closeOmrSimulator: () => void;
  isAdminMachineryOpen: boolean;
  setIsAdminMachineryOpen: (open: boolean) => void;
  openAdminMachinery: () => void;
  closeAdminMachinery: () => void;
  isEgovServicesOpen: boolean;
  setIsEgovServicesOpen: (open: boolean) => void;
  openEgovServices: () => void;
  closeEgovServices: () => void;
  isTnpscBulletinOpen: boolean;
  setIsTnpscBulletinOpen: (open: boolean) => void;
  openTnpscBulletin: () => void;
  closeTnpscBulletin: () => void;
  isDistrictProfilesOpen: boolean;
  setIsDistrictProfilesOpen: (open: boolean) => void;
  openDistrictProfiles: () => void;
  closeDistrictProfiles: () => void;
  isSocialJusticeOpen: boolean;
  setIsSocialJusticeOpen: (open: boolean) => void;
  openSocialJustice: () => void;
  closeSocialJustice: () => void;
  isTnpscAnnualPlannerOpen: boolean;
  setIsTnpscAnnualPlannerOpen: (open: boolean) => void;
  openTnpscAnnualPlanner: () => void;
  closeTnpscAnnualPlanner: () => void;
  isTnBudgetSurveyOpen: boolean;
  setIsTnBudgetSurveyOpen: (open: boolean) => void;
  openTnBudgetSurvey: () => void;
  closeTnBudgetSurvey: () => void;
  isTnFreedomStruggleOpen: boolean;
  setIsTnFreedomStruggleOpen: (open: boolean) => void;
  openTnFreedomStruggle: () => void;
  closeTnFreedomStruggle: () => void;
  isGeneralEnglishVaultOpen: boolean;
  setIsGeneralEnglishVaultOpen: (open: boolean) => void;
  openGeneralEnglishVault: () => void;
  closeGeneralEnglishVault: () => void;
  isTnEcologyOpen: boolean;
  setIsTnEcologyOpen: (open: boolean) => void;
  openTnEcology: () => void;
  closeTnEcology: () => void;
  isTnStatutoryCommissionsOpen: boolean;
  setIsTnStatutoryCommissionsOpen: (open: boolean) => void;
  openTnStatutoryCommissions: () => void;
  closeTnStatutoryCommissions: () => void;
  isAncientEpigraphyOpen: boolean;
  setIsAncientEpigraphyOpen: (open: boolean) => void;
  openAncientEpigraphy: () => void;
  closeAncientEpigraphy: () => void;
  isTnScienceTechOpen: boolean;
  setIsTnScienceTechOpen: (open: boolean) => void;
  openTnScienceTech: () => void;
  closeTnScienceTech: () => void;
  isTnAgricultureOpen: boolean;
  setIsTnAgricultureOpen: (open: boolean) => void;
  openTnAgriculture: () => void;
  closeTnAgriculture: () => void;
  isTnFolkCultureOpen: boolean;
  setIsTnFolkCultureOpen: (open: boolean) => void;
  openTnFolkCulture: () => void;
  closeTnFolkCulture: () => void;
  isTnWelfareSchemesOpen: boolean;
  setIsTnWelfareSchemesOpen: (open: boolean) => void;
  openTnWelfareSchemes: () => void;
  closeTnWelfareSchemes: () => void;
  isTnRevenueAdminOpen: boolean;
  setIsTnRevenueAdminOpen: (open: boolean) => void;
  openTnRevenueAdmin: () => void;
  closeTnRevenueAdmin: () => void;
  isInterStateWaterOpen: boolean;
  setIsInterStateWaterOpen: (open: boolean) => void;
  openInterStateWater: () => void;
  closeInterStateWater: () => void;
  isTnIndustrialCorridorsOpen: boolean;
  setIsTnIndustrialCorridorsOpen: (open: boolean) => void;
  openTnIndustrialCorridors: () => void;
  closeTnIndustrialCorridors: () => void;
  isTnMineralsEnergyOpen: boolean;
  setIsTnMineralsEnergyOpen: (open: boolean) => void;
  openTnMineralsEnergy: () => void;
  closeTnMineralsEnergy: () => void;
  isTnPublicHealthOpen: boolean;
  setIsTnPublicHealthOpen: (open: boolean) => void;
  openTnPublicHealth: () => void;
  closeTnPublicHealth: () => void;
  logoutUser: () => Promise<void>;
  saveStatus: SaveStatus;
  retrySave: () => Promise<void>;
  // Phase 9: Sync & Hardening
  syncStatus: SyncStatus;
  triggerCloudSync: () => Promise<boolean>;
  isMissedWeekActive: boolean;
  dismissMissedWeekBanner: () => void;
  // Phase 11: Exam Watch & Notification Intelligence
  notifications: NotificationRecord[];
  unreadNotificationCount: number;
  whatChangedSummary: WhatChangedSummary;
  markNotificationRead: (id: string) => Promise<void>;
  markNotificationActionTaken: (id: string) => Promise<void>;
  refreshNotifications: () => Promise<void>;
  // Navigation helpers
  nextScreen: () => void;
  prevScreen: () => void;
  // Phase 13: Closed Beta Event Analytics & Controls
  betaParticipantId: string;
  isBetaAnalyticsEnabled: boolean;
  setBetaAnalyticsEnabled: (enabled: boolean) => void;
  resetBetaData: () => Promise<{ success: boolean; message: string }>;
  authPhone: string;
  setAuthPhone: (phone: string) => void;
  completeOnboarding: () => Promise<void>;
  updateUserProfile: (patch: Partial<UserProfile>) => Promise<void>;
  deleteUserAccount: () => Promise<void>;
  exportUserData: () => Promise<any>;
  // Theme System
  theme: 'dark' | 'light' | 'paper' | 'system';
  setTheme: (theme: 'dark' | 'light' | 'paper' | 'system') => void;
  // Book Reader Experience
  activeReaderBook: LibraryBook | null;
  activeReaderStandard: string;
  setActiveReaderStandard: (std: string) => void;
  activeReaderChapterId: string;
  setActiveReaderChapterId: (chId: string) => void;
  openBookReader: (book: LibraryBook, standard?: string, chapterId?: string) => void;
  // Upcoming Exam Attendance & Intensive Sprint Training Mode
  isAttendingUpcomingExam: boolean;
  setIsAttendingUpcomingExam: (attending: boolean) => void;
  // Duolingo-style Fixed Daily Commitment Tier
  fixedCommitmentTier: 'CASUAL' | 'REGULAR' | 'SERIOUS' | 'INTENSE';
  setFixedCommitmentTier: (tier: 'CASUAL' | 'REGULAR' | 'SERIOUS' | 'INTENSE') => void;
}

const ONBOARDING_FLOW: ScreenName[] = [
  'welcome',
  'profile-setup',
  'exam-select',
  'target-year',
  'knowledge-level',
  'study-time',
  'academy-setup',
  'language-setup',
  'assessment',
  'plan-preview',
  'home',
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const getInitialScreen = (): ScreenName => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const s = params.get('screen') as ScreenName;
      if (s) return s;
      if (window.location.pathname === '/brand-reveal') return 'brand-reveal';
      if (window.location.pathname === '/smart-library') return 'smart-library';
    }
    return 'brand-reveal';
  };

  const isQaMode = typeof window !== 'undefined' && (
    new URLSearchParams(window.location.search).get('qa') === '1' ||
    Boolean(new URLSearchParams(window.location.search).get('screen'))
  );

  const [currentScreen, setCurrentScreen] = useState<ScreenName>(getInitialScreen);
  const currentScreenRef = useRef<ScreenName>(currentScreen);
  currentScreenRef.current = currentScreen;

  const closeModalRoute = (
    setOpen: React.Dispatch<React.SetStateAction<boolean>>,
    routeScreen: ScreenName
  ) => {
    setOpen(false);
    if (currentScreenRef.current === routeScreen) handleSetScreen('home');
  };
  const [uiLanguage, setUiLanguage] = useState<UILanguage>('en');
  const [learningLanguage, setLearningLanguage] = useState<LearningLanguage>('ta');
  const [exams, setExams] = useState<ExamOption[]>(INITIAL_EXAMS);
  const [targetYear, setTargetYear] = useState<number>(2027);
  const [knowledgeLevel, setKnowledgeLevel] = useState<KnowledgeLevel>('know_basics');
  const [dailyStudyHours, setDailyStudyHours] = useState<DailyStudyHours>('1.5h');
  const [academyState, setAcademyState] = useState<AcademyState>({
    hasAcademy: false,
    name: '',
    batch: '',
    uploadedFileName: '',
    extractedPortion: ''
  });
  const [permissions, setPermissions] = useState<PermissionState>({
    notifications: 'prompt',
    camera: 'prompt',
    microphone: 'prompt',
    storage: 'prompt'
  });
  const [dailyTasks, setDailyTasks] = useState<DailyFocusTask[]>(INITIAL_DAILY_TASKS);
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, number>>({});
  const [assessmentSubmitted, setAssessmentSubmitted] = useState<boolean>(false);
  const [streakDays, setStreakDays] = useState<number>(4);
  const [xpPoints, setXpPoints] = useState<number>(320);

  // Phase 8: Production Foundation & Persistence State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    if (isQaMode) {
      return {
        id: 'usr_qa_kgr',
        name: 'KGR',
        email: 'kgr.aspirant@gmail.com',
        uiLanguage: 'en',
        learningLanguage: 'ta',
        teachingLanguage: 'en',
        questionLanguage: 'ta',
        explanationLanguage: 'ta',
        knowledgeLevel: 'know_basics',
        dailyStudyMinutes: 90,
        targetYear: 2027,
        attemptEarlierExamsAsExperience: true,
        onboardingCompleted: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
    return null;
  });
  const [authSession, setAuthSession] = useState<AuthSession | null>(() => {
    if (isQaMode) {
      return {
        token: 'qa_token_kgr',
        user: {
          id: 'usr_qa_kgr',
          name: 'KGR',
          email: 'kgr.aspirant@gmail.com',
          uiLanguage: 'en',
          learningLanguage: 'ta',
          teachingLanguage: 'en',
          questionLanguage: 'ta',
          explanationLanguage: 'ta',
          knowledgeLevel: 'know_basics',
          dailyStudyMinutes: 90,
          targetYear: 2027,
          attemptEarlierExamsAsExperience: true,
          onboardingCompleted: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        expiresAt: Date.now() + 86400000,
        isDevMode: true,
      };
    }
    return null;
  });
  const [authPhone, setAuthPhone] = useState<string>('');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isFindAnythingOpen, setIsFindAnythingOpen] = useState<boolean>(false);
  const [isStudyCirclesOpen, setIsStudyCirclesOpen] = useState<boolean>(false);
  const [studyCirclesContext, setStudyCirclesContext] = useState<{ topicId?: string; fromBookId?: string; fromBookTitle?: string } | null>(null);

  const openStudyCircles = (opts?: { topicId?: string; fromBookId?: string; fromBookTitle?: string }) => {
    setStudyCirclesContext(opts || null);
    setIsStudyCirclesOpen(true);
    handleSetScreen('study-circles');
  };

  const closeStudyCircles = () => {
    closeModalRoute(setIsStudyCirclesOpen, 'study-circles');
  };
  const [isAiTeacherOpen, setIsAiTeacherOpen] = useState<boolean>(false);
  const [teacherContext, setTeacherContext] = useState<TeacherContext | null>(null);

  const openAiTeacher = (ctx: TeacherContext) => {
    setTeacherContext(ctx);
    setIsAiTeacherOpen(true);
  };

  const closeAiTeacher = () => {
    setIsAiTeacherOpen(false);
  };

  // Stage 14: Official TNPSC Mock Hall Ticket & 200-Q OMR Sheet States
  const [isMockHallTicketOpen, setIsMockHallTicketOpen] = useState<boolean>(false);
  const [isPrintableOmrOpen, setIsPrintableOmrOpen] = useState<boolean>(false);

  const openMockHallTicket = () => {
    setIsMockHallTicketOpen(true);
    handleSetScreen('mock-hall-ticket');
  };

  const closeMockHallTicket = () => {
    closeModalRoute(setIsMockHallTicketOpen, 'mock-hall-ticket');
  };

  const openPrintableOmr = () => {
    setIsPrintableOmrOpen(true);
    handleSetScreen('printable-omr');
  };

  const closePrintableOmr = () => {
    closeModalRoute(setIsPrintableOmrOpen, 'printable-omr');
  };

  // Stage 15: State-Level Community Merit Roster, Thirukkural Vault & TN Schemes
  const [isStateMeritOpen, setIsStateMeritOpen] = useState<boolean>(false);
  const [isThirukkuralVaultOpen, setIsThirukkuralVaultOpen] = useState<boolean>(false);
  const [isTnSchemesOpen, setIsTnSchemesOpen] = useState<boolean>(false);

  const openStateMerit = () => {
    setIsStateMeritOpen(true);
    handleSetScreen('state-merit');
  };

  const closeStateMerit = () => {
    closeModalRoute(setIsStateMeritOpen, 'state-merit');
  };

  const openThirukkuralVault = () => {
    setIsThirukkuralVaultOpen(true);
    handleSetScreen('thirukkural-vault');
  };

  const closeThirukkuralVault = () => {
    closeModalRoute(setIsThirukkuralVaultOpen, 'thirukkural-vault');
  };

  const openTnSchemes = () => {
    setIsTnSchemesOpen(true);
    handleSetScreen('tn-schemes');
  };

  const closeTnSchemes = () => {
    closeModalRoute(setIsTnSchemesOpen, 'tn-schemes');
  };

  // Stage 16: Mains Descriptive Studio, Samacheer Mapping, Archaeology Heritage
  const [isMainsStudioOpen, setIsMainsStudioOpen] = useState<boolean>(false);
  const [isSamacheerMappingOpen, setIsSamacheerMappingOpen] = useState<boolean>(false);
  const [isArchaeologyOpen, setIsArchaeologyOpen] = useState<boolean>(false);

  const openMainsStudio = () => {
    setIsMainsStudioOpen(true);
    handleSetScreen('mains-studio');
  };
  const closeMainsStudio = () => {
    closeModalRoute(setIsMainsStudioOpen, 'mains-studio');
  };

  const openSamacheerMapping = () => {
    setIsSamacheerMappingOpen(true);
    handleSetScreen('samacheer-mapping');
  };
  const closeSamacheerMapping = () => {
    closeModalRoute(setIsSamacheerMappingOpen, 'samacheer-mapping');
  };

  const openArchaeology = () => {
    setIsArchaeologyOpen(true);
    handleSetScreen('archaeology');
  };
  const closeArchaeology = () => {
    closeModalRoute(setIsArchaeologyOpen, 'archaeology');
  };

  // Stage 17: Oral Interview Board, Daily Current Affairs, Low Data Mode
  const [isInterviewBoardOpen, setIsInterviewBoardOpen] = useState<boolean>(false);
  const [isCurrentAffairsOpen, setIsCurrentAffairsOpen] = useState<boolean>(false);
  const [isLowDataMode, setIsLowDataMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem('aspire_low_data_mode') === 'true';
      } catch {}
    }
    return false;
  });

  const openInterviewBoard = () => {
    setIsInterviewBoardOpen(true);
    handleSetScreen('interview-board');
  };
  const closeInterviewBoard = () => {
    closeModalRoute(setIsInterviewBoardOpen, 'interview-board');
  };

  const openCurrentAffairs = () => {
    setIsCurrentAffairsOpen(true);
    handleSetScreen('daily-gazette');
  };
  const closeCurrentAffairs = () => {
    closeModalRoute(setIsCurrentAffairsOpen, 'daily-gazette');
  };

  // Stage 18: Rural Low-Bandwidth & Offline Data Vault
  const [isOfflineVaultOpen, setIsOfflineVaultOpen] = useState<boolean>(false);
  const openOfflineVault = () => {
    setIsOfflineVaultOpen(true);
    handleSetScreen('offline-vault');
  };
  const closeOfflineVault = () => {
    closeModalRoute(setIsOfflineVaultOpen, 'offline-vault');
  };

  // Stage 19: Intelligent Knowledge Graph & Bottleneck Diagnostics
  const [isKnowledgeGraphOpen, setIsKnowledgeGraphOpen] = useState<boolean>(false);
  const [knowledgeGraphInitialConceptId, setKnowledgeGraphInitialConceptId] = useState<string | null>(null);
  const openKnowledgeGraph = (initialConceptId?: string) => {
    if (initialConceptId) {
      setKnowledgeGraphInitialConceptId(initialConceptId);
    }
    setIsKnowledgeGraphOpen(true);
    handleSetScreen('knowledge-graph');
  };
  const closeKnowledgeGraph = () => {
    setKnowledgeGraphInitialConceptId(null);
    closeModalRoute(setIsKnowledgeGraphOpen, 'knowledge-graph');
  };

  // Stage 20: Real-Time Adaptive AI Mock Exam Arena & Forensic Diagnostic
  const [isMockArenaOpen, setIsMockArenaOpen] = useState<boolean>(false);
  const [activeMockArenaId, setActiveMockArenaId] = useState<string | null>(null);
  const openMockArena = (mockId?: string) => {
    if (mockId) {
      setActiveMockArenaId(mockId);
    }
    setIsMockArenaOpen(true);
    handleSetScreen('mock-arena');
  };
  const closeMockArena = () => {
    setActiveMockArenaId(null);
    closeModalRoute(setIsMockArenaOpen, 'mock-arena');
  };

  // Stage 21: Peer Cohort Benchmarking & Mains Answer Peer Review Exchange
  const [isPeerCohortOpen, setIsPeerCohortOpen] = useState<boolean>(false);
  const openPeerCohort = () => {
    setIsPeerCohortOpen(true);
    handleSetScreen('peer-cohort');
  };
  const closePeerCohort = () => {
    closeModalRoute(setIsPeerCohortOpen, 'peer-cohort');
  };

  // Stage 22: Compulsory Tamil Eligibility Test (G.O. Ms. No. 133 40% Gatekeeper)
  const [isTamilEligibilityOpen, setIsTamilEligibilityOpen] = useState<boolean>(false);
  const openTamilEligibility = () => {
    setIsTamilEligibilityOpen(true);
    handleSetScreen('tamil-eligibility');
  };
  const closeTamilEligibility = () => {
    closeModalRoute(setIsTamilEligibilityOpen, 'tamil-eligibility');
  };

  // Stage 23: Statewide Cutoff Predictor & Multi-Shift Normalization
  const [isCutoffPredictorOpen, setIsCutoffPredictorOpen] = useState<boolean>(false);
  const openCutoffPredictor = () => {
    setIsCutoffPredictorOpen(true);
    handleSetScreen('cutoff-predictor');
  };
  const closeCutoffPredictor = () => {
    closeModalRoute(setIsCutoffPredictorOpen, 'cutoff-predictor');
  };

  // Stage 24: 12-Year PYQ Forensic Trend Engine & Recurrence Heatmap
  const [isPyqTrendModalOpen, setIsPyqTrendModalOpen] = useState<boolean>(false);
  const openPyqTrendModal = () => {
    setIsPyqTrendModalOpen(true);
    handleSetScreen('pyq-trend');
  };
  const closePyqTrendModal = () => {
    closeModalRoute(setIsPyqTrendModalOpen, 'pyq-trend');
  };

  // Stage 25: Adaptive Spaced Repetition (SRS) Leitner 5-Box Engine
  const [isSpacedRepetitionOpen, setIsSpacedRepetitionOpen] = useState<boolean>(false);
  const openSpacedRepetition = () => {
    setIsSpacedRepetitionOpen(true);
    handleSetScreen('spaced-repetition');
  };
  const closeSpacedRepetition = () => {
    closeModalRoute(setIsSpacedRepetitionOpen, 'spaced-repetition');
  };

  // Stage 26: Samacheer "Do You Know?" Box Facts, Official OTR/PSTM Engine, Administrative Tamil
  const [isBoxFactsOpen, setIsBoxFactsOpen] = useState<boolean>(false);
  const openBoxFacts = () => {
    setIsBoxFactsOpen(true);
    handleSetScreen('box-facts');
  };
  const closeBoxFacts = () => {
    closeModalRoute(setIsBoxFactsOpen, 'box-facts');
  };

  const [isOtrEligibilityOpen, setIsOtrEligibilityOpen] = useState<boolean>(false);
  const openOtrEligibility = () => {
    setIsOtrEligibilityOpen(true);
    handleSetScreen('otr-eligibility');
  };
  const closeOtrEligibility = () => {
    closeModalRoute(setIsOtrEligibilityOpen, 'otr-eligibility');
  };

  const [isAdminTamilOpen, setIsAdminTamilOpen] = useState<boolean>(false);
  const openAdminTamil = () => {
    setIsAdminTamilOpen(true);
    handleSetScreen('admin-tamil');
  };
  const closeAdminTamil = () => {
    closeModalRoute(setIsAdminTamilOpen, 'admin-tamil');
  };

  // Stage 27: Aptitude 25/25 Shortcuts Studio & Answer Key Objection Drafter
  const [isAptitudeShortcutsOpen, setIsAptitudeShortcutsOpen] = useState<boolean>(false);
  const openAptitudeShortcuts = () => {
    setIsAptitudeShortcutsOpen(true);
    handleSetScreen('aptitude-shortcuts');
  };
  const closeAptitudeShortcuts = () => {
    closeModalRoute(setIsAptitudeShortcutsOpen, 'aptitude-shortcuts');
  };

  const [isKeyChallengeOpen, setIsKeyChallengeOpen] = useState<boolean>(false);
  const openKeyChallenge = () => {
    setIsKeyChallengeOpen(true);
    handleSetScreen('key-challenge');
  };
  const closeKeyChallenge = () => {
    closeModalRoute(setIsKeyChallengeOpen, 'key-challenge');
  };

  // Stage 28: Official Department Counseling & Certificate Verification (CV) Vault
  const [isCounselingAdvisorOpen, setIsCounselingAdvisorOpen] = useState<boolean>(false);
  const openCounselingAdvisor = () => {
    setIsCounselingAdvisorOpen(true);
    handleSetScreen('counseling-advisor');
  };
  const closeCounselingAdvisor = () => {
    closeModalRoute(setIsCounselingAdvisorOpen, 'counseling-advisor');
  };

  const [isCvChecklistOpen, setIsCvChecklistOpen] = useState<boolean>(false);
  const openCvChecklist = () => {
    setIsCvChecklistOpen(true);
    handleSetScreen('cv-checklist');
  };
  const closeCvChecklist = () => {
    closeModalRoute(setIsCvChecklistOpen, 'cv-checklist');
  };

  // Stage 29: Landmark Government Orders (G.O.s) & Samacheer 6th-12th Book-Back Vault
  const [isGoTrackerOpen, setIsGoTrackerOpen] = useState<boolean>(false);
  const openGoTracker = () => {
    setIsGoTrackerOpen(true);
    handleSetScreen('go-tracker');
  };
  const closeGoTracker = () => {
    closeModalRoute(setIsGoTrackerOpen, 'go-tracker');
  };

  const [isBookBackOpen, setIsBookBackOpen] = useState<boolean>(false);
  const openBookBack = () => {
    setIsBookBackOpen(true);
    handleSetScreen('book-back');
  };
  const closeBookBack = () => {
    closeModalRoute(setIsBookBackOpen, 'book-back');
  };

  // Stage 30: Official TNPSC OMR Valuation Simulator & Administrative Machinery Manual
  const [isOmrSimulatorOpen, setIsOmrSimulatorOpen] = useState<boolean>(false);
  const openOmrSimulator = () => {
    setIsOmrSimulatorOpen(true);
    handleSetScreen('omr-simulator');
  };
  const closeOmrSimulator = () => {
    closeModalRoute(setIsOmrSimulatorOpen, 'omr-simulator');
  };

  const [isAdminMachineryOpen, setIsAdminMachineryOpen] = useState<boolean>(false);
  const openAdminMachinery = () => {
    setIsAdminMachineryOpen(true);
    handleSetScreen('admin-machinery');
  };
  const closeAdminMachinery = () => {
    closeModalRoute(setIsAdminMachineryOpen, 'admin-machinery');
  };

  // Stage 31: TNeGA e-Governance Citizen Services & TNPSC Official Gazette Bulletin Desk
  const [isEgovServicesOpen, setIsEgovServicesOpen] = useState<boolean>(false);
  const openEgovServices = () => {
    setIsEgovServicesOpen(true);
    handleSetScreen('egov-services');
  };
  const closeEgovServices = () => {
    closeModalRoute(setIsEgovServicesOpen, 'egov-services');
  };

  const [isTnpscBulletinOpen, setIsTnpscBulletinOpen] = useState<boolean>(false);
  const openTnpscBulletin = () => {
    setIsTnpscBulletinOpen(true);
    handleSetScreen('tnpsc-bulletin');
  };
  const closeTnpscBulletin = () => {
    closeModalRoute(setIsTnpscBulletinOpen, 'tnpsc-bulletin');
  };

  // Stage 32: TN 38 Districts & Social Justice Stalwart Leaders Matrix
  const [isDistrictProfilesOpen, setIsDistrictProfilesOpen] = useState<boolean>(false);
  const openDistrictProfiles = () => {
    setIsDistrictProfilesOpen(true);
    handleSetScreen('district-profile');
  };
  const closeDistrictProfiles = () => {
    closeModalRoute(setIsDistrictProfilesOpen, 'district-profile');
  };

  const [isSocialJusticeOpen, setIsSocialJusticeOpen] = useState<boolean>(false);
  const openSocialJustice = () => {
    setIsSocialJusticeOpen(true);
    handleSetScreen('social-justice');
  };
  const closeSocialJustice = () => {
    closeModalRoute(setIsSocialJusticeOpen, 'social-justice');
  };

  // Stage 33: TNPSC Annual Planner & TN Budget Economic Survey Navigator
  const [isTnpscAnnualPlannerOpen, setIsTnpscAnnualPlannerOpen] = useState<boolean>(false);
  const openTnpscAnnualPlanner = () => {
    setIsTnpscAnnualPlannerOpen(true);
    handleSetScreen('tnpsc-annual-planner');
  };
  const closeTnpscAnnualPlanner = () => {
    closeModalRoute(setIsTnpscAnnualPlannerOpen, 'tnpsc-annual-planner');
  };

  const [isTnBudgetSurveyOpen, setIsTnBudgetSurveyOpen] = useState<boolean>(false);
  const openTnBudgetSurvey = () => {
    setIsTnBudgetSurveyOpen(true);
    handleSetScreen('tn-budget-survey');
  };
  const closeTnBudgetSurvey = () => {
    closeModalRoute(setIsTnBudgetSurveyOpen, 'tn-budget-survey');
  };

  // Stage 34: TN Freedom Struggle & Women Patriots & Group 2/2A General English Studio
  const [isTnFreedomStruggleOpen, setIsTnFreedomStruggleOpen] = useState<boolean>(false);
  const openTnFreedomStruggle = () => {
    setIsTnFreedomStruggleOpen(true);
    handleSetScreen('tn-freedom-struggle');
  };
  const closeTnFreedomStruggle = () => {
    closeModalRoute(setIsTnFreedomStruggleOpen, 'tn-freedom-struggle');
  };

  const [isGeneralEnglishVaultOpen, setIsGeneralEnglishVaultOpen] = useState<boolean>(false);
  const openGeneralEnglishVault = () => {
    setIsGeneralEnglishVaultOpen(true);
    handleSetScreen('general-english-vault');
  };
  const closeGeneralEnglishVault = () => {
    closeModalRoute(setIsGeneralEnglishVaultOpen, 'general-english-vault');
  };

  const [isTnEcologyOpen, setIsTnEcologyOpen] = useState<boolean>(false);
  const openTnEcology = () => {
    setIsTnEcologyOpen(true);
    handleSetScreen('tn-ecology-wildlife');
  };
  const closeTnEcology = () => {
    closeModalRoute(setIsTnEcologyOpen, 'tn-ecology-wildlife');
  };

  const [isTnStatutoryCommissionsOpen, setIsTnStatutoryCommissionsOpen] = useState<boolean>(false);
  const openTnStatutoryCommissions = () => {
    setIsTnStatutoryCommissionsOpen(true);
    handleSetScreen('tn-statutory-commissions');
  };
  const closeTnStatutoryCommissions = () => {
    closeModalRoute(setIsTnStatutoryCommissionsOpen, 'tn-statutory-commissions');
  };

  const [isAncientEpigraphyOpen, setIsAncientEpigraphyOpen] = useState<boolean>(false);
  const openAncientEpigraphy = () => {
    setIsAncientEpigraphyOpen(true);
    handleSetScreen('ancient-epigraphy');
  };
  const closeAncientEpigraphy = () => {
    closeModalRoute(setIsAncientEpigraphyOpen, 'ancient-epigraphy');
  };

  const [isTnScienceTechOpen, setIsTnScienceTechOpen] = useState<boolean>(false);
  const openTnScienceTech = () => {
    setIsTnScienceTechOpen(true);
    handleSetScreen('tn-science-tech');
  };
  const closeTnScienceTech = () => {
    closeModalRoute(setIsTnScienceTechOpen, 'tn-science-tech');
  };

  const [isTnAgricultureOpen, setIsTnAgricultureOpen] = useState<boolean>(false);
  const openTnAgriculture = () => {
    setIsTnAgricultureOpen(true);
    handleSetScreen('tn-agriculture-irrigation');
  };
  const closeTnAgriculture = () => {
    closeModalRoute(setIsTnAgricultureOpen, 'tn-agriculture-irrigation');
  };

  const [isTnFolkCultureOpen, setIsTnFolkCultureOpen] = useState<boolean>(false);
  const openTnFolkCulture = () => {
    setIsTnFolkCultureOpen(true);
    handleSetScreen('tn-folk-culture');
  };
  const closeTnFolkCulture = () => {
    closeModalRoute(setIsTnFolkCultureOpen, 'tn-folk-culture');
  };

  const [isTnWelfareSchemesOpen, setIsTnWelfareSchemesOpen] = useState<boolean>(false);
  const openTnWelfareSchemes = () => {
    setIsTnWelfareSchemesOpen(true);
    handleSetScreen('tn-welfare-schemes');
  };
  const closeTnWelfareSchemes = () => {
    closeModalRoute(setIsTnWelfareSchemesOpen, 'tn-welfare-schemes');
  };

  const [isTnRevenueAdminOpen, setIsTnRevenueAdminOpen] = useState<boolean>(false);
  const openTnRevenueAdmin = () => {
    setIsTnRevenueAdminOpen(true);
    handleSetScreen('tn-revenue-administration');
  };
  const closeTnRevenueAdmin = () => {
    closeModalRoute(setIsTnRevenueAdminOpen, 'tn-revenue-administration');
  };

  const [isInterStateWaterOpen, setIsInterStateWaterOpen] = useState<boolean>(false);
  const openInterStateWater = () => {
    setIsInterStateWaterOpen(true);
    handleSetScreen('interstate-water-disputes');
  };
  const closeInterStateWater = () => {
    closeModalRoute(setIsInterStateWaterOpen, 'interstate-water-disputes');
  };

  const [isTnIndustrialCorridorsOpen, setIsTnIndustrialCorridorsOpen] = useState<boolean>(false);
  const openTnIndustrialCorridors = () => {
    setIsTnIndustrialCorridorsOpen(true);
    handleSetScreen('tn-industrial-corridors');
  };
  const closeTnIndustrialCorridors = () => {
    closeModalRoute(setIsTnIndustrialCorridorsOpen, 'tn-industrial-corridors');
  };

  const [isTnMineralsEnergyOpen, setIsTnMineralsEnergyOpen] = useState<boolean>(false);
  const openTnMineralsEnergy = () => {
    setIsTnMineralsEnergyOpen(true);
    handleSetScreen('tn-minerals-energy');
  };
  const closeTnMineralsEnergy = () => {
    closeModalRoute(setIsTnMineralsEnergyOpen, 'tn-minerals-energy');
  };

  const [isTnPublicHealthOpen, setIsTnPublicHealthOpen] = useState<boolean>(false);
  const openTnPublicHealth = () => {
    setIsTnPublicHealthOpen(true);
    handleSetScreen('tn-public-health');
  };
  const closeTnPublicHealth = () => {
    closeModalRoute(setIsTnPublicHealthOpen, 'tn-public-health');
  };

  const toggleLowDataMode = () => {
    setIsLowDataMode((prev) => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('aspire_low_data_mode', String(next));
        } catch {}
      }
      return next;
    });
  };

  // Collapsible Sidebar State with localStorage persistence
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem('aspire_sidebar_collapsed') === 'true';
      } catch {}
    }
    return false;
  });

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('aspire_sidebar_collapsed', String(next));
      } catch {}
      return next;
    });
  };

  // 4D Arcade Sound & FX State
  const [isArcadeSoundEnabled, setIsArcadeSoundEnabled] = useState<boolean>(() => {
    return arcadeAudio.isSoundEnabled();
  });

  const toggleArcadeSound = () => {
    const next = arcadeAudio.toggleSound();
    setIsArcadeSoundEnabled(next);
    return next;
  };

  useEffect(() => {
    arcadeAudio.initArcadeEventListeners();
  }, []);

  // Book Reader Experience States
  const [activeReaderBook, setActiveReaderBook] = useState<LibraryBook | null>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('aspire1_active_reader_book_id');
        if (saved) {
          const found = SMART_LIBRARY_BOOKS.find((b) => b.id === saved);
          if (found) return found;
        }
      } catch {}
    }
    return SMART_LIBRARY_BOOKS[0] || null;
  });
  const [activeReaderStandard, setActiveReaderStandard] = useState<string>('10th');
  const [activeReaderChapterId, setActiveReaderChapterId] = useState<string>('');

  const openBookReader = (book: LibraryBook, standard?: string, chapterId?: string) => {
    setActiveReaderBook(book);
    const std = standard || (book.standards && book.standards[0] ? book.standards[0].standard : '10th');
    setActiveReaderStandard(std);
    const targetChapter = chapterId || (
      book.standards?.find(s => s.standard === std)?.chapters[0]?.id || ''
    );
    setActiveReaderChapterId(targetChapter);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('aspire1_active_reader_book_id', book.id);
        if (targetChapter) localStorage.setItem('aspire1_active_reader_chapter_id', targetChapter);
      } catch {}
    }
    handleSetScreen('book-reader');
  };

  // Upcoming Exam Attendance & Intensive Sprint Training Mode
  const [isAttendingUpcomingExam, setIsAttendingUpcomingExamState] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem('aspire1_attending_upcoming_exam') === 'true';
      } catch {}
    }
    return false;
  });

  const setIsAttendingUpcomingExam = (attending: boolean) => {
    setIsAttendingUpcomingExamState(attending);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('aspire1_attending_upcoming_exam', attending ? 'true' : 'false');
      } catch {}
    }
  };

  // Global Cmd+K / Ctrl+K listener for Find Anything Command Palette
  useEffect(() => {
    const handleGlobalCmdK = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsFindAnythingOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalCmdK);
    return () => window.removeEventListener('keydown', handleGlobalCmdK);
  }, []);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('SAVED');
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(SyncService.getStatus());
  const [isMissedWeekActive, setIsMissedWeekActive] = useState<boolean>(false);

  // Initialize SyncService and hydrate persistent state from IndexedDB on startup
  useEffect(() => {
    SyncService.init();
    const unsub = SyncService.subscribe(status => {
      setSyncStatus(status);
    });

    const hydrateState = async () => {
      try {
        setSaveStatus('SAVING');
        const session = await AuthService.restoreSession();
        if (session) {
          setAuthSession(session);
          if (session.user) {
            setCurrentUser(session.user);
            setUiLanguage(session.user.uiLanguage);
            setLearningLanguage(session.user.learningLanguage);
            setKnowledgeLevel(session.user.knowledgeLevel);
            setTargetYear(session.user.targetYear);
          }
          // Attempt automatic cloud sync pull
          SyncService.flush().catch(console.warn);
        }

        const userId = session?.user?.id || 'usr_default_aspirant';
        const prefs = await PersistenceService.getUserPreferences(userId);
        if (prefs) {
          setUiLanguage(prefs.uiLanguage);
          setLearningLanguage(prefs.learningLanguage);
        }

        setSaveStatus('SAVED');
      } catch (err) {
        console.warn('[AppContext] Hydration fallback:', err);
        setSaveStatus('IDLE');
      }
    };

    hydrateState();

    return () => {
      unsub();
    };
  }, []);

  // Phase 4: Exam Intelligence State
  const [selectedExamDetailId, setSelectedExamDetailId] = useState<string>('tnpsc_g2');
  const [notificationChannels, setNotificationChannels] = useState<NotificationChannelConfig[]>(INITIAL_NOTIFICATION_CHANNELS);

  // Phase 5: Learn Path & AI Teaching Engine State
  const [activeSubjectId, setActiveSubjectId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const s = new URLSearchParams(window.location.search).get('subject');
      if (s) return s;
    }
    return 'indian-polity';
  });
  const [activeTopicId, setActiveTopicId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const t = new URLSearchParams(window.location.search).get('topic');
      if (t) return t;
    }
    return 'fundamental-rights';
  });
  const [completedTopicsList, setCompletedTopicsList] = useState<string[]>([
    'const-basics',
    'preamble',
    'citizenship',
    'thodar-amaipu',
    'vetrumai',
    'hcf-lcm',
  ]);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>(SAMPLE_MISTAKES_LIST);
  const [quickCards, setQuickCards] = useState<QuickCard[]>(SAMPLE_QUICK_CARDS);

  // Phase 13: Closed Beta State & Instrumentation
  const [isBetaAnalyticsEnabled, setIsBetaAnalyticsEnabled] = useState<boolean>(BetaAnalyticsService.isAnalyticsEnabled());
  const [betaParticipantId, setBetaParticipantId] = useState<string>(BetaAnalyticsService.getParticipantId());

  const handleSetBetaAnalyticsEnabled = (enabled: boolean) => {
    BetaAnalyticsService.setAnalyticsEnabled(enabled);
    setIsBetaAnalyticsEnabled(enabled);
  };

  const handleResetBetaData = async () => {
    const res = await BetaAnalyticsService.resetBetaData();
    setBetaParticipantId(BetaAnalyticsService.getParticipantId());
    return res;
  };
  const [theme, setThemeState] = useState<'dark' | 'light' | 'paper' | 'system'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('aspire1_theme') as 'dark' | 'light' | 'paper' | 'system';
      if (saved === 'dark' || saved === 'light' || saved === 'paper' || saved === 'system') return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const applyTheme = () => {
      let resolved: 'dark' | 'light' | 'paper' = 'dark';
      if (theme === 'system') {
        resolved = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      } else {
        resolved = theme;
      }
      document.documentElement.setAttribute('data-theme', resolved);
      document.body.setAttribute('data-theme', resolved);
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', resolved === 'dark' ? '#121110' : '#F6F1E7');
      }
    };
    applyTheme();

    if (theme === 'system') {
      const media = window.matchMedia('(prefers-color-scheme: light)');
      const listener = () => applyTheme();
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    }
  }, [theme]);

  const handleSetTheme = (t: 'dark' | 'light' | 'paper' | 'system') => {
    setThemeState(t);
    if (typeof window !== 'undefined') {
      localStorage.setItem('aspire1_theme', t);
    }
  };

  const [screenHistory, setScreenHistory] = useState<ScreenName[]>([]);

  const handleSetScreen = (screen: ScreenName) => {
    // Route guard: if trying to access authenticated app pages while unauthenticated
    const authRestrictedScreens: ScreenName[] = [
      'home',
      'today',
      'learn',
      'subject',
      'topic',
      'learning-session',
      'practice',
      'practice-session',
      'mock-test',
      'mock-result',
      'ai-coach',
      'settings',
      'notification-center',
      'exam-calendar',
      'exam-details',
      'permissions-privacy',
      'profile',
    ];

    if (!currentUser && !authSession && authRestrictedScreens.includes(screen) && !isQaMode) {
      screen = 'auth';
    }

    if (screen !== currentScreenRef.current) {
      setScreenHistory(prev => [...prev, currentScreenRef.current]);
      if (typeof window !== 'undefined' && window.history && typeof window.history.pushState === 'function') {
        const url = new URL(window.location.href);
        if (screen !== 'smart-library' && screen !== 'book-reader') {
          url.searchParams.delete('book');
          url.searchParams.delete('contextBook');
          url.searchParams.delete('contextUnit');
        }
        if (screen !== 'pyq-archive') {
          url.searchParams.delete('bookmarked');
        }
        window.history.pushState({ screen }, '', url.pathname + url.search);
      }
    }
    setCurrentScreen(screen);
    // Phase 13: Closed Beta Event Tracking
    switch (screen) {
      case 'home':
        BetaAnalyticsService.track('TODAY_VIEWED', 'home');
        BetaAnalyticsService.track('UP_NEXT_VIEWED', 'home');
        break;
      case 'today':
        BetaAnalyticsService.track('TODAY_VIEWED', 'today');
        break;
      case 'learn':
      case 'subject':
      case 'topic':
        BetaAnalyticsService.track('LESSON_STARTED', screen);
        break;
      case 'learning-session':
        BetaAnalyticsService.track('LESSON_STARTED', 'learning-session', activeTopicId);
        break;
      case 'practice':
      case 'practice-session':
      case 'mock-test':
        BetaAnalyticsService.track('QUESTION_ANSWERED', screen);
        break;
      case 'exam-calendar':
      case 'exam-details':
        BetaAnalyticsService.track('EXAM_VIEWED', screen, selectedExamDetailId);
        break;
      case 'notification-center':
        BetaAnalyticsService.track('NOTIFICATION_VIEWED', 'notification-center');
        break;
      case 'welcome':
        BetaAnalyticsService.track('ONBOARDING_STARTED', 'welcome');
        break;
      case 'assessment':
        BetaAnalyticsService.track('DIAGNOSTIC_STARTED', 'assessment');
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    // Modal hygiene: whenever the active screen changes away from a route-backed
    // modal view, reset its overlay state so browser Back or sidebar navigation
    // never unexpectedly reopens an old modal over the new screen.
    if (currentScreen !== 'study-circles') setIsStudyCirclesOpen(false);
    if (currentScreen !== 'mock-hall-ticket') setIsMockHallTicketOpen(false);
    if (currentScreen !== 'printable-omr') setIsPrintableOmrOpen(false);
    if (currentScreen !== 'state-merit') setIsStateMeritOpen(false);
    if (currentScreen !== 'thirukkural-vault') setIsThirukkuralVaultOpen(false);
    if (currentScreen !== 'tn-schemes') setIsTnSchemesOpen(false);
    if (currentScreen !== 'mains-studio') setIsMainsStudioOpen(false);
    if (currentScreen !== 'samacheer-mapping') setIsSamacheerMappingOpen(false);
    if (currentScreen !== 'archaeology') setIsArchaeologyOpen(false);
    if (currentScreen !== 'interview-board') setIsInterviewBoardOpen(false);
    if (currentScreen !== 'daily-gazette') setIsCurrentAffairsOpen(false);
    if (currentScreen !== 'offline-vault') setIsOfflineVaultOpen(false);
    if (currentScreen !== 'knowledge-graph') setIsKnowledgeGraphOpen(false);
    if (currentScreen !== 'mock-arena') setIsMockArenaOpen(false);
    if (currentScreen !== 'peer-cohort') setIsPeerCohortOpen(false);
    if (currentScreen !== 'tamil-eligibility') setIsTamilEligibilityOpen(false);
    if (currentScreen !== 'cutoff-predictor') setIsCutoffPredictorOpen(false);
    if (currentScreen !== 'pyq-trend') setIsPyqTrendModalOpen(false);
    if (currentScreen !== 'spaced-repetition') setIsSpacedRepetitionOpen(false);
    if (currentScreen !== 'box-facts') setIsBoxFactsOpen(false);
    if (currentScreen !== 'otr-eligibility') setIsOtrEligibilityOpen(false);
    if (currentScreen !== 'admin-tamil') setIsAdminTamilOpen(false);
    if (currentScreen !== 'aptitude-shortcuts') setIsAptitudeShortcutsOpen(false);
    if (currentScreen !== 'key-challenge') setIsKeyChallengeOpen(false);
    if (currentScreen !== 'counseling-advisor') setIsCounselingAdvisorOpen(false);
    if (currentScreen !== 'cv-checklist') setIsCvChecklistOpen(false);
    if (currentScreen !== 'go-tracker') setIsGoTrackerOpen(false);
    if (currentScreen !== 'book-back') setIsBookBackOpen(false);
    if (currentScreen !== 'omr-simulator') setIsOmrSimulatorOpen(false);
    if (currentScreen !== 'admin-machinery') setIsAdminMachineryOpen(false);
    if (currentScreen !== 'egov-services') setIsEgovServicesOpen(false);
    if (currentScreen !== 'tnpsc-bulletin') setIsTnpscBulletinOpen(false);
    if (currentScreen !== 'district-profile') setIsDistrictProfilesOpen(false);
    if (currentScreen !== 'social-justice') setIsSocialJusticeOpen(false);
    if (currentScreen !== 'tnpsc-annual-planner') setIsTnpscAnnualPlannerOpen(false);
    if (currentScreen !== 'tn-budget-survey') setIsTnBudgetSurveyOpen(false);
    if (currentScreen !== 'tn-freedom-struggle') setIsTnFreedomStruggleOpen(false);
    if (currentScreen !== 'general-english-vault') setIsGeneralEnglishVaultOpen(false);
    if (currentScreen !== 'tn-ecology-wildlife') setIsTnEcologyOpen(false);
    if (currentScreen !== 'tn-statutory-commissions') setIsTnStatutoryCommissionsOpen(false);
    if (currentScreen !== 'ancient-epigraphy') setIsAncientEpigraphyOpen(false);
    if (currentScreen !== 'tn-science-tech') setIsTnScienceTechOpen(false);
    if (currentScreen !== 'tn-agriculture-irrigation') setIsTnAgricultureOpen(false);
    if (currentScreen !== 'tn-folk-culture') setIsTnFolkCultureOpen(false);
    if (currentScreen !== 'tn-welfare-schemes') setIsTnWelfareSchemesOpen(false);
    if (currentScreen !== 'tn-revenue-administration') setIsTnRevenueAdminOpen(false);
    if (currentScreen !== 'interstate-water-disputes') setIsInterStateWaterOpen(false);
    if (currentScreen !== 'tn-industrial-corridors') setIsTnIndustrialCorridorsOpen(false);
    if (currentScreen !== 'interview-board') setIsInterviewBoardOpen(false);
    if (currentScreen !== 'tn-minerals-energy') setIsTnMineralsEnergyOpen(false);
    if (currentScreen !== 'tn-public-health') setIsTnPublicHealthOpen(false);
    setIsFindAnythingOpen(false);
  }, [currentScreen]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      if (screenHistory.length > 0) {
        const prev = screenHistory[screenHistory.length - 1];
        setScreenHistory(hist => hist.slice(0, -1));
        setCurrentScreen(prev);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [screenHistory]);

  const goBack = () => {
    if (screenHistory.length > 0) {
      const prev = screenHistory[screenHistory.length - 1];
      setScreenHistory(hist => hist.slice(0, -1));
      setCurrentScreen(prev);
    } else {
      setCurrentScreen('home');
    }
  };

  const navigateToSubject = (subjectId: string) => {
    setActiveSubjectId(subjectId);
    handleSetScreen('subject');
  };

  const navigateToTopic = (subjectId: string, topicId: string) => {
    setActiveSubjectId(subjectId);
    setActiveTopicId(topicId);
    handleSetScreen('topic');
  };

  const startLearningSession = (topicId?: string) => {
    if (topicId) {
      setActiveTopicId(topicId);
    }
    BetaAnalyticsService.track('LESSON_STARTED', 'learning-session', topicId || activeTopicId);
    handleSetScreen('learning-session');
  };

  const markTopicCompleted = (topicId: string) => {
    setCompletedTopicsList(prev => (prev.includes(topicId) ? prev : [...prev, topicId]));
    setXpPoints(xp => xp + 80);
    BetaAnalyticsService.track('LESSON_COMPLETED', 'learning-session', topicId);
  };

  const recordMistake = (item: Omit<MistakeRecord, 'id' | 'timestamp'>) => {
    const newRecord: MistakeRecord = {
      ...item,
      id: `mistake-${Date.now()}`,
      timestamp: 'Just now',
    };
    setMistakes(prev => [newRecord, ...prev]);
    const userId = currentUser?.id || 'usr_default_aspirant';
    PersistenceService.saveMistake({ ...newRecord, userId }).catch(console.warn);
    BetaAnalyticsService.track('MISTAKE_CREATED', 'practice', undefined, { topic: item.topicTitleEn, category: item.mistakeType });

    // Adaptive plan connection: automatically schedule a focused gap revision task
    setPlanTasks(prev => {
      const alreadyQueued = prev.some(
        t => t.titleEn.toLowerCase().includes(item.concept.toLowerCase()) && t.status !== 'COMPLETED'
      );
      if (!alreadyQueued) {
        const revTask: DailyPlanTask = {
          id: `task_rev_${Date.now()}`,
          orderNumber: 2,
          titleEn: `Targeted Revision: ${item.concept}`,
          titleTa: `குறிக்கோள் மீளாய்வு: ${item.concept}`,
          subtitleEn: `Close diagnosed ${item.mistakeType.replace(/_/g, ' ').toLowerCase()}`,
          subtitleTa: `கண்டறியப்பட்ட பாட இடைவெளியை சரிசெய்தல்`,
          subject: item.topicTitleEn || 'Indian Polity & Constitution',
          topicId: item.topicId,
          type: 'revision',
          durationMinutes: 15,
          status: 'NOT_STARTED',
          priority: 'IMPORTANT',
          reasonType: 'WEAKNESS',
          reasonEn: `Auto-scheduled from practice error: ${item.noteEn}`,
          reasonTa: `பயிற்சிப் பிழையிலிருந்து தானாக திட்டமிடப்பட்டது: ${item.noteTa}`,
          xpAward: 25,
          targetScreen: 'learn',
          targetTopicId: item.topicId,
        };
        const first = prev[0] || revTask;
        const rest = prev.slice(1);
        return [first, revTask, ...rest];
      }
      return prev;
    });
  };

  const redeemMistake = (questionIdOrTopicId: string) => {
    setMistakes(prev => prev.filter(m => m.questionId !== questionIdOrTopicId && m.topicId !== questionIdOrTopicId && m.concept !== questionIdOrTopicId));
    journeyService.recordLearningEvent({
      type: 'TRAP_REDEEMED',
      topicId: questionIdOrTopicId,
    });
    BetaAnalyticsService.track('MISTAKE_REVIEWED', 'practice', undefined, { target: questionIdOrTopicId });
  };

  const updateCardStatus = (cardId: string, status: 'GOT_IT' | 'REVIEW_LATER' | 'DIDNT_KNOW') => {
    setQuickCards(prev => {
      const next = prev.map(c => (c.id === cardId ? { ...c, status } : c));
      const targetCard = next.find(c => c.id === cardId);
      if (targetCard) {
        const userId = currentUser?.id || 'usr_default_aspirant';
        PersistenceService.saveQuickCard({ ...targetCard, userId }).catch(console.warn);
      }
      return next;
    });
    if (status === 'GOT_IT') {
      setXpPoints(xp => xp + 10);
    }
  };

  const addQuickCard = (card: QuickCard) => {
    setQuickCards(prev => {
      if (prev.some(c => c.id === card.id)) return prev;
      const next = [card, ...prev];
      const userId = currentUser?.id || 'usr_default_aspirant';
      PersistenceService.saveQuickCard({ ...card, userId }).catch(console.warn);
      return next;
    });
  };

  const addXp = (amount: number) => {
    setXpPoints(xp => xp + amount);
  };

  // Phase 6: Personal Preparation Engine State
  const [planTasks, setPlanTasks] = useState<DailyPlanTask[]>(INITIAL_PLAN_TASKS);
  const [planSummary, setPlanSummary] = useState<DailyPlanSummary>(INITIAL_PLAN_SUMMARY);
  const [weeklyDays, setWeeklyDays] = useState<WeeklyPlanDay[]>(INITIAL_WEEKLY_DAYS);
  const [weeklyTarget, setWeeklyTarget] = useState<WeeklyTarget>(INITIAL_WEEKLY_TARGET);
  const [weeklyReview, setWeeklyReview] = useState<WeeklyReview>(INITIAL_WEEKLY_REVIEW);
  const [targetStudyMinutes, setTargetStudyMinutes] = useState<number>(120);
  const [spentMinutesToday, setSpentMinutesToday] = useState<number>(0);

  const parseStudyHoursToMinutes = (hrs: DailyStudyHours): number => {
    switch (hrs) {
      case '30m': return 30;
      case '45m': return 45;
      case '1h': return 60;
      case '1.5h': return 90;
      case '2h': return 120;
      case '3h': return 180;
      case '5h': return 300;
      default: return 90;
    }
  };

  const handleSetDailyStudyHours = (hrs: DailyStudyHours) => {
    setDailyStudyHours(hrs);
    const minutes = parseStudyHoursToMinutes(hrs);
    setTargetStudyMinutes(minutes);
    const remaining = Math.max(0, minutes - spentMinutesToday);
    const adjusted = PreparationEngineService.adjustPlanForAvailableTime(planTasks, remaining);
    setPlanTasks(adjusted);
    setPlanSummary(prev => ({
      ...prev,
      totalMinutes: minutes,
      totalTasks: adjusted.length,
    }));
    if (currentUser) {
      const updatedUser = { ...currentUser, dailyStudyMinutes: minutes };
      setCurrentUser(updatedUser);
      PersistenceService.saveUserProfile(updatedUser).catch(console.warn);
    }
  };

  const recordSpentMinutes = (minutes: number) => {
    setSpentMinutesToday(prev => {
      const nextSpent = prev + minutes;
      const res = PreparationEngineService.recalculateSession(planTasks, nextSpent, targetStudyMinutes);
      setPlanTasks(res.updatedTasks);
      setPlanSummary(p => ({
        ...p,
        completedMinutes: nextSpent,
        totalTasks: res.updatedTasks.length,
        guiltFreeAdjustmentNoteEn: res.adaptationNoteEn,
        guiltFreeAdjustmentNoteTa: res.adaptationNoteTa,
      }));
      return nextSpent;
    });
  };

  const completePlanTask = (taskId: string) => {
    const taskMinutes = planTasks.find(t => t.id === taskId)?.durationMinutes || 20;
    setPlanTasks(prev => {
      const updated = prev.map(t =>
        t.id === taskId ? { ...t, status: 'COMPLETED' as const } : t
      );
      return PreparationEngineService.updatePrioritiesAfterCompletion(updated);
    });
    setSpentMinutesToday(prev => prev + taskMinutes);
    setPlanSummary(prev => ({
      ...prev,
      completedTasks: prev.completedTasks + 1,
      completedMinutes: prev.completedMinutes + taskMinutes,
      xpEarned: prev.xpEarned + (planTasks.find(t => t.id === taskId)?.xpAward || 30),
    }));
    setXpPoints(xp => xp + 40);
    BetaAnalyticsService.track('TASK_COMPLETED', 'plan', undefined, { taskId });
  };

  const skipPlanTask = (taskId: string) => {
    setPlanTasks(prev => {
      const updated = prev.map(t =>
        t.id === taskId ? { ...t, status: 'SKIPPED' as const } : t
      );
      return PreparationEngineService.updatePrioritiesAfterCompletion(updated);
    });
  };

  const reschedulePlanTask = (taskId: string) => {
    setPlanTasks(prev => {
      const updated = prev.map(t =>
        t.id === taskId ? { ...t, status: 'RESCHEDULED' as const } : t
      );
      return PreparationEngineService.updatePrioritiesAfterCompletion(updated);
    });
  };

  const compressPlanToDuration = (minutes: number) => {
    setTargetStudyMinutes(minutes);
    const adjusted = PreparationEngineService.adjustPlanForAvailableTime(planTasks, minutes);
    setPlanTasks(adjusted);
    setPlanSummary(prev => ({
      ...prev,
      totalMinutes: minutes,
      totalTasks: adjusted.length,
    }));
  };

  // Duolingo-style Fixed Daily Commitment Tier (Casual 15m, Regular 30m, Serious 60m, Intense 120m)
  const [fixedCommitmentTier, setFixedCommitmentTierState] = useState<'CASUAL' | 'REGULAR' | 'SERIOUS' | 'INTENSE'>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('aspire1_fixed_commitment_tier') as any;
        if (['CASUAL', 'REGULAR', 'SERIOUS', 'INTENSE'].includes(saved)) return saved;
      } catch {}
    }
    return 'REGULAR';
  });

  const setFixedCommitmentTier = (tier: 'CASUAL' | 'REGULAR' | 'SERIOUS' | 'INTENSE') => {
    setFixedCommitmentTierState(tier);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('aspire1_fixed_commitment_tier', tier);
      } catch {}
    }
    const mins = tier === 'CASUAL' ? 15 : tier === 'REGULAR' ? 30 : tier === 'SERIOUS' ? 60 : 120;
    compressPlanToDuration(mins);
  };

  const triggerGuiltFreeRecalculation = () => {
    const { tasks, summaryPatch } = PreparationEngineService.recalculateAfterMissedDay(planTasks);
    setPlanTasks(tasks);
    setPlanSummary(prev => ({ ...prev, ...summaryPatch }));
  };

  const selectExamForDetails = (id: string) => {
    setSelectedExamDetailId(id);
    setCurrentScreen('exam-details');
  };

  const toggleNotificationChannel = (category: string) => {
    setNotificationChannels(prev =>
      prev.map(ch => (ch.category === category ? { ...ch, enabled: !ch.enabled } : ch))
    );
  };

  const toggleExam = (id: string) => {
    setExams(prev => {
      const updated = prev.map(ex => (ex.id === id ? { ...ex, selected: !ex.selected } : ex));
      const selected = updated.filter(e => e.selected);
      // Recalculate plan without losing completed history
      setPlanSummary(p => ({
        ...p,
        primaryExam: selected.length > 1 ? 'Unified Multi-Exam Track' : (selected[0]?.name || 'Government Exam'),
      }));
      if (currentUser) {
        PersistenceService.saveExamTargets(currentUser.id, selected.map(e => ({
          id: `target_${currentUser.id}_${e.id}`,
          userId: currentUser.id,
          examId: e.id,
          targetYear: currentUser.targetYear || targetYear,
          relationship: 'TARGET_ATTEMPT' as const,
        }))).catch(console.warn);
      }
      return updated;
    });
  };

  const setTargetYearWithRecalc = (newYear: number) => {
    setTargetYear(newYear);
    const yearsDiff = Math.max(1, newYear - 2026);
    setPlanSummary(prev => ({
      ...prev,
      weeksRemaining: yearsDiff * 52,
      dailyFocusEn: `Pacing optimized for ${newYear} examination cycle`,
      dailyFocusTa: `${newYear} தேர்வுக்கான உகந்த தயாரிப்பு நடைமுறை`,
    }));
    if (currentUser) {
      const updated = { ...currentUser, targetYear: newYear };
      setCurrentUser(updated);
      PersistenceService.saveUserProfile(updated).catch(console.warn);
    }
  };

  const triggerCloudSync = async (): Promise<boolean> => {
    return await SyncService.flush();
  };

  const dismissMissedWeekBanner = () => {
    setIsMissedWeekActive(false);
    BetaAnalyticsService.track('PLAN_RECOVERY_STARTED', 'home');
  };

  const updateAcademyState = (patch: Partial<AcademyState>) => {
    setAcademyState(prev => ({ ...prev, ...patch }));
  };

  const setPermission = (key: keyof PermissionState, status: 'granted' | 'denied') => {
    setPermissions(prev => ({ ...prev, [key]: status }));
  };

  const toggleTask = (id: string) => {
    setDailyTasks(prev =>
      prev.map(t => {
        if (t.id === id) {
          const newState = !t.completed;
          if (newState) {
            setXpPoints(xp => xp + 40);
          } else {
            setXpPoints(xp => Math.max(0, xp - 40));
          }
          return { ...t, completed: newState };
        }
        return t;
      })
    );
  };

  const recordAssessmentAnswer = (questionId: string, optionIndex: number) => {
    setAssessmentAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const submitAssessment = () => {
    setAssessmentSubmitted(true);
    setXpPoints(xp => xp + 100);
  };

  // Phase 7: Practice & Assessment Intelligence
  const [activePracticeConfig, setActivePracticeConfig] = useState<PracticeSessionConfig>({
    mode: 'CONTINUE',
    titleEn: 'Polity & Fundamental Rights Practice',
    titleTa: 'அரசியலமைப்பு & அடிப்படை உரிமைகள் பயிற்சி',
    questionCount: 5,
    topicId: 'polity_unit5_fr',
  });
  const [activeMockTest, setActiveMockTest] = useState<MockTest | null>(SAMPLE_MOCK_TESTS[0]);
  const [lastMockResult, setLastMockResult] = useState<MockResult | null>(null);

  const startPracticeSession = (config: PracticeSessionConfig) => {
    setActivePracticeConfig(config);
    setCurrentScreen('practice-session');
  };

  const startMockTest = (mockId: string) => {
    const found = SAMPLE_MOCK_TESTS.find(m => m.id === mockId) || SAMPLE_MOCK_TESTS[0];
    setActiveMockTest(found);
    setCurrentScreen('mock-test');
  };

  const submitMockTestResult = (result: MockResult) => {
    setLastMockResult(result);
    setXpPoints(xp => xp + (result.accuracyPct >= 70 ? 120 : 75));
    setCurrentScreen('mock-result');
  };

  const logoutUser = async () => {
    await AuthService.logout();
    setAuthSession(null);
    setCurrentUser(null);
    handleSetScreen('auth');
  };

  const deleteUserAccount = async () => {
    await AuthService.deleteAccount();
    setAuthSession(null);
    setCurrentUser(null);
    handleSetScreen('auth');
  };

  const exportUserData = async () => {
    return await AuthService.exportUserData();
  };

  const completeOnboarding = async () => {
    const mins =
      dailyStudyHours === '30m' ? 30 :
      dailyStudyHours === '45m' ? 45 :
      dailyStudyHours === '1h' ? 60 :
      dailyStudyHours === '1.5h' ? 90 :
      dailyStudyHours === '2h' ? 120 :
      dailyStudyHours === '3h' ? 180 : 300;

    const userToSave: UserProfile = {
      ...(currentUser || {
        id: `usr_${Date.now()}`,
        name: 'Aspirant',
        email: 'aspirant@aspire1.in',
        uiLanguage,
        learningLanguage,
        teachingLanguage: 'en',
        questionLanguage: 'ta',
        explanationLanguage: 'ta',
        knowledgeLevel,
        dailyStudyMinutes: mins,
        targetYear,
        createdAt: new Date().toISOString(),
      }),
      onboardingCompleted: true,
      updatedAt: new Date().toISOString(),
    };
    setCurrentUser(userToSave);
    await PersistenceService.saveUserProfile(userToSave);
    BetaAnalyticsService.track('ONBOARDING_COMPLETED', 'plan-preview');
    setCurrentScreen('home');
  };

  const updateUserProfile = async (patch: Partial<UserProfile>) => {
    const baseUser: UserProfile = currentUser || {
      id: 'usr_default_aspirant',
      name: 'Aspirant',
      email: 'aspirant@aspire1.in',
      uiLanguage,
      learningLanguage,
      teachingLanguage: 'en',
      questionLanguage: 'ta',
      explanationLanguage: 'ta',
      knowledgeLevel,
      dailyStudyMinutes: 90,
      targetYear,
      onboardingCompleted: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updated: UserProfile = {
      ...baseUser,
      ...patch,
      updatedAt: new Date().toISOString(),
    };

    setCurrentUser(updated);

    // Sync individual states if present in patch
    if (patch.targetYear !== undefined) {
      setTargetYearWithRecalc(patch.targetYear);
    }
    if (patch.knowledgeLevel !== undefined) {
      setKnowledgeLevel(patch.knowledgeLevel);
    }
    if (patch.uiLanguage !== undefined) {
      setUiLanguage(patch.uiLanguage);
    }
    if (patch.learningLanguage !== undefined) {
      setLearningLanguage(patch.learningLanguage);
    }
    if (patch.dailyStudyMinutes !== undefined) {
      const mins = patch.dailyStudyMinutes;
      const hrs: DailyStudyHours =
        mins <= 30 ? '30m' :
        mins <= 45 ? '45m' :
        mins <= 60 ? '1h' :
        mins <= 90 ? '1.5h' :
        mins <= 120 ? '2h' :
        mins <= 180 ? '3h' : '5h';
      setDailyStudyHours(hrs);
      setTargetStudyMinutes(mins);
      const adjusted = PreparationEngineService.adjustPlanForAvailableTime(planTasks, mins);
      setPlanTasks(adjusted);
      setPlanSummary(prev => ({
        ...prev,
        totalMinutes: mins,
        totalTasks: adjusted.length,
      }));
      PersistenceService.saveDailyPlan(updated.id, {
        ...planSummary,
        totalMinutes: mins,
        totalTasks: adjusted.length,
      }, adjusted).catch(console.warn);
    }

    try {
      await PersistenceService.saveUserProfile(updated);
      SyncService.flush().catch(console.warn);
      BetaAnalyticsService.track('TARGET_CONFIGURED', 'profile', undefined, patch as any);
    } catch (err) {
      console.warn('[AppContext] updateUserProfile persistence error:', err);
    }
  };

  const retrySave = async () => {
    setSaveStatus('SAVING');
    try {
      if (currentUser) {
        await PersistenceService.saveUserProfile(currentUser);
        await PersistenceService.saveDailyPlan(currentUser.id, planSummary, planTasks);
      }
      setSaveStatus('SAVED');
    } catch {
      setSaveStatus('ERROR');
    }
  };

  const nextScreen = () => {
    const idx = ONBOARDING_FLOW.indexOf(currentScreen);
    if (idx !== -1 && idx < ONBOARDING_FLOW.length - 1) {
      setCurrentScreen(ONBOARDING_FLOW[idx + 1]);
    } else {
      completeOnboarding();
      setCurrentScreen('home');
    }
  };

  const prevScreen = () => {
    const idx = ONBOARDING_FLOW.indexOf(currentScreen);
    if (idx > 0) {
      setCurrentScreen(ONBOARDING_FLOW[idx - 1]);
    } else {
      setCurrentScreen('home');
    }
  };

  // Phase 11: Exam Watch & Notification Intelligence
  const [notifications, setNotifications] = useState<NotificationRecord[]>([
    {
      id: 'notif_init_1',
      userId: 'usr_default_aspirant',
      eventId: 'ev_g2_appl_close',
      sourceId: 'src_tnpsc_g2_notif_2026',
      examId: 'tnpsc_g2',
      type: 'APPLICATION_DEADLINE_CHANGED',
      priority: 'CRITICAL',
      titleEn: 'TNPSC Group II Application Deadline Approaching',
      titleTa: 'டி.என்.பி.எஸ்.சி குரூப் II விண்ணப்பக் கட்டணம் மற்றும் சமர்ப்பிப்பு இறுதி நாள்',
      bodyEn: 'Online portal closes in 48 hours. Ensure photo specifications and community certificate details are verified.',
      bodyTa: 'இணையதள விண்ணப்பப் பதிவு 48 மணி நேரத்தில் முடிவடைகிறது. புகைப்பட விவரங்கள் மற்றும் சாதிச் சான்றிதழை சரிபார்க்கவும்.',
      actionType: 'COMPLETE_APPLICATION',
      actionCtaEn: 'Complete Application',
      actionCtaTa: 'விண்ணப்பத்தை சமர்ப்பிக்கவும்',
      sourceRef: 'Official Gazette Notification No. 08/2026',
      sourceVerifiedAt: '2026-09-18T00:00:00Z',
      isExperienceAttempt: true,
      createdAt: new Date().toISOString(),
      sentAt: new Date().toISOString(),
      readAt: null,
      actionTakenAt: null,
    },
    {
      id: 'notif_init_2',
      userId: 'usr_default_aspirant',
      eventId: 'ev_g2_exam_date',
      sourceId: 'src_tnpsc_g2_notif_2026',
      examId: 'tnpsc_g2',
      type: 'EXAM_DATE_CHANGED',
      priority: 'IMPORTANT',
      titleEn: 'TNPSC Group II Exam Date Confirmed',
      titleTa: 'டி.என்.பி.எஸ்.சி குரூப் II தேர்வு தேதி உறுதி செய்யப்பட்டது',
      bodyEn: 'Preliminary Examination scheduled for 24 November 2026 across all district centers.',
      bodyTa: 'முதல்நிலைத் தேர்வு 2026 நவம்பர் 24 அன்று அனைத்து மாவட்ட மையங்களிலும் நடைபெறுகிறது.',
      actionType: 'REVIEW_PREPARATION_PLAN',
      actionCtaEn: 'Review Preparation Plan',
      actionCtaTa: 'பயிற்சி திட்டத்தை மதிப்பாய்வு செய்க',
      sourceRef: 'Commission Press Release 2026/G2',
      sourceVerifiedAt: '2026-09-18T00:00:00Z',
      isExperienceAttempt: true,
      createdAt: new Date().toISOString(),
      sentAt: new Date().toISOString(),
      readAt: null,
      actionTakenAt: null,
    },
  ]);

  const [whatChangedSummary, setWhatChangedSummary] = useState<WhatChangedSummary>({
    hasChanges: true,
    count: 2,
    headlineEn: '2 important updates need your attention',
    headlineTa: '2 முக்கிய அறிவிப்புகள் உங்கள் கவனத்திற்கு தேவை',
    changes: [
      {
        id: 'c1',
        examId: 'tnpsc_g2',
        textEn: 'TNPSC Group II application deadline closes in 48 hours',
        textTa: 'டி.என்.பி.எஸ்.சி குரூப் II விண்ணப்பக் கட்டணம் மற்றும் சமர்ப்பிப்பு இறுதி நாள்',
        priority: 'CRITICAL',
        actionType: 'COMPLETE_APPLICATION',
        sourceRef: 'Official Gazette No. 08/2026',
      },
      {
        id: 'c2',
        examId: 'tnpsc_g2',
        textEn: 'Preliminary Examination scheduled for 24 November 2026',
        textTa: 'முதல்நிலைத் தேர்வு 2026 நவம்பர் 24 அன்று நடைபெறுகிறது',
        priority: 'IMPORTANT',
        actionType: 'REVIEW_PREPARATION_PLAN',
        sourceRef: 'Commission Press Release',
      },
    ],
  });

  const unreadNotificationCount = notifications.filter((n) => !n.readAt).length;

  const refreshNotifications = async () => {
    try {
      const serverNotifs = await ExamWatchClientService.getNotifications(authSession?.token);
      if (serverNotifs && serverNotifs.length > 0) {
        setNotifications(serverNotifs);
      }
      const summary = await ExamWatchClientService.getWhatChangedSummary(authSession?.token);
      if (summary) {
        setWhatChangedSummary(summary);
      }
    } catch (err) {
      console.warn('[AppContext] Failed to refresh notifications:', err);
    }
  };

  const markNotificationRead = async (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, readAt: new Date().toISOString() } : n))
    );
    await ExamWatchClientService.markAsRead(id, authSession?.token);
  };

  const markNotificationActionTaken = async (id: string) => {
    const now = new Date().toISOString();
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, actionTakenAt: now, readAt: n.readAt || now } : n))
    );
    await ExamWatchClientService.markActionTaken(id, authSession?.token);
    BetaAnalyticsService.track('NOTIFICATION_ACTIONED', 'notification', undefined, { notifId: id });
  };

  // Plan Adaptation: If an active critical notification exists (e.g. COMPLETE_APPLICATION),
  // dynamically inject a focused 10-minute application readiness task into planTasks without destroying study tasks.
  useEffect(() => {
    const hasCriticalApp = notifications.some(
      (n) => n.priority === 'CRITICAL' && n.actionType === 'COMPLETE_APPLICATION' && !n.actionTakenAt
    );

    if (hasCriticalApp) {
      setPlanTasks((prev) => {
        const alreadyHas = prev.some((t) => t.id === 'task_exam_watch_application_readiness');
        if (alreadyHas) return prev;
        const appTask: DailyPlanTask = {
          id: 'task_exam_watch_application_readiness',
          orderNumber: 0,
          titleEn: 'Verify Online Application Submission',
          titleTa: 'இணையதள விண்ணப்பப் பதிவை உறுதி செய்தல்',
          subtitleEn: 'Crucial: TNPSC Group II window closes within 48 hours',
          subtitleTa: 'முக்கியம்: டி.என்.பி.எஸ்.சி குரூப் II விண்ணப்பப் பதிவு 48 மணி நேரத்தில் முடிவடைகிறது',
          subject: 'Exam Intelligence',
          type: 'urgent_deadline',
          durationMinutes: 10,
          status: 'NOT_STARTED',
          priority: 'UP_NEXT',
          reasonType: 'EXAM_URGENCY',
          xpAward: 50,
          reasonEn: 'Official Commission deadline approaching. Immediate submission verification prevents disqualification.',
          reasonTa: 'தேர்வு எச்சரிக்கை: குரூப் II விண்ணப்பம் முடிவடைகிறது. 10 நிமிட சரிபார்ப்பு நிராகரிப்பைத் தவிர்க்கும்.',
          targetScreen: 'exam-details',
        };
        return [appTask, ...prev.map((t) => (t.priority === 'UP_NEXT' ? { ...t, priority: 'IMPORTANT' as const } : t))];
      });
    }
  }, [notifications]);

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        setScreen: handleSetScreen,
        goBack,
        uiLanguage,
        setUiLanguage,
        learningLanguage,
        setLearningLanguage,
        exams,
        toggleExam,
        targetYear,
        setTargetYear: setTargetYearWithRecalc,
        knowledgeLevel,
        setKnowledgeLevel,
        dailyStudyHours,
        setDailyStudyHours: handleSetDailyStudyHours,
        academyState,
        updateAcademyState,
        permissions,
        setPermission,
        dailyTasks,
        toggleTask,
        upcomingExams: UPCOMING_EXAMS,
        aiCoachInsight: INITIAL_AI_INSIGHT,
        assessmentAnswers,
        recordAssessmentAnswer,
        assessmentSubmitted,
        submitAssessment,
        streakDays,
        xpPoints,
        selectedExamDetailId,
        selectExamForDetails,
        notificationChannels,
        toggleNotificationChannel,
        activeSubjectId,
        setActiveSubjectId,
        activeTopicId,
        setActiveTopicId,
        navigateToSubject,
        navigateToTopic,
        startLearningSession,
        completedTopicsList,
        markTopicCompleted,
        mistakes,
        recordMistake,
        redeemMistake,
        quickCards,
        updateCardStatus,
        addQuickCard,
        addXp,
        planTasks,
        planSummary,
        weeklyDays,
        weeklyTarget,
        weeklyReview,
        targetStudyMinutes,
        spentMinutesToday,
        recordSpentMinutes,
        completePlanTask,
        skipPlanTask,
        reschedulePlanTask,
        compressPlanToDuration,
        triggerGuiltFreeRecalculation,
        activePracticeConfig,
        setActivePracticeConfig,
        startPracticeSession,
        activeMockTest,
        startMockTest,
        lastMockResult,
        submitMockTestResult,
        currentUser,
        setCurrentUser,
        authSession,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isFindAnythingOpen,
        setIsFindAnythingOpen,
        isStudyCirclesOpen,
        setIsStudyCirclesOpen,
        studyCirclesContext,
        openStudyCircles,
        closeStudyCircles,
        isAiTeacherOpen,
        teacherContext,
        openAiTeacher,
        closeAiTeacher,
        isMockHallTicketOpen,
        setIsMockHallTicketOpen,
        openMockHallTicket,
        closeMockHallTicket,
        isPrintableOmrOpen,
        setIsPrintableOmrOpen,
        openPrintableOmr,
        closePrintableOmr,
        isStateMeritOpen,
        setIsStateMeritOpen,
        openStateMerit,
        closeStateMerit,
        isThirukkuralVaultOpen,
        setIsThirukkuralVaultOpen,
        openThirukkuralVault,
        closeThirukkuralVault,
        isTnSchemesOpen,
        setIsTnSchemesOpen,
        openTnSchemes,
        closeTnSchemes,
        isMainsStudioOpen,
        setIsMainsStudioOpen,
        openMainsStudio,
        closeMainsStudio,
        isSamacheerMappingOpen,
        setIsSamacheerMappingOpen,
        openSamacheerMapping,
        closeSamacheerMapping,
        isArchaeologyOpen,
        setIsArchaeologyOpen,
        openArchaeology,
        closeArchaeology,
        isInterviewBoardOpen,
        setIsInterviewBoardOpen,
        openInterviewBoard,
        closeInterviewBoard,
        isCurrentAffairsOpen,
        setIsCurrentAffairsOpen,
        openCurrentAffairs,
        closeCurrentAffairs,
        isOfflineVaultOpen,
        setIsOfflineVaultOpen,
        openOfflineVault,
        closeOfflineVault,
        isLowDataMode,
        toggleLowDataMode,
        isKnowledgeGraphOpen,
        setIsKnowledgeGraphOpen,
        openKnowledgeGraph,
        closeKnowledgeGraph,
        knowledgeGraphInitialConceptId,
        isMockArenaOpen,
        setIsMockArenaOpen,
        openMockArena,
        closeMockArena,
        activeMockArenaId,
        isPeerCohortOpen,
        setIsPeerCohortOpen,
        openPeerCohort,
        closePeerCohort,
        isTamilEligibilityOpen,
        setIsTamilEligibilityOpen,
        openTamilEligibility,
        closeTamilEligibility,
        isCutoffPredictorOpen,
        setIsCutoffPredictorOpen,
        openCutoffPredictor,
        closeCutoffPredictor,
        isPyqTrendModalOpen,
        setIsPyqTrendModalOpen,
        openPyqTrendModal,
        closePyqTrendModal,
        isSpacedRepetitionOpen,
        setIsSpacedRepetitionOpen,
        openSpacedRepetition,
        closeSpacedRepetition,
        isBoxFactsOpen,
        setIsBoxFactsOpen,
        openBoxFacts,
        closeBoxFacts,
        isOtrEligibilityOpen,
        setIsOtrEligibilityOpen,
        openOtrEligibility,
        closeOtrEligibility,
        isAdminTamilOpen,
        setIsAdminTamilOpen,
        openAdminTamil,
        closeAdminTamil,
        isAptitudeShortcutsOpen,
        setIsAptitudeShortcutsOpen,
        openAptitudeShortcuts,
        closeAptitudeShortcuts,
        isKeyChallengeOpen,
        setIsKeyChallengeOpen,
        openKeyChallenge,
        closeKeyChallenge,
        isCounselingAdvisorOpen,
        setIsCounselingAdvisorOpen,
        openCounselingAdvisor,
        closeCounselingAdvisor,
        isCvChecklistOpen,
        setIsCvChecklistOpen,
        openCvChecklist,
        closeCvChecklist,
        isGoTrackerOpen,
        setIsGoTrackerOpen,
        openGoTracker,
        closeGoTracker,
        isBookBackOpen,
        setIsBookBackOpen,
        openBookBack,
        closeBookBack,
        isOmrSimulatorOpen,
        setIsOmrSimulatorOpen,
        openOmrSimulator,
        closeOmrSimulator,
        isAdminMachineryOpen,
        setIsAdminMachineryOpen,
        openAdminMachinery,
        closeAdminMachinery,
        isEgovServicesOpen,
        setIsEgovServicesOpen,
        openEgovServices,
        closeEgovServices,
        isTnpscBulletinOpen,
        setIsTnpscBulletinOpen,
        openTnpscBulletin,
        closeTnpscBulletin,
        isDistrictProfilesOpen,
        setIsDistrictProfilesOpen,
        openDistrictProfiles,
        closeDistrictProfiles,
        isSocialJusticeOpen,
        setIsSocialJusticeOpen,
        openSocialJustice,
        closeSocialJustice,
        isTnpscAnnualPlannerOpen,
        setIsTnpscAnnualPlannerOpen,
        openTnpscAnnualPlanner,
        closeTnpscAnnualPlanner,
        isTnBudgetSurveyOpen,
        setIsTnBudgetSurveyOpen,
        openTnBudgetSurvey,
        closeTnBudgetSurvey,
        isTnFreedomStruggleOpen,
        setIsTnFreedomStruggleOpen,
        openTnFreedomStruggle,
        closeTnFreedomStruggle,
        isGeneralEnglishVaultOpen,
        setIsGeneralEnglishVaultOpen,
        openGeneralEnglishVault,
        closeGeneralEnglishVault,
        isTnEcologyOpen,
        setIsTnEcologyOpen,
        openTnEcology,
        closeTnEcology,
        isTnStatutoryCommissionsOpen,
        setIsTnStatutoryCommissionsOpen,
        openTnStatutoryCommissions,
        closeTnStatutoryCommissions,
        isAncientEpigraphyOpen,
        setIsAncientEpigraphyOpen,
        openAncientEpigraphy,
        closeAncientEpigraphy,
        isTnScienceTechOpen,
        setIsTnScienceTechOpen,
        openTnScienceTech,
        closeTnScienceTech,
        isTnAgricultureOpen,
        setIsTnAgricultureOpen,
        openTnAgriculture,
        closeTnAgriculture,
        isTnFolkCultureOpen,
        setIsTnFolkCultureOpen,
        openTnFolkCulture,
        closeTnFolkCulture,
        isTnWelfareSchemesOpen,
        setIsTnWelfareSchemesOpen,
        openTnWelfareSchemes,
        closeTnWelfareSchemes,
        isTnRevenueAdminOpen,
        setIsTnRevenueAdminOpen,
        openTnRevenueAdmin,
        closeTnRevenueAdmin,
        isInterStateWaterOpen,
        setIsInterStateWaterOpen,
        openInterStateWater,
        closeInterStateWater,
        isTnIndustrialCorridorsOpen,
        setIsTnIndustrialCorridorsOpen,
        openTnIndustrialCorridors,
        closeTnIndustrialCorridors,
        isTnMineralsEnergyOpen,
        setIsTnMineralsEnergyOpen,
        openTnMineralsEnergy,
        closeTnMineralsEnergy,
        isTnPublicHealthOpen,
        setIsTnPublicHealthOpen,
        openTnPublicHealth,
        closeTnPublicHealth,
        logoutUser,
        saveStatus,
        retrySave,
        syncStatus,
        triggerCloudSync,
        isMissedWeekActive,
        dismissMissedWeekBanner,
        notifications,
        unreadNotificationCount,
        whatChangedSummary,
        markNotificationRead,
        markNotificationActionTaken,
        refreshNotifications,
        nextScreen,
        prevScreen,
        betaParticipantId,
        isBetaAnalyticsEnabled,
        setBetaAnalyticsEnabled: handleSetBetaAnalyticsEnabled,
        resetBetaData: handleResetBetaData,
        authPhone,
        setAuthPhone,
        completeOnboarding,
        updateUserProfile,
        deleteUserAccount,
        exportUserData,
        theme,
        setTheme: handleSetTheme,
        activeReaderBook,
        activeReaderStandard,
        setActiveReaderStandard,
        activeReaderChapterId,
        setActiveReaderChapterId,
        openBookReader,
        isAttendingUpcomingExam,
        setIsAttendingUpcomingExam,
        fixedCommitmentTier,
        setFixedCommitmentTier,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        toggleSidebar,
        isArcadeSoundEnabled,
        toggleArcadeSound,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
