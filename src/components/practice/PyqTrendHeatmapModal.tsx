/**
 * ASPIRE1 — 12-YEAR PYQ FORENSIC TREND ENGINE & MICRO-TOPIC HEATMAP MODAL (2014–2026)
 * Interactive deep-dive into recurring question patterns, cognitive traps,
 * examiner probability forecast, and authentic previous year questions.
 */

import React, { useState } from 'react';
import {
  Flame,
  Search,
  Filter,
  BarChart3,
  AlertTriangle,
  BookOpen,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  X,
  Target,
  Clock,
  Zap,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PyqTrendService } from '../../services/pyqTrendService';
import {
  ExaminerYieldTier,
  MicroTopicForensic,
  PyqExamCadre,
  QuestionArchetype,
  UnitWeightageSummary,
} from '../../types/pyqTrend';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface PyqTrendHeatmapModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const PyqTrendHeatmapModal: React.FC<PyqTrendHeatmapModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  // Navigation & Filtering States
  const [activeTab, setActiveTab] = useState<'HEATMAP' | 'WEIGHTAGE' | 'TRAPS'>('HEATMAP');
  const [selectedCadre, setSelectedCadre] = useState<PyqExamCadre>('ALL');
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const [selectedYieldTier, setSelectedYieldTier] = useState<ExaminerYieldTier | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  // Sample Question Practice State
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [revealedRationale, setRevealedRationale] = useState<boolean>(false);

  if (!isOpen && !asPage) return null;

  const unitSummaries: UnitWeightageSummary[] = PyqTrendService.getUnitSummaries();
  const filteredTopics: MicroTopicForensic[] = PyqTrendService.getFilteredTopics({
    cadre: selectedCadre,
    unitNumber: selectedUnit,
    yieldTier: selectedYieldTier,
    archetype: 'ALL',
    searchQuery,
  });

  const overallStats = PyqTrendService.getOverallStats();
  const selectedTopic = selectedTopicId
    ? PyqTrendService.getTopicById(selectedTopicId)
    : filteredTopics[0] || null;

  const handleSelectTopic = (topic: MicroTopicForensic) => {
    arcadeAudio.play('click');
    setSelectedTopicId(topic.id);
    setSelectedOption(null);
    setRevealedRationale(false);
  };

  const handleAnswerSelect = (optionKey: string, isCorrect: boolean) => {
    setSelectedOption(optionKey);
    setRevealedRationale(true);
    if (isCorrect) {
      arcadeAudio.play('correct');
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  const getTierColor = (tier: ExaminerYieldTier) => {
    switch (tier) {
      case 'ULTRA_HIGH':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      case 'HIGH':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'MODERATE':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div
      className={
        asPage
          ? "w-full mx-auto pb-12 flex flex-col"
          : "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      }
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
    >
      <div
        className={
          asPage
            ? "relative w-full flex flex-col"
            : "codedex-card-raised relative w-full max-w-6xl flex flex-col border-2 border-black rounded-2xl overflow-hidden max-h-[92vh] shadow-[10px_10px_0px_#000]"
        }
        style={{
          background: asPage ? 'transparent' : 'var(--bg-surface)',
          color: 'var(--text-primary)',
        }}
      >
        
        {/* HEADER */}
        <div
          className="flex flex-wrap items-center justify-between gap-3"
          style={{
            padding: asPage ? '12px 4px 14px 4px' : '16px 20px',
            borderBottom: asPage ? '1px solid var(--border-subtle)' : '2px solid #000000',
            background: asPage ? 'transparent' : 'var(--bg-elevated)',
          }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#E09F3E] to-[#B56E14] text-black border-2 border-black shadow-[2px_2px_0px_#000]">
              <Flame size={22} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-headline text-lg font-black tracking-wide" style={{ color: 'var(--text-primary)' }}>
                  {isTamil
                    ? '12-ஆண்டு முந்தைய தேர்வு வினாக்கள் (PYQ) தடயவியல் பகுப்பாய்வு (2014–2026)'
                    : '12-Year PYQ Forensic Trend Engine & Heatmap (2014–2026)'}
                </h2>
                <span className="codedex-pill bg-[#E05A47] text-white text-[10px] font-mono font-black">
                  {isTamil ? 'உயர் நிகழ்தகவு' : 'Examiner Forecast'}
                </span>
              </div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {isTamil
                  ? 'TNPSC பொது அறிவு 10 அலகுகளின் மீள்நிகழ்வு முறைமைகள், பொறி வினாக்கள் மற்றும் 2026 தேர்வு கணிப்புகள்'
                  : 'Recurrence frequency, cognitive traps, and likelihood matrix across 10 General Studies Units'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-gold px-3.5 py-1.5 rounded-xl border-2 border-black font-headline text-xs font-black flex items-center gap-1.5 shadow-[2.5px_2.5px_0px_#000] cursor-pointer"
              >
                <span>←</span>
                <span>{isTamil ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
              </button>
            )}

            {!asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-dark p-2 text-slate-300 hover:text-white"
                title="Close"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* STATS STRIP: Clean Responsive KPI Cards */}
        <div
          className="aspire-grid-4"
          style={{
            gap: '10px',
            padding: asPage ? '14px 4px' : '12px 20px',
            borderBottom: asPage ? '1px solid var(--border-subtle)' : '2px solid #000000',
            background: 'transparent',
            fontSize: '12px',
          }}
        >
          <div className="codedex-card" style={{ padding: '10px 12px', borderRadius: '12px', background: 'var(--bg-surface)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <TrendingUp size={18} style={{ color: 'var(--accent-crimson)', flexShrink: 0 }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '10px', fontFamily: 'var(--font-family-mono)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {isTamil ? 'மீள்நிகழ்வு தலைப்புகள்' : 'Analyzed Micro-Topics'}
              </span>
              <span style={{ fontFamily: 'var(--font-family-mono)', fontWeight: 900, color: 'var(--text-primary)', fontSize: '14px' }}>
                {overallStats.totalTopics} {isTamil ? 'தலைப்புகள்' : 'Key Domains'}
              </span>
            </div>
          </div>

          <div className="codedex-card" style={{ padding: '10px 12px', borderRadius: '12px', background: 'var(--bg-surface)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Flame size={18} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '10px', fontFamily: 'var(--font-family-mono)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {isTamil ? 'அதி-உயர் நிகழ்தகவு (≥90%)' : 'Ultra-High Yield Topics'}
              </span>
              <span style={{ fontFamily: 'var(--font-family-mono)', fontWeight: 900, color: 'var(--accent-gold)', fontSize: '14px' }}>
                {overallStats.ultraHighCount} {isTamil ? 'தலைப்புகள்' : 'Topics'}
              </span>
            </div>
          </div>

          <div className="codedex-card" style={{ padding: '10px 12px', borderRadius: '12px', background: 'var(--bg-surface)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Target size={18} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '10px', fontFamily: 'var(--font-family-mono)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {isTamil ? 'சராசரி திரும்பும் வாய்ப்பு' : 'Avg Recurrence Rate'}
              </span>
              <span style={{ fontFamily: 'var(--font-family-mono)', fontWeight: 900, color: 'var(--accent-emerald)', fontSize: '14px' }}>
                {overallStats.avgRepeatProbability}%
              </span>
            </div>
          </div>

          <div className="codedex-card" style={{ padding: '10px 12px', borderRadius: '12px', background: 'var(--bg-surface)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Clock size={18} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '10px', fontFamily: 'var(--font-family-mono)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {isTamil ? 'ஆராய்ந்த கால அளவு' : 'Covered Timeline'}
              </span>
              <span style={{ fontFamily: 'var(--font-family-mono)', fontWeight: 900, color: 'var(--accent-cyan)', fontSize: '14px' }}>
                2014 – 2026 (12 Years)
              </span>
            </div>
          </div>
        </div>

        {/* NAVIGATION TABS: Codédex Clicky Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto"
          style={{
            padding: asPage ? '12px 4px' : '10px 20px',
            borderBottom: asPage ? '1px solid var(--border-subtle)' : '2px solid #000000',
            background: 'transparent',
          }}
        >
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setActiveTab('HEATMAP');
            }}
            className={`codedex-btn px-4 py-2 text-xs font-headline font-bold flex items-center gap-2 ${
              activeTab === 'HEATMAP'
                ? 'codedex-btn-gold text-black'
                : 'codedex-btn-dark text-slate-300'
            }`}
          >
            <Flame size={14} />
            <span>{isTamil ? 'மீள்நிகழ்வு வரைபடம் (Heatmap)' : 'Recurrence Heatmap & Forecast'}</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              setActiveTab('WEIGHTAGE');
            }}
            className={`codedex-btn px-4 py-2 text-xs font-headline font-bold flex items-center gap-2 ${
              activeTab === 'WEIGHTAGE'
                ? 'codedex-btn-cyan text-black'
                : 'codedex-btn-dark text-slate-300'
            }`}
          >
            <BarChart3 size={14} />
            <span>{isTamil ? '10-அலகுகள் மதிப்பெண் பரிணாமம்' : '10-Unit Weightage Evolution'}</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              setActiveTab('TRAPS');
            }}
            className={`codedex-btn px-4 py-2 text-xs font-headline font-bold flex items-center gap-2 ${
              activeTab === 'TRAPS'
                ? 'codedex-btn-purple text-white'
                : 'codedex-btn-dark text-slate-300'
            }`}
          >
            <AlertTriangle size={14} />
            <span>{isTamil ? 'தேர்வாணைய பொறிகள் ஆய்வகம்' : 'Cognitive Trap Forensics'}</span>
          </button>
        </div>

        {/* MAIN BODY CONTENT */}
        <div
          className="flex-1 overflow-y-auto space-y-5"
          style={{ padding: asPage ? '16px 4px' : '20px', background: 'transparent' }}
        >
          
          {/* TAB 1: HEATMAP & EXAMINER FORECAST */}
          {activeTab === 'HEATMAP' && (
            <div className="space-y-4">
              
              {/* FILTERS TOOLBAR */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl"
                style={{
                  padding: '12px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {/* Search Input */}
                <div style={{ position: 'relative', flex: '1 1 240px', minWidth: '220px' }}>
                  <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isTamil
                        ? 'தலைப்பு, வினாக்கள் அல்லது அலகுகளைத் தேடுக...'
                        : 'Search micro-topics, concepts, or units...'
                    }
                    style={{
                      width: '100%',
                      paddingLeft: '36px',
                      paddingRight: '12px',
                      paddingTop: '8px',
                      paddingBottom: '8px',
                      fontSize: '12px',
                      background: 'var(--bg-elevated)',
                      border: '1.5px solid var(--border-medium)',
                      borderRadius: '10px',
                      color: 'var(--text-primary)',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                {/* Cadre Filter */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, marginRight: '2px' }}>
                    {isTamil ? 'பிரிவு:' : 'Cadre:'}
                  </span>
                  {(['ALL', 'GROUP_1', 'GROUP_2', 'GROUP_4'] as PyqExamCadre[]).map((cadre) => (
                    <button
                      key={cadre}
                      onClick={() => {
                        arcadeAudio.play('click');
                        setSelectedCadre(cadre);
                      }}
                      className={`codedex-btn ${selectedCadre === cadre ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                      style={{
                        padding: '5px 11px',
                        fontSize: '11px',
                        borderRadius: '8px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {cadre === 'ALL'
                        ? isTamil ? 'அனைத்தும்' : 'All'
                        : cadre === 'GROUP_1' ? 'Group 1'
                        : cadre === 'GROUP_2' ? 'Group 2/2A'
                        : 'Group 4'}
                    </button>
                  ))}
                </div>

                {/* Yield Tier Filter */}
                <div className="flex items-center gap-1.5">
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700 }}>
                    {isTamil ? 'நிகழ்தகவு:' : 'Yield:'}
                  </span>
                  <select
                    value={selectedYieldTier}
                    onChange={(e) => {
                      arcadeAudio.play('click');
                      setSelectedYieldTier(e.target.value as ExaminerYieldTier | 'ALL');
                    }}
                    style={{
                      padding: '6px 10px',
                      fontSize: '11px',
                      background: 'var(--bg-elevated)',
                      border: '1.5px solid var(--border-medium)',
                      borderRadius: '8px',
                      color: 'var(--text-primary)',
                      outline: 'none',
                    }}
                  >
                    <option value="ALL">{isTamil ? 'அனைத்து அடுக்குகள்' : 'All Tiers'}</option>
                    <option value="ULTRA_HIGH">{isTamil ? 'அதி-உயர் (≥90%)' : 'Ultra-High (≥90%)'}</option>
                    <option value="HIGH">{isTamil ? 'உயர் (80-89%)' : 'High (80-89%)'}</option>
                    <option value="MODERATE">{isTamil ? 'மிதமான (70-79%)' : 'Moderate (70-79%)'}</option>
                  </select>
                </div>
              </div>

              {/* UNIT PILL SELECTOR */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1.5">
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    setSelectedUnit(null);
                  }}
                  className={`codedex-btn ${selectedUnit === null ? 'codedex-btn-cyan' : 'codedex-btn-dark'}`}
                  style={{
                    padding: '6px 14px',
                    fontSize: '11px',
                    borderRadius: '10px',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {isTamil ? 'அனைத்து 10 அலகுகள்' : 'All 10 Units'}
                </button>
                {unitSummaries.map((unit) => (
                  <button
                    key={unit.unitNumber}
                    onClick={() => {
                      arcadeAudio.play('click');
                      setSelectedUnit(unit.unitNumber);
                    }}
                    className={`codedex-btn ${
                      selectedUnit === unit.unitNumber
                        ? 'codedex-btn-cyan'
                        : 'codedex-btn-dark'
                    }`}
                    style={{
                      padding: '6px 12px',
                      fontSize: '11px',
                      borderRadius: '10px',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}
                  >
                    Unit {unit.unitNumber}: {isTamil ? unit.unitNameTa : unit.unitNameEn}
                  </button>
                ))}
              </div>

              {/* SPLIT VIEW: TOPIC HEATMAP LIST & DETAILED FORENSIC DOSSIER */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                
                {/* LEFT COLUMN: HEATMAP TOPIC CARDS (5 cols) */}
                <div className="lg:col-span-5 space-y-3 max-h-[580px] overflow-y-auto pr-1">
                  {filteredTopics.length === 0 ? (
                    <div
                      className="p-8 text-center rounded-lg text-slate-400 text-xs font-mono codedex-card"
                      style={{ background: '#141B2D', border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
                    >
                      {isTamil
                        ? 'பொருத்தமான தலைப்புகள் எதுவும் காணப்படவில்லை.'
                        : 'No recurring topics matched your current filter criteria.'}
                    </div>
                  ) : (
                    filteredTopics.map((topic) => {
                      const isSelected = selectedTopic?.id === topic.id;
                      return (
                        <div
                          key={topic.id}
                          onClick={() => handleSelectTopic(topic)}
                          className="codedex-card p-3.5 cursor-pointer transition-all"
                          style={{
                            background: isSelected ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                            border: isSelected ? '2px solid var(--accent-gold)' : '2px solid #000000',
                            boxShadow: isSelected ? '4px 4px 0px #000000, 0 0 16px var(--accent-gold-glow)' : '2px 2px 0px #000000',
                            transform: isSelected ? 'translate(-1px, -1px)' : 'none',
                          }}
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <span className="codedex-pill codedex-pill-cyan text-[10px] px-2 py-0.5">
                              Unit {topic.unitNumber}
                            </span>
                            <span
                              className={`codedex-pill text-[10px] px-2 py-0.5 ${
                                topic.yieldTier === 'ULTRA_HIGH'
                                  ? 'codedex-pill-red'
                                  : topic.yieldTier === 'HIGH'
                                  ? 'codedex-pill-gold'
                                  : 'codedex-pill-green'
                              }`}
                            >
                              {topic.repeatProbabilityPercent}% {isTamil ? 'வாய்ப்பு' : 'Likelihood'}
                            </span>
                          </div>

                          <h3 className="text-xs font-bold text-white mb-1">
                            {isTamil ? topic.topicNameTa : topic.topicNameEn}
                          </h3>
                          <p className="text-[11px] text-slate-400 line-clamp-1 mb-2 font-mono">
                            {topic.subtopic}
                          </p>

                          {/* RECURRENCE YEARS PILLS */}
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] text-slate-400 font-mono font-bold">
                              {isTamil ? 'ஆண்டுகள்:' : 'Years:'}
                            </span>
                            {topic.yearsAppeared.map((yr) => (
                              <span
                                key={yr}
                                className="codedex-pill text-[9px] font-mono px-1.5 py-0.2"
                                style={{ background: '#0B0F1C', color: '#FFC759', border: '1px solid #000' }}
                              >
                                {yr}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* RIGHT COLUMN: DETAILED FORENSIC DOSSIER & QUESTION LAB (7 cols) */}
                <div className="lg:col-span-7">
                  {selectedTopic ? (
                    <div
                      className="p-4 sm:p-5 rounded-xl space-y-4 codedex-card-raised"
                      style={{ background: 'var(--bg-surface)', border: '2.5px solid #000000', boxShadow: '6px 6px 0px #000000' }}
                    >
                      {/* Topic Header & Probability Gauge */}
                      <div
                        className="flex items-start justify-between gap-3 pb-3 border-b-2"
                        style={{ borderColor: '#000000' }}
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="codedex-pill codedex-pill-gold text-[10px] px-2 py-0.5">
                              Unit {selectedTopic.unitNumber} • {isTamil ? selectedTopic.unitNameTa : selectedTopic.unitNameEn}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400">
                              {selectedTopic.totalOccurrences} {isTamil ? 'முறை கேட்கப்பட்டது' : 'Historical Occurrences'}
                            </span>
                          </div>
                          <h2 className="text-base sm:text-lg font-black text-white tracking-wide">
                            {isTamil ? selectedTopic.topicNameTa : selectedTopic.topicNameEn}
                          </h2>
                          <p className="text-xs text-slate-300 mt-0.5 font-mono">
                            {selectedTopic.subtopic}
                          </p>
                        </div>

                        <div
                          className="text-right p-2.5 rounded-lg codedex-card"
                          style={{ background: '#0B0F1C', border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
                        >
                          <span className="text-[10px] text-slate-400 block font-mono uppercase font-bold">
                            {isTamil ? '2026 வாய்ப்பு' : '2026 Forecast'}
                          </span>
                          <span className="text-2xl font-black text-[#FF5757] font-mono">
                            {selectedTopic.repeatProbabilityPercent}%
                          </span>
                        </div>
                      </div>

                      {/* COGNITIVE TRAP BOX */}
                      {selectedTopic.traps.length > 0 && (
                        <div
                          className="p-3.5 rounded-lg space-y-2 codedex-card"
                          style={{
                            background: '#2A151C',
                            border: '2px solid #FF5757',
                            boxShadow: '3px 3px 0px #000000',
                          }}
                        >
                          <div className="flex items-center gap-2 text-[#FF5757] font-black text-xs uppercase tracking-wider">
                            <AlertTriangle size={15} />
                            <span>
                              {isTamil ? 'தேர்வாணையரின் பொறி முறை:' : 'Examiner Trap Architecture:'}{' '}
                              {isTamil ? selectedTopic.traps[0].trapNameTa : selectedTopic.traps[0].trapNameEn}
                            </span>
                          </div>
                          <p className="text-xs text-slate-200 leading-relaxed font-sans">
                            {isTamil ? selectedTopic.traps[0].patternDescriptionTa : selectedTopic.traps[0].patternDescriptionEn}
                          </p>
                          <div
                            className="p-2 rounded mt-1 flex items-start gap-2 text-xs text-[#3BCA6D] font-bold"
                            style={{ background: '#0E2319', border: '1.5px solid #3BCA6D', boxShadow: '2px 2px 0px #000000' }}
                          >
                            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#3BCA6D]" />
                            <span>
                              <strong className="text-white uppercase">{isTamil ? 'தடுக்கும் வழிமுறை:' : 'Neutralization Rule:'}</strong>{' '}
                              {isTamil ? selectedTopic.traps[0].avoidanceStrategyTa : selectedTopic.traps[0].avoidanceStrategyEn}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* AUTHENTIC SAMPLE QUESTION LAB */}
                      <div
                        className="p-4 rounded-xl space-y-3.5 codedex-card"
                        style={{ background: '#0B0F1C', border: '2px solid #000000', boxShadow: '4px 4px 0px #000000' }}
                      >
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                          <div className="flex items-center gap-2">
                            <Zap size={15} className="text-[#FFC759]" />
                            <span className="text-xs font-black text-white uppercase tracking-wider">
                              {isTamil ? 'உண்மையான முந்தைய தேர்வு வினா' : 'Authentic Previous Exam Question'}
                            </span>
                          </div>
                          <span className="codedex-pill codedex-pill-dark text-[10px] font-mono px-2 py-0.5">
                            {selectedTopic.sampleQuestion.cadre} • {selectedTopic.sampleQuestion.year}
                          </span>
                        </div>

                        {/* Question Stem */}
                        <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-bold">
                          "{isTamil ? selectedTopic.sampleQuestion.stemTa : selectedTopic.sampleQuestion.stemEn}"
                        </p>

                        {/* Options: CHUNKY CODEDEX TACTILE BUTTONS */}
                        <div className="space-y-2 pt-1">
                          {selectedTopic.sampleQuestion.options.map((opt) => {
                            const isChosen = selectedOption === opt.key;
                            const isCorrectOpt = opt.key === selectedTopic.sampleQuestion.correctAnswer;

                            let optBg = isChosen ? '#1C2640' : '#141B2D';
                            let optBorder = isChosen ? '2px solid #FFC759' : '2px solid #000000';
                            let optShadow = isChosen ? '3px 3px 0px #000000' : '2px 2px 0px #000000';

                            if (revealedRationale) {
                              if (isCorrectOpt) {
                                optBg = '#133529';
                                optBorder = '2px solid #3BCA6D';
                              } else if (isChosen && !isCorrectOpt) {
                                optBg = '#38161D';
                                optBorder = '2px solid #FF5757';
                              }
                            }

                            return (
                              <button
                                key={opt.key}
                                onClick={() => handleAnswerSelect(opt.key, isCorrectOpt)}
                                className="w-full p-2.5 sm:p-3 rounded-lg text-left text-xs font-semibold transition-all flex items-center justify-between cursor-pointer codedex-card"
                                style={{
                                  background: optBg,
                                  border: optBorder,
                                  boxShadow: optShadow,
                                  color: '#F8FAFC',
                                }}
                              >
                                <div className="flex items-center gap-3">
                                  <span
                                    className="w-6 h-6 rounded flex items-center justify-center text-[11px] font-mono font-black"
                                    style={{
                                      background:
                                        revealedRationale && isCorrectOpt
                                          ? '#3BCA6D'
                                          : revealedRationale && isChosen && !isCorrectOpt
                                          ? '#FF5757'
                                          : '#0B0F1C',
                                      color:
                                        revealedRationale && (isCorrectOpt || isChosen)
                                          ? '#000000'
                                          : '#FFC759',
                                      border: '1.5px solid #000000',
                                      boxShadow: '1px 1px 0px #000000',
                                    }}
                                  >
                                    {opt.key}
                                  </span>
                                  <span className="text-slate-100 font-medium">
                                    {isTamil ? opt.textTa : opt.textEn}
                                  </span>
                                </div>
                                {revealedRationale && isCorrectOpt && (
                                  <CheckCircle size={16} className="text-[#3BCA6D] shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Explanation / Rationale */}
                        {revealedRationale && (
                          <div
                            className="p-3.5 rounded-lg text-xs space-y-1 codedex-card"
                            style={{
                              background: '#133529',
                              border: '2px solid #3BCA6D',
                              boxShadow: '3px 3px 0px #000000',
                            }}
                          >
                            <span className="font-black text-[#3BCA6D] block uppercase tracking-wider text-[11px]">
                              {isTamil ? 'விளக்கம் & தேர்வு குறிப்பு:' : 'Forensic Rationale & Neutralization Rule:'}
                            </span>
                            <p className="text-slate-200 leading-relaxed text-xs">
                              {isTamil
                                ? selectedTopic.sampleQuestion.rationaleTa
                                : selectedTopic.sampleQuestion.rationaleEn}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* RECOMMENDED SAMACHEER REVISION SECTIONS */}
                      <div
                        className="p-3.5 rounded-lg text-xs codedex-card"
                        style={{ background: '#0B0F1C', border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
                      >
                        <span className="text-[10px] font-black text-[#8FDCE7] uppercase tracking-wider block mb-2 font-mono">
                          {isTamil ? 'பரிந்துரைக்கப்படும் சமச்சீர் பாடப்பகுதிகள்:' : 'High-Yield Samacheer Chapters:'}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {selectedTopic.highYieldSamacheerChapters.map((ch, idx) => (
                            <span
                              key={idx}
                              className="codedex-pill text-[10px] px-2.5 py-1"
                              style={{
                                background: '#141B2D',
                                color: '#8FDCE7',
                                border: '1.5px solid #000000',
                                boxShadow: '2px 2px 0px #000000',
                              }}
                            >
                              📚 {ch}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div
                      className="p-8 text-center rounded-xl text-slate-400 text-xs font-mono codedex-card"
                      style={{ background: '#141B2D', border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
                    >
                      {isTamil
                        ? 'விரிவான தடயவியல் விவரங்களைப் பார்க்க ஒரு தலைப்பைத் தேர்ந்தெடுக்கவும்.'
                        : 'Select any micro-topic from the left panel to inspect forensic recurrence dossiers.'}
                    </div>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: 10-UNIT WEIGHTAGE EVOLUTION (2014-2026) */}
          {activeTab === 'WEIGHTAGE' && (
            <div className="space-y-4">
              <div
                className="p-4 rounded-xl text-xs codedex-card"
                style={{ background: '#141B2D', border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
              >
                <h3 className="text-sm font-black text-white mb-1">
                  {isTamil
                    ? 'TNPSC பொது அறிவு வினாக்கள் பங்கீட்டு வரலாற்றுப் போக்கு (2014–2026)'
                    : '10-Unit Historical Weightage Shift & 2026 Projections'}
                </h3>
                <p className="text-slate-300 leading-relaxed font-sans">
                  {isTamil
                    ? '2019 பாடத்திட்ட மாற்றத்திற்குப் பிறகு, அலகு 8 (தமிழ் சமூகம்) மற்றும் அலகு 9 (தமிழக வளர்ச்சி நிர்வாகம்) ஆகிய இரண்டும் இணைந்து 70 முதல் 75 வினாக்களைக் கொண்டு முதன்மை ஆதிக்கம் செலுத்துகின்றன.'
                    : 'Following the 2019 syllabus revamp, Unit 8 (Tamil Society) and Unit 9 (Development Administration) represent a combined 70–75 questions, forming over 40% of the entire General Studies paper.'}
                </p>
              </div>

              {/* WEIGHTAGE TABLE */}
              <div
                className="overflow-x-auto rounded-xl codedex-card"
                style={{ background: '#0B0F1C', border: '2px solid #000000', boxShadow: '4px 4px 0px #000000' }}
              >
                <table className="w-full text-left text-xs text-slate-300">
                  <thead
                    className="text-white font-black uppercase text-[10px] tracking-wider border-b-2"
                    style={{ background: '#141B2D', borderColor: '#000000' }}
                  >
                    <tr>
                      <th className="py-3 px-3">Unit #</th>
                      <th className="py-3 px-3">{isTamil ? 'அலகுப் பெயர்' : 'Unit Title'}</th>
                      <th className="py-3 px-2 text-center">2014</th>
                      <th className="py-3 px-2 text-center">2017</th>
                      <th className="py-3 px-2 text-center">2019</th>
                      <th className="py-3 px-2 text-center">2022</th>
                      <th className="py-3 px-2 text-center">2024</th>
                      <th
                        className="py-3 px-3 text-center text-[#FFC759] font-black border-l-2"
                        style={{ background: '#1C2640', borderColor: '#000000' }}
                      >
                        {isTamil ? '2026 எதிர்பார்ப்பு' : '2026 Forecast'}
                      </th>
                      <th className="py-3 px-3">{isTamil ? 'முதன்மை வினா வகை' : 'Dominant Archetype'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black font-sans">
                    {unitSummaries.map((unit) => {
                      const isHighWeightage = unit.expected2026Questions >= 25;
                      return (
                        <tr
                          key={unit.unitNumber}
                          className="hover:bg-slate-800/40 transition-colors"
                          style={{
                            background: isHighWeightage ? '#182033' : 'transparent',
                          }}
                        >
                          <td className="py-2.5 px-3 font-mono font-bold text-[#8FDCE7]">
                            Unit {unit.unitNumber}
                          </td>
                          <td className="py-2.5 px-3 font-semibold text-white">
                            {isTamil ? unit.unitNameTa : unit.unitNameEn}
                          </td>
                          {unit.historicalTrend.map((t) => (
                            <td key={t.year} className="py-2.5 px-2 text-center font-mono text-slate-400">
                              {t.questionCount === 0 ? '-' : t.questionCount}
                            </td>
                          ))}
                          <td
                            className="py-2.5 px-3 text-center font-mono font-black text-[#FFC759] border-l-2"
                            style={{ background: '#141B2D', borderColor: '#000000' }}
                          >
                            {unit.expected2026Questions} Qs
                          </td>
                          <td className="py-2.5 px-3 text-slate-400 text-[11px]">
                            <span className="codedex-pill codedex-pill-dark text-[10px] px-2 py-0.5">
                              {unit.dominantArchetype}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: COGNITIVE TRAP FORENSICS */}
          {activeTab === 'TRAPS' && (
            <div className="space-y-4">
              <div
                className="p-4 rounded-xl text-xs codedex-card"
                style={{ background: '#141B2D', border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
              >
                <h3 className="text-sm font-black text-white mb-1">
                  {isTamil
                    ? 'TNPSC வினாத்தாள் அமைப்பாளர்களின் 5 முதன்மை பொறி வடிவங்கள்'
                    : 'The 5 Lethal Cognitive Question Archetypes of TNPSC Examiners'}
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {isTamil
                    ? 'பெரும்பாலான மாணவர்கள் விடை தெரியாமல் தோற்பதில்லை; வினா அமைப்பில் உள்ள நுணுக்கமான சொற்களை தவறாக வாசிப்பதாலேயே எதிர்மறை மதிப்பெண்களை அல்லது நேர இழப்பைச் சந்திக்கின்றனர்.'
                    : 'Aspirants rarely fail due to lack of syllabus knowledge; mistakes predominantly occur when falling into meticulously designed syntactic traps.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* TRAP 1 */}
                <div
                  className="p-4 rounded-xl space-y-2.5 codedex-card"
                  style={{ background: '#141B2D', border: '2px solid #000000', boxShadow: '4px 4px 0px #000000' }}
                >
                  <div className="flex items-center gap-2 text-[#FF5757] font-black text-xs uppercase tracking-wider">
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center font-mono text-[11px] font-black"
                      style={{ background: '#FF5757', color: '#000000', border: '1px solid #000' }}
                    >
                      1
                    </span>
                    <span>{isTamil ? 'எதிர்மறை கூற்றுப் பொறி (Negative Assertion)' : 'The Negative Assertion Trap'}</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {isTamil
                      ? '"கீழ்கண்டவற்றுள் எது தவறானது?" அல்லது "பொருந்தாத ஒன்றைத் தேர்வு செய்க" என வினவப்படும். அவசரத்தில் மாணவர்கள் சரியான கூற்றைத் தேர்ந்தெடுத்து விடுகின்றனர்.'
                      : 'Framed as "Which of the following is NOT correct?" or "Identify the mismatch." Candidates under exam anxiety instinctively mark the first TRUE statement they see.'}
                  </p>
                  <div
                    className="p-2.5 rounded text-[11px] text-[#3BCA6D] font-bold"
                    style={{ background: '#0E2319', border: '1.5px solid #3BCA6D', boxShadow: '2px 2px 0px #000000' }}
                  >
                    <strong className="text-white uppercase">{isTamil ? 'பாதுகாப்பு உத்தி:' : 'Defense:'}</strong>{' '}
                    {isTamil
                      ? 'வினாத்தாளில் "NOT" அல்லது "தவறானது" என்ற சொல்லை வட்டமிட்டு, Option E/D வரை அனைத்து தெரிவுகளையும் முழுமையாக வாசிக்கவும்.'
                      : 'Always circle "NOT" on the physical question booklet before touching any option.'}
                  </div>
                </div>

                {/* TRAP 2 */}
                <div
                  className="p-4 rounded-xl space-y-2.5 codedex-card"
                  style={{ background: '#141B2D', border: '2px solid #000000', boxShadow: '4px 4px 0px #000000' }}
                >
                  <div className="flex items-center gap-2 text-[#FFC759] font-black text-xs uppercase tracking-wider">
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center font-mono text-[11px] font-black"
                      style={{ background: '#FFC759', color: '#000000', border: '1px solid #000' }}
                    >
                      2
                    </span>
                    <span>{isTamil ? 'காலவரிசை தலைகீழ் பொறி (Chronology Inversion)' : 'Chronological Inversion Trap'}</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {isTamil
                      ? 'வரலாற்று நிகழ்வுகளை "ஏறுவரிசையில்" (முந்தையது முதல் பிந்தையது) அல்லது "இறங்குவரிசையில்" (அண்மையது முதல் பழமையானது) அமைக்கக் கேட்பர்.'
                      : 'Events are requested in ascending vs descending chronological order. Inverting the sequence yields the exact distractor option.'}
                  </p>
                  <div
                    className="p-2.5 rounded text-[11px] text-[#3BCA6D] font-bold"
                    style={{ background: '#0E2319', border: '1.5px solid #3BCA6D', boxShadow: '2px 2px 0px #000000' }}
                  >
                    <strong className="text-white uppercase">{isTamil ? 'பாதுகாப்பு உத்தி:' : 'Defense:'}</strong>{' '}
                    {isTamil
                      ? 'ஒவ்வொரு நிகழ்வின் ஆண்டையும் வினாவின் அருகிலேயே குறித்துவிட்டு, பின்னர் வரிசைப்படுத்தவும்.'
                      : 'Annotate exact calendar years directly adjacent to Roman numerals before looking at option codes.'}
                  </div>
                </div>

                {/* TRAP 3 */}
                <div
                  className="p-4 rounded-xl space-y-2.5 codedex-card"
                  style={{ background: '#141B2D', border: '2px solid #000000', boxShadow: '4px 4px 0px #000000' }}
                >
                  <div className="flex items-center gap-2 text-[#8FDCE7] font-black text-xs uppercase tracking-wider">
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center font-mono text-[11px] font-black"
                      style={{ background: '#8FDCE7', color: '#000000', border: '1px solid #000' }}
                    >
                      3
                    </span>
                    <span>{isTamil ? 'கூற்று [A] மற்றும் காரணம் [R] பொறி' : 'Assertion [A] & Reason [R] Trap'}</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {isTamil
                      ? 'கூற்று [A] மற்றும் காரணம் [R] இரண்டும் தனித்தனியாக உண்மையாக இருக்கும்; ஆனால் [R] ஆனது [A]-விற்கான சரியான காரணமாக இருக்காது.'
                      : 'Both statements A and R are factually true in isolation, but R is completely non-causal to A. Candidates falsely assume truth implies causation.'}
                  </p>
                  <div
                    className="p-2.5 rounded text-[11px] text-[#3BCA6D] font-bold"
                    style={{ background: '#0E2319', border: '1.5px solid #3BCA6D', boxShadow: '2px 2px 0px #000000' }}
                  >
                    <strong className="text-white uppercase">{isTamil ? 'பாதுகாப்பு உத்தி:' : 'Defense:'}</strong>{' '}
                    {isTamil
                      ? 'கூற்றின் முடிவில் "ஏனெனில் / Because" என்ற சொல்லைச் சேர்த்து வாசித்துப் பாருங்கள். காரணம் பொருந்துகிறதா எனச் சோதிக்கவும்.'
                      : 'Insert the word "BECAUSE" between A and R. If the resultant sentence sounds ungrounded, choose "R is NOT the correct explanation".'}
                  </div>
                </div>

                {/* TRAP 4 */}
                <div
                  className="p-4 rounded-xl space-y-2.5 codedex-card"
                  style={{ background: '#141B2D', border: '2px solid #000000', boxShadow: '4px 4px 0px #000000' }}
                >
                  <div className="flex items-center gap-2 text-[#3BCA6D] font-black text-xs uppercase tracking-wider">
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center font-mono text-[11px] font-black"
                      style={{ background: '#3BCA6D', color: '#000000', border: '1px solid #000' }}
                    >
                      4
                    </span>
                    <span>{isTamil ? 'சரத்து மற்றும் நகராட்சி இணைப்புக் குழப்பம்' : 'Panchayat vs Municipality Article Shuffling'}</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {isTamil
                      ? 'சரத்து 243-ன் கீழ் ஊராட்சிகள் (243A முதல் 243O) மற்றும் நகராட்சிகள் (243P முதல் 243ZG) ஆகியவற்றின் உட்பிரிவுகள் மாற்றித் தரப்படும்.'
                      : 'Shuffling Article 243 sub-clauses between Panchayats (243A-243O) and Urban Municipalities (243P-243ZG).'}
                  </p>
                  <div
                    className="p-2.5 rounded text-[11px] text-[#3BCA6D] font-bold"
                    style={{ background: '#0E2319', border: '1.5px solid #3BCA6D', boxShadow: '2px 2px 0px #000000' }}
                  >
                    <strong className="text-white uppercase">{isTamil ? 'பாதுகாப்பு உத்தி:' : 'Defense:'}</strong>{' '}
                    {isTamil
                      ? 'எழுத்து mnemonic அட்டவணையை நினைவில் கொள்க: D-இடஒதுக்கீடு, I-நிதி, K-தேர்தல்.'
                      : 'Rely on mnemonic anchors: 243D (Diversity/Reservation), 243I (Income/Finance), 243K (Kala/Election).'}
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* FOOTER (Only shown in Modal mode, hidden when rendered as full page) */}
        {!asPage && (
        <div
          className="flex items-center justify-between px-5 py-3 border-t-2 text-xs"
          style={{ background: '#141B2D', borderColor: '#000000' }}
        >
          <div className="flex items-center gap-2 text-slate-300 font-mono text-[11px]">
            <BookOpen size={15} className="text-[#FFC759]" />
            <span>
              {isTamil
                ? 'அனைத்து வினாக்களும் தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணைய அதிகாரப்பூர்வ வினாத்தாள்களை அடிப்படையாகக் கொண்டவை.'
                : 'Syllabus analytics ground strictly on official TNPSC Commission gazetted papers (2014–2024).'}
            </span>
          </div>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              onClose();
            }}
            className="codedex-btn codedex-btn-gold text-xs px-5 py-2"
          >
            {isTamil ? 'முடிந்தது' : 'Done & Close'}
          </button>
        </div>
        )}

      </div>
    </div>
  );
};
