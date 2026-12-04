import React, { useState, useId } from 'react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { journeyService } from '../../services/journeyService';
import { revisionService } from '../../services/revisionService';
import { triggerNeonBurst } from '../common/NeonBurstFX';
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Award,
  Sparkles,
  ArrowRight,
  Brain,
  Clock,
  HelpCircle,
  X,
} from 'lucide-react';

export interface ExitRecallGateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPassed: () => void;
  topicId: string;
  topicTitleEn: string;
  topicTitleTa: string;
  unitId?: string;
  subjectId?: string;
}

interface ExitQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  trapExplanationEn: string;
  trapExplanationTa: string;
  examCitation: string;
}

// Curated high-yield exit trap questions for common TNPSC topics
const DEFAULT_EXIT_QUESTIONS: Record<string, ExitQuestion[]> = {
  'fundamental-rights': [
    {
      id: 'fr-q1',
      questionEn: 'Which of the following Fundamental Rights cannot be suspended even during a National Emergency (Article 352)?',
      questionTa: 'தேசிய நெருக்கடி நிலை (சரத்து 352) பிரகடனத்தின் போதும் கூட இடைநிறுத்தம் செய்ய முடியாத அடிப்படை உரிமைகள் எவை?',
      optionsEn: [
        'Articles 19 and 20',
        'Articles 20 and 21',
        'Articles 14 and 19',
        'Articles 21 and 22',
      ],
      optionsTa: [
        'சரத்துகள் 19 மற்றும் 20',
        'சரத்துகள் 20 மற்றும் 21',
        'சரத்துகள் 14 மற்றும் 19',
        'சரத்துகள் 21 மற்றும் 22',
      ],
      correctIndex: 1,
      trapExplanationEn: 'TRAP ALERT: The 44th Constitutional Amendment Act, 1978 restricted Article 359 so that Articles 20 (protection in respect of conviction for offences) and 21 (protection of life and personal liberty) can NEVER be suspended.',
      trapExplanationTa: 'பொறி எச்சரிக்கை: 1978-ஆம் ஆண்டின் 44-வது அரசியலமைப்புத் திருத்தச் சட்டம், சரத்து 20 மற்றும் 21-ஐ எந்நிலையிலும் இடைநிறுத்தம் செய்ய முடியாது என்று கட்டாயப்படுத்தியது.',
      examCitation: 'TNPSC Group 1 Prelims 2022 & Group 2 2024',
    },
    {
      id: 'fr-q2',
      questionEn: 'Under which Article can an aggrieved citizen approach the High Court directly for the enforcement of Fundamental Rights?',
      questionTa: 'அடிப்படை உரிமைகளை நிலைநாட்ட ஒரு குடிமகன் உயர் நீதிமன்றத்தை நேரடியாக அணுக உதவும் அரசியலமைப்புச் சரத்து எது?',
      optionsEn: ['Article 32', 'Article 131', 'Article 226', 'Article 143'],
      optionsTa: ['சரத்து 32', 'சரத்து 131', 'சரத்து 226', 'சரத்து 143'],
      correctIndex: 2,
      trapExplanationEn: 'TRAP ALERT: Article 32 is for the Supreme Court only. For High Courts, the writ jurisdiction is governed by Article 226 (which is actually wider than Article 32 as it covers ordinary legal rights too).',
      trapExplanationTa: 'பொறி எச்சரிக்கை: உச்ச நீதிமன்றத்தை அணுக மட்டுமே சரத்து 32. உயர் நீதிமன்றத்திற்கு பேராணை அதிகாரம் வழங்குவது சரத்து 226 ஆகும்.',
      examCitation: 'TNPSC Group 2 Prelims 2022',
    },
    {
      id: 'fr-q3',
      questionEn: 'Right to Education (Article 21A) was inserted into the Indian Constitution by which Constitutional Amendment Act?',
      questionTa: 'கல்வி உரிமை (சரத்து 21A) எந்த அரசியலமைப்புத் திருத்தச் சட்டத்தின் மூலம் இந்திய அரசியலமைப்பில் சேர்க்கப்பட்டது?',
      optionsEn: ['42nd Amendment (1976)', '44th Amendment (1978)', '86th Amendment (2002)', '91st Amendment (2003)'],
      optionsTa: ['42-வது திருத்தம் (1976)', '44-வது திருத்தம் (1978)', '86-வது திருத்தம் (2002)', '91-வது திருத்தம் (2003)'],
      correctIndex: 2,
      trapExplanationEn: 'TRAP ALERT: 86th Constitutional Amendment 2002 added Article 21A (6 to 14 years free & compulsory education), Article 45 amendment in DPSP, and 11th Fundamental Duty 51A(k).',
      trapExplanationTa: 'பொறி எச்சரிக்கை: 2002-ஆம் ஆண்டின் 86-வது திருத்தச் சட்டம் தான் சரத்து 21A (6 முதல் 14 வயது வரை இலவசக் கட்டாயக் கல்வி) மற்றும் 51A(k) கடமையை இணைத்தது.',
      examCitation: 'TNPSC Group 4 2024 & Group 1 2021',
    },
  ],
};

