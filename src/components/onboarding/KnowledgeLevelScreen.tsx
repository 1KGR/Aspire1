import React from 'react';
import { useApp } from '../../context/AppContext';
import { KnowledgeLevel } from '../../types';
import { ArrowRight, ArrowLeft, Sprout, TrendingUp, Zap, Award, Sparkles, Volume2, VolumeX, Check } from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

export const KnowledgeLevelScreen: React.FC = () => {
  const {
    knowledgeLevel,
    setKnowledgeLevel,
    nextScreen,
    prevScreen,
    uiLanguage,
    isArcadeSoundEnabled,
    toggleArcadeSound,
  } = useApp();
  const isTamil = uiLanguage === 'ta';

  const levels: {
    id: KnowledgeLevel;
    title: string;
    tamilTitle: string;
    icon: React.ReactNode;
    badge: string;
    desc: string;
  }[] = [
    {
      id: 'starting_zero',
      title: 'Starting from zero',
      tamilTitle: 'அடிப்படையிலிருந்து தொடங்குதல்',
      icon: <Sprout size={24} color="#55C27C" />,
      badge: 'Zero Prior Prep',
      desc: 'First time entering TNPSC. Requires conceptual foundations from school textbooks before timed questions.',
    },
    {
      id: 'know_basics',
      title: 'Know the basics',
      tamilTitle: 'அடிப்படை பாட அறிவு உண்டு',
      icon: <TrendingUp size={24} color="var(--accent-gold)" />,
      badge: 'Building Depth',
      desc: 'Familiar with general studies and Tamil grammar basics. Needs structured concept depth and PYQ patterns.',
    },
    {
      id: 'prepared_before',
      title: 'Prepared before',
      tamilTitle: 'முன்பு தயாரிப்பு உண்டு',
      icon: <Award size={24} color="var(--accent-gold-bright)" />,
      badge: 'Exam Focused',
      desc: 'Covered standard coaching or syllabus portions. Ready for rigorous revision, PYQ mastery, and timed practice.',
    },
    {
      id: 'already_attempting',
      title: 'Already attempting exams',
      tamilTitle: 'ஏற்கனவே தேர்வுகள் எழுதியுள்ளேன்',
      icon: <Zap size={24} color="var(--accent-crimson-soft)" />,
      badge: 'Veteran Aspirant',
      desc: 'Active exam candidate with hall experience. Focused strictly on gap closure, mistake eradication, and rank accuracy.',
    },
  ];

  const handleSelect = (id: KnowledgeLevel) => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    setKnowledgeLevel(id);
  };

  const handleProceed = (e: React.MouseEvent<HTMLButtonElement>) => {
    arcadeAudio.play('buttonPress');
    arcadeAudio.haptic('success');
    triggerNeonBurst({ x: e.clientX, y: e.clientY });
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
          aria-label="Step 5 of 12"
          data-step="Step 5 of 12"
        >
          <Sparkles size={13} color="var(--accent-gold)" />
          <span>Step 5 of 12 · {isTamil ? 'பாட அறிவு நிலை' : 'Knowledge Level'}</span>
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
          {isTamil ? 'தற்போதைய பாட அறிவு நிலை' : 'Current Knowledge Level'}
        </h1>
        <p className="screen-subtitle" style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: '0 0 16px 0', lineHeight: 1.55 }}>
          {isTamil
            ? 'ஏமாற்றம் அல்லது சலிப்பைத் தவிர்க்க AI விளக்க ஆழத்தையும் வினா கடினத்தன்மையையும் துல்லியமாக அளவீடு செய்யும்.'
            : 'AI will calibrate explanation depth and question difficulty to prevent frustration or boredom.'}
        </p>

        {/* Educational Rationale Banner */}
        <div className="onboarding-rationale-box">
          <Sparkles size={18} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            <strong style={{ color: 'var(--accent-gold)', fontFamily: "var(--font-family-headline, 'Syne', sans-serif)" }}>
              Why is Aspire1 asking me this?
            </strong>{' '}
            {isTamil
              ? 'தொடக்க நிலை ஆர்வலர்களுக்கு பள்ளி பாடநூல் விளக்கங்கள் அளிக்கப்படும், அதே நேரத்தில் அனுபவமிக்கவர்கள் அடிப்படை அறிமுகங்களைத் தவிர்த்து நேரடியாக முந்தைய ஆண்டு வினாக்களுக்கு செல்லலாம்.'
              : 'Beginners receive foundational textbook walkthroughs, while experienced aspirants skip basic introductions directly into PYQ application and timed retests.'}
          </div>
        </div>
      </div>

      {/* 3D Knowledge Level Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
        {levels.map((lvl) => {
          const isSelected = knowledgeLevel === lvl.id;
          return (
            <div
              key={lvl.id}
              onClick={() => handleSelect(lvl.id)}
              className={`onboarding-3d-card card-3d-hover ${isSelected ? 'selected' : ''}`}
              style={{ padding: '18px 20px' }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                {/* 3D Icon Container */}
                <div
                  className="onboarding-card-icon"
                  style={{
                    background: isSelected ? 'rgba(214, 168, 79, 0.16)' : 'rgba(255, 255, 255, 0.04)',
                    borderColor: isSelected ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.1)',
                    borderBottomColor: isSelected ? '#9D7528' : 'rgba(0, 0, 0, 0.6)',
                  }}
                >
                  {lvl.icon}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px', flexWrap: 'wrap', gap: '6px' }}>
                    <span
                      className="font-headline"
                      style={{ fontSize: '16px', fontWeight: 750, color: 'var(--text-primary)' }}
                    >
                      {lvl.title}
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
                      {lvl.badge}
                    </span>
                  </div>

                  <div
                    style={{
                      fontSize: '12px',
                      color: isSelected ? 'var(--accent-gold-bright)' : 'var(--accent-gold)',
                      fontWeight: 650,
                      marginBottom: '6px',
                    }}
                    className="font-tamil"
                  >
                    {lvl.tamilTitle}
                  </div>

                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                    {lvl.desc}
                  </p>
                </div>

                {/* 3D Radio Indicator */}
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    border: isSelected ? '1px solid var(--accent-gold)' : '1px solid var(--border-medium)',
                    borderBottom: isSelected ? '2px solid #9D7528' : '2px solid rgba(0, 0, 0, 0.5)',
                    background: isSelected ? 'var(--accent-gold)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '4px',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {isSelected && <Check size={14} color="#0B0B0D" strokeWidth={3} />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sticky Action Footer */}
      <div className="onboarding-cta-bar">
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
          <span>{isTamil ? 'தேர்வுசெய்து தொடர்க' : 'Select & Continue'}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
