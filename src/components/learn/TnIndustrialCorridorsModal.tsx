import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  TN_INDUSTRIAL_CLUSTERS,
  TN_PROMOTION_AGENCIES,
  TN_MAJOR_SEAPORTS,
  TN_INDUSTRIAL_QUIZ,
  IndustrialCluster,
} from '../../data/tnIndustrialCorridorsData';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  Factory,
  Ship,
  Building2,
  TrendingUp,
  MapPin,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  HelpCircle,
  Search,
  X,
  Award,
  Zap,
} from 'lucide-react';

interface TnIndustrialCorridorsModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnIndustrialCorridorsModal: React.FC<TnIndustrialCorridorsModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'clusters' | 'agencies' | 'ports' | 'quiz'>('clusters');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClusterId, setSelectedClusterId] = useState<string>(TN_INDUSTRIAL_CLUSTERS[0].id);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<string, boolean>>({});

  const activeCluster = useMemo(() => {
    return (
      TN_INDUSTRIAL_CLUSTERS.find((c) => c.id === selectedClusterId) ||
      TN_INDUSTRIAL_CLUSTERS[0]
    );
  }, [selectedClusterId]);

  const filteredClusters = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return TN_INDUSTRIAL_CLUSTERS;
    return TN_INDUSTRIAL_CLUSTERS.filter(
      (c) =>
        c.nameEn.toLowerCase().includes(q) ||
        c.nameTa.toLowerCase().includes(q) ||
        c.geographicBeltEn.toLowerCase().includes(q) ||
        c.globalTitleEn.toLowerCase().includes(q) ||
        c.keyCorporations.some((corp) => corp.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  if (!isOpen) return null;

  const handleCopyCitation = (cluster: IndustrialCluster) => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');

    const text = `[TN INDUSTRIAL CLUSTER DOSSIER - UNIT 3 & 9 MAINS]
Cluster: ${cluster.nameEn} (${cluster.nameTa})
Global Title: ${cluster.globalTitleEn} (${cluster.globalTitleTa})
Geographic Belt: ${cluster.geographicBeltEn}
Key Corporations & Anchors: ${cluster.keyCorporations.join(', ')}
Economic Significance: ${cluster.economicSignificanceEn}
Export Share: ${cluster.exportShareStat}
TNPSC Exam Pitfall: ${cluster.tnpscTrapTip}`;

    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
    }
    setCopiedItem(cluster.id);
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
              backgroundColor: '#6366F1',
              border: '2px solid #000',
              boxShadow: '3px 3px 0px #000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
            }}
          >
            🏭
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
                {isTamil ? 'தமிழ்நாடு தொழிற்பெருவழிகள், சிப்காட் & ஏற்றுமதி மண்டலங்கள்' : 'TN Industrial Corridors, SIPCOT & Export Clusters'}
              </h2>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '6px',
                  backgroundColor: 'rgba(99, 102, 241, 0.2)',
                  color: '#818CF8',
                  border: '1.5px solid #6366F1',
                }}
              >
                Units 3 & 9 Core
              </span>
            </div>
            <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#94A3B8' }}>
              {isTamil
                ? 'ஆசியாவின் டெட்ராய்ட், திருப்பூர் பின்னலாடை, ஓசூர் EV பெருவழி, சிப்காட், டிட்கோ & 3 பெருந்துறைமுகங்கள்'
                : 'Detroit of Asia, Tiruppur Knitwear, Hosur EV Corridor, SIPCOT, TIDCO & 3 Major Ports'}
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
            { id: 'clusters', labelEn: 'Specialized Clusters', labelTa: 'தொழில் மண்டலங்கள்', icon: '🏭' },
            { id: 'agencies', labelEn: 'SIPCOT, TIDCO & TIIC', labelTa: 'அரசு தொழில் நிறுவனங்கள்', icon: '🏢' },
            { id: 'ports', labelEn: '3 Major Sea Ports', labelTa: '3 பெருந்துறைமுகங்கள்', icon: '🚢' },
            { id: 'quiz', labelEn: 'Industry Exam Quiz', labelTa: 'தொழில்துறை மாதிரி தேர்வு', icon: '🎯' },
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
                backgroundColor: activeTab === tab.id ? '#6366F1' : '#1E293B',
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
              placeholder={isTamil ? 'மண்டலம், நிறுவனம் அல்லது துறைமுகம் தேடுங்கள்...' : 'Search cluster, city or company...'}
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
        {activeTab === 'clusters' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '16px',
            }}
          >
            {/* Left Clusters List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase' }}>
                {isTamil ? `தொழில் மண்டலங்கள் (${filteredClusters.length})` : `Specialized Industrial Belts (${filteredClusters.length})`}
              </div>

              {filteredClusters.map((cluster) => {
                const isSelected = cluster.id === activeCluster.id;
                return (
                  <div
                    key={cluster.id}
                    onClick={() => {
                      arcadeAudio.play('click');
                      arcadeAudio.haptic('light');
                      setSelectedClusterId(cluster.id);
                    }}
                    style={{
                      padding: '12px 14px',
                      backgroundColor: isSelected ? '#1E293B' : '#151C33',
                      border: isSelected ? '2.5px solid #6366F1' : '2px solid #1E293B',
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
                          backgroundColor: '#6366F1',
                          color: '#FFFFFF',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          border: '1px solid #000',
                          textTransform: 'uppercase',
                        }}
                      >
                        {cluster.clusterType}
                      </span>
                      <span style={{ fontSize: '11px', color: '#10B981', fontWeight: 700 }}>
                        {cluster.exportShareStat.split(' ')[0]} {cluster.exportShareStat.split(' ')[1]}
                      </span>
                    </div>

                    <h4 style={{ margin: '0 0 2px 0', fontSize: '14px', fontWeight: 800, color: '#F8FAFC' }}>
                      {isTamil ? cluster.nameTa : cluster.nameEn}
                    </h4>
                    <p style={{ margin: 0, fontSize: '11px', color: '#818CF8' }}>
                      {isTamil ? cluster.globalTitleTa : cluster.globalTitleEn}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right Detailed Cluster Dossier */}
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
                      backgroundColor: '#6366F1',
                      color: '#FFFFFF',
                      border: '1.5px solid #000',
                      boxShadow: '2px 2px 0px #000',
                    }}
                  >
                    {activeCluster.exportShareStat}
                  </span>
                  <h3 style={{ margin: '8px 0 2px 0', fontSize: '18px', fontWeight: 900, color: '#F8FAFC' }}>
                    {isTamil ? activeCluster.nameTa : activeCluster.nameEn}
                  </h3>
                  <div style={{ fontSize: '12px', color: '#A5B4FC', fontWeight: 700 }}>
                    {isTamil ? activeCluster.globalTitleTa : activeCluster.globalTitleEn}
                  </div>
                </div>

                <button
                  onClick={() => handleCopyCitation(activeCluster)}
                  style={{
                    minHeight: '44px',
                    padding: '8px 14px',
                    backgroundColor: copiedItem === activeCluster.id ? '#10B981' : '#1E293B',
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
                  {copiedItem === activeCluster.id ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedItem === activeCluster.id ? (isTamil ? 'நகலெடுக்கப்பட்டது!' : 'Copied!') : (isTamil ? 'Mains மேற்கோள் நகல்' : 'Copy Mains Citation')}</span>
                </button>
              </div>

              {/* Geographic Belt */}
              <div
                style={{
                  padding: '10px 14px',
                  backgroundColor: '#0F172A',
                  border: '1.5px solid #1E293B',
                  borderRadius: '8px',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={13} /> {isTamil ? 'புவியியல் அமைவிடம் & மாவட்டங்கள்' : 'Geographic Belt & Core Districts'}
                </div>
                <div style={{ fontSize: '12px', color: '#E2E8F0', marginTop: '2px', fontWeight: 600 }}>
                  {isTamil ? activeCluster.geographicBeltTa : activeCluster.geographicBeltEn}
                </div>
              </div>

              {/* Economic Impact */}
              <div
                style={{
                  padding: '12px',
                  backgroundColor: 'rgba(99, 102, 241, 0.08)',
                  border: '1.5px solid rgba(99, 102, 241, 0.25)',
                  borderRadius: '10px',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#818CF8', textTransform: 'uppercase' }}>
                  📈 {isTamil ? 'பொருளாதார முக்கியத்துவம் & ஏற்றுமதி பங்கு' : 'Economic Significance & Export Dominance'}
                </div>
                <div style={{ fontSize: '12px', color: '#CBD5E1', marginTop: '4px', lineHeight: '1.4' }}>
                  {isTamil ? activeCluster.economicSignificanceTa : activeCluster.economicSignificanceEn}
                </div>
              </div>

              {/* Major Corporate Anchors */}
              <div>
                <h4 style={{ margin: '0 0 6px 0', fontSize: '13px', fontWeight: 800, color: '#F8FAFC' }}>
                  {isTamil ? 'முதன்மை தொழில் நிறுவனங்கள் & ஆலைகள்:' : 'Anchor Corporations & Manufacturing Giants:'}
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {activeCluster.keyCorporations.map((corp, cIdx) => (
                    <span
                      key={cIdx}
                      style={{
                        padding: '4px 10px',
                        backgroundColor: '#0F172A',
                        border: '1px solid #334155',
                        borderRadius: '6px',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#E2E8F0',
                      }}
                    >
                      {corp}
                    </span>
                  ))}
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
                  <span>{isTamil ? 'TNPSC தேர்வுப் பொறி' : 'TNPSC Exam Trap'}</span>
                </div>
                <div style={{ fontSize: '12px', lineHeight: '1.4' }}>{activeCluster.tnpscTrapTip}</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'agencies' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '850px', margin: '0 auto' }}>
            <div
              style={{
                padding: '14px',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                border: '2px solid #6366F1',
                borderRadius: '10px',
              }}
            >
              <h3 style={{ margin: '0 0 4px 0', fontSize: '15px', color: '#818CF8', fontWeight: 800 }}>
                {isTamil ? 'தமிழ்நாடு அரசு தொழில் ஊக்குவிப்பு முகமைகள்' : 'State Industrial Promotion & Financing Agencies'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? 'TIIC (1949), TIDCO (1965), TANSIDCO (1970) மற்றும் SIPCOT (1971) ஆகியவற்றின் தோற்றம் மற்றும் பணிகளின் சுருக்கம்.'
                  : 'Establishment milestones, statutory mandates, and landmark projects of Tamil Nadu’s key industrial promotion bodies.'}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
              {TN_PROMOTION_AGENCIES.map((agency, aIdx) => (
                <div
                  key={aIdx}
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
                        fontSize: '13px',
                        fontWeight: 900,
                        backgroundColor: '#6366F1',
                        color: '#FFFFFF',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        border: '1.5px solid #000',
                      }}
                    >
                      {agency.abbreviation}
                    </span>
                    <span style={{ fontSize: '12px', color: '#10B981', fontWeight: 800 }}>
                      Est. {agency.establishedYear}
                    </span>
                  </div>

                  <h4 style={{ margin: '0 0 6px 0', fontSize: '14px', fontWeight: 800, color: '#F8FAFC' }}>
                    {isTamil ? agency.fullNameTa : agency.fullNameEn}
                  </h4>

                  <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#CBD5E1', lineHeight: '1.4' }}>
                    {isTamil ? agency.roleTa : agency.roleEn}
                  </p>

                  <div style={{ fontSize: '11px', color: '#94A3B8' }}>
                    <strong>{isTamil ? 'முதன்மைத் திட்டங்கள்: ' : 'Notable Projects: '}</strong>
                    {agency.notableProjects.join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ports' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '850px', margin: '0 auto' }}>
            <div
              style={{
                padding: '14px',
                backgroundColor: 'rgba(2, 132, 199, 0.1)',
                border: '2px solid #0284C7',
                borderRadius: '10px',
              }}
            >
              <h3 style={{ margin: '0 0 4px 0', fontSize: '15px', color: '#38BDF8', fontWeight: 800 }}>
                {isTamil ? 'தமிழ்நாட்டின் 3 பெருந்துறைமுகங்கள் (Major Ports)' : 'Tamil Nadu’s 3 Central Major Sea Ports'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? 'இந்தியாவிலேயே 3 பெருந்துறைமுகங்களைக் கொண்ட ஒரே தென்மாநிலம் தமிழ்நாடு ஆகும்.'
                  : 'Tamil Nadu is the only southern Indian state endowed with three major public ports, powering east-west global trade.'}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
              {TN_MAJOR_SEAPORTS.map((port, pIdx) => (
                <div
                  key={pIdx}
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
                        backgroundColor: '#0284C7',
                        color: '#FFFFFF',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        border: '1px solid #000',
                      }}
                    >
                      Est. {port.establishedYear}
                    </span>
                    <span style={{ fontSize: '11px', color: '#38BDF8', fontWeight: 700 }}>
                      {port.connectivityCorridor}
                    </span>
                  </div>

                  <h4 style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: 800, color: '#F8FAFC' }}>
                    {isTamil ? port.nameTa : port.nameEn}
                  </h4>

                  <div style={{ fontSize: '11px', color: '#F59E0B', fontWeight: 700, marginBottom: '6px' }}>
                    {isTamil ? port.portTypeTa : port.portTypeEn}
                  </div>

                  <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1', lineHeight: '1.4' }}>
                    {isTamil ? port.keySpecialtyTa : port.keySpecialtyEn}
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
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                border: '2px solid #6366F1',
                borderRadius: '10px',
              }}
            >
              <h3 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#818CF8', fontWeight: 800 }}>
                {isTamil ? '🎯 TNPSC தொழில்துறை & பொருளாதார புவியியல் மாதிரி வினாடிவினா' : '🎯 TNPSC Industrial & Economic Geography Mock Quiz'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? 'TIIC, சிவகாசி, எண்ணூர் துறைமுகம் மற்றும் CKIC தொழிற்பெருவழி தொடர்பான மாதிரி வினாக்கள்.'
                  : 'Factual traps testing establishment years, economic nicknames, and major port corporate charters.'}
              </p>
            </div>

            {TN_INDUSTRIAL_QUIZ.map((q, idx) => {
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
                        color: '#818CF8',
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
export default TnIndustrialCorridorsModal;