export const ExitRecallGateModal: React.FC<ExitRecallGateModalProps> = ({
  isOpen,
  onClose,
  onPassed,
  topicId,
  topicTitleEn,
  topicTitleTa,
  unitId = 'unit_5',
  subjectId = 'indian-polity',
}) => {
  const { learningLanguage, addXp } = useApp();
  const isTa = learningLanguage === 'ta';
  const titleId = useId();

  // Pick questions for this topic or fall back to general Polity traps
  const questions: ExitQuestion[] =
    DEFAULT_EXIT_QUESTIONS[topicId] ||
    DEFAULT_EXIT_QUESTIONS['fundamental-rights'];

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentQ = questions[currentIndex];
  const selectedOpt = selectedAnswers[currentIndex];
  const hasAnsweredCurrent = selectedOpt !== undefined;

  const handleSelectOption = (optIdx: number) => {
    if (hasAnsweredCurrent) return;

    arcadeAudio.play('pop');
    setSelectedAnswers((prev) => ({ ...prev, [currentIndex]: optIdx }));
    setShowExplanation(true);

    const isCorrect = optIdx === currentQ.correctIndex;
    if (isCorrect) {
      arcadeAudio.play('correct');
      setScore((prev) => prev + 1);
    } else {
      arcadeAudio.play('incorrect');
      // Auto-enroll missed question into tomorrow's Leitner spaced review!
      revisionService.scheduleRevisionItem(topicId, unitId, subjectId, 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    arcadeAudio.play('click');
    setShowExplanation(false);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Completed all 3 questions
      setIsCompleted(true);
      const finalScore = score + (selectedOpt === currentQ.correctIndex ? 0 : 0);
      
      // Award XP & trigger celebratory feedback
      if (finalScore >= 2) {
        addXp(30);
        arcadeAudio.play('fanfare');
        triggerNeonBurst({ x: e.clientX, y: e.clientY, count: 50, sound: true });
        
        journeyService.recordLearningEvent({
          type: 'TRAP_REDEEMED',
          topicId,
          metadata: {
            score: finalScore,
            total: questions.length,
            gate: 'exit_recall_gate',
          },
        });
      } else {
        arcadeAudio.play('click');
        journeyService.recordLearningEvent({
          type: 'TRAP_IDENTIFIED',
          topicId,
          metadata: {
            score: finalScore,
            total: questions.length,
            gate: 'exit_recall_gate',
          },
        });
      }
    }
  };

  const handleFinishAndReturn = () => {
    arcadeAudio.play('buttonPress');
    onPassed();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div
        className="w-full max-w-2xl bg-[#0E1424] border-[3px] border-black rounded-2xl shadow-[8px_8px_0px_#000] overflow-hidden flex flex-col my-auto"
        style={{ maxHeight: '94vh' }}
      >
        {/* Top Header Bar */}
        <div className="bg-[#151C33] border-b-[3px] border-black px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FFC759] border-2 border-black flex items-center justify-center text-black font-black shadow-[2px_2px_0px_#000]">
              <Brain className="w-5 h-5 text-black" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider bg-[#10B981] text-black px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">
                {isTa ? 'அறிவாற்றல் தக்கவைப்பு வாயில்' : 'ACTIVE RECALL EXIT GATE'}
              </span>
              <h2 id={titleId} className="font-headline text-sm sm:text-base font-black text-white truncate mt-0.5">
                {isTa ? `வெளியேறும் முன் 3 வினா சோதனை: ${topicTitleTa}` : `Exit Recall Check: ${topicTitleEn}`}
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              onClose();
            }}
            className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl bg-[#0B101E] border-2 border-black text-slate-300 hover:text-white hover:bg-rose-600 flex items-center justify-center transition-all shadow-[2px_2px_0px_#000] shrink-0"
            aria-label={isTa ? 'மூடு' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {!isCompleted ? (
            <>
              {/* Question Index & Ebbinghaus Explanation Pill */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-black font-mono text-[#FFC759] bg-[#0A0E1A] px-3 py-1 rounded-lg border border-black shadow-[1.5px_1.5px_0px_#000]">
                  {isTa ? `வினா ${currentIndex + 1} / ${questions.length}` : `Question ${currentIndex + 1} of ${questions.length}`}
                </span>
                <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5 bg-[#1E293B] px-2.5 py-1 rounded-lg border border-black/40">
                  <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
                  {isTa ? 'எப்பிங்ஹாஸ் மறதி வளைவைத் தடுக்கும் உடனடி பயிற்சி' : 'Blocks Ebbinghaus memory decay'}
                </span>
              </div>

              {/* Question Stem */}
              <div className="bg-[#141B2D] border-2 border-black rounded-xl p-4 shadow-[3px_3px_0px_#000]">
                <span className="text-[10px] font-black uppercase text-[#38BDF8] tracking-wider block mb-1">
                  {currentQ.examCitation}
                </span>
                <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                  {isTa ? currentQ.questionTa : currentQ.questionEn}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {(isTa ? currentQ.optionsTa : currentQ.optionsEn).map((optText, optIdx) => {
                  let optStyle = 'bg-[#0F172A] border-black text-slate-200 hover:bg-[#1E293B] shadow-[2.5px_2.5px_0px_#000]';

                  if (hasAnsweredCurrent) {
                    if (optIdx === currentQ.correctIndex) {
                      optStyle = 'bg-[#10B981] border-black text-black font-black shadow-[3px_3px_0px_#000]';
                    } else if (optIdx === selectedOpt) {
                      optStyle = 'bg-[#EF4444] border-black text-white font-black shadow-[3px_3px_0px_#000]';
                    } else {
                      optStyle = 'bg-[#0A0E1A] border-black text-slate-500 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={hasAnsweredCurrent}
                      onClick={() => handleSelectOption(optIdx)}
                      style={{ minHeight: '44px' }}
                      className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center gap-3 cursor-pointer ${optStyle}`}
                    >
                      <span className="w-6 h-6 rounded-lg bg-black/30 border border-black/50 flex items-center justify-center font-mono font-black text-xs shrink-0">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold flex-1 leading-snug">
                        {optText}
                      </span>
                      {hasAnsweredCurrent && optIdx === currentQ.correctIndex && (
                        <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      )}
                      {hasAnsweredCurrent && optIdx === selectedOpt && optIdx !== currentQ.correctIndex && (
                        <XCircle className="w-5 h-5 text-white shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Trap Alert & Explanation Box */}
              {showExplanation && (
                <div className="bg-[#1E1B4B] border-2 border-black rounded-xl p-3.5 shadow-[3px_3px_0px_#000] space-y-1.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-[#FFC759]" />
                    <span className="text-[11px] font-black uppercase text-[#FFC759] tracking-wider">
                      {isTa ? 'TNPSC வினா பொறி விளக்கம் (Trap Analysis)' : 'Official Examiner Trap Analysis'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {isTa ? currentQ.trapExplanationTa : currentQ.trapExplanationEn}
                  </p>
                </div>
              )}
            </>
          ) : (
            /* Completed Screen */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#FFC759] border-[3px] border-black shadow-[4px_4px_0px_#000] flex items-center justify-center mx-auto text-black">
                <Award className="w-9 h-9" />
              </div>

              <div>
                <h3 className="font-headline text-lg sm:text-xl font-black text-white">
                  {score >= 2
                    ? (isTa ? 'வாழ்த்துகள்! அறிவாற்றல் நங்கூரம் பதிவானது ⚓' : 'Retention Anchor Secured! ⚓')
                    : (isTa ? 'பயிற்சி தேவை: மீளாய்வில் சேர்க்கப்பட்டது 📅' : 'Review Scheduled for Tomorrow 📅')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-md mx-auto">
                  {score >= 2
                    ? (isTa
                        ? `நீங்கள் 3-க்கு ${score} வினாக்களுக்குச் சரியாக விடையளித்துள்ளீர்கள். +30 Retention XP சேர்க்கப்பட்டுள்ளது!`
                        : `You scored ${score}/3 on high-yield traps. +30 Retention XP awarded!`
                      )
                    : (isTa
                        ? 'நீங்கள் தவறவிட்ட வினாக்கள் நாளை காலை ஃப்ளாஷ்கார்டு இடைவெளி மீளாய்வில் தானாக இணைக்கப்பட்டுள்ளன.'
                        : 'Missed traps automatically enrolled into tomorrow morning’s Leitner Spaced Review queue.'
                      )}
                </p>
              </div>

              {/* Score Breakdown Pill */}
              <div className="inline-flex items-center gap-4 bg-[#0A0E1A] border-2 border-black rounded-xl p-3 shadow-[3px_3px_0px_#000]">
                <div className="text-left">
                  <span className="text-[10px] text-slate-400 font-bold block">RETENTION ACCURACY</span>
                  <span className="font-mono text-base font-black text-[#10B981]">
                    {Math.round((score / questions.length) * 100)}%
                  </span>
                </div>
                <div className="h-8 w-px bg-slate-700" />
                <div className="text-left">
                  <span className="text-[10px] text-slate-400 font-bold block">STATUS</span>
                  <span className="font-headline text-xs font-black text-[#FFC759]">
                    {score >= 2 ? 'ACTIVE RECALL PASSED' : 'SPACED REVIEW SET'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Action Footer */}
        <div className="bg-[#151C33] border-t-[3px] border-black px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 flex-wrap">
          {!isCompleted ? (
            <>
              <button
                onClick={() => {
                  arcadeAudio.play('pop');
                  onClose();
                }}
                style={{ minHeight: '44px' }}
                className="codedex-btn codedex-btn-dark font-headline text-xs"
              >
                <span>{isTa ? 'இப்போது தவிர் (Skip test)' : 'Skip for now'}</span>
              </button>

              <button
                disabled={!hasAnsweredCurrent}
                onClick={handleNext}
                style={{ minHeight: '44px' }}
                className={`codedex-btn font-headline text-xs flex items-center gap-2 ${
                  hasAnsweredCurrent ? 'codedex-btn-gold' : 'opacity-40 cursor-not-allowed bg-slate-700 text-slate-400'
                }`}
              >
                <span>
                  {currentIndex < questions.length - 1
                    ? (isTa ? 'அடுத்த வினா →' : 'Next Question →')
                    : (isTa ? 'முடிக்க →' : 'Complete Exit Gate →')}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={handleFinishAndReturn}
              style={{ minHeight: '44px' }}
              className="codedex-btn codedex-btn-green w-full font-headline text-xs sm:text-sm flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isTa ? 'நூலகத்திற்குத் திரும்பு (Return to Shelf) →' : 'Return to Library Shelf →'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
