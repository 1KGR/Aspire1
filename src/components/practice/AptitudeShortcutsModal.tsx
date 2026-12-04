import React, { useState, useEffect, useId } from 'react';
import {
  Calculator,
  X,
  Search,
  Sparkles,
  Zap,
  Timer,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ChevronRight,
  Play,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  APTITUDE_SHORTCUTS_VAULT,
  AptitudeShortcutItem,
} from '../../data/aptitudeShortcutsData';

export interface AptitudeShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const AptitudeShortcutsModal: React.FC<AptitudeShortcutsModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, setScreen } = useApp();
  const isTamil = uiLanguage === 'ta';
  const titleId = useId();

  const [selectedTopic, setSelectedTopic] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeShortcutId, setActiveShortcutId] = useState<string>(APTITUDE_SHORTCUTS_VAULT[0]?.id || '');
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});

  // Mental Math Countdown Timer State (15s sprint)
  const [timerSeconds, setTimerSeconds] = useState<number>(15);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      arcadeAudio.play('incorrect');
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const handleStartTimer = (seconds: number = 15) => {
    arcadeAudio.play('click');
    setTimerSeconds(seconds);
    setIsTimerRunning(true);
  };

  const handleResetTimer = () => {
    arcadeAudio.play('pop');
    setIsTimerRunning(false);
    setTimerSeconds(15);
  };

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

  const topicsList = [
    { id: 'ALL', en: 'All Topics', ta: 'அனைத்து பகுதிகள்' },
    { id: 'time-and-work', en: 'Time & Work', ta: 'காலம் & வேலை' },
    { id: 'simple-compound-interest', en: 'SI & CI', ta: 'தனிவட்டி & கூட்டுவட்டி' },
    { id: 'lcm-and-hcf', en: 'LCM & HCF', ta: 'மீ.சி.ம & மீ.பொ.வ' },
    { id: 'ratio-and-proportion', en: 'Ratio', ta: 'விகிதம்' },
    { id: 'mensuration', en: 'Mensuration', ta: 'பரப்பளவு & கனஅளவு' },
    { id: 'reasoning-clocks', en: 'Clocks & Reasoning', ta: 'கடிகாரம் & தர்க்க அறிவு' },
  ];

  const filteredShortcuts = APTITUDE_SHORTCUTS_VAULT.filter((item) => {
    if (selectedTopic !== 'ALL' && item.topicId !== selectedTopic) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchEn =
        item.formulaTitleEn.toLowerCase().includes(q) ||
        item.topicNameEn.toLowerCase().includes(q) ||
        item.formulaSyntax.toLowerCase().includes(q);
      const matchTa =
        item.formulaTitleTa.toLowerCase().includes(q) ||
        item.topicNameTa.toLowerCase().includes(q);
      if (!matchEn && !matchTa) return false;
    }
    return true;
  });

  const activeShortcut =
    APTITUDE_SHORTCUTS_VAULT.find((s) => s.id === activeShortcutId) ||
    filteredShortcuts[0] ||
    APTITUDE_SHORTCUTS_VAULT[0];

  const handleSelectOption = (shortcutId: string, opt: string) => {
    arcadeAudio.play('pop');
    setSelectedQuizAnswers((prev) => ({ ...prev, [shortcutId]: opt }));
    setQuizSubmitted((prev) => ({ ...prev, [shortcutId]: true }));
  };

  return (
    <div
      role="dialog"
      aria-modal={!asPage}
      aria-labelledby={titleId}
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
        {/* Top Header */}
        <div className="codedex-card bg-[#0B101E] border-b-[3px] border-black p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FFC759] border-2 border-black flex items-center justify-center text-black font-black shadow-[3px_3px_0px_#000] shrink-0">
              <Calculator size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="codedex-pill bg-[#3BCA6D] text-black font-mono text-[10px] font-black uppercase">
                  TNPSC APTITUDE 25/25
                </span>
                <span className="codedex-pill bg-[#151C33] text-slate-300 font-mono text-[10px] font-bold border border-black">
                  15-Second Shortcuts
                </span>
              </div>
              <h1 id={titleId} className="font-headline text-lg sm:text-2xl font-black text-white m-0 tracking-tight">
                {isTamil ? 'கணிதம் & திறனறிவு 25/25 விசுவல் குறுக்குவழி ஸ்டுடியோ' : 'Aptitude 25/25 Shortcuts & Mental Math Studio'}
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

        {/* Search & Topic Filters */}
        <div className="p-3 sm:p-4 bg-[#151C33] border-b-[2.5px] border-black flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isTamil
                  ? 'சூத்திரம் அல்லது தலைப்பைத் தேடுக (எ.கா: கூட்டுவட்டி, காலம், ஆட்கள், LCM)...'
                  : 'Search shortcut or formula (e.g. CI, Time and Work, Ratio, LCM)...'
              }
              className="w-full bg-[#0B101E] border-2 border-black rounded-xl pl-10 pr-4 py-2 text-xs font-medium text-white placeholder-slate-400 shadow-[2px_2px_0px_#000] focus:outline-none focus:border-[#FFC759]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {topicsList.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  arcadeAudio.play('pop');
                  setSelectedTopic(t.id);
                }}
                className={`px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-bold border border-black shadow-[1.5px_1.5px_0px_#000] cursor-pointer whitespace-nowrap transition-all flex items-center justify-center ${
                  selectedTopic === t.id
                    ? 'bg-[#FFC759] text-black -translate-y-0.5'
                    : 'bg-[#0E1424] text-slate-300 hover:bg-[#1A2238]'
                }`}
              >
                {isTamil ? t.ta : t.en}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Responsive Workspace */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left List Column */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider px-1">
              {isTamil ? 'குறுக்குவழி சூத்திரங்கள்' : 'Formula Speed Cards'} ({filteredShortcuts.length})
            </div>

            <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
              {filteredShortcuts.map((s) => {
                const isSelected = activeShortcut.id === s.id;
                return (
                  <div
                    key={s.id}
                    onClick={() => {
                      arcadeAudio.play('click');
                      setActiveShortcutId(s.id);
                    }}
                    className={`codedex-card p-3.5 rounded-2xl border-2 border-black cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#151C33] border-[#FFC759] shadow-[4px_4px_0px_#000] -translate-y-0.5'
                        : 'bg-[#0B101E] hover:bg-[#13192C] shadow-[2px_2px_0px_#000]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[10px] font-black px-2 py-0.5 rounded bg-black/40 text-[#8FDCE7] border border-[#8FDCE7]/30">
                        {isTamil ? s.topicNameTa : s.topicNameEn}
                      </span>
                      <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/30">
                        ⚡ {s.timeToSolveSeconds}s
                      </span>
                    </div>

                    <h4 className="font-headline text-sm font-black text-white m-0">
                      {isTamil ? s.formulaTitleTa : s.formulaTitleEn}
                    </h4>

                    <div className="font-mono text-xs font-black text-[#FFC759] bg-[#070A12] px-2.5 py-1 rounded-lg border border-black mt-2 truncate">
                      {s.formulaSyntax}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Hero Focus Card */}
          <div className="lg:col-span-7">
            {activeShortcut && (
              <div className="codedex-card-raised bg-[#0E1424] border-[3px] border-black rounded-3xl p-5 sm:p-7 shadow-[6px_6px_0px_#000] space-y-5 sticky top-2">
                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-3">
                  <span className="codedex-pill bg-[#FFC759] text-black font-mono font-black text-xs">
                    {isTamil ? activeShortcut.topicNameTa : activeShortcut.topicNameEn}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#3BCA6D] font-bold">
                      Target: {activeShortcut.timeToSolveSeconds}s
                    </span>
                    <span className="font-mono text-xs text-slate-300 bg-black/40 px-2 py-0.5 rounded border border-black">
                      {activeShortcut.pyqFrequency}
                    </span>
                  </div>
                </div>

                {/* Title & Syntax Box */}
                <div>
                  <h2 className="font-headline text-xl sm:text-2xl font-black text-white tracking-tight m-0 mb-3">
                    {isTamil ? activeShortcut.formulaTitleTa : activeShortcut.formulaTitleEn}
                  </h2>

                  <div className="p-4 rounded-2xl bg-[#070A12] border-2 border-[#FFC759] text-center shadow-[4px_4px_0px_#000]">
                    <div className="text-[10px] font-mono text-slate-400 font-bold uppercase mb-1">
                      {isTamil ? 'குறுக்குவழி சூத்திரம் (Master Formula)' : 'Core Shortcut Formula'}
                    </div>
                    <div className="font-mono text-lg sm:text-xl font-black text-[#FFC759]">
                      {activeShortcut.formulaSyntax}
                    </div>
                  </div>
                </div>

                {/* Explanation */}
                <div className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-[#0B101E] p-3.5 rounded-2xl border border-black">
                  {isTamil ? activeShortcut.shortcutExplanationTa : activeShortcut.shortcutExplanationEn}
                </div>

                {/* Example Problem & Steps */}
                <div className="space-y-2.5">
                  <div className="font-headline text-xs font-black text-[#8FDCE7] uppercase tracking-wider">
                    {isTamil ? 'மாதிரி வினா & படிமுறைத் தீர்வு' : 'Worked TNPSC Model Problem'}
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#151C33] border-2 border-black text-xs sm:text-sm font-semibold text-white">
                    "{isTamil ? activeShortcut.exampleProblemTa : activeShortcut.exampleProblemEn}"
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0B101E] border border-black space-y-1.5 text-xs text-slate-200">
                    {(isTamil ? activeShortcut.stepByStepSolutionTa : activeShortcut.stepByStepSolutionEn).map(
                      (step, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#FFC759] text-black font-mono text-[10px] font-black flex items-center justify-center shrink-0">
                            {i + 1}
                          </span>
                          <span className="font-mono">{step}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Interactive Instant Quick-Check Widget */}
                <div className="rounded-2xl border-2 border-black bg-[#151C33] p-4 sm:p-5 shadow-[4px_4px_0px_#000] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-headline text-xs font-black text-[#FFC759] uppercase flex items-center gap-1.5">
                      <Sparkles size={14} />
                      <span>{isTamil ? 'உடனடி சோதனை வினா' : '15-Second Quick Check'}</span>
                    </span>

                    {/* Speed Timer Button */}
                    <div className="flex items-center gap-2">
                      <button
                        id="btn-aptitude-speed-timer"
                        aria-label="Start 15s Speed Timer"
                        type="button"
                        onClick={() => handleStartTimer(activeShortcut.timeToSolveSeconds)}
                        className={`codedex-btn px-3.5 py-2 min-h-[44px] text-xs font-mono font-black flex items-center gap-1.5 border border-black shadow-[1.5px_1.5px_0px_#000] cursor-pointer ${
                          isTimerRunning ? 'bg-rose-500 text-white animate-pulse' : 'bg-[#FFC759] text-black'
                        }`}
                      >
                        <Timer size={14} />
                        <span>{timerSeconds}s</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleResetTimer}
                        className="codedex-btn codedex-btn-dark p-2 min-h-[44px] min-w-[44px] text-xs text-slate-300 border border-black shadow-[1px_1px_0px_#000] flex items-center justify-center cursor-pointer"
                        title="Reset Timer"
                        aria-label="Reset Timer"
                      >
                        <RotateCcw size={14} />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-white font-medium m-0">
                    {isTamil ? activeShortcut.quickCheck.questionTa : activeShortcut.quickCheck.questionEn}
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {activeShortcut.quickCheck.options.map((opt) => {
                      const isSelected = selectedQuizAnswers[activeShortcut.id] === opt;
                      const isCorrect = opt === activeShortcut.quickCheck.correctAnswer;
                      const hasSubmitted = quizSubmitted[activeShortcut.id];

                      let btnStyle = 'bg-[#0B101E] text-slate-200 border-black hover:bg-[#1A2238]';
                      if (hasSubmitted) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-600 text-white border-black font-black';
                        } else if (isSelected) {
                          btnStyle = 'bg-rose-600 text-white border-black font-black';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectOption(activeShortcut.id, opt)}
                          className={`p-3 min-h-[44px] rounded-xl border-2 text-xs font-mono font-bold text-center cursor-pointer transition-all shadow-[2px_2px_0px_#000] flex items-center justify-center ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted[activeShortcut.id] && (
                    <div className="p-3 rounded-xl bg-[#0B101E] border border-black text-xs text-slate-300 mt-2">
                      <span className="text-[#3BCA6D] font-bold block mb-0.5">
                        {isTamil ? 'விளக்கம்:' : 'Explanation:'}
                      </span>
                      {isTamil
                        ? activeShortcut.quickCheck.explanationTa
                        : activeShortcut.quickCheck.explanationEn}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
