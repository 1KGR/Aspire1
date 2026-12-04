import React, { useState, useEffect, useId } from 'react';
import {
  BookOpen,
  X,
  Search,
  Sparkles,
  AlertTriangle,
  FileCheck,
  CheckCircle2,
  Languages,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  ADMINISTRATIVE_TERMS_VAULT,
  GRAMMAR_TRAP_RULES_VAULT,
  AdministrativeTermItem,
  GrammarRuleItem,
} from '../../data/administrativeTamilData';

export interface AdministrativeTamilModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const AdministrativeTamilModal: React.FC<AdministrativeTamilModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, setScreen } = useApp();
  const isTamil = uiLanguage === 'ta';
  const titleId = useId();

  const [activeTab, setActiveTab] = useState<'glossary' | 'grammar'>('glossary');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('ALL');
  const [selectedGrammarCat, setSelectedGrammarCat] = useState<string>('ALL');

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

  const filteredTerms = ADMINISTRATIVE_TERMS_VAULT.filter((item) => {
    if (selectedDept !== 'ALL' && item.departmentCategory !== selectedDept) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchEn = item.englishTerm.toLowerCase().includes(q) || item.exampleUsageEn.toLowerCase().includes(q);
      const matchTa = item.tamilTerm.toLowerCase().includes(q) || item.exampleUsageTa.toLowerCase().includes(q);
      if (!matchEn && !matchTa) return false;
    }
    return true;
  });

  const filteredGrammar = GRAMMAR_TRAP_RULES_VAULT.filter((item) => {
    if (selectedGrammarCat !== 'ALL' && item.ruleCategory !== selectedGrammarCat) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchEn = item.ruleTitleEn.toLowerCase().includes(q) || item.ruleExplanationEn.toLowerCase().includes(q);
      const matchTa = item.ruleTitleTa.toLowerCase().includes(q) || item.ruleExplanationTa.toLowerCase().includes(q);
      if (!matchEn && !matchTa) return false;
    }
    return true;
  });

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
              <Languages size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="codedex-pill bg-[#8FDCE7] text-black font-mono text-[10px] font-black uppercase">
                  TAMIL NADU OFFICIAL GAZETTE
                </span>
                <span className="codedex-pill bg-[#151C33] text-slate-300 font-mono text-[10px] font-bold border border-black">
                  பொதுத்தமிழ் 100/100
                </span>
              </div>
              <h1 id={titleId} className="font-headline text-lg sm:text-2xl font-black text-white m-0 tracking-tight">
                {isTamil ? 'அதிகாரப்பூர்வ ஆட்சிச்சொல் அகராதி & இலக்கணப் பொறிகள்' : 'Official Administrative Tamil (ஆட்சிச்சொல் அகராதி) & Grammar Traps'}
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

        {/* Tab Selector & Search Bar */}
        <div className="p-3 sm:p-4 bg-[#151C33] border-b-[2.5px] border-black flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('toggle');
                setActiveTab('glossary');
              }}
              className={`px-4 py-2 min-h-[44px] rounded-xl text-xs font-headline font-black border-2 border-black transition-all flex items-center justify-center ${
                activeTab === 'glossary'
                  ? 'bg-[#FFC759] text-black shadow-[3px_3px_0px_#000] -translate-y-0.5'
                  : 'bg-[#0E1424] text-slate-300 hover:bg-[#13192C]'
              }`}
            >
              📜 {isTamil ? 'ஆட்சிச்சொல் அகராதி' : 'Administrative Glossary'} ({ADMINISTRATIVE_TERMS_VAULT.length})
            </button>

            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('toggle');
                setActiveTab('grammar');
              }}
              className={`px-4 py-2 min-h-[44px] rounded-xl text-xs font-headline font-black border-2 border-black transition-all flex items-center justify-center ${
                activeTab === 'grammar'
                  ? 'bg-[#8FDCE7] text-black shadow-[3px_3px_0px_#000] -translate-y-0.5'
                  : 'bg-[#0E1424] text-slate-300 hover:bg-[#13192C]'
              }`}
            >
              ✍️ {isTamil ? 'இலக்கணப் பொறி விதிகள்' : 'Grammar Trap Rules'} ({GRAMMAR_TRAP_RULES_VAULT.length})
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isTamil ? 'சொல் அல்லது விதியைத் தேடுக...' : 'Search term or rule...'}
              className="w-full bg-[#0B101E] border-2 border-black rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#FFC759]"
            />
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activeTab === 'glossary' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-1.5 pb-1">
                {[
                  'ALL',
                  'General Administration',
                  'Finance & Revenue',
                  'Judiciary & Law',
                  'Personnel & Service Rules',
                  'Secretariat',
                ].map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setSelectedDept(dept);
                    }}
                    className={`px-3 py-2 min-h-[44px] rounded-lg text-xs font-mono font-bold border border-black shadow-[1.5px_1.5px_0px_#000] cursor-pointer transition-all flex items-center justify-center ${
                      selectedDept === dept ? 'bg-[#FFC759] text-black -translate-y-0.5' : 'bg-[#0B101E] text-slate-300 hover:bg-[#13192C]'
                    }`}
                  >
                    {dept === 'ALL' ? (isTamil ? 'அனைத்துத் துறைகளும்' : 'All Departments') : dept}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredTerms.map((item) => (
                  <div
                    key={item.id}
                    className="codedex-card bg-[#0E1424] border-2 border-black rounded-2xl p-4 shadow-[3px_3px_0px_#000] space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-black px-2 py-0.5 rounded bg-black/40 text-[#8FDCE7] border border-[#8FDCE7]/30">
                        {item.departmentCategory}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30">
                        ⚡ {item.pyqFrequency}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-2 border-b border-black pb-2">
                      <span className="font-headline text-base font-black text-white">{item.englishTerm}</span>
                      <span className="font-headline text-lg font-black text-[#FFC759]">{item.tamilTerm}</span>
                    </div>

                    <div className="text-xs text-slate-300 leading-relaxed bg-[#0B101E] p-2.5 rounded-xl border border-black">
                      <div className="text-[10px] font-mono font-bold text-slate-400 uppercase mb-0.5">
                        {isTamil ? 'அரசு நடைமுறைப் பயன்பாடு:' : 'Official Gazette Usage:'}
                      </div>
                      <p className="m-0 text-slate-200">{isTamil ? item.exampleUsageTa : item.exampleUsageEn}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-1.5 pb-1">
                {[
                  'ALL',
                  'வல்லினம் மிகும் இடங்கள்',
                  'வல்லினம் மிகா இடங்கள்',
                  'மரபுச் சொற்கள்',
                  'ஒருமை - பன்மை மரபு',
                ].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setSelectedGrammarCat(cat);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border border-black shadow-[1.5px_1.5px_0px_#000] cursor-pointer transition-all ${
                      selectedGrammarCat === cat ? 'bg-[#8FDCE7] text-black -translate-y-0.5' : 'bg-[#0B101E] text-slate-300 hover:bg-[#13192C]'
                    }`}
                  >
                    {cat === 'ALL' ? (isTamil ? 'அனைத்து இலக்கண பகுதிகள்' : 'All Rules') : cat}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {filteredGrammar.map((rule) => (
                  <div
                    key={rule.id}
                    className="codedex-card bg-[#0E1424] border-2 border-black rounded-2xl p-5 shadow-[4px_4px_0px_#000] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="codedex-pill bg-[#FFC759] text-black font-mono text-[10px] font-black uppercase">
                        {rule.ruleCategory}
                      </span>
                    </div>

                    <h3 className="font-headline text-base font-black text-white m-0">
                      {rule.ruleTitleTa}
                    </h3>

                    <p className="text-xs text-slate-200 leading-relaxed m-0">
                      {isTamil ? rule.ruleExplanationTa : rule.ruleExplanationEn}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-xl bg-[#0D2417] border-2 border-[#3BCA6D] shadow-[2px_2px_0px_#000]">
                        <div className="text-[11px] font-mono font-black text-[#3BCA6D] uppercase mb-1.5 flex items-center gap-1">
                          <CheckCircle2 size={13} />
                          <span>{isTamil ? 'சரியான சான்றுகள் (Correct)' : 'Correct Examples'}</span>
                        </div>
                        <ul className="text-xs text-emerald-100 space-y-1 pl-4 list-disc m-0">
                          {rule.correctExamples.map((ex, i) => (
                            <li key={i}>{ex}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-3 rounded-xl bg-[#261014] border-2 border-rose-500 shadow-[2px_2px_0px_#000]">
                        <div className="text-[11px] font-mono font-black text-rose-300 uppercase mb-1.5 flex items-center gap-1">
                          <AlertTriangle size={13} />
                          <span>{isTamil ? 'பொறி / தவறானவை (Trap / Errors)' : 'Common Pitfalls'}</span>
                        </div>
                        <ul className="text-xs text-rose-100 space-y-1 pl-4 list-disc m-0">
                          {rule.incorrectTrapExamples.map((ex, i) => (
                            <li key={i}>{ex}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#0B101E] border border-black flex items-start gap-2 text-xs text-amber-200">
                      <Sparkles size={15} className="text-[#FFC759] shrink-0 mt-0.5" />
                      <span>{rule.examinerTrapTipTa}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
