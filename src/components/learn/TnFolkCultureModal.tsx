import React, { useState } from 'react';
import {
  Sparkles,
  Music,
  Shield,
  Award,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Search,
  MapPin,
  ExternalLink,
  ChevronRight,
  Flame,
  X,
  Compass,
} from 'lucide-react';
import {
  TN_FOLK_ART_FORMS,
  SANGAM_AINTHINAI_MATRIX,
  TN_FOLK_CULTURE_QUIZ,
  FolkArtForm,
  SangamThinaiLandscape,
} from '../../data/tnFolkCultureData';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface TnFolkCultureModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnFolkCultureModal: React.FC<TnFolkCultureModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'arts' | 'ainthinai' | 'quiz'>('arts');
  const [selectedArtId, setSelectedArtId] = useState<string>(TN_FOLK_ART_FORMS[0].id);

  // Quiz state
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  if (!isOpen && !asPage) return null;

  const activeArt =
    TN_FOLK_ART_FORMS.find((a) => a.id === selectedArtId) || TN_FOLK_ART_FORMS[0];

  const currentQ = TN_FOLK_CULTURE_QUIZ[currentQuizIdx];
  const isAnswered = selectedAnswers[currentQ.id] !== undefined;
  const isCorrect = isAnswered && selectedAnswers[currentQ.id] === currentQ.correctIndex;

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
  };

  const handleNextQuestion = () => {
    arcadeAudio.play('click');
    if (currentQuizIdx < TN_FOLK_CULTURE_QUIZ.length - 1) {
      setCurrentQuizIdx((prev) => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    arcadeAudio.play('click');
    if (currentQuizIdx > 0) {
      setCurrentQuizIdx((prev) => prev - 1);
    }
  };

  return (
    <div
      className={asPage ? 'w-full min-h-screen' : 'fixed inset-0 z-50 overflow-y-auto'}
      style={{
        backgroundColor: asPage ? 'var(--bg-main, #0E1424)' : 'rgba(10, 15, 29, 0.88)',
        backdropFilter: asPage ? 'none' : 'blur(6px)',
        color: 'var(--text-primary, #F8FAFC)',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      <div
        className={
          asPage
            ? 'w-full max-w-6xl mx-auto p-4 md:p-6'
            : 'relative max-w-5xl mx-auto my-6 p-4 md:p-6'
        }
      >
        {/* Main Neo-Brutalist Container */}
        <div
          className="codedex-card"
          style={{
            background: 'var(--bg-card, #151C33)',
            border: '2.5px solid #000',
            boxShadow: '6px 6px 0px #000',
            borderRadius: '16px',
            overflow: 'hidden',
          }}
        >
          {/* Header Banner */}
          <div
            style={{
              background: 'linear-gradient(135deg, #9333EA 0%, #7E22CE 50%, #6B21A8 100%)',
              borderBottom: '2.5px solid #000',
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: '#C084FC',
                  border: '2px solid #000',
                  boxShadow: '3px 3px 0px #000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#000',
                  fontWeight: 900,
                  fontSize: '22px',
                  flexShrink: 0,
                }}
              >
                🎭
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <h1
                    style={{
                      margin: 0,
                      fontSize: '20px',
                      fontWeight: 900,
                      color: '#FFFFFF',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {isTamil
                      ? 'தமிழக நாட்டுப்புறக் கலைகள், தற்காப்புக் கலை & ஐந்திணை'
                      : 'TN Folk Arts, Martial Crafts & Sangam Ainthinai'}
                  </h1>
                  <span
                    style={{
                      background: '#FDE047',
                      color: '#000',
                      border: '1.5px solid #000',
                      boxShadow: '2px 2px 0px #000',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '2px 8px',
                    }}
                  >
                    UNIT 8 HERITAGE
                  </span>
                </div>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#F3E8FF' }}>
                  {isTamil
                    ? 'சிலம்பம், ஜல்லிக்கட்டு (ஏறு தழுவுதல்), கரகாட்டம், வில்லுப்பாட்டு, தெருக்கூத்து & சங்க ஐந்திணை'
                    : 'Silambam, Jallikattu, Karagattam, Villupattu, Therukoothu & Ainthinai Traditions'}
                </p>
              </div>
            </div>

            {!asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('pop');
                  onClose();
                }}
                className="codedex-btn"
                style={{
                  minHeight: '44px',
                  padding: '8px 16px',
                  background: '#EF4444',
                  color: '#FFF',
                  border: '2px solid #000',
                  borderRadius: '10px',
                  boxShadow: '3px 3px 0px #000',
                  fontWeight: 800,
                  fontSize: '13px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  flexShrink: 0,
                }}
              >
                <X size={16} />
                {isTamil ? 'மூடுக' : 'Close'}
              </button>
            )}
          </div>

          {/* Navigation Tabs */}
          <div
            style={{
              display: 'flex',
              borderBottom: '2.5px solid #000',
              background: '#0B101E',
              overflowX: 'auto',
              scrollbarWidth: 'none',
            }}
          >
            {[
              { id: 'arts', icon: <Sparkles size={16} />, en: 'Folk & Martial Arts', ta: 'நாட்டுப்புற & தற்காப்புக் கலைகள்' },
              { id: 'ainthinai', icon: <Compass size={16} />, en: 'Sangam Ainthinai Landscapes', ta: 'சங்க ஐந்திணை நெறிமுறை' },
              { id: 'quiz', icon: <Award size={16} />, en: 'Unit 8 Culture Quiz', ta: 'கலை & பண்பாடு மாதிரி வினாக்கள்' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    arcadeAudio.play('click');
                    setActiveTab(tab.id as any);
                  }}
                  className="codedex-btn"
                  style={{
                    minHeight: '44px',
                    padding: '12px 18px',
                    background: active ? '#A855F7' : 'transparent',
                    color: active ? '#000' : 'var(--text-muted, #94A3B8)',
                    borderRight: '2px solid #000',
                    borderBottom: 'none',
                    borderTop: 'none',
                    borderLeft: 'none',
                    fontWeight: active ? 900 : 700,
                    fontSize: '13px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    transition: 'all 0.15s ease',
                  }}
                >
                  {tab.icon}
                  {isTamil ? tab.ta : tab.en}
                </button>
              );
            })}
          </div>

          {/* Tab 1: Folk & Martial Arts Directory */}
          {activeTab === 'arts' && (
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                {/* Arts List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {TN_FOLK_ART_FORMS.map((art) => {
                    const isSelected = art.id === selectedArtId;
                    return (
                      <div
                        key={art.id}
                        onClick={() => {
                          arcadeAudio.play('pop');
                          setSelectedArtId(art.id);
                        }}
                        className="codedex-card"
                        style={{
                          padding: '14px',
                          background: isSelected ? 'rgba(168, 85, 247, 0.15)' : '#0E1424',
                          border: isSelected ? '2.5px solid #A855F7' : '2px solid #000',
                          boxShadow: isSelected ? '4px 4px 0px #A855F7' : '3px 3px 0px #000',
                          borderRadius: '12px',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: 900,
                              background: '#A855F7',
                              color: '#000',
                              border: '1px solid #000',
                              borderRadius: '4px',
                              padding: '2px 6px',
                            }}
                          >
                            {art.category.toUpperCase()}
                          </span>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: '14px', color: '#FFF' }}>
                          🎭 {isTamil ? art.nameTa : art.nameEn}
                        </div>
                        <div style={{ fontSize: '11px', color: '#C084FC', marginTop: '4px' }}>
                          📍 {isTamil ? art.originRegionTa : art.originRegionEn}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Detail View of Active Art */}
                <div
                  className="codedex-card"
                  style={{
                    background: '#0E1424',
                    border: '2.5px solid #000',
                    boxShadow: '4px 4px 0px #000',
                    borderRadius: '14px',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                    <span
                      style={{
                        background: '#9333EA',
                        color: '#FFF',
                        border: '1.5px solid #000',
                        boxShadow: '2px 2px 0px #000',
                        fontSize: '11px',
                        fontWeight: 900,
                        padding: '3px 8px',
                        borderRadius: '6px',
                      }}
                    >
                      {activeArt.category.toUpperCase()}
                    </span>
                    <span style={{ fontSize: '11px', color: '#C084FC' }}>
                      📍 {isTamil ? activeArt.originRegionTa : activeArt.originRegionEn}
                    </span>
                  </div>

                  <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 900, color: '#FFF' }}>
                    {isTamil ? activeArt.nameTa : activeArt.nameEn}
                  </h2>

                  <div
                    style={{
                      background: 'rgba(168, 85, 247, 0.08)',
                      border: '1.5px solid rgba(168, 85, 247, 0.3)',
                      borderRadius: '10px',
                      padding: '12px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#A855F7', marginBottom: '4px' }}>
                      {isTamil ? 'பண்பாட்டு & இலக்கியப் பின்னணி:' : 'Cultural & Literary Heritage Context:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#F3E8FF', lineHeight: 1.5 }}>
                      {isTamil ? activeArt.culturalSpiritualContextTa : activeArt.culturalSpiritualContextEn}
                    </p>
                  </div>

                  <div
                    style={{
                      background: 'rgba(34, 197, 94, 0.08)',
                      border: '1.5px solid rgba(34, 197, 94, 0.3)',
                      borderRadius: '10px',
                      padding: '12px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#22C55E', marginBottom: '4px' }}>
                      {isTamil ? 'அரசாணை & சட்டப்பூர்வ அங்கீகாரம்:' : 'Statutory & Government Recognition:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#DCFCE7', lineHeight: 1.5 }}>
                      {isTamil ? activeArt.statutoryRecognitionTa : activeArt.statutoryRecognitionEn}
                    </p>
                  </div>

                  <div
                    style={{
                      background: 'rgba(245, 158, 11, 0.08)',
                      border: '1.5px solid rgba(245, 158, 11, 0.3)',
                      borderRadius: '10px',
                      padding: '12px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#F59E0B', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Flame size={14} />
                      {isTamil ? 'TNPSC தேர்வு பார்வை & வரலாற்று சான்றுகள்:' : 'TNPSC High-Yield Exam Benchmark:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#FEF3C7', lineHeight: 1.5 }}>
                      {isTamil ? activeArt.highYieldExamFactTa : activeArt.highYieldExamFactEn}
                    </p>
                  </div>

                  <div style={{ background: '#151C33', border: '1px solid #000', borderRadius: '10px', padding: '10px', fontSize: '11px', color: '#CBD5E1' }}>
                    <strong style={{ color: '#C084FC' }}>{isTamil ? 'பயன்படுத்தப்படும் கருவிகள் / வாத்தியங்கள்:' : 'Primary Instruments:'} </strong>
                    {isTamil ? activeArt.primaryInstrumentsTa : activeArt.primaryInstrumentsEn}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Sangam Ainthinai Landscapes */}
          {activeTab === 'ainthinai' && (
            <div style={{ padding: '20px', overflowX: 'auto' }}>
              <div
                style={{
                  minWidth: '700px',
                  background: '#0E1424',
                  border: '2px solid #000',
                  borderRadius: '12px',
                  boxShadow: '4px 4px 0px #000',
                  overflow: 'hidden',
                }}
              >
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px' }}>
                  <thead>
                    <tr style={{ background: '#3B0764', borderBottom: '2px solid #000', color: '#C084FC' }}>
                      <th style={{ padding: '12px 14px', fontWeight: 900 }}>{isTamil ? 'திணை (Thinai)' : 'Thinai'}</th>
                      <th style={{ padding: '12px 14px', fontWeight: 900 }}>{isTamil ? 'நிலம் (Landscape)' : 'Landscape'}</th>
                      <th style={{ padding: '12px 14px', fontWeight: 900 }}>{isTamil ? 'தெய்வம் (Deity)' : 'Deity'}</th>
                      <th style={{ padding: '12px 14px', fontWeight: 900 }}>{isTamil ? 'மக்கள் (People)' : 'People'}</th>
                      <th style={{ padding: '12px 14px', fontWeight: 900 }}>{isTamil ? 'தொழில் (Occupation)' : 'Occupation'}</th>
                      <th style={{ padding: '12px 14px', fontWeight: 900 }}>{isTamil ? 'மலர் & யாழ்' : 'Flower & Yazh'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SANGAM_AINTHINAI_MATRIX.map((row, i) => (
                      <tr
                        key={row.thinaiEn}
                        style={{
                          borderBottom: i === SANGAM_AINTHINAI_MATRIX.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.08)',
                          background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                        }}
                      >
                        <td style={{ padding: '12px 14px', fontWeight: 900, color: '#FDE047' }}>
                          {isTamil ? row.thinaiTa : row.thinaiEn}
                        </td>
                        <td style={{ padding: '12px 14px', color: '#FFF' }}>
                          {isTamil ? row.landscapeTa : row.landscapeEn}
                        </td>
                        <td style={{ padding: '12px 14px', fontWeight: 800, color: '#C084FC' }}>
                          {isTamil ? row.presidingDeityTa : row.presidingDeityEn}
                        </td>
                        <td style={{ padding: '12px 14px', color: '#38BDF8' }}>
                          {isTamil ? row.indigenousPeopleTa : row.indigenousPeopleEn}
                        </td>
                        <td style={{ padding: '12px 14px', color: '#94A3B8' }}>
                          {isTamil ? row.primaryOccupationTa : row.primaryOccupationEn}
                        </td>
                        <td style={{ padding: '12px 14px', color: '#D1FAE5' }}>
                          {isTamil ? `${row.characteristicFlowerTa} • ${row.melodicYazhTa}` : `${row.characteristicFlowerEn} • ${row.melodicYazhEn}`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 3: Unit 8 Culture Quiz */}
          {activeTab === 'quiz' && (
            <div style={{ padding: '20px' }}>
              <div
                className="codedex-card"
                style={{
                  background: '#0E1424',
                  border: '2px solid #000',
                  boxShadow: '4px 4px 0px #000',
                  borderRadius: '12px',
                  padding: '20px',
                  maxWidth: '700px',
                  margin: '0 auto',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span
                    style={{
                      background: '#A855F7',
                      color: '#000',
                      border: '1px solid #000',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '3px 8px',
                    }}
                  >
                    QUESTION {currentQuizIdx + 1} OF {TN_FOLK_CULTURE_QUIZ.length}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: '#FDE047' }}>
                    Unit 8 Heritage Pattern
                  </span>
                </div>

                <h3 style={{ margin: '0 0 16px 0', fontSize: '15px', fontWeight: 800, color: '#FFF', lineHeight: 1.5 }}>
                  {isTamil ? currentQ.questionTa : currentQ.questionEn}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {(isTamil ? currentQ.optionsTa : currentQ.optionsEn).map((opt, oIdx) => {
                    let btnBg = '#151C33';
                    let borderCol = '#000';
                    let textCol = '#FFF';

                    if (isAnswered) {
                      if (oIdx === currentQ.correctIndex) {
                        btnBg = 'rgba(34, 197, 94, 0.2)';
                        borderCol = '#22C55E';
                        textCol = '#22C55E';
                      } else if (selectedAnswers[currentQ.id] === oIdx) {
                        btnBg = 'rgba(239, 68, 68, 0.2)';
                        borderCol = '#EF4444';
                        textCol = '#EF4444';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectOption(oIdx)}
                        className="codedex-btn"
                        style={{
                          minHeight: '44px',
                          padding: '12px 16px',
                          background: btnBg,
                          border: `2px solid ${borderCol}`,
                          borderRadius: '10px',
                          boxShadow: '3px 3px 0px #000',
                          color: textCol,
                          fontWeight: 700,
                          fontSize: '13px',
                          textAlign: 'left',
                          cursor: isAnswered ? 'default' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexShrink: 0,
                        }}
                      >
                        <span>{opt}</span>
                        {isAnswered && oIdx === currentQ.correctIndex && <CheckCircle2 size={18} color="#22C55E" />}
                        {isAnswered && selectedAnswers[currentQ.id] === oIdx && oIdx !== currentQ.correctIndex && (
                          <XCircle size={18} color="#EF4444" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    style={{
                      marginTop: '16px',
                      padding: '12px',
                      background: isCorrect ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                      border: `1.5px solid ${isCorrect ? '#22C55E' : '#EF4444'}`,
                      borderRadius: '8px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: isCorrect ? '#22C55E' : '#EF4444', marginBottom: '4px' }}>
                      {isCorrect ? (isTamil ? 'சரி! (Correct)' : 'Correct!') : (isTamil ? 'தவறு (Incorrect)' : 'Incorrect!')}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#E2E8F0', lineHeight: 1.5 }}>
                      {isTamil ? currentQ.explanationTa : currentQ.explanationEn}
                    </p>
                  </div>
                )}

                {/* Navigation */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '20px' }}>
                  <button
                    onClick={handlePrevQuestion}
                    disabled={currentQuizIdx === 0}
                    className="codedex-btn"
                    style={{
                      minHeight: '44px',
                      padding: '8px 16px',
                      background: currentQuizIdx === 0 ? '#334155' : '#1E293B',
                      color: currentQuizIdx === 0 ? '#64748B' : '#FFF',
                      border: '2px solid #000',
                      borderRadius: '8px',
                      boxShadow: '2px 2px 0px #000',
                      fontWeight: 700,
                      fontSize: '12px',
                      cursor: currentQuizIdx === 0 ? 'not-allowed' : 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    {isTamil ? 'முந்தையது' : 'Previous'}
                  </button>
                  <button
                    onClick={handleNextQuestion}
                    disabled={currentQuizIdx === TN_FOLK_CULTURE_QUIZ.length - 1}
                    className="codedex-btn"
                    style={{
                      minHeight: '44px',
                      padding: '8px 16px',
                      background: currentQuizIdx === TN_FOLK_CULTURE_QUIZ.length - 1 ? '#334155' : '#A855F7',
                      color: '#000',
                      border: '2px solid #000',
                      borderRadius: '8px',
                      boxShadow: '2px 2px 0px #000',
                      fontWeight: 800,
                      fontSize: '12px',
                      cursor: currentQuizIdx === TN_FOLK_CULTURE_QUIZ.length - 1 ? 'not-allowed' : 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    {isTamil ? 'அடுத்தது' : 'Next Question'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
