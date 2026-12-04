import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { REALM_CATALOG, RealmId } from '../../services/realmAssetService';
import { RealmMediaBanner } from '../plan/RealmMediaBanner';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';
import {
  Sparkles,
  Flame,
  Trophy,
  ArrowRight,
  Play,
  Film,
  Zap,
  BookOpen,
  Award,
  Layers,
  ChevronDown,
  ChevronUp,
  Compass,
  CheckCircle2,
  Lock,
  Clock,
  Shield,
  FileText,
  BarChart2,
  Landmark,
} from 'lucide-react';

interface CodedexRealmHubProps {
  onOpenFlowStudio: () => void;
}

interface RealmStats {
  id: RealmId;
  totalQuests: number;
  completedQuests: number;
  estimatedHours: number;
  xpBounty: number;
  levelReq: number;
  status: 'ACTIVE' | 'EXPLORING' | 'UNLOCKED';
}

const REALM_STATS: Record<RealmId, RealmStats> = {
  polity: {
    id: 'polity',
    totalQuests: 12,
    completedQuests: 3,
    estimatedHours: 18,
    xpBounty: 600,
    levelReq: 1,
    status: 'ACTIVE',
  },
  sangam: {
    id: 'sangam',
    totalQuests: 15,
    completedQuests: 2,
    estimatedHours: 22,
    xpBounty: 750,
    levelReq: 1,
    status: 'EXPLORING',
  },
  aptitude: {
    id: 'aptitude',
    totalQuests: 10,
    completedQuests: 5,
    estimatedHours: 14,
    xpBounty: 500,
    levelReq: 1,
    status: 'EXPLORING',
  },
  geography: {
    id: 'geography',
    totalQuests: 8,
    completedQuests: 1,
    estimatedHours: 12,
    xpBounty: 400,
    levelReq: 2,
    status: 'UNLOCKED',
  },
};

