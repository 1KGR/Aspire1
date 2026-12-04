import React, { useState } from 'react';
import {
  TrendingUp,
  PieChart,
  DollarSign,
  Award,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Building,
  HelpCircle,
  ChevronRight,
  X,
  Target,
  Sparkles,
  Zap,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  TN_FISCAL_MACRO_METRICS,
  TN_DEPARTMENTAL_OUTLAYS,
  TN_FLAGSHIP_BUDGET_SCHEMES,
  TN_BUDGET_EXAM_QUIZ,
  FiscalMetric,
  DepartmentalOutlay,
  BudgetScheme,
} from '../../data/tnBudgetSurveyData';

type BudgetTab = 'FISCAL_MACRO' | 'DEPARTMENT_OUTLAYS' | 'FLAGSHIP_SCHEMES' | 'EXAM_VAULT';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnBudgetSurveyModal: React.FC<Props> = ({ isOpen, onClose, asPage = false }) => {
  const { uiLanguage, addXp } = useApp();
  const isTa = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<BudgetTab>('FISCAL_MACRO');
  const [selectedMacroCategory, setSelectedMacroCategory] = useState<string>('ALL');
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>('kmgt-scheme');
  const [copiedSchemeId, setCopiedSchemeId] = useState<string | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  const activeScheme: BudgetScheme =
    TN_FLAGSHIP_BUDGET_SCHEMES.find((s) => s.id === selectedSchemeId) || TN_FLAGSHIP_BUDGET_SCHEMES[0];

  const handleTabChange = (tab: BudgetTab) => {
    arcadeAudio.play('buttonPress');
    setActiveTab(tab);
  };

  const handleSelectScheme = (id: string) => {
    arcadeAudio.play('buttonPress');
    setSelectedSchemeId(id);
  };

  const handleQuizAnswer = (qId: string, chosenIdx: number, correctIdx: number) => {
    if (quizAnswers[qId] !== undefined) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: chosenIdx }));
    setShowExplanation((prev) => ({ ...prev, [qId]: true }));

    if (chosenIdx === correctIdx) {
      arcadeAudio.play('correct');
      addXp(25);
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  const handleCopySchemeBlueprint = (scheme: BudgetScheme) => {
    arcadeAudio.play('buttonPress');
    const blueprint = `[TAMIL NADU BUDGET SCHEME CITATION - UNIT 9 & MAINS]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Scheme: ${scheme.schemeNameEn} (${scheme.schemeNameTa})
Budget Allocation: ₹${scheme.outlayCrores} Crore
Nodal Department: ${scheme.departmentEn} (${scheme.departmentTa})
Beneficiary Reach: ${scheme.beneficiariesCount}
Target Demographic: ${scheme.targetGroupEn}
Statutory Objective: ${scheme.statutoryObjectiveEn}
Mains Evaluator Keywords: ${scheme.mainsAnswerKeywords.join(', ')}
Source: Tamil Nadu Finance Department Budget Speech & Policy Notes
Verified by: Aspire1 TNPSC Government Prep Studio`;

    navigator.clipboard.writeText(blueprint);
    setCopiedSchemeId(scheme.id);
    setTimeout(() => setCopiedSchemeId(null), 3000);
  };

  const filteredMacroMetrics = TN_FISCAL_MACRO_METRICS.filter((m) => {
    if (selectedMacroCategory === 'ALL') return true;
    return m.category === selectedMacroCategory;
  });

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
        className={`w-full max-w-6xl bg-[#151C33] border-[3px] border-black rounded-2xl shadow-[6px_6px_0px_#000] overflow-hidden flex flex-col ${
          asPage ? 'min-h-[85vh]' : 'max-h-[92vh]'
        }`}
      >
        {/* Header Bar */}
        <div className="bg-[#0B101E] border-b-2 border-black p-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#10B981] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center text-black shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black tracking-wide text-white">
                  {isTa ? 'தமிழக பட்ஜெட் & பொருளாதார ஆய்வு வழிகாட்டி' : 'Tamil Nadu Budget & Economic Survey Navigator'}
                </h2>
                <span className="px-2 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                  Unit 9 & Mains
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-200/90 font-medium mt-0.5">
                {isTa
                  ? 'GSDP ₹31.55 லட்சம் கோடி, தனிநபர் வருமானம், துறைசார் நிதி ஒதுக்கீடுகள் & முக்கிய திட்டங்கள்'
                  : 'GSDP ₹31.55 Lakh Cr, Per Capita Income, Departmental Outlays & Flagship Welfare Schemes'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  onClose();
                }}
                style={{ minWidth: '44px', minHeight: '44px' }}
                className="w-11 h-11 bg-rose-500 hover:bg-rose-600 text-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000] flex items-center justify-center transition active:translate-x-0.5 active:translate-y-0.5 cursor-pointer shrink-0"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b-2 border-black bg-[#11172A] p-2 gap-2 overflow-x-auto no-scrollbar shrink-0">
          <button
            onClick={() => handleTabChange('FISCAL_MACRO')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'FISCAL_MACRO'
                ? 'bg-[#10B981] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            {isTa ? 'பொருளாதார மேக்ரோ குறிகாட்டிகள்' : 'Fiscal & Macro Metrics'}
          </button>

          <button
            onClick={() => handleTabChange('DEPARTMENT_OUTLAYS')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'DEPARTMENT_OUTLAYS'
                ? 'bg-[#10B981] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <PieChart className="w-4 h-4" />
            {isTa ? 'துறைசார் நிதி ஒதுக்கீடுகள்' : 'Departmental Outlays'}
          </button>

          <button
            onClick={() => handleTabChange('FLAGSHIP_SCHEMES')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'FLAGSHIP_SCHEMES'
                ? 'bg-[#10B981] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            {isTa ? 'முதன்மையான நலத்திட்டங்கள்' : 'Flagship Budget Schemes'}
          </button>

          <button
            onClick={() => handleTabChange('EXAM_VAULT')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'EXAM_VAULT'
                ? 'bg-[#10B981] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            {isTa ? 'பட்ஜெட் தேர்வு வினாடி வினா' : 'Budget Exam Quiz'}
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* TAB 1: FISCAL & MACRO METRICS */}
          {activeTab === 'FISCAL_MACRO' && (
            <div className="space-y-6">
              {/* Category Filter */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {(['ALL', 'MACRO', 'REVENUE', 'DEFICIT', 'DEBT'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      arcadeAudio.play('buttonPress');
                      setSelectedMacroCategory(cat);
                    }}
                    style={{ minHeight: '38px' }}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs font-black rounded-lg border border-black cursor-pointer transition shrink-0 ${
                      selectedMacroCategory === cat
                        ? 'bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]'
                        : 'bg-[#1E293B] text-slate-300 hover:bg-[#334155]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMacroMetrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="p-5 bg-[#11172A] border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 text-[11px] font-black bg-[#10B981] text-black rounded border border-black shadow-[1px_1px_0px_#000]">
                          {metric.category}
                        </span>
                        <span className="text-[11px] font-bold text-emerald-400">Statutory Fact</span>
                      </div>

                      <h3 className="font-black text-sm text-white">
                        {isTa ? metric.indicatorTa : metric.indicatorEn}
                      </h3>

                      <div className="p-3 bg-[#0B101E] rounded-lg border border-slate-800">
                        <div className="text-base sm:text-lg font-black text-amber-300 font-mono">
                          {isTa ? metric.valueTa : metric.valueEn}
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed font-medium">
                        {isTa ? metric.trendTa : metric.trendEn}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-700/60 text-xs">
                      <div className="p-2 bg-[#1A233D] rounded border border-slate-700 text-cyan-200">
                        <span className="font-bold text-amber-300 block mb-0.5">
                          {isTa ? 'தேர்வாணையக் குறிப்பு:' : 'Exam Valuation Point:'}
                        </span>
                        {isTa ? metric.examNoteTa : metric.examNoteEn}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: DEPARTMENTAL OUTLAYS */}
          {activeTab === 'DEPARTMENT_OUTLAYS' && (
            <div className="space-y-6">
              <div className="bg-[#0B101E] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000]">
                <h3 className="font-black text-sm sm:text-base text-white">
                  {isTa ? 'தமிழக நிதிநிலை அறிக்கை — முக்கிய துறைசார் ஒதுக்கீடுகள்' : 'Tamil Nadu Budget Outlays by Sector'}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isTa
                    ? 'பள்ளிக் கல்வித்துறை ₹44,042 கோடியுடன் முதலிடம். வேளாண் தனி பட்ஜெட் ₹42,282 கோடி.'
                    : 'School Education leads with ₹44,042 Cr (14.8%), followed by Agriculture Budget with ₹42,282 Cr (14.2%).'}
                </p>
              </div>

              <div className="space-y-4">
                {TN_DEPARTMENTAL_OUTLAYS.map((dept) => (
                  <div
                    key={dept.departmentCode}
                    className="p-4 bg-[#11172A] border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#FFE600] text-black font-black text-xs flex items-center justify-center border border-black shadow-[1.5px_1.5px_0px_#000] shrink-0">
                          <Building className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-black text-sm text-white">{isTa ? dept.nameTa : dept.nameEn}</h4>
                          <span className="text-xs text-slate-400 font-mono">{dept.departmentCode}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-base font-black text-emerald-400 font-mono">
                            ₹{dept.budgetOutlayCrores.toLocaleString()} Cr
                          </div>
                          <span className="text-[11px] text-amber-300 font-bold">{dept.sharePercentage}% of Budget</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar Visualization */}
                    <div className="w-full bg-[#0B101E] rounded-full h-2.5 border border-slate-700 overflow-hidden">
                      <div
                        className="bg-[#10B981] h-2.5 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(dept.sharePercentage * 5, 100)}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                      <div className="p-2 bg-[#0B101E] rounded border border-slate-800">
                        <span className="text-slate-400 font-bold block mb-0.5">
                          {isTa ? 'முக்கியத் திட்டம்:' : 'Highlight Scheme:'}
                        </span>
                        <span className="text-cyan-300 font-medium">
                          {isTa ? dept.highlightSchemeTa : dept.highlightSchemeEn}
                        </span>
                      </div>

                      <div className="p-2 bg-[#0B101E] rounded border border-slate-800">
                        <span className="text-slate-400 font-bold block mb-0.5">
                          {isTa ? 'கொள்கை முக்கியத்துவம்:' : 'Policy Significance:'}
                        </span>
                        <span className="text-slate-300 font-medium">
                          {isTa ? dept.significanceTa : dept.significanceEn}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: FLAGSHIP BUDGET SCHEMES */}
          {activeTab === 'FLAGSHIP_SCHEMES' && (
            <div className="space-y-6">
              {/* Scheme Selector Ribbon */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar p-1">
                {TN_FLAGSHIP_BUDGET_SCHEMES.map((scheme) => (
                  <button
                    key={scheme.id}
                    onClick={() => handleSelectScheme(scheme.id)}
                    style={{ minHeight: '44px' }}
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-black rounded-xl border-2 border-black flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
                      scheme.id === selectedSchemeId
                        ? 'bg-[#10B981] text-black shadow-[3px_3px_0px_#000]'
                        : 'bg-[#1E294D] text-slate-300 hover:bg-[#283564]'
                    }`}
                  >
                    <span>{isTa ? scheme.schemeNameTa.split(' (')[0] : scheme.schemeNameEn.split(' (')[0]}</span>
                  </button>
                ))}
              </div>

              {/* Active Scheme Detailed Dossier */}
              <div className="p-5 bg-[#11172A] border-2 border-black rounded-xl shadow-[5px_5px_0px_#000] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
                  <div>
                    <h3 className="text-lg font-black text-white">
                      {isTa ? activeScheme.schemeNameTa : activeScheme.schemeNameEn}
                    </h3>
                    <p className="text-xs text-cyan-300 font-medium mt-0.5">
                      {isTa ? activeScheme.departmentTa : activeScheme.departmentEn}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="px-3 py-1.5 bg-[#0B101E] border border-emerald-500 rounded-lg text-right">
                      <span className="text-[10px] text-slate-400 block">{isTa ? 'நிதி ஒதுக்கீடு' : 'Outlay'}</span>
                      <span className="font-black text-emerald-400 font-mono text-sm sm:text-base">
                        ₹{activeScheme.outlayCrores} Cr
                      </span>
                    </div>

                    <button
                      onClick={() => handleCopySchemeBlueprint(activeScheme)}
                      style={{ minHeight: '44px' }}
                      className="min-h-[44px] px-3.5 py-2 text-xs font-black bg-[#FFE600] text-black rounded-xl border border-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5 cursor-pointer transition active:translate-x-0.5 active:translate-y-0.5"
                      title="Copy Mains Model Citation"
                    >
                      {copiedSchemeId === activeScheme.id ? (
                        <>
                          <Check className="w-4 h-4 text-black" />
                          <span>{isTa ? 'நகலெடுக்கப்பட்டது!' : 'Copied!'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-black" />
                          <span>{isTa ? 'மேற்கோள் நகல்' : 'Copy Citation'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-[#0B101E] rounded-lg border border-slate-800 space-y-1">
                    <span className="text-slate-400 font-bold block">{isTa ? 'பயனாளி விவரம்:' : 'Beneficiary Reach:'}</span>
                    <span className="text-white font-bold">{activeScheme.beneficiariesCount}</span>
                  </div>

                  <div className="p-3 bg-[#0B101E] rounded-lg border border-slate-800 space-y-1">
                    <span className="text-slate-400 font-bold block">{isTa ? 'தகுதி வரம்பு:' : 'Target Demographic:'}</span>
                    <span className="text-slate-200">
                      {isTa ? activeScheme.targetGroupTa : activeScheme.targetGroupEn}
                    </span>
                  </div>
                </div>

                <div className="p-3.5 bg-[#1A233D] rounded-lg border border-slate-700 space-y-1.5 text-xs">
                  <span className="text-amber-300 font-bold block">{isTa ? 'சட்டப்பூர்வ நோக்கம்:' : 'Statutory Objective:'}</span>
                  <p className="text-slate-200 leading-relaxed font-medium">
                    {isTa ? activeScheme.statutoryObjectiveTa : activeScheme.statutoryObjectiveEn}
                  </p>
                </div>

                <div className="pt-2 space-y-2">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-wider block">
                    {isTa ? 'முதன்மைத் தேர்வு மதிப்பெண் குறிப்புச் சொற்கள் (Keywords):' : 'Mains Evaluator High-Scoring Keywords:'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeScheme.mainsAnswerKeywords.map((kw, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 text-xs font-bold bg-[#0B101E] text-emerald-300 border border-emerald-500/40 rounded-lg"
                      >
                        ✓ {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: EXAM VAULT QUIZ */}
          {activeTab === 'EXAM_VAULT' && (
            <div className="space-y-6">
              <div className="bg-[#0B101E] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-black text-sm sm:text-base text-white">
                    {isTa ? 'தமிழக பட்ஜெட் & பொருளாதார ஆய்வு தேர்வு வினாடி வினா' : 'TN Budget & Economic Survey Practice Questions'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isTa
                      ? 'அலகு 9 மற்றும் முதன்மைத் தேர்வுக்கான உண்மையான முந்தைய வினாக்கள் மாதிரி'
                      : 'High-yield Unit 9 MCQs curated from recent TNPSC Group 1, Group 2, and Group 4 exams'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-amber-300 bg-amber-400/20 px-3 py-1 rounded-lg border border-amber-400/30">
                    +25 XP per correct answer
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {TN_BUDGET_EXAM_QUIZ.map((q, idx) => {
                  const answered = quizAnswers[q.id] !== undefined;
                  const chosen = quizAnswers[q.id];
                  const isCorrect = chosen === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className="p-5 bg-[#11172A] border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] space-y-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <span className="w-6 h-6 rounded bg-[#10B981] text-black font-black text-xs flex items-center justify-center border border-black shadow-[1px_1px_0px_#000] shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <h4 className="font-black text-sm text-white leading-snug">
                            {isTa ? q.questionTa : q.questionEn}
                          </h4>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 bg-[#0B101E] px-2 py-0.5 rounded border border-slate-800 shrink-0">
                          {q.pyqReference}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {(isTa ? q.optionsTa : q.optionsEn).map((opt, optIdx) => {
                          const isOptionChosen = chosen === optIdx;
                          const isOptionCorrect = optIdx === q.correctIndex;

                          let btnStyle = 'bg-[#0B101E] border-slate-700 text-slate-300 hover:border-slate-500';
                          if (answered) {
                            if (isOptionCorrect) {
                              btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200';
                            } else if (isOptionChosen) {
                              btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200';
                            } else {
                              btnStyle = 'bg-[#0B101E]/50 border-slate-800 text-slate-500';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleQuizAnswer(q.id, optIdx, q.correctIndex)}
                              disabled={answered}
                              style={{ minHeight: '44px' }}
                              className={`min-h-[44px] p-3 rounded-lg border text-left text-xs font-bold transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {answered && isOptionCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                              )}
                              {answered && isOptionChosen && !isOptionCorrect && (
                                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {showExplanation[q.id] && (
                        <div
                          className={`p-3 rounded-lg border text-xs leading-relaxed ${
                            isCorrect
                              ? 'bg-emerald-950/40 border-emerald-500 text-emerald-200'
                              : 'bg-rose-950/40 border-rose-500 text-rose-200'
                          }`}
                        >
                          <span className="font-black block mb-1">
                            {isCorrect ? '✅ சரியான விடை! (Correct Answer)' : '❌ தவறான விடை (Incorrect)'}
                          </span>
                          {isTa ? q.explanationTa : q.explanationEn}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Bar */}
        <div className="bg-[#0B101E] border-t-2 border-black p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2 text-slate-400">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {isTa
                ? 'தரவுகள் தமிழ்நாடு நிதித்துறை வரவு-செலவுத் திட்ட உரைகள் மற்றும் பொருளாதார ஆய்வறிக்கையிலிருந்து தொகுக்கப்பட்டவை.'
                : 'Data curated from official Tamil Nadu Finance Department Budget Speeches & MTFPS.'}
            </span>
          </div>

          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              onClose();
            }}
            style={{ minHeight: '44px' }}
            className="min-h-[44px] px-5 py-2 font-black bg-[#FFE600] text-black border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] cursor-pointer transition active:translate-x-0.5 active:translate-y-0.5 ml-auto"
          >
            {isTa ? 'மூடு / நிறைவு' : 'Dismiss & Return'}
          </button>
        </div>
      </div>
    </div>
  );
};
