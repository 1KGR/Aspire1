import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { SplashScreen } from './components/onboarding/SplashScreen';
import { ProfileSetupScreen } from './components/onboarding/ProfileSetupScreen';
import { WelcomeScreen } from './components/onboarding/WelcomeScreen';
import { HowItWorksScreen } from './components/onboarding/HowItWorksScreen';
import { ExamSelectionScreen } from './components/onboarding/ExamSelectionScreen';
import { TargetYearScreen } from './components/onboarding/TargetYearScreen';
import { KnowledgeLevelScreen } from './components/onboarding/KnowledgeLevelScreen';
import { StudyTimeScreen } from './components/onboarding/StudyTimeScreen';
import { AcademySetupScreen } from './components/onboarding/AcademySetupScreen';
import { LanguageSetupScreen } from './components/onboarding/LanguageSetupScreen';
import { PermissionsScreen } from './components/onboarding/PermissionsScreen';
import { InitialAssessmentScreen } from './components/onboarding/InitialAssessmentScreen';
import { PlanPreviewScreen } from './components/onboarding/PlanPreviewScreen';
import { ProfilePage } from './components/profile/ProfilePage';
import { HomeDashboard } from './components/home/HomeDashboard';
import { ExamCalendarPage } from './components/exam/ExamCalendarPage';
import { ExamDetailsPage } from './components/exam/ExamDetailsPage';
import { ExamReadinessPage } from './components/exam/ExamReadinessPage';
import { LearnHomePage } from './components/learn/LearnHomePage';
import { SubjectPage } from './components/learn/SubjectPage';
import { TopicPage } from './components/learn/TopicPage';
import { LearningSessionPage } from './components/learn/LearningSessionPage';
import { CodedexQuestPlayer } from './components/learn/CodedexQuestPlayer';
const GoogleFlowStudioModal = React.lazy(() => import('./components/common/GoogleFlowStudioModal').then(m => ({ default: m.GoogleFlowStudioModal })));
import { DailyPlanPage } from './components/plan/DailyPlanPage';
import { PracticeHomePage } from './components/practice/PracticeHomePage';
import { PracticeSessionPage } from './components/practice/PracticeSessionPage';
import { MockSimulationPage } from './components/practice/MockSimulationPage';
import { MockResultPage } from './components/practice/MockResultPage';
import { PermissionsPrivacyPage } from './components/settings/PermissionsPrivacyPage';
import { NotificationCenterPage } from './components/notifications/NotificationCenterPage';
import { OfflineBanner } from './components/common/OfflineBanner';
import { AuthModal } from './components/auth/AuthModal';
import { BetaFeedbackModal } from './components/beta/BetaFeedbackModal';
import { BetaModeratorDashboard } from './components/beta/BetaModeratorDashboard';
import { BetaAnalyticsService } from './services/betaAnalyticsService';
import { AICoach } from './components/ai/AICoach';
import { AICoachPage } from './components/ai/AICoachPage';
import { AuthWelcomeScreen } from './components/auth/AuthWelcomeScreen';
import { PhoneLoginScreen } from './components/auth/PhoneLoginScreen';
import { OtpVerifyScreen } from './components/auth/OtpVerifyScreen';
import { MoreSettingsPage } from './components/settings/MoreSettingsPage';
import { BottomNavigation } from './components/common/BottomNavigation';
import { DesktopSidebar } from './components/common/DesktopSidebar';
const SmartLibraryPage = React.lazy(() => import('./components/library/SmartLibraryPage').then(m => ({ default: m.SmartLibraryPage })));
import { BrandReveal } from './components/brand/BrandReveal';
import { AuthService } from './services/authService';
import { arcadeAudio } from './services/arcadeAudioService';
import { FindAnythingModal } from './components/search/FindAnythingModal';
const StudyCirclesModal = React.lazy(() => import('./components/community/StudyCirclesModal').then(m => ({ default: m.StudyCirclesModal })));
const PyqArchivePage = React.lazy(() => import('./components/study/PyqArchivePage').then(m => ({ default: m.PyqArchivePage })));
const ExamModePage = React.lazy(() => import('./components/study/ExamModePage').then(m => ({ default: m.ExamModePage })));
const MockTestHubPage = React.lazy(() => import('./components/practice/MockTestHubPage').then(m => ({ default: m.MockTestHubPage })));
import { ContextAwareAiTutor } from './components/study/ContextAwareAiTutor';
const BookReaderPage = React.lazy(() => import('./components/library/BookReaderPage').then(m => ({ default: m.BookReaderPage })));
const AiTeacherModal = React.lazy(() => import('./components/study/AiTeacherModal').then(m => ({ default: m.AiTeacherModal })));
const GroupPlayRoomPage = React.lazy(() => import('./components/groupPlay/GroupPlayRoomPage').then(m => ({ default: m.GroupPlayRoomPage })));
const MockHallTicketModal = React.lazy(() => import('./components/exam/MockHallTicketModal').then(m => ({ default: m.MockHallTicketModal })));
const PrintableOmrSheetModal = React.lazy(() => import('./components/study/PrintableOmrSheetModal').then(m => ({ default: m.PrintableOmrSheetModal })));
const StateMeritSimulatorModal = React.lazy(() => import('./components/exam/StateMeritSimulatorModal').then(m => ({ default: m.StateMeritSimulatorModal })));
const ThirukkuralVaultModal = React.lazy(() => import('./components/learn/ThirukkuralVaultModal').then(m => ({ default: m.ThirukkuralVaultModal })));
const TamilNaduSchemesDirectoryModal = React.lazy(() => import('./components/learn/TamilNaduSchemesDirectoryModal').then(m => ({ default: m.TamilNaduSchemesDirectoryModal })));
const MainsAnswerStudioModal = React.lazy(() => import('./components/exam/MainsAnswerStudioModal').then(m => ({ default: m.MainsAnswerStudioModal })));
const SamacheerMappingModal = React.lazy(() => import('./components/learn/SamacheerMappingModal').then(m => ({ default: m.SamacheerMappingModal })));
const ArchaeologyHeritageModal = React.lazy(() => import('./components/learn/ArchaeologyHeritageModal').then(m => ({ default: m.ArchaeologyHeritageModal })));
const InterviewBoardModal = React.lazy(() => import('./components/exam/InterviewBoardModal').then(m => ({ default: m.InterviewBoardModal })));
const DailyCurrentAffairsModal = React.lazy(() => import('./components/learn/DailyCurrentAffairsModal').then(m => ({ default: m.DailyCurrentAffairsModal })));
const OfflineVaultModal = React.lazy(() => import('./components/common/OfflineVaultModal').then(m => ({ default: m.OfflineVaultModal })));
const KnowledgeGraphModal = React.lazy(() => import('./components/learn/KnowledgeGraphModal').then(m => ({ default: m.KnowledgeGraphModal })));
const MockExamArenaModal = React.lazy(() => import('./components/practice/MockExamArenaModal').then(m => ({ default: m.MockExamArenaModal })));
const PeerCohortModal = React.lazy(() => import('./components/study/PeerCohortModal').then(m => ({ default: m.PeerCohortModal })));
const TamilEligibilityModal = React.lazy(() => import('./components/study/TamilEligibilityModal').then(m => ({ default: m.TamilEligibilityModal })));
const CutoffPredictorModal = React.lazy(() => import('./components/exam/CutoffPredictorModal').then(m => ({ default: m.CutoffPredictorModal })));
const PyqTrendHeatmapModal = React.lazy(() => import('./components/practice/PyqTrendHeatmapModal').then(m => ({ default: m.PyqTrendHeatmapModal })));
const CurrentOnTrendPage = React.lazy(() => import('./components/learn/CurrentOnTrendPage').then(m => ({ default: m.CurrentOnTrendPage })));
const SpacedRepetitionModal = React.lazy(() => import('./components/study/SpacedRepetitionModal').then(m => ({ default: m.SpacedRepetitionModal })));
const SamacheerBoxFactsModal = React.lazy(() => import('./components/learn/SamacheerBoxFactsModal').then(m => ({ default: m.SamacheerBoxFactsModal })));
const OtrEligibilityModal = React.lazy(() => import('./components/exam/OtrEligibilityModal').then(m => ({ default: m.OtrEligibilityModal })));
const AdministrativeTamilModal = React.lazy(() => import('./components/learn/AdministrativeTamilModal').then(m => ({ default: m.AdministrativeTamilModal })));
const AptitudeShortcutsModal = React.lazy(() => import('./components/practice/AptitudeShortcutsModal').then(m => ({ default: m.AptitudeShortcutsModal })));
const KeyChallengeDrafterModal = React.lazy(() => import('./components/exam/KeyChallengeDrafterModal').then(m => ({ default: m.KeyChallengeDrafterModal })));
const DepartmentCounselingModal = React.lazy(() => import('./components/exam/DepartmentCounselingModal').then(m => ({ default: m.DepartmentCounselingModal })));
const CertificateVerificationModal = React.lazy(() => import('./components/exam/CertificateVerificationModal').then(m => ({ default: m.CertificateVerificationModal })));
const GovernmentOrdersModal = React.lazy(() => import('./components/learn/GovernmentOrdersModal').then(m => ({ default: m.GovernmentOrdersModal })));
const SamacheerBookBackModal = React.lazy(() => import('./components/learn/SamacheerBookBackModal').then(m => ({ default: m.SamacheerBookBackModal })));
const OmrValuationSimulatorModal = React.lazy(() => import('./components/exam/OmrValuationSimulatorModal').then(m => ({ default: m.OmrValuationSimulatorModal })));
const AdministrativeMachineryModal = React.lazy(() => import('./components/learn/AdministrativeMachineryModal').then(m => ({ default: m.AdministrativeMachineryModal })));
const EGovernanceServicesModal = React.lazy(() => import('./components/learn/EGovernanceServicesModal').then(m => ({ default: m.EGovernanceServicesModal })));
const TnpscBulletinModal = React.lazy(() => import('./components/learn/TnpscBulletinModal').then(m => ({ default: m.TnpscBulletinModal })));
const DistrictProfilesModal = React.lazy(() => import('./components/learn/DistrictProfilesModal').then(m => ({ default: m.DistrictProfilesModal })));
const SocialJusticeLeadersModal = React.lazy(() => import('./components/learn/SocialJusticeLeadersModal').then(m => ({ default: m.SocialJusticeLeadersModal })));
const TnpscAnnualPlannerModal = React.lazy(() => import('./components/learn/TnpscAnnualPlannerModal').then(m => ({ default: m.TnpscAnnualPlannerModal })));
const TnBudgetSurveyModal = React.lazy(() => import('./components/learn/TnBudgetSurveyModal').then(m => ({ default: m.TnBudgetSurveyModal })));
const TnFreedomStruggleModal = React.lazy(() => import('./components/learn/TnFreedomStruggleModal').then(m => ({ default: m.TnFreedomStruggleModal })));
const GeneralEnglishVaultModal = React.lazy(() => import('./components/learn/GeneralEnglishVaultModal').then(m => ({ default: m.GeneralEnglishVaultModal })));
const TnEcologyModal = React.lazy(() => import('./components/learn/TnEcologyModal').then(m => ({ default: m.TnEcologyModal })));
const TnStatutoryCommissionsModal = React.lazy(() => import('./components/learn/TnStatutoryCommissionsModal').then(m => ({ default: m.TnStatutoryCommissionsModal })));
const AncientEpigraphyModal = React.lazy(() => import('./components/learn/AncientEpigraphyModal').then(m => ({ default: m.AncientEpigraphyModal })));
const TnScienceTechModal = React.lazy(() => import('./components/learn/TnScienceTechModal').then(m => ({ default: m.TnScienceTechModal })));
const TnAgricultureModal = React.lazy(() => import('./components/learn/TnAgricultureModal').then(m => ({ default: m.TnAgricultureModal })));
const TnFolkCultureModal = React.lazy(() => import('./components/learn/TnFolkCultureModal').then(m => ({ default: m.TnFolkCultureModal })));
const TnWelfareSchemesModal = React.lazy(() => import('./components/learn/TnWelfareSchemesModal').then(m => ({ default: m.TnWelfareSchemesModal })));
const TnRevenueAdminModal = React.lazy(() => import('./components/learn/TnRevenueAdminModal').then(m => ({ default: m.TnRevenueAdminModal })));
const InterStateWaterModal = React.lazy(() => import('./components/learn/InterStateWaterModal').then(m => ({ default: m.InterStateWaterModal })));
const TnIndustrialCorridorsModal = React.lazy(() => import('./components/learn/TnIndustrialCorridorsModal').then(m => ({ default: m.TnIndustrialCorridorsModal })));
const TnMineralsEnergyModal = React.lazy(() => import('./components/learn/TnMineralsEnergyModal').then(m => ({ default: m.TnMineralsEnergyModal })));
const TnPublicHealthModal = React.lazy(() => import('./components/learn/TnPublicHealthModal').then(m => ({ default: m.TnPublicHealthModal })));
import { ConfettiCannon } from './components/mascot/ConfettiCannon';
import { GamificationBar } from './components/mascot/GamificationBar';
import { Search, Sun, Moon, User, Bell, FlaskConical, Zap, PanelLeftClose, PanelLeftOpen, Volume2, VolumeX, FileText, FileCheck2, BarChart2, BookOpen, Landmark, PenTool, Compass, MessageSquare, Newspaper, WifiOff, Share2 } from 'lucide-react';
import { NeonBurstFX, triggerNeonBurst } from './components/common/NeonBurstFX';
import { ScreenName } from './types';
import './styles/global.css';

