import React from 'react';
import { NeedsAttentionItem, RecentlyStrengthenedItem } from '../../types/adaptive';
import { Sparkles, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

interface NeedsAttentionCardProps {
  attentionItems: NeedsAttentionItem[];
  strengthenedItems: RecentlyStrengthenedItem[];
  onActionClick: (item: NeedsAttentionItem) => void;
  isTamil: boolean;
}

export const NeedsAttentionCard: React.FC<NeedsAttentionCardProps> = ({
  attentionItems,
  strengthenedItems,
  onActionClick,
  isTamil,
}) => {
  if (attentionItems.length === 0 && strengthenedItems.length === 0) {
    return null;
  }

  return (
    <div style={{ marginBottom: '28px' }}>
      {/* 1. NEEDS ATTENTION SECTION */}
      {attentionItems.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="p-1.5 rounded-lg border-2 border-black bg-[#FFC759] text-black shadow-[2px_2px_0px_#000000] text-sm font-black">🎯</span>
              <h3
                style={{
                  fontSize: '13px',
                  fontWeight: 900,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                  margin: 0,
                  fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
                }}
              >
                {isTamil ? 'கவனம் தேவைப்படும் பகுதிகள்' : 'Needs Attention'}
              </h3>
            </div>
            <span className="text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border border-black/60 bg-[#0A0E1A] text-[#94A3B8] shadow-[1.5px_1.5px_0px_#000000]">
              {attentionItems.length} {isTamil ? 'தலைப்புகள்' : 'concept gaps detected'}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {attentionItems.map((item) => (
              <div
                key={item.id}
                className="transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000]"
                style={{
                  backgroundColor: '#0F172A',
                  border: '2px solid #000000',
                  borderLeft: '6px solid #EF4444',
                  borderRadius: '14px',
                  padding: '14px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  boxShadow: '3.5px 3.5px 0px #000000',
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <span style={{ fontSize: '14px', fontWeight: 900, color: '#FFFFFF', fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif' }}>
                      {isTamil ? item.conceptNameTa : item.conceptNameEn}
                    </span>
                    {item.mistakeCount >= 2 && (
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 900,
                          backgroundColor: '#EF4444',
                          color: '#FFFFFF',
                          border: '1.5px solid #000000',
                          padding: '1px 8px',
                          borderRadius: '6px',
                          boxShadow: '1.5px 1.5px 0px #000000',
                          textTransform: 'uppercase',
                        }}
                      >
                        {isTamil ? 'மீண்டும் தவறு' : 'Repeated Gap'}
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: '12px', color: '#94A3B8', margin: '0 0 8px 0', lineHeight: 1.4, fontWeight: 500 }}>
                    {isTamil ? item.whyTa : item.whyEn}
                  </p>

                  {/* Prerequisite hint if present */}
                  {item.prerequisiteHint && (
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '11px',
                        fontWeight: 800,
                        color: '#000000',
                        backgroundColor: '#FFC759',
                        border: '1.5px solid #000000',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        boxShadow: '1.5px 1.5px 0px #000000',
                      }}
                    >
                      <span>💡</span>
                      <span>
                        {isTamil
                          ? `அடித்தளக் கருத்து: ${item.prerequisiteHint.nameTa}`
                          : `Prerequisite link: ${item.prerequisiteHint.nameEn}`}
                      </span>
                    </div>
                  )}
                </div>

                {/* Direct Action Button */}
                <button
                  onClick={() => onActionClick(item)}
                  className={`codedex-btn ${item.recommendedAction === 'REPAIR_CONCEPT' ? 'codedex-btn-gold' : 'codedex-btn-green'}`}
                  style={{
                    minHeight: '40px',
                    padding: '8px 14px',
                    fontSize: '12px',
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    flexShrink: 0,
                    fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
                  }}
                >
                  <span>{item.recommendedAction === 'REPAIR_CONCEPT' ? '💡' : '🎯'}</span>
                  <span>
                    {item.recommendedAction === 'REPAIR_CONCEPT'
                      ? (isTamil ? 'கருத்தை கற்பி' : 'Repair Concept')
                      : (isTamil ? 'மறுதேர்வு' : 'Quick Retest')}
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. RECENTLY STRENGTHENED SECTION */}
      {strengthenedItems.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span className="p-1.5 rounded-lg border-2 border-black bg-[#10B981] text-black shadow-[2px_2px_0px_#000000] text-sm font-black">✨</span>
            <h3
              style={{
                fontSize: '13px',
                fontWeight: 900,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: '#10B981',
                margin: 0,
                fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
              }}
            >
              {isTamil ? 'சமீபத்தில் உறுதிப்படுத்தப்பட்டவை' : 'Recently Strengthened'}
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {strengthenedItems.map((item) => (
              <div
                key={item.id}
                className="transition-all duration-150 hover:-translate-y-0.5"
                style={{
                  backgroundColor: '#0F172A',
                  border: '2px solid #000000',
                  borderLeft: '5px solid #10B981',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: '3px 3px 0px #000000',
                }}
              >
                <div>
                  <span style={{ fontSize: '13px', fontWeight: 900, color: '#FFFFFF', display: 'block', marginBottom: '2px' }}>
                    {isTamil ? item.conceptNameTa : item.conceptNameEn}
                  </span>
                  <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 600 }}>
                    {isTamil ? item.evidenceTa : item.evidenceEn}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#000000',
                    backgroundColor: '#10B981',
                    border: '1.5px solid #000000',
                    borderRadius: '6px',
                    padding: '3px 8px',
                    fontSize: '11px',
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    boxShadow: '1.5px 1.5px 0px #000000',
                  }}
                >
                  <CheckCircle2 size={13} strokeWidth={3} />
                  <span>{isTamil ? 'தேர்ச்சி' : 'Verified'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
