import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { LessonChunk } from '../../types';
import { AITeachingService } from '../../services/aiTeachingService';
import { AdaptiveIntelligenceService } from '../../services/adaptiveIntelligenceService';
import { journeyService } from '../../services/journeyService';
import { BetaAnalyticsService } from '../../services/betaAnalyticsService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';
import { X } from 'lucide-react';

export const LearningSessionPage: React.FC = () => {
  const {
    uiLanguage,
    learningLanguage,
    setLearningLanguage,
    activeSubjectId,
    activeTopicId,
    setScreen,
    markTopicCompleted,
    recordMistake,
    addXp,
    openAiTeacher,
  } = useApp();

  const isTamilUI = uiLanguage === 'ta';
  const isTamilLearn = learningLanguage === 'ta';

  const [loading, setLoading] = useState<boolean>(true);
  const [lesson, setLesson] = useState<LessonChunk | null>(null);

  // Lesson Progression: Steps 1 through 7, then 8 = Session Complete
  // 1: Quick Context
  // 2: Core Explanation
  // 3: Important Facts
  // 4: Common Confusions
  // 5: Memory Hook
  // 6: Exam Connection (Real PYQ)
  // 7: Quick Check Question
  // 8: Session Complete
  const [currentStep, setCurrentStep] = useState<number>(1);
  const totalSteps = 7;

  // Quick Check interaction state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    AITeachingService.fetchLesson(activeTopicId, 2, learningLanguage)
      .then((data) => {
        if (mounted) {
          setLesson(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [activeTopicId, learningLanguage]);

  useEffect(() => {
    if (currentStep === 8) {
      triggerNeonBurst();
      arcadeAudio.play('fanfare');
    }
  }, [currentStep]);

  const handleSelectOption = (idx: number) => {
    if (hasAnswered || !lesson) return;
    setSelectedOption(idx);
    setHasAnswered(true);

    const check = lesson.quickCheck;
    const correct = idx === check.correctIndex;
    setIsCorrect(correct);

    if (correct) {
      arcadeAudio.play('correct');
      addXp(30);
    } else {
      arcadeAudio.play('incorrect');
      recordMistake({
        questionId: check.id,
        topicId: activeTopicId,
        topicTitleEn: lesson.titleEn,
        topicTitleTa: lesson.titleTa,
        concept: check.concept,
        userAnswerIndex: idx,
        correctAnswerIndex: check.correctIndex,
        mistakeType: 'CONCEPT_GAP',
        noteEn: check.explanationEn,
        noteTa: check.explanationTa,
      });
    }
  };

  const handleNextStep = () => {
    if (!lesson) return;
    if (currentStep < totalSteps) {
      arcadeAudio.play('click');
      setCurrentStep((prev) => prev + 1);
    } else {
      // Complete lesson
      arcadeAudio.play('fanfare');
      triggerNeonBurst();
      markTopicCompleted(activeTopicId);

      // Record first learning completed & retention event
      journeyService.recordRetentionEvent('FIRST_LEARNING_COMPLETED', {
        topicId: activeTopicId,
        lessonTitle: lesson.titleEn,
        quickCheckPassed: isCorrect,
        route: 'learning-session',
      });

      // Seed Open Loop for seamless next session continuity
      AdaptiveIntelligenceService.saveOneOpenLoopSeed({
        topicId: activeTopicId,
        conceptId: lesson.quickCheck?.concept || 'article-32-writs',
        conceptNameEn: 'Article 32 Writs',
        conceptNameTa: 'சரத்து 32 பேராணைகள்',
        lastAction: 'LESSON_COMPLETED',
        nextSeedEn: "Your lesson is complete. Let's verify it with one PYQ.",
        nextSeedTa: "உங்கள் பாடம் நிறைவடைந்தது. ஒரு முந்தைய தேர்வு வினாவுடன் இதை உறுதிப்படுத்துவோம்.",
        savedAt: new Date().toISOString(),
        closed: false,
      });

      setCurrentStep(8); // Complete screen
    }
  };

  if (loading || !lesson) {
    return (
      <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] flex flex-col items-center justify-center p-6 text-center page-enter-motion matiks-grid-bg relative">
        <div className="practice-3d-card codedex-card w-16 h-16 rounded-2xl bg-[#0E1424] border-[2.5px] border-black flex items-center justify-center mb-5 animate-pulse shadow-[4px_4px_0px_#000]">
          <span className="text-3xl">🏛️</span>
        </div>
        <h2 className="text-lg font-headline font-black text-white tracking-wide">
          {isTamilUI ? 'பாடத்தை கட்டமைக்கிறது...' : 'Building your lesson...'}
        </h2>
        <p className="text-xs text-[var(--color-text-muted)] mt-2 max-w-xs leading-relaxed">
          {isTamilUI
            ? 'அரசியலமைப்பு சரத்துகள், உண்மை முந்தைய வினாக்கள் மற்றும் நினைவுக் குறிப்புகள் ஒருங்கிணைக்கப்படுகின்றன.'
            : 'Synthesizing verified constitutional facts, authentic PYQs, and memory hooks.'}
        </p>
      </div>
    );
  }

  // STEP 8: SESSION COMPLETE / FIRST MILESTONE ESTABLISHED
  if (currentStep === 8) {
    return (
      <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] flex flex-col justify-center px-4 py-8 max-w-lg mx-auto page-enter-motion matiks-grid-bg relative">
        <div className="practice-3d-card codedex-card-raised rounded-3xl bg-[#0E1424] border-[3px] border-black p-6 sm:p-7 text-center shadow-[6px_6px_0px_#000] relative overflow-hidden">
          <div className="w-16 h-16 rounded-full bg-[var(--color-accent-gold)]/15 border border-[var(--color-accent-gold)] text-[var(--color-accent-gold)] flex items-center justify-center mx-auto mb-4 text-2xl font-black font-headline shadow-lg">
            ✓
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--accent-gold-subtle)',
              border: '1px solid var(--accent-gold-border)',
              color: 'var(--accent-gold-bright)',
              fontSize: '11px',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '12px',
            }}
            className="font-headline"
          >
            <span>{isTamilUI ? 'முதல் மைல்கல் எட்டப்பட்டது.' : 'First milestone established.'}</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-headline font-black text-white mt-1 mb-2">
            {isTamilLearn ? lesson.titleTa : lesson.titleEn}
          </h1>

          <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] mb-6 max-w-sm mx-auto leading-relaxed">
            {isTamilUI
              ? 'சரத்து 32 பேராணைகள், உச்ச நீதிமன்றம் vs உயர் நீதிமன்ற அதிகார வரம்பு மற்றும் முக்கிய தேர்வு வினா அணுகுமுறை பயிலப்பட்டன.'
              : 'Constitutional remedies, jurisdictional boundaries under Article 32 vs 226, and authentic TNPSC exam patterns established.'}
          </p>

          {/* Academic Milestone Indicators (No fake XP, honest pedagogical signals) */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="practice-3d-card bg-[#12111A] p-3.5 rounded-xl border border-[var(--color-border-subtle)] text-center">
              <span className="text-[11px] font-headline font-bold text-[var(--color-text-muted)] block">
                {isTamilUI ? 'பாடக் தொகுதி' : 'Curriculum Unit'}
              </span>
              <span className="text-xs font-bold text-white mt-1 block">
                {isTamilUI ? 'அரசியலமைப்பு · அலகு 4' : 'Polity · Unit 4'}
              </span>
            </div>
            <div className="practice-3d-card bg-[#12111A] p-3.5 rounded-xl border border-[var(--color-border-subtle)] text-center">
              <span className="text-[11px] font-headline font-bold text-[var(--color-text-muted)] block">
                {isTamilUI ? 'புரிதல் சோதனை' : 'Quick Check'}
              </span>
              <span className="text-xs font-bold text-emerald-400 mt-1 block">
                {isCorrect
                  ? (isTamilUI ? 'சரிபார்க்கப்பட்டது' : 'Verified Recall')
                  : (isTamilUI ? 'மீளாய்வு செய்யப்பட்டது' : 'Concept Reviewed')}
              </span>
            </div>
          </div>

          {/* Calm, Direct Next Move Guidance */}
          <div className="practice-3d-card bg-[#14131D] p-4 rounded-xl border border-[#2D2A3F] mb-6 text-left">
            <span className="text-[11px] font-headline font-bold uppercase tracking-wider text-[var(--accent-gold)] block mb-1">
              {isTamilUI ? 'அடுத்தது:' : 'Next:'}
            </span>
            <p className="text-xs text-[var(--color-text-primary)] font-medium">
              {isTamilUI
                ? 'தொடர்புடைய ஒரு வினாவிற்கு விடையளித்துப் பழகுங்கள்.'
                : 'Practice one similar question.'}
            </p>
          </div>

          {/* Single Dominant Next Move CTA */}
          <Button
            variant="primary"
            size="lg"
            className="w-full justify-center font-headline font-black tracking-wide shadow-xl text-base py-3.5 min-h-[48px] btn-3d-gold practice-action-btn-3d cursor-pointer"
            onClick={() => {
              arcadeAudio.play('click');
              setScreen('home');
            }}
          >
            {isTamilUI ? 'முகப்புக்குத் தொடர்க' : 'CONTINUE'}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] pb-28 pt-4 px-4 max-w-xl mx-auto flex flex-col justify-between page-enter-motion matiks-grid-bg relative">
      {/* Top Session Progress Bar & Controls */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setScreen('topic');
            }}
            aria-label="Exit session"
            className="min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-xl bg-[#14141C] border border-[#262636] hover:border-gray-500 text-[var(--color-text-muted)] hover:text-white text-xs font-semibold flex items-center gap-1.5 practice-action-btn-3d transition-all cursor-pointer"
          >
            <X size={16} /> <span>{isTamilUI ? 'வெளியேறு' : 'Exit'}</span>
          </button>

          {/* Learning Language Toggle within Session */}
          <div className="flex items-center gap-1 bg-[#14141C] p-1 rounded-xl border border-[#262636] text-[11px]">
            <button
              onClick={() => {
                arcadeAudio.play('click');
                setLearningLanguage('ta');
              }}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all practice-action-btn-3d cursor-pointer ${
                isTamilLearn
                  ? 'bg-[var(--color-accent-gold)] text-black font-headline font-bold shadow-sm'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              தமிழ்
            </button>
            <button
              onClick={() => {
                arcadeAudio.play('click');
                setLearningLanguage('en');
              }}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all practice-action-btn-3d cursor-pointer ${
                !isTamilLearn
                  ? 'bg-[var(--color-accent-gold)] text-black font-headline font-bold shadow-sm'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              English
            </button>
          </div>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              if (openAiTeacher && lesson) {
                openAiTeacher({
                  entryPoint: 'LESSON',
                  topicId: activeTopicId,
                  topicTitle: isTamilLearn ? lesson.titleTa : lesson.titleEn,
                  conceptId: lesson.quickCheck?.concept || lesson.titleEn,
                  conceptTitle: lesson.quickCheck?.concept || (isTamilLearn ? lesson.titleTa : lesson.titleEn),
                  questionId: lesson.quickCheck?.id,
                  lesson: `Step ${currentStep}: ${isTamilLearn ? lesson.titleTa : lesson.titleEn}`,
                  language: isTamilLearn ? 'ta' : 'en',
                });
              }
            }}
            className="min-h-[44px] px-3 py-1.5 rounded-xl bg-[#1C182A] border border-[var(--color-accent-gold)]/50 text-[var(--color-accent-gold)] hover:bg-[var(--color-accent-gold)]/10 text-xs font-headline font-bold flex items-center gap-1.5 practice-action-btn-3d transition-all cursor-pointer shadow-sm"
            title={isTamilUI ? 'AI ஆசிரியரிடம் விளக்கம் கேட்க' : 'Ask AI Teacher to explain'}
          >
            <span>✨</span>
            <span className="hidden sm:inline">{isTamilUI ? 'ஆசிரியர்' : 'AI Teacher'}</span>
          </button>

          <span className="text-xs font-headline font-black text-[var(--color-accent-gold)]">
            {currentStep} / {totalSteps}
          </span>
        </div>

        <div className="mb-5">
          <ProgressBar
            progress={(currentStep / totalSteps) * 100}
            variant="gold"
            height={6}
          />
        </div>

        {/* STEP 1: QUICK CONTEXT */}
        {currentStep === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2">
              <Badge variant="gold">01</Badge>
              <h2 className="text-xs font-headline font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                {isTamilUI ? 'விரைவுச் சூழல்' : 'QUICK CONTEXT'}
              </h2>
            </div>
            <h3 className="text-xl font-headline font-black text-white leading-snug">
              {isTamilLearn ? lesson.titleTa : lesson.titleEn}
            </h3>
            <Card className="practice-3d-card p-5 bg-[#14131C] border border-[#272538] rounded-2xl shadow-lg">
              <p
                className={`text-sm text-[var(--color-text-secondary)] ${
                  isTamilLearn ? 'font-tamil text-base leading-[1.75]' : 'leading-relaxed'
                }`}
              >
                {isTamilLearn ? lesson.contextTa : lesson.contextEn}
              </p>
            </Card>
          </div>
        )}

        {/* STEP 2: CORE EXPLANATION */}
        {currentStep === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2">
              <Badge variant="gold">02</Badge>
              <h2 className="text-xs font-headline font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                {isTamilUI ? 'முக்கியக் கோட்பாடு' : 'CORE EXPLANATION'}
              </h2>
            </div>
            <h3 className="text-lg font-headline font-black text-white">
              {isTamilUI ? 'சரத்து 32-ன் தனித்துவச் சிறப்பு' : 'Why Article 32 is Unique'}
            </h3>
            <Card className="practice-3d-card p-5 bg-[#14131C] border border-[#272538] rounded-2xl shadow-lg">
              <p
                className={`text-sm text-[var(--color-text-secondary)] ${
                  isTamilLearn ? 'font-tamil text-base leading-[1.75]' : 'leading-relaxed'
                }`}
              >
                {isTamilLearn ? lesson.explanationTa : lesson.explanationEn}
              </p>
            </Card>
          </div>
        )}

        {/* STEP 3: IMPORTANT FACTS */}
        {currentStep === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2">
              <Badge variant="gold">03</Badge>
              <h2 className="text-xs font-headline font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                {isTamilUI ? 'முக்கியத் தேர்வுத் தகவல்கள்' : 'IMPORTANT EXAM FACTS'}
              </h2>
            </div>
            <h3 className="text-lg font-headline font-black text-white">
              {isTamilUI ? 'நேரடி வினாக்களுக்கான உண்மைகள்' : 'High-Yield Facts for TNPSC'}
            </h3>
            <div className="space-y-2.5">
              {(isTamilLearn ? lesson.importantFactsTa : lesson.importantFactsEn).map((fact, idx) => (
                <div
                  key={idx}
                  className="practice-3d-card flex items-start gap-3 p-3.5 rounded-xl bg-[#14131C] border border-[#262436] shadow-md"
                >
                  <span className="w-5 h-5 rounded-full bg-[var(--color-accent-gold)]/15 text-[var(--color-accent-gold)] flex items-center justify-center font-headline font-bold text-xs shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p
                    className={`text-xs text-[var(--color-text-secondary)] ${
                      isTamilLearn ? 'font-tamil text-sm leading-[1.7]' : 'leading-relaxed'
                    }`}
                  >
                    {fact}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: COMMON CONFUSIONS */}
        {currentStep === 4 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2">
              <Badge variant="crimson">04</Badge>
              <h2 className="text-xs font-headline font-bold uppercase tracking-wider text-[var(--color-accent-crimson)]">
                {isTamilUI ? 'பொதுவான குழப்பங்கள் & பொறிகள்' : 'COMMON CONFUSIONS & TRAPS'}
              </h2>
            </div>
            <h3 className="text-lg font-headline font-black text-white">
              {isTamilUI ? 'தேர்வர்கள் தவறிழைக்கும் பகுதிகள்' : 'Where Aspirants Lose Marks'}
            </h3>
            <div className="space-y-3">
              {(isTamilLearn ? lesson.commonConfusionsTa : lesson.commonConfusionsEn).map((conf, idx) => (
                <div
                  key={idx}
                  className="practice-3d-card p-4 rounded-xl bg-[#1C1416] border border-[var(--color-accent-crimson)]/40 text-xs text-[var(--color-text-primary)] shadow-md"
                >
                  <div className="flex items-center gap-2 mb-1 text-[var(--color-accent-crimson)] font-headline font-bold">
                    <span>⚠️</span>
                    <span>{isTamilUI ? 'கவனக்குறிப்பு' : 'EXAM TRAP'}</span>
                  </div>
                  <p className={isTamilLearn ? 'font-tamil text-sm leading-[1.7]' : 'leading-relaxed'}>
                    {conf}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: MEMORY HOOK */}
        {currentStep === 5 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2">
              <Badge variant="gold">05</Badge>
              <h2 className="text-xs font-headline font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                {isTamilUI ? 'நினைவுக் கொக்கி (Mnemonic)' : 'MEMORY HOOK'}
              </h2>
            </div>
            <h3 className="text-lg font-headline font-black text-white">
              {isTamilUI ? '5 பேராணைகளை எளிதாக நினைவில் வைக்க' : 'Never Forget the 5 Writs'}
            </h3>
            <div className="practice-3d-card p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#1E1B15] to-[#12111A] border border-[var(--color-accent-gold)]/50 text-center shadow-xl">
              <div className="text-2xl font-headline font-black tracking-widest text-[var(--color-accent-gold)] mb-3">
                {isTamilLearn ? lesson.memoryHookTa.mnemonic : lesson.memoryHookEn.mnemonic}
              </div>
              <p
                className={`text-xs sm:text-sm text-[var(--color-text-secondary)] ${
                  isTamilLearn ? 'font-tamil text-sm leading-[1.7]' : 'leading-relaxed'
                }`}
              >
                {isTamilLearn ? lesson.memoryHookTa.meaning : lesson.memoryHookEn.meaning}
              </p>
            </div>
          </div>
        )}

        {/* STEP 6: REAL PYQ CONNECTION */}
        {currentStep === 6 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2">
              <Badge variant="gold">06</Badge>
              <h2 className="text-xs font-headline font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                {isTamilUI ? 'தேர்வு இணைப்பு (PYQ)' : 'EXAM CONNECTION'}
              </h2>
            </div>
            <h3 className="text-lg font-headline font-black text-white">
              {isTamilUI ? 'இது தேர்வில் எவ்வாறு கேட்கப்பட்டுள்ளது?' : 'See How It Was Tested'}
            </h3>
            <Card className="practice-3d-card p-4 sm:p-5 bg-[#14131C] border border-[#272538] rounded-2xl shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="gold" size="sm">
                  {lesson.examConnection.examName} — {lesson.examConnection.year}
                </Badge>
                <span className="text-[11px] font-headline font-bold text-[var(--color-text-muted)]">OFFICIAL PYQ</span>
              </div>
              <p
                className={`text-sm font-semibold text-[var(--color-text-primary)] mb-3 ${
                  isTamilLearn ? 'font-tamil leading-[1.7]' : 'leading-relaxed'
                }`}
              >
                {isTamilLearn
                  ? lesson.examConnection.questionTextTa
                  : lesson.examConnection.questionTextEn}
              </p>
              <div className="p-2.5 rounded-lg bg-[#0E0D14] text-xs text-[var(--color-text-secondary)] border border-[#222030]">
                <span className="text-[var(--color-accent-gold)] font-bold">
                  {isTamilUI ? 'முக்கியத்துவம்: ' : 'Frequency: '}
                </span>
                {isTamilLearn
                  ? lesson.examConnection.relevanceNoteTa
                  : lesson.examConnection.relevanceNoteEn}
              </div>
            </Card>
          </div>
        )}

        {/* STEP 7: CHECK YOUR UNDERSTANDING */}
        {currentStep === 7 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="gold">07</Badge>
                <h2 className="text-xs font-headline font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                  {isTamilUI ? 'புரிதல் சோதனை' : 'CHECK YOUR UNDERSTANDING'}
                </h2>
              </div>
              <Badge variant={lesson.quickCheck.sourceType === 'OFFICIAL_PYQ' ? 'gold' : 'neutral'} size="sm">
                {lesson.quickCheck.sourceLabel || 'OFFICIAL QUESTION'}
              </Badge>
            </div>

            <p
              className={`text-base font-bold text-white leading-snug ${
                isTamilLearn ? 'font-tamil leading-[1.75]' : ''
              }`}
            >
              {isTamilLearn ? lesson.quickCheck.questionTa : lesson.quickCheck.questionEn}
            </p>

            {/* Options with 44px+ touch targets */}
            <div className="space-y-2.5 pt-1">
              {(isTamilLearn ? lesson.quickCheck.optionsTa : lesson.quickCheck.optionsEn).map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isAnswerKey = idx === lesson.quickCheck.correctIndex;

                let optStyle =
                  'bg-[#14141C] border-[#262636] text-[var(--color-text-secondary)] hover:border-gray-500';

                if (hasAnswered) {
                  if (isAnswerKey) {
                    optStyle = 'bg-green-950/40 border-green-500 text-green-300 font-bold';
                  } else if (isSelected) {
                    optStyle = 'bg-red-950/40 border-red-500 text-red-300';
                  } else {
                    optStyle = 'opacity-40 border-[#262636]';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full min-h-[48px] p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all practice-option-btn cursor-pointer ${optStyle}`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#0E0D14] border border-[#222030] flex items-center justify-center font-headline font-bold text-xs shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span
                      className={`text-xs font-medium flex-1 ${
                        isTamilLearn ? 'font-tamil text-sm leading-[1.7]' : ''
                      }`}
                    >
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Instant Pedagogical Feedback */}
            {hasAnswered && (
              <div
                className={`practice-3d-card p-4 rounded-xl border text-xs animate-fadeIn ${
                  isCorrect
                    ? 'bg-green-950/30 border-green-600/50 text-green-200'
                    : 'bg-[#1C1416] border-[var(--color-accent-crimson)]/50 text-[var(--color-text-primary)]'
                }`}
              >
                <div className="font-bold mb-1 flex items-center gap-1.5 font-headline">
                  <span>{isCorrect ? '✓' : '⚠️'}</span>
                  <span>{isCorrect ? (isTamilUI ? 'சரியான விடை!' : 'Correct!') : (isTamilUI ? 'சரியான விடை அல்ல' : 'Explanation:')}</span>
                </div>
                <p className={isTamilLearn ? 'font-tamil text-sm leading-[1.7]' : 'leading-relaxed'}>
                  {isTamilLearn
                    ? lesson.quickCheck.explanationTa
                    : lesson.quickCheck.explanationEn}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Action CTA */}
      <div className="pt-6">
        {currentStep === 7 && !hasAnswered ? (
          <div className="text-center text-xs text-[var(--color-text-muted)] py-2">
            {isTamilUI ? 'தொடர ஏதேனும் ஒரு விடையைத் தேர்ந்தெடுக்கவும்' : 'Select an answer to continue'}
          </div>
        ) : (
          <Button
            variant="primary"
            size="lg"
            className="w-full justify-center font-headline font-black tracking-wide shadow-xl text-base py-3.5 min-h-[48px] btn-3d-gold practice-action-btn-3d cursor-pointer"
            onClick={handleNextStep}
          >
            {currentStep === totalSteps
              ? isTamilUI ? 'பாடத்தை நிறைவு செய்' : 'FINISH LESSON'
              : isTamilUI ? 'அடுத்த பகுதிக்குச் செல்' : 'CONTINUE'}
          </Button>
        )}
      </div>
    </div>
  );
};
