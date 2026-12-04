import React from 'react';
import { X } from 'lucide-react';
import { UILanguage, WeeklyReview } from '../../types';
import { Badge } from '../common/Badge';

interface WeeklyReviewModalProps {
  review: WeeklyReview;
  uiLanguage: UILanguage;
  onClose: () => void;
}

export const WeeklyReviewModal: React.FC<WeeklyReviewModalProps> = ({
  review,
  uiLanguage,
  onClose,
}) => {
  const isTamil = uiLanguage === 'ta';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-[#0E1424] border-[3px] border-black rounded-3xl p-6 shadow-[8px_8px_0px_#000000] relative flex flex-col justify-between max-h-[88vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-black">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📊</span>
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest text-[#FFC759] block font-headline">
                {isTamil ? 'வாராந்திர மீளாய்வு' : 'WEEK IN REVIEW'}
              </span>
              <h3 className="text-base font-black text-white font-headline">
                {review.weekRange}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl bg-[#151C33] border-2 border-black shadow-[2px_2px_0px_#000] text-slate-300 hover:text-white flex items-center justify-center active:translate-x-[2px] active:translate-y-[2px] transition-transform shrink-0 cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* 4-Stat Metric Grid */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-[#151C33] p-4 rounded-2xl border-2 border-black shadow-[3px_3px_0px_#000] text-center">
            <span className="text-[11px] text-slate-400 block font-headline uppercase font-bold">
              {isTamil ? 'தொடர்ச்சி நிலை' : 'Study Consistency'}
            </span>
            <span className="text-2xl font-black text-[#FFC759] mt-0.5 block font-mono">
              {review.consistencyScore}%
            </span>
            <span className="text-[10px] text-[#3BCA6D] font-bold font-mono">
              {review.daysActive} of 7 days active
            </span>
          </div>

          <div className="bg-[#151C33] p-4 rounded-2xl border-2 border-black shadow-[3px_3px_0px_#000] text-center">
            <span className="text-[11px] text-slate-400 block font-headline uppercase font-bold">
              {isTamil ? 'வினாக்கள் & துல்லியம்' : 'Questions & Accuracy'}
            </span>
            <span className="text-2xl font-black text-white mt-0.5 block font-mono">
              {review.questionsSolved} <span className="text-xs font-bold text-[#FFC759]">PYQs</span>
            </span>
            <span className="text-[10px] text-[#3BCA6D] font-bold font-mono">
              {review.accuracyPct}% accuracy
            </span>
          </div>
        </div>

        {/* Weakness Progress */}
        <div className="mb-5 bg-[#151C33] p-4 rounded-2xl border-2 border-black shadow-[3px_3px_0px_#000]">
          <span className="text-[11px] font-black uppercase tracking-wider text-[#FFC759] block mb-3 font-headline">
            {isTamil ? 'பலவீனப் பகுதிகள் முன்னேற்றம்' : 'WEAKNESS RECOVERY STATUS'}
          </span>
          <div className="space-y-2.5">
            {review.weaknessProgress.map((w, i) => (
              <div key={i} className="flex items-center justify-between text-xs py-1.5 border-b border-black/40 last:border-0">
                <span className="text-slate-200 font-bold">
                  {isTamil ? w.topicTa : w.topicEn}
                </span>
                <span
                  className="codedex-pill font-mono"
                  style={{
                    background:
                      w.state === 'Mastered'
                        ? '#3BCA6D'
                        : w.state === 'Improving'
                        ? '#FFC759'
                        : '#EF4444',
                    color: '#000000',
                    fontSize: '10px',
                    fontWeight: 900,
                    padding: '2px 8px',
                    boxShadow: '1.5px 1.5px 0px #000',
                  }}
                >
                  {w.state}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4. What is due for revision & 5. Next Milestone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          <div className="bg-[#151C33] p-3.5 rounded-2xl border-2 border-black shadow-[3px_3px_0px_#000]">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#FFC759] block mb-1 font-headline">
              📅 {isTamil ? 'மீளாய்வு நிலுவை' : 'DUE FOR REVISION'}
            </span>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              {isTamil ? 'அடிப்படை உரிமைகள் 48 மணிநேர இடைவெளி நினைவுகூர்தல்' : 'Fundamental Rights 48h spaced retention check'}
            </p>
          </div>

          <div className="bg-[#151C33] p-3.5 rounded-2xl border-2 border-black shadow-[3px_3px_0px_#000]">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#8FDCE7] block mb-1 font-headline">
              🎯 {isTamil ? 'அடுத்த மைல்கல்' : 'NEXT MILESTONE'}
            </span>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              {isTamil ? 'அரசு வழிகாட்டு நெறிமுறைகள் (சரத்து 36–51)' : 'Directive Principles of State Policy (Art 36–51)'}
            </p>
          </div>
        </div>

        {/* Next Week Priorities */}
        <div className="mb-6 p-4 rounded-2xl bg-[#0B0F1C] border-2 border-[#FFC759] shadow-[3px_3px_0px_#000]">
          <div className="flex items-center gap-1.5 mb-2 text-xs font-black text-[#FFC759] uppercase tracking-wider font-headline">
            <span>📌</span>
            <span>{isTamil ? 'அடுத்த வார முன்னுரிமைகள்' : 'VERIFIED PRIORITIES'}</span>
          </div>
          <div className="space-y-2">
            {(isTamil ? review.nextWeekPrioritiesTa : review.nextWeekPrioritiesEn).map((p, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                <span className="text-[#FFC759] font-black font-mono">{idx + 1}.</span>
                <span className="font-sans">{p}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dismiss Button */}
        <button
          onClick={onClose}
          className="codedex-btn codedex-btn-gold w-full py-3.5 text-sm font-headline font-black rounded-xl shadow-[3px_3px_0px_#000]"
        >
          {isTamil ? 'புரிந்தது, திட்டத்திற்குச் செல்' : 'Understood, Back to Plan'}
        </button>
      </div>
    </div>
  );
};
