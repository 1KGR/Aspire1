import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AuthService } from '../../services/authService';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { uiLanguage, setCurrentUser, addXp } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'INPUT' | 'OTP'>('INPUT');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successInfo, setSuccessInfo] = useState('');
  const [isDevMode, setIsDevMode] = useState<boolean>(!import.meta.env.PROD);

  if (!isOpen) return null;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrPhone.trim()) {
      setErrorMessage(isTamil ? 'மின்னஞ்சல் அல்லது தொலைபேசி எண்ணை உள்ளிடவும்' : 'Enter a valid email or phone number');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    try {
      const res = await AuthService.requestOtp(emailOrPhone.trim());
      setSuccessInfo(res.message || 'OTP sent successfully');
      setStep('OTP');
      if (res.isDevMode !== undefined) {
        setIsDevMode(Boolean(res.isDevMode));
      }
      // Autofill dev OTP for seamless review in dev mode only
      if (res.testOtp) {
        setOtp(res.testOtp);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to send OTP. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp.trim()) {
      setErrorMessage(isTamil ? 'சரிபார்ப்புக் குறியீட்டை உள்ளிடவும்' : 'Enter the 6-digit verification code');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    try {
      const session = await AuthService.verifyOtp(emailOrPhone.trim(), otp.trim());
      setCurrentUser(session.user);
      addXp(50);
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || (isDevMode ? 'Invalid code. Try 123456' : 'Invalid verification code. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(11, 11, 13, 0.85)',
        backdropFilter: 'blur(10px)',
        zIndex: 120,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isTamil ? 'பாதுகாப்பான அங்கீகாரம்' : 'Secure Aspirant Auth'}
        style={{
          width: '100%',
          maxWidth: '450px',
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderRadius: '20px',
          padding: '28px 24px',
          color: '#F8FAFC',
          boxShadow: '8px 8px 0px #000000, 0 24px 60px rgba(0, 0, 0, 0.85)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '20px' }}>
          <div>
            <span
              className="codedex-pill"
              style={{
                fontSize: '10px',
                background: '#FFC759',
                color: '#000000',
                marginBottom: '8px',
                display: 'inline-flex',
              }}
            >
              {isTamil ? 'பாதுகாப்பான அங்கீகாரம்' : 'SECURE ASPIRANT AUTH'}
            </span>
            <h2 style={{ fontSize: '21px', fontWeight: 900, margin: 0, color: '#F8FAFC', fontFamily: 'var(--font-family-headline)' }}>
              {step === 'INPUT'
                ? isTamil ? 'கணக்கில் நுழைய / பதிவு செய்ய' : 'Sign In / Register'
                : isTamil ? 'ஒருமுறை கடவுச்சொல் சரிபார்ப்பு' : 'Verify One-Time Code'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="codedex-btn codedex-btn-dark"
            style={{
              width: '40px',
              height: '40px',
              minWidth: '40px',
              minHeight: '40px',
              padding: 0,
              borderRadius: '10px',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Close Auth Modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Development Mode Pill */}
        {isDevMode && (
          <div
            style={{
              backgroundColor: 'var(--codedex-surface-raised, #151C33)',
              border: '2px solid #000000',
              boxShadow: '4px 4px 0px #000000',
              borderRadius: '14px',
              padding: '10px 14px',
              marginBottom: '20px',
              fontSize: '12px',
              fontWeight: 700,
              color: '#FFC759',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span>🛡️</span>
            <span>
              {isTamil
                ? 'உருவாக்க முறை: கடவுச்சொல் தேவையில்லை. சோதனை குறியீடு: 123456'
                : 'Development Mode: Zero secrets exposed. Test OTP: 123456'}
            </span>
          </div>
        )}

        {errorMessage && (
          <div
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.16)',
              border: '2px solid #000000',
              boxShadow: '3px 3px 0px #000000',
              borderRadius: '12px',
              padding: '10px 12px',
              marginBottom: '16px',
              fontSize: '12px',
              fontWeight: 700,
              color: '#FCA5A5',
            }}
          >
            {errorMessage}
          </div>
        )}

        {/* Step 1: Email or Phone */}
        {step === 'INPUT' && (
          <form onSubmit={handleSendOtp}>
            <label style={{ fontSize: '13px', fontWeight: 700, color: '#CBD5E1', display: 'block', marginBottom: '8px' }}>
              {isTamil ? 'மின்னஞ்சல் அல்லது மொபைல் எண்' : 'Email or Phone Number'}
            </label>
            <input
              type="text"
              value={emailOrPhone}
              onChange={e => setEmailOrPhone(e.target.value)}
              placeholder="e.g. aspirant@tnpsc.edu or 9876543210"
              style={{
                width: '100%',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: '#0B101E',
                border: '2.5px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                color: '#FFFFFF',
                padding: '0 14px',
                fontSize: '14px',
                fontWeight: 600,
                marginBottom: '20px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="codedex-btn codedex-btn-gold"
              style={{
                width: '100%',
                height: '48px',
                fontSize: '14px',
              }}
            >
              {loading ? (isTamil ? 'அனுப்புகிறது...' : 'Sending code...') : (isTamil ? 'குறியீடு பெறுக →' : 'Continue with OTP →')}
            </button>
          </form>
        )}

        {/* Step 2: OTP Entry */}
        {step === 'OTP' && (
          <form onSubmit={handleVerifyOtp}>
            <p style={{ fontSize: '12px', color: '#94A3B8', margin: '0 0 14px 0', fontWeight: 600 }}>
              {isTamil
                ? `${emailOrPhone} முகவரிக்கு சரிபார்ப்புக் குறியீடு அனுப்பப்பட்டுள்ளது.`
                : `Enter the 6-digit code sent to ${emailOrPhone}.`}
            </p>

            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={e => setOtp(e.target.value)}
              placeholder={isDevMode ? "123456" : "••••••"}
              style={{
                width: '100%',
                height: '52px',
                borderRadius: '12px',
                backgroundColor: '#0B101E',
                border: '2.5px solid #FFC759',
                boxShadow: '4px 4px 0px #000000',
                color: '#FFC759',
                fontSize: '22px',
                fontWeight: 900,
                letterSpacing: '8px',
                textAlign: 'center',
                marginBottom: '20px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
              required
            />

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setStep('INPUT')}
                className="codedex-btn codedex-btn-dark"
                style={{
                  flex: 1,
                  height: '48px',
                  fontSize: '13px',
                }}
              >
                {isTamil ? 'பின்செல்க' : 'Change ID'}
              </button>

              <button
                type="submit"
                disabled={loading}
                className="codedex-btn codedex-btn-gold"
                style={{
                  flex: 2,
                  height: '48px',
                  fontSize: '14px',
                }}
              >
                {loading ? (isTamil ? 'சரிபார்க்கிறது...' : 'Verifying...') : (isTamil ? 'உறுதி செய்து நுழைக' : 'Verify & Enter')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
