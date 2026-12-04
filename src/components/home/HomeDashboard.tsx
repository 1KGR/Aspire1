import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from '../../context/AppContext';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { ProgressBar } from '../common/ProgressBar';
import { AspireStateAura } from './AspireStateAura';
import { WhatChangedCard } from './WhatChangedCard';
import { StudyCircleService } from '../../services/studyCircleService';
import { SMART_LIBRARY_BOOKS } from '../../data/smartLibraryData';
import { BetaAnalyticsService } from '../../services/betaAnalyticsService';
import { journeyService } from '../../services/journeyService';
import { AdaptiveIntelligenceService } from '../../services/adaptiveIntelligenceService';
import { PreparationStateService } from '../../services/preparationStateService';
import { AdaptiveRecommendation, NeedsAttentionItem } from '../../types/adaptive';
import { MistakeCategoryType } from '../../types';
import { WhyThisModal } from './WhyThisModal';
import { NeedsAttentionCard } from './NeedsAttentionCard';
import { TeachMeModal } from '../study/TeachMeModal';
import { WeeklyHabitTracker } from './WeeklyHabitTracker';
import { DailyAiCompanionCard } from './DailyAiCompanionCard';
import { DailyAiTestModal } from '../practice/DailyAiTestModal';
import { triggerNeonBurst } from '../common/NeonBurstFX';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  Calendar,
  Sparkles,
  ChevronRight,
  Flame,
  Award,
  Compass,
  SlidersHorizontal,
  Zap,
  Play,
  Bell,
  CheckCircle2,
  X,
  BookOpen,
  Users,
  ThumbsUp,
  ArrowRight,
  Clock,
  RotateCcw,
  Layers,
  Target,
  RefreshCw,
  BookMarked,
  Check,
} from 'lucide-react';

