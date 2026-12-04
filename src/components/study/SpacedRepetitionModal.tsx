/**
 * ASPIRE1 — ADAPTIVE SPACED REPETITION (SRS) & COGNITIVE STAMINA MODAL (STAGE 25)
 * Leitner 5-Box Active Recall, Ebbinghaus Forgetting Curve, and 3-Hour Exam Hall Pacing.
 */

import React, { useState } from 'react';
import {
  RotateCcw,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Brain,
  Clock,
  Layers,
  ChevronRight,
  TrendingUp,
  X,
  Target,
  Battery,
  BatteryCharging,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SpacedRepetitionService } from '../../services/spacedRepetitionService';
import {
  LeitnerBoxNumber,
  ReviewConfidence,
  SrsFlashcard,
} from '../../types/spacedRepetition';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface SpacedRepetitionModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const SpacedRepetitionModal: React.FC<SpacedRepetitionModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'SPRINT' | 'LEITNER_BOXES' | 'STAMINA'>('SPRINT');
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [reviewedCount, setReviewedCount] = useState<number>(0);
  const [staminaSliderMinutes, setStaminaSliderMinutes] = useState<number>(45);

  if (!isOpen && !asPage) return null;

  const dueCards = SpacedRepetitionService.getDueSrsFlashcards();
  const boxSummaries = SpacedRepetitionService.getBoxSummaries();
  const currentCard: SrsFlashcard | undefined = dueCards[currentCardIndex] || dueCards[0];
  const staminaMetric = SpacedRepetitionService.calculateCognitiveStamina(staminaSliderMinutes);

  const handleFlip = () => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    setIsFlipped(!isFlipped);
  };

  const handleRateCard = (confidence: ReviewConfidence) => {
    if (!currentCard) return;

    if (confidence === 'AGAIN') {
      arcadeAudio.play('incorrect');
    } else {
      arcadeAudio.play('correct');
    }

    SpacedRepetitionService.processCardReview(currentCard.id, confidence);
    setIsFlipped(false);
    setReviewedCount((prev) => prev + 1);

    if (currentCardIndex + 1 < dueCards.length) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      // Loop or finish
      setCurrentCardIndex(0);
    }
  };

  return (
    <div
      className={
        asPage
          ? "w-full mx-auto pb-12 flex flex-col"
          : "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      }
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
    >
      <div
        className={
          asPage
            ? "relative w-full flex flex-col"
            : "relative w-full max-w-5xl flex flex-col border-2 border-black rounded-2xl overflow-hidden max-h-[92vh] shadow-[10px_10px_0px_#000]"
        }
        style={{ background: asPage ? 'transparent' : 'var(--bg-surface)', color: 'var(--text-primary)' }}
      >
        
        {/* HEADER */}
        <div
          className="flex items-center justify-between border-b-2 border-black"
          style={{ padding: '16px 22px', background: 'var(--bg-elevated)' }}
        >
          <div className="flex items-center gap-3">
            <div
              style={{
                padding: '10px',
                borderRadius: '12px',
                background: 'var(--codedex-purple)',
                color: '#111114',
                border: '1.5px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Brain size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-headline text-lg font-black tracking-wide" style={{ color: 'var(--text-primary)' }}>
                  {isTamil
                    ? 'இடைவெளி மீள்பார்வை (SRS) & தேர்வு நினைவாற்றல் பயிற்றுவிப்பான்'
                    : 'Adaptive Spaced Repetition (SRS) & Cognitive Stamina Engine'}
                </h2>
                <span className="codedex-pill text-[10px] font-mono font-black" style={{ background: 'var(--codedex-purple)', color: '#111114' }}>
                  {isTamil ? 'லைட்னர் 5-பெட்டி முறை' : 'Leitner 5-Box System'}
                </span>
              </div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                {isTamil
                  ? 'எபிங்ஹாஸ் மறதி வளைவு எதிர்ப்பு பயிற்சி & 3 மணி நேர தேர்வு சோர்வு மேலாண்மை'
                  : 'Ebbinghaus Forgetting Curve counter-measures & 3-hour exam hall mental fatigue pacing'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-gold px-3.5 py-1.5 rounded-xl border-2 border-black font-headline text-xs font-black flex items-center gap-1.5 shadow-[2.5px_2.5px_0px_#000] cursor-pointer"
              >
                <span>←</span>
                <span>{isTamil ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
              </button>
            )}

            {!asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-dark p-2 text-slate-300 hover:text-white"
                title="Close"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* LEITNER 5-BOX STRIP: Even 5-Box Row on Desktop */}
        <div
          className="border-b-2 border-black text-xs"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '12px',
            padding: '14px 22px',
            background: 'var(--bg-secondary)',
          }}
        >
          {boxSummaries.map((box) => (
            <div
              key={box.box}
              className="rounded-xl border-2 border-black flex flex-col justify-between"
              style={{
                padding: '12px 14px',
                background: 'var(--bg-surface)',
                boxShadow: '3px 3px 0px #000',
                gap: '8px',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-black" style={{ color: box.colorHex }}>
                  Box {box.box}
                </span>
                <span
                  className="codedex-pill text-[10px] font-mono font-bold"
                  style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', padding: '2px 7px' }}
                >
                  {box.intervalDays}d
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-lg font-black" style={{ color: 'var(--text-primary)' }}>
                  {box.cardCount}
                </span>
                {box.dueCount > 0 && (
                  <span
                    className="codedex-pill text-[10px] font-mono font-black"
                    style={{ background: 'var(--codedex-red)', color: '#FFFFFF', padding: '2px 8px' }}
                  >
                    {box.dueCount} {isTamil ? 'இன்று' : 'due'}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* TABS HEADER: Tactile Tabs */}
        <div
          className="flex items-center border-b-2 border-black overflow-x-auto"
          style={{ gap: '10px', padding: '10px 22px', background: 'var(--bg-elevated)' }}
        >
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setActiveTab('SPRINT');
            }}
            className={`codedex-btn text-xs font-headline font-bold flex items-center gap-2 ${
              activeTab === 'SPRINT' ? 'codedex-btn-cyan text-black' : ''
            }`}
            style={{
              padding: '8px 16px',
              whiteSpace: 'nowrap',
              background: activeTab === 'SPRINT' ? undefined : 'var(--bg-surface)',
              color: activeTab === 'SPRINT' ? '#111114' : 'var(--text-primary)',
            }}
          >
            <Sparkles size={14} />
            <span>{isTamil ? 'தினசரி மீள்பார்வை ஓட்டம்' : 'Daily Active Recall Sprint'}</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              setActiveTab('LEITNER_BOXES');
            }}
            className={`codedex-btn text-xs font-headline font-bold flex items-center gap-2 ${
              activeTab === 'LEITNER_BOXES' ? 'codedex-btn-gold text-black' : ''
            }`}
            style={{
              padding: '8px 16px',
              whiteSpace: 'nowrap',
              background: activeTab === 'LEITNER_BOXES' ? undefined : 'var(--bg-surface)',
              color: activeTab === 'LEITNER_BOXES' ? '#111114' : 'var(--text-primary)',
            }}
          >
            <Layers size={14} />
            <span>{isTamil ? 'எபிங்ஹாஸ் மறதி வளைவு' : 'Ebbinghaus Forgetting Curve'}</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              setActiveTab('STAMINA');
            }}
            className={`codedex-btn text-xs font-headline font-bold flex items-center gap-2 ${
              activeTab === 'STAMINA' ? 'codedex-btn-green text-black' : ''
            }`}
            style={{
              padding: '8px 16px',
              whiteSpace: 'nowrap',
              background: activeTab === 'STAMINA' ? undefined : 'var(--bg-surface)',
              color: activeTab === 'STAMINA' ? '#111114' : 'var(--text-primary)',
            }}
          >
            <BatteryCharging size={14} />
            <span>{isTamil ? '3-மணி நேர தேர்வு சோர்வு ஆய்வு' : '3-Hour Cognitive Stamina'}</span>
          </button>
        </div>

        {/* CONTENT AREA */}
        <div className="flex-1 overflow-y-auto space-y-5" style={{ padding: '22px', background: 'var(--bg-primary)' }}>
          
          {/* TAB 1: DAILY ACTIVE RECALL SPRINT */}
          {activeTab === 'SPRINT' && (
            <div className="space-y-5 max-w-2xl mx-auto">
              {currentCard ? (
                <div className="space-y-4">
                  
                  {/* SPRINT PROGRESS BAR */}
                  <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                    <span className="codedex-pill bg-[#1E2742] text-slate-200 font-mono text-[11px]">
                      {isTamil ? 'அட்டை' : 'Card'} {currentCardIndex + 1} / {dueCards.length}
                    </span>
                    <span className="codedex-pill bg-[#3BCA6D] text-black font-mono text-[11px] font-black">
                      {reviewedCount} {isTamil ? 'மீள்பார்வை முடிந்தது' : 'Completed this session'}
                    </span>
                  </div>

                  {/* CODEDEX RAISED FLASHCARD CONTAINER */}
                  <div
                    onClick={handleFlip}
                    className="codedex-card-raised relative min-h-[280px] p-6 sm:p-7 rounded-2xl border-2 border-black cursor-pointer select-none transition-all duration-200 bg-[#141B2D] shadow-[6px_6px_0px_#000] hover:border-[#8FDCE7] flex flex-col justify-between"
                  >
                    <div>
                      {/* CARD BADGES */}
                      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                        <span className="codedex-pill bg-[#8FDCE7] text-black text-[10px] font-mono font-black">
                          Unit {currentCard.unitNumber} • {isTamil ? currentCard.unitNameTa : currentCard.unitNameEn}
                        </span>
                        <span className="codedex-pill bg-[#FFC759] text-black text-[10px] font-mono font-black">
                          Box {currentCard.currentBox} • {currentCard.retentionProbability}% Retention
                        </span>
                      </div>

                      {/* QUESTION / FRONT STEM */}
                      {!isFlipped ? (
                        <div className="py-4 space-y-2">
                          <span className="codedex-pill bg-[#0E1424] text-slate-400 text-[10px] font-mono uppercase tracking-wider block w-fit">
                            {isTamil ? 'வினா / கேள்விக்குறிப்பு:' : 'Question Stem (Prompt):'}
                          </span>
                          <h3 className="font-headline text-lg sm:text-xl font-black text-white leading-relaxed mt-2">
                            {isTamil ? currentCard.frontStemTa : currentCard.frontStemEn}
                          </h3>
                        </div>
                      ) : (
                        /* ANSWER / BACK STEM */
                        <div className="py-2 space-y-3">
                          <span className="codedex-pill bg-[#3BCA6D] text-black text-[10px] font-mono uppercase tracking-wider block w-fit">
                            {isTamil ? 'அதிகாரப்பூர்வ விடை & விளக்கம்:' : 'Verified Answer & Explanation:'}
                          </span>
                          <p className="font-headline text-base sm:text-lg font-bold text-[#8FDCE7] leading-relaxed mt-2">
                            {isTamil ? currentCard.backAnswerTa : currentCard.backAnswerEn}
                          </p>

                          {/* MNEMONIC ANCHOR */}
                          {(currentCard.mnemonicEn || currentCard.mnemonicTa) && (
                            <div className="codedex-card p-3 rounded-xl bg-[#1C2640] border-2 border-black text-xs text-[#FFC759] shadow-[2px_2px_0px_#000]">
                              <span className="font-black block mb-0.5">
                                💡 {isTamil ? 'நினைவாற்றல் குறுக்குவழி:' : 'Memory Mnemonic Anchor:'}
                              </span>
                              <span className="font-medium text-slate-200">
                                {isTamil ? currentCard.mnemonicTa : currentCard.mnemonicEn}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* TAP TO FLIP HINT */}
                    <div className="pt-3 border-t-2 border-black/40 flex items-center justify-between text-xs text-slate-400">
                      <span className="font-mono text-[11px] font-bold">
                        {isFlipped
                          ? isTamil ? 'மீண்டும் வினாவைப் பார்க்க தட்டவும்' : 'Tap to view question'
                          : isTamil ? 'விடையைப் பார்க்க தட்டவும்' : 'Tap card to flip answer'}
                      </span>
                      <RotateCcw size={15} className="text-[#8FDCE7]" />
                    </div>
                  </div>

                  {/* ACTIVE RECALL RATING BUTTONS */}
                  {isFlipped ? (
                    <div className="space-y-2.5">
                      <span className="text-xs font-headline font-bold text-slate-300 block text-center uppercase tracking-wider">
                        {isTamil
                          ? 'நினைவாற்றல் அளவை மதிப்பிடுங்கள் (அடுத்த மீள்பார்வை இடைவெளி):'
                          : 'How easily did you recall this answer? (Determines next Leitner interval):'}
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        <button
                          onClick={() => handleRateCard('AGAIN')}
                          className="codedex-btn codedex-btn-dark p-3 text-xs font-black flex flex-col items-center gap-1 border-2 border-[#FF5757] text-[#FF5757] shadow-[3px_3px_0px_#000]"
                        >
                          <span>{isTamil ? 'மறந்துவிட்டது' : 'Forgot'}</span>
                          <span className="text-[10px] font-mono font-normal text-slate-400">
                            {isTamil ? 'Box 1 (1 நாள்)' : 'Box 1 (1d)'}
                          </span>
                        </button>

                        <button
                          onClick={() => handleRateCard('HARD')}
                          className="codedex-btn codedex-btn-dark p-3 text-xs font-black flex flex-col items-center gap-1 border-2 border-[#F59E0B] text-[#F59E0B] shadow-[3px_3px_0px_#000]"
                        >
                          <span>{isTamil ? 'கடினம்' : 'Hard'}</span>
                          <span className="text-[10px] font-mono font-normal text-slate-400">
                            {isTamil ? 'அதே பெட்டி' : 'Stay in Box'}
                          </span>
                        </button>

                        <button
                          onClick={() => handleRateCard('GOOD')}
                          className="codedex-btn codedex-btn-dark p-3 text-xs font-black flex flex-col items-center gap-1 border-2 border-[#8FDCE7] text-[#8FDCE7] shadow-[3px_3px_0px_#000]"
                        >
                          <span>{isTamil ? 'நினைவுள்ளது' : 'Good'}</span>
                          <span className="text-[10px] font-mono font-normal text-slate-400">
                            {isTamil ? '+1 பெட்டி உயர்வு' : 'Promote +1'}
                          </span>
                        </button>

                        <button
                          onClick={() => handleRateCard('EASY')}
                          className="codedex-btn codedex-btn-green p-3 text-xs font-black flex flex-col items-center gap-1 shadow-[3px_3px_0px_#000]"
                        >
                          <span>{isTamil ? 'மிக எளிது' : 'Easy / Mastered'}</span>
                          <span className="text-[10px] font-mono font-normal text-black">
                            {isTamil ? '+2 பெட்டி முன்னேற்றம்' : 'Advance +2'}
                          </span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center pt-2">
                      <button
                        onClick={handleFlip}
                        className="codedex-btn codedex-btn-cyan text-xs font-headline font-black shadow-[4px_4px_0px_#000]"
                        style={{ padding: '11px 26px', whiteSpace: 'nowrap' }}
                      >
                        {isTamil ? 'விடையைச் சரிபார்க்கவும் (Flip Card)' : 'Reveal Answer (Flip Card)'}
                      </button>
                    </div>
                  )}

                </div>
              ) : (
                <div className="codedex-card p-8 text-center bg-[#0E1424] border-2 border-black rounded-xl text-slate-300 text-xs shadow-[4px_4px_0px_#000]">
                  {isTamil
                    ? 'இன்றைய அனைத்து அட்டைகளும் மீள்பார்வை செய்யப்பட்டுவிட்டன! நீங்கள் சிறந்த நினைவாற்றல் பாதையில் உள்ளீர்கள்.'
                    : 'All cards for today have been reviewed! Your memory retention curve is fully optimized.'}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: EBBINGHAUS FORGETTING CURVE */}
          {activeTab === 'LEITNER_BOXES' && (
            <div className="space-y-4">
              <div className="codedex-card p-5 rounded-xl bg-[#141B2D] border-2 border-black text-xs shadow-[4px_4px_0px_#000]">
                <h3 className="font-headline text-sm font-black text-white mb-1.5 uppercase tracking-wider">
                  {isTamil
                    ? 'எபிங்ஹாஸ் மறதி வளைவும் லைட்னர் 5-பெட்டி கணிதக் கோட்பாடும்'
                    : 'The Ebbinghaus Forgetting Curve & The Mathematical Science of SRS'}
                </h3>
                <p className="text-slate-300 leading-relaxed font-medium">
                  {isTamil
                    ? 'மனித மூளையானது ஒரு புதிய தகவலைப் படித்த 24 மணி நேரத்திற்குள் சுமார் 70%-ஐ மறந்துவிடுகிறது. சரியான இடைவெளிகளில் (Day 1, Day 3, Day 7, Day 14, Day 30) மீட்டெடுக்கும்போது தகவல் நீண்டகால நினைவகத்திற்கு மாற்றப்படுகிறது.'
                    : 'Psychological research proves that learners forget over 70% of new information within 24 hours. The Leitner system systematically interrupts the forgetting curve at optimal decay intervals, cementing facts into permanent synaptic memory.'}
                </p>
              </div>

              {/* BOX SPECIFICATION CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {boxSummaries.map((box) => (
                  <div
                    key={box.box}
                    className="codedex-card p-3.5 rounded-xl bg-[#0E1424] border-2 border-black flex flex-col justify-between shadow-[3px_3px_0px_#000]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono font-black text-xs" style={{ color: box.colorHex }}>
                          Box {box.box}
                        </span>
                        <span className="codedex-pill text-[9px] font-mono font-bold bg-[#1E2742] text-slate-300">
                          {box.intervalDays} {isTamil ? 'நாட்கள்' : 'Days'}
                        </span>
                      </div>
                      <h4 className="font-headline text-xs font-bold text-white mb-1">
                        {isTamil ? box.labelTa : box.labelEn}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {box.box === 1
                          ? isTamil ? 'புதிய அல்லது தவறான வினாக்கள்' : 'New or missed concepts reviewed daily.'
                          : box.box === 2
                          ? isTamil ? 'ஆரம்ப நினைவாற்றல் நிலைப்படுத்தல்' : 'Early consolidation phase.'
                          : box.box === 3
                          ? isTamil ? 'நடுத்தர நினைவாற்றல் கட்டமைப்பு' : 'Mid-term synaptic reinforcement.'
                          : box.box === 4
                          ? isTamil ? 'நீண்டகால நினைவக சேமிப்பு' : 'Long-term memory vault.'
                          : isTamil ? 'முழுமையான தேர்ச்சி பெற்றவை' : 'Fully mastered statutory facts.'}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t-2 border-black/40 flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-mono text-[11px]">{isTamil ? 'அட்டைகள்:' : 'Cards:'}</span>
                      <span className="font-mono font-black text-white">{box.cardCount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: 3-HOUR EXAM HALL COGNITIVE STAMINA TRACKER */}
          {activeTab === 'STAMINA' && (
            <div className="space-y-4">
              <div className="codedex-card p-5 rounded-xl bg-[#141B2D] border-2 border-black text-xs shadow-[4px_4px_0px_#000]">
                <h3 className="font-headline text-sm font-black text-white mb-1.5 uppercase tracking-wider">
                  {isTamil
                    ? '3 மணி நேர TNPSC தேர்வு அரங்க மூளை சோர்வு மேலாண்மை (Cognitive Stamina)'
                    : '3-Hour TNPSC Exam-Hall Cognitive Stamina & Mental Fatigue Tracker'}
                </h3>
                <p className="text-slate-300 leading-relaxed font-medium">
                  {isTamil
                    ? '200 வினாக்கள் கொண்ட TNPSC பொது அறிவு தேர்வு 180 நிமிட மாரத்தான் ஆகும் (ஒரு வினாவிற்கு 54 விநாடிகள்). 3-வது மணி நேரத்தில் ஏற்படும் கடுமையான மூளை சோர்வே எதிர்மறை பிழைகளுக்கும் தேர்ச்சி இழப்பிற்கும் முதன்மைக் காரணியாகிறது.'
                    : 'The 200-question GS exam is a rigorous 180-minute mental marathon (54 seconds per question). Fatigue in the 3rd hour causes candidates to misread negative assertions and botch OMR shading.'}
                </p>
              </div>

              {/* INTERACTIVE STAMINA SIMULATOR SLIDER */}
              <div className="codedex-card p-5 rounded-xl bg-[#0E1424] border-2 border-black space-y-3.5 shadow-[4px_4px_0px_#000]">
                <div className="flex items-center justify-between">
                  <span className="font-headline text-xs font-black text-white uppercase tracking-wider">
                    {isTamil ? 'தேர்வு அரங்க நேரம் (0 முதல் 180 நிமிடங்கள்):' : 'Exam Time Elapsed (0 to 180 minutes):'}
                  </span>
                  <span className="codedex-pill bg-[#8FDCE7] text-black text-xs font-mono font-black">
                    {staminaSliderMinutes} {isTamil ? 'நிமிடங்கள்' : 'Minutes'} ({Math.floor(staminaSliderMinutes / 60)}h {staminaSliderMinutes % 60}m)
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="180"
                  step="5"
                  value={staminaSliderMinutes}
                  onChange={(e) => setStaminaSliderMinutes(Number(e.target.value))}
                  className="w-full h-2.5 bg-[#141B2D] rounded-lg appearance-none cursor-pointer accent-[#FFC759]"
                />

                {/* STAMINA GAUGES */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="codedex-card p-3.5 rounded-xl bg-[#141B2D] border-2 border-black shadow-[3px_3px_0px_#000]">
                    <span className="text-[10px] font-mono text-slate-400 block mb-0.5 uppercase tracking-wider">
                      {isTamil ? 'மூளை விழிப்புணர்வு நிலை' : 'Cognitive Stamina Score'}
                    </span>
                    <span className="text-xl font-black text-[#3BCA6D] font-mono">
                      {staminaMetric.staminaScore} / 100
                    </span>
                  </div>

                  <div className="codedex-card p-3.5 rounded-xl bg-[#141B2D] border-2 border-black shadow-[3px_3px_0px_#000]">
                    <span className="text-[10px] font-mono text-slate-400 block mb-0.5 uppercase tracking-wider">
                      {isTamil ? 'கவனச்சிதறல் அபாய சதவீதம்' : 'Fatigue / Error Risk'}
                    </span>
                    <span className="text-xl font-black text-[#FF5757] font-mono">
                      {staminaMetric.fatigueRiskPct}%
                    </span>
                  </div>

                  <div className="codedex-card p-3.5 rounded-xl bg-[#141B2D] border-2 border-black shadow-[3px_3px_0px_#000]">
                    <span className="text-[10px] font-mono text-slate-400 block mb-0.5 uppercase tracking-wider">
                      {isTamil ? 'வேகக் குறைவு இழப்பு' : 'Processing Speed Drop'}
                    </span>
                    <span className="text-xl font-black text-[#FFC759] font-mono">
                      -{staminaMetric.speedDropPct}%
                    </span>
                  </div>
                </div>

                {/* TACTICAL RECOMMENDATION BOX */}
                <div className="codedex-card p-3.5 rounded-xl bg-[#1C2640] border-2 border-black text-xs space-y-1 shadow-[3px_3px_0px_#000]">
                  <span className="font-headline font-black text-[#FFC759] block uppercase tracking-wider">
                    🎯 {isTamil ? 'தேர்வு அரங்க உத்தி ஆலோசனை:' : 'Tactical Exam-Hall Pacing Advisory:'}
                  </span>
                  <p className="text-slate-200 leading-relaxed text-[11px] font-medium">
                    {isTamil ? staminaMetric.recommendedActionTa : staminaMetric.recommendedActionEn}
                  </p>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* FOOTER (Only shown in Modal mode, hidden in full-page mode) */}
        {!asPage && (
        <div className="flex items-center justify-between px-5 py-3.5 border-t-2 border-black text-xs" style={{ background: 'var(--bg-elevated)' }}>
          <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
            <CheckCircle2 size={16} className="text-[#3BCA6D]" />
            <span className="font-medium text-xs">
              {isTamil
                ? 'தினசரி 10 அட்டை மீள்பார்வை நீண்டகால நினைவாற்றலை 400% அதிகரிக்கிறது.'
                : '10 daily active recall cards boosts retention by over 400% based on cognitive psychology.'}
            </span>
          </div>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              onClose();
            }}
            className="codedex-btn codedex-btn-purple px-5 py-2 text-xs font-headline font-black shadow-[3px_3px_0px_#000]"
          >
            {isTamil ? 'முடிந்தது' : 'Done & Close'}
          </button>
        </div>
        )}

      </div>
    </div>
  );
};
