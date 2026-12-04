import React, { useState } from 'react';
import {
  Wheat,
  Droplets,
  Calendar,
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
  TN_7_AGRO_CLIMATIC_ZONES,
  TN_CROPPING_SEASONS,
  TN_IRRIGATION_PROJECTS,
  TN_AGRI_QUIZ,
  AgroClimaticZone,
  CroppingSeason,
  IrrigationProject,
} from '../../data/tnAgricultureData';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface TnAgricultureModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnAgricultureModal: React.FC<TnAgricultureModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'zones' | 'seasons' | 'dams' | 'quiz'>('zones');
  const [selectedZoneId, setSelectedZoneId] = useState<string>(TN_7_AGRO_CLIMATIC_ZONES[0].id);
  const [selectedDamId, setSelectedDamId] = useState<string>(TN_IRRIGATION_PROJECTS[0].id);

  // Quiz state
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  if (!isOpen && !asPage) return null;

  const activeZone =
    TN_7_AGRO_CLIMATIC_ZONES.find((z) => z.id === selectedZoneId) ||
    TN_7_AGRO_CLIMATIC_ZONES[0];

  const activeDam =
    TN_IRRIGATION_PROJECTS.find((d) => d.id === selectedDamId) ||
    TN_IRRIGATION_PROJECTS[0];

  const currentQ = TN_AGRI_QUIZ[currentQuizIdx];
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
    if (currentQuizIdx < TN_AGRI_QUIZ.length - 1) {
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
              background: 'linear-gradient(135deg, #15803D 0%, #166534 50%, #14532D 100%)',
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
                  background: '#22C55E',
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
                🌾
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
                      ? 'தமிழக வேளாண்மை, பாசனத் திட்டங்கள் & பயிர் பருவங்கள்'
                      : 'TN Agriculture, Irrigation Projects & Cropping Seasons'}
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
                    UNIT 3 & 9 GEOGRAPHY
                  </span>
                </div>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#DCFCE7' }}>
                  {isTamil
                    ? '7 வேளாண் காலநிலை மண்டலங்கள், கல்லணை, மேட்டூர், முல்லைப் பெரியாறு & குறுவை-சம்பா'
                    : '7 Agro-Climatic Zones, Grand Anicut, Mettur Dam, Mullaperiyar & Paddy Seasons'}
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
              { id: 'zones', icon: <Wheat size={16} />, en: '7 Agro-Climatic Zones', ta: '7 வேளாண் மண்டலங்கள்' },
              { id: 'seasons', icon: <Calendar size={16} />, en: 'Paddy Cropping Seasons', ta: 'பயிர் பருவங்கள் (குறுவை/சம்பா)' },
              { id: 'dams', icon: <Droplets size={16} />, en: 'Historic Dams & Canals', ta: 'வரலாற்று அணைகள் & பாசனம்' },
              { id: 'quiz', icon: <Award size={16} />, en: 'Agriculture Exam Quiz', ta: 'வேளாண்மை மாதிரி வினாக்கள்' },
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
                    background: active ? '#22C55E' : 'transparent',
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

          {/* Tab 1: 7 Agro-Climatic Zones */}
          {activeTab === 'zones' && (
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                {/* Zone Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {TN_7_AGRO_CLIMATIC_ZONES.map((zone) => {
                    const isSelected = zone.id === selectedZoneId;
                    return (
                      <div
                        key={zone.id}
                        onClick={() => {
                          arcadeAudio.play('pop');
                          setSelectedZoneId(zone.id);
                        }}
                        className="codedex-card"
                        style={{
                          padding: '14px',
                          background: isSelected ? 'rgba(34, 197, 94, 0.15)' : '#0E1424',
                          border: isSelected ? '2.5px solid #22C55E' : '2px solid #000',
                          boxShadow: isSelected ? '4px 4px 0px #22C55E' : '3px 3px 0px #000',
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
                              background: '#22C55E',
                              color: '#000',
                              border: '1px solid #000',
                              borderRadius: '4px',
                              padding: '2px 6px',
                            }}
                          >
                            🌧️ {zone.annualRainfallMm} mm
                          </span>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: '14px', color: '#FFF' }}>
                          🌱 {isTamil ? zone.nameTa : zone.nameEn}
                        </div>
                        <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>
                          📍 {(isTamil ? zone.districtsCoveredTa : zone.districtsCoveredEn).slice(0, 3).join(', ')}...
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Detail View of Active Zone */}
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
                        background: '#15803D',
                        color: '#FFF',
                        border: '1.5px solid #000',
                        boxShadow: '2px 2px 0px #000',
                        fontSize: '11px',
                        fontWeight: 900,
                        padding: '3px 8px',
                        borderRadius: '6px',
                      }}
                    >
                      ANNUAL RAINFALL: {activeZone.annualRainfallMm} MM
                    </span>
                  </div>

                  <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 900, color: '#FFF' }}>
                    {isTamil ? activeZone.nameTa : activeZone.nameEn}
                  </h2>

                  <div style={{ fontSize: '12px', color: '#38BDF8', fontWeight: 700 }}>
                    📍 <strong>{isTamil ? 'உட்பட்ட மாவட்டங்கள்:' : 'Covered Districts:'} </strong>
                    {(isTamil ? activeZone.districtsCoveredTa : activeZone.districtsCoveredEn).join(', ')}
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
                      {isTamil ? 'மண் வளம் (Soil Type):' : 'Predominant Soil Type:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#DCFCE7', lineHeight: 1.5 }}>
                      {isTamil ? activeZone.predominantSoilTa : activeZone.predominantSoilEn}
                    </p>
                  </div>

                  <div style={{ background: '#151C33', border: '1px solid #000', borderRadius: '10px', padding: '12px' }}>
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#F59E0B', marginBottom: '4px' }}>
                      {isTamil ? 'முதன்மைப் பயிர்கள் (Major Crops):' : 'Major Agricultural Crops:'}
                    </div>
                    <div style={{ fontSize: '12px', color: '#CBD5E1' }}>
                      {(isTamil ? activeZone.majorCropsTa : activeZone.majorCropsEn).join(' • ')}
                    </div>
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
                      {isTamil ? 'TNPSC தேர்வு பார்வை & முக்கியத்துவம்:' : 'TNPSC High-Yield Fact:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#FEF3C7', lineHeight: 1.5 }}>
                      {isTamil ? activeZone.highYieldFactTa : activeZone.highYieldFactEn}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Paddy Cropping Seasons */}
          {activeTab === 'seasons' && (
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                {TN_CROPPING_SEASONS.map((season) => (
                  <div
                    key={season.id}
                    className="codedex-card"
                    style={{
                      background: '#0E1424',
                      border: '2px solid #000',
                      boxShadow: '4px 4px 0px #000',
                      borderRadius: '12px',
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span
                        style={{
                          background: '#22C55E',
                          color: '#000',
                          border: '1px solid #000',
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: 900,
                          padding: '2px 8px',
                        }}
                      >
                        {season.durationDays}
                      </span>
                    </div>

                    <div style={{ fontWeight: 900, fontSize: '16px', color: '#FFF' }}>
                      🌾 {isTamil ? season.nameTa : season.nameEn}
                    </div>

                    <div style={{ fontSize: '11px', color: '#FDE047', fontWeight: 700 }}>
                      🗓️ {isTamil ? season.sowingHarvestMonthsTa : season.sowingHarvestMonthsEn}
                    </div>

                    <div style={{ background: '#151C33', border: '1px solid #000', borderRadius: '8px', padding: '10px', fontSize: '11px', color: '#CBD5E1' }}>
                      <strong style={{ color: '#22C55E' }}>{isTamil ? 'முதன்மை பயிர்கள்:' : 'Crops:'} </strong>
                      {isTamil ? season.primaryCropsTa : season.primaryCropsEn}
                    </div>

                    <div style={{ fontSize: '11px', color: '#94A3B8' }}>
                      📍 <strong>{isTamil ? 'சாகுபடி மண்டலம்:' : 'Belts:'} </strong>
                      {isTamil ? season.geographicalBeltsTa : season.geographicalBeltsEn}
                    </div>

                    <div style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', padding: '10px', fontSize: '11px', color: '#FECACA' }}>
                      <strong style={{ color: '#EF4444' }}>💡 {isTamil ? 'தேர்வு பொறி:' : 'Exam Trap:'} </strong>
                      {isTamil ? season.examTrapTa : season.examTrapEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Historic Dams & Irrigation Projects */}
          {activeTab === 'dams' && (
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                {TN_IRRIGATION_PROJECTS.map((dam) => {
                  const isSelected = dam.id === selectedDamId;
                  return (
                    <div
                      key={dam.id}
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setSelectedDamId(dam.id);
                      }}
                      className="codedex-card"
                      style={{
                        padding: '16px',
                        background: isSelected ? 'rgba(34, 197, 94, 0.15)' : '#0E1424',
                        border: isSelected ? '2.5px solid #22C55E' : '2px solid #000',
                        boxShadow: isSelected ? '4px 4px 0px #22C55E' : '3px 3px 0px #000',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span
                          style={{
                            background: '#22C55E',
                            color: '#000',
                            border: '1px solid #000',
                            borderRadius: '4px',
                            fontSize: '11px',
                            fontWeight: 900,
                            padding: '2px 6px',
                          }}
                        >
                          {dam.commissionYear}
                        </span>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#38BDF8' }}>
                          🌊 {isTamil ? dam.riverTa : dam.riverEn}
                        </span>
                      </div>
                      <div style={{ fontWeight: 900, fontSize: '15px', color: '#FFF' }}>
                        🏗️ {isTamil ? dam.nameTa : dam.nameEn}
                      </div>
                      <div style={{ fontSize: '11px', color: '#CBD5E1', marginTop: '6px' }}>
                        📍 {isTamil ? dam.districtLocationTa : dam.districtLocationEn}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Detail Card for Selected Dam */}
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
                  <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 900, color: '#22C55E' }}>
                    {isTamil ? activeDam.nameTa : activeDam.nameEn}
                  </h3>
                  <span
                    style={{
                      background: '#38BDF8',
                      color: '#000',
                      border: '1.5px solid #000',
                      boxShadow: '2px 2px 0px #000',
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '3px 8px',
                      borderRadius: '6px',
                    }}
                  >
                    COMMAND AREA: {activeDam.commandAreaAcres}
                  </span>
                </div>

                <div style={{ fontSize: '12px', color: '#FDE047', fontWeight: 700, marginBottom: '12px' }}>
                  👷 <strong>{isTamil ? 'கட்டியவர் / பொறியாளர்:' : 'Builder / Engineer:'} </strong>
                  {isTamil ? activeDam.builderEngineerTa : activeDam.builderEngineerEn}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                  <div
                    style={{
                      background: 'rgba(34, 197, 94, 0.08)',
                      border: '1.5px solid rgba(34, 197, 94, 0.3)',
                      borderRadius: '10px',
                      padding: '14px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#22C55E', marginBottom: '4px' }}>
                      {isTamil ? 'தொழில்நுட்ப சிறப்பம்சங்கள்:' : 'Engineering & Technical Highlights:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#DCFCE7', lineHeight: 1.5 }}>
                      {isTamil ? activeDam.technicalHighlightsTa : activeDam.technicalHighlightsEn}
                    </p>
                  </div>

                  <div
                    style={{
                      background: 'rgba(56, 189, 248, 0.08)',
                      border: '1.5px solid rgba(56, 189, 248, 0.3)',
                      borderRadius: '10px',
                      padding: '14px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#38BDF8', marginBottom: '4px' }}>
                      {isTamil ? 'TNPSC தேர்வு முக்கியத்துவம்:' : 'Exam Provenance & Historical Milestone:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#E0F2FE', lineHeight: 1.5 }}>
                      {isTamil ? activeDam.examProvenanceTa : activeDam.examProvenanceEn}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Unit 3 & 9 Agri Quiz */}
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
                      background: '#22C55E',
                      color: '#000',
                      border: '1px solid #000',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '3px 8px',
                    }}
                  >
                    QUESTION {currentQuizIdx + 1} OF {TN_AGRI_QUIZ.length}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: '#38BDF8' }}>
                    Unit 3 & 9 Exam Pattern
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
                    disabled={currentQuizIdx === TN_AGRI_QUIZ.length - 1}
                    className="codedex-btn"
                    style={{
                      minHeight: '44px',
                      padding: '8px 16px',
                      background: currentQuizIdx === TN_AGRI_QUIZ.length - 1 ? '#334155' : '#22C55E',
                      color: '#000',
                      border: '2px solid #000',
                      borderRadius: '8px',
                      boxShadow: '2px 2px 0px #000',
                      fontWeight: 800,
                      fontSize: '12px',
                      cursor: currentQuizIdx === TN_AGRI_QUIZ.length - 1 ? 'not-allowed' : 'pointer',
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
