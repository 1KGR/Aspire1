import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Clock,
  BookOpen,
  Target,
  Zap,
  GraduationCap,
  Volume2,
  VolumeX,
  CheckCircle2,
} from 'lucide-react';
import { BetaAnalyticsService } from '../../services/betaAnalyticsService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

export const PlanPreviewScreen: React.FC = () => {
  const {
    currentUser,
    exams,
    targetYear,
    dailyStudyHours,
    knowledgeLevel,
    academyState,
    uiLanguage,
    learningLanguage,
    planTasks,
    completeOnboarding,
    prevScreen,
    isArcadeSoundEnabled,
    toggleArcadeSound,
  } = useApp();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const isTamil = uiLanguage === 'ta';

  const selectedExams = exams.filter((e) => e.selected);
  const primaryExam = selectedExams[0] || {
    id: 'tnpsc_group2',
    name: 'TNPSC Group II / IIA',
    nameTa: 'டி.என்.பி.எஸ்.சி குரூப் II / IIA',
  };

  const getDailyMinutesNumber = (): number => {
    switch (dailyStudyHours) {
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

  const dailyMinutes = getDailyMinutesNumber();

  const handleEnterPlatform = async (e: React.MouseEvent<HTMLButtonElement>) => {
    arcadeAudio.play('fanfare');
    arcadeAudio.haptic('success');
    triggerNeonBurst({ x: e.clientX, y: e.clientY });

    setIsSubmitting(true);
    try {
      BetaAnalyticsService.track('ONBOARDING_PLAN_ACCEPTED', 'plan-preview', undefined, {
        examId: primaryExam.id,
        targetYear,
        dailyMinutes,
      });
      await completeOnboarding();
    } catch (err) {
      console.warn('[PlanPreviewScreen] Error completing onboarding:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="onboarding-screen-container page-enter-motion matiks-grid-bg">
      {/* Top Header */}
      <div>
        <div className="onboarding-header-nav">
          <button
            onClick={() => {
              arcadeAudio.play('click');
              prevScreen();
            }}
            className="onboarding-nav-btn"
            aria-label={isTamil ? 'முந்தைய பக்கம்' : 'Go back'}
          >
            <ArrowLeft size={18} />
          </button>

          <span
            className="onboarding-step-badge"
            aria-label="Step 11 of 12"
            data-step="Step 11 of 12"
          >
            <Sparkles size={13} color="var(--accent-gold)" />
            <span>Step 11 of 12 · {isTamil ? 'உங்கள் படிப்புத் திட்டம்' : 'Your Blueprint'}</span>
          </span>

          <button
            onClick={() => {
              toggleArcadeSound();
              arcadeAudio.play('toggle');
            }}
            className="onboarding-nav-btn"
            style={{ width: '40px', height: '40px', minWidth: '40px', minHeight: '40px' }}
            title={isArcadeSoundEnabled ? 'Mute Arcade Audio' : 'Enable Arcade Audio'}
            aria-label="Toggle arcade audio"
          >
            {isArcadeSoundEnabled ? (
              <Volume2 size={16} color="var(--accent-volt, #A3E635)" />
            ) : (
              <VolumeX size={16} color="var(--text-muted)" />
            )}
          </button>
        </div>

        {/* Editorial Heading */}
        <div style={{ marginBottom: '20px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '999px',
              background: 'rgba(214, 168, 79, 0.12)',
              border: '1px solid var(--accent-gold-border)',
              color: 'var(--accent-gold-bright)',
              fontSize: '11px',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '10px',
              fontFamily: "var(--font-family-headline, 'Syne', sans-serif)",
            }}
          >
            <Sparkles size={12} color="var(--accent-gold)" />
            <span>{isTamil ? 'பகுதி 3 · உங்கள் தனிப்பயன் திட்டம் தயார்' : 'PHASE 3 · YOUR PERSONALIZED BLUEPRINT'}</span>
          </div>

          <h1
            className="font-headline"
            style={{
              fontSize: 'clamp(24px, 5.5vw, 32px)',
              fontWeight: 800,
              lineHeight: 1.25,
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              margin: '0 0 10px 0',
            }}
          >
            {isTamil ? (
              <>
                {currentUser?.name || 'ஆர்வலர்'}, உங்களுக்கான{' '}
                <span style={{ color: 'var(--accent-gold)' }}>தயாரிப்புத் திட்டம்</span> உருவானது.
              </>
            ) : (
              <>
                {currentUser?.name || 'Aspirant'}, your{' '}
                <span style={{ color: 'var(--accent-gold)' }}>preparation plan</span> is ready.
              </>
            )}
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.55, margin: '0 0 16px 0' }}>
            {isTamil
              ? 'உங்கள் இலக்குத் தேர்வு, கிடைக்கும் நேரம் மற்றும் தொடக்க மதிப்பீட்டின் அடிப்படையில் வடிவமைக்கப்பட்ட உன்னதத் திட்டம்.'
              : 'Synthesized deterministically from your target exam, available hours, and diagnostic baseline.'}
          </p>

          {/* Educational Rationale Banner */}
          <div className="onboarding-rationale-box">
            <Sparkles size={18} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              <strong style={{ color: 'var(--accent-gold)', fontFamily: "var(--font-family-headline, 'Syne', sans-serif)" }}>
                Why is Aspire1 asking me this?
              </strong>{' '}
              {isTamil
                ? 'உங்கள் தினசரி கட்டளை மையத்திற்குச் செல்வதற்கு முன், ஒருங்கிணைக்கப்பட்ட திட்ட அளவுருக்கள் மற்றும் முதல் நாள் பணி வரிசையை மதிப்பாய்வு செய்யவும்.'
                : 'Review your unified blueprint parameters and Day 1 Task Queue Preview before committing to your daily command center.'}
            </div>
          </div>
        </div>

        {/* Synthesis Blueprint Card (3D Physical Container) */}
        <div
          className="onboarding-3d-card"
          style={{
            padding: '20px',
            marginBottom: '20px',
            cursor: 'default',
          }}
        >
          <div
            className="font-headline"
            style={{
              fontSize: '12px',
              fontWeight: 800,
              color: 'var(--accent-gold)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <CheckCircle2 size={15} />
            <span>{isTamil ? 'திட்டச் சுருக்கம்' : 'Preparation Overview Blueprint'}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {/* Target Exam */}
            <div
              style={{
                background: '#0B101E',
                padding: '12px 14px',
                borderRadius: '14px',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#FFC759', fontSize: '11px', fontWeight: 900 }}>
                <Target size={14} />
                <span>{isTamil ? 'முதன்மைத் தேர்வு' : 'Primary Target'}</span>
              </div>
              <div
                className="font-headline"
                style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}
              >
                {isTamil ? primaryExam.nameTa : primaryExam.name}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                {targetYear} {isTamil ? 'இலக்கு' : 'Cycle'}
              </div>
            </div>

            {/* Daily Study Commitment */}
            <div
              style={{
                background: '#0B101E',
                padding: '12px 14px',
                borderRadius: '14px',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#FFC759', fontSize: '11px', fontWeight: 900 }}>
                <Clock size={14} />
                <span>{isTamil ? 'தினசரி நேரம்' : 'Daily Pace'}</span>
              </div>
              <div
                className="font-headline"
                style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}
              >
                {dailyStudyHours} / {isTamil ? 'நாள்' : 'day'}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                {planTasks.length} {isTamil ? 'முக்கியப் பணிகள்' : 'focused tasks'}
              </div>
            </div>

            {/* Medium of Study */}
            <div
              style={{
                background: '#0B101E',
                padding: '12px 14px',
                borderRadius: '14px',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#FFC759', fontSize: '11px', fontWeight: 900 }}>
                <BookOpen size={14} />
                <span>{isTamil ? 'கற்றல் மொழி' : 'Medium'}</span>
              </div>
              <div
                className="font-headline"
                style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}
              >
                {learningLanguage === 'ta' ? 'தமிழ் (Tamil)' : 'English'}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                {isTamil ? 'இருமொழி வழிகாட்டல்' : 'Bilingual AI Ready'}
              </div>
            </div>

            {/* Learning Track */}
            <div
              style={{
                background: '#0B101E',
                padding: '12px 14px',
                borderRadius: '14px',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#FFC759', fontSize: '11px', fontWeight: 900 }}>
                <GraduationCap size={14} />
                <span>{isTamil ? 'பயிற்சி முறை' : 'Track Mode'}</span>
              </div>
              <div
                className="font-headline"
                style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}
              >
                {academyState.hasAcademy ? 'Academy Sync' : (isTamil ? 'சுய படிப்பு' : 'Self-Study')}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                {academyState.hasAcademy ? (academyState.name || 'Harmonized') : 'Pure Roadmap'}
              </div>
            </div>
          </div>
        </div>

        {/* Day 1 Task Queue Preview (Strictly Preserves Test String) */}
        <div
          className="onboarding-3d-card"
          style={{
            padding: '20px',
            marginBottom: '24px',
            cursor: 'default',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <span
              className="font-headline"
              style={{ fontSize: '13px', fontWeight: 900, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Zap size={16} color="#FFC759" />
              <span>Day 1 Task Queue Preview</span>
            </span>
            <span
              className="codedex-pill"
              style={{
                padding: '3px 10px',
                background: '#FFC759',
                border: '2px solid #000000',
                color: '#000000',
                fontFamily: "var(--font-family-headline, 'Syne', sans-serif)",
                fontSize: '11px',
                fontWeight: 900,
              }}
            >
              {dailyMinutes} {isTamil ? 'நிமிடம்' : 'mins total'}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {planTasks.slice(0, 3).map((task, idx) => (
              <div
                key={task.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 12px',
                  background: '#0B101E',
                  borderRadius: '12px',
                  border: '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                }}
              >
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: 'rgba(214, 168, 79, 0.2)',
                    border: '1px solid var(--accent-gold-border)',
                    color: 'var(--accent-gold-bright)',
                    fontSize: '12px',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontFamily: "var(--font-family-headline, 'Syne', sans-serif)",
                  }}
                >
                  {idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.35, wordBreak: 'break-word' }}>
                    {isTamil ? task.titleTa : task.titleEn}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {task.subject} · {task.durationMinutes} min
                  </div>
                </div>
                <span
                  style={{
                    padding: '3px 8px',
                    borderRadius: '6px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    color: 'var(--text-secondary)',
                    fontSize: '10px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  {task.type.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Action Footer */}
      <div className="onboarding-cta-bar sticky-onboarding-cta">
        <button
          onClick={handleEnterPlatform}
          disabled={isSubmitting}
          className="btn-3d-gold"
          style={{
            width: '100%',
            height: '54px',
            fontSize: '16px',
            gap: '10px',
            opacity: isSubmitting ? 0.7 : 1,
          }}
        >
          <span>
            {isSubmitting
              ? (isTamil ? 'அமைப்புகள் சேமிக்கப்படுகின்றன...' : 'Finalizing Your Blueprint...')
              : (isTamil ? 'முகப்புப் பக்கத்திற்குச் செல்க' : 'Enter Aspire1')}
          </span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
