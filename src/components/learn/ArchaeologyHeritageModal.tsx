import React, { useState } from 'react';
import {
  Compass,
  Landmark,
  MapPin,
  Clock,
  Sparkles,
  BookOpen,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Award,
  ChevronRight,
  ShieldAlert,
  Flame,
  X,
  Layers,
} from 'lucide-react';
import {
  TN_ARCHAEOLOGICAL_SITES,
  ArchaeologicalSite,
} from '../../data/archaeologyData';

interface ArchaeologyHeritageModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const ArchaeologyHeritageModal: React.FC<ArchaeologyHeritageModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const [selectedSiteId, setSelectedSiteId] = useState<string>(
    TN_ARCHAEOLOGICAL_SITES[0].id
  );
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  const selectedSite =
    TN_ARCHAEOLOGICAL_SITES.find((s) => s.id === selectedSiteId) ||
    TN_ARCHAEOLOGICAL_SITES[0];

  if (!isOpen && !asPage) return null;

  const handleSelectSite = (siteId: string) => {
    setSelectedSiteId(siteId);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
  };

  const handleOptionClick = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(idx);
  };

  const handleSubmitQuiz = () => {
    if (selectedAnswer === null) return;
    setIsAnswerSubmitted(true);
    if (selectedAnswer === selectedSite.curatedMcq.correctIndex) {
      setQuizScore((prev) => prev + 15);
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
        className={asPage ? '' : 'codedex-card-raised animate-in fade-in zoom-in-95 duration-150'}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: asPage ? '100%' : '1300px',
          maxHeight: asPage ? 'none' : '95vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          display: 'flex',
          flexDirection: 'column',
          background: asPage ? 'transparent' : 'linear-gradient(180deg, #181109 0%, #0D0805 100%)',
          border: asPage ? 'none' : '3px solid #000000',
          borderRadius: asPage ? '0px' : '20px',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          overflow: asPage ? 'visible' : 'hidden',
          color: '#F1F5F9',
          fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
        }}
      >
        {/* HEADER BAR */}
        <div
          style={{
            padding: '16px 24px',
            borderBottom: '3px solid #000000',
            background: 'linear-gradient(90deg, #1F140A 0%, #2A190D 100%)',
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
                width: '46px',
                height: '46px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #B45309 0%, #D97706 50%, #991B1B 100%)',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                flexShrink: 0,
              }}
            >
              <Landmark style={{ width: '22px', height: '22px', strokeWidth: 2.5 }} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: '11px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: '#D97706',
                    color: '#000000',
                    fontWeight: 900,
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  TNPSC UNIT 8 FLAGSHIP
                </span>
                <span style={{ fontSize: '12px', color: '#CBD5E1', fontWeight: 600 }}>
                  State Dept of Archaeology Excavations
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
                  flexWrap: 'wrap',
                }}
              >
                தமிழ்நாடு அகழாய்வுகள் & தொல்பண்பாட்டுப் பேழை
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#FCD34D',
                    borderLeft: '2px solid #000000',
                    paddingLeft: '10px',
                  }}
                >
                  Keeladi, Mayiladumparai, Porunai & Ancient Civilizations
                </span>
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Quiz XP Badge */}
            <div
              className="codedex-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '8px',
                background: '#2B190B',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                fontSize: '13px',
                fontFamily: 'monospace',
                color: '#FCD34D',
                fontWeight: 800,
              }}
            >
              <Award style={{ width: '16px', height: '16px', color: '#F59E0B' }} />
              <span>
                Heritage XP: <strong style={{ color: '#FFFFFF' }}>+{quizScore}</strong>
              </span>
            </div>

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
                <span>முகப்புக்கு திரும்பு (Back)</span>
              </button>
            )}

            {!asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-dark"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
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

        {/* SCIENTIFIC CHRONOLOGY HORIZONTAL TIMELINE STRIP */}
        <div
          style={{
            padding: '10px 24px',
            background: '#110B06',
            borderBottom: '3px solid #000000',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            overflowX: 'auto',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: '11px',
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#F59E0B',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Clock style={{ width: '14px', height: '14px' }} /> காலவரிசை (Timeline):
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11.5px', fontFamily: 'monospace' }}>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: '6px',
                background: '#261609',
                color: '#FDE68A',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                whiteSpace: 'nowrap',
                fontWeight: 700,
              }}
            >
              2172 BCE Mayiladumparai (Iron)
            </span>
            <span style={{ color: '#D97706', fontWeight: 900 }}>➔</span>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: '6px',
                background: '#261609',
                color: '#FDE68A',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                whiteSpace: 'nowrap',
                fontWeight: 700,
              }}
            >
              1155 BCE Porunai Sivagalai (Rice)
            </span>
            <span style={{ color: '#D97706', fontWeight: 900 }}>➔</span>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: '6px',
                background: '#261609',
                color: '#FDE68A',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                whiteSpace: 'nowrap',
                fontWeight: 700,
              }}
            >
              580 BCE Keeladi (Literacy)
            </span>
            <span style={{ color: '#D97706', fontWeight: 900 }}>➔</span>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: '6px',
                background: '#261609',
                color: '#FDE68A',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                whiteSpace: 'nowrap',
                fontWeight: 700,
              }}
            >
              500 BCE Kodumanal (Industry)
            </span>
            <span style={{ color: '#D97706', fontWeight: 900 }}>➔</span>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: '6px',
                background: '#261609',
                color: '#FDE68A',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                whiteSpace: 'nowrap',
                fontWeight: 700,
              }}
            >
              1025 CE Gangaikonda (Chola Empire)
            </span>
          </div>
        </div>

        {/* MAIN BODY: 2-COLUMN LAYOUT */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px 24px',
            display: 'grid',
            gridTemplateColumns: 'minmax(320px, 380px) 1fr',
            gap: '20px',
          }}
        >
          {/* LEFT COLUMN: SITE SELECTION LIST */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 900,
                color: '#CBD5E1',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '4px',
              }}
            >
              <MapPin style={{ width: '14px', height: '14px', color: '#F43F5E' }} /> Major Archaeological Sites:
            </span>

            {TN_ARCHAEOLOGICAL_SITES.map((site) => {
              const isSelected = site.id === selectedSiteId;
              return (
                <div
                  key={site.id}
                  onClick={() => handleSelectSite(site.id)}
                  className="codedex-card"
                  style={{
                    padding: '14px 16px',
                    borderRadius: '12px',
                    border: isSelected ? '3px solid #F59E0B' : '3px solid #000000',
                    background: isSelected ? '#3D1C0A' : '#1A1108',
                    boxShadow: isSelected ? '5px 5px 0px #F59E0B' : '3px 3px 0px #000000',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    flexShrink: 0,
                    position: 'relative',
                  }}
                >
                  {/* Ancient Inscription Bevel Edge */}
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: '6px',
                      backgroundColor: isSelected ? '#F59E0B' : '#78350F',
                      borderRadius: '8px 0 0 8px',
                      boxShadow: 'inset -1px 0 2px rgba(0,0,0,0.6)',
                    }}
                  />

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingLeft: '4px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 900, color: '#FCD34D', fontFamily: 'monospace' }}>
                      {site.scientificDate}
                    </span>
                    <span
                      style={{
                        padding: '2px 8px',
                        borderRadius: '6px',
                        fontSize: '10.5px',
                        fontWeight: 800,
                        background: '#29180B',
                        color: '#FDE68A',
                        border: '1.5px solid #000000',
                        boxShadow: '1px 1px 0px #000000',
                      }}
                    >
                      {site.district}
                    </span>
                  </div>

                  <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 900, color: '#FFFFFF', paddingLeft: '4px' }}>
                    {site.nameEnglish}
                  </h3>
                  <p style={{ margin: 0, fontSize: '12px', color: '#FDE68A', fontWeight: 600, paddingLeft: '4px' }}>
                    {site.nameTamil}
                  </p>

                  <span
                    style={{
                      fontSize: '11px',
                      color: '#94A3B8',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      marginTop: '2px',
                      paddingLeft: '4px',
                      fontWeight: 600,
                    }}
                  >
                    <Compass style={{ width: '13px', height: '13px', color: '#38BDF8' }} />
                    {site.riverBasin}
                  </span>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: SITE DOSSIER & EXAM MCQ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* DOSSIER CARD */}
            <div
              className="codedex-card"
              style={{
                padding: '20px',
                borderRadius: '14px',
                background: '#1A120B',
                border: '3px solid #000000',
                boxShadow: '5px 5px 0px #000000',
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
                  borderBottom: '2px solid #000000',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        padding: '3px 10px',
                        borderRadius: '6px',
                        fontSize: '11px',
                        fontWeight: 900,
                        background: '#D97706',
                        color: '#000000',
                        border: '2px solid #000000',
                        boxShadow: '2px 2px 0px #000000',
                      }}
                    >
                      Carbon Calibrated: {selectedSite.scientificDate}
                    </span>
                    <span style={{ fontSize: '11.5px', color: '#CBD5E1', fontFamily: 'monospace', fontWeight: 700 }}>
                      Lab: {selectedSite.testingLaboratory}
                    </span>
                  </div>
                  <h2 style={{ margin: '4px 0', fontSize: '20px', fontWeight: 900, color: '#FFFFFF' }}>
                    {selectedSite.nameEnglish}
                  </h2>
                  <p style={{ margin: 0, fontSize: '13.5px', fontWeight: 700, color: '#FDE68A' }}>
                    {selectedSite.nameTamil} — {selectedSite.districtTamil} மாவட்டம்
                  </p>
                </div>

                <div style={{ textAlign: 'right', fontSize: '12px' }}>
                  <span style={{ color: '#94A3B8', display: 'block', fontWeight: 700 }}>Dating Method:</span>
                  <span style={{ fontWeight: 800, color: '#34D399', fontSize: '13px' }}>
                    {selectedSite.datingMethod}
                  </span>
                </div>
              </div>

              {/* KEY ARTIFACTS SHOWCASE */}
              <div>
                <h4
                  style={{
                    margin: '0 0 10px 0',
                    fontSize: '11.5px',
                    fontWeight: 900,
                    color: '#6EE7B7',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Sparkles style={{ width: '14px', height: '14px' }} />
                  முக்கிய தொல்பொருட்கள் & சான்றுகள் (Key Artifact Discoveries):
                </h4>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '10px',
                    fontSize: '12px',
                  }}
                >
                  {selectedSite.keyArtifacts.map((art, idx) => (
                    <div
                      key={idx}
                      className="codedex-card"
                      style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: '#120B06',
                        border: '2px solid #000000',
                        boxShadow: '2px 2px 0px #000000',
                        color: '#F1F5F9',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                      }}
                    >
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '999px',
                          background: '#34D399',
                          marginTop: '5px',
                          flexShrink: 0,
                          border: '1px solid #000000',
                        }}
                      />
                      <span style={{ lineHeight: 1.5, fontWeight: 600 }}>{art}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* SANGAM LITERATURE CORROBORATION */}
              <div
                className="codedex-card"
                style={{
                  padding: '14px 16px',
                  borderRadius: '10px',
                  background: '#181E38',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  fontSize: '12px',
                }}
              >
                <h4
                  style={{
                    margin: '0 0 6px 0',
                    fontWeight: 900,
                    color: '#A5B4FC',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <BookOpen style={{ width: '14px', height: '14px' }} />
                  சங்க இலக்கியத் தொடர்பு (Sangam Literature Corroboration):
                </h4>
                <p style={{ margin: 0, color: '#E0E7FF', lineHeight: 1.6, fontWeight: 500 }}>
                  {selectedSite.sangamLiteratureLinks}
                </p>
              </div>

              {/* TNPSC EXAM TAKEAWAY */}
              <div
                className="codedex-card"
                style={{
                  padding: '14px 16px',
                  borderRadius: '10px',
                  background: '#2B1A0A',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  fontSize: '12px',
                }}
              >
                <h4
                  style={{
                    margin: '0 0 6px 0',
                    fontWeight: 900,
                    color: '#FCD34D',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Award style={{ width: '14px', height: '14px' }} />
                  தேர்வாணைய முக்கியத்துவம் (TNPSC Exam Intelligence):
                </h4>
                <p style={{ margin: 0, color: '#FEF3C7', lineHeight: 1.6, fontWeight: 500 }}>
                  {selectedSite.tnpscExamRelevance}
                </p>
              </div>
            </div>

            {/* CURATED HIGH-YIELD MCQ PRACTICE */}
            <div
              className="codedex-card-raised"
              style={{
                padding: '20px',
                borderRadius: '14px',
                background: '#1A0E08',
                border: '3px solid #000000',
                boxShadow: '6px 6px 0px #E11D48',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '10px',
                  borderBottom: '2px solid #000000',
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    textTransform: 'uppercase',
                    fontWeight: 900,
                    letterSpacing: '0.05em',
                    color: '#FB7185',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <HelpCircle style={{ width: '14px', height: '14px' }} />
                  Unit 8 Model Examination MCQ Drill:
                </span>
                <span style={{ fontSize: '12px', color: '#FCD34D', fontFamily: 'monospace', fontWeight: 900 }}>
                  +15 XP per correct recall
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <p style={{ margin: 0, fontSize: '14px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.5 }}>
                  {selectedSite.curatedMcq.questionEnglish}
                </p>
                <p style={{ margin: 0, fontSize: '13px', color: '#FDE68A', fontWeight: 600, lineHeight: 1.5 }}>
                  {selectedSite.curatedMcq.questionTamil}
                </p>
              </div>

              {/* Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                {selectedSite.curatedMcq.options.map((opt, oIdx) => {
                  const isSelected = selectedAnswer === oIdx;
                  const isCorrect = oIdx === selectedSite.curatedMcq.correctIndex;

                  let optBg = '#120904';
                  let optBorder = '2px solid #000000';
                  let optShadow = '3px 3px 0px #000000';
                  let optColor = '#CBD5E1';

                  if (isAnswerSubmitted) {
                    if (isCorrect) {
                      optBg = '#064E3B';
                      optBorder = '2px solid #000000';
                      optShadow = '3px 3px 0px #10B981';
                      optColor = '#A7F3D0';
                    } else if (isSelected) {
                      optBg = '#881337';
                      optBorder = '2px solid #000000';
                      optShadow = '3px 3px 0px #F43F5E';
                      optColor = '#FECDD3';
                    } else {
                      optBg = '#0E0804';
                      optBorder = '2px solid #000000';
                      optShadow = '1px 1px 0px #000000';
                      optColor = '#64748B';
                    }
                  } else if (isSelected) {
                    optBg = '#78350F';
                    optBorder = '2px solid #000000';
                    optShadow = '3px 3px 0px #F59E0B';
                    optColor = '#FFFFFF';
                  }

                  return (
                    <div
                      key={oIdx}
                      onClick={() => handleOptionClick(oIdx)}
                      className="codedex-btn"
                      style={{
                        padding: '12px 16px',
                        borderRadius: '8px',
                        border: optBorder,
                        background: optBg,
                        color: optColor,
                        boxShadow: optShadow,
                        fontSize: '13px',
                        cursor: isAnswerSubmitted ? 'default' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span style={{ fontWeight: isSelected || (isAnswerSubmitted && isCorrect) ? 800 : 600 }}>
                        {opt}
                      </span>
                      {isAnswerSubmitted && isCorrect && (
                        <CheckCircle2 style={{ width: '16px', height: '16px', color: '#34D399', flexShrink: 0 }} />
                      )}
                      {isAnswerSubmitted && isSelected && !isCorrect && (
                        <XCircle style={{ width: '16px', height: '16px', color: '#F43F5E', flexShrink: 0 }} />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Action Button & Explanation */}
              {!isAnswerSubmitted ? (
                <button
                  onClick={handleSubmitQuiz}
                  disabled={selectedAnswer === null}
                  className="codedex-btn codedex-btn-gold"
                  style={{
                    marginTop: '8px',
                    padding: '11px 20px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    cursor: selectedAnswer === null ? 'not-allowed' : 'pointer',
                    opacity: selectedAnswer === null ? 0.5 : 1,
                  }}
                >
                  Confirm Answer
                </button>
              ) : (
                <div
                  className="codedex-card"
                  style={{
                    marginTop: '8px',
                    padding: '14px',
                    borderRadius: '8px',
                    background: '#120904',
                    border: '2px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                    fontSize: '12px',
                  }}
                >
                  <span
                    style={{
                      fontWeight: 900,
                      color: '#FCD34D',
                      display: 'block',
                      marginBottom: '4px',
                    }}
                  >
                    Official Answer & Analytical Explanation:
                  </span>
                  <p style={{ margin: 0, color: '#E2E8F0', lineHeight: 1.6, fontWeight: 500 }}>
                    {selectedSite.curatedMcq.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

