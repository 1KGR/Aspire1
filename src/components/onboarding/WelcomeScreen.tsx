import React from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, ArrowLeft, Compass, Target, Brain, Sparkles, Volume2, VolumeX, ShieldCheck } from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

export const WelcomeScreen: React.FC = () => {
  const {
    nextScreen,
    prevScreen,
    setScreen,
    currentUser,
    uiLanguage,
    isArcadeSoundEnabled,
    toggleArcadeSound,
  } = useApp();
  const isTamil = uiLanguage === 'ta';

  const handleProceed = (e: React.MouseEvent<HTMLButtonElement>) => {
    arcadeAudio.play('buttonPress');
    arcadeAudio.haptic('success');
    triggerNeonBurst({ x: e.clientX, y: e.clientY });
    nextScreen();
  };

  const handleCardClick = () => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
  };

  return (
    <div className="onboarding-screen-container page-enter-motion matiks-grid-bg">
      {/* Top Header with Back, Brand Badge, Sound Toggle and Skip */}
      <div className="onboarding-header-nav">
        <button
          onClick={() => {
            arcadeAudio.play('click');
            prevScreen();
          }}
          className="onboarding-nav-btn"
          aria-label="Go back"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="onboarding-step-badge">
          <Sparkles size={13} color="var(--accent-gold)" />
          <span>{isTamil ? 'அறிவார்ந்த சுற்றுச்சூழல்' : 'Aspirant Gateway'}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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

          <button
            onClick={() => {
              arcadeAudio.play('click');
              setScreen('home');
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              fontSize: 'var(--font-caption)',
              fontWeight: 600,
              cursor: 'pointer',
              padding: '8px 10px',
              borderRadius: '8px',
              transition: 'color 0.15s ease',
            }}
          >
            {isTamil ? 'தவிர்' : 'Skip'}
          </button>
        </div>
      </div>

      {/* Hero Editorial Header */}
      <div style={{ marginBottom: '28px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11px',
            color: 'var(--accent-gold)',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            fontWeight: 800,
            marginBottom: '8px',
            fontFamily: "var(--font-family-headline, 'Syne', sans-serif)",
          }}
        >
          <ShieldCheck size={14} />
          <span>{isTamil ? 'தேர்வு வழிகாட்டி சுற்றுச்சூழல்' : 'Intelligent Exam Ecosystem'}</span>
        </div>

        <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
          {isTamil ? 'வணக்கம், ' : 'Welcome, '}
          <span style={{ color: 'var(--accent-gold-bright)', fontWeight: 800 }}>
            {currentUser?.name && currentUser.name !== 'Aspirant'
              ? currentUser.name
              : (isTamil ? 'தேர்வர்' : 'Aspirant')}
          </span>
        </div>

        <h1
          className="font-headline"
          style={{
            fontSize: 'clamp(28px, 6vw, 36px)',
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
            margin: '0 0 12px 0',
          }}
        >
          {isTamil ? (
            <>
              உங்கள் இலக்கு.<br />
              <span style={{ color: 'var(--accent-gold)' }}>ஒரே தெளிவான பாதை.</span>
            </>
          ) : (
            <>
              Your Goal.<br />
              <span style={{ color: 'var(--accent-gold)' }}>One Clear Path.</span>
            </>
          )}
        </h1>

        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
          {isTamil
            ? 'தீவிர தேர்வர்களுக்காக பிரத்யேகமாக உருவாக்கப்பட்டது. பயிற்சி மைய இரைச்சல்கள் இல்லை. தேவையற்ற தகவல்கள் இல்லை. நீங்கள் தேர்வுக்கு தயாராக இன்று என்ன கற்க வேண்டும் என்பது மட்டுமே.'
            : 'Designed specifically for serious aspirants. No coaching noise. No information overload. Only what you must master today to become exam-ready.'}
        </p>
      </div>

      {/* 3 Core Architectural Pillars as 3D Physical Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
        {/* Pillar 1 */}
        <div
          className="onboarding-3d-card"
          role="button"
          tabIndex={0}
          onClick={handleCardClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleCardClick();
            }
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              className="onboarding-card-icon"
              style={{
                background: 'rgba(214, 168, 79, 0.12)',
                borderColor: 'var(--accent-gold-border)',
                color: 'var(--accent-gold)',
              }}
            >
              <Compass size={22} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                className="font-headline"
                style={{ fontSize: '16px', fontWeight: 750, color: 'var(--text-primary)' }}
              >
                {isTamil ? 'இலக்கு சார்ந்த தெளிவு' : 'Targeted Clarity'}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.45 }}>
                {isTamil
                  ? 'ஒவ்வொரு நாளும் விடையளிக்கிறது: "நான் இப்போது என்ன படிக்க வேண்டும்?"'
                  : 'Every single day answers: “What should I study right now?”'}
              </div>
            </div>
          </div>
        </div>

        {/* Pillar 2 */}
        <div
          className="onboarding-3d-card"
          role="button"
          tabIndex={0}
          onClick={handleCardClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleCardClick();
            }
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              className="onboarding-card-icon"
              style={{
                background: 'rgba(74, 123, 176, 0.15)',
                borderColor: 'rgba(74, 123, 176, 0.35)',
                color: '#7BA4D9',
              }}
            >
              <Brain size={22} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                className="font-headline"
                style={{ fontSize: '16px', fontWeight: 750, color: 'var(--text-primary)' }}
              >
                {isTamil ? 'அறிவார்ந்த ஒருங்கிணைப்பு' : 'Intelligent Synthesis'}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.45 }}>
                {isTamil
                  ? 'உங்கள் பயிற்சி மைய பாடங்களை TNPSC வினாக்களுடன் ஒருங்கிணைக்கிறது.'
                  : 'Harmonizes your coaching academy portions with TNPSC PYQs.'}
              </div>
            </div>
          </div>
        </div>

        {/* Pillar 3 */}
        <div
          className="onboarding-3d-card"
          role="button"
          tabIndex={0}
          onClick={handleCardClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleCardClick();
            }
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              className="onboarding-card-icon"
              style={{
                background: 'rgba(62, 136, 91, 0.15)',
                borderColor: 'rgba(62, 136, 91, 0.35)',
                color: '#55C27C',
              }}
            >
              <Target size={22} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                className="font-headline"
                style={{ fontSize: '16px', fontWeight: 750, color: 'var(--text-primary)' }}
              >
                {isTamil ? 'அனுபவ தேர்வுகள்' : 'Experience Attempts'}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.45 }}>
                {isTamil
                  ? 'தேர்வு பயமின்றி 2026 இடைக்கால தேர்வுகளை படிக்கட்டாக பயன்படுத்துங்கள்.'
                  : 'Leverage 2026 stepping-stone exams without exam pressure.'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Action Footer */}
      <div className="onboarding-cta-bar sticky-onboarding-cta">
        <button
          onClick={handleProceed}
          className="btn-3d-gold"
          style={{
            width: '100%',
            height: '52px',
            fontSize: '16px',
            gap: '10px',
          }}
        >
          <span>{isTamil ? 'தயாரிப்பைத் தொடங்குங்கள்' : 'Personalize Your Plan'}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
