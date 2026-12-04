import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { SUBJECT_PROGRESS_LIST } from '../../data/learningData';
import { QuickCardsModal } from './QuickCardsModal';
import { MistakesModal } from './MistakesModal';
import { PrintableRevisionSheet } from '../study/PrintableRevisionSheet';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';
import {
  Search,
  ChevronRight,
  BookOpen,
  TrendingUp,
  Landmark,
  Compass,
  Cpu,
  Leaf,
  Layers,
  Target,
  Printer,
} from 'lucide-react';

const SUBJECT_ICON_MAP: Record<string, React.ReactNode> = {
  'indian-polity': <BookOpen size={20} />,
  'indian-economy': <TrendingUp size={20} />,
  'history-culture': <Landmark size={20} />,
  'geography': <Compass size={20} />,
  'science-tech': <Cpu size={20} />,
  'environment-ecology': <Leaf size={20} />,
};

const SUBJECT_SUBTITLE_MAP: Record<string, { en: string; ta: string }> = {
  'indian-polity': { en: 'Constitution & Governance', ta: 'அரசியலமைப்பு & ஆளுகை' },
  'indian-economy': { en: 'Growth & Schemes', ta: 'பொருளாதார வளர்ச்சி & திட்டங்கள்' },
  'history-culture': { en: 'Ancient, Medieval, Modern', ta: 'பண்டைய, இடைக்கால, நவீன வரலாறு' },
  'geography': { en: 'India & Tamil Nadu', ta: 'இந்தியா & தமிழ்நாடு புவியியல்' },
  'science-tech': { en: 'Current Developments', ta: 'அறிவியல் & தொழில்நுட்ப வளர்ச்சி' },
  'environment-ecology': { en: 'Ecology & Biodiversity', ta: 'சுற்றுச்சூழல் & பல்லுயிர்' },
};

