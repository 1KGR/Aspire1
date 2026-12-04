import React, { useState } from 'react';
import {
  Landmark,
  Scroll,
  History,
  Award,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Search,
  MapPin,
  Flame,
  Calendar,
  X,
  Sparkles,
} from 'lucide-react';
import {
  TN_EPIGRAPHY_RECORDS,
  TN_COPPER_PLATES,
  TN_CARBON_DATING_SITES,
  TN_EPIGRAPHY_QUIZ,
  EpigraphyRecord,
  CopperPlateCharter,
  CarbonDatingSite,
} from '../../data/ancientEpigraphyData';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface AncientEpigraphyModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const AncientEpigraphyModal: React.FC<AncientEpigraphyModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'epigraphs' | 'copper' | 'dating' | 'quiz'>('epigraphs');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEpiId, setSelectedEpiId] = useState<string>(TN_EPIGRAPHY_RECORDS[0].id);
  const [selectedCopperId, setSelectedCopperId] = useState<string>(TN_COPPER_PLATES[0].id);

  // Quiz state
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  if (!isOpen && !asPage) return null;

  const filteredEpigraphs = TN_EPIGRAPHY_RECORDS.filter((rec) => {
    const q = searchQuery.toLowerCase();
    return (
      rec.nameEn.toLowerCase().includes(q) ||
      rec.nameTa.includes(q) ||
      rec.locationEn.toLowerCase().includes(q) ||
      rec.districtEn.toLowerCase().includes(q) ||
      rec.districtTa.includes(q)
    );
  });

  const activeEpi =
    TN_EPIGRAPHY_RECORDS.find((e) => e.id === selectedEpiId) || TN_EPIGRAPHY_RECORDS[0];
  const activeCopper =
    TN_COPPER_PLATES.find((c) => c.id === selectedCopperId) || TN_COPPER_PLATES[0];

  const currentQ = TN_EPIGRAPHY_QUIZ[currentQuizIdx];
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
    if (currentQuizIdx < TN_EPIGRAPHY_QUIZ.length - 1) {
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
              background: 'linear-gradient(135deg, #7C2D12 0%, #9A3412 50%, #C2410C 100%)',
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
                  background: '#F97316',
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
                📜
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
                      ? 'பண்டைய தமிழக கல்வெட்டியல், செப்பேடுகள் & காலக்கணிப்பு'
                      : 'Ancient Tamil Epigraphy, Copper Plates & Carbon Dating'}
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
                    UNIT 8 HIGH-YIELD
                  </span>
                </div>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#FFEDD5' }}>
                  {isTamil
                    ? 'உத்திரமேரூர் குடவோலை, மாங்குளம், வேள்விக்குடி, மயிலாடும்பாறை 4200 ஆண்டு இரும்பு நாகரிகம்'
                    : 'Uttiramerur Kudavolai, Mangulam, Velvikkudi & Mayiladumparai 4200-Year Iron Age'}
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
              { id: 'epigraphs', icon: <Landmark size={16} />, en: 'Key Inscriptions & Hero Stones', ta: 'முக்கிய கல்வெட்டுகள் & நடுகல்' },
              { id: 'copper', icon: <Scroll size={16} />, en: 'Imperial Copper Plates', ta: 'வரலாற்றுச் செப்பேடுகள்' },
              { id: 'dating', icon: <History size={16} />, en: 'Scientific AMS Carbon Dating', ta: 'அறிவியல் காலக்கணிப்பு (AMS)' },
              { id: 'quiz', icon: <Award size={16} />, en: 'Unit 8 Epigraphy Quiz', ta: 'கல்வெட்டியல் மாதிரி வினாக்கள்' },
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
                    background: active ? '#F97316' : 'transparent',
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

          {/* Tab 1: Key Inscriptions & Hero Stones */}
          {activeTab === 'epigraphs' && (
            <div style={{ padding: '20px' }}>
              {/* Search Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '20px',
                  background: '#0E1424',
                  border: '2px solid #000',
                  boxShadow: '3px 3px 0px #000',
                  borderRadius: '10px',
                  padding: '8px 14px',
                }}
              >
                <Search size={18} color="#F97316" />
                <input
                  type="text"
                  placeholder={
                    isTamil
                      ? 'கல்வெட்டு பெயர், இடம் அல்லது மாவட்டம் தேடுக...'
                      : 'Search inscription, place, or district (e.g., Uttiramerur, Mangulam, Karur)...'
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#FFF',
                    fontSize: '13px',
                    fontWeight: 600,
                  }}
                />
              </div>

              {/* Master-Detail Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                {/* List of Epigraphs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '560px', overflowY: 'auto' }}>
                  {filteredEpigraphs.map((rec) => {
                    const isSelected = rec.id === selectedEpiId;
                    return (
                      <div
                        key={rec.id}
                        onClick={() => {
                          arcadeAudio.play('pop');
                          setSelectedEpiId(rec.id);
                        }}
                        className="codedex-card"
                        style={{
                          padding: '14px',
                          background: isSelected ? 'rgba(249, 115, 22, 0.15)' : '#0E1424',
                          border: isSelected ? '2.5px solid #F97316' : '2px solid #000',
                          boxShadow: isSelected ? '4px 4px 0px #F97316' : '3px 3px 0px #000',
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
                              background: '#F97316',
                              color: '#000',
                              border: '1px solid #000',
                              borderRadius: '4px',
                              padding: '2px 6px',
                            }}
                          >
                            {rec.scriptType}
                          </span>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: '#38BDF8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <MapPin size={12} />
                            {isTamil ? rec.districtTa : rec.districtEn}
                          </span>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: '14px', color: '#FFF' }}>
                          {isTamil ? rec.nameTa : rec.nameEn}
                        </div>
                        <div style={{ fontSize: '11px', color: '#FB923C', marginTop: '4px' }}>
                          👑 {isTamil ? rec.rulerDynastyTa : rec.rulerDynastyEn}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Detail View of Active Epigraph */}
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
                        background: '#EA580C',
                        color: '#FFF',
                        border: '1.5px solid #000',
                        boxShadow: '2px 2px 0px #000',
                        fontSize: '11px',
                        fontWeight: 900,
                        padding: '3px 8px',
                        borderRadius: '6px',
                      }}
                    >
                      {activeEpi.scriptType.toUpperCase()}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: 800, color: '#FDE047' }}>
                      ⏳ {isTamil ? activeEpi.periodTa : activeEpi.periodEn}
                    </span>
                  </div>

                  <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 900, color: '#FFF' }}>
                    {isTamil ? activeEpi.nameTa : activeEpi.nameEn}
                  </h2>
                  <div style={{ fontSize: '12px', color: '#38BDF8', fontWeight: 700 }}>
                    📍 {isTamil ? activeEpi.locationTa : activeEpi.locationEn} ({isTamil ? activeEpi.districtTa : activeEpi.districtEn})
                  </div>

                  <div
                    style={{
                      background: 'rgba(249, 115, 22, 0.08)',
                      border: '1.5px solid rgba(249, 115, 22, 0.3)',
                      borderRadius: '10px',
                      padding: '12px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#F97316', marginBottom: '4px' }}>
                      {isTamil ? 'வரலாற்று முக்கியத்துவம்:' : 'Historical Significance:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#FED7AA', lineHeight: 1.5 }}>
                      {isTamil ? activeEpi.historicalSignificanceTa : activeEpi.historicalSignificanceEn}
                    </p>
                  </div>

                  <div
                    style={{
                      background: 'rgba(239, 68, 68, 0.08)',
                      border: '1.5px solid rgba(239, 68, 68, 0.3)',
                      borderRadius: '10px',
                      padding: '12px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#EF4444', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Flame size={14} />
                      {isTamil ? 'TNPSC தேர்வு பொறி & முக்கியக் குறிப்பு:' : 'TNPSC High-Yield Exam Benchmark:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#FECACA', lineHeight: 1.5 }}>
                      {isTamil ? activeEpi.highYieldExamFactTa : activeEpi.highYieldExamFactEn}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Imperial Copper Plates */}
          {activeTab === 'copper' && (
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                {TN_COPPER_PLATES.map((cp) => {
                  const isSelected = cp.id === selectedCopperId;
                  return (
                    <div
                      key={cp.id}
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setSelectedCopperId(cp.id);
                      }}
                      className="codedex-card"
                      style={{
                        padding: '16px',
                        background: isSelected ? 'rgba(245, 158, 11, 0.15)' : '#0E1424',
                        border: isSelected ? '2.5px solid #F59E0B' : '2px solid #000',
                        boxShadow: isSelected ? '4px 4px 0px #F59E0B' : '3px 3px 0px #000',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span
                          style={{
                            background: '#F59E0B',
                            color: '#000',
                            border: '1px solid #000',
                            borderRadius: '4px',
                            fontSize: '11px',
                            fontWeight: 900,
                            padding: '2px 6px',
                          }}
                        >
                          {isTamil ? cp.periodTa : cp.periodEn}
                        </span>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#38BDF8' }}>
                          {isTamil ? cp.dynastyTa : cp.dynastyEn}
                        </span>
                      </div>
                      <div style={{ fontWeight: 900, fontSize: '15px', color: '#FFF' }}>
                        📜 {isTamil ? cp.nameTa : cp.nameEn}
                      </div>
                      <div style={{ fontSize: '11px', color: '#CBD5E1', marginTop: '6px' }}>
                        👑 {isTamil ? cp.kingTa : cp.kingEn}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Detail Card for Selected Copper Plate */}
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
                  <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 900, color: '#F59E0B' }}>
                    {isTamil ? activeCopper.nameTa : activeCopper.nameEn}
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
                    {isTamil ? activeCopper.languageTa : activeCopper.languageEn}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                  <div
                    style={{
                      background: 'rgba(245, 158, 11, 0.08)',
                      border: '1.5px solid rgba(245, 158, 11, 0.3)',
                      borderRadius: '10px',
                      padding: '14px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#F59E0B', marginBottom: '4px' }}>
                      {isTamil ? 'செப்பேட்டின் முதன்மை வரலாற்றுப் பதிவு:' : 'Primary Historical Contents & Grants:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#FEF3C7', lineHeight: 1.5 }}>
                      {isTamil ? activeCopper.primaryContentsTa : activeCopper.primaryContentsEn}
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
                      {isTamil ? 'TNPSC தேர்வு முக்கியத்துவம்:' : 'Exam Provenance & Academic Weight:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#E0F2FE', lineHeight: 1.5 }}>
                      {isTamil ? activeCopper.examProvenanceTa : activeCopper.examProvenanceEn}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Scientific AMS Carbon Dating Milestones */}
          {activeTab === 'dating' && (
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 900, color: '#10B981' }}>
                  {isTamil ? 'அறிவியல் காலக்கணிப்பு தளங்கள் (AMS Radiocarbon Dating):' : 'Key Archaeological AMS Radiocarbon Dating Milestones:'}
                </h3>
                <span style={{ fontSize: '11px', color: '#94A3B8' }}>
                  Tested at Beta Analytic, Florida & PRL Ahmedabad
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                {TN_CARBON_DATING_SITES.map((site) => (
                  <div
                    key={site.id}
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
                          background: '#10B981',
                          color: '#000',
                          border: '1px solid #000',
                          fontSize: '11px',
                          fontWeight: 900,
                          padding: '2px 8px',
                          borderRadius: '6px',
                        }}
                      >
                        {site.calibratedBCE} ({site.ageYears} YRS AGO)
                      </span>
                      <span style={{ fontSize: '11px', color: '#38BDF8', fontWeight: 700 }}>
                        {isTamil ? site.districtTa : site.districtEn}
                      </span>
                    </div>

                    <div style={{ fontWeight: 900, fontSize: '16px', color: '#FFF' }}>
                      🏛️ {isTamil ? site.siteNameTa : site.siteNameEn}
                    </div>

                    <div style={{ fontSize: '11px', color: '#94A3B8' }}>
                      🌊 <strong>{isTamil ? 'ஆற்றுப்படுகை:' : 'River Basin:'}</strong> {isTamil ? site.riverBasinTa : site.riverBasinEn}
                    </div>

                    <div style={{ background: '#151C33', border: '1px solid #000', borderRadius: '8px', padding: '10px', fontSize: '11px', color: '#CBD5E1' }}>
                      <strong style={{ color: '#F59E0B' }}>{isTamil ? 'முக்கிய தொல்பொருட்கள்:' : 'Key Artifacts:'} </strong>
                      {isTamil ? site.keyArtifactsTa : site.keyArtifactsEn}
                    </div>

                    <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1.5px solid rgba(16, 185, 129, 0.3)', borderRadius: '8px', padding: '10px', fontSize: '11px', color: '#D1FAE5', lineHeight: 1.5 }}>
                      <strong style={{ color: '#10B981' }}>{isTamil ? 'அறிவியல் திருப்புமுனை:' : 'Scientific Breakthrough:'} </strong>
                      {isTamil ? site.scientificBreakthroughTa : site.scientificBreakthroughEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Unit 8 Epigraphy Quiz */}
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
                      background: '#F97316',
                      color: '#000',
                      border: '1px solid #000',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '3px 8px',
                    }}
                  >
                    QUESTION {currentQuizIdx + 1} OF {TN_EPIGRAPHY_QUIZ.length}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: '#38BDF8' }}>
                    Unit 8 Exam Pattern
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
                    disabled={currentQuizIdx === TN_EPIGRAPHY_QUIZ.length - 1}
                    className="codedex-btn"
                    style={{
                      minHeight: '44px',
                      padding: '8px 16px',
                      background: currentQuizIdx === TN_EPIGRAPHY_QUIZ.length - 1 ? '#334155' : '#F97316',
                      color: '#000',
                      border: '2px solid #000',
                      borderRadius: '8px',
                      boxShadow: '2px 2px 0px #000',
                      fontWeight: 800,
                      fontSize: '12px',
                      cursor: currentQuizIdx === TN_EPIGRAPHY_QUIZ.length - 1 ? 'not-allowed' : 'pointer',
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
