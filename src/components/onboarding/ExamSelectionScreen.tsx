import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Check, ArrowRight, ArrowLeft, Layers, AlertCircle, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

export const ExamSelectionScreen: React.FC = () => {
  const {
    exams,
    toggleExam,
    nextScreen,
    prevScreen,
    uiLanguage,
    isArcadeSoundEnabled,
    toggleArcadeSound,
  } = useApp();
  const [activeTab, setActiveTab] = useState<'TNPSC' | 'SSC' | 'UPSC' | 'BANKING'>('TNPSC');

  const selectedCount = exams.filter((e) => e.selected).length;
  const isTamil = uiLanguage === 'ta';

  const handleToggle = (id: string, e: React.MouseEvent) => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    toggleExam(id);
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
          aria-label="Step 3 of 12"
          data-step="Step 3 of 12"
        >
          <Sparkles size={13} color="var(--accent-gold)" />
          <span>Step 3 of 12 · {isTamil ? 'தேர்வுகள்' : 'Target Exams'}</span>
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
          {isTamil ? 'இலக்குத் தேர்வுகள்' : 'Target Examinations'}
        </h1>
        <p className="screen-subtitle" style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: '0 0 16px 0', lineHeight: 1.55 }}>
          {isTamil
            ? 'ஒன்று அல்லது அதற்கு மேற்பட்ட தேர்வுகளைத் தேர்ந்தெடுக்கவும். பொதுவான பாடத்திட்டங்களை ஒருங்கிணைத்து Aspire1 உங்களுக்கு வழிகாட்டும்.'
            : 'Select one or multiple exams. Aspire1 coordinates overlapping syllabus portions so you prepare efficiently.'}
        </p>

        {/* Rationale Banner (Strict Section Requirement & Test Assertion) */}
        <div className="onboarding-rationale-box">
          <Sparkles size={18} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            <strong style={{ color: 'var(--accent-gold)', fontFamily: "var(--font-family-headline, 'Syne', sans-serif)" }}>
              Why is Aspire1 asking me this?
            </strong>{' '}
            {isTamil
              ? 'பல தேர்வுகளைத் தேர்ந்தெடுப்பது, பொது அறிவு மற்றும் திறனறிப் பாடங்களை மீண்டும் படிக்காமல் ஒரே முறையில் படிக்க உதவுகிறது.'
              : 'Selecting multiple examinations enables Aspire1 to merge common General Studies portions (Polity, History, Aptitude) without duplicating daily tasks.'}
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="tab-fade-mask"
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '8px',
          marginBottom: '20px',
        }}
      >
        {(['TNPSC', 'SSC', 'UPSC', 'BANKING'] as const).map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => {
                arcadeAudio.play('toggle');
                setActiveTab(tab);
              }}
              style={{
                padding: '8px 16px',
                borderRadius: '999px',
                background: isActive ? 'var(--accent-gold)' : 'var(--bg-card)',
                color: isActive ? '#0E0D0B' : 'var(--text-secondary)',
                border: isActive ? '1px solid #E5BA60' : '1px solid var(--border-subtle)',
                borderBottom: isActive ? '3px solid #9D7528' : '3px solid rgba(0, 0, 0, 0.4)',
                fontFamily: "var(--font-family-headline, 'Syne', sans-serif)",
                fontSize: '12px',
                fontWeight: 800,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                minHeight: '40px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.15s ease',
              }}
            >
              <span>{tab}</span>
              <span style={{ fontSize: '10px', opacity: isActive ? 0.9 : 0.6 }}>
                {tab === 'TNPSC' ? (isTamil ? '· நடப்பு' : '· Active') : (isTamil ? '· விரைவில்' : '· Soon')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Exam Cards Grid */}
      {activeTab === 'TNPSC' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
          {exams.map((item) => {
            const isSelected = item.selected;
            return (
              <div
                key={item.id}
                onClick={(e) => handleToggle(item.id, e)}
                className={`onboarding-3d-card card-3d-hover ${isSelected ? 'selected' : ''}`}
                style={{ padding: '16px 18px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '11px',
                          color: isSelected ? 'var(--accent-gold-bright)' : 'var(--text-muted)',
                          fontWeight: 750,
                          letterSpacing: '0.05em',
                        }}
                      >
                        {item.code}
                      </span>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 750,
                          padding: '2px 8px',
                          borderRadius: '6px',
                          background: isSelected ? 'rgba(214, 168, 79, 0.2)' : 'rgba(255, 255, 255, 0.06)',
                          color: isSelected ? 'var(--accent-gold-bright)' : 'var(--text-secondary)',
                        }}
                      >
                        {item.level}
                      </span>
                    </div>

                    <div
                      className="font-headline"
                      style={{ fontSize: '16px', fontWeight: 750, color: 'var(--text-primary)' }}
                    >
                      {item.name}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }} className="font-tamil">
                      {item.nameTa} • <span style={{ color: 'var(--text-muted)' }}>{item.posts}</span>
                    </div>
                  </div>

                  {/* 3D Checkbox */}
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '10px',
                      border: isSelected ? '1px solid var(--accent-gold)' : '1px solid var(--border-medium)',
                      borderBottom: isSelected ? '3px solid #9D7528' : '3px solid rgba(0, 0, 0, 0.5)',
                      background: isSelected ? 'var(--accent-gold)' : 'rgba(0, 0, 0, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginLeft: '16px',
                      transition: 'all 0.15s ease',
                      flexShrink: 0,
                    }}
                  >
                    {isSelected && <Check size={18} color="#0B0B0D" strokeWidth={3} />}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Empty State when 0 selected */}
          {selectedCount === 0 && (
            <div
              style={{
                background: 'rgba(181, 43, 50, 0.08)',
                border: '1px solid rgba(181, 43, 50, 0.3)',
                borderRadius: '14px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <AlertCircle size={22} color="var(--accent-crimson-soft)" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                <strong style={{ color: 'var(--accent-crimson-soft)' }}>
                  {isTamil ? 'எந்தத் தேர்வும் தேர்வு செய்யப்படவில்லை' : 'No Exam Targets Selected'}
                </strong>
                <br />
                {isTamil
                  ? 'உங்கள் தனிப்பயன் படிப்பு அட்டவணையை உருவாக்க குறைந்தபட்சம் ஒரு தேர்வைத் தேர்ந்தெடுக்கவும்.'
                  : 'Please select at least one examination to calibrate your personalized curriculum and question bank.'}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          className="onboarding-3d-card"
          style={{ textAlign: 'center', padding: '36px 20px', marginBottom: '28px' }}
        >
          <Layers size={40} color="var(--accent-gold)" style={{ margin: '0 auto 12px' }} />
          <h3
            className="font-headline"
            style={{ fontSize: '18px', fontWeight: 750, color: 'var(--text-primary)', marginBottom: '6px' }}
          >
            {isTamil ? `${activeTab} பாடத்திட்டம் விரைவில்` : `${activeTab} Track Arriving Soon`}
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '440px', margin: '0 auto' }}>
            {isTamil
              ? `பொது அறிவு மற்றும் திறனறி பாடத்திட்டங்கள் ${activeTab} உடன் விரைவில் ஒருங்கிணைக்கப்படும்.`
              : `The universal curriculum engine will map General Studies and Aptitude overlaps with ${activeTab} modules soon.`}
          </p>
        </div>
      )}

      {/* Sticky Action Footer */}
      <div className="onboarding-cta-bar sticky-onboarding-cta">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 600 }}>
            {isTamil ? 'தேர்ந்தெடுக்கப்பட்ட தேர்வுகள்:' : 'Selected Targets:'}
          </span>
          <span
            style={{
              padding: '4px 10px',
              borderRadius: '999px',
              background: selectedCount > 0 ? 'rgba(214, 168, 79, 0.15)' : 'rgba(181, 43, 50, 0.15)',
              border: selectedCount > 0 ? '1px solid var(--accent-gold-border)' : '1px solid var(--accent-crimson-border)',
              color: selectedCount > 0 ? 'var(--accent-gold-bright)' : 'var(--accent-crimson-soft)',
              fontFamily: "var(--font-family-headline, 'Syne', sans-serif)",
              fontSize: '11px',
              fontWeight: 800,
            }}
          >
            {selectedCount} {selectedCount === 1 ? 'Exam Target' : 'Exam Targets'}
          </span>
        </div>

        <button
          onClick={handleProceed}
          disabled={selectedCount === 0}
          className="btn-3d-gold"
          style={{
            width: '100%',
            height: '52px',
            fontSize: '16px',
            gap: '10px',
            opacity: selectedCount === 0 ? 0.45 : 1,
            pointerEvents: selectedCount === 0 ? 'none' : 'auto',
          }}
        >
          <span>{isTamil ? 'உறுதிசெய்து தொடர்க' : 'Confirm & Proceed'}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