export const CodedexRealmHub: React.FC<CodedexRealmHubProps> = ({ onOpenFlowStudio }) => {
  const {
    uiLanguage,
    setScreen,
    streakDays,
    xpPoints,
    openCutoffPredictor,
    openPyqTrendModal,
    openPrintableOmr,
    openMainsStudio,
    openTnSchemes,
    openThirukkuralVault,
  } = useApp();

  const isTamil = uiLanguage === 'ta';
  const [selectedRealm, setSelectedRealm] = useState<RealmId>('polity');
  const [isArmoryOpen, setIsArmoryOpen] = useState<boolean>(false);

  const handleEnterRealm = (realmId: RealmId) => {
    arcadeAudio.play('click');
    triggerNeonBurst();
    setScreen('learning-session');
  };

  const handleOpenOverworldMap = (realmId: RealmId) => {
    arcadeAudio.play('click');
    setScreen('today');
  };

  return (
    <div
      className="codedex-hub-container"
      style={{
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '24px 20px 80px',
        boxSizing: 'border-box',
        width: '100%',
      }}
    >
      {/* 1. Codédex Hero Adventure Banner */}
      <section
        style={{
          padding: '28px 24px',
          marginBottom: '32px',
          borderRadius: '20px',
          background: 'var(--bg-surface, #FFFFFF)',
          border: '3px solid #000000',
          boxShadow: '6px 6px 0px #000000',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ maxWidth: '780px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <span
                className="codedex-pixel"
                style={{
                  fontSize: '11px',
                  fontWeight: 900,
                  color: '#000000',
                  letterSpacing: '0.08em',
                  background: '#FFD233',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                }}
              >
                🕹️ CODÉDEX RPG ADVENTURE
              </span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 900,
                  padding: '3px 10px',
                  borderRadius: '999px',
                  background: '#4ADE80',
                  color: '#000000',
                  border: '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                }}
              >
                4 REALMS READY
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(26px, 3.8vw, 38px)',
                fontWeight: 900,
                color: 'var(--text-primary, #000000)',
                margin: '0 0 10px',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
              }}
            >
              {isTamil
                ? 'டி.என்.பி.எஸ்.சி குரூப் II - கற்றல் உலகங்களை வெல்க!'
                : 'Level Up Your TNPSC Prep in the 4 Quest Realms'}
            </h1>

            <p
              style={{
                fontSize: '15px',
                color: 'var(--text-secondary, #374151)',
                margin: 0,
                lineHeight: 1.55,
                fontWeight: 500,
              }}
            >
              {isTamil
                ? 'அரசியலமைப்பு, சங்க இலக்கியம், கணிதப் புதிர்கள் மற்றும் தமிழகப் புவியியலை வினாடி வினாப் போர்கள், எக்ஸ்பி நாணயங்கள் மற்றும் ஊடாடும் கற்றல் மூலம் வெற்றி கொள்ளுங்கள்.'
                : 'Conquer Indian Polity, Sangam Heritage, Mental Aptitude, and TN Geography through retro RPG lore, gatekeeper quizzes, and boss challenges.'}
            </p>
          </div>

          {/* Quick Resume Current Quest Action Pill */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              alignItems: 'flex-start',
            }}
          >
            <button
              type="button"
              onClick={() => handleEnterRealm('polity')}
              className="codedex-btn"
              style={{
                padding: '14px 24px',
                fontSize: '14px',
                fontWeight: 900,
                borderRadius: '14px',
                background: '#4ADE80',
                color: '#000000',
                border: '2.5px solid #000000',
                boxShadow: '4px 4px 0px #000000',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
              }}
            >
              <Play size={18} fill="#000000" />
              <span>{isTamil ? 'அரசியலமைப்பு தொடர்க (+50 XP)' : 'CONTINUE CURRENT QUEST (+50 XP)'}</span>
              <ArrowRight size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                onClick={() => handleOpenOverworldMap('polity')}
                className="codedex-btn"
                style={{
                  padding: '9px 16px',
                  fontSize: '12px',
                  fontWeight: 900,
                  borderRadius: '10px',
                  background: 'var(--bg-surface, #FFFFFF)',
                  color: '#000000',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <span>🗺️</span>
                <span>{isTamil ? 'வரைபடம் காண்க' : 'Open Overworld Map'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenFlowStudio}
                className="codedex-btn"
                style={{
                  padding: '9px 16px',
                  fontSize: '12px',
                  fontWeight: 900,
                  borderRadius: '10px',
                  background: '#FDA4AF',
                  color: '#000000',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <Film size={14} />
                <span>{isTamil ? 'ஃப்ளோ ஸ்டுடியோ' : 'Google Flow'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Course Realms Header */}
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '26px' }}>🏰</span>
          <div>
            <h2
              style={{
                fontSize: '22px',
                fontWeight: 900,
                color: 'var(--text-primary, #000000)',
                margin: 0,
                letterSpacing: '-0.01em',
              }}
            >
              {isTamil ? 'முக்கிய கற்றல் உலகங்கள்' : 'Course Realms'}
            </h2>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary, #4B5563)', fontWeight: 600 }}>
              {isTamil
                ? 'கீழே உள்ள ஏதேனும் ஒரு உலகத்தைத் தேர்ந்தெடுத்து சவாலைத் தொடங்குங்கள்'
                : 'Select an epic realm to conquer topics, unlock badges, and earn XP'}
            </p>
          </div>
        </div>

        {/* Global Progress Pill */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '7px 16px',
            borderRadius: '12px',
            background: 'var(--bg-surface, #FFFFFF)',
            border: '2px solid #000000',
            boxShadow: '3px 3px 0px #000000',
            fontSize: '12px',
            fontWeight: 900,
            color: '#000000',
          }}
        >
          <Award size={16} color="#D97706" />
          <span>
            {isTamil ? 'மொத்த சாதனை: 11 / 45 தேடல்கள் (24%)' : 'Total Progress: 11 / 45 Quests (24%)'}
          </span>
        </div>
      </div>

      {/* 3. The 4 Codédex Course Realm Cards Grid */}
      <div
        className="codedex-realm-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          marginBottom: '40px',
        }}
      >
        {(['polity', 'sangam', 'aptitude', 'geography'] as RealmId[]).map((realmId) => {
          const meta = REALM_CATALOG[realmId];
          const stats = REALM_STATS[realmId];
          const progressPercent = Math.round((stats.completedQuests / stats.totalQuests) * 100);

          let buttonColor = '#FFD233';
          let borderAccent = '#FFD233';
          if (realmId === 'sangam') {
            buttonColor = '#4ADE80';
            borderAccent = '#4ADE80';
          } else if (realmId === 'aptitude') {
            buttonColor = '#38BDF8';
            borderAccent = '#38BDF8';
          } else if (realmId === 'geography') {
            buttonColor = '#C084FC';
            borderAccent = '#C084FC';
          }

          return (
            <div
              key={realmId}
              style={{
                borderRadius: '18px',
                border: '3px solid #000000',
                boxShadow: '6px 6px 0px #000000',
                background: 'var(--bg-surface, #FFFFFF)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.15s ease',
              }}
            >
              {/* Illustrated Header Media Banner (Google Flow Video / Image / Retro SVG) */}
              <div style={{ position: 'relative', width: '100%', height: '180px', overflow: 'hidden', borderBottom: '3px solid #000000' }}>
                <RealmMediaBanner realmId={realmId} height={180} showBadges={false} showOverlayText={false} />

                {/* Top overlay badges */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    zIndex: 5,
                  }}
                >
                  <span
                    className="codedex-pixel"
                    style={{
                      fontSize: '9px',
                      fontWeight: 900,
                      padding: '3px 8px',
                      borderRadius: '6px',
                      background: '#000000',
                      color: borderAccent,
                      border: '2px solid #FFFFFF',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {meta.badge}
                  </span>
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 900,
                      padding: '3px 8px',
                      borderRadius: '6px',
                      background: borderAccent,
                      color: '#000000',
                      border: '2px solid #000000',
                      boxShadow: '2px 2px 0px #000000',
                    }}
                  >
                    +{stats.xpBounty} XP
                  </span>
                </div>

                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    zIndex: 5,
                  }}
                >
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 900,
                      padding: '3px 8px',
                      borderRadius: '999px',
                      background: stats.status === 'ACTIVE' ? '#4ADE80' : 'var(--bg-surface, #FFFFFF)',
                      color: '#000000',
                      border: '2px solid #000000',
                      boxShadow: '2px 2px 0px #000000',
                    }}
                  >
                    {stats.status}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <span style={{ fontSize: '22px' }}>{meta.icon}</span>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: '18px',
                        fontWeight: 900,
                        color: 'var(--text-primary, #000000)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {isTamil ? meta.nameTa : meta.nameEn}
                    </h3>
                  </div>

                  <p
                    style={{
                      margin: '6px 0 14px',
                      fontSize: '13px',
                      color: 'var(--text-secondary, #4B5563)',
                      lineHeight: 1.5,
                      fontWeight: 500,
                    }}
                  >
                    {isTamil ? meta.loreTa : meta.loreEn}
                  </p>

                  {/* Candy Striped Progress Bar */}
                  <div style={{ marginBottom: '12px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '12px',
                        fontWeight: 900,
                        marginBottom: '6px',
                        color: 'var(--text-primary, #000000)',
                      }}
                    >
                      <span>
                        {stats.completedQuests} / {stats.totalQuests} {isTamil ? 'தேடல்கள்' : 'Quests'}
                      </span>
                      <span>{progressPercent}%</span>
                    </div>

                    <div
                      style={{
                        width: '100%',
                        height: '14px',
                        borderRadius: '999px',
                        background: '#F1F5F9',
                        border: '2px solid #000000',
                        overflow: 'hidden',
                        position: 'relative',
                      }}
                    >
                      <div
                        className={progressPercent > 0 ? 'codedex-stripes' : ''}
                        style={{
                          width: `${progressPercent}%`,
                          height: '100%',
                          background: borderAccent,
                          borderRadius: '999px',
                          transition: 'width 0.4s ease',
                        }}
                      />
                    </div>
                  </div>

                  {/* Metadata Row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      fontSize: '11px',
                      fontWeight: 800,
                      color: 'var(--text-muted, #6B7280)',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={13} /> ~{stats.estimatedHours} hrs
                    </span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Shield size={13} /> {isTamil ? 'நிலை' : 'Level'} {stats.levelReq}+
                    </span>
                  </div>
                </div>

                {/* Tactile Action Button Row */}
                <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                  <button
                    type="button"
                    onClick={() => handleEnterRealm(realmId)}
                    className="codedex-btn"
                    style={{
                      flex: 1,
                      padding: '12px 18px',
                      fontSize: '13px',
                      fontWeight: 900,
                      borderRadius: '12px',
                      background: buttonColor,
                      color: '#000000',
                      border: '2.5px solid #000000',
                      boxShadow: '3.5px 3.5px 0px #000000',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      cursor: 'pointer',
                    }}
                  >
                    <span>▶</span>
                    <span>{isTamil ? 'உலகில் நுழை' : 'ENTER REALM'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenOverworldMap(realmId)}
                    className="codedex-btn"
                    title={isTamil ? 'வரைபடம் காண்க' : 'Open Realm Quest Map'}
                    style={{
                      padding: '12px 16px',
                      fontSize: '14px',
                      borderRadius: '12px',
                      background: 'var(--bg-surface, #FFFFFF)',
                      color: '#000000',
                      border: '2.5px solid #000000',
                      boxShadow: '3.5px 3.5px 0px #000000',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    🗺️
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Codédex Daily Side Quests (Bounty Board) */}
      <section
        style={{
          borderRadius: '18px',
          border: '3px solid #000000',
          boxShadow: '6px 6px 0px #000000',
          background: 'var(--bg-surface, #FFFFFF)',
          padding: '24px',
          marginBottom: '36px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '18px',
            flexWrap: 'wrap',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '24px' }}>⚡</span>
            <div>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 900, color: 'var(--text-primary, #000000)' }}>
                {isTamil ? 'இன்றைய உப தேடல்கள் (Daily Side Quests)' : 'Daily Side Quests'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-secondary, #4B5563)', fontWeight: 600 }}>
                {isTamil
                  ? 'தினமும் சிறு இலக்குகளை முடித்து கூடுதல் எக்ஸ்பி ஈட்டுங்கள்'
                  : 'Quick challenges to keep your streak blazing and bank bonus XP'}
              </p>
            </div>
          </div>

          <div
            className="codedex-pill"
            style={{
              padding: '5px 12px',
              fontSize: '11px',
              fontWeight: 900,
              background: '#FFD233',
              color: '#000000',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              borderRadius: '999px',
            }}
          >
            🔥 {isTamil ? 'இன்று முடிந்தது: 1 / 3' : '1 / 3 Done Today'}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px',
          }}
        >
          {/* Side Quest 1 */}
          <div
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: '#F8FAFC',
              border: '2.5px solid #000000',
              boxShadow: '3px 3px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '16px' }}>🎯</span>
                <span style={{ fontSize: '14px', fontWeight: 900, color: '#000000' }}>
                  {isTamil ? 'அடிப்படை உரிமைகள் விரைவு வினாடி' : 'Fundamental Rights Drill'}
                </span>
              </div>
              <p style={{ margin: '3px 0 0', fontSize: '12px', color: '#4B5563', fontWeight: 600 }}>
                {isTamil ? '5 விரைவு வினாக்கள் • +50 XP' : 'Answer 5 rapid MCQs • +50 XP'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('click');
                setScreen('practice');
              }}
              className="codedex-btn"
              style={{
                padding: '8px 14px',
                fontSize: '11px',
                fontWeight: 900,
                borderRadius: '9px',
                background: '#4ADE80',
                color: '#000000',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                cursor: 'pointer',
              }}
            >
              ▶ {isTamil ? 'தொடங்கு' : 'START'}
            </button>
          </div>

          {/* Side Quest 2 */}
          <div
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: '#F8FAFC',
              border: '2.5px solid #000000',
              boxShadow: '3px 3px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '16px' }}>📜</span>
                <span style={{ fontSize: '14px', fontWeight: 900, color: '#000000' }}>
                  {isTamil ? 'திருக்குறள் விடை தேடல் (#619)' : 'Thirukkural Cipher (#619)'}
                </span>
              </div>
              <p style={{ margin: '3px 0 0', fontSize: '12px', color: '#4B5563', fontWeight: 600 }}>
                {isTamil ? 'குறளின் உட்பொருளைக் கண்டறிக • +30 XP' : 'Decode the moral riddle • +30 XP'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('click');
                openThirukkuralVault();
              }}
              className="codedex-btn"
              style={{
                padding: '8px 14px',
                fontSize: '11px',
                fontWeight: 900,
                borderRadius: '9px',
                background: '#FFD233',
                color: '#000000',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                cursor: 'pointer',
              }}
            >
              ▶ {isTamil ? 'பார்' : 'VIEW'}
            </button>
          </div>

          {/* Side Quest 3 */}
          <div
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: '#F8FAFC',
              border: '2.5px solid #000000',
              boxShadow: '3px 3px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '16px' }}>🏛️</span>
                <span style={{ fontSize: '14px', fontWeight: 900, color: '#000000' }}>
                  {isTamil ? 'தமிழக நலத்திட்டங்கள் பார்வை' : 'TN Welfare Schemes Review'}
                </span>
              </div>
              <p style={{ margin: '3px 0 0', fontSize: '12px', color: '#4B5563', fontWeight: 600 }}>
                {isTamil ? 'முக்கிய 3 திட்டங்களை வாசிக்க • +40 XP' : 'Study 3 key welfare schemes • +40 XP'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('click');
                openTnSchemes();
              }}
              className="codedex-btn"
              style={{
                padding: '8px 14px',
                fontSize: '11px',
                fontWeight: 900,
                borderRadius: '9px',
                background: '#38BDF8',
                color: '#000000',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                cursor: 'pointer',
              }}
            >
              ▶ {isTamil ? 'திற' : 'OPEN'}
            </button>
          </div>
        </div>
      </section>

      {/* 5. Aspirant's Armory & Official TNPSC Vault (Expandable Accordion) */}
      <section
        style={{
          borderRadius: '18px',
          border: '3px solid #000000',
          boxShadow: '6px 6px 0px #000000',
          background: 'var(--bg-surface, #FFFFFF)',
          overflow: 'hidden',
        }}
      >
        <button
          type="button"
          onClick={() => {
            arcadeAudio.play('click');
            setIsArmoryOpen(!isArmoryOpen);
          }}
          style={{
            width: '100%',
            padding: '18px 24px',
            background: 'transparent',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>⚔️</span>
            <div>
              <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 900, color: 'var(--text-primary, #000000)' }}>
                {isTamil ? 'அஸ்பயர்1 ஆயுதக் கூடம் & TNPSC கருவிகள்' : "Aspirant's Armory & Official TNPSC Vault"}
              </h3>
              <p style={{ margin: '2px 0 0', fontSize: '13px', color: 'var(--text-secondary, #4B5563)', fontWeight: 600 }}>
                {isTamil
                  ? 'கட்-ஆஃப் கணிப்பான், முந்தைய வினாத்தாள்கள், ஓஎம்ஆர் தாள் மற்றும் மாதிரித் தேர்வுகள்'
                  : 'Cutoff simulator, 12-Year PYQ engine, printable OMR sheet, and Samacheer syllabus mapping'}
              </p>
            </div>
          </div>

          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              border: '2px solid #000000',
              background: '#FFD233',
              color: '#000000',
              boxShadow: '2px 2px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
            }}
          >
            {isArmoryOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </div>
        </button>

        {isArmoryOpen && (
          <div
            style={{
              padding: '0 24px 24px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px',
              borderTop: '2px solid #E2E8F0',
              marginTop: '8px',
              paddingTop: '20px',
            }}
          >
            {/* Tool 1 */}
            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('click');
                openCutoffPredictor();
              }}
              className="codedex-btn"
              style={{
                padding: '14px',
                borderRadius: '12px',
                background: '#FFFBEB',
                color: '#000000',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BarChart2 size={16} color="#D97706" />
                <span style={{ fontSize: '13px', fontWeight: 900, color: '#000000' }}>
                  {isTamil ? 'கட்-ஆஃப் கணிப்பான்' : 'Cutoff Predictor'}
                </span>
              </div>
              <span style={{ fontSize: '11px', color: '#4B5563', fontWeight: 600 }}>
                69% Roster & Category Merit Simulator
              </span>
            </button>

            {/* Tool 2 */}
            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('click');
                openPyqTrendModal();
              }}
              className="codedex-btn"
              style={{
                padding: '14px',
                borderRadius: '12px',
                background: '#F0FDF4',
                color: '#000000',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Layers size={16} color="#16A34A" />
                <span style={{ fontSize: '13px', fontWeight: 900, color: '#000000' }}>
                  {isTamil ? '12-ஆண்டு வினாத்தாள் ஆய்வு' : '12-Yr PYQ Heatmap'}
                </span>
              </div>
              <span style={{ fontSize: '11px', color: '#4B5563', fontWeight: 600 }}>
                Topic-wise frequency & weightage
              </span>
            </button>

            {/* Tool 3 */}
            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('click');
                openPrintableOmr();
              }}
              className="codedex-btn"
              style={{
                padding: '14px',
                borderRadius: '12px',
                background: '#F0F9FF',
                color: '#000000',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FileText size={16} color="#0284C7" />
                <span style={{ fontSize: '13px', fontWeight: 900, color: '#000000' }}>
                  {isTamil ? '200-வினா OMR விடைத்தாள்' : 'Printable 200-Q OMR'}
                </span>
              </div>
              <span style={{ fontSize: '11px', color: '#4B5563', fontWeight: 600 }}>
                Official format with shaded bubbles
              </span>
            </button>

            {/* Tool 4 */}
            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('click');
                openMainsStudio();
              }}
              className="codedex-btn"
              style={{
                padding: '14px',
                borderRadius: '12px',
                background: '#FAF5FF',
                color: '#000000',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Landmark size={16} color="#7C3AED" />
                <span style={{ fontSize: '13px', fontWeight: 900, color: '#000000' }}>
                  {isTamil ? 'முதன்மைத் தேர்வு அரங்கம்' : 'Mains Answer Studio'}
                </span>
              </div>
              <span style={{ fontSize: '11px', color: '#4B5563', fontWeight: 600 }}>
                Descriptive answer drafting & feedback
              </span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
