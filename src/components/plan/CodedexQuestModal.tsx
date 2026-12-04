import React from 'react';
import { DailyPlanTask, UILanguage } from '../../types';
import { RealmId } from '../../services/realmAssetService';
import { RealmMediaBanner } from './RealmMediaBanner';
import { Play, Sparkles, BookOpen, Check, X, Shield, Clock, Flame } from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface CodedexQuestModalProps {
  task: DailyPlanTask;
  questIndex: number;
  totalQuests: number;
  realmId?: RealmId;
  realmNameEn: string;
  realmNameTa: string;
  uiLanguage: UILanguage;
  isCompleted: boolean;
  isActive: boolean;
  onClose: () => void;
  onStart: () => void;
  onCompleteQuick: (e: React.MouseEvent) => void;
  onOpenAiTeacher: () => void;
}

export const CodedexQuestModal: React.FC<CodedexQuestModalProps> = ({
  task,
  questIndex,
  totalQuests,
  realmId = 'polity',
  realmNameEn,
  realmNameTa,
  uiLanguage,
  isCompleted,
  isActive,
  onClose,
  onStart,
  onCompleteQuick,
  onOpenAiTeacher,
}) => {
  const isTamil = uiLanguage === 'ta';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quest-modal-title"
    >
      <div
        className="w-full max-w-lg bg-[#0E1424] text-white border-[3px] border-black rounded-3xl p-6 shadow-[8px_8px_0px_#000000] relative flex flex-col gap-5 overflow-hidden"
        style={{ boxSizing: 'border-box' }}
      >
        {/* Top ASPIRE1 RPG Header Bar */}
        <div className="flex items-center justify-between pb-3 border-b-2 border-[#1E294B]">
          <div className="flex items-center gap-2">
            <span className="text-xl">🗺️</span>
            <div>
              <span className="text-[10px] font-mono uppercase font-black tracking-widest text-[#8FDCE7] block">
                {isTamil ? realmNameTa : realmNameEn} • {isTamil ? `பணி #${questIndex + 1}/${totalQuests}` : `QUEST #${questIndex + 1}/${totalQuests}`}
              </span>
              <span className="text-xs font-mono font-bold text-slate-400">
                {isTamil ? 'அஸ்பயர்1 உலக ஆய்வு வரைபடம்' : 'ASPIRE1 OVERWORLD EXPEDITION'}
              </span>
            </div>
          </div>
          <button
            onClick={() => {
              arcadeAudio.play('pop');
              onClose();
            }}
            className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl bg-[#161F38] border-2 border-black shadow-[2px_2px_0px_#000] text-slate-300 hover:text-white flex items-center justify-center active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-transform shrink-0 cursor-pointer"
            aria-label="Close quest drawer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Google Flow Media Realm Visual */}
        <RealmMediaBanner realmId={realmId} height={110} showOverlayText={false} />

        {/* Quest Title & Status Badge */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            {isCompleted ? (
              <span className="codedex-pill bg-[#3BCA6D] text-black">
                <span>⭐</span>
                <span>{isTamil ? 'வெற்றி பெற்ற பணி' : 'QUEST CONQUERED'}</span>
              </span>
            ) : isActive ? (
              <span className="codedex-pill bg-[#8FDCE7] text-black">
                <span>⚔️</span>
                <span>{isTamil ? 'நடப்பு முதன்மைப் பணி' : 'ACTIVE MAIN QUEST'}</span>
              </span>
            ) : (
              <span className="codedex-pill bg-[#1E294B] text-slate-300">
                <span>🔒</span>
                <span>{isTamil ? 'பூட்டப்பட்ட படி' : 'UPCOMING STEP'}</span>
              </span>
            )}
            <span className="codedex-pill bg-[#FFC759] text-black">
              <span>⚡</span>
              <span>{task.durationMinutes} MIN</span>
            </span>
          </div>

          <h3
            id="quest-modal-title"
            className="text-xl font-black text-white leading-tight mb-2 font-headline"
          >
            {isTamil ? task.titleTa : task.titleEn}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            {isTamil ? task.subtitleTa : task.subtitleEn}
          </p>
        </div>

        {/* ASPIRE1 RPG Bounty & Loot Card */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-[#151C33] border-2 border-black rounded-2xl p-3 shadow-[3px_3px_0px_#000] flex flex-col items-center justify-center text-center">
            <span className="text-lg mb-1">⭐</span>
            <span className="text-[10px] font-mono uppercase font-black text-slate-400">
              {isTamil ? 'அனுபவம்' : 'XP BOUNTY'}
            </span>
            <span className="text-base font-mono font-black text-[#FFC759]">
              +{task.xpAward} XP
            </span>
          </div>

          <div className="bg-[#151C33] border-2 border-black rounded-2xl p-3 shadow-[3px_3px_0px_#000] flex flex-col items-center justify-center text-center">
            <span className="text-lg mb-1">🪙</span>
            <span className="text-[10px] font-mono uppercase font-black text-slate-400">
              {isTamil ? 'நாணயங்கள்' : 'COINS'}
            </span>
            <span className="text-base font-mono font-black text-[#8FDCE7]">
              +15 COINS
            </span>
          </div>

          <div className="bg-[#151C33] border-2 border-black rounded-2xl p-3 shadow-[3px_3px_0px_#000] flex flex-col items-center justify-center text-center">
            <span className="text-lg mb-1">🎯</span>
            <span className="text-[10px] font-mono uppercase font-black text-slate-400">
              {isTamil ? 'பாடம்' : 'DISCIPLINE'}
            </span>
            <span className="text-xs font-mono font-black text-[#A78BFA] truncate max-w-full">
              {task.subject}
            </span>
          </div>
        </div>

        {/* Pedagogical Rationale / Syllabus Target */}
        <div className="bg-[#11172A] border-2 border-black rounded-2xl p-3.5 shadow-[3px_3px_0px_#000]">
          <div className="flex items-center gap-2 mb-1">
            <Shield size={14} className="text-[#3BCA6D]" />
            <span className="text-[11px] font-mono font-black uppercase text-[#3BCA6D] tracking-wide">
              {isTamil ? 'பாடத்திட்ட இலக்கு' : 'SYLLABUS OBJECTIVE'}
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-normal">
            {(isTamil ? task.reasonTa : task.reasonEn) || (isTamil ? 'இன்றைய திட்ட இலக்கை அடைய இந்தப் பயிற்சியை முடிக்கவும்.' : 'Execute this mission node to conquer core concepts and lock in your daily goal.')}
          </p>
        </div>

        {/* ASPIRE1 Chunky Action Buttons */}
        <div className="flex flex-col gap-2.5 pt-2">
          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              arcadeAudio.haptic('medium');
              onStart();
            }}
            className="codedex-btn codedex-btn-green w-full py-3.5 text-base shadow-[4px_4px_0px_#000]"
          >
            <span>⚔️</span>
            <span>{isCompleted ? (isTamil ? 'மீண்டும் பயிற்சி செய்' : 'REVISIT QUEST') : (isTamil ? 'பயணத்தைத் தொடங்கு' : 'EMBARK ON QUEST')}</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => {
                arcadeAudio.play('click');
                onOpenAiTeacher();
              }}
              className="codedex-btn codedex-btn-cyan py-2.5 text-xs shadow-[3px_3px_0px_#000]"
            >
              <span>🎓</span>
              <span>{isTamil ? 'AI ஆசிரியரிடம் கேள்' : 'ASK AI TEACHER'}</span>
            </button>

            {!isCompleted ? (
              <button
                onClick={(e) => {
                  onCompleteQuick(e);
                  onClose();
                }}
                className="codedex-btn codedex-btn-gold py-2.5 text-xs shadow-[3px_3px_0px_#000]"
              >
                <span>✓</span>
                <span>{isTamil ? 'நிறைவு செய்' : 'MARK CONQUERED'}</span>
              </button>
            ) : (
              <div className="codedex-btn codedex-btn-dark py-2.5 text-xs text-[#3BCA6D] shadow-[3px_3px_0px_#000] cursor-default">
                <span>✓</span>
                <span>{isTamil ? 'நிறைவு பெற்றது' : 'CONQUERED'}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
