import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Share2,
  CheckCircle2,
  Award,
  Sparkles,
  Flame,
  Zap,
  X,
  Copy,
  ExternalLink,
} from 'lucide-react';

interface SocialScorecardModalProps {
  isOpen: boolean;
  onClose: () => void;
  testTitleEn?: string;
  testTitleTa?: string;
  score?: number;
  totalMarks?: number;
  accuracyPct?: number;
  timeSpentSeconds?: number;
}

export const SocialScorecardModal: React.FC<SocialScorecardModalProps> = ({
  isOpen,
  onClose,
  testTitleEn = 'TNPSC Group 4 General Studies Full Simulation 2024',
  testTitleTa = 'TNPSC குரூப் 4 பொது அறிவு முழு மாதிரித் தேர்வு',
  score = 184,
  totalMarks = 200,
  accuracyPct = 92,
  timeSpentSeconds = 2700,
}) => {
  const { uiLanguage, currentUser, streakDays, xpPoints } = useApp();
  const [copiedToast, setCopiedToast] = useState(false);

  if (!isOpen) return null;

  const isTamil = uiLanguage === 'ta';
  const userName = currentUser?.name || 'Aspirant KGR';
  const targetYear = currentUser?.targetYear || 2026;
  const percentile = (98.5 + (score / totalMarks) * 1.4).toFixed(1);
  const stateRank = Math.max(1, Math.round((1 - parseFloat(percentile) / 100) * 12500));
  const mins = Math.floor(timeSpentSeconds / 60);

  const shareText = isTamil
    ? `🏆 நான் Aspire1 TNPSC மாதிரித் தேர்வில் ${score}/${totalMarks} மதிப்பெண் பெற்று மாநில அளவில் Top ${percentile}% இடத்தைப் பிடித்துள்ளேன்!\n\n🎯 தேர்வு: ${testTitleTa}\n📊 துல்லியம்: ${accuracyPct}%\n🔥 தொடர் பயிற்சி: ${streakDays} நாட்கள்\n\nநீங்களும் உங்கள் மாநில தரவரிசையை அறிய பயிற்சி செய்யுங்கள்: https://aspire1.app/mock-test`
    : `🏆 I scored ${score}/${totalMarks} (Top ${percentile}% in Tamil Nadu) on the Aspire1 TNPSC Official Mock Test!\n\n🎯 Exam: ${testTitleEn}\n📊 Accuracy: ${accuracyPct}%\n🔥 Daily Streak: ${streakDays} Days\n\nCheck your TNPSC State Rank today: https://aspire1.app/mock-test`;

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
    }
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2500);
  };

  const handleShareWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
  };

  const handleShareTelegram = () => {
    window.open(`https://t.me/share/url?url=${encodeURIComponent('https://aspire1.app/mock-test')}&text=${encodeURIComponent(shareText)}`, '_blank');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(8px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="State Rank Certified Scorecard"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '470px',
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderRadius: '20px',
          boxShadow: '8px 8px 0px #000000, 0 24px 60px rgba(0, 0, 0, 0.85)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="codedex-btn codedex-btn-dark"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '34px',
            height: '34px',
            padding: 0,
            borderRadius: '10px',
            zIndex: 10,
          }}
          aria-label="Close Scorecard"
        >
          <X size={16} />
        </button>

        {/* SCORECARD CANVAS */}
        <div
          style={{
            background: 'linear-gradient(145deg, #151C33 0%, #0E1424 100%)',
            padding: '24px 20px',
            borderBottom: '2.5px solid #000000',
            position: 'relative',
          }}
        >
          {/* Card Top Brand Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingRight: '42px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  backgroundColor: '#0B101E',
                  border: '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img src="/logo.png" alt="Aspire1" style={{ width: '22px', height: '22px', objectFit: 'contain' }} />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                  Aspire<span style={{ color: '#FFC759' }}>1</span>
                </div>
                <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#FFC759', letterSpacing: '0.1em' }}>
                  STATE RANK CERTIFIED
                </div>
              </div>
            </div>

            <div
              className="codedex-pill"
              style={{
                backgroundColor: '#FFC759',
                color: '#000000',
                padding: '3px 10px',
              }}
            >
              <Award size={12} color="#000000" />
              <span style={{ fontSize: '11px', fontWeight: 900 }}>
                Top {percentile}%
              </span>
            </div>
          </div>

          {/* User Info & Exam Name */}
          <div style={{ marginBottom: '18px' }}>
            <div style={{ fontSize: '18px', fontWeight: 900, color: '#FFFFFF', marginBottom: '4px', fontFamily: 'var(--font-family-headline)' }}>
              {userName}
            </div>
            <div style={{ fontSize: '12px', color: '#CBD5E1', lineHeight: 1.4, fontWeight: 600 }}>
              {isTamil ? testTitleTa : testTitleEn}
            </div>
          </div>

          {/* Main Score & Rank Display */}
          <div
            className="aspire-grid-3"
            style={{
              gap: '10px',
              backgroundColor: 'var(--bg-elevated)',
              border: '2.5px solid #000000',
              boxShadow: '4px 4px 0px #000000',
              borderRadius: '16px',
              padding: '14px 10px',
              textAlign: 'center',
              marginBottom: '16px',
            }}
          >
            <div>
              <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 800, textTransform: 'uppercase' }}>
                {isTamil ? 'மதிப்பெண்' : 'Score'}
              </div>
              <div style={{ fontSize: '20px', fontWeight: 900, color: '#FFC759' }}>
                {score} <span style={{ fontSize: '11px', color: '#94A3B8' }}>/ {totalMarks}</span>
              </div>
            </div>

            <div style={{ borderLeft: '2px solid #000000', borderRight: '2px solid #000000' }}>
              <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 800, textTransform: 'uppercase' }}>
                {isTamil ? 'மாநில ரேங்க்' : 'State Rank'}
              </div>
              <div style={{ fontSize: '20px', fontWeight: 900, color: '#8FDCE7' }}>
                #{stateRank}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 800, textTransform: 'uppercase' }}>
                {isTamil ? 'துல்லியம்' : 'Accuracy'}
              </div>
              <div style={{ fontSize: '20px', fontWeight: 900, color: '#3BCA6D' }}>
                {accuracyPct}%
              </div>
            </div>
          </div>

          {/* Footer Badges & Digital Authenticity Seal */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: '#CBD5E1', fontWeight: 700 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Flame size={13} color="#F97316" />
              <span>{streakDays} {isTamil ? 'நாட்கள் தொடர் பயிற்சி' : 'Day Streak'}</span>
            </div>
            <div style={{ fontFamily: 'monospace', letterSpacing: '0.04em', color: '#FFC759' }}>
              TNPSC-{targetYear}-SIM
            </div>
          </div>
        </div>

        {/* SHARING ACTIONS & CONTROLS */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', background: '#0E1424' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={handleShareWhatsApp}
              className="codedex-btn"
              style={{
                flex: 1,
                height: '44px',
                backgroundColor: '#25D366',
                color: '#000000',
                fontSize: '13px',
              }}
            >
              <span>WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={handleShareTelegram}
              className="codedex-btn codedex-btn-cyan"
              style={{
                flex: 1,
                height: '44px',
                fontSize: '13px',
              }}
            >
              <span>Telegram</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="codedex-btn codedex-btn-dark"
            style={{
              width: '100%',
              height: '44px',
              fontSize: '13px',
            }}
          >
            <Copy size={15} />
            <span>{copiedToast ? (isTamil ? 'நகலெடுக்கப்பட்டது! ✓' : 'Scorecard Copied! ✓') : (isTamil ? 'ஸ்கோர்கார்டை நகலெடு' : 'Copy Scorecard Text')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
