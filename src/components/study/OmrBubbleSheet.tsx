import React, { useState, useMemo } from 'react';
import {
  FileText,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Hash,
  PenTool,
  Sparkles,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { AcademicPYQ } from '../../types/pyq';
import { arcadeAudio } from '../../services/arcadeAudioService';

export interface OmrBubbleSheetProps {
  questions: Array<{ id: string; number?: number } | AcademicPYQ>;
  currentIdx: number;
  answers: Record<string, 'A' | 'B' | 'C' | 'D' | 'E'>;
  markedForReview: Set<string>;
  onSelectOption: (questionId: string, option: 'A' | 'B' | 'C' | 'D' | 'E') => void;
  onSelectQuestion: (index: number) => void;
  isTamil?: boolean;
  bookletSeries?: 'A' | 'B' | 'C' | 'D';
  compactMode?: boolean;
  onClose?: () => void;
}

export const OmrBubbleSheet: React.FC<OmrBubbleSheetProps> = ({
  questions,
  currentIdx,
  answers,
  markedForReview,
  onSelectOption,
  onSelectQuestion,
  isTamil = false,
  bookletSeries = 'A',
  compactMode = false,
  onClose,
}) => {
  // Theme toggle: 'paper' (authentic cream exam paper) | 'dark' (sleek cyber dark)
  const [theme, setTheme] = useState<'paper' | 'dark'>('paper');

  // Compute Section IV bubble tallies (A, B, C, D, E)
  const tally = useMemo(() => {
    let a = 0;
    let b = 0;
    let c = 0;
    let d = 0;
    let e = 0;
    let answered = 0;

    questions.forEach((q) => {
      const ans = answers[q.id];
      if (ans === 'A') a++;
      else if (ans === 'B') b++;
      else if (ans === 'C') c++;
      else if (ans === 'D') d++;
      else if (ans === 'E') e++;
      if (ans) answered++;
    });

    return {
      A: a,
      B: b,
      C: c,
      D: d,
      E: e,
      totalAnswered: answered,
      unattempted: questions.length - answered,
    };
  }, [questions, answers]);

  const isPaper = theme === 'paper';

  return (
    <div
      className={`rounded-2xl transition-all duration-300 overflow-hidden font-sans select-none flex flex-col ${
        isPaper
          ? 'bg-[#F9F7F1] border-2 border-[#D4CEBF] text-[#1E1E24] shadow-2xl'
          : 'codedex-card-raised bg-[#0E1424] text-slate-200'
      }`}
    >
      {/* Top Commission Header */}
      <div
        className={`px-4 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
          isPaper
            ? 'bg-[#EFECE1] border-[#D6CFBE]'
            : 'bg-[#181824] border-[#262638]'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
              isPaper
                ? 'bg-[#982B1C] text-white shadow-sm'
                : 'bg-[var(--accent-gold)] text-black'
            }`}
          >
            <FileText size={16} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`font-mono text-[9px] font-black uppercase px-1.5 py-0.5 rounded tracking-widest ${
                  isPaper
                    ? 'bg-[#982B1C]/10 text-[#982B1C] border border-[#982B1C]/30'
                    : 'bg-[var(--accent-gold)]/10 text-[var(--accent-gold)] border border-[var(--accent-gold)]/30'
                }`}
              >
                TNPSC OFFICIAL OMR
              </span>
              <span
                className={`font-mono text-[10px] font-bold ${
                  isPaper ? 'text-gray-600' : 'text-gray-400'
                }`}
              >
                SIDE-2 (விடைத்தாள் பக்கம்-2)
              </span>
            </div>
            <h4
              className={`font-headline text-xs font-black tracking-tight ${
                isPaper ? 'text-[#262626]' : 'text-white'
              }`}
            >
              {isTamil
                ? 'தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம்'
                : 'Tamil Nadu Public Service Commission'}
            </h4>
          </div>
        </div>

        {/* Header Controls: Booklet Series & Paper/Dark Theme Switcher */}
        <div className="flex items-center gap-2">
          {/* Booklet Series Indicator */}
          <div
            className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-black border flex items-center gap-1.5 ${
              isPaper
                ? 'bg-white border-[#C9C2B0] text-[#1A1A1A]'
                : 'bg-[#111118] border-[#313144] text-[var(--accent-volt)]'
            }`}
          >
            <span className="text-gray-500">SERIES:</span>
            <span className="px-1.5 py-0.2 rounded bg-black/10 font-bold text-[#982B1C] dark:text-[var(--accent-volt)]">
              [{bookletSeries}]
            </span>
          </div>

          {/* Theme Switcher Button */}
          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('toggle');
              arcadeAudio.haptic('light');
              setTheme((prev) => (prev === 'paper' ? 'dark' : 'paper'));
            }}
            className={`px-2.5 py-1 rounded-md text-[10px] font-headline font-bold border transition-all cursor-pointer flex items-center gap-1 ${
              isPaper
                ? 'bg-white hover:bg-gray-100 border-[#C9C2B0] text-gray-700'
                : 'bg-[#1E1E2D] hover:bg-[#252538] border-[#38384E] text-gray-300'
            }`}
            title="Toggle between authentic ivory paper and cyber dark HUD"
          >
            <Sparkles size={11} className={isPaper ? 'text-amber-600' : 'text-[var(--accent-gold)]'} />
            <span>{isPaper ? 'Paper Mode' : 'Cyber Mode'}</span>
          </button>

          {onClose && (
            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('buttonPress');
                onClose();
              }}
              className={`px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                isPaper
                  ? 'bg-[#982B1C] hover:bg-[#802417] text-white border-[#982B1C]'
                  : 'bg-red-500/20 hover:bg-red-500/30 text-red-300 border-red-500/30'
              }`}
              title="Close OMR Sheet"
              aria-label="Close OMR Sheet"
            >
              <X size={14} />
              <span>{isTamil ? 'மூடுக' : 'Close'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Official Instructions Strip */}
      <div
        className={`px-4 py-2 text-[10.5px] border-b flex items-center justify-between gap-3 ${
          isPaper
            ? 'bg-[#F2EFE7] border-[#DCD5C6] text-[#444]'
            : 'bg-[#141420] border-[#222232] text-gray-400'
        }`}
      >
        <div className="flex items-center gap-1.5 leading-tight">
          <PenTool size={12} className={isPaper ? 'text-[#982B1C]' : 'text-[var(--accent-gold)]'} />
          <span>
            {isTamil
              ? 'கறுப்பு நிற மை பந்துமுனைப் பேனாவால் மட்டுமே நிழலிடவும் (Fill Completely: ⬤).'
              : 'Shade with Black Ink only (⬤). Option (E) mandatory for unattempted questions.'}
          </span>
        </div>
        <span
          className={`font-mono text-[9px] uppercase px-1.5 py-0.5 rounded font-black tracking-wide hidden sm:inline ${
            isPaper
              ? 'bg-[#982B1C]/10 text-[#982B1C]'
              : 'bg-emerald-500/10 text-emerald-400'
          }`}
        >
          {tally.totalAnswered} / {questions.length} Shaded
        </span>
      </div>

      {/* Main OMR Bubble Grid */}
      <div className="p-3 sm:p-4 overflow-y-auto max-h-[480px] space-y-2.5 custom-scrollbar">
        {questions.map((q, idx) => {
          const selected = answers[q.id];
          const isCurrent = idx === currentIdx;
          const isReview = markedForReview.has(q.id);

          return (
            <div
              key={q.id}
              onClick={() => onSelectQuestion(idx)}
              className={`p-2.5 rounded-xl transition-all flex items-center justify-between gap-2 cursor-pointer border ${
                isCurrent
                  ? isPaper
                    ? 'bg-amber-100/70 border-amber-400 shadow-[0_2px_12px_rgba(217,119,6,0.18)]'
                    : 'bg-[var(--accent-gold)]/10 border-[var(--accent-gold)] shadow-[0_0_14px_rgba(214,168,79,0.2)]'
                  : isPaper
                  ? 'bg-white border-[#E0DACE] hover:border-[#B5ADA0]'
                  : 'bg-[#0B101E] border-2 border-black hover:border-[#FFC759] shadow-[2px_2px_0px_#000]'
              }`}
            >
              {/* Question Row Indicator */}
              <div className="flex items-center gap-2 min-w-[70px]">
                <div
                  className={`w-6 h-6 rounded-md font-mono text-xs font-black flex items-center justify-center transition-all ${
                    isCurrent
                      ? isPaper
                        ? 'bg-[#982B1C] text-white shadow-sm'
                        : 'bg-[var(--accent-gold)] text-black'
                      : isReview
                      ? 'bg-purple-600 text-white'
                      : selected
                      ? isPaper
                        ? 'bg-[#333] text-white'
                        : 'bg-emerald-600 text-white'
                      : isPaper
                      ? 'bg-[#EAE5D9] text-[#555]'
                      : 'bg-[#222232] text-gray-400'
                  }`}
                >
                  {(idx + 1).toString().padStart(2, '0')}
                </div>

                {isCurrent && (
                  <span
                    className={`font-mono text-[9px] font-black uppercase tracking-wider hidden sm:inline ${
                      isPaper ? 'text-amber-800' : 'text-[var(--accent-gold)]'
                    }`}
                  >
                    ACTIVE
                  </span>
                )}
              </div>

              {/* Bubbles: (A), (B), (C), (D), (E) */}
              <div className="flex items-center gap-1.5 sm:gap-2.5">
                {(['A', 'B', 'C', 'D', 'E'] as const).map((opt) => {
                  const isShaded = selected === opt;
                  const isOptE = opt === 'E';

                  return (
                    <button
                      key={opt}
                      type="button"
                      data-qa={`omr-bubble-${idx}-${opt}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectQuestion(idx);
                        onSelectOption(q.id, opt);
                      }}
                      className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full font-mono text-xs font-black transition-all duration-150 flex items-center justify-center cursor-pointer ${
                        isShaded
                          ? isPaper
                            ? 'bg-[#111116] text-white shadow-[inset_0_0_5px_rgba(0,0,0,0.9),0_2px_4px_rgba(0,0,0,0.3)] scale-95 border-2 border-[#111116]'
                            : 'bg-white text-black shadow-[0_0_10px_rgba(255,255,255,0.7)] scale-95 border-2 border-white'
                          : isPaper
                          ? isOptE
                            ? 'bg-[#FAF6EE] text-[#786D5E] border-2 border-[#C5BCAD] border-dashed hover:border-[#982B1C] hover:bg-white'
                            : 'bg-[#FAF8F5] text-[#2B2B33] border-2 border-[#A8A193] hover:border-[#111116] hover:bg-white'
                          : isOptE
                          ? 'bg-[#181824] text-gray-400 border-2 border-[#3D3D52] border-dashed hover:border-[var(--accent-gold)]'
                          : 'bg-[#181826] text-gray-200 border-2 border-[#38384E] hover:border-gray-200'
                      }`}
                      title={
                        isOptE
                          ? isTamil
                            ? 'விடை தெரியவில்லை (E) - கட்டாயம்'
                            : 'Option E: Answer not known (TNPSC Mandatory)'
                          : `Option ${opt}`
                      }
                    >
                      {/* Organic Ink Center Core when shaded */}
                      {isShaded && (
                        <span className="absolute inset-1 rounded-full bg-black opacity-30 animate-ping pointer-events-none" />
                      )}
                      <span className="relative z-10">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* TNPSC Official Mandatory Section IV: Shaded Tally Boxes */}
      <div
        className={`p-3.5 border-t space-y-2.5 ${
          isPaper
            ? 'bg-[#ECE8DC] border-[#D4CEBF]'
            : 'bg-[#151522] border-[#252538]'
        }`}
      >
        <div className="flex items-center justify-between text-[11px] font-headline font-black">
          <div className="flex items-center gap-1.5">
            <Hash size={13} className={isPaper ? 'text-[#982B1C]' : 'text-[var(--accent-gold)]'} />
            <span className={isPaper ? 'text-[#1F1F24]' : 'text-gray-200'}>
              {isTamil
                ? 'பிரிவு IV: விடையளிக்கப்பட்ட வட்டங்களின் எண்ணிக்கை சரிபார்ப்பு'
                : 'Section IV: Verification of Total Shaded Bubbles'}
            </span>
          </div>

          <span
            className={`font-mono text-[10px] font-bold ${
              tally.unattempted === 0
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-amber-700 dark:text-amber-400'
            }`}
          >
            {tally.unattempted === 0
              ? '✓ 100% Sheet Reconciled'
              : `⚠️ ${tally.unattempted} Unshaded Rows`}
          </span>
        </div>

        {/* 5 Column Count Matrix */}
        <div className="grid grid-cols-5 gap-1.5 text-center font-mono">
          {(['A', 'B', 'C', 'D', 'E'] as const).map((col) => (
            <div
              key={col}
              className={`p-1.5 rounded-lg border flex flex-col items-center justify-center ${
                isPaper
                  ? 'bg-white border-[#CBC4B2]'
                  : 'bg-[#1A1A28] border-[#2C2C40]'
              }`}
            >
              <span
                className={`text-[9px] font-bold ${
                  col === 'E'
                    ? isPaper
                      ? 'text-[#982B1C]'
                      : 'text-[var(--accent-gold)]'
                    : isPaper
                    ? 'text-gray-500'
                    : 'text-gray-400'
                }`}
              >
                Col ({col})
              </span>
              <span
                className={`text-xs font-black ${
                  isPaper ? 'text-[#1E1E24]' : 'text-white'
                }`}
              >
                {tally[col]}
              </span>
            </div>
          ))}
        </div>

        {/* Warning Alert if unshaded rows remain */}
        {tally.unattempted > 0 && (
          <div
            className={`px-3 py-1.5 rounded-lg border text-[10px] flex items-center gap-2 ${
              isPaper
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-amber-950/40 border-amber-500/40 text-amber-300'
            }`}
          >
            <AlertTriangle size={13} className="shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              {isTamil
                ? 'விடை தெரியாத வினாக்களுக்கு (E) வட்டத்தை கட்டாயம் நிரப்பவும். வெற்று வினாக்களுக்கு மதிப்பெண் கழிக்கப்படும்.'
                : 'TNPSC Regulation: Unshaded rows without Option (E) attract penalty marks. Shade (E) for unknown questions.'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
