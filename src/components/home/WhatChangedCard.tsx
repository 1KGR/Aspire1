import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Sparkles, ArrowRight, BellRing, CheckCircle2 } from 'lucide-react';

export const WhatChangedCard: React.FC = () => {
  const { whatChangedSummary, uiLanguage, learningLanguage, setScreen, selectExamForDetails } = useApp();

  if (!whatChangedSummary || !whatChangedSummary.hasChanges || whatChangedSummary.count === 0) {
    return null;
  }

  const isTamil = learningLanguage === 'ta';

  return (
    <div
      className="codedex-card-raised transition-all duration-200"
      style={{
        marginBottom: 'var(--space-lg)',
        backgroundColor: '#0F172A',
        border: '2.5px solid #000000',
        borderLeft: '6px solid #EF4444',
        borderRadius: '16px',
        padding: '18px 20px',
        boxShadow: '4px 4px 0px #000000',
        position: 'relative',
      }}
    >
      {/* Header Pill */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="p-1 rounded-md border-2 border-black bg-[#EF4444] text-white shadow-[2px_2px_0px_#000000]">
            <BellRing size={13} strokeWidth={3} />
          </div>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#F87171',
              fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
            }}
          >
            {uiLanguage === 'ta' ? 'கடந்த வருகைக்குப் பிறகு' : 'Since Your Last Visit'}
          </span>
        </div>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 900,
            textTransform: 'uppercase',
            backgroundColor: '#EF4444',
            color: '#FFFFFF',
            border: '1.5px solid #000000',
            padding: '2px 8px',
            borderRadius: '6px',
            boxShadow: '1.5px 1.5px 0px #000000',
          }}
        >
          {whatChangedSummary.count} {whatChangedSummary.count === 1 ? 'Update' : 'Updates'}
        </span>
      </div>

      {/* Headline */}
      <div
        style={{
          fontSize: '14px',
          fontWeight: 900,
          color: '#FFFFFF',
          marginBottom: '12px',
          fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
        }}
      >
        {uiLanguage === 'ta' ? whatChangedSummary.headlineTa : whatChangedSummary.headlineEn}
      </div>

      {/* Bulleted Changes */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
        {whatChangedSummary.changes.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              fontSize: '12px',
              color: '#94A3B8',
              lineHeight: 1.4,
              backgroundColor: '#0A0E1A',
              border: '1.5px solid #000000',
              borderRadius: '8px',
              padding: '8px 10px',
              boxShadow: '2px 2px 0px #000000',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                border: '1.5px solid #000000',
                background:
                  item.priority === 'CRITICAL'
                    ? '#EF4444'
                    : item.priority === 'IMPORTANT'
                    ? '#FFC759'
                    : '#94A3B8',
                marginTop: '4px',
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1 }}>
              <span style={{ color: '#F1F5F9', fontWeight: 700 }}>
                {isTamil ? item.textTa : item.textEn}
              </span>
              <span
                style={{
                  display: 'block',
                  fontSize: '10px',
                  fontWeight: 600,
                  color: '#64748B',
                  marginTop: '2px',
                }}
              >
                Source: {item.sourceRef}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Action Footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
        <button
          onClick={() => setScreen('notification-center')}
          className="codedex-btn codedex-btn-gold"
          style={{
            fontSize: '11px',
            fontWeight: 900,
            textTransform: 'uppercase',
            padding: '6px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
          }}
        >
          <span>{uiLanguage === 'ta' ? 'அனைத்து மாற்றங்களையும் காண்க' : 'View in Notification Center'}</span>
          <ArrowRight size={13} strokeWidth={3} />
        </button>

        <button
          onClick={() => selectExamForDetails('tnpsc_g2')}
          className="codedex-btn codedex-btn-dark"
          style={{
            fontSize: '11px',
            fontWeight: 800,
            padding: '6px 10px',
          }}
        >
          Exam Details
        </button>
      </div>
    </div>
  );
};
