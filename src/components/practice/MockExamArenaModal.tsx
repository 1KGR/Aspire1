/**
 * ASPIRE1 — MOCK EXAM ARENA & FORENSIC DIAGNOSTIC MODAL (STAGE 20)
 * High-fidelity full-screen institutional simulation for TNPSC Prelims:
 * - Live Timed OMR Simulation with Option E ("விடை தெரியவில்லை") protection
 * - Post-Exam Forensic Diagnostic & Cognitive Mark Bleed Scorecard
 * - State Topper Pacing Curve comparison
 * - Personalized 30-Day Rank Booster Protocol with Samacheer Kalvi references
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { CANONICAL_STATE_GRAND_MOCK_TEST } from '../../data/canonicalStateMockData';
import { MockForensicsService } from '../../services/mockForensicsService';
import { MockForensicDiagnostic, ForensicQuestionAudit, ProtocolDailyTask } from '../../types/mockForensics';
import {
  X,
  Clock,
  Award,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  FileText,
  Printer,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Flag,
  BarChart3,
  Calendar,
  Share2,
  Sparkles,
  BookOpen,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface MockExamArenaModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMockId?: string;
  asPage?: boolean;
}

export const MockExamArenaModal: React.FC<MockExamArenaModalProps> = ({
  isOpen,
  onClose,
  asPage,
}) => {
  const { uiLanguage, openKnowledgeGraph } = useApp();
  const isTamil = uiLanguage === 'ta';

  const mock = CANONICAL_STATE_GRAND_MOCK_TEST;

  // View tabs
  const [activeTab, setActiveTab] = useState<'arena' | 'forensics' | 'protocol'>('arena');

  // Exam state
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [markedForReview, setMarkedForReview] = useState<Set<string>>(new Set());
  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(mock.durationMinutes * 60);
  const [isExamCompleted, setIsExamCompleted] = useState<boolean>(false);
  const [bookletSeries, setBookletSeries] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [paletteFilter, setPaletteFilter] = useState<'ALL' | 'ANSWERED' | 'REVIEW' | 'OPTION_E' | 'UNATTEMPTED'>('ALL');
  const [diagnosticResult, setDiagnosticResult] = useState<MockForensicDiagnostic | null>(null);

  // Completed daily tasks in 30-day protocol
  const [completedProtocolDays, setCompletedProtocolDays] = useState<Set<number>>(new Set([1]));
  const [selectedAuditFilter, setSelectedAuditFilter] = useState<'ALL' | 'INCORRECT' | 'TRAPS' | 'OPTION_E'>('ALL');

  // Question tracking timer
  useEffect(() => {
    if ((!isOpen && !asPage) || isExamCompleted || activeTab !== 'arena') return;

    const interval = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinishExam();
          return 0;
        }
        return prev - 1;
      });

      // Track time spent on current question
      const currentQ = mock.questions[currentIndex];
      if (currentQ) {
        setQuestionTimes((prev) => ({
          ...prev,
          [currentQ.id]: (prev[currentQ.id] || 0) + 1,
        }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, asPage, isExamCompleted, activeTab, currentIndex]);

  if (!isOpen && !asPage) return null;

  const currentQ = mock.questions[currentIndex];
  const totalQuestions = mock.questions.length;

  const handleSelectAnswer = (optionIndex: number) => {
    arcadeAudio.play('click');
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionIndex,
    }));
  };

  const handleToggleMarkReview = () => {
    arcadeAudio.play('pop');
    setMarkedForReview((prev) => {
      const next = new Set(prev);
      if (next.has(currentQ.id)) next.delete(currentQ.id);
      else next.add(currentQ.id);
      return next;
    });
  };

  const handleClearAnswer = () => {
    arcadeAudio.play('click');
    setUserAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
  };

  const handleFinishExam = () => {
    arcadeAudio.play('correct');
    const totalSpent = mock.durationMinutes * 60 - timeLeftSeconds;
    const diag = MockForensicsService.evaluateMockWithForensics(
      mock,
      userAnswers,
      questionTimes,
      totalSpent
    );
    setDiagnosticResult(diag);
    setIsExamCompleted(true);
    setActiveTab('forensics');
  };

  const toggleProtocolTask = (day: number) => {
    arcadeAudio.play('pop');
    setCompletedProtocolDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  };

  const handlePrintProtocol = () => {
    arcadeAudio.play('buttonPress');
    window.print();
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Palette counts
  const attemptedCount = Object.keys(userAnswers).length;
  const optionECount = Object.values(userAnswers).filter((v) => v === 4).length;
  const reviewCount = markedForReview.size;

  return (
    <div
      style={
        asPage
          ? {
              width: '100%',
              maxWidth: '1360px',
              margin: '0 auto',
              padding: '16px 16px 80px 16px',
              minHeight: 'calc(100vh - 120px)',
              display: 'flex',
              flexDirection: 'column',
              color: '#f8fafc',
              fontFamily: 'Inter, system-ui, sans-serif',
            }
          : {
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: 'rgba(5, 10, 20, 0.94)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexDirection: 'column',
              color: '#f8fafc',
              fontFamily: 'Inter, system-ui, sans-serif',
            }
      }
    >
      {/* Top Government-Grade Institutional Header */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 24px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          background: 'linear-gradient(180deg, rgba(20, 30, 50, 0.9) 0%, rgba(10, 18, 32, 0.95) 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0f172a',
              boxShadow: '0 4px 14px rgba(245, 158, 11, 0.35)',
            }}
          >
            <Award size={22} strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  background: 'rgba(245, 158, 11, 0.2)',
                  color: '#fbbf24',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  border: '1px solid rgba(245, 158, 11, 0.4)',
                }}
              >
                TNPSC State Grand Mock Arena
              </span>
              <span style={{ fontSize: '12px', color: '#94a3b8' }}>•</span>
              <span style={{ fontSize: '11px', color: '#10b981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <ShieldCheck size={13} /> Option E Protected
              </span>
            </div>
            <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 800, color: '#f8fafc' }}>
              {isTamil ? mock.titleTa : mock.titleEn}
            </h2>
          </div>
        </div>

        {/* Center / Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Booklet Series */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700 }}>SERIES:</span>
            {(['A', 'B', 'C', 'D'] as const).map((series) => (
              <button
                key={series}
                onClick={() => {
                  arcadeAudio.play('pop');
                  setBookletSeries(series);
                }}
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '6px',
                  border: '1px solid',
                  borderColor: bookletSeries === series ? '#f59e0b' : 'rgba(255, 255, 255, 0.1)',
                  backgroundColor: bookletSeries === series ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
                  color: bookletSeries === series ? '#f59e0b' : '#94a3b8',
                  fontSize: '12px',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {series}
              </button>
            ))}
          </div>

          {/* Exam Timer */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '8px',
              backgroundColor: timeLeftSeconds < 300 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(15, 23, 42, 0.7)',
              border: `1px solid ${timeLeftSeconds < 300 ? '#ef4444' : 'rgba(255, 255, 255, 0.15)'}`,
              color: timeLeftSeconds < 300 ? '#fca5a5' : '#fbbf24',
              fontWeight: 800,
              fontSize: '15px',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <Clock size={16} />
            <span>{formatTimer(timeLeftSeconds)}</span>
          </div>

          {/* Finish / Submit button */}
          {!isExamCompleted && (
            <button
              onClick={handleFinishExam}
              style={{
                padding: '8px 18px',
                borderRadius: '8px',
                backgroundColor: '#10b981',
                color: '#064e3b',
                fontWeight: 800,
                fontSize: '13px',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.35)',
              }}
            >
              {isTamil ? 'தேர்வை சமர்ப்பி' : 'Submit Exam'}
            </button>
          )}

          {asPage && (
            <button
              onClick={onClose}
              className="codedex-btn codedex-btn-yellow"
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                backgroundColor: '#f59e0b',
                color: '#000000',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                fontWeight: 900,
                fontSize: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              ← {isTamil ? 'முகப்புக்குத் திரும்பு' : 'Back to Dashboard'}
            </button>
          )}

          {/* Close button */}
          {!asPage && (
            <button
              onClick={onClose}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                padding: '6px',
              }}
              aria-label="Close"
            >
              <X size={22} />
            </button>
          )}
        </div>
      </header>

      {/* Navigation Sub-Header (Tabs) */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          padding: '8px 24px',
          backgroundColor: 'rgba(15, 23, 42, 0.6)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <button
          onClick={() => {
            arcadeAudio.play('pop');
            setActiveTab('arena');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
            border: 'none',
            backgroundColor: activeTab === 'arena' ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
            color: activeTab === 'arena' ? '#fbbf24' : '#94a3b8',
          }}
        >
          <FileText size={15} />
          <span>{isTamil ? 'தேர்வு அரங்கம்' : 'Exam Simulation Arena'}</span>
        </button>

        <button
          onClick={() => {
            arcadeAudio.play('pop');
            if (!diagnosticResult) {
              const diag = MockForensicsService.evaluateMockWithForensics(
                mock,
                userAnswers,
                questionTimes,
                mock.durationMinutes * 60 - timeLeftSeconds
              );
              setDiagnosticResult(diag);
            }
            setActiveTab('forensics');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
            border: 'none',
            backgroundColor: activeTab === 'forensics' ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
            color: activeTab === 'forensics' ? '#60a5fa' : '#94a3b8',
          }}
        >
          <BarChart3 size={15} />
          <span>{isTamil ? 'தடயவியல் அறிக்கை & மதிப்பெண் கசிவு' : 'Forensic Audit & Mark Bleed'}</span>
        </button>

        <button
          onClick={() => {
            arcadeAudio.play('pop');
            if (!diagnosticResult) {
              const diag = MockForensicsService.evaluateMockWithForensics(
                mock,
                userAnswers,
                questionTimes,
                mock.durationMinutes * 60 - timeLeftSeconds
              );
              setDiagnosticResult(diag);
            }
            setActiveTab('protocol');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
            border: 'none',
            backgroundColor: activeTab === 'protocol' ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
            color: activeTab === 'protocol' ? '#34d399' : '#94a3b8',
          }}
        >
          <Calendar size={15} />
          <span>{isTamil ? '30-நாள் தரவரிசை முன்னேற்ற நெறிமுறை' : '30-Day Rank Booster Protocol'}</span>
        </button>
      </div>

      {/* Main Workspace Body */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        {/* ============================================================== */}
        {/* TAB 1: EXAM SIMULATION ARENA                                   */}
        {/* ============================================================== */}
        {activeTab === 'arena' && (
          <div
            style={{
              display: 'flex',
              flex: 1,
              height: '100%',
              flexDirection: 'row',
              flexWrap: 'wrap',
            }}
          >
            {/* Left Column: Question Paper Workspace */}
            <div
              style={{
                flex: '1 1 65%',
                minWidth: '320px',
                padding: '24px 32px',
                overflowY: 'auto',
                borderRight: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              {/* Question Metadata Row */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      backgroundColor: '#3b82f6',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '12px',
                      padding: '3px 10px',
                      borderRadius: '6px',
                    }}
                  >
                    Q.{currentIndex + 1} / {totalQuestions}
                  </span>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#94a3b8',
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      padding: '3px 10px',
                      borderRadius: '6px',
                    }}
                  >
                    {currentQ.subject}
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: currentQ.difficulty === 'HARD' ? '#f87171' : '#fbbf24',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      backgroundColor: currentQ.difficulty === 'HARD' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                    }}
                  >
                    {currentQ.difficulty}
                  </span>
                </div>

                <div style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>
                  Marks: <strong style={{ color: '#10b981' }}>+1.5</strong> | Neg: <strong style={{ color: '#f87171' }}>0.0</strong> (Penalty prevented via Option E)
                </div>
              </div>

              {/* Bilingual Question Card */}
              <div
                style={{
                  backgroundColor: 'rgba(15, 23, 42, 0.65)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '16px',
                  padding: '24px',
                  marginBottom: '24px',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
                }}
              >
                <h3
                  style={{
                    fontSize: '17px',
                    lineHeight: '1.6',
                    fontWeight: 700,
                    color: '#f8fafc',
                    margin: '0 0 16px 0',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {currentQ.questionEn}
                </h3>
                <h3
                  style={{
                    fontSize: '16px',
                    lineHeight: '1.6',
                    fontWeight: 600,
                    color: '#cbd5e1',
                    margin: 0,
                    whiteSpace: 'pre-line',
                    fontFamily: 'Noto Sans Tamil, system-ui, sans-serif',
                  }}
                >
                  {currentQ.questionTa}
                </h3>
              </div>

              {/* Options A, B, C, D */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                {currentQ.optionsEn.slice(0, 4).map((optEn, optIndex) => {
                  const optTa = currentQ.optionsTa[optIndex];
                  const isSelected = userAnswers[currentQ.id] === optIndex;
                  const optLetter = String.fromCharCode(65 + optIndex);

                  return (
                    <button
                      key={optIndex}
                      onClick={() => handleSelectAnswer(optIndex)}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '14px',
                        padding: '14px 18px',
                        borderRadius: '12px',
                        backgroundColor: isSelected ? 'rgba(59, 130, 246, 0.2)' : 'rgba(30, 41, 59, 0.4)',
                        border: `1.5px solid ${isSelected ? '#3b82f6' : 'rgba(255, 255, 255, 0.08)'}`,
                        color: '#f8fafc',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          backgroundColor: isSelected ? '#3b82f6' : 'rgba(255, 255, 255, 0.08)',
                          color: isSelected ? '#ffffff' : '#94a3b8',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '13px',
                          fontWeight: 800,
                          flexShrink: 0,
                        }}
                      >
                        {optLetter}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>{optEn}</div>
                        {optTa && (
                          <div style={{ fontSize: '13px', color: '#cbd5e1', fontFamily: 'Noto Sans Tamil, sans-serif' }}>
                            {optTa}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}

                {/* Option E: Dedicated Government-Grade Shield Option */}
                {currentQ.optionsEn.length > 4 && (
                  <button
                    onClick={() => handleSelectAnswer(4)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '14px 18px',
                      borderRadius: '12px',
                      backgroundColor: userAnswers[currentQ.id] === 4 ? 'rgba(245, 158, 11, 0.25)' : 'rgba(245, 158, 11, 0.06)',
                      border: `1.5px solid ${userAnswers[currentQ.id] === 4 ? '#f59e0b' : 'rgba(245, 158, 11, 0.25)'}`,
                      color: userAnswers[currentQ.id] === 4 ? '#fef3c7' : '#fbbf24',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: userAnswers[currentQ.id] === 4 ? '#f59e0b' : 'rgba(245, 158, 11, 0.2)',
                        color: userAnswers[currentQ.id] === 4 ? '#0f172a' : '#fbbf24',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '13px',
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      E
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '14px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <ShieldAlert size={15} />
                        <span>E. விடை தெரியவில்லை (Answer not known)</span>
                      </div>
                      <div style={{ fontSize: '11px', color: '#d97706', marginTop: '2px' }}>
                        Official TNPSC OMR Rule: Use when uncertain to avoid negative penalty deduction.
                      </div>
                    </div>
                  </button>
                )}
              </div>

              {/* Action Toolbar */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={handleToggleMarkReview}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      backgroundColor: markedForReview.has(currentQ.id) ? 'rgba(168, 85, 247, 0.25)' : 'rgba(255, 255, 255, 0.06)',
                      border: `1px solid ${markedForReview.has(currentQ.id) ? '#a855f7' : 'rgba(255, 255, 255, 0.1)'}`,
                      color: markedForReview.has(currentQ.id) ? '#d8b4fe' : '#94a3b8',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <Flag size={14} />
                    <span>{markedForReview.has(currentQ.id) ? 'Marked for Review' : 'Mark for Review'}</span>
                  </button>

                  <button
                    onClick={handleClearAnswer}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      color: '#94a3b8',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <RotateCcw size={14} />
                    <span>Clear Response</span>
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    disabled={currentIndex === 0}
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setCurrentIndex((prev) => Math.max(0, prev - 1));
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      border: 'none',
                      color: currentIndex === 0 ? '#64748b' : '#f8fafc',
                      fontSize: '13px',
                      fontWeight: 700,
                      cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <ChevronLeft size={16} /> Previous
                  </button>

                  <button
                    disabled={currentIndex === totalQuestions - 1}
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1));
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 18px',
                      borderRadius: '8px',
                      backgroundColor: '#3b82f6',
                      border: 'none',
                      color: '#ffffff',
                      fontSize: '13px',
                      fontWeight: 700,
                      cursor: currentIndex === totalQuestions - 1 ? 'not-allowed' : 'pointer',
                    }}
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: OMR Bubble Sheet & Question Status Palette */}
            <div
              style={{
                flex: '1 1 35%',
                minWidth: '280px',
                padding: '24px',
                backgroundColor: 'rgba(10, 18, 32, 0.75)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 800, color: '#f8fafc' }}>
                  OMR QUESTION PALETTE
                </h4>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>Series {bookletSeries}</span>
              </div>

              {/* Status Counters */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '8px',
                  marginBottom: '16px',
                }}
              >
                <div style={{ padding: '8px 12px', borderRadius: '8px', backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
                  <span style={{ fontSize: '11px', color: '#34d399', fontWeight: 700 }}>Answered</span>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: '#10b981' }}>{attemptedCount - optionECount}</div>
                </div>

                <div style={{ padding: '8px 12px', borderRadius: '8px', backgroundColor: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.25)' }}>
                  <span style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 700 }}>Option E</span>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: '#f59e0b' }}>{optionECount}</div>
                </div>

                <div style={{ padding: '8px 12px', borderRadius: '8px', backgroundColor: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.25)' }}>
                  <span style={{ fontSize: '11px', color: '#c084fc', fontWeight: 700 }}>Review</span>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: '#a855f7' }}>{reviewCount}</div>
                </div>

                <div style={{ padding: '8px 12px', borderRadius: '8px', backgroundColor: 'rgba(148, 163, 184, 0.1)', border: '1px solid rgba(148, 163, 184, 0.2)' }}>
                  <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700 }}>Unattempted</span>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: '#cbd5e1' }}>{totalQuestions - attemptedCount}</div>
                </div>
              </div>

              {/* Bubble Grid */}
              <div
                style={{
                  flex: 1,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)',
                  gap: '8px',
                  alignContent: 'start',
                  overflowY: 'auto',
                  padding: '8px',
                  backgroundColor: 'rgba(5, 10, 20, 0.4)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  maxHeight: '380px',
                }}
              >
                {mock.questions.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const ans = userAnswers[q.id];
                  const isAns = ans !== undefined;
                  const isOptE = ans === 4;
                  const isRev = markedForReview.has(q.id);

                  let bg = 'rgba(255, 255, 255, 0.06)';
                  let color = '#94a3b8';
                  let border = '1px solid rgba(255, 255, 255, 0.1)';

                  if (isOptE) {
                    bg = '#d97706';
                    color = '#ffffff';
                    border = '1px solid #f59e0b';
                  } else if (isAns) {
                    bg = '#10b981';
                    color = '#ffffff';
                    border = '1px solid #059669';
                  } else if (isRev) {
                    bg = '#7c3aed';
                    color = '#ffffff';
                    border = '1px solid #a855f7';
                  }

                  if (isCurrent) {
                    border = '2px solid #38bdf8';
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setCurrentIndex(idx);
                      }}
                      style={{
                        height: '42px',
                        borderRadius: '8px',
                        backgroundColor: bg,
                        color,
                        border,
                        fontSize: '13px',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span>{idx + 1}</span>
                      {isAns && (
                        <span style={{ fontSize: '9px', fontWeight: 700, opacity: 0.9 }}>
                          {isOptE ? 'E' : String.fromCharCode(65 + ans)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Submit CTA */}
              <button
                onClick={handleFinishExam}
                style={{
                  marginTop: '16px',
                  width: '100%',
                  padding: '12px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: '#ffffff',
                  fontSize: '14px',
                  fontWeight: 800,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(16, 185, 129, 0.4)',
                }}
              >
                {isTamil ? 'தேர்வை முடித்து முடிவுகளைக் காண்க' : 'Complete & View Forensic Report'}
              </button>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: POST-EXAM FORENSIC AUDIT & COGNITIVE MARK BLEED         */}
        {/* ============================================================== */}
        {activeTab === 'forensics' && diagnosticResult && (
          <div style={{ padding: '28px 36px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
            {/* Executive Diagnostic Scorecard */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '16px',
                marginBottom: '28px',
              }}
            >
              <div
                style={{
                  padding: '20px',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(15, 23, 42, 0.7)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
                }}
              >
                <span style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 800, textTransform: 'uppercase' }}>
                  RAW SCORE & MARKS
                </span>
                <div style={{ fontSize: '32px', fontWeight: 800, color: '#f8fafc', margin: '6px 0' }}>
                  {diagnosticResult.rawScore} <span style={{ fontSize: '18px', color: '#94a3b8' }}>/ {diagnosticResult.totalMarks}</span>
                </div>
                <div style={{ fontSize: '12px', color: '#10b981', fontWeight: 700 }}>
                  {diagnosticResult.accuracyPct}% Accuracy
                </div>
              </div>

              <div
                style={{
                  padding: '20px',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(15, 23, 42, 0.7)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
                }}
              >
                <span style={{ fontSize: '11px', color: '#60a5fa', fontWeight: 800, textTransform: 'uppercase' }}>
                  PREDICTED STATE RANK
                </span>
                <div style={{ fontSize: '28px', fontWeight: 800, color: '#38bdf8', margin: '6px 0' }}>
                  AIR {diagnosticResult.predictedStateRank.min} - {diagnosticResult.predictedStateRank.max}
                </div>
                <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                  Cohort: {diagnosticResult.predictedStateRank.cohortSize.toLocaleString()} Candidates
                </div>
              </div>

              <div
                style={{
                  padding: '20px',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(15, 23, 42, 0.7)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
                }}
              >
                <span style={{ fontSize: '11px', color: '#34d399', fontWeight: 800, textTransform: 'uppercase' }}>
                  STATE PERCENTILE
                </span>
                <div style={{ fontSize: '32px', fontWeight: 800, color: '#10b981', margin: '6px 0' }}>
                  {diagnosticResult.percentileEstimate}%
                </div>
                <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                  Topper Benchmark: 96.0%ile
                </div>
              </div>

              <div
                style={{
                  padding: '20px',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(15, 23, 42, 0.7)',
                  border: '1px solid rgba(168, 85, 247, 0.3)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
                }}
              >
                <span style={{ fontSize: '11px', color: '#c084fc', fontWeight: 800, textTransform: 'uppercase' }}>
                  OPTION E DISCIPLINE
                </span>
                <div style={{ fontSize: '32px', fontWeight: 800, color: '#a855f7', margin: '6px 0' }}>
                  {diagnosticResult.optionEForensics.optionEDisciplineScore}%
                </div>
                <div style={{ fontSize: '12px', color: '#10b981', fontWeight: 700 }}>
                  Saved +{diagnosticResult.optionEForensics.marksSavedByOptionE} Marks
                </div>
              </div>
            </div>

            {/* Cognitive Mark Bleed Breakdown */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <AlertTriangle size={18} color="#f59e0b" />
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: '#f8fafc' }}>
                  COGNITIVE MARK BLEED DIAGNOSTIC (எங்கு மதிப்பெண்கள் இழக்கப்பட்டன?)
                </h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                {diagnosticResult.markBleedBreakdown.map((bleed, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '16px',
                      borderRadius: '14px',
                      backgroundColor: 'rgba(30, 41, 59, 0.45)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontSize: '13px', fontWeight: 800, color: '#f8fafc' }}>
                        {isTamil ? bleed.labelTa : bleed.labelEn}
                      </span>
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: 800,
                          color: '#f87171',
                          backgroundColor: 'rgba(239, 68, 68, 0.15)',
                          padding: '2px 8px',
                          borderRadius: '6px',
                        }}
                      >
                        -{bleed.marksLost} M ({bleed.pctOfLoss}%)
                      </span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0, lineHeight: '1.5' }}>
                      {isTamil ? bleed.descriptionTa : bleed.descriptionEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Question-by-Question Deep Audit */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: '#f8fafc' }}>
                  QUESTION-BY-QUESTION FORENSIC TRACE
                </h3>

                {/* Filter chips */}
                <div style={{ display: 'flex', gap: '6px' }}>
                  {(['ALL', 'INCORRECT', 'TRAPS', 'OPTION_E'] as const).map((fil) => (
                    <button
                      key={fil}
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setSelectedAuditFilter(fil);
                      }}
                      style={{
                        padding: '4px 12px',
                        borderRadius: '6px',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        border: '1px solid',
                        borderColor: selectedAuditFilter === fil ? '#3b82f6' : 'rgba(255, 255, 255, 0.1)',
                        backgroundColor: selectedAuditFilter === fil ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                        color: selectedAuditFilter === fil ? '#60a5fa' : '#94a3b8',
                      }}
                    >
                      {fil}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {diagnosticResult.questionAudits
                  .filter((qa) => {
                    if (selectedAuditFilter === 'INCORRECT') return !qa.isCorrect && !qa.isOptionE;
                    if (selectedAuditFilter === 'TRAPS') return qa.errorCategory === 'EXAMINER_TRAP';
                    if (selectedAuditFilter === 'OPTION_E') return qa.isOptionE;
                    return true;
                  })
                  .map((audit) => (
                    <div
                      key={audit.questionId}
                      style={{
                        padding: '16px 20px',
                        borderRadius: '12px',
                        backgroundColor: 'rgba(15, 23, 42, 0.6)',
                        border: `1px solid ${
                          audit.isCorrect
                            ? 'rgba(16, 185, 129, 0.3)'
                            : audit.isOptionE
                            ? 'rgba(245, 158, 11, 0.3)'
                            : 'rgba(239, 68, 68, 0.3)'
                        }`,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontWeight: 800, fontSize: '13px', color: '#f8fafc' }}>
                            Q.{audit.orderNumber}
                          </span>
                          <span style={{ fontSize: '11px', color: '#94a3b8', backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '2px 8px', borderRadius: '4px' }}>
                            {audit.subject}
                          </span>
                          {audit.errorCategory && (
                            <span style={{ fontSize: '11px', fontWeight: 700, color: '#f87171', backgroundColor: 'rgba(239, 68, 68, 0.15)', padding: '2px 8px', borderRadius: '4px' }}>
                              {audit.errorCategory}
                            </span>
                          )}
                        </div>

                        <div style={{ fontSize: '12px', fontWeight: 700 }}>
                          {audit.isCorrect ? (
                            <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <CheckCircle2 size={14} /> Correct (+1.5)
                            </span>
                          ) : audit.isOptionE ? (
                            <span style={{ color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <ShieldCheck size={14} /> Option E (No Deduction)
                            </span>
                          ) : (
                            <span style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <X size={14} /> Incorrect (0.0)
                            </span>
                          )}
                        </div>
                      </div>

                      <div style={{ fontSize: '13px', color: '#cbd5e1', marginBottom: '8px' }}>
                        {isTamil ? audit.questionTa : audit.questionEn}
                      </div>

                      <div style={{ fontSize: '12px', color: '#94a3b8', backgroundColor: 'rgba(0, 0, 0, 0.25)', padding: '8px 12px', borderRadius: '6px' }}>
                        <strong>Forensic Diagnostic:</strong> {isTamil ? audit.forensicAnalysisTa : audit.forensicAnalysisEn}
                      </div>

                      {audit.samacheerCitation && (
                        <div style={{ marginTop: '8px', fontSize: '11px', color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <BookOpen size={12} />
                          <span>Samacheer Citation: {audit.samacheerCitation}</span>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            {/* Transition to 30-Day Protocol CTA */}
            <div style={{ textAlign: 'center', padding: '16px' }}>
              <button
                onClick={() => {
                  arcadeAudio.play('correct');
                  setActiveTab('protocol');
                }}
                style={{
                  padding: '12px 28px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: '#ffffff',
                  fontSize: '14px',
                  fontWeight: 800,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(16, 185, 129, 0.4)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span>View Personalized 30-Day Rank Booster Protocol</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: PERSONALIZED 30-DAY RANK BOOSTER PROTOCOL               */}
        {/* ============================================================== */}
        {activeTab === 'protocol' && diagnosticResult && (
          <div style={{ padding: '28px 36px', maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
            {/* Protocol Banner */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 24px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.25) 100%)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                marginBottom: '28px',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#34d399', textTransform: 'uppercase' }}>
                  Personalized Remediation Timetable
                </span>
                <h3 style={{ margin: '4px 0', fontSize: '20px', fontWeight: 800, color: '#f8fafc' }}>
                  {isTamil ? 'டிஎன்பிஎஸ்சி 30-நாள் தரவரிசை முன்னேற்ற நெறிமுறை' : '30-Day State Rank Booster Protocol'}
                </h3>
                <p style={{ margin: 0, fontSize: '13px', color: '#cbd5e1' }}>
                  Target: {diagnosticResult.protocol30Day.targetScore} / {diagnosticResult.totalMarks} Marks •{' '}
                  <strong style={{ color: '#fbbf24' }}>{diagnosticResult.protocol30Day.expectedRankJump}</strong>
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={handlePrintProtocol}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#f8fafc',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <Printer size={15} />
                  <span>Print Protocol</span>
                </button>

                <button
                  onClick={() => {
                    arcadeAudio.play('pop');
                    openKnowledgeGraph();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    backgroundColor: '#f59e0b',
                    border: 'none',
                    color: '#0f172a',
                    fontSize: '12px',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  <Share2 size={15} />
                  <span>Knowledge Graph Matrix</span>
                </button>
              </div>
            </div>

            {/* 3 Phases Accordion / List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {diagnosticResult.protocol30Day.phases.map((phase) => (
                <div
                  key={phase.phaseNumber}
                  style={{
                    backgroundColor: 'rgba(15, 23, 42, 0.65)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '16px',
                    padding: '24px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div>
                      <span style={{ fontSize: '11px', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase' }}>
                        PHASE {phase.phaseNumber} ({phase.dayRange})
                      </span>
                      <h4 style={{ margin: '2px 0 0 0', fontSize: '17px', fontWeight: 800, color: '#f8fafc' }}>
                        {isTamil ? phase.phaseNameTa : phase.phaseNameEn}
                      </h4>
                    </div>
                  </div>

                  <p style={{ fontSize: '13px', color: '#94a3b8', margin: '0 0 16px 0', lineHeight: '1.5' }}>
                    {isTamil ? phase.objectiveTa : phase.objectiveEn}
                  </p>

                  {/* Daily Tasks Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '10px' }}>
                    {phase.dailyTasks.map((task: ProtocolDailyTask) => {
                      const isDone = completedProtocolDays.has(task.day);

                      return (
                        <div
                          key={task.day}
                          onClick={() => toggleProtocolTask(task.day)}
                          style={{
                            padding: '12px 14px',
                            borderRadius: '10px',
                            backgroundColor: isDone ? 'rgba(16, 185, 129, 0.1)' : 'rgba(30, 41, 59, 0.4)',
                            border: `1px solid ${isDone ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255, 255, 255, 0.06)'}`,
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <input
                                type="checkbox"
                                checked={isDone}
                                onChange={() => {}}
                                style={{ accentColor: '#10b981', cursor: 'pointer' }}
                              />
                              <span style={{ fontSize: '12px', fontWeight: 800, color: isDone ? '#34d399' : '#f8fafc' }}>
                                Day {task.day} • {task.timeCommitment}
                              </span>
                            </div>
                            <span
                              style={{
                                fontSize: '10px',
                                fontWeight: 700,
                                color: '#94a3b8',
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                padding: '1px 6px',
                                borderRadius: '4px',
                              }}
                            >
                              {task.actionType}
                            </span>
                          </div>

                          <div style={{ fontSize: '12px', fontWeight: 600, color: isDone ? '#cbd5e1' : '#e2e8f0', marginBottom: '4px' }}>
                            {isTamil ? task.moduleTa : task.moduleEn}
                          </div>

                          <div style={{ fontSize: '11px', color: '#38bdf8', marginBottom: '4px' }}>
                            📖 {task.samacheerTextbookRef}
                          </div>

                          <div style={{ fontSize: '11px', color: '#94a3b8', lineHeight: '1.4' }}>
                            {isTamil ? task.descriptionTa : task.descriptionEn}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '10px 24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: 'rgba(10, 18, 32, 0.95)',
          fontSize: '12px',
          color: '#94a3b8',
        }}
      >
        <div>
          Official TNPSC General Studies & Aptitude Syllabus Benchmark • 25 Questions • Option E Integrated
        </div>
        <div>
          <button
            onClick={onClose}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: 'none',
              color: '#f8fafc',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Close / மூடு
          </button>
        </div>
      </footer>
    </div>
  );
};