const getScreenTitle = (screen: ScreenName): { en: string; ta: string } => {
  switch (screen) {
    case 'home':
      return { en: 'Executive Dashboard', ta: 'முதன்மைப் பலகை' };
    case 'today':
      return { en: 'Daily Study Plan', ta: 'இன்றைய திட்டமிடல்' };
    case 'learn':
    case 'subject':
    case 'topic':
    case 'learning-session':
      return { en: 'Concept Learning Hub', ta: 'பாட கற்றல் மையம்' };
    case 'practice':
    case 'practice-session':
      return { en: 'Practice Drill Arena', ta: 'பயிற்சிக் களம்' };
    case 'smart-library':
    case 'book-reader':
      return { en: 'Smart Library & Reader', ta: 'மின்னூலகம் & வாசிப்பு' };
    case 'ai-coach':
      return { en: 'Adaptive AI Coach', ta: 'AI வழிகாட்டி' };
    case 'group-play':
      return { en: 'State Group Play', ta: 'கூட்டுப் பயிற்சி அரங்கம்' };
    case 'exam-calendar':
      return { en: 'Exam Calendar & Alerts', ta: 'தேர்வு நாட்காட்டி' };
    case 'exam-readiness':
      return { en: 'Readiness & Analytics', ta: 'தேர்வு தயார்நிலை' };
    case 'profile':
    case 'settings':
      return { en: 'Candidate Profile & Settings', ta: 'சுயவிவரம் & அமைப்புகள்' };
    case 'notification-center':
      return { en: 'Official Notifications & Gazette', ta: 'அறிவிப்பு மையம்' };
    case 'pyq-archive':
    case 'pyq-trend':
      return { en: '12-Year PYQ Trend Engine', ta: '12 ஆண்டு முந்தைய வினாத்தாள்கள்' };
    case 'current-on-trend':
      return { en: 'Current On Trend — 8-Subject Pulse', ta: 'தற்போதைய டிரெண்ட் & தேர்வுப் போக்கு' };
    case 'exam-mode':
    case 'mock-hub':
    case 'mock-test':
    case 'mock-result':
      return { en: 'Exam Simulation Suite', ta: 'தேர்வு உருவகப்படுத்துதல்' };
    case 'mock-hall-ticket':
      return { en: 'Official Mock Hall Ticket', ta: 'தேர்வுக்கூட அனுமதிச் சீட்டு' };
    case 'printable-omr':
      return { en: '200-Question Printable OMR Sheet', ta: '200 வினா விடைத்தாள் (OMR Sheet)' };
    case 'state-merit':
      return { en: 'State Merit & 69% Roster Engine', ta: 'மாநில தரவரிசை & இடஒதுக்கீடு முறை' };
    case 'thirukkural-vault':
      return { en: 'Unit 8 Thirukkural Rhythmic Vault', ta: 'அலகு 8 திருக்குறள் களஞ்சியம்' };
    case 'tn-schemes':
      return { en: 'Unit 9 TN Governance & Schemes Compass', ta: 'அலகு 9 தமிழ்நாடு அரசு திட்டங்கள்' };
    case 'mains-studio':
      return { en: 'Mains Descriptive Answer Studio', ta: 'முதன்மைத் தேர்வு விடை அரங்கம்' };
    case 'samacheer-mapping':
      return { en: 'Samacheer Kalvi 6-12 Syllabus Mapping', ta: 'சமச்சீர் கல்வி 6-12 பாடத்திட்டம்' };
    case 'archaeology':
      return { en: 'TN Archaeological Excavations & Heritage', ta: 'தமிழக தொல்லியல் அகழாய்வுகள்' };
    case 'interview-board':
      return { en: 'TNPSC Oral Interview Board Simulator', ta: 'நேர்முகத் தேர்வு உருவகப்படுத்தி' };
    case 'daily-gazette':
      return { en: 'Daily Current Affairs Gazette', ta: 'தினசரி நடப்பு நிகழ்வுகள்' };
    case 'offline-vault':
      return { en: 'Rural Offline Data & Question Vault', ta: 'ஆஃப்லைன் தரவுக் களஞ்சியம்' };
    case 'knowledge-graph':
      return { en: 'Interactive Syllabus Knowledge Graph', ta: 'பாடத்திட்ட அறிவு வரைபடம்' };
    case 'mock-arena':
      return { en: 'Adaptive Mock Exam & Forensic Arena', ta: 'தேர்வு அரங்கம் & தடயவியல் அறிக்கை' };
    case 'peer-cohort':
      return { en: 'District Peer Cohort & Mains Review', ta: 'மாவட்ட அளவிலான தோழமை வட்டம்' };
    case 'study-circles':
      return { en: 'Real-Time Co-Learning Study Circles', ta: 'இணைந்து கற்கும் படிப்பு வட்டங்கள்' };
    case 'tamil-eligibility':
      return { en: 'Compulsory Tamil Eligibility Rulebook', ta: 'கட்டாயத் தமிழ் தகுதித் தேர்வு' };
    case 'cutoff-predictor':
      return { en: 'Statewide Cutoff Forecast & Normalizer', ta: 'கட்-ஆப் முன்கணிப்பு & இயல்பாக்கம்' };
    case 'spaced-repetition':
      return { en: 'Adaptive Leitner Spaced Repetition (SRS)', ta: 'மறதிக்கு எதிரான தொடர் திருப்புதல்' };
    case 'box-facts':
      return { en: 'Samacheer "Do You Know?" Box Facts', ta: 'உங்களுக்குத் தெரியுமா? பெட்டகத் தகவல்கள்' };
    case 'otr-eligibility':
      return { en: 'Official TNPSC OTR & PSTM Eligibility', ta: 'OTR & PSTM தகுதி கால்குலேட்டர்' };
    case 'admin-tamil':
      return { en: 'Official Administrative Tamil & Grammar', ta: 'ஆட்சிச்சொல் அகராதி & இலக்கணப் பொறிகள்' };
    case 'aptitude-shortcuts':
      return { en: 'Aptitude 25/25 Shortcuts & Speed Studio', ta: 'கணிதக் குறுக்குவழிகள் & 15 நொடி பயிற்சி' };
    case 'key-challenge':
      return { en: 'TNPSC Answer Key Objection Drafter & Provenance', ta: 'விடைக்குறிப்பு ஆட்சேபனை மனு தயாரிப்பான்' };
    case 'counseling-advisor':
      return { en: 'TNPSC Department Counseling & Post Preference', ta: 'துறை கலந்தாய்வு & பணி முன்னுரிமை' };
    case 'cv-checklist':
      return { en: 'TNPSC Certificate Verification (CV) Checklist', ta: 'சான்றிதழ் சரிபார்ப்பு ஆவண வழிகாட்டி' };
    case 'go-tracker':
      return { en: 'Landmark G.O.s & Policy Notes Tracker', ta: 'அரசாணைகள் & கொள்கை விளக்கக் குறிப்புகள்' };
    case 'book-back':
      return { en: 'Samacheer 6th–12th Book-Back Q&A Vault', ta: 'பாடநூல் வினா-விடைப் பெட்டகம்' };
    case 'omr-simulator':
      return { en: 'Official TNPSC OMR Valuation & Penalty Rules Simulator', ta: 'OMR மதிப்பீட்டு விதிகள் & மாதிரி' };
    case 'admin-machinery':
      return { en: 'TN Administrative Machinery & Revenue Manual', ta: 'தமிழக நிர்வாக அமைப்பு & கிராமக் கையேடு' };
    case 'egov-services':
      return { en: 'TNeGA & e-Governance Citizen Services Simulator', ta: 'TNeGA & மின்னாளுமை குடிமக்கள் சேவைகள்' };
    case 'tnpsc-bulletin':
      return { en: 'Official Gazette & TNPSC Press Releases', ta: 'அரசிதழ் & TNPSC அதிகாரப்பூர்வ செய்தி வெளியீடு' };
    case 'district-profile':
      return { en: 'TN 38 Districts & TNGIS Economic Profiles', ta: 'தமிழக 38 மாவட்டங்கள் & புவியியல் கட்டமைப்பு' };
    case 'social-justice':
      return { en: 'TN Social Justice & Stalwart Leaders Matrix', ta: 'சமூக நீதிக் களம் & தலைவர்கள் வரலாற்றுத் தடம்' };
    case 'tnpsc-annual-planner':
      return { en: 'TNPSC Annual Planner & Recruitment Roadmap', ta: 'டிஎன்பிஎஸ்சி வருடாந்திர திட்டமிடல் & கவுண்ட்டவுன்' };
    case 'tn-budget-survey':
      return { en: 'TN Budget & Economic Survey Navigator', ta: 'தமிழக பட்ஜெட் & பொருளாதார ஆய்வு வழிகாட்டி' };
    case 'tn-freedom-struggle':
      return { en: 'TN Freedom Struggle & Women Patriots', ta: 'தமிழக விடுதலைப் போராட்டம் & தியாகிகள்' };
    case 'general-english-vault':
      return { en: 'TNPSC General English 100/100 Master Studio', ta: 'டிஎன்பிஎஸ்சி பொது ஆங்கிலம் 100/100 மையம்' };
    case 'tn-ecology-wildlife':
      return { en: 'TN 18 Ramsar Wetlands & Wildlife Ecology', ta: 'தமிழக 18 ராம்சார் ஈரநிலங்கள் & வனவிலங்குகள்' };
    case 'tn-statutory-commissions':
      return { en: 'TN Statutory Commissions & Watchdogs', ta: 'தமிழக சட்டப்பூர்வ & அரசியலமைப்பு ஆணையங்கள்' };
    case 'ancient-epigraphy':
      return { en: 'Ancient Tamil Epigraphy & Carbon Dating', ta: 'பண்டைய தமிழக கல்வெட்டியல் & காலக்கணிப்பு' };
    case 'tn-science-tech':
      return { en: 'TN Science, Technology & Spaceport Hub', ta: 'தமிழக அறிவியல் தொழில்நுட்பம் & விண்வெளி மையம்' };
    case 'tn-agriculture-irrigation':
      return { en: 'TN Agriculture, Irrigation & Cropping Seasons', ta: 'தமிழக வேளாண்மை, பாசனம் & பயிர் பருவங்கள்' };
    case 'tn-folk-culture':
      return { en: 'TN Folk Arts, Martial Sports & Ainthinai', ta: 'தமிழக நாட்டுப்புறக் கலைகள், தற்காப்புக் கலை & ஐந்திணை' };
    case 'tn-welfare-schemes':
      return { en: 'TN Flagship Welfare Schemes & Missions', ta: 'தமிழக முன்னோடி நலத்திட்டங்கள் & சமூகநீதி இயக்கங்கள்' };
    case 'tn-revenue-administration':
      return { en: 'TN Revenue Administration & Village Accounts', ta: 'தமிழக வருவாய்த்துறை நிர்வாகம் & கிராமக் கணக்குகள்' };
    case 'interstate-water-disputes':
      return { en: 'Inter-State River Water Disputes & CWMA', ta: 'மாநிலங்களுக்கிடையேயான நதிநீர் தாவாக்கள் & CWMA' };
    case 'tn-industrial-corridors':
      return { en: 'TN Industrial Corridors, SIPCOT & Ports', ta: 'தமிழ்நாடு தொழிற்பெருவழிகள், சிப்காட் & துறைமுகங்கள்' };
    case 'tn-minerals-energy':
      return { en: 'TN Minerals, Geology & Renewable Energy Atlas', ta: 'தமிழ்நாடு கனிம வளம் & புதுப்பிக்கத்தக்க ஆற்றல்' };
    case 'tn-public-health':
      return { en: 'TN Public Health, TNMSC & Medical Infrastructure', ta: 'தமிழ்நாடு பொதுச் சுகாதாரம், TNMSC & மருத்துவக் கட்டமைப்பு' };
    default:
      return { en: 'Executive Workspace', ta: 'முதன்மைப் பணியிடம்' };
  }
};

