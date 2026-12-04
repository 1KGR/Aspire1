import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  AlertCircle,
  Award,
  Zap,
  BookOpen,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import { studyAiService } from '../../services/studyAiService';
import { GroqTeachMeResult, GroqTeachMeStep } from '../../../server/services/groqServerService';
import { useApp } from '../../context/AppContext';

interface TeachMeModalProps {
  concept: string;
  subject?: string;
  unit?: string;
  topic?: string;
  exam?: string;
  questionContext?: {
    questionText: string;
    correctOption: string;
    userChoice?: string;
    isCorrect?: boolean;
    mistakeType?: string;
  };
  isOpen: boolean;
  onClose: () => void;
  onMasteryAchieved?: () => void;
  onRetestRequested?: (concept: string) => void;
}

export const TeachMeModal: React.FC<TeachMeModalProps> = ({
  concept,
  subject = 'Civil Services Preparation',
  unit = '',
  topic = '',
  exam = '',
  questionContext,
  isOpen,
  onClose,
  onMasteryAchieved,
  onRetestRequested,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [loading, setLoading] = useState(true);
  const [lessonData, setLessonData] = useState<GroqTeachMeResult | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [auraAwarded, setAuraAwarded] = useState(false);

  useEffect(() => {
    if (!isOpen || !concept) return;

    let isMounted = true;
    setLoading(true);
    setCurrentStepIndex(0);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
    setAuraAwarded(false);

    studyAiService
      .getTeachMeLesson({ concept, subject, unit, topic })
      .then((data) => {
        if (isMounted) {
          setLessonData(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.warn('[TeachMeModal] Fetch error:', err);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen, concept, subject, unit, topic]);

  if (!isOpen) return null;

  const steps = lessonData?.steps || [];
  const currentStep: GroqTeachMeStep | undefined = steps[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      if (!auraAwarded && onMasteryAchieved) {
        onMasteryAchieved();
      }
      setAuraAwarded(true);
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="teach-me-title"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1000,
        backgroundColor: 'rgba(5, 5, 8, 0.88)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
    >
      <div
        className="w-full max-w-2xl bg-[#0E1424] border-[3px] border-black rounded-[20px] shadow-[8px_8px_0px_#000] overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '20px',
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          color: '#F8FAFC',
          boxShadow: '8px 8px 0px #000000, 0 24px 60px rgba(0, 0, 0, 0.85)',
          overflow: 'hidden',
        }}
      >
        {/* Top Header */}
        <div className="p-4 sm:p-5 border-b-[2.5px] border-black flex items-center justify-between bg-[#151C33]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FFC759] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center text-black">
              <Sparkles size={18} strokeWidth={2.5} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="codedex-pill text-[9px] uppercase tracking-wider px-2 py-0.5 bg-[#FFC759] text-black">
                  TEACH ME MODE
                </span>
                {lessonData && (
                  <span className="text-[10px] text-slate-300 font-bold">
                    {lessonData.estimatedMinutes} min micro-lesson · {lessonData.modelUsed}
                  </span>
                )}
              </div>
              <h2 id="teach-me-title" className="text-base sm:text-lg font-extrabold text-white line-clamp-1">
                {concept}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="codedex-btn codedex-btn-dark w-9 h-9 p-0 rounded-xl"
            aria-label="Close lesson"
          >
            <X size={16} />
          </button>
        </div>

        {/* Progress Bar (5 Steps) */}
        <div className="grid grid-cols-5 gap-2 p-3 bg-[#0B101E] border-b-[2.5px] border-black">
          {steps.map((st: GroqTeachMeStep, idx: number) => (
            <div
              key={idx}
              className={`h-2 rounded-full border border-black transition-all duration-300 ${
                idx < currentStepIndex
                  ? 'bg-[#3BCA6D]'
                  : idx === currentStepIndex
                  ? 'bg-[#FFC759]'
                  : 'bg-[#1E293B]'
              }`}
            />
          ))}
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5">
          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center space-y-4">
              <div className="w-10 h-10 border-[3px] border-[#FFC759] border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-slate-200 animate-pulse font-bold">
                {isTamil
                  ? 'அஸ்பயர் AI பாடத்திட்டக் கட்டமைப்பை உருவாக்குகிறது...'
                  : 'AspireAI is structuring your concept micro-lesson...'}
              </p>
            </div>
          ) : currentStep ? (
            <div className="space-y-4 animate-fadeIn">
              {/* Step Title Badge */}
              <div className="flex items-center gap-2">
                <span className="codedex-pill text-[11px] bg-[#151C33] text-[#FFC759] uppercase tracking-wide">
                  {isTamil ? currentStep.titleTa : currentStep.titleEn}
                </span>
              </div>

              {/* Adaptive Pedagogical Strategy Banner based on Diagnosed Mistake Taxonomy */}
              {questionContext?.mistakeType && currentStepIndex === 0 && (
                <div className="p-3.5 rounded-xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] flex items-start gap-2.5">
                  <span className="text-base flex-shrink-0">🎯</span>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#8FDCE7]">
                      {isTamil ? 'தனிப்பயனாக்கப்பட்ட கற்பித்தல் உத்தி' : 'ADAPTIVE TEACHING STRATEGY'}
                    </span>
                    <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                      {questionContext.mistakeType === 'CONCEPT_GAP' && (isTamil
                        ? 'அடிப்படை விதிகள் & அரசியலமைப்பு நோக்கத்தை ஆழமாகப் புரிந்துகொள்ளும் வழிகாட்டல்.'
                        : 'Foundational Principles & Intent. Learn why this law/article exists from first principles.')}
                      {questionContext.mistakeType === 'MEMORY_GAP' && (isTamil
                        ? 'முக்கிய சரத்து எண்கள் மற்றும் ஆண்டுகளை நினைவில் நிறுத்தும் நினைவுக்குறிப்பு அமைப்பு.'
                        : 'Structured Memory Matrix. Clear memory anchors for article numbers, years, and amendment sequences.')}
                      {questionContext.mistakeType === 'QUESTION_INTERPRETATION' && (isTamil
                        ? 'வினா கட்டமைப்பை பகுப்பாய்வு செய்து எதிர்மறை மற்றும் நிபந்தனை வார்த்தைகளை கண்டறியும் பயிற்சி.'
                        : 'Question Parsing Strategy. Decode qualifiers, absolute assertions, and double-negative distractors.')}
                      {questionContext.mistakeType === 'CARELESS_ERROR' && (isTamil
                        ? 'பதிலை இறுதி செய்வதற்கு முன் நான்கு தேர்வுகளையும் சரிபார்க்கும் நுட்பம்.'
                        : 'Systematic Verification Checklist. Cross-check operative clauses before locking your choice.')}
                      {questionContext.mistakeType === 'TIME_PRESSURE' && (isTamil
                        ? '45 வினாடிகளுக்குள் தவறான தேர்வுகளை விரைவாக நீக்கும் உத்தி.'
                        : 'Rapid Elimination & Triage. Learn 45-second elimination cues to neutralize time pressure.')}
                    </p>
                  </div>
                </div>
              )}

              {/* Step Text Explanation */}
              <div className="p-4 rounded-xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] text-sm text-slate-200 leading-relaxed space-y-3">
                <p className="font-sans text-slate-100 font-semibold">
                  {currentStep.contentEn}
                </p>
                {currentStep.contentTa && (
                  <p className="font-tamil text-xs text-slate-300 pt-2 border-t border-black/60 leading-relaxed">
                    {currentStep.contentTa}
                  </p>
                )}
              </div>

              {/* Key Takeaway Anchor */}
              {currentStep.keyTakeaway && (
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#151C33] border-2 border-[#FFC759] shadow-[4px_4px_0px_#000]">
                  <Lightbulb size={18} className="text-[#FFC759] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#FFC759]">
                      {isTamil ? 'நினைவில் கொள்ள வேண்டியது' : 'KEY TAKEAWAY'}
                    </span>
                    <p className="text-xs text-slate-100 font-semibold pt-0.5">
                      {currentStep.keyTakeaway}
                    </p>
                  </div>
                </div>
              )}

              {/* Interactive Step 4: Quick Check Quiz */}
              {currentStep.stepType === 'QUICK_CHECK' && currentStep.interactiveQuestion && (
                <div className="p-4 rounded-xl bg-[#0B101E] border-2 border-black shadow-[4px_4px_0px_#000] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-white">
                    <HelpCircle size={15} className="text-[#8FDCE7]" />
                    <span>{isTamil ? 'விரைவு சரிபார்ப்பு வினா' : 'Conceptual Quick Check'}</span>
                  </div>

                  <p className="text-xs text-slate-100 font-semibold">
                    {isTamil
                      ? currentStep.interactiveQuestion.questionTa
                      : currentStep.interactiveQuestion.questionEn}
                  </p>

                  <div className="space-y-2 pt-1">
                    {(isTamil
                      ? currentStep.interactiveQuestion.optionsTa
                      : currentStep.interactiveQuestion.optionsEn
                    ).map((opt, oIdx) => {
                      const isSelected = selectedQuizOption === oIdx;
                      const isCorrect = oIdx === currentStep.interactiveQuestion?.correctIndex;
                      let btnStyle = 'bg-[#151C33] border-black text-slate-200 hover:border-[#8FDCE7]';

                      if (quizSubmitted) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-950/70 border-[#3BCA6D] text-emerald-200 font-bold';
                        } else if (isSelected) {
                          btnStyle = 'bg-red-950/70 border-red-500 text-red-200';
                        }
                      } else if (isSelected) {
                        btnStyle = 'bg-[#FFC759]/20 border-[#FFC759] text-white font-bold';
                      }

                      return (
                        <button
                          key={oIdx}
                          disabled={quizSubmitted}
                          onClick={() => setSelectedQuizOption(oIdx)}
                          className={`w-full p-2.5 rounded-xl border-2 shadow-[3px_3px_0px_#000] text-left text-xs transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {quizSubmitted && isCorrect && <CheckCircle2 size={14} className="text-[#3BCA6D]" />}
                          {quizSubmitted && isSelected && !isCorrect && <AlertCircle size={14} className="text-red-400" />}
                        </button>
                      );
                    })}
                  </div>

                  {!quizSubmitted ? (
                    <button
                      disabled={selectedQuizOption === null}
                      onClick={() => setQuizSubmitted(true)}
                      className="codedex-btn codedex-btn-gold mt-2 w-full py-2.5 text-xs"
                    >
                      {isTamil ? 'விடையைச் சரிபார்' : 'Check My Understanding'}
                    </button>
                  ) : (
                    <div className="p-3 rounded-xl bg-[#151C33] border-2 border-black text-xs text-slate-200 space-y-1">
                      <span className="font-extrabold text-[#FFC759]">
                        {isTamil ? 'விளக்கம்:' : 'Pedagogical Reason:'}
                      </span>
                      <p>
                        {isTamil
                          ? currentStep.interactiveQuestion.explanationTa
                          : currentStep.interactiveQuestion.explanationEn}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Step 5: Mastery & Aura Reward + Quick Retest */}
              {currentStep.stepType === 'MASTERY_REFLECTION' && (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-[#151C33] border-2 border-[#FFC759] shadow-[4px_4px_0px_#000] flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FFC759] border-2 border-black shadow-[3px_3px_0px_#000] text-black flex items-center justify-center font-bold flex-shrink-0">
                      <Award size={24} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-extrabold text-white">
                          {isTamil ? 'கோட்பாடு தேர்ச்சி பெறப்பட்டது!' : 'Concept Mastered!'}
                        </span>
                        <span className="codedex-pill text-[10px] px-2 py-0.5 bg-[#FFC759] text-black">
                          <Zap size={10} /> +12 AURA
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">
                        {isTamil
                          ? 'உங்கள் கற்றல் உத்வேகம் உயர்ந்துள்ளது. இப்போது உடனடியாக மறுதேர்வு செய்து உங்கள் தேர்ச்சியை நிலைநிறுத்தவும்.'
                          : 'Your conceptual foundation is consolidated. Take a quick retest now to verify genuine understanding.'}
                      </p>
                    </div>
                  </div>

                  {onRetestRequested && (
                    <button
                      onClick={() => {
                        onClose();
                        onRetestRequested(concept);
                      }}
                      className="codedex-btn codedex-btn-gold w-full py-2.5 px-4 text-xs"
                    >
                      <span>🎯</span>
                      <span>{isTamil ? 'உடனடி மறுதேர்வு செய்க (Quick Retest)' : 'Take Quick Retest on this Concept'}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : null}
        </div>

        {/* Footer Navigation */}
        <div className="p-4 border-t-[2.5px] border-black bg-[#0B101E] flex items-center justify-between gap-2">
          <button
            onClick={handlePrev}
            disabled={currentStepIndex === 0 || loading}
            className="codedex-btn codedex-btn-dark px-3.5 py-2 text-xs"
          >
            <ChevronLeft size={16} />
            <span>{isTamil ? 'முந்தையது' : 'Previous'}</span>
          </button>

          <div className="codedex-pill bg-[#151C33] text-slate-200 text-xs">
            {steps.length > 0 && `${currentStepIndex + 1} / ${steps.length}`}
          </div>

          <button
            onClick={handleNext}
            disabled={loading || (currentStep?.stepType === 'QUICK_CHECK' && !quizSubmitted)}
            className="codedex-btn codedex-btn-gold px-4 py-2 text-xs"
          >
            <span>
              {currentStepIndex === steps.length - 1
                ? isTamil
                  ? 'தேர்ச்சியை உறுதிசெய்'
                  : 'Complete & Seal Mastery'
                : isTamil
                ? 'அடுத்த படி'
                : 'Next Step'}
            </span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
