import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  FileText,
  Award,
  CheckCircle2,
  Clock,
  Sparkles,
  BookOpen,
  HelpCircle,
  Printer,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  Send,
  RotateCcw,
  Maximize2,
  Play,
  Pause,
  X,
  Target,
  Layers,
  FileCheck,
} from 'lucide-react';
import {
  TNPSC_MAINS_QUESTIONS,
  MainsQuestion,
  MainsEvaluationResult,
  evaluateMainsAnswer,
} from '../../data/mainsEvaluationData';

interface MainsAnswerStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const MainsAnswerStudioModal: React.FC<MainsAnswerStudioModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(
    TNPSC_MAINS_QUESTIONS[0].id
  );
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [evaluationResult, setEvaluationResult] = useState<MainsEvaluationResult | null>(null);
  const [activeTab, setActiveTab] = useState<'editor' | 'modelAnswer' | 'blueprint'>('editor');
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isPrintMode, setIsPrintMode] = useState<boolean>(false);
  const [evaluationNotice, setEvaluationNotice] = useState<string | null>(null);

  const selectedQuestion: MainsQuestion = useMemo(() => {
    return (
      TNPSC_MAINS_QUESTIONS.find((q) => q.id === selectedQuestionId) ||
      TNPSC_MAINS_QUESTIONS[0]
    );
  }, [selectedQuestionId]);

  // Reset timer on question switch
  useEffect(() => {
    setTimerSeconds(selectedQuestion.timeLimitMinutes * 60);
    setIsTimerRunning(false);
    setEvaluationResult(null);
  }, [selectedQuestionId, selectedQuestion.timeLimitMinutes]);

  // Timer countdown
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  if (!isOpen && !asPage) return null;

  const wordCount = userAnswer.trim()
    ? userAnswer.trim().split(/\s+/).filter(Boolean).length
    : 0;

  const wordPercentage = Math.min(
    100,
    Math.round((wordCount / selectedQuestion.wordLimit) * 100)
  );

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRunEvaluation = () => {
    if (!userAnswer.trim()) {
      setEvaluationNotice('Please write, dictate template, or load a sample answer before submitting for evaluation.');
      return;
    }
    setEvaluationNotice(null);
    const result = evaluateMainsAnswer(userAnswer, selectedQuestion);
    setEvaluationResult(result);
  };

  const handleLoadSample = () => {
    setUserAnswer(selectedQuestion.sampleAspirantAnswer);
    setEvaluationResult(null);
  };

  const handleInsertTemplate = () => {
    const template = `[Introduction]
Define core term / historical context / relevant constitutional article...

1. Key Policy Dimensions & Provisions:
• Point 1: 
• Point 2: 

2. Tamil Nadu Specific Governance & Empirical Evidence:
• Act / Scheme / Commission: 
• Measurable outcome / Statistic: 

3. Schematic Flowchart Representation:
[Demand / Problem] ──► [Govt Intervention] ──► [Socio-Economic Impact]

[Administrative Conclusion & Way Forward]
Forward-looking, balanced civil services perspective...`;

    if (userAnswer.trim()) {
      if (confirm('Replace your current text with the standard descriptive answer template?')) {
        setUserAnswer(template);
      }
    } else {
      setUserAnswer(template);
    }
  };

  return (
    <div
      style={asPage ? {
        width: '100%',
        maxWidth: '1360px',
        margin: '0 auto',
        padding: '16px 16px 100px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      } : {
        position: 'fixed',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 99999,
        backgroundColor: 'rgba(3, 7, 18, 0.95)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
    >
      <div
        className={asPage ? '' : 'codedex-card-raised'}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: asPage ? '100%' : '1320px',
          maxHeight: asPage ? 'none' : '95vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          display: 'flex',
          flexDirection: 'column',
          background: asPage ? 'transparent' : 'linear-gradient(180deg, #090F1E 0%, #040813 100%)',
          border: asPage ? 'none' : '3px solid #000000',
          borderRadius: asPage ? '0px' : '20px',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          overflow: asPage ? 'visible' : 'hidden',
          color: '#F1F5F9',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        }}
      >
        {/* HEADER BAR */}
        <div
          style={{
            padding: '16px 24px',
            borderBottom: '3px solid #000000',
            background: 'linear-gradient(90deg, rgba(8, 14, 28, 0.98) 0%, rgba(13, 24, 46, 0.95) 100%)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: '#10B981',
                border: '2px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '3px 3px 0px #000000',
                color: '#000000',
                flexShrink: 0,
              }}
            >
              <FileText style={{ width: '22px', height: '22px', strokeWidth: 2.5 }} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    backgroundColor: '#10B981',
                    color: '#000000',
                    fontWeight: 900,
                    border: '1.5px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  TNPSC MAINS DESCRIPTIVE
                </span>
                <span style={{ fontSize: '12px', color: '#94A3B8', fontWeight: 600 }}>
                  Group 1 & 2 Evaluator Lab
                </span>
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: '19px',
                  fontWeight: 900,
                  letterSpacing: '-0.3px',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                முதன்மைத் தேர்வு விடைத்தாள் கூடம்
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 500,
                    color: '#94A3B8',
                    borderLeft: '1px solid rgba(255, 255, 255, 0.15)',
                    paddingLeft: '10px',
                  }}
                >
                  Examiner Marking Rubric & Topper Benchmark
                </span>
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Timer Badge */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: '10px',
                backgroundColor: '#0F172A',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                fontSize: '13px',
                fontFamily: 'monospace',
              }}
            >
              <Clock style={{ width: '16px', height: '16px', color: '#FFC759' }} />
              <span
                style={{
                  fontWeight: 900,
                  color: timerSeconds < 120 ? '#F43F5E' : '#E2E8F0',
                }}
              >
                {formatTimer(timerSeconds)}
              </span>
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '4px',
                  borderRadius: '6px',
                  color: '#CBD5E1',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
                title={isTimerRunning ? 'Pause Timer' : 'Start Timer'}
              >
                {isTimerRunning ? (
                  <Pause style={{ width: '14px', height: '14px' }} />
                ) : (
                  <Play style={{ width: '14px', height: '14px', fill: '#CBD5E1' }} />
                )}
              </button>
            </div>

            {/* Print Official Ruled Answer Sheet Button */}
            <button
              onClick={() => setIsPrintMode(!isPrintMode)}
              className="codedex-btn codedex-btn-dark"
              style={{
                padding: '8px 14px',
                borderRadius: '10px',
                color: '#E2E8F0',
                fontSize: '12px',
                fontWeight: 800,
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
              }}
              title="Print official ruled answer paper"
            >
              <Printer style={{ width: '14px', height: '14px', color: '#60A5FA' }} />
              <span>Ruled Sheet</span>
            </button>

            {asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-gold font-headline"
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  fontSize: '11px',
                  fontWeight: 900,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <span>←</span>
                <span>முகப்புக்கு திரும்பு</span>
              </button>
            )}

            {/* Close Button */}
            {!asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-dark"
                style={{
                  padding: '8px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  color: '#94A3B8',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                aria-label="Close"
              >
                <X style={{ width: '18px', height: '18px' }} />
              </button>
            )}
          </div>
        </div>

        {/* QUESTION SELECTOR STRIP */}
        <div
          style={{
            padding: '10px 24px',
            background: 'rgba(6, 11, 22, 0.95)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            overflowX: 'auto',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: '11px',
              color: '#94A3B8',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.8px',
              flexShrink: 0,
              marginRight: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <Target style={{ width: '14px', height: '14px', color: '#34D399' }} /> Syllabus Question:
          </span>
          {TNPSC_MAINS_QUESTIONS.map((q, idx) => {
            const isSelected = q.id === selectedQuestionId;
            return (
              <button
                key={q.id}
                onClick={() => setSelectedQuestionId(q.id)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '10px',
                  fontSize: '12px',
                  fontWeight: isSelected ? 700 : 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flexShrink: 0,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: isSelected
                    ? 'linear-gradient(135deg, #059669 0%, #047857 100%)'
                    : 'rgba(15, 23, 42, 0.75)',
                  color: isSelected ? '#FFFFFF' : '#CBD5E1',
                  border: isSelected
                    ? '1px solid rgba(52, 211, 153, 0.5)'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                  boxShadow: isSelected ? '0 4px 12px rgba(16, 185, 129, 0.3)' : 'none',
                }}
              >
                <span style={{ fontWeight: 800 }}>Q{idx + 1}</span>
                <span
                  style={{
                    fontSize: '11px',
                    opacity: 0.9,
                    maxWidth: '180px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {q.topic}
                </span>
                <span
                  style={{
                    padding: '1px 6px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    fontWeight: 800,
                    background: q.marks === 15 ? 'rgba(245, 158, 11, 0.25)' : 'rgba(59, 130, 246, 0.25)',
                    color: q.marks === 15 ? '#FCD34D' : '#93C5FD',
                    border: q.marks === 15 ? '1px solid rgba(245, 158, 11, 0.4)' : '1px solid rgba(59, 130, 246, 0.4)',
                  }}
                >
                  {q.marks}M
                </span>
              </button>
            );
          })}
        </div>

        {/* MAIN BODY: 2-COLUMN WORKSPACE */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px 24px',
            display: 'grid',
            gridTemplateColumns: 'minmax(340px, 440px) 1fr',
            gap: '20px',
          }}
        >
          {/* LEFT COLUMN: QUESTION CONTEXT, BLUEPRINT, MODEL ANSWER */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* QUESTION CARD */}
            <div
              style={{
                padding: '18px',
                borderRadius: '16px',
                background: 'linear-gradient(145deg, rgba(13, 23, 42, 0.9) 0%, rgba(7, 14, 28, 0.95) 100%)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  marginBottom: '10px',
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#34D399',
                    textTransform: 'uppercase',
                    letterSpacing: '0.8px',
                  }}
                >
                  {selectedQuestion.paper}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px' }}>
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '6px',
                      background: 'rgba(30, 41, 59, 0.8)',
                      color: '#CBD5E1',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      fontWeight: 600,
                    }}
                  >
                    {selectedQuestion.wordLimit} Words
                  </span>
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '6px',
                      background: 'rgba(245, 158, 11, 0.15)',
                      color: '#FCD34D',
                      border: '1px solid rgba(245, 158, 11, 0.35)',
                      fontWeight: 800,
                    }}
                  >
                    {selectedQuestion.marks} Marks
                  </span>
                </div>
              </div>

              {/* English Question */}
              <p
                style={{
                  margin: '0 0 10px 0',
                  fontSize: '14.5px',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  lineHeight: 1.6,
                }}
              >
                {selectedQuestion.questionEnglish}
              </p>

              {/* Tamil Question */}
              <p
                style={{
                  margin: 0,
                  fontSize: '13.5px',
                  fontWeight: 500,
                  color: '#FDE68A',
                  lineHeight: 1.6,
                  borderTop: '1px dashed rgba(245, 158, 11, 0.25)',
                  paddingTop: '10px',
                }}
              >
                {selectedQuestion.questionTamil}
              </p>

              {/* High-Yield Keywords Tag Cloud */}
              <div
                style={{
                  marginTop: '14px',
                  paddingTop: '12px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <span
                  style={{
                    fontSize: '10px',
                    textTransform: 'uppercase',
                    fontWeight: 700,
                    color: '#94A3B8',
                    letterSpacing: '0.8px',
                    display: 'block',
                    marginBottom: '6px',
                  }}
                >
                  Examiner Priority Keywords:
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {selectedQuestion.highYieldKeywords.map((kw, i) => (
                    <span
                      key={i}
                      style={{
                        padding: '2px 8px',
                        borderRadius: '999px',
                        fontSize: '11px',
                        fontWeight: 500,
                        background: 'rgba(15, 23, 42, 0.9)',
                        color: '#A7F3D0',
                        border: '1px solid rgba(16, 185, 129, 0.25)',
                      }}
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* TAB SELECTOR: Blueprint vs Model Answer */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                background: 'rgba(11, 19, 35, 0.8)',
                borderRadius: '14px 14px 0 0',
                padding: '0 8px',
                flexShrink: 0,
              }}
            >
              <button
                onClick={() => setActiveTab('editor')}
                style={{
                  padding: '10px 16px',
                  fontSize: '12px',
                  fontWeight: activeTab === 'editor' ? 700 : 500,
                  border: 'none',
                  borderBottom: activeTab === 'editor' ? '2px solid #34D399' : '2px solid transparent',
                  background: 'none',
                  color: activeTab === 'editor' ? '#34D399' : '#94A3B8',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s',
                }}
              >
                <Layers style={{ width: '14px', height: '14px' }} />
                Examiner Blueprint
              </button>
              <button
                onClick={() => setActiveTab('modelAnswer')}
                style={{
                  padding: '10px 16px',
                  fontSize: '12px',
                  fontWeight: activeTab === 'modelAnswer' ? 700 : 500,
                  border: 'none',
                  borderBottom: activeTab === 'modelAnswer' ? '2px solid #F59E0B' : '2px solid transparent',
                  background: 'none',
                  color: activeTab === 'modelAnswer' ? '#F59E0B' : '#94A3B8',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s',
                }}
              >
                <Sparkles style={{ width: '14px', height: '14px' }} />
                Topper Model Answer (முன்மாதிரி)
              </button>
            </div>

            {/* TAB CONTENT: Blueprint */}
            {activeTab === 'editor' && (
              <div
                style={{
                  padding: '16px',
                  borderRadius: '0 0 14px 14px',
                  background: 'rgba(11, 19, 35, 0.65)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderTop: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  fontSize: '12px',
                  lineHeight: 1.6,
                }}
              >
                <div>
                  <h4
                    style={{
                      margin: '0 0 6px 0',
                      fontWeight: 700,
                      color: '#6EE7B7',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                    }}
                  >
                    <CheckCircle2 style={{ width: '14px', height: '14px' }} /> Recommended Introduction:
                  </h4>
                  <p
                    style={{
                      margin: 0,
                      color: '#E2E8F0',
                      background: 'rgba(6, 11, 24, 0.75)',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                    }}
                  >
                    {selectedQuestion.blueprint.introHint}
                  </p>
                </div>

                <div>
                  <h4
                    style={{
                      margin: '0 0 6px 0',
                      fontWeight: 700,
                      color: '#FCD34D',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                    }}
                  >
                    <BookOpen style={{ width: '14px', height: '14px' }} /> Core Analytical Dimensions:
                  </h4>
                  <ul style={{ margin: 0, paddingLeft: '18px', color: '#CBD5E1', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {selectedQuestion.blueprint.bodyDimensions.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4
                    style={{
                      margin: '0 0 6px 0',
                      fontWeight: 700,
                      color: '#5EEAD4',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                    }}
                  >
                    <TrendingUp style={{ width: '14px', height: '14px' }} /> Tamil Nadu State Administration Linkage:
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {selectedQuestion.blueprint.tamilNaduSpecificFocus.map((f, i) => (
                      <span
                        key={i}
                        style={{
                          padding: '3px 8px',
                          borderRadius: '6px',
                          background: 'rgba(20, 184, 166, 0.15)',
                          color: '#5EEAD4',
                          border: '1px solid rgba(20, 184, 166, 0.3)',
                          fontSize: '11px',
                          fontWeight: 500,
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4
                    style={{
                      margin: '0 0 6px 0',
                      fontWeight: 700,
                      color: '#93C5FD',
                      fontSize: '12px',
                    }}
                  >
                    📐 Diagram / Flowchart Recommendation:
                  </h4>
                  <p
                    style={{
                      margin: 0,
                      color: '#94A3B8',
                      fontStyle: 'italic',
                      background: 'rgba(6, 11, 24, 0.75)',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                    }}
                  >
                    {selectedQuestion.blueprint.diagramRecommendation}
                  </p>
                </div>

                <div>
                  <h4
                    style={{
                      margin: '0 0 6px 0',
                      fontWeight: 700,
                      color: '#C084FC',
                      fontSize: '12px',
                    }}
                  >
                    🎯 Administrative Conclusion:
                  </h4>
                  <p
                    style={{
                      margin: 0,
                      color: '#CBD5E1',
                      background: 'rgba(6, 11, 24, 0.75)',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                    }}
                  >
                    {selectedQuestion.blueprint.conclusionHint}
                  </p>
                </div>

                {/* Load Sample Button */}
                <div
                  style={{
                    paddingTop: '10px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: '11px', color: '#94A3B8' }}>Want to test evaluation?</span>
                  <button
                    onClick={handleLoadSample}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '8px',
                      background: 'rgba(16, 185, 129, 0.2)',
                      color: '#6EE7B7',
                      border: '1px solid rgba(16, 185, 129, 0.4)',
                      fontSize: '12px',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    <FileCheck style={{ width: '14px', height: '14px' }} />
                    Load Sample Answer
                  </button>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Model Answer */}
            {activeTab === 'modelAnswer' && (
              <div
                style={{
                  padding: '16px',
                  borderRadius: '0 0 14px 14px',
                  background: 'rgba(11, 19, 35, 0.65)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderTop: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  fontSize: '12px',
                  lineHeight: 1.6,
                  maxHeight: '520px',
                  overflowY: 'auto',
                }}
              >
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    background: 'rgba(245, 158, 11, 0.12)',
                    border: '1px solid rgba(245, 158, 11, 0.3)',
                  }}
                >
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.8px',
                      color: '#FCD34D',
                      display: 'block',
                      marginBottom: '4px',
                    }}
                  >
                    முன்னுரை (Introduction):
                  </span>
                  <p style={{ margin: 0, color: '#F1F5F9' }}>
                    {selectedQuestion.modelAnswer.introduction}
                  </p>
                </div>

                {selectedQuestion.modelAnswer.bodySections.map((sec, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '12px',
                      borderRadius: '10px',
                      background: 'rgba(6, 11, 24, 0.85)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <h5
                      style={{
                        margin: '0 0 4px 0',
                        fontWeight: 700,
                        color: '#34D399',
                        fontSize: '12px',
                      }}
                    >
                      {sec.heading}
                      <span
                        style={{
                          display: 'block',
                          fontSize: '11px',
                          color: '#FDE68A',
                          fontWeight: 500,
                          marginTop: '2px',
                        }}
                      >
                        {sec.headingTamil}
                      </span>
                    </h5>
                    <ul
                      style={{
                        margin: '8px 0 0 0',
                        paddingLeft: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        color: '#CBD5E1',
                        fontSize: '11.5px',
                      }}
                    >
                      {sec.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    background: 'rgba(30, 58, 138, 0.35)',
                    border: '1px solid rgba(59, 130, 246, 0.35)',
                    fontFamily: 'monospace',
                    fontSize: '11px',
                    color: '#93C5FD',
                  }}
                >
                  <span
                    style={{
                      fontSize: '10px',
                      textTransform: 'uppercase',
                      fontWeight: 800,
                      color: '#60A5FA',
                      display: 'block',
                      marginBottom: '4px',
                    }}
                  >
                    Flowchart Architecture:
                  </span>
                  {selectedQuestion.modelAnswer.schematicDiagramDescription}
                </div>

                <div
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    background: 'rgba(6, 78, 59, 0.3)',
                    border: '1px solid rgba(16, 185, 129, 0.35)',
                  }}
                >
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.8px',
                      color: '#34D399',
                      display: 'block',
                      marginBottom: '4px',
                    }}
                  >
                    முடிவுரை (Conclusion):
                  </span>
                  <p style={{ margin: 0, color: '#F1F5F9' }}>
                    {selectedQuestion.modelAnswer.conclusion}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: ANSWER COMPOSER & EVALUATION DASHBOARD */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* COMPOSER TOOLBAR */}
            <div
              style={{
                padding: '12px 16px',
                borderRadius: '14px',
                background: 'linear-gradient(90deg, rgba(13, 23, 42, 0.9) 0%, rgba(7, 14, 28, 0.95) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={handleInsertTemplate}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '8px',
                    background: 'rgba(30, 41, 59, 0.8)',
                    color: '#E2E8F0',
                    fontSize: '12px',
                    fontWeight: 600,
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  title="Insert structured template format"
                >
                  <Sparkles style={{ width: '13px', height: '13px', color: '#F59E0B' }} />
                  Insert Template
                </button>
                <button
                  onClick={() => setUserAnswer('')}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '8px',
                    background: 'rgba(30, 41, 59, 0.5)',
                    color: '#94A3B8',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  title="Clear text"
                >
                  <RotateCcw style={{ width: '13px', height: '13px' }} />
                </button>
              </div>

              {/* Word Count Indicator & Run CTA */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
                  <span style={{ color: '#94A3B8', fontFamily: 'monospace' }}>
                    Words: <strong style={{ color: '#FFFFFF' }}>{wordCount}</strong> /{' '}
                    {selectedQuestion.wordLimit}
                  </span>
                  <div
                    style={{
                      width: '100px',
                      height: '8px',
                      borderRadius: '999px',
                      background: 'rgba(30, 41, 59, 0.8)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        transition: 'all 0.3s ease',
                        width: `${wordPercentage}%`,
                        background:
                          wordCount < selectedQuestion.wordLimit * 0.7
                            ? '#F59E0B'
                            : wordCount > selectedQuestion.wordLimit * 1.3
                            ? '#F43F5E'
                            : '#10B981',
                      }}
                    />
                  </div>
                </div>

                {/* Run Evaluation CTA */}
                <button
                  onClick={handleRunEvaluation}
                  style={{
                    padding: '8px 18px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                    color: '#022C22',
                    fontWeight: 800,
                    fontSize: '12px',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  <Send style={{ width: '14px', height: '14px' }} />
                  Evaluate Answer
                </button>
              </div>
            </div>

            {/* TEXTAREA EDITOR */}
            {evaluationNotice && (
              <div
                role="status"
                style={{
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: '#2E1118',
                  border: '2px solid #000000',
                  borderLeft: '4px solid #FF5757',
                  color: '#FECDD3',
                  fontSize: '12px',
                  fontWeight: 700,
                }}
              >
                {evaluationNotice}
              </div>
            )}
            <div
              style={{
                position: 'relative',
                flex: 1,
                minHeight: '340px',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '16px',
                background: '#040813',
                border: '1.5px solid rgba(16, 185, 129, 0.35)',
                overflow: 'hidden',
                boxShadow: 'inset 0 4px 20px rgba(0, 0, 0, 0.6)',
              }}
            >
              <textarea
                value={userAnswer}
                onChange={(e) => {
                  setUserAnswer(e.target.value);
                  if (evaluationNotice) setEvaluationNotice(null);
                }}
                placeholder="Type or paste your descriptive TNPSC Mains answer here... (Use headings, bullet points, and schematic notations like '──►' to secure maximum marks)"
                style={{
                  width: '100%',
                  flex: 1,
                  padding: '18px',
                  background: 'transparent',
                  color: '#F8FAFC',
                  fontSize: '13.5px',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  lineHeight: '32px',
                  resize: 'none',
                  border: 'none',
                  outline: 'none',
                  boxSizing: 'border-box',
                  backgroundImage:
                    'repeating-linear-gradient(transparent, transparent 31px, rgba(51, 65, 85, 0.35) 32px)',
                }}
              />
            </div>

            {/* EVALUATION RESULTS CARD */}
            {evaluationResult && (
              <div
                style={{
                  padding: '20px',
                  borderRadius: '16px',
                  background: 'linear-gradient(145deg, rgba(9, 16, 30, 0.95) 0%, rgba(4, 8, 18, 0.98) 100%)',
                  border: '1.5px solid rgba(16, 185, 129, 0.5)',
                  boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6), 0 0 25px rgba(16, 185, 129, 0.15)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    paddingBottom: '14px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        background: 'rgba(16, 185, 129, 0.2)',
                        border: '1px solid rgba(16, 185, 129, 0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#34D399',
                        flexShrink: 0,
                      }}
                    >
                      <Award style={{ width: '28px', height: '28px' }} />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '26px', fontWeight: 900, color: '#FFFFFF', fontFamily: 'monospace' }}>
                          {evaluationResult.score}
                        </span>
                        <span style={{ fontSize: '12px', color: '#94A3B8', fontFamily: 'monospace' }}>
                          / {evaluationResult.maxMarks} Marks ({evaluationResult.percentage}%)
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: '999px',
                          background: evaluationResult.gradeBand.includes('Topper')
                            ? 'rgba(245, 158, 11, 0.2)'
                            : evaluationResult.gradeBand.includes('Interview')
                            ? 'rgba(16, 185, 129, 0.2)'
                            : 'rgba(244, 63, 94, 0.2)',
                          color: evaluationResult.gradeBand.includes('Topper')
                            ? '#FCD34D'
                            : evaluationResult.gradeBand.includes('Interview')
                            ? '#6EE7B7'
                            : '#FDA4AF',
                          border: evaluationResult.gradeBand.includes('Topper')
                            ? '1px solid rgba(245, 158, 11, 0.4)'
                            : evaluationResult.gradeBand.includes('Interview')
                            ? '1px solid rgba(16, 185, 129, 0.4)'
                            : '1px solid rgba(244, 63, 94, 0.4)',
                        }}
                      >
                        {evaluationResult.gradeBand}
                      </span>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right', fontSize: '12px' }}>
                    <span style={{ color: '#94A3B8' }}>Word Count Status:</span>
                    <div
                      style={{
                        fontWeight: 700,
                        color: evaluationResult.wordLimitStatus === 'Optimal' ? '#34D399' : '#F59E0B',
                      }}
                    >
                      {evaluationResult.wordLimitStatus} ({evaluationResult.wordCount} words)
                    </div>
                  </div>
                </div>

                {/* Rubric Breakdown Grid */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <h4
                    style={{
                      margin: 0,
                      fontSize: '11px',
                      fontWeight: 800,
                      color: '#CBD5E1',
                      textTransform: 'uppercase',
                      letterSpacing: '0.8px',
                    }}
                  >
                    Official Rubric Criteria Assessment:
                  </h4>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                      gap: '8px',
                      fontSize: '12px',
                    }}
                  >
                    {evaluationResult.rubricBreakdown.map((item, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '10px 12px',
                          borderRadius: '10px',
                          background: 'rgba(6, 11, 24, 0.85)',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          gap: '4px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 600 }}>
                          <span style={{ color: '#E2E8F0' }}>{item.criterionName}</span>
                          <span style={{ color: '#34D399', fontFamily: 'monospace', fontWeight: 700 }}>
                            {item.awardedScore} / {item.maxScore}
                          </span>
                        </div>
                        <p style={{ margin: 0, fontSize: '11px', color: '#94A3B8' }}>{item.remarks}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Structure Flags */}
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    background: 'rgba(6, 11, 24, 0.75)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#E2E8F0',
                      display: 'block',
                      marginBottom: '8px',
                    }}
                  >
                    Descriptive Structure Validation:
                  </span>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                      gap: '8px',
                      fontSize: '11px',
                    }}
                  >
                    <div
                      style={{
                        padding: '6px 8px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: evaluationResult.structureCheck.hasIntroduction ? '#34D399' : '#F43F5E',
                        background: evaluationResult.structureCheck.hasIntroduction
                          ? 'rgba(16, 185, 129, 0.12)'
                          : 'rgba(244, 63, 94, 0.12)',
                        border: evaluationResult.structureCheck.hasIntroduction
                          ? '1px solid rgba(16, 185, 129, 0.3)'
                          : '1px solid rgba(244, 63, 94, 0.3)',
                      }}
                    >
                      <CheckCircle2 style={{ width: '14px', height: '14px' }} /> Introduction
                    </div>
                    <div
                      style={{
                        padding: '6px 8px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: evaluationResult.structureCheck.hasSubheadings ? '#34D399' : '#F43F5E',
                        background: evaluationResult.structureCheck.hasSubheadings
                          ? 'rgba(16, 185, 129, 0.12)'
                          : 'rgba(244, 63, 94, 0.12)',
                        border: evaluationResult.structureCheck.hasSubheadings
                          ? '1px solid rgba(16, 185, 129, 0.3)'
                          : '1px solid rgba(244, 63, 94, 0.3)',
                      }}
                    >
                      <CheckCircle2 style={{ width: '14px', height: '14px' }} /> Sub-headings
                    </div>
                    <div
                      style={{
                        padding: '6px 8px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: evaluationResult.structureCheck.hasSchematicOrBox ? '#34D399' : '#F59E0B',
                        background: evaluationResult.structureCheck.hasSchematicOrBox
                          ? 'rgba(16, 185, 129, 0.12)'
                          : 'rgba(245, 158, 11, 0.12)',
                        border: evaluationResult.structureCheck.hasSchematicOrBox
                          ? '1px solid rgba(16, 185, 129, 0.3)'
                          : '1px solid rgba(245, 158, 11, 0.3)',
                      }}
                    >
                      <CheckCircle2 style={{ width: '14px', height: '14px' }} /> Flowchart/Diagram
                    </div>
                    <div
                      style={{
                        padding: '6px 8px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: evaluationResult.structureCheck.hasTamilNaduReferences ? '#34D399' : '#F43F5E',
                        background: evaluationResult.structureCheck.hasTamilNaduReferences
                          ? 'rgba(16, 185, 129, 0.12)'
                          : 'rgba(244, 63, 94, 0.12)',
                        border: evaluationResult.structureCheck.hasTamilNaduReferences
                          ? '1px solid rgba(16, 185, 129, 0.3)'
                          : '1px solid rgba(244, 63, 94, 0.3)',
                      }}
                    >
                      <CheckCircle2 style={{ width: '14px', height: '14px' }} /> TN Context
                    </div>
                    <div
                      style={{
                        padding: '6px 8px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: evaluationResult.structureCheck.hasConclusion ? '#34D399' : '#F43F5E',
                        background: evaluationResult.structureCheck.hasConclusion
                          ? 'rgba(16, 185, 129, 0.12)'
                          : 'rgba(244, 63, 94, 0.12)',
                        border: evaluationResult.structureCheck.hasConclusion
                          ? '1px solid rgba(16, 185, 129, 0.3)'
                          : '1px solid rgba(244, 63, 94, 0.3)',
                      }}
                    >
                      <CheckCircle2 style={{ width: '14px', height: '14px' }} /> Conclusion
                    </div>
                  </div>
                </div>

                {/* Examiner Notes */}
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: 'rgba(245, 158, 11, 0.12)',
                    border: '1px solid rgba(245, 158, 11, 0.3)',
                    fontSize: '12px',
                  }}
                >
                  <h5
                    style={{
                      margin: '0 0 6px 0',
                      fontWeight: 700,
                      color: '#FCD34D',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <Sparkles style={{ width: '14px', height: '14px' }} /> Senior Examiner Recommendations:
                  </h5>
                  <ul style={{ margin: 0, paddingLeft: '18px', color: '#CBD5E1', fontSize: '11px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    {evaluationResult.examinerNotes.map((note, i) => (
                      <li key={i}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* PRINTABLE OFFICIAL RULED ANSWER SHEET MODAL OVERLAY */}
        {isPrintMode && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 50,
              backgroundColor: '#020617',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
            }}
          >
            <div
              style={{
                maxWidth: '900px',
                margin: '0 auto',
                width: '100%',
                backgroundColor: '#FFFFFF',
                color: '#0F172A',
                padding: '36px',
                borderRadius: '8px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9)',
                display: 'flex',
                flexDirection: 'column',
                fontFamily: "var(--font-body, 'Inter', 'Noto Sans Tamil', system-ui, sans-serif)",
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '2px solid #0F172A',
                  paddingBottom: '12px',
                  marginBottom: '16px',
                }}
              >
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontWeight: 800,
                      fontSize: '18px',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      color: '#0F172A',
                    }}
                  >
                    TAMIL NADU PUBLIC SERVICE COMMISSION
                  </h3>
                  <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#334155', fontWeight: 600 }}>
                    MAIN WRITTEN EXAMINATION — OFFICIAL DESCRIPTIVE ANSWER BOOKLET
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    onClick={() => window.print()}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      background: '#2563EB',
                      color: '#FFFFFF',
                      fontSize: '12px',
                      fontWeight: 700,
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      cursor: 'pointer',
                    }}
                  >
                    <Printer style={{ width: '16px', height: '16px' }} /> Print Booklet
                  </button>
                  <button
                    onClick={() => setIsPrintMode(false)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      background: '#E2E8F0',
                      color: '#1E293B',
                      fontSize: '12px',
                      fontWeight: 700,
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Close Preview
                  </button>
                </div>
              </div>

              {/* Header Box */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  border: '1px solid #0F172A',
                  fontSize: '12px',
                  marginBottom: '20px',
                }}
              >
                <div style={{ padding: '8px', borderRight: '1px solid #0F172A' }}>
                  <span style={{ fontWeight: 800, display: 'block' }}>Paper:</span> {selectedQuestion.paper}
                </div>
                <div style={{ padding: '8px', borderRight: '1px solid #0F172A' }}>
                  <span style={{ fontWeight: 800, display: 'block' }}>Max Marks:</span> {selectedQuestion.marks} Marks
                </div>
                <div style={{ padding: '8px' }}>
                  <span style={{ fontWeight: 800, display: 'block' }}>Word Limit:</span> {selectedQuestion.wordLimit} Words
                </div>
              </div>

              {/* Question Statement */}
              <div
                style={{
                  padding: '12px',
                  background: '#F1F5F9',
                  border: '1px solid #CBD5E1',
                  fontSize: '13.5px',
                  fontWeight: 600,
                  marginBottom: '20px',
                }}
              >
                Q. {selectedQuestion.questionEnglish}
                <div style={{ fontSize: '12px', color: '#475569', marginTop: '4px', fontWeight: 400 }}>
                  {selectedQuestion.questionTamil}
                </div>
              </div>

              {/* Ruled Sheet Simulation with User Text */}
              <div
                style={{
                  width: '100%',
                  flex: 1,
                  minHeight: '480px',
                  border: '1px solid #94A3B8',
                  padding: '24px',
                  fontSize: '14px',
                  fontFamily: "var(--font-body, 'Inter', 'Noto Sans Tamil', system-ui, sans-serif)",
                  lineHeight: '32px',
                  whiteSpace: 'pre-wrap',
                  backgroundImage:
                    'repeating-linear-gradient(transparent, transparent 31px, #CBD5E1 32px)',
                }}
              >
                {userAnswer || 'Candidate handwriting will be rendered across official 28 ruled lines per page.'}
              </div>

              {/* Examiner Signature Footer */}
              <div
                style={{
                  marginTop: '24px',
                  paddingTop: '12px',
                  borderTop: '1px solid #94A3B8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  color: '#475569',
                }}
              >
                <span>Page 1 of 2</span>
                <span>Signature of the Invigilator: ___________________</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
