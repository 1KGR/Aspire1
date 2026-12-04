import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { PracticeQuestion } from '../../types';
import { PracticeIntelligenceService, AnswerEvaluation } from '../../services/practiceIntelligenceService';
import { journeyService } from '../../services/journeyService';
import { revisionService } from '../../services/revisionService';
import { studyAiService } from '../../services/studyAiService';
import { TeachMeModal } from '../study/TeachMeModal';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';
import { gamificationService } from '../../services/gamificationService';
import { X, Check } from 'lucide-react';

export const PracticeSessionPage: React.FC = () => {
  const {
    learningLanguage,
    uiLanguage,
    setScreen,
    activePracticeConfig,
    recordMistake,
    redeemMistake,
    addXp,
    navigateToTopic,
    openAiTeacher,
  } = useApp();

  const isTamil = learningLanguage === 'ta';
  const isUiTamil = uiLanguage === 'ta';

  // Questions for this session
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [evaluations, setEvaluations] = useState<Record<number, AnswerEvaluation>>({});
  const [timeSpent, setTimeSpent] = useState<number>(0);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [showDeeperExplanation, setShowDeeperExplanation] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [sessionMistakes, setSessionMistakes] = useState<PracticeQuestion[]>([]);

  // Stage 3 Practice Engine additions
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
  const [revisionNotice, setRevisionNotice] = useState<string | null>(null);
  const [recoveredCount, setRecoveredCount] = useState<number>(0);
  const [similarLoading, setSimilarLoading] = useState<boolean>(false);

  // Teach Me Modal state
  const [teachMeOpen, setTeachMeOpen] = useState<boolean>(false);
  const [teachMeConcept, setTeachMeConcept] = useState<string>('');
  const [teachMeContext, setTeachMeContext] = useState<any>(null);

  // Retest state
  const [retestActive, setRetestActive] = useState<boolean>(false);
  const [retestQuestion, setRetestQuestion] = useState<PracticeQuestion | null>(null);
  const [retestSelectedOpt, setRetestSelectedOpt] = useState<number | null>(null);
  const [retestStatus, setRetestStatus] = useState<'IDLE' | 'PASSED' | 'FAILED'>('IDLE');
  const [retestLoading, setRetestLoading] = useState<boolean>(false);

  // Track session start once
  const sessionStartedRef = useRef(false);

  // Initialize questions on mount
  useEffect(() => {
    const list = PracticeIntelligenceService.buildSession(activePracticeConfig);
    setQuestions(list);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setEvaluations({});
    setIsCompleted(false);
    setSessionMistakes([]);
    setQuestionStartTime(Date.now());
    setTimeSpent(0);
    setRecoveredCount(0);
    setRevisionNotice(null);
    setRetestActive(false);
    setRetestQuestion(null);
    setRetestStatus('IDLE');

    // Setup timed countdown if configured
    if (activePracticeConfig.timeLimitMinutes && activePracticeConfig.timeLimitMinutes > 0) {
      setRemainingSeconds(activePracticeConfig.timeLimitMinutes * 60);
    } else if (activePracticeConfig.mode === 'TIMED_MICRO_TEST') {
      setRemainingSeconds(5 * 60); // 5 min default for micro tests
    } else {
      setRemainingSeconds(null);
    }

    if (!sessionStartedRef.current) {
      sessionStartedRef.current = true;
      journeyService.recordLearningEvent({
        type: 'PRACTICE_STARTED',
        topicId: activePracticeConfig.topicId || 'general-practice',
        unitId: activePracticeConfig.unitId || '4',
        metadata: {
          mode: activePracticeConfig.mode,
          questionCount: list.length,
          title: activePracticeConfig.titleEn,
        },
      });
    }
  }, [activePracticeConfig]);

  // Track timer per session and countdown if timed
  useEffect(() => {
    if (isCompleted) return;

    const timer = setInterval(() => {
      setTimeSpent(prev => prev + 1);

      setRemainingSeconds(prev => {
        if (prev === null) return null;
        if (prev <= 1) {
          // Auto-submit when time expires
          setIsCompleted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isCompleted]);

  const currentQ = questions[currentIndex];

  // Record QUESTION_VIEWED whenever current question changes
  useEffect(() => {
    if (currentQ && !isCompleted) {
      journeyService.recordLearningEvent({
        type: 'QUESTION_VIEWED',
        questionId: currentQ.id,
        topicId: currentQ.topicId,
        unitId: currentQ.unitId,
        metadata: {
          number: currentIndex + 1,
          provenance: currentQ.sourceType,
          concept: currentQ.concept,
        },
      });
    }
  }, [currentIndex, currentQ, isCompleted]);

  // Answer handler
  const handleSelectOption = useCallback((optionIndex: number) => {
    if (!currentQ || selectedAnswers[currentIndex] !== undefined) return;

    arcadeAudio.play('pop');
    const secondsOnThisQuestion = Math.max(1, Math.round((Date.now() - questionStartTime) / 1000));
    const evalResult = PracticeIntelligenceService.evaluateAnswer(
      currentQ,
      optionIndex,
      secondsOnThisQuestion
    );

    setSelectedAnswers(prev => ({ ...prev, [currentIndex]: optionIndex }));
    setEvaluations(prev => ({ ...prev, [currentIndex]: evalResult }));

    // Record learning event for question answered
    journeyService.recordLearningEvent({
      type: 'QUESTION_ANSWERED',
      questionId: currentQ.id,
      topicId: currentQ.topicId,
      unitId: currentQ.unitId,
      metadata: {
        selectedIndex: optionIndex,
        isCorrect: evalResult.isCorrect,
        timeSpentSeconds: secondsOnThisQuestion,
        concept: currentQ.concept,
      },
    });

    if (!evalResult.isCorrect) {
      arcadeAudio.play('incorrect');
      arcadeAudio.haptic('warning');
      setSessionMistakes(prev => [...prev, currentQ]);

      // Record mistake classification event
      journeyService.recordLearningEvent({
        type: 'QUESTION_INCORRECT',
        questionId: currentQ.id,
        topicId: currentQ.topicId,
        unitId: currentQ.unitId,
        metadata: {
          mistakeType: evalResult.diagnosedMistake?.type || 'CONCEPT_GAP',
          concept: currentQ.concept,
        },
      });

      journeyService.recordLearningEvent({
        type: 'MISTAKE_CLASSIFIED',
        questionId: currentQ.id,
        topicId: currentQ.topicId,
        unitId: currentQ.unitId,
        metadata: {
          category: evalResult.diagnosedMistake?.type || 'CONCEPT_GAP',
          evidence: evalResult.diagnosedMistake?.reasonEn,
        },
      });

      // Global mistake tracking
      recordMistake({
        questionId: currentQ.id,
        topicId: currentQ.topicId,
        topicTitleEn: currentQ.concept || currentQ.topicId,
        topicTitleTa: currentQ.concept || currentQ.topicId,
        concept: currentQ.concept,
        userAnswerIndex: optionIndex,
        correctAnswerIndex: currentQ.correctIndex,
        mistakeType: evalResult.diagnosedMistake?.type || 'CONCEPT_GAP',
        noteEn: evalResult.diagnosedMistake?.reasonEn || 'Possible reason: Concept gap',
        noteTa: evalResult.diagnosedMistake?.reasonTa || 'சாத்தியமான காரணம்: கோட்பாட்டு இடைவெளி',
      });

      // Async AI Mistake Classifier enrichment
      studyAiService
        .classifyMistake({
          questionText: currentQ.questionEn,
          options: currentQ.optionsEn,
          correctIndex: currentQ.correctIndex,
          userIndex: optionIndex,
          responseTimeMs: secondsOnThisQuestion * 1000,
          concept: currentQ.concept,
        })
        .then(aiDiag => {
          if (aiDiag && aiDiag.explanationEn) {
            setEvaluations(prev => {
              const current = prev[currentIndex];
              if (!current) return prev;
              return {
                ...prev,
                [currentIndex]: {
                  ...current,
                  diagnosedMistake: {
                    type: aiDiag.category as any,
                    reasonEn: aiDiag.explanationEn,
                    reasonTa: aiDiag.explanationTa,
                    suggestionEn: aiDiag.remediationAction,
                    suggestionTa: aiDiag.explanationTa,
                  },
                },
              };
            });
          }
        })
        .catch(console.warn);
    } else {
      arcadeAudio.play('correct');
      arcadeAudio.haptic('success');
      triggerNeonBurst({ count: 28, sound: false });
      journeyService.recordLearningEvent({
        type: 'QUESTION_CORRECT',
        questionId: currentQ.id,
        topicId: currentQ.topicId,
        unitId: currentQ.unitId,
        metadata: {
          concept: currentQ.concept,
          timeSpentSeconds: secondsOnThisQuestion,
        },
      });
      addXp(10);
      gamificationService.addXp(20, 'Correct Answer');
      gamificationService.progressQuest('practice', 1);
    }
  }, [currentQ, currentIndex, selectedAnswers, questionStartTime, recordMistake, addXp]);

  // Keyboard navigation for options A, B, C, D
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isCompleted || !currentQ || selectedAnswers[currentIndex] !== undefined || retestActive || teachMeOpen) return;
      const key = e.key.toLowerCase();
      if (key === 'a' || key === '1') handleSelectOption(0);
      else if (key === 'b' || key === '2') handleSelectOption(1);
      else if (key === 'c' || key === '3') handleSelectOption(2);
      else if (key === 'd' || key === '4') handleSelectOption(3);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCompleted, currentQ, currentIndex, selectedAnswers, retestActive, teachMeOpen, handleSelectOption]);

  const handleNext = () => {
    arcadeAudio.play('buttonPress');
    arcadeAudio.haptic('light');
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setQuestionStartTime(Date.now());
      setShowDeeperExplanation(false);
      setRevisionNotice(null);
    } else {
      setIsCompleted(true);
      addXp(25); // completion bonus
      arcadeAudio.play('fanfare');
      arcadeAudio.haptic('success');
      triggerNeonBurst({ count: 64, sound: false });
      gamificationService.addXp(50, 'Practice Session Completed');
      gamificationService.triggerConfetti();

      const correctSoFar = Object.values(evaluations).filter(e => e.isCorrect).length;
      journeyService.recordLearningEvent({
        type: 'PRACTICE_SESSION_COMPLETED',
        topicId: activePracticeConfig.topicId || 'general-practice',
        unitId: activePracticeConfig.unitId || '4',
        metadata: {
          totalQuestions: questions.length,
          correctCount: correctSoFar,
          accuracyPct: questions.length > 0 ? Math.round((correctSoFar / questions.length) * 100) : 0,
          timeSpentSeconds: timeSpent,
          recoveredCount,
        },
      });
    }
  };

  const handleRetryMistakes = () => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('medium');
    if (sessionMistakes.length > 0) {
      setQuestions(sessionMistakes);
      setCurrentIndex(0);
      setSelectedAnswers({});
      setEvaluations({});
      setIsCompleted(false);
      setSessionMistakes([]);
      setQuestionStartTime(Date.now());
      setRevisionNotice(null);
    }
  };

  // Launch Teach Me Modal inheriting full context
  const handleOpenTeachMe = () => {
    if (!currentQ) return;
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    const selectedOpt = selectedAnswers[currentIndex];
    const currentEval = evaluations[currentIndex];
    const isMistake = currentEval && !currentEval.isCorrect;
    const mistakeType = currentEval?.diagnosedMistake?.type;

    if (openAiTeacher) {
      openAiTeacher({
        entryPoint: isMistake ? 'MISTAKE' : 'PRACTICE_QUESTION',
        questionId: currentQ.id,
        questionText: isTamil ? currentQ.questionTa : currentQ.questionEn,
        topicId: currentQ.topicId,
        topicTitle: currentQ.topicId,
        unitId: currentQ.unitId,
        subjectId: currentQ.subject,
        conceptId: currentQ.concept || currentQ.topicId,
        conceptTitle: currentQ.concept || currentQ.topicId,
        mistakeCategory: mistakeType,
        language: isTamil ? 'ta' : 'en',
      });
      return;
    }

    setTeachMeConcept(currentQ.concept || currentQ.topicId);
    setTeachMeContext({
      questionText: isTamil ? currentQ.questionTa : currentQ.questionEn,
      correctOption: isTamil ? currentQ.optionsTa[currentQ.correctIndex] : currentQ.optionsEn[currentQ.correctIndex],
      userChoice: selectedOpt !== undefined ? (isTamil ? currentQ.optionsTa[selectedOpt] : currentQ.optionsEn[selectedOpt]) : undefined,
      isCorrect: currentEval?.isCorrect,
      mistakeType: currentEval?.diagnosedMistake?.type,
      options: isTamil ? currentQ.optionsTa : currentQ.optionsEn,
    });
    setTeachMeOpen(true);

    journeyService.recordLearningEvent({
      type: 'TEACH_ME_OPENED',
      questionId: currentQ.id,
      topicId: currentQ.topicId,
      unitId: currentQ.unitId,
      metadata: { concept: currentQ.concept },
    });
  };

  // Practice Similar Question on this concept
  const handlePracticeSimilar = async () => {
    if (!currentQ || similarLoading) return;
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    setSimilarLoading(true);

    journeyService.recordLearningEvent({
      type: 'SIMILAR_PRACTICE_STARTED',
      topicId: currentQ.topicId,
      unitId: currentQ.unitId,
      metadata: { concept: currentQ.concept },
    });

    try {
      const sim = await studyAiService.getSimilarQuestion({
        originalQuestion: currentQ.questionEn,
        concept: currentQ.concept,
        subject: currentQ.subject,
        unit: currentQ.unitId,
        excludeQuestionId: currentQ.id,
      });

      const newQ: PracticeQuestion = {
        id: sim.id,
        examId: 'tnpsc_similar_practice',
        year: '2026',
        subject: currentQ.subject,
        unitId: currentQ.unitId,
        topicId: currentQ.topicId,
        concept: sim.concept || currentQ.concept,
        questionType: 'SINGLE_MCQ',
        sourceType: 'AI_PRACTICE',
        sourceReference: 'AI Practice Drill · Concept Twin',
        verifiedAt: new Date().toISOString().split('T')[0],
        difficulty: 'MEDIUM',
        questionEn: sim.questionEn,
        questionTa: sim.questionTa,
        optionsEn: sim.optionsEn,
        optionsTa: sim.optionsTa,
        correctIndex: sim.correctIndex,
        explanationEn: sim.explanationEn,
        explanationTa: sim.explanationTa,
        keyConceptEn: sim.concept,
        keyConceptTa: sim.concept,
      };

      // Insert similar question right after current question
      setQuestions(prev => {
        const nextList = [...prev];
        nextList.splice(currentIndex + 1, 0, newQ);
        return nextList;
      });

      // Move to it
      setCurrentIndex(prev => prev + 1);
      setQuestionStartTime(Date.now());
      setShowDeeperExplanation(false);
      setRevisionNotice(null);
    } catch (err) {
      console.warn('[PracticeSessionPage] Practice Similar failed:', err);
    } finally {
      setSimilarLoading(false);
    }
  };

  // Explicitly schedule revision for this concept
  const handleAddToRevision = () => {
    if (!currentQ) return;
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    const schedule = revisionService.scheduleRevisionItem(
      currentQ.topicId,
      currentQ.unitId,
      'indian-polity',
      2 // 2 days interval default
    );

    const msg = isUiTamil
      ? `மீளாய்வு திட்டமிடப்பட்டது (${schedule.intervalDays} நாட்களில் மீளாய்வு தொடங்கும்)`
      : `Revision scheduled (${schedule.intervalDays} days interval set in your journey)`;
    setRevisionNotice(msg);
  };

  // Quick Retest trigger (from TeachMeModal or direct post-mistake)
  const handleStartRetest = async (conceptTarget?: string) => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('medium');
    const concept = conceptTarget || currentQ?.concept || 'Core Concept';
    setRetestLoading(true);
    setRetestActive(true);
    setRetestSelectedOpt(null);
    setRetestStatus('IDLE');

    journeyService.recordLearningEvent({
      type: 'RETEST_STARTED',
      topicId: currentQ?.topicId || 'retest',
      unitId: currentQ?.unitId || '4',
      metadata: { concept },
    });

    try {
      const sim = await studyAiService.getSimilarQuestion({
        originalQuestion: currentQ?.questionEn || concept,
        concept,
        subject: currentQ?.subject || 'Indian Polity',
        unit: currentQ?.unitId || '4',
        excludeQuestionId: currentQ?.id,
      });

      setRetestQuestion({
        id: `retest-${Date.now()}`,
        examId: 'retest_verification',
        year: '2026',
        subject: currentQ?.subject || 'Indian Polity',
        unitId: currentQ?.unitId || '4',
        topicId: currentQ?.topicId || 'retest',
        concept,
        questionType: 'SINGLE_MCQ',
        sourceType: 'AI_PRACTICE',
        sourceReference: 'Concept Retest · Genuine Recall Check',
        verifiedAt: new Date().toISOString().split('T')[0],
        difficulty: 'MEDIUM',
        questionEn: sim.questionEn,
        questionTa: sim.questionTa,
        optionsEn: sim.optionsEn,
        optionsTa: sim.optionsTa,
        correctIndex: sim.correctIndex,
        explanationEn: sim.explanationEn,
        explanationTa: sim.explanationTa,
        keyConceptEn: concept,
        keyConceptTa: concept,
      });
    } catch (err) {
      console.warn('[PracticeSessionPage] Retest generation error:', err);
    } finally {
      setRetestLoading(false);
    }
  };

  // Retest answer submission
  const handleRetestAnswer = (optIndex: number) => {
    if (!retestQuestion || retestSelectedOpt !== null) return;
    setRetestSelectedOpt(optIndex);

    const isCorrect = optIndex === retestQuestion.correctIndex;
    if (isCorrect) {
      arcadeAudio.play('correct');
      arcadeAudio.haptic('success');
      triggerNeonBurst({ count: 32, sound: false });
      setRetestStatus('PASSED');
      setRecoveredCount(prev => prev + 1);

      // Redeem mistake in state & journey
      if (currentQ) {
        redeemMistake(currentQ.topicId);
        redeemMistake(currentQ.id);
      }

      journeyService.recordLearningEvent({
        type: 'RETEST_PASSED',
        topicId: currentQ?.topicId || retestQuestion.topicId,
        unitId: currentQ?.unitId || retestQuestion.unitId,
        metadata: { concept: retestQuestion.concept },
      });

      journeyService.recordLearningEvent({
        type: 'TRAP_REDEEMED',
        topicId: currentQ?.topicId || retestQuestion.topicId,
        unitId: currentQ?.unitId || retestQuestion.unitId,
        metadata: { concept: retestQuestion.concept },
      });

      addXp(20);
    } else {
      arcadeAudio.play('incorrect');
      arcadeAudio.haptic('warning');
      setRetestStatus('FAILED');
      journeyService.recordLearningEvent({
        type: 'RETEST_FAILED',
        topicId: currentQ?.topicId || retestQuestion.topicId,
        unitId: currentQ?.unitId || retestQuestion.unitId,
        metadata: { concept: retestQuestion.concept },
      });
    }
  };

  const handleCloseRetest = () => {
    arcadeAudio.play('click');
    setRetestActive(false);
    setRetestQuestion(null);
    setRetestSelectedOpt(null);
    setRetestStatus('IDLE');
  };

  // Dominant Journey Action CTA
  const handleContinueJourney = () => {
    arcadeAudio.play('buttonPress');
    arcadeAudio.haptic('success');
    if (sessionMistakes.length > recoveredCount) {
      // Unresolved concept gaps remain -> navigate to practice / mistake chamber
      setScreen('practice');
    } else {
      // Continue along syllabus or return to physical library book
      setScreen('smart-library');
    }
  };

  if (!currentQ && !isCompleted) {
    return (
      <div className="page-enter-motion matiks-grid-bg" style={{ padding: '60px 20px', textAlign: 'center', color: '#FFFFFF', minHeight: '80vh' }}>
        <p className="font-headline" style={{ fontSize: '16px', fontWeight: 700 }}>
          {isUiTamil ? 'வினாக்களை ஏற்றுகிறது...' : 'Loading practice session...'}
        </p>
        <button
          onClick={() => {
            arcadeAudio.play('click');
            setScreen('practice');
          }}
          className="btn-3d-gold"
          style={{
            padding: '12px 22px',
            fontSize: '14px',
            marginTop: '16px',
          }}
        >
          {isUiTamil ? 'பயிற்சி முகப்பிற்குத் திரும்பு' : 'Back to Practice'}
        </button>
      </div>
    );
  }

  // Calculate score and negative marking if configured
  const correctCount = Object.values(evaluations).filter(e => e.isCorrect).length;
  const attemptedCount = Object.keys(selectedAnswers).length;
  const incorrectCount = attemptedCount - correctCount;
  const skippedCount = questions.length - attemptedCount;
  const totalCount = questions.length;
  const accuracyPct = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  const marksPerQ = 2; // standard baseline
  const negPerQ = activePracticeConfig.negativeMarkingPerQuestion || 0;
  const calculatedScore = Math.max(0, Math.round((correctCount * marksPerQ - incorrectCount * negPerQ) * 10) / 10);

  // SESSION COMPLETION VIEW (DIAGNOSTIC DASHBOARD)
  if (isCompleted) {
    return (
      <div className="page-enter-motion matiks-grid-bg" style={{ maxWidth: '680px', margin: '0 auto', padding: '32px 20px 80px 20px', color: 'var(--text-primary)', minHeight: '100vh' }}>
        <div
          className="codedex-card-raised"
          style={{
            background: '#0E1424',
            border: '2.5px solid #000000',
            borderRadius: '24px',
            padding: '32px 24px',
            textAlign: 'center',
            cursor: 'default',
          }}
        >
          <div style={{ fontSize: '52px', marginBottom: '12px', filter: 'drop-shadow(2px 2px 0px #000)' }}>
            {accuracyPct >= 80 ? '🏆' : accuracyPct >= 60 ? '🎯' : '💡'}
          </div>

          <span
            className="codedex-pill font-headline"
            style={{
              fontSize: '11px',
              fontWeight: 900,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#000000',
              backgroundColor: 'var(--codedex-gold, #FFC759)',
              border: '1.5px solid #000000',
              boxShadow: '1.5px 1.5px 0px #000000',
              padding: '3px 12px',
              borderRadius: '20px',
              display: 'inline-block',
              marginBottom: '10px',
            }}
          >
            {isUiTamil ? 'அமர்வு முடிவுற்றது' : 'PRACTICE SESSION COMPLETED'}
          </span>

          <h2
            className="font-headline"
            style={{ fontSize: '26px', fontWeight: 800, margin: '0 0 16px 0', letterSpacing: '-0.02em' }}
          >
            {isUiTamil ? 'பயிற்சி செயல்திறன் மதிப்பீடு' : 'Practice Performance Diagnostic'}
          </h2>

          {/* Stats Row */}
          <div
            className="aspire-grid-4"
            style={{
              gap: '12px',
              backgroundColor: 'var(--bg-elevated)',
              border: '2px solid #000000',
              boxShadow: '3.5px 3.5px 0px #000000',
              borderRadius: '16px',
              padding: '16px 12px',
              marginBottom: '24px',
            }}
          >
            <div>
              <div className="font-headline" style={{ fontSize: '22px', fontWeight: 800, color: 'var(--accent-gold)' }}>
                {correctCount}/{totalCount}
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.5)', marginTop: '2px' }}>
                {isUiTamil ? 'சரியானவை' : 'Correct'}
              </div>
            </div>
            <div>
              <div className="font-headline" style={{ fontSize: '22px', fontWeight: 800, color: accuracyPct >= 70 ? '#4ADE80' : '#FBBF24' }}>
                {accuracyPct}%
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.5)', marginTop: '2px' }}>
                {isUiTamil ? 'துல்லியம்' : 'Accuracy'}
              </div>
            </div>
            <div>
              <div className="font-headline" style={{ fontSize: '22px', fontWeight: 800, color: '#60A5FA' }}>
                {totalCount > 0 ? Math.round(timeSpent / totalCount) : 0}s
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.5)', marginTop: '2px' }}>
                {isUiTamil ? 'சராசரி வேகம்' : 'Avg / Q'}
              </div>
            </div>
            <div>
              <div className="font-headline" style={{ fontSize: '22px', fontWeight: 800, color: '#A78BFA' }}>
                {calculatedScore}
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.5)', marginTop: '2px' }}>
                {negPerQ > 0 ? (isUiTamil ? 'மதிப்பெண் (நெகட்டிவ்)' : 'Score (Neg)') : (isUiTamil ? 'மதிப்பெண்' : 'Score')}
              </div>
            </div>
          </div>

          {/* Mistake Redemption & Recovery Badge */}
          {recoveredCount > 0 && (
            <div
              style={{
                backgroundColor: '#10b981',
                border: '2px solid #000000',
                boxShadow: '3.5px 3.5px 0px #000000',
                borderRadius: '14px',
                padding: '12px 16px',
                marginBottom: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                color: '#000000',
                fontSize: '13px',
                fontWeight: 800,
              }}
            >
              <span>🎉</span>
              <span className="font-headline">
                {isUiTamil
                  ? `${recoveredCount} வினாப் பிழைகள் மறுதேர்வில் சரிசெய்யப்பட்டு மீட்கப்பட்டன!`
                  : `${recoveredCount} concept trap(s) redeemed through targeted retesting!`}
              </span>
            </div>
          )}

          {/* Non-judgmental diagnostic takeaway */}
          <div
            style={{
              backgroundColor: '#181828',
              border: '2px solid #000000',
              borderLeft: '5px solid #facc15',
              boxShadow: '3.5px 3.5px 0px #000000',
              borderRadius: '14px',
              padding: '16px 18px',
              textAlign: 'left',
              marginBottom: '28px',
            }}
          >
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
              <span style={{ fontSize: '15px' }}>🔍</span>
              <span className="font-headline" style={{ fontSize: '13px', fontWeight: 800, color: 'var(--accent-gold)' }}>
                {isUiTamil ? 'கற்றல் நிலை பகுப்பாய்வு' : 'Learning State Diagnostic'}
              </span>
            </div>
            <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.85)', margin: 0, lineHeight: 1.55 }}>
              {sessionMistakes.length === 0
                ? isUiTamil
                  ? 'அருமை! இந்த அமர்வில் அனைத்து வினாக்களும் துல்லியமாக நினைவுகூரப்பட்டுள்ளன. பாட நிலை மேம்பட்டுள்ளது.'
                  : 'Exceptional recall! All core constitutional provisions in this set were answered accurately.'
                : sessionMistakes.length === recoveredCount
                ? isUiTamil
                  ? 'அனைத்து தவறுகளும் மறுதேர்வில் வெற்றிகரமாக மீட்கப்பட்டுள்ளன. உங்கள் கற்றல் நிலை பாதுகாப்பானது.'
                  : 'All identified concept traps have been redeemed via retest! Your library book state is preserved.'
                : isUiTamil
                ? `${sessionMistakes.length - recoveredCount} வினாக்களில் கருத்து இடைவெளி உள்ளது. தொடர்ந்து சரிசெய்ய "பயணத்தைத் தொடர்க" பொத்தானை அழுத்தவும்.`
                : `${sessionMistakes.length - recoveredCount} concept gap(s) require remediation. Click 'Continue Journey' to resolve them in your Mistake Chamber.`}
            </p>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Primary Dominant Action CTA: CONTINUE JOURNEY */}
            <button
              onClick={handleContinueJourney}
              className="btn-3d-gold"
              style={{
                width: '100%',
                height: '52px',
                fontSize: '15px',
                gap: '8px',
              }}
            >
              <span>{isUiTamil ? 'கற்றல் பயணத்தைத் தொடர்க' : 'CONTINUE JOURNEY'}</span>
              <span>→</span>
            </button>

            {sessionMistakes.length > recoveredCount && (
              <button
                onClick={handleRetryMistakes}
                className="practice-action-btn-3d"
                style={{
                  width: '100%',
                  height: '46px',
                  borderRadius: '12px',
                  backgroundColor: '#ef4444',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  color: '#ffffff',
                  fontSize: '13px',
                  fontWeight: 800,
                  justifyContent: 'center',
                }}
              >
                <span>🔄</span>
                <span>{isUiTamil ? 'தவறுகளை மட்டும் மீண்டும் செய்க' : 'Retry Unresolved Mistakes'}</span>
              </button>
            )}

            <button
              onClick={() => {
                arcadeAudio.play('click');
                setScreen('practice');
              }}
              className="practice-action-btn-3d"
              style={{
                width: '100%',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: '#1e293b',
                border: '2px solid #000000',
                boxShadow: '2.5px 2.5px 0px #000000',
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: 700,
                justifyContent: 'center',
              }}
            >
              {isUiTamil ? 'பயிற்சி முகப்பிற்குத் திரும்பு' : 'Return to Practice Hub'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const selectedOpt = selectedAnswers[currentIndex];
  const currentEval = evaluations[currentIndex];
  const isAnswered = selectedOpt !== undefined;

  // Format countdown mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="page-enter-motion matiks-grid-bg" style={{ maxWidth: '780px', margin: '0 auto', padding: '16px 16px 150px 16px', color: '#FFFFFF', minHeight: '100vh' }}>
      {/* Top Bar with Context and Timer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <button
          onClick={() => {
            arcadeAudio.play('click');
            setScreen('practice');
          }}
          className="codedex-btn codedex-btn-dark"
          style={{
            fontSize: '13px',
            borderRadius: '10px',
            border: '2px solid #000000',
            boxShadow: '2.5px 2.5px 0px #000000',
            padding: '8px 14px',
            minHeight: '44px',
          }}
        >
          <span>←</span>
          <span>{isUiTamil ? 'வெளியேறு' : 'Exit'}</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            className="codedex-pill font-headline"
            style={{
              fontSize: '12px',
              fontWeight: 900,
              color: '#000000',
              backgroundColor: 'var(--codedex-gold, #FFC759)',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              padding: '4px 12px',
              borderRadius: '8px',
            }}
          >
            {isUiTamil ? 'வினா' : 'Q'} {currentIndex + 1} / {questions.length}
          </span>

          {remainingSeconds !== null ? (
            <span
              className="codedex-pill font-headline"
              style={{
                fontSize: '12px',
                fontWeight: 900,
                backgroundColor: remainingSeconds < 60 ? '#FF5757' : '#151C33',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                padding: '4px 12px',
                borderRadius: '8px',
                color: remainingSeconds < 60 ? '#FFFFFF' : 'var(--codedex-gold, #FFC759)',
              }}
            >
              ⏱ {formatTime(remainingSeconds)}
            </span>
          ) : (
            <span
              className="codedex-pill font-headline"
              style={{
                fontSize: '11px',
                fontWeight: 800,
                backgroundColor: '#151C33',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                padding: '4px 10px',
                borderRadius: '8px',
                color: '#94A3B8',
              }}
            >
              ⏱ {timeSpent}s
            </span>
          )}
        </div>
      </div>

      {/* Provenance Badge (Strict Zero-Fake Attribution) */}
      <div style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        {currentQ.sourceType === 'OFFICIAL_PYQ' ? (
          <span
            className="codedex-pill font-headline"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              fontWeight: 900,
              backgroundColor: 'var(--codedex-gold, #FFC759)',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              color: '#000000',
              padding: '4px 12px',
              borderRadius: '8px',
            }}
          >
            <span>📜</span>
            <span>{currentQ.sourceReference || 'TNPSC Official PYQ'}</span>
          </span>
        ) : currentQ.sourceType === 'AI_PRACTICE' ? (
          <span
            className="codedex-pill font-headline"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              fontWeight: 900,
              backgroundColor: '#8FDCE7',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              color: '#000000',
              padding: '4px 12px',
              borderRadius: '8px',
            }}
          >
            <span>🤖</span>
            <span>{isUiTamil ? 'AI பயிற்சி வினா (TNPSC தரநிலை)' : 'AI Practice (TNPSC Pattern)'}</span>
          </span>
        ) : (
          <span
            className="codedex-pill font-headline"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              fontWeight: 900,
              backgroundColor: '#A78BFA',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              color: '#000000',
              padding: '4px 12px',
              borderRadius: '8px',
            }}
          >
            <span>✨</span>
            <span>{isUiTamil ? 'பாடத்திட்ட வினா' : 'Curated Syllabus Practice'}</span>
          </span>
        )}

        {currentQ.concept && (
          <span className="font-headline" style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800 }}>
            {currentQ.concept}
          </span>
        )}
      </div>

      {/* QUESTION STEM CONTAINER (ASPIRE1 Quest Battle Card) */}
      <div
        className="codedex-card-raised"
        style={{
          background: '#0E1424',
          border: '2.5px solid #000000',
          borderRadius: '16px',
          padding: '22px 20px',
          marginBottom: '20px',
          cursor: 'default',
        }}
      >
        <h2
          style={{
            fontSize: '18px',
            fontWeight: 700,
            color: 'var(--text-primary)',
            lineHeight: isTamil ? '1.8' : '1.5',
            margin: '0 0 16px 0',
          }}
        >
          {isTamil ? currentQ.questionTa : currentQ.questionEn}
        </h2>

        {/* TYPE 2: STATEMENT BASED */}
        {currentQ.questionType === 'STATEMENT_BASED' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
            {(isTamil ? currentQ.statementsTa : currentQ.statementsEn)?.map((stmt, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#0B101E',
                  border: '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  display: 'flex',
                  gap: '10px',
                  fontSize: '14px',
                  lineHeight: isTamil ? '1.75' : '1.45',
                  color: '#E2E8F0',
                }}
              >
                <span className="font-headline" style={{ fontWeight: 900, color: '#FFC759' }}>{idx + 1}.</span>
                <span>{stmt}</span>
              </div>
            ))}
          </div>
        )}

        {/* TYPE 3: MATCH THE FOLLOWING */}
        {currentQ.questionType === 'MATCH_FOLLOWING' && (
          <div style={{ marginBottom: '16px' }}>
            <div
              className="aspire-grid-2"
              style={{
                gap: '8px',
                padding: '12px',
                backgroundColor: 'var(--bg-elevated)',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                borderRadius: '10px',
                fontSize: '13px',
              }}
            >
              {(isTamil ? currentQ.matchPairsTa : currentQ.matchPairsEn)?.map((pair, idx) => (
                <React.Fragment key={idx}>
                  <div style={{ color: '#F1F5F9', fontWeight: 600 }}>{pair.left}</div>
                  <div style={{ color: '#94A3B8' }}>{pair.right}</div>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* TYPE 4: ASSERTION & REASON */}
        {currentQ.questionType === 'ASSERTION_REASON' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
            <div style={{ backgroundColor: '#0B101E', border: '2px solid #000000', boxShadow: '2px 2px 0px #000000', padding: '12px 14px', borderRadius: '10px' }}>
              <span className="font-headline" style={{ fontSize: '12px', fontWeight: 900, color: '#FFC759', display: 'block', marginBottom: '2px' }}>
                {isTamil ? 'கூற்று (A):' : 'Assertion (A):'}
              </span>
              <span style={{ fontSize: '14px', lineHeight: isTamil ? '1.75' : '1.45', color: '#FFFFFF' }}>
                {isTamil ? currentQ.assertionTa : currentQ.assertionEn}
              </span>
            </div>
            <div style={{ backgroundColor: '#0B101E', border: '2px solid #000000', boxShadow: '2px 2px 0px #000000', padding: '12px 14px', borderRadius: '10px' }}>
              <span className="font-headline" style={{ fontSize: '12px', fontWeight: 900, color: '#8FDCE7', display: 'block', marginBottom: '2px' }}>
                {isTamil ? 'காரணம் (R):' : 'Reason (R):'}
              </span>
              <span style={{ fontSize: '14px', lineHeight: isTamil ? '1.75' : '1.45', color: '#FFFFFF' }}>
                {isTamil ? currentQ.reasonTa : currentQ.reasonEn}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* OPTIONS CONTAINER (44px+ touch targets with ASPIRE1 tactile physics) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
        {(isTamil ? currentQ.optionsTa : currentQ.optionsEn).map((optText, optIdx) => {
          const letter = ['A', 'B', 'C', 'D', 'E'][optIdx] || String.fromCharCode(65 + optIdx);
          const isSelected = selectedOpt === optIdx;
          const isCorrect = optIdx === currentQ.correctIndex;

          let bgColor = '#0E1424';
          let borderColor = '#000000';
          let border = '2.5px solid #000000';
          let boxShadow = '3.5px 3.5px 0px #000000';
          let letterBg = '#151C33';
          let letterColor = '#FFFFFF';

          if (isAnswered) {
            if (isCorrect) {
              bgColor = 'rgba(59, 202, 109, 0.18)';
              borderColor = '#3BCA6D';
              boxShadow = '3.5px 3.5px 0px #000000';
              letterBg = '#3BCA6D';
              letterColor = '#000000';
            } else if (isSelected) {
              bgColor = 'rgba(255, 87, 87, 0.18)';
              borderColor = '#FF5757';
              boxShadow = '3.5px 3.5px 0px #000000';
              letterBg = '#FF5757';
              letterColor = '#FFFFFF';
            }
          }

          return (
            <button
              key={optIdx}
              onClick={() => handleSelectOption(optIdx)}
              disabled={isAnswered}
              data-no-arcade-sound="true"
              className={"practice-option-btn " + (!isAnswered ? "card-3d-hover" : "")}
              style={{
                backgroundColor: bgColor,
                borderColor: borderColor,
                border: border,
                boxShadow: boxShadow,
                cursor: isAnswered ? 'default' : 'pointer',
              }}
            >
              <div
                className="font-mono"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  backgroundColor: letterBg,
                  color: letterColor,
                  border: '2px solid #000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '13px',
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                {letter}
              </div>
              <span
                style={{
                  fontSize: '14.5px',
                  lineHeight: isTamil ? '1.75' : '1.45',
                  fontWeight: isSelected || (isAnswered && isCorrect) ? 800 : 600,
                  flex: 1,
                  color: isAnswered && isCorrect ? '#3BCA6D' : isAnswered && isSelected ? '#FF5757' : '#FFFFFF',
                }}
              >
                {optText}
              </span>
              {isAnswered && isCorrect && (
                <Check size={18} className="text-emerald-400 stroke-[3] shrink-0" />
              )}
              {isAnswered && isSelected && !isCorrect && (
                <X size={18} className="text-rose-400 stroke-[3] shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* 3-TIER DIAGNOSTIC FEEDBACK & POST-ATTEMPT ACTION BAR */}
      {isAnswered && currentEval && (
        <div
          className="codedex-card-raised"
          style={{
            backgroundColor: currentEval.isCorrect ? '#0B1A12' : '#1A0B0E',
            border: '2.5px solid #000000',
            borderLeft: !currentEval.isCorrect ? '6px solid #FF5757' : '6px solid #3BCA6D',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '24px',
            animation: 'fadeIn 0.25s ease',
            cursor: 'default',
          }}
        >
          {/* Status Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <span style={{ fontSize: '18px' }}>{currentEval.isCorrect ? '✨' : '💡'}</span>
            <span
              className="codedex-pill"
              style={{
                fontSize: '13px',
                fontWeight: 900,
                background: currentEval.isCorrect ? '#143823' : '#381419',
                color: currentEval.isCorrect ? '#3BCA6D' : '#FF5757',
                border: '1.5px solid #000000',
                boxShadow: '1.5px 1.5px 0px #000000',
                padding: '3px 10px',
                borderRadius: '6px',
              }}
            >
              {currentEval.isCorrect
                ? (isUiTamil ? 'சரியான பதில்!' : 'Correct Answer!')
                : (isUiTamil ? 'கவனம் தேவைப்படும் பகுதி' : (currentEval.diagnosedMistake?.reasonEn || 'Concept Diagnosis'))}
            </span>
          </div>

          {/* Tier 1: Detailed Answer Explanation */}
          <div style={{ marginBottom: '14px' }}>
            <span
              className="font-headline"
              style={{ fontSize: '11px', fontWeight: 900, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '4px' }}
            >
              {isUiTamil ? 'விளக்கம்' : 'EXPLANATION'}
            </span>
            <p style={{ fontSize: '13.5px', lineHeight: isTamil ? '1.75' : '1.5', color: '#FFFFFF', margin: 0 }}>
              {isTamil ? currentEval.explanationTa : currentEval.explanationEn}
            </p>
          </div>

          {/* Tier 2: Key Concept */}
          {currentEval.keyConceptEn && (
            <div
              style={{
                backgroundColor: '#151C33',
                border: '2px solid #000000',
                borderLeft: '4px solid var(--codedex-gold, #FFC759)',
                boxShadow: '2px 2px 0px #000000',
                padding: '12px 14px',
                borderRadius: '8px',
                marginBottom: '14px',
              }}
            >
              <span className="font-headline" style={{ fontSize: '11px', fontWeight: 900, color: 'var(--codedex-gold, #FFC759)', display: 'block', marginBottom: '2px' }}>
                {isUiTamil ? 'முக்கியக் கருத்து' : 'KEY CONSTITUTIONAL CONCEPT'}
              </span>
              <p style={{ fontSize: '13px', color: '#FFFFFF', margin: 0, lineHeight: isTamil ? '1.75' : '1.4' }}>
                {isTamil ? currentEval.keyConceptTa : currentEval.keyConceptEn}
              </p>
            </div>
          )}

          {/* Tier 3: Common Trap (Why candidates fail here) */}
          {currentEval.commonTrapEn && (
            <div
              style={{
                backgroundColor: '#2A1014',
                border: '2px solid #000000',
                borderLeft: '4px solid #FF5757',
                boxShadow: '2px 2px 0px #000000',
                padding: '12px 14px',
                borderRadius: '8px',
                marginBottom: '16px',
              }}
            >
              <span className="font-headline" style={{ fontSize: '11px', fontWeight: 900, color: '#FF5757', display: 'block', marginBottom: '2px' }}>
                {isUiTamil ? 'தேர்வாணைய பொறி (Common Trap)' : "EXAMINER'S TRAP"}
              </span>
              <p style={{ fontSize: '13px', color: '#FFFFFF', margin: 0, lineHeight: isTamil ? '1.75' : '1.4' }}>
                {isTamil ? currentEval.commonTrapTa : currentEval.commonTrapEn}
              </p>
            </div>
          )}

          {/* STAGE 3 POST-ATTEMPT ACTION BUTTONS: [Teach Me This], [Practice Similar], [Add to Revision] */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', paddingTop: '14px', borderTop: '2px solid #000000' }}>
            <button
              onClick={handleOpenTeachMe}
              className="codedex-btn codedex-btn-gold"
              style={{
                fontSize: '12px',
                padding: '8px 14px',
                borderRadius: '8px',
                border: '2px solid #000000',
                boxShadow: '2.5px 2.5px 0px #000000',
              }}
            >
              <span>💡</span>
              <span>{isUiTamil ? 'இந்த வினாவிலிருந்து கற்றுக்கொள்' : 'Teach Me This'}</span>
            </button>

            <button
              onClick={handlePracticeSimilar}
              disabled={similarLoading}
              className="codedex-btn codedex-btn-cyan"
              style={{
                fontSize: '12px',
                padding: '8px 14px',
                borderRadius: '8px',
                border: '2px solid #000000',
                boxShadow: '2.5px 2.5px 0px #000000',
                opacity: similarLoading ? 0.6 : 1,
              }}
            >
              <span>🔄</span>
              <span>{similarLoading ? (isUiTamil ? 'உருவாக்குகிறது...' : 'Loading...') : (isUiTamil ? 'இதே போன்ற வினா பயிற்சி' : 'Practice Similar')}</span>
            </button>

            <button
              onClick={handleAddToRevision}
              className="codedex-btn codedex-btn-dark"
              style={{
                fontSize: '12px',
                padding: '8px 14px',
                borderRadius: '8px',
                border: '2px solid #000000',
                boxShadow: '2.5px 2.5px 0px #000000',
                color: '#FFFFFF',
              }}
            >
              <span>📅</span>
              <span>{isUiTamil ? 'மீளாய்வில் சேர்' : 'Add to Revision'}</span>
            </button>

            {!currentEval.isCorrect && (
              <button
                onClick={() => {
                  arcadeAudio.play('pop');
                  arcadeAudio.haptic('medium');
                  if (openAiTeacher) {
                    openAiTeacher({
                      entryPoint: 'RETEST',
                      questionId: currentQ.id,
                      questionText: isTamil ? currentQ.questionTa : currentQ.questionEn,
                      topicId: currentQ.topicId,
                      topicTitle: currentQ.topicId,
                      unitId: currentQ.unitId,
                      subjectId: currentQ.subject,
                      conceptId: currentQ.concept || currentQ.topicId,
                      conceptTitle: currentQ.concept || currentQ.topicId,
                      language: isTamil ? 'ta' : 'en',
                    });
                  } else {
                    handleStartRetest(currentQ.concept);
                  }
                }}
                className="codedex-btn codedex-btn-green"
                style={{
                  fontSize: '12px',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                }}
              >
                <span>🎯</span>
                <span>{isUiTamil ? 'உடனடி மறுதேர்வு' : 'Quick Retest'}</span>
              </button>
            )}
          </div>

          {/* Revision Notice Banner */}
          {revisionNotice && (
            <div
              style={{
                marginTop: '12px',
                padding: '10px 14px',
                borderRadius: '10px',
                backgroundColor: 'rgba(214, 168, 79, 0.12)',
                border: '1px solid rgba(214, 168, 79, 0.35)',
                borderBottom: '2.5px solid #9D7528',
                color: 'var(--accent-gold)',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              ✓ {revisionNotice}
            </div>
          )}
        </div>
      )}

      {/* RETEST MODAL / DRAWER */}
      {retestActive && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            className="practice-3d-card"
            style={{
              width: '100%',
              maxWidth: '620px',
              backgroundColor: '#121217',
              border: '1px solid rgba(214, 168, 79, 0.45)',
              borderBottom: '4px solid #9D7528',
              borderRadius: '22px',
              padding: '24px',
              boxShadow: '0 24px 48px rgba(0, 0, 0, 0.7)',
              maxHeight: '90vh',
              overflowY: 'auto',
              cursor: 'default',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>🎯</span>
                <span className="font-headline" style={{ fontSize: '15px', fontWeight: 800, color: 'var(--accent-gold)', textTransform: 'uppercase' }}>
                  {isUiTamil ? 'கருத்து மறுதேர்வு' : 'Concept Retest Drill'}
                </span>
              </div>
              <button
                onClick={handleCloseRetest}
                className="practice-action-btn-3d"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#888899',
                  width: '40px',
                  height: '40px',
                  minWidth: '40px',
                  minHeight: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
                aria-label="Close retest"
              >
                <X size={18} />
              </button>
            </div>

            {retestLoading || !retestQuestion ? (
              <div style={{ padding: '40px', textAlign: 'center' }}>
                <div style={{ display: 'inline-block', width: '36px', height: '36px', border: '3px solid var(--accent-gold)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                <p className="font-headline" style={{ fontSize: '13px', color: '#AAAAAA', marginTop: '14px' }}>
                  {isUiTamil ? 'மறுதேர்வு வினா தயாராகிறது...' : 'Generating concept verification retest...'}
                </p>
              </div>
            ) : (
              <div>
                <span
                  className="font-headline"
                  style={{
                    display: 'inline-block',
                    fontSize: '10px',
                    fontWeight: 800,
                    padding: '3px 8px',
                    borderRadius: '6px',
                    backgroundColor: 'rgba(96, 165, 250, 0.15)',
                    border: '1px solid rgba(96, 165, 250, 0.3)',
                    color: '#93C5FD',
                    marginBottom: '10px',
                  }}
                >
                  AI PRACTICE · RETEST
                </span>
                <h3 style={{ fontSize: '16.5px', fontWeight: 700, margin: '0 0 16px 0', lineHeight: 1.5 }}>
                  {isTamil ? retestQuestion.questionTa : retestQuestion.questionEn}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                  {(isTamil ? retestQuestion.optionsTa : retestQuestion.optionsEn).map((opt, idx) => {
                    const isChosen = retestSelectedOpt === idx;
                    const isRight = idx === retestQuestion.correctIndex;

                    let bg = 'rgba(255, 255, 255, 0.04)';
                    let border = 'rgba(255, 255, 255, 0.1)';
                    let borderBottom = '3px solid rgba(0, 0, 0, 0.5)';
                    if (retestSelectedOpt !== null) {
                      if (isRight) {
                        bg = 'rgba(74, 222, 128, 0.15)';
                        border = '#4ADE80';
                        borderBottom = '3px solid #16A34A';
                      } else if (isChosen) {
                        bg = 'rgba(239, 68, 68, 0.15)';
                        border = '#EF4444';
                        borderBottom = '3px solid #B91C1C';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleRetestAnswer(idx)}
                        disabled={retestSelectedOpt !== null}
                        className={"practice-option-btn " + (retestSelectedOpt === null ? "card-3d-hover" : "")}
                        style={{
                          backgroundColor: bg,
                          border: `1px solid ${border}`,
                          borderBottom: borderBottom,
                          color: '#FFFFFF',
                          cursor: retestSelectedOpt === null ? 'pointer' : 'default',
                        }}
                      >
                        <span className="font-mono" style={{ fontWeight: 800, color: 'var(--accent-gold)' }}>
                          {(['A', 'B', 'C', 'D', 'E'][idx] || String.fromCharCode(65 + idx))}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {retestStatus === 'PASSED' && (
                  <div
                    style={{
                      padding: '16px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(74, 222, 128, 0.15)',
                      border: '1px solid rgba(74, 222, 128, 0.4)',
                      borderBottom: '3px solid #16A34A',
                      color: '#4ADE80',
                      marginBottom: '16px',
                    }}
                  >
                    <div className="font-headline" style={{ fontWeight: 800, fontSize: '15px', marginBottom: '4px' }}>
                      🎉 {isUiTamil ? 'மறுதேர்வில் வெற்றி! தவறு மீட்கப்பட்டது.' : 'Retest Passed! Mistake Redeemed.'}
                    </div>
                    <p style={{ fontSize: '12.5px', margin: 0, color: 'rgba(255, 255, 255, 0.88)' }}>
                      {isUiTamil
                        ? 'கோட்பாடு தெளிவாகப் புரிந்துகொள்ளப்பட்டது. உங்கள் நூலகப் புத்தக நிலை மீட்டெடுக்கப்பட்டது.'
                        : 'Concept understood accurately. Your Smart Library book state is safe.'}
                    </p>
                  </div>
                )}

                {retestStatus === 'FAILED' && (
                  <div
                    style={{
                      padding: '16px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(239, 68, 68, 0.15)',
                      border: '1px solid rgba(239, 68, 68, 0.4)',
                      borderBottom: '3px solid #B91C1C',
                      color: '#FFA8A8',
                      marginBottom: '16px',
                    }}
                  >
                    <div className="font-headline" style={{ fontWeight: 800, fontSize: '15px', marginBottom: '4px' }}>
                      ⚠️ {isUiTamil ? 'இன்னும் தெளிவு தேவைப்படுகிறது.' : 'Concept still requires review.'}
                    </div>
                    <p style={{ fontSize: '12.5px', margin: 0, color: 'rgba(255, 255, 255, 0.88)' }}>
                      {retestQuestion.explanationEn}
                    </p>
                  </div>
                )}

                {retestSelectedOpt !== null && (
                  <button
                    onClick={handleCloseRetest}
                    className="btn-3d-gold"
                    style={{
                      width: '100%',
                      height: '48px',
                      fontSize: '14px',
                    }}
                  >
                    {isUiTamil ? 'பயிற்சிக்குத் திரும்பு' : 'Return to Practice Session'}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TEACH ME MODAL */}
      <TeachMeModal
        concept={teachMeConcept}
        subject={currentQ?.subject || 'Civil Services Preparation'}
        unit={currentQ?.unitId || '4'}
        topic={currentQ?.topicId || ''}
        questionContext={teachMeContext}
        isOpen={teachMeOpen}
        onClose={() => setTeachMeOpen(false)}
        onRetestRequested={(c) => {
          setTeachMeOpen(false);
          handleStartRetest(c);
        }}
      />

      {/* Bottom Floating Navigation Bar (ASPIRE1 Tactical Dock) */}
      {isAnswered && (
        <div
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'rgba(14, 20, 36, 0.96)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderTop: '2.5px solid #000000',
            boxShadow: '0 -4px 0px #000000',
            padding: '12px 20px',
            display: 'flex',
            justifyContent: 'center',
            zIndex: 40,
          }}
        >
          <button
            onClick={handleNext}
            className="codedex-btn codedex-btn-green"
            style={{
              width: '100%',
              maxWidth: '520px',
              height: '48px',
              fontSize: '14px',
              fontWeight: 900,
              gap: '8px',
              borderRadius: '12px',
              border: '2px solid #000000',
              boxShadow: '3.5px 3.5px 0px #000000',
              justifyContent: 'center',
            }}
          >
            <span>
              {currentIndex < questions.length - 1
                ? (isUiTamil ? 'அடுத்த வினா' : 'Next Question')
                : (isUiTamil ? 'முடிவுகளைக் காண்க' : 'Complete Session')}
            </span>
            <span>→</span>
          </button>
        </div>
      )}
    </div>
  );
};
