import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PROCESS_GUIDE_STEPS } from '../../data/examData';
import { ChevronDown, ChevronUp, Sparkles, Lightbulb, X } from 'lucide-react';

interface ExamProcessGuideModalProps {
  onClose: () => void;
}

export const ExamProcessGuideModal: React.FC<ExamProcessGuideModalProps> = ({ onClose }) => {
  const { learningLanguage } = useApp();
  const [expandedStep, setExpandedStep] = useState<string>('01');

  const toggleStep = (stepNumber: string) => {
    setExpandedStep(prev => (prev === stepNumber ? '' : stepNumber));
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 200,
        padding: 'var(--space-md)'
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="How a Government Exam Works"
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--codedex-surface, #0E1424)',
          borderRadius: '20px',
          border: '3px solid #000000',
          padding: '24px',
          maxWidth: '500px',
          width: '100%',
          maxHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '8px 8px 0px #000000, 0 24px 60px rgba(0, 0, 0, 0.85)',
          color: '#F8FAFC',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
          <div>
            <span
              className="codedex-pill"
              style={{ background: '#FFC759', color: '#000000', fontSize: '10px', marginBottom: '8px', display: 'inline-flex' }}
            >
              <Sparkles size={12} />
              <span>Beginner Examination Guide</span>
            </span>
            <h2 style={{ fontSize: '19px', fontWeight: 900, color: '#FFFFFF', margin: 0, fontFamily: 'var(--font-family-headline)' }}>
              How a Government Exam Works
            </h2>
            <p style={{ fontSize: '12.5px', color: '#94A3B8', margin: '4px 0 0' }}>
              12 Stages from Notification to Final Cadre Appointment
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="codedex-btn codedex-btn-dark"
            style={{
              width: '38px',
              height: '38px',
              padding: 0,
              borderRadius: '10px',
              flexShrink: 0,
            }}
            aria-label="Close Guide"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Steps List */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '2px 4px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {PROCESS_GUIDE_STEPS.map(step => {
            const isExpanded = expandedStep === step.stepNumber;
            return (
              <div
                key={step.stepNumber}
                style={{
                  border: isExpanded ? '2.5px solid #FFC759' : '2.5px solid #000000',
                  borderRadius: '16px',
                  boxShadow: '4px 4px 0px #000000',
                  background: isExpanded ? '#151C33' : '#0B101E',
                  overflow: 'hidden',
                }}
              >
                {/* Accordion Bar */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleStep(step.stepNumber)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleStep(step.stepNumber);
                    }
                  }}
                  style={{
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    minHeight: '44px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '8px',
                        border: '2px solid #000000',
                        boxShadow: '2px 2px 0px #000000',
                        background: isExpanded ? '#FFC759' : '#1E293B',
                        color: isExpanded ? '#000000' : '#CBD5E1',
                        fontSize: '11px',
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {step.stepNumber}
                    </span>
                    <span
                      style={{
                        fontSize: '13px',
                        fontWeight: 800,
                        color: isExpanded ? '#FFC759' : '#F8FAFC',
                      }}
                      className={learningLanguage === 'ta' ? 'font-tamil' : ''}
                    >
                      {learningLanguage === 'ta' ? step.titleTa : step.titleEn}
                    </span>
                  </div>

                  {isExpanded ? (
                    <ChevronUp size={16} color="#FFC759" />
                  ) : (
                    <ChevronDown size={16} color="#94A3B8" />
                  )}
                </div>

                {/* Expanded Content Body */}
                {isExpanded && (
                  <div
                    style={{
                      padding: '12px 14px 16px',
                      borderTop: '2px solid #000000',
                      background: '#0E1424',
                      fontSize: '12.5px',
                      lineHeight: 1.6,
                    }}
                  >
                    <div style={{ marginBottom: '10px' }}>
                      <span style={{ fontSize: '10.5px', color: '#FFC759', fontWeight: 900, textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>
                        What Happens in this Stage:
                      </span>
                      <p style={{ color: '#CBD5E1', margin: 0 }} className={learningLanguage === 'ta' ? 'font-tamil' : ''}>
                        {learningLanguage === 'ta' ? step.whatHappensTa : step.whatHappensEn}
                      </p>
                    </div>

                    <div style={{ marginBottom: '10px' }}>
                      <span style={{ fontSize: '10.5px', color: '#3BCA6D', fontWeight: 900, textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>
                        What You Must Do:
                      </span>
                      <p style={{ color: '#F8FAFC', margin: 0 }} className={learningLanguage === 'ta' ? 'font-tamil' : ''}>
                        {learningLanguage === 'ta' ? step.whatYouDoTa : step.whatYouDoEn}
                      </p>
                    </div>

                    <div
                      style={{
                        background: '#151C33',
                        border: '2px solid #000000',
                        boxShadow: '3px 3px 0px #000000',
                        borderRadius: '10px',
                        padding: '8px 10px',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '6px',
                        fontSize: '11.5px',
                      }}
                    >
                      <Lightbulb size={14} color="#FFC759" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ color: '#CBD5E1' }}>
                        <strong style={{ color: '#FFC759' }}>Pro Tip:</strong> {step.keyTip}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{ paddingTop: '16px', marginTop: '4px' }}>
          <button
            type="button"
            className="codedex-btn codedex-btn-gold"
            style={{ width: '100%', padding: '12px', fontSize: '14px' }}
            onClick={onClose}
          >
            Got it, Return to Exam
          </button>
        </div>
      </div>
    </div>
  );
};
