import React, { useState } from 'react';
import {
  X,
  Sparkles,
  BookOpen,
  ArrowRight,
  RotateCcw,
  Zap,
  HelpCircle,
  Layers,
} from 'lucide-react';
import { AcademicPYQ } from '../../types/pyq';
import { pyqService } from '../../services/pyqService';
import { TeachMeModal } from './TeachMeModal';
import { useApp } from '../../context/AppContext';

interface LearnFromThisModalProps {
  question: AcademicPYQ | null;
  isOpen: boolean;
  onClose: () => void;
  onPracticeSimilar?: (questions: AcademicPYQ[]) => void;
}

export const LearnFromThisModal: React.FC<LearnFromThisModalProps> = ({
  question,
  isOpen,
  onClose,
  onPracticeSimilar,
}) => {
  const { uiLanguage, openAiTeacher } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [isTeachMeOpen, setIsTeachMeOpen] = useState(false);

  if (!isOpen || !question) return null;

  const similarQuestions = pyqService.getSimilarQuestions(question.id, 2);

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fadeIn"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="learn-from-this-title"
      >
        <div
          className="w-full max-w-xl bg-[#0E1424] border-[3px] border-black rounded-[20px] shadow-[8px_8px_0px_#000] overflow-hidden flex flex-col max-h-[88vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b-[2.5px] border-black flex items-center justify-between bg-[#151C33]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FFC759] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center text-black">
                <BookOpen size={18} strokeWidth={2.5} />
              </div>
              <div>
                <span className="codedex-pill text-[9px] uppercase tracking-wider px-2 py-0.5 bg-[#FFC759] text-black inline-flex mb-1">
                  LEARN FROM THIS QUESTION
                </span>
                <h2 id="learn-from-this-title" className="text-base font-extrabold text-white line-clamp-1">
                  {question.topic}
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="codedex-btn codedex-btn-dark w-9 h-9 p-0 rounded-xl"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1">
            {/* The Question Snippet */}
            <div className="p-3.5 rounded-xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-slate-300 font-bold">
                <span>{question.provenance.badgeText}</span>
                <span className="text-[#FFC759]">{question.marks} Marks</span>
              </div>
              <p className="text-xs text-slate-200 line-clamp-2">
                {isTamil ? question.stemTa : question.stemEn}
              </p>
            </div>

            {/* Core Principle Isolated */}
            <div className="p-4 rounded-xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#FFC759]">
                <Sparkles size={14} />
                <span>{isTamil ? 'அடிப்படைப் பாடம் & தேர்வுக் கோட்பாடு' : 'Foundational Syllabus Concept'}</span>
              </div>
              <p className="text-sm font-extrabold text-white">
                {question.topic} ({question.unitNameEn})
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {question.explanation.whyEn ||
                  `Mastering this concept ensures you can solve questions on ${question.topic} regardless of option distractors.`}
              </p>

              {/* Repetition Intelligence */}
              {question.intelligence?.repetitionFrequency && question.intelligence.repetitionFrequency >= 2 ? (
                <div className="flex items-center gap-2 pt-2 text-[11px] text-amber-300 font-bold">
                  <Zap size={13} className="text-[#FFC759]" />
                  <span>
                    {isTamil
                      ? `இக்கோட்பாடு கடந்த தேர்வுகளில் ${question.intelligence.repetitionFrequency} முறை கேட்கப்பட்டுள்ளது.`
                      : `You've seen this concept appear ${question.intelligence.repetitionFrequency} times in recent papers.`}
                  </span>
                </div>
              ) : null}
            </div>

            {/* Primary Action: Launch Teach Me Mode */}
            <div className="p-4 rounded-xl bg-[#0B101E] border-2 border-black shadow-[4px_4px_0px_#000] space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-extrabold text-white">
                    {isTamil ? '1-தட்டு விரிவான பயிற்சி' : 'Interactive Concept Breakdown'}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    {isTamil
                      ? '5-படிமுறை வழிகாட்டுதலுடன் இக்கோட்பாட்டை முழுமையாகக் கற்கவும்.'
                      : 'Step through an interactive 5-step lesson powered by Fast Study AI.'}
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (openAiTeacher) {
                      openAiTeacher({
                        entryPoint: 'PYQ',
                        pyqId: question.id,
                        questionId: question.id,
                        questionText: isTamil ? question.stemTa : question.stemEn,
                        conceptId: question.topic,
                        conceptTitle: question.topic,
                        topicId: question.topic,
                        topicTitle: question.topic,
                        unitId: question.unitId,
                        unitTitle: isTamil ? question.unitNameTa : question.unitNameEn,
                        language: isTamil ? 'ta' : 'en',
                      });
                      onClose();
                    } else {
                      setIsTeachMeOpen(true);
                    }
                  }}
                  className="codedex-btn codedex-btn-gold px-4 py-2 text-xs flex-shrink-0"
                >
                  <Sparkles size={14} />
                  <span>{isTamil ? 'கற்றுக்கொடு' : 'Teach Me'}</span>
                </button>
              </div>
            </div>

            {/* Similar Practice Questions on this Concept */}
            {similarQuestions.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-extrabold text-slate-200">
                  <div className="flex items-center gap-1.5">
                    <Layers size={14} className="text-[#8FDCE7]" />
                    <span>{isTamil ? 'தொடர்புடைய மாதிரி வினாக்கள்' : 'Similar Questions on this Concept'}</span>
                  </div>
                  <span className="text-[11px] text-slate-400">{similarQuestions.length} Available</span>
                </div>

                <div className="space-y-2">
                  {similarQuestions.map((simQ) => (
                    <div
                      key={simQ.id}
                      className="p-3 rounded-xl bg-[#151C33] border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-between gap-3 text-xs text-slate-200"
                    >
                      <p className="line-clamp-1 flex-1 font-semibold">
                        {isTamil ? simQ.stemTa : simQ.stemEn}
                      </p>
                      <span className="codedex-pill text-[10px] bg-[#0B101E] text-[#FFC759] px-2 py-0.5 flex-shrink-0">
                        {simQ.paperYear}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t-[2.5px] border-black bg-[#0B101E] flex items-center justify-between gap-2">
            <button
              onClick={onClose}
              className="codedex-btn codedex-btn-dark px-3.5 py-2 text-xs"
            >
              {isTamil ? 'வினாவிற்குத் திரும்பு' : 'Return to Question'}
            </button>

            {similarQuestions.length > 0 && onPracticeSimilar && (
              <button
                onClick={() => {
                  onClose();
                  onPracticeSimilar(similarQuestions);
                }}
                className="codedex-btn codedex-btn-cyan px-4 py-2 text-xs"
              >
                <RotateCcw size={13} />
                <span>{isTamil ? 'இணை வினாக்களைப் பயிற்சி செய்' : 'Practice Sibling Questions'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Teach Me Sub-Modal */}
      {isTeachMeOpen && (
        <TeachMeModal
          concept={question.topic}
          subject={question.unitNameEn}
          unit={question.unitId}
          topic={question.topic}
          isOpen={isTeachMeOpen}
          onClose={() => setIsTeachMeOpen(false)}
        />
      )}
    </>
  );
};
