import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  TN_MINERAL_DEPOSITS,
  TN_ENERGY_INSTALLATIONS,
  TN_MINERAL_QUIZ,
  MineralDeposit,
  EnergyInstallation,
} from '../../data/tnMineralsEnergyData';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  Gem,
  Zap,
  Flame,
  Wind,
  Sun,
  MapPin,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  HelpCircle,
  Search,
  X,
  Building,
} from 'lucide-react';

interface TnMineralsEnergyModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnMineralsEnergyModal: React.FC<TnMineralsEnergyModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'minerals' | 'energy' | 'quiz'>('minerals');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMineralId, setSelectedMineralId] = useState<string>(TN_MINERAL_DEPOSITS[0].id);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<string, boolean>>({});

  const activeMineral = useMemo(() => {
    return (
      TN_MINERAL_DEPOSITS.find((m) => m.id === selectedMineralId) ||
      TN_MINERAL_DEPOSITS[0]
    );
  }, [selectedMineralId]);

  const filteredMinerals = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return TN_MINERAL_DEPOSITS;
    return TN_MINERAL_DEPOSITS.filter(
      (m) =>
        m.mineralNameEn.toLowerCase().includes(q) ||
        m.mineralNameTa.toLowerCase().includes(q) ||
        m.majorLocationsEn.toLowerCase().includes(q) ||
        m.operatingAgencies.some((a) => a.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const filteredEnergy = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return TN_ENERGY_INSTALLATIONS;
    return TN_ENERGY_INSTALLATIONS.filter(
      (e) =>
        e.nameEn.toLowerCase().includes(q) ||
        e.nameTa.toLowerCase().includes(q) ||
        e.locationDistrictEn.toLowerCase().includes(q) ||
        e.energyType.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  if (!isOpen) return null;

  const handleCopyCitation = (mineral: MineralDeposit) => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');

    const text = `[TN MINERALS & GEOLOGY DOSSIER - UNIT 3 & 9]
Mineral: ${mineral.mineralNameEn} (${mineral.mineralNameTa})
Major Locations: ${mineral.majorLocationsEn}
Operating Agencies: ${mineral.operatingAgencies.join(', ')}
National Share: ${mineral.nationalShareStat}
Economic Significance: ${mineral.economicSignificanceEn}
TNPSC Exam Fact: ${mineral.tnpscTrapFact}`;

    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
    }
    setCopiedItem(mineral.id);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  const handleSelectQuizOption = (qId: string, optIndex: number, correctIndex: number) => {
    if (quizAnswers[qId] !== undefined) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: optIndex }));
    setShowExplanations((prev) => ({ ...prev, [qId]: true }));

    if (optIndex === correctIndex) {
      arcadeAudio.play('correct');
      arcadeAudio.haptic('success');
    } else {
      arcadeAudio.play('incorrect');
      arcadeAudio.haptic('warning');
    }
  };

  const modalContent = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: asPage ? '100%' : '90vh',
        maxHeight: asPage ? 'none' : '900px',
        backgroundColor: '#0B101E',
        color: '#F8FAFC',
        borderRadius: asPage ? '0px' : '16px',
        border: asPage ? 'none' : '3px solid #000',
        boxShadow: asPage ? 'none' : '8px 8px 0px #000',
        overflow: 'hidden',
      }}
    >
      {/* Top Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          backgroundColor: '#0F172A',
          borderBottom: '2.5px solid #1E293B',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              backgroundColor: '#10B981',
              border: '2px solid #000',
              boxShadow: '3px 3px 0px #000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
            }}
          >
            💎
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2
                style={{
                  fontSize: '18px',
                  fontWeight: 900,
                  margin: 0,
                  color: '#F8FAFC',
                  letterSpacing: '-0.02em',
                }}
              >
                {isTamil ? 'தமிழ்நாடு கனிம வளம் & புதுப்பிக்கத்தக்க ஆற்றல்' : 'TN Minerals, Geology & Renewable Energy Atlas'}
              </h2>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '6px',
                  backgroundColor: 'rgba(16, 185, 129, 0.2)',
                  color: '#34D399',
                  border: '1.5px solid #10B981',
                }}
              >
                Units 3 & 9
              </span>
            </div>
            <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#94A3B8' }}>
              {isTamil
                ? 'நெய்வேலி பழுப்பு நிலக்கரி, சேலம் மேக்னசைட், மணவாளக்குறிச்சி மோனசைட் & கூடங்குளம், முப்பந்தல் ஆற்றல் நிலையங்கள்'
                : 'Neyveli Lignite, Salem Magnesite, Kudankulam Nuclear, Muppandal Wind & Kamuthi Solar'}
            </p>
          </div>
        </div>

        {!asPage && (
          <button
            onClick={() => {
              arcadeAudio.play('click');
              onClose();
            }}
            aria-label="Close dialog"
            style={{
              minHeight: '44px',
              minWidth: '44px',
              padding: '8px 14px',
              backgroundColor: '#1E293B',
              color: '#F8FAFC',
              border: '2px solid #000',
              borderRadius: '10px',
              boxShadow: '3px 3px 0px #000',
              fontWeight: 800,
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <X size={16} />
            <span>{isTamil ? 'மூடு' : 'Close'}</span>
          </button>
        )}
      </div>

      {/* Navigation Tabs and Search */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '12px 20px',
          backgroundColor: '#0F172A',
          borderBottom: '2px solid #1E293B',
        }}
      >
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {[
            { id: 'minerals', labelEn: 'Major Minerals & Mines', labelTa: 'முக்கிய கனிமங்கள் & சுரங்கங்கள்', icon: '💎' },
            { id: 'energy', labelEn: 'Nuclear, Wind & Solar Plants', labelTa: 'அணு, காற்று & சூரிய மின் நிலையங்கள்', icon: '⚡' },
            { id: 'quiz', labelEn: 'Minerals & Energy Quiz', labelTa: 'கனிம மாதிரி வினாடிவினா', icon: '🎯' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                arcadeAudio.play('click');
                setActiveTab(tab.id as any);
              }}
              style={{
                minHeight: '44px',
                padding: '6px 14px',
                backgroundColor: activeTab === tab.id ? '#10B981' : '#1E293B',
                color: activeTab === tab.id ? '#FFFFFF' : '#CBD5E1',
                border: '2px solid #000',
                borderRadius: '8px',
                boxShadow: activeTab === tab.id ? '3px 3px 0px #000' : 'none',
                fontWeight: 800,
                fontSize: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <span>{tab.icon}</span>
              <span>{isTamil ? tab.labelTa : tab.labelEn}</span>
            </button>
          ))}
        </div>

        {activeTab !== 'quiz' && (
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              minWidth: '220px',
              flex: '1',
              maxWidth: '360px',
            }}
          >
            <Search
              size={15}
              style={{ position: 'absolute', left: '12px', color: '#64748B' }}
            />
            <input
              type="text"
              placeholder={isTamil ? 'கனிமம், ஊர் அல்லது நிலையம் தேடுங்கள்...' : 'Search mineral, mine or plant...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                minHeight: '44px',
                padding: '8px 12px 8px 36px',
                backgroundColor: '#1E293B',
                color: '#F8FAFC',
                border: '2px solid #000',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 600,
                outline: 'none',
              }}
            />
          </div>
        )}
      </div>

      {/* Main Content Pane */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
        {activeTab === 'minerals' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '16px',
            }}
          >
            {/* Left Minerals List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase' }}>
                {isTamil ? `கனிமப் படிவுகள் (${filteredMinerals.length})` : `Proven Mineral Deposits (${filteredMinerals.length})`}
              </div>

              {filteredMinerals.map((mineral) => {
                const isSelected = mineral.id === activeMineral.id;
                return (
                  <div
                    key={mineral.id}
                    onClick={() => {
                      arcadeAudio.play('click');
                      arcadeAudio.haptic('light');
                      setSelectedMineralId(mineral.id);
                    }}
                    style={{
                      padding: '12px 14px',
                      backgroundColor: isSelected ? '#1E293B' : '#151C33',
                      border: isSelected ? '2.5px solid #10B981' : '2px solid #1E293B',
                      borderRadius: '10px',
                      boxShadow: isSelected ? '4px 4px 0px #000' : '2px 2px 0px #000',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 900,
                          backgroundColor: '#10B981',
                          color: '#FFFFFF',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          border: '1px solid #000',
                          textTransform: 'uppercase',
                        }}
                      >
                        {mineral.category}
                      </span>
                      <span style={{ fontSize: '11px', color: '#34D399', fontWeight: 700 }}>
                        {mineral.nationalShareStat.split(' ')[0]} {mineral.nationalShareStat.split(' ')[1]}
                      </span>
                    </div>

                    <h4 style={{ margin: '0 0 2px 0', fontSize: '14px', fontWeight: 800, color: '#F8FAFC' }}>
                      {isTamil ? mineral.mineralNameTa : mineral.mineralNameEn}
                    </h4>
                    <p style={{ margin: 0, fontSize: '11px', color: '#94A3B8' }}>
                      {mineral.majorLocationsEn.split(',')[0]}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right Detailed Mineral Dossier */}
            <div
              style={{
                padding: '20px',
                backgroundColor: '#151C33',
                border: '2.5px solid #000',
                borderRadius: '14px',
                boxShadow: '5px 5px 0px #000',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '3px 10px',
                      borderRadius: '6px',
                      backgroundColor: '#10B981',
                      color: '#FFFFFF',
                      border: '1.5px solid #000',
                      boxShadow: '2px 2px 0px #000',
                    }}
                  >
                    {activeMineral.nationalShareStat}
                  </span>
                  <h3 style={{ margin: '8px 0 2px 0', fontSize: '18px', fontWeight: 900, color: '#F8FAFC' }}>
                    {isTamil ? activeMineral.mineralNameTa : activeMineral.mineralNameEn}
                  </h3>
                  <div style={{ fontSize: '12px', color: '#34D399', fontWeight: 700 }}>
                    {isTamil ? `முதன்மை நிறுவனங்கள்: ${activeMineral.operatingAgencies.join(', ')}` : `Operating PSUs: ${activeMineral.operatingAgencies.join(', ')}`}
                  </div>
                </div>

                <button
                  onClick={() => handleCopyCitation(activeMineral)}
                  style={{
                    minHeight: '44px',
                    padding: '8px 14px',
                    backgroundColor: copiedItem === activeMineral.id ? '#10B981' : '#1E293B',
                    color: '#FFFFFF',
                    border: '2px solid #000',
                    borderRadius: '8px',
                    boxShadow: '3px 3px 0px #000',
                    fontWeight: 800,
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {copiedItem === activeMineral.id ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedItem === activeMineral.id ? (isTamil ? 'நகலெடுக்கப்பட்டது!' : 'Copied!') : (isTamil ? 'Mains மேற்கோள் நகல்' : 'Copy Mains Citation')}</span>
                </button>
              </div>

              {/* Geographic Mine Locations */}
              <div
                style={{
                  padding: '10px 14px',
                  backgroundColor: '#0F172A',
                  border: '1.5px solid #1E293B',
                  borderRadius: '8px',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={13} /> {isTamil ? 'முதன்மை சுரங்கங்கள் & மாவட்டங்கள்' : 'Major Mines & Geological Occurrences'}
                </div>
                <div style={{ fontSize: '12px', color: '#E2E8F0', marginTop: '2px', fontWeight: 600 }}>
                  {isTamil ? activeMineral.majorLocationsTa : activeMineral.majorLocationsEn}
                </div>
              </div>

              {/* Economic Significance */}
              <div
                style={{
                  padding: '12px',
                  backgroundColor: 'rgba(16, 185, 129, 0.08)',
                  border: '1.5px solid rgba(16, 185, 129, 0.25)',
                  borderRadius: '10px',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#10B981', textTransform: 'uppercase' }}>
                  ⚡ {isTamil ? 'பொருளாதார முக்கியத்துவம் & பயன்பாடுகள்' : 'Economic Value & Industrial Utilization'}
                </div>
                <div style={{ fontSize: '12px', color: '#CBD5E1', marginTop: '4px', lineHeight: '1.4' }}>
                  {isTamil ? activeMineral.economicSignificanceTa : activeMineral.economicSignificanceEn}
                </div>
              </div>

              {/* Exam Trap Note */}
              <div
                style={{
                  padding: '12px',
                  backgroundColor: '#FEF3C7',
                  color: '#78350F',
                  border: '2px solid #000',
                  borderRadius: '8px',
                  boxShadow: '3px 3px 0px #000',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 900, marginBottom: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <HelpCircle size={14} color="#B45309" />
                  <span>{isTamil ? 'TNPSC தேர்வுப் பொறி' : 'TNPSC Exam Trap Fact'}</span>
                </div>
                <div style={{ fontSize: '12px', lineHeight: '1.4' }}>{activeMineral.tnpscTrapFact}</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'energy' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '850px', margin: '0 auto' }}>
            <div
              style={{
                padding: '14px',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                border: '2px solid #10B981',
                borderRadius: '10px',
              }}
            >
              <h3 style={{ margin: '0 0 4px 0', fontSize: '15px', color: '#34D399', fontWeight: 800 }}>
                {isTamil ? 'தமிழ்நாட்டின் அணு, காற்று, சூரிய & நீர்மின் உற்பத்தி நிலையங்கள்' : 'Nuclear, Wind, Solar & Hydro Power Infrastructure'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? 'இந்தியாவிலேயே புதுப்பிக்கத்தக்க எரிசக்தி உற்பத்தியில் முன்னணி மாநிலமாக விளங்கும் தமிழ்நாட்டின் மின் உற்பத்தி நிலையங்கள்.'
                  : 'Major power stations powering Tamil Nadu’s grid, leading national renewable integration.'}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
              {filteredEnergy.map((inst, iIdx) => (
                <div
                  key={iIdx}
                  style={{
                    padding: '16px',
                    backgroundColor: '#151C33',
                    border: '2px solid #1E293B',
                    borderRadius: '12px',
                    boxShadow: '3px 3px 0px #000',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 900,
                        backgroundColor: '#10B981',
                        color: '#FFFFFF',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        border: '1.5px solid #000',
                        textTransform: 'uppercase',
                      }}
                    >
                      {inst.energyType}
                    </span>
                    <span style={{ fontSize: '12px', color: '#F59E0B', fontWeight: 800 }}>
                      {inst.capacityMW.split(' ')[0]} {inst.capacityMW.split(' ')[1]}
                    </span>
                  </div>

                  <h4 style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: 800, color: '#F8FAFC' }}>
                    {isTamil ? inst.nameTa : inst.nameEn}
                  </h4>

                  <div style={{ fontSize: '11px', color: '#38BDF8', fontWeight: 700, marginBottom: '6px' }}>
                    📍 {isTamil ? inst.locationDistrictTa : inst.locationDistrictEn} • Est. {inst.commissionedYear}
                  </div>

                  <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1', lineHeight: '1.4' }}>
                    {isTamil ? inst.specialSignificanceTa : inst.specialSignificanceEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                padding: '14px',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                border: '2px solid #10B981',
                borderRadius: '10px',
              }}
            >
              <h3 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#34D399', fontWeight: 800 }}>
                {isTamil ? '🎯 TNPSC கனிம வளம் & மின் உற்பத்தி மாதிரி வினாடிவினா' : '🎯 TNPSC Minerals & Energy Resources Mock Quiz'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? 'சாக்பீஸ் குன்றுகள், மணவாளக்குறிச்சி, கூடங்குளம் மற்றும் பைகாரா தொடர்பான மாதிரி வினாக்கள்.'
                  : 'Factual traps testing mineral reserves, reactor technologies, and oldest hydro milestones.'}
              </p>
            </div>

            {TN_MINERAL_QUIZ.map((q, idx) => {
              const userSelected = quizAnswers[q.id];
              const isAnswered = userSelected !== undefined;

              return (
                <div
                  key={q.id}
                  style={{
                    padding: '16px',
                    backgroundColor: '#151C33',
                    border: '2px solid #1E293B',
                    borderRadius: '12px',
                    boxShadow: '3px 3px 0px #000',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 800,
                        backgroundColor: '#0F172A',
                        color: '#34D399',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        border: '1px solid #334155',
                      }}
                    >
                      Q{idx + 1} • {q.syllabusUnit}
                    </span>
                  </div>

                  <p style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 700, color: '#F8FAFC' }}>
                    {isTamil ? q.questionTa : q.questionEn}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px' }}>
                    {(isTamil ? q.optionsTa : q.optionsEn).map((opt, optIdx) => {
                      let btnBg = '#1E293B';
                      let btnBorder = '2px solid #334155';
                      let textCol = '#E2E8F0';

                      if (isAnswered) {
                        if (optIdx === q.correctIndex) {
                          btnBg = 'rgba(16, 185, 129, 0.2)';
                          btnBorder = '2px solid #10B981';
                          textCol = '#34D399';
                        } else if (userSelected === optIdx) {
                          btnBg = 'rgba(239, 68, 68, 0.2)';
                          btnBorder = '2px solid #EF4444';
                          textCol = '#F87171';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectQuizOption(q.id, optIdx, q.correctIndex)}
                          disabled={isAnswered}
                          style={{
                            minHeight: '44px',
                            padding: '10px 14px',
                            backgroundColor: btnBg,
                            border: btnBorder,
                            borderRadius: '8px',
                            color: textCol,
                            fontSize: '13px',
                            fontWeight: 600,
                            textAlign: 'left',
                            cursor: isAnswered ? 'default' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span>
                            {String.fromCharCode(65 + optIdx)}. {opt}
                          </span>
                          {isAnswered && optIdx === q.correctIndex && <CheckCircle2 size={16} color="#10B981" />}
                          {isAnswered && userSelected === optIdx && optIdx !== q.correctIndex && (
                            <XCircle size={16} color="#EF4444" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {showExplanations[q.id] && (
                    <div
                      style={{
                        marginTop: '12px',
                        padding: '12px',
                        backgroundColor: '#0F172A',
                        borderLeft: '4px solid #10B981',
                        borderRadius: '6px',
                      }}
                    >
                      <div style={{ fontSize: '11px', fontWeight: 800, color: '#10B981', marginBottom: '4px' }}>
                        {isTamil ? 'அதிகாரப்பூர்வ விளக்கக் குறிப்பு:' : 'Statutory Explanation:'}
                      </div>
                      <div style={{ fontSize: '12px', color: '#CBD5E1', lineHeight: '1.4' }}>
                        {isTamil ? q.explanationTa : q.explanationEn}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  if (asPage) {
    return <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#0B101E' }}>{modalContent}</div>;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(4px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div style={{ width: '100%', maxWidth: '1200px' }}>{modalContent}</div>
    </div>
  );
};
export default TnMineralsEnergyModal;
