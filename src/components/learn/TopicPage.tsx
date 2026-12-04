import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import {
  SUBJECT_DETAILS_MAP,
  VERIFIED_PYQ_LIST,
  getLessonForTopic,
} from '../../data/learningData';
import { SMART_LIBRARY_BOOKS } from '../../data/smartLibraryData';
import { bookmarkService } from '../../services/bookmarkService';
import { journeyService } from '../../services/journeyService';
import { revisionService } from '../../services/revisionService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { QuickCardsModal } from './QuickCardsModal';
import { MistakesModal } from './MistakesModal';
import { PrintableRevisionSheet } from '../study/PrintableRevisionSheet';
import { ExitRecallGateModal } from './ExitRecallGateModal';
import {
  ArrowLeft,
  Play,
  BookOpen,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Zap,
  Bookmark,
  FileQuestion,
  Layers,
  ChevronRight,
  GraduationCap,
  RotateCcw,
  Check,
  X,
  Target,
  Clock,
  Compass,
} from 'lucide-react';

export const TopicPage: React.FC = () => {
  const {
    uiLanguage,
    activeSubjectId,
    activeTopicId,
    setScreen,
    goBack,
    navigateToTopic,
    startLearningSession,
    startPracticeSession,
    completedTopicsList = [],
    mistakes = [],
    setIsStudyCirclesOpen,
    openAiTeacher,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'learn' | 'chapters' | 'practice' | 'memory' | 'ai-tutor'>('learn');
  const [showCards, setShowCards] = useState(false);
  const [showMistakes, setShowMistakes] = useState(false);
  const [showPrintableSheet, setShowPrintableSheet] = useState(false);

  // Interactive Quick Check & Active Recall local state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [showRecallAnswer, setShowRecallAnswer] = useState<boolean>(false);
  const [isExitGateOpen, setIsExitGateOpen] = useState<boolean>(false);
  const [hasPassedExitGate, setHasPassedExitGate] = useState<boolean>(false);

  const isTamilUI = uiLanguage === 'ta';
  const subject =
    SUBJECT_DETAILS_MAP[activeSubjectId] ||
    SUBJECT_DETAILS_MAP['indian-polity'] ||
    Object.values(SUBJECT_DETAILS_MAP)[0];

  // Find active topic across all subject units
  let topic = subject.units
    .flatMap((u) => u.topics)
    .find(
      (t) =>
        t.id === activeTopicId ||
        t.unitId === activeTopicId ||
        (activeTopicId && activeTopicId.includes(t.id))
    );

  if (!topic) {
    topic =
      subject.units[0]?.topics[0] ||
      SUBJECT_DETAILS_MAP['indian-polity'].units[1].topics[0];
  }

  // Find the parent unit for chapter context
  const activeUnit =
    subject.units.find((u) => u.topics.some((t) => t.id === topic!.id)) ||
    subject.units[0];

  // Find matching physical book from Smart Library
  const matchingBook = SMART_LIBRARY_BOOKS.find(
    (b) =>
      b.id === activeTopicId ||
      b.unitId === topic.unitId ||
      b.unitId === topic.id ||
      b.titleEn.toLowerCase().includes(topic.titleEn.toLowerCase().slice(0, 10))
  );

  // Retrieve rich authentic lesson chunk for this topic
  const lesson = getLessonForTopic(topic.id, topic);
  const isCompleted = completedTopicsList.includes(topic.id);
  const relevantMistakes = mistakes.filter((m) => m.topicId === topic.id);

  // Quick check question validation
  const quickQ = lesson.quickCheck;
  const isAnswerCorrect = selectedOption === quickQ.correctIndex;

  const handleOptionSelect = (idx: number) => {
    setSelectedOption(idx);
    setHasSubmitted(true);
    if (idx === quickQ.correctIndex) {
      arcadeAudio.play('correct');
      const unitId = matchingBook?.unitId || topic.unitId || 'unit_5';
      journeyService.recordLearningEvent({
        type: 'TRAP_REDEEMED',
        subjectId: subject.id,
        unitId,
        topicId: topic.id,
        metadata: { question: quickQ.questionEn, score: 1 },
      });
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  const handleResetQuickCheck = () => {
    arcadeAudio.play('click');
    setSelectedOption(null);
    setHasSubmitted(false);
  };

  // Stage 2: Return to Shelf with Structured Bookmark & Learning Event Persistence (Sections 8, 9, 10)
  const executeImmediateReturn = React.useCallback(() => {
    arcadeAudio.play('click');
    const unitId = matchingBook?.unitId || topic.unitId || 'unit_5';
    const bookId = matchingBook?.id || unitId;

    // 1. Structured Bookmark Persistence (Section 8)
    bookmarkService.saveBookmark(bookId, {
      examId: 'tnpsc_group2',
      unitId,
      themeId: subject.id,
      topicId: topic.id,
      conceptId: quickQ.concept || lesson.titleEn,
      activeSectionTitle: isTamilUI ? topic.titleTa : topic.titleEn,
      journeyStage: isCompleted ? 'MASTER' : 'LEARN',
    });

    // 2. Learning Event Persistence (Section 10)
    journeyService.recordLearningEvent({
      type: 'STUDY_SESSION_COMPLETED',
      subjectId: subject.id,
      unitId,
      topicId: topic.id,
      metadata: {
        from: 'topic-page',
        completedAt: Date.now(),
      },
    });

    // 3. Update URL search params to preserve focused book and mark return transition
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (matchingBook) {
        url.searchParams.set('book', matchingBook.id);
      }
      url.searchParams.set('returned', '1');
      window.history.replaceState({}, '', url.toString());
    }

    setScreen('smart-library');
  }, [matchingBook, topic, subject, lesson, quickQ, isCompleted, isTamilUI, setScreen]);

  // Stage 2: Return to Shelf with Active Recall Exit Gate Verification
  const handleReturnToLibrary = React.useCallback(() => {
    // If user has not answered the quick check and hasn't passed the exit gate, prompt Active Recall Gate!
    if (!hasPassedExitGate && !hasSubmitted) {
      arcadeAudio.play('pop');
      setIsExitGateOpen(true);
      return;
    }
    executeImmediateReturn();
  }, [hasPassedExitGate, hasSubmitted, executeImmediateReturn]);

  const handleRevealRecall = React.useCallback(() => {
    arcadeAudio.play('pop');
    setShowRecallAnswer(true);
    const unitId = matchingBook?.unitId || topic.unitId || 'unit_5';
    revisionService.recordReview(topic.id, unitId, 'PASSED');
    journeyService.recordLearningEvent({
      type: 'REVIEW_COMPLETED',
      subjectId: subject.id,
      unitId,
      topicId: topic.id,
      metadata: { method: 'active-recall', passed: true },
    });
  }, [matchingBook, topic, subject]);

  return (
    <div className="topic-page-container min-h-screen bg-[var(--color-bg-base)] text-gray-100 pb-32 pt-3 px-3 sm:px-6 max-w-4xl mx-auto page-enter-motion matiks-grid-bg relative">
      {/* Section 9: Persistent Editorial Provenance Header */}
      <aside aria-label="Book Provenance" className="topic-provenance-header physical-book-provenance-card practice-3d-card mb-4 p-3.5 sm:p-4 rounded-2xl bg-[#0E1424] border-[2.5px] border-black shadow-[5px_5px_0px_#000] relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 text-xs">
            {/* Volume */}
            <div>
              <span className="text-[10px] uppercase font-headline font-black tracking-wider text-[var(--accent-gold,#d6a84f)] block">
                {isTamilUI ? 'தொகுதி / நூல்' : 'Volume'}
              </span>
              <span className="font-semibold text-white truncate block">
                {matchingBook ? (isTamilUI && matchingBook.titleTa ? matchingBook.titleTa : matchingBook.titleEn) : (isTamilUI ? activeUnit.titleTa : activeUnit.titleEn)}
              </span>
            </div>

            {/* Chapter */}
            <div className="pt-2 sm:pt-0 sm:pl-4">
              <span className="text-[10px] uppercase font-headline font-black tracking-wider text-[var(--accent-gold,#d6a84f)] block">
                {isTamilUI ? 'அத்தியாயம்' : 'Chapter'}
              </span>
              <span className="font-semibold text-gray-200 truncate block">
                {isTamilUI ? topic.titleTa : topic.titleEn}
              </span>
            </div>

            {/* Position */}
            <div className="pt-2 sm:pt-0 sm:pl-4">
              <span className="text-[10px] uppercase font-headline font-black tracking-wider text-[var(--accent-gold,#d6a84f)] block">
                {isTamilUI ? 'தற்போதைய பகுதி' : 'Position'}
              </span>
              <span className="font-semibold text-gray-300 truncate block">
                {quickQ.concept || lesson.titleEn || (isTamilUI ? 'முக்கிய கருத்துகள்' : 'Core Concept')}
              </span>
            </div>
          </div>

          {/* Action: ← RETURN TO LIBRARY */}
          <button
            onClick={handleReturnToLibrary}
            className="return-to-library-shelf-link self-start sm:self-center flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-xl bg-[#181624] hover:bg-[#221F33] text-xs font-headline font-bold text-[var(--accent-gold,#d6a84f)] border border-[var(--accent-gold,#d6a84f)]/40 hover:border-[var(--accent-gold,#d6a84f)] practice-action-btn-3d shadow-md transition-all flex-shrink-0 cursor-pointer"
            aria-label="Return to Library Shelf"
          >
            <ArrowLeft size={14} />
            <span>{isTamilUI ? 'நூலக அலமாரிக்குத் திரும்பு' : 'RETURN TO LIBRARY'}</span>
          </button>
        </div>
      </aside>

      {/* Sub-header with Syllabus and Active Peers */}
      <header className="flex items-center justify-between gap-2 mb-3 pt-1 flex-wrap">
        <div className="flex items-center gap-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
          <span className="text-[var(--accent-gold,#d6a84f)] font-headline">
            {isTamilUI ? subject.nameTa : subject.nameEn}
          </span>
          <ChevronRight size={12} className="text-gray-600" />
          <span className="truncate max-w-[220px] text-gray-300">
            {isTamilUI ? activeUnit.titleTa : activeUnit.titleEn}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Ambient Co-Learning Pill */}
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setIsStudyCirclesOpen(true);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-full bg-[#1A261D] border border-[#4EBA73]/30 text-[#4EBA73] text-xs font-bold hover:bg-[#223526] transition-colors cursor-pointer"
            title="14 aspirants preparing Indian Polity right now"
            aria-label="View Study Circles and active peers"
          >
            <span className="w-2 h-2 rounded-full bg-[#4EBA73] animate-pulse" />
            <span>{isTamilUI ? '14 பேர் பயில்கின்றனர்' : '14 peers active'}</span>
          </button>

          <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-[var(--accent-gold,#d6a84f)]/15 text-[var(--accent-gold,#d6a84f)] border border-[var(--accent-gold,#d6a84f)]/30 font-headline">
            {subject.code || 'SYLLABUS'}
          </span>
          <Badge variant={isCompleted ? 'neutral' : 'gold'}>
            {isCompleted
              ? isTamilUI ? 'முடித்தவை' : 'Mastered'
              : `Level ${topic.levelNumber}`}
          </Badge>
        </div>
      </header>

      {/* 2. "WHAT SHOULD I LEARN NOW?" — Command Center Recommendation */}
      <section className="mb-6">
        <div className="command-hero-card practice-3d-card rounded-2xl bg-gradient-to-br from-[#1A1826] via-[#14131F] to-[#0E0D14] border border-[#352F4A] p-5 sm:p-6 shadow-2xl relative overflow-hidden">
          {/* Subtle Ambient Light Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent-gold,#d6a84f)]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center justify-between gap-2 mb-2 relative z-10">
            <span className="text-[10px] sm:text-[11px] font-headline font-black uppercase tracking-widest text-[var(--accent-gold,#d6a84f)] flex items-center gap-1.5">
              <Sparkles size={13} />
              {isTamilUI ? 'இப்போது நீங்கள் என்ன கற்க வேண்டும்?' : 'WHAT SHOULD I LEARN NOW?'}
            </span>
            <span className="text-xs text-gray-400 flex items-center gap-1">
              <Clock size={13} />
              <span>{topic.estimatedMinutes || 25} {isTamilUI ? 'நிமிடங்கள்' : 'mins'}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-headline font-black tracking-tight text-white mt-1 leading-snug relative z-10">
            {isTamilUI ? topic.titleTa : topic.titleEn}
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed relative z-10">
            {isTamilUI ? lesson.contextTa : lesson.contextEn}
          </p>

          {/* Genuine Progress Indicator */}
          <div className="my-4 p-3 rounded-xl bg-[#0F0E14] border border-[#22202E] relative z-10">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-gray-400 font-semibold">
                {isTamilUI ? 'பாட முன்னேற்றம்' : 'Curriculum Mastery'}
              </span>
              <span className="font-extrabold text-[var(--accent-gold,#d6a84f)] font-headline">
                {isCompleted ? '100%' : `${topic.progressPct}%`}
              </span>
            </div>
            <ProgressBar progress={isCompleted ? 100 : topic.progressPct} variant="gold" height={6} />
          </div>

          {/* Dominant Primary Action CTA */}
          <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 relative z-10">
            <Button
              variant="primary"
              size="lg"
              className="start-learning-btn flex-1 justify-center font-headline font-black tracking-wide shadow-xl text-base py-3.5 min-h-[48px] btn-3d-gold practice-action-btn-3d bg-[var(--accent-gold,#d6a84f)] hover:bg-[#e0b45d] text-black cursor-pointer"
              onClick={() => {
                arcadeAudio.play('buttonPress');
                startLearningSession(topic.id);
              }}
            >
              <Play size={18} className="mr-2 fill-current" />
              <span>
                {isCompleted
                  ? isTamilUI
                    ? 'மீண்டும் கற்கவும் (Re-Learn)'
                    : 'Re-Visit Lesson'
                  : isTamilUI
                  ? 'கற்றலைத் தொடங்கு (Start Lesson)'
                  : 'CONTINUE LEARNING'}
              </span>
            </Button>

            <button
              onClick={() => {
                arcadeAudio.play('click');
                if (startPracticeSession) {
                  startPracticeSession({
                    mode: 'TOPIC',
                    titleEn: `${topic.titleEn} Drill`,
                    titleTa: `${topic.titleTa} பயிற்சி`,
                    questionCount: 5,
                    topicId: topic.id,
                  });
                } else {
                  setScreen('practice');
                }
              }}
              className="px-4 py-3.5 rounded-xl bg-[#1D1B28] hover:bg-[#272436] border border-[#353147] text-xs font-headline font-bold text-gray-200 hover:text-white practice-action-btn-3d transition-all min-h-[48px] flex items-center justify-center gap-2 cursor-pointer"
              aria-label="Practice Topic Drill"
            >
              <Target size={16} className="text-amber-400" />
              <span>{isTamilUI ? 'பயிற்சித் தேர்வு' : 'Quick Drill'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Knowledge World Navigation Modules */}
      <nav className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 scrollbar-none" aria-label="Knowledge World Tabs">
        <button
          onClick={() => {
            arcadeAudio.play('pop');
            setActiveTab('learn');
          }}
          className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-headline font-bold whitespace-nowrap min-h-[44px] transition-all cursor-pointer ${
            activeTab === 'learn'
              ? 'bg-[var(--accent-gold,#d6a84f)] text-black shadow-lg border border-[var(--accent-gold,#d6a84f)] practice-action-btn-3d'
              : 'bg-[#14141C] text-gray-400 hover:text-white border border-[#252536]'
          }`}
        >
          <BookOpen size={15} />
          <span>{isTamilUI ? 'பாட விளக்கம்' : 'Core Concept'}</span>
        </button>

        <button
          onClick={() => {
            arcadeAudio.play('pop');
            setActiveTab('chapters');
          }}
          className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-headline font-bold whitespace-nowrap min-h-[44px] transition-all cursor-pointer ${
            activeTab === 'chapters'
              ? 'bg-[var(--accent-gold,#d6a84f)] text-black shadow-lg border border-[var(--accent-gold,#d6a84f)] practice-action-btn-3d'
              : 'bg-[#14141C] text-gray-400 hover:text-white border border-[#252536]'
          }`}
        >
          <Layers size={15} />
          <span>{isTamilUI ? 'அத்தியாயங்கள்' : 'Chapters & Units'}</span>
        </button>

        <button
          onClick={() => {
            arcadeAudio.play('pop');
            setActiveTab('practice');
          }}
          className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-headline font-bold whitespace-nowrap min-h-[44px] transition-all cursor-pointer ${
            activeTab === 'practice'
              ? 'bg-[var(--accent-gold,#d6a84f)] text-black shadow-lg border border-[var(--accent-gold,#d6a84f)] practice-action-btn-3d'
              : 'bg-[#14141C] text-gray-400 hover:text-white border border-[#252536]'
          }`}
        >
          <FileQuestion size={15} />
          <span>{isTamilUI ? 'முந்தைய வினாக்கள் (PYQ)' : 'PYQ Bank'}</span>
        </button>

        <button
          onClick={() => {
            arcadeAudio.play('pop');
            setActiveTab('memory');
          }}
          className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-headline font-bold whitespace-nowrap min-h-[44px] transition-all cursor-pointer ${
            activeTab === 'memory'
              ? 'bg-[var(--accent-gold,#d6a84f)] text-black shadow-lg border border-[var(--accent-gold,#d6a84f)] practice-action-btn-3d'
              : 'bg-[#14141C] text-gray-400 hover:text-white border border-[#252536]'
          }`}
        >
          <Zap size={15} />
          <span>{isTamilUI ? 'நினைவுக் குறிப்புகள்' : 'Memory & Traps'}</span>
        </button>

        <button
          onClick={() => {
            arcadeAudio.play('pop');
            setActiveTab('ai-tutor');
          }}
          className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-headline font-bold whitespace-nowrap min-h-[44px] transition-all cursor-pointer ${
            activeTab === 'ai-tutor'
              ? 'bg-[var(--accent-gold,#d6a84f)] text-black shadow-lg border border-[var(--accent-gold,#d6a84f)] practice-action-btn-3d'
              : 'bg-[#14141C] text-gray-400 hover:text-white border border-[#252536]'
          }`}
        >
          <Sparkles size={15} />
          <span>{isTamilUI ? 'AI ஆசிரியர்' : 'AI Tutor'}</span>
        </button>
      </nav>

      {/* 4. TAB 1: 5-STAGE PROGRESSIVE DISCLOSURE TEACHING EXPERIENCE */}
      {activeTab === 'learn' && (
        <div className="space-y-6">
          {/* ========================================================
              STAGE 1: UNDERSTAND — EXAM RELEVANCE & CONCEPT FOUNDATION
              ======================================================== */}
          <div className="stage-banner flex items-center gap-2 text-[11px] font-headline font-black uppercase tracking-wider text-[var(--accent-gold,#d6a84f)]">
            <span className="px-2 py-0.5 rounded bg-[var(--accent-gold,#d6a84f)]/15 border border-[var(--accent-gold,#d6a84f)]/30">
              {isTamilUI ? 'நிலை 1: புரிந்துகொள்' : 'STAGE 1: UNDERSTAND'}
            </span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-400">{isTamilUI ? 'பாடக் கருத்து & தேர்வுப் பொருத்தம்' : 'Core Concept & Exam Relevance'}</span>
          </div>

          {/* TEACHING MODULE 1: WHY THIS MATTERS FOR THE EXAM */}
          <section className="practice-3d-card p-4 sm:p-5 rounded-2xl bg-[#14131C] border border-[#292638] shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-base">🎯</span>
              <span className="text-xs uppercase tracking-wider font-headline font-extrabold text-[var(--accent-gold,#d6a84f)]">
                {isTamilUI ? 'தேர்வுக்கு இது ஏன் முக்கியம்?' : 'WHY THIS MATTERS FOR THE EXAM'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {isTamilUI ? topic.whyItMattersTa : topic.whyItMattersEn}
            </p>
          </section>

          {/* TEACHING MODULE 2: CORE CONCEPT EXPLANATION */}
          <section className="practice-3d-card p-5 sm:p-6 rounded-2xl bg-[#121118] border border-[#242130] shadow-lg">
            <div className="flex items-center justify-between mb-3 border-b border-[#221F2C] pb-2">
              <span className="text-xs uppercase tracking-widest font-headline font-black text-gray-400 flex items-center gap-2">
                <BookOpen size={15} className="text-[var(--accent-gold,#d6a84f)]" />
                {isTamilUI ? 'பாடக் கருத்து விளக்கம்' : 'CONCEPT FOUNDATION'}
              </span>
              <span className="text-[10px] font-bold text-gray-500 uppercase">
                Step 1 of {topic.conceptsCount || 4}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-headline font-black text-white mb-3">
              {isTamilUI ? lesson.titleTa : lesson.titleEn}
            </h3>

            <p className="text-sm text-gray-200 leading-relaxed mb-4">
              {isTamilUI ? lesson.explanationTa : lesson.explanationEn}
            </p>

            {/* Authoritative Facts */}
            {lesson.importantFactsEn && lesson.importantFactsEn.length > 0 && (
              <div className="my-4 p-4 rounded-xl bg-[#0D0C12] border border-[#1F1D2A]">
                <div className="text-[11px] font-headline font-extrabold uppercase tracking-wider text-[var(--accent-gold,#d6a84f)] mb-2.5">
                  {isTamilUI ? 'அரசியலமைப்பு / வரலாற்று முக்கியக் கூறுகள்:' : 'AUTHORITATIVE CORE PROVISIONS:'}
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                  {(isTamilUI ? lesson.importantFactsTa : lesson.importantFactsEn).map((fact, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-[var(--accent-gold,#d6a84f)] font-bold mt-0.5">•</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* ========================================================
              STAGE 2: SEE — VISUAL MEMORY HOOK & SHORTCUT
              ======================================================== */}
          {lesson.memoryHookEn && (
            <>
              <div className="stage-banner flex items-center gap-2 text-[11px] font-headline font-black uppercase tracking-wider text-amber-400 pt-2">
                <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30">
                  {isTamilUI ? 'நிலை 2: காண்க' : 'STAGE 2: SEE'}
                </span>
                <span className="text-gray-500">•</span>
                <span className="text-gray-400">{isTamilUI ? 'நினைவுக் குறிப்பு & காட்சி உத்தி' : 'Mnemonic Hook & Mental Model'}</span>
              </div>

              {/* TEACHING MODULE 3: MEMORY HOOK / MNEMONIC */}
              <section className="practice-3d-card p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#1E1B15] to-[#14131A] border border-[var(--accent-gold,#d6a84f)]/35 shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={16} className="text-[var(--accent-gold,#d6a84f)]" />
                  <span className="text-xs uppercase tracking-wider font-headline font-black text-[var(--accent-gold,#d6a84f)]">
                    {isTamilUI ? 'நினைவுத் தூண்டில் (MEMORY HOOK / SHORTCUT)' : 'MEMORY HOOK / SHORTCUT'}
                  </span>
                </div>
                <div className="my-2 p-3 rounded-xl bg-[#0C0B10] border border-[var(--accent-gold,#d6a84f)]/20 inline-block font-mono font-black text-sm text-[var(--accent-gold,#d6a84f)]">
                  {isTamilUI ? lesson.memoryHookTa.mnemonic : lesson.memoryHookEn.mnemonic}
                </div>
                <p className="text-xs sm:text-sm text-gray-300 mt-1">
                  {isTamilUI ? lesson.memoryHookTa.meaning : lesson.memoryHookEn.meaning}
                </p>
              </section>
            </>
          )}

          {/* ========================================================
              STAGE 3: TRY — INTERACTIVE QUICK CHECK DRILL
              ======================================================== */}
          <div className="stage-banner flex items-center gap-2 text-[11px] font-headline font-black uppercase tracking-wider text-emerald-400 pt-2">
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30">
              {isTamilUI ? 'நிலை 3: முயல்க' : 'STAGE 3: TRY'}
            </span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-400">{isTamilUI ? 'உடனடி கருத்துச் சரிபார்ப்பு' : 'Immediate Concept Validation'}</span>
          </div>

          {/* TEACHING MODULE 6: INTERACTIVE QUICK CHECK */}
          <section className="practice-3d-card p-5 sm:p-6 rounded-2xl bg-[#13121C] border border-[#2D2A3F] shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-headline font-black text-amber-400 flex items-center gap-2">
                <CheckCircle2 size={16} />
                {isTamilUI ? 'உடனடி சோதனைக் கேள்வி (QUICK CHECK)' : 'INTERACTIVE QUICK CHECK'}
              </span>
              <Badge variant="gold" size="sm">
                {quickQ.difficulty}
              </Badge>
            </div>

            <p className="text-sm font-bold text-white mb-4 leading-relaxed">
              {isTamilUI ? quickQ.questionTa : quickQ.questionEn}
            </p>

            {/* Interactive Options */}
            <div className="space-y-2.5">
              {(isTamilUI ? quickQ.optionsTa : quickQ.optionsEn).map((opt, idx) => {
                let btnStyle = 'bg-[#181724] border-[#2A283C] text-gray-200 hover:border-gray-500';
                if (hasSubmitted) {
                  if (idx === quickQ.correctIndex) {
                    btnStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-200 font-bold';
                  } else if (idx === selectedOption) {
                    btnStyle = 'bg-red-950/40 border-red-500 text-red-200';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => !hasSubmitted && handleOptionSelect(idx)}
                    disabled={hasSubmitted}
                    className={`quick-check-option practice-option-btn w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all min-h-[48px] flex items-center justify-between cursor-pointer ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {hasSubmitted && idx === quickQ.correctIndex && (
                      <Check size={16} className="text-emerald-400 ml-2 flex-shrink-0" />
                    )}
                    {hasSubmitted && idx === selectedOption && idx !== quickQ.correctIndex && (
                      <X size={16} className="text-red-400 ml-2 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Answer Feedback */}
            {hasSubmitted && (
              <div className={`mt-4 p-3.5 rounded-xl border text-xs leading-relaxed ${
                isAnswerCorrect
                  ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                  : 'bg-amber-950/30 border-amber-500/40 text-amber-200'
              }`}>
                <div className="font-bold mb-1 flex items-center gap-1.5 font-headline">
                  {isAnswerCorrect ? '✅ ' + (isTamilUI ? 'சரியான விடை!' : 'Correct Answer!') : '💡 ' + (isTamilUI ? 'சரியான விளக்கம்:' : 'Official Explanation:')}
                </div>
                <div>{isTamilUI ? quickQ.explanationTa : quickQ.explanationEn}</div>
                <button
                  onClick={handleResetQuickCheck}
                  className="mt-2.5 text-[11px] font-bold text-gray-400 hover:text-white underline cursor-pointer"
                >
                  {isTamilUI ? 'மீண்டும் முயற்சிக்க' : 'Try Again'}
                </button>
              </div>
            )}
          </section>

          {/* ========================================================
              STAGE 4: RECALL — ACTIVE RECALL CHECKPOINT (PREDICT-BEFORE-REVEAL)
              ======================================================== */}
          <div className="stage-banner flex items-center gap-2 text-[11px] font-headline font-black uppercase tracking-wider text-purple-400 pt-2">
            <span className="px-2 py-0.5 rounded bg-purple-500/15 border border-purple-500/30">
              {isTamilUI ? 'நிலை 4: மீட்டெடு' : 'STAGE 4: RECALL'}
            </span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-400">{isTamilUI ? 'நினைவு மீட்டல் பயிற்சி (Predict Before Reveal)' : 'Active Retrieval Practice (Predict Before Reveal)'}</span>
          </div>

          <section className="practice-3d-card p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#181622] to-[#12111A] border border-[var(--accent-gold,#d6a84f)]/35 shadow-xl">
            <div className="flex items-center justify-between mb-3 border-b border-[#2B273C] pb-2">
              <div className="flex items-center gap-2">
                <span className="text-base">🧠</span>
                <span className="text-xs uppercase tracking-wider font-headline font-black text-[var(--accent-gold,#d6a84f)]">
                  {isTamilUI ? 'நினைவு மீட்டல் சோதனை (PREDICT BEFORE REVEAL)' : 'ACTIVE RECALL CHECKPOINT (Predict Before Reveal)'}
                </span>
              </div>
              <span className="text-[10px] font-bold text-gray-400 px-2.5 py-0.5 rounded bg-[#1C1A28]">
                {isTamilUI ? 'நினைவு மீட்டல்' : 'Retrieval Practice'}
              </span>
            </div>

            <p className="text-xs text-gray-400 mb-2">
              {isTamilUI
                ? 'விடையைப் பார்ப்பதற்கு முன் உங்கள் நினைவிலிருந்து யோசித்துப் பாருங்கள்:'
                : 'Before reading the answer, challenge yourself to retrieve the core takeaway from memory:'}
            </p>

            <div className="p-3.5 rounded-xl bg-[#0D0C13] border border-[#262335] text-sm font-semibold text-white mb-3">
              {isTamilUI
                ? `${topic.titleTa} குறித்த முக்கியக் குறிப்பு அல்லது தேர்வுப் பொறி என்ன?`
                : `What is the single most important rule or examiner trap for "${topic.titleEn}"?`}
            </div>

            {!showRecallAnswer ? (
              <button
                onClick={handleRevealRecall}
                className="active-recall-toggle-btn w-full py-3.5 px-4 rounded-xl bg-[#1C1A2A] hover:bg-[#26243A] text-xs font-headline font-bold text-[var(--accent-gold,#d6a84f)] border border-[var(--accent-gold,#d6a84f)]/40 hover:border-[var(--accent-gold,#d6a84f)] practice-action-btn-3d transition-all min-h-[44px] flex items-center justify-center gap-2 shadow-md cursor-pointer"
                aria-label="Reveal Active Recall Answer"
              >
                <span>🤔</span>
                <span>{isTamilUI ? 'யோசித்துவிட்டேன் — விடையைச் சரிபார்' : "I've Thought About It — Reveal Answer"}</span>
              </button>
            ) : (
              <div className="active-recall-answer-box p-4 rounded-xl bg-[#0E0D14] border border-emerald-500/35 text-xs text-gray-200 animate-fadeIn">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-emerald-400 flex items-center gap-1.5 font-headline">
                    <CheckCircle2 size={14} />
                    {isTamilUI ? 'மீட்டெடுக்கப்பட்ட விடைக்குறிப்பு:' : 'Core Retrieved Provision:'}
                  </span>
                  <button
                    onClick={() => {
                      arcadeAudio.play('click');
                      setShowRecallAnswer(false);
                    }}
                    className="text-[11px] text-gray-400 hover:text-white underline min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
                    aria-label="Hide Answer"
                  >
                    {isTamilUI ? 'மறை' : 'Hide'}
                  </button>
                </div>
                <p className="leading-relaxed">
                  {lesson.memoryHookEn
                    ? (isTamilUI ? `${lesson.memoryHookTa.mnemonic}: ${lesson.memoryHookTa.meaning}` : `${lesson.memoryHookEn.mnemonic}: ${lesson.memoryHookEn.meaning}`)
                    : (isTamilUI ? lesson.contextTa : lesson.contextEn)}
                </p>
              </div>
            )}
          </section>

          {/* ========================================================
              STAGE 5: APPLY — HISTORICAL EXAM PYQ & EXAMINER MISTAKE TRAP
              ======================================================== */}
          <div className="stage-banner flex items-center gap-2 text-[11px] font-headline font-black uppercase tracking-wider text-rose-400 pt-2">
            <span className="px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/30">
              {isTamilUI ? 'நிலை 5: செயல்படுத்து' : 'STAGE 5: APPLY'}
            </span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-400">{isTamilUI ? 'உண்மை வினாக்கள் & தேர்வாணையர் பொறிகள்' : 'Real Past Questions & Pitfalls'}</span>
          </div>

          {/* TEACHING MODULE 5: REAL PYQ CONNECTION */}
          {lesson.examConnection && (
            <section className="practice-3d-card codedex-card p-4 sm:p-5 rounded-2xl bg-[#0E1424] border-[2.5px] border-black shadow-[4px_4px_0px_#000]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-wider font-headline font-extrabold text-[var(--accent-gold,#d6a84f)] flex items-center gap-1.5">
                  <FileQuestion size={15} />
                  {isTamilUI ? 'உண்மைத் தேர்வு வினா இணைப்பு' : 'REAL EXAM PYQ CONNECTION'}
                </span>
                <span className="text-[10px] font-bold text-gray-400 px-2 py-0.5 rounded bg-[#1C1B26]">
                  {lesson.examConnection.examName} ({lesson.examConnection.year})
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white my-2 italic">
                "{isTamilUI ? lesson.examConnection.questionTextTa : lesson.examConnection.questionTextEn}"
              </p>
              <div className="text-[11px] text-gray-400 mt-2 border-t border-[#1F1E2E] pt-2">
                <span className="text-[var(--accent-gold,#d6a84f)] font-bold">
                  {isTamilUI ? 'தேர்வு முறைமை: ' : 'Frequency: '}
                </span>
                {isTamilUI ? lesson.examConnection.relevanceNoteTa : lesson.examConnection.relevanceNoteEn}
              </div>
            </section>
          )}

          {/* TEACHING MODULE 4: MISTAKE TRAP (THE COMMON EXAMINER PITFALL) */}
          {lesson.commonConfusionsEn && lesson.commonConfusionsEn.length > 0 && (
            <section className="practice-3d-card codedex-card p-4 sm:p-5 rounded-2xl bg-[#240F15] border-[2.5px] border-black shadow-[4px_4px_0px_#000]">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={16} className="text-[#FF6B6B]" />
                <span className="text-xs uppercase tracking-wider font-headline font-black text-[#FF6B6B]">
                  {isTamilUI ? 'தேர்வாணையர் வைக்கும் பொறி (MISTAKE TRAP)' : 'EXAMINER MISTAKE TRAP'}
                </span>
              </div>
              <ul className="space-y-2 mt-2">
                {(isTamilUI ? lesson.commonConfusionsTa : lesson.commonConfusionsEn).map((trap, i) => (
                  <li key={i} className="text-xs sm:text-sm text-gray-300 p-2.5 rounded-lg bg-[#140D0F] border border-[#3A1E22]">
                    {trap}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* TEACHING MODULE 7: ASK AI TEACHER FOR THIS TOPIC */}
          <section className="practice-3d-card p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#171420] to-[#121118] border border-[var(--accent-gold,#d6a84f)]/30 flex items-center justify-between gap-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--accent-gold,#d6a84f)]/20 flex items-center justify-center text-[var(--accent-gold,#d6a84f)] flex-shrink-0">
                <Sparkles size={20} />
              </div>
              <div>
                <h4 className="text-sm font-headline font-black text-white">
                  {isTamilUI ? 'AI ஆசிரியரிடம் சந்தேகங்களை கேட்க' : 'Ask Aspire1 AI Teacher'}
                </h4>
                <p className="text-xs text-gray-400 mt-0.5">
                  {isTamilUI
                    ? `${topic.titleTa} குறித்த எந்தக் கேள்விக்கும் உடனடி விளக்கம்`
                    : `Get instant lucid clarity for ${topic.titleEn}`}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                arcadeAudio.play('click');
                if (openAiTeacher) {
                  openAiTeacher({
                    entryPoint: 'TOPIC_PAGE',
                    subjectId: subject?.id,
                    subjectTitle: isTamilUI ? subject?.nameTa : subject?.nameEn,
                    topicId: topic?.id,
                    topicTitle: isTamilUI ? topic?.titleTa : topic?.titleEn,
                    conceptId: topic?.id,
                    conceptTitle: isTamilUI ? topic?.titleTa : topic?.titleEn,
                    language: isTamilUI ? 'ta' : 'en',
                  });
                } else {
                  setScreen('ai-coach');
                }
              }}
              className="px-4 py-2.5 rounded-xl bg-[var(--accent-gold,#d6a84f)] hover:bg-[#e0b45d] text-black font-headline font-extrabold text-xs transition-colors min-h-[44px] whitespace-nowrap flex items-center gap-1.5 btn-3d-gold practice-action-btn-3d cursor-pointer"
            >
              <span>{isTamilUI ? 'கேட்க' : 'Ask AI'}</span>
              <ChevronRight size={14} />
            </button>
          </section>
        </div>
      )}

      {/* 5. TAB 2: CHAPTERS & UNITS EXPLORER */}
      {activeTab === 'chapters' && (
        <div className="space-y-4">
          <div className="text-xs font-headline font-bold uppercase tracking-wider text-gray-400 mb-2">
            {isTamilUI ? 'அதிகாரப்பூர்வ பாட அலகுகள்' : 'OFFICIAL SYLLABUS UNITS & CHAPTERS'}
          </div>

          {subject.units.map((unit) => (
            <div key={unit.id} className="practice-3d-card p-4 sm:p-5 rounded-2xl bg-[#14131C] border border-[#262436]">
              <div className="flex items-center justify-between mb-3 border-b border-[#222030] pb-2">
                <span className="text-xs font-headline font-black uppercase text-[var(--accent-gold,#d6a84f)]">
                  {isTamilUI ? unit.titleTa : unit.titleEn}
                </span>
                <span className="text-[10px] font-bold text-gray-500">
                  {unit.topics.length} {isTamilUI ? 'பாடங்கள்' : 'Topics'}
                </span>
              </div>

              <div className="space-y-2">
                {unit.topics.map((t) => {
                  const isCurrent = t.id === topic.id;
                  const isTCompleted = completedTopicsList.includes(t.id);

                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        arcadeAudio.play('click');
                        if (navigateToTopic) navigateToTopic(subject.id, t.id);
                      }}
                      className={`w-full text-left p-3 rounded-xl border text-xs transition-all min-h-[44px] flex items-center justify-between practice-action-btn-3d cursor-pointer ${
                        isCurrent
                          ? 'bg-[var(--accent-gold,#d6a84f)]/15 border-[var(--accent-gold,#d6a84f)]/60 text-white font-bold'
                          : 'bg-[#0E0D14] border-[#1E1C2A] text-gray-300 hover:border-gray-600'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        {isTCompleted ? (
                          <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0" />
                        ) : (
                          <Bookmark size={15} className="text-gray-500 flex-shrink-0" />
                        )}
                        <span className="truncate">{isTamilUI ? t.titleTa : t.titleEn}</span>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="text-[10px] text-gray-500">
                          {t.pyqCount} PYQ
                        </span>
                        <ChevronRight size={14} className="text-gray-500" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 6. TAB 3: VERIFIED PYQS */}
      {activeTab === 'practice' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-headline font-bold uppercase tracking-wider text-gray-400">
              {isTamilUI ? 'உண்மை முந்தைய வினாக்கள் வங்கி' : 'VERIFIED HISTORICAL PYQS'}
            </span>
            <Badge variant="gold" size="sm">
              {topic.pyqCount} Verified in Bank
            </Badge>
          </div>

          {VERIFIED_PYQ_LIST.map((pyq) => (
            <Card key={pyq.id} className="practice-3d-card p-4 sm:p-5 bg-[#14131C] border border-[#272538]">
              <div className="flex items-center justify-between mb-2">
                <Badge variant={pyq.sourceType === 'OFFICIAL_PYQ' ? 'gold' : 'neutral'} size="sm">
                  {pyq.sourceLabel || 'OFFICIAL PYQ'}
                </Badge>
                <span className="text-[11px] text-gray-400">
                  {pyq.concept}
                </span>
              </div>
              <p className="text-sm font-semibold text-white leading-relaxed mb-3">
                {isTamilUI ? pyq.questionTa : pyq.questionEn}
              </p>
              <div className="bg-[#0D0C12] p-3 rounded-xl border border-[#222030] text-xs text-gray-300">
                <strong className="text-[var(--accent-gold,#d6a84f)]">
                  {isTamilUI ? 'சரியான விடை:' : 'Answer:'}{' '}
                </strong>
                {isTamilUI ? pyq.optionsTa[pyq.correctIndex] : pyq.optionsEn[pyq.correctIndex]}
                <div className="mt-2 text-[11px] text-gray-400 border-t border-[#1C1A28] pt-1.5">
                  {isTamilUI ? pyq.explanationTa : pyq.explanationEn}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* 7. TAB 4: MEMORY & TRAPS SUITE */}
      {activeTab === 'memory' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => {
                arcadeAudio.play('click');
                setShowCards(true);
              }}
              className="practice-3d-card practice-action-btn-3d p-4 rounded-xl bg-[#14131C] border border-[#262436] hover:border-[var(--accent-gold,#d6a84f)]/50 text-left transition-all min-h-[48px] cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg">🗂️</span>
                <Badge variant="gold" size="sm">Active Recall</Badge>
              </div>
              <div className="font-headline font-bold text-sm text-white">
                {isTamilUI ? 'விரைவு நினைவூட்டல் அட்டைகள்' : 'Quick Flashcards'}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {isTamilUI ? 'முக்கிய சரத்துகள் & திருத்தங்கள்' : 'SM-2 active recall memory cards'}
              </p>
            </button>

            <button
              onClick={() => {
                arcadeAudio.play('click');
                setShowMistakes(true);
              }}
              className="practice-3d-card practice-action-btn-3d p-4 rounded-xl bg-[#14131C] border border-[#262436] hover:border-[#B52B32]/50 text-left transition-all min-h-[48px] cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg">🎯</span>
                <Badge variant="crimson" size="sm">{relevantMistakes.length || 1} Logged</Badge>
              </div>
              <div className="font-headline font-bold text-sm text-white">
                {isTamilUI ? 'தவறுகள் ஆய்வுக் குறிப்பேடு' : 'Mistakes Notebook'}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {isTamilUI ? 'தேர்வாணையர் பொறிகளை வெல்ல' : 'Diagnose and fix conceptual gaps'}
              </p>
            </button>

            <button
              onClick={() => {
                arcadeAudio.play('click');
                setShowPrintableSheet(true);
              }}
              className="practice-3d-card practice-action-btn-3d p-4 rounded-xl bg-[#14131C] border border-[#262436] hover:border-blue-500/50 text-left transition-all min-h-[48px] cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg">🖨️</span>
                <Badge variant="gold" size="sm">A4 PDF</Badge>
              </div>
              <div className="font-headline font-bold text-sm text-white">
                {isTamilUI ? '1-பக்க அச்சுத் திருப்புதல் தாள்' : '1-Page Revision Sheet'}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {isTamilUI ? 'மன வரைபடம் & பொறி அட்டவணை' : 'Printable cheat sheet & mind map'}
              </p>
            </button>
          </div>
        </div>
      )}

      {/* 8. TAB 5: AI TUTOR CONVERSATION GATEWAY */}
      {activeTab === 'ai-tutor' && (
        <div className="practice-3d-card p-5 sm:p-6 rounded-2xl bg-[#13121C] border border-[#2C293E] space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[var(--accent-gold,#d6a84f)]/20 flex items-center justify-center text-[var(--accent-gold,#d6a84f)]">
              <Sparkles size={24} />
            </div>
            <div>
              <h3 className="text-base font-headline font-black text-white">
                {isTamilUI ? 'Aspire1 AI ஆசிரியர்' : 'Aspire1 Conceptual AI Tutor'}
              </h3>
              <p className="text-xs text-gray-400">
                {isTamilUI
                  ? 'தேர்வு மையப்படுத்தப்பட்ட நேரடி வழிகாட்டல்'
                  : 'Grounded exclusively in official examination curriculum'}
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            {isTamilUI
              ? `${topic.titleTa} தொடர்பான கேள்விகள், முந்தைய ஆண்டு வினாக்கள் அல்லது குழப்பமான பகுதிகளை AI ஆசிரியரிடம் நேரடியாகக் கேட்டுத் தெளிவுபெறலாம்.`
              : `Ask anything about ${topic.titleEn}. The AI Tutor explains in simple terms, breaks down tricky questions, and provides tailored memory hooks.`}
          </p>

          <Button
            variant="primary"
            size="lg"
            className="btn-3d-gold practice-action-btn-3d w-full justify-center font-headline font-bold text-sm py-3 min-h-[48px] cursor-pointer"
            onClick={() => {
              arcadeAudio.play('click');
              if (openAiTeacher) {
                openAiTeacher({
                  entryPoint: 'TOPIC_PAGE',
                  subjectId: subject?.id,
                  subjectTitle: isTamilUI ? subject?.nameTa : subject?.nameEn,
                  topicId: topic?.id,
                  topicTitle: isTamilUI ? topic?.titleTa : topic?.titleEn,
                  conceptId: topic?.id,
                  conceptTitle: isTamilUI ? topic?.titleTa : topic?.titleEn,
                  language: isTamilUI ? 'ta' : 'en',
                });
              } else {
                setScreen('ai-coach');
              }
            }}
          >
            <Sparkles size={16} className="mr-2" />
            <span>{isTamilUI ? 'AI ஆசிரியருடன் பேசத் தொடங்கு' : 'Start Discussion with AI Tutor'}</span>
          </Button>
        </div>
      )}

      {/* Modals for Quick Cards, Mistakes, and Printable Revision Sheet */}
      {showCards && <QuickCardsModal topicId={topic.id} onClose={() => setShowCards(false)} />}
      {showMistakes && <MistakesModal onClose={() => setShowMistakes(false)} />}
      {showPrintableSheet && (
        <PrintableRevisionSheet
          initialTopicId={topic.id}
          onClose={() => setShowPrintableSheet(false)}
        />
      )}

      {/* R&D Active Recall Exit Gate Modal */}
      <ExitRecallGateModal
        isOpen={isExitGateOpen}
        onClose={() => {
          setIsExitGateOpen(false);
          executeImmediateReturn();
        }}
        onPassed={() => {
          setHasPassedExitGate(true);
          setIsExitGateOpen(false);
          executeImmediateReturn();
        }}
        topicId={topic.id}
        topicTitleEn={topic.titleEn}
        topicTitleTa={topic.titleTa}
        unitId={matchingBook?.unitId || topic.unitId}
        subjectId={subject.id}
      />
    </div>
  );
};
