import React, { useState, useMemo } from 'react';
import {
  FileCheck2,
  AlertTriangle,
  CheckCircle,
  XCircle,
  HelpCircle,
  PenTool,
  Clock,
  Sparkles,
  Award,
  ChevronRight,
  ShieldCheck,
  X,
  Fingerprint,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  TNPSC_OMR_PENALTY_RULES,
  OMR_COMPLIANCE_QUIZ,
  OmrPenaltyRule,
} from '../../data/omrRulesData';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface OmrValuationSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const OmrValuationSimulatorModal: React.FC<OmrValuationSimulatorModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, addXp } = useApp();
  const isTa = uiLanguage === 'ta';

  // Simulator State: 20 sample questions for live test
  // Map of questionNumber (1..20) -> shaded option ('A' | 'B' | 'C' | 'D' | 'E')
  const [shadingState, setShadingState] = useState<Record<number, string>>({
    1: 'A',
    2: 'B',
    3: 'C',
    4: 'D',
    5: 'A',
    6: 'B',
    7: 'E',
    8: 'C',
    9: 'D',
    10: 'A',
    11: 'B',
    12: 'C',
    13: 'E',
    14: 'D',
    15: 'A',
    // 16 to 20 intentionally unshaded initially for user practice
  });

  // Candidate Written Count in Column IV
  const [writtenCounts, setWrittenCounts] = useState({
    A: 4,
    B: 3,
    C: 3,
    D: 3,
    E: 2,
  });

  // Left Thumbprint in Box 3 state
  const [thumbprintAffixed, setThumbprintAffixed] = useState<boolean>(false);

  // Selected Pen Type
  const [selectedPen, setSelectedPen] = useState<'BLACK_BALL' | 'BLUE_BALL' | 'PENCIL'>('BLACK_BALL');

  // Active Tab
  const [activeTab, setActiveTab] = useState<'SIMULATOR' | 'RULES' | 'QUIZ'>('SIMULATOR');

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  // Compute actual counts from shading state (1..20)
  const actualCounts = useMemo(() => {
    const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    Object.values(shadingState).forEach((opt) => {
      if (counts[opt] !== undefined) {
        counts[opt]++;
      }
    });
    return counts;
  }, [shadingState]);

  const totalShaded = Object.keys(shadingState).length;
  const unshadedQuestions = Array.from({ length: 20 }, (_, i) => i + 1).filter(
    (qNum) => !shadingState[qNum]
  );

  // Calculate live penalties based on candidate actions
  const penaltyBreakdown = useMemo(() => {
    let totalPenalty = 0;
    const reasons: { titleEn: string; titleTa: string; marks: number }[] = [];

    // 1. Thumbprint check
    if (!thumbprintAffixed) {
      totalPenalty += 5;
      reasons.push({
        titleEn: 'Left Thumb Impression missing in Box 3',
        titleTa: 'பெட்டி 3-ல் இடது கை பெருவிரல் ரேகை பதிக்கப்படவில்லை',
        marks: 5,
      });
    }

    // 2. Pen check
    if (selectedPen !== 'BLACK_BALL') {
      totalPenalty += 5;
      reasons.push({
        titleEn: selectedPen === 'BLUE_BALL' ? 'Blue pen used instead of Black' : 'Pencil used on OMR',
        titleTa: selectedPen === 'BLUE_BALL' ? 'கருப்புக்குப் பதிலாக நீல நிற பேனா பயன்படுத்தப்பட்டது' : 'OMR-ல் பென்சில் பயன்படுத்தப்பட்டது',
        marks: 5,
      });
    }

    // 3. Option E unshaded check
    if (unshadedQuestions.length > 0) {
      totalPenalty += 2;
      reasons.push({
        titleEn: `${unshadedQuestions.length} question(s) left completely blank (neither A,B,C,D nor E shaded)`,
        titleTa: `${unshadedQuestions.length} வினாக்களுக்கு எந்த வட்டமும் (E உட்பட) நிரப்பப்படவில்லை`,
        marks: 2,
      });
    }

    // 4. Column IV count mismatch check
    const hasCountMismatch =
      writtenCounts.A !== actualCounts.A ||
      writtenCounts.B !== actualCounts.B ||
      writtenCounts.C !== actualCounts.C ||
      writtenCounts.D !== actualCounts.D ||
      writtenCounts.E !== actualCounts.E;

    if (hasCountMismatch) {
      totalPenalty += 2;
      reasons.push({
        titleEn: 'Column IV written count does not match actual shaded bubbles on Side 2',
        titleTa: 'நிரல் IV-ல் எழுதப்பட்ட எண்ணிக்கை உண்மையான விடை வட்டங்களுடன் பொருந்தவில்லை',
        marks: 2,
      });
    }

    return { totalPenalty, reasons };
  }, [thumbprintAffixed, selectedPen, unshadedQuestions, writtenCounts, actualCounts]);

  const handleBubbleClick = (qNum: number, option: string) => {
    arcadeAudio.play('buttonPress');
    setShadingState((prev) => ({
      ...prev,
      [qNum]: option,
    }));
  };

  const handleFillAllE = () => {
    arcadeAudio.play('correct');
    setShadingState((prev) => {
      const next = { ...prev };
      for (let i = 1; i <= 20; i++) {
        if (!next[i]) {
          next[i] = 'E';
        }
      }
      return next;
    });
    addXp(15);
  };

  const handleSyncCounts = () => {
    arcadeAudio.play('correct');
    setWrittenCounts({
      A: actualCounts.A,
      B: actualCounts.B,
      C: actualCounts.C,
      D: actualCounts.D,
      E: actualCounts.E,
    });
    addXp(20);
  };

  const handleToggleThumbprint = () => {
    arcadeAudio.play('correct');
    setThumbprintAffixed(!thumbprintAffixed);
    if (!thumbprintAffixed) {
      addXp(20);
    }
  };

  const handleQuizAnswer = (qId: string, answerKey: string, correctKey: string) => {
    if (quizAnswers[qId]) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: answerKey }));
    if (answerKey === correctKey) {
      arcadeAudio.play('correct');
      addXp(25);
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
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#EF4444] text-white border-2 border-black flex items-center justify-center font-black shadow-[2px_2px_0px_#000]">
              <FileCheck2 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-[#EF4444] text-white rounded border border-black">
                  Section 15 & 17 TNPSC Rules
                </span>
                <span className="text-xs text-slate-400 hidden sm:inline">
                  Zero-Tolerance Negative Mark Prevention
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white tracking-tight">
                {isTa ? 'OMR மதிப்பீட்டு விதிகள் & மதிப்பெண் குறைப்பு வழிகாட்டி' : 'Official TNPSC OMR Valuation & Penalty Rules Simulator'}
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

        {/* Tab Selector */}
        <div className="p-3 sm:p-4 bg-[#11172A] border-b-[2.5px] border-black flex items-center gap-2 overflow-x-auto scrollbar-none">
          {[
            { id: 'SIMULATOR', labelEn: 'Live OMR Simulator & Risk Meter', labelTa: 'நேரடி OMR மாதிரி & அபாயக் கணக்கீடு' },
            { id: 'RULES', labelEn: 'Official Penalty Clauses (15 & 17)', labelTa: 'அதிகாரப்பூர்வ அபராத விதிகள்' },
            { id: 'QUIZ', labelEn: 'OMR Protocol Compliance Quiz', labelTa: 'OMR விதிமுறைத் தேர்வு' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                arcadeAudio.play('buttonPress');
                setActiveTab(tab.id as any);
              }}
              style={{ minHeight: '44px' }}
              className={`px-4 py-2 rounded-xl border-2 border-black text-xs font-black uppercase whitespace-nowrap transition-all shadow-[2px_2px_0px_#000] ${
                activeTab === tab.id
                  ? 'bg-[#EF4444] text-white translate-x-0.5 translate-y-0.5 shadow-none'
                  : 'bg-[#151C33] text-slate-300 hover:bg-[#1E2749]'
              }`}
            >
              {isTa ? tab.labelTa : tab.labelEn}
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#0E1424] space-y-6">
          {activeTab === 'SIMULATOR' && (
            <div className="space-y-6">
              {/* Top Banner: Penalty Alert Meter */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                  penaltyBreakdown.totalPenalty === 0
                    ? 'bg-emerald-950/40 border-emerald-500'
                    : 'bg-rose-950/40 border-rose-500'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center font-black text-xl shadow-[2px_2px_0px_#000] ${
                      penaltyBreakdown.totalPenalty === 0 ? 'bg-emerald-500 text-black' : 'bg-rose-500 text-white'
                    }`}
                  >
                    {penaltyBreakdown.totalPenalty === 0 ? '✓' : `-${penaltyBreakdown.totalPenalty}`}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-white">
                      {penaltyBreakdown.totalPenalty === 0
                        ? (isTa ? '100% OMR விதிமுறைத் தேர்ச்சி (0 மதிப்பெண் கழிவு)' : '100% OMR Compliance (0 Marks Deducted)')
                        : (isTa ? `எச்சரிக்கை: ${penaltyBreakdown.totalPenalty} மதிப்பெண்கள் குறைக்கப்படும் அபாயம்!` : `Warning: -${penaltyBreakdown.totalPenalty} Marks Total Penalty Deduction!`)}
                    </h3>
                    <p className="text-xs text-slate-300">
                      {penaltyBreakdown.totalPenalty === 0
                        ? (isTa ? 'உங்கள் விடைத்தாள் எந்தவொரு அபராதமும் இன்றி முழுமையாக ஸ்கேன் செய்யப்படும்.' : 'Optical scanner will process your sheet with zero penalty deductions.')
                        : (isTa ? 'கீழே உள்ள சிவப்பு நிறப் பிழைகளை உடனே சரிசெய்யவும்.' : 'Rectify the red penalty triggers below before submitting your sheet.')}
                    </p>
                  </div>
                </div>

                {penaltyBreakdown.totalPenalty > 0 && (
                  <div className="bg-[#0B101E] px-3.5 py-2 rounded-xl border border-black text-xs font-bold text-rose-300 w-full sm:w-auto">
                    {penaltyBreakdown.reasons.map((r, i) => (
                      <div key={i} className="flex items-center gap-1.5 py-0.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        <span>{isTa ? r.titleTa : r.titleEn} (-{r.marks})</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pre-Exam Checklist Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* 1. Pen Selector */}
                <div className="bg-[#151C33] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] space-y-2">
                  <span className="text-[11px] font-black uppercase text-slate-400 block">
                    {isTa ? '1. பேனா தேர்வு (விதி 15a)' : '1. Pen Specification (Clause 15a)'}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        arcadeAudio.play('buttonPress');
                        setSelectedPen('BLACK_BALL');
                      }}
                      style={{ minHeight: '44px' }}
                      className={`flex-1 text-xs font-black p-2 rounded-xl border-2 border-black transition-all ${
                        selectedPen === 'BLACK_BALL'
                          ? 'bg-[#22C55E] text-black shadow-none'
                          : 'bg-[#0B101E] text-slate-300'
                      }`}
                    >
                      {isTa ? 'கருப்பு பால்பாயிண்ட்' : 'Black Ballpoint'}
                    </button>
                    <button
                      onClick={() => {
                        arcadeAudio.play('incorrect');
                        setSelectedPen('BLUE_BALL');
                      }}
                      style={{ minHeight: '44px' }}
                      className={`flex-1 text-xs font-bold p-2 rounded-xl border-2 border-black transition-all ${
                        selectedPen === 'BLUE_BALL'
                          ? 'bg-rose-500 text-white shadow-none'
                          : 'bg-[#0B101E] text-slate-300'
                      }`}
                    >
                      {isTa ? 'நீல நிற பேனா (-5)' : 'Blue Pen (-5)'}
                    </button>
                  </div>
                </div>

                {/* 2. Left Thumbprint in Box 3 */}
                <div className="bg-[#151C33] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] space-y-2">
                  <span className="text-[11px] font-black uppercase text-slate-400 block">
                    {isTa ? '2. கைரேகை பதிவு (பெட்டி 3)' : '2. Box 3 Thumb Impression'}
                  </span>
                  <button
                    id="btn-toggle-thumbprint"
                    onClick={handleToggleThumbprint}
                    style={{ minHeight: '44px' }}
                    className={`w-full text-xs font-black p-2 rounded-xl border-2 border-black flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      thumbprintAffixed
                        ? 'bg-emerald-500 text-black shadow-none'
                        : 'bg-rose-600 hover:bg-rose-500 text-white shadow-[2px_2px_0px_#000]'
                    }`}
                  >
                    <Fingerprint className="w-4 h-4" />
                    <span>
                      {thumbprintAffixed
                        ? (isTa ? 'ரேகை பதிக்கப்பட்டது (தவிர்க்கப்பட்ட -5)' : 'Affixed in Box 3 (Pass)')
                        : (isTa ? 'ரேகை பதிக்க சொடுக்கவும் (-5 அபாயம்)' : 'Click to Affix Thumbprint (-5 Risk)')}
                    </span>
                  </button>
                </div>

                {/* 3. Option E Rapid Safeguard */}
                <div className="bg-[#151C33] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] space-y-2">
                  <span className="text-[11px] font-black uppercase text-slate-400 block">
                    {isTa ? '3. விடை தெரியாதவைகளுக்கு E' : '3. Unanswered Safeguard'}
                  </span>
                  <button
                    id="btn-fill-all-e"
                    onClick={handleFillAllE}
                    style={{ minHeight: '44px' }}
                    className="w-full bg-[#FACC15] hover:bg-[#EAB308] text-black text-xs font-black p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center gap-2 cursor-pointer active:translate-y-0.5"
                  >
                    <ShieldCheck className="w-4 h-4 text-black" />
                    <span>
                      {isTa
                        ? `மீதமுள்ள ${unshadedQuestions.length} கேள்விகளுக்கு E நிரப்பு`
                        : `Auto-Shade 'E' for ${unshadedQuestions.length} Blank Qs`}
                    </span>
                  </button>
                </div>
              </div>

              {/* Live 20-Question OMR Grid */}
              <div className="bg-[#151C33] p-4 sm:p-6 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/60 pb-3">
                  <div>
                    <h4 className="text-sm sm:text-base font-black text-white">
                      {isTa ? 'பகுதி 2: விடைத்தாள் மாதிரி (வினாக்கள் 1 முதல் 20 வரை)' : 'Side 2: Live OMR Bubble Grid (Questions 1 to 20)'}
                    </h4>
                    <span className="text-xs text-slate-400">
                      {isTa
                        ? 'ஒவ்வொரு வினாவிற்கும் A, B, C, D அல்லது தெரியாவிட்டால் E-ஐ நிரப்பவும்'
                        : 'Click bubbles to simulate actual examination shading'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-black">
                    <span className="px-2.5 py-1 bg-[#0B101E] border border-black rounded-lg text-emerald-400">
                      Shaded: {totalShaded}/20
                    </span>
                    {unshadedQuestions.length > 0 && (
                      <span className="px-2.5 py-1 bg-rose-950 border border-rose-500 rounded-lg text-rose-300">
                        Blank: {unshadedQuestions.length}
                      </span>
                    )}
                  </div>
                </div>

                {/* Question Bubbles Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {Array.from({ length: 20 }, (_, i) => i + 1).map((qNum) => {
                    const currentOption = shadingState[qNum];
                    return (
                      <div
                        key={qNum}
                        className={`p-2.5 rounded-xl border-2 border-black flex items-center justify-between gap-1 transition-all ${
                          currentOption ? 'bg-[#0B101E]' : 'bg-rose-950/20 border-rose-600/60'
                        }`}
                      >
                        <span className="font-mono text-xs font-black text-slate-400 w-6">
                          {String(qNum).padStart(2, '0')}
                        </span>

                        <div className="flex items-center gap-1">
                          {(['A', 'B', 'C', 'D', 'E'] as const).map((opt) => {
                            const isShaded = currentOption === opt;
                            const isOptionE = opt === 'E';
                            let bubbleStyle = 'bg-white text-black border-black hover:bg-slate-200';

                            if (isShaded) {
                              bubbleStyle = isOptionE
                                ? 'bg-[#FACC15] text-black font-black border-black'
                                : 'bg-black text-white font-black border-black';
                            }

                            return (
                              <button
                                key={opt}
                                onClick={() => handleBubbleClick(qNum, opt)}
                                style={{ minWidth: '30px', minHeight: '30px' }}
                                className={`omr-bubble w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 text-[11px] flex items-center justify-center font-bold cursor-pointer transition-all ${bubbleStyle}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Column IV: Bubble Count Tally Box */}
              <div className="bg-[#151C33] p-4 sm:p-6 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/60 pb-3">
                  <div>
                    <h4 className="text-sm sm:text-base font-black text-[#FACC15]">
                      {isTa ? 'பகுதி 1: நிரல் IV விடைகளின் எண்ணிக்கை சரிபார்ப்பு' : 'Side 1: Column IV Written vs Actual Count Verification'}
                    </h4>
                    <span className="text-xs text-slate-400">
                      {isTa
                        ? 'எழுதப்பட்ட எண்ணிக்கையும் உண்மையான எண்ணிக்கையும் ஒத்திருக்க வேண்டும் (விதி 17e: வேறுபட்டால் -2 மதிப்பெண்)'
                        : 'Written count must strictly match actual shaded bubbles on Side 2'}
                    </span>
                  </div>

                  <button
                    id="btn-sync-counts"
                    onClick={handleSyncCounts}
                    style={{ minHeight: '44px' }}
                    className="px-3.5 py-1.5 bg-[#38BDF8] hover:bg-[#0284C7] text-black font-black text-xs rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5 cursor-pointer active:translate-y-0.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{isTa ? 'எண்ணிக்கையை தானாக ஒத்திசை' : 'Auto-Sync Written Counts'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {(['A', 'B', 'C', 'D', 'E'] as const).map((opt) => {
                    const actual = actualCounts[opt];
                    const written = writtenCounts[opt];
                    const isMatched = actual === written;

                    return (
                      <div
                        key={opt}
                        className={`p-3 rounded-xl border-2 border-black text-center space-y-1 ${
                          isMatched ? 'bg-[#0B101E] border-emerald-500/80' : 'bg-rose-950/40 border-rose-500'
                        }`}
                      >
                        <span className="text-xs font-black text-[#FACC15] block">Option {opt}</span>
                        <div className="text-xs text-slate-400">
                          Shaded: <strong className="text-white">{actual}</strong>
                        </div>
                        <div className="text-xs text-slate-400">
                          Written: <strong className={isMatched ? 'text-emerald-400' : 'text-rose-400'}>{written}</strong>
                        </div>
                        <span
                          className={`text-[10px] font-black uppercase px-1.5 py-0.5 rounded border inline-block ${
                            isMatched ? 'bg-emerald-950 text-emerald-300 border-emerald-600' : 'bg-rose-950 text-rose-300 border-rose-600'
                          }`}
                        >
                          {isMatched ? 'Match ✓' : 'Mismatch (-2)'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'RULES' && (
            <div className="space-y-4">
              <div className="p-4 bg-[#11172A] rounded-2xl border-2 border-black">
                <h3 className="text-sm sm:text-base font-black text-white mb-1">
                  {isTa ? 'டிஎன்பிஎஸ்சி அதிகாரப்பூர்வ OMR விதிமுறைகள் அட்டவணை' : 'Official TNPSC OMR Statutory Penalty Rulebook'}
                </h3>
                <p className="text-xs text-slate-300">
                  {isTa
                    ? 'விண்ணப்பதாரர்களுக்கான முக்கிய அறிவுரைகள் பிரிவு 15 மற்றும் 17-ல் உள்ள அனைத்து விதிமுறைகள் மற்றும் அபராத விவரங்கள்.'
                    : 'Statutory clauses from TNPSC Instructions to Candidates with real-life case traps.'}
                </p>
              </div>

              <div className="space-y-3">
                {TNPSC_OMR_PENALTY_RULES.map((rule) => (
                  <div
                    key={rule.id}
                    className="bg-[#151C33] p-4 sm:p-5 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black px-2.5 py-0.5 bg-[#EF4444] text-white rounded-lg border border-black">
                          {rule.ruleNumber}
                        </span>
                        <span className="text-sm font-black text-white">
                          {isTa ? rule.titleTa : rule.titleEn}
                        </span>
                      </div>

                      <span className="text-xs font-black px-3 py-1 bg-black text-rose-400 border border-rose-500 rounded-lg">
                        {rule.penaltyMarks > 0 ? `-${rule.penaltyMarks} Marks Penalty` : 'Disqualification'}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {isTa ? rule.descriptionTa : rule.descriptionEn}
                    </p>

                    <div className="p-3 bg-[#0B101E] rounded-xl border border-black space-y-1">
                      <span className="text-[11px] font-black text-[#22C55E] uppercase block">
                        {isTa ? 'தவிர்க்கும் உத்தி (Avoidance Protocol):' : 'Avoidance Protocol:'}
                      </span>
                      <p className="text-xs text-slate-300">
                        {isTa ? rule.avoidanceProtocolTa : rule.avoidanceProtocolEn}
                      </p>
                    </div>

                    <div className="p-3 bg-amber-950/20 rounded-xl border border-amber-600/40 text-xs text-amber-200">
                      <span className="font-bold text-amber-400 block mb-0.5">
                        {isTa ? 'உண்மைச் சம்பவப் பொறி (Real Case Scenario):' : 'Real Case Trap:'}
                      </span>
                      {isTa ? rule.realExaminerTrapScenarioTa : rule.realExaminerTrapScenarioEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'QUIZ' && (
            <div className="space-y-4">
              <div className="p-4 bg-[#11172A] rounded-2xl border-2 border-black flex items-center justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white">
                    {isTa ? 'OMR விதிகள் தொடர்பான வினாக்கள்' : 'OMR Statutory Rulebook Compliance Quiz'}
                  </h3>
                  <p className="text-xs text-slate-300">
                    {isTa ? 'தேர்வு அறையில் தவறிழைக்காமல் இருக்க இந்த வினாக்களைப் பயிற்சி செய்யவும்.' : 'Test your mastery of TNPSC OMR negative marking and procedural rules.'}
                  </p>
                </div>
                <span className="text-xs font-black text-[#FACC15] bg-black/40 px-3 py-1 rounded-xl border border-black">
                  +25 XP / Q
                </span>
              </div>

              <div className="space-y-4">
                {OMR_COMPLIANCE_QUIZ.map((q, idx) => {
                  const userAnswer = quizAnswers[q.id];
                  const isAnswered = Boolean(userAnswer);

                  return (
                    <div
                      key={q.id}
                      className="bg-[#151C33] p-4 sm:p-5 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#EF4444] uppercase">
                          Question {idx + 1} • {q.ruleClause}
                        </span>
                      </div>

                      <p className="text-sm font-black text-white">
                        {isTa ? q.questionTa : q.questionEn}
                      </p>

                      <div className="space-y-2 pt-1">
                        {q.options.map((opt) => {
                          const isSelected = userAnswer === opt.key;
                          const isCorrect = opt.key === q.correctAnswer;
                          let btnStyle = 'bg-[#0B101E] text-slate-200 hover:bg-[#11172A] border-black';

                          if (isAnswered) {
                            if (isCorrect) {
                              btnStyle = 'bg-emerald-600/30 text-emerald-200 border-emerald-500 font-black';
                            } else if (isSelected) {
                              btnStyle = 'bg-rose-600/30 text-rose-200 border-rose-500 font-bold';
                            }
                          }

                          return (
                            <button
                              key={opt.key}
                              onClick={() => handleQuizAnswer(q.id, opt.key, q.correctAnswer)}
                              disabled={isAnswered}
                              style={{ minHeight: '44px' }}
                              className={`w-full text-left p-3 rounded-xl border-2 text-xs sm:text-sm transition-all flex items-center justify-between gap-2 shadow-[2px_2px_0px_#000] cursor-pointer ${btnStyle}`}
                            >
                              <span>
                                <strong className="mr-2 text-slate-400">{opt.key})</strong>
                                {isTa ? opt.textTa : opt.textEn}
                              </span>
                              {isAnswered && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
                              {isAnswered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div className="mt-3 p-3 bg-[#0B101E] rounded-xl border border-black text-xs text-slate-300">
                          <span className="font-bold text-[#FACC15] block mb-1">
                            {isTa ? 'விளக்கம்:' : 'Statutory Rationale:'}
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
      </div>
    </div>
  );
};
