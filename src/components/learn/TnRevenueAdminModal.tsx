import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  TN_REVENUE_HIERARCHY,
  TN_VILLAGE_ACCOUNTS,
  TN_BOARD_STANDING_ORDERS,
  RevenueHierarchyLevel,
  VillageAccountItem,
  BoardStandingOrder,
} from '../../data/tnRevenueAdminData';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  Landmark,
  Shield,
  FileSpreadsheet,
  FileText,
  Search,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  HelpCircle,
  ChevronRight,
  BookOpen,
  Scale,
  Calendar,
  X,
} from 'lucide-react';

interface TnRevenueAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnRevenueAdminModal: React.FC<TnRevenueAdminModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'hierarchy' | 'accounts' | 'bso' | 'quiz'>('hierarchy');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCadreId, setSelectedCadreId] = useState<string>(TN_REVENUE_HIERARCHY[0].id);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<string, boolean>>({});

  const activeCadre = useMemo(() => {
    return (
      TN_REVENUE_HIERARCHY.find((c) => c.id === selectedCadreId) ||
      TN_REVENUE_HIERARCHY[0]
    );
  }, [selectedCadreId]);

  const filteredAccounts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return TN_VILLAGE_ACCOUNTS;
    return TN_VILLAGE_ACCOUNTS.filter(
      (acc) =>
        acc.accountNo.toLowerCase().includes(q) ||
        acc.nameEn.toLowerCase().includes(q) ||
        acc.nameTa.toLowerCase().includes(q) ||
        acc.purposeEn.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredBso = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return TN_BOARD_STANDING_ORDERS;
    return TN_BOARD_STANDING_ORDERS.filter(
      (bso) =>
        bso.bsoNumber.toLowerCase().includes(q) ||
        bso.subjectEn.toLowerCase().includes(q) ||
        bso.subjectTa.toLowerCase().includes(q) ||
        bso.summaryEn.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  if (!isOpen) return null;

  const handleCopyHierarchy = (cadre: RevenueHierarchyLevel) => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');

    const text = `[TN REVENUE ADMINISTRATION CADRE - UNIT 9 & GROUP 1/2]
Cadre: ${cadre.cadreEn}
Jurisdiction: ${cadre.jurisdictionEn}
Recruitment: ${cadre.recruitmentMethodEn}
Statutory Powers: ${cadre.statutoryPowers.map((p) => p.en).join('; ')}
Key Responsibilities: ${cadre.keyResponsibilities.map((r) => r.en).join('; ')}
TNPSC Core Fact: ${cadre.examImportanceNote}`;

    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
    }
    setCopiedItem(cadre.id);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  const REVENUE_QUIZ_QUESTIONS = [
    {
      id: 'rq-1',
      questionEn: 'Under which statutory legislation does the District Collector act as the "Inspector of Panchayats" in Tamil Nadu?',
      questionTa: 'தமிழகத்தில் எந்த சட்டத்தின் கீழ் மாவட்ட ஆட்சியர் "பஞ்சாயத்துகளின் ஆய்வாளர்" (Inspector of Panchayats) ஆக செயல்படுகிறார்?',
      optionsEn: [
        'Tamil Nadu District Municipalities Act, 1920',
        'Tamil Nadu Panchayats Act, 1994',
        'Code of Criminal Procedure, 1973',
        'Tamil Nadu Revenue Recovery Act, 1864'
      ],
      optionsTa: [
        'தமிழ்நாடு மாவட்ட நகராட்சிகள் சட்டம், 1920',
        'தமிழ்நாடு ஊராட்சிகள் சட்டம், 1994',
        'குற்றவியல் நடைமுறைச் சட்டம், 1973',
        'தமிழ்நாடு வருவாய் வசூல் சட்டம், 1864'
      ],
      correctIndex: 1,
      explanationEn: 'Under Section 200–205 of the Tamil Nadu Panchayats Act, 1994, the District Collector is designated as the Inspector of Panchayats with powers to inspect, suspend resolutions, and dissolve village panchayats.',
      explanationTa: 'தமிழ்நாடு ஊராட்சிகள் சட்டம் 1994-ன் கீழ், மாவட்ட ஆட்சியர் ஊராட்சிகளின் ஆய்வாளராகச் செயல்பட்டு கிராம ஊராட்சிகளை கண்காணிக்கும் மற்றும் கலைக்கும் அதிகாரம் பெற்றுள்ளார்.',
    },
    {
      id: 'rq-2',
      questionEn: 'Which Revenue Account maintained by the VAO serves as the Monthly Cultivation Register (Adangal)?',
      questionTa: 'கிராம நிர்வாக அலுவலரால் (VAO) பராமரிக்கப்படும் மாதாந்திர சாகுபடி கணக்கு (அடங்கல்) எந்த கணக்கு எண் ஆகும்?',
      optionsEn: ['Account No. 1', 'Account No. 3', 'Account No. 10(1)', 'Account No. 20'],
      optionsTa: ['கணக்கு எண் 1', 'கணக்கு எண் 3', 'கணக்கு எண் 10(1)', 'கணக்கு எண் 20'],
      correctIndex: 0,
      explanationEn: 'Village Account No. 1 is the Adangal (Crop Cultivation Register) detailing crop type, survey number, irrigation source, and tenant particulars for each cultivation season.',
      explanationTa: 'கிராமக் கணக்கு எண் 1 என்பது அடங்கல் (சாகுபடி பதிவேடு) ஆகும். இது ஒவ்வொரு புல எண்ணிலும் பயிரிடப்பட்ட பயிர், பரப்பு மற்றும் பாசன விவரங்களை விவரிக்கிறது.',
    },
    {
      id: 'rq-3',
      questionEn: 'Who is the ONLY competent authority in Tamil Nadu empowered to issue Scheduled Tribe (ST) Community Certificates?',
      questionTa: 'தமிழகத்தில் பழங்குடியினர் (ST) சாதிச் சான்றிதழ் வழங்கும் அதிகாரம் படைத்த ஒரே அதிகாரி யார்?',
      optionsEn: [
        'Tahsildar (வட்டாட்சியர்)',
        'Revenue Divisional Officer / Sub-Collector (சார் ஆட்சியர் / RDO)',
        'District Revenue Officer (DRO)',
        'Zonal Deputy Tahsildar'
      ],
      optionsTa: [
        'வட்டாட்சியர் (Tahsildar)',
        'சார் ஆட்சியர் / வருவாய் கோட்டாட்சியர் (RDO / Sub-Collector)',
        'மாவட்ட வருவாய் அலுவலர் (DRO)',
        'மண்டல துணை வட்டாட்சியர்'
      ],
      correctIndex: 1,
      explanationEn: 'As per High Court rulings and Tamil Nadu Government Standing Orders, Scheduled Tribe (ST) certificates can strictly only be issued by the RDO or Sub-Collector. Tahsildar does NOT have jurisdiction to issue ST certificates.',
      explanationTa: 'உயர் நீதிமன்ற உத்தரவு மற்றும் அரசு விதிகளின்படி, பழங்குடியினர் (ST) சான்றிதழை சார் ஆட்சியர் / RDO மட்டுமே வழங்க முடியும்; வட்டாட்சியருக்கு அதிகாரம் இல்லை.',
    },
    {
      id: 'rq-4',
      questionEn: 'In Tamil Nadu land revenue administration, what is the exact duration of a "Fasli Year"?',
      questionTa: 'தமிழக நில வருவாய் நிர்வாகத்தில் "பசலி ஆண்டு" (Fasli Year) என்பது எந்த கால வரம்பைக் குறிக்கிறது?',
      optionsEn: [
        'January 1 to December 31',
        'April 1 to March 31',
        'July 1 to June 30',
        'October 1 to September 30'
      ],
      optionsTa: [
        'ஜனவரி 1 முதல் டிசம்பர் 31 வரை',
        'ஏப்ரல் 1 முதல் மார்ச் 31 வரை',
        'ஜூலை 1 முதல் ஜூன் 30 வரை',
        'அக்டோபர் 1 முதல் செப்டம்பர் 30 வரை'
      ],
      correctIndex: 2,
      explanationEn: 'The Fasli Year (dating back to Emperor Akbar\'s revenue calendar and codified in Madras Presidency) runs from July 1 of a calendar year to June 30 of the following year.',
      explanationTa: 'தமிழக வருவாய்த்துறையில் பசலி ஆண்டு என்பது ஜூலை 1 முதல் அடுத்த ஆண்டு ஜூன் 30 வரை கணக்கிடப்படுகிறது (எ.கா: பசலி 1434 = 2024 ஜூலை 1 முதல் 2025 ஜூன் 30).',
    },
  ];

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
              backgroundColor: '#D97706',
              border: '2px solid #000',
              boxShadow: '3px 3px 0px #000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
            }}
          >
            📜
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
                {isTamil ? 'தமிழக வருவாய்த்துறை நிர்வாகம் & கிராமக் கணக்குகள்' : 'TN Revenue Administration & Land Records'}
              </h2>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '6px',
                  backgroundColor: 'rgba(217, 119, 6, 0.2)',
                  color: '#FBBF24',
                  border: '1.5px solid #D97706',
                }}
              >
                Group 1, 2 & VAO
              </span>
            </div>
            <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#94A3B8' }}>
              {isTamil
                ? 'ஆட்சியர் முதல் VAO வரை படிநிலைகள், கிராமக் கணக்குகள் 1-24, பசலி ஆண்டு, ஜமாபந்தி & RSO அரசாணைகள்'
                : 'Collector to VAO Hierarchy, Village Accounts 1–24, Fasli Year, Jamabandi & Board Standing Orders'}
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
            { id: 'hierarchy', labelEn: 'Revenue Hierarchy', labelTa: 'வருவாய் நிர்வாகப் படிநிலை', icon: '🏛️' },
            { id: 'accounts', labelEn: 'Village Accounts (1-24)', labelTa: 'கிராமக் கணக்குகள் (1-24)', icon: '📑' },
            { id: 'bso', labelEn: 'BSO / Land Orders', labelTa: 'நில ஆணை & ஜமாபந்தி', icon: '⚖️' },
            { id: 'quiz', labelEn: 'VAO Exam Quiz', labelTa: 'VAO மாதிரி வினாடிவினா', icon: '🎯' },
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
                backgroundColor: activeTab === tab.id ? '#D97706' : '#1E293B',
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
              placeholder={isTamil ? 'கணக்கு எண், அதிகாரி அல்லது ஆணை தேடுங்கள்...' : 'Search cadre, account or RSO...'}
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
        {activeTab === 'hierarchy' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '16px',
            }}
          >
            {/* Left Cadres List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase' }}>
                {isTamil ? 'வருவாய்த்துறை அதிகாரப் படிநிலைகள் (மேல் இருந்து கீழ் வரை)' : 'Revenue Administrative Ranks (Top to Ground)'}
              </div>

              {TN_REVENUE_HIERARCHY.map((cadre) => {
                const isSelected = cadre.id === activeCadre.id;
                return (
                  <div
                    key={cadre.id}
                    onClick={() => {
                      arcadeAudio.play('click');
                      arcadeAudio.haptic('light');
                      setSelectedCadreId(cadre.id);
                    }}
                    style={{
                      padding: '12px 14px',
                      backgroundColor: isSelected ? '#1E293B' : '#151C33',
                      border: isSelected ? '2.5px solid #D97706' : '2px solid #1E293B',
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
                          backgroundColor: '#D97706',
                          color: '#FFFFFF',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          border: '1px solid #000',
                        }}
                      >
                        Rank {cadre.rankOrder}
                      </span>
                      <span style={{ fontSize: '11px', color: '#94A3B8' }}>{cadre.jurisdictionEn.split('(')[0]}</span>
                    </div>

                    <h4 style={{ margin: '0 0 2px 0', fontSize: '14px', fontWeight: 800, color: '#F8FAFC' }}>
                      {isTamil ? cadre.cadreTa : cadre.cadreEn}
                    </h4>
                  </div>
                );
              })}
            </div>

            {/* Right Cadre Detail Dossier */}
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
                      backgroundColor: '#D97706',
                      color: '#FFFFFF',
                      border: '1.5px solid #000',
                      boxShadow: '2px 2px 0px #000',
                    }}
                  >
                    Rank {activeCadre.rankOrder} • Statutory Executive Authority
                  </span>
                  <h3 style={{ margin: '8px 0 2px 0', fontSize: '18px', fontWeight: 900, color: '#F8FAFC' }}>
                    {isTamil ? activeCadre.cadreTa : activeCadre.cadreEn}
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FBBF24', fontWeight: 700 }}>
                    {isTamil ? `அதிகார எல்லை: ${activeCadre.jurisdictionTa}` : `Jurisdiction: ${activeCadre.jurisdictionEn}`}
                  </div>
                </div>

                <button
                  onClick={() => handleCopyHierarchy(activeCadre)}
                  style={{
                    minHeight: '44px',
                    padding: '8px 14px',
                    backgroundColor: copiedItem === activeCadre.id ? '#10B981' : '#1E293B',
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
                  {copiedItem === activeCadre.id ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedItem === activeCadre.id ? (isTamil ? 'நகலெடுக்கப்பட்டது!' : 'Copied!') : (isTamil ? 'அதிகாரக் குறிப்பு நகல்' : 'Copy Cadre Blueprint')}</span>
                </button>
              </div>

              {/* Recruitment Method */}
              <div
                style={{
                  padding: '10px 14px',
                  backgroundColor: '#0F172A',
                  border: '1.5px solid #1E293B',
                  borderRadius: '8px',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>
                  {isTamil ? 'தேர்வு முறை & நியமனப் பாதை' : 'Recruitment Path & Cadre Entry'}
                </div>
                <div style={{ fontSize: '12px', color: '#E2E8F0', marginTop: '2px', fontWeight: 600 }}>
                  {isTamil ? activeCadre.recruitmentMethodTa : activeCadre.recruitmentMethodEn}
                </div>
              </div>

              {/* Statutory Powers */}
              <div>
                <h4 style={{ margin: '0 0 6px 0', fontSize: '13px', fontWeight: 800, color: '#F8FAFC', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Scale size={15} color="#D97706" />
                  {isTamil ? 'சட்டப்பூர்வ நடுவர் அதிகாரங்கள் (Statutory Powers):' : 'Statutory & Magisterial Powers:'}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {activeCadre.statutoryPowers.map((pow, pIdx) => (
                    <div
                      key={pIdx}
                      style={{
                        padding: '8px 12px',
                        backgroundColor: 'rgba(217, 119, 6, 0.08)',
                        border: '1px solid rgba(217, 119, 6, 0.25)',
                        borderRadius: '6px',
                        fontSize: '12px',
                        color: '#CBD5E1',
                        lineHeight: '1.4',
                      }}
                    >
                      <span style={{ color: '#FBBF24', fontWeight: 800 }}>• </span>
                      <span>{isTamil ? pow.ta : pow.en}</span>
                    </div>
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
                  <span>{isTamil ? 'TNPSC முக்கிய தேர்வுக் குறிப்பு' : 'TNPSC Core Exam Trap Note'}</span>
                </div>
                <div style={{ fontSize: '12px', lineHeight: '1.4' }}>{activeCadre.examImportanceNote}</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'accounts' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              style={{
                padding: '14px',
                backgroundColor: 'rgba(217, 119, 6, 0.1)',
                border: '2px solid #D97706',
                borderRadius: '10px',
              }}
            >
              <h3 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#FBBF24', fontWeight: 800 }}>
                {isTamil ? 'கிராமக் கணக்குகள் 1 முதல் 24 வரை (Village Accounts)' : 'Village Accounts 1 through 24 Matrix'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? 'கிராம நிர்வாக அலுவலர் (VAO) பராமரிக்கும் சட்டப்பூர்வ நில கணக்குகள். அடங்கல், சிட்டா, அ-பதிவேடு மற்றும் புள்ளிவிவரங்கள்.'
                  : 'Statutory registers maintained by Village Administrative Officers, audited annually during Jamabandi.'}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '12px' }}>
              {filteredAccounts.map((acc, aIdx) => (
                <div
                  key={aIdx}
                  style={{
                    padding: '14px',
                    backgroundColor: '#151C33',
                    border: '2px solid #1E293B',
                    borderRadius: '10px',
                    boxShadow: '3px 3px 0px #000',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 900,
                        backgroundColor: '#0F172A',
                        color: '#FBBF24',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        border: '1.5px solid #D97706',
                      }}
                    >
                      {acc.accountNo}
                    </span>
                    <span style={{ fontSize: '11px', color: '#94A3B8' }}>{acc.frequencyEn}</span>
                  </div>

                  <h4 style={{ margin: '0 0 6px 0', fontSize: '14px', fontWeight: 800, color: '#F8FAFC' }}>
                    {isTamil ? acc.nameTa : acc.nameEn}
                  </h4>

                  <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#CBD5E1', lineHeight: '1.4' }}>
                    {isTamil ? acc.purposeTa : acc.purposeEn}
                  </p>

                  <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 700 }}>
                    {isTamil ? 'பராமரிப்பு பொறுப்பு: ' : 'Maintenance Authority: '}
                    <span style={{ color: '#38BDF8' }}>{acc.maintenanceAuthority}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bso' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              style={{
                padding: '14px',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                border: '2px solid #3B82F6',
                borderRadius: '10px',
              }}
            >
              <h3 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#60A5FA', fontWeight: 800 }}>
                {isTamil ? 'வருவாய் வாரிய நிலையான ஆணைகள் (BSO) & ஜமாபந்தி' : 'Board Standing Orders (BSO) & Jamabandi Regulations'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? 'அரசு நில ஆக்கிரமிப்பு சட்டம் 1905, தர்காஸ்து நில தாரைவார்த்தல் மற்றும் பசலி ஆண்டு ஜமாபந்தி கணக்குத் தணிக்கை.'
                  : 'Key Board Standing Orders governing land assignment, encroachment removal under Act III of 1905, and annual Jamabandi.'}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
              {filteredBso.map((bso, bIdx) => (
                <div
                  key={bIdx}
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
                        backgroundColor: '#D97706',
                        color: '#FFFFFF',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        border: '1.5px solid #000',
                      }}
                    >
                      {bso.bsoNumber}
                    </span>
                    <span style={{ fontSize: '11px', color: '#94A3B8' }}>{bso.statutoryActReference}</span>
                  </div>

                  <h4 style={{ margin: '0 0 6px 0', fontSize: '14px', fontWeight: 800, color: '#F8FAFC' }}>
                    {isTamil ? bso.subjectTa : bso.subjectEn}
                  </h4>

                  <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#CBD5E1', lineHeight: '1.4' }}>
                    {isTamil ? bso.summaryTa : bso.summaryEn}
                  </p>

                  <div
                    style={{
                      padding: '10px',
                      backgroundColor: '#0F172A',
                      borderLeft: '3px solid #F59E0B',
                      borderRadius: '4px',
                      fontSize: '11px',
                      color: '#FBBF24',
                    }}
                  >
                    <strong>{isTamil ? 'தேர்வுப் பொறி: ' : 'TNPSC Trap Tip: '}</strong>
                    {bso.tnpscTrapTip}
                  </div>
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
                backgroundColor: 'rgba(217, 119, 6, 0.1)',
                border: '2px solid #D97706',
                borderRadius: '10px',
              }}
            >
              <h3 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#FBBF24', fontWeight: 800 }}>
                {isTamil ? '🎯 TNPSC VAO & குரூப் 2 வருவாய்த்துறை மாதிரி வினாடிவினா' : '🎯 TNPSC VAO & Group 2 Revenue Administration Quiz'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#CBD5E1' }}>
                {isTamil
                  ? 'வருவாய் நிர்வாகப் படிநிலை, கிராமக் கணக்குகள் மற்றும் பசலி ஆண்டு தொடர்பான தேர்வு வினாக்கள்.'
                  : 'Official statutory questions testing administrative hierarchies, land accounts, and revenue legalities.'}
              </p>
            </div>

            {REVENUE_QUIZ_QUESTIONS.map((q, idx) => {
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
                        color: '#FBBF24',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        border: '1px solid #334155',
                      }}
                    >
                      Q{idx + 1} • Revenue Administration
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
                        {isTamil ? 'சட்டப்பூர்வ விளக்கக் குறிப்பு:' : 'Statutory Explanation & Act Reference:'}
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
export default TnRevenueAdminModal;
