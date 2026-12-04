import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { AITeachingService } from '../../services/aiTeachingService';
import { OfflineQuestionScannerModal } from '../study/OfflineQuestionScannerModal';
import { Camera, X } from 'lucide-react';

interface MistakesModalProps {
  onClose: () => void;
}

export const MistakesModal: React.FC<MistakesModalProps> = ({ onClose }) => {
  const { uiLanguage, learningLanguage, mistakes, startLearningSession } = useApp();
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  const isTamilUI = uiLanguage === 'ta';
  const analysis = AITeachingService.analyzeMistakes(mistakes, learningLanguage);

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
        <div className="codedex-card-raised w-full max-w-lg bg-[var(--codedex-surface,#0A0F1D)] border-[3px] border-black rounded-3xl p-6 shadow-[10px_10px_0px_#000] relative flex flex-col justify-between max-h-[85vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#E11D48] border-2 border-black flex items-center justify-center text-white font-black shadow-[3px_3px_0px_#000]">
                🎯
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-[#F43F5E] block">
                  {isTamilUI ? 'கற்றல் சமிக்ஞை' : 'LEARNING SIGNAL'}
                </span>
                <h3 className="text-base font-black text-white">
                  {isTamilUI ? 'தவறுகள் குறிப்பேடு & இடைவெளி பகுப்பாய்வு' : 'Mistake Intelligence & Gap Analysis'}
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl bg-[#1C1A27] border-2 border-black text-gray-400 hover:text-white flex items-center justify-center shadow-[2px_2px_0px_#000] transition-transform active:translate-x-[2px] active:translate-y-[2px] shrink-0 cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Stage 10: Scan Physical Academy Paper Question Button */}
          <div className="mb-4">
            <button
              onClick={() => setIsScannerOpen(true)}
              className="codedex-btn w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#FFC759] to-[#F59E0B] text-black font-black text-xs hover:brightness-105 border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center gap-2 transition-all cursor-pointer"
              data-testid="open-offline-scanner-btn"
            >
              <Camera size={16} />
              <span>
                {isTamilUI
                  ? '📸 அகாடமி வினாத்தாளை ஸ்கேன் செய்க (Gemini Vision OCR)'
                  : '📸 Scan Offline Academy Test Question (Gemini OCR)'}
              </span>
            </button>
          </div>

          {/* AI Identified Pattern Banner */}
          <div className="codedex-card mb-5 p-4 rounded-2xl bg-[#1C1318] border-2 border-black shadow-[4px_4px_0px_#000]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#F43F5E]">
                {isTamilUI ? 'கண்டறியப்பட்ட தொடர் இடைவெளி' : 'DETECTED PATTERN'}
              </span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-[#E11D48] text-white border border-black shadow-[2px_2px_0px_#000]">
                {analysis.dominantGap}
              </span>
            </div>
            <p className="text-xs text-gray-200 leading-relaxed mb-3 font-medium">
              {analysis.recommendation}
            </p>
            <button
              onClick={() => {
                onClose();
                startLearningSession(analysis.actionableTopicId);
              }}
              className="codedex-btn codedex-btn-crimson w-full py-2.5 px-4 rounded-xl border-2 border-black text-white font-black text-xs shadow-[3px_3px_0px_#000] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{isTamilUI ? 'மீளாய்வைத் தொடங்கு:' : 'REVIEW:'}</span>
              <span>{analysis.actionableTopicTitle}</span>
              <span>→</span>
            </button>
          </div>

          {/* Recent Mistake History */}
          <div className="space-y-3 flex-1 overflow-y-auto pr-1">
            <span className="text-[11px] font-black uppercase tracking-wider text-gray-400 block">
              {isTamilUI ? 'பதிவான தவறுகள்' : 'RECORDED MISTAKES'} ({mistakes.length})
            </span>

            {mistakes.map((m) => (
              <div
                key={m.id}
                className="codedex-card p-3.5 rounded-xl bg-[#0F172A] border-2 border-black shadow-[3px_3px_0px_#000] text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-black text-white">
                    {isTamilUI ? m.topicTitleTa : m.topicTitleEn}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">{m.timestamp}</span>
                </div>
                <div className="text-[11px] text-[#FFC759] font-bold">
                  {m.concept}
                </div>
                <p className="text-[11px] text-gray-300 leading-normal bg-[#070B14] p-2 rounded-lg border border-black font-medium">
                  {isTamilUI ? m.noteTa : m.noteEn}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom dismiss */}
          <div className="pt-4 border-t-2 border-black mt-4">
            <button
              onClick={onClose}
              className="codedex-btn codedex-btn-dark w-full py-2.5 rounded-xl border-2 border-black text-xs text-gray-200 hover:text-white font-black shadow-[3px_3px_0px_#000] cursor-pointer"
            >
              {isTamilUI ? 'மூடுக' : 'Close'}
            </button>
          </div>
        </div>
      </div>

    {isScannerOpen && (
      <OfflineQuestionScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
      />
    )}
  </>
  );
};
