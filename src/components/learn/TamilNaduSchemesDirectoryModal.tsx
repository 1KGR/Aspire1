import React, { useState, useId, useMemo } from 'react';
import { X } from 'lucide-react';
import { TN_FLAGSHIP_SCHEMES, TnSchemeItem } from '../../data/tnSchemesData';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface TamilNaduSchemesDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStateMerit?: () => void;
  onOpenThirukkuralVault?: () => void;
  asPage?: boolean;
}

export const TamilNaduSchemesDirectoryModal: React.FC<TamilNaduSchemesDirectoryModalProps> = ({
  isOpen,
  onClose,
  onOpenStateMerit,
  onOpenThirukkuralVault,
  asPage = false,
}) => {
  const { learningLanguage, addXp } = useApp();
  const isTa = learningLanguage === 'ta';
  const titleId = useId();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSector, setSelectedSector] = useState<string>('ALL');
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>('kmut');

  // Interactive MCQ State
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const filteredSchemes = useMemo(() => {
    return TN_FLAGSHIP_SCHEMES.filter((scheme) => {
      if (selectedSector !== 'ALL' && scheme.sector !== selectedSector) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName =
          scheme.nameEn.toLowerCase().includes(q) ||
          scheme.nameTa.toLowerCase().includes(q);
        const matchDept =
          scheme.departmentEn.toLowerCase().includes(q) ||
          scheme.departmentTa.toLowerCase().includes(q);
        const matchPlace = scheme.launchPlace.toLowerCase().includes(q);
        const matchGo = scheme.goReference ? scheme.goReference.toLowerCase().includes(q) : false;
        if (!matchName && !matchDept && !matchPlace && !matchGo) return false;
      }
      return true;
    });
  }, [selectedSector, searchQuery]);

  const activeScheme =
    TN_FLAGSHIP_SCHEMES.find((s) => s.id === selectedSchemeId) ||
    TN_FLAGSHIP_SCHEMES[0];
  const activeMcq = activeScheme.probableMcqs[0];

  const handleSelectScheme = (id: string) => {
    setSelectedSchemeId(id);
    setSelectedOption(null);
    setQuizSubmitted(false);
  };

  const handleQuizAnswer = (option: string) => {
    if (quizSubmitted) return;
    setSelectedOption(option);
    setQuizSubmitted(true);

    if (option === activeMcq.correctAnswer) {
      arcadeAudio.play('correct');
      addXp(15);
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  if (!isOpen && !asPage) return null;

  return (
    <div
      style={asPage ? {
        width: '100%',
        maxWidth: '100%',
        margin: '0 auto',
        padding: '0 0 40px 0',
        display: 'flex',
        flexDirection: 'column',
      } : {
        position: 'fixed',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 99999,
        backgroundColor: 'rgba(3, 7, 18, 0.95)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
      aria-labelledby={titleId}
    >
      <div
        className={asPage ? '' : 'codedex-card-raised animate-in fade-in zoom-in-95 duration-150'}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: asPage ? '100%' : '1240px',
          height: asPage ? 'auto' : '92vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          borderRadius: asPage ? '0px' : '20px',
          backgroundColor: asPage ? 'transparent' : '#060A13',
          border: asPage ? 'none' : '3px solid #000000',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          color: 'var(--text-primary)',
          display: 'flex',
          flexDirection: 'column',
          overflow: asPage ? 'visible' : 'hidden',
          fontFamily: 'Cabinet Grotesk, Space Grotesk, sans-serif',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Presidential Header Bar */}
        <div
          style={{
            padding: asPage ? '12px 4px 14px 4px' : '14px 22px',
            background: asPage ? 'transparent' : 'linear-gradient(135deg, #091E33 0%, #0E1424 50%, #151C33 100%)',
            borderBottom: asPage ? '1px solid var(--border-subtle)' : '3px solid #000000',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              className="codedex-card"
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                backgroundColor: 'var(--bg-elevated)',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                color: 'var(--accent-cyan)',
                flexShrink: 0,
              }}
            >
              🏛️
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                <span
                  className="codedex-pill codedex-pill-cyan"
                  style={{
                    fontSize: '10px',
                    padding: '2px 8px',
                    fontWeight: 900,
                  }}
                >
                  TNPSC UNIT 9 SCHEMES COMPASS
                </span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {isTa ? 'தமிழ்நாடு வளர்ச்சி நிர்வாகம்' : 'Development Administration in Tamil Nadu'}
                </span>
              </div>
              <h2
                id={titleId}
                className="font-headline"
                style={{
                  margin: 0,
                  fontSize: '18px',
                  fontWeight: 900,
                  color: 'var(--text-primary)',
                  letterSpacing: '0.02em',
                  lineHeight: 1.3,
                }}
              >
                {isTa ? 'தமிழ்நாடு அரசு முதன்மைத் திட்டங்கள் & கொள்கைக் களஞ்சியம்' : 'Tamil Nadu Government Flagship Schemes & Policy Digest'}
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-cyan font-headline"
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  fontSize: '11px',
                  fontWeight: 900,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <span>←</span>
                <span>{isTa ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
              </button>
            )}
            {!asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-dark"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  fontSize: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Filters & Search Toolbar */}
        <div
          style={{
            padding: asPage ? '12px 4px' : '12px 22px',
            backgroundColor: asPage ? 'transparent' : '#0A0F1D',
            borderBottom: asPage ? '1px solid var(--border-subtle)' : '2.5px solid #000000',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            {['ALL', 'Women Empowerment', 'Education & Youth', 'Public Health', 'Child Nutrition'].map((sector) => {
              const isSelected = selectedSector === sector;
              return (
                <button
                  key={sector}
                  onClick={() => setSelectedSector(sector)}
                  className={`codedex-btn text-[11px] px-3 py-1.5 ${
                    isSelected ? 'codedex-btn-cyan text-black font-black' : 'codedex-btn-dark'
                  }`}
                  style={{
                    borderRadius: '8px',
                    border: '2px solid #000000',
                    boxShadow: isSelected ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                  }}
                >
                  {sector === 'ALL'
                    ? (isTa ? 'அனைத்து திட்டங்கள் (10)' : 'All Schemes (10)')
                    : sector === 'Women Empowerment'
                    ? (isTa ? '👩 மகளிர் உரிமை' : '👩 Women Empowerment')
                    : sector === 'Education & Youth'
                    ? (isTa ? '🎓 கல்வி & இளைஞர்' : '🎓 Education & Youth')
                    : sector === 'Public Health'
                    ? (isTa ? '🏥 நல்வாழ்வு & காப்பீடு' : '🏥 Public Health')
                    : (isTa ? '🍲 காலை உணவு & ஊட்டச்சத்து' : '🍲 Child Nutrition')}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div style={{ position: 'relative', width: '270px' }}>
            <input
              type="text"
              placeholder={isTa ? 'திட்டம், அரசாணை தேடுக...' : 'Search scheme, G.O., venue...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                backgroundColor: 'var(--bg-surface)',
                border: '2px solid #000000',
                borderRadius: '8px',
                padding: '7px 12px 7px 34px',
                fontSize: '12px',
                color: 'var(--text-primary)',
                outline: 'none',
                boxSizing: 'border-box',
                boxShadow: '2.5px 2.5px 0px #000000',
              }}
            />
            <span style={{ position: 'absolute', left: '10px', top: '8px', color: 'var(--text-muted)', fontSize: '13px' }}>
              🔍
            </span>
          </div>
        </div>

        {/* Modal Main Body (2 Columns Split) */}
        <div
          className="aspire-split-sidebar"
          style={{
            flex: 1,
            minHeight: 0,
            alignItems: asPage ? 'flex-start' : 'stretch',
            overflow: asPage ? 'visible' : 'hidden',
          }}
        >
          {/* Column 1: Schemes List */}
          <div
            style={{
              borderRight: asPage ? '1px solid var(--border-subtle)' : '3px solid #000000',
              overflowY: 'auto',
              backgroundColor: asPage ? 'transparent' : '#050B14',
              padding: asPage ? '14px 14px 14px 4px' : '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px', marginBottom: '6px' }}>
              <span
                className="codedex-pill codedex-pill-cyan"
                style={{ fontSize: '10px', padding: '2px 8px', textTransform: 'uppercase', border: '1.5px solid #000000', boxShadow: '1.5px 1.5px 0px #000000' }}
              >
                {isTa ? `முக்கிய திட்டங்கள் (${filteredSchemes.length})` : `Flagship Schemes (${filteredSchemes.length})`}
              </span>
              <span style={{ fontSize: '10px', color: '#8FDCE7', fontFamily: 'monospace', fontWeight: 800 }}>
                Unit 9 Core
              </span>
            </div>

            {filteredSchemes.map((scheme) => {
              const isSelected = scheme.id === activeScheme.id;
              return (
                <div
                  key={scheme.id}
                  onClick={() => handleSelectScheme(scheme.id)}
                  className="codedex-card cursor-pointer"
                  style={{
                    padding: '12px 14px',
                    borderRadius: '12px',
                    backgroundColor: isSelected ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                    border: isSelected ? '2.5px solid #FFC759' : '2px solid #000000',
                    boxShadow: isSelected ? '4px 4px 0px #000000, 0 0 16px rgba(255, 199, 89, 0.25)' : '3px 3px 0px #000000',
                    transform: isSelected ? 'translate(-1px, -1px)' : 'none',
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${scheme.nameEn}, ${scheme.sector}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span
                      className="codedex-pill"
                      style={{
                        fontSize: '9px',
                        padding: '2px 8px',
                        background: isSelected ? '#FFC759' : 'var(--bg-elevated)',
                        color: isSelected ? '#000000' : 'var(--text-primary)',
                        border: '1.5px solid #000000',
                        boxShadow: '1px 1px 0px #000000',
                        fontWeight: 900,
                      }}
                    >
                      🏛️ {isTa ? scheme.sectorTa.split('&')[0] : scheme.sector}
                    </span>
                    <span style={{ fontSize: '10px', fontFamily: 'monospace', color: 'var(--text-muted)' }}>
                      {scheme.launchDate.split(',')[0]}
                    </span>
                  </div>
                  <h4
                    className="font-headline"
                    style={{
                      margin: '4px 0',
                      fontSize: '13px',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      lineHeight: 1.35,
                      wordBreak: 'break-word',
                    }}
                  >
                    {isTa ? scheme.nameTa : scheme.nameEn}
                  </h4>
                  <p
                    style={{
                      margin: '2px 0 8px 0',
                      fontSize: '11px',
                      color: 'var(--text-muted)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {isTa ? scheme.departmentTa : scheme.departmentEn}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '10px',
                      fontFamily: 'monospace',
                      paddingTop: '6px',
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <span style={{ color: '#3BCA6D', fontWeight: 800 }}>{scheme.assistanceAmount.split('(')[0].trim()}</span>
                    <span style={{ color: '#FFC759', fontWeight: 700 }}>{scheme.budgetOutlay.split(' ')[0]}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Column 2: Detailed Scheme Dossier */}
          <div
            style={{
              overflowY: 'auto',
              position: asPage ? 'sticky' : 'static',
              top: asPage ? '16px' : undefined,
              maxHeight: asPage ? 'calc(100vh - 100px)' : undefined,
              padding: asPage ? '16px 4px 16px 20px' : '20px',
              backgroundColor: asPage ? 'transparent' : '#070D18',
              borderRadius: '0px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {/* Scheme Header Banner */}
            <div
              className="codedex-card-raised"
              style={{
                padding: '18px 20px',
                borderRadius: '16px',
                background: 'var(--bg-elevated)',
                border: '2.5px solid #000000',
                boxShadow: '6px 6px 0px #000000',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
                <span
                  className="codedex-pill codedex-pill-cyan"
                  style={{
                    fontSize: '11px',
                    padding: '3px 10px',
                    fontWeight: 900,
                  }}
                >
                  {isTa ? activeScheme.sectorTa : activeScheme.sector}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                  📍 {activeScheme.launchPlace} • 📅 {activeScheme.launchDate}
                </span>
              </div>

              <h3
                className="font-headline"
                style={{
                  margin: '4px 0',
                  fontSize: '18px',
                  fontWeight: 900,
                  color: 'var(--text-primary)',
                  letterSpacing: '0.01em',
                  lineHeight: 1.35,
                }}
              >
                {isTa ? activeScheme.nameTa : activeScheme.nameEn}
              </h3>
              <p style={{ margin: '4px 0 8px 0', fontSize: '13px', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                {isTa ? activeScheme.departmentTa : activeScheme.departmentEn}
              </p>

              {activeScheme.goReference && (
                <div
                  className="codedex-card"
                  style={{
                    marginTop: '8px',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    color: 'var(--accent-gold)',
                    backgroundColor: 'var(--bg-surface)',
                    padding: '4px 10px',
                    borderRadius: '8px',
                    border: '1.5px solid #000000',
                    display: 'inline-block',
                    boxShadow: '2px 2px 0px #000000',
                    fontWeight: 700,
                  }}
                >
                  📜 {activeScheme.goReference}
                </div>
              )}
            </div>

            {/* 4 Essential Policy Metrics Cards */}
            <div className="aspire-grid-4" style={{ gap: '10px' }}>
              <div
                className="codedex-card"
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                }}
              >
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                  {isTa ? 'நிதி ஒதுக்கீடு' : 'Budget Outlay'}
                </span>
                <span style={{ fontSize: '14px', fontWeight: 900, color: 'var(--text-primary)', display: 'block', marginTop: '4px', fontFamily: 'monospace' }}>
                  {activeScheme.budgetOutlay}
                </span>
              </div>

              <div
                className="codedex-card"
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                }}
              >
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                  {isTa ? 'பயனாளி எண்ணிக்கை' : 'Beneficiaries'}
                </span>
                <span style={{ fontSize: '14px', fontWeight: 900, color: 'var(--accent-cyan)', display: 'block', marginTop: '4px', fontFamily: 'monospace' }}>
                  {activeScheme.beneficiariesCount}
                </span>
              </div>

              <div
                className="codedex-card"
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  gridColumn: 'span 2',
                }}
              >
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                  {isTa ? 'வழங்கப்படும் உதவி / பயன்' : 'Assistance Mode'}
                </span>
                <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--accent-emerald)', display: 'block', marginTop: '4px' }}>
                  {activeScheme.assistanceAmount}
                </span>
              </div>
            </div>

            {/* Objectives & Eligibility Grid */}
            <div className="aspire-grid-2" style={{ gap: '12px' }}>
              {/* Objectives */}
              <div
                className="codedex-card"
                style={{
                  padding: '16px',
                  borderRadius: '14px',
                  border: '2px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                }}
              >
                <h4
                  style={{
                    margin: '0 0 10px 0',
                    fontSize: '11px',
                    fontWeight: 900,
                    color: 'var(--accent-cyan)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>🎯</span>
                  <span>{isTa ? 'திட்டத்தின் முக்கிய நோக்கங்கள்' : 'Key Policy Objectives'}</span>
                </h4>
                <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {(isTa ? activeScheme.keyObjectivesTa : activeScheme.keyObjectivesEn).map((obj, i) => (
                    <li key={i}>{obj}</li>
                  ))}
                </ul>
              </div>

              {/* Eligibility */}
              <div
                className="codedex-card"
                style={{
                  padding: '16px',
                  borderRadius: '14px',
                  border: '2px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                }}
              >
                <h4
                  style={{
                    margin: '0 0 10px 0',
                    fontSize: '11px',
                    fontWeight: 900,
                    color: 'var(--accent-gold)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>📜</span>
                  <span>{isTa ? 'தகுதி வரம்புகள் & நிபந்தனைகள்' : 'Eligibility Criteria'}</span>
                </h4>
                <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {(isTa ? activeScheme.eligibilityCriteriaTa : activeScheme.eligibilityCriteriaEn).map((crit, i) => (
                    <li key={i}>{crit}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* TNPSC Exam Significance Callout */}
            <div
              className="codedex-card"
              style={{
                padding: '14px 16px',
                borderRadius: '14px',
                backgroundColor: 'var(--bg-elevated)',
                border: '2px solid #000000',
                boxShadow: '4px 4px 0px #000000',
                fontSize: '12px',
                lineHeight: 1.6,
                color: 'var(--text-primary)',
              }}
            >
              <strong style={{ color: 'var(--accent-cyan)', display: 'block', marginBottom: '4px' }}>
                🏛️ {isTa ? 'தேர்வு முக்கியத்துவம் (Unit 9 Exam Relevance):' : 'TNPSC Unit 9 Exam Relevance:'}
              </strong>
              <div>{isTa ? activeScheme.examSignificanceTa : activeScheme.examSignificanceEn}</div>
            </div>

            {/* Interactive Model MCQ Quiz Card */}
            {activeMcq && (
              <div
                className="codedex-card-raised"
                style={{
                  padding: '18px 20px',
                  borderRadius: '16px',
                  border: '2.5px solid #000000',
                  boxShadow: '6px 6px 0px #000000',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    className="codedex-pill codedex-pill-green"
                    style={{
                      fontSize: '11px',
                      fontWeight: 900,
                      textTransform: 'uppercase',
                      padding: '3px 10px',
                    }}
                  >
                    <span>⚡</span>
                    <span>{isTa ? 'மாதிரி வினா அரங்கம் (+15 XP)' : 'Probable TNPSC Question (+15 XP)'}</span>
                  </span>
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'monospace', fontWeight: 700 }}>
                    Prelims & Mains Focus
                  </span>
                </div>

                <p className="font-headline" style={{ margin: 0, fontSize: '14px', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {isTa ? activeMcq.questionTa : activeMcq.questionEn}
                </p>

                <div className="aspire-grid-2" style={{ gap: '10px' }}>
                  {activeMcq.options.map((opt, i) => {
                    const isSelected = selectedOption === opt;
                    const isCorrect = opt === activeMcq.correctAnswer;
                    let btnClass = 'codedex-btn codedex-btn-dark';

                    if (quizSubmitted) {
                      if (isCorrect) {
                        btnClass = 'codedex-btn codedex-btn-green';
                      } else if (isSelected) {
                        btnClass = 'codedex-btn';
                      }
                    } else if (isSelected) {
                      btnClass = 'codedex-btn codedex-btn-cyan';
                    }

                    return (
                      <button
                        key={i}
                        disabled={quizSubmitted}
                        onClick={() => handleQuizAnswer(opt)}
                        className={btnClass}
                        style={{
                          padding: '10px 14px',
                          borderRadius: '10px',
                          border: '2px solid #000000',
                          fontSize: '12px',
                          textAlign: 'left',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          boxShadow: isSelected ? '1px 1px 0px #000000' : '3px 3px 0px #000000',
                          backgroundColor: quizSubmitted && isSelected && !isCorrect ? '#FF5757' : undefined,
                          color: quizSubmitted && isSelected && !isCorrect ? '#000000' : undefined,
                        }}
                      >
                        <span style={{ flex: 1, paddingRight: '8px' }}>{opt}</span>
                        {quizSubmitted && isCorrect && <span>✅</span>}
                        {quizSubmitted && isSelected && !isCorrect && <span>❌</span>}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div
                    className="codedex-card"
                    style={{
                      padding: '12px 14px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--bg-elevated)',
                      border: '2px solid #000000',
                      boxShadow: '3px 3px 0px #000000',
                      fontSize: '12px',
                      color: 'var(--text-primary)',
                      lineHeight: 1.5,
                    }}
                  >
                    <strong style={{ color: '#3BCA6D', display: 'block', marginBottom: '4px' }}>
                      {selectedOption === activeMcq.correctAnswer ? '🎉 அருமை! சரியான விடை!' : '⚠️ சரியான விடை விளக்கம்:'}
                    </strong>
                    <div>{activeMcq.explanationTa}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer (Only shown when opened as modal, hidden in full-page mode) */}
        {!asPage && (
        <div
          style={{
            padding: '12px 20px',
            backgroundColor: '#090E1B',
            borderTop: '2.5px solid #000000',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '12px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94A3B8' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '9999px', backgroundColor: '#38BDF8' }} />
            <span>Unit 9 Administration Database: 10 Flagship Schemes Fully Documented</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {onOpenThirukkuralVault && (
              <button
                onClick={() => {
                  onClose();
                  onOpenThirukkuralVault();
                }}
                className="codedex-btn codedex-btn-gold"
                style={{
                  padding: '7px 16px',
                  borderRadius: '10px',
                  boxShadow: '3px 3px 0px #000000',
                  fontSize: '12px',
                }}
              >
                <span>📜 {isTa ? 'திருக்குறள் பெட்டகம்' : 'Thirukkural Vault'}</span>
              </button>
            )}
            {onOpenStateMerit && (
              <button
                onClick={() => {
                  onClose();
                  onOpenStateMerit();
                }}
                className="codedex-btn codedex-btn-green"
                style={{
                  padding: '7px 16px',
                  borderRadius: '10px',
                  boxShadow: '3px 3px 0px #000000',
                  fontSize: '12px',
                }}
              >
                <span>📊 {isTa ? 'தரவரிசை முன்கணிப்பான்' : 'State Merit Simulator'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="codedex-btn codedex-btn-dark"
              style={{
                padding: '7px 16px',
                borderRadius: '10px',
                boxShadow: '2px 2px 0px #000000',
                fontSize: '12px',
              }}
            >
              {isTa ? 'மூடுக' : 'Close'}
            </button>
          </div>
        </div>
        )}
      </div>
    </div>
  );
};
