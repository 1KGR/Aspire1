import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DIAGNOSTIC_QUESTIONS } from '../../data/mockData';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ArrowRight, ArrowLeft, CheckCircle2, XCircle, Sparkles, Award } from 'lucide-react';

export const InitialAssessmentScreen: React.FC = () => {
  const {
    learningLanguage,
    uiLanguage,
    assessmentAnswers,
    recordAssessmentAnswer,
    assessmentSubmitted,
    submitAssessment,
    nextScreen,
    prevScreen
  } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const currentQ = DIAGNOSTIC_QUESTIONS[activeQuestionIndex];
  const selectedOption = assessmentAnswers[currentQ.id];
  const isAnswered = selectedOption !== undefined;

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    recordAssessmentAnswer(currentQ.id, idx);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    setShowExplanation(false);
    if (activeQuestionIndex < DIAGNOSTIC_QUESTIONS.length - 1) {
      setActiveQuestionIndex(i => i + 1);
    } else {
      submitAssessment();
    }
  };

  const score = DIAGNOSTIC_QUESTIONS.reduce((acc, q) => {
    return acc + (assessmentAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const PROVENANCE_MAP: Record<string, string> = {
    diag_1: 'Official TNPSC Group II Prelims 2022',
    diag_2: 'Official TNPSC Group II • Unit 8 (History)',
    diag_3: 'Official TNPSC Group IV Aptitude',
  };

  return (
    <div className="screen-content">
      {/* Top Navigation */}
      <div className="screen-header">
        <button
          onClick={prevScreen}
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
          aria-label="Previous step"
        >
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: 'var(--font-caption)', color: 'var(--text-muted)', fontWeight: 600 }} aria-label="Step 10 of 12" data-step="Step 10 of 12">
          {isTamil
            ? `பகுதி 3 · தொடக்க மதிப்பீடு • வினா ${activeQuestionIndex + 1} / ${DIAGNOSTIC_QUESTIONS.length}`
            : `PHASE 3 · DIAGNOSTIC & LAUNCH • Question ${activeQuestionIndex + 1} of ${DIAGNOSTIC_QUESTIONS.length}`}
        </span>
        <button
          onClick={nextScreen}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            fontSize: 'var(--font-caption)',
            cursor: 'pointer',
            padding: '8px',
            minHeight: '44px'
          }}
        >
          Skip
        </button>
      </div>

      {!assessmentSubmitted ? (
        <>
          {/* Header */}
          <div style={{ marginBottom: 'var(--space-md)' }}>
            {/* Rationale Banner */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                background: 'rgba(214, 168, 79, 0.08)',
                border: '1px solid var(--accent-gold-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '10px 14px',
                textAlign: 'left',
                marginBottom: '12px',
              }}
            >
              <Sparkles size={16} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                <strong style={{ color: 'var(--accent-gold)' }}>Why is Aspire1 asking me this?</strong>{' '}
                This quick 3-question diagnostic identifies your baseline subject retention so your Day 1 plan focuses on high-yield gaps.
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Badge variant="gold" size="sm">
                {learningLanguage === 'ta' ? currentQ.subjectTa : currentQ.subject}
              </Badge>
              <span style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)' }}>
                {PROVENANCE_MAP[currentQ.id] || 'Verified TNPSC Benchmark'}
              </span>
            </div>
            <h2
              style={{
                fontSize: 'var(--font-title-md)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                letterSpacing: '-0.01em'
              }}
              className={learningLanguage === 'ta' ? 'font-tamil' : ''}
            >
              {learningLanguage === 'ta' ? currentQ.questionTa : currentQ.questionEn}
            </h2>
          </div>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', marginBottom: 'var(--space-md)' }}>
            {(learningLanguage === 'ta' ? currentQ.optionsTa : currentQ.optionsEn).map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;

              let border = '1px solid var(--border-subtle)';
              let bg = 'var(--bg-elevated)';

              if (isAnswered) {
                if (isCorrect) {
                  border = '1px solid rgba(85, 194, 124, 0.6)';
                  bg = 'rgba(62, 136, 91, 0.14)';
                } else if (isSelected && !isCorrect) {
                  border = '1px solid rgba(181, 43, 50, 0.6)';
                  bg = 'rgba(181, 43, 50, 0.14)';
                }
              } else if (isSelected) {
                border = '1px solid var(--accent-gold)';
              }

              return (
                <div
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 'var(--radius-sm)',
                    background: bg,
                    border,
                    cursor: isAnswered ? 'default' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    minHeight: '52px',
                    transition: 'all var(--transition-fast)'
                  }}
                  className={learningLanguage === 'ta' ? 'font-tamil' : ''}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        background: 'var(--bg-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 'var(--font-micro)',
                        fontWeight: 700,
                        color: isSelected ? 'var(--accent-gold-bright)' : 'var(--text-secondary)',
                        flexShrink: 0
                      }}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span style={{ fontSize: 'var(--font-body)', color: 'var(--text-primary)' }}>
                      {opt}
                    </span>
                  </div>

                  {isAnswered && isCorrect && <CheckCircle2 size={18} color="#55C27C" style={{ flexShrink: 0 }} />}
                  {isAnswered && isSelected && !isCorrect && <XCircle size={18} color="var(--accent-crimson-soft)" style={{ flexShrink: 0 }} />}
                </div>
              );
            })}
          </div>

          {/* Explanation Box */}
          {showExplanation && (
            <div
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-md)',
                marginBottom: 'var(--space-md)',
                animation: 'fadeIn 0.2s ease-out'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <Sparkles size={16} color="var(--accent-gold)" />
                <span style={{ fontSize: 'var(--font-micro)', fontWeight: 700, color: 'var(--accent-gold-bright)', textTransform: 'uppercase' }}>
                  Aspire1 Concept Explainer
                </span>
              </div>
              <p
                style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.65 }}
                className={learningLanguage === 'ta' ? 'font-tamil' : ''}
              >
                {learningLanguage === 'ta' ? currentQ.explanationTa : currentQ.explanationEn}
              </p>
            </div>
          )}

          {/* Footer Action */}
          <div style={{ marginTop: 'auto', paddingTop: 'var(--space-md)' }}>
            <Button
              variant="primary"
              fullWidth
              size="lg"
              disabled={!isAnswered}
              onClick={handleNextQuestion}
              rightIcon={<ArrowRight size={18} />}
            >
              {activeQuestionIndex < DIAGNOSTIC_QUESTIONS.length - 1
                ? 'Next Question'
                : 'Calculate Benchmark & Finish'}
            </Button>
          </div>
        </>
      ) : (
        /* Benchmark Summary Screen */
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
          <div
            style={{
              width: '68px',
              height: '68px',
              borderRadius: '50%',
              background: 'var(--accent-gold-subtle)',
              border: '1px solid var(--accent-gold-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-gold)',
              marginBottom: 'var(--space-md)'
            }}
          >
            <Award size={34} color="var(--accent-gold)" />
          </div>

          <Badge variant="gold" size="md">
            Initial Baseline
          </Badge>

          <h2 style={{ fontSize: 'var(--font-title-lg)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px', marginBottom: '4px' }}>
            Initial Baseline Established
          </h2>
          <p style={{ fontSize: 'var(--font-body)', color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '340px', lineHeight: 1.5, marginBottom: 'var(--space-lg)' }}>
            Score: <strong style={{ color: 'var(--accent-gold-bright)' }}>{score} of 3 Correct</strong>.
            This short diagnostic establishes your starting baseline, calibrating question pacing for your first daily plan.
          </p>

          <Card variant="secondary" padding="md" style={{ width: '100%', marginBottom: 'var(--space-xl)' }}>
            <div style={{ fontSize: 'var(--font-caption)', color: 'var(--text-primary)', fontWeight: 650, marginBottom: '6px' }}>
              Adaptive Recommendations Applied:
            </div>
            <ul style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', paddingLeft: '18px', lineHeight: 1.6 }}>
              <li>Indian Polity Unit 5 prioritized in Today's Focus</li>
              <li>Tamil Nadu Social Justice movement queued for Day 2</li>
              <li>Article 32 writs added to spaced revision notebook</li>
            </ul>
          </Card>

          <Button
            variant="primary"
            fullWidth
            size="lg"
            onClick={nextScreen}
            rightIcon={<ArrowRight size={18} />}
          >
            Enter Home Dashboard
          </Button>
        </div>
      )}
    </div>
  );
};
