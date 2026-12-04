import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BEGINNER_GLOSSARY } from '../../data/examData';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { HelpCircle, ChevronRight, X, Sparkles } from 'lucide-react';

interface BeginnerExplanationSheetProps {
  onClose: () => void;
  onOpenProcessGuide?: () => void;
}

export const BeginnerExplanationSheet: React.FC<BeginnerExplanationSheetProps> = ({
  onClose,
  onOpenProcessGuide
}) => {
  const { learningLanguage } = useApp();
  const [selectedGlossaryId, setSelectedGlossaryId] = useState<string | null>(null);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        zIndex: 200
      }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--bg-elevated)',
          width: '100%',
          maxWidth: '480px',
          borderTopLeftRadius: 'var(--radius-lg)',
          borderTopRightRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-medium)',
          padding: 'var(--space-lg)',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--accent-gold-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <HelpCircle size={18} color="var(--accent-gold)" />
            </div>
            <div>
              <h3 style={{ fontSize: 'var(--font-card-title)', fontWeight: 800, color: 'var(--text-primary)' }}>
                New to Government Exams?
              </h3>
              <p style={{ fontSize: 'var(--font-micro)', color: 'var(--text-secondary)' }}>
                Essential concepts explained without bureaucratic jargon
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '8px',
              minWidth: '44px',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            aria-label="Close Beginner Guide"
          >
            <X size={20} />
          </button>
        </div>

        {/* Glossary Questions List */}
        <div style={{ overflowY: 'auto', flex: 1, paddingRight: '2px', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: 'var(--space-md)' }}>
          {BEGINNER_GLOSSARY.map(item => {
            const isExpanded = selectedGlossaryId === item.id;
            return (
              <Card
                key={item.id}
                variant="secondary"
                padding="md"
                clickable
                onClick={() => setSelectedGlossaryId(isExpanded ? null : item.id)}
                style={{
                  border: isExpanded ? '1px solid var(--accent-gold-border)' : '1px solid var(--border-subtle)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    style={{
                      fontSize: 'var(--font-caption)',
                      fontWeight: 700,
                      color: isExpanded ? 'var(--accent-gold-bright)' : 'var(--text-primary)'
                    }}
                    className={learningLanguage === 'ta' ? 'font-tamil' : ''}
                  >
                    {learningLanguage === 'ta' ? item.questionTa : item.questionEn}
                  </div>
                  <ChevronRight
                    size={16}
                    color={isExpanded ? 'var(--accent-gold)' : 'var(--text-muted)'}
                    style={{
                      transform: isExpanded ? 'rotate(90deg)' : 'none',
                      transition: 'transform var(--transition-fast)',
                      flexShrink: 0,
                      marginLeft: '8px'
                    }}
                  />
                </div>

                {isExpanded && (
                  <div
                    style={{
                      marginTop: '10px',
                      paddingTop: '8px',
                      borderTop: '1px solid var(--border-subtle)',
                      fontSize: 'var(--font-caption)',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6
                    }}
                    className={learningLanguage === 'ta' ? 'font-tamil' : ''}
                  >
                    {learningLanguage === 'ta' ? item.answerTa : item.answerEn}
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Process Guide Bridge */}
        {onOpenProcessGuide && (
          <div
            style={{
              background: 'rgba(214, 168, 79, 0.08)',
              border: '1px solid var(--accent-gold-border)',
              borderRadius: 'var(--radius-sm)',
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 'var(--space-md)'
            }}
          >
            <div>
              <div style={{ fontSize: 'var(--font-micro)', fontWeight: 700, color: 'var(--accent-gold-bright)', textTransform: 'uppercase' }}>
                Full Examination Lifecycle
              </div>
              <div style={{ fontSize: 'var(--font-caption)', color: 'var(--text-primary)' }}>
                View 12 stages from notification to result
              </div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                onClose();
                onOpenProcessGuide();
              }}
            >
              Open 12 Stages
            </Button>
          </div>
        )}

        <Button variant="primary" fullWidth size="md" onClick={onClose}>
          Close Beginner Guide
        </Button>
      </div>
    </div>
  );
};
