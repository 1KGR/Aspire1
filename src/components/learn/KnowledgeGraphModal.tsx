import React, { useState, useEffect, useMemo } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { KnowledgeGraphService } from '../../services/knowledgeGraphService';
import {
  ConceptNode,
  CrossSyllabusBridge,
  DiagnosticDrillQuestion,
  BottleneckDiagnosticSummary,
} from '../../types/knowledgeGraph';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface KnowledgeGraphModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialConceptId?: string | null;
  asPage?: boolean;
}

type TabType = 'TOPOLOGY' | 'BRIDGES' | 'BOTTLENECK_SCAN' | 'DIAGNOSTIC_DRILL';

export const KnowledgeGraphModal: React.FC<KnowledgeGraphModalProps> = ({
  isOpen,
  onClose,
  initialConceptId,
  asPage = false,
}) => {
  const { mistakes } = useApp();

  const [activeTab, setActiveTab] = useState<TabType>('TOPOLOGY');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [inspectedConceptId, setInspectedConceptId] = useState<string | null>(null);

  // Diagnostic drill state
  const [drillConceptId, setDrillConceptId] = useState<string>('concept_art32_226_writs');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [isDrillSubmitted, setIsDrillSubmitted] = useState<boolean>(false);
  const [drillScore, setDrillScore] = useState<number>(0);

  // Initialize or handle initial concept navigation
  useEffect(() => {
    if (!isOpen && !asPage) return;
    if (initialConceptId) {
      setInspectedConceptId(initialConceptId);
      setDrillConceptId(initialConceptId);
    } else if (!inspectedConceptId) {
      setInspectedConceptId('concept_art32_226_writs');
    }
  }, [initialConceptId, isOpen, asPage]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !asPage) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, asPage, onClose]);

  // Load diagnostic summary
  const diagnosticSummary: BottleneckDiagnosticSummary = useMemo(() => {
    return KnowledgeGraphService.calculateBottleneckDiagnosticSummary({
      mistakeHistory: mistakes || [],
      learningEvents: [],
    });
  }, [mistakes]);

  // Load topology
  const topology = useMemo(() => {
    return KnowledgeGraphService.getInteractiveGraphTopology(selectedUnitId);
  }, [selectedUnitId]);

  // Filtered nodes
  const filteredNodes = useMemo(() => {
    return topology.nodes.filter(n => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        n.titleEn.toLowerCase().includes(q) ||
        n.titleTa.toLowerCase().includes(q) ||
        n.code.toLowerCase().includes(q) ||
        n.id.toLowerCase().includes(q)
      );
    });
  }, [topology, searchQuery]);

  // All cross-syllabus bridges
  const bridges: CrossSyllabusBridge[] = useMemo(() => {
    return KnowledgeGraphService.getCrossSyllabusBridges();
  }, []);

  // Currently inspected concept
  const inspectedConcept: ConceptNode | null = useMemo(() => {
    if (!inspectedConceptId) return null;
    return KnowledgeGraphService.getConcept(inspectedConceptId);
  }, [inspectedConceptId]);

  // Drill questions for target concept
  const currentDrillQuestions: DiagnosticDrillQuestion[] = useMemo(() => {
    return KnowledgeGraphService.getDiagnosticDrillForConcept(drillConceptId);
  }, [drillConceptId]);

  // Start drill for a specific concept
  const startDrillForConcept = (conceptId: string) => {
    setDrillConceptId(conceptId);
    setDrillAnswers({});
    setIsDrillSubmitted(false);
    setDrillScore(0);
    setActiveTab('DIAGNOSTIC_DRILL');
    try {
      arcadeAudio.play('click');
    } catch {}
  };

  // Submit drill
  const handleSubmitDrill = () => {
    let score = 0;
    currentDrillQuestions.forEach(q => {
      if (drillAnswers[q.id] === q.correctIndex) {
        score++;
      }
    });
    setDrillScore(score);
    setIsDrillSubmitted(true);
    try {
      if (score === currentDrillQuestions.length) {
        arcadeAudio.play('correct');
      } else {
        arcadeAudio.play('click');
      }
    } catch {}
  };

  if (!isOpen && !asPage) return null;

  return (
    <div
      className={
        asPage
          ? "w-full mx-auto pb-12 flex flex-col"
          : "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fade-in"
      }
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
      aria-labelledby="knowledge-graph-title"
    >
      <div
        className={
          asPage
            ? "relative w-full flex flex-col"
            : "codedex-card-raised relative w-full max-w-6xl flex flex-col rounded-2xl bg-[var(--codedex-surface,#1B1917)] border-[3px] border-black overflow-hidden text-slate-100 max-h-[92vh] shadow-[10px_10px_0px_#000]"
        }
      >
        {/* Top Header Banner with perfectly aligned Tactile Close Button */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b-[3px] border-black bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-11 h-11 rounded-xl bg-[#FFC759] border-2 border-black flex items-center justify-center text-black font-black shadow-[3px_3px_0px_#000] flex-shrink-0">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 id="knowledge-graph-title" className="text-base sm:text-xl font-black tracking-tight text-white flex items-center gap-2 m-0 font-headline">
                  TNPSC Syllabus Knowledge Graph &amp; Bottleneck Matrix
                </h2>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-[#10B981] text-black border border-black shadow-[2px_2px_0px_#000] shrink-0">
                  TNeGA Standard
                </span>
              </div>
              <p className="text-xs text-slate-300 font-bold mt-0.5 hidden sm:block truncate">
                பாடத்திட்ட அறிவு வரைபடம், குறுக்கு அலகு இணைப்புகள் &amp; முன்நிபந்தனை ஆய்வுக்களம்
              </p>
            </div>
          </div>

          {/* Quick Metrics & Close Button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Health Badge */}
            <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-800 border-2 border-black shadow-[2px_2px_0px_#000] text-xs font-bold">
              <span className="text-slate-300 font-mono">Graph Health:</span>
              <span className={`font-black font-mono ${diagnosticSummary.overallHealthScore >= 75 ? 'text-[#10B981]' : 'text-[#FFC759]'}`}>
                {diagnosticSummary.overallHealthScore}%
              </span>
            </div>

            {asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-gold px-3.5 py-1.5 rounded-xl border-2 border-black font-headline text-xs font-black flex items-center gap-1.5 shadow-[2.5px_2.5px_0px_#000] cursor-pointer"
              >
                <span>←</span>
                <span>முகப்புக்கு திரும்பு</span>
              </button>
            )}

            {/* Tactile 3D Close Button (Modal mode only) */}
            {!asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-dark w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center font-black text-slate-300 hover:text-white hover:border-[#FFC759] shadow-[3px_3px_0px_#000] transition-transform active:translate-x-[2px] active:translate-y-[2px] cursor-pointer"
                aria-label="Close Knowledge Graph Modal"
                title="Close / மூடு (Esc)"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div
          className="flex items-center px-4 py-2.5 gap-2 overflow-x-auto scrollbar-none"
          style={{
            borderBottom: asPage ? '1px solid var(--border-subtle)' : '3px solid #000000',
            background: asPage ? 'transparent' : 'var(--bg-elevated)',
          }}
        >
          <button
            onClick={() => setActiveTab('TOPOLOGY')}
            className={`codedex-btn px-3.5 py-1.5 text-xs font-black rounded-lg border-2 border-black whitespace-nowrap transition-all shadow-[2px_2px_0px_#000] flex items-center gap-2 cursor-pointer ${
              activeTab === 'TOPOLOGY'
                ? 'bg-[#FFC759] text-black'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Syllabus Nodes ({topology.nodes.length})
          </button>

          <button
            onClick={() => setActiveTab('BRIDGES')}
            className={`codedex-btn px-3.5 py-1.5 text-xs font-black rounded-lg border-2 border-black whitespace-nowrap transition-all shadow-[2px_2px_0px_#000] flex items-center gap-2 cursor-pointer ${
              activeTab === 'BRIDGES'
                ? 'bg-[#FFC759] text-black'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            Cross-Syllabus Bridges ({bridges.length})
          </button>

          <button
            onClick={() => setActiveTab('BOTTLENECK_SCAN')}
            className={`codedex-btn px-3.5 py-1.5 text-xs font-black rounded-lg border-2 border-black whitespace-nowrap transition-all shadow-[2px_2px_0px_#000] flex items-center gap-2 cursor-pointer ${
              activeTab === 'BOTTLENECK_SCAN'
                ? 'bg-[#FFC759] text-black'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Bottleneck Scanner
            {diagnosticSummary.criticalBottlenecksCount > 0 && (
              <span className="px-1.5 py-0.2 text-[10px] font-black rounded-md bg-[#E11D48] text-white border border-black shadow-[1px_1px_0px_#000]">
                {diagnosticSummary.criticalBottlenecksCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('DIAGNOSTIC_DRILL')}
            className={`codedex-btn px-3.5 py-1.5 text-xs font-black rounded-lg border-2 border-black whitespace-nowrap transition-all shadow-[2px_2px_0px_#000] flex items-center gap-2 cursor-pointer ${
              activeTab === 'DIAGNOSTIC_DRILL'
                ? 'bg-[#FFC759] text-black'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Targeted Diagnostic Drill
          </button>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-950/60">
          {/* TAB 1: TOPOLOGY */}
          {activeTab === 'TOPOLOGY' && (
            <div className="space-y-6">
              {/* Filter and Search Bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {/* Unit Filters */}
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
                  {[
                    { id: 'all', label: 'All Units' },
                    { id: 'unit_5_indian_polity', label: 'Unit 5: Polity' },
                    { id: 'unit_8_tamil_society', label: 'Unit 8: TN Heritage' },
                    { id: 'unit_9_development_admin', label: 'Unit 9: Dev Admin' },
                    { id: 'unit_10_aptitude', label: 'Unit 10: Aptitude' },
                  ].map(u => (
                    <button
                      key={u.id}
                      onClick={() => setSelectedUnitId(u.id)}
                      className={`codedex-btn px-3 py-1.5 rounded-lg text-xs font-black whitespace-nowrap transition-all border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer ${
                        selectedUnitId === u.id
                          ? 'bg-[#FFC759] text-black'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {u.label}
                    </button>
                  ))}
                </div>

                {/* Search */}
                <div style={{ position: 'relative', minWidth: '240px' }} className="sm:w-72">
                  <svg
                    style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', width: '15px', height: '15px', color: 'var(--text-muted)', pointerEvents: 'none' }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search concepts or code..."
                    style={{
                      width: '100%',
                      padding: '8px 32px 8px 36px',
                      borderRadius: '10px',
                      background: 'var(--bg-elevated)',
                      border: '1.5px solid var(--border-medium)',
                      fontSize: '12px',
                      color: 'var(--text-primary)',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
                      aria-label="Clear search"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* Layout: Nodes Grid on Left/Center, Inspector Drawer on Right if selected */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Node Grid */}
                <div className={`${inspectedConcept ? 'lg:col-span-7' : 'lg:col-span-12'} grid grid-cols-1 md:grid-cols-2 gap-4`}>
                  {filteredNodes.map(node => {
                    const isSelected = inspectedConceptId === node.id;
                    return (
                      <div
                        key={node.id}
                        onClick={() => {
                          setInspectedConceptId(node.id);
                          try {
                            arcadeAudio.play('click');
                          } catch {}
                        }}
                        className={`codedex-card p-4 rounded-xl cursor-pointer transition-all border-2 border-black shadow-[4px_4px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] ${
                          isSelected
                            ? 'bg-slate-800 border-[#FFC759] ring-2 ring-[#FFC759]'
                            : 'bg-slate-900/90 hover:bg-slate-850'
                        }`}
                      >
                        {/* Header Badge Row */}
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-mono font-black px-2 py-0.5 rounded bg-slate-800 text-[#FFC759] border border-black shadow-[1px_1px_0px_#000]">
                            {node.code}
                          </span>
                          <span
                            className={`text-[10px] font-black px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000] ${
                              node.importance === 'CRITICAL'
                                ? 'bg-[#E11D48] text-white'
                                : 'bg-[#FFC759] text-black'
                            }`}
                          >
                            {node.importance}
                          </span>
                        </div>

                        {/* Title */}
                        <h4 className="text-sm font-black text-white mb-1 line-clamp-1">{node.titleEn}</h4>
                        <p className="text-xs text-slate-300 font-bold mb-3 line-clamp-1">{node.titleTa}</p>

                        {/* Node Metadata Footer */}
                        <div className="flex items-center justify-between pt-2 border-t-2 border-black/40 text-[11px] text-slate-300 font-bold">
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-[#38BDF8]"></span>
                            Unit {node.unitNumber}
                          </span>
                          <span>
                            {node.prerequisiteIds.length > 0
                              ? `${node.prerequisiteIds.length} Prerequisites`
                              : 'Root Concept'}
                          </span>
                          <span className="text-[#FFC759] font-black">{node.pyqCount} PYQs</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Concept Inspector Panel */}
                {inspectedConcept && (
                  <div className="codedex-card-raised lg:col-span-5 p-5 rounded-2xl bg-slate-900 border-[3px] border-black shadow-[6px_6px_0px_#000] space-y-5 sticky top-2 animate-fade-in text-slate-100">
                    {/* Header */}
                    <div className="flex items-start justify-between pb-3 border-b-2 border-black">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono font-black text-black px-2 py-0.5 rounded bg-[#FFC759] border border-black shadow-[1px_1px_0px_#000]">
                            {inspectedConcept.code}
                          </span>
                          <span className="text-[10px] uppercase tracking-wider text-slate-300 font-black">
                            Unit {inspectedConcept.unitNumber || 5} Concept
                          </span>
                        </div>
                        <h3 className="text-base font-black text-white">{inspectedConcept.titleEn}</h3>
                        <p className="text-xs text-[#FFC759] font-bold mt-0.5">{inspectedConcept.titleTa}</p>
                      </div>
                      <button
                        onClick={() => setInspectedConceptId(null)}
                        className="codedex-btn codedex-btn-dark w-9 h-9 min-w-[36px] min-h-[36px] p-0 rounded-xl border-2 border-black text-slate-300 hover:text-white shadow-[2px_2px_0px_#000] flex items-center justify-center shrink-0 cursor-pointer"
                        aria-label="Close Inspector"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    {/* Definition */}
                    <div>
                      <h5 className="text-[11px] uppercase tracking-wider font-black text-slate-300 mb-1">
                        Canonical Definition / வரைவிலக்கணம்
                      </h5>
                      <p className="text-xs text-slate-200 font-medium leading-relaxed bg-slate-950 p-3 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]">
                        {inspectedConcept.definitionEn}
                      </p>
                      <p className="text-xs text-slate-300 font-medium leading-relaxed bg-slate-950/80 p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] mt-1.5 italic">
                        {inspectedConcept.definitionTa}
                      </p>
                    </div>

                    {/* Key Articles / Formulas */}
                    {inspectedConcept.keyArticlesOrFormulas.length > 0 && (
                      <div>
                        <h5 className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-1.5">
                          Statutory &amp; Constitutional Citations
                        </h5>
                        <div className="flex flex-wrap gap-1.5">
                          {inspectedConcept.keyArticlesOrFormulas.map((art, idx) => (
                            <span
                              key={idx}
                              className="text-xs px-2.5 py-1 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-mono"
                            >
                              {art}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Samacheer Kalvi Textbook Citation */}
                    {inspectedConcept.samacheerCitations.length > 0 && (
                      <div>
                        <h5 className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-1.5 flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                          Samacheer Kalvi Textbook Citation
                        </h5>
                        <div className="space-y-1.5">
                          {inspectedConcept.samacheerCitations.map((cit, idx) => (
                            <div key={idx} className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-xs">
                              <p className="font-semibold text-emerald-300">
                                {cit.textbookName}
                              </p>
                              <p className="text-[11px] text-slate-300">
                                Ch. {cit.chapterNumber}: "{cit.chapterTitleEn}" ({cit.pageRange || ''})
                              </p>
                              <p className="text-[10px] text-slate-400 italic">
                                {cit.chapterTitleTa}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Examiner Trap Alert */}
                    {inspectedConcept.examinerTraps.length > 0 && (
                      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          TNPSC Examiner Trap Alert
                        </div>
                        <p className="text-xs font-medium text-slate-200">
                          {inspectedConcept.examinerTraps[0].trapEn}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          <span className="text-amber-300 font-semibold">Why candidates stumble:</span> {inspectedConcept.examinerTraps[0].whyCandidatesStumble}
                        </p>
                        <p className="text-[11px] text-emerald-300">
                          <span className="font-semibold">Correct Resolution:</span> {inspectedConcept.examinerTraps[0].correctResolution}
                        </p>
                      </div>
                    )}

                    {/* Prerequisite Chain Navigation */}
                    {inspectedConcept.prerequisiteConceptIds.length > 0 && (
                      <div>
                        <h5 className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-1.5">
                          Prerequisite Foundations (To master this first)
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {inspectedConcept.prerequisiteConceptIds.map(prereqId => {
                            const pConcept = KnowledgeGraphService.getConcept(prereqId);
                            if (!pConcept) return null;
                            return (
                              <button
                                key={prereqId}
                                onClick={() => setInspectedConceptId(prereqId)}
                                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-left transition-colors flex items-center gap-1.5"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                                <span className="font-medium text-slate-200">{pConcept.titleEn}</span>
                                <span className="text-[10px] text-slate-400 font-mono">({pConcept.code})</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Diagnostic Action Button */}
                    <div className="pt-2">
                      <button
                        onClick={() => startDrillForConcept(inspectedConcept.id)}
                        className="codedex-btn codedex-btn-gold w-full py-3 px-4 rounded-xl font-black text-xs border-2 border-black shadow-[3px_3px_0px_#000] text-black transition-transform active:translate-x-[2px] active:translate-y-[2px] flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        Launch 3-Tier Diagnostic Drill for this Concept
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: CROSS-SYLLABUS BRIDGES */}
          {activeTab === 'BRIDGES' && (
            <div className="space-y-6">
              <div className="codedex-card p-4 rounded-xl bg-slate-900 border-2 border-black shadow-[3px_3px_0px_#000] text-xs text-indigo-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FFC759] border-2 border-black flex items-center justify-center text-black font-black shadow-[2px_2px_0px_#000] shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-black text-white text-sm">Cross-Syllabus Conceptual Bridges</p>
                  <p className="text-slate-300 font-medium mt-0.5">
                    TNPSC Group 1 and Group 2 questions rarely test concepts in silos. These bridges link Constitutional Provisions (Unit 5), Historical Socio-Political Movements (Unit 8), and Development Administration Schemes (Unit 9) for top-tier analytical mastery.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bridges.map(bridge => (
                  <div key={bridge.id} className="codedex-card p-5 rounded-2xl bg-slate-900 border-2 border-black space-y-4 hover:border-[#FFC759] transition-all shadow-[4px_4px_0px_#000]">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b-2 border-black/50 pb-3">
                      <span className="text-xs font-black text-[#FFC759]">
                        Unit {bridge.sourceUnitNumber} ➔ Unit {bridge.targetUnitNumber} Bridge
                      </span>
                      <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-black shadow-[1px_1px_0px_#000]">
                        {bridge.id}
                      </span>
                    </div>

                    {/* Nodes Connected */}
                    <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-950 border-2 border-black shadow-[2px_2px_0px_#000]">
                      <div>
                        <span className="text-[10px] font-black text-[#38BDF8] uppercase tracking-wider">Source Concept</span>
                        <p className="text-xs font-black text-white mt-0.5">{bridge.sourceConceptTitleEn}</p>
                        <p className="text-[10px] text-slate-400 font-bold">{bridge.sourceConceptTitleTa}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-black text-[#10B981] uppercase tracking-wider">Target Concept</span>
                        <p className="text-xs font-black text-white mt-0.5">{bridge.targetConceptTitleEn}</p>
                        <p className="text-[10px] text-slate-400 font-bold">{bridge.targetConceptTitleTa}</p>
                      </div>
                    </div>

                    {/* Rationale */}
                    <div>
                      <h5 className="text-[11px] uppercase tracking-wider font-black text-slate-300 mb-1">
                        Pedagogical Rationale / கல்விசார் விளக்கம்
                      </h5>
                      <p className="text-xs text-slate-200 font-medium leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-black">
                        {bridge.pedagogicalRationaleEn}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 italic font-medium">
                        {bridge.pedagogicalRationaleTa}
                      </p>
                    </div>

                    {/* TNPSC Question Angle */}
                    <div className="p-3 rounded-xl bg-amber-500/10 border-2 border-black shadow-[2px_2px_0px_#000] text-xs">
                      <span className="font-black text-[#FFC759] block mb-1">
                        TNPSC Examination Question Angle:
                      </span>
                      <p className="text-slate-200 font-medium">{bridge.tnpscQuestionAngleEn}</p>
                      <p className="text-slate-400 text-[11px] mt-1 italic font-medium">{bridge.tnpscQuestionAngleTa}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-2 border-t-2 border-black/40">
                      <button
                        onClick={() => {
                          setInspectedConceptId(bridge.sourceConceptId);
                          setActiveTab('TOPOLOGY');
                        }}
                        className="codedex-btn flex-1 py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border-2 border-black shadow-[2px_2px_0px_#000] text-center transition-transform active:translate-x-[1px] active:translate-y-[1px] font-black cursor-pointer"
                      >
                        Inspect Source
                      </button>
                      <button
                        onClick={() => {
                          setInspectedConceptId(bridge.targetConceptId);
                          setActiveTab('TOPOLOGY');
                        }}
                        className="codedex-btn flex-1 py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border-2 border-black shadow-[2px_2px_0px_#000] text-center transition-transform active:translate-x-[1px] active:translate-y-[1px] font-black cursor-pointer"
                      >
                        Inspect Target
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: BOTTLENECK SCANNER */}
          {activeTab === 'BOTTLENECK_SCAN' && (
            <div className="space-y-6">
              {/* Summary Banner */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="codedex-card p-4 rounded-xl bg-slate-900 border-2 border-black shadow-[3px_3px_0px_#000]">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Evaluated Concepts</span>
                  <p className="text-2xl font-black text-white mt-1">{diagnosticSummary.totalConceptsEvaluated}</p>
                </div>
                <div className="codedex-card p-4 rounded-xl bg-slate-900 border-2 border-black shadow-[3px_3px_0px_#000]">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Mastered Concepts</span>
                  <p className="text-2xl font-black text-[#10B981] mt-1">{diagnosticSummary.masteredCount}</p>
                </div>
                <div className="codedex-card p-4 rounded-xl bg-slate-900 border-2 border-black shadow-[3px_3px_0px_#000]">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Developing Concepts</span>
                  <p className="text-2xl font-black text-[#FFC759] mt-1">{diagnosticSummary.developingCount}</p>
                </div>
                <div className="codedex-card p-4 rounded-xl bg-slate-900 border-2 border-black shadow-[3px_3px_0px_#000]">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Critical Bottlenecks</span>
                  <p className="text-2xl font-black text-[#E11D48] mt-1">{diagnosticSummary.criticalBottlenecksCount}</p>
                </div>
              </div>

              {/* Bottlenecks list */}
              {diagnosticSummary.criticalBottlenecks.length > 0 ? (
                <div className="space-y-4">
                  <h4 className="text-sm font-black text-white flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48] animate-pulse border border-black"></span>
                    Detected Root-Cause Bottlenecks
                  </h4>
                  {diagnosticSummary.criticalBottlenecks.map((item, idx) => (
                    <div key={idx} className="codedex-card p-5 rounded-2xl bg-slate-900 border-2 border-[#E11D48] shadow-[4px_4px_0px_#000] space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-[#E11D48] text-white border border-black shadow-[1px_1px_0px_#000]">
                            Prerequisite Bottleneck Alert
                          </span>
                          <h4 className="text-base font-black text-white mt-1.5">
                            Target Concept: {item.concept.titleEn}
                          </h4>
                        </div>
                        <span className="text-xs text-slate-300 font-bold px-2 py-1 rounded bg-slate-800 border border-black">
                          {item.unresolvedMistakesCount} Unresolved Mistake(s)
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 font-medium">
                        Diagnostic analysis indicates that repeated difficulty in <span className="font-black text-white">{item.concept.titleEn}</span> stems from foundational gaps in its prerequisite: <span className="font-black text-[#FFC759]">{item.prerequisiteTitleEn}</span> ({item.prerequisiteTitleTa}).
                      </p>

                      <div className="p-3 rounded-xl bg-slate-950 border-2 border-black shadow-[2px_2px_0px_#000] text-xs">
                        <span className="text-slate-400 font-black block mb-1">Prescribed Remediation:</span>
                        <p className="text-[#10B981] font-bold">{item.prescribedFixStep}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
                          Textbook: {item.recommendedSamacheer.textbookName} (Ch. {item.recommendedSamacheer.chapterNumber} "{item.recommendedSamacheer.chapterTitleEn}")
                        </p>
                      </div>

                      <div className="flex items-center gap-3 pt-1">
                        <button
                          onClick={() => startDrillForConcept(item.concept.prerequisiteConceptIds[0] || item.concept.id)}
                          className="codedex-btn codedex-btn-gold py-2 px-4 rounded-xl text-xs font-black text-black border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer"
                        >
                          Launch Prerequisite Repair Drill
                        </button>
                        <button
                          onClick={() => {
                            setInspectedConceptId(item.concept.id);
                            setActiveTab('TOPOLOGY');
                          }}
                          className="codedex-btn py-2 px-4 rounded-xl text-xs font-black bg-slate-800 hover:bg-slate-700 text-slate-200 border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer"
                        >
                          Inspect Dependency Graph
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="codedex-card p-8 rounded-2xl bg-slate-900 border-2 border-black shadow-[4px_4px_0px_#000] text-center space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#10B981] border-2 border-black text-black font-black flex items-center justify-center mx-auto shadow-[3px_3px_0px_#000]">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-base font-black text-white">No Critical Prerequisite Bottlenecks Detected</h4>
                  <p className="text-xs text-slate-300 font-medium max-w-md mx-auto">
                    All foundational prerequisites in your attempted questions are currently in good standing. Continue regular practice to maintain syllabus readiness.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: TARGETED DIAGNOSTIC DRILL */}
          {activeTab === 'DIAGNOSTIC_DRILL' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              {/* Drill Concept Header */}
              <div className="codedex-card p-4 rounded-xl bg-slate-900 border-2 border-black shadow-[3px_3px_0px_#000] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-black text-[#FFC759] uppercase tracking-wider">
                    Diagnostic Assessment
                  </span>
                  <h3 className="text-base font-black text-white">
                    {KnowledgeGraphService.getConcept(drillConceptId)?.titleEn || 'Diagnostic Assessment'}
                  </h3>
                  <p className="text-xs text-slate-300 font-bold">
                    {KnowledgeGraphService.getConcept(drillConceptId)?.titleTa}
                  </p>
                </div>

                {/* Concept Selector Dropdown */}
                <select
                  value={drillConceptId}
                  onChange={e => {
                    setDrillConceptId(e.target.value);
                    setDrillAnswers({});
                    setIsDrillSubmitted(false);
                    setDrillScore(0);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-950 border-2 border-black shadow-[2px_2px_0px_#000] text-xs text-white font-bold focus:outline-none focus:border-[#FFC759]"
                >
                  {KnowledgeGraphService.getAllConcepts().map(c => (
                    <option key={c.id} value={c.id}>
                      {c.code}: {c.titleEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Questions List */}
              <div className="space-y-5">
                {currentDrillQuestions.map((question, qIdx) => {
                  const selectedOpt = drillAnswers[question.id];
                  const isCorrect = selectedOpt === question.correctIndex;

                  return (
                    <div key={question.id} className="codedex-card p-5 rounded-2xl bg-slate-900 border-2 border-black shadow-[4px_4px_0px_#000] space-y-4">
                      {/* Question Tier Badge */}
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-black px-2.5 py-0.5 rounded-md border border-black shadow-[1px_1px_0px_#000] ${
                            question.tier === 'PREREQUISITE_CHECK'
                              ? 'bg-[#38BDF8] text-black'
                              : question.tier === 'CORE_CONCEPT'
                              ? 'bg-[#FFC759] text-black'
                              : 'bg-[#E11D48] text-white'
                          }`}
                        >
                          Step {qIdx + 1}: {question.tier.replace('_', ' ')}
                        </span>
                        <span className="text-[11px] text-slate-300 font-bold">
                          {question.samacheerCitation}
                        </span>
                      </div>

                      {/* Stem */}
                      <div>
                        <h4 className="text-sm font-black text-white leading-relaxed">
                          {question.questionEn}
                        </h4>
                        <p className="text-xs text-slate-300 font-bold mt-1">
                          {question.questionTa}
                        </p>
                      </div>

                      {/* Options */}
                      <div className="space-y-2">
                        {question.optionsEn.map((optEn, optIdx) => {
                          const isOptionSelected = selectedOpt === optIdx;
                          let optionClasses = 'bg-slate-950 hover:bg-slate-850 border-2 border-black text-slate-200 shadow-[2px_2px_0px_#000]';

                          if (isDrillSubmitted) {
                            if (optIdx === question.correctIndex) {
                              optionClasses = 'bg-emerald-950 border-2 border-[#10B981] text-emerald-200 ring-2 ring-[#10B981] shadow-[2px_2px_0px_#000]';
                            } else if (isOptionSelected && !isCorrect) {
                              optionClasses = 'bg-rose-950 border-2 border-[#E11D48] text-rose-200 shadow-[2px_2px_0px_#000]';
                            }
                          } else if (isOptionSelected) {
                            optionClasses = 'bg-amber-950/60 border-2 border-[#FFC759] text-amber-200 ring-2 ring-[#FFC759] shadow-[2px_2px_0px_#000]';
                          }

                          return (
                            <button
                              key={optIdx}
                              disabled={isDrillSubmitted}
                              onClick={() => {
                                setDrillAnswers(prev => ({ ...prev, [question.id]: optIdx }));
                                try {
                                  arcadeAudio.play('click');
                                } catch {}
                              }}
                              className={`w-full p-3 rounded-xl text-left text-xs transition-transform active:translate-x-[1px] active:translate-y-[1px] flex items-start gap-2.5 cursor-pointer ${optionClasses}`}
                            >
                              <span className="w-5 h-5 rounded-md bg-slate-800 border border-black flex items-center justify-center text-[10px] font-mono font-black shrink-0 text-white">
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <div className="flex-1">
                                <p className="font-bold">{optEn}</p>
                                {question.optionsTa[optIdx] && (
                                  <p className="text-[11px] opacity-80 mt-0.5 font-medium">{question.optionsTa[optIdx]}</p>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Post-submission rationales */}
                      {isDrillSubmitted && (
                        <div className={`p-3.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] text-xs space-y-1.5 ${isCorrect ? 'bg-emerald-950/40 border-emerald-500' : 'bg-rose-950/40 border-rose-500'}`}>
                          <p className={`font-black ${isCorrect ? 'text-[#10B981]' : 'text-[#E11D48]'}`}>
                            {isCorrect ? '✓ Correct Answer' : '✗ Incorrect'}
                          </p>
                          <p className="text-slate-200 font-medium">{question.explanationEn}</p>
                          <p className="text-slate-300 text-[11px] italic font-medium">{question.explanationTa}</p>
                          {question.examinerTrapWarning && (
                            <div className="mt-2 pt-2 border-t-2 border-black/40 text-[#FFC759] text-[11px] font-bold">
                              ⚠️ {question.examinerTrapWarning}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="codedex-card p-4 rounded-xl bg-slate-900 border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-between">
                {!isDrillSubmitted ? (
                  <button
                    onClick={handleSubmitDrill}
                    disabled={Object.keys(drillAnswers).length < currentDrillQuestions.length}
                    className={`codedex-btn w-full py-3 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-2 border-2 border-black shadow-[3px_3px_0px_#000] ${
                      Object.keys(drillAnswers).length >= currentDrillQuestions.length
                        ? 'bg-[#FFC759] hover:bg-amber-400 text-black cursor-pointer'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    Submit 3-Question Diagnostic Evaluation
                  </button>
                ) : (
                  <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div>
                      <span className="text-xs text-slate-400">Diagnostic Result:</span>
                      <p className="text-base font-bold text-white">
                        Score: <span className="text-amber-400">{drillScore} / {currentDrillQuestions.length}</span>
                        {drillScore === currentDrillQuestions.length ? ' — Concept Mastered! 🎉' : ' — Remediation Recommended'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setDrillAnswers({});
                          setIsDrillSubmitted(false);
                          setDrillScore(0);
                        }}
                        className="py-2 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
                      >
                        Retake Drill
                      </button>
                      <button
                        onClick={() => setActiveTab('TOPOLOGY')}
                        className="py-2 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-xs font-bold text-slate-950 transition-colors"
                      >
                        Back to Graph
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer (Only shown in Modal mode, hidden when rendered as full page) */}
        {!asPage && (
        <div className="flex flex-col sm:flex-row items-center justify-between p-3.5 px-6 border-t-[3px] border-black bg-slate-900 text-xs text-slate-300 gap-2 font-bold">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] border border-black shadow-[1px_1px_0px_#000]"></span>
              Samacheer Kalvi Class 6–12 Grounded
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFC759] border border-black shadow-[1px_1px_0px_#000]"></span>
              Authentic Official PYQs
            </span>
          </div>

          <button
            onClick={onClose}
            className="codedex-btn codedex-btn-dark py-1.5 px-4 rounded-lg border-2 border-black text-slate-200 text-xs font-black shadow-[2px_2px_0px_#000] cursor-pointer"
          >
            Close / மூடு
          </button>
        </div>
        )}
      </div>
    </div>
  );
};
