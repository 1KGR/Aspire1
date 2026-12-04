import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { MockTest } from '../../types';
import { SAMPLE_MOCK_TESTS } from '../../data/questionBank';
import { PracticeIntelligenceService } from '../../services/practiceIntelligenceService';
import { OmrBubbleSheet } from '../study/OmrBubbleSheet';
import { SamacheerCitationBadge } from '../common/SamacheerCitationBadge';
import { X } from 'lucide-react';

export const MockSimulationPage: React.FC = () => {
  const {
    activeMockTest,
    submitMockTestResult,
    learningLanguage,
    uiLanguage,
    setScreen,
  } = useApp();

  const isTamil = learningLanguage === 'ta';
  const isUiTamil = uiLanguage === 'ta';

  const mock: MockTest = activeMockTest || SAMPLE_MOCK_TESTS[0];

  // Mock test states
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [markedForReview, setMarkedForReview] = useState<Set<string>>(new Set());
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(mock.durationMinutes * 60);
  const [isPaletteOpen, setIsPaletteOpen] = useState<boolean>(false);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [isOmrMode, setIsOmrMode] = useState<boolean>(false);
  const [bookletSeries, setBookletSeries] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [mobileOmrTab, setMobileOmrTab] = useState<'question' | 'omr'>('question');

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeftSeconds(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinalSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const currentQ = mock.questions[currentIndex];

  const handleSelectOption = (optIndex: number) => {
    if (!currentQ) return;
    setUserAnswers(prev => ({ ...prev, [currentQ.id]: optIndex }));
  };

  const handleClearResponse = () => {
    if (!currentQ) return;
    setUserAnswers(prev => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
  };

  const handleToggleMarkReview = () => {
    if (!currentQ) return;
    setMarkedForReview(prev => {
      const next = new Set(prev);
      if (next.has(currentQ.id)) next.delete(currentQ.id);
      else next.add(currentQ.id);
      return next;
    });
  };

  const numericToLetter: Record<number, 'A' | 'B' | 'C' | 'D' | 'E'> = {
    0: 'A',
    1: 'B',
    2: 'C',
    3: 'D',
    4: 'E',
  };
  const letterToNumeric: Record<'A' | 'B' | 'C' | 'D' | 'E', number> = {
    A: 0,
    B: 1,
    C: 2,
    D: 3,
    E: 4,
  };

  const omrAnswers = useMemo(() => {
    const res: Record<string, 'A' | 'B' | 'C' | 'D' | 'E'> = {};
    for (const [qid, val] of Object.entries(userAnswers)) {
      if (val !== undefined && numericToLetter[val]) {
        res[qid] = numericToLetter[val];
      }
    }
    return res;
  }, [userAnswers]);

  const handleOmrSelectOption = (questionId: string, option: 'A' | 'B' | 'C' | 'D' | 'E') => {
    const num = letterToNumeric[option];
    if (num !== undefined) {
      setUserAnswers(prev => ({ ...prev, [questionId]: num }));
    }
  };

  const handleFinalSubmit = () => {
    const timeSpent = mock.durationMinutes * 60 - timeLeftSeconds;
    const result = PracticeIntelligenceService.evaluateMock(
      mock,
      userAnswers,
      markedForReview,
      timeSpent
    );
    submitMockTestResult(result);
  };

  // Timer formatting
  const minutes = Math.floor(timeLeftSeconds / 60);
  const seconds = timeLeftSeconds % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const isUrgent = timeLeftSeconds < 180; // under 3 mins

  // Statistics
  const answeredCount = Object.keys(userAnswers).length;
  const reviewCount = markedForReview.size;
  const unansweredCount = mock.questions.length - answeredCount;

  if (!currentQ) return null;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', paddingBottom: '90px' }}>
      {/* EXAM SIMULATION TOP HEADER */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          borderBottom: '3px solid #000000',
          boxShadow: '0 4px 0 #000000',
          padding: '12px 16px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
          color: '#F8FAFC',
        }}
      >
        <div>
          <span
            className="codedex-pill"
            style={{
              fontSize: '10px',
              fontWeight: 900,
              color: '#000000',
              backgroundColor: '#FFC759',
              border: '2px solid #000000',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              padding: '2px 8px',
              display: 'inline-block',
              marginBottom: '4px',
            }}
          >
            {mock.category === 'FULL_MOCK' ? 'OFFICIAL SIMULATION' : 'SECTIONAL MOCK'}
          </span>
          <h1 style={{ fontSize: '15px', fontWeight: 900, margin: 0, color: '#F8FAFC' }}>
            {isUiTamil ? mock.titleTa : mock.titleEn}
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          {/* Timer Display */}
          <div
            style={{
              padding: '6px 12px',
              borderRadius: '10px',
              backgroundColor: isUrgent ? '#3B0D12' : '#151C33',
              border: isUrgent ? '2px solid #EF4444' : '2px solid #000000',
              boxShadow: '3px 3px 0px #000000',
              color: isUrgent ? '#FCA5A5' : '#F8FAFC',
              fontFamily: 'monospace',
              fontSize: '15px',
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>⏱</span>
            <span>{timeFormatted}</span>
          </div>

          {/* OMR Simulator Mode Toggle */}
          <button
            onClick={() => setIsOmrMode(prev => !prev)}
            className={`codedex-btn ${isOmrMode ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
            style={{
              padding: '6px 12px',
              borderRadius: '10px',
              fontSize: '12px',
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <span>📝</span>
            <span>{isOmrMode ? (isUiTamil ? 'OMR இயங்குகிறது' : 'OMR Active') : (isUiTamil ? 'OMR பயன்முறை' : 'OMR Mode')}</span>
          </button>

          {/* Booklet Series Selector (when OMR mode active) */}
          {isOmrMode && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: '#0B101E', padding: '4px 8px', borderRadius: '10px', border: '2px solid #000000' }}>
              <span style={{ fontSize: '10px', fontWeight: 900, color: '#FFC759', marginRight: '2px' }}>SERIES:</span>
              {(['A', 'B', 'C', 'D'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setBookletSeries(s)}
                  style={{
                    padding: '3px 7px',
                    borderRadius: '6px',
                    fontSize: '10px',
                    fontWeight: 900,
                    border: bookletSeries === s ? '1.5px solid #000000' : 'none',
                    cursor: 'pointer',
                    backgroundColor: bookletSeries === s ? '#FFC759' : 'transparent',
                    color: bookletSeries === s ? '#000000' : '#CBD5E1',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Question Palette Trigger */}
          <button
            onClick={() => setIsPaletteOpen(prev => !prev)}
            className="codedex-btn codedex-btn-cyan"
            style={{
              padding: '6px 12px',
              borderRadius: '10px',
              fontSize: '12px',
              fontWeight: 900,
            }}
          >
            📋 {isUiTamil ? 'வினா பட்டியல்' : 'Palette'}
          </button>

          {/* Submit Test Button */}
          <button
            onClick={() => setShowSubmitModal(true)}
            className="codedex-btn codedex-btn-gold"
            style={{
              padding: '6px 14px',
              borderRadius: '10px',
              fontSize: '12px',
              fontWeight: 900,
            }}
          >
            {isUiTamil ? 'முடிக்க' : 'Submit'}
          </button>
        </div>
      </header>

      {/* QUESTION WORKSPACE */}
      <main
        style={{
          maxWidth: isOmrMode ? '1320px' : '780px',
          margin: '0 auto',
          padding: '20px 16px 100px 16px',
          transition: 'max-width 0.25s ease',
        }}
      >
        {/* Mobile OMR View Switcher */}
        {isOmrMode && (
          <div className="flex lg:hidden items-center justify-center p-1 bg-black/40 rounded-xl mb-4 border border-white/10 max-w-sm mx-auto">
            <button
              onClick={() => setMobileOmrTab('question')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                mobileOmrTab === 'question'
                  ? 'bg-[#D6A84F] text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              📖 {isUiTamil ? 'வினா பார்வை' : 'Question View'}
            </button>
            <button
              onClick={() => setMobileOmrTab('omr')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                mobileOmrTab === 'omr'
                  ? 'bg-[#D6A84F] text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              📝 {isUiTamil ? 'முழு OMR தாள்' : 'Full OMR Sheet'}
            </button>
          </div>
        )}

        <div className={isOmrMode ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start' : ''}>
          {/* Question Workspace Column */}
          <div className={isOmrMode ? `col-span-12 lg:col-span-7 ${mobileOmrTab === 'omr' ? 'hidden lg:block' : 'block'}` : ''}>
        {/* Sub-header with Q info & Mark Review */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              className="codedex-pill"
              style={{
                fontSize: '12px',
                fontWeight: 900,
                backgroundColor: '#FFC759',
                color: '#000000',
                border: '2px solid #000000',
                padding: '3px 10px',
              }}
            >
              {isUiTamil ? 'வினா' : 'Question'} {currentIndex + 1} / {mock.questions.length}
            </span>
            <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--text-secondary, #CBD5E1)' }}>
              ({currentQ.concept})
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleToggleMarkReview}
              className={`codedex-btn ${markedForReview.has(currentQ.id) ? 'codedex-btn-purple' : 'codedex-btn-dark'}`}
              style={{
                padding: '6px 12px',
                borderRadius: '10px',
                fontSize: '12px',
                fontWeight: 800,
              }}
            >
              ★ {markedForReview.has(currentQ.id) ? (isUiTamil ? 'பரிசீலனைக்கு குறிக்கப்பட்டது' : 'Marked for Review') : (isUiTamil ? 'பரிசீலனைக்கு குறிக்க' : 'Mark for Review')}
            </button>

            {userAnswers[currentQ.id] !== undefined && (
              <button
                onClick={handleClearResponse}
                className="codedex-btn codedex-btn-dark"
                style={{
                  padding: '6px 12px',
                  borderRadius: '10px',
                  fontSize: '11.5px',
                  fontWeight: 800,
                }}
              >
                {isUiTamil ? 'அழிக்க' : 'Clear'}
              </button>
            )}
          </div>
        </div>

        {/* Question Stem Box */}
        <div
          style={{
            backgroundColor: 'var(--codedex-surface, #0E1424)',
            border: '3px solid #000000',
            borderRadius: '18px',
            padding: '20px',
            marginBottom: '20px',
            boxShadow: '6px 6px 0px #000000',
            color: '#F8FAFC',
          }}
        >
          <h2
            style={{
              fontSize: '16px',
              fontWeight: 800,
              lineHeight: isTamil ? '1.8' : '1.5',
              margin: '0 0 16px 0',
              color: '#F8FAFC',
            }}
          >
            {isTamil ? currentQ.questionTa : currentQ.questionEn}
          </h2>

          {/* Statement based */}
          {currentQ.questionType === 'STATEMENT_BASED' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              {(isTamil ? currentQ.statementsTa : currentQ.statementsEn)?.map((stmt, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#151C33',
                    border: '2px solid #000000',
                    borderRadius: '10px',
                    padding: '10px 12px',
                    fontSize: '13.5px',
                    lineHeight: isTamil ? '1.75' : '1.45',
                    color: '#F8FAFC',
                  }}
                >
                  <strong style={{ color: '#FFC759', marginRight: '6px' }}>{idx + 1}.</strong>
                  {stmt}
                </div>
              ))}
            </div>
          )}

          {/* Match the following */}
          {currentQ.questionType === 'MATCH_FOLLOWING' && (
            <div style={{ marginBottom: '16px', backgroundColor: '#151C33', border: '2px solid #000000', padding: '12px', borderRadius: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px', fontWeight: 900, color: '#FFC759' }}>
                <div>List I</div>
                <div>List II</div>
              </div>
              {(isTamil ? currentQ.matchPairsTa : currentQ.matchPairsEn)?.map((pair, idx) => (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '13px', marginTop: '6px', color: '#E2E8F0' }}>
                  <div>{pair.left}</div>
                  <div>{pair.right}</div>
                </div>
              ))}
            </div>
          )}

          {/* Assertion & Reason */}
          {currentQ.questionType === 'ASSERTION_REASON' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              <div style={{ border: '2px solid #000000', borderLeft: '5px solid #FFC759', borderRadius: '10px', padding: '10px 12px', backgroundColor: '#151C33' }}>
                <span style={{ fontSize: '11px', fontWeight: 900, color: '#FFC759' }}>Assertion (A): </span>
                <span style={{ fontSize: '13px', color: '#F8FAFC' }}>{isTamil ? currentQ.assertionTa : currentQ.assertionEn}</span>
              </div>
              <div style={{ border: '2px solid #000000', borderLeft: '5px solid #38BDF8', borderRadius: '10px', padding: '10px 12px', backgroundColor: '#151C33' }}>
                <span style={{ fontSize: '11px', fontWeight: 900, color: '#38BDF8' }}>Reason (R): </span>
                <span style={{ fontSize: '13px', color: '#F8FAFC' }}>{isTamil ? currentQ.reasonTa : currentQ.reasonEn}</span>
              </div>
            </div>
          )}
        </div>

        {/* TNSCERT Samacheer Kalvi Official Curriculum Citation */}
        <div style={{ marginBottom: '18px' }}>
          <SamacheerCitationBadge conceptQuery={currentQ.concept || currentQ.topicId || 'fundamental-rights'} />
        </div>

        {/* Options List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
          {(() => {
            const rawOpts = isTamil ? currentQ.optionsTa : currentQ.optionsEn;
            const fullOpts = rawOpts.length === 4
              ? [...rawOpts, isTamil ? 'விடை தெரியவில்லை (Answer not known)' : 'Answer not known (விடை தெரியவில்லை)']
              : rawOpts;

            return fullOpts.map((optText, optIdx) => {
              const letter = ['A', 'B', 'C', 'D', 'E'][optIdx] || String.fromCharCode(65 + optIdx);
              const isSelected = userAnswers[currentQ.id] === optIdx;

              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className="codedex-card"
                  style={{
                    width: '100%',
                    minHeight: '52px',
                    padding: '12px 16px',
                    borderRadius: '14px',
                    backgroundColor: isSelected ? '#151C33' : 'var(--codedex-surface, #0E1424)',
                    border: isSelected ? '2.5px solid #FFC759' : '2.5px solid #000000',
                    borderLeft: isSelected ? '6px solid #FFC759' : '2.5px solid #000000',
                    color: '#F8FAFC',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '4px 4px 0px #FFC759' : '4px 4px 0px #000000',
                  }}
                >
                  <div
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '8px',
                      backgroundColor: isSelected ? '#FFC759' : '#0B101E',
                      color: isSelected ? '#000000' : '#F8FAFC',
                      border: '2px solid #000000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {letter}
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: 700, lineHeight: isTamil ? '1.75' : '1.45', flex: 1, color: '#F8FAFC' }}>
                    {optText}
                  </span>
                  {isSelected && (
                    <span style={{ color: '#FFC759', fontSize: '16px', fontWeight: 900 }}>✓</span>
                  )}
                </button>
              );
            });
          })()}
        </div>

        {/* Quick In-line Bubbling Bar for current question */}
        {isOmrMode && (
          <div
            style={{
              marginBottom: '28px',
              padding: '18px 20px',
              backgroundColor: '#0F0F14',
              border: '2px solid rgba(214, 168, 79, 0.4)',
              borderRadius: '18px',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 900, color: '#D6A84F', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  TNPSC OFFICIAL OMR BUBBLE SHEET • Q{currentIndex + 1}
                </div>
                <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.5)', marginTop: '2px' }}>
                  {isUiTamil ? 'கருப்பு மை கொண்டு வட்டமிடுக (Darken with black ink)' : 'Darken circle completely with black ballpoint pen'}
                </div>
              </div>
              <div style={{ fontSize: '11px', fontWeight: 700, color: userAnswers[currentQ.id] !== undefined ? '#4ADE80' : '#F87171' }}>
                {userAnswers[currentQ.id] !== undefined ? '● Marked' : '○ Not Marked'}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 'clamp(12px, 3.5vw, 24px)',
                padding: '12px 8px',
                backgroundColor: 'rgba(0, 0, 0, 0.35)',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              {['A', 'B', 'C', 'D', 'E'].map((letter, optIdx) => {
                const isSelected = userAnswers[currentQ.id] === optIdx;

                return (
                  <button
                    key={letter}
                    onClick={() => handleSelectOption(optIdx)}
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      backgroundColor: isSelected ? '#000000' : 'rgba(255, 255, 255, 0.05)',
                      border: isSelected ? '2.5px solid #D6A84F' : '2px solid rgba(255, 255, 255, 0.3)',
                      color: isSelected ? '#D6A84F' : 'rgba(255, 255, 255, 0.85)',
                      fontSize: '15px',
                      fontWeight: 900,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
                      transform: isSelected ? 'scale(1.08)' : 'scale(1)',
                      boxShadow: isSelected
                        ? '0 0 14px rgba(214, 168, 79, 0.6), inset 0 0 10px #000000'
                        : 'none',
                    }}
                    title={`Mark option ${letter}`}
                  >
                    {isSelected ? '●' : letter}
                  </button>
                );
              })}
            </div>
          </div>
        )}
          </div>

          {/* OMR BUBBLE SHEET COLUMN (Split screen on desktop, or mobile tab) */}
          {isOmrMode && (
            <div className={`col-span-12 lg:col-span-5 lg:sticky lg:top-20 ${mobileOmrTab === 'question' ? 'hidden lg:block' : 'block'}`}>
              <OmrBubbleSheet
                questions={mock.questions}
                currentIdx={currentIndex}
                answers={omrAnswers}
                markedForReview={markedForReview}
                onSelectOption={handleOmrSelectOption}
                onSelectQuestion={(idx) => {
                  setCurrentIndex(idx);
                  if (mobileOmrTab === 'omr') {
                    setMobileOmrTab('question');
                  }
                }}
                isTamil={isTamil}
                bookletSeries={bookletSeries}
                onClose={() => setIsOmrMode(false)}
              />
            </div>
          )}
        </div>
      </main>

      {/* QUESTION PALETTE DRAWER */}
      {isPaletteOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(6, 10, 20, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 60,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
          onClick={() => setIsPaletteOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '360px',
              backgroundColor: 'var(--codedex-surface, #0E1424)',
              height: '100%',
              padding: '24px 20px',
              borderLeft: '3px solid #000000',
              boxShadow: '-6px 0px 0px #000000',
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
              color: '#F8FAFC',
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '17px', fontWeight: 900, margin: 0, color: '#F8FAFC' }}>
                {isUiTamil ? 'வினா வழிகாட்டி' : 'Question Palette'}
              </h3>
              <button
                onClick={() => setIsPaletteOpen(false)}
                className="codedex-btn codedex-btn-dark"
                style={{ width: '40px', height: '40px', minWidth: '40px', minHeight: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                aria-label="Close palette"
              >
                <X size={18} />
              </button>
            </div>

            {/* Legend */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '20px', fontSize: '11.5px', fontWeight: 700, color: '#CBD5E1' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '4px', backgroundColor: '#22C55E', border: '1.5px solid #000' }} />
                <span>{isUiTamil ? 'பதிலளித்தவை' : 'Answered'} ({answeredCount})</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '4px', backgroundColor: '#A855F7', border: '1.5px solid #000' }} />
                <span>{isUiTamil ? 'பரிசீலனைக்கு' : 'Review'} ({reviewCount})</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '4px', backgroundColor: '#151C33', border: '1.5px solid #000' }} />
                <span>{isUiTamil ? 'பதிலளிக்காதவை' : 'Unanswered'} ({unansweredCount})</span>
              </div>
            </div>

            {/* Question Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
              {mock.questions.map((q, idx) => {
                const isAns = userAnswers[q.id] !== undefined;
                const isRev = markedForReview.has(q.id);
                const isCurr = idx === currentIndex;

                let bg = '#151C33';
                let border = '2px solid #000000';
                let color = '#CBD5E1';

                if (isAns) {
                  bg = '#0E241C';
                  border = '2px solid #22C55E';
                  color = '#4ADE80';
                }
                if (isRev) {
                  bg = '#241438';
                  border = '2px solid #A855F7';
                  color = '#D8B4FE';
                }
                if (isCurr) {
                  border = '2.5px solid #FFC759';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsPaletteOpen(false);
                    }}
                    style={{
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: bg,
                      border,
                      boxShadow: '2px 2px 0px #000000',
                      color,
                      fontSize: '13px',
                      fontWeight: 900,
                      cursor: 'pointer',
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* CONFIRMATION SUBMISSION MODAL */}
      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(6, 10, 20, 0.82)',
            backdropFilter: 'blur(8px)',
            zIndex: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '460px',
              backgroundColor: 'var(--codedex-surface, #0E1424)',
              border: '3px solid #000000',
              borderRadius: '20px',
              padding: '24px',
              textAlign: 'center',
              boxShadow: '8px 8px 0px #000000',
              color: '#F8FAFC',
            }}
          >
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>📝</div>
            <h3 style={{ fontSize: '19px', fontWeight: 900, margin: '0 0 8px 0', color: '#F8FAFC' }}>
              {isUiTamil ? 'தேர்வை சமர்ப்பிக்க விரும்புகிறீர்களா?' : 'Submit Mock Examination?'}
            </h3>
            <p style={{ fontSize: '13px', color: '#CBD5E1', margin: '0 0 20px 0' }}>
              {isUiTamil
                ? 'உங்கள் பதில்கள் பதிவு செய்யப்பட்டு உடனடி மதிப்பீட்டு அறிக்கை உருவாக்கப்படும்.'
                : 'Review your submission summary before finalizing your test.'}
            </p>

            {/* Breakdown table */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '8px',
                backgroundColor: '#151C33',
                border: '2px solid #000000',
                padding: '14px',
                borderRadius: '14px',
                marginBottom: '20px',
              }}
            >
              <div>
                <div style={{ fontSize: '18px', fontWeight: 900, color: '#4ADE80' }}>{answeredCount}</div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#CBD5E1' }}>Answered</div>
              </div>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 900, color: '#D8B4FE' }}>{reviewCount}</div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#CBD5E1' }}>Review</div>
              </div>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 900, color: '#94A3B8' }}>{unansweredCount}</div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#CBD5E1' }}>Unanswered</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="codedex-btn codedex-btn-dark"
                style={{
                  flex: 1,
                  height: '44px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: 800,
                }}
              >
                {isUiTamil ? 'தொடர்க' : 'Continue Test'}
              </button>

              <button
                onClick={handleFinalSubmit}
                className="codedex-btn codedex-btn-gold"
                style={{
                  flex: 1,
                  height: '44px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: 900,
                }}
              >
                {isUiTamil ? 'உறுதி செய்' : 'Confirm & Submit'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM NAVIGATION FOOTER */}
      <footer
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          borderTop: '3px solid #000000',
          padding: '12px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 40,
        }}
      >
        <button
          onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
          className="codedex-btn codedex-btn-dark"
          style={{
            padding: '10px 18px',
            borderRadius: '10px',
            opacity: currentIndex === 0 ? 0.5 : 1,
            fontSize: '13px',
            fontWeight: 800,
            cursor: currentIndex === 0 ? 'default' : 'pointer',
          }}
        >
          ← {isUiTamil ? 'முந்தைய வினா' : 'Previous'}
        </button>

        <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#CBD5E1' }}>
          {currentIndex + 1} of {mock.questions.length}
        </span>

        <button
          onClick={() => {
            if (currentIndex < mock.questions.length - 1) {
              setCurrentIndex(prev => prev + 1);
            } else {
              setShowSubmitModal(true);
            }
          }}
          className={`codedex-btn ${currentIndex === mock.questions.length - 1 ? 'codedex-btn-gold' : 'codedex-btn-cyan'}`}
          style={{
            padding: '10px 20px',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: 900,
          }}
        >
          {currentIndex === mock.questions.length - 1
            ? (isUiTamil ? 'முடிக்க' : 'Finish')
            : (isUiTamil ? 'அடுத்த வினா →' : 'Next →')}
        </button>
      </footer>
    </div>
  );
};