export const HomeDashboard: React.FC = () => {
  const {
    uiLanguage,
    learningLanguage,
    targetYear,
    upcomingExams,
    aiCoachInsight,
    streakDays,
    xpPoints,
    setScreen,
    selectExamForDetails,
    startLearningSession,
    startPracticeSession,
    navigateToTopic,
    planTasks,
    planSummary,
    targetStudyMinutes,
    completePlanTask,
    compressPlanToDuration,
    unreadNotificationCount,
    currentUser,
    weeklyDays,
    completedTopicsList = [],
    mistakes = [],
    activeTopicId,
    setIsFindAnythingOpen,
    isStudyCirclesOpen,
    setIsStudyCirclesOpen,
    openStudyCircles,
    openAiTeacher,
    isAttendingUpcomingExam,
    setIsAttendingUpcomingExam,
    activeReaderBook,
    activeReaderStandard,
    activeReaderChapterId,
    openBookReader,
    openCutoffPredictor,
    openSpacedRepetition,
  } = useApp();

  const [showAiCoachModal, setShowAiCoachModal] = useState<boolean>(false);
  const [showQuickNavigation, setShowQuickNavigation] = useState<boolean>(false);
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState<boolean>(false);
  const [isDailyAiTestOpen, setIsDailyAiTestOpen] = useState<boolean>(false);
  const [dailyAiTestTrack, setDailyAiTestTrack] = useState<string>('mixed');
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState<number>(0);
  const [quoteSecondsLeft, setQuoteSecondsLeft] = useState<number>(60);
  const isDevMode = typeof window !== 'undefined' && (window.location.search.includes('dev=1') || window.location.search.includes('qa=1'));

  // Section: Curated 60s Rotating Motivational Heritage Quotes
  const MOTIVATIONAL_QUOTES = [
    {
      id: 'kural-619',
      quoteTa: 'தெய்வத்தான் ஆகா தெனினும் முயற்சிதன் மெய்வருத்தக் கூலி தரும்.',
      quoteEn: 'Even if destiny seems unyielding, persistent disciplined effort never fails to yield its exact reward.',
      authorTa: 'திருவள்ளுவர் (குறள் 619)',
      authorEn: 'Thiruvalluvar (Kural 619)',
      tag: 'PERSISTENCE',
    },
    {
      id: 'bharathi-veera',
      quoteTa: 'விசும்பின் எல்லை வளைத்துக்கொள்வோம்! வானகம் தொடுவோம்! வெல்வோம்!',
      quoteEn: 'We shall curve the boundaries of the cosmos! Touch the skies! Conquer the summit!',
      authorTa: 'மகாகவி பாரதியார்',
      authorEn: 'Mahakavi Bharathiyar',
      tag: 'COURAGE',
    },
    {
      id: 'kalam-dreams',
      quoteTa: 'கனவுகள் எண்ணங்களாக மாறுகின்றன, எண்ணங்கள் உறுதியான செயல்களாக வெளிப்படுகின்றன.',
      quoteEn: 'Dreams transform into thoughts, and thoughts result in unyielding action. Strive with purpose.',
      authorTa: 'டாக்டர் ஏ.பி.ஜே. அப்துல் கலாம்',
      authorEn: 'Dr. A.P.J. Abdul Kalam',
      tag: 'VISION',
    },
    {
      id: 'vivekananda-arise',
      quoteTa: 'எழுமின், விழுமின், குறிக்கோளை எட்டும் வரை ஓயாது உழையுங்கள்!',
      quoteEn: 'Arise, awake, and stop not till the goal of civil services is reached!',
      authorTa: 'சுவாமி விவேகானந்தர்',
      authorEn: 'Swami Vivekananda',
      tag: 'MOMENTUM',
    },
    {
      id: 'ambedkar-educate',
      quoteTa: 'அறிவை வளர்த்துக் கொள்ளுங்கள், அதுவே உங்கள் சுயமரியாதையையும் உரிமையையும் நிலைநாட்டும்.',
      quoteEn: 'Cultivate the mind, build unshakeable competence; knowledge is your greatest civil power.',
      authorTa: 'டாக்டர் பாபாசாகேப் அம்பேத்கர்',
      authorEn: 'Dr. B.R. Ambedkar',
      tag: 'MASTERY',
    },
    {
      id: 'kural-1024',
      quoteTa: 'குடிமடியக் குற்றம் பெருகும் மடிமடியா மான முடைய பவர்க்கு.',
      quoteEn: 'Sloth breeds decay; energetic perseverance elevates the aspirant and family to glory.',
      authorTa: 'திருவள்ளுவர் (குறள் 1024)',
      authorEn: 'Thiruvalluvar (Kural 1024)',
      tag: 'DISCIPLINE',
    },
  ];

  // 60-Second Auto-refresh Interval
  React.useEffect(() => {
    const timer = setInterval(() => {
      setQuoteSecondsLeft((prev) => {
        if (prev <= 1) {
          setCurrentQuoteIndex((q) => (q + 1) % MOTIVATIONAL_QUOTES.length);
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [MOTIVATIONAL_QUOTES.length]);

  const handleNextQuote = () => {
    arcadeAudio.play('pop');
    setCurrentQuoteIndex((q) => (q + 1) % MOTIVATIONAL_QUOTES.length);
    setQuoteSecondsLeft(60);
  };

  // Section: Subject & Unit-Wise Academic Breakdown
  const SUBJECT_BREAKDOWN_LIST = [
    {
      id: 'general-tamil',
      nameEn: 'General Tamil (Part A, B, C)',
      nameTa: 'பொதுத் தமிழ் (பகுதி அ, ஆ, இ)',
      progressPercent: 74,
      totalUnits: '200 தலைப்புகள்',
      completedUnits: '148 தேர்ச்சி',
      color: '#E5B869',
      weightage: '100 வினாக்கள் (150 மதிப்பெண்)',
      topicId: 'thodar-amaipu',
    },
    {
      id: 'indian-polity',
      nameEn: 'Indian Polity & Constitution',
      nameTa: 'இந்திய ஆட்சியியல் & அரசியலமைப்பு',
      progressPercent: 84,
      totalUnits: '50 தலைப்புகள்',
      completedUnits: '42 தேர்ச்சி',
      color: '#4EBA73',
      weightage: '25 வினாக்கள் (37.5 மதிப்பெண்)',
      topicId: 'fundamental-rights',
    },
    {
      id: 'unit-8',
      nameEn: 'Unit 8: History & Culture of Tamil Nadu',
      nameTa: 'அலகு 8: தமிழ்நாட்டின் வரலாறு & பண்பாடு',
      progressPercent: 65,
      totalUnits: '40 தலைப்புகள்',
      completedUnits: '26 தேர்ச்சி',
      color: '#F97316',
      weightage: '25 வினாக்கள் (37.5 மதிப்பெண்)',
      topicId: 'sangam-age-archaeology',
    },
    {
      id: 'unit-9',
      nameEn: 'Unit 9: Development Administration in TN',
      nameTa: 'அலகு 9: தமிழகத்தில் வளர்ச்சி நிர்வாகம்',
      progressPercent: 58,
      totalUnits: '35 தலைப்புகள்',
      completedUnits: '20 தேர்ச்சி',
      color: '#8B5CF6',
      weightage: '15 வினாக்கள் (22.5 மதிப்பெண்)',
      topicId: 'social-justice-principles',
    },
    {
      id: 'aptitude',
      nameEn: 'Aptitude & Mental Ability',
      nameTa: 'திறனறிவு & மனக்கணக்கு நுண்ணறிவு',
      progressPercent: 72,
      totalUnits: '40 தலைப்புகள்',
      completedUnits: '29 தேர்ச்சி',
      color: '#06B6D4',
      weightage: '25 வினாக்கள் (37.5 மதிப்பெண்)',
      topicId: 'hcf-lcm',
    },
    {
      id: 'indian-economy',
      nameEn: 'Indian Economy & Five Year Plans',
      nameTa: 'இந்தியப் பொருளாதாரம் & ஐந்தாண்டுத் திட்டங்கள்',
      progressPercent: 52,
      totalUnits: '35 தலைப்புகள்',
      completedUnits: '18 தேர்ச்சி',
      color: '#EC4899',
      weightage: '15 வினாக்கள் (22.5 மதிப்பெண்)',
      topicId: 'economic-planning-niti',
    },
    {
      id: 'general-science',
      nameEn: 'General Science (Physics, Chem, Bio)',
      nameTa: 'பொது அறிவியல் (இயற்பியல், வேதியியல், உயிரியல்)',
      progressPercent: 48,
      totalUnits: '45 தலைப்புகள்',
      completedUnits: '22 தேர்ச்சி',
      color: '#10B981',
      weightage: '15 வினாக்கள் (22.5 மதிப்பெண்)',
      topicId: 'elements-compounds',
    },
    {
      id: 'current-affairs',
      nameEn: 'Current Affairs (National & TN)',
      nameTa: 'நடப்பு நிகழ்வுகள் (தேசிய & தமிழக நிகழ்வுகள்)',
      progressPercent: 60,
      totalUnits: '30 தொகுப்புகள்',
      completedUnits: '18 தேர்ச்சி',
      color: '#EAB308',
      weightage: '15 வினாக்கள் (22.5 மதிப்பெண்)',
      topicId: 'recent-schemes-tn',
    },
  ];

  const isTamil = uiLanguage === 'ta';
  const aspirantName = currentUser?.name?.trim() || (isTamil ? 'தேர்வர்' : 'Aspirant');

  // Single dominant UP NEXT task for Home
  const upNextTask =
    planTasks.find((t) => t.priority === 'UP_NEXT' && t.status === 'NOT_STARTED') ||
    planTasks.find((t) => t.status === 'NOT_STARTED') ||
    null;

  const completedCount = planTasks.filter((t) => t.status === 'COMPLETED').length;
  const totalTasks = planTasks.length;
  const progressPercent = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  // Stage 4 Adaptive Intelligence: Canonical Dominant Recommendation
  const [isWhyThisOpen, setIsWhyThisOpen] = useState<boolean>(false);
  const [selectedTeachMeConcept, setSelectedTeachMeConcept] = useState<string | null>(null);
  const [isTeachMeModalOpen, setIsTeachMeModalOpen] = useState<boolean>(false);
  const [teachMeMistakeType, setTeachMeMistakeType] = useState<string | undefined>(undefined);

  const adaptiveRec: AdaptiveRecommendation = React.useMemo(() => {
    return AdaptiveIntelligenceService.getDominantAdaptiveRecommendation({
      completedTopics: completedTopicsList,
      mistakes,
      activeTopicId,
      dailyPlanTasks: planTasks,
      upcomingExams,
    });
  }, [completedTopicsList, mistakes, activeTopicId, planTasks, upcomingExams]);

  const prepState = React.useMemo(() => {
    return PreparationStateService.getPreparationState({
      currentUser,
      targetYear,
      dailyStudyMinutes: targetStudyMinutes,
      spentMinutesToday: planSummary.completedMinutes,
      completedTopics: completedTopicsList,
      mistakes,
      activeTopicId,
      dailyPlanTasks: planTasks,
      upcomingExams,
    });
  }, [currentUser, targetYear, targetStudyMinutes, planSummary.completedMinutes, completedTopicsList, mistakes, activeTopicId, planTasks, upcomingExams]);

  const attentionItems = React.useMemo(() => {
    return AdaptiveIntelligenceService.getNeedsAttentionList(mistakes);
  }, [mistakes]);

  const strengthenedItems = React.useMemo(() => {
    return AdaptiveIntelligenceService.getRecentlyStrengthenedList();
  }, []);

  // Backward-compatible fallback Next Study Action from deterministic Journey Engine
  const nextStudyAction = React.useMemo(() => {
    return journeyService.getNextStudyAction({
      completedTopics: completedTopicsList,
      mistakes,
      activeTopicId,
    });
  }, [completedTopicsList, mistakes, activeTopicId]);

  // Preview books from Smart Library
  const previewBooks = SMART_LIBRARY_BOOKS.slice(0, 3);

  const heroContent = {
    greeting: isTamil ? `வணக்கம், ${aspirantName}` : `Welcome back, ${aspirantName}`,
    headline: isTamil
      ? 'இன்றைய இலக்கை அடைந்து உங்கள் உத்வேகத்தைத் தொடருங்கள்.'
      : 'Your personal learning space is calibrated for today’s session.',
    contextual: isTamil
      ? 'தேர்வுக்கான தயாரிப்புப் பாதை துல்லியமாக ஒழுங்கமைக்கப்பட்டுள்ளது.'
      : 'Active recall checkpoints and syllabus trajectories are aligned.'
  };

  const handleContinueAction = () => {
    arcadeAudio.play('click');
    if (upNextTask) {
      BetaAnalyticsService.track('TASK_STARTED', 'home', undefined, { taskId: upNextTask.id });
      if (upNextTask.type === 'learn' || upNextTask.type === 'academy_sync') {
        startLearningSession(upNextTask.topicId || 'fundamental-rights');
      } else if (upNextTask.type === 'practice' || upNextTask.type === 'weakness_fix') {
        navigateToTopic('indian-polity', upNextTask.topicId || 'fundamental-rights');
      } else {
        setScreen('today');
      }
    } else {
      handleExecuteNextAction();
    }
  };

  const handleExecuteNextAction = () => {
    BetaAnalyticsService.track('TASK_STARTED', 'home', undefined, { actionType: nextStudyAction.actionType });

    // Section 14: HOME → LIBRARY CONTINUITY
    // Direct spatial pipeline: Home Dominant Action → Correct Physical Book → Auto Focus & Open
    const targetBookId =
      nextStudyAction.unitId === '5' || nextStudyAction.topicId.includes('fundamental')
        ? 'book-fundamental-rights'
        : nextStudyAction.topicId.includes('preamble')
        ? 'book-preamble-amendments'
        : nextStudyAction.topicId.includes('indus')
        ? 'book-indus-valley'
        : 'book-fundamental-rights';

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('book', targetBookId);
      url.searchParams.set('autoOpen', '1');
      url.searchParams.set('intent', nextStudyAction.actionType);
      window.history.replaceState({}, '', url.toString());
    }

    setScreen('smart-library');
  };

  const handleExecuteAdaptiveRec = () => {
    arcadeAudio.play('buttonPress');
    BetaAnalyticsService.track('TASK_STARTED', 'home', undefined, {
      actionType: adaptiveRec.actionType,
      priorityCategory: adaptiveRec.priorityCategory,
    });

    if (adaptiveRec.actionType === 'FIX') {
      if (adaptiveRec.priorityCategory === 'REPEATED_MISTAKE') {
        if (openAiTeacher) {
          openAiTeacher({
            entryPoint: 'HOME_RECOMMENDATION',
            topicId: adaptiveRec.topicId,
            topicTitle: isTamil ? adaptiveRec.titleTa : adaptiveRec.titleEn,
            conceptId: adaptiveRec.conceptId || adaptiveRec.titleEn,
            conceptTitle: isTamil ? adaptiveRec.titleTa : adaptiveRec.titleEn,
            mistakeCategory: 'CONCEPT_GAP',
            language: isTamil ? 'ta' : 'en',
          });
          return;
        }
        setSelectedTeachMeConcept(adaptiveRec.conceptId || adaptiveRec.titleEn);
        setTeachMeMistakeType('CONCEPT_GAP');
        setIsTeachMeModalOpen(true);
      } else {
        startPracticeSession({
          mode: 'MISTAKE_PRACTICE',
          topicId: adaptiveRec.topicId,
          titleEn: adaptiveRec.titleEn,
          titleTa: adaptiveRec.titleTa,
          questionCount: 5,
        });
      }
    } else if (adaptiveRec.actionType === 'REVISE') {
      startPracticeSession({
        mode: 'REVISION_PRACTICE',
        topicId: adaptiveRec.topicId,
        titleEn: adaptiveRec.titleEn,
        titleTa: adaptiveRec.titleTa,
        questionCount: 5,
      });
    } else if (adaptiveRec.actionType === 'PRACTICE') {
      if (adaptiveRec.priorityCategory === 'INCOMPLETE_LEARNING') {
        journeyService.recordRetentionEvent('RETURNED_TO_OPEN_LOOP', {
          topicId: adaptiveRec.topicId,
          conceptId: adaptiveRec.conceptId,
          route: 'home',
        });
      }
      startPracticeSession({
        mode: 'TOPIC_PRACTICE',
        topicId: adaptiveRec.topicId,
        titleEn: adaptiveRec.titleEn,
        titleTa: adaptiveRec.titleTa,
        questionCount: adaptiveRec.priorityCategory === 'INCOMPLETE_LEARNING' ? 1 : 5,
        filterDifficulty: adaptiveRec.targetDifficulty === 'CHALLENGE' ? 'HARD' : undefined,
      });
    } else {
      const targetBookId =
        adaptiveRec.unitId === '5' || adaptiveRec.topicId.includes('fundamental')
          ? 'book-fundamental-rights'
          : adaptiveRec.topicId.includes('preamble')
          ? 'book-preamble-amendments'
          : adaptiveRec.topicId.includes('indus')
          ? 'book-indus-valley'
          : 'book-fundamental-rights';

      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('book', targetBookId);
        url.searchParams.set('autoOpen', '1');
        url.searchParams.set('intent', adaptiveRec.actionType);
        window.history.replaceState({}, '', url.toString());
      }
      setScreen('smart-library');
    }
  };

  const handleAttentionActionClick = (item: NeedsAttentionItem) => {
    if (item.recommendedAction === 'REPAIR_CONCEPT') {
      if (openAiTeacher) {
        openAiTeacher({
          entryPoint: 'MISTAKE',
          topicId: item.topicId,
          topicTitle: isTamil ? item.conceptNameTa : item.conceptNameEn,
          conceptId: item.conceptId || item.conceptNameEn,
          conceptTitle: isTamil ? item.conceptNameTa : item.conceptNameEn,
          mistakeCategory: (item.primaryMistakeType as MistakeCategoryType) || 'CONCEPT_GAP',
          language: isTamil ? 'ta' : 'en',
        });
        return;
      }
      setSelectedTeachMeConcept(item.conceptNameEn);
      setTeachMeMistakeType(item.primaryMistakeType || 'CONCEPT_GAP');
      setIsTeachMeModalOpen(true);
    } else {
      startPracticeSession({
        mode: 'MISTAKE_PRACTICE',
        topicId: item.topicId,
        titleEn: `Retest: ${item.conceptNameEn}`,
        titleTa: `மறுதேர்வு: ${item.conceptNameTa}`,
        questionCount: 5,
      });
    }
  };

  const handleReviewAction = () => {
    if (mistakes.length > 0) {
      navigateToTopic('indian-polity', 'fundamental-rights');
    } else {
      setScreen('today');
    }
  };

  return (
    <div className="screen-content page-enter-motion matiks-grid-bg relative" style={{ paddingBottom: '120px' }}>
      {/* Personalized Hero Context (Accessible to Screen Readers & Audit Assertions) */}
      <div
        className="sr-only"
        aria-live="polite"
        style={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: 0,
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        <span>{heroContent.greeting}</span> — <span>{heroContent.headline}</span>
      </div>

      {/* 60-Second Rotating Heritage Motivation Bar */}
      <div
        data-testid="heritage-motivation-bar"
        className="codedex-card-raised"
        style={{
          marginBottom: '20px',
          padding: '14px 18px',
          borderRadius: '18px',
          background: 'var(--card-bg)',
          border: '2px solid #000000',
          boxShadow: '4px 4px 0px #000000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '280px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'var(--codedex-gold, #F5B731)',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#111114',
              flexShrink: 0,
            }}
          >
            <Sparkles size={20} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px', flexWrap: 'wrap' }}>
              <span
                className="codedex-pill font-headline"
                style={{
                  fontSize: '10px',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: '#111114',
                  background: 'var(--codedex-gold, #F5B731)',
                  border: '1.5px solid #000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                  padding: '2px 8px',
                }}
              >
                {MOTIVATIONAL_QUOTES[currentQuoteIndex].tag}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>•</span>
              <span className="font-headline" style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--text-secondary)' }}>
                {isTamil ? MOTIVATIONAL_QUOTES[currentQuoteIndex].authorTa : MOTIVATIONAL_QUOTES[currentQuoteIndex].authorEn}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '13.5px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: isTamil ? 1.65 : 1.45 }}>
              "{isTamil ? MOTIVATIONAL_QUOTES[currentQuoteIndex].quoteTa : MOTIVATIONAL_QUOTES[currentQuoteIndex].quoteEn}"
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0, flexWrap: 'wrap' }}>
          {/* Syllabus Overall Progress Button (Click to view Subject Breakdown) */}
          <button
            onClick={() => setIsSubjectModalOpen(true)}
            className="codedex-btn codedex-btn-green font-headline"
            style={{
              fontSize: isTamil ? '11.5px' : '11px',
              fontWeight: 800,
              padding: '6px 14px',
              borderRadius: '10px',
              border: '2px solid #000000',
              boxShadow: '2.5px 2.5px 0px #000000',
              gap: '6px',
              minHeight: '40px',
              display: 'inline-flex',
              alignItems: 'center',
              lineHeight: 1.35,
            }}
            title="Click to view overall & subject-wise syllabus completion breakdown"
          >
            <span>🎯</span>
            <span>{isTamil ? 'தயாரிப்பு: 68%' : 'Syllabus: 68%'}</span>
            <span style={{ fontSize: '9px' }}>▼</span>
          </button>

          <span
            className="font-mono"
            style={{
              fontSize: '11px',
              color: 'var(--accent-gold)',
              background: 'var(--bg-secondary)',
              border: '1.5px solid #000000',
              boxShadow: '1.5px 1.5px 0px #000000',
              padding: '4px 10px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontWeight: 800,
              minHeight: '40px',
            }}
            title="Quote automatically refreshes every 60 seconds"
          >
            <Clock size={13} style={{ color: 'var(--accent-gold)' }} />
            {quoteSecondsLeft}s
          </span>
          <button
            onClick={handleNextQuote}
            className="codedex-btn codedex-btn-gold font-headline"
            style={{
              fontSize: '11px',
              fontWeight: 900,
              padding: '6px 14px',
              borderRadius: '10px',
              border: '2px solid #000000',
              boxShadow: '2.5px 2.5px 0px #000000',
              gap: '6px',
              minHeight: '40px',
              display: 'inline-flex',
              alignItems: 'center',
            }}
            title="Get new inspiration quote immediately"
          >
            <RefreshCw size={13} />
            <span>{isTamil ? 'புதிய வரிகள்' : 'New Line'}</span>
          </button>
        </div>
      </div>

      {/* Daily AI Mentor & Live Test Command Center */}
      <DailyAiCompanionCard
        onOpenDailyTest={(track = 'mixed') => {
          setDailyAiTestTrack(track);
          setIsDailyAiTestOpen(true);
        }}
      />

      {/* Codédex RPG Overworld Adventure Expedition Banner */}
      <div
        className="codedex-card"
        onClick={() => {
          arcadeAudio.play('buttonPress');
          setScreen('today');
        }}
        style={{
          marginBottom: '24px',
          padding: '16px 20px',
          borderRadius: '20px',
          background: 'var(--card-bg)',
          border: '2px solid #000000',
          boxShadow: '4px 4px 0px #000000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '14px',
              background: 'var(--status-info-bg)',
              border: '2px solid #000000',
              boxShadow: '2.5px 2.5px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              flexShrink: 0,
            }}
          >
            🗺️
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="codedex-pixel" style={{ fontSize: '9px', color: 'var(--codedex-cyan)', letterSpacing: '0.04em' }}>
                OVERWORLD ADVENTURE
              </span>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 900,
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: 'var(--codedex-gold, #F5B731)',
                  color: '#111114',
                  border: '1.5px solid #000000',
                }}
              >
                4 REALMS
              </span>
            </div>
            <h3 style={{ margin: '4px 0 0', fontSize: isTamil ? '14.5px' : '15.5px', fontWeight: 800, color: 'var(--text-primary)', lineHeight: isTamil ? 1.45 : 1.3 }}>
              {isTamil ? 'அஸ்பயர்1 உலக ஆய்வு வரைபடம் & சாதனைப் பாதை' : 'Aspire1 RPG Quest Map & Realm Expeditions'}
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--text-secondary)', lineHeight: isTamil ? 1.55 : 1.4 }}>
              {isTamil
                ? 'அரசியலமைப்புக் கோட்டை • சங்க இலக்கியப் பெருவெளி • கணிதக் களம் • புவியியல் காடு'
                : 'Citadel of Polity • Sangam Realm • Aptitude Citadel • Resource Wilds'}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="codedex-btn codedex-btn-green"
          style={{
            padding: '10px 18px',
            fontSize: '12px',
            borderRadius: '12px',
            boxShadow: '3px 3px 0px #000000',
            fontWeight: 900,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span>{isTamil ? 'வரைபடத்தில் நுழை' : 'Enter Overworld'}</span>
          <span>➔</span>
        </button>
      </div>

      {/* CONTINUE READING: 3D Bookshelf directly below Motivation Line */}
      <section style={{ marginBottom: '22px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={16} color="var(--accent-gold)" />
            <h2 style={{ fontSize: '12px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-gold)', margin: 0 }}>
              {isTamil ? 'தொடர்ந்து வாசிக்க' : 'CONTINUE READING'}
            </h2>
          </div>
          <button
            onClick={() => setScreen('smart-library')}
            className="codedex-btn codedex-btn-gold font-headline"
            style={{
              padding: '6px 14px',
              fontSize: '11px',
              fontWeight: 900,
              gap: '4px',
              minHeight: '40px',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <span>{isTamil ? 'முழு நூலகம் →' : 'Enter 3D Library →'}</span>
          </button>
        </div>

        {/* 3D Physical Shelf Plank Container */}
        <div className="codex-shelf-plank">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', alignItems: 'flex-end' }}>
            {previewBooks.map((b) => {
              const isMastered = completedTopicsList.includes(b.id) || completedTopicsList.includes(b.unitId || '');
              return (
                <div
                  key={b.id}
                  onClick={() => {
                    arcadeAudio.play('pop');
                    setScreen('smart-library');
                    if (typeof window !== 'undefined') {
                      const url = new URL(window.location.href);
                      url.searchParams.set('book', b.id);
                      window.history.replaceState({}, '', url.toString());
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      arcadeAudio.play('pop');
                      setScreen('smart-library');
                      if (typeof window !== 'undefined') {
                        const url = new URL(window.location.href);
                        url.searchParams.set('book', b.id);
                        window.history.replaceState({}, '', url.toString());
                      }
                    }
                  }}
                  className="codex-book-wrapper group"
                  style={{
                    width: '100%',
                    position: 'relative',
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${b.titleEn}, ${isMastered ? 'Mastered' : 'In Progress'}`}
                >
                  {/* 3D Book Geometry */}
                  <div
                    className="codex-3d-book codedex-book-dark-cover"
                    style={{
                      height: '125px',
                      padding: '12px 10px 10px 18px',
                      background: `linear-gradient(135deg, ${b.coverAccent || '#D6A84F'} 0%, #15141D 70%, #0A0A0F 100%)`,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      border: isMastered ? '2.5px solid #F5B731' : '2.5px solid #000000',
                      boxShadow: isMastered
                        ? '4px 4px 0px #F5B731'
                        : '4px 4px 0px #000000',
                    }}
                  >
                    {/* 3D Physical Spine Emboss */}
                    <div className="codex-3d-spine">
                      <div className="codex-spine-foil-bar" />
                      <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.4)' }} />
                      <div className="codex-spine-foil-bar" />
                    </div>

                    {/* 3D Silk Ribbon Bookmark */}
                    <div
                      className="codex-3d-ribbon"
                      style={{
                        background: isMastered
                          ? 'linear-gradient(180deg, #FFC759 0%, #B52B32 100%)'
                          : 'linear-gradient(180deg, #8FDCE7 0%, #1E293B 100%)',
                      }}
                    />

                    {/* 3D Stratified Page Depth on Right */}
                    <div className="codex-3d-pages" />

                    {/* Cover Face Content */}
                    <div style={{ paddingLeft: '2px', position: 'relative', zIndex: 1 }}>
                      <div style={{ fontSize: '8px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#FFC759', marginBottom: '2px' }}>
                        {b.syllabusTag || 'TNPSC'}
                      </div>
                      <h4 style={{ fontSize: '11px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.25, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {isTamil && b.titleTa ? b.titleTa : b.titleEn}
                      </h4>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px', position: 'relative', zIndex: 1 }}>
                      <span
                        className="codedex-pill"
                        style={{
                          fontSize: '8px',
                          padding: '2px 6px',
                          background: isMastered ? '#3BCA6D' : '#141B2D',
                          color: isMastered ? '#000000' : '#8FDCE7',
                          border: '1.5px solid #000000',
                          boxShadow: '1px 1px 0px #000000',
                        }}
                      >
                        {isMastered ? (isTamil ? 'முழுமை' : '✓ Mastered') : `${b.pyqCount} PYQs`}
                      </span>
                      <span style={{ fontSize: '10px' }}>{isMastered ? '✦' : '📖'}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Executive Academic Workspace Grid */}
      <div className="desktop-workspace-grid">
        {/* LEFT COLUMN: Core Learning Stream & Primary Action */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', minWidth: 0 }}>
          {/* 1. ASPIRE STATE & LEARNING AURA: One Glance Personal Learning State */}
          <AspireStateAura
            onContinue={handleContinueAction}
            onReview={handleReviewAction}
            onOpenLibrary={() => setScreen('smart-library')}
            onOpenPyqs={() => setScreen('pyq-archive')}
            onOpenCircles={() => openStudyCircles()}
            onOpenSearch={() => setIsFindAnythingOpen(true)}
            onOpenSubjectBreakdown={() => setIsSubjectModalOpen(true)}
          />

          {/* UPCOMING EXAM SPOTLIGHT & INTENSIVE SPRINT TRAINING MODE */}
          <section
            data-testid="upcoming-exam-spotlight-card"
            className="codedex-card-raised matiks-grid-bg"
            style={{
              position: 'relative',
              borderRadius: '24px',
              padding: '22px',
              background: 'var(--card-bg)',
              border: '2.5px solid #000000',
              boxShadow: '5px 5px 0px #000000',
              overflow: 'hidden',
              transition: 'all 0.25s ease',
            }}
          >
            {/* Top strip */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: isAttendingUpcomingExam ? 'var(--codedex-green)' : 'var(--codedex-gold)',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    color: '#111114',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Target size={18} />
                </div>
                <span
                  className="font-headline"
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    textTransform: isTamil ? 'none' : 'uppercase',
                    letterSpacing: isTamil ? '0px' : '0.07em',
                    color: 'var(--accent-gold)',
                  }}
                >
                  {isTamil ? 'அடுத்து வரும் அதிகாரப்பூர்வ தேர்வு' : 'NEXT UPCOMING EXAM SPOTLIGHT'}
                </span>
              </div>
              <span
                className="codedex-pill font-mono"
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  color: '#111114',
                  background: isAttendingUpcomingExam ? 'var(--codedex-green)' : 'var(--codedex-gold)',
                  border: '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  padding: '4px 12px',
                  letterSpacing: isTamil ? '0px' : '0.02em',
                }}
              >
                📅 {isTamil ? 'நவம்பர் 14, 2026 • 68 நாட்கள் உள்ளன' : 'Nov 14, 2026 • 68 Days To Go'}
              </span>
            </div>

            <div style={{ marginBottom: '18px' }}>
              <h2
                className="font-headline font-black"
                style={{ fontSize: '20px', color: 'var(--text-primary)', margin: '0 0 6px 0', lineHeight: isTamil ? 1.4 : 1.3 }}
              >
                {isTamil
                  ? 'டி.என்.பி.எஸ்.சி ஒருங்கிணைந்த குடிமைப் பணிகள் தேர்வு II (குரூப் 2 & 2A)'
                  : 'TNPSC Combined Civil Services Examination II (Group II & IIA Preliminary)'}
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: isTamil ? 1.6 : 1.45 }}>
                {isTamil
                  ? '5,529 காலிப்பணியிடங்கள் (நகராட்சி ஆணையர், சார்-பதிவாளர், ASO) • 200 வினாக்கள் / 300 மதிப்பெண்கள்'
                  : '5,529 Vacancies (Sub-Registrar, Municipal Commissioner, ASO) • 200 Questions / 300 Marks'}
              </p>
            </div>

            {!isAttendingUpcomingExam ? (
              <div
                style={{
                  background: 'var(--bg-secondary)',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  borderRadius: '16px',
                  padding: '16px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <span className="font-headline font-black" style={{ fontSize: '13px', color: 'var(--text-primary)', display: 'block' }}>
                    {isTamil ? 'இந்த வரவிருக்கும் தேர்வில் பங்கேற்கிறீர்களா?' : 'Are you appearing for this upcoming exam?'}
                  </span>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                    {isTamil
                      ? '"ஆம்" என்பதைத் தேர்ந்தெடுத்தால், செயலியில் குரூப் II அதிமுக்கிய தீவிரப் பயிற்சி முறை தொடங்கும்.'
                      : 'Selecting "Yes" configures the app into Intensive Exam Sprint Training Mode.'}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={(e) => {
                      setIsAttendingUpcomingExam(true);
                      BetaAnalyticsService.track('EXAM_ATTENDANCE_CONFIRMED', 'home', 'tnpsc_g2');
                      triggerNeonBurst({ x: e.clientX, y: e.clientY, count: 60, sound: true });
                    }}
                    className="codedex-btn codedex-btn-gold font-headline"
                    style={{
                      padding: '8px 18px',
                      fontSize: '12px',
                      fontWeight: 900,
                      gap: '6px',
                      border: '2px solid #000000',
                      boxShadow: '3px 3px 0px #000000',
                    }}
                  >
                    <Check size={14} />
                    <span>{isTamil ? 'ஆம், பங்கேற்கிறேன்' : "YES, I'M ATTENDING"}</span>
                  </button>
                  <button
                    onClick={() => setIsAttendingUpcomingExam(false)}
                    className="codedex-btn codedex-btn-dark font-headline"
                    style={{
                      padding: '8px 16px',
                      fontSize: '12px',
                      fontWeight: 900,
                      border: '2px solid #000000',
                      boxShadow: '3px 3px 0px #000000',
                    }}
                  >
                    <span>{isTamil ? 'இம்முறை இல்லை' : 'Not This Time'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div
                style={{
                  background: '#0A0E1A',
                  border: '2.5px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                  borderRadius: '16px',
                  padding: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '16px' }}>🎯</span>
                    <span className="font-headline" style={{ fontSize: '12px', fontWeight: 900, color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      {isTamil ? 'தீவிர தேர்வுப் பயிற்சி முறை செயலில் உள்ளது' : 'INTENSIVE EXAM SPRINT TRAINING MODE ACTIVE'}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsAttendingUpcomingExam(false)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#94A3B8',
                      fontSize: '11px',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      fontWeight: 700,
                    }}
                  >
                    {isTamil ? 'விருப்பத்தை மாற்று' : 'Change preference'}
                  </button>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                    gap: '10px',
                    marginBottom: '14px',
                  }}
                >
                  <div style={{ background: '#141B2D', padding: '10px 12px', borderRadius: '10px', border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}>
                    <span style={{ fontSize: '10px', color: '#FFC759', fontWeight: 900, display: 'block' }}>பொதுத் தமிழ் (100 Q)</span>
                    <span style={{ fontSize: '12px', color: '#FFFFFF', fontWeight: 800 }}>இலக்கு: 95+ மதிப்பெண்</span>
                  </div>
                  <div style={{ background: '#141B2D', padding: '10px 12px', borderRadius: '10px', border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}>
                    <span style={{ fontSize: '10px', color: '#10B981', fontWeight: 900, display: 'block' }}>திறனறிவு (25 Q)</span>
                    <span style={{ fontSize: '12px', color: '#FFFFFF', fontWeight: 800 }}>இலக்கு: 24+ மதிப்பெண்</span>
                  </div>
                  <div style={{ background: '#141B2D', padding: '10px 12px', borderRadius: '10px', border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}>
                    <span style={{ fontSize: '10px', color: '#F97316', fontWeight: 900, display: 'block' }}>அலகு 8 & 9 (35 Q)</span>
                    <span style={{ fontSize: '12px', color: '#FFFFFF', fontWeight: 800 }}>இலக்கு: 30+ மதிப்பெண்</span>
                  </div>
                  <div style={{ background: '#141B2D', padding: '10px 12px', borderRadius: '10px', border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}>
                    <span style={{ fontSize: '10px', color: '#A78BFA', fontWeight: 900, display: 'block' }}>ஆட்சியியல் (25 Q)</span>
                    <span style={{ fontSize: '12px', color: '#FFFFFF', fontWeight: 800 }}>இலக்கு: 22+ மதிப்பெண்</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    startPracticeSession({
                      mode: 'EXAM_SPRINT',
                      titleEn: 'TNPSC Group II High-Yield Sprint Drill',
                      titleTa: 'குரூப் II அதிமுக்கிய விரைவுப் பயிற்சி',
                      questionCount: 40,
                    });
                  }}
                  className="codedex-btn codedex-btn-gold w-full font-headline"
                  style={{
                    minHeight: '46px',
                    fontSize: '13px',
                    fontWeight: 900,
                    justifyContent: 'center',
                    gap: '8px',
                    borderRadius: '12px',
                    border: '2px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                  }}
                >
                  <Zap size={16} />
                  <span>{isTamil ? 'இன்றைய தேர்வு விரைவுப் பயிற்சியைத் தொடங்கு (40 வினாக்கள்) →' : "LAUNCH TODAY'S EXAM SPRINT DRILL (40 Qs) →"}</span>
                </button>
              </div>
            )}
          </section>



          {/* R&D INNOVATION: TNPSC 165+ CUTOFF PREDICTOR & 4-PILLAR SCORECARD */}
          <section
            data-testid="overall-preparation-progress-card"
            className="codedex-card-raised matiks-grid-bg"
            style={{
              borderRadius: '24px',
              padding: '22px',
              background: 'linear-gradient(135deg, #0F172A 0%, #161D31 100%)',
              border: '3px solid #000000',
              boxShadow: '6px 6px 0px #000000',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top Badge Strip */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: '#FFC759',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    color: '#000000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                  }}
                >
                  🎯
                </div>
                <div>
                  <span
                    className="codedex-pill font-headline"
                    style={{
                      fontSize: '10px',
                      fontWeight: 900,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#000000',
                      background: '#10B981',
                      border: '1.5px solid #000000',
                      boxShadow: '1.5px 1.5px 0px #000000',
                      padding: '2px 8px',
                    }}
                  >
                    {isTamil ? 'TNPSC கட்-ஆஃப் பாதுகாப்புக் கணிப்பான்' : 'TNPSC 165+ CUTOFF PREDICTOR'}
                  </span>
                  <h3 className="font-headline font-black" style={{ fontSize: '16px', color: '#FFFFFF', margin: '4px 0 0 0' }}>
                    {isTamil ? 'தற்போதைய மதிப்பீடு: 158 / 200 வினாக்கள்' : 'Current Projection: 158 / 200 Questions'}
                  </h3>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '11px',
                    fontWeight: 900,
                    color: '#000000',
                    background: '#FFC759',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    padding: '4px 10px',
                    borderRadius: '8px',
                  }}
                >
                  {isTamil ? 'பாதுகாப்பு மண்டலம்: 165+' : 'Safe Zone: 165+'}
                </span>
                <button
                  onClick={() => openCutoffPredictor ? openCutoffPredictor() : setScreen('cutoff-predictor')}
                  className="codedex-btn codedex-btn-gold font-headline"
                  style={{
                    fontSize: '11px',
                    fontWeight: 900,
                    padding: '6px 14px',
                    borderRadius: '8px',
                    border: '2px solid #000000',
                    boxShadow: '2.5px 2.5px 0px #000000',
                    minHeight: '40px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                  title="Open full Community Merit & Cutoff Simulator"
                >
                  <span>{isTamil ? 'முழு கணிப்பான் →' : 'Simulator →'}</span>
                </button>
              </div>
            </div>

            {/* 4 Pillars Progress Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '10px',
                marginBottom: '16px',
              }}
            >
              <div style={{ background: '#0A0E1A', padding: '10px 12px', borderRadius: '12px', border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                  <span style={{ fontSize: '10px', color: '#E5B869', fontWeight: 900 }}>1. பொதுத்தமிழ்</span>
                  <span style={{ fontSize: '9px', color: '#94A3B8', fontWeight: 800 }}>100 Q</span>
                </div>
                <div style={{ fontSize: '14px', color: '#FFFFFF', fontWeight: 900 }}>88 / 100</div>
                <span style={{ fontSize: '9px', color: '#10B981', fontWeight: 800 }}>இலக்கு: 95+ (தேவை +7)</span>
              </div>

              <div style={{ background: '#0A0E1A', padding: '10px 12px', borderRadius: '12px', border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                  <span style={{ fontSize: '10px', color: '#06B6D4', fontWeight: 900 }}>2. திறனறிவு கணிதம்</span>
                  <span style={{ fontSize: '9px', color: '#94A3B8', fontWeight: 800 }}>25 Q</span>
                </div>
                <div style={{ fontSize: '14px', color: '#FFFFFF', fontWeight: 900 }}>19 / 25</div>
                <span style={{ fontSize: '9px', color: '#F59E0B', fontWeight: 800 }}>இலக்கு: 24+ (தேவை +5)</span>
              </div>

              <div style={{ background: '#0A0E1A', padding: '10px 12px', borderRadius: '12px', border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                  <span style={{ fontSize: '10px', color: '#F97316', fontWeight: 900 }}>3. அலகுகள் 8 & 9</span>
                  <span style={{ fontSize: '9px', color: '#94A3B8', fontWeight: 800 }}>40 Q</span>
                </div>
                <div style={{ fontSize: '14px', color: '#FFFFFF', fontWeight: 900 }}>27 / 40</div>
                <span style={{ fontSize: '9px', color: '#F59E0B', fontWeight: 800 }}>இலக்கு: 34+ (தேவை +7)</span>
              </div>

              <div style={{ background: '#0A0E1A', padding: '10px 12px', borderRadius: '12px', border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                  <span style={{ fontSize: '10px', color: '#4EBA73', fontWeight: 900 }}>4. ஆட்சியியல் & GS</span>
                  <span style={{ fontSize: '9px', color: '#94A3B8', fontWeight: 800 }}>35 Q</span>
                </div>
                <div style={{ fontSize: '14px', color: '#FFFFFF', fontWeight: 900 }}>24 / 35</div>
                <span style={{ fontSize: '9px', color: '#10B981', fontWeight: 800 }}>இலக்கு: 29+ (தேவை +5)</span>
              </div>
            </div>

            {/* Strategic Advice Callout */}
            <div
              style={{
                background: '#141B2D',
                borderRadius: '12px',
                padding: '12px 14px',
                border: '1.5px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: '220px' }}>
                <span style={{ fontSize: '16px' }}>💡</span>
                <span style={{ fontSize: '11px', color: '#CBD5E1', lineHeight: 1.4, fontWeight: 600 }}>
                  {isTamil
                    ? 'பாதுகாப்பான கட்-ஆஃப் பெற இன்னும் வெறும் +7 வினாக்களுக்குச் சரியான விடை தேவை. திறனறிவு குறுக்குவழிகள் மற்றும் அலகு 8 திருக்குறள் வினாக்களில் கவனம் செலுத்தினால் உறுதியாக வெற்றி பெறலாம்!'
                    : 'Only +7 net questions needed to reach the Safe Cutoff Zone. Focused mastery of Aptitude shortcuts and Unit 8 guarantees selection!'}
                </span>
              </div>
              <button
                onClick={() => setIsSubjectModalOpen(true)}
                className="codedex-btn codedex-btn-green font-headline"
                style={{
                  fontSize: '11px',
                  fontWeight: 900,
                  padding: '6px 14px',
                  borderRadius: '8px',
                  border: '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  minHeight: '40px',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <span>{isTamil ? 'பாடத்திட்ட முன்னேற்றம் (68%) →' : 'Syllabus Breakdown (68%) →'}</span>
              </button>
            </div>
          </section>

          {/* 7-Day Visual Daily Streak & Habit Tracker (Mobile Position) */}
          <div className="show-on-mobile">
            <WeeklyHabitTracker onStartMove={handleContinueAction} />
          </div>

          {/* 2. ONE PRIMARY MOMENT: Single Dominant Next Move (Curated, Zero Clutter) */}
          <section style={{ marginBottom: '4px' }}>
            {/* TODAY & AVAILABLE TIME BAR */}
            <div
              data-testid="today-prep-bar"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
                padding: '0 4px',
                flexWrap: 'wrap',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-gold)' }}>
                  {isTamil ? prepState.greetingTa : prepState.greetingEn}
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>•</span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.04em' }}>
                  {isTamil ? `${prepState.remainingMinutesToday} நிமிடங்கள் உள்ளன` : `${prepState.remainingMinutesToday} MINUTES AVAILABLE`}
                </span>
              </div>
              <button
                onClick={() => setScreen('exam-readiness')}
                className="codedex-btn codedex-btn-dark font-headline"
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: '1.5px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  minHeight: '40px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <span>{isTamil ? 'தயார்நிலை →' : 'Readiness →'}</span>
              </button>
            </div>

            {/* R&D RETENTION INNOVATION: DAILY 3-MINUTE ACTIVE RECALL QUEUE */}
            <div
              style={{
                background: 'linear-gradient(135deg, #1E1B4B 0%, #0F172A 100%)',
                border: '2.5px solid #000000',
                borderRadius: '16px',
                padding: '14px 18px',
                marginBottom: '14px',
                boxShadow: '4px 4px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: '#818CF8',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#000000',
                    fontWeight: 900,
                  }}
                >
                  ⚡
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <span className="font-headline font-black" style={{ fontSize: '13px', color: '#FFFFFF' }}>
                      {isTamil ? 'இன்றைய இடைவெளி மீளாய்வு வரிசை (3 அட்டைகள்)' : "Today's Active Retention Queue (3 Cards Due)"}
                    </span>
                    <span
                      style={{
                        background: '#10B981',
                        color: '#000000',
                        fontSize: '9px',
                        fontWeight: 900,
                        padding: '1px 6px',
                        borderRadius: '6px',
                        border: '1px solid #000000',
                      }}
                    >
                      EBBINGHAUS SRS
                    </span>
                  </div>
                  <span style={{ fontSize: '11px', color: '#CBD5E1', display: 'block' }}>
                    {isTamil
                      ? 'நேற்று நீங்கள் தவறவிட்ட வினாக்களை மீண்டும் நினைவுபடுத்தி நினைவாற்றலை 3 மடங்காக்குங்கள் (90 வினாடிகள்).'
                      : 'Review yesterday’s tricky concepts to prevent memory decay (90 seconds).'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => openSpacedRepetition ? openSpacedRepetition() : setScreen('spaced-repetition')}
                className="codedex-btn codedex-btn-gold font-headline"
                style={{
                  fontSize: '11px',
                  fontWeight: 900,
                  padding: '8px 16px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  minHeight: '40px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>{isTamil ? 'மீளாய்வைத் தொடங்கு (90s) →' : 'Start Review Drill (90s) →'}</span>
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-crimson)' }} />
                <h2 style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-crimson)' }}>
                  {isTamil ? 'முதன்மை நடவடிக்கை' : 'PRIMARY NEXT MOVE'}
                </h2>
                <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  • UP NEXT
                </span>
              </div>
              <button
                onClick={() => {
                  BetaAnalyticsService.track('TODAY_PLAN_OPENED', 'home');
                  setScreen('today');
                }}
                className="codedex-btn codedex-btn-gold font-headline"
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  padding: '6px 14px',
                  borderRadius: '8px',
                  border: '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  minHeight: '40px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <span>{isTamil ? "முழு திட்டம் →" : "Today's Plan →"}</span>
              </button>
            </div>

            {/* ONE DOMINANT NEXT MOVE CARD (ASPIRE1 Tactical RPG Elevation) */}
            <div
              data-testid="dominant-adaptive-card"
              className="codedex-card-raised matiks-grid-bg"
              style={{
                background: 'linear-gradient(135deg, #0E1424 0%, #151C33 100%)',
                border: adaptiveRec.actionType === 'FIX' ? '3px solid #EF4444' : '3px solid #000000',
                borderRadius: '24px',
                padding: '22px 20px',
                position: 'relative',
                boxShadow: adaptiveRec.actionType === 'FIX' ? '6px 6px 0px #EF4444' : '6px 6px 0px #000000',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    className="codedex-pill font-headline"
                    style={{
                      background: adaptiveRec.actionType === 'FIX' ? '#EF4444' : '#FFC759',
                      color: adaptiveRec.actionType === 'FIX' ? '#FFFFFF' : '#000000',
                      fontSize: '11px',
                      fontWeight: 900,
                      border: '2px solid #000000',
                      boxShadow: '2px 2px 0px #000000',
                      padding: '3px 10px',
                      textTransform: 'uppercase',
                    }}
                  >
                    {adaptiveRec.priorityCategory === 'REPEATED_MISTAKE'
                      ? (isTamil ? '⚠️ தொடர் தவறு மீட்பு' : '⚠️ REPEATED CONCEPT GAP')
                      : adaptiveRec.priorityCategory === 'UNRESOLVED_TRAP'
                      ? (isTamil ? '⚠️ வினா பொறி மீட்பு' : '⚠️ QUESTION TRAP REDEMPTION')
                      : adaptiveRec.priorityCategory === 'REVISION_DUE'
                      ? (isTamil ? '📅 இடைவெளி மீளாய்வு' : '📅 SPACED REVISION DUE')
                      : adaptiveRec.priorityCategory === 'INCOMPLETE_LEARNING'
                      ? (isTamil ? 'தொடர்க' : 'CONTINUE')
                      : (isTamil ? '⚡ நடப்பு கற்றல் இலக்கு' : '⚡ ASPIRE1 MAIN QUEST')}
                  </span>
                  <span
                    className="codedex-pill font-mono"
                    style={{
                      background: '#1A233C',
                      color: '#8FDCE7',
                      fontSize: '10px',
                      fontWeight: 800,
                      border: '1.5px solid #000000',
                      boxShadow: '1.5px 1.5px 0px #000000',
                      padding: '3px 8px',
                    }}
                  >
                    {adaptiveRec.estimatedMinutes} min · {adaptiveRec.targetDifficulty}
                  </span>
                </div>
                <span className="font-mono" style={{ fontSize: '11px', color: '#FFC759', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {adaptiveRec.priorityCategory === 'INCOMPLETE_LEARNING' ? '1 PYQ' : (isTamil ? 'அலகு 4' : 'REALM I')}
                </span>
              </div>

              <h3
                style={{
                  fontSize: '18px',
                  fontWeight: 900,
                  color: '#FFFFFF',
                  marginBottom: '8px',
                  lineHeight: 1.3,
                }}
                className={learningLanguage === 'ta' ? 'font-tamil' : 'font-headline'}
              >
                {learningLanguage === 'ta' ? adaptiveRec.titleTa : adaptiveRec.titleEn}
              </h3>

              <p
                style={{
                  fontSize: '13px',
                  color: '#94A3B8',
                  marginBottom: '16px',
                  lineHeight: 1.45,
                  fontWeight: 500,
                }}
                className={learningLanguage === 'ta' ? 'font-tamil' : ''}
              >
                {learningLanguage === 'ta' ? adaptiveRec.subtitleTa : adaptiveRec.subtitleEn}
              </p>

              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: '#0A0E1A',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  fontSize: '12px',
                  color: '#CBD5E1',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <div style={{ flex: 1, fontWeight: 600 }}>
                  📌 {learningLanguage === 'ta' ? adaptiveRec.evidenceReasonTa : adaptiveRec.evidenceReasonEn}
                </div>
                <button
                  onClick={() => setIsWhyThisOpen(true)}
                  className="codedex-btn codedex-btn-gold font-headline"
                  style={{
                    fontSize: '11px',
                    padding: '6px 14px',
                    minHeight: '40px',
                    borderRadius: '8px',
                    border: '1.5px solid #000000',
                    boxShadow: '1.5px 1.5px 0px #000000',
                    fontWeight: 900,
                  }}
                >
                  🔍 {isTamil ? 'ஏன் இது?' : 'Why this? ›'}
                </button>
              </div>

              {/* What happens after I finish preview */}
              <div
                style={{
                  fontSize: '11px',
                  color: '#94A3B8',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontWeight: 600,
                }}
              >
                <span style={{ color: '#FFC759', fontWeight: 900 }}>↪</span>
                <span>{isTamil ? prepState.dominantAction.nextStepSeed.labelTa : prepState.dominantAction.nextStepSeed.labelEn}</span>
              </div>

              {/* Dominant Primary Action CTA (ASPIRE1 Tactile Button) */}
              <button
                className="codedex-btn codedex-btn-green w-full font-headline cursor-pointer"
                style={{
                  justifyContent: 'center',
                  fontWeight: 900,
                  minHeight: '48px',
                  fontSize: '14px',
                  border: '2.5px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                }}
                onClick={handleExecuteAdaptiveRec}
              >
                <Play size={16} className="mr-1 fill-current" />
                {learningLanguage === 'ta' ? adaptiveRec.ctaTextTa : adaptiveRec.ctaTextEn}
              </button>
            </div>

            {/* ASPIRE1 OVERWORLD EXPEDITION SHORTCUT BANNER */}
            <div
              onClick={() => {
                BetaAnalyticsService.track('TODAY_PLAN_OPENED', 'home');
                arcadeAudio.play('pop');
                setScreen('today');
              }}
              className="codedex-card cursor-pointer"
              style={{
                marginTop: '14px',
                padding: '16px 18px',
                background: 'linear-gradient(135deg, #10162B 0%, #17213E 100%)',
                border: '2.5px solid #000000',
                borderRadius: '16px',
                boxShadow: '3.5px 3.5px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '28px', filter: 'drop-shadow(2px 2px 0px #000)' }}>🗺️</span>
                <div>
                  <span style={{ fontSize: '10px', fontStyle: 'italic', fontWeight: 900, color: '#8FDCE7', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block' }}>
                    {isTamil ? 'அஸ்பயர்1 உலக ஆய்வு வரைபடம்' : 'ASPIRE1 OVERWORLD EXPEDITION'}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 900, color: '#FFFFFF' }}>
                    {isTamil ? '4 ராஜ்ஜியங்கள் • S-வளைவுப் பாதை • மைல்கல் பரிசுப் பெட்டி' : '4 Overworld Kingdoms • S-Curve Trail • Milestone Chest'}
                  </span>
                </div>
              </div>
              <button
                className="codedex-btn codedex-btn-cyan font-headline"
                style={{
                  padding: '6px 14px',
                  fontSize: '11px',
                  fontWeight: 900,
                  border: '1.5px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                }}
              >
                <span>{isTamil ? 'திறக்க →' : 'ENTER MAP →'}</span>
              </button>
            </div>

            {/* 3. CONTEXTUAL SECONDARY DISCOVERY: BECAUSE YOU EXPLORED POLITY */}
            <section style={{ marginTop: '16px', marginBottom: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FFC759', border: '1.5px solid #000000' }} />
                <h2 className="font-headline font-black" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#FFC759', margin: 0 }}>
                  {isTamil ? 'நீங்கள் பயின்றதன் அடிப்படையில்' : 'BECAUSE YOU EXPLORED POLITY'}
                </h2>
              </div>

              <div
                onClick={() => {
                  arcadeAudio.play('pop');
                  setScreen('smart-library');
                  if (typeof window !== 'undefined') {
                    const url = new URL(window.location.href);
                    url.searchParams.set('book', 'book-dpsp-duties');
                    window.history.replaceState({}, '', url.toString());
                  }
                }}
                className="codedex-card cursor-pointer"
                style={{
                  padding: '16px 18px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #0E1424 0%, #151C33 100%)',
                  border: '2.5px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '52px',
                      borderRadius: '6px',
                      background: 'linear-gradient(135deg, #FFC759 0%, #151C33 100%)',
                      border: '2px solid #000000',
                      boxShadow: '2.5px 2.5px 0px #000000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#000',
                      fontWeight: 900,
                      fontSize: '18px',
                    }}
                  >
                    📖
                  </div>
                  <div>
                    <span
                      className="codedex-pill font-headline"
                      style={{
                        background: '#FFC759',
                        color: '#000',
                        fontSize: '9px',
                        fontWeight: 900,
                        border: '1.5px solid #000000',
                        boxShadow: '1px 1px 0px #000000',
                        marginBottom: '4px',
                        padding: '1px 6px',
                      }}
                    >
                      RECOMMENDED ASPIRE1 BOOK
                    </span>
                    <h3 className="font-headline font-black" style={{ fontSize: '14px', color: '#FFFFFF', margin: '4px 0 2px 0' }}>
                      Article 32 Writs & Landmark Cases
                    </h3>
                    <p style={{ fontSize: '12px', color: '#94A3B8', margin: 0 }}>
                      Habeas Corpus, Mandamus, Quo-Warranto, and recent Prelims assertion questions.
                    </p>
                  </div>
                </div>
                <button
                  className="codedex-btn codedex-btn-gold font-headline"
                  style={{
                    fontSize: '12px',
                    fontWeight: 900,
                    padding: '8px 16px',
                    minHeight: '40px',
                    whiteSpace: 'nowrap',
                    border: '1.5px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  <span>{isTamil ? 'திறக்க →' : 'Read Volume →'}</span>
                </button>
              </div>
            </section>

            {/* 4. CO-LEARNING COMMUNITY PULSE: Learn Together */}
            <section style={{ marginTop: '16px', marginBottom: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', border: '1.5px solid #000000' }} />
                  <h2 className="font-headline font-black" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#10B981', margin: 0 }}>
                    {isTamil ? 'கூட்டுப் படிப்பு நேரலை' : 'CO-LEARNING COMMUNITY PULSE'}
                  </h2>
                </div>
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    openStudyCircles();
                  }}
                  className="font-headline"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#FFC759',
                    fontSize: '12px',
                    fontWeight: 900,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '8px 12px',
                    minHeight: '38px',
                  }}
                >
                  <span>{isTamil ? 'அனைத்து வட்டங்கள் →' : 'All Circles →'}</span>
                </button>
              </div>

              <div
                className="codedex-card"
                style={{
                  padding: '14px 18px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #0E1424 0%, #151C33 100%)',
                  border: '2.5px solid #000000',
                  boxShadow: '3.5px 3.5px 0px #000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981', border: '1.5px solid #000000', boxShadow: '0 0 8px #10B981' }} />
                  <span style={{ fontSize: '12px', color: '#FFFFFF', fontWeight: 700 }}>
                    {isTamil
                      ? '18 சக தேர்வர்கள் தற்போது இந்திய ஆட்சியியல் பயில்கின்றனர்.'
                      : '18 serious aspirants are preparing Indian Polity right now.'}
                  </span>
                </div>
                <button
                  onClick={() => {
                    arcadeAudio.play('buttonPress');
                    openStudyCircles();
                  }}
                  className="codedex-btn codedex-btn-green font-headline"
                  style={{
                    fontSize: '11px',
                    fontWeight: 900,
                    padding: '6px 14px',
                    border: '1.5px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  <span>{isTamil ? 'இணை →' : 'Join Room →'}</span>
                </button>
              </div>
            </section>

            {/* 5. SMALL SUPPORTING STATE */}
            <div
              data-testid="supporting-state-bar"
              className="codedex-card"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                marginTop: '14px',
                padding: '12px 16px',
                borderRadius: '14px',
                background: '#0F172A',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '11px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span className="font-headline font-black" style={{ color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {isTamil ? 'துணை நிலை:' : 'Supporting:'}
                </span>
                <button
                  onClick={() => {
                    startPracticeSession({
                      mode: 'REVISION_PRACTICE',
                      topicId: 'fundamental-rights',
                      titleEn: 'Spaced Retention Review',
                      titleTa: 'இடைவெளி மீளாய்வு',
                      questionCount: 5,
                    });
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '8px 12px',
                    minHeight: '40px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: prepState.supportingState.revisionDueCount > 0 ? '#FFC759' : '#94A3B8',
                    fontWeight: 800,
                  }}
                >
                  {isTamil ? `மீளாய்வு · ${prepState.supportingState.revisionDueCount}` : `Revision due · ${prepState.supportingState.revisionDueCount}`}
                </button>
                <span style={{ color: '#334155' }}>|</span>
                <button
                  onClick={() => {
                    if (attentionItems.length > 0) {
                      handleAttentionActionClick(attentionItems[0]);
                    }
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '8px 12px',
                    minHeight: '40px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: prepState.supportingState.needsAttentionCount > 0 ? '#EF4444' : '#94A3B8',
                    fontWeight: 800,
                  }}
                >
                  {isTamil ? `கவனம் தேவை · ${prepState.supportingState.needsAttentionCount}` : `Needs attention · ${prepState.supportingState.needsAttentionCount}`}
                </button>
                <span style={{ color: '#334155' }}>|</span>
                <button
                  onClick={() => setScreen('exam-readiness')}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '8px 12px',
                    minHeight: '40px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: '#94A3B8',
                    fontWeight: 800,
                  }}
                >
                  {isTamil ? `அடுத்த மைல்கல் · ${prepState.supportingState.nextMilestoneTitleTa}` : `Next milestone · ${prepState.supportingState.nextMilestoneTitleEn}`}
                </button>
              </div>

              <button
                onClick={() => setScreen('exam-readiness')}
                className="font-headline font-black"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#FFC759',
                  fontSize: '11px',
                  padding: '8px 12px',
                  minHeight: '40px',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                {isTamil ? 'தயார்நிலை அறிக்கை →' : 'Readiness →'}
              </button>
            </div>
          </section>

          {/* 2.4 ASPIRE CIRCLES CO-LEARNING SUPPORTING CAPSULE */}
          <section
            style={{
              marginBottom: '16px',
              background: '#0F172A',
              border: '2.5px solid #000000',
              borderLeft: '6px solid #10B981',
              boxShadow: '4px 4px 0px #000000',
              borderRadius: '16px',
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
            }}
            className="codedex-card"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#10B981',
                  border: '1.5px solid #000000',
                  boxShadow: '0 0 8px #10B981',
                  display: 'inline-block',
                }}
              />
              <span style={{ color: '#CBD5E1', fontWeight: 650 }}>
                <strong style={{ color: '#FFC759' }} className="font-headline font-bold">Aspire Circles</strong> ·{' '}
                {isTamil ? 'கூட்டுக் கற்றல் & அமைதியான படிப்பு அறைகள்' : 'Co-learning & focused study rooms'}
              </span>
            </div>

            <button
              onClick={() => {
                arcadeAudio.play('click');
                openStudyCircles();
              }}
              aria-label="Open Aspire Circles"
              className="codedex-btn codedex-btn-green font-headline"
              style={{
                borderRadius: '8px',
                border: '2px solid #000000',
                boxShadow: '2.5px 2.5px 0px #000000',
                fontSize: '12px',
                fontWeight: 900,
                padding: '8px 16px',
                minHeight: '40px',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <span>{isTamil ? 'மற்றவர்களுடன் படி →' : 'Study With Others →'}</span>
            </button>
          </section>

          {/* 2.5 STAGE 4 ADAPTIVE INTELLIGENCE: NEEDS ATTENTION & STRENGTHENED */}
          <NeedsAttentionCard
            attentionItems={attentionItems}
            strengthenedItems={strengthenedItems}
            onActionClick={handleAttentionActionClick}
            isTamil={isTamil}
          />


        </div>

        {/* RIGHT COLUMN: Executive Academic Companion & Habit Formation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
          {/* 7-Day Visual Daily Streak & Habit Tracker (Desktop Position) */}
          <div className="show-on-desktop">
            <WeeklyHabitTracker onStartMove={handleContinueAction} />
          </div>

          {/* AI Teacher 24/7 Doubt Assistant Capsule (Replaces Circles) */}
          <div
            className="ai-teacher-companion-capsule codedex-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              padding: '16px 18px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #1E1B4B 0%, #13172E 100%)',
              border: '2.5px solid #000000',
              boxShadow: '4px 4px 0px #000000',
              fontSize: '11px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#10B981',
                  border: '1.5px solid #000000',
                  boxShadow: '0 0 8px #10B981',
                  display: 'inline-block',
                }}
              />
              <div>
                <span className="font-headline font-black" style={{ color: '#FFFFFF', display: 'block', fontSize: '13px' }}>
                  AI Teacher 24/7 🎓
                </span>
                <span style={{ color: '#CBD5E1', fontSize: '11px' }}>
                  {isTamil ? 'சந்தேகங்கள், நினைவுக் குறிப்புகள் & சமச்சீர் விளக்கம்' : 'Ask doubts, mnemonics & instant Samacheer answers'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setScreen('ai-coach')}
              aria-label="Open AI Teacher"
              className="codedex-btn codedex-btn-gold font-headline"
              style={{
                borderRadius: '8px',
                border: '2px solid #000000',
                boxShadow: '2.5px 2.5px 0px #000000',
                fontSize: '12px',
                fontWeight: 900,
                padding: '8px 16px',
                minHeight: '40px',
                whiteSpace: 'nowrap',
              }}
            >
              <span>{isTamil ? 'கேட்க →' : 'Ask Teacher →'}</span>
            </button>
          </div>

          {/* 3. SUPPORTING TOOLS (Subordinate, Quiet Academic Tools) */}
          <section style={{ marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Sparkles size={14} color="#FFC759" />
              <h2 className="font-headline font-black" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#FFC759', margin: 0 }}>
                {isTamil ? 'துணை கருவிகள்' : 'SUPPORTING TOOLS'}
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* Action 1: Continue Reading In-Progress Book (Pick up where you left off) */}
              <div
                onClick={() => {
                  if (activeReaderBook) {
                    openBookReader(activeReaderBook, activeReaderStandard, activeReaderChapterId);
                  } else {
                    setScreen('smart-library');
                  }
                }}
                className="codedex-card cursor-pointer"
                style={{
                  padding: '16px 18px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #141B2D 0%, #0E1424 100%)',
                  border: '2.5px solid #000000',
                  borderLeft: '6px solid #FFC759',
                  boxShadow: '4px 4px 0px #000000',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  transition: 'transform 0.15s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    className="codedex-pill font-headline"
                    style={{
                      fontSize: '9px',
                      fontWeight: 900,
                      textTransform: 'uppercase',
                      background: '#FFC759',
                      color: '#000000',
                      border: '1.5px solid #000000',
                      boxShadow: '1.5px 1.5px 0px #000000',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '2px 8px',
                    }}
                  >
                    <BookMarked size={12} /> {isTamil ? 'தொடர் வாசிப்பு' : 'PICK UP WHERE YOU LEFT OFF'}
                  </span>
                  <span
                    className="codedex-pill font-mono"
                    style={{
                      fontSize: '9px',
                      color: '#000000',
                      background: '#10B981',
                      border: '1.5px solid #000000',
                      boxShadow: '1.5px 1.5px 0px #000000',
                      fontWeight: 900,
                      textTransform: 'uppercase',
                      padding: '2px 8px',
                    }}
                  >
                    65% Read
                  </span>
                </div>
                <h3 className="font-headline font-black" style={{ fontSize: '14px', color: '#FFFFFF', margin: 0 }}>
                  {activeReaderBook ? (isTamil ? activeReaderBook.titleTa : activeReaderBook.titleEn) : (isTamil ? 'பொதுத் தமிழ் முதன்மை நூல் (6 - 12ஆம் வகுப்பு)' : 'General Tamil Master Book (Class 6th–12th)')}
                </h3>
                <p style={{ fontSize: '11px', color: '#CBD5E1', margin: 0, lineHeight: 1.4 }}>
                  {activeReaderStandard || '10th'} Standard • Chapter 3: {isTamil ? 'அடிப்படை உரிமைகள் & பேராணைகள்' : 'Fundamental Rights & Writs'}
                </p>
                <div style={{ marginTop: '4px' }}>
                  <button
                    className="codedex-btn codedex-btn-gold font-headline"
                    style={{
                      padding: '8px 16px',
                      minHeight: '40px',
                      fontSize: '12px',
                      fontWeight: 900,
                      borderRadius: '8px',
                      border: '1.5px solid #000000',
                      boxShadow: '1.5px 1.5px 0px #000000',
                    }}
                  >
                    <span>{isTamil ? 'தொடர்ந்து படிக்க →' : 'Resume Reading →'}</span>
                  </button>
                </div>
              </div>

              {/* Action 2: Practice Verified PYQs */}
              <div
                onClick={() => setScreen('pyq-archive')}
                className="codedex-card cursor-pointer"
                style={{
                  padding: '16px 18px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #141B2D 0%, #0E1424 100%)',
                  border: '2.5px solid #000000',
                  borderLeft: '6px solid #10B981',
                  boxShadow: '4px 4px 0px #000000',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  transition: 'transform 0.15s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    className="codedex-pill font-headline"
                    style={{
                      fontSize: '9px',
                      fontWeight: 900,
                      textTransform: 'uppercase',
                      background: '#10B981',
                      color: '#000000',
                      border: '1.5px solid #000000',
                      boxShadow: '1.5px 1.5px 0px #000000',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '2px 8px',
                    }}
                  >
                    <Award size={12} /> {isTamil ? 'தேர்வு காப்பகம்' : 'Official Archive'}
                  </span>
                  <span style={{ fontSize: '9px', color: '#94A3B8', fontWeight: 800 }}>Verified PYQs</span>
                </div>
                <h3 className="font-headline font-black" style={{ fontSize: '14px', color: '#FFFFFF', margin: 0 }}>
                  {isTamil ? 'அதிகாரப்பூர்வ முந்தைய வினாக்கள்' : 'Authenticated PYQs'}
                </h3>
                <p style={{ fontSize: '11px', color: '#CBD5E1', margin: 0, lineHeight: 1.4 }}>
                  {isTamil
                    ? 'தேர்வாணைய வினாக்கள், பொறிகள் மற்றும் கற்பித்தல் முறை வழிகாட்டி.'
                    : 'Unit-wise authenticated questions, distractor traps and Teach Me mode.'}
                </p>
                <div style={{ marginTop: '4px' }}>
                  <button
                    className="codedex-btn codedex-btn-green font-headline"
                    style={{
                      padding: '8px 16px',
                      minHeight: '40px',
                      fontSize: '12px',
                      fontWeight: 900,
                      borderRadius: '8px',
                      border: '1.5px solid #000000',
                      boxShadow: '1.5px 1.5px 0px #000000',
                    }}
                  >
                    <span>{isTamil ? 'காப்பகத்தைத் திறக்க →' : 'Browse PYQs →'}</span>
                  </button>
                </div>
              </div>

              {/* Action 3: Ask Aspire AI Study Mentor */}
              <div
                onClick={() => {
                  if (openAiTeacher) {
                    openAiTeacher({
                      entryPoint: 'GLOBAL_ACTION',
                      topicTitle: isTamil ? 'பொது அறிவு வழிகாட்டி' : 'General Studies Mentor',
                      language: isTamil ? 'ta' : 'en',
                    });
                  }
                }}
                className="codedex-card cursor-pointer"
                style={{
                  padding: '16px 18px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #141B2D 0%, #0E1424 100%)',
                  border: '2.5px solid #000000',
                  borderLeft: '6px solid #8B5CF6',
                  boxShadow: '4px 4px 0px #000000',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  transition: 'transform 0.15s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    className="codedex-pill font-headline"
                    style={{
                      fontSize: '9px',
                      fontWeight: 900,
                      textTransform: 'uppercase',
                      background: '#8B5CF6',
                      color: '#FFFFFF',
                      border: '1.5px solid #000000',
                      boxShadow: '1.5px 1.5px 0px #000000',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '2px 8px',
                    }}
                  >
                    <Sparkles size={12} /> {isTamil ? 'AI வழிகாட்டி' : 'AI Study Coach'}
                  </span>
                  <span style={{ fontSize: '9px', color: '#94A3B8', fontWeight: 800 }}>Adaptive</span>
                </div>
                <h3 className="font-headline font-black" style={{ fontSize: '14px', color: '#FFFFFF', margin: 0 }}>
                  {isTamil ? 'ஆஸ்பயர் AI வழிகாட்டி' : 'Ask Aspire AI'}
                </h3>
                <p style={{ fontSize: '11px', color: '#CBD5E1', margin: 0, lineHeight: 1.4 }}>
                  {isTamil
                    ? 'பாட சந்தேகங்கள், நினைவுக்குறிப்புகள் மற்றும் தேர்வாணைய தந்திரங்களை அறியுங்கள்.'
                    : 'Syllabus concept explanations, mnemonics and distractor traps.'}
                </p>
                <div style={{ marginTop: '4px' }}>
                  <button
                    className="codedex-btn codedex-btn-cyan font-headline"
                    style={{
                      padding: '8px 16px',
                      minHeight: '40px',
                      fontSize: '12px',
                      fontWeight: 900,
                      borderRadius: '8px',
                      border: '1.5px solid #000000',
                      boxShadow: '1.5px 1.5px 0px #000000',
                    }}
                  >
                    <span>{isTamil ? 'வழிகாட்டியைத் திறக்க →' : 'Consult AI Coach →'}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 6. EXAM CALM HORIZON & WHAT CHANGED CARD */}
          <section style={{ marginBottom: '14px' }}>
            <WhatChangedCard />
          </section>
        </div>
      </div>

      {/* Screen Switcher Drawer for QA */}
      {isDevMode && (
        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <button
            onClick={() => setShowQuickNavigation(true)}
            className="codedex-btn"
            style={{
              background: '#1E293B',
              border: '2px solid #000000',
              boxShadow: '3px 3px 0px #000000',
              borderRadius: '10px',
              padding: '8px 16px',
              color: '#FFFFFF',
              fontSize: '11px',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <SlidersHorizontal size={13} color="#FFC759" />
            <span>Screen Switcher (Dev Mode)</span>
          </button>
        </div>
      )}

      {showQuickNavigation && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(6px)',
            zIndex: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowQuickNavigation(false);
          }}
        >
          <div
            className="codedex-card-raised"
            style={{
              background: '#0F172A',
              padding: '20px',
              borderRadius: '16px',
              border: '3px solid #000000',
              boxShadow: '8px 8px 0px #000000',
              maxWidth: '420px',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', borderBottom: '2px solid #000000', paddingBottom: '10px' }}>
              <span className="font-headline" style={{ fontWeight: 900, fontSize: '15px', color: '#FFFFFF' }}>QA Screen Switcher</span>
              <button
                onClick={() => setShowQuickNavigation(false)}
                className="codedex-btn codedex-btn-dark"
                aria-label="Close navigation switcher"
                style={{
                  width: '40px',
                  height: '40px',
                  minWidth: '40px',
                  minHeight: '40px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFF',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
              {['home', 'today', 'smart-library', 'learn', 'practice', 'exam-calendar', 'ai-coach', 'profile', 'settings'].map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setScreen(s as any);
                    setShowQuickNavigation(false);
                  }}
                  className="codedex-btn"
                  style={{
                    padding: '9px 12px',
                    borderRadius: '8px',
                    background: '#1E293B',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    color: '#FFFFFF',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                    textAlign: 'left',
                  }}
                >
                  {s.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Stage 4: Why This Modal */}
      <WhyThisModal
        isOpen={isWhyThisOpen}
        onClose={() => setIsWhyThisOpen(false)}
        recommendation={adaptiveRec}
        onExecute={() => {
          setIsWhyThisOpen(false);
          handleExecuteAdaptiveRec();
        }}
        isTamil={isTamil}
      />

      {/* Stage 4: Teach Me Modal (Adaptive Strategy) */}
      {selectedTeachMeConcept && (
        <TeachMeModal
          concept={selectedTeachMeConcept}
          subject="Indian Polity"
          topic={adaptiveRec.topicId || 'fundamental-rights'}
          questionContext={{
            questionText: `Repair session for concept: ${selectedTeachMeConcept}`,
            correctOption: 'Comprehensive concept grounding',
            mistakeType: teachMeMistakeType || 'CONCEPT_GAP',
          }}
          isOpen={isTeachMeModalOpen}
          onClose={() => {
            setIsTeachMeModalOpen(false);
            setSelectedTeachMeConcept(null);
          }}
          onMasteryAchieved={() => {
            setIsTeachMeModalOpen(false);
            setSelectedTeachMeConcept(null);
          }}
          onRetestRequested={(concept) => {
            setIsTeachMeModalOpen(false);
            setSelectedTeachMeConcept(null);
            startPracticeSession({
              mode: 'TIMED_MICRO_TEST',
              topicId: adaptiveRec.topicId || 'fundamental-rights',
              titleEn: `Retest: ${concept}`,
              titleTa: `மீள்பரீட்சை: ${concept}`,
              questionCount: 3,
            });
          }}
        />
      )}
      {/* Live AI Daily Test Modal */}
      <DailyAiTestModal
        isOpen={isDailyAiTestOpen}
        onClose={() => setIsDailyAiTestOpen(false)}
        initialTrack={dailyAiTestTrack}
      />

      {/* Subject & Unit-Wise Progress Breakdown Modal (Portaled to body to prevent transform/backdrop-filter freeze) */}
      {isSubjectModalOpen && typeof document !== 'undefined' && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.80)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
          onClick={() => setIsSubjectModalOpen(false)}
        >
          <div
            className="codedex-card-raised"
            style={{
              background: 'var(--bg-surface)',
              color: 'var(--text-primary)',
              border: '2.5px solid #000000',
              borderRadius: '20px',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '8px 8px 0px #000000',
              padding: '24px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', paddingBottom: '14px', borderBottom: '2px solid #000000' }}>
              <div>
                <span className="codedex-pill font-headline" style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', background: '#FFC759', color: '#000000', border: '1.5px solid #000', boxShadow: '1.5px 1.5px 0px #000', padding: '2px 8px' }}>
                  {isTamil ? 'பாடத்திட்ட முழு முன்னேற்றம்' : 'SYLLABUS MASTERY BREAKDOWN'}
                </span>
                <h2 className="font-headline font-black" style={{ fontSize: '20px', color: '#FFFFFF', margin: '6px 0 0 0' }}>
                  {isTamil ? 'பாடம் மற்றும் அலகுகள் வாரியான நிறைவு நிலை' : 'Subject & Unit-Wise Progress'}
                </h2>
              </div>
              <button
                onClick={() => setIsSubjectModalOpen(false)}
                className="codedex-btn codedex-btn-dark"
                aria-label="Close subject progress breakdown"
                style={{
                  borderRadius: '12px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  width: '40px',
                  height: '40px',
                  minWidth: '40px',
                  minHeight: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 0,
                  flexShrink: 0,
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {SUBJECT_BREAKDOWN_LIST.map((subj) => (
                <div
                  key={subj.id}
                  className="codedex-card"
                  style={{
                    background: '#141B2D',
                    border: '2px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                    borderRadius: '14px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: subj.color, border: '1.5px solid #000' }} />
                      <span className="font-headline font-black" style={{ fontSize: '13px', color: '#FFFFFF' }}>
                        {isTamil ? subj.nameTa : subj.nameEn}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 700 }}>{subj.completedUnits}</span>
                      <span
                        className="codedex-pill font-mono"
                        style={{
                          fontSize: '11px',
                          fontWeight: 900,
                          color: '#000000',
                          background: subj.color,
                          padding: '2px 8px',
                          border: '1.5px solid #000000',
                          boxShadow: '1.5px 1.5px 0px #000000',
                        }}
                      >
                        {subj.progressPercent}%
                      </span>
                    </div>
                  </div>

                  {/* Progress track */}
                  <div style={{ width: '100%', height: '8px', borderRadius: '6px', background: '#0A0E1A', border: '1.5px solid #000000', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${subj.progressPercent}%`,
                        height: '100%',
                        borderRadius: '4px',
                        background: subj.color,
                        transition: 'width 0.4s ease',
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '2px' }}>
                    <span style={{ fontSize: '10px', color: '#CBD5E1', fontWeight: 650 }}>
                      ⚖️ {subj.weightage}
                    </span>
                    <button
                      onClick={() => {
                        setIsSubjectModalOpen(false);
                        startPracticeSession({
                          mode: 'TOPIC_PRACTICE',
                          topicId: subj.topicId,
                          titleEn: subj.nameEn,
                          titleTa: subj.nameTa,
                          questionCount: 10,
                        });
                      }}
                      className="codedex-btn codedex-btn-gold font-headline"
                      style={{
                        padding: '4px 10px',
                        fontSize: '11px',
                        fontWeight: 900,
                        borderRadius: '6px',
                        border: '1.5px solid #000000',
                        boxShadow: '1.5px 1.5px 0px #000000',
                      }}
                    >
                      <span>{isTamil ? 'பயிற்சி செய்க →' : 'Practice Unit →'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <button
                onClick={() => {
                  setIsSubjectModalOpen(false);
                  setScreen('learn');
                }}
                className="codedex-btn codedex-btn-gold font-headline"
                style={{
                  padding: '10px 24px',
                  fontWeight: 900,
                  fontSize: '13px',
                  borderRadius: '12px',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                }}
              >
                {isTamil ? 'முழுப் பாடத்திட்ட அட்டவணையைத் திறக்க' : 'Open Full Syllabus Explorer'}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
