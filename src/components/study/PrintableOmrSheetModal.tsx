import React, { useState, useMemo } from 'react';
import {
  Printer,
  X,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  FileCheck2,
  Sparkles,
  ShieldCheck,
  Check,
  PenTool,
  Download,
  Info,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';

export interface PrintableOmrSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchScanner?: () => void;
  onEnterExam?: () => void;
  asPage?: boolean;
}

export const PrintableOmrSheetModal: React.FC<PrintableOmrSheetModalProps> = ({
  isOpen,
  onClose,
  onEnterExam,
  asPage,
}) => {
  const { currentUser, learningLanguage, setScreen } = useApp();
  const isTamil = learningLanguage === 'ta';

  // Candidate Registration & Booklet Configuration
  const [selectedBooklet, setSelectedBooklet] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [registerDigits, setRegisterDigits] = useState<number[]>([2, 4, 0, 1, 0, 8, 9, 2, 0, 4]);
  const [subjectDigits, setSubjectDigits] = useState<number[]>([0, 0, 3]);

  // Shaded answers dictionary: 1 -> 'A', 2 -> 'C', etc.
  const [shadedBubbles, setShadedBubbles] = useState<Record<number, 'A' | 'B' | 'C' | 'D' | 'E'>>({});
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  // Compute live Section 5 tallies
  const tallies = useMemo(() => {
    const counts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    Object.values(shadedBubbles).forEach((val) => {
      if (val in counts) {
        counts[val]++;
      }
    });
    const totalShaded = counts.A + counts.B + counts.C + counts.D + counts.E;
    return { ...counts, totalShaded, remaining: 200 - totalShaded };
  }, [shadedBubbles]);

  if (!isOpen && !asPage) return null;

  const handleBubbleClick = (qNum: number, option: 'A' | 'B' | 'C' | 'D' | 'E') => {
    arcadeAudio.play('buttonPress');
    setShadedBubbles((prev) => {
      const next = { ...prev };
      if (next[qNum] === option) {
        delete next[qNum];
      } else {
        next[qNum] = option;
      }
      return next;
    });
  };

  const handleFillOptionE = () => {
    arcadeAudio.play('buttonPress');
    setShadedBubbles((prev) => {
      const next = { ...prev };
      for (let i = 1; i <= 200; i++) {
        if (!next[i]) {
          next[i] = 'E';
        }
      }
      return next;
    });
  };

  const handleReset = () => {
    arcadeAudio.play('incorrect');
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    setShadedBubbles({});
    setConfirmReset(false);
  };

  const handlePrint = () => {
    arcadeAudio.play('buttonPress');
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  // Render an authentic question column
  const renderQuestionColumn = (start: number, end: number, partTitle: string, headerColor: string) => {
    const questions = [];
    for (let i = start; i <= end; i++) {
      questions.push(i);
    }

    return (
      <div
        style={{
          flex: 1,
          minWidth: '220px',
          border: '2.5px solid #000000',
          borderRadius: '12px',
          overflow: 'hidden',
          backgroundColor: '#0F172A',
          boxShadow: '4px 4px 0px #000000',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Quadrant Header */}
        <div
          style={{
            padding: '9px 12px',
            background: headerColor,
            borderBottom: '2.5px solid #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '11px',
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: '#FFFFFF',
          }}
        >
          <span style={{ fontFamily: 'monospace' }}>{partTitle}</span>
          <span style={{ opacity: 0.95, fontFamily: 'monospace', fontSize: '10px', backgroundColor: '#000000', color: '#FFC759', border: '1px solid #000000', padding: '1px 6px', borderRadius: '4px', fontWeight: 900 }}>
            Q.{start}–{end}
          </span>
        </div>

        {/* Bubble rows */}
        <div style={{ padding: '6px', overflowY: 'auto', maxHeight: '520px' }}>
          {questions.map((qNum) => {
            const currentSelection = shadedBubbles[qNum];
            return (
              <div
                key={qNum}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '3px 8px',
                  fontSize: '11px',
                  fontFamily: 'monospace',
                  borderRadius: '4px',
                  backgroundColor: currentSelection ? 'rgba(255, 199, 89, 0.12)' : 'transparent',
                  borderBottom: '1px solid rgba(0, 0, 0, 0.4)',
                }}
              >
                <span style={{ width: '28px', fontWeight: 900, color: '#94A3B8', textAlign: 'right', paddingRight: '4px' }}>
                  {qNum}.
                </span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  {(['A', 'B', 'C', 'D', 'E'] as const).map((opt) => {
                    const isShaded = currentSelection === opt;
                    const isOptionE = opt === 'E';
                    return (
                      <button
                        key={opt}
                        type="button"
                        className="omr-bubble"
                        onClick={() => handleBubbleClick(qNum, opt)}
                        style={{
                          width: '23px',
                          height: '23px',
                          borderRadius: '50%',
                          fontSize: '10px',
                          fontWeight: 900,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: isShaded
                            ? '2px solid #000000'
                            : isOptionE
                            ? '2px dashed #475569'
                            : '2px solid #000000',
                          backgroundColor: isShaded
                            ? '#FFC759'
                            : isOptionE
                            ? '#1E293B'
                            : '#0B1120',
                          color: isShaded
                            ? '#000000'
                            : isOptionE
                            ? '#CBD5E1'
                            : '#E2E8F0',
                          boxShadow: isShaded ? '2px 2px 0px #000000' : '1px 1px 0px #000000',
                          transition: 'all 0.1s ease',
                          transform: isShaded ? 'translate(-1px, -1px)' : 'none',
                        }}
                        title={`Question ${qNum}: Option ${opt}${isOptionE ? ' (Not Known)' : ''}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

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
            }
          : {
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: 'rgba(0, 0, 0, 0.88)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
              animation: 'fadeIn 0.2s ease-out',
            }
      }
      role="dialog"
      aria-modal={!asPage}
    >
      {/* Modal Container (Codedex 3D Neo-Brutalist) */}
      <div
        className={asPage ? '' : 'codedex-card-raised'}
        style={{
          width: '100%',
          maxWidth: asPage ? '100%' : '1240px',
          maxHeight: asPage ? 'none' : '94vh',
          backgroundColor: asPage ? 'transparent' : '#0B0F19',
          color: '#F8FAFC',
          borderRadius: asPage ? '0px' : '20px',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          border: asPage ? 'none' : '3px solid #000000',
          overflow: asPage ? 'visible' : 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 20px',
            background: 'linear-gradient(135deg, #090E17 0%, #1E293B 100%)',
            borderBottom: '3px solid #000000',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: '#FFC759',
                border: '2px solid #000000',
                boxShadow: '2.5px 2.5px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#000000',
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              <FileCheck2 size={24} className="stroke-[2.5]" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    backgroundColor: '#FFC759',
                    color: '#000000',
                    border: '1.5px solid #000000',
                    boxShadow: '1.5px 1.5px 0px #000000',
                    fontWeight: 900,
                  }}
                >
                  AUTHENTIC OMR SIMULATION
                </span>
                <span style={{ fontSize: '11px', color: '#CBD5E1', fontWeight: 700 }}>
                  200 Questions • 300 Marks • Option (E) Supported
                </span>
              </div>
              <h2 style={{ fontSize: '15px', fontWeight: 900, color: '#FFFFFF', margin: '3px 0 0', letterSpacing: '0.02em', fontFamily: 'inherit' }}>
                {isTamil
                  ? 'தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம் — 200 வினா விடைத்தாள் (OMR Sheet)'
                  : 'TNPSC Official 200-Question OMR Bubble Answer Sheet'}
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {asPage && (
              <button
                type="button"
                onClick={onClose}
                className="codedex-btn codedex-btn-yellow"
                style={{
                  padding: '7px 14px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  fontWeight: 900,
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#000000',
                }}
              >
                ← {isTamil ? 'முகப்புக்குத் திரும்பு' : 'Back to Dashboard'}
              </button>
            )}

            <button
              type="button"
              onClick={handleFillOptionE}
              className="codedex-btn"
              style={{
                padding: '7px 14px',
                borderRadius: '10px',
                backgroundColor: '#FFC759',
                color: '#000000',
                fontSize: '12px',
                fontWeight: 900,
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
              title="Auto-fill Option E for remaining blank questions to prevent negative marks"
            >
              <span>🛡️ {isTamil ? 'விடுபட்டவற்றுக்கு (E) நிரப்புக' : 'Fill (E) for Blank Qs'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="codedex-btn codedex-btn-dark"
              style={{
                padding: '7px 12px',
                borderRadius: '10px',
                backgroundColor: confirmReset ? '#DC2626' : '#1E293B',
                color: '#F8FAFC',
                fontSize: '12px',
                fontWeight: 800,
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <RotateCcw size={14} className="stroke-[2.5]" />
              <span>
                {confirmReset
                  ? (isTamil ? 'உறுதிசெய்: அழி' : 'Confirm Reset')
                  : (isTamil ? 'அழிக்க' : 'Reset')}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="codedex-btn"
              style={{
                padding: '7px 14px',
                borderRadius: '10px',
                backgroundColor: '#3BCA6D',
                color: '#000000',
                fontSize: '12px',
                fontWeight: 900,
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Printer size={15} className="stroke-[2.5]" />
              <span>{isTamil ? 'அச்சிடு (Print OMR)' : 'Print OMR'}</span>
            </button>

            {!asPage && (
              <button
                type="button"
                onClick={onClose}
                className="codedex-btn codedex-btn-dark"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  backgroundColor: '#0F172A',
                  color: '#F8FAFC',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                aria-label="Close"
                title="Close (Esc)"
              >
                <X size={18} className="stroke-[2.5]" />
              </button>
            )}
          </div>
        </div>

        {/* Live Counters Ribbon (3D Neo-Brutalism) */}
        <div
          style={{
            backgroundColor: '#070B14',
            borderBottom: '2.5px solid #000000',
            padding: '10px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#94A3B8', fontWeight: 700 }}>{isTamil ? 'நிரப்பப்பட்டவை:' : 'Shaded:'}</span>
              <strong style={{ color: '#FFC759', fontSize: '14px', fontFamily: 'monospace', fontWeight: 900 }}>
                {tallies.totalShaded} / 200
              </strong>
            </span>

            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#94A3B8', fontWeight: 700 }}>{isTamil ? 'விடுபட்டவை:' : 'Remaining:'}</span>
              <strong style={{ color: tallies.remaining > 0 ? '#EF4444' : '#3BCA6D', fontSize: '14px', fontFamily: 'monospace', fontWeight: 900 }}>
                {tallies.remaining}
              </strong>
            </span>

            {/* Option tally chips */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderLeft: '2px solid #000000', paddingLeft: '14px' }}>
              <span style={{ color: '#94A3B8', fontSize: '11px', fontWeight: 800 }}>TALLIES:</span>
              {(['A', 'B', 'C', 'D', 'E'] as const).map((opt) => (
                <span
                  key={opt}
                  style={{
                    padding: '3px 8px',
                    borderRadius: '6px',
                    backgroundColor: '#1E293B',
                    border: '1.5px solid #000000',
                    boxShadow: '1.5px 1.5px 0px #000000',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    fontWeight: 700,
                  }}
                >
                  <span style={{ color: '#FFC759', fontWeight: 900 }}>{opt}:</span> {tallies[opt]}
                </span>
              ))}
            </div>
          </div>

          <div>
            {tallies.remaining === 0 ? (
              <span style={{ color: '#3BCA6D', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={16} className="stroke-[3]" />
                <span>{isTamil ? 'அனைத்து 200 வினாக்களும் பூர்த்தி செய்யப்பட்டுள்ளன' : 'All 200 Questions Completed'}</span>
              </span>
            ) : (
              <span style={{ color: '#FFC759', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertTriangle size={15} />
                <span>
                  {isTamil ? `விடுபட்ட ${tallies.remaining} வினாக்களுக்கு (E) நிரப்பவும்` : `Fill (E) for ${tallies.remaining} blank questions`}
                </span>
              </span>
            )}
          </div>
        </div>

        {/* Scrollable OMR Sheet Body */}
        <div style={{ flex: 1, overflowY: asPage ? 'visible' : 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* SECTION 1 & 2: Candidate Identification & Barcode Strip (3D Neo-Brutalist) */}
          <div
            className="codedex-card"
            style={{
              border: '2.5px solid #000000',
              borderRadius: '14px',
              padding: '16px',
              backgroundColor: '#0F172A',
              boxShadow: '4px 4px 0px #000000',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '16px',
            }}
          >
            {/* Subject Code & Booklet Series */}
            <div>
              <div style={{ fontSize: '11px', fontWeight: 900, color: '#FFC759', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.04em' }}>
                SECTION I: QUESTION BOOKLET SERIES (வினாத்தாள் வரிசை)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {(['A', 'B', 'C', 'D'] as const).map((series) => (
                  <button
                    key={series}
                    type="button"
                    onClick={() => {
                      arcadeAudio.play('toggle');
                      setSelectedBooklet(series);
                    }}
                    className="codedex-btn"
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      fontSize: '15px',
                      fontWeight: 900,
                      cursor: 'pointer',
                      border: '2px solid #000000',
                      backgroundColor: selectedBooklet === series ? '#FFC759' : '#1E293B',
                      color: selectedBooklet === series ? '#000000' : '#FFFFFF',
                      boxShadow: selectedBooklet === series ? '3px 3px 0px #000000' : '1.5px 1.5px 0px #000000',
                      transform: selectedBooklet === series ? 'translate(-1px, -1px)' : 'none',
                    }}
                  >
                    {series}
                  </button>
                ))}
                <span style={{ fontSize: '11px', color: '#CBD5E1', marginLeft: '6px', fontWeight: 700 }}>
                  Series <strong style={{ color: '#FFC759' }}>{selectedBooklet}</strong> selected
                </span>
              </div>
            </div>

            {/* Candidate Register Number Info */}
            <div>
              <div style={{ fontSize: '11px', fontWeight: 900, color: '#FFC759', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.04em' }}>
                SECTION II: REGISTER NUMBER (பதிவு எண்)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {registerDigits.map((digit, idx) => (
                  <span
                    key={idx}
                    style={{
                      width: '28px',
                      height: '34px',
                      borderRadius: '6px',
                      backgroundColor: '#1E293B',
                      border: '2px solid #000000',
                      boxShadow: '2px 2px 0px #000000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '14px',
                      fontWeight: 900,
                      color: '#FFC759',
                      fontFamily: 'monospace',
                    }}
                  >
                    {digit}
                  </span>
                ))}
              </div>
              <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '6px', fontWeight: 700 }}>
                Candidate: <span style={{ color: '#F8FAFC' }}>{currentUser?.name || 'K. SATHISH KUMAR'}</span>
              </div>
            </div>
          </div>

          {/* SECTION 3: THE 4 QUADRANTS (200 QUESTIONS) */}
          <div>
            <div style={{ fontSize: '12px', fontWeight: 900, color: '#FFC759', textTransform: 'uppercase', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px', letterSpacing: '0.05em' }}>
              <span>SECTION III: RESPONSES / விடைகள் (200 QUESTIONS)</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
              {renderQuestionColumn(1, 50, 'Part I: Tamil / GS', 'linear-gradient(135deg, #1E3A8A 0%, #172554 100%)')}
              {renderQuestionColumn(51, 100, 'Part II: General Studies', 'linear-gradient(135deg, #065F46 0%, #022C22 100%)')}
              {renderQuestionColumn(101, 150, 'Part III: Aptitude & Reasoning', 'linear-gradient(135deg, #7C2D12 0%, #431407 100%)')}
              {renderQuestionColumn(151, 200, 'Part IV: TN Administration & Math', 'linear-gradient(135deg, #581C87 0%, #2E1065 100%)')}
            </div>
          </div>

          {/* SECTION 4 & 5: Summary Count Verification & Signature (3D Neo-Brutalist) */}
          <div
            className="codedex-card"
            style={{
              border: '2.5px solid #000000',
              borderRadius: '14px',
              padding: '16px',
              backgroundColor: '#0F172A',
              boxShadow: '4px 4px 0px #000000',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '20px',
            }}
          >
            {/* Section 5: Bubble Count Verification Table */}
            <div>
              <div style={{ fontSize: '11px', fontWeight: 900, color: '#FFC759', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.04em' }}>
                SECTION V: SUMMARY COUNT VERIFICATION (விடை வட்டங்களின் எண்ணிக்கை)
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'center', border: '2px solid #000000' }}>
                <thead>
                  <tr style={{ backgroundColor: '#1E293B', color: '#F8FAFC' }}>
                    <th style={{ padding: '6px', border: '1.5px solid #000000' }}>Opt A</th>
                    <th style={{ padding: '6px', border: '1.5px solid #000000' }}>Opt B</th>
                    <th style={{ padding: '6px', border: '1.5px solid #000000' }}>Opt C</th>
                    <th style={{ padding: '6px', border: '1.5px solid #000000' }}>Opt D</th>
                    <th style={{ padding: '6px', border: '1.5px solid #000000' }}>Opt E</th>
                    <th style={{ padding: '6px', border: '1.5px solid #000000', backgroundColor: '#FFC759', color: '#000000', fontWeight: 900 }}>Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ backgroundColor: '#0B1120', fontFamily: 'monospace', fontWeight: 900 }}>
                    <td style={{ padding: '8px', border: '1.5px solid #000000', color: '#3BCA6D' }}>{tallies.A}</td>
                    <td style={{ padding: '8px', border: '1.5px solid #000000', color: '#3BCA6D' }}>{tallies.B}</td>
                    <td style={{ padding: '8px', border: '1.5px solid #000000', color: '#3BCA6D' }}>{tallies.C}</td>
                    <td style={{ padding: '8px', border: '1.5px solid #000000', color: '#3BCA6D' }}>{tallies.D}</td>
                    <td style={{ padding: '8px', border: '1.5px solid #000000', color: '#FFC759' }}>{tallies.E}</td>
                    <td style={{ padding: '8px', border: '1.5px solid #000000', backgroundColor: '#1E293B', color: '#FFFFFF', fontSize: '14px' }}>
                      {tallies.totalShaded}
                    </td>
                  </tr>
                </tbody>
              </table>
              <div style={{ fontSize: '10.5px', color: '#94A3B8', marginTop: '6px', fontWeight: 700 }}>
                Total shaded ({tallies.totalShaded}) must equal 200 before the Invigilator signs.
              </div>
            </div>

            {/* Left Thumb Impression & Signature */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: '16px' }}>
              {/* Thumb Impression Box */}
              <div
                style={{
                  width: '105px',
                  height: '115px',
                  border: '2.5px dashed #000000',
                  borderRadius: '10px',
                  backgroundColor: '#0B1120',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '6px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '28px' }}>👆</div>
                <span style={{ fontSize: '9px', color: '#CBD5E1', fontWeight: 800, marginTop: '4px', letterSpacing: '0.04em' }}>
                  LEFT THUMB<br />IMPRESSION
                </span>
              </div>

              {/* Invigilator Signature Zone */}
              <div style={{ textAlign: 'center', minWidth: '140px' }}>
                <div style={{ height: '50px', borderBottom: '2px solid #000000', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '4px', fontFamily: 'cursive', fontSize: '16px', color: '#FFC759', fontWeight: 900 }}>
                  K. Rengarajan
                </div>
                <div style={{ fontSize: '10px', fontWeight: 900, color: '#E2E8F0', marginTop: '5px', letterSpacing: '0.04em' }}>
                  INVIGILATOR'S SIGNATURE
                </div>
                <div style={{ fontSize: '9px', color: '#94A3B8', fontWeight: 700 }}>
                  (Hall No. 12, Nandanam Center)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
