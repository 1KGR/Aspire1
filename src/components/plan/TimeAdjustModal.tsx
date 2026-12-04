import React, { useState } from 'react';
import { X } from 'lucide-react';
import { UILanguage } from '../../types';
import { Badge } from '../common/Badge';

interface TimeAdjustModalProps {
  currentMinutes: number;
  uiLanguage: UILanguage;
  onClose: () => void;
  onApply: (minutes: number) => void;
}

const DURATION_PRESETS = [
  { minutes: 20, labelEn: '20m Focused Repair', labelTa: '20 நிமி வினா பொறி சரிசெய்தல்', descEn: '12m Concept Repair + 8m Spaced Revision', descTa: '12நி கருத்துத் தெளிவு + 8நி மீளாய்வு' },
  { minutes: 30, labelEn: '30m Quick Focus', labelTa: '30 நிமி விரைவுப் பாடம்', descEn: '10m Learn + 10m PYQs + 5m Revision + 5m Quiz', descTa: '10நி கற்றல் + 10நி வினாக்கள் + 5நி மறுஆய்வு + 5நி தேர்வு' },
  { minutes: 45, labelEn: '45m Express', labelTa: '45 நிமி express', descEn: '15m Academy + 15m Learn + 10m PYQ + 5m Revision', descTa: '15நி அகாடமி + 15நி கற்றல் + 10நி பயிற்சி + 5நி மறுஆய்வு' },
  { minutes: 90, labelEn: '1.5 Hours Standard', labelTa: '1.5 மணி நேரம் நிலையானது', descEn: 'Balanced academy portion, new theory & questions', descTa: 'பயிற்சி மையம், புதிய கோட்பாடு மற்றும் வினாக்கள்' },
  { minutes: 120, labelEn: '2 Hours Recommended', labelTa: '2 மணி நேரம் பரிந்துரை', descEn: 'Complete cycle: Academy + Learn + PYQ + Weakness + Quiz', descTa: 'முழுமையான தயாரிப்பு: அகாடமி + கற்றல் + பயிற்சி + பலவீனம் + வினாடி வினா' },
  { minutes: 180, labelEn: '3 Hours Deep Work', labelTa: '3 மணி நேரம் ஆழ்ந்த பயிற்சி', descEn: 'Extended problem-solving & comprehensive recall', descTa: 'விரிவான வினா தீர்வு & முழுமையான நினைவுகூர்தல்' },
  { minutes: 300, labelEn: '5 Hours Weekend Immersion', labelTa: '5 மணி நேர முழு ஈடுபாடு', descEn: 'Full mock sections, deep syllabus sprints & notes', descTa: 'முழு மாதிரித் தேர்வு & தீவிர பாடத்திட்ட முன்னேற்றம்' },
];

export const TimeAdjustModal: React.FC<TimeAdjustModalProps> = ({
  currentMinutes,
  uiLanguage,
  onClose,
  onApply,
}) => {
  const [selectedMinutes, setSelectedMinutes] = useState<number>(currentMinutes);
  const isTamil = uiLanguage === 'ta';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-[#0E1424] border-[3px] border-black rounded-3xl p-6 shadow-[8px_8px_0px_#000000] relative flex flex-col justify-between max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-black">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⏱️</span>
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest text-[#FFC759] block font-headline">
                {isTamil ? 'நேரத் தழுவல்' : 'DYNAMIC TIME ADAPTATION'}
              </span>
              <h3 className="text-base font-black text-white font-headline">
                {isTamil ? 'இன்று உங்களுக்கு எவ்வளவு நேரம் உள்ளது?' : 'How much time do you have today?'}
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

        {/* Guilt-Free Reassurance Banner */}
        <div className="p-3.5 rounded-2xl bg-[#151C33] border-2 border-[#3BCA6D] shadow-[3px_3px_0px_#000] mb-4 text-xs text-slate-300">
          <span className="text-[#3BCA6D] font-headline font-black uppercase tracking-wider block mb-0.5">
            {isTamil ? 'குற்றவுணர்ச்சியற்ற சரிசெய்தல்' : 'Guilt-Free Compression'}
          </span>
          {isTamil
            ? 'நேரம் குறையும்போது அத்தியாவசியக் கருத்துகள் மட்டுமே முன்கூட்டியே தொகுக்கப்படும். எவ்வித அபராதமும் இன்றி உங்கள் தொடர்நிலை பாதுகாக்கப்படும்.'
            : 'When time is limited, the engine filters for maximum exam yield. Your streak remains protected without backlog piling up.'}
        </div>

        {/* Duration Options */}
        <div className="space-y-2.5 mb-6 flex-1 overflow-y-auto pr-1">
          {DURATION_PRESETS.map((preset) => {
            const isSelected = selectedMinutes === preset.minutes;
            return (
              <button
                key={preset.minutes}
                onClick={() => setSelectedMinutes(preset.minutes)}
                className={`w-full p-3.5 rounded-2xl border-2 border-black text-left transition-transform flex flex-col gap-1 ${
                  isSelected
                    ? 'bg-[#FFC759] text-black shadow-[4px_4px_0px_#000000] font-black'
                    : 'bg-[#151C33] text-white shadow-[2px_2px_0px_#000000] hover:border-[#FFC759]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-headline font-black ${isSelected ? 'text-black' : 'text-white'}`}>
                    {isTamil ? preset.labelTa : preset.labelEn}
                  </span>
                  {isSelected && (
                    <span className="codedex-pill bg-black text-[#FFC759] text-[10px] font-black px-2 py-0.5 shadow-none">
                      ACTIVE
                    </span>
                  )}
                </div>
                <p className={`text-[11px] ${isSelected ? 'text-black/80 font-bold' : 'text-slate-400'}`}>
                  {isTamil ? preset.descTa : preset.descEn}
                </p>
              </button>
            );
          })}
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={() => {
              onApply(selectedMinutes);
              onClose();
            }}
            className="codedex-btn codedex-btn-gold w-full py-3.5 text-sm font-headline font-black rounded-xl shadow-[3px_3px_0px_#000]"
          >
            {isTamil ? 'இன்றைய திட்டத்தை மாற்றி அமை' : `Apply ${selectedMinutes} Min Plan`}
          </button>
          <button
            onClick={onClose}
            className="codedex-btn codedex-btn-dark w-full py-2.5 text-xs font-headline font-bold rounded-xl shadow-[2px_2px_0px_#000]"
          >
            {isTamil ? 'ரத்து செய்' : 'Cancel'}
          </button>
        </div>
      </div>
    </div>
  );
};
