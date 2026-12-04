import React, { useState } from 'react';
import {
  Scale,
  Shield,
  FileCheck2,
  AlertCircle,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Building2,
  Search,
  ExternalLink,
  ChevronRight,
  Award,
  X,
  Compass,
} from 'lucide-react';
import {
  TN_STATUTORY_COMMISSIONS,
  TN_COMMISSIONS_QUIZ,
  StatutoryCommission,
} from '../../data/tnStatutoryCommissionsData';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface TnStatutoryCommissionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnStatutoryCommissionsModal: React.FC<TnStatutoryCommissionsModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'commissions' | 'comparison' | 'quiz'>('commissions');
  const [selectedCommissionId, setSelectedCommissionId] = useState<string>(
    TN_STATUTORY_COMMISSIONS[0].id
  );

  // Quiz state
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  if (!isOpen && !asPage) return null;

  const activeCommission =
    TN_STATUTORY_COMMISSIONS.find((c) => c.id === selectedCommissionId) ||
    TN_STATUTORY_COMMISSIONS[0];

  const currentQ = TN_COMMISSIONS_QUIZ[currentQuizIdx];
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
    if (currentQuizIdx < TN_COMMISSIONS_QUIZ.length - 1) {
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
              background: 'linear-gradient(135deg, #4338CA 0%, #3730A3 50%, #312E81 100%)',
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
                  background: '#6366F1',
                  border: '2px solid #000',
                  boxShadow: '3px 3px 0px #000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFF',
                  fontWeight: 900,
                  fontSize: '22px',
                  flexShrink: 0,
                }}
              >
                ⚖️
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
                      ? 'தமிழக அரசியலமைப்பு & சட்டப்பூர்வ ஆணையங்கள்'
                      : 'TN Statutory Commissions & Constitutional Watchdogs'}
                  </h1>
                  <span
                    style={{
                      background: '#10B981',
                      color: '#000',
                      border: '1.5px solid #000',
                      boxShadow: '2px 2px 0px #000',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '2px 8px',
                    }}
                  >
                    UNIT 5 POLITY
                  </span>
                </div>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#E0E7FF' }}>
                  {isTamil
                    ? 'மனித உரிமைகள் ஆணையம், தகவல் ஆணையம், மாநில தேர்தல் ஆணையம் & லோக்ஆயுக்தா சட்ட வரம்புகள்'
                    : 'SHRC, TNSIC (RTI), State Election Commission, Lokayukta & SFC Framework'}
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
              { id: 'commissions', icon: <Scale size={16} />, en: 'Commissions Directory', ta: 'ஆணையங்கள் பட்டியல்' },
              { id: 'comparison', icon: <FileCheck2 size={16} />, en: 'Appointment & Removal Matrix', ta: 'நியமனம் & பதவிநீக்க அட்டவணை' },
              { id: 'quiz', icon: <Award size={16} />, en: 'Polity Pitfall Quiz', ta: 'அரசியலமைப்பு மாதிரி வினாக்கள்' },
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
                    background: active ? '#6366F1' : 'transparent',
                    color: active ? '#FFF' : 'var(--text-muted, #94A3B8)',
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

          {/* Tab 1: Commissions Directory */}
          {activeTab === 'commissions' && (
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                {/* Commission Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {TN_STATUTORY_COMMISSIONS.map((comm) => {
                    const isSelected = comm.id === selectedCommissionId;
                    const isConst = comm.statutoryType === 'Constitutional';
                    return (
                      <div
                        key={comm.id}
                        onClick={() => {
                          arcadeAudio.play('pop');
                          setSelectedCommissionId(comm.id);
                        }}
                        className="codedex-card"
                        style={{
                          padding: '14px',
                          background: isSelected ? 'rgba(99, 102, 241, 0.15)' : '#0E1424',
                          border: isSelected ? '2.5px solid #6366F1' : '2px solid #000',
                          boxShadow: isSelected ? '4px 4px 0px #6366F1' : '3px 3px 0px #000',
                          borderRadius: '12px',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 900,
                              background: isConst ? '#10B981' : '#F59E0B',
                              color: '#000',
                              border: '1px solid #000',
                              borderRadius: '4px',
                              padding: '2px 6px',
                            }}
                          >
                            {comm.statutoryType.toUpperCase()}
                          </span>
                          <span style={{ fontSize: '11px', color: '#94A3B8' }}>
                            📍 {isTamil ? comm.headquartersTa.split(',')[0] : comm.headquartersEn.split(',')[0]}
                          </span>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: '14px', color: '#FFF' }}>
                          {isTamil ? comm.nameTa : comm.nameEn}
                        </div>
                        <div style={{ fontSize: '11px', color: '#818CF8', marginTop: '4px' }}>
                          📜 {isTamil ? comm.legalSourceTa : comm.legalSourceEn}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Detail View of Active Commission */}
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
                        background: '#6366F1',
                        color: '#FFF',
                        border: '1.5px solid #000',
                        boxShadow: '2px 2px 0px #000',
                        fontSize: '11px',
                        fontWeight: 900,
                        padding: '3px 8px',
                        borderRadius: '6px',
                      }}
                    >
                      {activeCommission.statutoryType.toUpperCase()} STATUS
                    </span>
                    <span style={{ fontSize: '11px', color: '#A5B4FC' }}>
                      HQ: {isTamil ? activeCommission.headquartersTa : activeCommission.headquartersEn}
                    </span>
                  </div>

                  <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 900, color: '#FFF' }}>
                    {isTamil ? activeCommission.nameTa : activeCommission.nameEn}
                  </h2>

                  <div style={{ background: '#151C33', border: '1.5px solid #000', borderRadius: '10px', padding: '12px' }}>
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#6366F1', marginBottom: '4px' }}>
                      {isTamil ? 'உறுப்பினர்கள் கட்டமைப்பு (Composition):' : 'Commission Composition & Qualifications:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#E2E8F0', lineHeight: 1.5 }}>
                      {isTamil ? activeCommission.compositionTa : activeCommission.compositionEn}
                    </p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                    <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1.5px solid rgba(16, 185, 129, 0.3)', borderRadius: '10px', padding: '10px' }}>
                      <div style={{ fontWeight: 800, fontSize: '11px', color: '#10B981', marginBottom: '3px' }}>
                        {isTamil ? 'நியமனம் (Appointment):' : 'Appointing Authority:'}
                      </div>
                      <div style={{ fontSize: '11px', color: '#D1FAE5' }}>
                        {isTamil ? activeCommission.appointmentCommitteeTa : activeCommission.appointmentCommitteeEn}
                      </div>
                    </div>
                    <div style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1.5px solid rgba(239, 68, 68, 0.3)', borderRadius: '10px', padding: '10px' }}>
                      <div style={{ fontWeight: 800, fontSize: '11px', color: '#EF4444', marginBottom: '3px' }}>
                        {isTamil ? 'பதவிநீக்கம் (Removal):' : 'Removal Authority:'}
                      </div>
                      <div style={{ fontSize: '11px', color: '#FEE2E2', fontWeight: 700 }}>
                        {isTamil ? activeCommission.removalAuthorityTa : activeCommission.removalAuthorityEn}
                      </div>
                    </div>
                  </div>

                  <div style={{ background: 'rgba(245, 158, 11, 0.08)', border: '1.5px solid rgba(245, 158, 11, 0.3)', borderRadius: '10px', padding: '12px' }}>
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#F59E0B', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <AlertCircle size={14} />
                      {isTamil ? 'TNPSC தேர்வு பொறி & முக்கியக் குறிப்பு:' : 'TNPSC High-Yield Exam Pitfall:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#FEF3C7', lineHeight: 1.5 }}>
                      {isTamil ? activeCommission.highYieldTrapTa : activeCommission.highYieldTrapEn}
                    </p>
                  </div>

                  <div style={{ background: '#151C33', border: '1px solid #000', borderRadius: '10px', padding: '12px' }}>
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#38BDF8', marginBottom: '6px' }}>
                      {isTamil ? 'முக்கிய அதிகாரங்கள் & பணிகள்:' : 'Core Statutory Powers & Jurisdictions:'}
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '11px', color: '#CBD5E1', lineHeight: 1.5 }}>
                      {(isTamil ? activeCommission.keyFunctionsTa : activeCommission.keyFunctionsEn).map((func, fIdx) => (
                        <li key={fIdx}>{func}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Appointment & Removal Comparison Matrix */}
          {activeTab === 'comparison' && (
            <div style={{ padding: '20px', overflowX: 'auto' }}>
              <div
                style={{
                  minWidth: '650px',
                  background: '#0E1424',
                  border: '2px solid #000',
                  borderRadius: '12px',
                  boxShadow: '4px 4px 0px #000',
                  overflow: 'hidden',
                }}
              >
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px' }}>
                  <thead>
                    <tr style={{ background: '#1E293B', borderBottom: '2px solid #000', color: '#6366F1' }}>
                      <th style={{ padding: '12px 14px', fontWeight: 900 }}>{isTamil ? 'ஆணையம் (Commission)' : 'Commission'}</th>
                      <th style={{ padding: '12px 14px', fontWeight: 900 }}>{isTamil ? 'வகை (Type)' : 'Status'}</th>
                      <th style={{ padding: '12px 14px', fontWeight: 900 }}>{isTamil ? 'சட்ட அடிப்படை (Source)' : 'Legal Basis'}</th>
                      <th style={{ padding: '12px 14px', fontWeight: 900 }}>{isTamil ? 'நியமன முறை (Appointment)' : 'Appointment'}</th>
                      <th style={{ padding: '12px 14px', fontWeight: 900 }}>{isTamil ? 'பதவிநீக்கம் (Removal)' : 'Removal'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TN_STATUTORY_COMMISSIONS.map((c, i) => (
                      <tr
                        key={c.id}
                        style={{
                          borderBottom: i === TN_STATUTORY_COMMISSIONS.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.08)',
                          background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                        }}
                      >
                        <td style={{ padding: '12px 14px', fontWeight: 800, color: '#FFF' }}>
                          {isTamil ? c.nameTa : c.nameEn}
                        </td>
                        <td style={{ padding: '12px 14px' }}>
                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: 900,
                              background: c.statutoryType === 'Constitutional' ? '#10B981' : '#F59E0B',
                              color: '#000',
                              padding: '2px 6px',
                              borderRadius: '4px',
                            }}
                          >
                            {c.statutoryType}
                          </span>
                        </td>
                        <td style={{ padding: '12px 14px', color: '#94A3B8' }}>
                          {isTamil ? c.legalSourceTa : c.legalSourceEn}
                        </td>
                        <td style={{ padding: '12px 14px', color: '#D1FAE5' }}>
                          {isTamil ? c.appointmentCommitteeTa : c.appointmentCommitteeEn}
                        </td>
                        <td style={{ padding: '12px 14px', color: '#FECACA', fontWeight: 700 }}>
                          {isTamil ? c.removalAuthorityTa : c.removalAuthorityEn}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 3: Polity Pitfall Quiz */}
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
                      background: '#6366F1',
                      color: '#FFF',
                      border: '1px solid #000',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '3px 8px',
                    }}
                  >
                    POLITY QUESTION {currentQuizIdx + 1} OF {TN_COMMISSIONS_QUIZ.length}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: '#10B981' }}>
                    Unit 5 Exam Standard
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
                        btnBg = 'rgba(16, 185, 129, 0.2)';
                        borderCol = '#10B981';
                        textCol = '#10B981';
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
                        {isAnswered && oIdx === currentQ.correctIndex && <CheckCircle2 size={18} color="#10B981" />}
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
                      background: isCorrect ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                      border: `1.5px solid ${isCorrect ? '#10B981' : '#EF4444'}`,
                      borderRadius: '8px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: isCorrect ? '#10B981' : '#EF4444', marginBottom: '4px' }}>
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
                    disabled={currentQuizIdx === TN_COMMISSIONS_QUIZ.length - 1}
                    className="codedex-btn"
                    style={{
                      minHeight: '44px',
                      padding: '8px 16px',
                      background: currentQuizIdx === TN_COMMISSIONS_QUIZ.length - 1 ? '#334155' : '#6366F1',
                      color: '#FFF',
                      border: '2px solid #000',
                      borderRadius: '8px',
                      boxShadow: '2px 2px 0px #000',
                      fontWeight: 800,
                      fontSize: '12px',
                      cursor: currentQuizIdx === TN_COMMISSIONS_QUIZ.length - 1 ? 'not-allowed' : 'pointer',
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
