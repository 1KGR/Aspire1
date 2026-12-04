import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { gamificationService, GamificationState } from '../../services/gamificationService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { ScreenName } from '../../types';
import {
  Flame,
  Sparkles,
  Volume2,
  VolumeX,
  Film,
  User,
  Sun,
  Moon,
  Menu,
  X,
  Languages,
} from 'lucide-react';

interface CodedexNavbarProps {
  onOpenFlowStudio: () => void;
}

export const CodedexNavbar: React.FC<CodedexNavbarProps> = ({ onOpenFlowStudio }) => {
  const {
    currentScreen,
    setScreen,
    streakDays,
    xpPoints,
    uiLanguage,
    setUiLanguage,
    currentUser,
    theme,
    setTheme,
  } = useApp();

  const isTamil = uiLanguage === 'ta';
  const isDark = theme === 'dark';
  const [gamification, setGamification] = useState<GamificationState>(gamificationService.getState());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(arcadeAudio.isSoundEnabled());
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const unsub = gamificationService.subscribe(setGamification);
    return unsub;
  }, []);

  const handleNavClick = (screen: ScreenName) => {
    arcadeAudio.play('click');
    setScreen(screen);
    setMobileMenuOpen(false);
  };

  const handleSoundToggle = () => {
    const next = arcadeAudio.toggleSound();
    setSoundEnabled(next);
    if (next) {
      arcadeAudio.play('correct');
    }
  };

  const handleThemeToggle = () => {
    arcadeAudio.play('click');
    setTheme(isDark ? 'paper' : 'dark');
  };

  const handleLanguageToggle = () => {
    arcadeAudio.play('click');
    setUiLanguage(isTamil ? 'en' : 'ta');
  };

  const navItems: { screen: ScreenName; labelEn: string; labelTa: string; icon: string }[] = [
    { screen: 'home', labelEn: 'Realms', labelTa: 'உலகங்கள்', icon: '🏰' },
    { screen: 'today', labelEn: 'Journey Map', labelTa: 'பயண வரைபடம்', icon: '🗺️' },
    { screen: 'practice', labelEn: 'Practice', labelTa: 'பயிற்சி அரங்கம்', icon: '⚡' },
    { screen: 'smart-library', labelEn: 'Library', labelTa: 'நூலகம்', icon: '📚' },
    { screen: 'group-play', labelEn: 'Arena', labelTa: 'கூட்டுப் போட்டி', icon: '🏆' },
  ];

  return (
    <nav
      className="codedex-navbar"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        width: '100%',
        background: 'var(--bg-surface, #FFFFFF)',
        borderBottom: '3px solid #000000',
        boxShadow: '0 4px 0px #000000',
        padding: '0 16px',
        boxSizing: 'border-box',
        transition: 'background-color 0.15s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
          gap: '12px',
        }}
      >
        {/* Left: Retro Pixel Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: '#FFD233',
                border: '2.5px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                flexShrink: 0,
              }}
            >
              🕹️
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span
                  className="codedex-pixel"
                  style={{
                    fontSize: '13px',
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    color: 'var(--text-primary, #000000)',
                  }}
                >
                  ASPIRE1
                </span>
                <span
                  style={{
                    fontSize: '9px',
                    fontWeight: 900,
                    padding: '2px 6px',
                    borderRadius: '4px',
                    background: '#8FDCE7',
                    color: '#000000',
                    border: '1.5px solid #000000',
                    letterSpacing: '0.04em',
                  }}
                >
                  CODÉDEX
                </span>
              </div>
              <div style={{ fontSize: '10px', color: 'var(--text-secondary, #475569)', fontWeight: 700 }}>
                TNPSC Group II Adventure
              </div>
            </div>
          </button>

          {/* Desktop Center Navigation Links */}
          <div
            className="codedex-nav-desktop-links"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginLeft: '12px',
            }}
          >
            {navItems.map((item) => {
              const isActive = currentScreen === item.screen;
              return (
                <button
                  key={item.screen}
                  type="button"
                  onClick={() => handleNavClick(item.screen)}
                  className={`codedex-nav-link ${isActive ? 'active' : ''}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: 900,
                    cursor: 'pointer',
                    transition: 'all 0.1s ease',
                    border: '2px solid #000000',
                    background: isActive ? '#FFD233' : 'var(--bg-surface, #FFFFFF)',
                    color: '#000000',
                    boxShadow: isActive ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{isTamil ? item.labelTa : item.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Gamified Status HUD & Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Streak Flame Pill */}
          <div
            className="codedex-pill"
            title={`${streakDays} Day Study Streak`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '999px',
              border: '2px solid #000000',
              background: '#FFD233',
              color: '#000000',
              fontWeight: 900,
              fontSize: '12px',
              boxShadow: '3px 3px 0px #000000',
              cursor: 'default',
            }}
          >
            <Flame size={15} fill="#D97706" color="#D97706" />
            <span>
              {streakDays} {isTamil ? 'நாட்கள்' : 'DAYS'}
            </span>
          </div>

          {/* XP Coin Pill */}
          <div
            className="codedex-pill"
            title={`${xpPoints || gamification.xp} Total XP Earned`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '999px',
              border: '2px solid #000000',
              background: '#8FDCE7',
              color: '#000000',
              fontWeight: 900,
              fontSize: '12px',
              boxShadow: '3px 3px 0px #000000',
              cursor: 'default',
            }}
          >
            <Sparkles size={15} color="#0369A1" />
            <span>
              {xpPoints || gamification.xp} XP
            </span>
          </div>

          {/* Rank Badge (Desktop only) */}
          <div
            className="codedex-rank-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '10px',
              border: '2px solid #000000',
              background: '#E9D5FF',
              color: '#000000',
              fontWeight: 900,
              fontSize: '11px',
              boxShadow: '2.5px 2.5px 0px #000000',
            }}
          >
            <span>⭐ Lv.{gamification.level}</span>
            <span style={{ opacity: 0.85 }}>{isTamil ? gamification.levelTitleTa : gamification.levelTitleEn}</span>
          </div>

          {/* Flow Studio Button */}
          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('click');
              onOpenFlowStudio();
            }}
            title="Open Google Flow Studio (Veo & Imagen Media Generator)"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 12px',
              borderRadius: '10px',
              border: '2px solid #000000',
              background: '#FDA4AF',
              color: '#000000',
              fontWeight: 900,
              fontSize: '11px',
              boxShadow: '3px 3px 0px #000000',
              cursor: 'pointer',
              transition: 'all 0.1s ease',
            }}
          >
            <Film size={14} />
            <span className="codedex-nav-btn-text">FLOW STUDIO</span>
          </button>

          {/* Theme Toggle (☀️ Paper / 🌙 Dark) */}
          <button
            type="button"
            onClick={handleThemeToggle}
            title={isDark ? 'Switch to Codédex Paper Theme' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '9px',
              border: '2px solid #000000',
              background: isDark ? '#334155' : '#FFFBEB',
              color: isDark ? '#F8FAFC' : '#D97706',
              boxShadow: '2px 2px 0px #000000',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Sound FX Toggle */}
          <button
            type="button"
            onClick={handleSoundToggle}
            title={soundEnabled ? 'Disable 8-bit Audio FX' : 'Enable 8-bit Audio FX'}
            aria-label="Toggle Sound Effects"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '9px',
              border: '2px solid #000000',
              background: soundEnabled ? '#4ADE80' : '#E2E8F0',
              color: '#000000',
              boxShadow: '2px 2px 0px #000000',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {soundEnabled ? <Volume2 size={16} color="#000000" /> : <VolumeX size={16} color="#64748B" />}
          </button>

          {/* Language Toggle */}
          <button
            type="button"
            onClick={handleLanguageToggle}
            title="Toggle Tamil / English"
            aria-label="Toggle Language"
            style={{
              padding: '6px 10px',
              borderRadius: '9px',
              border: '2px solid #000000',
              background: 'var(--bg-surface, #FFFFFF)',
              color: '#000000',
              fontWeight: 900,
              fontSize: '11px',
              boxShadow: '2px 2px 0px #000000',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Languages size={13} />
            <span>{isTamil ? 'த' : 'EN'}</span>
          </button>

          {/* User Profile Avatar */}
          <button
            type="button"
            onClick={() => handleNavClick('profile')}
            title="Open Candidate Profile"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '999px',
              border: '2px solid #000000',
              background: '#FF6B8B',
              color: '#FFFFFF',
              boxShadow: '2px 2px 0px #000000',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontWeight: 900,
              fontSize: '12px',
            }}
          >
            {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : <User size={16} />}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="codedex-mobile-menu-btn"
            aria-label="Toggle Menu"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '9px',
              border: '2px solid #000000',
              background: 'var(--bg-surface, #FFFFFF)',
              color: '#000000',
              boxShadow: '2px 2px 0px #000000',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            padding: '12px 0 16px',
            borderTop: '2px solid #000000',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          {navItems.map((item) => {
            const isActive = currentScreen === item.screen;
            return (
              <button
                key={item.screen}
                type="button"
                onClick={() => handleNavClick(item.screen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 16px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontWeight: 900,
                  border: '2px solid #000000',
                  background: isActive ? '#FFD233' : 'var(--bg-surface, #FFFFFF)',
                  color: '#000000',
                  boxShadow: isActive ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: '18px' }}>{item.icon}</span>
                <span>{isTamil ? item.labelTa : item.labelEn}</span>
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
};
