import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { DailyPlanTask } from '../../types';
import { TaskReasonModal } from './TaskReasonModal';
import { TimeAdjustModal } from './TimeAdjustModal';
import { WeeklyReviewModal } from './WeeklyReviewModal';
import { CodedexQuestModal } from './CodedexQuestModal';
import { RealmMediaBanner } from './RealmMediaBanner';
import { GoogleFlowStudioModal } from '../common/GoogleFlowStudioModal';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';
import {
  Play,
  ArrowLeft,
  Zap,
  CheckCircle2,
  Lock,
  Gift,
  Sparkles,
  Clock,
  Flame,
  BookOpen,
  Award,
  Check,
  Target,
  Sliders,
} from 'lucide-react';

export const DailyPlanPage: React.FC = () => {
  const {
    uiLanguage,
    learningLanguage,
    setScreen,
    goBack,
    targetYear,
    streakDays,
    xpPoints,
    planTasks,
    planSummary,
    weeklyDays,
    weeklyReview,
    targetStudyMinutes,
    completePlanTask,
    skipPlanTask,
    reschedulePlanTask,
    compressPlanToDuration,
    triggerGuiltFreeRecalculation,
    startLearningSession,
    navigateToTopic,
    startPracticeSession,
    openAiTeacher,
    fixedCommitmentTier,
    setFixedCommitmentTier,
    addXp,
  } = useApp();

  const [activeReasonTask, setActiveReasonTask] = useState<DailyPlanTask | null>(null);
  const [showTimeModal, setShowTimeModal] = useState<boolean>(false);
  const [showWeeklyModal, setShowWeeklyModal] = useState<boolean>(false);
  const [planViewMode, setPlanViewMode] = useState<'path' | 'cards'>('path');
  const [chestOpened, setChestOpened] = useState<boolean>(false);
  const [chestBonusClaimed, setChestBonusClaimed] = useState<boolean>(false);
  const [selectedQuestTask, setSelectedQuestTask] = useState<{ task: DailyPlanTask; index: number } | null>(null);
  const [selectedRealm, setSelectedRealm] = useState<'polity' | 'sangam' | 'aptitude' | 'geography'>('polity');
  const [showFlowStudio, setShowFlowStudio] = useState<boolean>(false);

  const CODEDEX_REALMS = [
    {
      id: 'polity' as const,
      nameEn: 'Citadel of Indian Polity',
      nameTa: 'இந்திய அரசியல் சாசனக் கோட்டை',
      icon: '🏛️',
      color: '#8FDCE7',
      badge: 'REALM I',
      descEn: 'Constitutional Articles, Writs & Landmark Judicial Rulings',
      descTa: 'அரசியலமைப்புச் சரத்துகள், பேராணைகள் & தீர்ப்புகள்',
    },
    {
      id: 'sangam' as const,
      nameEn: 'Sangam Realm of Tamil Culture',
      nameTa: 'சங்க காலத் தமிழ் இலக்கியப் பெருவெளி',
      icon: '📜',
      color: '#FFC759',
      badge: 'REALM II',
      descEn: 'Ancient Literature, Thirukkural, Epics & Archeological Heritage',
      descTa: 'சங்க இலக்கியம், திருக்குறள், காப்பியங்கள் & தொல்லியல்',
    },
    {
      id: 'aptitude' as const,
      nameEn: 'Aptitude & Mental Arena',
      nameTa: 'திறனறிவு & கணிதக் களம்',
      icon: '⚔️',
      color: '#3BCA6D',
      badge: 'REALM III',
      descEn: 'Logical Reasoning, Simplification, Percentages & Mental Agility',
      descTa: 'தர்க்கவியல், சுருக்குதல், விழுக்காடு & மனத்திறன்',
    },
    {
      id: 'geography' as const,
      nameEn: 'Geo-Ecology Highlands',
      nameTa: 'புவியியல் & இயற்கை வளப் பீடபூமி',
      icon: '🌿',
      color: '#A78BFA',
      badge: 'REALM IV',
      descEn: 'Physical Geography, Monsoon Dynamics & Tamil Nadu Ecology',
      descTa: 'இயற்கை அமைப்பு, பருவமழை & தமிழகப் புவியியல்',
    },
  ];

  const isTamil = uiLanguage === 'ta';

  // Duolingo-style Fixed Goal Commitment Tiers
  const FIXED_COMMITMENT_TIERS = [
    {
      tier: 'CASUAL' as const,
      labelEn: 'Casual',
      labelTa: 'எளிய முறை',
      minutes: 15,
      stepsCount: 2,
      multiplier: '1.0x',
      xpPotential: '+60 XP',
      descEn: '2 quick micro-steps • Fast recall & daily streak check',
      descTa: '2 விரைவுப் படிகள் • அன்றாடத் தொடர்ச்சியைத் தக்கவைக்க',
      icon: '⚡',
      color: '#10B981',
    },
    {
      tier: 'REGULAR' as const,
      labelEn: 'Regular',
      labelTa: 'வழக்கமான முறை',
      minutes: 30,
      stepsCount: 4,
      multiplier: '1.2x',
      xpPotential: '+120 XP',
      descEn: '4 balanced steps • Concept mastery, blitz sprint & trap fix',
      descTa: '4 சமநிலைப் படிகள் • கருத்து விளக்கம், விரைவுப் பயிற்சி & பிழை நீக்கம்',
      icon: '🎯',
      color: '#D6A84F',
    },
    {
      tier: 'SERIOUS' as const,
      labelEn: 'Serious',
      labelTa: 'தீவிர முறை',
      minutes: 60,
      stepsCount: 6,
      multiplier: '1.5x',
      xpPotential: '+220 XP',
      descEn: '6 rigorous steps • Deep concept study, PYQs & unit drills',
      descTa: '6 ஆழமான படிகள் • முழு வினாக்கள் ஆய்வு & அலகுத் தேர்வுகள்',
      icon: '🚀',
      color: '#F97316',
    },
    {
      tier: 'INTENSE' as const,
      labelEn: 'Intense',
      labelTa: 'முழு வேக முறை',
      minutes: 120,
      stepsCount: 8,
      multiplier: '2.0x',
      xpPotential: '+450 XP',
      descEn: '8 mastery steps • Comprehensive syllabus sprint & boss test',
      descTa: '8 முதன்மைப் படிகள் • முழுப் பாடத்திட்ட விரைவு ஓட்டம் & இறுதித் தேர்வு',
      icon: '🔥',
      color: '#EF4444',
    },
  ];

  // Identify the single dominant UP NEXT task
  const upNextTask = planTasks.find(t => t.priority === 'UP_NEXT' && t.status === 'NOT_STARTED')
    || planTasks.find(t => t.status === 'NOT_STARTED')
    || null;

  // Filter remaining tasks
  const remainingTasks = planTasks.filter(t => t.id !== upNextTask?.id);

  // Direct action launcher
  const handleStartTask = (task: DailyPlanTask) => {
    if (task.type === 'weakness_fix' && openAiTeacher) {
      openAiTeacher({
        entryPoint: 'DAILY_PLAN',
        topicId: task.topicId || 'polity_unit5_fr',
        topicTitle: isTamil ? task.titleTa : task.titleEn,
        conceptId: task.titleEn,
        conceptTitle: isTamil ? task.titleTa : task.titleEn,
        mistakeCategory: 'CONCEPT_GAP',
        language: isTamil ? 'ta' : 'en',
      });
      return;
    }

    if (task.type === 'learn' || task.type === 'academy_sync') {
      startLearningSession(task.topicId || 'fundamental-rights');
    } else if (task.type === 'practice' || task.type === 'weakness_fix') {
      startPracticeSession({
        mode: task.type === 'weakness_fix' ? 'WEAKNESS' : 'CONTINUE',
        titleEn: task.titleEn,
        titleTa: task.titleTa,
        questionCount: 5,
        topicId: task.topicId || 'polity_unit5_fr',
      });
    } else if (task.type === 'revision') {
      setScreen('learn');
    } else if (task.type === 'daily_quiz') {
      startPracticeSession({
        mode: 'DAILY_CHALLENGE',
        titleEn: task.titleEn,
        titleTa: task.titleTa,
        questionCount: 5,
        timeLimitMinutes: 10,
      });
    } else {
      completePlanTask(task.id);
    }
  };

  const completedCount = planTasks.filter(t => t.status === 'COMPLETED').length;
  const progressPercent = Math.round((completedCount / planTasks.length) * 100);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-6 pb-28 text-[var(--text-primary)] page-enter-motion matiks-grid-bg relative" style={{ boxSizing: 'border-box' }}>
      {/* 1. Executive Workspace Header Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          marginBottom: '24px',
          paddingBottom: '16px',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            onClick={goBack}
            className="codedex-btn codedex-btn-dark"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              boxShadow: '3px 3px 0px #000000',
              padding: 0,
            }}
            aria-label="Back"
            title="Back"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="font-headline font-black text-xs uppercase tracking-wider text-[#FFC759]">
                {isTamil ? 'தனிப்பயன் படிப்புத் திட்டம்' : 'PERSONAL STUDY PLAN'}
              </span>
              <span
                className="codedex-pill"
                style={{
                  fontSize: '10px',
                  background: '#FFC759',
                  color: '#000000',
                  padding: '2px 8px',
                  fontWeight: 900,
                  boxShadow: '2px 2px 0px #000000',
                }}
              >
                TNPSC Group II ({targetYear})
              </span>
            </div>
            <h1 className="font-headline font-black text-2xl lg:text-3xl text-white tracking-tight mt-1 mb-0.5">
              {isTamil ? 'இன்றைய பயிற்சித் திட்டம்' : "Today's Plan"}
            </h1>
            <span className="font-mono text-xs text-[#FFC759] font-bold tracking-wider">
              {isTamil ? planSummary.dateTa : planSummary.date}
            </span>
          </div>
        </div>

        {/* Header Metric Badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            className="codedex-pill font-mono"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 18px',
              borderRadius: '12px',
              background: '#EF4444',
              color: '#000000',
              fontSize: '12px',
              fontWeight: 900,
              boxShadow: '3.5px 3.5px 0px #000000',
            }}
          >
            <span>🔥</span>
            <span>{streakDays > 0 ? `${streakDays}d Streak` : (isTamil ? 'நாள் 1' : 'Day 1')}</span>
          </div>
          <div
            className="codedex-pill font-mono"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 18px',
              borderRadius: '12px',
              background: '#FFC759',
              color: '#000000',
              fontSize: '12px',
              fontWeight: 900,
              boxShadow: '3.5px 3.5px 0px #000000',
            }}
          >
            <span>⭐</span>
            <span>{xpPoints} XP</span>
          </div>
        </div>
      </div>

      {/* 2. Executive Workspace Grid (2-Column Desktop Architecture) */}
      <div className="desktop-workspace-grid">
        {/* =========================================================
            LEFT COLUMN: Core Action Flow (Goals + UP NEXT + Tasks)
            ========================================================= */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
          {/* Guilt-Free Adjustment Notice (if active) */}
          {planSummary.isAdjustedForMissedDay ? (
            <div
              className="codedex-card"
              style={{
                padding: '16px 20px',
                borderRadius: '18px',
                background: '#0E1424',
                border: '2.5px solid #3BCA6D',
                boxShadow: '4px 4px 0px #000000',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <span style={{ fontSize: '22px' }}>🌿</span>
              <div style={{ flex: 1 }}>
                <span className="font-headline font-black text-xs text-[#3BCA6D] uppercase tracking-wider block">
                  {isTamil ? 'குற்றவுணர்ச்சியற்ற சரிசெய்தல் செயலில் உள்ளது' : 'Guilt-Free Adjustment Active'}
                </span>
                <p style={{ fontSize: '13px', color: '#CBD5E1', marginTop: '3px', lineHeight: 1.5 }}>
                  {isTamil ? planSummary.guiltFreeAdjustmentNoteTa : planSummary.guiltFreeAdjustmentNoteEn}
                </p>
              </div>
            </div>
          ) : null}

          {/* TODAY'S MISSION BRIEFING (Athletic Matiks Upgrade) */}
          <section>
            <div
              className="codedex-card-raised"
              style={{
                background: 'linear-gradient(135deg, #10162A 0%, #17203C 100%)',
                border: '3px solid #000000',
                boxShadow: '6px 6px 0px #000000',
                borderRadius: '22px',
                padding: '22px 24px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#A3E635', border: '1.5px solid #000000', boxShadow: '0 0 10px #A3E635' }} />
                  <span className="font-headline font-black text-xs uppercase tracking-wider text-[#FFC759]">
                    {isTamil ? 'இன்றைய பணி விவரம்' : "TODAY'S MISSION BRIEFING"}
                  </span>
                </div>
                <span
                  className="codedex-pill font-mono"
                  style={{
                    fontSize: '12px',
                    fontWeight: 900,
                    background: progressPercent === 100 ? '#3BCA6D' : '#FFC759',
                    color: '#000000',
                    padding: '3px 10px',
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  {completedCount}/{planTasks.length} {isTamil ? 'முடிந்தது' : 'Done'} ({progressPercent}%)
                </span>
              </div>
              <h2 className="font-headline font-black text-base text-white leading-relaxed mb-4" style={{ wordBreak: 'break-word' }}>
                {isTamil
                  ? 'அடிப்படை உரிமைகள் & பேராணைகள் தேர்ச்சி, DPSP பலவீனம் நீக்குதல், மற்றும் தமிழ் இலக்கணம் மறுஆய்வு.'
                  : 'Master Article 32 & Writs, resolve DPSP non-justiciability gap, and complete Tamil Grammar revision.'}
              </h2>
              <div>
                <ProgressBar progress={progressPercent} variant="gold" height={8} />
              </div>
            </div>
          </section>

          {/* Format Toggle: 3D Segmented Control */}
          <div
            className="codedex-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#0E1424',
              border: '2.5px solid #000000',
              boxShadow: '4px 4px 0px #000000',
              borderRadius: '18px',
              padding: '10px 16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="font-headline font-black text-xs text-[#94A3B8] uppercase tracking-wider">
                {isTamil ? 'பயிற்சி வடிவம்' : 'PLAN FORMAT'}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                onClick={() => {
                  setPlanViewMode('path');
                  arcadeAudio.play('pop');
                  arcadeAudio.haptic('light');
                }}
                className={planViewMode === 'path' ? 'codedex-btn codedex-btn-green' : 'codedex-btn codedex-btn-dark'}
                style={{
                  padding: '7px 16px',
                  fontSize: '12px',
                  borderRadius: '12px',
                  gap: '6px',
                  boxShadow: planViewMode === 'path' ? '3px 3px 0px #000' : '2px 2px 0px #000',
                }}
              >
                <span>🗺️</span>
                <span>{isTamil ? 'அஸ்பயர்1 வரைபடம்' : 'Aspire1 Quest Map'}</span>
              </button>
              <button
                onClick={() => {
                  setPlanViewMode('cards');
                  arcadeAudio.play('pop');
                  arcadeAudio.haptic('light');
                }}
                className={planViewMode === 'cards' ? 'codedex-btn codedex-btn-gold' : 'codedex-btn'}
                style={{
                  padding: '7px 16px',
                  fontSize: '12px',
                  borderRadius: '12px',
                  gap: '6px',
                  background: planViewMode === 'cards' ? undefined : 'var(--bg-surface)',
                  color: planViewMode === 'cards' ? undefined : 'var(--text-primary)',
                  border: '2px solid #000000',
                  boxShadow: planViewMode === 'cards' ? '3px 3px 0px #000' : '2px 2px 0px #000',
                }}
              >
                <span>📋</span>
                <span>{isTamil ? 'பணி அட்டைகள்' : 'Task Cards'}</span>
              </button>
            </div>
          </div>

          {/* MODE 1: ASPIRE1 OVERWORLD RPG ADVENTURE MAP */}
          {planViewMode === 'path' ? (
            <section
              className="codedex-card-raised"
              style={{
                background: 'var(--card-bg)',
                border: '2.5px solid #000000',
                borderRadius: '24px',
                padding: '24px 20px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Retro Pixel Starfield / Grid Canvas Background */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: 'radial-gradient(circle at 1px 1px, var(--border-subtle) 1px, transparent 0)',
                  backgroundSize: '24px 24px',
                  pointerEvents: 'none',
                }}
              />

              {/* ASPIRE1 Realm Navigation Tabs */}
              <div style={{ position: 'relative', zIndex: 1, marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="codedex-pill" style={{ background: 'var(--codedex-gold)', color: '#111114' }}>
                      <span>👑</span>
                      <span>OVERWORLD REALMS</span>
                    </span>
                    <button
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setShowFlowStudio(true);
                      }}
                      className="codedex-btn codedex-btn-gold py-1 px-3 text-[11px] font-bold"
                      title="Open Google Flow Media Studio"
                    >
                      <span>🎬</span>
                      <span>FLOW STUDIO</span>
                    </button>
                    <span className="codedex-pill hidden sm:inline-flex" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
                      <span>LVL 4 ASPIRANT</span>
                    </span>
                  </div>
                  <div className="codedex-pill" style={{ background: 'var(--codedex-green)', color: '#111114' }}>
                    <span>⚡</span>
                    <span>{completedCount}/{planTasks.length} {isTamil ? 'வென்ற பணிகள்' : 'CONQUERED'}</span>
                  </div>
                </div>

                {/* Realm Carousel Selector */}
                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px' }}>
                  {CODEDEX_REALMS.map((realm) => {
                    const isSelected = selectedRealm === realm.id;
                    return (
                      <button
                        key={realm.id}
                        onClick={() => {
                          setSelectedRealm(realm.id);
                          arcadeAudio.play('pop');
                          arcadeAudio.haptic('light');
                        }}
                        className={`codedex-btn ${isSelected ? 'codedex-btn-cyan' : 'codedex-btn-dark'}`}
                        style={{
                          padding: '8px 16px',
                          minHeight: '40px',
                          fontSize: '12px',
                          whiteSpace: 'nowrap',
                          borderRadius: '12px',
                          boxShadow: isSelected ? '3px 3px 0px #000' : '2px 2px 0px #000',
                          flexShrink: 0,
                        }}
                      >
                        <span>{realm.icon}</span>
                        <span>{realm.badge}: {isTamil ? realm.nameTa : realm.nameEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Realm Header Banner */}
              {(() => {
                const currentRealm = CODEDEX_REALMS.find(r => r.id === selectedRealm) || CODEDEX_REALMS[0];
                return (
                  <div
                    className="codedex-realm-banner"
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      marginBottom: '28px',
                      background: 'linear-gradient(135deg, #10162A 0%, #17203C 100%)',
                      border: '2.5px solid #000000',
                      boxShadow: '4px 4px 0px #000000',
                    }}
                  >
                    {/* Google Flow Media Showcase Banner */}
                    <RealmMediaBanner realmId={selectedRealm} height={170} showOverlayText={false} className="mb-4" />

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '28px', filter: 'drop-shadow(2px 2px 0px #000)' }}>{currentRealm.icon}</span>
                        <div>
                          <span style={{ fontSize: '10px', fontWeight: 900, color: currentRealm.color, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                            {currentRealm.badge} • TNPSC SYLLABUS EXPEDITION
                          </span>
                          <h3 style={{ fontSize: '16px', fontWeight: 900, color: '#FFFFFF', margin: 0 }}>
                            {isTamil ? currentRealm.nameTa : currentRealm.nameEn}
                          </h3>
                        </div>
                      </div>
                      <div className="codedex-pill bg-[#FFC759] text-black">
                        <span>🎁</span>
                        <span>+50 XP CHEST</span>
                      </div>
                    </div>
                    <p style={{ fontSize: '12px', color: '#94A3B8', margin: '0 0 12px 0' }}>
                      {isTamil ? currentRealm.descTa : currentRealm.descEn}
                    </p>
                    {/* ASPIRE1 Segmented Tactical Progress Bar */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          flex: 1,
                          height: '12px',
                          background: '#0B0F1C',
                          border: '2px solid #000',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          position: 'relative',
                          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)',
                        }}
                      >
                        <div
                          className="codedex-stripes"
                          style={{
                            height: '100%',
                            width: `${progressPercent}%`,
                            background: 'linear-gradient(90deg, #3BCA6D 0%, #8FDCE7 100%)',
                            transition: 'width 0.4s ease',
                          }}
                        />
                      </div>
                      <span className="font-mono" style={{ fontSize: '12px', fontWeight: 900, color: '#3BCA6D' }}>
                        {progressPercent}%
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* ASPIRE1 Winding Overworld Adventure Trail */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0',
                  position: 'relative',
                  zIndex: 1,
                  padding: '10px 0',
                }}
              >
                {planTasks.map((task, index) => {
                  const isCompleted = task.status === 'COMPLETED';
                  const isActive = !isCompleted && (upNextTask?.id === task.id || (!upNextTask && index === 0));
                  const isLocked = !isCompleted && !isActive;

                  // ASPIRE1 S-curve winding trail offsets
                  const horizontalOffsets = ['0px', '-44px', '0px', '44px'];
                  const xOffset = horizontalOffsets[index % 4];

                  return (
                    <div
                      key={task.id}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        width: '100%',
                        position: 'relative',
                        marginBottom: '14px',
                      }}
                    >
                      {/* Chunky Neo-Brutalist Trail Connector */}
                      {index > 0 && (
                        <div
                          style={{
                            width: '8px',
                            height: '32px',
                            background: isCompleted
                              ? '#3BCA6D'
                              : isActive
                              ? 'linear-gradient(to bottom, #3BCA6D, #8FDCE7)'
                              : '#1A233C',
                            border: '2px solid #000000',
                            borderRadius: '4px',
                            boxShadow: '2px 2px 0px #000000',
                            marginBottom: '8px',
                          }}
                        />
                      )}

                      {/* Stepping Node with Card Container */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '16px',
                          width: '100%',
                          maxWidth: '540px',
                          transform: `translateX(${xOffset})`,
                          transition: 'transform 0.3s ease',
                        }}
                      >
                        {/* ASPIRE1 Trail Circular Quest Node Button */}
                        <div style={{ position: 'relative' }}>
                          {/* Pulsing Beacon Halo on Active Quest */}
                          {isActive && (
                            <div
                              style={{
                                position: 'absolute',
                                inset: '-10px',
                                borderRadius: '50%',
                                background: 'radial-gradient(circle, rgba(143, 220, 231, 0.45) 0%, transparent 70%)',
                                animation: 'pulse 1.8s infinite',
                                pointerEvents: 'none',
                              }}
                            />
                          )}

                          {/* Floating Bouncing Avatar Sprite on Active Node */}
                          {isActive && (
                            <div
                              className="quest-avatar-sprite"
                              style={{
                                position: 'absolute',
                                top: '-46px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                zIndex: 10,
                              }}
                            >
                              <div className="quest-speech-bubble">
                                {isTamil ? 'தொடங்கு ⚔️' : 'START HERE ⚔️'}
                              </div>
                              <span style={{ fontSize: '26px', marginTop: '2px', filter: 'drop-shadow(2px 2px 0px #000)' }}>
                                🧙‍♂️
                              </span>
                            </div>
                          )}

                          <button
                            onClick={() => {
                              setSelectedQuestTask({ task, index });
                              arcadeAudio.play('pop');
                              arcadeAudio.haptic('light');
                            }}
                            className={`quest-trail-node ${isCompleted ? 'quest-node-completed' : isActive ? 'quest-node-active' : 'quest-node-locked'}`}
                            title={`Quest #${index + 1}: ${task.subject} - ${isTamil ? task.titleTa : task.titleEn}`}
                          >
                            {isCompleted ? (
                              <span style={{ fontSize: '24px', fontWeight: 900, filter: 'drop-shadow(1px 1px 0px #000)' }}>⭐</span>
                            ) : isActive ? (
                              <Play size={26} style={{ fill: '#000000', stroke: '#000000', marginLeft: '3px' }} />
                            ) : (
                              <span style={{ fontSize: '20px' }}>🔒</span>
                            )}
                            <span
                              className="font-mono"
                              style={{
                                fontSize: '10px',
                                fontWeight: 900,
                                position: 'absolute',
                                bottom: '3px',
                                color: isActive ? '#000' : isCompleted ? '#FFF' : '#64748B',
                                textShadow: isCompleted ? '1px 1px 0px #000' : 'none',
                              }}
                            >
                              #{index + 1}
                            </span>
                          </button>
                        </div>

                        {/* ASPIRE1 Tactical Quest Flyout Card */}
                        <div
                          className="codedex-card"
                          onClick={() => {
                            setSelectedQuestTask({ task, index });
                            arcadeAudio.play('click');
                          }}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            background: isActive
                              ? '#12192F'
                              : isCompleted
                              ? 'rgba(59, 202, 109, 0.08)'
                              : '#0E1424',
                            border: isActive
                              ? '2.5px solid #8FDCE7'
                              : isCompleted
                              ? '2px solid #3BCA6D'
                              : '2px solid #000000',
                            borderRadius: '18px',
                            padding: '14px 16px',
                            cursor: 'pointer',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', marginBottom: '4px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span
                                className="codedex-pill"
                                style={{
                                  background: isActive ? '#8FDCE7' : isCompleted ? '#3BCA6D' : '#1C2540',
                                  color: isActive || isCompleted ? '#000000' : '#CBD5E1',
                                  padding: '2px 8px',
                                  fontSize: '10px',
                                }}
                              >
                                {task.subject}
                              </span>
                              <span className="font-mono" style={{ fontSize: '10px', color: '#94A3B8' }}>• {task.durationMinutes}m</span>
                            </div>
                            <span className="font-mono" style={{ fontSize: '11px', fontWeight: 900, color: '#FFC759' }}>
                              +{task.xpAward} XP
                            </span>
                          </div>

                          <h4
                            className="font-headline"
                            style={{
                              fontSize: '14px',
                              fontWeight: 900,
                              color: isCompleted ? '#94A3B8' : '#FFFFFF',
                              textDecoration: isCompleted ? 'line-through' : 'none',
                              margin: '0 0 4px 0',
                              lineHeight: 1.35,
                            }}
                          >
                            {isTamil ? task.titleTa : task.titleEn}
                          </h4>

                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginTop: '6px' }}>
                            <span style={{ fontSize: '11px', color: '#94A3B8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                              {isTamil ? task.subtitleTa : task.subtitleEn}
                            </span>
                            <div style={{ display: 'flex', gap: '8px' }}>
                              {!isCompleted ? (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleStartTask(task);
                                  }}
                                  className={`codedex-btn ${isActive ? 'codedex-btn-green' : 'codedex-btn-dark'}`}
                                  style={{
                                    padding: '5px 12px',
                                    fontSize: '11px',
                                    borderRadius: '8px',
                                    boxShadow: '2px 2px 0px #000',
                                  }}
                                >
                                  <span>⚔️</span>
                                  <span>{isTamil ? 'தொடங்கு' : 'Embark'}</span>
                                </button>
                              ) : (
                                <span className="font-mono" style={{ fontSize: '11px', fontWeight: 900, color: '#3BCA6D' }}>
                                  ✓ {isTamil ? 'நிறைவு' : 'Conquered'}
                                </span>
                              )}
                              {!isCompleted && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    completePlanTask(task.id);
                                    arcadeAudio.play('correct');
                                    arcadeAudio.haptic('success');
                                    triggerNeonBurst({ x: e.clientX, y: e.clientY, count: 24, sound: false });
                                  }}
                                  className="codedex-btn codedex-btn-gold"
                                  style={{
                                    padding: '5px 10px',
                                    fontSize: '11px',
                                    borderRadius: '8px',
                                    boxShadow: '2px 2px 0px #000',
                                  }}
                                  title="Mark conquered"
                                >
                                  ✓
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Vertical Connector to Mystery Milestone Chest */}
                <div
                  style={{
                    width: '8px',
                    height: '36px',
                    background: completedCount === planTasks.length ? '#FFC759' : '#1A233C',
                    border: '2px solid #000000',
                    borderRadius: '4px',
                    boxShadow: '2px 2px 0px #000000',
                    margin: '4px 0 10px 0',
                  }}
                />

                {/* ASPIRE1 Mystery Treasure Chest (RPG Loot Box Node) */}
                <div
                  onClick={(e) => {
                    if (completedCount === planTasks.length && !chestBonusClaimed) {
                      addXp(50);
                      setChestOpened(true);
                      setChestBonusClaimed(true);
                      arcadeAudio.play('fanfare');
                      arcadeAudio.haptic('success');
                      triggerNeonBurst({ x: e.clientX, y: e.clientY, count: 70, sound: false });
                    }
                  }}
                  className="codedex-card-raised"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    background: chestBonusClaimed
                      ? 'linear-gradient(135deg, rgba(59, 202, 109, 0.15) 0%, #10162A 100%)'
                      : completedCount === planTasks.length
                      ? 'linear-gradient(135deg, rgba(255, 199, 89, 0.22) 0%, #151D36 100%)'
                      : '#0E1424',
                    border: chestBonusClaimed
                      ? '3px solid #3BCA6D'
                      : completedCount === planTasks.length
                      ? '3px solid #FFC759'
                      : '2.5px solid #000000',
                    borderRadius: '22px',
                    padding: '22px 26px',
                    maxWidth: '480px',
                    width: '100%',
                    textAlign: 'center',
                    cursor: completedCount === planTasks.length && !chestBonusClaimed ? 'pointer' : 'default',
                  }}
                >
                  <div
                    className={completedCount === planTasks.length && !chestBonusClaimed ? 'codedex-chest-wiggle' : ''}
                    style={{
                      fontSize: '44px',
                      marginBottom: '8px',
                      filter: completedCount === planTasks.length && !chestBonusClaimed ? 'drop-shadow(3px 3px 0px #000)' : 'none',
                    }}
                  >
                    {chestBonusClaimed ? '🌟' : chestOpened || completedCount === planTasks.length ? '🎁' : '🔒'}
                  </div>
                  <h4
                    className="font-headline"
                    style={{
                      fontSize: '16px',
                      fontWeight: 900,
                      color: chestBonusClaimed ? '#3BCA6D' : completedCount === planTasks.length ? '#FFC759' : '#FFFFFF',
                      margin: '0 0 6px 0',
                    }}
                  >
                    {chestBonusClaimed
                      ? (isTamil ? 'பரிசுப் பெட்டி பெறப்பட்டது! (+50 XP, +25 நாணயங்கள்)' : 'Aspire1 Milestone Reward Claimed! (+50 XP, +25 Coins)')
                      : completedCount === planTasks.length
                      ? (isTamil ? '🎉 பரிசுப் பெட்டியைத் திறக்கவும்! (+50 XP)' : '🎉 Tap to Open Aspire1 Milestone Chest! (+50 XP)')
                      : (isTamil ? 'அஸ்பயர்1 மைல்கல் பரிசுப் பெட்டி (+50 XP)' : 'Aspire1 Milestone Loot Chest (+50 XP)')}
                  </h4>
                  <p style={{ fontSize: '12px', color: '#94A3B8', margin: 0, lineHeight: 1.45 }}>
                    {chestBonusClaimed
                      ? (isTamil ? 'இன்றைய அனைத்துப் பணிகளையும் வென்றுவிட்டீர்கள்! தொடர் சாதனை பாதுகாக்கப்பட்டது.' : 'All realm quests conquered today! Streak and honor intact.')
                      : completedCount === planTasks.length
                      ? (isTamil ? 'அனைத்துப் படிகளும் முடிந்தது! உடனடியாக உங்கள் போனஸ் XP-ஐ பெறுங்கள்.' : 'All steps conquered! Claim your milestone reward.')
                      : (isTamil ? `இன்னும் ${planTasks.length - completedCount} பணிகளை முடித்து பரிசுப் பெட்டியைத் திறக்கவும்.` : `Conquer all ${planTasks.length} steps on the trail to unlock this chest!`)}
                  </p>
                </div>
              </div>
            </section>
          ) : (
            /* MODE 2: CLASSIC DETAILED TASK CARDS (UP NEXT + REMAINING TASKS) */
            <>
              {/* UP NEXT (SINGLE DOMINANT TASK) */}
              <section>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', padding: '0 2px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-crimson)' }} />
                    <h2 style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-crimson)', margin: 0 }}>
                      {isTamil ? 'அடுத்து செய்ய வேண்டியது' : 'UP NEXT'}
                    </h2>
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {isTamil ? 'ஒற்றை முக்கியப் பணி' : 'Single Primary Task'}
                  </span>
                </div>

                {upNextTask ? (
                  <div
                    className="codedex-card-raised"
                    style={{
                      background: '#0E1424',
                      border: '2.5px solid #000000',
                      borderRadius: '20px',
                      padding: '24px',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: '-40px',
                        right: '-40px',
                        width: '120px',
                        height: '120px',
                        background: 'rgba(255, 87, 87, 0.12)',
                        borderRadius: '50%',
                        filter: 'blur(30px)',
                        pointerEvents: 'none',
                      }}
                    />

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span
                          className="codedex-pill"
                          style={{
                            background: '#FF5757',
                            color: '#FFFFFF',
                            fontSize: '11px',
                            fontWeight: 800,
                          }}
                        >
                          {upNextTask.durationMinutes} MIN
                        </span>
                        <span
                          className="codedex-pill"
                          style={{
                            background: '#151C33',
                            color: '#8FDCE7',
                            fontSize: '11px',
                            fontWeight: 800,
                          }}
                        >
                          {upNextTask.subject}
                        </span>
                      </div>
                      <button
                        onClick={() => setActiveReasonTask(upNextTask)}
                        style={{
                          background: '#151C33',
                          border: '2px solid #000000',
                          boxShadow: '2px 2px 0px #000000',
                          borderRadius: '8px',
                          fontSize: '11px',
                          color: '#FFC759',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontWeight: 800,
                          padding: '5px 10px',
                        }}
                        title="Why this is here"
                      >
                        <span>ℹ️ {isTamil ? 'காரணம்' : 'Why this?'}</span>
                      </button>
                    </div>

                    <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#F8FAFC', lineHeight: 1.3, marginBottom: '6px', wordBreak: 'break-word' }}>
                      {isTamil ? upNextTask.titleTa : upNextTask.titleEn}
                    </h3>
                    <p style={{ fontSize: '13px', color: '#94A3B8', marginBottom: '16px', lineHeight: 1.5, wordBreak: 'break-word' }}>
                      {isTamil ? upNextTask.subtitleTa : upNextTask.subtitleEn}
                    </p>

                    {/* Decision factor snippet */}
                    <div
                      style={{
                        background: '#151C33',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: '2px solid #000000',
                        boxShadow: '2px 2px 0px #000000',
                        marginBottom: '18px',
                        fontSize: '12px',
                        color: '#94A3B8',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                      }}
                    >
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, color: '#E2E8F0', fontWeight: 600 }}>
                        📌 {isTamil ? upNextTask.reasonTa : upNextTask.reasonEn}
                      </span>
                      <span
                        className="codedex-pill"
                        style={{
                          background: '#FFC759',
                          color: '#000000',
                          fontWeight: 900,
                          flexShrink: 0,
                          fontSize: '11px',
                        }}
                      >
                        +{upNextTask.xpAward} XP
                      </span>
                    </div>

                    {/* Dominant Primary Action CTA */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <button
                        onClick={() => handleStartTask(upNextTask)}
                        className="codedex-btn codedex-btn-green"
                        style={{
                          flex: 1,
                          minHeight: '48px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          fontSize: '14px',
                          fontWeight: 800,
                          cursor: 'pointer',
                        }}
                      >
                        <Play size={16} style={{ fill: 'currentColor' }} />
                        <span>{isTamil ? 'இப்பணியைத் தொடங்கு' : 'START TASK'}</span>
                      </button>
                      <button
                        onClick={() => completePlanTask(upNextTask.id)}
                        className="codedex-btn"
                        style={{
                          minHeight: '48px',
                          padding: '0 18px',
                          fontSize: '12px',
                          fontWeight: 800,
                          background: '#151C33',
                          color: '#F8FAFC',
                          flexShrink: 0,
                          cursor: 'pointer',
                        }}
                        title="Mark as done"
                      >
                        ✓ {isTamil ? 'முடிந்தது' : 'Done'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    className="codedex-card"
                    style={{
                      padding: '28px',
                      textAlign: 'center',
                      background: '#0E1424',
                      border: '2.5px solid #3BCA6D',
                      borderRadius: '20px',
                    }}
                  >
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        background: '#3BCA6D',
                        border: '2px solid #000000',
                        boxShadow: '2px 2px 0px #000000',
                        color: '#000000',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px',
                        fontWeight: 900,
                        margin: '0 auto 12px auto',
                      }}
                    >
                      ✓
                    </div>
                    <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#F8FAFC', marginBottom: '6px' }}>
                      {isTamil ? 'இன்றைய அனைத்து பணிகளும் நிறைவடைந்தன!' : "All tasks completed for today!"}
                    </h3>
                    <p style={{ fontSize: '13px', color: '#94A3B8', maxWidth: '320px', margin: '0 auto 16px auto' }}>
                      {isTamil ? 'சிறப்பான தயாரிப்பு. நாளைய திட்டம் இரவு 9 மணிக்கு புதுப்பிக்கப்படும்.' : 'Excellent consistency. Your streak is securely preserved.'}
                    </p>
                    <button
                      onClick={() => setScreen('learn')}
                      className="codedex-btn codedex-btn-green"
                      style={{ fontSize: '13px', padding: '10px 20px', cursor: 'pointer' }}
                    >
                      {isTamil ? 'கூடுதல் விருப்பப் பாடம்' : 'Explore Optional Learning'}
                    </button>
                  </div>
                )}
              </section>

              {/* REMAINING TASKS */}
              {remainingTasks.length > 0 && (
                <section>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', padding: '0 2px' }}>
                    <h2 style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-secondary)', margin: 0 }}>
                      {isTamil ? 'அடுத்தடுத்த பணிகள்' : 'REMAINING TASKS'} ({remainingTasks.length})
                    </h2>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                      {remainingTasks.reduce((acc, t) => acc + t.durationMinutes, 0)} min total
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {remainingTasks.map((task) => {
                      const isCompleted = task.status === 'COMPLETED';
                      const isSkipped = task.status === 'SKIPPED';
                      const isRescheduled = task.status === 'RESCHEDULED';

                      return (
                        <div
                          key={task.id}
                          className="codedex-card"
                          style={{
                            padding: '16px 18px',
                            background: '#0E1424',
                            border: task.type === 'weakness_fix' ? '2px solid #FF5757' : '2px solid #000000',
                            borderLeft: task.type === 'weakness_fix' ? '6px solid #FF5757' : '2px solid #000000',
                            borderRadius: '16px',
                            opacity: isCompleted ? 0.6 : isSkipped || isRescheduled ? 0.45 : 1,
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '14px' }}>
                            {/* Checkbox trigger */}
                            <button
                              onClick={() => completePlanTask(task.id)}
                              style={{
                                width: '26px',
                                height: '26px',
                                borderRadius: '8px',
                                border: '2px solid #000000',
                                boxShadow: '2px 2px 0px #000000',
                                background: isCompleted ? '#3BCA6D' : '#151C33',
                                color: isCompleted ? '#000000' : 'transparent',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                cursor: 'pointer',
                                fontSize: '14px',
                                fontWeight: 900,
                                marginTop: '2px',
                                transition: 'all 0.1s ease',
                              }}
                              aria-label="Toggle Complete"
                            >
                              ✓
                            </button>

                            <div style={{ flex: 1, minWidth: 0, cursor: 'pointer' }} onClick={() => handleStartTask(task)}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                                <span
                                  className="codedex-pill"
                                  style={{
                                    background: task.type === 'weakness_fix' ? '#FF5757' : '#151C33',
                                    color: task.type === 'weakness_fix' ? '#FFFFFF' : '#8FDCE7',
                                    fontSize: '10px',
                                    fontWeight: 800,
                                    padding: '2px 8px',
                                  }}
                                >
                                  {task.durationMinutes}m
                                </span>
                                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.04em', color: task.type === 'weakness_fix' ? '#FF5757' : '#FFC759' }}>
                                  {task.type.replace('_', ' ')}
                                </span>
                                {isCompleted && (
                                  <span
                                    className="codedex-pill"
                                    style={{
                                      background: '#3BCA6D',
                                      color: '#000000',
                                      fontSize: '9px',
                                      fontWeight: 900,
                                      padding: '2px 6px',
                                    }}
                                  >
                                    COMPLETED
                                  </span>
                                )}
                                {isSkipped && (
                                  <span
                                    className="codedex-pill"
                                    style={{
                                      background: '#F59E0B',
                                      color: '#000000',
                                      fontSize: '9px',
                                      fontWeight: 900,
                                      padding: '2px 6px',
                                    }}
                                  >
                                    SKIPPED
                                  </span>
                                )}
                              </div>

                              <h4
                                style={{
                                  fontSize: '14px',
                                  fontWeight: 800,
                                  color: isCompleted ? '#64748B' : '#F8FAFC',
                                  textDecoration: isCompleted ? 'line-through' : 'none',
                                  margin: '0 0 3px 0',
                                  whiteSpace: 'nowrap',
                                  textOverflow: 'ellipsis',
                                  overflow: 'hidden',
                                }}
                              >
                                {isTamil ? task.titleTa : task.titleEn}
                              </h4>
                              <p style={{ fontSize: '12px', color: '#94A3B8', margin: 0, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                                {isTamil ? task.subtitleTa : task.subtitleEn}
                              </p>
                            </div>

                            {/* Task Action Dropdown/Buttons */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                              <button
                                onClick={() => setActiveReasonTask(task)}
                                style={{
                                  background: '#151C33',
                                  border: '2px solid #000000',
                                  boxShadow: '2px 2px 0px #000000',
                                  padding: '6px 8px',
                                  borderRadius: '8px',
                                  color: '#FFC759',
                                  cursor: 'pointer',
                                  fontSize: '12px',
                                  fontWeight: 800,
                                }}
                                title="Why is this here?"
                              >
                                ℹ️
                              </button>
                              <button
                                onClick={() => skipPlanTask(task.id)}
                                style={{
                                  background: '#151C33',
                                  border: '2px solid #000000',
                                  boxShadow: '2px 2px 0px #000000',
                                  padding: '6px 8px',
                                  borderRadius: '8px',
                                  color: '#94A3B8',
                                  cursor: 'pointer',
                                  fontSize: '12px',
                                  fontWeight: 800,
                                }}
                                title="Skip gracefully"
                              >
                                ↷
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </div>

        {/* =========================================================
            RIGHT COLUMN: Executive Command Deck (Time, Habit, Exam, Reset)
            ========================================================= */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
          {/* 1. Duolingo-style Fixed Commitment Goal Picker */}
          <div
            className="codedex-card-raised"
            style={{
              background: '#0E1424',
              border: '3px solid #000000',
              borderRadius: '22px',
              padding: '22px',
              boxShadow: '6px 6px 0px #000000',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <span className="font-headline font-black text-xs uppercase tracking-wider text-[#3BCA6D]">
                  {isTamil ? 'அன்றாட இலக்கு வேகம்' : 'DAILY STUDY COMMITMENT'}
                </span>
                <h3 className="font-headline font-black text-base text-white mt-0.5 mb-0">
                  {isTamil ? 'நிலையான நேர ஒதுக்கீடு' : 'Fixed Daily Goal'}
                </h3>
              </div>
              <span
                className="codedex-pill font-mono"
                style={{
                  fontSize: '11px',
                  fontWeight: 900,
                  color: '#000000',
                  background: '#3BCA6D',
                  boxShadow: '2px 2px 0px #000000',
                }}
              >
                {targetStudyMinutes} min/day
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {FIXED_COMMITMENT_TIERS.map((tierItem) => {
                const isSelected = fixedCommitmentTier === tierItem.tier || targetStudyMinutes === tierItem.minutes;
                return (
                  <button
                    key={tierItem.tier}
                    onClick={() => {
                      setFixedCommitmentTier(tierItem.tier);
                      arcadeAudio.play('pop');
                      arcadeAudio.haptic('light');
                    }}
                    className="codedex-btn"
                    style={{
                      padding: '12px 14px',
                      borderRadius: '14px',
                      cursor: 'pointer',
                      background: isSelected ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                      border: isSelected ? `2.5px solid ${tierItem.color}` : '2px solid #000000',
                      boxShadow: isSelected ? '4px 4px 0px #000000' : '2px 2px 0px #000000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '20px' }}>{tierItem.icon}</span>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className="font-headline font-black text-sm" style={{ color: isSelected ? tierItem.color : 'var(--text-primary)' }}>
                            {isTamil ? tierItem.labelTa : tierItem.labelEn}
                          </span>
                          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>• {tierItem.minutes}m</span>
                        </div>
                        <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                          <span className="font-mono">{tierItem.stepsCount}</span> {isTamil ? 'படிகள்' : 'steps'} • <span className="font-mono">{tierItem.multiplier}</span> XP
                        </span>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <span
                        className="font-mono font-black text-xs"
                        style={{
                          color: isSelected ? tierItem.color : '#64748B',
                        }}
                      >
                        {tierItem.xpPotential}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. 7-Day Consistency Tracker & Habit Shield */}
          <div
            className="codedex-card-raised"
            style={{
              background: '#0E1424',
              border: '3px solid #000000',
              borderRadius: '22px',
              padding: '22px',
              boxShadow: '6px 6px 0px #000000',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#3BCA6D', border: '1.5px solid #000000', boxShadow: '0 0 8px rgba(59, 202, 109, 0.6)' }} />
                <h3
                  className="font-headline font-black text-xs text-slate-300 uppercase tracking-wider m-0"
                >
                  {isTamil ? 'இந்த வார முன்னேற்றம்' : 'THIS WEEK PROGRESS'}
                </h3>
              </div>
              <button
                onClick={() => {
                  setShowWeeklyModal(true);
                  arcadeAudio.play('pop');
                }}
                className="codedex-btn codedex-btn-gold"
                style={{
                  padding: '6px 14px',
                  fontSize: '11px',
                  borderRadius: '10px',
                  boxShadow: '2.5px 2.5px 0px #000000',
                }}
              >
                <span>{isTamil ? 'சுருக்கம்' : 'Weekly Review'}</span>
                <span>&rarr;</span>
              </button>
            </div>

            {/* 7-Day Mini Tracker Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
                gap: '6px',
                padding: '12px',
                borderRadius: '16px',
                background: '#151C33',
                border: '2.5px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                boxSizing: 'border-box',
                width: '100%',
              }}
            >
              {weeklyDays.map((d, i) => {
                const isToday = d.isToday;
                const isDone = d.isCompleted;

                return (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '8px 2px',
                      borderRadius: '12px',
                      textAlign: 'center',
                      background: isToday
                        ? '#FFC759'
                        : isDone
                        ? '#3BCA6D'
                        : '#0B0F1C',
                      color: isToday || isDone ? '#000000' : '#FFFFFF',
                      border: '2px solid #000000',
                      boxShadow: isToday ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                      position: 'relative',
                      minWidth: 0,
                    }}
                  >
                    <span
                      className="font-headline"
                      style={{
                        fontSize: '9px',
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        color: isToday || isDone ? '#000000' : '#94A3B8',
                      }}
                    >
                      {isTamil ? d.dayShortTa : d.dayShort}
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '14px',
                        fontWeight: 900,
                        margin: '2px 0',
                        color: isToday || isDone ? '#000000' : '#F8FAFC',
                      }}
                    >
                      {d.dateNumber}
                    </span>
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '11px',
                        fontWeight: 900,
                        background: isDone
                          ? '#000000'
                          : isToday
                          ? '#000000'
                          : '#1E293B',
                        color: isDone
                          ? '#3BCA6D'
                          : isToday
                          ? '#FFC759'
                          : '#64748B',
                        border: '1.5px solid #000000',
                      }}
                    >
                      {isDone ? '✓' : isToday ? '•' : ''}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. TNPSC Exam Countdown & Target Focus Card */}
          <div
            className="codedex-card-raised"
            style={{
              background: '#0E1424',
              border: '3px solid #000000',
              borderRadius: '22px',
              padding: '22px',
              boxShadow: '6px 6px 0px #000000',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span className="font-headline font-black text-xs uppercase tracking-wider text-slate-400">
                {isTamil ? 'தேர்வு இலக்கு' : 'EXAM FOCUS'}
              </span>
              <span
                className="codedex-pill"
                style={{
                  fontSize: '11px',
                  color: '#000000',
                  background: '#FFC759',
                  fontWeight: 900,
                  boxShadow: '2px 2px 0px #000000',
                }}
              >
                TNPSC Group II
              </span>
            </div>
            <div className="font-headline font-black text-lg text-white mb-1">
              Target Cycle: <span className="font-mono text-[#FFC759]">{targetYear}</span>
            </div>
            <p style={{ fontSize: '12px', color: '#CBD5E1', lineHeight: 1.5, margin: 0 }}>
              {isTamil
                ? 'தினசரி தொடர் பயிற்சி உங்களை தமிழகத்தின் முதல் 1% தேர்வர்களில் ஒருவராக நிலைநிறுத்துகிறது.'
                : 'Consistent daily pacing keeps your syllabus mastery in the top percentile.'}
            </p>
          </div>

          {/* 4. Guilt-Free Recalibrate Plan Trigger */}
          <div
            className="codedex-card"
            style={{
              padding: '16px 20px',
              borderRadius: '18px',
              background: '#0E1424',
              border: '2.5px solid #000000',
              boxShadow: '4px 4px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div style={{ fontSize: '12px', color: '#E2E8F0', fontWeight: 700 }}>
              {isTamil ? 'நேற்று விடுபட்டதா?' : 'Need a fresh reset?'}
            </div>
            <button
              onClick={() => {
                arcadeAudio.play('click');
                arcadeAudio.haptic('medium');
                triggerGuiltFreeRecalculation();
              }}
              className="codedex-btn codedex-btn-gold"
              style={{
                padding: '8px 16px',
                fontSize: '12px',
                borderRadius: '10px',
                boxShadow: '3px 3px 0px #000000',
              }}
            >
              <span>{isTamil ? 'சீராக மாற்றி அமை' : 'Recalibrate Plan'}</span>
              <span>&rarr;</span>
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {activeReasonTask && (
        <TaskReasonModal
          task={activeReasonTask}
          uiLanguage={uiLanguage}
          onClose={() => setActiveReasonTask(null)}
          onStart={() => handleStartTask(activeReasonTask)}
        />
      )}

      {showTimeModal && (
        <TimeAdjustModal
          currentMinutes={targetStudyMinutes}
          uiLanguage={uiLanguage}
          onClose={() => setShowTimeModal(false)}
          onApply={(mins) => compressPlanToDuration(mins)}
        />
      )}

      {showWeeklyModal && (
        <WeeklyReviewModal
          review={weeklyReview}
          uiLanguage={uiLanguage}
          onClose={() => setShowWeeklyModal(false)}
        />
      )}

      {/* Codédex Quest Briefing Drawer / Modal */}
      {selectedQuestTask && (
        <CodedexQuestModal
          task={selectedQuestTask.task}
          questIndex={selectedQuestTask.index}
          totalQuests={planTasks.length}
          realmId={selectedRealm}
          realmNameEn={CODEDEX_REALMS.find(r => r.id === selectedRealm)?.nameEn || 'Citadel of Indian Polity'}
          realmNameTa={CODEDEX_REALMS.find(r => r.id === selectedRealm)?.nameTa || 'இந்திய அரசியல் சாசனக் கோட்டை'}
          uiLanguage={uiLanguage}
          isCompleted={selectedQuestTask.task.status === 'COMPLETED'}
          isActive={upNextTask?.id === selectedQuestTask.task.id || (!upNextTask && selectedQuestTask.index === 0)}
          onClose={() => setSelectedQuestTask(null)}
          onStart={() => {
            const task = selectedQuestTask.task;
            setSelectedQuestTask(null);
            handleStartTask(task);
          }}
          onCompleteQuick={(e) => {
            completePlanTask(selectedQuestTask.task.id);
            arcadeAudio.play('correct');
            arcadeAudio.haptic('success');
            triggerNeonBurst({ x: e.clientX, y: e.clientY, count: 28, sound: false });
          }}
          onOpenAiTeacher={() => {
            const task = selectedQuestTask.task;
            setSelectedQuestTask(null);
            if (openAiTeacher) {
              openAiTeacher({
                entryPoint: 'DAILY_PLAN',
                topicId: task.topicId || 'polity_unit5_fr',
                topicTitle: isTamil ? task.titleTa : task.titleEn,
                conceptId: task.titleEn,
                conceptTitle: isTamil ? task.titleTa : task.titleEn,
                mistakeCategory: 'CONCEPT_GAP',
                language: isTamil ? 'ta' : 'en',
              });
            }
          }}
        />
      )}

      {/* Google Flow Media Studio Modal */}
      {showFlowStudio && (
        <GoogleFlowStudioModal
          initialRealmId={selectedRealm}
          onClose={() => setShowFlowStudio(false)}
        />
      )}
    </div>
  );
};
