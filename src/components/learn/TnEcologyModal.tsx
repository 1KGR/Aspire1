import React, { useState } from 'react';
import {
  Trees,
  Waves,
  Award,
  BookOpen,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronRight,
  ShieldCheck,
  Search,
  MapPin,
  ExternalLink,
  Flame,
  X,
  Compass,
} from 'lucide-react';
import {
  TN_18_RAMSAR_SITES,
  TN_5_TIGER_RESERVES,
  TN_STATE_SYMBOLS,
  TN_FLAGSHIP_ECO_MISSIONS,
  TN_ECOLOGY_QUIZ,
  RamsarSite,
  TigerReserve,
} from '../../data/tnEcologyData';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface TnEcologyModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnEcologyModal: React.FC<TnEcologyModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'ramsar' | 'tigers' | 'symbols' | 'quiz'>('ramsar');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRamsarId, setSelectedRamsarId] = useState<string>(TN_18_RAMSAR_SITES[0].id);
  const [selectedTigerId, setSelectedTigerId] = useState<string>(TN_5_TIGER_RESERVES[0].id);

  // Quiz state
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  if (!isOpen && !asPage) return null;

  const filteredRamsar = TN_18_RAMSAR_SITES.filter((site) => {
    const q = searchQuery.toLowerCase();
    return (
      site.nameEn.toLowerCase().includes(q) ||
      site.nameTa.includes(q) ||
      site.districtEn.toLowerCase().includes(q) ||
      site.districtTa.includes(q) ||
      site.keyFaunaEn.toLowerCase().includes(q)
    );
  });

  const activeRamsar =
    TN_18_RAMSAR_SITES.find((s) => s.id === selectedRamsarId) || TN_18_RAMSAR_SITES[0];
  const activeTiger =
    TN_5_TIGER_RESERVES.find((t) => t.id === selectedTigerId) || TN_5_TIGER_RESERVES[0];

  const currentQ = TN_ECOLOGY_QUIZ[currentQuizIdx];
  const isAnswered = selectedAnswers[currentQ.id] !== undefined;
  const isCorrect = isAnswered && selectedAnswers[currentQ.id] === currentQ.correctIndex;

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
    setShowExplanation((prev) => ({ ...prev, [currentQ.id]: true }));
  };

  const handleNextQuestion = () => {
    arcadeAudio.play('click');
    if (currentQuizIdx < TN_ECOLOGY_QUIZ.length - 1) {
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
              background: 'linear-gradient(135deg, #059669 0%, #047857 50%, #064E3B 100%)',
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
                  background: '#10B981',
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
                🌿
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
                      ? 'தமிழக சுற்றுச்சூழல், 18 ராம்சார் ஈரநிலங்கள் & புலிகள் காப்பகம்'
                      : 'TN Ecology: 18 Ramsar Wetlands & Wildlife Reserves'}
                  </h1>
                  <span
                    style={{
                      background: '#F59E0B',
                      color: '#000',
                      border: '1.5px solid #000',
                      boxShadow: '2px 2px 0px #000',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '2px 8px',
                    }}
                  >
                    #1 IN INDIA (18 SITES)
                  </span>
                </div>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#D1FAE5' }}>
                  {isTamil
                    ? 'ராம்சார் சாசனம், புலிகள் பாதுகாப்பு TX2 விருது, திட்ட வரையாடு & பாக் நீர்ச்சந்தி கடற்பசு காப்பகம்'
                    : 'Ramsar Convention, 5 Tiger Reserves, Project Nilgiri Tahr & Dugong Conservation Reserve'}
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
              { id: 'ramsar', icon: <Waves size={16} />, en: '18 Ramsar Sites', ta: '18 ராம்சார் ஈரநிலங்கள்' },
              { id: 'tigers', icon: <Trees size={16} />, en: '5 Tiger Reserves', ta: '5 புலிகள் காப்பகம்' },
              { id: 'symbols', icon: <ShieldCheck size={16} />, en: 'State Symbols & Missions', ta: 'மாநில சின்னங்கள் & திட்டங்கள்' },
              { id: 'quiz', icon: <Award size={16} />, en: 'Unit 1 & 3 Exam Quiz', ta: 'தேர்வு மாதிரி வினாக்கள்' },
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
                    background: active ? '#10B981' : 'transparent',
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

          {/* Tab 1: 18 Ramsar Sites Explorer */}
          {activeTab === 'ramsar' && (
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
                <Search size={18} color="#10B981" />
                <input
                  type="text"
                  placeholder={
                    isTamil
                      ? 'ராம்சார் தளம், மாவட்டம் அல்லது பறவையின் பெயர் தேடுக...'
                      : 'Search Ramsar site by name, district, or fauna (e.g., Pichavaram, Ariyalur, Pelican)...'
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

              {/* Master-Detail Split Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                {/* List of Sites */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '560px', overflowY: 'auto' }}>
                  {filteredRamsar.map((site, idx) => {
                    const isSelected = site.id === selectedRamsarId;
                    return (
                      <div
                        key={site.id}
                        onClick={() => {
                          arcadeAudio.play('pop');
                          setSelectedRamsarId(site.id);
                        }}
                        className="codedex-card"
                        style={{
                          padding: '14px',
                          background: isSelected ? 'rgba(16, 185, 129, 0.15)' : '#0E1424',
                          border: isSelected ? '2.5px solid #10B981' : '2px solid #000',
                          boxShadow: isSelected ? '4px 4px 0px #10B981' : '3px 3px 0px #000',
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
                              background: '#10B981',
                              color: '#000',
                              border: '1px solid #000',
                              borderRadius: '4px',
                              padding: '2px 6px',
                            }}
                          >
                            #{idx + 1} • {site.declaredYear}
                          </span>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: '#38BDF8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <MapPin size={12} />
                            {isTamil ? site.districtTa : site.districtEn}
                          </span>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: '14px', color: '#FFF' }}>
                          {isTamil ? site.nameTa : site.nameEn}
                        </div>
                        <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>
                          🦆 {isTamil ? site.keyFaunaTa : site.keyFaunaEn}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Detail View of Active Ramsar Site */}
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
                        background: '#3B82F6',
                        color: '#FFF',
                        border: '1.5px solid #000',
                        boxShadow: '2px 2px 0px #000',
                        fontSize: '11px',
                        fontWeight: 900,
                        padding: '3px 8px',
                        borderRadius: '6px',
                      }}
                    >
                      RAMSAR DESIGNATION: {activeRamsar.declaredYear}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: 800, color: '#10B981' }}>
                      📐 {activeRamsar.areaHectares.toLocaleString()} Hectares
                    </span>
                  </div>

                  <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 900, color: '#FFF' }}>
                    {isTamil ? activeRamsar.nameTa : activeRamsar.nameEn}
                  </h2>
                  <div style={{ fontSize: '12px', color: '#38BDF8', fontWeight: 700 }}>
                    📍 {isTamil ? `${activeRamsar.districtTa} மாவட்டம்` : `${activeRamsar.districtEn} District`}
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
                      {isTamil ? 'சுற்றுச்சூழல் மற்றும் புவியியல் முக்கியத்துவம்:' : 'Ecological & Hydrological Significance:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#E2E8F0', lineHeight: 1.5 }}>
                      {isTamil ? activeRamsar.ecologicalSignificanceTa : activeRamsar.ecologicalSignificanceEn}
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
                      {isTamil ? 'TNPSC தேர்வு பொறி & முக்கியக் குறிப்பு:' : 'TNPSC Exam Trap & Benchmark Note:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#FECACA', lineHeight: 1.5 }}>
                      {isTamil ? activeRamsar.examTrapTa : activeRamsar.examTrapEn}
                    </p>
                  </div>

                  <div
                    style={{
                      background: '#151C33',
                      border: '1.5px solid #000',
                      borderRadius: '10px',
                      padding: '12px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '12px', color: '#F59E0B', marginBottom: '4px' }}>
                      {isTamil ? 'முதன்மை வலசை மற்றும் உள்ளூர் உயிரினங்கள்:' : 'Key Migratory & Endemic Biodiversity:'}
                    </div>
                    <div style={{ fontSize: '12px', color: '#CBD5E1' }}>
                      {isTamil ? activeRamsar.keyFaunaTa : activeRamsar.keyFaunaEn}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: 5 Tiger Reserves of Tamil Nadu */}
          {activeTab === 'tigers' && (
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                {TN_5_TIGER_RESERVES.map((tr) => {
                  const isSelected = tr.id === selectedTigerId;
                  return (
                    <div
                      key={tr.id}
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setSelectedTigerId(tr.id);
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
                          ESTD: {tr.declaredYear}
                        </span>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#38BDF8' }}>
                          {isTamil ? tr.districtTa : tr.districtEn}
                        </span>
                      </div>
                      <div style={{ fontWeight: 900, fontSize: '14px', color: '#FFF' }}>
                        🐯 {isTamil ? tr.nameTa : tr.nameEn}
                      </div>
                      <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '6px' }}>
                        Core: {tr.coreAreaSqKm} sq km • Buffer: {tr.bufferAreaSqKm} sq km
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Detailed Card for Selected Tiger Reserve */}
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
                    {isTamil ? activeTiger.nameTa : activeTiger.nameEn}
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
                    TOTAL AREA: {(activeTiger.coreAreaSqKm + activeTiger.bufferAreaSqKm).toFixed(2)} SQ KM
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
                      {isTamil ? 'சிறப்பு பெருமை மற்றும் சுற்றுச்சூழல் அடையாளம்:' : 'Special Status & Environmental Identity:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#FEF3C7', lineHeight: 1.5 }}>
                      {isTamil ? activeTiger.specialStatusTa : activeTiger.specialStatusEn}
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
                      {isTamil ? 'TNPSC தேர்வு பார்வை & அடிக்கடி கேட்கப்படும் வினா:' : 'TNPSC Exam Provenance & High-Yield Trivia:'}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#E0F2FE', lineHeight: 1.5 }}>
                      {isTamil ? activeTiger.examTipTa : activeTiger.examTipEn}
                    </p>
                  </div>
                </div>

                <div style={{ marginTop: '14px', padding: '10px', background: '#151C33', border: '1px solid #000', borderRadius: '8px', fontSize: '12px', color: '#CBD5E1' }}>
                  <strong style={{ color: '#F59E0B' }}>Fauna: </strong>
                  {isTamil ? activeTiger.keyFaunaTa : activeTiger.keyFaunaEn}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: State Symbols & Keystone Environmental Missions */}
          {activeTab === 'symbols' && (
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: 900, color: '#10B981' }}>
                  {isTamil ? 'தமிழ்நாட்டின் அதிகாரப்பூர்வ இயற்கை சின்னங்கள்:' : 'Official State Natural Symbols of Tamil Nadu:'}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                  {TN_STATE_SYMBOLS.map((sym, i) => (
                    <div
                      key={i}
                      className="codedex-card"
                      style={{
                        background: '#0E1424',
                        border: '2px solid #000',
                        boxShadow: '3px 3px 0px #000',
                        borderRadius: '12px',
                        padding: '14px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 900, color: '#10B981', background: 'rgba(16, 185, 129, 0.15)', padding: '2px 6px', borderRadius: '4px' }}>
                          {isTamil ? sym.categoryTa : sym.categoryEn}
                        </span>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#F59E0B' }}>
                          {sym.status}
                        </span>
                      </div>
                      <div style={{ fontWeight: 900, fontSize: '15px', color: '#FFF' }}>
                        {isTamil ? sym.commonNameTa : sym.commonNameEn}
                      </div>
                      <div style={{ fontSize: '11px', fontStyle: 'italic', color: '#38BDF8', marginTop: '2px' }}>
                        {sym.scientificName}
                      </div>
                      <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '6px' }}>
                        🌿 {isTamil ? sym.habitatTa : sym.habitatEn}
                      </div>
                      <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.08)', fontSize: '11px', color: '#D1FAE5' }}>
                        🏛️ {isTamil ? sym.govInitiativeTa : sym.govInitiativeEn}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: 900, color: '#38BDF8' }}>
                  {isTamil ? 'தமிழக அரசின் முதன்மை சுற்றுச்சூழல் மற்றும் காலநிலை இயக்கங்கள்:' : 'Flagship Ecological & Climate Missions of GoTN:'}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                  {TN_FLAGSHIP_ECO_MISSIONS.map((m) => (
                    <div
                      key={m.id}
                      className="codedex-card"
                      style={{
                        background: '#0E1424',
                        border: '2px solid #000',
                        boxShadow: '3px 3px 0px #000',
                        borderRadius: '12px',
                        padding: '14px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 900, color: '#38BDF8' }}>
                          LAUNCHED: {m.launchYear}
                        </span>
                        <span style={{ fontSize: '11px', fontWeight: 800, color: '#10B981' }}>
                          {m.budgetOutlay}
                        </span>
                      </div>
                      <div style={{ fontWeight: 900, fontSize: '14px', color: '#FFF' }}>
                        {isTamil ? m.nameTa : m.nameEn}
                      </div>
                      <div style={{ fontSize: '11px', color: '#F59E0B', marginTop: '2px' }}>
                        🏢 {isTamil ? m.nodalAgencyTa : m.nodalAgencyEn}
                      </div>
                      <ul style={{ margin: '8px 0 0 0', paddingLeft: '16px', fontSize: '11px', color: '#CBD5E1', lineHeight: 1.5 }}>
                        {(isTamil ? m.keyObjectivesTa : m.keyObjectivesEn).map((obj, idx) => (
                          <li key={idx}>{obj}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Unit 1 & 3 Exam Quiz */}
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
                      background: '#10B981',
                      color: '#000',
                      border: '1px solid #000',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '3px 8px',
                    }}
                  >
                    QUESTION {currentQuizIdx + 1} OF {TN_ECOLOGY_QUIZ.length}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: '#38BDF8' }}>
                    Unit 1 & 3 TNPSC Pattern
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
                      {isCorrect ? (isTamil ? 'சரி! (Correct)' : 'Correct Answer!') : (isTamil ? 'தவறு (Incorrect)' : 'Incorrect!')}
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#E2E8F0', lineHeight: 1.5 }}>
                      {isTamil ? currentQ.explanationTa : currentQ.explanationEn}
                    </p>
                  </div>
                )}

                {/* Question Navigation */}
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
                    disabled={currentQuizIdx === TN_ECOLOGY_QUIZ.length - 1}
                    className="codedex-btn"
                    style={{
                      minHeight: '44px',
                      padding: '8px 16px',
                      background: currentQuizIdx === TN_ECOLOGY_QUIZ.length - 1 ? '#334155' : '#10B981',
                      color: currentQuizIdx === TN_ECOLOGY_QUIZ.length - 1 ? '#64748B' : '#000',
                      border: '2px solid #000',
                      borderRadius: '8px',
                      boxShadow: '2px 2px 0px #000',
                      fontWeight: 800,
                      fontSize: '12px',
                      cursor: currentQuizIdx === TN_ECOLOGY_QUIZ.length - 1 ? 'not-allowed' : 'pointer',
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
