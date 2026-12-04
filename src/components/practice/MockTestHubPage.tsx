import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { SAMPLE_MOCK_TESTS } from '../../data/questionBank';
import { MockTest } from '../../types';
import {
  Search,
  Timer,
  Award,
  Users,
  CheckCircle2,
  Share2,
  Star,
  Heart,
  Sparkles,
  Flame,
  ArrowRight,
  BookOpen,
  HelpCircle,
  FileText,
  Compass,
  Zap,
  Globe,
  SlidersHorizontal,
  X,
  ExternalLink,
} from 'lucide-react';
import { SocialScorecardModal } from './SocialScorecardModal';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

export const MockTestHubPage: React.FC = () => {
  const {
    uiLanguage,
    setScreen,
    goBack,
    startMockTest,
    startPracticeSession,
    lastMockResult,
    streakDays,
    xpPoints,
  } = useApp();

  const isTamil = uiLanguage === 'ta';

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCadre, setSelectedCadre] = useState<string>('ALL');

  // Interactive Modals
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);
  const [isScorecardOpen, setIsScorecardOpen] = useState(false);
  const [userRating, setUserRating] = useState<number>(5);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [activeLeaderboardTest, setActiveLeaderboardTest] = useState<MockTest | null>(null);
  const [shareToast, setShareToast] = useState<string | null>(null);

  // 5 Foundation Pillars from AspirantSync
  const questionBankPillars = [
    {
      id: 'pillar_samacheer',
      titleEn: 'Samacheer Book (TNSCERT) Foundation Tests',
      titleTa: 'சமச்சீர் கல்வி புத்தக தேர்வுகள்',
      subEn: 'Tamil, Science, Geography, History, Civics & more (6th - 10th std)',
      subTa: 'தமிழ், அறிவியல், புவியியல், வரலாறு, குடிமையியல் மற்றும் கணிதம்',
      questionCount: '4,982',
      icon: '📖',
      cadre: 'SAMACHEER',
      accent: '#3B82F6',
    },
    {
      id: 'pillar_tamil',
      titleEn: 'பொதுத்தமிழ் (General Tamil)',
      titleTa: 'பொதுத்தமிழ் வினா வங்கி',
      subEn: 'இலக்கணம், சொல்லகராதி, இலக்கியம், தமிழ் அறிஞர்களும் தமிழ்த்தொண்டும்',
      subTa: 'பகுதி அ, ஆ, இ முழுமையான தேர்வாணையப் பாடத்திட்டம்',
      questionCount: '10,309',
      icon: '📚',
      cadre: 'GENERAL_TAMIL',
      accent: '#10B981',
    },
    {
      id: 'pillar_gs',
      titleEn: 'General Studies (GS Foundation)',
      titleTa: 'பொது அறிவு (GS வினா வங்கி)',
      subEn: 'History, geography, polity, economy, science, INM & current affairs',
      subTa: 'வரலாறு, புவியியல், இந்திய ஆட்சியியல், பொருளாதாரம் & தமிழ்நாடு மரபு',
      questionCount: '11,133',
      icon: '🌍',
      cadre: 'GENERAL_STUDIES',
      accent: '#D6A84F',
    },
    {
      id: 'pillar_pyq',
      titleEn: 'Previous Year Questions (PYQ Archive)',
      titleTa: 'முந்தைய ஆண்டு வினாக்கள் (PYQ)',
      subEn: 'TNPSC Group 1, 2, 4 authentic previous papers with verified answer keys',
      subTa: 'அதிகாரப்பூர்வ TNPSC முந்தைய தேர்வுத் தாள்கள் மற்றும் விளக்கங்கள்',
      questionCount: '5,375',
      icon: '📋',
      cadre: 'PYQ',
      accent: '#EC4899',
    },
    {
      id: 'pillar_english',
      titleEn: 'General English',
      titleTa: 'பொது ஆங்கிலம்',
      subEn: 'Grammar, vocabulary, comprehension, poetic devices & literary analysis',
      subTa: 'இலக்கணம், சொல்வளம், கவிதை அணிகள் மற்றும் இலக்கியப் பகுப்பாய்வு',
      questionCount: '4,276',
      icon: '🔤',
      cadre: 'GENERAL_ENGLISH',
      accent: '#8B5CF6',
    },
  ];

  // Cadre filter chips
  const cadreFilters = [
    { id: 'ALL', labelEn: 'All Tests (11)', labelTa: 'அனைத்து தேர்வுகள் (11)' },
    { id: 'GROUP_4', labelEn: 'Group 4', labelTa: 'குரூப் 4' },
    { id: 'GROUP_2', labelEn: 'Group 2 / 2A', labelTa: 'குரூப் 2' },
    { id: 'GROUP_1', labelEn: 'Group 1', labelTa: 'குரூப் 1' },
    { id: 'TNUSRB', labelEn: 'TNUSRB (SI / PC)', labelTa: 'TNUSRB (SI / PC)' },
    { id: 'SAMACHEER', labelEn: 'Samacheer Books', labelTa: 'சமச்சீர் புத்தகங்கள்' },
    { id: 'GENERAL_TAMIL', labelEn: 'General Tamil', labelTa: 'பொதுத்தமிழ்' },
    { id: 'GENERAL_ENGLISH', labelEn: 'General English', labelTa: 'பொது ஆங்கிலம்' },
  ];

  // Filter tests dynamically
  const filteredTests = useMemo(() => {
    return SAMPLE_MOCK_TESTS.filter((test) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        test.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        test.titleTa.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (test.descriptionEn && test.descriptionEn.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCadre =
        selectedCadre === 'ALL' ||
        test.examCadre === selectedCadre ||
        (selectedCadre === 'GENERAL_TAMIL' && test.titleEn.toLowerCase().includes('tamil')) ||
        (selectedCadre === 'GENERAL_ENGLISH' && test.titleEn.toLowerCase().includes('english'));

      return matchesSearch && matchesCadre;
    });
  }, [searchQuery, selectedCadre]);

  // Social share triggers
  const handleShare = (test: MockTest, platform: 'whatsapp' | 'telegram' | 'copy') => {
    const shareUrl = `https://aspire1.app/mock-test?id=${test.id}`;
    const shareMessage = isTamil
      ? `🎯 நான் Aspire1 மாதிரித் தேர்வு மையத்தில் "${test.titleTa}" தேர்வை பயிற்சி செய்கிறேன்! நீங்களும் முயற்சிக்கவும்:\n${shareUrl}`
      : `🎯 Practice the authentic "${test.titleEn}" TNPSC Mock Test on Aspire1 Test Hub with instant bilingual solutions:\n${shareUrl}`;

    if (platform === 'whatsapp') {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage)}`, '_blank');
    } else if (platform === 'telegram') {
      window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(test.titleEn)}`, '_blank');
    } else {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareMessage);
      }
      setShareToast(isTamil ? 'இணைப்பு நகலெடுக்கப்பட்டது!' : 'Test link copied to clipboard!');
      setTimeout(() => setShareToast(null), 3000);
    }
  };

  const handleStartPillarDrill = (pillar: typeof questionBankPillars[0]) => {
    if (pillar.cadre === 'PYQ') {
      setScreen('pyq-archive');
    } else if (pillar.cadre === 'SAMACHEER') {
      startMockTest('mock-samacheer-foundations');
    } else if (pillar.cadre === 'GENERAL_TAMIL') {
      startMockTest('mock-g4-tamil-2024');
    } else if (pillar.cadre === 'GENERAL_ENGLISH') {
      startMockTest('mock-g4-english-2024');
    } else {
      startMockTest('mock-g4-gs-2024');
    }
  };

  return (
    <div
      style={{
        padding: '20px 16px 110px 16px',
        maxWidth: '1080px',
        margin: '0 auto',
        minHeight: '100vh',
        color: 'var(--text-primary)',
      }}
    >
      {/* Toast Notification */}
      {shareToast && (
        <div
          style={{
            position: 'fixed',
            bottom: '88px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#16A34A',
            color: '#FFFFFF',
            padding: '10px 20px',
            borderRadius: '9999px',
            fontWeight: 700,
            fontSize: '13px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            zIndex: 999,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <CheckCircle2 size={16} />
          <span>{shareToast}</span>
        </div>
      )}

      {/* TOP ARENA SWITCHER (Practice Drills <-> Mock Test Hub) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <button
          onClick={() => {
            arcadeAudio.play('pop');
            setScreen('practice');
          }}
          className="btn-3d-dark"
          style={{
            padding: '8px 16px',
            fontSize: '12px',
            borderRadius: '10px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span>←</span>
          <span>{isTamil ? 'பயிற்சிக்குத் திரும்பு' : 'Back to Practice'}</span>
        </button>

        <div
          style={{
            display: 'inline-flex',
            background: 'rgba(26, 26, 34, 0.85)',
            padding: '4px',
            borderRadius: '14px',
            border: '1px solid rgba(214, 168, 79, 0.25)',
            gap: '6px',
          }}
        >
          <button
            onClick={() => {
              arcadeAudio.play('pop');
              setScreen('practice');
            }}
            className="btn-3d-dark"
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              fontSize: '11px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>⚡</span>
            <span>{isTamil ? 'தினசரி பயிற்சி' : 'Daily Drills'}</span>
          </button>
          <button
            className="btn-3d-gold"
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              fontSize: '11px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>👑</span>
            <span>{isTamil ? 'மாதிரித் தேர்வு மையம்' : 'Mock Test Hub'}</span>
          </button>
        </div>
      </div>

      {/* HEADER SECTION (AspirantSync Benchmark with Luxury Polish) */}
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: 'rgba(214, 168, 79, 0.12)',
            border: '1px solid rgba(214, 168, 79, 0.35)',
            borderRadius: '9999px',
            padding: '4px 14px',
            marginBottom: '12px',
          }}
        >
          <Sparkles size={13} color="var(--accent-gold, #D6A84F)" />
          <span
            className="font-label"
            style={{
              fontSize: '10px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--accent-gold, #D6A84F)',
            }}
          >
            {isTamil ? 'அதிகாரப்பூர்வ TNPSC மாதிரித் தேர்வு தளம்' : 'TNPSC FULL SIMULATION SUITE'}
          </span>
        </div>

        <h1
          className="font-headline"
          style={{
            fontSize: 'clamp(28px, 4vw, 38px)',
            fontWeight: 800,
            margin: '0 0 10px 0',
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
          }}
        >
          {isTamil ? 'மாதிரித் தேர்வு மையம் 👑' : 'Mock Test Hub 👑'}
        </h1>

        <p
          style={{
            fontSize: '14px',
            color: 'var(--text-secondary)',
            maxWidth: '680px',
            margin: '0 auto 20px',
            lineHeight: 1.6,
          }}
        >
          {isTamil
            ? 'TNPSC குரூப் 1, 2, 4 மற்றும் குடிமைப் பணிகளுக்கான விரிவான இருமொழி வினா வங்கிகளுடன் கூடிய மாதிரித் தேர்வுகள்.'
            : 'Practice with comprehensive bilingual question banks for TNPSC and other civil service exams with instant explanations and leaderboards.'}
        </p>

        {/* Quick Action Badges */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => {
              arcadeAudio.play('pop');
              setIsRateModalOpen(true);
            }}
            className="btn-3d-dark"
            style={{
              padding: '6px 14px',
              fontSize: '11px',
              borderRadius: '9999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>⭐</span>
            <span>{isTamil ? 'எங்களை மதிப்பிடுக' : 'Rate Us'}</span>
          </button>
          <div
            className="btn-3d-dark"
            style={{
              padding: '6px 14px',
              fontSize: '11px',
              borderRadius: '9999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: '#4ADE80',
              cursor: 'default',
            }}
          >
            <span>🎯</span>
            <span className="font-mono">{SAMPLE_MOCK_TESTS.length}</span>
            <span>{isTamil ? 'முழுத் தேர்வுகள் தயார்' : 'Simulations Ready'}</span>
          </div>
        </div>
      </div>

      {/* TNPSC 2026 EXAM COUNTDOWN & STREAK BOOSTER RIBBON */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '14px',
          marginBottom: '22px',
        }}
      >
        {/* Countdown card */}
        <div
          className="codedex-card"
          style={{
            backgroundColor: 'var(--codedex-surface, #0E1424)',
            border: '2.5px solid #000000',
            borderLeft: '6px solid #FFC759',
            borderRadius: '18px',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            boxShadow: '5px 5px 0px #000000',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
            <span style={{ fontSize: '26px', flexShrink: 0 }}>⏳</span>
            <div style={{ minWidth: 0 }}>
              <div className="font-label" style={{ fontSize: '10px', fontWeight: 900, color: '#FFC759', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {isTamil ? 'TNPSC குரூப் 4 தேர்வு: 10 ஜனவரி 2027' : 'TNPSC Group 4 Target • 10 Jan 2027'}
              </div>
              <div className="font-headline" style={{ fontSize: '18px', fontWeight: 900, color: '#FFFFFF', marginTop: '2px' }}>
                <span className="font-mono">{Math.max(0, Math.ceil((new Date('2027-01-10T09:30:00+05:30').getTime() - Date.now()) / 86_400_000))}</span> {isTamil ? 'நாட்கள் மட்டுமே மீதம்' : 'Days Remaining'}
              </div>
            </div>
          </div>
          <span
            className="codedex-pill font-mono"
            style={{
              fontSize: '10px',
              fontWeight: 900,
              color: '#000000',
              backgroundColor: '#A3E635',
              border: '2px solid #000000',
              padding: '4px 10px',
              flexShrink: 0,
            }}
          >
            ● Live Clock
          </span>
        </div>

        {/* Streak & XP card with Scorecard trigger */}
        <div
          className="codedex-card"
          style={{
            backgroundColor: 'var(--codedex-surface, #0E1424)',
            border: '2.5px solid #000000',
            borderLeft: '6px solid #FB923C',
            borderRadius: '18px',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            boxShadow: '5px 5px 0px #000000',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
            <span style={{ fontSize: '26px', flexShrink: 0 }}>🔥</span>
            <div style={{ minWidth: 0 }}>
              <div className="font-label" style={{ fontSize: '10px', fontWeight: 900, color: '#FB923C', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <span className="font-mono">{streakDays}</span>-Day Mock Streak Active
              </div>
              <div className="font-mono" style={{ fontSize: '13px', fontWeight: 800, color: '#FFFFFF', marginTop: '2px' }}>
                ⚡ 2.5x XP Boost + Daily Mock Badge
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              arcadeAudio.play('pop');
              setIsScorecardOpen(true);
            }}
            aria-label="View State Scorecard"
            className="btn-3d-gold"
            style={{
              padding: '6px 14px',
              borderRadius: '10px',
              fontSize: '11px',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            🏆 Scorecard
          </button>
        </div>
      </div>

      {/* 5 FOUNDATIONAL QUESTION BANK PILLARS (AspirantSync Exact Feature) */}
      <div style={{ marginBottom: '38px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div>
            <h2 className="font-headline" style={{ fontSize: '19px', fontWeight: 800, margin: '0 0 2px 0', color: 'var(--text-primary)' }}>
              {isTamil ? 'பாட வாரியான வினா வங்கிகள்' : 'Foundation Question Banks'}
            </h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>
              {isTamil ? '35,000+ சரிபார்க்கப்பட்ட வினாக்களுடன் கூடிய முழுத் தொகுப்பு' : 'Over 35,000+ topic-indexed questions'}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {questionBankPillars.map((pillar) => (
            <div
              key={pillar.id}
              role="button"
              tabIndex={0}
              onClick={() => {
                arcadeAudio.play('buttonPress');
                arcadeAudio.haptic('light');
                handleStartPillarDrill(pillar);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  arcadeAudio.play('buttonPress');
                  handleStartPillarDrill(pillar);
                }
              }}
              className="codedex-card"
              style={{
                backgroundColor: 'var(--codedex-surface, #0E1424)',
                border: '2.5px solid #000000',
                borderLeft: `6px solid ${pillar.accent}`,
                borderRadius: '18px',
                padding: '16px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
                boxShadow: '4px 4px 0px #000000',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: 0 }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    backgroundColor: '#151C33',
                    border: '2px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '22px',
                    flexShrink: 0,
                  }}
                >
                  {pillar.icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <h3
                    className="font-headline"
                    style={{
                      fontSize: '15px',
                      fontWeight: 900,
                      color: '#F8FAFC',
                      margin: '0 0 4px 0',
                    }}
                  >
                    {isTamil ? pillar.titleTa : pillar.titleEn}
                  </h3>
                  <p
                    style={{
                      fontSize: '12px',
                      color: '#CBD5E1',
                      margin: 0,
                      lineHeight: 1.4,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {isTamil ? pillar.subTa : pillar.subEn}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0, marginLeft: '12px' }}>
                <span
                  className="codedex-pill font-mono"
                  style={{
                    fontSize: '12px',
                    fontWeight: 900,
                    color: pillar.accent,
                    backgroundColor: '#151C33',
                    border: '2px solid #000000',
                    padding: '4px 12px',
                  }}
                >
                  {pillar.questionCount}
                </span>
                <span style={{ fontSize: '18px', fontWeight: 900, color: '#94A3B8' }}>›</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FREE MOCK TESTS SECTION (AspirantSync Exact Suite) */}
      <div style={{ marginBottom: '38px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '22px' }}>🎯</span>
            <h2 className="font-headline" style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              {isTamil ? 'இலவச மாதிரித் தேர்வுகள்' : 'Free Mock Tests'}
            </h2>
            <span
              className="font-mono"
              style={{
                fontSize: '10px',
                fontWeight: 800,
                backgroundColor: 'rgba(163, 230, 53, 0.15)',
                color: '#A3E635',
                border: '1px solid rgba(163, 230, 53, 0.35)',
                padding: '3px 8px',
                borderRadius: '9999px',
              }}
            >
              Forever Free
            </span>
          </div>

          <span className="font-mono" style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600 }}>
            {filteredTests.length} {isTamil ? 'தேர்வுகள் கிடைக்கின்றன' : 'Available Tests'}
          </span>
        </div>

        {/* Search & Filter Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
          {/* Search Box */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              placeholder={isTamil ? 'தேர்வு அல்லது பாடம் மூலம் தேடுக...' : 'Search mock tests by cadre, year or subject...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                height: '46px',
                paddingLeft: '44px',
                paddingRight: '16px',
                borderRadius: '12px',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '14px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Cadre Filter Chips */}
          <div
            style={{
              display: 'flex',
              gap: '8px',
              overflowX: 'auto',
              paddingBottom: '4px',
              scrollbarWidth: 'none',
            }}
          >
            {cadreFilters.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  arcadeAudio.play('pop');
                  setSelectedCadre(tab.id);
                }}
                className={selectedCadre === tab.id ? "btn-3d-gold" : "btn-3d-dark"}
                style={{
                  padding: '7px 14px',
                  borderRadius: '9999px',
                  fontSize: '11px',
                  whiteSpace: 'nowrap',
                }}
              >
                {isTamil ? tab.labelTa : tab.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Mock Test Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '16px',
          }}
        >
          {filteredTests.map((test) => (
            <div
              key={test.id}
              className="codedex-card"
              style={{
                backgroundColor: 'var(--codedex-surface, #0E1424)',
                border: '2.5px solid #000000',
                borderRadius: '18px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '5px 5px 0px #000000',
                position: 'relative',
                color: '#F8FAFC',
              }}
            >
              <div>
                {/* Top Badge Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span
                    className="codedex-pill font-mono"
                    style={{
                      fontSize: '10px',
                      fontWeight: 900,
                      backgroundColor: '#A3E635',
                      color: '#000000',
                      border: '2px solid #000000',
                      padding: '2px 8px',
                      letterSpacing: '0.04em',
                    }}
                  >
                    FREE
                  </span>
                  <span className="font-mono" style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800 }}>
                    {test.year || '2024'}
                  </span>
                </div>

                {/* Test Title */}
                <h3
                  className="font-headline"
                  style={{
                    fontSize: '16px',
                    fontWeight: 900,
                    color: '#F8FAFC',
                    margin: '0 0 8px 0',
                    lineHeight: 1.35,
                  }}
                >
                  {isTamil ? test.titleTa : test.titleEn}
                </h3>

                {/* Specs Row */}
                <div
                  className="font-mono"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontSize: '11px',
                    color: '#CBD5E1',
                    marginBottom: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span>📝 {test.totalQuestions} Questions</span>
                  <span>⏱️ {test.durationMinutes}m</span>
                </div>

                {/* User & Attempt Count */}
                <div
                  className="font-mono"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '11px',
                    color: '#94A3B8',
                    marginBottom: '14px',
                  }}
                >
                  <Users size={12} />
                  <span>
                    {test.usersCount || 45} users • {test.attemptsCount || 60} attempts
                  </span>
                </div>

                {/* Test Description */}
                <p
                  style={{
                    fontSize: '12px',
                    color: '#CBD5E1',
                    margin: '0 0 16px 0',
                    lineHeight: 1.45,
                  }}
                >
                  {isTamil ? test.descriptionTa : test.descriptionEn}
                </p>
              </div>

              <div>
                {/* Start Test CTA Button */}
                <button
                  onClick={() => {
                    arcadeAudio.play('buttonPress');
                    arcadeAudio.haptic('medium');
                    startMockTest(test.id);
                  }}
                  className="btn-3d-volt"
                  style={{
                    width: '100%',
                    height: '44px',
                    borderRadius: '12px',
                    fontSize: '13px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    marginBottom: '12px',
                  }}
                >
                  <span>{isTamil ? 'தேர்வைத் தொடங்கு' : 'Start Test'}</span>
                  <span>→</span>
                </button>

                {/* Hall of Fame & Social Share Bottom Bar */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '10px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  {/* Top Ranker Highlight */}
                  <div
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setActiveLeaderboardTest(test);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '11px',
                      color: 'var(--accent-gold, #D6A84F)',
                      cursor: 'pointer',
                      fontWeight: 700,
                    }}
                    title="View Leaderboard"
                  >
                    <span>🏆 Top:</span>
                    <span style={{ textDecoration: 'underline' }}>{test.topRankerName || 'Jayasri S.'}</span>
                    <span className="font-mono" style={{ opacity: 0.8 }}>({test.topRankerScore || '86/97'})</span>
                  </div>

                  {/* Share Icons */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => {
                        arcadeAudio.play('pop');
                        handleShare(test, 'whatsapp');
                      }}
                      aria-label="Share on WhatsApp"
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '14px',
                        padding: '2px',
                      }}
                      title="Share to WhatsApp"
                    >
                      💬
                    </button>
                    <button
                      onClick={() => {
                        arcadeAudio.play('pop');
                        handleShare(test, 'telegram');
                      }}
                      aria-label="Share on Telegram"
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '14px',
                        padding: '2px',
                      }}
                      title="Share to Telegram"
                    >
                      ✈️
                    </button>
                    <button
                      onClick={() => {
                        arcadeAudio.play('pop');
                        handleShare(test, 'copy');
                      }}
                      aria-label="Copy test link"
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '14px',
                        padding: '2px',
                      }}
                      title="Copy Link"
                    >
                      🔗
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HALL OF FAME / LEADERBOARD MODAL */}
      {activeLeaderboardTest && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(6, 10, 20, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--codedex-surface, #0E1424)',
              border: '3px solid #000000',
              borderRadius: '22px',
              padding: '24px',
              maxWidth: '460px',
              width: '100%',
              boxShadow: '8px 8px 0px #000000',
              color: '#F8FAFC',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '24px' }}>🏆</span>
                <div>
                  <h3 className="font-headline" style={{ fontSize: '17px', fontWeight: 900, margin: 0, color: '#F8FAFC' }}>
                    {isTamil ? 'சிறந்த தேர்வர்கள் பட்டியல்' : 'Hall of Fame Leaderboard'}
                  </h3>
                  <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 700 }}>
                    {activeLeaderboardTest.titleEn}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  arcadeAudio.play('pop');
                  setActiveLeaderboardTest(null);
                }}
                className="btn-3d-dark"
                style={{
                  padding: '4px 8px',
                  borderRadius: '8px',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
              {[
                { rank: 1, name: activeLeaderboardTest.topRankerName || 'mr veerasamy', score: activeLeaderboardTest.topRankerScore || '86/97', time: '64 mins', state: 'Tamil Nadu' },
                { rank: 2, name: 'S. Karthi', score: '82/97', time: '71 mins', state: 'Madurai' },
                { rank: 3, name: 'Priya Raman', score: '79/97', time: '75 mins', state: 'Chennai' },
                { rank: 4, name: 'Aravind M', score: '75/97', time: '78 mins', state: 'Coimbatore' },
                { rank: 5, name: 'Divya Bharathi', score: '72/97', time: '82 mins', state: 'Trichy' },
              ].map((row) => (
                <div
                  key={row.rank}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: row.rank === 1 ? '#151C33' : '#0B101E',
                    border: row.rank === 1 ? '2px solid #FFC759' : '2px solid #000000',
                    padding: '10px 14px',
                    borderRadius: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      className="font-mono"
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        backgroundColor: row.rank === 1 ? '#FFC759' : '#151C33',
                        border: '2px solid #000000',
                        color: row.rank === 1 ? '#000000' : '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '11px',
                        fontWeight: 900,
                      }}
                    >
                      {row.rank}
                    </span>
                    <div>
                      <div className="font-headline" style={{ fontSize: '13px', fontWeight: 900, color: '#F8FAFC' }}>
                        {row.name}
                      </div>
                      <div style={{ fontSize: '10px', color: '#94A3B8' }}>
                        {row.state} • <span className="font-mono">{row.time}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="font-mono" style={{ fontSize: '13px', fontWeight: 800, color: 'var(--accent-gold, #D6A84F)' }}>
                      {row.score}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                const testId = activeLeaderboardTest.id;
                arcadeAudio.play('buttonPress');
                arcadeAudio.haptic('medium');
                setActiveLeaderboardTest(null);
                startMockTest(testId);
              }}
              className="btn-3d-gold"
              style={{
                width: '100%',
                height: '46px',
                borderRadius: '12px',
                fontSize: '13px',
              }}
            >
              {isTamil ? 'இந்த தேர்வை எடுத்து சாதிக்கவும்' : 'Take This Test & Beat Top Score'} →
            </button>
          </div>
        </div>
      )}

      {/* RATE US MODAL */}
      {isRateModalOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--codedex-surface, #0E1424)',
              border: '3px solid #000000',
              borderRadius: '20px',
              padding: '24px',
              maxWidth: '420px',
              width: '100%',
              boxShadow: '8px 8px 0px #000000',
              textAlign: 'center',
              color: '#F8FAFC',
            }}
          >
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>⭐</div>
            <h3 className="font-headline" style={{ fontSize: '19px', fontWeight: 900, margin: '0 0 6px 0', color: '#F8FAFC' }}>
              {isTamil ? 'எங்கள் செயலியை மதிப்பிடுங்கள்' : 'Rate Your Experience'}
            </h3>
            <p style={{ fontSize: '12.5px', color: '#CBD5E1', margin: '0 0 16px 0' }}>
              {isTamil
                ? 'உங்கள் கருத்துகள் தேர்வாணைய வினா வங்கிகளை மேலும் செம்மைப்படுத்த உதவும்.'
                : 'Help us improve Aspire1 test series and bilingual question banks for all aspirants.'}
            </p>

            {ratingSubmitted ? (
              <div style={{ padding: '20px 0' }}>
                <span style={{ fontSize: '32px' }}>🎉</span>
                <p style={{ fontSize: '14px', fontWeight: 800, color: '#22C55E', marginTop: '8px' }}>
                  {isTamil ? 'நன்றி! உங்கள் கருத்து பதிவு செய்யப்பட்டது.' : 'Thank you for your valuable rating!'}
                </p>
                <button
                  onClick={() => {
                    arcadeAudio.play('pop');
                    setIsRateModalOpen(false);
                    setRatingSubmitted(false);
                  }}
                  className="btn-3d-dark"
                  style={{
                    marginTop: '12px',
                    padding: '8px 20px',
                    borderRadius: '10px',
                  }}
                >
                  {isTamil ? 'முடிந்தது' : 'Done'}
                </button>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setUserRating(star);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '32px',
                        cursor: 'pointer',
                        color: star <= userRating ? '#FBBF24' : '#4B5563',
                        transition: 'transform 0.1s ease',
                      }}
                    >
                      ★
                    </button>
                  ))}
                </div>

                <button
                  onClick={(e) => {
                    arcadeAudio.play('fanfare');
                    arcadeAudio.haptic('success');
                    triggerNeonBurst({ x: e.clientX, y: e.clientY, count: 50, sound: false });
                    setRatingSubmitted(true);
                  }}
                  className="btn-3d-gold"
                  style={{
                    width: '100%',
                    height: '44px',
                    borderRadius: '12px',
                    fontSize: '13px',
                    marginBottom: '10px',
                  }}
                >
                  {isTamil ? 'மதிப்பீட்டை அனுப்புக' : 'Submit Rating'}
                </button>

                <button
                  onClick={() => {
                    arcadeAudio.play('pop');
                    setIsRateModalOpen(false);
                  }}
                  className="btn-3d-dark"
                  style={{
                    padding: '6px 14px',
                    fontSize: '11px',
                    borderRadius: '8px',
                    border: 'none',
                  }}
                >
                  {isTamil ? 'ரத்து' : 'Cancel'}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Social Scorecard Modal */}
      <SocialScorecardModal
        isOpen={isScorecardOpen}
        onClose={() => setIsScorecardOpen(false)}
      />
    </div>
  );
};
