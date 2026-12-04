import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { AuthService } from '../../services/authService';

export const SplashScreen: React.FC = () => {
  const { setScreen, setCurrentUser } = useApp();

  const handleAdvance = async () => {
    try {
      const session = await AuthService.restoreSession();
      if (session && session.user) {
        setCurrentUser(session.user);
        if (session.user.onboardingCompleted) {
          setScreen('home');
        } else {
          setScreen('welcome');
        }
      } else {
        setScreen('auth');
      }
    } catch {
      setScreen('auth');
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleAdvance();
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      onClick={handleAdvance}
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-2xl) var(--space-lg) calc(var(--space-2xl) + env(safe-area-inset-bottom, 0px))',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100dvh',
        background: 'radial-gradient(circle at 50% 38%, #16161D 0%, #0B0B0D 75%)',
        boxSizing: 'border-box',
      }}
    >
      {/* Background Ambient Radial Glow */}
      <div
        style={{
          position: 'absolute',
          top: '25%',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(214, 168, 79, 0.18) 0%, rgba(181, 43, 50, 0.08) 50%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />

      {/* Official Aspire1 Logo Asset */}
      <div
        style={{
          width: '140px',
          height: '140px',
          borderRadius: '30px',
          overflow: 'hidden',
          boxShadow: '0 16px 48px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(214, 168, 79, 0.3)',
          marginBottom: '28px',
          position: 'relative',
          background: '#0B0B0D',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src="/logo.png"
          alt="Aspire1 Official Logo"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>

      {/* Tagline */}
      <h1
        style={{
          fontSize: '28px',
          fontWeight: 800,
          letterSpacing: '-0.02em',
          color: 'var(--text-primary)',
          margin: '0 0 8px',
          textAlign: 'center',
        }}
      >
        Your Goal. <span style={{ color: 'var(--accent-gold)' }}>One Clear Path.</span>
      </h1>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '5px 14px',
          background: 'rgba(214, 168, 79, 0.08)',
          border: '1px solid rgba(214, 168, 79, 0.25)',
          borderRadius: '20px',
          fontSize: '11px',
          color: 'var(--accent-gold)',
          letterSpacing: '0.08em',
          fontWeight: 700,
          marginTop: '6px',
        }}
      >
        TNPSC • UPSC • SSC • BANKING
      </div>

      <p
        style={{
          fontSize: '14px',
          color: 'var(--text-muted)',
          textAlign: 'center',
          maxWidth: '280px',
          margin: '18px 0 0',
          lineHeight: 1.5,
        }}
      >
        Discipline Creates Freedom.
      </p>

      {/* Tap to enter hint */}
      <div style={{ marginTop: 'auto', paddingTop: '32px', width: '100%', maxWidth: '280px', textAlign: 'center' }}>
        <span
          style={{
            fontSize: '13px',
            color: 'var(--text-secondary)',
            letterSpacing: '0.04em',
            fontWeight: 600,
            opacity: 0.85,
          }}
        >
          Tap anywhere to continue &rarr;
        </span>
      </div>
    </div>
  );
};
