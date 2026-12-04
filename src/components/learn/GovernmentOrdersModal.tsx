import React, { useState, useMemo } from 'react';
import {
  FileText,
  Search,
  Filter,
  CheckCircle,
  Copy,
  BookOpen,
  Award,
  Calendar,
  Building2,
  ExternalLink,
  ChevronRight,
  Flame,
  X,
  Volume2,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LANDMARK_GO_DATABASE, LandmarkGoItem, GoCategory } from '../../data/landmarkGoData';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface GovernmentOrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const GovernmentOrdersModal: React.FC<GovernmentOrdersModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, addXp } = useApp();
  const isTa = uiLanguage === 'ta';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GoCategory | 'ALL'>('ALL');
  const [activeGoId, setActiveGoId] = useState<string>(LANDMARK_GO_DATABASE[0].id);
  const [copiedGoId, setCopiedGoId] = useState<string | null>(null);

  // Mini-Quiz interactive state
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const filteredGos = useMemo(() => {
    return LANDMARK_GO_DATABASE.filter((item) => {
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchNum = item.goNumber.toLowerCase().includes(q) || item.goNumberTa.toLowerCase().includes(q);
        const matchSub = item.subjectEn.toLowerCase().includes(q) || item.subjectTa.toLowerCase().includes(q);
        const matchDept = item.departmentEn.toLowerCase().includes(q) || item.departmentTa.toLowerCase().includes(q);
        if (!matchNum && !matchSub && !matchDept) return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategory]);

  const activeGo = useMemo(() => {
    return LANDMARK_GO_DATABASE.find((item) => item.id === activeGoId) || filteredGos[0] || LANDMARK_GO_DATABASE[0];
  }, [activeGoId, filteredGos]);

  const handleSelectGo = (id: string) => {
    arcadeAudio.play('buttonPress');
    setActiveGoId(id);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
  };

  const handleCopyCitation = (item: LandmarkGoItem) => {
    arcadeAudio.play('correct');
    const textToCopy = `[TNPSC MAINS CITATION BOX]
Authority: ${item.mainsCitationSnippet.authority}
Constitutional Anchor: ${item.mainsCitationSnippet.constitutionalAnchor}
Core Policy Objective: ${item.mainsCitationSnippet.objective}
Empirical Outcome: ${item.mainsCitationSnippet.empiricalFact}`;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).catch(() => {});
      }
    } catch {}

    setCopiedGoId(item.id);
    addXp(20);
    setTimeout(() => {
      setCopiedGoId(null);
    }, 2500);
  };

  const handleQuizAnswer = (optionKey: string) => {
    if (quizSubmitted) return;
    setSelectedQuizOption(optionKey);
    setQuizSubmitted(true);
    const isCorrect = optionKey === activeGo.keyMcq.correctAnswer;
    if (isCorrect) {
      arcadeAudio.play('correct');
      addXp(30);
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  if (!isOpen && !asPage) return null;

  return (
    <div
      className={
        asPage
          ? 'w-full min-h-[calc(100vh-4rem)] p-3 sm:p-6 bg-[#0E1424] text-white'
          : 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto'
      }
    >
      <div
        className={`w-full max-w-6xl bg-[#151C33] border-[2.5px] border-black rounded-2xl shadow-[6px_6px_0px_#000] overflow-hidden flex flex-col ${
          asPage ? 'min-h-[85vh]' : 'max-h-[92vh]'
        }`}
      >
        {/* Header Bar */}
        <div className="bg-[#0B101E] px-4 py-3 sm:px-6 sm:py-4 border-b-[2.5px] border-black flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FACC15] text-black border-2 border-black flex items-center justify-center font-black shadow-[2px_2px_0px_#000]">
              <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-[#FACC15] text-black rounded border border-black">
                  Unit 9 & Mains Paper 2/3
                </span>
                <span className="text-xs text-slate-400 hidden sm:inline">
                  {LANDMARK_GO_DATABASE.length} Landmark G.O.s
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white tracking-tight">
                {isTa ? 'அரசாணைகள் & கொள்கை விளக்கக் குறிப்புகள்' : 'Landmark Government Orders & Policy Notes'}
              </h2>
            </div>
          </div>

          {!asPage && (
            <button
              onClick={() => {
                arcadeAudio.play('buttonPress');
                onClose();
              }}
              style={{ minWidth: '44px', minHeight: '44px' }}
              className="w-11 h-11 rounded-xl bg-red-500 hover:bg-red-600 active:translate-y-0.5 text-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000] cursor-pointer"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Filter and Search Bar */}
        <div className="p-3 sm:p-4 bg-[#11172A] border-b-[2.5px] border-black flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isTa ? 'அரசாணை எண் அல்லது திட்டம் தேடுக...' : 'Search G.O. number, scheme, or department...'}
              style={{ minHeight: '44px' }}
              className="w-full bg-[#1A2342] text-white pl-10 pr-4 py-2 rounded-xl border-2 border-black text-sm font-semibold placeholder:text-slate-500 focus:outline-none focus:border-[#FACC15]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {[
              { id: 'ALL', labelEn: 'All Sectors', labelTa: 'அனைத்தும்' },
              { id: 'RESERVATION_SOCIAL_JUSTICE', labelEn: 'Reservation', labelTa: 'சமூக நீதி' },
              { id: 'WOMEN_WELFARE', labelEn: 'Women Welfare', labelTa: 'மகளிர் நலம்' },
              { id: 'EDUCATION_YOUTH', labelEn: 'Education', labelTa: 'கல்வி' },
              { id: 'PUBLIC_HEALTH', labelEn: 'Health', labelTa: 'சுகாதாரம்' },
              { id: 'ENVIRONMENT_CLIMATE', labelEn: 'Climate', labelTa: 'சுற்றுச்சூழல்' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  setSelectedCategory(cat.id as any);
                }}
                style={{ minHeight: '44px' }}
                className={`px-3 py-1.5 rounded-xl border-2 border-black text-xs font-black uppercase whitespace-nowrap transition-all shadow-[2px_2px_0px_#000] ${
                  selectedCategory === cat.id
                    ? 'bg-[#FACC15] text-black translate-x-0.5 translate-y-0.5 shadow-none'
                    : 'bg-[#151C33] text-slate-300 hover:bg-[#1E2749]'
                }`}
              >
                {isTa ? cat.labelTa : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Content Body: Two Columns */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden min-h-0">
          {/* Left Column: G.O. Roster */}
          <div className="lg:col-span-5 border-b-[2.5px] lg:border-b-0 lg:border-r-[2.5px] border-black overflow-y-auto p-3 sm:p-4 space-y-2.5 max-h-[40vh] lg:max-h-none">
            {filteredGos.length === 0 ? (
              <div className="text-center py-8 text-slate-400 font-bold text-sm">
                {isTa ? 'அரசாணைகள் எதுவும் பொருந்தவில்லை.' : 'No Government Orders matching criteria.'}
              </div>
            ) : (
              filteredGos.map((go) => {
                const isSelected = go.id === activeGo.id;
                return (
                  <div
                    key={go.id}
                    onClick={() => handleSelectGo(go.id)}
                    className={`p-3 rounded-xl border-2 border-black cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#212B4E] border-[#FACC15] shadow-[3px_3px_0px_#000] translate-x-1'
                        : 'bg-[#17203B] hover:bg-[#1E2849] shadow-[2px_2px_0px_#000]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-black text-xs sm:text-sm text-[#FACC15]">
                        {isTa ? go.goNumberTa : go.goNumber}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 bg-black/40 px-2 py-0.5 rounded border border-black">
                        {go.date}
                      </span>
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug">
                      {isTa ? go.subjectTa : go.subjectEn}
                    </h4>

                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="truncate max-w-[200px]">
                        {isTa ? go.departmentTa : go.departmentEn}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Column: Full G.O. Dossier */}
          <div className="lg:col-span-7 overflow-y-auto p-4 sm:p-6 space-y-5 bg-[#0E1424]">
            {/* Title & Metadata Card */}
            <div className="bg-[#151C33] p-4 sm:p-5 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm sm:text-base font-black px-3 py-1 bg-[#FACC15] text-black rounded-lg border-2 border-black shadow-[2px_2px_0px_#000]">
                  {isTa ? activeGo.goNumberTa : activeGo.goNumber}
                </span>
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5 bg-[#0B101E] px-3 py-1 rounded-lg border border-black">
                  <Calendar className="w-3.5 h-3.5 text-[#FACC15]" />
                  {isTa ? `தேதி: ${activeGo.date}` : `Gazette Date: ${activeGo.date}`}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-black text-white leading-tight">
                {isTa ? activeGo.subjectTa : activeGo.subjectEn}
              </h3>

              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Building2 className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span className="font-semibold">{isTa ? activeGo.departmentTa : activeGo.departmentEn}</span>
              </div>

              {activeGo.beneficiariesOrOutlay && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-700/60">
                  {activeGo.beneficiariesOrOutlay.budget && (
                    <div className="bg-[#0B101E] p-2.5 rounded-xl border border-black">
                      <span className="text-[10px] font-black text-slate-400 uppercase block">
                        {isTa ? 'நிதி ஒதுக்கீடு' : 'Budget Outlay'}
                      </span>
                      <span className="text-xs font-black text-emerald-400">
                        {activeGo.beneficiariesOrOutlay.budget}
                      </span>
                    </div>
                  )}
                  {activeGo.beneficiariesOrOutlay.beneficiaries && (
                    <div className="bg-[#0B101E] p-2.5 rounded-xl border border-black">
                      <span className="text-[10px] font-black text-slate-400 uppercase block">
                        {isTa ? 'பயனாளிகள்' : 'Beneficiaries'}
                      </span>
                      <span className="text-xs font-black text-cyan-400">
                        {activeGo.beneficiariesOrOutlay.beneficiaries}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Core Statutory Provisions */}
            <div className="bg-[#151C33] p-4 sm:p-5 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-3">
              <h4 className="text-xs sm:text-sm font-black text-[#FACC15] uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                {isTa ? 'முக்கிய சட்டக் கூறுகள் & நெறிமுறைகள்' : 'Core Statutory Provisions & Guidelines'}
              </h4>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                {(isTa ? activeGo.coreProvisionsTa : activeGo.coreProvisionsEn).map((prov, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-md bg-[#0B101E] border border-black text-[#FACC15] font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{prov}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mains Answer Citation Blueprint */}
            <div className="bg-[#1B2544] p-4 sm:p-5 rounded-2xl border-[2.5px] border-[#FACC15] shadow-[4px_4px_0px_#000] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs sm:text-sm font-black text-[#FACC15] uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  {isTa ? 'முதன்மைத் தேர்வு மேற்கோள் பெட்டி (Mains Ready)' : 'Mains Answer Citation Blueprint'}
                </h4>
                <button
                  id="btn-copy-mains-citation"
                  onClick={() => handleCopyCitation(activeGo)}
                  style={{ minHeight: '44px', minWidth: '44px' }}
                  className="px-3 py-1.5 bg-[#FACC15] hover:bg-[#EAB308] text-black font-black text-xs rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5 cursor-pointer active:translate-y-0.5"
                >
                  {copiedGoId === activeGo.id ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-800" />
                      <span>{isTa ? 'நகலெடுக்கப்பட்டது!' : 'Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{isTa ? 'மேற்கோளை நகலெடு' : 'Copy Citation'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-[#0B101E] p-3.5 rounded-xl border border-black text-xs space-y-2 font-mono">
                <div>
                  <span className="text-slate-400 font-bold block">Authority:</span>
                  <span className="text-emerald-300">{activeGo.mainsCitationSnippet.authority}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">Constitutional Anchor:</span>
                  <span className="text-cyan-300">{activeGo.mainsCitationSnippet.constitutionalAnchor}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">Core Policy Objective:</span>
                  <span className="text-slate-200">{activeGo.mainsCitationSnippet.objective}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">Empirical Impact:</span>
                  <span className="text-amber-300">{activeGo.mainsCitationSnippet.empiricalFact}</span>
                </div>
              </div>
            </div>

            {/* Interactive MCQ Drill */}
            <div className="bg-[#151C33] p-4 sm:p-5 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#FACC15] uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  {isTa ? 'அரசாணை அடிப்படையிலான நேரடி வினா' : 'Official G.O. High-Yield Question'}
                </span>
                <span className="text-[10px] font-bold text-slate-400 bg-black/40 px-2 py-0.5 rounded border border-black">
                  +30 XP
                </span>
              </div>

              <p className="text-xs sm:text-sm font-bold text-white">
                {isTa ? activeGo.keyMcq.questionTa : activeGo.keyMcq.questionEn}
              </p>

              <div className="space-y-2 pt-1">
                {activeGo.keyMcq.options.map((opt, idx) => {
                  const optKey = ['A', 'B', 'C', 'D'][idx];
                  const isSelected = selectedQuizOption === optKey;
                  const isCorrect = optKey === activeGo.keyMcq.correctAnswer;
                  let btnStyle = 'bg-[#0B101E] text-slate-200 hover:bg-[#11172A] border-black';

                  if (quizSubmitted) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-600/30 text-emerald-200 border-emerald-500 font-black';
                    } else if (isSelected) {
                      btnStyle = 'bg-rose-600/30 text-rose-200 border-rose-500 font-bold';
                    }
                  } else if (isSelected) {
                    btnStyle = 'bg-[#FACC15] text-black font-black border-black';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleQuizAnswer(optKey)}
                      disabled={quizSubmitted}
                      style={{ minHeight: '44px' }}
                      className={`w-full text-left p-3 rounded-xl border-2 text-xs sm:text-sm transition-all flex items-center justify-between gap-2 shadow-[2px_2px_0px_#000] ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {quizSubmitted && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {quizSubmitted && (
                <div className="mt-3 p-3 bg-[#0B101E] rounded-xl border border-black text-xs text-slate-300">
                  <span className="font-bold text-[#FACC15] block mb-1">
                    {isTa ? 'விளக்கம்:' : 'Statutory Rationale:'}
                  </span>
                  {isTa ? activeGo.keyMcq.explanationTa : activeGo.keyMcq.explanationEn}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
