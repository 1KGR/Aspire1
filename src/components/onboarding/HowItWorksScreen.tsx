import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BookOpen, CheckCircle2, RotateCcw, CalendarCheck, Zap, ArrowRight, ArrowLeft, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

export const HowItWorksScreen: React.FC = () => {
  const { nextScreen, setScreen, isArcadeSoundEnabled, toggleArcadeSound, uiLanguage } = useApp();
  const [activeStep, setActiveStep] = useState<number>(0);
  const isTamil = uiLanguage === 'ta';

  const steps = [
    {
      icon: <BookOpen size={28} color="var(--accent-gold)" />,
      badge: 'Principle 01 / 05',
      badgeTa: 'கொள்கை 01 / 05',
      title: 'Know what to study.',
      titleTa: 'என்ன படிக்க வேண்டும் என்பதை அறிதல்.',
      description:
        'Instead of drowning in 800-page books, the platform deconstructs the syllabus into laser-targeted 30-minute conceptual nodes mapped directly to TNPSC requirements.',
      descriptionTa:
        '800 பக்க புத்தகங்களில் மூழ்காமல், TNPSC தேவைகளுக்கு நேரடியாக பொருந்தும் 30 நிமிட தெளிவான பாட அலகுகளாக பாடத்திட்டம் பிரிக்கப்பட்டுள்ளது.',
    },
    {
      icon: <CheckCircle2 size={28} color="#55C27C" />,
      badge: 'Principle 02 / 05',
      badgeTa: 'கொள்கை 02 / 05',
      title: 'Practice what matters.',
      titleTa: 'முக்கியமானவற்றைப் பயிற்சி செய்தல்.',
      description:
        'Solve verified Previous Year Questions (PYQs) and AI-synthesized concept drills with precise difficulty tagging. Every question has a purpose.',
      descriptionTa:
        'சரிபார்க்கப்பட்ட முந்தைய ஆண்டு வினாக்கள் மற்றும் AI பாட பயிற்சிகளை தீர்க்கவும். ஒவ்வொரு வினாவிற்கும் ஒரு நோக்கம் உண்டு.',
    },
    {
      icon: <RotateCcw size={28} color="var(--accent-crimson-soft)" />,
      badge: 'Principle 03 / 05',
      badgeTa: 'கொள்கை 03 / 05',
      title: 'Learn from every mistake.',
      titleTa: 'ஒவ்வொரு தவறிலிருந்தும் கற்றல்.',
      description:
        'Errors are automatically archived into your Mistake Notebook, categorized as concept gaps, careless misreads, or memory lapses, for spaced revision.',
      descriptionTa:
        'தவறுகள் தானாகவே உங்கள் தவறு குறிப்பேட்டில் சேமிக்கப்பட்டு, கருத்து இடைவெளி, கவனக்குறைவு அல்லது நினைவாற்றல் இடைவெளி என வகைப்படுத்தப்படுகின்றன.',
    },
    {
      icon: <CalendarCheck size={28} color="#7BA4D9" />,
      badge: 'Principle 04 / 05',
      badgeTa: 'கொள்கை 04 / 05',
      title: 'Stay ready for the exam.',
      titleTa: 'தேர்வுக்கு எப்போதும் தயாராக இருத்தல்.',
      description:
        'A living Exam Calendar tracks official notifications, application deadlines, hall tickets, and real-time countdowns without confusing rumors.',
      descriptionTa:
        'அதிகாரப்பூர்வ அறிவிப்புகள், விண்ணப்ப காலக்கெடு, ஹால் டிக்கெட் மற்றும் நேரடி கவுண்ட்டவுன்களை துல்லியமாக கண்காணிக்கும் நேரடி தேர்வு நாட்காட்டி.',
    },
    {
      icon: <Zap size={28} color="var(--accent-gold-bright)" />,
      badge: 'Principle 05 / 05',
      badgeTa: 'கொள்கை 05 / 05',
      title: 'Smart daily adaptation.',
      titleTa: 'அறிவார்ந்த தினசரி தகவமைப்பு.',
      description:
        'Have only 45 minutes today? Missed yesterday? The engine instantly recalibrates your plan. Zero guilt, 100% forward momentum.',
      descriptionTa:
        'இன்று 45 நிமிடங்கள் மட்டுமே உள்ளதா? நேற்று விடுபட்டதா? உங்கள் திட்டத்தை உடனடியாக சரிசெய்கிறது. குற்ற உணர்ச்சியின்றி முன்னேறுங்கள்.',
    },
  ];

  const current = steps[activeStep];

  const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
    arcadeAudio.play('buttonPress');
    arcadeAudio.haptic('light');

    if (activeStep < steps.length - 1) {
      setActiveStep((s) => s + 1);
    } else {
      triggerNeonBurst({ x: e.clientX, y: e.clientY });
      nextScreen();
    }
  };

  const handleStepClick = (index: number) => {
    arcadeAudio.play('toggle');
    arcadeAudio.haptic('light');
    setActiveStep(index);
  };

  return (
    <div className="onboarding-screen-container page-enter-motion matiks-grid-bg" style={{ justifyContent: 'space-between' }}>
      {/* Header bar */}
      <div className="onboarding-header-nav">
        <button
          onClick={() => {
            arcadeAudio.play('click');
            setActiveStep((s) => Math.max(0, s - 1));
          }}
          className="onboarding-nav-btn"
          style={{ opacity: activeStep === 0 ? 0.3 : 1, pointerEvents: activeStep === 0 ? 'none' : 'auto' }}
          disabled={activeStep === 0}
          aria-label="Previous principle"
        >
          <ArrowLeft size={18} />
        </button>

        <span className="onboarding-step-badge">
          <Sparkles size={13} color="var(--accent-gold)" />
          <span>{isTamil ? 'அடிப்படை தத்துவங்கள்' : 'Core Philosophy'}</span>
        </span>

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
              nextScreen();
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
            }}
          >
            {isTamil ? 'தவிர்' : 'Skip Intro'}
          </button>
        </div>
      </div>

      {/* Main Step Card */}
      <div style={{ margin: 'auto 0', padding: '16px 0' }}>
        {/* Step Indicator Progress Pills */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '28px', justifyContent: 'center' }}>
          {steps.map((_, i) => (
            <div
              key={i}
              onClick={() => handleStepClick(i)}
              style={{
                width: i === activeStep ? '36px' : '10px',
                height: '7px',
                borderRadius: '999px',
                backgroundColor: i === activeStep ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.1)',
                boxShadow: i === activeStep ? '0 0 12px rgba(214, 168, 79, 0.5)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
          ))}
        </div>

        {/* 3D Principle Card */}
        <div
          className="onboarding-3d-card card-3d-hover"
          style={{
            padding: '28px 24px',
            border: '1px solid var(--accent-gold-border)',
            borderBottom: '5px solid #9D7528',
            cursor: 'default',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px' }}>
            <div
              className="onboarding-card-icon"
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                background: 'rgba(214, 168, 79, 0.14)',
                borderColor: 'var(--accent-gold-border)',
                borderBottomColor: '#9D7528',
              }}
            >
              {current.icon}
            </div>

            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                textTransform: 'uppercase',
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: 'var(--accent-gold)',
              }}
            >
              {isTamil ? current.badgeTa : current.badge}
            </span>

            <h2
              className="font-headline"
              style={{
                fontSize: 'clamp(22px, 5vw, 28px)',
                fontWeight: 800,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                lineHeight: 1.25,
                margin: 0,
              }}
            >
              {isTamil ? current.titleTa : current.title}
            </h2>

            <p
              style={{
                fontSize: '15px',
                color: 'var(--text-secondary)',
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              {isTamil ? current.descriptionTa : current.description}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="onboarding-cta-bar">
        <button
          onClick={handleNext}
          className="btn-3d-gold"
          style={{
            width: '100%',
            height: '52px',
            fontSize: '16px',
            gap: '10px',
          }}
        >
          <span>
            {activeStep === steps.length - 1
              ? (isTamil ? 'இலக்குத் தேர்வுகளை அமைக்குக' : 'Configure Exam Targets')
              : (isTamil ? 'அடுத்த கொள்கை' : 'Next Principle')}
          </span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
