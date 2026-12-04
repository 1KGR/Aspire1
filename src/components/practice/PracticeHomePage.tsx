import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PYQFilterModal } from './PYQFilterModal';
import { DailyAiTestModal } from './DailyAiTestModal';
import { SAMPLE_MOCK_TESTS } from '../../data/questionBank';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

export const PracticeHomePage: React.FC = () => {
  const {
    uiLanguage,
    setScreen,
    goBack,
    startPracticeSession,
    startMockTest,
    lastMockResult,
    academyState,
    openMockArena,
    openAptitudeShortcuts,
  } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isDailyAiTestOpen, setIsDailyAiTestOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(arcadeAudio.isSoundEnabled());

  const handleToggleSound = () => {
    const next = arcadeAudio.toggleSound();
    setSoundEnabled(next);
  };

  // Continue Practice default action
  const handleContinuePractice = () => {
    arcadeAudio.play('buttonPress');
    arcadeAudio.haptic('success');
    startPracticeSession({
      mode: 'CONTINUE',
      titleEn: 'Polity: Fundamental Rights & Writs',
      titleTa: 'அரசியலமைப்பு: அடிப்படை உரிமைகள் & பேராணைகள்',
      questionCount: 5,
      subject: 'Indian Polity',
      topicId: 'polity_unit5_fr',
    });
  };

  // Quick Practice (5 Questions)
  const handleQuickPractice = () => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    startPracticeSession({
      mode: 'QUICK_PRACTICE',
      titleEn: 'Quick Practice Drill (5 Qs)',
      titleTa: 'விரைவு பயிற்சி (5 வினாக்கள்)',
      questionCount: 5,
      subject: 'General Studies',
    });
  };

  // Focused Topic Practice (10 Questions)
  const handleTopicPractice = () => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    startPracticeSession({
      mode: 'TOPIC_PRACTICE',
      titleEn: 'Focused Topic Practice: Fundamental Rights (10 Qs)',
      titleTa: 'குறிக்கோள் தலைப்பு பயிற்சி: அடிப்படை உரிமைகள் (10 வினாக்கள்)',
      questionCount: 10,
      topicId: 'fundamental-rights',
      subject: 'Indian Polity',
    });
  };

  // Official PYQ Practice (Commission Papers)
  const handlePyqPractice = () => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    startPracticeSession({
      mode: 'PYQ_PRACTICE',
      titleEn: 'Official TNPSC Commission PYQs Drill',
      titleTa: 'அதிகாரப்பூர்வ TNPSC முந்தைய ஆண்டு வினாக்கள் பயிற்சி',
      questionCount: 5,
      filterProvenance: 'OFFICIAL_PYQ',
    });
  };

  // Spaced Revision Practice
  const handleRevisionPractice = () => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    startPracticeSession({
      mode: 'REVISION_PRACTICE',
      titleEn: 'Spaced Revision Retention Drill',
      titleTa: 'இடைவெளி மீளாய்வு நினைவுகூர்தல் பயிற்சி',
      questionCount: 5,
    });
  };

  // Timed Micro Test (5 Min Countdown)
  const handleTimedMicroTest = () => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('warning');
    startPracticeSession({
      mode: 'TIMED_MICRO_TEST',
      titleEn: 'Timed Prelims Micro Test (5 Mins · 5 Qs)',
      titleTa: 'நேரக் கட்டுப்பாடு மாதிரி குறுந்தேர்வு (5 நிமிடம்)',
      questionCount: 5,
      timeLimitMinutes: 5,
      negativeMarkingPerQuestion: 0,
    });
  };

  // Weakness targeted practice
  const handleWeaknessPractice = () => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    startPracticeSession({
      mode: 'WEAKNESS',
      titleEn: 'Targeted Weakness Drill',
      titleTa: 'குறைந்த தேர்ச்சி பகுதிகள் பயிற்சி',
      questionCount: 5,
      filterDifficulty: 'HARD',
    });
  };

  // Daily challenge
  const handleDailyChallenge = () => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('medium');
    startPracticeSession({
      mode: 'DAILY_CHALLENGE',
      titleEn: 'Daily Speed Challenge (10 Qs)',
      titleTa: 'தினசரி வேகச் சவால் (10 வினாக்கள்)',
      questionCount: 5,
      timeLimitMinutes: 10,
    });
  };

  // Retry Mistakes
  const handleRetryMistakes = () => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('medium');
    startPracticeSession({
      mode: 'RETRY_MISTAKES',
      titleEn: 'Mistake Elimination Session',
      titleTa: 'தவறு நீக்கல் பயிற்சி அமர்வு',
      questionCount: 4,
    });
  };

  return (
    <div
      className="page-enter-motion matiks-grid-bg"
      style={{
        padding: '24px 20px 100px 20px',
        maxWidth: '880px',
        margin: '0 auto',
        minHeight: '100vh',
        color: 'var(--text-primary)',
      }}
    >
      {/* Top Bar / Back button & Sound Toggle */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              goBack();
            }}
            aria-label="Go back"
            className="codedex-btn"
            style={{
              padding: '8px 16px',
              fontSize: '12px',
              borderRadius: '12px',
              background: 'var(--bg-surface)',
              color: 'var(--text-primary)',
              border: '2px solid #000000',
              boxShadow: '3px 3px 0px #000000',
            }}
          >
            <span>←</span>
            <span>{isTamil ? 'பின்செல்' : 'Back'}</span>
          </button>

          {/* Sound Mute Toggle */}
          <button
            onClick={handleToggleSound}
            aria-label="Toggle arcade audio"
            className="codedex-btn"
            style={{
              padding: '8px 16px',
              fontSize: '12px',
              borderRadius: '12px',
              background: 'var(--bg-surface)',
              border: '2px solid #000000',
              boxShadow: '3px 3px 0px #000000',
              color: soundEnabled ? 'var(--accent-gold)' : 'var(--text-muted)',
            }}
          >
            <span>{soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <span
            className="codedex-pill font-mono"
            style={{
              fontSize: '11px',
              fontWeight: 900,
              textTransform: 'uppercase',
              color: '#000000',
              background: '#FFC759',
              boxShadow: '2px 2px 0px #000000',
            }}
          >
            {isTamil ? 'பயிற்சி & முந்தைய வினா காப்பகம்' : 'TARGETED PRACTICE & ARCHIVE'}
          </span>
        </div>
        <h1
          className="font-headline font-black text-2xl lg:text-3xl text-white tracking-tight mt-1 mb-1"
        >
          {isTamil ? 'வினா பயிற்சி & முழுத் தேர்வுகள்' : 'Targeted Practice & Mocks'}
        </h1>
        <p style={{ fontSize: '13px', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>
          {isTamil
            ? 'தவறு பகுப்பாய்வு • அதிகாரப்பூர்வ முந்தைய வினாக்கள் • கருத்து நிலை கண்டறிதல்'
            : 'Diagnostic feedback loop • Authentic PYQ archive • 100% verified question citations'}
        </p>
      </div>

      {/* Live AI Daily Test & Kalaichorkal Speed Sprint Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '20px' }}>
        <div
          className="codedex-card"
          onClick={() => {
            arcadeAudio.play('buttonPress');
            setIsDailyAiTestOpen(true);
          }}
          role="button"
          tabIndex={0}
          style={{
            background: 'var(--card-bg)',
            border: '2px solid #000000',
            boxShadow: '4px 4px 0px #000000',
            borderRadius: '18px',
            padding: '18px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            cursor: 'pointer',
          }}
        >
          <div>
            <span className="codedex-pill font-mono" style={{ fontSize: '10px', background: 'var(--codedex-gold)', color: '#111114', marginBottom: '6px', display: 'inline-flex' }}>
              LIVE LLM • BILINGUAL
            </span>
            <h3 className="font-headline font-black" style={{ fontSize: '15.5px', margin: '4px 0 2px', color: 'var(--text-primary)' }}>
              {isTamil ? 'தினசரி AI தேர்வு (Daily Live Test)' : 'Live AI Daily Test (5–10 Qs)'}
            </h3>
            <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-secondary)' }}>
              {isTamil ? 'ஒரே கிளிக்கில் தமிழ் ↔ English • உடனடி AI விளக்கம்' : 'Instant தமிழ் ↔ EN toggle • Mixed TNPSC, Tamil & Unit 8/9'}
            </p>
          </div>
          <button className="codedex-btn codedex-btn-gold" style={{ padding: '8px 14px', fontSize: '12px', flexShrink: 0 }}>
            {isTamil ? 'தொடங்கு →' : 'Start →'}
          </button>
        </div>

        <div
          className="codedex-card"
          onClick={() => {
            arcadeAudio.play('buttonPress');
            setScreen('admin-tamil' as any);
          }}
          role="button"
          tabIndex={0}
          style={{
            background: 'var(--card-bg)',
            border: '2px solid #000000',
            boxShadow: '4px 4px 0px #000000',
            borderRadius: '18px',
            padding: '18px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            cursor: 'pointer',
          }}
        >
          <div>
            <span className="codedex-pill font-mono" style={{ fontSize: '10px', background: 'var(--codedex-green)', color: '#111114', marginBottom: '6px', display: 'inline-flex' }}>
              PART A • KALAICHORKAL
            </span>
            <h3 className="font-headline font-black" style={{ fontSize: '15.5px', margin: '4px 0 2px', color: 'var(--text-primary)' }}>
              {isTamil ? 'கலைச்சொற்கள் & ஆட்சித் தமிழ்' : 'Kalaichorkal & Admin Tamil'}
            </h3>
            <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-secondary)' }}>
              {isTamil ? 'அலுவலகத் தமிழ் ↔ English விரைவுப் பயிற்சி' : 'Rapid-fire official Tamil ↔ English administrative terms'}
            </p>
          </div>
          <button className="codedex-btn codedex-btn-green" style={{ padding: '8px 14px', fontSize: '12px', flexShrink: 0 }}>
            {isTamil ? 'பயிற்சி →' : 'Drill →'}
          </button>
        </div>
      </div>

      {/* Stage 20: Real-Time Adaptive AI Mock Exam Arena & Forensic Diagnostic 3D Card */}
      <div
        className="codedex-card-raised"
        onClick={() => {
          arcadeAudio.play('buttonPress');
          arcadeAudio.haptic('success');
          openMockArena();
        }}
        style={{
          border: '3px solid #000000',
          background: 'linear-gradient(135deg, #10162A 0%, #17203C 100%)',
          borderRadius: '22px',
          padding: '20px 22px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          cursor: 'pointer',
          boxShadow: '6px 6px 0px #000000',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              background: '#FFC759',
              color: '#000000',
              border: '2px solid #000000',
              boxShadow: '3px 3px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            🏛️
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span
                className="codedex-pill"
                style={{
                  fontSize: '10px',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  color: '#000000',
                  backgroundColor: '#FFC759',
                  boxShadow: '1.5px 1.5px 0px #000000',
                }}
              >
                STAGE 20 STATE ARENA
              </span>
              <span
                className="codedex-pill"
                style={{
                  fontSize: '10px',
                  fontWeight: 900,
                  backgroundColor: '#3BCA6D',
                  color: '#000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                }}
              >
                OPTION E SHIELD
              </span>
            </div>
            <h3 className="font-headline font-black text-base text-white m-0">
              {isTamil ? 'அரசு மாதிரித் தேர்வு அரங்கம் & தடயவியல் அறிக்கை' : 'TNPSC State Mock Arena & Forensic Diagnostic'}
            </h3>
            <p style={{ fontSize: '12px', color: '#CBD5E1', margin: '3px 0 0 0' }}>
              {isTamil
                ? 'நேரலை ஓ.எம்.ஆர் • விடை தெரியவில்லை பாதுகாப்பு • 30-நாள் தரவரிசை முன்னேற்ற நெறிமுறை'
                : '25-Q Prelims Simulation • Cognitive Mark Bleed Audit • 30-Day Rank Booster'}
            </p>
          </div>
        </div>

        <button
          className="codedex-btn codedex-btn-gold"
          style={{
            padding: '10px 18px',
            fontSize: '13px',
            whiteSpace: 'nowrap',
            gap: '6px',
            flexShrink: 0,
            boxShadow: '3px 3px 0px #000000',
          }}
        >
          <span>{isTamil ? 'அரங்கில் நுழை' : 'Enter Arena'}</span>
          <span>→</span>
        </button>
      </div>

      {/* Stage 27: Aptitude 25/25 Shortcuts & Mental Math Studio 3D Card */}
      <div
        className="codedex-card-raised"
        onClick={() => {
          arcadeAudio.play('buttonPress');
          arcadeAudio.haptic('success');
          openAptitudeShortcuts();
        }}
        style={{
          border: '3px solid #000000',
          background: 'linear-gradient(135deg, #161B30 0%, #0E1325 100%)',
          borderRadius: '22px',
          padding: '20px 22px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          cursor: 'pointer',
          boxShadow: '6px 6px 0px #000000',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              background: '#3B82F6',
              color: '#FFFFFF',
              border: '2px solid #000000',
              boxShadow: '3px 3px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            ⚡
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span
                className="codedex-pill"
                style={{
                  fontSize: '10px',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  color: '#000000',
                  backgroundColor: '#60A5FA',
                  boxShadow: '1.5px 1.5px 0px #000000',
                }}
              >
                PRELIMS 25/25 MARKS
              </span>
              <span
                className="codedex-pill"
                style={{
                  fontSize: '10px',
                  fontWeight: 900,
                  backgroundColor: '#10B981',
                  color: '#000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                }}
              >
                15-SEC FORMULA VAULT
              </span>
            </div>
            <h3 className="font-headline font-black text-base text-white m-0">
              {isTamil ? 'கணிதம் 25/25 குறுக்குவழி & வேகப் பயிற்சி அரங்கம்' : 'Aptitude 25/25 Shortcuts & Mental Math Studio'}
            </h3>
            <p style={{ fontSize: '12px', color: '#CBD5E1', margin: '3px 0 0 0' }}>
              {isTamil
                ? 'தனிவட்டி/கூட்டுவட்டி வேறுபாடு • காலம் & வேலை • கடிகாரக் கோணம் • 15 நொடி டைமர்'
                : '15-second calculation hacks • Time & Work • CI/SI difference • Clock angles'}
            </p>
          </div>
        </div>

        <button
          className="codedex-btn codedex-btn-primary"
          style={{
            padding: '10px 18px',
            fontSize: '13px',
            whiteSpace: 'nowrap',
            gap: '6px',
            flexShrink: 0,
            boxShadow: '3px 3px 0px #000000',
            backgroundColor: '#3B82F6',
            color: '#FFFFFF',
            border: '2px solid #000000',
          }}
        >
          <span>{isTamil ? 'பயிற்சி செய்' : 'Launch Studio'}</span>
          <span>→</span>
        </button>
      </div>

      {/* EXCLUSIVE MOCK TEST HUB ARENA BANNER */}
      <div
        onClick={() => {
          arcadeAudio.play('pop');
          triggerNeonBurst({ count: 20, sound: false });
          setScreen('mock-hub');
        }}
        className="codedex-card-raised"
        style={{
          background: 'linear-gradient(135deg, #1A1728 0%, #12101E 100%)',
          border: '3px solid #000000',
          borderLeft: '6px solid #FFC759',
          borderRadius: '22px',
          padding: '20px 22px',
          marginBottom: '22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '14px',
          boxShadow: '6px 6px 0px #000000',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              backgroundColor: '#FFC759',
              color: '#000000',
              border: '2px solid #000000',
              boxShadow: '3px 3px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            👑
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span
                className="codedex-pill"
                style={{
                  fontSize: '10px',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  color: '#000000',
                  backgroundColor: '#FFC759',
                  boxShadow: '1.5px 1.5px 0px #000000',
                }}
              >
                {isTamil ? 'புதிய மாதிரித் தேர்வு மையம்' : 'NEW EXAM ARENA'}
              </span>
              <span
                className="codedex-pill"
                style={{
                  fontSize: '10px',
                  fontWeight: 900,
                  backgroundColor: '#3BCA6D',
                  color: '#000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                }}
              >
                FREE
              </span>
            </div>
            <h3
              className="font-headline font-black text-base text-white m-0"
            >
              {isTamil ? 'மாதிரித் தேர்வு மையம் (Mock Test Hub) 👑' : 'Mock Test Hub 👑'}
            </h3>
            <p style={{ fontSize: '12px', color: '#CBD5E1', margin: '3px 0 0 0' }}>
              {isTamil
                ? 'குரூப் 1, 2, 4 தேர்வுகள் • 35,000+ வினா வங்கி • சமச்சீர் புத்தகத் தேர்வுகள்'
                : 'Full TNPSC simulations • 35,000+ question bank • Samacheer tests'}
            </p>
          </div>
        </div>

        <button
          className="codedex-btn codedex-btn-gold"
          style={{
            padding: '10px 18px',
            fontSize: '13px',
            whiteSpace: 'nowrap',
            gap: '6px',
            flexShrink: 0,
            boxShadow: '3px 3px 0px #000000',
          }}
        >
          <span>{isTamil ? 'தேர்வுகளைப் பார்' : 'Explore Hub'}</span>
          <span>→</span>
        </button>
      </div>

      {/* Session Accuracy & Performance Baseline */}
      <div
        className="codedex-card"
        style={{
          border: '2.5px solid #000000',
          borderRadius: '20px',
          padding: '18px 20px',
          marginBottom: '24px',
          cursor: 'default',
          boxShadow: '5px 5px 0px #000000',
          background: '#0E1424',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: lastMockResult ? '12px' : '0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px' }}>📈</span>
            <span
              className="font-headline font-black text-sm text-white"
            >
              {isTamil ? 'பயிற்சி அமர்வு துல்லியம்' : 'Session Accuracy Baseline'}
            </span>
          </div>
          {lastMockResult ? (
            <span
              className="font-headline font-black text-sm text-[#3BCA6D]"
            >
              {lastMockResult.accuracyPct}% {isTamil ? 'நடப்பு துல்லியம்' : 'Latest Accuracy'}
            </span>
          ) : (
            <span className="font-mono text-xs text-slate-400">
              {isTamil ? 'தரவு காத்திருக்கிறது' : 'Awaiting first session'}
            </span>
          )}
        </div>
        {lastMockResult ? (
          <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', height: '56px', paddingBottom: '4px', marginTop: '10px' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span className="font-headline font-black text-xs text-[#FFC759]">
                {lastMockResult.accuracyPct}%
              </span>
              <div
                style={{
                  width: '100%',
                  height: `${Math.max(25, lastMockResult.accuracyPct)}%`,
                  backgroundColor: '#FFC759',
                  borderRadius: '6px 6px 2px 2px',
                  border: '1.5px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  transition: 'all 0.3s ease',
                }}
              />
              <span style={{ fontSize: '10px', color: '#94A3B8', marginTop: '2px' }}>
                {lastMockResult.titleEn}
              </span>
            </div>
          </div>
        ) : (
          <p style={{ fontSize: '12px', color: '#94A3B8', margin: '8px 0 0 0', lineHeight: 1.45 }}>
            {isTamil
              ? 'முந்தைய பயிற்சி பதிவுகள் எதுவும் இல்லை. துல்லியப் போக்கைக் கணக்கிட உங்கள் முதல் பயிற்சியைத் தொடங்குங்கள்.'
              : 'No completed practice sessions yet. Complete your first practice drill to establish your baseline accuracy trend.'}
          </p>
        )}
      </div>

      {/* DOMINANT HERO CARD: CONTINUE PRACTICE */}
      <div
        className="codedex-card-raised"
        style={{
          position: 'relative',
          backgroundColor: '#0E1424',
          border: '3px solid #000000',
          borderLeft: '6px solid #EF4444',
          borderRadius: '22px',
          padding: '24px 22px',
          marginBottom: '28px',
          boxShadow: '6px 6px 0px #000000',
          cursor: 'default',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <span
            className="codedex-pill"
            style={{
              fontSize: '11px',
              fontWeight: 900,
              textTransform: 'uppercase',
              color: '#000000',
              backgroundColor: '#FFC759',
              boxShadow: '2px 2px 0px #000000',
            }}
          >
            {isTamil ? 'அடுத்து பயிற்சி செய்க' : 'CONTINUE PRACTICE'}
          </span>
          <span className="font-mono text-xs text-slate-400 font-bold">
            8 {isTamil ? 'நிமிடம்' : 'mins'}
          </span>
        </div>

        <h2
          className="font-headline font-black text-xl lg:text-2xl text-white my-2.5"
        >
          {isTamil ? 'இந்திய அரசியலமைப்பு: அடிப்படை உரிமைகள் & பேராணைகள்' : 'Indian Polity: Fundamental Rights & Writs'}
        </h2>
        <p style={{ fontSize: '13px', color: '#CBD5E1', margin: '0 0 20px 0', lineHeight: 1.5 }}>
          {isTamil
            ? (academyState.hasAcademy && academyState.name
                ? `${academyState.name} தேர்வு பாடத்திட்டம் & முந்தைய ஆண்டு வினாக்களின் அடிப்படையில் அமைக்கப்பட்ட பயிற்சி அமர்வு.`
                : 'அதிகாரப்பூர்வ பாடத்திட்டம் & முந்தைய ஆண்டு வினாக்களின் அடிப்படையில் அமைக்கப்பட்ட பயிற்சி அமர்வு.')
            : (academyState.hasAcademy && academyState.name
                ? `5 targeted questions aligned with your ${academyState.name} portions and recent TNPSC PYQs.`
                : '5 targeted questions aligned with the official TNPSC syllabus and recent PYQs.')}
        </p>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '14px' }}>🎯</span>
            <span style={{ fontSize: '12px', color: '#E2E8F0', fontWeight: 700 }}>5 {isTamil ? 'வினாக்கள்' : 'Questions'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '14px' }}>📜</span>
            <span style={{ fontSize: '12px', color: '#E2E8F0', fontWeight: 700 }}>2 Official PYQs</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '14px' }}>⚡</span>
            <span className="font-mono font-black text-xs text-[#FFC759]">+50 XP</span>
          </div>
        </div>

        <button
          onClick={handleContinuePractice}
          className="codedex-btn codedex-btn-gold"
          style={{
            width: '100%',
            height: '52px',
            fontSize: '15px',
            gap: '8px',
            boxShadow: '4px 4px 0px #000000',
            borderRadius: '14px',
          }}
        >
          <span>{isTamil ? 'பயிற்சியைத் தொடங்கு' : 'Start Practice Session'}</span>
          <span>→</span>
        </button>
      </div>

      {/* SECONDARY MODES: PYQs, WEAKNESS, MOCKS */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
        <h3
          className="font-headline"
          style={{
            fontSize: '14px',
            fontWeight: 800,
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            margin: 0,
          }}
        >
          {isTamil ? 'பயிற்சி முறைகள்' : 'Practice Modes'}
        </h3>

        <button
          type="button"
          onClick={() => {
            arcadeAudio.play('click');
            setIsFilterModalOpen(true);
          }}
          className="codedex-btn codedex-btn-dark"
          style={{
            padding: '7px 14px',
            fontSize: '12px',
            fontWeight: 800,
            borderRadius: '10px',
            color: '#FFC759',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
          }}
        >
          <span>🔍</span>
          <span>{isTamil ? 'PYQ வடிகட்டி' : 'PYQ Filter'}</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', marginBottom: '28px' }}>
        {/* Card 1: Unit-Wise Official PYQ Archive */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            setScreen('pyq-archive');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              arcadeAudio.play('pop');
              arcadeAudio.haptic('light');
              setScreen('pyq-archive');
            }
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '6px solid #FFC759',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                backgroundColor: 'var(--accent-gold-subtle)',
                color: 'var(--accent-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                border: '1px solid rgba(214, 168, 79, 0.3)',
                borderBottom: '2.5px solid #9D7528',
              }}
            >
              📜
            </div>
            <span className="font-headline" style={{ fontSize: '11px', color: 'var(--accent-gold)', fontWeight: 800 }}>
              {isTamil ? 'அலகு வினாக்கள் →' : '12 Units Archive →'}
            </span>
          </div>
          <h4
            className="font-headline"
            style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px 0' }}
          >
            {isTamil ? 'அலகுவாரியான முந்தைய வினாக்கள்' : 'Unit-Wise PYQ Archive'}
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
            {isTamil
              ? '12 அலகுகளுக்கான அசல் வினாத்தாள் மேற்கோள்கள், தமிழ்/ஆங்கில வடிவம் & கருத்து விளக்கம்.'
              : 'Authentic previous year papers with question numbers, bilingual stems & concept loops.'}
          </p>
        </div>

        {/* Card 2: Quick Practice (5 Qs) */}
        <div
          onClick={handleQuickPractice}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #3B82F6',
            borderBottom: '4px solid #1D4ED8',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                backgroundColor: 'rgba(59, 130, 246, 0.15)',
                color: '#60A5FA',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                borderBottom: '2.5px solid #1D4ED8',
              }}
            >
              ⚡
            </div>
            <span className="font-headline" style={{ fontSize: '11px', color: '#60A5FA', fontWeight: 800 }}>
              5 {isTamil ? 'வினாக்கள் →' : 'Qs →'}
            </span>
          </div>
          <h4
            className="font-headline"
            style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px 0' }}
          >
            {isTamil ? 'விரைவுப் பயிற்சி' : 'Quick Practice'}
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
            {isTamil
              ? '5 முக்கிய வினாக்களுடன் விரைவான நினைவுகூர்தல் பயிற்சி.'
              : 'Rapid 5-question targeted recall across foundational syllabus units.'}
          </p>
        </div>

        {/* Card 3: Focused Topic Practice (10 Qs) */}
        <div
          onClick={handleTopicPractice}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #10B981',
            borderBottom: '4px solid #047857',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                color: '#34D399',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderBottom: '2.5px solid #047857',
              }}
            >
              🎯
            </div>
            <span className="font-headline" style={{ fontSize: '11px', color: '#34D399', fontWeight: 800 }}>
              10 {isTamil ? 'வினாக்கள் →' : 'Qs →'}
            </span>
          </div>
          <h4
            className="font-headline"
            style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px 0' }}
          >
            {isTamil ? 'குறிக்கோள் தலைப்பு பயிற்சி' : 'Focused Topic Practice'}
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
            {isTamil
              ? 'அடிப்படை உரிமைகள் உள்ளிட்ட முக்கிய தலைப்புகளில் 10 வினாக்கள் கொண்ட ஆழமான பயிற்சி.'
              : 'Deep 10-question immersion on specific milestones like Fundamental Rights.'}
          </p>
        </div>

        {/* Card 4: Timed Micro Test (5 Min Countdown) */}
        <div
          onClick={handleTimedMicroTest}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #F59E0B',
            borderBottom: '4px solid #B45309',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                backgroundColor: 'rgba(245, 158, 11, 0.15)',
                color: '#FBBF24',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderBottom: '2.5px solid #B45309',
              }}
            >
              ⏱️
            </div>
            <span className="font-headline" style={{ fontSize: '11px', color: '#FBBF24', fontWeight: 800 }}>
              5 {isTamil ? 'நிமிடம் →' : 'Mins →'}
            </span>
          </div>
          <h4
            className="font-headline"
            style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px 0' }}
          >
            {isTamil ? 'நேரக் கட்டுப்பாடு குறுந்தேர்வு' : 'Timed Micro Test'}
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
            {isTamil
              ? '5 நிமிட தானியங்கி முடிவு கவுண்டவுன் உடன் மாதிரி தேர்வு சூழல்.'
              : 'Real exam pressure with active 5-minute countdown and auto-submission.'}
          </p>
        </div>

        {/* Card 5: Spaced Revision Practice */}
        <div
          onClick={handleRevisionPractice}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #8B5CF6',
            borderBottom: '4px solid #6D28D9',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                backgroundColor: 'rgba(139, 92, 246, 0.15)',
                color: '#A78BFA',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                border: '1px solid rgba(139, 92, 246, 0.3)',
                borderBottom: '2.5px solid #6D28D9',
              }}
            >
              📅
            </div>
            <span className="font-headline" style={{ fontSize: '11px', color: '#A78BFA', fontWeight: 800 }}>
              {isTamil ? 'மீளாய்வு →' : 'Spaced →'}
            </span>
          </div>
          <h4
            className="font-headline"
            style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px 0' }}
          >
            {isTamil ? 'இடைவெளி மீளாய்வு பயிற்சி' : 'Spaced Revision Practice'}
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
            {isTamil
              ? 'நினைவாற்றல் அட்டவணைப்படி மீளாய்வுக்கான தருணத்தில் உள்ள கருத்துகள்.'
              : 'Target concepts due for 2/7/14/30-day retention reinforcement.'}
          </p>
        </div>

        {/* Card 6: Mistake Elimination Session */}
        <div
          onClick={handleRetryMistakes}
          className="practice-3d-card"
          style={{
            backgroundColor: 'var(--card-selected-bg)',
            borderLeft: '4px solid var(--accent-crimson)',
            borderBottom: '4px solid #991B1B',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                backgroundColor: 'var(--accent-crimson-subtle)',
                color: 'var(--accent-crimson)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                border: '1px solid rgba(181, 43, 50, 0.3)',
                borderBottom: '2.5px solid #991B1B',
              }}
            >
              🎯
            </div>
            <span className="font-headline" style={{ fontSize: '11px', color: 'var(--accent-crimson)', fontWeight: 800 }}>
              {isTamil ? 'மீட்பு →' : 'Redeem →'}
            </span>
          </div>
          <h4
            className="font-headline"
            style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px 0' }}
          >
            {isTamil ? 'தவறு நீக்கல் பயிற்சி' : 'Mistake Elimination'}
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
            {isTamil
              ? 'முந்தைய அமர்வுகளில் தவறிய வினாக்கள் மற்றும் தேர்வாணைய பொறிகளை மீட்பு செய்க.'
              : 'Redeem past question traps and convert weak concepts into mastery.'}
          </p>
        </div>
      </div>

      {/* SECTION: FULL & SECTIONAL MOCKS */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h3
            className="font-headline"
            style={{
              fontSize: '14px',
              fontWeight: 800,
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              margin: 0,
            }}
          >
            {isTamil ? 'முழு & பகுதி மாதிரித் தேர்வுகள்' : 'Mock Test Simulations'}
          </h3>
          <span
            className="font-headline"
            style={{
              fontSize: '11px',
              color: 'var(--accent-gold)',
              fontWeight: 700,
              backgroundColor: 'rgba(214, 168, 79, 0.1)',
              padding: '2px 8px',
              borderRadius: '6px',
            }}
          >
            {SAMPLE_MOCK_TESTS.length} {isTamil ? 'தேர்வுகள் தயார்' : 'Available'}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {SAMPLE_MOCK_TESTS.map(mock => (
            <div
              key={mock.id}
              className="practice-3d-card"
              style={{
                borderBottom: '3.5px solid rgba(0, 0, 0, 0.45)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                cursor: 'default',
              }}
            >
              <div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                  <span
                    className="font-headline"
                    style={{
                      fontSize: '10px',
                      fontWeight: 800,
                      backgroundColor: 'var(--accent-gold-subtle)',
                      color: 'var(--accent-gold)',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      border: '1px solid rgba(214, 168, 79, 0.3)',
                    }}
                  >
                    {mock.category === 'FULL_MOCK' ? 'FULL SIMULATION' : 'SECTIONAL MOCK'}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    ⏱ {mock.durationMinutes} mins • {mock.totalQuestions} Questions
                  </span>
                </div>
                <h4
                  className="font-headline"
                  style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px 0' }}
                >
                  {isTamil ? mock.titleTa : mock.titleEn}
                </h4>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Total: {mock.totalMarks} Marks • Negative: {mock.negativeMarking}
                </span>
              </div>

              <button
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  arcadeAudio.haptic('medium');
                  startMockTest(mock.id);
                }}
                className="practice-action-btn-3d"
                style={{
                  padding: '10px 18px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--btn-secondary-bg)',
                  border: '1px solid var(--btn-secondary-border)',
                  borderBottom: '3.5px solid rgba(0, 0, 0, 0.5)',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                }}
              >
                {isTamil ? 'தேர்வை தொடங்கு' : 'Take Mock'} →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* TERTIARY ACTIONS: DAILY CHALLENGE & MISTAKE RETEST */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
        <button
          onClick={handleDailyChallenge}
          className="practice-3d-card"
          style={{
            border: '1px dashed var(--accent-gold)',
            borderLeft: '4px solid var(--accent-gold)',
            borderBottom: '3.5px solid #9D7528',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            color: 'var(--text-primary)',
          }}
        >
          <span style={{ fontSize: '24px' }}>⚡</span>
          <div>
            <div className="font-headline" style={{ fontSize: '14px', fontWeight: 800 }}>
              {isTamil ? 'தினசரி 10 வேகச் சவால்' : 'Daily 10 Challenge'}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
              10 Qs • 10 Mins speed drill
            </div>
          </div>
        </button>

        <button
          onClick={handleRetryMistakes}
          className="practice-3d-card"
          style={{
            backgroundColor: '#2E1118',
            border: '2.5px solid #000000',
            borderLeft: '6px solid #FF5757',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            color: 'var(--text-primary)',
          }}
        >
          <span style={{ fontSize: '24px' }}>🔄</span>
          <div>
            <div className="font-headline" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--accent-crimson)' }}>
              {isTamil ? 'தவறு நீக்கல் மறுதேர்வு' : 'Retry Mistakes'}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
              Retest previously missed concepts
            </div>
          </div>
        </button>

        <button
          onClick={() => {
            arcadeAudio.play('buttonPress');
            arcadeAudio.haptic('medium');
            if (typeof window !== 'undefined') {
              const url = new URL(window.location.href);
              url.searchParams.set('bookmarked', '1');
              window.history.replaceState({}, '', url.toString());
            }
            setScreen('pyq-archive');
          }}
          className="practice-3d-card"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '2.5px solid #000000',
            borderLeft: '6px solid var(--accent-gold)',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            color: 'var(--text-primary)',
          }}
        >
          <span style={{ fontSize: '24px' }}>⭐</span>
          <div>
            <div className="font-headline" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--accent-gold)' }}>
              {isTamil ? 'சேமித்த வினாக்கள் பெட்டகம்' : 'Saved Questions Vault'}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
              {isTamil ? 'நட்சத்திரமிட்ட வினாக்களை 1-கிளிக்கில் மறுபயிற்சி செய்க' : '1-Click Retest your starred PYQs'}
            </div>
          </div>
        </button>
      </div>

      {/* PYQ Filter Modal */}
      <PYQFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
      />
      <DailyAiTestModal
        isOpen={isDailyAiTestOpen}
        onClose={() => setIsDailyAiTestOpen(false)}
      />
    </div>
  );
};
