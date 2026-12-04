import React from 'react';
import { X } from 'lucide-react';
import { DailyPlanTask, UILanguage } from '../../types';
import { Badge } from '../common/Badge';

interface TaskReasonModalProps {
  task: DailyPlanTask;
  uiLanguage: UILanguage;
  onClose: () => void;
  onStart: () => void;
}

export const TaskReasonModal: React.FC<TaskReasonModalProps> = ({
  task,
  uiLanguage,
  onClose,
  onStart,
}) => {
  const isTamil = uiLanguage === 'ta';

  const getReasonTypeBadge = () => {
    switch (task.reasonType) {
      case 'ACADEMY':
        return <Badge variant="gold">{isTamil ? 'பயிற்சி மையம்' : 'ACADEMY SYNC'}</Badge>;
      case 'EXAM_URGENCY':
        return <Badge variant="crimson">{isTamil ? 'தேர்வு அவசரம்' : 'EXAM URGENCY'}</Badge>;
      case 'WEAKNESS':
        return <Badge variant="crimson">{isTamil ? 'பலவீனப் பகுதி' : 'WEAKNESS RECOVERY'}</Badge>;
      case 'REVISION':
        return <Badge variant="gold">{isTamil ? 'மறுஆய்வு' : 'SPACED REVISION'}</Badge>;
      case 'PYQ':
        return <Badge variant="neutral">{isTamil ? 'முந்தைய வினாக்கள்' : 'PYQ PATTERN'}</Badge>;
      default:
        return <Badge variant="neutral">{isTamil ? 'பாடத்திட்டம்' : 'SYLLABUS PROGRESS'}</Badge>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-[#0E1424] border-[3px] border-black rounded-3xl p-6 shadow-[8px_8px_0px_#000000] relative flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-black">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💡</span>
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest text-[#FFC759] block font-headline">
                {isTamil ? 'திட்ட வெளிப்படைத்தன்மை' : 'PLAN TRANSPARENCY'}
              </span>
              <h3 className="text-base font-black text-white font-headline">
                {isTamil ? 'இது ஏன் இங்கு உள்ளது?' : 'Why is this task here?'}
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

        {/* Task Summary Card */}
        <div className="p-4 rounded-2xl bg-[#151C33] border-2 border-black shadow-[3px_3px_0px_#000] mb-5">
          <div className="flex items-center justify-between mb-2">
            {getReasonTypeBadge()}
            <span className="text-xs text-slate-300 font-mono font-bold">
              ⏱️ {task.durationMinutes} min • +{task.xpAward} XP
            </span>
          </div>
          <h4 className="text-base font-black text-white font-headline">
            {isTamil ? task.titleTa : task.titleEn}
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            {isTamil ? task.subtitleTa : task.subtitleEn}
          </p>
        </div>

        {/* Reason Explanation Box */}
        <div className="p-4 rounded-2xl bg-[#0B0F1C] border-2 border-[#FFC759] shadow-[3px_3px_0px_#000] mb-6">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-black uppercase tracking-wider text-[#FFC759] font-headline">
              {isTamil ? 'அமைப்பின் முடிவுக்கான காரணம்' : 'DECISION FACTORS'}
            </span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed font-sans">
            {isTamil ? task.reasonTa : task.reasonEn}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => {
              onClose();
              onStart();
            }}
            className="codedex-btn codedex-btn-gold w-full py-3.5 text-sm font-headline font-black rounded-xl shadow-[3px_3px_0px_#000]"
          >
            {isTamil ? 'இப்போதே தொடங்கு' : 'Start Task Now'}
          </button>
          <button
            onClick={onClose}
            className="codedex-btn codedex-btn-dark w-full py-2.5 text-xs font-headline font-bold rounded-xl shadow-[2px_2px_0px_#000]"
          >
            {isTamil ? 'சரி, புரிந்தது' : 'Understood'}
          </button>
        </div>
      </div>
    </div>
  );
};
