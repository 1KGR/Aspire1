import React from 'react';
import { AdaptiveRecommendation } from '../../types/adaptive';
import { Sparkles, X, CheckCircle, ShieldAlert, ArrowRight, BookOpen } from 'lucide-react';

interface WhyThisModalProps {
  isOpen: boolean;
  onClose: () => void;
  recommendation: AdaptiveRecommendation | null;
  onExecute: () => void;
  isTamil: boolean;
}

export const WhyThisModal: React.FC<WhyThisModalProps> = ({
  isOpen,
  onClose,
  recommendation,
  onExecute,
  isTamil,
}) => {
  if (!isOpen || !recommendation) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="why-this-title"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div
        className="codedex-card-raised animate-in fade-in zoom-in-95 duration-150"
        style={{
          width: '100%',
          maxWidth: '520px',
          backgroundColor: '#0F172A',
          border: '3px solid #000000',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '10px 10px 0px #000000',
          color: '#FFFFFF',
          position: 'relative',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="p-1.5 rounded-lg border-2 border-black bg-[#FFC759] text-black shadow-[2px_2px_0px_#000000] text-base font-black">🔍</span>
            <span
              id="why-this-title"
              style={{
                fontSize: '12px',
                fontWeight: 900,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#FFC759',
                fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
              }}
            >
              {isTamil ? 'ஏன் இந்த பரிந்துரை?' : 'WHY WAS THIS RECOMMENDED?'}
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="codedex-btn codedex-btn-dark"
            style={{
              padding: '6px',
              borderRadius: '8px',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} strokeWidth={3} />
          </button>
        </div>

        {/* Action Title */}
        <h3
          style={{
            fontSize: '18px',
            fontWeight: 900,
            margin: '0 0 10px 0',
            color: '#FFFFFF',
            fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
          }}
        >
          {isTamil ? recommendation.titleTa : recommendation.titleEn}
        </h3>

        {/* Core Rationale */}
        <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#94A3B8', margin: '0 0 18px 0', fontWeight: 500 }}>
          {isTamil ? recommendation.whyThisDetailTa : recommendation.whyThisDetailEn}
        </p>

        {/* Concrete Evidence Box */}
        <div
          style={{
            backgroundColor: '#0A0E1A',
            border: '2px solid #000000',
            borderRadius: '12px',
            padding: '14px 16px',
            marginBottom: '20px',
            boxShadow: '3px 3px 0px #000000',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              fontWeight: 900,
              color: '#FFC759',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              display: 'block',
              marginBottom: '10px',
              fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
            }}
          >
            {isTamil ? 'உண்மைத் தரவு ஆதாரங்கள்' : 'CONCRETE EVIDENCE SIGNALS'}
          </span>

          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {recommendation.concreteEvidence.map((ev, idx) => (
              <li key={idx} style={{ fontSize: '12px', color: '#E2E8F0', lineHeight: 1.4, fontWeight: 600 }}>
                {ev}
              </li>
            ))}
          </ul>
        </div>

        {/* Calibration Badge */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
            fontSize: '12px',
            fontWeight: 700,
            color: '#94A3B8',
          }}
        >
          <span>
            {isTamil ? 'மதிப்பிடப்பட்ட நேரம்' : 'Estimated time'}:{' '}
            <strong className="text-white">{recommendation.estimatedMinutes} {isTamil ? 'நிமிடம்' : 'mins'}</strong>
          </span>
          <span
            style={{
              backgroundColor: '#FFC759',
              border: '1.5px solid #000000',
              color: '#000000',
              padding: '2px 10px',
              borderRadius: '6px',
              fontWeight: 900,
              textTransform: 'uppercase',
              boxShadow: '1.5px 1.5px 0px #000000',
            }}
          >
            {recommendation.targetDifficulty} {isTamil ? 'நிலை' : 'Level'}
          </span>
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            onClose();
            onExecute();
          }}
          className="codedex-btn codedex-btn-gold w-full"
          style={{
            height: '46px',
            fontSize: '14px',
            fontWeight: 900,
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
            boxShadow: '4px 4px 0px #000000',
          }}
        >
          <span>{isTamil ? recommendation.ctaTextTa : recommendation.ctaTextEn}</span>
          <ArrowRight size={16} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
};
