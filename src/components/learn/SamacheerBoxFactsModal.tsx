import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  X,
  Search,
  Sparkles,
  AlertTriangle,
  Zap,
  Volume2,
  VolumeX,
  RotateCcw,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { SAMACHEER_BOX_FACTS_VAULT, BoxFactItem } from '../../data/samacheerBoxFactsData';

export interface SamacheerBoxFactsModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
  initialSubject?: string;
}

export const SamacheerBoxFactsModal: React.FC<SamacheerBoxFactsModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
  initialSubject,
}) => {
  const { uiLanguage, setScreen } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStandard, setSelectedStandard] = useState<number | 'ALL'>('ALL');
  const [selectedSubject, setSelectedSubject] = useState<string>(initialSubject || 'ALL');
  const [revealedTraps, setRevealedTraps] = useState<Record<string, boolean>>({});
  const [activeFactId, setActiveFactId] = useState<string>(SAMACHEER_BOX_FACTS_VAULT[0]?.id || '');
  const [isReadingAudio, setIsReadingAudio] = useState<boolean>(false);

  // Keyboard navigation: Escape closes modal
  useEffect(() => {
    if (!isOpen || asPage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, asPage, onClose]);

  if (!isOpen) return null;

  const filteredFacts = SAMACHEER_BOX_FACTS_VAULT.filter((item) => {
    if (selectedStandard !== 'ALL' && item.std !== selectedStandard) return false;
    if (selectedSubject !== 'ALL' && item.subject !== selectedSubject) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchEn =
        item.titleEn.toLowerCase().includes(q) ||
        item.contentEn.toLowerCase().includes(q) ||
        item.chapterTitleEn.toLowerCase().includes(q);
      const matchTa =
        item.titleTa.toLowerCase().includes(q) ||
        item.contentTa.toLowerCase().includes(q) ||
        item.chapterTitleTa.toLowerCase().includes(q);
      if (!matchEn && !matchTa) return false;
    }
    return true;
  });

  const activeFact =
    SAMACHEER_BOX_FACTS_VAULT.find((f) => f.id === activeFactId) || filteredFacts[0] || SAMACHEER_BOX_FACTS_VAULT[0];

  const toggleTrap = (id: string) => {
    arcadeAudio.play('toggle');
    setRevealedTraps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const readActiveFact = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isReadingAudio) {
      window.speechSynthesis.cancel();
      setIsReadingAudio(false);
      return;
    }
    arcadeAudio.play('click');
    window.speechSynthesis.cancel();
    const textToRead = isTamil
      ? `${activeFact.titleTa}. ${activeFact.contentTa}. தேர்வாணையர் பொறி: ${activeFact.examinerTrapTa}`
      : `${activeFact.titleEn}. ${activeFact.contentEn}. Examiner Pitfall: ${activeFact.examinerTrapEn}`;

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = isTamil ? 'ta-IN' : 'en-IN';
    utterance.rate = 0.95;
    utterance.onend = () => setIsReadingAudio(false);
    utterance.onerror = () => setIsReadingAudio(false);
    setIsReadingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div
      role="dialog"
      aria-modal={!asPage}
      aria-label="Samacheer Box Facts Vault"
      className={
        asPage
          ? 'min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] pb-28 pt-4 px-3 sm:px-6 max-w-6xl mx-auto page-enter-motion matiks-grid-bg relative'
          : 'fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn'
      }
    >
      <div
        className={
          asPage
            ? 'w-full'
            : 'w-full max-w-5xl bg-[#0E1424] border-[3px] border-black rounded-3xl shadow-[8px_8px_0px_#000000] overflow-hidden flex flex-col max-h-[92vh]'
        }
      >
        {/* Top Header Bar */}
        <div className="codedex-card bg-[#0B101E] border-b-[3px] border-black p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FFC759] border-2 border-black flex items-center justify-center text-black font-black shadow-[3px_3px_0px_#000] shrink-0">
              <Sparkles size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="codedex-pill bg-[#3BCA6D] text-black font-mono text-[10px] font-black uppercase">
                  TNSCERT SAMACHEER KALVI 6–12
                </span>
                <span className="codedex-pill bg-[#151C33] text-slate-300 font-mono text-[10px] font-bold border border-black">
                  {filteredFacts.length} {isTamil ? 'பெட்டகத் தகவல்கள்' : 'Box Facts'}
                </span>
              </div>
              <h1 className="font-headline text-lg sm:text-2xl font-black text-white m-0 tracking-tight">
                {isTamil ? 'உங்களுக்குத் தெரியுமா? (Box-Facts) மின்னல் பெட்டகம்' : 'Do You Know? (உங்களுக்குத் தெரியுமா?) Rapid Vault'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {asPage && (
              <button
                type="button"
                onClick={() => setScreen('home')}
                className="codedex-btn codedex-btn-dark px-3 py-1.5 text-xs font-bold text-slate-200 border-2 border-black shadow-[2px_2px_0px_#000]"
              >
                ← {isTamil ? 'முகப்பு' : 'Home'}
              </button>
            )}
            <button
              type="button"
              onClick={readActiveFact}
              className={`codedex-btn px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 border-2 border-black shadow-[2px_2px_0px_#000] ${
                isReadingAudio ? 'codedex-btn-gold text-black' : 'codedex-btn-dark text-slate-200'
              }`}
              title="Voice narration"
            >
              {isReadingAudio ? <VolumeX size={15} /> : <Volume2 size={15} />}
              <span className="hidden sm:inline">{isReadingAudio ? 'நிறுத்து' : 'வாசித்துக் காட்டு'}</span>
            </button>
            {!asPage && (
              <button
                type="button"
                onClick={onClose}
                className="codedex-btn codedex-btn-dark p-2 rounded-xl text-slate-300 hover:text-white border-2 border-black shadow-[2px_2px_0px_#000]"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="p-3 sm:p-4 bg-[#151C33] border-b-[2.5px] border-black flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isTamil
                  ? 'தலைப்பு, வினாக்கள், பாடங்கள் தேடுக (எ.கா: கீழடி, ரைசாதா, கந்தக அமிலம்)...'
                  : 'Search box facts (e.g., Calligrapher, Keezhadi, Sulphuric Acid, Preamble)...'
              }
              className="w-full bg-[#0B101E] border-2 border-black rounded-xl pl-10 pr-4 py-2 text-xs font-medium text-white placeholder-slate-400 shadow-[2px_2px_0px_#000] focus:outline-none focus:border-[#FFC759]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Standards Selector */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
              {['ALL', 6, 7, 8, 9, 10, 11, 12].map((std) => (
                <button
                  key={std}
                  type="button"
                  onClick={() => {
                    arcadeAudio.play('pop');
                    setSelectedStandard(std as any);
                  }}
                  className={`px-3 py-2 min-h-[44px] rounded-lg text-xs font-mono font-black border border-black shadow-[1.5px_1.5px_0px_#000] cursor-pointer transition-all flex items-center justify-center ${
                    selectedStandard === std
                      ? 'bg-[#FFC759] text-black -translate-y-0.5'
                      : 'bg-[#0E1424] text-slate-300 hover:bg-[#1A2238]'
                  }`}
                >
                  {std === 'ALL' ? (isTamil ? 'அனைத்து வகுப்பு' : 'All') : `${std}th`}
                </button>
              ))}
            </div>

            {/* Subject Selector */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
              {[
                { id: 'ALL', en: 'All Subjects', ta: 'அனைத்தும்' },
                { id: 'Polity', en: 'Polity', ta: 'அரசியலமைப்பு' },
                { id: 'History', en: 'History', ta: 'வரலாறு' },
                { id: 'Geography', en: 'Geography', ta: 'புவியியல்' },
                { id: 'Economics', en: 'Economics', ta: 'பொருளாதாரம்' },
                { id: 'Science', en: 'Science', ta: 'அறிவியல்' },
              ].map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => {
                    arcadeAudio.play('pop');
                    setSelectedSubject(sub.id);
                  }}
                  className={`px-3 py-2 min-h-[44px] rounded-lg text-xs font-bold border border-black shadow-[1.5px_1.5px_0px_#000] cursor-pointer transition-all flex items-center justify-center ${
                    selectedSubject === sub.id
                      ? 'bg-[#8FDCE7] text-black -translate-y-0.5'
                      : 'bg-[#0E1424] text-slate-300 hover:bg-[#1A2238]'
                  }`}
                >
                  {isTamil ? sub.ta : sub.en}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2-Column Responsive Workspace */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column: Fact List Selector */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider px-1">
              {isTamil ? 'பாட வாரியான தகவல்கள்' : 'Class & Subject Box Units'} ({filteredFacts.length})
            </div>

            <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
              {filteredFacts.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs bg-[#0B101E] border-2 border-black rounded-2xl">
                  {isTamil ? 'பொருத்தமான தகவல்கள் கிடைக்கவில்லை.' : 'No matching box facts found.'}
                </div>
              ) : (
                filteredFacts.map((fact) => {
                  const isSelected = activeFact.id === fact.id;
                  return (
                    <div
                      key={fact.id}
                      onClick={() => {
                        arcadeAudio.play('click');
                        setActiveFactId(fact.id);
                      }}
                      className={`codedex-card p-3.5 rounded-2xl border-2 border-black cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#151C33] border-[#FFC759] shadow-[4px_4px_0px_#000] -translate-y-0.5'
                          : 'bg-[#0B101E] hover:bg-[#13192C] shadow-[2px_2px_0px_#000]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="font-mono text-[10px] font-black px-2 py-0.5 rounded bg-black/40 text-[#FFC759] border border-[#FFC759]/40">
                          Class {fact.std} • {isTamil ? fact.subjectTa : fact.subject}
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30">
                          {fact.pyqFrequency}
                        </span>
                      </div>
                      <h4 className="font-headline text-sm font-black text-white m-0 leading-snug">
                        {isTamil ? fact.titleTa : fact.titleEn}
                      </h4>
                      <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 mb-0">
                        {isTamil ? fact.contentTa : fact.contentEn}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Hero Focus Card & Pitfall Breaker */}
          <div className="lg:col-span-7">
            {activeFact ? (
              <div className="codedex-card-raised bg-[#0E1424] border-[3px] border-black rounded-3xl p-5 sm:p-7 shadow-[6px_6px_0px_#000] space-y-5 sticky top-2">
                {/* Provenance Tag Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-3">
                  <div className="flex items-center gap-2">
                    <span className="codedex-pill bg-[#FFC759] text-black font-mono font-black text-xs">
                      {isTamil ? `வகுப்பு ${activeFact.std}` : `Standard ${activeFact.std}`}
                    </span>
                    <span className="codedex-pill bg-[#151C33] text-slate-200 font-mono text-xs font-bold border border-black">
                      {activeFact.termOrVol}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#3BCA6D] font-black bg-black/40 px-3 py-1 rounded-lg border border-black">
                    ⚡ {activeFact.pyqFrequency}
                  </span>
                </div>

                {/* Chapter & Title */}
                <div>
                  <span className="text-xs text-slate-400 font-bold block mb-1">
                    {isTamil ? activeFact.chapterTitleTa : activeFact.chapterTitleEn}
                  </span>
                  <h2 className="font-headline text-xl sm:text-2xl font-black text-white tracking-tight m-0">
                    {isTamil ? activeFact.titleTa : activeFact.titleEn}
                  </h2>
                </div>

                {/* Official Textbook Content Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#0B101E] border-2 border-black shadow-[3px_3px_0px_#000] text-sm sm:text-base leading-relaxed text-slate-100 font-medium">
                  {isTamil ? activeFact.contentTa : activeFact.contentEn}
                </div>

                {/* Interactive Examiner Pitfall / Trap Breaker */}
                <div className="rounded-2xl border-2 border-black overflow-hidden shadow-[3px_3px_0px_#000]">
                  <div
                    onClick={() => toggleTrap(activeFact.id)}
                    className="p-3.5 bg-[#251016] flex items-center justify-between cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-2 text-rose-300 font-headline font-black text-xs sm:text-sm">
                      <AlertTriangle size={17} className="text-rose-400 shrink-0" />
                      <span>{isTamil ? 'தேர்வாணையர் பொறி (TNPSC Trap Analysis)' : 'Examiner Trap Analysis'}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-rose-300">
                      {revealedTraps[activeFact.id] ? (isTamil ? 'மறை' : 'Hide') : (isTamil ? 'காட்டு →' : 'Reveal →')}
                    </span>
                  </div>

                  {revealedTraps[activeFact.id] && (
                    <div className="p-4 bg-[#1C0D12] text-xs sm:text-sm text-rose-100 leading-relaxed border-t-2 border-black">
                      {isTamil ? activeFact.examinerTrapTa : activeFact.examinerTrapEn}
                    </div>
                  )}
                </div>

                {/* Action Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {activeFact.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-slate-400 border border-black">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      arcadeAudio.play('buttonPress');
                      setScreen('pyq-archive');
                    }}
                    className="codedex-btn codedex-btn-gold px-4 py-2 text-xs font-black text-black flex items-center gap-1.5 border-2 border-black shadow-[2px_2px_0px_#000]"
                  >
                    <span>{isTamil ? 'முந்தைய வினாக்களில் பார்க்க' : 'View in PYQ Archive'}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
