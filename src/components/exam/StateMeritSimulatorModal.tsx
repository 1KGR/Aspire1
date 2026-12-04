import React, { useState, useId, useMemo } from 'react';
import { X } from 'lucide-react';
import {
  TN_69_RESERVATION_ROSTER,
  TN_38_DISTRICTS,
  EXAM_TARGET_MODELS,
  CommunityCategory,
  calculateStateMerit,
  getFull200RosterTurns,
  RosterTurn,
} from '../../data/stateMeritData';
import { useApp } from '../../context/AppContext';

interface StateMeritSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenThirukkuralVault?: () => void;
  onOpenMockHallTicket?: () => void;
  asPage?: boolean;
}

export const StateMeritSimulatorModal: React.FC<StateMeritSimulatorModalProps> = ({
  isOpen,
  onClose,
  onOpenThirukkuralVault,
  onOpenMockHallTicket,
  asPage = false,
}) => {
  const { learningLanguage, setScreen, currentUser } = useApp();
  const titleId = useId();
  const isTa = learningLanguage === 'ta';

  // Simulator Inputs
  const [targetExam, setTargetExam] = useState<'group1' | 'group2' | 'group4'>('group2');
  const [score, setScore] = useState<number>(248);
  const [community, setCommunity] = useState<CommunityCategory>('BC');
  const [gender, setGender] = useState<'male' | 'female' | 'transgender'>('male');
  const [districtId, setDistrictId] = useState<string>('chennai');
  const [isPstm, setIsPstm] = useState<boolean>(true);
  const [isExServicemen, setIsExServicemen] = useState<boolean>(false);
  const [isDifferentlyAbled, setIsDifferentlyAbled] = useState<boolean>(false);

  // Active Tab within Modal
  const [activeTab, setActiveTab] = useState<'overview' | 'roster' | 'districts' | 'memo'>('overview');

  // Roster Tab sub-controls
  const [rosterViewMode, setRosterViewMode] = useState<'qualified' | 'all'>('qualified');
  const [rosterCategoryFilter, setRosterCategoryFilter] = useState<string>('ALL');
  const [rosterSearch, setRosterSearch] = useState<string>('');

  // District Tab sub-controls
  const [selectedZone, setSelectedZone] = useState<string>('ALL');
  const [districtSearch, setDistrictSearch] = useState<string>('');

  const all200Turns = useMemo(() => getFull200RosterTurns(), []);

  const examModel = EXAM_TARGET_MODELS[targetExam];
  const calculation = calculateStateMerit(score, targetExam, community, gender, districtId, isPstm);
  const selectedDistrict = TN_38_DISTRICTS.find((d) => d.id === districtId) || TN_38_DISTRICTS[0];
  const quotaMeta = TN_69_RESERVATION_ROSTER[community];
  const projectedCutoff = 245;
  const scoreDiff = score - projectedCutoff;

  const handleScoreChange = (newScore: number) => {
    setScore(Math.max(0, Math.min(examModel.totalMarks, newScore)));
  };

  // Filtered Roster Turns
  const displayedRosterTurns = useMemo(() => {
    let list = rosterViewMode === 'qualified' ? calculation.qualifyingRosterTurns : all200Turns;

    if (rosterCategoryFilter !== 'ALL') {
      list = list.filter((t) => t.category === rosterCategoryFilter);
    }

    if (rosterSearch.trim()) {
      const q = rosterSearch.toLowerCase();
      list = list.filter(
        (t) =>
          t.turnNumber.toString().includes(q) ||
          t.quotaTitleEn.toLowerCase().includes(q) ||
          t.quotaTitleTa.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    return list;
  }, [rosterViewMode, calculation.qualifyingRosterTurns, all200Turns, rosterCategoryFilter, rosterSearch]);

  // Filtered Districts
  const displayedDistricts = useMemo(() => {
    let list = TN_38_DISTRICTS;
    if (selectedZone !== 'ALL') {
      list = list.filter((d) => d.zone === selectedZone);
    }
    if (districtSearch.trim()) {
      const q = districtSearch.toLowerCase();
      list = list.filter(
        (d) => d.nameEn.toLowerCase().includes(q) || d.nameTa.toLowerCase().includes(q)
      );
    }
    return list;
  }, [selectedZone, districtSearch]);

  if (!isOpen && !asPage) return null;

  return (
    <div
      style={asPage ? {
        width: '100%',
        maxWidth: '1360px',
        margin: '0 auto',
        padding: '16px 16px 100px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      } : {
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.88)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'fadeIn 0.2s ease-out',
      }}
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
      aria-labelledby={titleId}
    >
      <div
        className={asPage ? '' : 'codedex-card-raised'}
        style={{
          width: '100%',
          maxWidth: asPage ? '100%' : '1180px',
          maxHeight: asPage ? 'none' : '94vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          backgroundColor: asPage ? 'transparent' : '#090D15',
          borderRadius: asPage ? '0px' : '16px',
          border: asPage ? 'none' : '3px solid #000000',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          display: 'flex',
          flexDirection: 'column',
          overflow: asPage ? 'visible' : 'hidden',
          color: '#F8FAFC',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Presidential Header Ribbon */}
        <div
          style={{
            background: 'linear-gradient(135deg, #064E3B 0%, #06281E 50%, #064E3B 100%)',
            padding: '14px 20px',
            borderBottom: '3px solid #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '10px',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#10B981',
                fontSize: '20px',
                flexShrink: 0,
              }}
            >
              🏛️
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '6px',
                    fontSize: '10px',
                    fontWeight: 900,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    backgroundColor: '#10B981',
                    color: '#000000',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    fontFamily: 'monospace',
                  }}
                >
                  TNPSC 200-POINT ROSTER ENGINE • ACT 45/1994
                </span>
                <span style={{ fontSize: '11px', color: '#FCD34D', fontWeight: 700 }}>
                  {isTa ? 'அரசாணை நிலை எண். 55-ன் படி' : 'G.O. Ms. No. 55 Compliant'}
                </span>
              </div>
              <h2 id={titleId} className="font-headline" style={{ fontSize: '17px', fontWeight: 900, color: '#FFFFFF', margin: '3px 0 0', letterSpacing: '0.01em', lineHeight: 1.3 }}>
                {isTa
                  ? 'மாநில இடஒதுக்கீட்டு தரவரிசை & 200-புள்ளி சுழற்சி முன்கணிப்பான்'
                  : 'Tamil Nadu 69% Reservation & 200-Point Roster Engine'}
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-yellow"
                style={{
                  padding: '8px 14px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  fontWeight: 800,
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                ← {isTa ? 'முகப்புக்குத் திரும்பு' : 'Back to Dashboard'}
              </button>
            )}
            {!asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-dark"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '16px',
                }}
                aria-label="Close modal"
                title="Close (Esc)"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            backgroundColor: '#050811',
            borderBottom: '3px solid #000000',
            overflowX: 'auto',
          }}
        >
          {[
            { id: 'overview', icon: '📊', label: isTa ? 'தரவரிசை & பணி ஒதுக்கீடு' : 'Rank & Service Allocation' },
            { id: 'roster', icon: '🏛️', label: isTa ? '200-புள்ளி சுழற்சி முறை' : '200-Point Statutory Roster' },
            { id: 'districts', icon: '🗺️', label: isTa ? '38 மாவட்ட கட்-ஆஃப்' : '38-District Cutoff Index' },
            { id: 'memo', icon: '📜', label: isTa ? 'கலந்தாய்வு அழைப்புக் கடிதம்' : 'Counseling Call Memo' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={isActive ? "codedex-btn codedex-btn-green" : "codedex-btn codedex-btn-dark"}
                style={{
                  padding: '7px 14px',
                  fontWeight: 800,
                  fontSize: '12px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Top Inputs Card */}
          <div
            className="codedex-card"
            style={{
              backgroundColor: 'var(--codedex-surface, #0A0F1D)',
              borderRadius: '12px',
              padding: '16px',
              border: '3px solid #000000',
              boxShadow: '4px 4px 0px #000000',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            {/* Row 1: Target Exam, Community, District */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Target Exam
                </label>
                <div style={{ display: 'flex', gap: '6px', backgroundColor: '#070B14', padding: '4px', borderRadius: '8px', border: '2px solid #000000' }}>
                  {(['group1', 'group2', 'group4'] as const).map((ex) => (
                    <button
                      key={ex}
                      onClick={() => {
                        setTargetExam(ex);
                        setScore(ex === 'group1' ? 236 : ex === 'group2' ? 248 : 256);
                      }}
                      className={targetExam === ex ? 'codedex-btn codedex-btn-green' : 'codedex-btn codedex-btn-dark'}
                      style={{
                        flex: 1,
                        padding: '6px',
                        fontSize: '11px',
                        fontWeight: 800,
                        borderRadius: '6px',
                        cursor: 'pointer',
                        border: '2px solid #000000',
                      }}
                    >
                      {ex === 'group1' ? 'Group 1' : ex === 'group2' ? 'Group 2' : 'Group 4'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Community Category (69% Roster)
                </label>
                <select
                  value={community}
                  onChange={(e) => setCommunity(e.target.value as CommunityCategory)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    backgroundColor: '#070B14',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    color: '#34D399',
                    fontSize: '12px',
                    fontWeight: 800,
                    outline: 'none',
                  }}
                >
                  <option value="OC">OC - Open Competition (31%)</option>
                  <option value="BC">BC - Backward Class (26.5%)</option>
                  <option value="BCM">BCM - Backward Class Muslim (3.5%)</option>
                  <option value="MBC">MBC / DNC (20%)</option>
                  <option value="SC">SC - Scheduled Caste (15%)</option>
                  <option value="SCA">SCA - Arunthathiyar (3%)</option>
                  <option value="ST">ST - Scheduled Tribe (1%)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Revenue District
                </label>
                <select
                  value={districtId}
                  onChange={(e) => setDistrictId(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    backgroundColor: '#070B14',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    color: '#F8FAFC',
                    fontSize: '12px',
                    fontWeight: 700,
                    outline: 'none',
                  }}
                >
                  {TN_38_DISTRICTS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.nameEn} ({d.nameTa}) — {d.zone}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 2: Score Slider & Quota Checkboxes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#CBD5E1' }}>
                  {isTa ? 'உங்கள் மாதிரி மதிப்பெண்:' : 'Simulated Score:'}
                </span>
                <span style={{ fontSize: '16px', fontWeight: 900, color: '#34D399', fontFamily: 'monospace' }}>
                  {score} / {examModel.totalMarks} Marks
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={examModel.totalMarks}
                value={score}
                onChange={(e) => handleScoreChange(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#10B981', cursor: 'pointer' }}
              />

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginTop: '4px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: '#E2E8F0', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={isPstm}
                    onChange={(e) => setIsPstm(e.target.checked)}
                    style={{ accentColor: '#10B981' }}
                  />
                  <span><strong>PSTM</strong> (20% Tamil Medium Reservation)</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: '#E2E8F0', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={gender === 'female'}
                    onChange={(e) => setGender(e.target.checked ? 'female' : 'male')}
                    style={{ accentColor: '#10B981' }}
                  />
                  <span><strong>Women Quota</strong> (30% Horizontal)</span>
                </label>
              </div>
            </div>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Stat Cards Matrix */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                {/* SMR Card */}
                <div
                  className="codedex-card-raised"
                  style={{
                    backgroundColor: 'var(--codedex-surface, #0A0F1D)',
                    border: '3px solid #000000',
                    borderRadius: '12px',
                    padding: '16px',
                    boxShadow: '4px 4px 0px #000000',
                  }}
                >
                  <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800, textTransform: 'uppercase' }}>
                    Statewide Merit Rank (SMR)
                  </div>
                  <div style={{ fontSize: '28px', fontWeight: 900, color: '#34D399', fontFamily: 'monospace', margin: '4px 0' }}>
                    #{calculation.projectedStateRank}
                  </div>
                  <div style={{ fontSize: '11px', color: '#6EE7B7', fontWeight: 700 }}>
                    Top {calculation.percentile}% in State ({calculation.totalCandidates.toLocaleString()} candidates)
                  </div>
                </div>

                {/* CMR Card */}
                <div
                  className="codedex-card-raised"
                  style={{
                    backgroundColor: 'var(--codedex-surface, #0A0F1D)',
                    border: '3px solid #000000',
                    borderRadius: '12px',
                    padding: '16px',
                    boxShadow: '4px 4px 0px #000000',
                  }}
                >
                  <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800, textTransform: 'uppercase' }}>
                    Community Merit Rank ({community})
                  </div>
                  <div style={{ fontSize: '28px', fontWeight: 900, color: '#FCD34D', fontFamily: 'monospace', margin: '4px 0' }}>
                    #{calculation.communityRank}
                  </div>
                  <div style={{ fontSize: '11px', color: '#FDE68A', fontWeight: 700 }}>
                    In {quotaMeta.percentage}% Quota Pool
                  </div>
                </div>

                {/* Cutoff Status */}
                <div
                  className="codedex-card-raised"
                  style={{
                    backgroundColor: 'var(--codedex-surface, #0A0F1D)',
                    border: '3px solid #000000',
                    borderRadius: '12px',
                    padding: '16px',
                    boxShadow: '4px 4px 0px #000000',
                  }}
                >
                  <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800, textTransform: 'uppercase' }}>
                    Zone & Safety Margin
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: 900, color: scoreDiff >= 0 ? '#34D399' : '#EF4444', margin: '8px 0' }}>
                    {scoreDiff >= 0 ? `+${scoreDiff} Marks Safe` : `${scoreDiff} Marks Below`}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94A3B8' }}>
                    Projected Cutoff: {projectedCutoff} Marks
                  </div>
                </div>
              </div>

              {/* Service Cadre Allocation Meter */}
              <div
                className="codedex-card"
                style={{
                  backgroundColor: 'var(--codedex-surface, #0A0F1D)',
                  border: '3px solid #000000',
                  borderRadius: '12px',
                  padding: '18px',
                  boxShadow: '4px 4px 0px #000000',
                }}
              >
                <div style={{ fontSize: '13px', fontWeight: 900, color: '#FFFFFF', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>🎯</span>
                  <span>Post Allocation Probabilities (பதவி வாரியான ஒதுக்கீடு வாய்ப்புகள்)</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {calculation.probablePosts.map((post, idx) => (
                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 700 }}>
                        <span style={{ color: '#E2E8F0' }}>{isTa ? post.titleTa : post.titleEn}</span>
                        <span style={{ color: post.probabilityPercentage > 75 ? '#34D399' : post.probabilityPercentage > 40 ? '#FCD34D' : '#EF4444', fontFamily: 'monospace', fontWeight: 900 }}>
                          {post.probabilityPercentage}% Chance ({post.status})
                        </span>
                      </div>
                      <div style={{ height: '10px', width: '100%', backgroundColor: '#070B14', borderRadius: '999px', overflow: 'hidden', border: '1.5px solid #000000' }}>
                        <div
                          style={{
                            height: '100%',
                            width: `${post.probabilityPercentage}%`,
                            backgroundColor: post.probabilityPercentage > 75 ? '#059669' : post.probabilityPercentage > 40 ? '#D97706' : '#DC2626',
                            borderRadius: '999px',
                            transition: 'width 0.4s ease',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: 200-POINT STATUTORY ROSTER */}
          {activeTab === 'roster' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {['ALL', 'GT', 'BC', 'MBC', 'SC', 'SCA', 'ST', 'BCM'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setRosterCategoryFilter(cat)}
                      className={rosterCategoryFilter === cat ? 'codedex-btn codedex-btn-green' : 'codedex-btn codedex-btn-dark'}
                      style={{
                        padding: '4px 10px',
                        fontSize: '11px',
                        fontWeight: 800,
                        borderRadius: '6px',
                        cursor: 'pointer',
                        border: '2px solid #000000',
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    onClick={() => setRosterViewMode('qualified')}
                    className={rosterViewMode === 'qualified' ? 'codedex-btn codedex-btn-gold' : 'codedex-btn codedex-btn-dark'}
                    style={{
                      padding: '4px 12px',
                      fontSize: '11px',
                      fontWeight: 800,
                      borderRadius: '6px',
                      cursor: 'pointer',
                      border: '2px solid #000000',
                    }}
                  >
                    My Qualifying Turns ({calculation.qualifyingRosterTurns.length})
                  </button>
                  <button
                    onClick={() => setRosterViewMode('all')}
                    className={rosterViewMode === 'all' ? 'codedex-btn codedex-btn-gold' : 'codedex-btn codedex-btn-dark'}
                    style={{
                      padding: '4px 12px',
                      fontSize: '11px',
                      fontWeight: 800,
                      borderRadius: '6px',
                      cursor: 'pointer',
                      border: '2px solid #000000',
                    }}
                  >
                    All 200 Statutory Turns
                  </button>
                </div>
              </div>

              {/* Roster Turns Table */}
              <div
                className="codedex-card"
                style={{
                  border: '3px solid #000000',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  boxShadow: '4px 4px 0px #000000',
                  backgroundColor: 'var(--codedex-surface, #0A0F1D)',
                }}
              >
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#1E293B', color: '#94A3B8', textAlign: 'left', fontSize: '11px', textTransform: 'uppercase', borderBottom: '2px solid #000000' }}>
                      <th style={{ padding: '8px 12px' }}>Turn #</th>
                      <th style={{ padding: '8px 12px' }}>Statutory Category</th>
                      <th style={{ padding: '8px 12px' }}>Quota Specification</th>
                      <th style={{ padding: '8px 12px' }}>PSTM</th>
                      <th style={{ padding: '8px 12px' }}>Women</th>
                      <th style={{ padding: '8px 12px' }}>Qualification</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedRosterTurns.slice(0, 50).map((turn) => {
                      const isEligible = calculation.qualifyingRosterTurns.some((t) => t.turnNumber === turn.turnNumber);
                      return (
                        <tr
                          key={turn.turnNumber}
                          style={{
                            borderBottom: '1px solid #1E293B',
                            backgroundColor: isEligible ? 'rgba(16, 185, 129, 0.08)' : '#0F172A',
                          }}
                        >
                          <td style={{ padding: '8px 12px', fontFamily: 'monospace', fontWeight: 900, color: '#34D399' }}>
                            #{turn.turnNumber}
                          </td>
                          <td style={{ padding: '8px 12px', fontWeight: 800, color: '#FCD34D' }}>
                            {turn.category}
                          </td>
                          <td style={{ padding: '8px 12px', color: '#E2E8F0' }}>
                            {turn.quotaTitleEn}
                          </td>
                          <td style={{ padding: '8px 12px', color: turn.isHorizontalPstm ? '#34D399' : '#64748B' }}>
                            {turn.isHorizontalPstm ? 'YES (20%)' : '—'}
                          </td>
                          <td style={{ padding: '8px 12px', color: turn.isHorizontalWomen ? '#F472B6' : '#64748B' }}>
                            {turn.isHorizontalWomen ? 'YES (30%)' : '—'}
                          </td>
                          <td style={{ padding: '8px 12px', fontWeight: 700, color: isEligible ? '#34D399' : '#94A3B8' }}>
                            {isEligible ? '✓ Eligible' : 'Quota Reserved'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: 38-DISTRICT CUTOFF INDEX */}
          {activeTab === 'districts' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {['ALL', 'North', 'South', 'West', 'Central'].map((z) => (
                  <button
                    key={z}
                    onClick={() => setSelectedZone(z)}
                    className={selectedZone === z ? 'codedex-btn codedex-btn-green' : 'codedex-btn codedex-btn-dark'}
                    style={{
                      padding: '4px 12px',
                      fontSize: '11px',
                      fontWeight: 800,
                      borderRadius: '6px',
                      cursor: 'pointer',
                      border: '2px solid #000000',
                    }}
                  >
                    {z} Zone
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
                {displayedDistricts.map((d) => (
                  <div
                    key={d.id}
                    className="codedex-card"
                    style={{
                      backgroundColor: 'var(--codedex-surface, #0A0F1D)',
                      border: districtId === d.id ? '3px solid #10B981' : '2px solid #000000',
                      boxShadow: districtId === d.id ? '4px 4px 0px #10B981' : '3px 3px 0px #000000',
                      borderRadius: '10px',
                      padding: '12px 14px',
                      cursor: 'pointer',
                    }}
                    onClick={() => setDistrictId(d.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '13px' }}>{d.nameEn}</span>
                      <span style={{ fontSize: '10px', color: '#94A3B8', padding: '1px 6px', borderRadius: '4px', backgroundColor: '#1E293B', border: '1px solid #000000' }}>
                        {d.zone}
                      </span>
                    </div>
                    <div style={{ fontSize: '11px', color: '#6EE7B7', marginTop: '4px', fontWeight: 700 }}>
                      Cutoff Variance: {d.historicCutoffModifier >= 0 ? `+${d.historicCutoffModifier}` : d.historicCutoffModifier} Marks
                    </div>
                    <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: '2px' }}>
                      Competition Index: {d.competitivenessIndex}x ({d.aspirantDensity})
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: COUNSELING CALL MEMO */}
          {activeTab === 'memo' && (
            <div
              className="codedex-card-raised"
              style={{
                backgroundColor: '#FFFFFF',
                color: '#1E1E1E',
                borderRadius: '8px',
                padding: '28px',
                border: '4px solid #000000',
                boxShadow: '8px 8px 0px #000000',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <div style={{ textAlign: 'center', borderBottom: '3px solid #065F46', paddingBottom: '12px' }}>
                <div className="font-headline" style={{ fontSize: '16px', fontWeight: 900, color: '#065F46', letterSpacing: '0.04em' }}>
                  TAMIL NADU PUBLIC SERVICE COMMISSION
                </div>
                <div style={{ fontSize: '12px', fontWeight: 800, color: '#1E1E1E' }}>
                  TNPSC ROAD, PARK TOWN, CHENNAI - 600 003
                </div>
                <div style={{ fontSize: '13px', fontWeight: 900, color: '#047857', marginTop: '6px' }}>
                  PROVISIONAL COUNSELING & CERTIFICATE VERIFICATION CALL MEMORANDUM
                </div>
                <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'monospace' }}>
                  MEMO NO. TNPSC/CCSE2/2026/SMR-78 | DATED: 15-08-2026
                </div>
              </div>

              <div style={{ fontSize: '12px', lineHeight: 1.6 }}>
                <p>
                  To Candidate: <strong>{currentUser?.name || 'K. SATHISH KUMAR'}</strong> (Reg. No: <strong>2401089204</strong>)
                </p>
                <p style={{ marginTop: '6px' }}>
                  You are hereby informed that based on your performance in the Written Examination (Marks: <strong>{score}</strong>, Statewide Merit Rank: <strong>#{calculation.projectedStateRank}</strong>, Community Rank: <strong>#{calculation.communityRank}</strong> in {community}), you are provisionally shortlisted for <strong>Phase-I Certificate Verification & Counseling</strong> for appointment to Group-II Posts.
                </p>
              </div>

              <div style={{ border: '2px solid #065F46', borderRadius: '6px', padding: '12px', backgroundColor: '#F0FDF4', fontSize: '11.5px', boxShadow: '2px 2px 0px #000000' }}>
                <div style={{ fontWeight: 800, color: '#065F46', marginBottom: '6px' }}>COUNSELING SCHEDULE:</div>
                <div>• Date: <strong>22-09-2026 at 09:00 AM</strong></div>
                <div>• Venue: <strong>TNPSC Office Auditorium, Frazer Bridge Road, VOC Nagar, Chennai - 600003</strong></div>
                <div>• Priority Roster Turn: <strong>Turn #{calculation.qualifyingRosterTurns[0]?.turnNumber || 1} ({community} General / PSTM)</strong></div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '2px solid #CBD5E1', paddingTop: '12px', fontSize: '11px' }}>
                <div>
                  <div style={{ fontWeight: 800 }}>Secretary & Controller of Examinations</div>
                  <div style={{ color: '#64748B' }}>Tamil Nadu Public Service Commission</div>
                </div>
                <div style={{ textAlign: 'right', fontFamily: 'monospace', color: '#059669', fontWeight: 800 }}>
                  [CONFIRMED CANDIDATE COPY]
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
