import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AuthService } from '../../services/authService';

interface PhoneLoginScreenProps {
  onSuccess?: (phone: string) => void;
}

export const PhoneLoginScreen: React.FC<PhoneLoginScreenProps> = () => {
  const { setScreen, authPhone, setAuthPhone } = useApp();
  const [phoneNumber, setLocalPhoneNumber] = useState(authPhone ? authPhone.replace('+91', '') : '');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const cleanDigits = phoneNumber.replace(/\D/g, '').slice(0, 10);
  const isValid = cleanDigits.length === 10;

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!isValid) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    const fullPhone = `+91${cleanDigits}`;
    try {
      const res = await AuthService.requestOtp(fullPhone);
      setAuthPhone(fullPhone);
      setScreen('auth-verify');
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to dispatch verification code. Please check your connection.');
    } finally {
      setIsLoading(false);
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
        padding: '24px 20px calc(24px + env(safe-area-inset-bottom, 0px))',
        maxWidth: '460px',
        margin: '0 auto',
        boxSizing: 'border-box',
        color: 'var(--text-primary)',
      }}
    >
      {/* Top Bar with Back Button */}
      <div>
        <button
          onClick={() => setScreen('auth')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'none',
            border: 'none',
            color: 'var(--text-secondary)',
            fontSize: '15px',
            fontWeight: 600,
            cursor: 'pointer',
            padding: '8px 0',
            marginBottom: '20px',
          }}
          aria-label="Back to welcome screen"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span>Back</span>
        </button>

        <div style={{ marginTop: '12px' }}>
          <h1
            style={{
              fontSize: '26px',
              fontWeight: 800,
              lineHeight: 1.25,
              letterSpacing: '-0.02em',
              margin: '0 0 8px',
              color: 'var(--text-primary)',
            }}
          >
            What's your phone number?
          </h1>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--text-secondary)',
              margin: '0 0 32px',
              lineHeight: 1.5,
            }}
          >
            We'll send a 6-digit verification code to your phone.
          </p>
        </div>

        {/* Custom Form & Phone Input Container */}
        <form onSubmit={handleSendOtp}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              borderRadius: '16px',
              background: 'var(--surface-elevated)',
              border: errorMessage ? '1.5px solid var(--accent-crimson)' : '1.5px solid var(--border-subtle)',
              padding: '4px 16px',
              transition: 'border-color 0.2s ease',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                paddingRight: '12px',
                borderRight: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontWeight: 700,
                fontSize: '16px',
              }}
            >
              <span style={{ fontSize: '18px' }}>🇮🇳</span>
              <span>+91</span>
            </div>

            <input
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              autoFocus
              value={cleanDigits}
              onChange={(e) => {
                setLocalPhoneNumber(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="Enter 10-digit number"
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text-primary)',
                fontSize: '18px',
                fontWeight: 650,
                padding: '16px 12px',
                letterSpacing: '0.04em',
                fontFamily: 'inherit',
              }}
            />
          </div>

          {errorMessage && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginTop: '10px',
                color: 'var(--accent-crimson)',
                fontSize: '13px',
                fontWeight: 500,
              }}
            >
              <span>⚠️</span>
              <span>{errorMessage}</span>
            </div>
          )}
        </form>
      </div>

      {/* Bottom Action Area */}
      <div style={{ marginTop: 'auto', paddingTop: '24px' }}>
        <button
          onClick={() => handleSendOtp()}
          disabled={!isValid || isLoading}
          style={{
            width: '100%',
            height: '52px',
            borderRadius: '14px',
            background: isValid && !isLoading ? 'var(--accent-gold)' : 'var(--surface-elevated)',
            border: isValid && !isLoading ? 'none' : '1px solid var(--border-subtle)',
            color: isValid && !isLoading ? '#0B0B0D' : 'var(--text-muted)',
            fontSize: '16px',
            fontWeight: 750,
            cursor: isValid && !isLoading ? 'pointer' : 'not-allowed',
            boxShadow: isValid ? '0 6px 20px rgba(214, 168, 79, 0.3)' : 'none',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          {isLoading ? (
            <span>Sending verification code...</span>
          ) : (
            <span>Send OTP</span>
          )}
        </button>
      </div>
    </div>
  );
};