export const LearnHomePage: React.FC = () => {
  const {
    uiLanguage,
    setScreen,
    goBack,
    navigateToSubject,
    navigateToTopic,
    startLearningSession,
    quickCards,
    mistakes,
    openThirukkuralVault,
    openTnSchemes,
    openMainsStudio,
    openSamacheerMapping,
    openArchaeology,
    openCurrentAffairs,
    openInterviewBoard,
    openOfflineVault,
    openKnowledgeGraph,
    openPeerCohort,
    openTamilEligibility,
    openCutoffPredictor,
    openPyqTrendModal,
    openSpacedRepetition,
    openBoxFacts,
    openAdminTamil,
    openGoTracker,
    openBookBack,
    openEgovServices,
    openTnpscBulletin,
    openDistrictProfiles,
    openSocialJustice,
    openTnpscAnnualPlanner,
    openTnBudgetSurvey,
    openTnFreedomStruggle,
    openGeneralEnglishVault,
    openTnEcology,
    openTnStatutoryCommissions,
    openAncientEpigraphy,
    openTnScienceTech,
    openTnAgriculture,
    openTnFolkCulture,
    openTnWelfareSchemes,
    openTnRevenueAdmin,
    openInterStateWater,
    openTnIndustrialCorridors,
    openTnMineralsEnergy,
    openTnPublicHealth,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'TNPSC' | 'General Tamil' | 'Aptitude'>('TNPSC');
  const [showQuickCards, setShowQuickCards] = useState(false);
  const [showMistakes, setShowMistakes] = useState(false);
  const [showPrintableSheet, setShowPrintableSheet] = useState(false);

  const isTamilUI = uiLanguage === 'ta';

  const filteredSubjects = SUBJECT_PROGRESS_LIST.filter((sub) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      sub.nameEn.toLowerCase().includes(q) ||
      sub.nameTa.includes(q) ||
      sub.category.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className="page-enter-motion matiks-grid-bg"
      style={{
        minHeight: '100dvh',
        color: 'var(--text-primary)',
        padding: '20px 20px calc(90px + env(safe-area-inset-bottom, 0px))',
        maxWidth: '720px',
        margin: '0 auto',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Header with Athletic Typography */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <span
            className="codedex-pill font-headline"
            style={{
              fontSize: '11px',
              fontWeight: 900,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#000000',
              background: '#FFC759',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              padding: '3px 10px',
            }}
          >
            {isTamilUI ? 'கற்றல் மையம்' : 'CURRICULUM SUITE'}
          </span>
        </div>
        <h1
          className="font-headline"
          style={{
            fontSize: '28px',
            fontWeight: 900,
            letterSpacing: '-0.02em',
            margin: '6px 0 4px',
            color: 'var(--text-primary)',
          }}
        >
          {isTamilUI ? 'கற்க' : 'Learn'}
        </h1>
        <p
          style={{
            fontSize: '14px',
            color: 'var(--text-secondary)',
            margin: 0,
            lineHeight: 1.5,
          }}
        >
          {isTamilUI ? 'கருத்துக்களைக் கட்டமைத்து வலுப்படுத்துங்கள்.' : 'Build concepts. Strengthen your base.'}
        </p>
      </div>

      {/* Search Input with Codédex Neo-Brutalist Styling */}
      <div style={{ position: 'relative', marginBottom: '18px' }}>
        <div
          style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            alignItems: 'center',
            color: '#FFC759',
            pointerEvents: 'none',
          }}
        >
          <Search size={18} />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={isTamilUI ? 'பாடங்கள், தலைப்புகளைத் தேடுங்கள்...' : 'Search topics, subjects...'}
          style={{
            width: '100%',
            height: '48px',
            borderRadius: '14px',
            background: 'var(--codedex-surface, #0E1424)',
            border: '2.5px solid #000000',
            boxShadow: '4px 4px 0px #000000',
            padding: '0 72px 0 46px',
            fontSize: '14px',
            fontWeight: 700,
            color: '#F8FAFC',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
        {searchQuery && (
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setSearchQuery('');
            }}
            className="codedex-btn codedex-btn-dark"
            style={{
              position: 'absolute',
              right: '8px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '11px',
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: '8px',
            }}
          >
            Clear
          </button>
        )}
      </div>

      {/* Filter Category Pills with Codédex Neo-Brutalist tactile styling */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '24px',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          paddingBottom: '4px',
        }}
      >
        {(['TNPSC', 'General Tamil', 'Aptitude'] as const).map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                arcadeAudio.play('toggle');
                setActiveCategory(cat);
              }}
              className={`codedex-btn ${isActive ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
              style={{
                borderRadius: '9999px',
                padding: '8px 18px',
                fontSize: '13px',
                fontWeight: 900,
                whiteSpace: 'nowrap',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Continue Learning Featured Card */}
      <div
        className="practice-3d-card"
        style={{
          background: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderLeft: '6px solid #FFC759',
          borderRadius: '20px',
          padding: '20px',
          marginBottom: '26px',
          boxShadow: '6px 6px 0px #000000',
          cursor: 'default',
          color: '#F8FAFC',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span
            className="codedex-pill font-headline"
            style={{
              fontSize: '11px',
              fontWeight: 900,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#000000',
              backgroundColor: '#FFC759',
              border: '2px solid #000000',
              padding: '3px 10px',
            }}
          >
            {isTamilUI ? 'தொடர்ந்து கற்கவும்' : 'CONTINUE LEARNING'}
          </span>
          <Badge variant="gold" size="sm">
            {isTamilUI ? 'நிலை 2/5' : 'Level 2/5'}
          </Badge>
        </div>

        <h2
          className="font-headline"
          style={{ fontSize: '19px', fontWeight: 900, margin: '6px 0 4px', color: '#F8FAFC' }}
        >
          {isTamilUI ? 'அடிப்படை உரிமைகள் & சரத்து 32 பேராணைகள்' : 'Fundamental Rights & Article 32 Writs'}
        </h2>
        <p style={{ fontSize: '13px', color: '#CBD5E1', margin: '0 0 16px', lineHeight: 1.45 }}>
          {isTamilUI ? 'இந்திய ஆட்சியியல் & அரசியலமைப்பு' : 'Indian Polity & Governance'}
        </p>

        <div style={{ marginBottom: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
            <span style={{ color: '#94A3B8', fontWeight: 700 }}>Progress</span>
            <span className="font-headline" style={{ fontWeight: 900, color: '#FFC759' }}>45%</span>
          </div>
          <ProgressBar progress={45} variant="gold" height={8} />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              arcadeAudio.haptic('success');
              startLearningSession('fundamental-rights');
            }}
            className="btn-3d-gold"
            style={{
              flex: 1,
              height: '46px',
              fontSize: '14px',
              gap: '8px',
            }}
          >
            <span>{isTamilUI ? 'பாடத்தைத் தொடங்கு' : 'Continue Lesson'}</span>
            <span>→</span>
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              navigateToTopic('indian-polity', 'fundamental-rights');
            }}
            className="codedex-btn codedex-btn-dark"
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
            }}
            aria-label="View Topic Overview"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Quick Revision, Mistakes Deck, and 1-Page Printable Cheat Sheets with 3D Tactile Styling */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '14px', marginBottom: '28px' }}>
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            setShowQuickCards(true);
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid var(--accent-gold)',
            borderBottom: '3.5px solid #9D7528',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(214, 168, 79, 0.14)',
                border: '1px solid rgba(214, 168, 79, 0.3)',
                borderBottom: '2.5px solid #9D7528',
                color: 'var(--accent-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Layers size={18} />
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '12px',
                fontWeight: 800,
                color: 'var(--accent-gold)',
                background: 'rgba(214, 168, 79, 0.12)',
                border: '1px solid rgba(214, 168, 79, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              {quickCards.length}
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'விரைவு அட்டைகள்' : 'Quick Cards'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'மறுபார்வை பயிற்சி' : 'Spaced Recall'}
          </div>
        </div>

        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('medium');
            setShowMistakes(true);
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid var(--accent-crimson)',
            borderBottom: '3.5px solid #991B1B',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(181, 43, 50, 0.15)',
                border: '1px solid rgba(181, 43, 50, 0.3)',
                borderBottom: '2.5px solid #991B1B',
                color: 'var(--accent-crimson)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Target size={18} />
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '12px',
                fontWeight: 800,
                color: 'var(--accent-crimson)',
                background: 'rgba(181, 43, 50, 0.14)',
                border: '1px solid rgba(181, 43, 50, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              {mistakes.length}
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'தவறுகள் குறிப்பேடு' : 'Mistake Notebook'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'பலவீனங்களை சரிசெய்தல்' : 'Gap Drills'}
          </div>
        </div>

        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            setShowPrintableSheet(true);
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #3B82F6',
            borderBottom: '3.5px solid #1D4ED8',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(59, 130, 246, 0.15)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                borderBottom: '2.5px solid #1D4ED8',
                color: '#60A5FA',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Printer size={18} />
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#60A5FA',
                background: 'rgba(59, 130, 246, 0.12)',
                border: '1px solid rgba(59, 130, 246, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              A4 PDF
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'திருப்புதல் தாள்கள்' : 'Revision Sheet'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'அச்சு மன வரைபடம்' : '1-Page Mind Map'}
          </div>
        </div>

        {/* Unit 8 Thirukkural Vault Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openThirukkuralVault();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #F59E0B',
            borderBottom: '3.5px solid #B45309',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(245, 158, 11, 0.15)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderBottom: '2.5px solid #B45309',
                color: '#FBBF24',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              கு
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#FBBF24',
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 8
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'திருக்குறள் பெட்டகம்' : 'Thirukkural Vault'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'ஒலிநயப் பயிற்சி & உரை' : 'Rhythmic Voice Recitation'}
          </div>
        </div>

        {/* Unit 9 TN Schemes Digest Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnSchemes();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #06B6D4',
            borderBottom: '3.5px solid #0E7490',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(6, 182, 212, 0.15)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                borderBottom: '2.5px solid #0E7490',
                color: '#22D3EE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Landmark size={18} />
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#22D3EE',
                background: 'rgba(6, 182, 212, 0.12)',
                border: '1px solid rgba(6, 182, 212, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 9
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'அரசுத் திட்டங்கள்' : 'TN Schemes Digest'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'முன்னோடி நலத்திட்டங்கள்' : 'Policy & Beneficiaries'}
          </div>
        </div>

        {/* Stage 16: Mains Descriptive Answer Studio Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openMainsStudio();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #EC4899',
            borderBottom: '3.5px solid #BE185D',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(236, 72, 153, 0.15)',
                border: '1px solid rgba(236, 72, 153, 0.3)',
                borderBottom: '2.5px solid #BE185D',
                color: '#F472B6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              வி
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#F472B6',
                background: 'rgba(236, 72, 153, 0.12)',
                border: '1px solid rgba(236, 72, 153, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Mains
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'முதன்மைத் தேர்வு விடைத்தாள்' : 'Mains Answer Studio'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'மதிப்பீட்டு விதிமுறை & மாதிரி விடை' : 'Rubric Evaluation & Topper Benchmarks'}
          </div>
        </div>

        {/* Stage 16: Samacheer Kalvi 6-12 Textbook Mapping Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openSamacheerMapping();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #6366F1',
            borderBottom: '3.5px solid #4338CA',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(99, 102, 241, 0.15)',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                borderBottom: '2.5px solid #4338CA',
                color: '#818CF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              ச
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#818CF8',
                background: 'rgba(99, 102, 241, 0.12)',
                border: '1px solid rgba(99, 102, 241, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              6 - 12
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'சமச்சீர் கல்விப் பெட்டகம்' : 'Samacheer Kalvi Vault'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'தெரிந்து கொள்வோம் & தகவல் பேழை' : 'Chapter Mapping & Box Nuggets'}
          </div>
        </div>

        {/* Stage 26: Samacheer "Do You Know?" Box Facts Vault Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openBoxFacts();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #FFC759',
            borderBottom: '3.5px solid #D97706',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(255, 199, 89, 0.15)',
                border: '1px solid rgba(255, 199, 89, 0.3)',
                borderBottom: '2.5px solid #D97706',
                color: '#FFC759',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              ★
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#FFC759',
                background: 'rgba(255, 199, 89, 0.12)',
                border: '1px solid rgba(255, 199, 89, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Box-Facts
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'உங்களுக்குத் தெரியுமா? பெட்டகம்' : 'Do You Know? Rapid Vault'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? '6-12 பாட பெட்டித் தகவல்கள் & தேர்வுக் குறிப்புகள்' : 'Classes 6–12 High-Yield Box Nuggets'}
          </div>
        </div>

        {/* Stage 26: Official Administrative Tamil & Grammar Traps Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openAdminTamil();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #8FDCE7',
            borderBottom: '3.5px solid #0E7490',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(143, 220, 231, 0.15)',
                border: '1px solid rgba(143, 220, 231, 0.3)',
                borderBottom: '2.5px solid #0E7490',
                color: '#8FDCE7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              ஆ
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#8FDCE7',
                background: 'rgba(143, 220, 231, 0.12)',
                border: '1px solid rgba(143, 220, 231, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              ஆட்சிச்சொல்
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'ஆட்சிச்சொல் அகராதி & இலக்கணம்' : 'Official Administrative Tamil'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'அரசிதழ் கலைச்சொற்கள் & சந்திப்பிழை விதிகள்' : 'Gazette Terms & Grammar Pitfalls'}
          </div>
        </div>

        {/* Stage 29: Landmark G.O.s & Policy Notes Card */}
        <div
          id="btn-learn-go-tracker"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openGoTracker();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #FACC15',
            borderBottom: '3.5px solid #CA8A04',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(250, 204, 21, 0.15)',
                border: '1px solid rgba(250, 204, 21, 0.3)',
                borderBottom: '2.5px solid #CA8A04',
                color: '#FACC15',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '14px',
              }}
            >
              GO
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#FACC15',
                background: 'rgba(250, 204, 21, 0.12)',
                border: '1px solid rgba(250, 204, 21, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 9 & Mains
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'அரசாணைகள் & கொள்கை விளக்கக் குறிப்புகள்' : 'Landmark G.O.s & Policy Notes'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'முதன்மைத் தேர்வு மேற்கோள்கள் & சட்டக் கூறுகள்' : 'Mains Citation Blueprints & Rules'}
          </div>
        </div>

        {/* Stage 29: Samacheer 6th-12th Book-Back Q&A Vault Card */}
        <div
          id="btn-learn-book-back"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openBookBack();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #22C55E',
            borderBottom: '3.5px solid #16A34A',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(34, 197, 94, 0.15)',
                border: '1px solid rgba(34, 197, 94, 0.3)',
                borderBottom: '2.5px solid #16A34A',
                color: '#22C55E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '14px',
              }}
            >
              6-12
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#22C55E',
                background: 'rgba(34, 197, 94, 0.12)',
                border: '1px solid rgba(34, 197, 94, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Direct 35-45 Qs
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'சமச்சீர் பாடநூல் வினா-விடைப் பெட்டகம்' : 'Samacheer Book-Back Q&A Vault'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? '6 முதல் 12-ஆம் வகுப்பு வரை நேரடி வினாக்கள்' : '6th to 12th End-of-Chapter Exercises'}
          </div>
        </div>

        {/* Stage 31: TNeGA & e-Governance Citizen Services Simulator Card */}
        <div
          id="btn-learn-egov-services"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openEgovServices();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #00E5FF',
            borderBottom: '3.5px solid #0891B2',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(0, 229, 255, 0.15)',
                border: '1px solid rgba(0, 229, 255, 0.3)',
                borderBottom: '2.5px solid #0891B2',
                color: '#00E5FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              e-Gov
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#00E5FF',
                background: 'rgba(0, 229, 255, 0.12)',
                border: '1px solid rgba(0, 229, 255, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 9 Master
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'TNeGA & மின்னாளுமை சேவைகள் வழிகாட்டி' : 'TNeGA & e-Governance Services'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'இ-சேவை நடைமுறைகள், காலக்கெடு & செயலிகள்' : 'e-Sevai Workflows, SLAs & Citizen Apps'}
          </div>
        </div>

        {/* Stage 31: TNPSC Official Press Release & Gazette Desk Card */}
        <div
          id="btn-learn-tnpsc-bulletin"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnpscBulletin();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #F43F5E',
            borderBottom: '3.5px solid #BE123C',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(244, 63, 94, 0.15)',
                border: '1px solid rgba(244, 63, 94, 0.3)',
                borderBottom: '2.5px solid #BE123C',
                color: '#F43F5E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              TNPSC
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#F43F5E',
                background: 'rgba(244, 63, 94, 0.12)',
                border: '1px solid rgba(244, 63, 94, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Official Desk
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'அரசிதழ் & செய்தி வெளியீடு பலகை' : 'Official Gazette & TNPSC Bulletins'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'அரசிதழ் ஆணைகள் & வதந்தி மறுப்புப் பலகை' : 'Official Gazettes & Myth Buster Desk'}
          </div>
        </div>

        {/* Stage 32: TN 38 Districts & TNGIS Economic Profiles Card */}
        <div
          id="btn-learn-district-profile"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openDistrictProfiles();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #06B6D4',
            borderBottom: '3.5px solid #0891B2',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(6, 182, 212, 0.15)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                borderBottom: '2.5px solid #0891B2',
                color: '#06B6D4',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              38 Dist
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#06B6D4',
                background: 'rgba(6, 182, 212, 0.12)',
                border: '1px solid rgba(6, 182, 212, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 3 & 9 GIS
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'தமிழக 38 மாவட்டங்கள் & புவியியல் கட்டமைப்பு' : 'TN 38 Districts & TNGIS Profiles'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'மறுசீரமைப்பு, 60+ GI குறியீடுகள், 16 ராம்சார் தலங்கள்' : 'Bifurcations, 60+ GI Tags & 16 Ramsar Wetlands'}
          </div>
        </div>

        {/* Stage 32: TN Social Justice & Stalwart Leaders Matrix Card */}
        <div
          id="btn-learn-social-justice"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openSocialJustice();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #F59E0B',
            borderBottom: '3.5px solid #D97706',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(245, 158, 11, 0.15)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderBottom: '2.5px solid #D97706',
                color: '#F59E0B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              SJ 100
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#F59E0B',
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 8 & 9 Titan
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'சமூக நீதிக் களம் & தலைவர்கள் தடம்' : 'Social Justice & Stalwart Leaders'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? '100 ஆண்டு இடஒதுக்கீடு காலக்கோடு & தலைவர்கள் இதழ்கள்' : '100-Year Affirmative Action & Leader Journals'}
          </div>
        </div>

        {/* Stage 33: TNPSC Official Annual Planner Card */}
        <div
          id="btn-learn-annual-planner"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnpscAnnualPlanner();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #06B6D4',
            borderBottom: '3.5px solid #0891B2',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(6, 182, 212, 0.15)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                borderBottom: '2.5px solid #0891B2',
                color: '#06B6D4',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              PLAN
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#06B6D4',
                background: 'rgba(6, 182, 212, 0.12)',
                border: '1px solid rgba(6, 182, 212, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Recruitment Desk
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'வருடாந்திர திட்டமிடல் & தேர்வு கவுண்ட்டவுன்' : 'TNPSC Annual Planner & Ticker'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'அரசாணை வயது வரம்பு, சம்பள நிலை & 180 நாள் மைல்கல்' : 'Statutory Age Limits, Pay Matrix & 180-Day Pacer'}
          </div>
        </div>

        {/* Stage 33: Tamil Nadu Budget & Economic Survey Navigator Card */}
        <div
          id="btn-learn-budget-survey"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnBudgetSurvey();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #10B981',
            borderBottom: '3.5px solid #059669',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderBottom: '2.5px solid #059669',
                color: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              ₹
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#10B981',
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 9 & Mains
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'தமிழக பட்ஜெட் & பொருளாதார ஆய்வு' : 'TN Budget & Economic Survey'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'GSDP ₹31.55 லட்சம் கோடி & துறைசார் நிதி ஒதுக்கீடு' : 'GSDP ₹31.55L Cr, Outlays & Flagship Schemes'}
          </div>
        </div>

        {/* Stage 34: TN Freedom Struggle & Women Patriots Card */}
        <div
          id="btn-learn-freedom-struggle"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnFreedomStruggle();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #DC2626',
            borderBottom: '3.5px solid #991B1B',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(220, 38, 38, 0.15)',
                border: '1px solid rgba(220, 38, 38, 0.3)',
                borderBottom: '2.5px solid #991B1B',
                color: '#EF4444',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              🇮🇳
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#EF4444',
                background: 'rgba(220, 38, 38, 0.12)',
                border: '1px solid rgba(220, 38, 38, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 8 Heavyweight
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'தமிழக விடுதலைப் போராட்டம் & தியாகிகள்' : 'TN Freedom Struggle & Patriots'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'பூலித்தேவர், வேலு நாச்சியார் முதல் குயிலி வரை 14 தியாகிகள்' : 'Early Resistance, 1801 Proclamation & Women Patriots'}
          </div>
        </div>

        {/* Stage 35: General English 100/100 Master Studio Card */}
        <div
          id="btn-learn-general-english"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openGeneralEnglishVault();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #6366F1',
            borderBottom: '3.5px solid #4338CA',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(99, 102, 241, 0.15)',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                borderBottom: '2.5px solid #4338CA',
                color: '#6366F1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              EN
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#6366F1',
                background: 'rgba(99, 102, 241, 0.12)',
                border: '1px solid rgba(99, 102, 241, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Group 2/2A 100Q
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'பொது ஆங்கிலம் 100/100 ஸ்டுடியோ' : 'General English 100/100 Master Studio'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'இலக்கண பொறிகள், கவிதை நயங்கள் & வினா விடை பயிற்சி' : 'Grammar Traps, Figures of Speech & Literary Vault'}
          </div>
        </div>

        {/* Stage 36: TN 18 Ramsar Wetlands & Wildlife Ecology Card */}
        <div
          id="btn-learn-tn-ecology"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnEcology();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #059669',
            borderBottom: '3.5px solid #047857',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(5, 150, 105, 0.15)',
                border: '1px solid rgba(5, 150, 105, 0.3)',
                borderBottom: '2.5px solid #047857',
                color: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              🌿
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#10B981',
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              18 Ramsar Sites (#1)
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'தமிழக 18 ராம்சார் ஈரநிலங்கள் & வனவிலங்குகள்' : 'TN 18 Ramsar Wetlands & Ecology'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'பிச்சாவரம், கோடியக்கரை முதல் 5 புலிகள் காப்பகம் & வரையாடு' : '18 Ramsar Sites, 5 Tiger Reserves & Project Nilgiri Tahr'}
          </div>
        </div>

        {/* Stage 37: TN Statutory Commissions & Constitutional Watchdogs Card */}
        <div
          id="btn-learn-statutory-commissions"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnStatutoryCommissions();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #4F46E5',
            borderBottom: '3.5px solid #3730A3',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(79, 70, 229, 0.15)',
                border: '1px solid rgba(79, 70, 229, 0.3)',
                borderBottom: '2.5px solid #3730A3',
                color: '#818CF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              ⚖️
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#818CF8',
                background: 'rgba(79, 70, 229, 0.12)',
                border: '1px solid rgba(79, 70, 229, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 5 Polity
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'தமிழக சட்டப்பூர்வ & அரசியலமைப்பு ஆணையங்கள்' : 'TN Statutory Commissions & Watchdogs'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'மனித உரிமைகள் ஆணையம், தகவல் ஆணையம், லோக்ஆயுக்தா & தேர்தல் ஆணையம்' : 'SHRC, TNSIC (RTI), State Election Commission & Lokayukta'}
          </div>
        </div>

        {/* Stage 38: Ancient Tamil Epigraphy & Carbon Dating Card */}
        <div
          id="btn-learn-ancient-epigraphy"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openAncientEpigraphy();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #EA580C',
            borderBottom: '3.5px solid #9A3412',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(234, 88, 12, 0.15)',
                border: '1px solid rgba(234, 88, 12, 0.3)',
                borderBottom: '2.5px solid #9A3412',
                color: '#F97316',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              📜
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#F97316',
                background: 'rgba(234, 88, 12, 0.12)',
                border: '1px solid rgba(234, 88, 12, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 8 Epigraphy
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'பண்டைய தமிழக கல்வெட்டியல் & காலக்கணிப்பு' : 'Ancient Epigraphy & Carbon Dating'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'உத்திரமேரூர் குடவோலை, வேள்விக்குடி & மயிலாடும்பாறை 4200 ஆண்டு இரும்பு நாகரிகம்' : 'Uttiramerur, Mangulam, Velvikkudi & Mayiladumparai 4200 BCE Iron Age'}
          </div>
        </div>

        {/* Stage 39: TN Science, Technology & Spaceport Hub Card */}
        <div
          id="btn-learn-science-tech"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnScienceTech();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #0284C7',
            borderBottom: '3.5px solid #0369A1',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(2, 132, 199, 0.15)',
                border: '1px solid rgba(2, 132, 199, 0.3)',
                borderBottom: '2.5px solid #0369A1',
                color: '#38BDF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              🚀
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#38BDF8',
                background: 'rgba(2, 132, 199, 0.12)',
                border: '1px solid rgba(2, 132, 199, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 2 & 9 Tech
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'தமிழக அறிவியல் தொழில்நுட்பம் & விண்வெளி மையம்' : 'TN Science, Tech & Spaceport'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'குலசேகரப்பட்டினம் SSLV ஏவுதளம், மகேந்திரகிரி இஸ்ரோ & பாதுகாப்பு பெருவழி' : 'Kulasekarapattinam Spaceport, IPRC Mahendragiri & Defence Corridor'}
          </div>
        </div>

        {/* Stage 40: TN Agriculture, Irrigation & Cropping Seasons Card */}
        <div
          id="btn-learn-agriculture"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnAgriculture();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #059669',
            borderBottom: '3.5px solid #047857',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(5, 150, 105, 0.15)',
                border: '1px solid rgba(5, 150, 105, 0.3)',
                borderBottom: '2.5px solid #047857',
                color: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              🌾
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#10B981',
                background: 'rgba(5, 150, 105, 0.12)',
                border: '1px solid rgba(5, 150, 105, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 3 & 9 Agri
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'தமிழக வேளாண்மை, பாசனம் & பயிர்ப் பருவங்கள்' : 'TN Agriculture, Irrigation & Crops'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? '7 காலநிலை மண்டலங்கள், குறுவை/சம்பா பருவங்கள் & கல்லணை/மேட்டூர் அணைகள்' : '7 Agro Zones, Kuruvai/Samba Seasons, Kallanai & Mettur Dams'}
          </div>
        </div>

        {/* Stage 41: TN Folk Arts, Martial Sports & Ainthinai Matrix Card */}
        <div
          id="btn-learn-folk-culture"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnFolkCulture();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #D97706',
            borderBottom: '3.5px solid #B45309',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(217, 119, 6, 0.15)',
                border: '1px solid rgba(217, 119, 6, 0.3)',
                borderBottom: '2.5px solid #B45309',
                color: '#F59E0B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              🪘
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#F59E0B',
                background: 'rgba(217, 119, 6, 0.12)',
                border: '1px solid rgba(217, 119, 6, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 8 Culture
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'நாட்டுப்புறக் கலைகள், சிலம்பம் & ஐந்திணை மரபு' : 'Folk Arts, Martial Sports & Ainthinai'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'சிலம்பம் (3% இடஒதுக்கீடு), ஜல்லிக்கட்டு சட்டம் & கரகாட்டம், தோல்பாவைக்கூத்து' : 'Silambam (3% Quota), Jallikattu Act & Karagattam, Puppetry'}
          </div>
        </div>

        {/* Stage 42: TN Flagship Welfare Schemes & Missions Card */}
        <div
          id="btn-learn-welfare-schemes"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnWelfareSchemes();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #EC4899',
            borderBottom: '3.5px solid #BE185D',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(236, 72, 153, 0.15)',
                border: '1px solid rgba(236, 72, 153, 0.3)',
                borderBottom: '2.5px solid #BE185D',
                color: '#F472B6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              🏛️
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#F472B6',
                background: 'rgba(236, 72, 153, 0.12)',
                border: '1px solid rgba(236, 72, 153, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 9 Schemes
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'முன்னோடி நலத்திட்டங்கள் & சமூகநீதி' : 'Flagship Welfare Schemes & Missions'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'புதுமைப் பெண், தமிழ்ப் புதல்வன், மகளிர் உரிமைத் தொகை & காலை உணவுத் திட்டம்' : 'Pudhumai Penn, Tamil Pudhalvan, Basic Income & Breakfast Scheme'}
          </div>
        </div>

        {/* Stage 43: TN Revenue Administration & Land Records Card */}
        <div
          id="btn-learn-revenue-admin"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnRevenueAdmin();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #D97706',
            borderBottom: '3.5px solid #B45309',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(217, 119, 6, 0.15)',
                border: '1px solid rgba(217, 119, 6, 0.3)',
                borderBottom: '2.5px solid #B45309',
                color: '#F59E0B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              📜
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#F59E0B',
                background: 'rgba(217, 119, 6, 0.12)',
                border: '1px solid rgba(217, 119, 6, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Group 1, 2 & VAO
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'வருவாய்த்துறை நிர்வாகம் & கிராமக் கணக்குகள்' : 'Revenue Administration & Land Records'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'ஆட்சியர் முதல் VAO படிநிலைகள், கிராமக் கணக்குகள் 1-24 & பசலி ஆண்டு ஜமாபந்தி' : 'Collector to VAO Ranks, Accounts 1-24 & Jamabandi Regulations'}
          </div>
        </div>

        {/* Stage 44: Inter-State River Water Disputes & CWMA Card */}
        <div
          id="btn-learn-water-disputes"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openInterStateWater();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #0284C7',
            borderBottom: '3.5px solid #0369A1',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(2, 132, 199, 0.15)',
                border: '1px solid rgba(2, 132, 199, 0.3)',
                borderBottom: '2.5px solid #0369A1',
                color: '#38BDF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              🌊
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#38BDF8',
                background: 'rgba(2, 132, 199, 0.12)',
                border: '1px solid rgba(2, 132, 199, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Units 3, 5 & 9
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'நதிநீர் தாவாக்கள் & காவிரி மேலாண்மை' : 'Inter-State Water Disputes & CWMA'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'காவிரி (1892, 1924, SC 2018), முல்லைப் பெரியாறு (142 அடி) & பிரிவு 262' : 'Cauvery (1892, 1924, SC 2018), Mullaperiyar (142 ft) & Art 262'}
          </div>
        </div>

        {/* Stage 45: TN Industrial Corridors, SIPCOT & Major Ports Card */}
        <div
          id="btn-learn-industrial-corridors"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnIndustrialCorridors();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #6366F1',
            borderBottom: '3.5px solid #4338CA',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(99, 102, 241, 0.15)',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                borderBottom: '2.5px solid #4338CA',
                color: '#818CF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              🏭
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#818CF8',
                background: 'rgba(99, 102, 241, 0.12)',
                border: '1px solid rgba(99, 102, 241, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 3 & 9 Industry
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'தொழிற்பெருவழிகள், சிப்காட் & துறைமுகங்கள்' : 'Industrial Corridors, SIPCOT & Ports'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'ஆசியாவின் டெட்ராய்ட், திருப்பூர் பின்னலாடை, ஓசூர் EV & 3 பெருந்துறைமுகங்கள்' : 'Detroit of Asia, Tiruppur Knitwear, Hosur EV & 3 Major Ports'}
          </div>
        </div>

        {/* Stage 47: TN Minerals, Geology & Renewable Energy Atlas Card */}
        <div
          id="btn-learn-minerals-energy"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnMineralsEnergy();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #F59E0B',
            borderBottom: '3.5px solid #D97706',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(245, 158, 11, 0.15)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderBottom: '2.5px solid #D97706',
                color: '#FBBF24',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              ⚡
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#FBBF24',
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 3 & Energy
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'கனிம வளம் & புதுப்பிக்கத்தக்க ஆற்றல்' : 'TN Minerals & Renewable Energy'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'நெய்வேலி லிக்னைட், சேலம் மேக்னசைட், கூடங்குளம் & முப்பந்தல் காற்றாலை' : 'Neyveli Lignite, Salem Magnesite, Kudankulam & Muppandal Wind'}
          </div>
        </div>

        {/* Stage 48: TN Public Health, TNMSC Drug Logistics & Medical Infrastructure */}
        <div
          id="btn-learn-public-health"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTnPublicHealth();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #10B981',
            borderBottom: '3.5px solid #059669',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderBottom: '2.5px solid #059669',
                color: '#34D399',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '13px',
              }}
            >
              🏥
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#34D399',
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 9 & Health
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'பொதுச் சுகாதாரம் & TNMSC மருந்து மேலாண்மை' : 'TN Public Health & Medical Infrastructure'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'TNMSC மருந்து கிடங்குகள், 3-அடுக்கு கட்டமைப்பு, மக்களைத் தேடி மருத்துவம் & IMR/MMR' : 'TNMSC Drug Logistics, 3-Tier Grid, Makkalai Thedi Maruthuvam & Vital Stats'}
          </div>
        </div>

        {/* Stage 16: Tamil Nadu Archaeological Heritage Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openArchaeology();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #D97706',
            borderBottom: '3.5px solid #92400E',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(217, 119, 6, 0.15)',
                border: '1px solid rgba(217, 119, 6, 0.3)',
                borderBottom: '2.5px solid #92400E',
                color: '#FBBF24',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              அ
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#FBBF24',
                background: 'rgba(217, 119, 6, 0.12)',
                border: '1px solid rgba(217, 119, 6, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 8
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'தமிழக அகழாய்வுகள்' : 'TN Archaeology Heritage'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'கீழடி, மயிலாடும்பாறை, சிவகளை' : 'Keeladi, Mayiladumparai & Porunai'}
          </div>
        </div>

        {/* Stage 17: Daily Current Affairs & TNeGA Gazette Capsule Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openCurrentAffairs();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #3B82F6',
            borderBottom: '3.5px solid #1D4ED8',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(59, 130, 246, 0.15)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                borderBottom: '2.5px solid #1D4ED8',
                color: '#60A5FA',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              ந
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#60A5FA',
                background: 'rgba(59, 130, 246, 0.12)',
                border: '1px solid rgba(59, 130, 246, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Daily
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'தினசரி நடப்பு நிகழ்வுகள்' : 'Daily Gazette Capsule'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'அரசிதழ் சுருக்கம் & 5 வினா பயிற்சி' : 'TNeGA Digest & Speed Drill'}
          </div>
        </div>

        {/* Stage 17: Oral Interview & Personality Test Board Card */}
        <div
          id="btn-learn-interview-board"
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openInterviewBoard();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #D97706',
            borderBottom: '3.5px solid #B45309',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(217, 119, 6, 0.15)',
                border: '1px solid rgba(217, 119, 6, 0.3)',
                borderBottom: '2.5px solid #B45309',
                color: '#F59E0B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              ஆ
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#F59E0B',
                background: 'rgba(217, 119, 6, 0.12)',
                border: '1px solid rgba(217, 119, 6, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Unit 10
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'நேர்முகத் தேர்வு ஆளுமைக் கூடம்' : 'Oral Interview Board'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'நிர்வாக நெருக்கடி & நேரடி மதிப்பீடு' : 'Administrative Dilemmas & Rubric'}
          </div>
        </div>

        {/* Stage 18: Rural Offline Data Vault Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openOfflineVault();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #0D9488',
            borderBottom: '3.5px solid #0F766E',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(13, 148, 136, 0.15)',
                border: '1px solid rgba(13, 148, 136, 0.3)',
                borderBottom: '2.5px solid #0F766E',
                color: '#2DD4BF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              சே
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#2DD4BF',
                background: 'rgba(13, 148, 136, 0.12)',
                border: '1px solid rgba(13, 148, 136, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Zero Data
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'ஆஃப்லைன் பாடக் கருவூலம்' : 'Offline Syllabus Vault'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'இணையமற்ற 100% தயாரிப்பு' : '100% Offline Packs & P2P Sync'}
          </div>
        </div>

        {/* Stage 19: Intelligent Knowledge Graph & Bottleneck Diagnostic Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openKnowledgeGraph();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #6366F1',
            borderBottom: '3.5px solid #4F46E5',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(99, 102, 241, 0.15)',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                borderBottom: '2.5px solid #4F46E5',
                color: '#818CF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              வரை
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#818CF8',
                background: 'rgba(99, 102, 241, 0.12)',
                border: '1px solid rgba(99, 102, 241, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              AI Matrix
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'பாடத்திட்ட அறிவு வரைபடம்' : 'Syllabus Knowledge Graph'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'முன்நிபந்தனை & குறுக்கு அலகு ஆய்வு' : 'Prerequisite Dependencies & Bridges'}
          </div>
        </div>

        {/* Stage 21: District Study Circles & Mains Peer Review Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openPeerCohort();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #3B82F6',
            borderBottom: '3.5px solid #1D4ED8',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(59, 130, 246, 0.15)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                borderBottom: '2.5px solid #1D4ED8',
                color: '#60A5FA',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              கூ
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#60A5FA',
                background: 'rgba(59, 130, 246, 0.12)',
                border: '1px solid rgba(59, 130, 246, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Mains P2P
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'மாவட்டக் கூட்டுப் படிப்பு வட்டம்' : 'District Peer Circles'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'முதன்மைத் தேர்வு மதிப்பீடு & பகிர்வு' : 'Mains Answer Peer Review & Sync'}
          </div>
        </div>

        {/* Stage 22: Compulsory Tamil Eligibility Test Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openTamilEligibility();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #DC2626',
            borderBottom: '3.5px solid #991B1B',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(220, 38, 38, 0.15)',
                border: '1px solid rgba(220, 38, 38, 0.3)',
                borderBottom: '2.5px solid #991B1B',
                color: '#F87171',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '18px',
              }}
            >
              த
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#F87171',
                background: 'rgba(220, 38, 38, 0.12)',
                border: '1px solid rgba(220, 38, 38, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              40% Gate
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'கட்டாயத் தமிழ் மொழித் தகுதி' : 'Tamil Paper I Eligibility'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'இலக்கணம், சந்தி விதிகள் & கலைச்சொல்' : 'SSLC Grammar, Sandhi & Vocabulary'}
          </div>
        </div>

        {/* Stage 23: Statewide Cutoff Forecaster Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openCutoffPredictor();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #0284C7',
            borderBottom: '3.5px solid #0369A1',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(2, 132, 199, 0.15)',
                border: '1px solid rgba(2, 132, 199, 0.3)',
                borderBottom: '2.5px solid #0369A1',
                color: '#38BDF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '18px',
              }}
            >
              க
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#38BDF8',
                background: 'rgba(2, 132, 199, 0.12)',
                border: '1px solid rgba(2, 132, 199, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              69% + PSTM
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'மாநில கட்-ஆஃப் கணிப்பொறி' : 'State Cutoff Forecaster'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'சமன்செய்தல் & காலிப்பணியிட விகிதம்' : 'Multi-Shift & Vacancy Modeling'}
          </div>
        </div>

        {/* Stage 24: 12-Year PYQ Forensic Trend Engine & Recurrence Heatmap Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openPyqTrendModal();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #F59E0B',
            borderBottom: '3.5px solid #D97706',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(245, 158, 11, 0.15)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderBottom: '2.5px solid #D97706',
                color: '#FBBF24',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '18px',
              }}
            >
              🔥
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#FBBF24',
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              2014–2026
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? '12-ஆண்டு PYQ மீள்நிகழ்வு வரைபடம்' : '12-Yr PYQ Forensic Heatmap'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'தேர்வாணைய பொறி வினாக்கள் & வாய்ப்பு' : 'Examiner Traps & Probability Matrix'}
          </div>
        </div>

        {/* Stage 25: Adaptive Spaced Repetition (SRS) Leitner 5-Box Engine Card */}
        <div
          onClick={() => {
            arcadeAudio.play('pop');
            arcadeAudio.haptic('light');
            openSpacedRepetition();
          }}
          className="practice-3d-card"
          style={{
            borderLeft: '4px solid #6366F1',
            borderBottom: '3.5px solid #4F46E5',
            padding: '16px',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'rgba(99, 102, 241, 0.15)',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                borderBottom: '2.5px solid #4F46E5',
                color: '#818CF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '18px',
              }}
            >
              🧠
            </div>
            <span
              className="font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#818CF8',
                background: 'rgba(99, 102, 241, 0.12)',
                border: '1px solid rgba(99, 102, 241, 0.25)',
                padding: '2px 8px',
                borderRadius: '8px',
              }}
            >
              Leitner 5-Box
            </span>
          </div>
          <div className="font-headline" style={{ fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)' }}>
            {isTamilUI ? 'இடைவெளி மீள்பார்வை (SRS)' : 'Adaptive Spaced Repetition'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isTamilUI ? 'எபிங்ஹாஸ் மறதி வளைவு எதிர்ப்பு & நினைவாற்றல்' : 'Ebbinghaus Decay Curve & Stamina'}
          </div>
        </div>
      </div>

      {/* Subject List */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <h2
            className="font-headline"
            style={{
              fontSize: '12px',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--text-secondary)',
              margin: 0,
            }}
          >
            {isTamilUI ? 'பாடத்திட்டம்' : 'SUBJECTS'}
          </h2>
          <span
            className="codedex-pill font-headline"
            style={{
              fontSize: '11px',
              fontWeight: 900,
              color: '#000000',
              backgroundColor: '#FFC759',
              border: '2px solid #000000',
              padding: '2px 10px',
            }}
          >
            {filteredSubjects.length} {isTamilUI ? 'பாடங்கள்' : 'Subjects'}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredSubjects.map((sub) => {
            const icon = SUBJECT_ICON_MAP[sub.id] || <BookOpen size={20} />;
            const subSubtitle = SUBJECT_SUBTITLE_MAP[sub.id] || { en: sub.category, ta: sub.category };

            return (
              <div
                key={sub.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  arcadeAudio.play('pop');
                  navigateToSubject(sub.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    arcadeAudio.play('pop');
                    navigateToSubject(sub.id);
                  }
                }}
                className="practice-3d-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 18px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
                  {/* Squircle Icon Container */}
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      background: '#151C33',
                      border: '2px solid #000000',
                      boxShadow: '3px 3px 0px #000000',
                      color: '#FFC759',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {icon}
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div
                      className="font-headline"
                      style={{
                        fontWeight: 900,
                        fontSize: '15px',
                        color: '#F8FAFC',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {isTamilUI ? sub.nameTa : sub.nameEn}
                    </div>
                    <div style={{ fontSize: '12px', color: '#CBD5E1', marginTop: '2px', fontWeight: 600 }}>
                      {isTamilUI ? subSubtitle.ta : subSubtitle.en}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                  <span
                    className="codedex-pill font-headline"
                    style={{
                      fontSize: '11px',
                      fontWeight: 900,
                      color: '#FFC759',
                      backgroundColor: '#151C33',
                      border: '2px solid #000000',
                      padding: '3px 8px',
                    }}
                  >
                    {sub.completedTopics}/{sub.totalTopics}
                  </span>
                  <ChevronRight size={18} color="#94A3B8" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modals */}
      {showQuickCards && <QuickCardsModal onClose={() => setShowQuickCards(false)} />}
      {showMistakes && <MistakesModal onClose={() => setShowMistakes(false)} />}
      {showPrintableSheet && <PrintableRevisionSheet onClose={() => setShowPrintableSheet(false)} />}
    </div>
  );
};
