import React, { useState } from 'react';
import {
  Rocket,
  Cpu,
  Wind,
  Shield,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Search,
  MapPin,
  ExternalLink,
  ChevronRight,
  Award,
  X,
  Zap,
  Globe2,
} from 'lucide-react';
import {
  TN_SPACE_AND_RESEARCH_FACILITIES,
  TN_INDUSTRIAL_AND_CLEAN_ENERGY,
  TN_SCIENCE_QUIZ,
  SpaceFacility,
  IndustrialCluster,
} from '../../data/tnScienceTechData';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface TnScienceTechModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnScienceTechModal: React.FC<TnScienceTechModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'space' | 'industry' | 'quiz'>('space');
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>(
    TN_SPACE_AND_RESEARCH_FACILITIES[0].id
  );
  const [selectedClusterId, setSelectedClusterId] = useState<string>(
    TN_INDUSTRIAL_AND_CLEAN_ENERGY[0].id
  );

  // Quiz state
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  if (!isOpen && !asPage) return null;

  const activeFacility =
    TN_SPACE_AND_RESEARCH_FACILITIES.find((f) => f.id === selectedFacilityId) ||
    TN_SPACE_AND_RESEARCH_FACILITIES[0];

  const activeCluster =
    TN_INDUSTRIAL_AND_CLEAN_ENERGY.find((c) => c.id === selectedClusterId) ||
    TN_INDUSTRIAL_AND_CLEAN_ENERGY[0];

  const currentQ = TN_SCIENCE_QUIZ[currentQuizIdx];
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
    if (currentQuizIdx < TN_SCIENCE_QUIZ.length - 1) {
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
              background: 'linear-gradient(135deg, #0284C7 0%, #0369A1 50%, #075985 100%)',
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
                  background: '#38BDF8',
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
                🚀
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
                      ? 'தமிழக அறிவியல் தொழில்நுட்பம், விண்வெளி & தொழிற்துறை'
                      : 'TN Science, Technology, Spaceport & Industrial Hubs'}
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
                    UNIT 2 & 9 TECH
                  </span>
                </div>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#E0F2FE' }}>
                  {isTamil
                    ? 'குலசேகரப்பட்டினம் SSLV ஏவுதளம், மகேந்திரகிரி இஸ்ரோ, பாதுகாப்பு பெருவழி & காற்றாலை'
                    : 'Kulasekarapattinam Spaceport, IPRC Mahendragiri, TNDIC Corridor & Muppandal Wind'}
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
              { id: 'space', icon: <Rocket size={16} />, en: 'Space & Astro Facilities', ta: 'விண்வெளி & வானாய்வகம்' },
              { id: 'industry', icon: <Cpu size={16} />, en: 'Defence & Clean Energy Clusters', ta: 'பாதுகாப்பு & பசுமை ஆற்றல்' },
              { id: 'quiz', icon: <Award size={16} />, en: 'Unit 2 & 9 Tech Quiz', ta: 'தொழில்நுட்ப மாதிரி வினாக்கள்' },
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
                    background: active ? '#0284C7' : 'transparent',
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

          {/* Tab 1: Space & Astronomical Facilities */}
          {activeTab === 'space' && (
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                {/* Facilities List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {TN_SPACE_AND_RESEARCH_FACILITIES.map((fac) => {
                    const isSelected = fac.id === selectedFacilityId;
                    return (
                      <div
                        key={fac.id}
                        onClick={() => {
                          arcadeAudio.play('pop');
                          setSelectedFacilityId(fac.id);
                        }}
                        className="codedex-card"
                        style={{
                          padding: '14px',
                          background: isSelected ? 'rgba(56, 189, 248, 0.15)' : '#0E1424',
                          border: isSelected ? '2.5px solid #38BDF8' : '2px solid #000',
                          boxShadow: isSelected ? '4px 4px 0px #38BDF8' : '3px 3px 0px #000',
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
                              background: '#38BDF8',
                              color: '#000',
                              border: '1px solid #000',
                              borderRadius: '4px',
                              padding: '2px 6px',
                            }}
                          >
                            {fac.nodalAgencyEn.split('/')[0]}
                          </span>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: '#FDE047', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <MapPin size={12} />
                            {isTamil ? fac.districtTa : fac.districtEn}
                          </span>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: '14px', color: '#FFF' }}>
                          🚀 {isTamil ? fac.nameTa : fac.nameEn}
                        </div>
                        <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>
                          📍 {isTamil ? fac.locationTa : fac.locationEn}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Detail View of Active Facility */}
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
                        background: '#0284C7',
                        color: '#FFF',
                        border: '1.5px solid #000',
                        boxShadow: '2px 2px 0px #000',
                        fontSize: '11px',
                        fontWeight: 900,
                        padding: '3px 8px',
                        borderRadius: '6px',
                      }}
                    >
                      {isTamil ? activeFacility.nodalAgencyTa : activeFacility.nodalAgencyEn}
                    </span>
                    <span style={{ fontSize: '11px', color: '#38BDF8' }}>
                      📍 {isTamil ? `${activeFacility.districtTa} மாவட்டம்` : `${activeFacility.districtEn} District`}
                    </span>
                  </div>

                  <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 900, color: '#FFF' }}>
                    {isTamil ? activeFacility.nameTa : activeFacility.nameEn}
                  </h2>

                  <div
                    style={{
                      background: 'rgba(56, 189, 248, 0.08)',
                      border: '1.5px solid rgba(56, 189, 248, 0.3)',
                      borderRadius: '10px',
                      padding: '12px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#38BDF8', marginBottom: '4px' }}>
                      {isTamil ? 'முதன்மை பணி & உள்கட்டமைப்பு:' : 'Core Mandate & Technical Scope:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#E0F2FE', lineHeight: 1.5 }}>
                      {isTamil ? activeFacility.coreMandateTa : activeFacility.coreMandateEn}
                    </p>
                  </div>

                  <div
                    style={{
                      background: 'rgba(16, 185, 129, 0.08)',
                      border: '1.5px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '10px',
                      padding: '12px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#10B981', marginBottom: '4px' }}>
                      {isTamil ? 'புவியியல் & சுற்றுப்பாதை அனுகூலம் (Orbital Advantage):' : 'Geographical & Orbital Advantage:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#D1FAE5', lineHeight: 1.5 }}>
                      {isTamil ? activeFacility.orbitalAdvantageTa : activeFacility.orbitalAdvantageEn}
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
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#F59E0B', marginBottom: '4px' }}>
                      {isTamil ? 'TNPSC தேர்வு பார்வை & வரலாற்று முக்கியத்துவம்:' : 'TNPSC High-Yield Exam Benchmark:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#FEF3C7', lineHeight: 1.5 }}>
                      {isTamil ? activeFacility.highYieldExamPointTa : activeFacility.highYieldExamPointEn}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Defence & Clean Energy Clusters */}
          {activeTab === 'industry' && (
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                {TN_INDUSTRIAL_AND_CLEAN_ENERGY.map((cl) => {
                  const isSelected = cl.id === selectedClusterId;
                  return (
                    <div
                      key={cl.id}
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setSelectedClusterId(cl.id);
                      }}
                      className="codedex-card"
                      style={{
                        padding: '16px',
                        background: isSelected ? 'rgba(2, 132, 199, 0.15)' : '#0E1424',
                        border: isSelected ? '2.5px solid #0284C7' : '2px solid #000',
                        boxShadow: isSelected ? '4px 4px 0px #0284C7' : '3px 3px 0px #000',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span
                          style={{
                            background: '#0284C7',
                            color: '#FFF',
                            border: '1px solid #000',
                            borderRadius: '4px',
                            fontSize: '11px',
                            fontWeight: 900,
                            padding: '2px 6px',
                          }}
                        >
                          {cl.nodalAgency.split('(')[0]}
                        </span>
                      </div>
                      <div style={{ fontWeight: 900, fontSize: '15px', color: '#FFF' }}>
                        🏭 {isTamil ? cl.nameTa : cl.nameEn}
                      </div>
                      <div style={{ fontSize: '11px', color: '#38BDF8', marginTop: '6px' }}>
                        Nodes: {(isTamil ? cl.nodesTa : cl.nodesEn).join(' • ')}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Detailed Card for Selected Cluster */}
              <div
                className="codedex-card"
                style={{
                  background: '#0E1424',
                  border: '2.5px solid #000',
                  boxShadow: '4px 4px 0px #000',
                  borderRadius: '14px',
                  padding: '20px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                  <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 900, color: '#38BDF8' }}>
                    {isTamil ? activeCluster.nameTa : activeCluster.nameEn}
                  </h3>
                  <span
                    style={{
                      background: '#10B981',
                      color: '#000',
                      border: '1.5px solid #000',
                      boxShadow: '2px 2px 0px #000',
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '3px 8px',
                      borderRadius: '6px',
                    }}
                  >
                    AGENCY: {activeCluster.nodalAgency}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                  <div
                    style={{
                      background: 'rgba(2, 132, 199, 0.08)',
                      border: '1.5px solid rgba(2, 132, 199, 0.3)',
                      borderRadius: '10px',
                      padding: '14px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#38BDF8', marginBottom: '4px' }}>
                      {isTamil ? 'துறைசார் கவனம் & உற்பத்தி விவரம்:' : 'Sector Focus & Manufacturing Scope:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#E0F2FE', lineHeight: 1.5 }}>
                      {isTamil ? activeCluster.sectorFocusTa : activeCluster.sectorFocusEn}
                    </p>
                  </div>

                  <div
                    style={{
                      background: 'rgba(245, 158, 11, 0.08)',
                      border: '1.5px solid rgba(245, 158, 11, 0.3)',
                      borderRadius: '10px',
                      padding: '14px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#F59E0B', marginBottom: '4px' }}>
                      {isTamil ? 'தேர்வு முக்கியத்துவம் & மாநில சாதனை:' : 'Exam Significance & State Benchmark:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#FEF3C7', lineHeight: 1.5 }}>
                      {isTamil ? activeCluster.examSignificanceTa : activeCluster.examSignificanceEn}
                    </p>
                  </div>
                </div>

                <div style={{ marginTop: '14px', background: '#151C33', border: '1px solid #000', borderRadius: '10px', padding: '12px' }}>
                  <div style={{ fontWeight: 800, fontSize: '12px', color: '#10B981', marginBottom: '6px' }}>
                    {isTamil ? 'முக்கிய திட்டங்கள் மற்றும் தொழிற்கூடங்கள்:' : 'Flagship Projects & Industrial Units:'}
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '11px', color: '#CBD5E1', lineHeight: 1.5 }}>
                    {(isTamil ? activeCluster.keyProjectsTa : activeCluster.keyProjectsEn).map((proj, pIdx) => (
                      <li key={pIdx}>{proj}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Unit 2 & 9 Tech Quiz */}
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
                      background: '#0284C7',
                      color: '#FFF',
                      border: '1px solid #000',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '3px 8px',
                    }}
                  >
                    QUESTION {currentQuizIdx + 1} OF {TN_SCIENCE_QUIZ.length}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: '#38BDF8' }}>
                    Unit 2 & 9 TNPSC Pattern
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
                    disabled={currentQuizIdx === TN_SCIENCE_QUIZ.length - 1}
                    className="codedex-btn"
                    style={{
                      minHeight: '44px',
                      padding: '8px 16px',
                      background: currentQuizIdx === TN_SCIENCE_QUIZ.length - 1 ? '#334155' : '#0284C7',
                      color: '#FFF',
                      border: '2px solid #000',
                      borderRadius: '8px',
                      boxShadow: '2px 2px 0px #000',
                      fontWeight: 800,
                      fontSize: '12px',
                      cursor: currentQuizIdx === TN_SCIENCE_QUIZ.length - 1 ? 'not-allowed' : 'pointer',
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
