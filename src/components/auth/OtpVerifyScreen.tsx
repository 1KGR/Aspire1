import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { AuthService } from '../../services/authService';

export const OtpVerifyScreen: React.FC = () => {
  const { setScreen, authPhone, setCurrentUser } = useApp();
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState<number>(30);
  const [isResending, setIsResending] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const isDev = !import.meta.env.PROD;

  // Countdown timer for resend
  useEffect(() => {
    if (countdown <= 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  // Auto focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const formattedPhone = authPhone
    ? authPhone.replace(/(\+91)(\d{5})(\d{5})/, '$1 $2 $3')
    : '+91 XXXXX XXXXX';

  const handleDigitChange = (index: number, value: string) => {
    const char = value.replace(/\D/g, '').slice(-1);
    const newDigits = [...otpDigits];
    newDigits[index] = char;
    setOtpDigits(newDigits);
    setErrorMessage(null);

    // Auto advance
    if (char && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto submit if all 6 digits entered
    if (newDigits.every((d) => d !== '')) {
      handleVerify(newDigits.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pastedData) return;

    const newDigits = [...otpDigits];
    for (let i = 0; i < pastedData.length; i++) {
      newDigits[i] = pastedData[i];
    }
    setOtpDigits(newDigits);
    setErrorMessage(null);

    const nextFocusIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextFocusIndex]?.focus();

    if (pastedData.length === 6) {
      handleVerify(pastedData);
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || isResending) return;
    setIsResending(true);
    setErrorMessage(null);
    try {
      await AuthService.requestOtp(authPhone || '+919876543210');
      setCountdown(30);
      setOtpDigits(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } catch (err: any) {
      setErrorMessage(err.message || 'Unable to resend OTP. Check your network.');
    } finally {
      setIsResending(false);
    }
  };

  const handleVerify = async (codeToVerify?: string) => {
    const code = codeToVerify || otpDigits.join('');
    if (code.length !== 6) {
      setErrorMessage('Please enter all 6 digits of your verification code.');
      return;
    }

    setIsVerifying(true);
    setErrorMessage(null);

    try {
      const session = await AuthService.verifyOtp(authPhone || '+919876543210', code);
      setIsSuccess(true);
      setCurrentUser(session.user);

      // Brief delay for success visual state
      setTimeout(() => {
        if (session.user.onboardingCompleted) {
          setScreen('home');
        } else if (!session.user.name || session.user.name === 'Aspirant') {
          setScreen('profile-setup');
        } else {
          setScreen('welcome');
        }
      }, 600);
    } catch (err: any) {
      setErrorMessage(err.message || 'Invalid verification code. Please check and try again.');
      setIsVerifying(false);
    }
  };

  const isComplete = otpDigits.every((d) => d !== '');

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
      <div>
        {/* Back Button */}
        <button
          onClick={() => setScreen('auth-phone')}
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
          aria-label="Back to phone number entry"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span>Back</span>
        </button>

        {/* Header */}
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
            Verify your number
          </h1>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--text-secondary)',
              margin: '0 0 28px',
              lineHeight: 1.5,
            }}
          >
            Enter the 6-digit code sent to <br />
            <strong style={{ color: 'var(--accent-gold)' }}>{formattedPhone}</strong>
          </p>
        </div>

        {/* Development Helper Badge */}
        {isDev && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(214, 168, 79, 0.12)',
              border: '1px solid var(--accent-gold-border)',
              borderRadius: '8px',
              padding: '6px 12px',
              fontSize: '12px',
              color: 'var(--accent-gold)',
              marginBottom: '20px',
            }}
          >
            <span>🛠️</span>
            <span>Dev Environment: Use OTP <strong>123456</strong></span>
          </div>
        )}

        {/* 6-Digit OTP Input Grid */}
        <div
          onPaste={handlePaste}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: '10px',
            marginBottom: '20px',
          }}
        >
          {otpDigits.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => { inputRefs.current[idx] = el; }}
              type="tel"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleDigitChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              style={{
                width: '100%',
                height: '56px',
                borderRadius: '14px',
                background: 'var(--surface-elevated)',
                border: errorMessage
                  ? '1.5px solid var(--accent-crimson)'
                  : digit
                  ? '1.5px solid var(--accent-gold)'
                  : '1.5px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '22px',
                fontWeight: 750,
                textAlign: 'center',
                outline: 'none',
                boxShadow: digit ? '0 0 12px rgba(214, 168, 79, 0.2)' : 'none',
                transition: 'all 0.15s ease',
              }}
            />
          ))}
        </div>

        {/* Error message */}
        {errorMessage && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--accent-crimson)',
              fontSize: '13px',
              fontWeight: 500,
              marginBottom: '16px',
            }}
          >
            <span>⚠️</span>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Success message */}
        {isSuccess && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#22c55e',
              fontSize: '14px',
              fontWeight: 650,
              marginBottom: '16px',
            }}
          >
            <span>✓</span>
            <span>Phone verified successfully! Entering Aspire1...</span>
          </div>
        )}

        {/* Resend Countdown */}
        <div style={{ marginTop: '12px' }}>
          {countdown > 0 ? (
            <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              Resend code in <strong style={{ color: 'var(--text-secondary)' }}>{countdown}s</strong>
            </span>
          ) : (
            <button
              onClick={handleResend}
              disabled={isResending}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent-gold)',
                fontSize: '14px',
                fontWeight: 650,
                cursor: 'pointer',
                padding: 0,
                textDecoration: 'underline',
              }}
            >
              {isResending ? 'Sending...' : 'Resend verification code'}
            </button>
          )}
        </div>
      </div>

      {/* Bottom Action Area */}
      <div style={{ marginTop: 'auto', paddingTop: '24px' }}>
        <button
          onClick={() => handleVerify()}
          disabled={!isComplete || isVerifying || isSuccess}
          style={{
            width: '100%',
            height: '52px',
            borderRadius: '14px',
            background: isComplete && !isVerifying ? 'var(--accent-gold)' : 'var(--surface-elevated)',
            border: isComplete && !isVerifying ? 'none' : '1px solid var(--border-subtle)',
            color: isComplete && !isVerifying ? '#0B0B0D' : 'var(--text-muted)',
            fontSize: '16px',
            fontWeight: 750,
            cursor: isComplete && !isVerifying ? 'pointer' : 'not-allowed',
            boxShadow: isComplete ? '0 6px 20px rgba(214, 168, 79, 0.3)' : 'none',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          {isVerifying ? (
            <span>Verifying code...</span>
          ) : isSuccess ? (
            <span>Verified!</span>
          ) : (
            <span>Verify</span>
          )}
        </button>
      </div>
    </div>
  );
};
