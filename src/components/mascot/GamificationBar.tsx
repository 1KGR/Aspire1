import React, { useState, useEffect } from 'react';
import { Flame, Shield, Trophy, Volume2, VolumeX, Sparkles, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { gamificationService, GamificationState, XpEventDetail } from '../../services/gamificationService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { UILanguage } from '../../types';

interface GamificationBarProps {
  uiLanguage: UILanguage;
  compact?: boolean;
}

export const GamificationBar: React.FC<GamificationBarProps> = ({ uiLanguage, compact = false }) => {
  const isTamil = uiLanguage === 'ta';
  const [state, setState] = useState<GamificationState>(gamificationService.getState());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(arcadeAudio.isSoundEnabled());
  const [showQuests, setShowQuests] = useState<boolean>(false);
  const [floatingXp, setFloatingXp] = useState<{ id: number; amount: number; reason: string } | null>(null);

  useEffect(() => {
    const unsubscribe = gamificationService.subscribe(setState);

    const handleXpGained = (e: Event) => {
      const customEvent = e as CustomEvent<XpEventDetail>;
      const detail = customEvent.detail;
      setFloatingXp({
        id: Date.now(),
        amount: detail.amount,
        reason: detail.reason,
      });

      setTimeout(() => {
        setFloatingXp(null);
      }, 2200);
    };

    window.addEventListener('aspire1-xp-gained', handleXpGained);

    return () => {
      unsubscribe();
      window.removeEventListener('aspire1-xp-gained', handleXpGained);
    };
  }, []);

  const handleToggleSound = () => {
    const next = arcadeAudio.toggleSound();
    setSoundEnabled(next);
  };

  const progressPercent = Math.min(
    100,
    Math.round((state.currentLevelXp / (state.nextLevelXp || 1)) * 100)
  );

  return (
    <div style={{ position: 'relative', width: '100%', boxSizing: 'border-box' }}>
      {/* Floating XP Gain Badge Notification */}
      {floatingXp && (
        <div
          style={{
            position: 'fixed',
            top: '70px',
            right: '20px',
            zIndex: 99999,
            pointerEvents: 'none',
            animation: 'floatUpAndFade 2.2s ease-out forwards',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '12px',
              border: '2.5px solid #000000',
              background: '#F59E0B',
              color: '#000000',
              fontWeight: 900,
              fontSize: '13px',
              boxShadow: '4px 4px 0px #000000',
            }}
          >
            <Sparkles size={16} />
            <span>+{floatingXp.amount} XP</span>
            <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.85 }}>({floatingXp.reason})</span>
          </div>
        </div>
      )}

      {/* Persistent Gamification Capsule */}
      <div
        data-testid="rpg-gamification-bar"
        className="codedex-card"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          padding: compact ? '8px 14px' : '10px 18px',
          borderRadius: '18px',
          background: 'var(--codedex-surface, #0E1424)',
          border: '2.5px solid #000000',
          boxShadow: '4px 4px 0px #000000',
          color: 'var(--text-primary, #FFFFFF)',
          boxSizing: 'border-box',
          width: '100%',
        }}
      >
        {/* Level & Rank Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '180px' }}>
          <div
            className="codedex-pixel"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: '#FFC759',
              color: '#000000',
              fontWeight: 900,
              fontSize: '11px',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              flexShrink: 0,
            }}
          >
            L{state.level}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '13px', fontWeight: 900, letterSpacing: '-0.01em', textTransform: 'uppercase' }}>
                {isTamil ? state.levelTitleTa : state.levelTitleEn}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
              <div
                style={{
                  width: '120px',
                  height: '10px',
                  borderRadius: '999px',
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1.5px solid #000000',
                  overflow: 'hidden',
                }}
              >
                <div
                  className="codedex-stripes"
                  style={{
                    width: `${progressPercent}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #3BCA6D 0%, #8FDCE7 100%)',
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
              <span className="font-mono" style={{ fontSize: '10px', fontWeight: 800, opacity: 0.85 }}>
                {state.currentLevelXp}/{state.nextLevelXp} XP
              </span>
            </div>
          </div>
        </div>

        {/* Right Section: Streak Flame, Daily Quests Toggle, Sound Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto', flexWrap: 'wrap' }}>
          {/* Streak Flame */}
          <div
            className="codedex-pill"
            style={{
              background: '#FEF3C7',
              color: '#92400E',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              padding: '6px 12px',
              fontSize: '12px',
              fontWeight: 900,
            }}
            title={isTamil ? `தொடர் படிப்பு: ${state.streakDays} நாட்கள்` : `Study Streak: ${state.streakDays} Days`}
          >
            <Flame size={15} style={{ color: '#EA580C' }} />
            <span>{state.streakDays} {isTamil ? 'நாள்' : 'Days'}</span>
            {state.streakShields > 0 && (
              <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: '10px', opacity: 0.8, marginLeft: '2px' }} title="Streak Shield">
                <Shield size={11} style={{ marginRight: '2px' }} />{state.streakShields}
              </span>
            )}
          </div>

          {/* Daily Quests CTA Button */}
          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('buttonPress');
              setShowQuests(!showQuests);
            }}
            className="codedex-btn codedex-btn-cyan"
            style={{
              padding: '6px 14px',
              borderRadius: '12px',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              fontWeight: 900,
              fontSize: '12px',
            }}
            aria-expanded={showQuests}
          >
            <Trophy size={14} />
            <span>{isTamil ? 'தினசரி பணிகள்' : 'Daily Quests'}</span>
            {showQuests ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {/* Sound FX Toggle */}
          <button
            type="button"
            onClick={handleToggleSound}
            className="codedex-btn codedex-btn-dark"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              padding: 0,
            }}
            title={soundEnabled ? (isTamil ? 'ஒலி அணை' : 'Mute Sound') : (isTamil ? 'ஒலி இயக்கு' : 'Unmute Sound')}
            aria-label="Toggle Arcade Sound Effects"
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
      </div>

      {/* Collapsible Daily Quests Modal / Tray */}
      {showQuests && (
        <div
          style={{
            marginTop: '10px',
            padding: '16px',
            borderRadius: '16px',
            border: '2.5px solid #000000',
            background: 'var(--surface-elevated, #181820)',
            boxShadow: '4px 4px 0px #000000',
            color: 'var(--text-primary, #FFFFFF)',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '10px',
              marginBottom: '12px',
              borderBottom: '2px solid rgba(128, 128, 128, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '18px' }}>🗺️</span>
              <h4 style={{ margin: 0, fontSize: '13px', fontWeight: 900, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                {isTamil ? 'இன்றைய 3 சாதனைப் பணிகள் (Daily Quests)' : 'Today\'s 3 RPG Quests'}
              </h4>
            </div>
            <span
              style={{
                fontSize: '11px',
                fontFamily: 'monospace',
                fontWeight: 800,
                padding: '3px 10px',
                borderRadius: '999px',
                background: 'rgba(16, 185, 129, 0.15)',
                color: '#10B981',
                border: '1.5px solid #10B981',
              }}
            >
              +{state.dailyQuests.reduce((acc, q) => acc + (q.isCompleted ? 0 : q.xpReward), 0)} XP Available
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {state.dailyQuests.map((quest) => (
              <div
                key={quest.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: '2px solid #000000',
                  background: quest.isCompleted ? 'rgba(16, 185, 129, 0.12)' : 'rgba(128, 128, 128, 0.08)',
                  opacity: quest.isCompleted ? 0.8 : 1,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '26px',
                      height: '26px',
                      borderRadius: '8px',
                      border: '1.5px solid #000000',
                      background: quest.isCompleted ? '#10B981' : 'transparent',
                      color: quest.isCompleted ? '#FFFFFF' : 'inherit',
                      fontSize: '12px',
                    }}
                  >
                    {quest.isCompleted ? <CheckCircle2 size={16} /> : '⚡'}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: 700,
                        textDecoration: quest.isCompleted ? 'line-through' : 'none',
                      }}
                    >
                      {isTamil ? quest.titleTa : quest.titleEn}
                    </div>
                    <div style={{ fontSize: '11px', fontFamily: 'monospace', opacity: 0.7, marginTop: '2px' }}>
                      {isTamil ? 'முன்னேற்றம்' : 'Progress'}: {quest.currentProgress}/{quest.targetProgress}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '12px',
                    fontWeight: 900,
                    padding: '4px 10px',
                    borderRadius: '8px',
                    border: '1.5px solid #000000',
                    background: '#FEF08A',
                    color: '#000000',
                    boxShadow: '1px 1px 0px #000000',
                  }}
                >
                  +{quest.xpReward} XP
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
