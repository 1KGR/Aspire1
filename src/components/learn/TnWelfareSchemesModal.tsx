import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  TN_WELFARE_SCHEMES_DATA,
  TN_WELFARE_SECTOR_STATS,
  TN_WELFARE_QUIZ_QUESTIONS,
  TnWelfareScheme,
} from '../../data/tnWelfareSchemesData';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  Sparkles,
  Search,
  BookOpen,
  Award,
  Calendar,
  MapPin,
  Building,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  HelpCircle,
  HeartHandshake,
  Heart,
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';

interface TnWelfareSchemesModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnWelfareSchemesModal: React.FC<TnWelfareSchemesModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'all' | 'women' | 'education' | 'health' | 'quiz'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>(TN_WELFARE_SCHEMES_DATA[0].id);
  const [copiedSchemeId, setCopiedSchemeId] = useState<string | null>(null);

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<string, boolean>>({});

  const filteredSchemes = useMemo(() => {
    return TN_WELFARE_SCHEMES_DATA.filter((scheme) => {
      const matchesCategory = activeTab === 'all' || scheme.category === activeTab;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const inName =
        scheme.nameEn.toLowerCase().includes(q) ||
        scheme.nameTa.toLowerCase().includes(q) ||
        scheme.nodalDepartmentEn.toLowerCase().includes(q) ||
        scheme.financialBenefitEn.toLowerCase().includes(q) ||
        scheme.targetBeneficiariesEn.toLowerCase().includes(q);

      return matchesCategory && inName;
    });
  }, [activeTab, searchQuery]);

  const activeScheme = useMemo(() => {
    return (
      TN_WELFARE_SCHEMES_DATA.find((s) => s.id === selectedSchemeId) ||
      TN_WELFARE_SCHEMES_DATA[0]
    );
  }, [selectedSchemeId]);

  if (!isOpen) return null;

  const handleCopyCitation = (scheme: TnWelfareScheme) => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');

    const citationText = `[TN GOVT WELFARE SCHEME CITATION - UNIT 9 MAINS]
Scheme: ${scheme.nameEn} (${scheme.nameTa})
Launch Date & Place: ${scheme.launchDate} at ${scheme.launchLocationEn}
Nodal Department: ${scheme.nodalDepartmentEn} (${scheme.nodalDepartmentTa})
Financial Benefit: ${scheme.financialBenefitEn}
Target Beneficiaries: ${scheme.targetBeneficiariesEn}
Key Impact: ${scheme.keyFeatures.map((f) => f.en).join('; ')}
TNPSC Trap Warning: ${scheme.tnpscTrap.trapEn} -> ${scheme.tnpscTrap.explanationEn}
Reference: ${scheme.pyqReference}`;

    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(citationText);
    }
    setCopiedSchemeId(scheme.id);
    setTimeout(() => setCopiedSchemeId(null), 2500);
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
              backgroundColor: '#EC4899',
              border: '2px solid #000',
              boxShadow: '3px 3px 0px #000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
            }}
          >
            🏛️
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
                {isTamil ? 'தமிழ்நாடு அரசு முன்னோடி நலத்திட்டங்கள் களஞ்சியம்' : 'TN Flagship Welfare Schemes & Missions'}
              </h2>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '6px',
                  backgroundColor: 'rgba(236, 72, 153, 0.2)',
                  color: '#F472B6',
                  border: '1.5px solid #EC4899',
                }}
              >
                Unit 9 Core
              </span>
            </div>
            <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#94A3B8' }}>
              {isTamil
                ? 'புதுமைப் பெண், தமிழ்ப் புதல்வன், மகளிர் உரிமைத் தொகை, காலை உணவுத் திட்டம் & மக்களைத் தேடி மருத்துவம்'
                : 'Pudhumai Penn, Tamil Pudhalvan, Basic Income for Women, Breakfast Scheme & Doorstep Health'}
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

      {/* High-Level Impact Metric Ticker */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '10px',
          padding: '12px 20px',
          backgroundColor: '#0A0F1D',
          borderBottom: '2px solid #1E293B',
        }}
      >
        {TN_WELFARE_SECTOR_STATS.map((stat, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 12px',
              backgroundColor: '#151C33',
              borderRadius: '10px',
              border: '1.5px solid #1E293B',
              boxShadow: '2px 2px 0px #000',
            }}
          >
            <span style={{ fontSize: '20px' }}>{stat.icon}</span>
            <div>
              <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 700 }}>
                {isTamil ? stat.sectorTa : stat.sectorEn}
              </div>
              <div style={{ fontSize: '14px', fontWeight: 900, color: stat.color }}>
                {stat.value}{' '}
                <span style={{ fontSize: '10px', color: '#64748B', fontWeight: 600 }}>
                  ({isTamil ? stat.metricTa : stat.metricEn})
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs and Search Bar */}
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
        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {[
            { id: 'all', labelEn: 'All Schemes', labelTa: 'அனைத்து திட்டங்கள்', icon: '🏛️' },
            { id: 'education', labelEn: 'Education & Youth', labelTa: 'கல்வி & இளைஞர்', icon: '🎓' },
            { id: 'women', labelEn: 'Women Rights', labelTa: 'மகளிர் உரிமை', icon: '👩‍👧' },
            { id: 'health', labelEn: 'Public Health', labelTa: 'மக்கள் நல்வாழ்வு', icon: '🩺' },
            { id: 'quiz', labelEn: 'Unit 9 Quiz', labelTa: 'தேர்வு வினாடிவினா', icon: '🎯' },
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
                backgroundColor: activeTab === tab.id ? '#EC4899' : '#1E293B',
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

        {/* Search Input */}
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
              placeholder={isTamil ? 'திட்டம் அல்லது பலனைத் தேடுங்கள்...' : 'Search scheme, benefit or dept...'}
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

      {/* Main Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
        {activeTab === 'quiz' ? (
          /* Unit 9 Quiz Section */
          <div style={{ maxWidth: '850px', margin: '0 auto' }}>
            <div
              style={{
                padding: '16px',
                backgroundColor: 'rgba(236, 72, 153, 0.1)',
                border: '2px solid #EC4899',
                borderRadius: '12px',
                marginBottom: '20px',
              }}
            >
              <h3 style={{ margin: '0 0 6px 0', fontSize: '15px', color: '#F472B6', fontWeight: 800 }}>
                {isTamil ? '🎯 அலகு 9: தமிழ்நாடு முன்னோடி நலத்திட்டங்கள் மாதிரி தேர்வு' : '🎯 Unit 9: TN Flagship Welfare Schemes Mock Quiz'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? 'TNPSC குரூப் 1 & 2 முதல்நிலைத் தேர்வுகளில் கேட்கப்படும் உண்மை அடிப்படையிலான கேள்விகள். ஒரு விருப்பத்தைத் தேர்ந்தெடுக்கவும்.'
                  : 'Real past exam traps and high-yield factual questions testing launching milestones, eligibility criteria, and financial allocations.'}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {TN_WELFARE_QUIZ_QUESTIONS.map((q, idx) => {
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
                          color: '#F472B6',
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
                          {isTamil ? 'அதிகாரப்பூர்வ விளக்கக் குறிப்பு:' : 'Official Provenance & Explanation:'}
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
          </div>
        ) : (
          /* Schemes Split Grid */
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '16px',
            }}
          >
            {/* Left list of Schemes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase' }}>
                {isTamil ? `காட்டப்படும் திட்டங்கள் (${filteredSchemes.length})` : `Schemes In Focus (${filteredSchemes.length})`}
              </div>

              {filteredSchemes.map((scheme) => {
                const isSelected = scheme.id === activeScheme.id;
                return (
                  <div
                    key={scheme.id}
                    onClick={() => {
                      arcadeAudio.play('click');
                      arcadeAudio.haptic('light');
                      setSelectedSchemeId(scheme.id);
                    }}
                    style={{
                      padding: '14px 16px',
                      backgroundColor: isSelected ? '#1E293B' : '#151C33',
                      border: isSelected ? '2.5px solid #EC4899' : '2px solid #1E293B',
                      borderRadius: '12px',
                      boxShadow: isSelected ? '4px 4px 0px #000' : '2px 2px 0px #000',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 800,
                          padding: '2px 8px',
                          borderRadius: '6px',
                          backgroundColor: 'rgba(236, 72, 153, 0.15)',
                          color: '#F472B6',
                          border: '1px solid rgba(236, 72, 153, 0.3)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {scheme.category}
                      </span>
                      <span style={{ fontSize: '11px', color: '#94A3B8' }}>{scheme.launchDate.split('(')[0]}</span>
                    </div>

                    <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: 800, color: '#F8FAFC' }}>
                      {isTamil ? scheme.nameTa : scheme.nameEn}
                    </h4>

                    <p style={{ margin: 0, fontSize: '12px', color: '#94A3B8', lineHeight: '1.4' }}>
                      {isTamil ? scheme.taglineTa : scheme.taglineEn}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right Detailed Dossier */}
            <div
              style={{
                padding: '20px',
                backgroundColor: '#151C33',
                border: '2.5px solid #000',
                borderRadius: '14px',
                boxShadow: '5px 5px 0px #000',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '3px 10px',
                      borderRadius: '6px',
                      backgroundColor: '#EC4899',
                      color: '#FFFFFF',
                      border: '1.5px solid #000',
                      boxShadow: '2px 2px 0px #000',
                      textTransform: 'uppercase',
                    }}
                  >
                    {activeScheme.category} • Official Dossier
                  </span>
                  <h3 style={{ margin: '8px 0 4px 0', fontSize: '18px', fontWeight: 900, color: '#F8FAFC' }}>
                    {isTamil ? activeScheme.nameTa : activeScheme.nameEn}
                  </h3>
                  <div style={{ fontSize: '12px', color: '#F472B6', fontWeight: 700 }}>
                    {isTamil ? activeScheme.taglineTa : activeScheme.taglineEn}
                  </div>
                </div>

                <button
                  onClick={() => handleCopyCitation(activeScheme)}
                  style={{
                    minHeight: '44px',
                    padding: '8px 14px',
                    backgroundColor: copiedSchemeId === activeScheme.id ? '#10B981' : '#1E293B',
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
                  {copiedSchemeId === activeScheme.id ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedSchemeId === activeScheme.id ? (isTamil ? 'நகலெடுக்கப்பட்டது!' : 'Copied Citation!') : (isTamil ? 'Mains மேற்கோள் நகல்' : 'Copy Mains Citation')}</span>
                </button>
              </div>

              {/* Vital Stat Matrix */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '10px',
                  padding: '12px',
                  backgroundColor: '#0F172A',
                  borderRadius: '10px',
                  border: '1.5px solid #1E293B',
                }}
              >
                <div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={13} /> {isTamil ? 'தொடங்கப்பட்ட நாள் & இடம்' : 'Launch Milestone'}
                  </div>
                  <div style={{ fontSize: '12px', color: '#CBD5E1', fontWeight: 700, marginTop: '2px' }}>
                    {activeScheme.launchDate}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94A3B8' }}>
                    {isTamil ? activeScheme.launchLocationTa : activeScheme.launchLocationEn}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Building size={13} /> {isTamil ? 'செயலாக்கத் துறை' : 'Nodal Department'}
                  </div>
                  <div style={{ fontSize: '12px', color: '#38BDF8', fontWeight: 700, marginTop: '2px' }}>
                    {isTamil ? activeScheme.nodalDepartmentTa : activeScheme.nodalDepartmentEn}
                  </div>
                </div>
              </div>

              {/* Benefit & Beneficiaries Highlights */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    padding: '12px',
                    backgroundColor: 'rgba(16, 185, 129, 0.08)',
                    border: '1.5px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '10px',
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#10B981', textTransform: 'uppercase' }}>
                    💰 {isTamil ? 'நிதி உதவி / நலப்பலன்' : 'Financial & Material Benefit'}
                  </div>
                  <div style={{ fontSize: '12px', color: '#E2E8F0', marginTop: '4px', lineHeight: '1.4' }}>
                    {isTamil ? activeScheme.financialBenefitTa : activeScheme.financialBenefitEn}
                  </div>
                </div>

                <div
                  style={{
                    padding: '12px',
                    backgroundColor: 'rgba(59, 130, 246, 0.08)',
                    border: '1.5px solid rgba(59, 130, 246, 0.3)',
                    borderRadius: '10px',
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#3B82F6', textTransform: 'uppercase' }}>
                    🎯 {isTamil ? 'பயனாளி தகுதி வரம்பு' : 'Target Beneficiaries & Eligibility'}
                  </div>
                  <div style={{ fontSize: '12px', color: '#E2E8F0', marginTop: '4px', lineHeight: '1.4' }}>
                    {isTamil ? activeScheme.targetBeneficiariesTa : activeScheme.targetBeneficiariesEn}
                  </div>
                </div>
              </div>

              {/* Key Features Bullet List */}
              <div>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '13px', fontWeight: 800, color: '#F8FAFC' }}>
                  {isTamil ? 'திட்டத்தின் முதன்மைச் சிறப்பம்சங்கள்:' : 'Key Operational Architectural Highlights:'}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {activeScheme.keyFeatures.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontSize: '12px',
                        color: '#CBD5E1',
                        lineHeight: '1.4',
                      }}
                    >
                      <span style={{ color: '#EC4899', fontWeight: 900 }}>•</span>
                      <span>{isTamil ? feat.ta : feat.en}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Neo-Brutalist TNPSC Exam Trap Box */}
              <div
                style={{
                  padding: '14px',
                  backgroundColor: '#FEF3C7',
                  color: '#78350F',
                  border: '2.5px solid #000',
                  borderRadius: '10px',
                  boxShadow: '4px 4px 0px #000',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 900, fontSize: '12px', marginBottom: '4px' }}>
                  <HelpCircle size={15} color="#B45309" />
                  <span>{isTamil ? '⚠️ TNPSC தேர்வுப் பொறி & நுணுக்கக் குறிப்பு' : '⚠️ TNPSC Exam Trap & High-Yield Pitfall'}</span>
                  <span
                    style={{
                      marginLeft: 'auto',
                      fontSize: '10px',
                      backgroundColor: '#FDE68A',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      border: '1px solid #B45309',
                      fontWeight: 800,
                    }}
                  >
                    {activeScheme.pyqReference}
                  </span>
                </div>
                <div style={{ fontSize: '12px', fontWeight: 800, marginBottom: '4px' }}>
                  {isTamil ? activeScheme.tnpscTrap.trapTa : activeScheme.tnpscTrap.trapEn}
                </div>
                <div style={{ fontSize: '12px', lineHeight: '1.4' }}>
                  {isTamil ? activeScheme.tnpscTrap.explanationTa : activeScheme.tnpscTrap.explanationEn}
                </div>
              </div>
            </div>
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
export default TnWelfareSchemesModal;
