import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PreparationStateService } from '../../services/preparationStateService';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  BookOpen,
  Award,
  AlertCircle,
  Play,
  Layers,
  ChevronRight,
  ShieldCheck,
  RotateCcw,
  Target,
  Zap,
  TrendingUp,
  Brain,
  Sparkles,
  BarChart3,
  Flame,
  Check,
  FileText,
  FileCheck2,
  PenTool,
  Library,
  MessageSquare,
  Newspaper,
  HardDrive,
  Share2,
  Users,
} from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { arcadeAudio } from '../../services/arcadeAudioService';

// Reservation Category Definition
interface ReservationCategory {
  code: string;
  nameEn: string;
  nameTa: string;
  quotaPct: string;
  cutoffQuestions: number;
  cutoffMarks: number;
  strategyEn: string;
  strategyTa: string;
}

const RESERVATION_CATEGORIES: ReservationCategory[] = [
  {
    code: 'OC',
    nameEn: 'Open Competition (GT)',
    nameTa: 'பொதுப் போட்டி (GT)',
    quotaPct: '31%',
    cutoffQuestions: 168,
    cutoffMarks: 252.0,
    strategyEn: 'Must secure 168+ Qs. High-yield mastery in Units 5, 8 & 10 is mandatory for safe merit ranking.',
    strategyTa: '168+ வினாக்கள் கட்டாயம். அலகுகள் 5, 8 & 10-ல் முழுமையான தேர்ச்சி தரவரிசைக்கு இன்றியமையாதது.',
  },
  {
    code: 'BC',
    nameEn: 'Backward Classes (BC)',
    nameTa: 'பிற்படுத்தப்பட்டோர் (BC)',
    quotaPct: '26.5%',
    cutoffQuestions: 162,
    cutoffMarks: 243.0,
    strategyEn: 'Target 162+ Qs. Strong aptitude score (23+/25) plus Unit 8 Thirukkural accuracy locks clearance.',
    strategyTa: '162+ வினாக்கள் இலக்கு. திறனறிவில் 23+ மற்றும் அலகு 8 திருக்குறள் துல்லியம் வெற்றியை உறுதி செய்யும்.',
  },
  {
    code: 'BCM',
    nameEn: 'BC Muslim (BCM)',
    nameTa: 'பிற்படுத்தப்பட்ட முஸ்லிம் (BCM)',
    quotaPct: '3.5%',
    cutoffQuestions: 155,
    cutoffMarks: 232.5,
    strategyEn: 'Target 155+ Qs. Clear Polity & INM fundamentals with zero negative traps in General Studies.',
    strategyTa: '155+ வினாக்கள் இலக்கு. ஆட்சியியல் மற்றும் இந்திய தேசிய இயக்கத்தில் பிழையற்ற துல்லியம் தேவை.',
  },
  {
    code: 'MBC',
    nameEn: 'MBC / DNC',
    nameTa: 'மிகவும் பிற்படுத்தப்பட்டோர் / சீர்மரபினர்',
    quotaPct: '20%',
    cutoffQuestions: 160,
    cutoffMarks: 240.0,
    strategyEn: 'Target 160+ Qs. Consolidate Unit 9 Tamil Nadu administration schemes and contemporary welfare data.',
    strategyTa: '160+ வினாக்கள் இலக்கு. அலகு 9 தமிழக நலத்திட்டங்கள் மற்றும் வளர்ச்சி நிர்வாகத்தை முழுமையாக மீளாய்வு செய்க.',
  },
  {
    code: 'SC',
    nameEn: 'Scheduled Castes (SC)',
    nameTa: 'பட்டியலினத்தவர் (SC)',
    quotaPct: '15%',
    cutoffQuestions: 150,
    cutoffMarks: 225.0,
    strategyEn: 'Target 150+ Qs. Maintain daily practice of 25 Aptitude questions and TN history leaders.',
    strategyTa: '150+ வினாக்கள் இலக்கு. தினசரி 25 திறனறிவுக் கணக்குகள் மற்றும் தமிழ்நாடு வரலாற்றுத் தலைவர்களைப் படியுங்கள்.',
  },
  {
    code: 'SCA',
    nameEn: 'SC Arunthathiyar (SCA)',
    nameTa: 'பட்டியலின அருந்ததியர் (SCA)',
    quotaPct: '3%',
    cutoffQuestions: 144,
    cutoffMarks: 216.0,
    strategyEn: 'Target 144+ Qs. Strengthen core constitutional rights and standard science PYQs.',
    strategyTa: '144+ வினாக்கள் இலக்கு. அடிப்படை உரிமைகள் மற்றும் அறிவியல் முந்தைய வினாக்களில் கவனம் செலுத்துங்கள்.',
  },
  {
    code: 'ST',
    nameEn: 'Scheduled Tribes (ST)',
    nameTa: 'பழங்குடியினர் (ST)',
    quotaPct: '1%',
    cutoffQuestions: 138,
    cutoffMarks: 207.0,
    strategyEn: 'Target 138+ Qs. Solid command over 10th standard Samacheer Kalvi books guarantees clear qualification.',
    strategyTa: '138+ வினாக்கள் இலக்கு. 10-ஆம் வகுப்பு சமச்சீர் கல்வி பாடப்புத்தகங்களின் தெளிவான புரிதல் போதுமானது.',
  },
];

// Canonical 10-Unit Syllabus Structure for TNPSC Prelims
interface SyllabusUnitData {
  unitNumber: number;
  titleEn: string;
  titleTa: string;
  questionWeightage: number;
  marksWeightage: number;
  isHighYield: boolean;
  topicId: string;
  baseProgressPct: number;
  keyConceptsEn: string[];
  keyConceptsTa: string[];
}

