import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { journeyService } from '../../services/journeyService';
import {
  Flame,
  Zap,
  RotateCcw,
  BookOpen,
  Users,
  Compass,
  ArrowRight,
  Sparkles,
  Target,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Activity,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface AspireStateAuraProps {
  onContinue: () => void;
  onReview: () => void;
  onOpenLibrary: () => void;
  onOpenPyqs?: () => void;
  onOpenCircles: () => void;
  onOpenSearch: () => void;
  onOpenSubjectBreakdown?: () => void;
}

export const AspireStateAura: React.FC<AspireStateAuraProps> = ({
  onContinue,
  onReview,
  onOpenLibrary,
  onOpenPyqs,
  onOpenCircles,
  onOpenSearch,
  onOpenSubjectBreakdown,
}) => {
  const {
    uiLanguage,
    learningLanguage,
    currentUser,
    streakDays,
    completedTopicsList = [],
    mistakes = [],
    planTasks = [],
    activeTopicId,
  } = useApp();

  const [showPulseDetails, setShowPulseDetails] = useState<boolean>(false);

  const isTamil = uiLanguage === 'ta';
  const aspirantName = currentUser?.name?.trim() || (isTamil ? 'தேர்வர்' : 'Aspirant');

  // Compute Authentic Learning Momentum via Journey Engine
  const activeMistakesCount = mistakes.length;
  const hasUnreviewedMistakes = activeMistakesCount > 0;
  const daysToExam = 68; // Primary TNPSC Prelims 2026 countdown

  const auraTelemetry = React.useMemo(() => {
    return journeyService.getAuraTelemetry({
      streakDays,
      completedTopics: completedTopicsList,
      mistakes,
    });
  }, [streakDays, completedTopicsList, mistakes]);

  const nextAction = React.useMemo(() => {
    return journeyService.getNextStudyAction({
      completedTopics: completedTopicsList,
      mistakes,
      activeTopicId,
    });
  }, [completedTopicsList, mistakes, activeTopicId]);

  // Dimensions (null if insufficient real learning events)
  const consistencyScore = auraTelemetry.consistencyScore;
  const masteryScore = auraTelemetry.masteryScore;
  const recallShieldScore = auraTelemetry.recallHealthScore;

  // Composite Readiness Index (Only computed from valid real signals)
  const validScores = [consistencyScore, masteryScore, recallShieldScore].filter(
    (s): s is number => s !== null
  );
  const overallReadiness =
    validScores.length > 0 && auraTelemetry.hasSufficientData
      ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length)
      : null;

  // SVG Circumferences for Concentric Arc System (viewBox 0 0 96 96, Center 48 48)
  const c1 = 251.32; // r = 40 (Consistency - Gold)
  const offset1 = consistencyScore !== null ? c1 * (1 - consistencyScore / 100) : c1;

  const c2 = 188.50; // r = 30 (Mastery - Emerald)
  const offset2 = masteryScore !== null ? c2 * (1 - masteryScore / 100) : c2;

  const c3 = 125.66; // r = 20 (Recall Shield - Crimson/Coral or Green)
  const offset3 = recallShieldScore !== null ? c3 * (1 - recallShieldScore / 100) : c3;

  // Active Task for 1-Click Launch
  const upNextTask =
    planTasks.find((t) => t.priority === 'UP_NEXT' && t.status === 'NOT_STARTED') ||
    planTasks.find((t) => t.status === 'NOT_STARTED') ||
    null;

  const isHighMomentum = streakDays >= 3 || (consistencyScore !== null && consistencyScore >= 50);

  // Focus Flow & Discipline Status
  const momentumLabel = isHighMomentum
    ? isTamil ? 'தீவிர கவன நிலை 🔥' : 'Peak Focus Flow 🔥'
    : isTamil ? 'சீரான தொடக்கம் 🎯' : 'Steady Study Flow 🎯';

  const stateHeadline = isTamil ? auraTelemetry.diagnosticHeadlineTa : auraTelemetry.diagnosticHeadlineEn;

  const diagnosticGuidance = React.useMemo(() => {
    if (activeMistakesCount > 0) {
      return isTamil
        ? `சமீபத்திய பயிற்சிகளில் ${activeMistakesCount} வினாப் பொறிகள் பதிவாகியுள்ளன. 4 நிமிட மீள்பார்வை அந்த மதிப்பெண்களை பாதுகாக்கும்.`
        : `${activeMistakesCount} unresolved traps logged. 4 minutes of focused review secures those marks.`;
    }
    if (completedTopicsList.length > 0) {
      return isTamil
        ? `${completedTopicsList.length} பாடங்களில் தயாரிப்பு முன்னேற்றம் பதிவாகியுள்ளது. அடுத்த மைல்கல்லை நோக்கித் தொடருங்கள்.`
        : `Progress recorded across ${completedTopicsList.length} syllabus topics. Continue onward to your next milestone.`;
    }
    return isTamil
      ? 'உங்கள் கற்றல் தடம் இன்னும் தொடங்கப்படவில்லை. முதல் மைல்கல்லை அமைத்து ஆரா சமிக்ஞையை உருவாக்குங்கள்.'
      : 'No study events logged yet. Establish your first milestone to calibrate your personal learning signal.';
  }, [activeMistakesCount, completedTopicsList.length, isTamil]);

  return (
    <div
      className="codedex-card-raised matiks-grid-bg"
      style={{
        position: 'relative',
        borderRadius: '24px',
        background: 'var(--card-bg)',
        border: '2.5px solid #000000',
        boxShadow: '5px 5px 0px #000000',
        padding: '22px 20px',
        overflow: 'hidden',
        marginBottom: '20px',
      }}
    >
      {/* 1. Cinematic Radial Learning Aura */}
      <div
        style={{
          position: 'absolute',
          top: '-50px',
          right: '-40px',
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          background: isHighMomentum
            ? 'radial-gradient(circle, rgba(255, 199, 89, 0.25) 0%, rgba(239, 68, 68, 0.12) 45%, transparent 70%)'
            : hasUnreviewedMistakes
            ? 'radial-gradient(circle, rgba(239, 68, 68, 0.22) 0%, rgba(255, 199, 89, 0.1) 45%, transparent 70%)'
            : 'radial-gradient(circle, rgba(16, 185, 129, 0.22) 0%, rgba(255, 199, 89, 0.08) 50%, transparent 70%)',
          filter: 'blur(45px)',
          pointerEvents: 'none',
          animation: 'auraBreath 7s ease-in-out infinite alternate',
        }}
      />

      {/* 2. Top Bar: Aspirant Energy State + Responsive Find Anything Trigger */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '14px',
          position: 'relative',
          zIndex: 2,
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Codedex 3D Momentum Badge */}
          <span
            className="codedex-pill font-headline"
            style={{
              background: '#FFC759',
              color: '#000000',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              fontSize: '11px',
              fontWeight: 900,
              padding: '4px 10px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#000000',
                display: 'inline-block',
                animation: 'pulseRing 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
              }}
            />
            <span>{momentumLabel}</span>
          </span>

          <span
            className="font-mono"
            style={{
              background: 'var(--bg-secondary)',
              color: 'var(--codedex-cyan)',
              border: '1.5px solid var(--card-border, #000000)',
              boxShadow: '1.5px 1.5px 0px #000000',
              padding: '3px 9px',
              borderRadius: '8px',
              fontSize: '11px',
              fontWeight: 800,
              lineHeight: 1.35,
            }}
          >
            {overallReadiness !== null
              ? `${overallReadiness}% ${isTamil ? 'தயார்நிலை' : 'READINESS'}`
              : isTamil
              ? 'சமிக்ஞை கட்டமைப்பில்'
              : 'CALIBRATING'}
          </span>
        </div>

        {/* Global Search / Intent Bar Pill */}
        <button
          onClick={onOpenSearch}
          className="codedex-btn font-headline"
          style={{
            padding: '8px 16px',
            minHeight: '40px',
            fontSize: '12px',
            borderRadius: '10px',
            gap: '6px',
            background: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            border: '2px solid #000000',
            boxShadow: '2.5px 2.5px 0px #000000',
            lineHeight: 1.35,
          }}
          title="Global Search & Intent (Cmd+K)"
        >
          <span>🔍</span>
          <span>{isTamil ? 'தேடுக...' : 'Find Anything'}</span>
          <kbd
            className="hidden-mobile font-mono"
            style={{
              fontSize: '9px',
              background: 'var(--bg-secondary)',
              padding: '2px 6px',
              borderRadius: '4px',
              color: 'var(--accent-gold)',
              border: '1px solid var(--accent-gold-border)',
            }}
          >
            ⌘K
          </kbd>
        </button>
      </div>

      {/* 3. Aspire State Headline & Living Learning Pulse Multi-Ring Centerpiece */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
          marginBottom: '16px',
          gap: '16px',
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Aspirant Identity & Horizon Context */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span
              className="font-headline"
              style={{ fontSize: '12px', fontWeight: 900, color: 'var(--accent-gold)', textTransform: isTamil ? 'none' : 'uppercase', letterSpacing: isTamil ? '0px' : '0.04em' }}
            >
              {aspirantName}
            </span>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700 }}>
              {isTamil ? 'டி.என்.பி.எஸ்.சி 2026/27' : 'TNPSC Combined 2026/27'}
            </span>
          </div>

          <h1
            className="font-headline font-black"
            style={{
              fontSize: isTamil ? '20px' : '22px',
              color: 'var(--text-primary)',
              lineHeight: isTamil ? 1.4 : 1.25,
              margin: '0 0 6px',
            }}
          >
            {stateHeadline}
          </h1>
          <p
            style={{
              fontSize: '13px',
              color: 'var(--text-secondary)',
              margin: 0,
              lineHeight: isTamil ? 1.65 : 1.5,
              maxWidth: '520px',
            }}
          >
            {diagnosticGuidance}
          </p>
        </div>

        {/* 3-Ring Living Learning Pulse with 3D Neo-Brutal frame */}
        <div
          onClick={() => setShowPulseDetails((prev) => !prev)}
          style={{
            position: 'relative',
            width: '96px',
            height: '96px',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            borderRadius: '50%',
            background: 'var(--bg-secondary)',
            border: '2.5px solid #000000',
            boxShadow: '3.5px 3.5px 0px #000000',
            transition: 'transform 0.15s ease',
          }}
          title="Click to toggle Learning Pulse metrics (Consistency, Mastery, Recall Shield)"
        >
          {/* Ambient Glow */}
          <div
            style={{
              position: 'absolute',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255, 199, 89, 0.35) 0%, rgba(239, 68, 68, 0.15) 60%, transparent 80%)',
              filter: 'blur(8px)',
            }}
          />

          <svg
            width="88"
            height="88"
            viewBox="0 0 96 96"
            style={{ transform: 'rotate(-90deg)', overflow: 'visible' }}
          >
            {/* Background Track 1 (Consistency) */}
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="#1E293B"
              strokeWidth="5"
              fill="none"
            />
            {/* Active Arc 1: Consistency (Gold) */}
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke={consistencyScore !== null ? '#FFC759' : 'rgba(255, 199, 89, 0.35)'}
              strokeWidth="5"
              strokeDasharray={consistencyScore !== null ? c1 : '6 6'}
              strokeDashoffset={consistencyScore !== null ? offset1 : 0}
              strokeLinecap="round"
              fill="none"
              style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
            />

            {/* Background Track 2 (Mastery) */}
            <circle
              cx="48"
              cy="48"
              r="30"
              stroke="#1E293B"
              strokeWidth="5"
              fill="none"
            />
            {/* Active Arc 2: Mastery (Emerald) */}
            <circle
              cx="48"
              cy="48"
              r="30"
              stroke={masteryScore !== null ? '#10B981' : 'rgba(16, 185, 129, 0.35)'}
              strokeWidth="5"
              strokeDasharray={masteryScore !== null ? c2 : '5 5'}
              strokeDashoffset={masteryScore !== null ? offset2 : 0}
              strokeLinecap="round"
              fill="none"
              style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
            />

            {/* Background Track 3 (Recall Shield) */}
            <circle
              cx="48"
              cy="48"
              r="20"
              stroke="#1E293B"
              strokeWidth="5"
              fill="none"
            />
            {/* Active Arc 3: Recall Shield (Coral or Emerald) */}
            <circle
              cx="48"
              cy="48"
              r="20"
              stroke={recallShieldScore !== null ? (hasUnreviewedMistakes ? '#EF4444' : '#10B981') : '#475569'}
              strokeWidth="5"
              strokeDasharray={recallShieldScore !== null ? c3 : '4 4'}
              strokeDashoffset={recallShieldScore !== null ? offset3 : 0}
              strokeLinecap="round"
              fill="none"
              style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
            />
          </svg>

          {/* Central Glowing Readiness Indicator */}
          <div
            style={{
              position: 'absolute',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <span
              className="font-mono"
              style={{
                fontSize: overallReadiness !== null ? '15px' : '18px',
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.03em',
                lineHeight: 1,
              }}
            >
              {overallReadiness !== null ? `${overallReadiness}%` : '✦'}
            </span>
            <span
              className="font-headline"
              style={{
                fontSize: '8px',
                fontWeight: 900,
                color: '#FFC759',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginTop: '1px',
              }}
            >
              {overallReadiness !== null ? (isTamil ? 'ஆரா' : 'AURA') : (isTamil ? 'அமைப்பில்' : 'BUILDING')}
            </span>
          </div>
        </div>
      </div>

      {/* 4. Optional Pulse Breakdown Popover */}
      {showPulseDetails && (
        <div
          className="codedex-card"
          style={{
            position: 'relative',
            zIndex: 3,
            padding: '14px 16px',
            borderRadius: '16px',
            background: '#0F172A',
            border: '2.5px solid #000000',
            boxShadow: '4px 4px 0px #000000',
            marginBottom: '14px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
            fontSize: '11px',
            animation: 'fadeIn 0.2s ease',
          }}
        >
          <div
            style={{
              background: '#141B2D',
              border: '1.5px solid #000000',
              boxShadow: '1.5px 1.5px 0px #000000',
              borderRadius: '10px',
              padding: '8px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#FFC759', border: '1px solid #000' }} />
            <div>
              <div style={{ fontWeight: 900, color: '#FFC759' }}>
                {consistencyScore !== null ? `${consistencyScore}%` : (isTamil ? 'கட்டமைப்பில்' : 'Building')} {isTamil ? 'கவன நிலை' : 'Focus Flow'}
              </div>
              <div style={{ color: '#94A3B8', fontSize: '10px' }}>
                {streakDays > 0 ? `${streakDays}d ${isTamil ? 'தொடர்நிலை' : 'streak'}` : (isTamil ? 'தொடக்கம்' : 'New session')}
              </div>
            </div>
          </div>

          <div
            style={{
              background: '#141B2D',
              border: '1.5px solid #000000',
              boxShadow: '1.5px 1.5px 0px #000000',
              borderRadius: '10px',
              padding: '8px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981', border: '1px solid #000' }} />
            <div>
              <div style={{ fontWeight: 900, color: '#10B981' }}>
                {masteryScore !== null ? `${masteryScore}%` : (isTamil ? 'தொடக்கம்' : 'Establishing')} {isTamil ? 'பாடத்தேர்ச்சி' : 'Mastery'}
              </div>
              <div style={{ color: '#94A3B8', fontSize: '10px' }}>
                {completedTopicsList.length > 0 ? `${completedTopicsList.length} ${isTamil ? 'பாடங்கள்' : 'topics'}` : (isTamil ? '0 பாடங்கள்' : '0 topics')}
              </div>
            </div>
          </div>

          <div
            style={{
              background: '#141B2D',
              border: '1.5px solid #000000',
              boxShadow: '1.5px 1.5px 0px #000000',
              borderRadius: '10px',
              padding: '8px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: hasUnreviewedMistakes ? '#EF4444' : '#10B981', border: '1px solid #000' }} />
            <div>
              <div style={{ fontWeight: 900, color: hasUnreviewedMistakes ? '#EF4444' : '#10B981' }}>
                {recallShieldScore !== null ? `${recallShieldScore}%` : (isTamil ? 'சமிக்ஞை' : 'Signal')} {isTamil ? 'நினைவுக்கவசம்' : 'Recall'}
              </div>
              <div style={{ color: '#94A3B8', fontSize: '10px' }}>
                {hasUnreviewedMistakes ? `${activeMistakesCount} ${isTamil ? 'பிழைகள்' : 'traps'}` : (isTamil ? 'தெளிவான நிலை' : 'Clean')}
              </div>
            </div>
          </div>

          {onOpenSubjectBreakdown && (
            <div style={{ gridColumn: 'span 3', marginTop: '6px', paddingTop: '8px', borderTop: '1px solid #1E293B' }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenSubjectBreakdown();
                }}
                className="codedex-btn codedex-btn-gold w-full font-headline"
                style={{
                  fontSize: '11px',
                  fontWeight: 900,
                  padding: '8px 14px',
                  justifyContent: 'center',
                  gap: '6px',
                  border: '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  minHeight: '40px',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <span>📊 {isTamil ? 'பாடம்வாரி முழு முன்னேற்றத்தைக் காண்க →' : 'View Subject & Unit Progress Breakdown →'}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* 5. Codedex 3D Inline Status Strip */}
      <div
        data-testid="inline-status-strip"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '10px 14px',
          borderRadius: '14px',
          background: '#0A0E1A',
          border: '2px solid #000000',
          boxShadow: '3px 3px 0px #000000',
          position: 'relative',
          zIndex: 2,
          fontSize: '11px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 900, color: '#FFC759' }}>
            {streakDays}d {isTamil ? 'தொடர்நிலை' : 'streak'}
          </span>
          <span style={{ color: '#475569' }}>•</span>
          <span style={{ fontWeight: 800, color: '#10B981' }}>
            {completedTopicsList.length} {isTamil ? 'தேர்ச்சி' : 'mastered'}
          </span>
          <span style={{ color: '#475569' }}>•</span>
          <span style={{ fontWeight: 800, color: hasUnreviewedMistakes ? '#EF4444' : '#94A3B8' }}>
            {mistakes.length} {isTamil ? 'பொறிகள்' : 'traps'} ({mistakes.length} {isTamil ? 'பிழைகள்' : 'mistakes'})
          </span>
          <span style={{ color: '#475569' }}>•</span>
          <span style={{ fontWeight: 800, color: '#94A3B8' }}>
            {daysToExam}d {isTamil ? 'தேர்வு நாள்' : 'countdown'}
          </span>
        </div>

        <button
          onClick={onReview}
          className={`codedex-btn font-headline ${hasUnreviewedMistakes ? 'codedex-btn-crimson' : 'codedex-btn-dark'}`}
          style={{
            padding: '8px 16px',
            fontSize: '11px',
            fontWeight: 900,
            gap: '6px',
            borderRadius: '10px',
            border: '2px solid #000000',
            boxShadow: '2.5px 2.5px 0px #000000',
            minHeight: '40px',
            display: 'inline-flex',
            alignItems: 'center',
          }}
          title="Review trapped mistakes"
        >
          <RotateCcw size={12} />
          <span>
            {hasUnreviewedMistakes
              ? (isTamil ? `${mistakes.length} பிழைகளை திருத்து` : `Fix ${mistakes.length} Traps`)
              : (isTamil ? 'மீள்பார்வை' : 'Traps Clean')}
          </span>
        </button>
      </div>
    </div>
  );
};
