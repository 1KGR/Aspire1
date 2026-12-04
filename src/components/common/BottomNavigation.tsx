import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Compass, Library, Zap, MoreHorizontal, Users, User, Settings, X, Timer, Sparkles } from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface BottomNavigationProps {
  currentScreen: string;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ currentScreen }) => {
  const { setScreen, uiLanguage, openStudyCircles } = useApp();
  const isTamil = uiLanguage === 'ta';
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  // Close more menu when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    if (isMoreOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isMoreOpen]);

  // Do not show on onboarding or full-screen immersive exam simulator views
  const hiddenScreens = [
    'splash',
    'auth',
    'auth-phone',
    'auth-verify',
    'profile-setup',
    'welcome',
    'how-it-works',
    'exam-select',
    'target-year',
    'knowledge-level',
    'study-time',
    'academy-setup',
    'language-setup',
    'permissions',
    'assessment',
    'plan-preview',
    'mock-test',
    'practice-session',
    'learning-session',
    'brand-reveal',
    'exam-mode',
    'moderator',
    'book-reader',
  ];

  if (hiddenScreens.includes(currentScreen)) {
    return null;
  }

  // Four-anchor mobile philosophy: HOME, LIBRARY, PRACTICE, MORE (ASPIRE1 Tactical Mobile Dock)
  const primaryNavItems = [
    {
      id: 'home',
      label: isTamil ? 'முகப்பு' : 'Home',
      icon: <Compass size={19} />,
      isActive: currentScreen === 'home',
      onClick: () => {
        arcadeAudio.play('click');
        setIsMoreOpen(false);
        setScreen('home');
      },
    },
    {
      id: 'smart-library',
      label: isTamil ? 'நூலகம்' : 'Library',
      icon: <Library size={19} />,
      isActive: currentScreen === 'smart-library' || currentScreen === 'learn' || currentScreen === 'subject' || currentScreen === 'topic',
      onClick: () => {
        arcadeAudio.play('click');
        setIsMoreOpen(false);
        setScreen('smart-library');
      },
    },
    {
      id: 'practice',
      label: isTamil ? 'பயிற்சி' : 'Practice',
      icon: <Zap size={19} />,
      isActive: currentScreen === 'practice' || currentScreen === 'mock-hub' || currentScreen === 'mock-result',
      onClick: () => {
        arcadeAudio.play('click');
        setIsMoreOpen(false);
        setScreen('practice');
      },
    },
    {
      id: 'more',
      label: isTamil ? 'மேலும்' : 'More',
      icon: <MoreHorizontal size={19} />,
      isActive: isMoreOpen || [
        'today',
        'profile',
        'settings',
        'exam-calendar',
        'exam-readiness',
        'mock-hub',
        'ai-coach',
        'study-circles',
        'thirukkural-vault',
        'tn-schemes',
        'samacheer-mapping',
        'archaeology',
        'daily-gazette',
        'offline-vault',
        'knowledge-graph',
        'peer-cohort',
        'tamil-eligibility',
        'cutoff-predictor',
        'pyq-trend',
        'spaced-repetition',
        'mains-studio',
        'interview-board',
        'state-merit',
        'mock-hall-ticket',
        'printable-omr',
        'mock-arena',
      ].includes(currentScreen),
      onClick: () => {
        arcadeAudio.play('pop');
        setIsMoreOpen((prev) => !prev);
      },
    },
  ];

  // Secondary destinations accessible via MORE drawer/sheet
  const secondaryItems = [
    {
      id: 'mock-hub',
      label: isTamil ? 'மாதிரித் தேர்வு மையம் 👑' : 'Mock Test Hub 👑',
      sublabel: isTamil ? 'முழுத் தேர்வுகள் & வினா வங்கிகள்' : 'Full Exam Simulations & Question Banks',
      icon: <Timer size={18} color="var(--codedex-gold, #FFC759)" />,
      onClick: () => {
        arcadeAudio.play('click');
        setIsMoreOpen(false);
        setScreen('mock-hub');
      },
    },
    {
      id: 'today',
      label: isTamil ? 'இன்றைய திட்டம்' : "Today's Plan",
      sublabel: isTamil ? 'பாடத்திட்ட இலக்கு' : 'Daily Syllabus Targets',
      icon: <Zap size={18} color="var(--codedex-gold, #FFC759)" />,
      onClick: () => {
        arcadeAudio.play('click');
        setIsMoreOpen(false);
        setScreen('today');
      },
    },
    {
      id: 'study-circles',
      label: isTamil ? 'படிப்பு வட்டங்கள் 👥' : 'Study Circles 👥',
      sublabel: isTamil ? 'நேரலை குழு விவாதங்கள் & அறைகள்' : 'Live Peer Groups & Focus Rooms',
      icon: <Users size={18} color="#3BCA6D" />,
      onClick: () => {
        arcadeAudio.play('click');
        setIsMoreOpen(false);
        openStudyCircles();
      },
    },
    {
      id: 'ai-coach',
      label: isTamil ? 'AI ஆசிரியர் 24/7' : 'AI Teacher 24/7',
      sublabel: isTamil ? 'சந்தேகங்கள் & விளக்கங்கள்' : 'Instant Doubts & Mnemonics',
      icon: <Sparkles size={18} color="var(--codedex-cyan, #8FDCE7)" />,
      onClick: () => {
        arcadeAudio.play('click');
        setIsMoreOpen(false);
        setScreen('ai-coach');
      },
    },
    {
      id: 'profile',
      label: isTamil ? 'ஆஸ்பிரண்ட் அடையாளம்' : 'Aspirant Identity',
      sublabel: isTamil ? 'சுயவிவரம் & முன்னேற்றம்' : 'Profile & Mastery Records',
      icon: <User size={18} color="var(--codedex-gold, #FFC759)" />,
      onClick: () => {
        arcadeAudio.play('click');
        setIsMoreOpen(false);
        setScreen('profile');
      },
    },
    {
      id: 'settings',
      label: isTamil ? 'அமைப்புகள் & தனியுரிமை' : 'Settings & Privacy',
      sublabel: isTamil ? 'மொழி & கணக்கு விருப்பங்கள்' : 'Preferences & Data Security',
      icon: <Settings size={18} color="#94A3B8" />,
      onClick: () => {
        arcadeAudio.play('click');
        setIsMoreOpen(false);
        setScreen('settings');
      },
    },
  ];

  return (
    <>
      {/* MORE POPUP DRAWER (ASPIRE1 Tactical Extension Sheet) */}
      {isMoreOpen && (
        <div
          ref={moreRef}
          role="dialog"
          aria-label={isTamil ? 'கூடுதல் வழிசெலுத்தல்' : 'More Navigation'}
          className="codedex-card-raised"
          style={{
            position: 'fixed',
            bottom: '76px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'calc(100% - 24px)',
            maxWidth: '420px',
            maxHeight: '72vh',
            overflowY: 'auto',
            background: 'var(--card-bg, #0E1424)',
            border: '2.5px solid #000000',
            borderRadius: '16px',
            padding: '16px',
            boxShadow: '6px 6px 0px #000000',
            zIndex: 105,
            animation: 'fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <span
              className="codedex-pill"
              style={{
                fontSize: '10px',
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                background: 'var(--bg-elevated, #151C33)',
                color: 'var(--codedex-gold, #FFC759)',
                border: '1.5px solid #000000',
                boxShadow: '1px 1px 0px #000000',
                padding: '3px 8px',
                borderRadius: '6px',
              }}
            >
              {isTamil ? 'கூடுதல் கருவிகள்' : 'WORKSPACE EXTENSIONS'}
            </span>
            <button
              onClick={() => {
                arcadeAudio.play('pop');
                setIsMoreOpen(false);
              }}
              className="codedex-btn codedex-btn-dark"
              aria-label={isTamil ? 'மூடு' : 'Close'}
              style={{
                padding: '6px',
                minWidth: '40px',
                minHeight: '40px',
                borderRadius: '8px',
                border: '1.5px solid #000000',
                boxShadow: '1.5px 1.5px 0px #000000',
                color: '#94A3B8',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <X size={18} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {secondaryItems.map((sec) => (
              <button
                key={sec.id}
                onClick={sec.onClick}
                className="codedex-btn codedex-btn-dark"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  minHeight: '46px',
                }}
              >
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: 'var(--bg-elevated, #151C33)',
                    border: '1.5px solid #000000',
                    boxShadow: '1px 1px 0px #000000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {sec.icon}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                  <span style={{ fontSize: '13px', fontWeight: 800, color: '#FFFFFF' }}>{sec.label}</span>
                  <span style={{ fontSize: '11px', color: '#94A3B8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {sec.sublabel}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4-ANCHOR BOTTOM BAR (ASPIRE1 Tactical Navigation Dock) */}
      <nav
        aria-label="Main Navigation"
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: '640px',
          background: 'var(--glass-bg, rgba(14, 20, 36, 0.96))',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: '2.5px solid #000000',
          boxShadow: '0 -3px 0px #000000',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          padding: '5px 0 max(8px, env(safe-area-inset-bottom))',
          zIndex: 100,
        }}
      >
        {primaryNavItems.map((item) => (
          <button
            key={item.id}
            onClick={item.onClick}
            aria-label={item.label}
            aria-expanded={item.id === 'more' ? isMoreOpen : undefined}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px',
              color: item.isActive
                ? 'var(--codedex-gold, #FFC759)'
                : 'var(--text-secondary, #94A3B8)',
              cursor: 'pointer',
              fontSize: '11px',
              fontWeight: item.isActive ? 900 : 600,
              minHeight: '48px',
              minWidth: '44px',
              transition: 'all 0.12s cubic-bezier(0.16, 1, 0.3, 1)',
              position: 'relative',
            }}
          >
            {/* Active Pill Backing */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4px 14px',
                borderRadius: '12px',
                background: item.isActive ? 'var(--bg-elevated, #151C33)' : 'transparent',
                border: item.isActive ? '1.5px solid #000000' : '1.5px solid transparent',
                boxShadow: item.isActive ? '1.5px 1.5px 0px #000000' : 'none',
                transition: 'all 0.12s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {item.icon}
            </div>
            <span style={{ letterSpacing: '0.01em', marginTop: '1px' }}>{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};