const CANONICAL_10_UNITS: SyllabusUnitData[] = [
  {
    unitNumber: 1,
    titleEn: 'General Science',
    titleTa: 'பொது அறிவியல்',
    questionWeightage: 15,
    marksWeightage: 22.5,
    isHighYield: false,
    topicId: 'general-science-physics-biology',
    baseProgressPct: 52,
    keyConceptsEn: ['Scientific Laws & Inventions', 'Human Physiology & Nutrition', 'Ecology & Environment'],
    keyConceptsTa: ['அறிவியல் விதிகள் & கண்டுபிடிப்புகள்', 'மனித உடலியல் & ஊட்டச்சத்து', 'சுற்றுச்சூழல் & சூழலியல்'],
  },
  {
    unitNumber: 2,
    titleEn: 'Current Events',
    titleTa: 'நடப்பு நிகழ்வுகள்',
    questionWeightage: 15,
    marksWeightage: 22.5,
    isHighYield: false,
    topicId: 'current-affairs-national-tn',
    baseProgressPct: 48,
    keyConceptsEn: ['State & National Welfare Schemes', 'Awards & Laurels', 'Prominent Summits & Appointments'],
    keyConceptsTa: ['மாநில & தேசிய நலத்திட்டங்கள்', 'விருதுகள் & சாதனைகள்', 'முக்கிய மாநாடுகள் & நியமனங்கள்'],
  },
  {
    unitNumber: 3,
    titleEn: 'Geography of India & TN',
    titleTa: 'இந்திய மற்றும் தமிழக புவியியல்',
    questionWeightage: 15,
    marksWeightage: 22.5,
    isHighYield: false,
    topicId: 'geography-india-tamil-nadu',
    baseProgressPct: 58,
    keyConceptsEn: ['Monsoon, Rainfall & River Basins', 'Soil & Mineral Resources', 'Transport, Trade & Population Density'],
    keyConceptsTa: ['பருவமழை, மழைப்பொழிவு & நதிப்படுகைகள்', 'மண் & கனிம வளங்கள்', 'போக்குவரத்து, வர்த்தகம் & மக்கள் அடர்த்தி'],
  },
  {
    unitNumber: 4,
    titleEn: 'History and Culture of India',
    titleTa: 'இந்தியாவின் வரலாறும் பண்பாடும்',
    questionWeightage: 15,
    marksWeightage: 22.5,
    isHighYield: false,
    topicId: 'history-culture-ancient-medieval',
    baseProgressPct: 62,
    keyConceptsEn: ['Indus Valley Civilisation', 'Guptas, Delhi Sultans, Mughals', 'Vijayanagar & Maratha Dynasties'],
    keyConceptsTa: ['சிந்துவெளி நாகரிகம்', 'குப்தர்கள், தில்லி சுல்தான்கள், முகலாயர்கள்', 'விஜயநகர & மராத்தியப் பேரரசுகள்'],
  },
  {
    unitNumber: 5,
    titleEn: 'Indian Polity & Constitution',
    titleTa: 'இந்திய ஆட்சியியல் & அரசியலமைப்பு',
    questionWeightage: 25,
    marksWeightage: 37.5,
    isHighYield: true,
    topicId: 'fundamental-rights',
    baseProgressPct: 76,
    keyConceptsEn: ['Preamble & Salient Features', 'Fundamental Rights & Writs (Art 12-35)', 'Parliament & Centre-State Relations'],
    keyConceptsTa: ['முகவுரை & முக்கிய கூறுகள்', 'அடிப்படை உரிமைகள் & நீதிப்பேராணைகள் (பிரிவு 12-35)', 'நாடாளுமன்றம் & மத்திய-மாநில உறவுகள்'],
  },
  {
    unitNumber: 6,
    titleEn: 'Indian Economy',
    titleTa: 'இந்தியப் பொருளாதாரம்',
    questionWeightage: 15,
    marksWeightage: 22.5,
    isHighYield: false,
    topicId: 'indian-economy-planning-finance',
    baseProgressPct: 54,
    keyConceptsEn: ['NITI Aayog & Five Year Plans', 'Reserve Bank & Monetary Policy', 'GST, Fiscal Deficit & Public Finance'],
    keyConceptsTa: ['நிதி ஆயோக் & ஐந்தாண்டுத் திட்டங்கள்', 'இந்திய ரிசர்வ் வங்கி & பணக்கொள்கை', 'ஜிஎஸ்டி, நிதிப்பற்றாக்குறை & பொது நிதி'],
  },
  {
    unitNumber: 7,
    titleEn: 'Indian National Movement',
    titleTa: 'இந்திய தேசிய இயக்கம்',
    questionWeightage: 15,
    marksWeightage: 22.5,
    isHighYield: false,
    topicId: 'indian-national-movement-freedom',
    baseProgressPct: 68,
    keyConceptsEn: ['1857 Great Revolt', 'Indian National Congress & Swadeshi', 'Gandhian Era, Subhas Chandra Bose & Partition'],
    keyConceptsTa: ['1857 பெரும் புரட்சி', 'இந்திய தேசிய காங்கிரஸ் & சுதேசி இயக்கம்', 'காந்திய சகாப்தம், நேதாஜி & விடுதலை'],
  },
  {
    unitNumber: 8,
    titleEn: 'History, Heritage & Socio-Political Movements in TN',
    titleTa: 'தமிழ்நாடு வரலாறு, மரபு, பண்பாடு & திருக்குறள்',
    questionWeightage: 25,
    marksWeightage: 37.5,
    isHighYield: true,
    topicId: 'topic_unit8_thirukkural',
    baseProgressPct: 70,
    keyConceptsEn: ['Thirukkural Secular Philosophy', 'Keezhadi Archaeological Discoveries', 'Justice Party & Self-Respect Movement'],
    keyConceptsTa: ['திருக்குறள் மதச்சார்பற்ற தத்துவம்', 'கீழடி தொல்லியல் கண்டுபிடிப்புகள்', 'நீதிக்கட்சி & சுயமரியாதை இயக்கம்'],
  },
  {
    unitNumber: 9,
    titleEn: 'Development Administration in TN',
    titleTa: 'தமிழகத்தில் வளர்ச்சி நிர்வாகம்',
    questionWeightage: 15,
    marksWeightage: 22.5,
    isHighYield: false,
    topicId: 'development-admin-tamil-nadu-schemes',
    baseProgressPct: 60,
    keyConceptsEn: ['Human Development Indicators (HDI)', 'Social Justice & Reservation History', 'E-Governance & Welfare Policies'],
    keyConceptsTa: ['மனித மேம்பாட்டுக் குறியீடுகள் (HDI)', 'சமூக நீதி & இடஒதுக்கீடு வரலாறு', 'மின்னாளுமை & முன்னோடி நலத்திட்டங்கள்'],
  },
  {
    unitNumber: 10,
    titleEn: 'Aptitude & Mental Ability',
    titleTa: 'திறனறிவும் மனக்கணக்கு நுண்ணறிவும்',
    questionWeightage: 25,
    marksWeightage: 37.5,
    isHighYield: true,
    topicId: 'topic_aptitude_hcf_lcm',
    baseProgressPct: 82,
    keyConceptsEn: ['Simplification & Percentage', 'HCF & LCM, Ratio-Proportion', 'Time & Work, Compound Interest, Puzzles'],
    keyConceptsTa: ['சுருக்குதல் & விழுக்காடு', 'மீப்பெரு பொதுக் காரணி & மீச்சிறு பொது மடங்கு', 'காலமும் வேலையும், கூட்டு வட்டி, புதிர்கள்'],
  },
];

// Ebbinghaus Spaced Repetition Queue Items
interface SpacedQueueItem {
  id: string;
  topicId: string;
  titleEn: string;
  titleTa: string;
  unitCode: string;
  intervalStage: 'DAY_1' | 'DAY_3' | 'DAY_7' | 'DAY_21';
  intervalLabelEn: string;
  intervalLabelTa: string;
  retentionPct: number;
  decayState: 'DUE_NOW' | 'SOLIDIFYING' | 'STABLE';
}

const EBBINGHAUS_QUEUE_ITEMS: SpacedQueueItem[] = [
  {
    id: 'rev_1',
    topicId: 'fundamental-rights',
    titleEn: 'Fundamental Rights & Constitutional Writs (Art 12-35)',
    titleTa: 'அடிப்படை உரிமைகள் & நீதிப்பேராணைகள் (பிரிவு 12-35)',
    unitCode: 'Unit V',
    intervalStage: 'DAY_3',
    intervalLabelEn: 'Day 3 Decay Review',
    intervalLabelTa: '3-ஆம் நாள் மீளாய்வு',
    retentionPct: 56,
    decayState: 'DUE_NOW',
  },
  {
    id: 'rev_2',
    topicId: 'topic_unit8_thirukkural',
    titleEn: 'Thirukkural: Secular Philosophy & Universal Humanism',
    titleTa: 'திருக்குறள்: மதச்சார்பற்ற தத்துவம் & மனிதநேயம்',
    unitCode: 'Unit VIII',
    intervalStage: 'DAY_7',
    intervalLabelEn: 'Day 7 Consolidation',
    intervalLabelTa: '7-ஆம் நாள் வலுவூட்டல்',
    retentionPct: 68,
    decayState: 'SOLIDIFYING',
  },
  {
    id: 'rev_3',
    topicId: 'topic_aptitude_hcf_lcm',
    titleEn: 'HCF, LCM & Ratio-Proportion Shortcuts',
    titleTa: 'மீப்பெரு பொதுக் காரணி & விகிதம் குறுக்குவழிகள்',
    unitCode: 'Unit X',
    intervalStage: 'DAY_1',
    intervalLabelEn: 'Day 1 Immediate Lock-in',
    intervalLabelTa: '1-ஆம் நாள் உடனடி உறுதிப்படுத்தல்',
    retentionPct: 88,
    decayState: 'SOLIDIFYING',
  },
  {
    id: 'rev_4',
    topicId: 'topic_polity_preamble',
    titleEn: 'Preamble, Sovereignty & 42nd Amendment Cases',
    titleTa: 'முகவுரை, இறையாண்மை & 42-வது திருத்த வழக்குகள்',
    unitCode: 'Unit V',
    intervalStage: 'DAY_21',
    intervalLabelEn: 'Day 21 Permanent Mastery',
    intervalLabelTa: '21-ஆம் நாள் நிரந்தர நிலைப்படுத்தல்',
    retentionPct: 94,
    decayState: 'STABLE',
  },
];

