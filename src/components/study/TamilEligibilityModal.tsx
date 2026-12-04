/**
 * ASPIRE1 — COMPULSORY TAMIL ELIGIBILITY MODAL (STAGE 22)
 * TNPSC Paper I Standard: 40% Qualifying Gatekeeper, Sandhi Rulebook & Administrative Glossary
 */

import React, { useState, useEffect } from 'react';
import {
  X,
  Award,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Search,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Volume2,
  Bookmark,
  Layers,
  GraduationCap,
  ExternalLink,
} from 'lucide-react';
import {
  TamilQuestion,
  TamilPartCategory,
  TamilDiagnosticResult,
  SandhiRuleItem,
} from '../../types/tamilEligibility';
import { TamilEligibilityService } from '../../services/tamilEligibilityService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { useApp } from '../../context/AppContext';

interface TamilEligibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

type ActiveTab = 'DIAGNOSTIC' | 'GRAMMAR_SANDHI' | 'GLOSSARY' | 'LITERATURE_SCHOLARS';

export const TamilEligibilityModal: React.FC<TamilEligibilityModalProps> = ({ isOpen, onClose, asPage = false }) => {
  const { uiLanguage } = useApp();
  const isTamilUI = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<ActiveTab>('DIAGNOSTIC');
  const [questions, setQuestions] = useState<TamilQuestion[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D' | 'E'>>({});
  const [diagnosticResult, setDiagnosticResult] = useState<TamilDiagnosticResult | null>(null);

  // Grammar & Sandhi Tab States
  const [sandhiFilter, setSandhiFilter] = useState<'ALL' | 'VALLINAM_MIGUM' | 'VALLINAM_MIGAADHU'>('ALL');
  const [sandhiRules, setSandhiRules] = useState<SandhiRuleItem[]>([]);
  const [sandhiDrillIndex, setSandhiDrillIndex] = useState<number>(0);
  const [drillFeedback, setDrillFeedback] = useState<string | null>(null);

  // Glossary Search
  const [glossarySearch, setGlossarySearch] = useState<string>('');

  useEffect(() => {
    if (isOpen || asPage) {
      const qs = TamilEligibilityService.getQuestions();
      setQuestions(qs);
      setSandhiRules(TamilEligibilityService.getSandhiRules());
      const saved = TamilEligibilityService.getLatestAttempt();
      if (saved) {
        setDiagnosticResult(saved);
      }
    }
  }, [isOpen, asPage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen && !asPage) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, asPage, onClose]);

  if (!isOpen && !asPage) return null;

  const currentQ = questions[currentQIndex];
  const attemptedCount = Object.keys(userAnswers).length;
  const answeredCurrent = currentQ ? userAnswers[currentQ.id] : undefined;

  const handleSelectOption = (optId: 'A' | 'B' | 'C' | 'D' | 'E') => {
    if (diagnosticResult) return; // Locked once submitted
    arcadeAudio.play('click');
    arcadeAudio.haptic('light');
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optId,
    }));
  };

  const handleNext = () => {
    if (currentQIndex < questions.length - 1) {
      arcadeAudio.play('pop');
      setCurrentQIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQIndex > 0) {
      arcadeAudio.play('pop');
      setCurrentQIndex((prev) => prev - 1);
    }
  };

  const handleSubmitExam = () => {
    arcadeAudio.play('fanfare');
    arcadeAudio.haptic('success');
    const res = TamilEligibilityService.evaluateDiagnostic(userAnswers);
    setDiagnosticResult(res);
  };

  const handleRetakeExam = () => {
    arcadeAudio.play('pop');
    setUserAnswers({});
    setDiagnosticResult(null);
    setCurrentQIndex(0);
  };

  // Sandhi Interactive Drill Questions
  const drillItems = [
    {
      phrase: 'அந்த [ ? ] பையன்',
      correctChoice: 'MIGUM',
      rule: 'அந்த, இந்த, எந்த சுட்டுத்திரிபிற்குப் பின் "ப்" மிகும் (அந்தப் பையன்).',
    },
    {
      phrase: 'படித்த [ ? ] பாடம்',
      correctChoice: 'MIGAADHU',
      rule: 'அ-கார ஈற்றுப் பெயரெச்சத்தின் பின் வல்லினம் மிகாது (படித்த பாடம்).',
    },
    {
      phrase: 'குடி [ ? ] நீர்',
      correctChoice: 'MIGAADHU',
      rule: 'முக்கால வினைத்தொகையில் வல்லினம் ஒருபோதும் மிகாது (குடிநீர்).',
    },
    {
      phrase: 'பாடத்தை [ ? ] படித்தான்',
      correctChoice: 'MIGUM',
      rule: 'இரண்டாம் வேற்றுமை "ஐ" உருபு வெளிப்படையாக வரும்போது "ப்" மிகும்.',
    },
    {
      phrase: 'ஓடா [ ? ] குதிரை',
      correctChoice: 'MIGUM',
      rule: 'ஈறுகெட்ட எதிர்மறைப் பெயரெச்சத்திற்குப் பின் "க்" மிகும் (ஓடாக் குதிரை).',
    },
  ];

  const currentDrill = drillItems[sandhiDrillIndex];

  const handleAnswerDrill = (choice: 'MIGUM' | 'MIGAADHU') => {
    if (choice === currentDrill.correctChoice) {
      arcadeAudio.play('correct');
      setDrillFeedback(`✓ சரியானது! ${currentDrill.rule}`);
    } else {
      arcadeAudio.play('incorrect');
      setDrillFeedback(`✗ தவறானது! ${currentDrill.rule}`);
    }
  };

  const filteredSandhiRules =
    sandhiFilter === 'ALL'
      ? sandhiRules
      : sandhiRules.filter((r) => r.ruleType === sandhiFilter);

  const filteredGlossary = TamilEligibilityService.getAdminGlossary(glossarySearch);
  const scholars = TamilEligibilityService.getTamilScholars();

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
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'fadeIn 0.2s ease-out',
      }}
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
    >
      <div
        className={asPage ? '' : 'codedex-card-raised'}
        style={{
          width: '100%',
          maxWidth: asPage ? '100%' : '1100px',
          maxHeight: asPage ? 'none' : '92vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          backgroundColor: asPage ? 'transparent' : '#0A0F1D',
          borderRadius: asPage ? '0px' : '16px',
          border: asPage ? 'none' : '3px solid #000000',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          display: 'flex',
          flexDirection: 'column',
          overflow: asPage ? 'visible' : 'hidden',
          color: '#F8FAFC',
        }}
      >
        {/* MODAL HEADER */}
        <div
          style={{
            padding: '16px 20px',
            background: 'linear-gradient(135deg, #7F1D1D 0%, #991B1B 50%, #450A0A 100%)',
            borderBottom: '3px solid #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                backgroundColor: '#1E293B',
                border: '2px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FEF08A',
                fontWeight: 900,
                fontSize: '22px',
                boxShadow: '3px 3px 0px #000000',
              }}
            >
              த
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h2 className="font-headline" style={{ fontSize: '18px', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                  {isTamilUI ? 'கட்டாயத் தமிழ் மொழித் தகுதித் தேர்வு' : 'Compulsory Tamil Eligibility Arena'}
                </h2>
                <span
                  style={{
                    backgroundColor: '#FEF08A',
                    color: '#7F1D1D',
                    fontSize: '11px',
                    fontWeight: 900,
                    padding: '2px 8px',
                    borderRadius: '6px',
                    border: '1.5px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    letterSpacing: '0.5px',
                  }}
                >
                  G.O. 133 / 40% GATE
                </span>
              </div>
              <p style={{ fontSize: '12px', color: '#FECACA', margin: '3px 0 0 0', fontWeight: 600 }}>
                {isTamilUI
                  ? 'பகுதி A (SSLC தரம்) — குறைந்தபட்சம் 40% பெற்றால் மட்டுமே பொது அறிவுத்தாள் திருத்தப்படும்'
                  : 'Mandatory Qualifying Part A: Min 40% (60/150 marks) required for General Studies evaluation'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-gold font-headline"
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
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
                <span>{isTamilUI ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
              </button>
            )}

            {!asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-dark"
                style={{
                  padding: '8px',
                  borderRadius: '8px',
                  backgroundColor: '#1E293B',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  color: '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                title="Close (Esc)"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <div
          style={{
            display: 'flex',
            backgroundColor: '#0F172A',
            borderBottom: '3px solid #000000',
            padding: '8px 16px',
            gap: '10px',
            overflowX: 'auto',
          }}
        >
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setActiveTab('DIAGNOSTIC');
            }}
            className="codedex-btn font-headline"
            style={{
              padding: '8px 14px',
              fontSize: '13px',
              fontWeight: 900,
              color: activeTab === 'DIAGNOSTIC' ? '#FFFFFF' : '#94A3B8',
              backgroundColor: activeTab === 'DIAGNOSTIC' ? '#DC2626' : '#1E293B',
              border: '2px solid #000000',
              boxShadow: activeTab === 'DIAGNOSTIC' ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              whiteSpace: 'nowrap',
            }}
          >
            <Award size={16} />
            <span>{isTamilUI ? '40% தகுதித் தேர்வு அரங்கம்' : '40% Diagnostic Arena'}</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              setActiveTab('GRAMMAR_SANDHI');
            }}
            className="codedex-btn font-headline"
            style={{
              padding: '8px 14px',
              fontSize: '13px',
              fontWeight: 900,
              color: activeTab === 'GRAMMAR_SANDHI' ? '#000000' : '#94A3B8',
              backgroundColor: activeTab === 'GRAMMAR_SANDHI' ? '#F59E0B' : '#1E293B',
              border: '2px solid #000000',
              boxShadow: activeTab === 'GRAMMAR_SANDHI' ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              whiteSpace: 'nowrap',
            }}
          >
            <BookOpen size={16} />
            <span>{isTamilUI ? 'இலக்கணம் & சந்தி விதிகள்' : 'Grammar & Sandhi Studio'}</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              setActiveTab('GLOSSARY');
            }}
            className="codedex-btn font-headline"
            style={{
              padding: '8px 14px',
              fontSize: '13px',
              fontWeight: 900,
              color: activeTab === 'GLOSSARY' ? '#000000' : '#94A3B8',
              backgroundColor: activeTab === 'GLOSSARY' ? '#10B981' : '#1E293B',
              border: '2px solid #000000',
              boxShadow: activeTab === 'GLOSSARY' ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              whiteSpace: 'nowrap',
            }}
          >
            <Layers size={16} />
            <span>{isTamilUI ? 'அரசு கலைச்சொல் அகராதி' : 'Admin Glossary'}</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              setActiveTab('LITERATURE_SCHOLARS');
            }}
            className="codedex-btn font-headline"
            style={{
              padding: '8px 14px',
              fontSize: '13px',
              fontWeight: 900,
              color: activeTab === 'LITERATURE_SCHOLARS' ? '#FFFFFF' : '#94A3B8',
              backgroundColor: activeTab === 'LITERATURE_SCHOLARS' ? '#2563EB' : '#1E293B',
              border: '2px solid #000000',
              boxShadow: activeTab === 'LITERATURE_SCHOLARS' ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              whiteSpace: 'nowrap',
            }}
          >
            <GraduationCap size={16} />
            <span>{isTamilUI ? 'இலக்கியம் & அறிஞர்கள்' : 'Literature & Scholars'}</span>
          </button>
        </div>

        {/* MODAL BODY */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          {/* TAB 1: DIAGNOSTIC ARENA */}
          {activeTab === 'DIAGNOSTIC' && (
            <div>
              {!diagnosticResult ? (
                /* EXAM MODE */
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '20px' }}>
                  {/* LEFT: QUESTION PANE */}
                  <div>
                    {/* TOP STATUS BAR */}
                    <div
                      className="codedex-card"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        backgroundColor: '#1E293B',
                        borderRadius: '10px',
                        border: '2px solid #000000',
                        boxShadow: '3px 3px 0px #000000',
                        marginBottom: '16px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 900,
                            padding: '3px 8px',
                            borderRadius: '6px',
                            backgroundColor: '#DC2626',
                            color: '#ffffff',
                            border: '1.5px solid #000000',
                            boxShadow: '2px 2px 0px #000000',
                          }}
                        >
                          {currentQ ? currentQ.part.split(':')[0] : 'Part'}
                        </span>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 800,
                            padding: '3px 8px',
                            borderRadius: '6px',
                            backgroundColor: '#334155',
                            color: '#FEF08A',
                            border: '1.5px solid #000000',
                          }}
                        >
                          {currentQ ? currentQ.topic : ''}
                        </span>
                      </div>

                      <div style={{ fontSize: '13px', fontWeight: 900, color: '#E2E8F0' }}>
                        {isTamilUI ? 'வினா' : 'Question'} <span style={{ color: '#FCD34D' }}>{currentQIndex + 1}</span> / {questions.length}
                      </div>
                    </div>

                    {/* QUESTION TEXT */}
                    {currentQ && (
                      <div
                        className="codedex-card-raised"
                        style={{
                          backgroundColor: '#1E293B',
                          border: '3px solid #000000',
                          boxShadow: '5px 5px 0px #000000',
                          borderRadius: '12px',
                          padding: '20px',
                          marginBottom: '20px',
                        }}
                      >
                        <h3
                          style={{
                            fontSize: '17px',
                            fontWeight: 900,
                            lineHeight: 1.6,
                            color: '#ffffff',
                            marginBottom: '8px',
                          }}
                        >
                          {currentQ.questionTa}
                        </h3>
                        <p style={{ fontSize: '13px', color: '#94A3B8', lineHeight: 1.5, margin: 0, fontWeight: 500 }}>
                          {currentQ.questionEn}
                        </p>
                      </div>
                    )}

                    {/* OPTIONS */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                      {currentQ &&
                        currentQ.options.map((opt) => {
                          const isSelected = answeredCurrent === opt.id;
                          const isOptionE = opt.id === 'E';

                          let bg = '#0F172A';
                          let shadow = '3px 3px 0px #000000';

                          if (isSelected) {
                            bg = isOptionE ? '#78350F' : '#7F1D1D';
                            shadow = '4px 4px 0px #000000';
                          }

                          return (
                            <button
                              key={opt.id}
                              onClick={() => handleSelectOption(opt.id)}
                              className="codedex-card"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '14px',
                                padding: '12px 16px',
                                borderRadius: '10px',
                                backgroundColor: bg,
                                border: '2px solid #000000',
                                boxShadow: shadow,
                                cursor: 'pointer',
                                textAlign: 'left',
                                transform: isSelected ? 'translate(-1px, -1px)' : 'none',
                                transition: 'all 0.1s ease',
                              }}
                            >
                              <div
                                style={{
                                  width: '34px',
                                  height: '34px',
                                  borderRadius: '8px',
                                  backgroundColor: isSelected
                                    ? isOptionE
                                      ? '#F59E0B'
                                      : '#FEF08A'
                                    : '#1E293B',
                                  color: isSelected ? '#000000' : '#ffffff',
                                  border: '2px solid #000000',
                                  boxShadow: '2px 2px 0px #000000',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontWeight: 900,
                                  fontSize: '14px',
                                  flexShrink: 0,
                                }}
                              >
                                {opt.id}
                              </div>
                              <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '14px', fontWeight: 800, color: '#ffffff' }}>
                                  {opt.textTa}
                                </div>
                                <div style={{ fontSize: '12px', color: isSelected ? '#FEF08A' : '#94A3B8' }}>
                                  {opt.textEn}
                                </div>
                              </div>
                              {isSelected && (
                                <div
                                  style={{
                                    width: '22px',
                                    height: '22px',
                                    borderRadius: '6px',
                                    backgroundColor: isOptionE ? '#F59E0B' : '#FEF08A',
                                    border: '1.5px solid #000000',
                                    boxShadow: '1.5px 1.5px 0px #000000',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#000000',
                                    fontWeight: 900,
                                    fontSize: '12px',
                                    flexShrink: 0,
                                  }}
                                >
                                  ✓
                                </div>
                              )}
                            </button>
                          );
                        })}
                    </div>

                    {/* ACTION CONTROLS */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={handlePrev}
                          disabled={currentQIndex === 0}
                          className="codedex-btn"
                          style={{
                            padding: '8px 14px',
                            fontSize: '12px',
                            fontWeight: 900,
                            backgroundColor: '#1E293B',
                            color: '#FFFFFF',
                            border: '2px solid #000000',
                            boxShadow: '3px 3px 0px #000000',
                            opacity: currentQIndex === 0 ? 0.4 : 1,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                        >
                          <ChevronLeft size={16} />
                          <span>{isTamilUI ? 'முந்தையது' : 'Previous'}</span>
                        </button>

                        <button
                          onClick={handleNext}
                          disabled={currentQIndex === questions.length - 1}
                          className="codedex-btn"
                          style={{
                            padding: '8px 14px',
                            fontSize: '12px',
                            fontWeight: 900,
                            backgroundColor: '#1E293B',
                            color: '#FFFFFF',
                            border: '2px solid #000000',
                            boxShadow: '3px 3px 0px #000000',
                            opacity: currentQIndex === questions.length - 1 ? 0.4 : 1,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                        >
                          <span>{isTamilUI ? 'அடுத்தது' : 'Next'}</span>
                          <ChevronRight size={16} />
                        </button>
                      </div>

                      <button
                        onClick={handleSubmitExam}
                        className="codedex-btn"
                        style={{
                          backgroundColor: '#DC2626',
                          color: '#ffffff',
                          padding: '10px 20px',
                          fontSize: '13px',
                          fontWeight: 900,
                          border: '2px solid #000000',
                          boxShadow: '4px 4px 0px #000000',
                        }}
                      >
                        {isTamilUI ? 'தேர்வை சமர்ப்பிக்கவும் (Submit)' : 'Submit Diagnostic Exam'}
                      </button>
                    </div>
                  </div>

                  {/* RIGHT: OMR PALETTE & SHIELD */}
                  <div
                    className="codedex-card"
                    style={{
                      backgroundColor: '#1E293B',
                      borderRadius: '12px',
                      border: '2px solid #000000',
                      boxShadow: '4px 4px 0px #000000',
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: 900,
                        color: '#FEF08A',
                        marginBottom: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <ShieldCheck size={16} />
                      <span>{isTamilUI ? 'விடைத்தாள் பலகை (OMR Grid)' : 'OMR Question Palette'}</span>
                    </div>

                    {/* PROGRESS STATS */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
                      <div
                        style={{
                          padding: '8px',
                          borderRadius: '8px',
                          backgroundColor: '#0F172A',
                          border: '2px solid #000000',
                          boxShadow: '2px 2px 0px #000000',
                          textAlign: 'center',
                        }}
                      >
                        <div style={{ fontSize: '18px', fontWeight: 900, color: '#FCA5A5' }}>{attemptedCount}</div>
                        <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 700 }}>
                          {isTamilUI ? 'விடையளித்தவை' : 'Attempted'}
                        </div>
                      </div>
                      <div
                        style={{
                          padding: '8px',
                          borderRadius: '8px',
                          backgroundColor: '#0F172A',
                          border: '2px solid #000000',
                          boxShadow: '2px 2px 0px #000000',
                          textAlign: 'center',
                        }}
                      >
                        <div style={{ fontSize: '18px', fontWeight: 900, color: '#CBD5E1' }}>
                          {questions.length - attemptedCount}
                        </div>
                        <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 700 }}>
                          {isTamilUI ? 'விடுபட்டவை' : 'Remaining'}
                        </div>
                      </div>
                    </div>

                    {/* 40% THRESHOLD HELPER */}
                    <div
                      style={{
                        padding: '10px',
                        borderRadius: '8px',
                        backgroundColor: '#78350F',
                        border: '2px solid #000000',
                        boxShadow: '2px 2px 0px #000000',
                        marginBottom: '16px',
                        fontSize: '11px',
                        color: '#FEF08A',
                        lineHeight: 1.4,
                      }}
                    >
                      <strong>{isTamilUI ? '40% விதிமுறை:' : '40% Rule:'}</strong>{' '}
                      {isTamilUI
                        ? 'குறைந்தபட்சம் 8 வினாக்களுக்கு (40% மதிப்பெண்) சரியாக விடையளிக்க வேண்டும்.'
                        : 'Must score minimum 40% to qualify for General Studies evaluation.'}
                    </div>

                    {/* PALETTE BUBBLES */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(5, 1fr)',
                        gap: '6px',
                        overflowY: 'auto',
                        maxHeight: '260px',
                        paddingRight: '4px',
                      }}
                    >
                      {questions.map((q, idx) => {
                        const ans = userAnswers[q.id];
                        const isCurrent = idx === currentQIndex;

                        let bubbleBg = '#0F172A';
                        let bubbleColor = '#94A3B8';
                        let bubbleShadow = '2px 2px 0px #000000';

                        if (ans === 'E') {
                          bubbleBg = '#F59E0B';
                          bubbleColor = '#000000';
                          bubbleShadow = '2.5px 2.5px 0px #000000';
                        } else if (ans) {
                          bubbleBg = '#DC2626';
                          bubbleColor = '#ffffff';
                          bubbleShadow = '2.5px 2.5px 0px #000000';
                        }

                        if (isCurrent) {
                          bubbleShadow = '3.5px 3.5px 0px #000000';
                        }

                        return (
                          <button
                            key={q.id}
                            onClick={() => {
                              arcadeAudio.play('pop');
                              setCurrentQIndex(idx);
                            }}
                            className="codedex-card"
                            style={{
                              aspectRatio: '1',
                              borderRadius: '8px',
                              backgroundColor: bubbleBg,
                              border: '2px solid #000000',
                              boxShadow: bubbleShadow,
                              color: bubbleColor,
                              fontSize: '12px',
                              fontWeight: 900,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              outline: isCurrent ? '2.5px solid #38BDF8' : 'none',
                              outlineOffset: '2px',
                              transform: isCurrent ? 'translate(-1px, -1px)' : 'none',
                              transition: 'all 0.1s ease',
                            }}
                          >
                            {idx + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                /* POST-TEST GATEKEEPER SCORECARD */
                <div>
                  {/* GATEKEEPER VERDICT BANNER */}
                  <div
                    className="codedex-card-raised"
                    style={{
                      padding: '20px',
                      borderRadius: '14px',
                      backgroundColor: diagnosticResult.isQualified ? '#064E3B' : '#7F1D1D',
                      border: '3px solid #000000',
                      boxShadow: '6px 6px 0px #000000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '24px',
                      gap: '16px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '12px',
                          backgroundColor: diagnosticResult.isQualified ? '#10B981' : '#DC2626',
                          color: '#ffffff',
                          border: '2px solid #000000',
                          boxShadow: '3px 3px 0px #000000',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {diagnosticResult.isQualified ? <CheckCircle2 size={32} /> : <AlertTriangle size={32} />}
                      </div>

                      <div>
                        <div
                          className="font-headline"
                          style={{
                            fontSize: '20px',
                            fontWeight: 900,
                            color: '#ffffff',
                          }}
                        >
                          {diagnosticResult.isQualified
                            ? isTamilUI
                              ? '✓ தகுதி பெற்றார் (QUALIFIED FOR GS EVALUATION)'
                              : '✓ QUALIFIED: PASSED 40% ELIGIBILITY GATE'
                            : isTamilUI
                            ? '⚠ தகுதி பெறவில்லை (DISQUALIFIED UNDER G.O. 133)'
                            : '⚠ DISQUALIFIED: FAILED 40% ELIGIBILITY GATE'}
                        </div>
                        <p style={{ fontSize: '13px', color: '#FEF08A', margin: '4px 0 0 0', fontWeight: 600 }}>
                          {diagnosticResult.isQualified
                            ? isTamilUI
                              ? 'வாழ்த்துகள்! நீங்கள் 40% தகுதி வரம்பைத் தாண்டியுள்ளீர்கள். உங்கள் முதன்மைத் தேர்வு / பொது அறிவுத்தாள் மதிப்பீட்டிற்குத் தகுதி பெற்றுள்ளது.'
                              : 'Candidate satisfied statutory 40% requirement. General Studies Paper II/III/IV will be evaluated.'
                            : isTamilUI
                            ? 'கவனம்: நீங்கள் குறைந்தபட்சம் 40% மதிப்பெண் பெறவில்லை. அரசமைப்பு விதிப்படி உங்கள் பொது அறிவு விடைத்தாள் மதிப்பீடு செய்யப்படாது!'
                            : 'Score fell below mandatory 40% cutoff. Under official TNPSC rules, candidate is disqualified.'}
                        </p>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div
                        className="font-headline"
                        style={{
                          fontSize: '34px',
                          fontWeight: 900,
                          color: '#ffffff',
                        }}
                      >
                        {diagnosticResult.percentage}%
                      </div>
                      <div style={{ fontSize: '12px', color: '#FEF08A', fontWeight: 700 }}>
                        {diagnosticResult.rawMarks} / {diagnosticResult.maxMarks} {isTamilUI ? 'மதிப்பெண்கள்' : 'Marks'}
                      </div>
                    </div>
                  </div>

                  {/* SCORECARD METRICS GRID */}
                  <div
                    className="aspire-grid-4"
                    style={{
                      gap: '12px',
                      marginBottom: '24px',
                    }}
                  >
                    <div
                      className="codedex-card"
                      style={{
                        padding: '14px',
                        borderRadius: '10px',
                        backgroundColor: '#1E293B',
                        border: '2px solid #000000',
                        boxShadow: '3px 3px 0px #000000',
                      }}
                    >
                      <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 700 }}>
                        {isTamilUI ? 'சரியான விடைகள்' : 'Correct Answers'}
                      </div>
                      <div style={{ fontSize: '22px', fontWeight: 900, color: '#34D399' }}>
                        {diagnosticResult.correctCount} / {diagnosticResult.totalQuestions}
                      </div>
                    </div>

                    <div
                      className="codedex-card"
                      style={{
                        padding: '14px',
                        borderRadius: '10px',
                        backgroundColor: '#1E293B',
                        border: '2px solid #000000',
                        boxShadow: '3px 3px 0px #000000',
                      }}
                    >
                      <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 700 }}>
                        {isTamilUI ? 'தவறான விடைகள்' : 'Wrong Answers'}
                      </div>
                      <div style={{ fontSize: '22px', fontWeight: 900, color: '#F87171' }}>
                        {diagnosticResult.wrongCount}
                      </div>
                    </div>

                    <div
                      className="codedex-card"
                      style={{
                        padding: '14px',
                        borderRadius: '10px',
                        backgroundColor: '#1E293B',
                        border: '2px solid #000000',
                        boxShadow: '3px 3px 0px #000000',
                      }}
                    >
                      <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 700 }}>
                        {isTamilUI ? 'விடை தெரியவில்லை (Option E)' : 'Option E Count'}
                      </div>
                      <div style={{ fontSize: '22px', fontWeight: 900, color: '#FBBF24' }}>
                        {diagnosticResult.optionECount}
                      </div>
                    </div>

                    <div
                      className="codedex-card"
                      style={{
                        padding: '14px',
                        borderRadius: '10px',
                        backgroundColor: '#1E293B',
                        border: '2px solid #000000',
                        boxShadow: '3px 3px 0px #000000',
                      }}
                    >
                      <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 700 }}>
                        {isTamilUI ? 'தகுதி நிலை' : 'Gate Status'}
                      </div>
                      <div
                        style={{
                          fontSize: '18px',
                          fontWeight: 900,
                          color: diagnosticResult.isQualified ? '#34D399' : '#F87171',
                        }}
                      >
                        {diagnosticResult.isQualified ? 'QUALIFIED' : 'DISQUALIFIED'}
                      </div>
                    </div>
                  </div>

                  {/* SECTIONAL MASTERY BREAKDOWN */}
                  <h4 className="font-headline" style={{ fontSize: '15px', fontWeight: 900, marginBottom: '12px', color: '#ffffff' }}>
                    {isTamilUI ? 'பகுதிவாரியான தேர்ச்சி விவரம் (Sectional Breakdown)' : 'Sectional Performance'}
                  </h4>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '24px' }}>
                    {Object.values(diagnosticResult.partBreakdown).map((sec, idx) => (
                      <div
                        key={idx}
                        className="codedex-card"
                        style={{
                          padding: '14px',
                          borderRadius: '10px',
                          backgroundColor: '#1E293B',
                          border: '2px solid #000000',
                          boxShadow: '3px 3px 0px #000000',
                        }}
                      >
                        <div style={{ fontSize: '13px', fontWeight: 900, color: '#ffffff', marginBottom: '6px' }}>
                          {sec.part}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94A3B8' }}>
                          <span>{isTamilUI ? 'மதிப்பெண்:' : 'Score:'}</span>
                          <strong style={{ color: '#FCA5A5' }}>
                            {sec.marksObtained} / {sec.maxMarks}
                          </strong>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94A3B8', marginTop: '4px' }}>
                          <span>{isTamilUI ? 'துல்லியம்:' : 'Accuracy:'}</span>
                          <strong style={{ color: sec.accuracyRate >= 50 ? '#34D399' : '#F87171' }}>
                            {sec.accuracyRate}%
                          </strong>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* REMEDIATION RECOMMENDATIONS */}
                  {diagnosticResult.prescribedRemediation.length > 0 && (
                    <div
                      className="codedex-card"
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        backgroundColor: '#1E293B',
                        border: '2px solid #000000',
                        boxShadow: '4px 4px 0px #000000',
                        marginBottom: '24px',
                      }}
                    >
                      <h4
                        className="font-headline"
                        style={{ fontSize: '14px', fontWeight: 900, color: '#FEF08A', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}
                      >
                        <Sparkles size={16} />
                        <span>{isTamilUI ? 'சமச்சீர் கல்வி முன்னுரிமைப் பாடங்கள் (Targeted Remediation)' : 'Samacheer Revision Tasks'}</span>
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {diagnosticResult.prescribedRemediation.map((rem, i) => (
                          <div
                            key={i}
                            className="codedex-card"
                            style={{
                              padding: '10px 12px',
                              borderRadius: '8px',
                              backgroundColor: '#0F172A',
                              border: '1.5px solid #000000',
                              boxShadow: '2px 2px 0px #000000',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}
                          >
                            <div>
                              <div style={{ fontSize: '13px', fontWeight: 800, color: '#ffffff' }}>{rem.unitTitle}</div>
                              <div style={{ fontSize: '11px', color: '#94A3B8' }}>{rem.actionTa}</div>
                            </div>
                            <span
                              style={{
                                fontSize: '11px',
                                fontWeight: 900,
                                backgroundColor: '#7F1D1D',
                                color: '#FECACA',
                                padding: '3px 8px',
                                borderRadius: '6px',
                                border: '1px solid #000000',
                              }}
                            >
                              {rem.samacheerBook}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* QUESTION REVIEW TRACE */}
                  <h4 className="font-headline" style={{ fontSize: '15px', fontWeight: 900, marginBottom: '12px', color: '#ffffff' }}>
                    {isTamilUI ? 'வினா ஆய்வு & சமச்சீர் விளக்கங்கள் (Detailed Question Trace)' : 'Question Trace & Explanations'}
                  </h4>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                    {questions.map((q, idx) => {
                      const userAns = userAnswers[q.id];
                      const isCorrect = userAns === q.correctOption;
                      const isOptE = userAns === 'E';

                      return (
                        <div
                          key={q.id}
                          className="codedex-card"
                          style={{
                            padding: '14px 16px',
                            borderRadius: '10px',
                            backgroundColor: '#1E293B',
                            border: '2px solid #000000',
                            boxShadow: '3px 3px 0px #000000',
                            borderLeft: isCorrect
                              ? '6px solid #10B981'
                              : isOptE
                              ? '6px solid #F59E0B'
                              : '6px solid #EF4444',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                            <span style={{ fontSize: '12px', fontWeight: 800, color: '#94A3B8' }}>
                              #{idx + 1} • {q.topic}
                            </span>
                            <span
                              style={{
                                fontSize: '11px',
                                fontWeight: 900,
                                color: isCorrect ? '#34D399' : isOptE ? '#FBBF24' : '#F87171',
                              }}
                            >
                              {isCorrect ? '✓ CORRECT' : isOptE ? 'OPTION E' : '✗ WRONG'}
                            </span>
                          </div>

                          <div style={{ fontSize: '14px', fontWeight: 800, color: '#ffffff', marginBottom: '6px' }}>
                            {q.questionTa}
                          </div>

                          <div style={{ fontSize: '12px', color: '#6EE7B7', marginBottom: '4px' }}>
                            <strong>{isTamilUI ? 'சரியான விடை:' : 'Correct:'}</strong> {q.correctOption} —{' '}
                            {q.options.find((o) => o.id === q.correctOption)?.textTa}
                          </div>

                          <div style={{ fontSize: '12px', color: '#CBD5E1', lineHeight: 1.5 }}>
                            <strong>{isTamilUI ? 'விளக்கம்:' : 'Explanation:'}</strong> {q.explanationTa}
                          </div>

                          <div style={{ fontSize: '11px', color: '#93C5FD', marginTop: '6px', fontWeight: 600 }}>
                            📖 {q.samacheerCitation} {q.grammaticalRule ? `• விதி: ${q.grammaticalRule}` : ''}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    onClick={handleRetakeExam}
                    className="codedex-btn"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      fontSize: '13px',
                      fontWeight: 900,
                      backgroundColor: '#1E293B',
                      color: '#ffffff',
                      border: '2px solid #000000',
                      boxShadow: '3px 3px 0px #000000',
                    }}
                  >
                    <RotateCcw size={16} />
                    <span>{isTamilUI ? 'மீண்டும் தேர்வு எழுதுக' : 'Retake Diagnostic Exam'}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: GRAMMAR & SANDHI STUDIO */}
          {activeTab === 'GRAMMAR_SANDHI' && (
            <div>
              {/* TOP INTRO & INTERACTIVE DRILL */}
              <div
                className="codedex-card-raised"
                style={{
                  padding: '18px',
                  borderRadius: '12px',
                  backgroundColor: '#1E293B',
                  border: '3px solid #000000',
                  boxShadow: '5px 5px 0px #000000',
                  marginBottom: '20px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Sparkles size={18} color="#FBBF24" />
                    <h3 className="font-headline" style={{ fontSize: '15px', fontWeight: 900, color: '#FEF08A', margin: 0 }}>
                      {isTamilUI ? 'வல்லினம் மிகும் & மிகா இடங்கள் — நேரடிப் பயிற்சி' : 'Interactive Sandhi Fast Drill'}
                    </h3>
                  </div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 900,
                      backgroundColor: '#78350F',
                      color: '#FEF08A',
                      padding: '2px 8px',
                      borderRadius: '6px',
                      border: '1.5px solid #000000',
                    }}
                  >
                    {sandhiDrillIndex + 1} / {drillItems.length}
                  </span>
                </div>

                <div
                  className="codedex-card"
                  style={{
                    backgroundColor: '#0F172A',
                    borderRadius: '10px',
                    border: '2px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                    padding: '16px',
                    textAlign: 'center',
                    marginBottom: '14px',
                  }}
                >
                  <div style={{ fontSize: '22px', fontWeight: 900, color: '#ffffff', letterSpacing: '0.5px' }}>
                    {currentDrill.phrase}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => handleAnswerDrill('MIGUM')}
                    className="codedex-btn"
                    style={{
                      backgroundColor: '#10B981',
                      color: '#ffffff',
                      border: '2px solid #000000',
                      boxShadow: '3px 3px 0px #000000',
                      padding: '8px 20px',
                      fontSize: '13px',
                      fontWeight: 900,
                    }}
                  >
                    {isTamilUI ? 'வல்லினம் மிகும் (Geminate)' : 'Plosive Geminates'}
                  </button>
                  <button
                    onClick={() => handleAnswerDrill('MIGAADHU')}
                    className="codedex-btn"
                    style={{
                      backgroundColor: '#EF4444',
                      color: '#ffffff',
                      border: '2px solid #000000',
                      boxShadow: '3px 3px 0px #000000',
                      padding: '8px 20px',
                      fontSize: '13px',
                      fontWeight: 900,
                    }}
                  >
                    {isTamilUI ? 'வல்லினம் மிகாது (Never)' : 'No Gemination'}
                  </button>
                </div>

                {drillFeedback && (
                  <div
                    className="codedex-card"
                    style={{
                      fontSize: '13px',
                      backgroundColor: '#0F172A',
                      border: '2px solid #000000',
                      boxShadow: '2px 2px 0px #000000',
                      color: drillFeedback.startsWith('✓') ? '#34D399' : '#FCA5A5',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      textAlign: 'center',
                      fontWeight: 800,
                      marginTop: '8px',
                    }}
                  >
                    {drillFeedback}
                  </div>
                )}

                <div style={{ textAlign: 'center', marginTop: '12px' }}>
                  <button
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setDrillFeedback(null);
                      setSandhiDrillIndex((prev) => (prev + 1) % drillItems.length);
                    }}
                    className="codedex-btn"
                    style={{
                      backgroundColor: '#334155',
                      border: '1.5px solid #000000',
                      boxShadow: '2px 2px 0px #000000',
                      color: '#93C5FD',
                      padding: '6px 14px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {isTamilUI ? 'அடுத்த பயிற்சிக்குச் செல் ⟶' : 'Next Drill ⟶'}
                  </button>
                </div>
              </div>

              {/* FILTER BUTTONS */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    setSandhiFilter('ALL');
                  }}
                  className="codedex-btn"
                  style={{
                    padding: '6px 14px',
                    fontSize: '12px',
                    fontWeight: 900,
                    backgroundColor: sandhiFilter === 'ALL' ? '#F59E0B' : '#1E293B',
                    color: sandhiFilter === 'ALL' ? '#000000' : '#CBD5E1',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  {isTamilUI ? 'அனைத்து விதிகள்' : 'All Rules'}
                </button>
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    setSandhiFilter('VALLINAM_MIGUM');
                  }}
                  className="codedex-btn"
                  style={{
                    padding: '6px 14px',
                    fontSize: '12px',
                    fontWeight: 900,
                    backgroundColor: sandhiFilter === 'VALLINAM_MIGUM' ? '#10B981' : '#1E293B',
                    color: sandhiFilter === 'VALLINAM_MIGUM' ? '#000000' : '#CBD5E1',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  {isTamilUI ? 'வல்லினம் மிகும் இடங்கள்' : 'Vallinam Migum'}
                </button>
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    setSandhiFilter('VALLINAM_MIGAADHU');
                  }}
                  className="codedex-btn"
                  style={{
                    padding: '6px 14px',
                    fontSize: '12px',
                    fontWeight: 900,
                    backgroundColor: sandhiFilter === 'VALLINAM_MIGAADHU' ? '#EF4444' : '#1E293B',
                    color: sandhiFilter === 'VALLINAM_MIGAADHU' ? '#ffffff' : '#CBD5E1',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  {isTamilUI ? 'வல்லினம் மிகா இடங்கள்' : 'Vallinam Migaadhu'}
                </button>
              </div>

              {/* RULES LIST */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px' }}>
                {filteredSandhiRules.map((rule) => {
                  const isMigum = rule.ruleType === 'VALLINAM_MIGUM';

                  return (
                    <div
                      key={rule.id}
                      className="codedex-card"
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        backgroundColor: '#1E293B',
                        border: '2px solid #000000',
                        boxShadow: '4px 4px 0px #000000',
                        borderLeft: isMigum ? '6px solid #10B981' : '6px solid #EF4444',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 900,
                            padding: '3px 8px',
                            borderRadius: '4px',
                            backgroundColor: isMigum ? '#064E3B' : '#7F1D1D',
                            color: isMigum ? '#6EE7B7' : '#FECACA',
                            border: '1px solid #000000',
                          }}
                        >
                          {isMigum ? 'மிகும்' : 'மிகாது'}
                        </span>
                        <code
                          style={{
                            fontSize: '11px',
                            color: '#FEF08A',
                            backgroundColor: '#0F172A',
                            padding: '3px 8px',
                            borderRadius: '4px',
                            border: '1px solid #000000',
                            fontWeight: 700,
                          }}
                        >
                          {rule.formula}
                        </code>
                      </div>

                      <h4 style={{ fontSize: '15px', fontWeight: 900, color: '#ffffff', marginBottom: '4px' }}>
                        {rule.titleTa}
                      </h4>
                      <div style={{ fontSize: '11px', color: '#94A3B8', marginBottom: '10px', fontWeight: 600 }}>
                        {rule.titleEn}
                      </div>

                      <p style={{ fontSize: '12px', color: '#CBD5E1', lineHeight: 1.5, marginBottom: '12px' }}>
                        {rule.explanationTa}
                      </p>

                      <div
                        className="codedex-card"
                        style={{
                          backgroundColor: '#0F172A',
                          borderRadius: '8px',
                          border: '1.5px solid #000000',
                          padding: '10px',
                          fontSize: '11px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                        }}
                      >
                        {rule.examples.map((ex, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                            <div>
                              <span style={{ color: '#34D399', fontWeight: 900 }}>✓ {ex.correct}</span>
                              <span style={{ color: '#94A3B8', marginLeft: '8px' }}>
                                (✗ <del>{ex.incorrect}</del>)
                              </span>
                            </div>
                            <span style={{ color: '#94A3B8', fontSize: '10px', fontWeight: 600 }}>{ex.explanationTa}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: ADMINISTRATIVE GLOSSARY */}
          {activeTab === 'GLOSSARY' && (
            <div>
              {/* SEARCH INPUT */}
              <div
                style={{
                  position: 'relative',
                  marginBottom: '20px',
                }}
              >
                <Search
                  size={18}
                  style={{
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#94A3B8',
                  }}
                />
                <input
                  type="text"
                  placeholder={
                    isTamilUI
                      ? 'ஆங்கிலம் அல்லது தமிழ் கலைச்சொல்லைத் தேடுக (எ.கா: Ordinance, Affidavit, அரசிதழ்)...'
                      : 'Search administrative terms (e.g., Ordinance, Affidavit, Gazette, Protocol)...'
                  }
                  value={glossarySearch}
                  onChange={(e) => setGlossarySearch(e.target.value)}
                  className="codedex-card"
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 42px',
                    borderRadius: '10px',
                    backgroundColor: '#1E293B',
                    border: '2px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                    color: '#ffffff',
                    fontSize: '13px',
                    outline: 'none',
                    fontWeight: 600,
                  }}
                />
              </div>

              {/* GLOSSARY CARDS */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px' }}>
                {filteredGlossary.map((term) => (
                  <div
                    key={term.id}
                    className="codedex-card"
                    style={{
                      padding: '16px',
                      borderRadius: '12px',
                      backgroundColor: '#1E293B',
                      border: '2px solid #000000',
                      boxShadow: '4px 4px 0px #000000',
                      borderLeft: '6px solid #10B981',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span
                        className="font-headline"
                        style={{ fontSize: '16px', fontWeight: 900, color: '#34D399' }}
                      >
                        {term.englishTerm}
                      </span>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 800,
                          backgroundColor: '#064E3B',
                          color: '#6EE7B7',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          border: '1px solid #000000',
                        }}
                      >
                        {term.departmentContext.split('&')[0]}
                      </span>
                    </div>

                    <div style={{ fontSize: '15px', fontWeight: 900, color: '#ffffff', marginBottom: '6px' }}>
                      {term.officialTamilTerm}
                    </div>

                    <div
                      style={{
                        fontSize: '11px',
                        color: '#FECACA',
                        backgroundColor: '#7F1D1D',
                        padding: '4px 8px',
                        borderRadius: '6px',
                        border: '1px solid #000000',
                        marginBottom: '10px',
                        display: 'inline-block',
                        fontWeight: 700,
                      }}
                    >
                      ⚠ பொதுவான தவறு: <del>{term.commonMistakeTa}</del>
                    </div>

                    <div
                      className="codedex-card"
                      style={{
                        fontSize: '11px',
                        color: '#94A3B8',
                        backgroundColor: '#0F172A',
                        border: '1.5px solid #000000',
                        padding: '8px 10px',
                        borderRadius: '6px',
                        lineHeight: 1.4,
                      }}
                    >
                      <div style={{ color: '#E2E8F0', marginBottom: '2px', fontWeight: 700 }}>{term.exampleSentenceTa}</div>
                      <div style={{ color: '#94A3B8' }}>{term.exampleSentenceEn}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: LITERATURE & SCHOLARS */}
          {activeTab === 'LITERATURE_SCHOLARS' && (
            <div>
              <div
                className="codedex-card"
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  backgroundColor: '#1E293B',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  marginBottom: '18px',
                  fontSize: '12px',
                  color: '#93C5FD',
                  fontWeight: 700,
                }}
              >
                💡{' '}
                {isTamilUI
                  ? 'பகுதி "இ" பாடத்திட்டம்: 19 மற்றும் 20-ஆம் நூற்றாண்டு தமிழறிஞர்கள், இதழியல் முன்னோடிகள் மற்றும் தனித்தமிழ் இயக்கச் சான்றோர்களின் முக்கியத் தகவல்கள்.'
                  : 'Part C Syllabus: 19th & 20th century Tamil scholars, journalistic pioneers, and Pure Tamil movement leaders.'}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {scholars.map((sch) => (
                  <div
                    key={sch.id}
                    className="codedex-card"
                    style={{
                      padding: '18px',
                      borderRadius: '14px',
                      backgroundColor: '#1E293B',
                      border: '2px solid #000000',
                      boxShadow: '4px 4px 0px #000000',
                      borderLeft: '6px solid #2563EB',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                      <div>
                        <h4 style={{ fontSize: '16px', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                          {sch.nameTa}
                        </h4>
                        <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 600 }}>
                          {sch.nameEn} • {sch.eraOrPeriod}
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {sch.distinguishedTitles.map((t, idx) => (
                          <span
                            key={idx}
                            style={{
                              fontSize: '10px',
                              fontWeight: 900,
                              backgroundColor: '#1E3A8A',
                              color: '#93C5FD',
                              padding: '2px 8px',
                              borderRadius: '6px',
                              border: '1px solid #000000',
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* MAJOR WORKS */}
                    <div style={{ marginBottom: '10px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 800, color: '#94A3B8', marginBottom: '4px' }}>
                        {isTamilUI ? 'முக்கியப் படைப்புகள் / பதிப்புகள்:' : 'Major Works / Editions:'}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {sch.majorWorks.map((w, idx) => (
                          <span
                            key={idx}
                            style={{
                              fontSize: '11px',
                              backgroundColor: '#0F172A',
                              color: '#E2E8F0',
                              padding: '3px 8px',
                              borderRadius: '4px',
                              border: '1.5px solid #000000',
                              fontWeight: 700,
                            }}
                          >
                            {w}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* FAMOUS QUOTES */}
                    <div
                      className="codedex-card"
                      style={{
                        backgroundColor: '#0F172A',
                        borderLeft: '4px solid #F59E0B',
                        border: '1.5px solid #000000',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        marginBottom: '8px',
                      }}
                    >
                      {sch.keyQuotes.map((q, idx) => (
                        <div key={idx} style={{ fontSize: '12px', fontStyle: 'italic', color: '#FEF08A', fontWeight: 600 }}>
                          "{q}"
                        </div>
                      ))}
                    </div>

                    <div style={{ fontSize: '11px', color: '#A7F3D0', fontWeight: 700 }}>
                      <strong>{isTamilUI ? 'தேர்வு முக்கியத்துவம்:' : 'Exam Focus:'}</strong> {sch.examSignificanceTa}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
