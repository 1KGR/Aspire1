import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AuthService } from '../../services/authService';

export const AuthWelcomeScreen: React.FC = () => {
  const { setScreen, setCurrentUser } = useApp();
  const [isLoadingGoogle, setIsLoadingGoogle] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setIsLoadingGoogle(true);
    setErrorMessage(null);
    try {
      const session = await AuthService.loginWithGoogle();
      setCurrentUser(session.user);
      if (session.user.onboardingCompleted) {
        setScreen('home');
      } else if (!session.user.name || session.user.name === 'Aspirant') {
        setScreen('profile-setup');
      } else {
        setScreen('welcome');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Google sign-in could not be completed. Please try again.');
    } finally {
      setIsLoadingGoogle(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: 'var(--bg-app)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '32px 24px calc(24px + env(safe-area-inset-bottom, 0px))',
        maxWidth: '460px',
        margin: '0 auto',
        boxSizing: 'border-box',
        color: 'var(--text-primary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '12%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(214, 168, 79, 0.12) 0%, rgba(181, 43, 50, 0.06) 45%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          filter: 'blur(30px)',
        }}
      />

      {/* Top Branding & Logo */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          marginTop: 'auto',
          marginBottom: 'auto',
          zIndex: 1,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '130px',
            height: '130px',
            marginBottom: '28px',
            borderRadius: '28px',
            overflow: 'hidden',
            boxShadow: '0 12px 36px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(214, 168, 79, 0.25)',
            background: '#0B0B0D',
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

        <h1
          style={{
            fontSize: '32px',
            lineHeight: '1.2',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            margin: '0 0 8px',
            color: 'var(--text-primary)',
          }}
        >
          Your Goal. <br />
          <span style={{ color: 'var(--accent-gold)' }}>One Clear Path.</span>
        </h1>

        <p
          style={{
            fontSize: '15px',
            lineHeight: '1.5',
            color: 'var(--text-secondary)',
            maxWidth: '320px',
            margin: '8px auto 0',
          }}
        >
          Serious Tamil Nadu government-exam preparation tailored to your target rank.
        </p>

        {errorMessage && (
          <div
            style={{
              marginTop: '18px',
              padding: '10px 14px',
              borderRadius: '10px',
              background: 'rgba(181, 43, 50, 0.15)',
              border: '1px solid var(--accent-crimson)',
              color: 'var(--accent-crimson)',
              fontSize: '13px',
              textAlign: 'center',
              width: '100%',
            }}
          >
            {errorMessage}
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          width: '100%',
          zIndex: 1,
          marginTop: 'auto',
          paddingTop: '24px',
        }}
      >
        {/* Google OAuth Button */}
        <button
          onClick={handleGoogleSignIn}
          disabled={isLoadingGoogle}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            width: '100%',
            height: '52px',
            borderRadius: '14px',
            background: 'var(--surface-elevated)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            fontSize: '15px',
            fontWeight: 650,
            cursor: isLoadingGoogle ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
            transition: 'all 0.15s ease',
          }}
        >
          {isLoadingGoogle ? (
            <span>Connecting with Google...</span>
          ) : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.26v3.15C3.25 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.26C.46 8.17 0 9.97 0 12s.46 3.83 1.26 5.42l4.02-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.25 2.64 1.26 6.58l4.02 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>Continue with Google</span>
            </>
          )}
        </button>

        {/* Continue with Phone */}
        <button
          onClick={() => setScreen('auth-phone')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            width: '100%',
            height: '52px',
            borderRadius: '14px',
            background: 'var(--accent-gold)',
            border: 'none',
            color: '#0B0B0D',
            fontSize: '15px',
            fontWeight: 750,
            cursor: 'pointer',
            boxShadow: '0 6px 20px rgba(214, 168, 79, 0.3)',
            transition: 'transform 0.1s ease',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>Continue with Phone</span>
        </button>

        {/* Legal Disclaimer */}
        <p
          style={{
            fontSize: '11px',
            lineHeight: '1.5',
            color: 'var(--text-muted)',
            textAlign: 'center',
            margin: '12px 0 0',
          }}
        >
          By continuing, you agree to Aspire1's{' '}
          <span style={{ color: 'var(--text-secondary)', textDecoration: 'underline', cursor: 'pointer' }}>
            Terms of Service
          </span>{' '}
          and{' '}
          <span style={{ color: 'var(--text-secondary)', textDecoration: 'underline', cursor: 'pointer' }}>
            Privacy Policy
          </span>.
        </p>
      </div>
    </div>
  );
};