export const ExamReadinessPage: React.FC = () => {
  const {
    uiLanguage,
    learningLanguage,
    targetYear,
    setScreen,
    goBack,
    currentUser,
    exams,
    completedTopicsList = [],
    mistakes = [],
    activeTopicId,
    activeSubjectId,
    planTasks,
    upcomingExams,
    academyState,
    startLearningSession,
    startPracticeSession,
    openAiTeacher,
    openMockHallTicket,
    openPrintableOmr,
    openStateMerit,
    openThirukkuralVault,
    openTnSchemes,
    openMainsStudio,
    openSamacheerMapping,
    openInterviewBoard,
    openCurrentAffairs,
    openOfflineVault,
    openKnowledgeGraph,
    openMockArena,
    openPeerCohort,
    openTamilEligibility,
    openCutoffPredictor,
    openPyqTrendModal,
    openSpacedRepetition,
  } = useApp();

  const isTamil = uiLanguage === 'ta';

  // Active Reservation Category selection
  const [selectedCategoryCode, setSelectedCategoryCode] = useState<string>('BC');
  const [activeUnitFilter, setActiveUnitFilter] = useState<'ALL' | 'HIGH_YIELD'>('ALL');

  // Derive canonical preparation state
  const prepState = React.useMemo(() => {
    return PreparationStateService.getPreparationState({
      currentUser,
      exams,
      targetYear,
      dailyStudyMinutes: currentUser?.dailyStudyMinutes || 90,
      spentMinutesToday: 0,
      completedTopics: completedTopicsList,
      mistakes,
      activeTopicId,
      activeSubjectId,
      dailyPlanTasks: planTasks,
      upcomingExams,
      academyState,
    });
  }, [
    currentUser,
    exams,
    targetYear,
    completedTopicsList,
    mistakes,
    activeTopicId,
    activeSubjectId,
    planTasks,
    upcomingExams,
    academyState,
  ]);

  const readiness = prepState.examReadiness;
  const dominant = prepState.dominantAction;
  const progression = prepState.syllabusProgression;

  // Authentic Readiness Score derived from 5 deterministic criteria
  const passedCriteriaCount = [
    readiness.criteria.syllabusCoveragePassed,
    readiness.criteria.practiceVolumePassed,
    readiness.criteria.revisionStablePassed,
    readiness.criteria.highPriorityTrapsCleared,
    readiness.criteria.mockAssessmentPassed,
  ].filter(Boolean).length;
  const readinessPercentage = Math.round((passedCriteriaCount / 5) * 100);
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (readinessPercentage / 100) * circumference;

  // Selected Category Information
  const selectedCategory =
    RESERVATION_CATEGORIES.find((c) => c.code === selectedCategoryCode) || RESERVATION_CATEGORIES[1];

  // User Projected Score Calculation
  const syllabusBonus = Math.round(
    (progression.completedConceptsCount / Math.max(1, progression.totalConceptsAcrossSyllabus)) * 35
  );
  const criteriaBonus = Math.round((passedCriteriaCount / 5) * 25);
  const trapPenalty = Math.min(10, Math.round((prepState.supportingState.needsAttentionCount || 0) * 1.5));
  const userProjectedQuestions = Math.min(
    195,
    Math.max(110, 120 + syllabusBonus + criteriaBonus - trapPenalty + 8)
  );
  const userProjectedMarks = (userProjectedQuestions * 1.5).toFixed(1);
  const cutoffDiff = userProjectedQuestions - selectedCategory.cutoffQuestions;

  // Cutoff Clearance Band
  const clearanceStatus =
    cutoffDiff >= 4 ? 'SAFE' : cutoffDiff >= -3 ? 'COMPETITIVE' : 'DEFICIT';

  // Calculate dynamic syllabus progress per unit taking into account completed topics
  const unitsWithDynamicProgress = React.useMemo(() => {
    return CANONICAL_10_UNITS.map((unit) => {
      let dynamicPct = unit.baseProgressPct;
      if (completedTopicsList.includes(unit.topicId)) {
        dynamicPct = Math.min(100, dynamicPct + 25);
      }
      return {
        ...unit,
        computedProgress: dynamicPct,
      };
    });
  }, [completedTopicsList]);

  const filteredUnits =
    activeUnitFilter === 'HIGH_YIELD'
      ? unitsWithDynamicProgress.filter((u) => u.isHighYield)
      : unitsWithDynamicProgress;

  const handleContinuePreparation = () => {
    arcadeAudio.play('buttonPress');
    if (dominant.actionType === 'FIX_MISTAKE') {
      if (openAiTeacher) {
        openAiTeacher({
          entryPoint: 'GLOBAL_ACTION',
          topicId: dominant.target.topicId,
          topicTitle: isTamil ? dominant.titleTa : dominant.titleEn,
          conceptId: dominant.target.conceptId || dominant.titleEn,
          conceptTitle: isTamil ? dominant.titleTa : dominant.titleEn,
          mistakeCategory: 'CONCEPT_GAP',
          language: isTamil ? 'ta' : 'en',
        });
        return;
      }
      startPracticeSession({
        mode: 'MISTAKE_PRACTICE',
        topicId: dominant.target.topicId,
        titleEn: dominant.titleEn,
        titleTa: dominant.titleTa,
        questionCount: 5,
      });
    } else if (dominant.actionType === 'REVISION') {
      startPracticeSession({
        mode: 'REVISION_PRACTICE',
        topicId: dominant.target.topicId,
        titleEn: dominant.titleEn,
        titleTa: dominant.titleTa,
        questionCount: 5,
      });
    } else if (dominant.actionType === 'PRACTICE' || dominant.actionType === 'PYQ') {
      startPracticeSession({
        mode: 'TOPIC_PRACTICE',
        topicId: dominant.target.topicId,
        titleEn: dominant.titleEn,
        titleTa: dominant.titleTa,
        questionCount: 5,
      });
    } else {
      startLearningSession(dominant.target.topicId || 'fundamental-rights');
    }
  };

  const handleUnitDrill = (unit: SyllabusUnitData) => {
    arcadeAudio.play('buttonPress');
    startPracticeSession({
      mode: 'TOPIC_PRACTICE',
      topicId: unit.topicId,
      unitId: `unit_${unit.unitNumber}`,
      titleEn: unit.titleEn,
      titleTa: unit.titleTa,
      questionCount: 10,
    });
  };

  const handleQuickRecall = (item: SpacedQueueItem) => {
    arcadeAudio.play('buttonPress');
    startPracticeSession({
      mode: 'REVISION_PRACTICE',
      topicId: item.topicId,
      titleEn: item.titleEn,
      titleTa: item.titleTa,
      questionCount: 5,
    });
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] pb-28 pt-6 px-3.5 sm:px-6 max-w-6xl mx-auto w-full box-border page-enter-motion matiks-grid-bg relative overflow-x-hidden">
      {/* 1. Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 w-full min-w-0">
        <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
          <button
            onClick={() => {
              arcadeAudio.play('click');
              goBack ? goBack() : setScreen('home');
            }}
            className="btn-3d-dark w-10 h-10 flex items-center justify-center text-gray-300 hover:text-white flex-shrink-0 mt-0.5 sm:mt-0"
            aria-label="Back"
            title="Back"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="codedex-pill bg-[#8FDCE7] text-black font-black uppercase text-[10px] tracking-widest flex items-center gap-1.5 w-fit">
                ⚡ ASPIRE1 READINESS ENGINE
              </span>
              <span className="codedex-pill bg-[var(--accent-gold)]/20 text-[var(--accent-gold)] border border-[var(--accent-gold)]/40 font-mono text-[10px] font-bold">
                STAGE 13
              </span>
            </div>
            <h1 className="font-headline text-lg sm:text-2xl lg:text-3xl font-black tracking-tight text-white mt-1 leading-tight break-words">
              {isTamil ? 'தேர்வு தயார்நிலை & பாடத்திட்ட கட்டளை மையம்' : 'Exam Readiness & Syllabus Command Center'}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openStateMerit();
            }}
            className="codedex-btn bg-[#065F46] hover:bg-[#044E3A] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="Statewide Community Merit Rank & 69% Reservation Predictor"
          >
            <BarChart3 size={14} />
            <span>{isTamil ? 'மாநிலத் தரவரிசை (69%)' : 'State Merit (69%)'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openThirukkuralVault();
            }}
            className="codedex-btn bg-[#78350F] hover:bg-[#632C0D] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="Unit 8 Thirukkural Rhythmic Voice Vault"
          >
            <BookOpen size={14} />
            <span>{isTamil ? 'திருக்குறள்' : 'Thirukkural'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openMockHallTicket();
            }}
            className="codedex-btn bg-[#982B1C] hover:bg-[#802417] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="Download Official TNPSC Mock Hall Ticket"
          >
            <FileText size={14} />
            <span>{isTamil ? 'அனுமதிச் சீட்டு' : 'Hall Ticket'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openPrintableOmr();
            }}
            className="codedex-btn bg-[#9D7528] hover:bg-[#856320] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="Print 200-Question Official OMR Practice Sheet"
          >
            <FileCheck2 size={14} />
            <span>{isTamil ? 'OMR விடைத்தாள்' : '200-Q OMR'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openMainsStudio();
            }}
            className="codedex-btn bg-[#BE185D] hover:bg-[#9D174D] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="TNPSC Mains Descriptive Answer Studio & Rubric Evaluator"
          >
            <PenTool size={14} />
            <span>{isTamil ? 'முதன்மைத் தேர்வு' : 'Mains Studio'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openSamacheerMapping();
            }}
            className="codedex-btn bg-[#4338CA] hover:bg-[#3730A3] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="Samacheer Kalvi Classes 6-12 Textbook Mapping"
          >
            <Library size={14} />
            <span>{isTamil ? 'சமச்சீர் (6-12)' : 'Samacheer'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openInterviewBoard();
            }}
            className="codedex-btn bg-[#B45309] hover:bg-[#92400E] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="TNPSC Oral Interview & Personality Test Board Room"
          >
            <MessageSquare size={14} />
            <span>{isTamil ? 'நேர்முகத் தேர்வு' : 'Oral Interview'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openCurrentAffairs();
            }}
            className="codedex-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="Daily Bilingual Current Affairs & TNeGA Gazette Capsule"
          >
            <Newspaper size={14} />
            <span>{isTamil ? 'நடப்பு நிகழ்வுகள்' : 'Daily Gazette'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openOfflineVault();
            }}
            className="codedex-btn bg-[#0D9488] hover:bg-[#0F766E] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="Rural Low-Bandwidth & Offline Data Vault"
          >
            <HardDrive size={14} />
            <span>{isTamil ? 'ஆஃப்லைன் கருவூலம்' : 'Offline Vault'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openKnowledgeGraph();
            }}
            className="codedex-btn bg-[#4F46E5] hover:bg-[#4338CA] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="Intelligent Syllabus Knowledge Graph & Bottleneck Diagnostic"
          >
            <Share2 size={14} />
            <span>{isTamil ? 'அறிவு வரைபடம்' : 'Knowledge Graph'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openMockArena();
            }}
            className="codedex-btn bg-[#D97706] hover:bg-[#B45309] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="TNPSC State Grand Mock Arena & 30-Day Rank Booster Protocol"
          >
            <Award size={14} />
            <span>{isTamil ? 'மாதிரி அரங்கம்' : 'Mock Arena'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openPeerCohort();
            }}
            className="codedex-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="District Study Circles & Mains Peer Review Exchange"
          >
            <Users size={14} />
            <span>{isTamil ? 'கூட்டுப் படிப்பு' : 'Peer Circles'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openTamilEligibility();
            }}
            className="codedex-btn bg-[#DC2626] hover:bg-[#B91C1C] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="Compulsory Tamil Eligibility Test (G.O. 133 / 40% Gatekeeper)"
          >
            <BookOpen size={14} />
            <span>{isTamil ? 'கட்டாயத் தமிழ்' : 'Tamil Paper I'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openCutoffPredictor();
            }}
            className="codedex-btn bg-[#0284C7] hover:bg-[#0369A1] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="Statewide Cutoff Forecaster & Multi-Shift Normalizer"
          >
            <BarChart3 size={14} />
            <span>{isTamil ? 'கட்-ஆஃப் கணிப்பொறி' : 'Cutoff Forecaster'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openPyqTrendModal();
            }}
            className="codedex-btn bg-[#D97706] hover:bg-[#B45309] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="12-Year PYQ Forensic Trend Engine & Recurrence Heatmap"
          >
            <Flame size={14} />
            <span>{isTamil ? '12-ஆண்டு PYQ வரைபடம்' : '12-Yr PYQ Heatmap'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              openSpacedRepetition();
            }}
            className="codedex-btn bg-[#6366F1] hover:bg-[#4F46E5] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
            title="Adaptive Spaced Repetition (SRS) Leitner 5-Box Engine"
          >
            <Brain size={14} />
            <span>{isTamil ? 'இடைவெளி மீள்பார்வை' : 'SRS Revision'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setScreen('exam-calendar');
            }}
            className="codedex-btn codedex-btn-dark px-3 py-1.5 text-xs text-[#FFC759] font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
          >
            <Calendar size={14} />
            <span>{isTamil ? 'அட்டவணை' : 'Timetable'}</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setScreen('mock-hub');
            }}
            className="codedex-btn codedex-btn-gold px-3.5 py-1.5 text-xs font-headline font-black flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
          >
            <Award size={14} />
            <span>{isTamil ? 'முழு மாதிரித் தேர்வு' : 'Exam Hall Simulation'}</span>
          </button>
        </div>
      </div>

      {/* 2-Column Responsive Executive Workspace */}
      <div className="desktop-workspace-grid w-full min-w-0">
        {/* =========================================================================
            LEFT COLUMN: Exam Countdown, Readiness Gauge, Cut-off Predictor, Runway
            ========================================================================= */}
        <div className="space-y-5 min-w-0 w-full">
          {/* Target Exam Header Card with Odometer Countdown */}
          <div className="codedex-card-raised rounded-2xl p-5 relative overflow-hidden w-full min-w-0">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-gold)]/5 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-start justify-between gap-3 relative z-10">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="codedex-pill bg-[#FFC759] text-black text-[10px] sm:text-[11px] font-black border-2 border-black">
                    TNPSC Combined Civil Services
                  </span>
                  <span className="codedex-pill bg-[#8FDCE7] text-black text-[10px] font-bold">
                    Group II / IIA & Group IV
                  </span>
                </div>
                <h2 className="font-headline text-base sm:text-lg font-black text-white">
                  {isTamil ? 'குரூப் II / IIA முதன்மை இலக்கு' : 'Group II / IIA Primary Target'}
                </h2>
                <div className="text-xs text-slate-300 mt-1 flex items-center gap-3 flex-wrap">
                  <span className="font-medium text-slate-300">
                    {isTamil ? `இலக்கு ஆண்டு: ${targetYear}` : `Target Year: ${targetYear}`}
                  </span>
                  {prepState.verifiedOfficialExamDate && (
                    <span className="flex items-center gap-1 text-[#FFC759] font-bold">
                      <Calendar size={13} />
                      {isTamil ? `தேர்வு: ${prepState.verifiedOfficialExamDate}` : `Exam: ${prepState.verifiedOfficialExamDate}`}
                    </span>
                  )}
                </div>
              </div>

              {/* Odometer Countdown */}
              {prepState.examDateStatus === 'OFFICIAL' && prepState.daysRemainingToOfficialExam !== null ? (
                <div className="text-center bg-[#060913] border-2 border-black shadow-[3px_3px_0px_#000] rounded-xl px-3 sm:px-4 py-2.5 min-w-[80px] sm:min-w-[95px] flex-shrink-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-2xl sm:text-3xl font-black text-[#FFC759] block leading-none tracking-tight">
                    {prepState.daysRemainingToOfficialExam}
                  </span>
                  <span className="font-label text-[9px] text-[#FFC759] uppercase font-black tracking-widest mt-1 block">
                    {isTamil ? 'நாட்கள்' : 'DAYS LEFT'}
                  </span>
                </div>
              ) : (
                <div className="text-center bg-[#060913] border-2 border-black shadow-[3px_3px_0px_#000] rounded-xl px-3 py-2 min-w-[75px] sm:min-w-[85px] flex-shrink-0">
                  <span className="font-mono text-xl sm:text-2xl font-black text-[#FFC759] block leading-none">
                    {Math.max(0, Math.ceil((new Date('2027-01-10T09:30:00+05:30').getTime() - Date.now()) / 86_400_000))}
                  </span>
                  <span className="font-label text-[8px] text-[#FFC759] uppercase font-black tracking-wider mt-0.5 block">
                    {isTamil ? 'நாட்கள் (ஜன 10)' : 'DAYS (JAN 10)'}
                  </span>
                </div>
              )}
            </div>

            {/* Quick Action Government Hall Ticket Strip */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2.5 flex-wrap">
              <span className="text-[11px] font-bold text-gray-300 flex items-center gap-1">
                <ShieldCheck size={14} className="text-emerald-400" />
                {isTamil ? 'அதிகாரப்பூர்வ ஆவணங்கள்:' : 'Official Commission Docs:'}
              </span>
              <button
                type="button"
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  openMockHallTicket();
                }}
                className="codedex-btn bg-[#982B1C]/30 hover:bg-[#982B1C]/50 border border-[#982B1C] text-[#FF9E9E] text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer"
              >
                <FileText size={12} />
                <span>{isTamil ? 'தேர்வுக்கூட அனுமதிச் சீட்டு' : 'Mock Hall Ticket (PDF)'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  openPrintableOmr();
                }}
                className="codedex-btn bg-[#9D7528]/30 hover:bg-[#9D7528]/50 border border-[#9D7528] text-amber-200 text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer"
              >
                <FileCheck2 size={12} />
                <span>{isTamil ? '200 வினா OMR விடைத்தாள்' : 'Printable 200-Q OMR'}</span>
              </button>
            </div>
          </div>

          {/* Evidence-Based Readiness State with Athletic Radial Meter */}
          <div className="codedex-card-raised rounded-2xl p-5 w-full min-w-0">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <span className="font-label text-[11px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                <Target size={14} className="text-[var(--accent-gold)]" />
                {isTamil ? 'தயாரிப்பு தகுதி நிலை' : 'PREPARATION QUALIFICATION STATUS'}
              </span>
              <span className="codedex-pill bg-[#3BCA6D] text-black text-[11px] font-black">
                {isTamil ? readiness.readinessLabelTa : readiness.readinessLabelEn}
              </span>
            </div>

            {/* Athletic Radial Scoreboard & Summary */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 mb-5 p-4 rounded-xl bg-[#0B101E] border-2 border-black shadow-[3px_3px_0px_#000] w-full min-w-0">
              <div
                className="relative flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0"
                style={{ width: '96px', height: '96px', minWidth: '96px', minHeight: '96px' }}
              >
                <svg
                  width="96"
                  height="96"
                  viewBox="0 0 88 88"
                  className="transform -rotate-90"
                  style={{ width: '96px', height: '96px', display: 'block' }}
                >
                  <circle
                    cx="44"
                    cy="44"
                    r={radius}
                    stroke="rgba(255, 255, 255, 0.08)"
                    strokeWidth="7"
                    fill="none"
                  />
                  <circle
                    cx="44"
                    cy="44"
                    r={radius}
                    stroke="#D6A84F"
                    strokeWidth="7"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                    style={{ filter: 'drop-shadow(0 0 6px rgba(214, 168, 79, 0.6))' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="font-mono text-xl font-black text-white leading-none">
                    {readinessPercentage}%
                  </span>
                  <span className="text-[9px] font-black tracking-wider text-[var(--accent-gold)] uppercase mt-0.5">
                    READY
                  </span>
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left min-w-0">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5 flex-wrap">
                  <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--accent-gold)]/20 text-[var(--accent-gold)] border border-[var(--accent-gold)]/40">
                    {isTamil ? readiness.readinessLabelTa : readiness.readinessLabelEn}
                  </span>
                  <span className="font-mono text-[10px] text-gray-300 font-bold bg-[#141B2D] px-2 py-0.5 rounded border border-white/10">
                    {passedCriteriaCount}/5 Criteria Cleared
                  </span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed font-medium">
                  {isTamil ? readiness.whereYouAre.ta : readiness.whereYouAre.en}
                </p>
              </div>
            </div>

            {/* 5 Deterministic Verification Criteria Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-3 border-t-2 border-black/30">
              <div className="codedex-card bg-[#12162A] rounded-xl p-3 border-2 border-black flex flex-col justify-between text-left min-w-0">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <CheckCircle2
                    size={14}
                    className={readiness.criteria.syllabusCoveragePassed ? 'text-[#3BCA6D]' : 'text-zinc-500'}
                  />
                  <span className="font-headline text-[11px] font-black uppercase text-white tracking-wide truncate">
                    {isTamil ? 'பாடத்திட்டம்' : 'Syllabus'}
                  </span>
                </div>
                <span className="font-mono text-[10px] sm:text-[11px] text-gray-300 font-semibold block truncate">
                  {progression.completedConceptsCount} of {progression.totalConceptsAcrossSyllabus} concepts
                </span>
              </div>

              <div className="codedex-card bg-[#12162A] rounded-xl p-3 border-2 border-black flex flex-col justify-between text-left min-w-0">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <CheckCircle2
                    size={14}
                    className={readiness.criteria.practiceVolumePassed ? 'text-[#3BCA6D]' : 'text-zinc-500'}
                  />
                  <span className="font-headline text-[11px] font-black uppercase text-white tracking-wide truncate">
                    {isTamil ? 'வினா பயிற்சி' : 'Practice'}
                  </span>
                </div>
                <span className="font-mono text-[10px] sm:text-[11px] text-gray-300 font-semibold block truncate">
                  {readiness.criteria.practiceVolumePassed ? 'Verified Depth' : 'Building Depth'}
                </span>
              </div>

              <div className="codedex-card bg-[#12162A] rounded-xl p-3 border-2 border-black flex flex-col justify-between text-left min-w-0">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <CheckCircle2
                    size={14}
                    className={readiness.criteria.revisionStablePassed ? 'text-[#3BCA6D]' : 'text-zinc-500'}
                  />
                  <span className="font-headline text-[11px] font-black uppercase text-white tracking-wide truncate">
                    {isTamil ? 'மீளாய்வு' : 'Revision'}
                  </span>
                </div>
                <span className="font-mono text-[10px] sm:text-[11px] text-gray-300 font-semibold block truncate">
                  {prepState.supportingState.revisionDueCount === 0
                    ? 'All Up to Date'
                    : `${prepState.supportingState.revisionDueCount} Due`}
                </span>
              </div>

              <div className="codedex-card bg-[#12162A] rounded-xl p-3 border-2 border-black flex flex-col justify-between text-left min-w-0">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <CheckCircle2
                    size={14}
                    className={readiness.criteria.highPriorityTrapsCleared ? 'text-[#3BCA6D]' : 'text-zinc-500'}
                  />
                  <span className="font-headline text-[11px] font-black uppercase text-white tracking-wide truncate">
                    {isTamil ? 'தவறு தீர்வு' : 'Traps Fixed'}
                  </span>
                </div>
                <span className="font-mono text-[10px] sm:text-[11px] text-gray-300 font-semibold block truncate">
                  {readiness.criteria.highPriorityTrapsCleared
                    ? 'Traps Cleared'
                    : `${prepState.supportingState.needsAttentionCount} Traps`}
                </span>
              </div>

              <div className="codedex-card bg-[#12162A] rounded-xl p-3 border-2 border-black flex flex-col justify-between text-left col-span-2 sm:col-span-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <CheckCircle2
                    size={14}
                    className={readiness.criteria.mockAssessmentPassed ? 'text-[#3BCA6D]' : 'text-zinc-500'}
                  />
                  <span className="font-headline text-[11px] font-black uppercase text-white tracking-wide truncate">
                    {isTamil ? 'மாதிரித் தேர்வு' : 'Mocks'}
                  </span>
                </div>
                <span className="font-mono text-[10px] sm:text-[11px] text-gray-300 font-semibold block truncate">
                  {readiness.criteria.mockAssessmentPassed ? 'Passed' : 'Pending Milestone'}
                </span>
              </div>
            </div>
          </div>

          {/* =====================================================================
              RESERVATION CATEGORY CUT-OFF PREDICTOR (EXCLUSIVE FEATURE)
              ===================================================================== */}
          <div className="codedex-card-raised rounded-2xl p-5 border-2 border-[#D6A84F]/40 relative overflow-hidden w-full min-w-0">
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFC759] animate-pulse" />
                <h3 className="font-headline text-sm font-black uppercase text-[#FFC759] tracking-wider">
                  {isTamil ? 'இடஒதுக்கீடு கட்-ஆஃப் முன்கணிப்பான்' : 'RESERVATION CUT-OFF PREDICTOR'}
                </h3>
              </div>
              <span className="codedex-pill bg-[#0F1322] text-[#8FDCE7] border border-cyan-500/30 text-[10px] font-mono font-bold">
                TNPSC 2024 BENCHMARK
              </span>
            </div>

            <p className="text-xs text-gray-300 mb-4 leading-relaxed">
              {isTamil
                ? 'உங்கள் தற்போதைய தயாரிப்பு நிலை அடிப்படையில் தேர்வு கட்-ஆஃப் தகுதியைக் கணிக்க உங்கள் சமூகப் பிரிவைத் தேர்ந்தெடுக்கவும்:'
                : 'Benchmark your current preparation against official historical commission cut-offs for your reservation category:'}
            </p>

            {/* Category Pills Selector */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {RESERVATION_CATEGORIES.map((cat) => {
                const isSelected = selectedCategoryCode === cat.code;
                return (
                  <button
                    key={cat.code}
                    onClick={() => {
                      arcadeAudio.play('click');
                      setSelectedCategoryCode(cat.code);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-headline font-black transition-all border-2 ${
                      isSelected
                        ? 'bg-[#FFC759] text-black border-black shadow-[2px_2px_0px_#000]'
                        : 'bg-[#151A30] text-gray-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <span>{cat.code}</span>
                    <span className="text-[10px] opacity-75 ml-1">({cat.quotaPct})</span>
                  </button>
                );
              })}
            </div>

            {/* Cut-off Scoreboard Comparison */}
            <div className="bg-[#090C16] border-2 border-black rounded-xl p-4 mb-4 shadow-[3px_3px_0px_#000] w-full min-w-0">
              <div className="grid grid-cols-2 gap-3 pb-3 border-b border-white/10">
                <div className="min-w-0">
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-0.5 truncate">
                    {isTamil ? 'உங்கள் உத்தேச மதிப்பெண்' : 'YOUR PROJECTED SCORE'}
                  </span>
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="font-mono text-2xl font-black text-white">
                      {userProjectedQuestions}
                    </span>
                    <span className="text-xs text-gray-400 font-bold">/ 200 Qs</span>
                  </div>
                  <span className="text-[11px] font-mono text-[var(--accent-gold)] font-bold block truncate">
                    {userProjectedMarks} / 300 Marks
                  </span>
                </div>

                <div className="text-right min-w-0">
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-0.5 truncate">
                    {isTamil ? `${selectedCategory.code} கட்-ஆஃப் இலக்கு` : `${selectedCategory.code} CUT-OFF TARGET`}
                  </span>
                  <div className="flex items-baseline justify-end gap-1.5 flex-wrap">
                    <span className="font-mono text-2xl font-black text-[#FFC759]">
                      {selectedCategory.cutoffQuestions}
                    </span>
                    <span className="text-xs text-gray-400 font-bold">/ 200 Qs</span>
                  </div>
                  <span className="text-[11px] font-mono text-gray-300 font-bold block truncate">
                    {selectedCategory.cutoffMarks} Marks Target
                  </span>
                </div>
              </div>

              {/* Clearance Probability Meter */}
              <div className="pt-3">
                <div className="flex items-center justify-between text-xs mb-1.5 flex-wrap gap-1">
                  <span className="font-bold text-gray-300">
                    {isTamil ? 'தேர்ச்சி நிகழ்தகவு நிலை:' : 'Clearance Probability:'}
                  </span>
                  <span
                    className={`font-headline text-[11px] font-black px-2 py-0.5 rounded border ${
                      clearanceStatus === 'SAFE'
                        ? 'bg-[#3BCA6D]/20 text-[#3BCA6D] border-[#3BCA6D]/50'
                        : clearanceStatus === 'COMPETITIVE'
                        ? 'bg-[#FFC759]/20 text-[#FFC759] border-[#FFC759]/50'
                        : 'bg-[#FF6B6B]/20 text-[#FF6B6B] border-[#FF6B6B]/50'
                    }`}
                  >
                    {clearanceStatus === 'SAFE'
                      ? isTamil
                        ? 'பாதுகாப்பான தேர்ச்சி மண்டலம்'
                        : 'HIGH PROBABILITY (SAFE ZONE)'
                      : clearanceStatus === 'COMPETITIVE'
                      ? isTamil
                        ? 'போட்டி விளிம்பு நிலை'
                        : 'COMPETITIVE MARGIN (THRESHOLD)'
                      : isTamil
                        ? 'முன்னேற்ற இடைவெளி தேவை'
                        : 'DEFICIT SPRINT REQUIRED'}
                  </span>
                </div>

                {/* Progress bar visual */}
                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden relative">
                  <div
                    className={`h-full transition-all duration-700 ${
                      clearanceStatus === 'SAFE'
                        ? 'bg-[#3BCA6D]'
                        : clearanceStatus === 'COMPETITIVE'
                        ? 'bg-[#FFC759]'
                        : 'bg-[#FF6B6B]'
                    }`}
                    style={{
                      width: `${Math.min(100, Math.round((userProjectedQuestions / 200) * 100))}%`,
                    }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-gray-400 mt-1">
                  <span>Delta: {cutoffDiff >= 0 ? `+${cutoffDiff} Qs Margin` : `${cutoffDiff} Qs Deficit`}</span>
                  <span>Quota: {selectedCategory.quotaPct} of State Merit</span>
                </div>
              </div>
            </div>

            {/* Strategic Advice Card */}
            <div className="bg-[#12162B] p-3 rounded-xl border border-white/10 flex items-start gap-2.5">
              <Sparkles size={16} className="text-[#FFC759] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-gray-300 leading-relaxed font-medium">
                {isTamil ? selectedCategory.strategyTa : selectedCategory.strategyEn}
              </p>
            </div>
          </div>

          {/* Preparation Runway Milestones */}
          <div className="codedex-card-raised p-5 space-y-4 w-full min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-xs font-black uppercase tracking-wider text-[#FFC759] flex items-center gap-2">
                <Layers size={14} />
                <span>{isTamil ? 'படிப்பு காலவரிசை' : 'PREPARATION TIMELINE RUNWAY'}</span>
              </h3>
              <span className="codedex-pill bg-[#151C33] text-[#8FDCE7] text-[10px] font-mono font-black">
                MILESTONES
              </span>
            </div>

            <div className="space-y-4 relative pl-5 border-l-2 border-black/60 ml-2">
              {readiness.timeline.map((step) => {
                const isDone = step.status === 'DONE';
                const isCurrent = step.status === 'CURRENT';
                const isNext = step.status === 'NEXT';

                return (
                  <div key={step.stepId} className="relative">
                    <div
                      className={`absolute -left-[27px] top-1 w-4 h-4 rounded-full border-2 border-black transition-all ${
                        isDone
                          ? 'bg-[#3BCA6D] shadow-[0_0_10px_rgba(59,202,109,0.7)]'
                          : isCurrent
                          ? 'bg-[#FFC759] ring-4 ring-[#FFC759]/30 shadow-[0_0_12px_rgba(255,199,89,0.8)]'
                          : isNext
                          ? 'bg-[#151C33] border-white/40'
                          : 'bg-[#0B101E] border-white/20'
                      }`}
                    />

                    <div className="flex items-baseline justify-between">
                      <span
                        className={`font-headline text-xs font-black ${
                          isCurrent ? 'text-[#FFC759]' : isDone ? 'text-white' : 'text-gray-400'
                        }`}
                      >
                        {isTamil ? step.labelTa : step.labelEn}
                      </span>
                      <span
                        className={`font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000] ${
                          isCurrent
                            ? 'bg-[#FFC759] text-black'
                            : isDone
                            ? 'bg-[#3BCA6D]/20 text-[#3BCA6D]'
                            : 'bg-[#141B2D] text-gray-400'
                        }`}
                      >
                        {step.status}
                      </span>
                    </div>

                    {step.subLabelEn && (
                      <p className="text-[11px] text-gray-300 mt-0.5 font-medium">
                        {isTamil ? step.subLabelTa : step.subLabelEn}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================================================================
            RIGHT COLUMN: 10-Unit Syllabus Heatmap & Ebbinghaus Revision Queue
            ========================================================================= */}
        <div className="space-y-5 min-w-0 w-full">
          {/* =====================================================================
              10-UNIT CANONICAL TNPSC PRELIMS SYLLABUS HEATMAP
              ===================================================================== */}
          <div className="codedex-card-raised rounded-2xl p-5 w-full min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <BarChart3 size={16} className="text-[#8FDCE7]" />
                  <h3 className="font-headline text-sm font-black uppercase text-white tracking-wider">
                    {isTamil ? 'அனைத்து 10 அலகுகள் பாடத்திட்ட மேலோட்டம்' : '10-UNIT SYLLABUS MASTERY HEATMAP'}
                  </h3>
                </div>
                <p className="text-[11px] text-gray-400 mt-0.5 font-medium">
                  {isTamil
                    ? '200 வினாக்கள் / 300 மதிப்பெண்கள் விநியோகம் & அலகு அளவிலான தயாரிப்பு நிலை'
                    : 'Official 200 Questions / 300 Marks Weightage Distribution & Concept Mastery'}
                </p>
              </div>

              {/* Filter: All vs High-Yield */}
              <div className="flex items-center gap-1 bg-[#0D1120] p-1 rounded-lg border border-white/10 self-start sm:self-auto">
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    setActiveUnitFilter('ALL');
                  }}
                  className={`px-2.5 py-1 text-[11px] font-headline font-black rounded ${
                    activeUnitFilter === 'ALL'
                      ? 'bg-[#8FDCE7] text-black shadow-[1px_1px_0px_#000]'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {isTamil ? 'அனைத்தும் (10)' : 'All 10 Units'}
                </button>
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    setActiveUnitFilter('HIGH_YIELD');
                  }}
                  className={`px-2.5 py-1 text-[11px] font-headline font-black rounded flex items-center gap-1 ${
                    activeUnitFilter === 'HIGH_YIELD'
                      ? 'bg-[#FFC759] text-black shadow-[1px_1px_0px_#000]'
                      : 'text-amber-400 hover:text-amber-300'
                  }`}
                >
                  <Flame size={12} />
                  <span>{isTamil ? 'முக்கிய தூண்கள் (3)' : 'High-Yield (3)'}</span>
                </button>
              </div>
            </div>

            {/* Syllabus Unit Cards Grid */}
            <div className="space-y-3 w-full min-w-0">
              {filteredUnits.map((unit) => {
                return (
                  <div
                    key={unit.unitNumber}
                    className={`codedex-card p-4 rounded-xl border-2 transition-all w-full min-w-0 ${
                      unit.isHighYield
                        ? 'border-[#D6A84F]/40 bg-[#14182E]'
                        : 'border-white/5 bg-[#0F1322]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <span
                          className={`w-7 h-7 rounded-lg font-mono text-xs font-black flex items-center justify-center flex-shrink-0 border ${
                            unit.isHighYield
                              ? 'bg-[#FFC759] text-black border-black shadow-[1px_1px_0px_#000]'
                              : 'bg-slate-800 text-gray-300 border-white/10'
                          }`}
                        >
                          U{unit.unitNumber}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-headline text-xs font-black text-white">
                              {isTamil ? unit.titleTa : unit.titleEn}
                            </h4>
                            {unit.isHighYield && (
                              <span className="codedex-pill bg-[#FFC759]/20 text-[#FFC759] border border-[#FFC759]/40 text-[9px] font-black uppercase flex items-center gap-1">
                                <Flame size={10} />
                                {isTamil ? 'அதிக மதிப்பெண்' : 'HIGH YIELD'}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-1 flex-wrap">
                            <span className="font-mono text-slate-300 font-bold">
                              {unit.questionWeightage} Qs • {unit.marksWeightage} Marks
                            </span>
                            <span className="text-gray-400 line-clamp-1 block text-[10px] max-w-full">
                              • {(isTamil ? unit.keyConceptsTa : unit.keyConceptsEn).slice(0, 2).join(', ')}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 1-Click Drill Trigger Button */}
                      <button
                        onClick={() => handleUnitDrill(unit)}
                        className="codedex-btn codedex-btn-dark px-3 py-1.5 text-xs font-headline font-bold text-[#FFC759] flex items-center gap-1.5 flex-shrink-0 shadow-[2px_2px_0px_#000] rounded-lg"
                        title={`Practice ${unit.titleEn}`}
                      >
                        <Play size={11} className="fill-current" />
                        <span>{isTamil ? 'பயிற்சி' : 'Drill'}</span>
                      </button>
                    </div>

                    {/* Progress Bar & Metric */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-slate-800/80 h-2 rounded-full overflow-hidden border border-white/5">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            unit.computedProgress >= 75
                              ? 'bg-[#3BCA6D]'
                              : unit.computedProgress >= 50
                              ? 'bg-[#FFC759]'
                              : 'bg-cyan-400'
                          }`}
                          style={{ width: `${unit.computedProgress}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs font-black text-gray-300 min-w-[36px] text-right">
                        {unit.computedProgress}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* =====================================================================
              EBBINGHAUS SPACED REPETITION ACTIVE REVISION QUEUE
              ===================================================================== */}
          <div className="codedex-card-raised rounded-2xl p-5 border-2 border-cyan-500/30 w-full min-w-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Brain size={16} className="text-[#8FDCE7]" />
                <h3 className="font-headline text-sm font-black uppercase text-white tracking-wider">
                  {isTamil ? 'எப்பிங்ஹாஸ் நினைவாற்றல் மீளாய்வு வரிசை' : 'EBBINGHAUS ACTIVE REVISION QUEUE'}
                </h3>
              </div>
              <span className="codedex-pill bg-cyan-950 text-[#8FDCE7] border border-cyan-500/40 text-[10px] font-mono font-bold">
                SPACED RECALL
              </span>
            </div>

            <p className="text-xs text-gray-300 mb-4 leading-relaxed font-medium">
              {isTamil
                ? 'எப்பிங்ஹாஸ் மறதி வளைவு முறைப்படி குறிப்பிட்ட இடைவெளிகளில் (நாள் 1, 3, 7, 21) மீளாய்வு செய்து நிரந்தர நினைவாற்றலாக நிலைப்படுத்துங்கள்:'
                : 'Consolidate vulnerable memory traces at canonical retention intervals (Day 1, 3, 7, 21) to prevent memory decay on exam day:'}
            </p>

            {/* Revision Items Queue */}
            <div className="space-y-2.5 mb-4 w-full min-w-0">
              {EBBINGHAUS_QUEUE_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#0D101D] p-3 rounded-xl border border-white/10 flex items-center justify-between gap-3 w-full min-w-0"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="codedex-pill bg-slate-800 text-gray-300 text-[9px] font-mono font-bold">
                        {item.unitCode}
                      </span>
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                          item.decayState === 'DUE_NOW'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                        }`}
                      >
                        {isTamil ? item.intervalLabelTa : item.intervalLabelEn}
                      </span>
                    </div>
                    <h5 className="font-headline text-xs font-bold text-white block truncate">
                      {isTamil ? item.titleTa : item.titleEn}
                    </h5>
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-1">
                      <span>Retention:</span>
                      <div className="w-16 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            item.retentionPct >= 75
                              ? 'bg-[#3BCA6D]'
                              : item.retentionPct >= 50
                              ? 'bg-[#FFC759]'
                              : 'bg-rose-400'
                          }`}
                          style={{ width: `${item.retentionPct}%` }}
                        />
                      </div>
                      <span className="font-mono font-bold text-gray-300">{item.retentionPct}%</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleQuickRecall(item)}
                    className="codedex-btn codedex-btn-cyan px-2.5 py-1 text-[11px] font-headline font-bold flex items-center gap-1 flex-shrink-0 shadow-[2px_2px_0px_#000]"
                  >
                    <RotateCcw size={11} />
                    <span>{isTamil ? 'நினைவுகூர்க' : 'Recall'}</span>
                  </button>
                </div>
              ))}
            </div>

            {/* Quick 5-Min Sprint CTA */}
            <button
              onClick={() => {
                arcadeAudio.play('buttonPress');
                startPracticeSession({
                  mode: 'REVISION_PRACTICE',
                  topicId: 'fundamental-rights',
                  titleEn: '5-Minute Rapid Memory Recall Sprint',
                  titleTa: '5-நிமிட தீவிர நினைவாற்றல் மீளாய்வு',
                  questionCount: 5,
                });
              }}
              className="codedex-btn codedex-btn-gold w-full py-2.5 text-xs font-headline font-black flex items-center justify-center gap-2 shadow-[3px_3px_0px_#000]"
            >
              <Zap size={14} className="fill-current" />
              <span>{isTamil ? '5-நிமிட வேக நினைவாற்றல் பயிற்சித் தொடங்கு' : 'Launch 5-Min Memory Recall Sprint'}</span>
            </button>
          </div>

          {/* Diagnostic What Is Done & Needs Attention Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full min-w-0">
            {/* What Is Done */}
            <div className="codedex-card p-4 space-y-2 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-headline text-[11px] uppercase font-black text-[#3BCA6D] tracking-wider block">
                  ✓ {isTamil ? 'நிறைவுற்றவை' : 'WHAT IS DONE'}
                </span>
                <span className="font-mono text-[10px] text-gray-400 font-bold">
                  {readiness.whatIsDone.en.length} Verified
                </span>
              </div>
              <ul className="text-xs text-slate-300 space-y-1.5 font-medium">
                {(isTamil ? readiness.whatIsDone.ta : readiness.whatIsDone.en).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-[#3BCA6D] font-bold">•</span>
                    <span className="leading-relaxed break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What Needs Attention */}
            <div className="codedex-card p-4 space-y-2 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-headline text-[11px] uppercase font-black text-[#FFC759] tracking-wider block">
                  ⚠ {isTamil ? 'கவனம் தேவைப்படுபவை' : 'NEEDS ATTENTION'}
                </span>
                <span className="font-mono text-[10px] text-amber-400 font-bold">
                  Action Required
                </span>
              </div>
              <ul className="text-xs text-slate-300 space-y-1.5 font-medium">
                {(isTamil ? readiness.whatNeedsAttention.ta : readiness.whatNeedsAttention.en).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-[#FFC759] font-bold">•</span>
                    <span className="leading-relaxed break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Primary Action Card & CTA */}
          <div className="codedex-card-raised matiks-grid-bg bg-gradient-to-r from-[#171A2E] via-[#1A2038] to-[#12162A] p-5 sm:p-6 space-y-4 w-full min-w-0">
            <div className="flex items-center justify-between">
              <span className="codedex-pill bg-[#FFC759] text-black text-[10px] font-mono font-black uppercase tracking-wider">
                {isTamil ? 'அடுத்த படி' : 'WHAT TO DO NEXT'}
              </span>
              <span className="font-mono text-[10px] text-gray-400 font-semibold">
                DOMINANT MOVE
              </span>
            </div>
            <div>
              <h3 className="font-headline text-base font-black text-white mb-1.5">
                {isTamil ? dominant.titleTa : dominant.titleEn}
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed font-medium">
                {isTamil ? readiness.whatToDoNext.ta : readiness.whatToDoNext.en}
              </p>
            </div>

            <button
              className="codedex-btn codedex-btn-gold w-full py-3.5 text-xs font-headline font-black shadow-[4px_4px_0px_#000]"
              onClick={handleContinuePreparation}
            >
              <Play size={16} className="mr-1 fill-current" />
              <span>{isTamil ? 'தயாரிப்பைத் தொடர்க' : 'CONTINUE PREPARATION'}</span>
            </button>
          </div>

          {/* Navigation to Smart Library */}
          <div className="text-center pt-2">
            <button
              onClick={() => {
                arcadeAudio.play('click');
                setScreen('smart-library');
              }}
              className="codedex-btn codedex-btn-cyan px-5 py-2.5 text-xs font-headline font-black inline-flex items-center gap-2"
            >
              <BookOpen size={14} />
              <span>{isTamil ? '3D ஸ்மார்ட் நூலகத்தைத் திறக்க →' : 'Enter 3D Smart Library →'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