const MainNavigator: React.FC = () => {
  const {
    currentScreen,
    setScreen,
    uiLanguage,
    openAiTeacher,
    isAuthModalOpen,
    setIsAuthModalOpen,
    saveStatus,
    retrySave,
    syncStatus,
    triggerCloudSync,
    isMissedWeekActive,
    dismissMissedWeekBanner,
    currentUser,
    setCurrentUser,
    unreadNotificationCount,
    theme,
    setTheme,
    isFindAnythingOpen,
    setIsFindAnythingOpen,
    isStudyCirclesOpen,
    setIsStudyCirclesOpen,
    studyCirclesContext,
    openStudyCircles,
    closeStudyCircles,
    isAiTeacherOpen,
    teacherContext,
    closeAiTeacher,
    isMockHallTicketOpen,
    openMockHallTicket,
    closeMockHallTicket,
    isPrintableOmrOpen,
    openPrintableOmr,
    closePrintableOmr,
    isStateMeritOpen,
    openStateMerit,
    closeStateMerit,
    isThirukkuralVaultOpen,
    openThirukkuralVault,
    closeThirukkuralVault,
    isTnSchemesOpen,
    openTnSchemes,
    closeTnSchemes,
    isMainsStudioOpen,
    openMainsStudio,
    closeMainsStudio,
    isSamacheerMappingOpen,
    openSamacheerMapping,
    closeSamacheerMapping,
    isArchaeologyOpen,
    openArchaeology,
    closeArchaeology,
    isInterviewBoardOpen,
    openInterviewBoard,
    closeInterviewBoard,
    isCurrentAffairsOpen,
    openCurrentAffairs,
    closeCurrentAffairs,
    isOfflineVaultOpen,
    closeOfflineVault,
    isLowDataMode,
    toggleLowDataMode,
    isKnowledgeGraphOpen,
    closeKnowledgeGraph,
    knowledgeGraphInitialConceptId,
    isMockArenaOpen,
    closeMockArena,
    activeMockArenaId,
    isPeerCohortOpen,
    closePeerCohort,
    isTamilEligibilityOpen,
    closeTamilEligibility,
    isCutoffPredictorOpen,
    closeCutoffPredictor,
    openCutoffPredictor,
    isPyqTrendModalOpen,
    closePyqTrendModal,
    openPyqTrendModal,
    isSpacedRepetitionOpen,
    closeSpacedRepetition,
    openSpacedRepetition,
    isBoxFactsOpen,
    closeBoxFacts,
    openBoxFacts,
    isOtrEligibilityOpen,
    closeOtrEligibility,
    openOtrEligibility,
    isAdminTamilOpen,
    closeAdminTamil,
    openAdminTamil,
    isAptitudeShortcutsOpen,
    closeAptitudeShortcuts,
    openAptitudeShortcuts,
    isKeyChallengeOpen,
    closeKeyChallenge,
    openKeyChallenge,
    isCounselingAdvisorOpen,
    closeCounselingAdvisor,
    openCounselingAdvisor,
    isCvChecklistOpen,
    closeCvChecklist,
    openCvChecklist,
    isGoTrackerOpen,
    closeGoTracker,
    openGoTracker,
    isBookBackOpen,
    closeBookBack,
    openBookBack,
    isOmrSimulatorOpen,
    closeOmrSimulator,
    openOmrSimulator,
    isAdminMachineryOpen,
    closeAdminMachinery,
    openAdminMachinery,
    isEgovServicesOpen,
    closeEgovServices,
    openEgovServices,
    isTnpscBulletinOpen,
    closeTnpscBulletin,
    openTnpscBulletin,
    isDistrictProfilesOpen,
    closeDistrictProfiles,
    openDistrictProfiles,
    isSocialJusticeOpen,
    closeSocialJustice,
    openSocialJustice,
    isTnpscAnnualPlannerOpen,
    closeTnpscAnnualPlanner,
    openTnpscAnnualPlanner,
    isTnBudgetSurveyOpen,
    closeTnBudgetSurvey,
    openTnBudgetSurvey,
    isTnFreedomStruggleOpen,
    closeTnFreedomStruggle,
    openTnFreedomStruggle,
    isGeneralEnglishVaultOpen,
    closeGeneralEnglishVault,
    openGeneralEnglishVault,
    isTnEcologyOpen,
    closeTnEcology,
    openTnEcology,
    isTnStatutoryCommissionsOpen,
    closeTnStatutoryCommissions,
    openTnStatutoryCommissions,
    isAncientEpigraphyOpen,
    closeAncientEpigraphy,
    openAncientEpigraphy,
    isTnScienceTechOpen,
    closeTnScienceTech,
    openTnScienceTech,
    isTnAgricultureOpen,
    closeTnAgriculture,
    openTnAgriculture,
    isTnFolkCultureOpen,
    closeTnFolkCulture,
    openTnFolkCulture,
    isTnWelfareSchemesOpen,
    closeTnWelfareSchemes,
    openTnWelfareSchemes,
    isTnRevenueAdminOpen,
    closeTnRevenueAdmin,
    openTnRevenueAdmin,
    isInterStateWaterOpen,
    closeInterStateWater,
    openInterStateWater,
    isTnIndustrialCorridorsOpen,
    closeTnIndustrialCorridors,
    openTnIndustrialCorridors,
    isTnMineralsEnergyOpen,
    closeTnMineralsEnergy,
    openTnMineralsEnergy,
    isTnPublicHealthOpen,
    closeTnPublicHealth,
    openTnPublicHealth,
    isSidebarCollapsed,
    toggleSidebar,
    isArcadeSoundEnabled,
    toggleArcadeSound,
  } = useApp();

  const [isBetaFeedbackOpen, setIsBetaFeedbackOpen] = React.useState(false);
  const [isFlowStudioOpen, setIsFlowStudioOpen] = React.useState(false);
  const isModeratorMode = typeof window !== 'undefined' && (window.location.search.includes('moderator=1') || currentScreen === ('moderator' as any));

  const modalActionsRef = React.useRef({
    openCutoffPredictor,
    openPyqTrendModal,
    openSpacedRepetition,
    openBoxFacts,
    openOtrEligibility,
    openAdminTamil,
    openAptitudeShortcuts,
    openKeyChallenge,
    openCounselingAdvisor,
    openCvChecklist,
    openGoTracker,
    openBookBack,
    openOmrSimulator,
    openAdminMachinery,
    openEgovServices,
    openTnpscBulletin,
    openDistrictProfiles,
    openSocialJustice,
    openTnpscAnnualPlanner,
    openTnBudgetSurvey,
    openTnFreedomStruggle,
    openGeneralEnglishVault,
    openTnEcology,
    openTnStatutoryCommissions,
    openAncientEpigraphy,
    openTnScienceTech,
    openTnAgriculture,
    openTnFolkCulture,
    openTnWelfareSchemes,
    openTnRevenueAdmin,
    openInterStateWater,
    openTnIndustrialCorridors,
    openInterviewBoard,
    openTnMineralsEnergy,
    openTnPublicHealth,
    openMainsStudio,
    openArchaeology,
    openCurrentAffairs,
    closeMainsStudio,
    closeArchaeology,
    closeCurrentAffairs,
    closeBoxFacts,
    closeOtrEligibility,
    closeAdminTamil,
    closeAptitudeShortcuts,
    closeKeyChallenge,
    closeCounselingAdvisor,
    closeCvChecklist,
    closeGoTracker,
    closeBookBack,
    closeOmrSimulator,
    closeAdminMachinery,
    closeEgovServices,
    closeTnpscBulletin,
    closeDistrictProfiles,
    closeSocialJustice,
    closeTnpscAnnualPlanner,
    closeTnBudgetSurvey,
    closeTnFreedomStruggle,
    closeGeneralEnglishVault,
    closeTnEcology,
    closeTnStatutoryCommissions,
    closeAncientEpigraphy,
    closeTnScienceTech,
    closeTnAgriculture,
    closeTnFolkCulture,
    closeTnWelfareSchemes,
    closeTnRevenueAdmin,
    closeInterStateWater,
    closeTnIndustrialCorridors,
    closeInterviewBoard,
    closeTnMineralsEnergy,
    closeTnPublicHealth,
  });
  modalActionsRef.current = {
    openCutoffPredictor,
    openPyqTrendModal,
    openSpacedRepetition,
    openBoxFacts,
    openOtrEligibility,
    openAdminTamil,
    openAptitudeShortcuts,
    openKeyChallenge,
    openCounselingAdvisor,
    openCvChecklist,
    openGoTracker,
    openBookBack,
    openOmrSimulator,
    openAdminMachinery,
    openEgovServices,
    openTnpscBulletin,
    openDistrictProfiles,
    openSocialJustice,
    openTnpscAnnualPlanner,
    openTnBudgetSurvey,
    openTnFreedomStruggle,
    openGeneralEnglishVault,
    openTnEcology,
    openTnStatutoryCommissions,
    openAncientEpigraphy,
    openTnScienceTech,
    openTnAgriculture,
    openTnFolkCulture,
    openTnWelfareSchemes,
    openTnRevenueAdmin,
    openInterStateWater,
    openTnIndustrialCorridors,
    openInterviewBoard,
    openTnMineralsEnergy,
    openTnPublicHealth,
    openMainsStudio,
    openArchaeology,
    openCurrentAffairs,
    closeMainsStudio,
    closeArchaeology,
    closeCurrentAffairs,
    closeBoxFacts,
    closeOtrEligibility,
    closeAdminTamil,
    closeAptitudeShortcuts,
    closeKeyChallenge,
    closeCounselingAdvisor,
    closeCvChecklist,
    closeGoTracker,
    closeBookBack,
    closeOmrSimulator,
    closeAdminMachinery,
    closeEgovServices,
    closeTnpscBulletin,
    closeDistrictProfiles,
    closeSocialJustice,
    closeTnpscAnnualPlanner,
    closeTnBudgetSurvey,
    closeTnFreedomStruggle,
    closeGeneralEnglishVault,
    closeTnEcology,
    closeTnStatutoryCommissions,
    closeAncientEpigraphy,
    closeTnScienceTech,
    closeTnAgriculture,
    closeTnFolkCulture,
    closeTnWelfareSchemes,
    closeTnRevenueAdmin,
    closeInterStateWater,
    closeTnIndustrialCorridors,
    closeInterviewBoard,
    closeTnMineralsEnergy,
    closeTnPublicHealth,
  };

  React.useEffect(() => {
    BetaAnalyticsService.track('SESSION_STARTED', currentScreen);

    const handleError = (evt: ErrorEvent) => {
      BetaAnalyticsService.recordError('UNHANDLED_EXCEPTION', currentScreen, evt.message || 'Script error');
    };
    const handleRejection = (evt: PromiseRejectionEvent) => {
      BetaAnalyticsService.recordError('API_ERROR', currentScreen, evt.reason?.message || String(evt.reason));
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleRejection);

    const handleOpenCutoff = () => modalActionsRef.current.openCutoffPredictor();
    const handleOpenPyqTrend = () => modalActionsRef.current.openPyqTrendModal();
    const handleOpenSpacedRepetition = () => modalActionsRef.current.openSpacedRepetition();
    const handleOpenMainsStudio = () => modalActionsRef.current.openMainsStudio();
    const handleOpenArchaeology = () => modalActionsRef.current.openArchaeology();
    const handleOpenCurrentAffairs = () => modalActionsRef.current.openCurrentAffairs();
    const handleOpenAptitudeShortcuts = () => modalActionsRef.current.openAptitudeShortcuts();
    const handleOpenKeyChallenge = () => modalActionsRef.current.openKeyChallenge();
    const handleOpenCounselingAdvisor = () => modalActionsRef.current.openCounselingAdvisor();
    const handleOpenCvChecklist = () => modalActionsRef.current.openCvChecklist();
    const handleOpenGoTracker = () => modalActionsRef.current.openGoTracker();
    const handleOpenBookBack = () => modalActionsRef.current.openBookBack();
    const handleOpenOmrSimulator = () => modalActionsRef.current.openOmrSimulator();
    const handleOpenAdminMachinery = () => modalActionsRef.current.openAdminMachinery();
    const handleOpenEgovServices = () => modalActionsRef.current.openEgovServices();
    const handleOpenTnpscBulletin = () => modalActionsRef.current.openTnpscBulletin();
    const handleOpenDistrictProfiles = () => modalActionsRef.current.openDistrictProfiles();
    const handleOpenSocialJustice = () => modalActionsRef.current.openSocialJustice();
    const handleOpenTnpscAnnualPlanner = () => modalActionsRef.current.openTnpscAnnualPlanner();
    const handleOpenTnBudgetSurvey = () => modalActionsRef.current.openTnBudgetSurvey();
    const handleOpenTnFreedomStruggle = () => modalActionsRef.current.openTnFreedomStruggle();
    const handleOpenGeneralEnglishVault = () => modalActionsRef.current.openGeneralEnglishVault();
    const handleOpenTnEcology = () => modalActionsRef.current.openTnEcology();
    const handleOpenTnStatutoryCommissions = () => modalActionsRef.current.openTnStatutoryCommissions();
    const handleOpenAncientEpigraphy = () => modalActionsRef.current.openAncientEpigraphy();
    const handleOpenTnScienceTech = () => modalActionsRef.current.openTnScienceTech();
    const handleOpenTnAgriculture = () => modalActionsRef.current.openTnAgriculture();
    const handleOpenTnFolkCulture = () => modalActionsRef.current.openTnFolkCulture();
    const handleOpenTnWelfareSchemes = () => modalActionsRef.current.openTnWelfareSchemes();
    const handleOpenTnRevenueAdmin = () => modalActionsRef.current.openTnRevenueAdmin();
    const handleOpenInterStateWater = () => modalActionsRef.current.openInterStateWater();
    const handleOpenTnIndustrialCorridors = () => modalActionsRef.current.openTnIndustrialCorridors();
    const handleOpenInterviewBoard = () => modalActionsRef.current.openInterviewBoard();
    const handleOpenTnMineralsEnergy = () => modalActionsRef.current.openTnMineralsEnergy();
    const handleOpenTnPublicHealth = () => modalActionsRef.current.openTnPublicHealth();
    const handleOpenFlowStudio = () => setIsFlowStudioOpen(true);

    window.addEventListener('open-flow-studio', handleOpenFlowStudio);

    window.addEventListener('open-cutoff-predictor', handleOpenCutoff);
    window.addEventListener('open-pyq-trend', handleOpenPyqTrend);
    window.addEventListener('open-spaced-repetition', handleOpenSpacedRepetition);
    window.addEventListener('open-mains-studio', handleOpenMainsStudio);
    window.addEventListener('open-archaeology', handleOpenArchaeology);
    window.addEventListener('open-current-affairs', handleOpenCurrentAffairs);
    window.addEventListener('open-aptitude-shortcuts', handleOpenAptitudeShortcuts);
    window.addEventListener('open-key-challenge', handleOpenKeyChallenge);
    window.addEventListener('open-counseling-advisor', handleOpenCounselingAdvisor);
    window.addEventListener('open-cv-checklist', handleOpenCvChecklist);
    window.addEventListener('open-go-tracker', handleOpenGoTracker);
    window.addEventListener('open-book-back', handleOpenBookBack);
    window.addEventListener('open-omr-simulator', handleOpenOmrSimulator);
    window.addEventListener('open-admin-machinery', handleOpenAdminMachinery);
    window.addEventListener('open-egov-services', handleOpenEgovServices);
    window.addEventListener('open-tnpsc-bulletin', handleOpenTnpscBulletin);
    window.addEventListener('open-district-profiles', handleOpenDistrictProfiles);
    window.addEventListener('open-social-justice', handleOpenSocialJustice);
    window.addEventListener('open-tnpsc-annual-planner', handleOpenTnpscAnnualPlanner);
    window.addEventListener('open-tn-budget-survey', handleOpenTnBudgetSurvey);
    window.addEventListener('open-tn-freedom-struggle', handleOpenTnFreedomStruggle);
    window.addEventListener('open-general-english-vault', handleOpenGeneralEnglishVault);
    window.addEventListener('open-tn-ecology', handleOpenTnEcology);
    window.addEventListener('open-tn-statutory-commissions', handleOpenTnStatutoryCommissions);
    window.addEventListener('open-ancient-epigraphy', handleOpenAncientEpigraphy);
    window.addEventListener('open-tn-science-tech', handleOpenTnScienceTech);
    window.addEventListener('open-tn-agriculture', handleOpenTnAgriculture);
    window.addEventListener('open-tn-folk-culture', handleOpenTnFolkCulture);
    window.addEventListener('open-tn-welfare-schemes', handleOpenTnWelfareSchemes);
    window.addEventListener('open-tn-revenue-admin', handleOpenTnRevenueAdmin);
    window.addEventListener('open-interstate-water', handleOpenInterStateWater);
    window.addEventListener('open-tn-industrial-corridors', handleOpenTnIndustrialCorridors);
    window.addEventListener('open-interview-board', handleOpenInterviewBoard);
    window.addEventListener('open-tn-minerals-energy', handleOpenTnMineralsEnergy);
    window.addEventListener('open-tn-public-health', handleOpenTnPublicHealth);

    (window as any).__aspireModals = {
      openMainsStudio: () => modalActionsRef.current.openMainsStudio(),
      openArchaeology: () => modalActionsRef.current.openArchaeology(),
      openCurrentAffairs: () => modalActionsRef.current.openCurrentAffairs(),
      closeMainsStudio: () => modalActionsRef.current.closeMainsStudio(),
      closeArchaeology: () => modalActionsRef.current.closeArchaeology(),
      closeCurrentAffairs: () => modalActionsRef.current.closeCurrentAffairs(),
      openGoTracker: () => modalActionsRef.current.openGoTracker(),
      openBookBack: () => modalActionsRef.current.openBookBack(),
      openOmrSimulator: () => modalActionsRef.current.openOmrSimulator(),
      openAdminMachinery: () => modalActionsRef.current.openAdminMachinery(),
      openEgovServices: () => modalActionsRef.current.openEgovServices(),
      openTnpscBulletin: () => modalActionsRef.current.openTnpscBulletin(),
      openDistrictProfiles: () => modalActionsRef.current.openDistrictProfiles(),
      openSocialJustice: () => modalActionsRef.current.openSocialJustice(),
      openTnpscAnnualPlanner: () => modalActionsRef.current.openTnpscAnnualPlanner(),
      openTnBudgetSurvey: () => modalActionsRef.current.openTnBudgetSurvey(),
      openTnFreedomStruggle: () => modalActionsRef.current.openTnFreedomStruggle(),
      openGeneralEnglishVault: () => modalActionsRef.current.openGeneralEnglishVault(),
      openTnEcology: () => modalActionsRef.current.openTnEcology(),
      openTnStatutoryCommissions: () => modalActionsRef.current.openTnStatutoryCommissions(),
      openAncientEpigraphy: () => modalActionsRef.current.openAncientEpigraphy(),
      openTnScienceTech: () => modalActionsRef.current.openTnScienceTech(),
      openTnAgriculture: () => modalActionsRef.current.openTnAgriculture(),
      openTnFolkCulture: () => modalActionsRef.current.openTnFolkCulture(),
      openTnWelfareSchemes: () => modalActionsRef.current.openTnWelfareSchemes(),
      openTnRevenueAdmin: () => modalActionsRef.current.openTnRevenueAdmin(),
      openInterStateWater: () => modalActionsRef.current.openInterStateWater(),
      openTnIndustrialCorridors: () => modalActionsRef.current.openTnIndustrialCorridors(),
      openInterviewBoard: () => modalActionsRef.current.openInterviewBoard(),
      closeInterviewBoard: () => modalActionsRef.current.closeInterviewBoard(),
      openTnMineralsEnergy: () => modalActionsRef.current.openTnMineralsEnergy(),
      closeTnMineralsEnergy: () => modalActionsRef.current.closeTnMineralsEnergy(),
      openTnPublicHealth: () => modalActionsRef.current.openTnPublicHealth(),
      closeTnPublicHealth: () => modalActionsRef.current.closeTnPublicHealth(),
    };

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleRejection);
      window.removeEventListener('open-cutoff-predictor', handleOpenCutoff);
      window.removeEventListener('open-pyq-trend', handleOpenPyqTrend);
      window.removeEventListener('open-spaced-repetition', handleOpenSpacedRepetition);
      window.removeEventListener('open-mains-studio', handleOpenMainsStudio);
      window.removeEventListener('open-archaeology', handleOpenArchaeology);
      window.removeEventListener('open-current-affairs', handleOpenCurrentAffairs);
      window.removeEventListener('open-aptitude-shortcuts', handleOpenAptitudeShortcuts);
      window.removeEventListener('open-key-challenge', handleOpenKeyChallenge);
      window.removeEventListener('open-counseling-advisor', handleOpenCounselingAdvisor);
      window.removeEventListener('open-cv-checklist', handleOpenCvChecklist);
      window.removeEventListener('open-go-tracker', handleOpenGoTracker);
      window.removeEventListener('open-book-back', handleOpenBookBack);
      window.removeEventListener('open-omr-simulator', handleOpenOmrSimulator);
      window.removeEventListener('open-admin-machinery', handleOpenAdminMachinery);
      window.removeEventListener('open-egov-services', handleOpenEgovServices);
      window.removeEventListener('open-tnpsc-bulletin', handleOpenTnpscBulletin);
      window.removeEventListener('open-district-profiles', handleOpenDistrictProfiles);
      window.removeEventListener('open-social-justice', handleOpenSocialJustice);
      window.removeEventListener('open-tnpsc-annual-planner', handleOpenTnpscAnnualPlanner);
      window.removeEventListener('open-tn-budget-survey', handleOpenTnBudgetSurvey);
      window.removeEventListener('open-tn-freedom-struggle', handleOpenTnFreedomStruggle);
      window.removeEventListener('open-general-english-vault', handleOpenGeneralEnglishVault);
      window.removeEventListener('open-tn-ecology', handleOpenTnEcology);
      window.removeEventListener('open-tn-statutory-commissions', handleOpenTnStatutoryCommissions);
      window.removeEventListener('open-ancient-epigraphy', handleOpenAncientEpigraphy);
      window.removeEventListener('open-tn-science-tech', handleOpenTnScienceTech);
      window.removeEventListener('open-tn-agriculture', handleOpenTnAgriculture);
      window.removeEventListener('open-tn-folk-culture', handleOpenTnFolkCulture);
      window.removeEventListener('open-tn-welfare-schemes', handleOpenTnWelfareSchemes);
      window.removeEventListener('open-tn-revenue-admin', handleOpenTnRevenueAdmin);
      window.removeEventListener('open-interstate-water', handleOpenInterStateWater);
      window.removeEventListener('open-tn-industrial-corridors', handleOpenTnIndustrialCorridors);
      window.removeEventListener('open-interview-board', handleOpenInterviewBoard);
      window.removeEventListener('open-tn-minerals-energy', handleOpenTnMineralsEnergy);
      window.removeEventListener('open-tn-public-health', handleOpenTnPublicHealth);
      window.removeEventListener('open-flow-studio', handleOpenFlowStudio);
    };
  }, []);

  React.useEffect(() => {
    // Modal hygiene: close modal overlays on screen navigation to prevent page collision
    setIsStudyCirclesOpen(false);
    setIsFindAnythingOpen(false);

    if (currentScreen === 'today') {
      BetaAnalyticsService.track('DAILY_PLAN_VIEWED', 'today');
    } else if (currentScreen === 'exam-details') {
      BetaAnalyticsService.track('EXAM_DETAILS_VIEWED', 'exam-details');
    } else if (currentScreen === 'notification-center') {
      BetaAnalyticsService.track('NOTIFICATION_VIEWED', 'notification-center');
    }
  }, [currentScreen]);

  const handleBrandRevealComplete = async () => {
    try {
      const session = await AuthService.restoreSession();
      if (session && session.user) {
        setCurrentUser(session.user);
        if (session.user.onboardingCompleted) {
          setScreen('home');
          return;
        }
      }
      setScreen('welcome');
    } catch {
      setScreen('welcome');
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'auth':
        return <AuthWelcomeScreen />;
      case 'auth-phone':
        return <PhoneLoginScreen />;
      case 'auth-verify':
        return <OtpVerifyScreen />;
      case 'profile-setup':
        return <ProfileSetupScreen />;
      case 'settings':
        return <MoreSettingsPage />;
      case 'welcome':
        return <WelcomeScreen />;
      case 'how-it-works':
        return <HowItWorksScreen />;
      case 'exam-select':
        return <ExamSelectionScreen />;
      case 'target-year':
        return <TargetYearScreen />;
      case 'knowledge-level':
        return <KnowledgeLevelScreen />;
      case 'study-time':
        return <StudyTimeScreen />;
      case 'academy-setup':
        return <AcademySetupScreen />;
      case 'language-setup':
        return <LanguageSetupScreen />;
      case 'permissions':
        return <PermissionsScreen />;
      case 'assessment':
        return <InitialAssessmentScreen />;
      case 'plan-preview':
        return <PlanPreviewScreen />;
      case 'profile':
        return <ProfilePage />;
      case 'smart-library':
        return <SmartLibraryPage />;
      case 'brand-reveal':
        return <BrandReveal onComplete={handleBrandRevealComplete} />;
      case 'exam-calendar':
        return <ExamCalendarPage />;
      case 'exam-details':
        return <ExamDetailsPage />;
      case 'learn':
        return <LearnHomePage />;
      case 'subject':
        return <SubjectPage />;
      case 'topic':
        return <TopicPage />;
      case 'learning-session':
        return <CodedexQuestPlayer />;
      case 'today':
        return <DailyPlanPage />;
      case 'practice':
        return <PracticeHomePage />;
      case 'practice-session':
        return <PracticeSessionPage />;
      case 'mock-test':
        return <MockSimulationPage />;
      case 'mock-result':
        return <MockResultPage />;
      case 'permissions-privacy':
        return <PermissionsPrivacyPage />;
      case 'notification-center':
        return <NotificationCenterPage />;
      case 'ai-coach':
        return <AICoachPage />;
      case 'pyq-archive':
        return <PyqArchivePage />;
      case 'exam-mode':
        return <ExamModePage />;
      case 'mock-hub':
        return <MockTestHubPage />;
      case 'exam-readiness':
        return <ExamReadinessPage />;
      case 'book-reader':
        return <BookReaderPage />;
      case 'group-play':
        return <GroupPlayRoomPage />;
      case 'thirukkural-vault':
        return (
          <ThirukkuralVaultModal
            asPage
            isOpen
            onClose={closeThirukkuralVault}
            onOpenStateMerit={() => setScreen('state-merit')}
          />
        );
      case 'tn-schemes':
        return (
          <TamilNaduSchemesDirectoryModal
            asPage
            isOpen
            onClose={closeTnSchemes}
            onOpenStateMerit={() => setScreen('state-merit')}
            onOpenThirukkuralVault={() => setScreen('thirukkural-vault')}
          />
        );
      case 'samacheer-mapping':
        return <SamacheerMappingModal asPage isOpen onClose={closeSamacheerMapping} />;
      case 'archaeology':
        return <ArchaeologyHeritageModal asPage isOpen onClose={closeArchaeology} />;
      case 'daily-gazette':
        return <DailyCurrentAffairsModal asPage isOpen onClose={closeCurrentAffairs} />;
      case 'offline-vault':
        return <OfflineVaultModal asPage isOpen onClose={closeOfflineVault} />;
      case 'knowledge-graph':
        return (
          <KnowledgeGraphModal
            asPage
            isOpen
            onClose={closeKnowledgeGraph}
            initialConceptId={knowledgeGraphInitialConceptId}
          />
        );
      case 'peer-cohort':
        return <PeerCohortModal asPage isOpen onClose={closePeerCohort} />;
      case 'study-circles':
        return (
          <StudyCirclesModal
            asPage
            isOpen
            onClose={closeStudyCircles}
            defaultTopicId={studyCirclesContext?.topicId}
            fromBookId={studyCirclesContext?.fromBookId}
            fromBookTitle={studyCirclesContext?.fromBookTitle}
            onBackToBook={() => setScreen('smart-library')}
          />
        );
      case 'tamil-eligibility':
        return <TamilEligibilityModal asPage isOpen onClose={closeTamilEligibility} />;
      case 'cutoff-predictor':
        return <CutoffPredictorModal asPage isOpen onClose={closeCutoffPredictor} />;
      case 'pyq-trend':
        return <PyqTrendHeatmapModal asPage isOpen onClose={closePyqTrendModal} />;
      case 'current-on-trend':
        return <CurrentOnTrendPage />;
      case 'spaced-repetition':
        return <SpacedRepetitionModal asPage isOpen onClose={closeSpacedRepetition} />;
      case 'mains-studio':
        return <MainsAnswerStudioModal asPage isOpen onClose={closeMainsStudio} />;
      case 'interview-board':
        return <InterviewBoardModal asPage isOpen onClose={closeInterviewBoard} />;
      case 'state-merit':
        return (
          <StateMeritSimulatorModal
            asPage
            isOpen
            onClose={closeStateMerit}
            onOpenThirukkuralVault={() => setScreen('thirukkural-vault')}
            onOpenMockHallTicket={() => setScreen('mock-hall-ticket')}
          />
        );
      case 'mock-hall-ticket':
        return (
          <MockHallTicketModal
            asPage
            isOpen
            onClose={closeMockHallTicket}
            onOpenOmrSheet={() => setScreen('printable-omr')}
            onEnterExamMode={() => setScreen('exam-mode')}
          />
        );
      case 'printable-omr':
        return (
          <PrintableOmrSheetModal
            asPage
            isOpen
            onClose={closePrintableOmr}
            onEnterExam={() => setScreen('exam-mode')}
          />
        );
      case 'mock-arena':
        return (
          <MockExamArenaModal
            asPage
            isOpen
            onClose={closeMockArena}
            initialMockId={activeMockArenaId || undefined}
          />
        );
      case 'box-facts':
        return <SamacheerBoxFactsModal asPage isOpen onClose={closeBoxFacts} />;
      case 'otr-eligibility':
        return <OtrEligibilityModal asPage isOpen onClose={closeOtrEligibility} />;
      case 'admin-tamil':
        return <AdministrativeTamilModal asPage isOpen onClose={closeAdminTamil} />;
      case 'aptitude-shortcuts':
        return <AptitudeShortcutsModal asPage isOpen onClose={closeAptitudeShortcuts} />;
      case 'key-challenge':
        return <KeyChallengeDrafterModal asPage isOpen onClose={closeKeyChallenge} />;
      case 'counseling-advisor':
        return <DepartmentCounselingModal asPage isOpen onClose={closeCounselingAdvisor} />;
      case 'cv-checklist':
        return <CertificateVerificationModal asPage isOpen onClose={closeCvChecklist} />;
      case 'go-tracker':
        return <GovernmentOrdersModal asPage isOpen onClose={closeGoTracker} />;
      case 'book-back':
        return <SamacheerBookBackModal asPage isOpen onClose={closeBookBack} />;
      case 'omr-simulator':
        return <OmrValuationSimulatorModal asPage isOpen onClose={closeOmrSimulator} />;
      case 'admin-machinery':
        return <AdministrativeMachineryModal asPage isOpen onClose={closeAdminMachinery} />;
      case 'egov-services':
        return <EGovernanceServicesModal asPage isOpen onClose={closeEgovServices} />;
      case 'tnpsc-bulletin':
        return <TnpscBulletinModal asPage isOpen onClose={closeTnpscBulletin} />;
      case 'district-profile':
        return <DistrictProfilesModal asPage isOpen onClose={closeDistrictProfiles} />;
      case 'social-justice':
        return <SocialJusticeLeadersModal asPage isOpen onClose={closeSocialJustice} />;
      case 'tnpsc-annual-planner':
        return <TnpscAnnualPlannerModal asPage isOpen onClose={closeTnpscAnnualPlanner} />;
      case 'tn-budget-survey':
        return <TnBudgetSurveyModal asPage isOpen onClose={closeTnBudgetSurvey} />;
      case 'tn-freedom-struggle':
        return <TnFreedomStruggleModal asPage isOpen onClose={closeTnFreedomStruggle} />;
      case 'general-english-vault':
        return <GeneralEnglishVaultModal asPage isOpen onClose={closeGeneralEnglishVault} />;
      case 'tn-ecology-wildlife':
        return <TnEcologyModal asPage isOpen onClose={closeTnEcology} />;
      case 'tn-statutory-commissions':
        return <TnStatutoryCommissionsModal asPage isOpen onClose={closeTnStatutoryCommissions} />;
      case 'ancient-epigraphy':
        return <AncientEpigraphyModal asPage isOpen onClose={closeAncientEpigraphy} />;
      case 'tn-science-tech':
        return <TnScienceTechModal asPage isOpen onClose={closeTnScienceTech} />;
      case 'tn-agriculture-irrigation':
        return <TnAgricultureModal asPage isOpen onClose={closeTnAgriculture} />;
      case 'tn-folk-culture':
        return <TnFolkCultureModal asPage isOpen onClose={closeTnFolkCulture} />;
      case 'tn-welfare-schemes':
        return <TnWelfareSchemesModal asPage isOpen onClose={closeTnWelfareSchemes} />;
      case 'tn-revenue-administration':
        return <TnRevenueAdminModal asPage isOpen onClose={closeTnRevenueAdmin} />;
      case 'interstate-water-disputes':
        return <InterStateWaterModal asPage isOpen onClose={closeInterStateWater} />;
      case 'tn-industrial-corridors':
        return <TnIndustrialCorridorsModal asPage isOpen onClose={closeTnIndustrialCorridors} />;
      case 'tn-minerals-energy':
        return <TnMineralsEnergyModal asPage isOpen onClose={closeTnMineralsEnergy} />;
      case 'tn-public-health':
        return <TnPublicHealthModal asPage isOpen onClose={closeTnPublicHealth} />;
      case 'moderator':
        return <BetaModeratorDashboard onBack={() => {
          if (typeof window !== 'undefined') {
            const u = new URL(window.location.href);
            u.searchParams.delete('moderator');
            window.history.replaceState({}, '', u.toString());
          }
          setScreen('home');
        }} />;
      case 'home':
      default:
        return <HomeDashboard />;
    }
  };

  if (currentScreen === 'brand-reveal') {
    return <BrandReveal onComplete={handleBrandRevealComplete} />;
  }

  if (isModeratorMode) {
    return (
      <div className="app-container">
        <BetaModeratorDashboard onBack={() => {
          if (typeof window !== 'undefined') {
            const u = new URL(window.location.href);
            u.searchParams.delete('moderator');
            window.history.replaceState({}, '', u.toString());
          }
          setScreen('home');
        }} />
      </div>
    );
  }

  return (
    <>
      <div className="app-container">
        {/* Desktop Persistent Left Sidebar (>=1024px) */}
        {!['splash', 'brand-reveal', 'auth', 'auth-phone', 'auth-verify', 'profile-setup', 'welcome', 'how-it-works', 'exam-select', 'target-year', 'knowledge-level', 'study-time', 'academy-setup', 'language-setup', 'permissions', 'assessment', 'plan-preview'].includes(currentScreen) && (
          <DesktopSidebar currentScreen={currentScreen} />
        )}

        {/* Main Content Column */}
        <div
          className="flex-1 flex flex-col min-w-0 w-full relative"
          style={{
            flex: '1 1 0%',
            minWidth: 0,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            height: '100vh',
            overflowY: 'auto',
            overflowX: 'hidden',
          }}
        >
          {/* Offline Status Detection Banner */}
          <OfflineBanner />

          {/* 4D Neon Burst FX Canvas */}
          <NeonBurstFX />

          {/* Missed Week Recovery Banner (Non-punitive) */}
          {isMissedWeekActive && (
            <div
              style={{
                background: 'linear-gradient(90deg, rgba(214, 168, 79, 0.15), rgba(19, 19, 22, 0.95))',
                borderBottom: '1px solid var(--accent-gold-border)',
                padding: '10px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div style={{ fontSize: 'var(--font-caption)', color: 'var(--text-primary)' }}>
                🌱 <strong>Welcome back!</strong> Let's gently reset your daily plan — zero backlog, no guilt.
              </div>
              <button
                onClick={dismissMissedWeekBanner}
                style={{
                  background: 'var(--accent-gold)',
                  color: '#000',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Start Fresh
              </button>
            </div>
          )}

          {/* Desktop Sticky Header Bar (>=1024px) */}
          {!['splash', 'brand-reveal', 'auth', 'auth-phone', 'auth-verify', 'profile-setup', 'welcome', 'how-it-works', 'exam-select', 'target-year', 'knowledge-level', 'study-time', 'academy-setup', 'language-setup', 'permissions', 'assessment', 'plan-preview', 'mock-test', 'book-reader'].includes(currentScreen) && (
            <header className="desktop-top-bar" aria-label="Desktop Workspace Header">
              {/* Left: Context Breadcrumb & Live Sync Indicator */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--accent-gold)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    TNPSC Group II
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>•</span>
                  <span style={{ fontSize: '13px', fontWeight: 650, color: 'var(--text-secondary)' }}>
                    {getScreenTitle(currentScreen).en}
                  </span>
                </div>

                {/* Sync Indicators */}
                {syncStatus === 'SYNCING' && (
                  <span style={{ fontSize: '11px', color: 'var(--accent-gold)', display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '3px 8px', borderRadius: '6px', background: 'var(--accent-gold-subtle)' }}>
                    🔄 Syncing...
                  </span>
                )}
                {syncStatus === 'SYNC_FAILED' && (
                  <button
                    onClick={triggerCloudSync}
                    style={{ background: 'var(--accent-crimson-subtle)', border: '1px solid var(--accent-crimson-border)', color: 'var(--accent-crimson)', borderRadius: '6px', padding: '3px 8px', cursor: 'pointer', fontSize: '11px', fontWeight: 700 }}
                    title="Retry Cloud Sync"
                  >
                    ⚠️ Sync Failed — Retry
                  </button>
                )}
              </div>

              {/* Right: Quick Tools, Notifications, User Identity, and THEME TOGGLE (Expandable Micro-Interaction Pills) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {/* 1. Expandable Find Anything Search Pill */}
                <button
                  onClick={() => {
                    arcadeAudio.play('pop');
                    setIsFindAnythingOpen(true);
                  }}
                  className="topbar-expand-pill"
                  title="Search anything across syllabus (Cmd+K)"
                  aria-label="Find Anything"
                >
                  <Search size={15} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                  <span className="topbar-pill-label">
                    <span>Find Anything</span>
                    <kbd style={{ padding: '1px 5px', borderRadius: '4px', background: 'var(--bg-secondary)', border: '1px solid var(--border-medium)', fontSize: '9.5px', color: 'var(--text-muted)', fontFamily: 'var(--font-family-mono)' }}>⌘K</kbd>
                  </span>
                </button>

                {/* 2. Ringing Bell Notification Pill */}
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    setScreen('notification-center');
                  }}
                  className="topbar-expand-pill topbar-bell-pill"
                  style={{
                    borderColor: unreadNotificationCount > 0 ? 'var(--accent-gold-border)' : '#000000',
                    color: unreadNotificationCount > 0 ? 'var(--accent-gold)' : 'var(--text-primary)',
                  }}
                  title="Notification Center"
                  aria-label="Notifications"
                >
                  <span className="topbar-bell-icon" style={{ position: 'relative' }}>
                    <Bell size={15} />
                  </span>
                  {unreadNotificationCount > 0 && (
                    <span style={{ background: 'var(--accent-crimson)', color: '#FFF', borderRadius: '9999px', padding: '1px 6px', fontSize: '10px', fontWeight: 800, marginLeft: '4px', border: '1px solid #000' }}>
                      {unreadNotificationCount}
                    </span>
                  )}
                  <span className="topbar-pill-label" style={{ color: 'var(--text-primary)' }}>
                    <span>Alerts</span>
                  </span>
                </button>

                {/* 3. Expandable User Identity Pill */}
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    currentUser ? setScreen('profile') : setScreen('auth');
                  }}
                  className="topbar-expand-pill topbar-profile-pill"
                  title={currentUser ? `${currentUser.name} Profile` : 'Sign In'}
                  aria-label="User Profile"
                >
                  <User size={15} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                  <span className="topbar-pill-label">
                    <span>{currentUser ? currentUser.name : 'Sign In'}</span>
                  </span>
                </button>

                {/* 4. 4D FX Speaker Wave-Spread Pill */}
                <button
                  onClick={(e) => {
                    const willEnable = !isArcadeSoundEnabled;
                    toggleArcadeSound();
                    if (willEnable) {
                      arcadeAudio.play('levelUp');
                      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                      triggerNeonBurst({
                        x: rect.left + rect.width / 2,
                        y: rect.bottom + 10,
                        count: 28,
                        sound: false,
                      });
                    } else {
                      arcadeAudio.play('toggle');
                    }
                  }}
                  className={`topbar-expand-pill topbar-fx-pill ${isArcadeSoundEnabled ? 'fx-active' : ''}`}
                  title={isArcadeSoundEnabled ? "Arcade Audio & Haptic Feedback: ON (Click to Mute)" : "Arcade Audio & Haptic Feedback: MUTED (Click to Unmute)"}
                  aria-label="Toggle Arcade Audio"
                  style={{
                    background: isArcadeSoundEnabled ? 'rgba(158, 228, 77, 0.16)' : 'var(--bg-elevated)',
                    color: isArcadeSoundEnabled ? 'var(--accent-volt)' : 'var(--text-muted)',
                  }}
                >
                  {isArcadeSoundEnabled ? (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, overflow: 'visible' }}>
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fillOpacity="0.22" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" className="fx-speaker-wave fx-wave-1" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" className="fx-speaker-wave fx-wave-2" />
                    </svg>
                  ) : (
                    <VolumeX size={15} style={{ flexShrink: 0 }} />
                  )}
                  <span className="topbar-pill-label" style={{ fontSize: '11px', letterSpacing: '0.04em', textTransform: 'uppercase', fontWeight: 800 }}>
                    <span>{isArcadeSoundEnabled ? '4D FX' : 'Muted'}</span>
                  </span>
                </button>

                {/* 5. Expandable Theme Toggle Pill */}
                <button
                  onClick={() => {
                    arcadeAudio.play('toggle');
                    setTheme(theme === 'dark' ? 'light' : 'dark');
                  }}
                  className="topbar-expand-pill"
                  title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
                  aria-label="Toggle Theme"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun size={15} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                      <span className="topbar-pill-label"><span>Light Mode</span></span>
                    </>
                  ) : (
                    <>
                      <Moon size={15} style={{ color: 'var(--codedex-cyan)', flexShrink: 0 }} />
                      <span className="topbar-pill-label"><span>Dark Mode</span></span>
                    </>
                  )}
                </button>
              </div>
            </header>
          )}

          {/* Top persistent subtle breadcrumb & persistence status bar (Mobile <1024px) */}
          {!['splash', 'brand-reveal', 'auth', 'auth-phone', 'auth-verify', 'profile-setup', 'welcome', 'how-it-works', 'exam-select', 'target-year', 'knowledge-level', 'study-time', 'academy-setup', 'language-setup', 'permissions', 'assessment', 'plan-preview', 'mock-test', 'book-reader'].includes(currentScreen) && (
            <div
              className="mobile-top-bar lg:hidden"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                maxWidth: '100%',
                padding: '10px 16px',
                borderBottom: '1px solid var(--border-subtle)',
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                fontSize: 'var(--font-caption)',
                color: 'var(--text-muted)',
                position: 'sticky',
                top: 0,
                zIndex: 80,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                <button
                  onClick={() => setScreen('home')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '4px 8px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    minHeight: '44px',
                    minWidth: '44px',
                  }}
                  title="Aspire1 Home"
                  aria-label="Aspire1 Home"
                >
                  <span style={{ fontWeight: 800, fontSize: '15px', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                    Aspire<span style={{ color: 'var(--accent-gold)' }}>1</span>
                  </span>
                </button>

                {/* Sync Indicators */}
                {syncStatus === 'SYNCING' && (
                  <span style={{ fontSize: '10px', color: 'var(--accent-gold)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    🔄 Syncing...
                  </span>
                )}
                {syncStatus === 'SYNC_FAILED' && (
                  <button
                    onClick={triggerCloudSync}
                    style={{ background: 'none', border: 'none', color: 'var(--accent-crimson)', cursor: 'pointer', fontSize: '10px' }}
                    title="Retry Cloud Sync"
                  >
                    ⚠️ Sync
                  </button>
                )}
              </div>

              <div
                className="[&>button]:shrink-0"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  minWidth: 0,
                  flex: '0 1 auto',
                  marginLeft: 'auto',
                  overflowX: 'auto',
                  scrollbarWidth: 'none',
                  paddingBottom: '2px',
                }}
              >
                {/* Global Search / Find Anything Shortcut */}
                <button
                  onClick={() => setIsFindAnythingOpen(true)}
                  style={{
                    background: 'var(--btn-secondary-bg)',
                    border: '1px solid rgba(214, 168, 79, 0.4)',
                    borderRadius: '12px',
                    color: 'var(--accent-gold)',
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    minHeight: '40px',
                  }}
                  title="Find Anything (Cmd+K)"
                  aria-label="Find Anything"
                >
                  <Search size={14} />
                  <span className="hidden sm:inline">Find</span>
                </button>

                {/* Official Mock Hall Ticket Button */}
                <button
                  onClick={() => openMockHallTicket()}
                  className="hidden md:inline-flex"
                  style={{
                    background: 'rgba(152, 43, 28, 0.18)',
                    border: '1px solid rgba(152, 43, 28, 0.5)',
                    borderRadius: '12px',
                    color: '#FF8585',
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    alignItems: 'center',
                    gap: '5px',
                    minHeight: '40px',
                  }}
                  title="Official TNPSC Mock Hall Ticket (Admit Card)"
                  aria-label="Official Mock Hall Ticket"
                >
                  <FileText size={14} />
                  <span className="hidden sm:inline">Hall Ticket</span>
                </button>

                {/* Statewide Community Merit Roster Predictor Button */}
                <button
                  onClick={() => openStateMerit()}
                  className="hidden md:inline-flex"
                  style={{
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                    borderRadius: '12px',
                    color: '#34D399',
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    alignItems: 'center',
                    gap: '5px',
                    minHeight: '40px',
                  }}
                  title="Statewide Community Merit Rank & 69% Reservation Predictor"
                  aria-label="Statewide Merit Simulator"
                >
                  <BarChart2 size={14} />
                  <span className="hidden md:inline">State Merit</span>
                </button>

                {/* Unit 8 Thirukkural Vault Button */}
                <button
                  onClick={() => openThirukkuralVault()}
                  className="hidden md:inline-flex"
                  style={{
                    background: 'rgba(245, 158, 11, 0.15)',
                    border: '1px solid rgba(245, 158, 11, 0.4)',
                    borderRadius: '12px',
                    color: '#FBBF24',
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    alignItems: 'center',
                    gap: '5px',
                    minHeight: '40px',
                  }}
                  title="Unit 8 Thirukkural Rhythmic Tamil Voice Vault"
                  aria-label="Thirukkural Vault"
                >
                  <BookOpen size={14} />
                  <span className="hidden lg:inline">திருக்குறள்</span>
                </button>

                {/* Unit 9 TN Schemes Compass Button */}
                <button
                  onClick={() => openTnSchemes()}
                  className="hidden md:inline-flex"
                  style={{
                    background: 'rgba(6, 182, 212, 0.15)',
                    border: '1px solid rgba(6, 182, 212, 0.4)',
                    borderRadius: '12px',
                    color: '#22D3EE',
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    alignItems: 'center',
                    gap: '5px',
                    minHeight: '40px',
                  }}
                  title="Unit 9 Tamil Nadu Flagship Schemes Digest"
                  aria-label="TN Schemes Digest"
                >
                  <Landmark size={14} />
                  <span className="hidden xl:inline">TN Schemes</span>
                </button>

                {/* Stage 16: TNPSC Mains Descriptive Answer Studio Button */}
                <button
                  onClick={() => openMainsStudio()}
                  className="hidden md:inline-flex"
                  style={{
                    background: 'rgba(236, 72, 153, 0.15)',
                    border: '1px solid rgba(236, 72, 153, 0.4)',
                    borderRadius: '12px',
                    color: '#F472B6',
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    alignItems: 'center',
                    gap: '5px',
                    minHeight: '40px',
                  }}
                  title="TNPSC Group 1 & 2 Mains Descriptive Answer Studio & Rubric Lab"
                  aria-label="Mains Studio"
                >
                  <PenTool size={14} />
                  <span className="hidden sm:inline">Mains Studio</span>
                </button>

                {/* Stage 16: Samacheer Kalvi Class 6-12 Mapping Button */}
                <button
                  onClick={() => openSamacheerMapping()}
                  className="hidden md:inline-flex"
                  style={{
                    background: 'rgba(99, 102, 241, 0.15)',
                    border: '1px solid rgba(99, 102, 241, 0.4)',
                    borderRadius: '12px',
                    color: '#818CF8',
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    alignItems: 'center',
                    gap: '5px',
                    minHeight: '40px',
                  }}
                  title="Samacheer Kalvi School Book (6-12) Syllabus Mapping"
                  aria-label="Samacheer Mapping"
                >
                  <BookOpen size={14} />
                  <span className="hidden lg:inline">Samacheer</span>
                </button>

                {/* Stage 16: Tamil Nadu Archaeological Excavations Button */}
                <button
                  onClick={() => openArchaeology()}
                  className="hidden md:inline-flex"
                  style={{
                    background: 'rgba(217, 119, 6, 0.15)',
                    border: '1px solid rgba(217, 119, 6, 0.4)',
                    borderRadius: '12px',
                    color: '#FBBF24',
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    alignItems: 'center',
                    gap: '5px',
                    minHeight: '40px',
                  }}
                  title="Tamil Nadu Archaeological Excavations (Keeladi, Mayiladumparai)"
                  aria-label="Archaeology Heritage"
                >
                  <Compass size={14} />
                  <span className="hidden xl:inline">Heritage</span>
                </button>

                {/* Mobile 4D Sound Toggle */}
                <button
                  onClick={toggleArcadeSound}
                  style={{
                    background: isArcadeSoundEnabled ? 'rgba(163, 230, 53, 0.15)' : 'var(--btn-secondary-bg)',
                    border: isArcadeSoundEnabled ? '1px solid rgba(163, 230, 53, 0.35)' : '1px solid var(--btn-secondary-border)',
                    borderRadius: '12px',
                    color: isArcadeSoundEnabled ? 'var(--accent-volt)' : 'var(--text-muted)',
                    padding: '4px 8px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '44px',
                    minWidth: '44px',
                  }}
                  title={isArcadeSoundEnabled ? "Arcade Audio: ON" : "Arcade Audio: MUTED"}
                  aria-label="Toggle Sound"
                >
                  {isArcadeSoundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
                </button>

                {/* Theme Toggle Button (Mobile Top Bar) */}
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  style={{
                    background: 'var(--btn-secondary-bg)',
                    border: '1px solid var(--btn-secondary-border)',
                    borderRadius: '12px',
                    color: 'var(--text-primary)',
                    padding: '4px 8px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '44px',
                    minWidth: '44px',
                  }}
                  title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
                  aria-label="Toggle Theme"
                >
                  {theme === 'dark' ? <Sun size={15} style={{ color: 'var(--accent-gold)' }} /> : <Moon size={15} style={{ color: '#4F46E5' }} />}
                </button>

                {/* Account / Settings Pill */}
                <button
                  onClick={() => currentUser ? setScreen('profile') : setScreen('auth')}
                  style={{
                    background: 'var(--btn-secondary-bg)',
                    border: '1px solid var(--btn-secondary-border)',
                    borderRadius: '12px',
                    color: 'var(--text-primary)',
                    padding: '4px 10px',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    minHeight: '44px',
                  }}
                >
                  <User size={14} />
                  <span>{currentUser ? currentUser.name : 'Sign In'}</span>
                </button>

                {/* Notification Center Shortcut */}
                <button
                  onClick={() => setScreen('notification-center')}
                  style={{
                    position: 'relative',
                    background: 'var(--btn-secondary-bg)',
                    border: unreadNotificationCount > 0 ? '1px solid var(--accent-gold-border)' : '1px solid var(--btn-secondary-border)',
                    borderRadius: '12px',
                    color: unreadNotificationCount > 0 ? 'var(--accent-gold)' : 'var(--text-secondary)',
                    padding: '4px 8px',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    minHeight: '44px',
                    minWidth: '44px',
                  }}
                  title="Notification Center"
                  aria-label="Notification Center"
                >
                  <Bell size={14} />
                  {unreadNotificationCount > 0 && <span>{unreadNotificationCount}</span>}
                </button>

                {/* Discreet Beta Feedback Trigger (Desktop & Tablet) */}
                <button
                  onClick={() => setIsBetaFeedbackOpen(true)}
                  className="hidden sm:inline-flex"
                  style={{
                    background: 'var(--btn-secondary-bg)',
                    border: '1px solid rgba(214, 168, 79, 0.3)',
                    borderRadius: '12px',
                    color: 'var(--text-primary)',
                    padding: '4px 8px',
                    fontSize: '11px',
                    fontWeight: 650,
                    cursor: 'pointer',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    minHeight: '44px',
                    minWidth: '44px',
                  }}
                  title={uiLanguage === 'ta' ? 'கருத்து & அழைப்பு கோரிக்கை' : 'Feedback & Request Callback'}
                  aria-label="Feedback & Request Callback"
                >
                  <FlaskConical size={14} />
                </button>
              </div>
            </div>
          )}

          <main key={currentScreen} className="main-content page-enter-motion">
            <React.Suspense
              fallback={
                <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px', fontWeight: 700 }}>
                  Loading Aspire1 module...
                </div>
              }
            >
              {renderScreen()}
            </React.Suspense>
          </main>
        </div>

        {/* Global Persistent Bottom Navigation */}
        <BottomNavigation currentScreen={currentScreen} />
      </div>

      {/* True Root-Level Portal Overlay Modals */}

      {/* Real Auth Modal for Sign In, Sign Up, & OTP Verification */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* Beta Feedback Modal */}
      {isBetaFeedbackOpen && (
        <BetaFeedbackModal
          currentRoute={currentScreen}
          onClose={() => setIsBetaFeedbackOpen(false)}
        />
      )}

      <React.Suspense fallback={null}>
      {/* Google Flow Studio Modal (Veo & Imagen Media Generator) */}
      {isFlowStudioOpen && (
        <GoogleFlowStudioModal
          onClose={() => setIsFlowStudioOpen(false)}
        />
      )}

      {/* Global Find Anything Command Palette (Cmd+K) */}
      <FindAnythingModal
        isOpen={isFindAnythingOpen}
        onClose={() => setIsFindAnythingOpen(false)}
        onOpenCircles={() => {
          setIsFindAnythingOpen(false);
          openStudyCircles();
        }}
      />

      {/* Global Co-Learning & Study Circles Modal */}
      <StudyCirclesModal
        isOpen={isStudyCirclesOpen && currentScreen !== 'study-circles'}
        onClose={closeStudyCircles}
        defaultTopicId={studyCirclesContext?.topicId}
        fromBookId={studyCirclesContext?.fromBookId}
        fromBookTitle={studyCirclesContext?.fromBookTitle}
        onBackToBook={(bookId) => {
          closeStudyCircles();
          setScreen('smart-library');
        }}
      />

      {/* Stage 5: Canonical Unified AI Teacher Experience */}
      <AiTeacherModal
        isOpen={isAiTeacherOpen}
        context={teacherContext}
        onClose={closeAiTeacher}
        onNavigateToPractice={(topicId?: string) => {
          closeAiTeacher();
          setScreen('practice');
        }}
        onNavigateToJourney={() => {
          closeAiTeacher();
          setScreen('home');
        }}
      />

      {/* Stage 14: Official TNPSC Mock Hall Ticket Modal */}
      <MockHallTicketModal
        isOpen={isMockHallTicketOpen && currentScreen !== 'mock-hall-ticket'}
        onClose={closeMockHallTicket}
        onOpenOmrSheet={() => {
          closeMockHallTicket();
          openPrintableOmr();
        }}
        onEnterExamMode={() => {
          closeMockHallTicket();
          setScreen('exam-mode');
        }}
      />

      {/* Stage 14: Authentic 200-Question Printable OMR Practice Sheet Modal */}
      <PrintableOmrSheetModal
        isOpen={isPrintableOmrOpen && currentScreen !== 'printable-omr'}
        onClose={closePrintableOmr}
        onEnterExam={() => {
          closePrintableOmr();
          setScreen('exam-mode');
        }}
      />

      {/* Stage 15: Statewide Community Merit Rank & 69% Reservation Roster Modal */}
      <StateMeritSimulatorModal
        isOpen={isStateMeritOpen && currentScreen !== 'state-merit'}
        onClose={closeStateMerit}
        onOpenThirukkuralVault={() => {
          closeStateMerit();
          openThirukkuralVault();
        }}
        onOpenMockHallTicket={() => {
          closeStateMerit();
          openMockHallTicket();
        }}
      />

      {/* Stage 15: Unit 8 Thirukkural Rhythmic Tamil Voice Recitation & Memory Vault Modal */}
      <ThirukkuralVaultModal
        isOpen={isThirukkuralVaultOpen && currentScreen !== 'thirukkural-vault'}
        onClose={closeThirukkuralVault}
        onOpenStateMerit={() => {
          closeThirukkuralVault();
          openStateMerit();
        }}
      />

      {/* Stage 15: Unit 9 Tamil Nadu Flagship Schemes & Policy Digest Modal */}
      <TamilNaduSchemesDirectoryModal
        isOpen={isTnSchemesOpen && currentScreen !== 'tn-schemes'}
        onClose={closeTnSchemes}
        onOpenStateMerit={() => {
          closeTnSchemes();
          openStateMerit();
        }}
        onOpenThirukkuralVault={() => {
          closeTnSchemes();
          openThirukkuralVault();
        }}
      />

      {/* Stage 16: TNPSC Mains Descriptive Answer Studio Modal */}
      <MainsAnswerStudioModal
        isOpen={isMainsStudioOpen && currentScreen !== 'mains-studio'}
        onClose={closeMainsStudio}
      />

      {/* Stage 16: Samacheer Kalvi Classes 6-12 Syllabus Mapping Modal */}
      <SamacheerMappingModal
        isOpen={isSamacheerMappingOpen && currentScreen !== 'samacheer-mapping'}
        onClose={closeSamacheerMapping}
      />

      {/* Stage 16: Tamil Nadu Archaeological Excavations Heritage Modal */}
      <ArchaeologyHeritageModal
        isOpen={isArchaeologyOpen && currentScreen !== 'archaeology'}
        onClose={closeArchaeology}
      />

      {/* Stage 17: TNPSC Oral Interview Board Simulator Modal */}
      <InterviewBoardModal
        isOpen={isInterviewBoardOpen && currentScreen !== 'interview-board'}
        onClose={closeInterviewBoard}
      />

      {/* Stage 17: Daily Bilingual Current Affairs & TNeGA Gazette Capsule Modal */}
      <DailyCurrentAffairsModal
        isOpen={isCurrentAffairsOpen && currentScreen !== 'daily-gazette'}
        onClose={closeCurrentAffairs}
      />

      {/* Stage 18: Rural Low-Bandwidth & Offline Data Vault Modal */}
      <OfflineVaultModal
        isOpen={isOfflineVaultOpen && currentScreen !== 'offline-vault'}
        onClose={closeOfflineVault}
      />

      {/* Stage 19: Intelligent Knowledge Graph & Bottleneck Diagnostics Modal */}
      <KnowledgeGraphModal
        isOpen={isKnowledgeGraphOpen && currentScreen !== 'knowledge-graph'}
        onClose={closeKnowledgeGraph}
        initialConceptId={knowledgeGraphInitialConceptId}
      />

      {/* Stage 20: Real-Time Adaptive AI Mock Exam Arena & Forensic Diagnostic Modal */}
      <MockExamArenaModal
        isOpen={isMockArenaOpen && currentScreen !== 'mock-arena'}
        onClose={closeMockArena}
        initialMockId={activeMockArenaId || undefined}
      />

      {/* Stage 21: District Peer Cohort Benchmarking & Mains Peer Review Modal */}
      <PeerCohortModal
        isOpen={isPeerCohortOpen && currentScreen !== 'peer-cohort'}
        onClose={closePeerCohort}
      />

      {/* Stage 22: Compulsory Tamil Eligibility Test & Grammar Rulebook Modal */}
      <TamilEligibilityModal
        isOpen={isTamilEligibilityOpen && currentScreen !== 'tamil-eligibility'}
        onClose={closeTamilEligibility}
      />

      {/* Stage 23: Statewide Cutoff Predictor & Multi-Shift Normalizer Modal */}
      <CutoffPredictorModal
        isOpen={isCutoffPredictorOpen && currentScreen !== 'cutoff-predictor'}
        onClose={closeCutoffPredictor}
      />

      {/* Stage 24: 12-Year PYQ Forensic Trend Engine & Recurrence Heatmap Modal */}
      <PyqTrendHeatmapModal
        isOpen={isPyqTrendModalOpen && currentScreen !== 'pyq-trend'}
        onClose={closePyqTrendModal}
      />

      {/* Stage 25: Adaptive Spaced Repetition (SRS) Leitner 5-Box Engine Modal */}
      <SpacedRepetitionModal
        isOpen={isSpacedRepetitionOpen && currentScreen !== 'spaced-repetition'}
        onClose={closeSpacedRepetition}
      />

      {/* Stage 26: Samacheer "Do You Know?" Box Facts Modal */}
      <SamacheerBoxFactsModal
        isOpen={isBoxFactsOpen && currentScreen !== 'box-facts'}
        onClose={closeBoxFacts}
      />

      {/* Stage 26: Official TNPSC Statutory OTR & PSTM Eligibility Modal */}
      <OtrEligibilityModal
        isOpen={isOtrEligibilityOpen && currentScreen !== 'otr-eligibility'}
        onClose={closeOtrEligibility}
      />

      {/* Stage 26: Official Administrative Tamil Glossary & Grammar Traps Modal */}
      <AdministrativeTamilModal
        isOpen={isAdminTamilOpen && currentScreen !== 'admin-tamil'}
        onClose={closeAdminTamil}
      />

      {/* Stage 27: Aptitude 25/25 Shortcuts Studio Modal */}
      <AptitudeShortcutsModal
        isOpen={isAptitudeShortcutsOpen && currentScreen !== 'aptitude-shortcuts'}
        onClose={closeAptitudeShortcuts}
      />

      {/* Stage 27: Official TNPSC Answer Key Objection Drafter Modal */}
      <KeyChallengeDrafterModal
        isOpen={isKeyChallengeOpen && currentScreen !== 'key-challenge'}
        onClose={closeKeyChallenge}
      />

      {/* Stage 28: Department Counseling Advisor Modal */}
      <DepartmentCounselingModal
        isOpen={isCounselingAdvisorOpen && currentScreen !== 'counseling-advisor'}
        onClose={closeCounselingAdvisor}
      />

      {/* Stage 28: Certificate Verification (CV) Checklist Modal */}
      <CertificateVerificationModal
        isOpen={isCvChecklistOpen && currentScreen !== 'cv-checklist'}
        onClose={closeCvChecklist}
      />

      {/* Stage 29: Landmark Government Orders (G.O.s) Modal */}
      <GovernmentOrdersModal
        isOpen={isGoTrackerOpen && currentScreen !== 'go-tracker'}
        onClose={closeGoTracker}
      />

      {/* Stage 29: Samacheer 6th-12th Book-Back Q&A Vault Modal */}
      <SamacheerBookBackModal
        isOpen={isBookBackOpen && currentScreen !== 'book-back'}
        onClose={closeBookBack}
      />

      {/* Stage 30: Official TNPSC OMR Valuation & Penalty Rules Simulator */}
      <OmrValuationSimulatorModal
        isOpen={isOmrSimulatorOpen && currentScreen !== 'omr-simulator'}
        onClose={closeOmrSimulator}
      />

      {/* Stage 30: TN Administrative Machinery & Revenue Manual */}
      <AdministrativeMachineryModal
        isOpen={isAdminMachineryOpen && currentScreen !== 'admin-machinery'}
        onClose={closeAdminMachinery}
      />

      {/* Stage 31: TNeGA & e-Governance Citizen Services Simulator */}
      <EGovernanceServicesModal
        isOpen={isEgovServicesOpen && currentScreen !== 'egov-services'}
        onClose={closeEgovServices}
      />

      {/* Stage 31: Official Gazette & TNPSC Press Releases */}
      <TnpscBulletinModal
        isOpen={isTnpscBulletinOpen && currentScreen !== 'tnpsc-bulletin'}
        onClose={closeTnpscBulletin}
      />

      {/* Stage 32: TN 38 Districts & TNGIS Economic Profiles */}
      <DistrictProfilesModal
        isOpen={isDistrictProfilesOpen && currentScreen !== 'district-profile'}
        onClose={closeDistrictProfiles}
      />

      {/* Stage 32: TN Social Justice & Stalwart Leaders Matrix */}
      <SocialJusticeLeadersModal
        isOpen={isSocialJusticeOpen && currentScreen !== 'social-justice'}
        onClose={closeSocialJustice}
      />

      {/* Stage 33: TNPSC Annual Planner & Recruitment Roadmap */}
      <TnpscAnnualPlannerModal
        isOpen={isTnpscAnnualPlannerOpen && currentScreen !== 'tnpsc-annual-planner'}
        onClose={closeTnpscAnnualPlanner}
      />

      {/* Stage 33: Tamil Nadu Budget & Economic Survey Navigator */}
      <TnBudgetSurveyModal
        isOpen={isTnBudgetSurveyOpen && currentScreen !== 'tn-budget-survey'}
        onClose={closeTnBudgetSurvey}
      />

      {/* Stage 34: TN Freedom Struggle & Women Patriots */}
      <TnFreedomStruggleModal
        isOpen={isTnFreedomStruggleOpen && currentScreen !== 'tn-freedom-struggle'}
        onClose={closeTnFreedomStruggle}
      />

      {/* Stage 35: General English 100/100 Master Studio */}
      <GeneralEnglishVaultModal
        isOpen={isGeneralEnglishVaultOpen && currentScreen !== 'general-english-vault'}
        onClose={closeGeneralEnglishVault}
      />

      {/* Stage 36: TN 18 Ramsar Wetlands & Wildlife Ecology */}
      <TnEcologyModal
        isOpen={isTnEcologyOpen && currentScreen !== 'tn-ecology-wildlife'}
        onClose={closeTnEcology}
      />

      {/* Stage 37: TN Statutory Commissions & Constitutional Watchdogs */}
      <TnStatutoryCommissionsModal
        isOpen={isTnStatutoryCommissionsOpen && currentScreen !== 'tn-statutory-commissions'}
        onClose={closeTnStatutoryCommissions}
      />

      {/* Stage 38: Ancient Tamil Epigraphy & Carbon Dating */}
      <AncientEpigraphyModal
        isOpen={isAncientEpigraphyOpen && currentScreen !== 'ancient-epigraphy'}
        onClose={closeAncientEpigraphy}
      />

      {/* Stage 39: TN Science, Technology & Spaceport Hub */}
      <TnScienceTechModal
        isOpen={isTnScienceTechOpen && currentScreen !== 'tn-science-tech'}
        onClose={closeTnScienceTech}
      />

      {/* Stage 40: TN Agriculture, Irrigation & Cropping Seasons */}
      <TnAgricultureModal
        isOpen={isTnAgricultureOpen && currentScreen !== 'tn-agriculture-irrigation'}
        onClose={closeTnAgriculture}
      />

      {/* Stage 41: TN Folk Arts, Martial Sports & Ainthinai Matrix */}
      <TnFolkCultureModal
        isOpen={isTnFolkCultureOpen && currentScreen !== 'tn-folk-culture'}
        onClose={closeTnFolkCulture}
      />

      {/* Stage 42: TN Flagship Welfare Schemes & Missions */}
      <TnWelfareSchemesModal
        isOpen={isTnWelfareSchemesOpen && currentScreen !== 'tn-welfare-schemes'}
        onClose={closeTnWelfareSchemes}
      />

      {/* Stage 43: TN Revenue Administration, BSO & Village Accounts */}
      <TnRevenueAdminModal
        isOpen={isTnRevenueAdminOpen && currentScreen !== 'tn-revenue-administration'}
        onClose={closeTnRevenueAdmin}
      />

      {/* Stage 44: Inter-State River Water Disputes & CWMA */}
      <InterStateWaterModal
        isOpen={isInterStateWaterOpen && currentScreen !== 'interstate-water-disputes'}
        onClose={closeInterStateWater}
      />

      {/* Stage 45: TN Industrial Corridors, SIPCOT & Major Ports */}
      <TnIndustrialCorridorsModal
        isOpen={isTnIndustrialCorridorsOpen && currentScreen !== 'tn-industrial-corridors'}
        onClose={closeTnIndustrialCorridors}
      />

      {/* Stage 47: TN Minerals, Geology & Renewable Energy Atlas */}
      <TnMineralsEnergyModal
        isOpen={isTnMineralsEnergyOpen && currentScreen !== 'tn-minerals-energy'}
        onClose={closeTnMineralsEnergy}
      />

      {/* Stage 48: TN Public Health, TNMSC Drug Logistics & Medical Infrastructure */}
      <TnPublicHealthModal
        isOpen={isTnPublicHealthOpen && currentScreen !== 'tn-public-health'}
        onClose={closeTnPublicHealth}
      />
      </React.Suspense>

      {/* Codédex-Style Confetti Cannon for Milestone Celebrations */}
      <ConfettiCannon />

      {/* Gamification Bar Event Listener & State Synchronization */}
      {currentScreen === 'learning-session' && (
        <div style={{ display: 'none' }}>
          <GamificationBar uiLanguage={uiLanguage} compact />
        </div>
      )}
    </>
  );
};


export const App: React.FC = () => {
  return (
    <AppProvider>
      <MainNavigator />
    </AppProvider>
  );
};

export default App;
