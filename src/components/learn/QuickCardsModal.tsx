import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { SpacedRepetitionService, SrsRating } from '../../services/spacedRepetitionService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { QuickCard } from '../../types';
import {
  Sparkles,
  BookOpen,
  RotateCw,
  CheckCircle2,
  Calendar,
  Layers,
  ChevronRight,
  X,
} from 'lucide-react';

interface QuickCardsModalProps {
  onClose: () => void;
  topicId?: string;
  initialMode?: 'due' | 'all';
}

export const QuickCardsModal: React.FC<QuickCardsModalProps> = ({
  onClose,
  topicId,
  initialMode = 'due',
}) => {
  const {
    uiLanguage,
    learningLanguage,
    addXp,
    completePlanTask,
  } = useApp();

  const isTamilUI = uiLanguage === 'ta';
  const isTamilLearn = learningLanguage === 'ta';

  // Deck mode: due cards vs all cards in topic/global
  const [deckMode, setDeckMode] = useState<'due' | 'all'>(initialMode);
  const [deckCards, setDeckCards] = useState<QuickCard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [sessionReviewedCount, setSessionReviewedCount] = useState(0);
  const [sessionXpEarned, setSessionXpEarned] = useState(0);

  // Load cards based on filter mode and topic
  const loadCards = useCallback(() => {
    let cards: QuickCard[] = [];
    if (topicId) {
      cards = SpacedRepetitionService.getCardsForTopic(topicId);
    } else if (deckMode === 'due') {
      cards = SpacedRepetitionService.getDueCards();
      // If no cards are due today, fallback to all cards so user is never blocked
      if (cards.length === 0) {
        cards = SpacedRepetitionService.getAllCards();
      }
    } else {
      cards = SpacedRepetitionService.getAllCards();
    }
    setDeckCards(cards);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [topicId, deckMode]);

  useEffect(() => {
    loadCards();
  }, [loadCards]);

  const deckStats = useMemo(() => {
    return SpacedRepetitionService.getDeckStats();
  }, [sessionReviewedCount]);

  const currentCard: QuickCard | undefined = deckCards[currentIndex];

  // Calculate upcoming intervals preview for current card
  const intervalPreviews = useMemo(() => {
    if (!currentCard) return { again: '1d', hard: '2d', good: '4d', easy: '7d' };
    const r1 = SpacedRepetitionService.calculateSm2Review(currentCard, 1);
    const r2 = SpacedRepetitionService.calculateSm2Review(currentCard, 2);
    const r3 = SpacedRepetitionService.calculateSm2Review(currentCard, 3);
    const r4 = SpacedRepetitionService.calculateSm2Review(currentCard, 4);
    return {
      again: `${r1.intervalDays}d`,
      hard: `${r2.intervalDays}d`,
      good: `${r3.intervalDays}d`,
      easy: `${r4.intervalDays}d`,
    };
  }, [currentCard]);

  // Handle rating submission
  const handleRating = useCallback(
    (rating: SrsRating) => {
      if (!currentCard) return;

      if (rating >= 3) {
        arcadeAudio.play('correct');
      } else {
        arcadeAudio.play('click');
      }

      // Record in SRS service
      const updatedCard = SpacedRepetitionService.recordReview(currentCard.id, rating);

      // Award XP
      const xp = rating === 4 ? 15 : rating === 3 ? 10 : rating === 2 ? 5 : 2;
      addXp(xp);
      setSessionXpEarned((prev) => prev + xp);
      setSessionReviewedCount((prev) => prev + 1);

      // Update local deck card instance
      setDeckCards((prev) =>
        prev.map((c) => (c.id === updatedCard.id ? updatedCard : c))
      );

      // If user reviewed at least 5 cards, check off the daily plan task
      if (sessionReviewedCount + 1 >= 5 && completePlanTask) {
        completePlanTask('task-30m-revision');
      }

      setIsFlipped(false);
      setCurrentIndex((prev) => prev + 1);
    },
    [currentCard, addXp, sessionReviewedCount, completePlanTask]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        arcadeAudio.play('click');
        setIsFlipped((f) => !f);
      } else if (isFlipped) {
        if (e.key === '1') handleRating(1);
        else if (e.key === '2') handleRating(2);
        else if (e.key === '3') handleRating(3);
        else if (e.key === '4') handleRating(4);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFlipped, handleRating, onClose]);

  const isDeckFinished = currentIndex >= deckCards.length || deckCards.length === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="srs-deck-title"
    >
      <div
        className="codedex-card-raised w-full max-w-lg bg-[var(--codedex-surface,#0A0F1D)] border-[3px] border-black rounded-3xl p-5 sm:p-6 shadow-[10px_10px_0px_#000] relative flex flex-col justify-between min-h-[580px] max-h-[92vh] overflow-y-auto"
      >
        {/* Top Header: Title, Leitner Box info, Close */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#FFC759] border-2 border-black flex items-center justify-center text-black font-black shadow-[3px_3px_0px_#000]">
                <Sparkles size={20} />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-[#FFC759] block">
                  {isTamilUI ? 'இடைவெளி நினைவூட்டல் (SM-2 SRS)' : 'SPACED REPETITION (SM-2 SRS)'}
                </span>
                <h2 id="srs-deck-title" className="text-sm font-headline font-black text-white">
                  {currentCard?.category || 'General Studies'} • {currentCard?.concept || 'High-Yield Memory Card'}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-black px-2.5 py-1 rounded-full bg-[#1C1A27] border-2 border-black text-[#FFC759] shadow-[2px_2px_0px_#000]">
                {isDeckFinished ? deckCards.length : currentIndex + 1} / {deckCards.length}
              </span>
              <button
                onClick={onClose}
                className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl bg-[#1C1A27] border-2 border-black text-gray-400 hover:text-white flex items-center justify-center shadow-[2px_2px_0px_#000] transition-transform active:translate-x-[2px] active:translate-y-[2px] cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Leitner 5-Box Stepper Bar */}
          <div className="codedex-card bg-[#0F172A] border-2 border-black rounded-xl p-2.5 mb-4 shadow-[3px_3px_0px_#000]">
            <div className="flex items-center justify-between text-[10px] text-gray-300 font-bold mb-1.5 px-1">
              <span className="flex items-center gap-1 text-[#FFC759]">
                <Layers size={11} />
                {isTamilUI ? 'லைட்னர் பெட்டி நிலை' : 'Leitner Retention Box'}
              </span>
              <span>
                {isTamilUI ? 'மொத்த அட்டைகள்' : 'Total Deck'}: {deckStats.totalCards} | {isTamilUI ? 'இன்று மறுஆய்வு' : 'Due Today'}: {deckStats.dueTodayCount}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((boxNum) => {
                const isCurrentBox = currentCard?.leitnerBox === boxNum;
                const boxLabels = ['1d', '3d', '7d', '14d', '30d'];
                return (
                  <div
                    key={boxNum}
                    className={`py-1 px-1 rounded-lg text-center transition-all ${
                      isCurrentBox
                        ? 'bg-[#FFC759] text-black font-black border-2 border-black shadow-[2px_2px_0px_#000]'
                        : 'bg-[#070B14] border border-[#201E2E] text-gray-400'
                    }`}
                  >
                    <div className="text-[10px] font-black">Box {boxNum}</div>
                    <div className="text-[9px] opacity-90">{boxLabels[boxNum - 1]}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Deck Completed View */}
        {isDeckFinished ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-6 animate-fadeIn">
            <div className="w-16 h-16 rounded-2xl bg-[#FFC759] border-[3px] border-black text-black flex items-center justify-center text-3xl font-black mb-4 shadow-[5px_5px_0px_#000]">
              <CheckCircle2 size={36} />
            </div>

            <h3 className="text-xl font-headline font-black text-white mb-2">
              {isTamilUI ? 'இன்றைய மறுஆய்வு நிறைவுற்றது!' : 'Active Recall Session Complete!'}
            </h3>

            <p className="text-xs text-gray-300 max-w-sm mb-6 leading-relaxed font-medium">
              {isTamilUI
                ? `நீங்கள் ${sessionReviewedCount} அட்டைகளை வெற்றிகரமாக மறுஆய்வு செய்துள்ளீர்கள். உங்கள் நினைவாற்றல் தக்கவைப்பு விகிதம் ${deckStats.retentionRatePercent}%. அடுத்த மறுஆய்வு அட்டவணைப்படுத்தப்பட்டுள்ளது.`
                : `You reviewed ${sessionReviewedCount} high-yield cards. Your active retention rate is ${deckStats.retentionRatePercent}%. Repetition intervals have been updated automatically.`}
            </p>

            <div className="grid grid-cols-3 gap-3 w-full max-w-sm mb-6">
              <div className="p-3 rounded-xl bg-[#0F172A] border-2 border-black text-center shadow-[3px_3px_0px_#000]">
                <div className="text-lg font-black text-[#FFC759]">
                  +{sessionXpEarned}
                </div>
                <div className="text-[10px] text-gray-400 font-bold">XP Earned</div>
              </div>
              <div className="p-3 rounded-xl bg-[#0F172A] border-2 border-black text-center shadow-[3px_3px_0px_#000]">
                <div className="text-lg font-black text-[#10B981]">
                  {deckStats.masteredCount}
                </div>
                <div className="text-[10px] text-gray-400 font-bold">{isTamilUI ? 'நிலைத்தவை' : 'Mastered'}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#0F172A] border-2 border-black text-center shadow-[3px_3px_0px_#000]">
                <div className="text-lg font-black text-[#38BDF8]">
                  {deckStats.retentionRatePercent}%
                </div>
                <div className="text-[10px] text-gray-400 font-bold">{isTamilUI ? 'தக்கவைப்பு' : 'Retention'}</div>
              </div>
            </div>

            <div className="flex gap-3 w-full max-w-sm">
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  setDeckMode((prev) => (prev === 'due' ? 'all' : 'due'));
                  loadCards();
                }}
                className="codedex-btn codedex-btn-dark flex-1 py-3 rounded-xl border-2 border-black text-gray-200 hover:text-white font-black text-xs shadow-[3px_3px_0px_#000] cursor-pointer"
              >
                {deckMode === 'due' ? (isTamilUI ? 'அனைத்து அட்டைகள்' : 'Study All Cards') : (isTamilUI ? 'மறுஆய்வு செய்' : 'Study Due')}
              </button>
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-gold flex-1 py-3 rounded-xl border-2 border-black text-black font-black text-xs shadow-[3px_3px_0px_#000] cursor-pointer"
              >
                {isTamilUI ? 'முடிக்கவும்' : 'Close Session'}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Interactive 3D Tactile Flip Card Workspace */}
            <div style={{ perspective: '1200px' }} className="flex-1 my-2 flex flex-col">
              <div
                onClick={() => {
                  arcadeAudio.play('click');
                  setIsFlipped(!isFlipped);
                }}
                className="flex-1 cursor-pointer select-none rounded-2xl bg-[#131B2E] border-[3px] border-black p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden group min-h-[260px] shadow-[8px_8px_0px_#000] transition-all hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px]"
                style={{
                  transformStyle: 'preserve-3d',
                  background: isFlipped
                    ? 'linear-gradient(145deg, #06281E 0%, #0F172A 100%)'
                    : 'linear-gradient(145deg, #161D31 0%, #0A0F1D 100%)',
                }}
              >
                {/* Card Meta Top: Question vs Answer indicator + PYQ tag */}
                <div className="flex justify-between items-center text-[10px] uppercase tracking-wider text-gray-300">
                  <span className="flex items-center gap-2 font-black">
                    <span className={`w-2.5 h-2.5 rounded-full border border-black shadow-[1px_1px_0px_#000] ${isFlipped ? 'bg-[#10B981]' : 'bg-[#FFC759]'}`} />
                    {isFlipped
                      ? isTamilUI
                        ? 'விடை & விளக்கம் (ANSWER)'
                        : 'OFFICIAL EXPLANATION (ANSWER)'
                      : isTamilUI
                      ? 'வினா / கருத்து (QUESTION)'
                      : 'CONCEPT / QUESTION'}
                  </span>
                  {currentCard.pyqReference && (
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-[#FFC759] text-black border border-black shadow-[2px_2px_0px_#000]">
                      {currentCard.pyqReference}
                    </span>
                  )}
                </div>

                {/* Central Question / Answer text with bilingual fidelity */}
                <div className="my-auto py-4 text-center">
                  <p
                    className={`text-sm sm:text-base font-black text-white leading-relaxed ${
                      isTamilLearn || isTamilUI ? 'font-tamil text-base sm:text-lg leading-[1.8]' : ''
                    }`}
                  >
                    {isFlipped
                      ? isTamilLearn || isTamilUI
                        ? currentCard.backTa
                        : currentCard.backEn
                      : isTamilLearn || isTamilUI
                      ? currentCard.frontTa
                      : currentCard.frontEn}
                  </p>

                  {/* Sub-text English translation if in Tamil mode, or Tamil if in English mode */}
                  <p className="text-xs text-gray-300 mt-3 italic leading-normal font-medium">
                    {isFlipped
                      ? isTamilLearn || isTamilUI
                        ? currentCard.backEn
                        : currentCard.backTa
                      : isTamilLearn || isTamilUI
                      ? currentCard.frontEn
                      : currentCard.frontTa}
                  </p>

                  {/* Samacheer Kalvi Citation Box on the back of card */}
                  {isFlipped && currentCard.samacheerCitation && (
                    <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#070B14] border-2 border-black text-[11px] font-bold text-[#FFC759] shadow-[3px_3px_0px_#000]">
                      <BookOpen size={13} />
                      <span>
                        {isTamilUI ? 'தமிழ்நாடு அரசுப் பாடநூல்' : 'TNSCERT'}: Std {currentCard.samacheerCitation.standard} {currentCard.samacheerCitation.subject} (Unit {currentCard.samacheerCitation.unitNumber}, pp. {currentCard.samacheerCitation.pageRange})
                      </span>
                    </div>
                  )}
                </div>

                {/* Bottom Flip Prompt & Keyboard Hint */}
                <div className="flex items-center justify-between text-[11px] text-gray-300 pt-2 border-t-2 border-black/40">
                  <span className="flex items-center gap-1 text-[#FFC759] font-bold group-hover:underline">
                    <RotateCw size={12} />
                    {isFlipped
                      ? isTamilUI
                        ? 'வினாவைக் காண தட்டவும்'
                        : 'Tap or press Space to see question'
                      : isTamilUI
                      ? 'விடையைக் காண தட்டவும்'
                      : 'Tap or press Space to reveal answer'}
                  </span>
                  <span className="hidden sm:inline font-mono text-[10px] text-gray-400 font-bold">
                    [Space / Enter to flip]
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom 4-Grade SuperMemo SM-2 Rating Triggers */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-2 px-1">
                <span className="text-[10px] text-gray-300 uppercase tracking-wider font-black">
                  {isTamilUI ? 'நினைவுகூர்தல் மதிப்பீடு (SM-2 தரவரிசை)' : 'ACTIVE RECALL RATING (SM-2)'}
                </span>
                <span className="hidden sm:inline text-[10px] text-gray-400 font-mono font-bold">
                  [Keys 1 - 4]
                </span>
              </div>

              {isFlipped ? (
                <div className="grid grid-cols-4 gap-2">
                  {/* Rating 1: Again */}
                  <button
                    onClick={() => handleRating(1)}
                    className="codedex-btn flex flex-col items-center justify-center py-2.5 px-1.5 rounded-xl bg-[#4C0519] border-2 border-black text-rose-200 font-black shadow-[3px_3px_0px_#000] hover:bg-[#881337] transition-all min-h-[48px] cursor-pointer"
                  >
                    <span className="text-[10px] font-mono text-rose-300 mb-0.5">
                      1 • {intervalPreviews.again}
                    </span>
                    <span className="text-xs">
                      {isTamilUI ? 'மறந்தது' : 'Again'}
                    </span>
                  </button>

                  {/* Rating 2: Hard */}
                  <button
                    onClick={() => handleRating(2)}
                    className="codedex-btn flex flex-col items-center justify-center py-2.5 px-1.5 rounded-xl bg-[#451A03] border-2 border-black text-amber-200 font-black shadow-[3px_3px_0px_#000] hover:bg-[#78350F] transition-all min-h-[48px] cursor-pointer"
                  >
                    <span className="text-[10px] font-mono text-amber-300 mb-0.5">
                      2 • {intervalPreviews.hard}
                    </span>
                    <span className="text-xs">
                      {isTamilUI ? 'கடினம்' : 'Hard'}
                    </span>
                  </button>

                  {/* Rating 3: Good */}
                  <button
                    onClick={() => handleRating(3)}
                    className="codedex-btn flex flex-col items-center justify-center py-2.5 px-1.5 rounded-xl bg-[#082F49] border-2 border-black text-sky-200 font-black shadow-[3px_3px_0px_#000] hover:bg-[#075985] transition-all min-h-[48px] cursor-pointer"
                  >
                    <span className="text-[10px] font-mono text-sky-300 mb-0.5">
                      3 • {intervalPreviews.good}
                    </span>
                    <span className="text-xs">
                      {isTamilUI ? 'நன்று' : 'Good'}
                    </span>
                  </button>

                  {/* Rating 4: Easy */}
                  <button
                    onClick={() => handleRating(4)}
                    className="codedex-btn flex flex-col items-center justify-center py-2.5 px-1.5 rounded-xl bg-[#022C22] border-2 border-black text-emerald-200 font-black shadow-[3px_3px_0px_#000] hover:bg-[#065F46] transition-all min-h-[48px] cursor-pointer"
                  >
                    <span className="text-[10px] font-mono text-emerald-300 mb-0.5">
                      4 • {intervalPreviews.easy}
                    </span>
                    <span className="text-xs">
                      {isTamilUI ? 'எளிது' : 'Easy (+15 XP)'}
                    </span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    setIsFlipped(true);
                  }}
                  className="codedex-btn codedex-btn-gold w-full py-3 rounded-xl border-2 border-black text-black font-black text-xs shadow-[4px_4px_0px_#000] flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
                >
                  <RotateCw size={14} />
                  <span>{isTamilUI ? 'விடையைக் காண்க (ஸ்பேஸ் அல்லது கிளிக்)' : 'Reveal Answer to Rate (Space or Tap)'}</span>
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
