import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';
import { ArrowRight, ArrowLeft, User, Sparkles } from 'lucide-react';
import { PersistenceService } from '../../services/persistenceService';
import { BetaAnalyticsService } from '../../services/betaAnalyticsService';

const AVATAR_OPTIONS = [
  { id: 'av_1', label: 'Book & Lamp', emoji: '📖' },
  { id: 'av_2', label: 'Focused Scholar', emoji: '🎓' },
  { id: 'av_3', label: 'Triumph Flame', emoji: '🔥' },
  { id: 'av_4', label: 'Mind & Logic', emoji: '🧠' },
  { id: 'av_5', label: 'Civil Aspirant', emoji: '🏛️' },
];

export const ProfileSetupScreen: React.FC = () => {
  const { currentUser, setCurrentUser, nextScreen, prevScreen, uiLanguage } = useApp();
  const [name, setName] = useState<string>(currentUser?.name && currentUser.name !== 'Aspirant' ? currentUser.name : '');
  const [selectedAvatar, setSelectedAvatar] = useState<string>(currentUser?.avatarUrl || 'av_1');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const isTamil = uiLanguage === 'ta';

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || trimmed.length < 2) {
      setError(isTamil ? 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும் (குறைந்தது 2 எழுத்துகள்)' : 'Please enter your name (at least 2 characters)');
      inputRef.current?.focus();
      return;
    }

    const updatedUser = {
      ...(currentUser || {
        id: `usr_${Date.now()}`,
        email: 'aspirant@aspire1.in',
        uiLanguage: 'en' as const,
        learningLanguage: 'ta' as const,
        knowledgeLevel: 'intermediate' as const,
        dailyStudyMinutes: 90,
        targetYear: 2027,
        onboardingCompleted: false,
        createdAt: new Date().toISOString(),
      }),
      name: trimmed,
      avatarUrl: selectedAvatar,
      updatedAt: new Date().toISOString(),
    };

    setCurrentUser(updatedUser);
    try {
      await PersistenceService.saveUserProfile(updatedUser);
    } catch (err) {
      console.warn('[ProfileSetup] Save error:', err);
    }

    BetaAnalyticsService.track('ONBOARDING_STARTED', 'profile-setup', undefined, { name: trimmed });
    nextScreen();
  };

  return (
    <div className="screen-content" style={{ justifyContent: 'space-between', minHeight: '100dvh', width: '100%', boxSizing: 'border-box' }}>
      {/* Top Header */}
      <div style={{ width: '100%' }}>
        <div className="screen-header" style={{ marginBottom: 'var(--space-md)' }}>
          <button
            onClick={prevScreen}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '8px',
              minWidth: '44px',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>
          <span style={{ fontSize: 'var(--font-caption)', color: 'var(--text-muted)', fontWeight: 600 }} aria-label="Step 2 of 12" data-step="Step 2 of 12">
            {isTamil ? 'பகுதி 1 · இலக்கு & காலவரிசை • சுயவிவரம்' : 'PHASE 1 · GOAL & TIMELINE • Profile Setup'}
          </span>
          <div style={{ width: '44px' }} />
        </div>

        {/* Editorial Heading */}
        <div style={{ marginBottom: 'var(--space-md)' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--accent-gold-subtle)',
              border: '1px solid var(--accent-gold-border)',
              color: 'var(--accent-gold-bright)',
              fontSize: 'var(--font-micro)',
              fontWeight: 750,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '12px',
            }}
          >
            <Sparkles size={12} color="var(--accent-gold)" />
            <span>{isTamil ? 'சுயவிவரப் பதிவு' : 'PROFILE SETUP'}</span>
          </div>

          <h1
            style={{
              fontSize: 'var(--font-title-lg)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: '8px',
            }}
          >
            {isTamil ? 'உங்களை எவ்வாறு அழைக்கலாம்?' : 'What should we call you?'}
          </h1>
          <p
            style={{
              fontSize: 'var(--font-body)',
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
              margin: '0 0 16px 0',
            }}
          >
            {isTamil
              ? 'உங்கள் தினசரி படிப்புத் திட்டம் மற்றும் தேர்வு வழிகாட்டுதலை தனிப்பயனாக்க உங்கள் பெயர் பயன்படுகிறது.'
              : 'Your name helps Aspire1 personalize daily study sessions, progress updates, and exam milestones.'}
          </p>

          {/* Rationale Banner */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              background: 'rgba(214, 168, 79, 0.08)',
              border: '1px solid var(--accent-gold-border)',
              borderRadius: 'var(--radius-sm)',
              padding: '10px 14px',
              textAlign: 'left',
            }}
          >
            <Sparkles size={16} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              <strong style={{ color: 'var(--accent-gold)' }}>Why is Aspire1 asking me this?</strong>{' '}
              {isTamil
                ? 'உங்கள் பெயரை தனிப்பயனாக்கி காலை திட்ட அறிவிப்புகள் மற்றும் தேர்வு சாதனைகளுடன் இணைக்கிறோம்.'
                : 'Identifies you across sessions, personalizes daily morning briefings, and creates an authentic aspirant portfolio.'}
            </div>
          </div>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit}>
          {/* Display Name Input */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <label
              htmlFor="aspirant-name-input"
              style={{
                display: 'block',
                fontSize: 'var(--font-caption)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '8px',
              }}
            >
              {isTamil ? 'உங்கள் பெயர் அல்லது புனைப்பெயர்' : 'Your Name / Preferred Display Name'}
            </label>
            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '14px',
                  color: 'var(--text-muted)',
                  pointerEvents: 'none',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <User size={18} />
              </div>
              <input
                id="aspirant-name-input"
                ref={inputRef}
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={isTamil ? 'எ.கா. கவிதா, செல்வம் அல்லது அன்பு' : 'e.g. Kavitha, Selvam, or Anbu'}
                maxLength={40}
                style={{
                  width: '100%',
                  padding: '14px 16px 14px 44px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-secondary)',
                  border: error ? '1px solid var(--accent-crimson)' : '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: 'var(--font-body)',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'border-color var(--transition-fast)',
                }}
              />
            </div>
            {error && (
              <span
                style={{
                  display: 'block',
                  marginTop: '6px',
                  fontSize: 'var(--font-caption)',
                  color: 'var(--accent-crimson)',
                  fontWeight: 600,
                }}
              >
                {error}
              </span>
            )}
          </div>

          {/* Avatar Selection */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <label
              style={{
                display: 'block',
                fontSize: 'var(--font-caption)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '10px',
              }}
            >
              {isTamil ? 'படிப்பு முத்திரை (Avatar)' : 'Aspirant Avatar (Optional)'}
            </label>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                gap: '8px',
              }}
            >
              {AVATAR_OPTIONS.map((av) => {
                const isSelected = selectedAvatar === av.id;
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setSelectedAvatar(av.id)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      aspectRatio: '1',
                      background: isSelected ? 'var(--accent-gold-subtle)' : 'var(--bg-secondary)',
                      border: isSelected ? '2px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      fontSize: '24px',
                      position: 'relative',
                      transition: 'all var(--transition-fast)',
                    }}
                    title={av.label}
                  >
                    <span>{av.emoji}</span>
                    {isSelected && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '4px',
                          right: '4px',
                          width: '14px',
                          height: '14px',
                          borderRadius: '50%',
                          background: 'var(--accent-gold)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '8px',
                          color: '#000',
                          fontWeight: 800,
                        }}
                      >
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </form>
      </div>

      {/* Footer Submit Button */}
      <div style={{ width: '100%', boxSizing: 'border-box', paddingTop: 'var(--space-md)', paddingBottom: 'calc(var(--space-md) + env(safe-area-inset-bottom, 0px))' }}>
        <Button
          variant="primary"
          fullWidth
          size="lg"
          onClick={() => handleSubmit()}
          disabled={name.trim().length < 2}
          rightIcon={<ArrowRight size={18} />}
          style={{ minHeight: '48px', fontWeight: 700 }}
        >
          {isTamil ? 'தொடர்க' : 'Continue'}
        </Button>
      </div>
    </div>
  );
};
