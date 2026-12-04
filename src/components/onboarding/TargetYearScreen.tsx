import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, ArrowLeft, Calendar, Compass, Sparkles, Volume2, VolumeX, Check } from 'lucide-react';
import { PersistenceService } from '../../services/persistenceService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

export const TargetYearScreen: React.FC = () => {
  const {
    targetYear,
    setTargetYear,
    nextScreen,
    prevScreen,
    currentUser,
    setCurrentUser,
    uiLanguage,
    isArcadeSoundEnabled,
    toggleArcadeSound,
  } = useApp();
  const isTamil = uiLanguage === 'ta';
  const [attemptExperience, setAttemptExperience] = useState<boolean>(
    currentUser?.attemptEarlierExamsAsExperience !== undefined
      ? currentUser.attemptEarlierExamsAsExperience
      : true
  );

  const years = [
    {
      year: 2026,
      tag: 'Fast-Track Cycle',
      tagTa: 'விரைவுப் பாதை',
      description: 'Focus on high-yield revision, PYQ mastery, and exam time management.',
      descriptionTa: 'முக்கிய பாட மீளாய்வு, முந்தைய ஆண்டு வினாக்கள் மற்றும் நேர மேலாண்மை.',
    },
    {
      year: 2027,
      tag: 'Comprehensive Cycle',
      tagTa: 'விரிவான பாதை',
      description: 'Systematic conceptual depth, full syllabus coverage, and progressive milestone mocks.',
      descriptionTa: 'முறையான கோட்பாடு ஆழம், முழு பாடத்திட்ட கவரேஜ் மற்றும் படிப்படியான மாதிரி தேர்வுகள்.',
    },
    {
      year: 2028,
      tag: 'Foundation Track',
      tagTa: 'அடிப்படைப் பாதை',
      description: 'Long-term foundational grounding for college graduates and early career aspirants.',
      descriptionTa: 'கல்லூரி மாணவர்கள் மற்றும் புதிய ஆர்வலர்களுக்கான வலுவான அடித்தளத் தயாரிப்பு.',
    },
  ];

  const handleSelectYear = (year: number) => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    setTargetYear(year);
  };

  const handleProceed = (e: React.MouseEvent<HTMLButtonElement>) => {
    arcadeAudio.play('buttonPress');
    arcadeAudio.haptic('success');
    triggerNeonBurst({ x: e.clientX, y: e.clientY });

    if (currentUser) {
      const updated = { ...currentUser, attemptEarlierExamsAsExperience: attemptExperience };
      setCurrentUser(updated);
      PersistenceService.saveUserProfile(updated).catch(console.warn);
    }
    nextScreen();
  };

  return (
    <div className="onboarding-screen-container page-enter-motion matiks-grid-bg">
      {/* Top Navigation */}
      <div className="onboarding-header-nav">
        <button
          onClick={() => {
            arcadeAudio.play('click');
            prevScreen();
          }}
          className="onboarding-nav-btn"
          aria-label="Previous step"
        >
          <ArrowLeft size={18} />
        </button>

        <span
          className="onboarding-step-badge"
          aria-label="Step 4 of 12"
          data-step="Step 4 of 12"
        >
          <Sparkles size={13} color="var(--accent-gold)" />
          <span>Step 4 of 12 · {isTamil ? 'இலக்கு ஆண்டு' : 'Target Year'}</span>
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

      {/* Editorial Header */}
      <div style={{ marginBottom: '20px' }}>
        <h1
          className="font-headline screen-title"
          style={{
            fontSize: 'clamp(24px, 5vw, 30px)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
            margin: '0 0 8px 0',
          }}
        >
          {isTamil ? 'இலக்கு தயாரிப்பு ஆண்டு' : 'Target Preparation Year'}
        </h1>
        <p className="screen-subtitle" style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: '0 0 16px 0', lineHeight: 1.55 }}>
          {isTamil
            ? 'உங்கள் முதன்மைத் தேர்வை எந்த ஆண்டில் எழுத திட்டமிட்டுள்ளீர்கள்?'
            : 'When do you plan to take your primary target examination?'}
        </p>

        {/* Educational Rationale Banner */}
        <div className="onboarding-rationale-box">
          <Sparkles size={18} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            <strong style={{ color: 'var(--accent-gold)', fontFamily: "var(--font-family-headline, 'Syne', sans-serif)" }}>
              Why is Aspire1 asking me this?
            </strong>{' '}
            {isTamil
              ? 'உங்கள் இலக்கு ஆண்டு வாராந்திர பாடத்திட்ட பரவல் வளைவை சரிசெய்கிறது, இதனால் நேரப்படுத்தப்பட்ட மாதிரித் தேர்வுகளுக்கு போதுமான அவகாசம் கிடைக்கும்.'
              : 'Your target year calibrates the weekly syllabus distribution curve so you complete comprehensive coverage with ample time for timed mock test simulations.'}
          </div>
        </div>
      </div>

      {/* Year Selection Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
        {years.map((item) => {
          const isSelected = targetYear === item.year;
          return (
            <div
              key={item.year}
              onClick={() => handleSelectYear(item.year)}
              className={`onboarding-3d-card card-3d-hover ${isSelected ? 'selected' : ''}`}
              style={{ padding: '18px 20px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {/* Year Block */}
                <div
                  className="onboarding-card-icon"
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '14px',
                    background: isSelected ? 'rgba(214, 168, 79, 0.16)' : 'rgba(255, 255, 255, 0.04)',
                    borderColor: isSelected ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.1)',
                    borderBottomColor: isSelected ? '#9D7528' : 'rgba(0, 0, 0, 0.6)',
                    flexDirection: 'column',
                    gap: '2px',
                  }}
                >
                  <Calendar size={16} color={isSelected ? 'var(--accent-gold)' : 'var(--text-muted)'} />
                  <span
                    className="font-headline"
                    style={{
                      fontSize: '13px',
                      fontWeight: 800,
                      color: isSelected ? 'var(--accent-gold-bright)' : 'var(--text-primary)',
                    }}
                  >
                    {item.year}
                  </span>
                </div>

                {/* Details */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                    <span
                      className="font-headline"
                      style={{ fontSize: '16px', fontWeight: 750, color: 'var(--text-primary)' }}
                    >
                      {isTamil ? `இலக்கு ஆண்டு ${item.year}` : `Target Year ${item.year}`}
                    </span>
                    <span
                      style={{
                        padding: '2px 8px',
                        borderRadius: '6px',
                        background: isSelected ? 'rgba(214, 168, 79, 0.2)' : 'rgba(255, 255, 255, 0.06)',
                        color: isSelected ? 'var(--accent-gold-bright)' : 'var(--text-muted)',
                        fontFamily: "var(--font-family-headline, 'Syne', sans-serif)",
                        fontSize: '11px',
                        fontWeight: 750,
                      }}
                    >
                      {isTamil ? item.tagTa : item.tag}
                    </span>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
                    {isTamil ? item.descriptionTa : item.description}
                  </p>
                </div>

                {/* Check Indicator */}
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '8px',
                    border: isSelected ? '1px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                    borderBottom: isSelected ? '2px solid #9D7528' : '2px solid rgba(0, 0, 0, 0.4)',
                    background: isSelected ? 'var(--accent-gold)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.15s ease',
                  }}
                >
                  {isSelected && <Check size={16} color="#0B0B0D" strokeWidth={3} />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Experience Attempt Preference for 2027+ Candidates */}
      {targetYear >= 2027 && (
        <div
          className="onboarding-3d-card"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--accent-gold-border)',
            borderBottom: '4px solid #9D7528',
            marginBottom: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Compass size={18} color="var(--accent-gold)" />
            <span
              className="font-headline"
              style={{ fontSize: '14px', fontWeight: 800, color: 'var(--accent-gold-bright)' }}
            >
              {isTamil ? 'அனுபவ தேர்வு விருப்பம்' : 'Experience Milestone Preference'}
            </span>
          </div>

          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 14px 0' }}>
            {isTamil
              ? '2026 போன்ற இடைக்கால தேர்வுகளை தேர்வு பயமின்றி அனுபவ தேர்வாக எழுத விரும்புகிறீர்களா?'
              : 'Would you like to attempt earlier exams (e.g. 2026) as experience attempts?'}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px' }}>
            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('toggle');
                setAttemptExperience(true);
              }}
              style={{
                padding: '12px 14px',
                borderRadius: '12px',
                background: attemptExperience ? 'rgba(214, 168, 79, 0.16)' : 'var(--bg-elevated)',
                border: attemptExperience ? '1px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                borderBottom: attemptExperience ? '3px solid #9D7528' : '3px solid rgba(0, 0, 0, 0.4)',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'all 0.15s ease',
              }}
            >
              <div>
                <div
                  className="font-headline"
                  style={{
                    fontWeight: 750,
                    color: attemptExperience ? 'var(--accent-gold-bright)' : 'var(--text-primary)',
                    fontSize: '13px',
                  }}
                >
                  {isTamil ? 'ஆம், அனுபவமாக' : 'Yes, as Experience'}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {isTamil ? 'தேர்வுக் கூடம் பழகுதல்' : 'Real exam-hall pacing'}
                </div>
              </div>
              {attemptExperience && <Check size={16} color="var(--accent-gold)" strokeWidth={3} />}
            </button>

            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('toggle');
                setAttemptExperience(false);
              }}
              style={{
                padding: '12px 14px',
                borderRadius: '12px',
                background: !attemptExperience ? 'rgba(214, 168, 79, 0.16)' : 'var(--bg-elevated)',
                border: !attemptExperience ? '1px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                borderBottom: !attemptExperience ? '3px solid #9D7528' : '3px solid rgba(0, 0, 0, 0.4)',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'all 0.15s ease',
              }}
            >
              <div>
                <div
                  className="font-headline"
                  style={{
                    fontWeight: 750,
                    color: !attemptExperience ? 'var(--accent-gold-bright)' : 'var(--text-primary)',
                    fontSize: '13px',
                  }}
                >
                  {isTamil ? 'இல்லை, இலக்கு மட்டும்' : 'No, Target Only'}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {isTamil ? `${targetYear} மீது கவனம்` : `Focus on ${targetYear}`}
                </div>
              </div>
              {!attemptExperience && <Check size={16} color="var(--accent-gold)" strokeWidth={3} />}
            </button>
          </div>
        </div>
      )}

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
          <span>{isTamil ? 'இலக்கு காலவரிசையை உறுதிசெய்க' : 'Confirm Target Timeline'}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
