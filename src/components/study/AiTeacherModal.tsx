/**
 * ASPIRE1 — UNIFIED AI TEACHER EXPERIENCE MODAL (STAGE 5)
 *
 * Implements a calm, learning-object dominant teacher interface:
 * - NOT a generic chatbot or giant blank chat bubbles.
 * - Contextual header showing verified syllabus provenance.
 * - Multi-hop prerequisite bottleneck alert with repair CTA.
 * - 10 dedicated teaching modes (Basics, PYQ, Mistake, Shortcuts, Compare, etc.).
 * - Progressive disclosure learning steps.
 * - Interactive single-question Quick Check with adaptive re-explanation.
 * - Spoken learning (SpeechSynthesis + SpeechRecognition) with auto-interruption.
 * - Session resume & structured session completion summary.
 * - Fully accessible (ARIA dialog, focus management, 44px+ targets).
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Sparkles,
  BookOpen,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Zap,
  ShieldCheck,
  ChevronRight,
  Layers,
  Award,
  Compass,
} from 'lucide-react';
import {
  TeacherContext,
  TeachingMode,
  TeacherStepContent,
  TeacherQuickCheck,
  TeacherSessionSummary,
  TeacherVoiceState,
} from '../../types/teacher';
import { AiTeacherService } from '../../services/aiTeacherService';
import { teacherVoiceService } from '../../services/teacherVoiceService';
import { journeyService } from '../../services/journeyService';
import { revisionService } from '../../services/revisionService';
import { BetaAnalyticsService } from '../../services/betaAnalyticsService';
import { useApp } from '../../context/AppContext';

export interface AiTeacherModalProps {
  isOpen: boolean;
  context: TeacherContext | null;
  onClose: () => void;
  onNavigateToPractice?: (topicId?: string) => void;
  onNavigateToJourney?: () => void;
}

// Aspire1 Signature Academic Palette: charcoal #121217, ivory #FDFCF7, gold #D6A84F, crimson #B52B32, sage #3E885B

export const AiTeacherModal: React.FC<AiTeacherModalProps> = ({
  isOpen,
  context,
  onClose,
  onNavigateToPractice,
  onNavigateToJourney,
}) => {
  const { uiLanguage, setUiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  // Modal focus & accessibility refs
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Teaching state
  const [activeMode, setActiveMode] = useState<TeachingMode>('EXPLAIN');
  const [openingData, setOpeningData] = useState<any>(null);
  const [lessonSteps, setLessonSteps] = useState<TeacherStepContent[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [quickCheck, setQuickCheck] = useState<TeacherQuickCheck | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quickCheckSubmitted, setQuickCheckSubmitted] = useState<boolean>(false);
  const [adaptedFeedback, setAdaptedFeedback] = useState<any>(null);
  const [sessionSummary, setSessionSummary] = useState<TeacherSessionSummary | null>(null);
  const [sessionStartTime, setSessionStartTime] = useState<number>(Date.now());
  const [socraticInput, setSocraticInput] = useState<string>('');
  const [socraticAnswered, setSocraticAnswered] = useState<boolean>(false);

  // Resume check
  const [resumePrompt, setResumePrompt] = useState<{ topicName: string; mode: TeachingMode } | null>(null);

  // Voice state
  const [voiceState, setVoiceState] = useState<TeacherVoiceState>('READY');
  const [isVoiceMuted, setIsVoiceMuted] = useState<boolean>(teacherVoiceService.getIsMuted());
  const [voiceTranscript, setVoiceTranscript] = useState<string>('');
  const [voiceSupported, setVoiceSupported] = useState<boolean>(true);

  // Focus trap & initialization
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      modalRef.current?.focus();
      document.body.style.overflow = 'hidden';

      // Track learning event
      journeyService.recordLearningEvent({
        type: 'TEACHER_OPENED',
        topicId: context?.topicId,
        unitId: context?.unitId,
        metadata: {
          entryPoint: context?.entryPoint,
          conceptId: context?.conceptId,
        },
      });

      BetaAnalyticsService.track('TEACHER_OPENED', 'ai-teacher', undefined, {
        entryPoint: context?.entryPoint || 'GLOBAL_ACTION',
        conceptId: context?.conceptId || '',
      });

      // Check for saved session
      const saved = AiTeacherService.getSavedSession();
      if (saved && !saved.isStale && saved.context?.conceptId === context?.conceptId) {
        setResumePrompt({
          topicName: saved.context.concept || saved.context.topic || 'Concept',
          mode: saved.activeMode,
        });
      } else {
        initSession(context?.entryPoint === 'MISTAKE' ? 'EXPLAIN_MISTAKE' : context?.entryPoint === 'PYQ' ? 'EXPLAIN_PYQ' : 'EXPLAIN');
      }
    } else {
      document.body.style.overflow = '';
      teacherVoiceService.stopSpeaking();
      teacherVoiceService.stopListening();
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    }
  }, [isOpen, context]);

  // Voice listeners
  useEffect(() => {
    const unsubState = teacherVoiceService.onStateChange((state, msg) => {
      setVoiceState(state);
    });

    const unsubTranscript = teacherVoiceService.onTranscript((transcript, isFinal) => {
      setVoiceTranscript(transcript);
      if (isFinal) {
        handleVoiceCommand(transcript);
      }
    });

    const caps = teacherVoiceService.getSupportState();
    setVoiceSupported(caps.speechSynthesisSupported || caps.speechRecognitionSupported);

    return () => {
      unsubState();
      unsubTranscript();
    };
  }, [activeMode, context]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const initSession = (initialMode: TeachingMode) => {
    if (!context) return;
    setResumePrompt(null);
    setActiveMode(initialMode);
    setSessionStartTime(Date.now());
    setCurrentStepIndex(0);
    setSelectedOption(null);
    setQuickCheckSubmitted(false);
    setAdaptedFeedback(null);
    setSessionSummary(null);
    setSocraticAnswered(false);

    const opening = AiTeacherService.generateOpening(context, uiLanguage);
    setOpeningData(opening);

    const content = AiTeacherService.getTeachingContent(initialMode, context, uiLanguage);
    setLessonSteps(content.steps);
    setQuickCheck(content.quickCheck || null);

    // Save session in background
    AiTeacherService.saveActiveSession(context, initialMode, 0);

    // Speak initial explanation if voice is unmuted
    if (!isVoiceMuted && content.steps[0]) {
      const speechText = isTamil ? content.steps[0].explanationTa : content.steps[0].explanationEn;
      teacherVoiceService.speak(speechText, isTamil ? 'ta' : 'en');
    }
  };

  const switchMode = (mode: TeachingMode) => {
    if (!context) return;
    teacherVoiceService.stopSpeaking();
    setActiveMode(mode);
    setCurrentStepIndex(0);
    setSelectedOption(null);
    setQuickCheckSubmitted(false);
    setAdaptedFeedback(null);
    setSocraticAnswered(false);

    const content = AiTeacherService.getTeachingContent(mode, context, uiLanguage);
    setLessonSteps(content.steps);
    setQuickCheck(content.quickCheck || null);

    AiTeacherService.saveActiveSession(context, mode, 0);

    // Record event
    if (mode === 'EXPLAIN_PYQ') {
      journeyService.recordLearningEvent({
        type: 'TEACHER_PYQ_EXPLAINED',
        topicId: context.topicId,
        unitId: context.unitId,
      });
    } else if (mode === 'EXPLAIN_MISTAKE') {
      journeyService.recordLearningEvent({
        type: 'TEACHER_MISTAKE_EXPLAINED',
        topicId: context.topicId,
        unitId: context.unitId,
      });
    } else {
      journeyService.recordLearningEvent({
        type: 'TEACHER_REEXPLAINED',
        topicId: context.topicId,
        unitId: context.unitId,
        metadata: { mode },
      });
    }

    if (!isVoiceMuted && content.steps[0]) {
      const text = isTamil ? content.steps[0].explanationTa : content.steps[0].explanationEn;
      teacherVoiceService.speak(text, isTamil ? 'ta' : 'en');
    }
  };

  const handleNextStep = () => {
    if (currentStepIndex < lessonSteps.length - 1) {
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      if (context) {
        AiTeacherService.saveActiveSession(context, activeMode, nextIndex);
      }

      if (!isVoiceMuted && lessonSteps[nextIndex]) {
        const text = isTamil ? lessonSteps[nextIndex].explanationTa : lessonSteps[nextIndex].explanationEn;
        teacherVoiceService.speak(text, isTamil ? 'ta' : 'en');
      }
    }
  };

  const handleOptionSelect = (index: number) => {
    if (quickCheckSubmitted) return;
    setSelectedOption(index);
  };

  const handleQuickCheckSubmit = () => {
    if (selectedOption === null || !quickCheck || !context) return;
    setQuickCheckSubmitted(true);

    const isCorrect = selectedOption === quickCheck.correctIndex;

    if (isCorrect) {
      journeyService.recordLearningEvent({
        type: 'TEACHER_QUICK_CHECK_CORRECT',
        topicId: context.topicId,
        unitId: context.unitId,
        metadata: { conceptId: quickCheck.conceptId },
      });

      if (!isVoiceMuted) {
        teacherVoiceService.speak(
          isTamil ? 'சரியான விடை! அருமையாகப் புரிந்து கொண்டீர்கள்.' : 'Excellent! That is the correct answer.',
          isTamil ? 'ta' : 'en'
        );
      }
    } else {
      journeyService.recordLearningEvent({
        type: 'TEACHER_QUICK_CHECK_INCORRECT',
        topicId: context.topicId,
        unitId: context.unitId,
        metadata: { conceptId: quickCheck.conceptId, selectedOption },
      });

      // Section 12 & 13: Adapt explanation on mistake
      const adapted = AiTeacherService.getAdaptedExplanationOnFailure(quickCheck, selectedOption, uiLanguage);
      setAdaptedFeedback(adapted);

      if (!isVoiceMuted) {
        teacherVoiceService.speak(
          isTamil ? adapted.simplerAnalogyTa : adapted.simplerAnalogyEn,
          isTamil ? 'ta' : 'en'
        );
      }
    }
  };

  const handleFinishSession = () => {
    if (!context) return;
    teacherVoiceService.stopSpeaking();
    teacherVoiceService.stopListening();

    const summary = AiTeacherService.completeSession({
      context,
      stepsCompleted: currentStepIndex + 1,
      quickCheckPassed: quickCheckSubmitted && selectedOption === quickCheck?.correctIndex,
      startTimeMs: sessionStartTime,
    });

    setSessionSummary(summary);
  };

  const handleVoiceCommand = (transcript: string) => {
    const text = transcript.toLowerCase();
    if (text.includes('explain') || text.includes('விளக்கு')) {
      switchMode('EXPLAIN');
    } else if (text.includes('basics') || text.includes('அடிப்படை')) {
      switchMode('TEACH_FROM_BASICS');
    } else if (text.includes('shortcut') || text.includes('குறுக்குவழி')) {
      switchMode('GIVE_SHORTCUT');
    } else if (text.includes('example') || text.includes('உதாரணம்')) {
      switchMode('GIVE_EXAMPLE');
    } else if (text.includes('quiz') || text.includes('வினா')) {
      switchMode('QUIZ_ME');
    } else {
      // Stage 9: Free-form spoken doubt handling
      setSocraticInput(transcript);
      if (!isVoiceMuted) {
        teacherVoiceService.speak(
          isTamil
            ? `உங்கள் சந்தேகம்: "${transcript}". விரிவான Socratic விளக்கத்தைக் கீழே காண்க.`
            : `Understood your question: "${transcript}". Showing structured Socratic breakdown.`,
          isTamil ? 'ta' : 'en'
        );
      }
    }
  };

  const toggleVoiceMute = () => {
    const nextMuted = !isVoiceMuted;
    setIsVoiceMuted(nextMuted);
    teacherVoiceService.setMuted(nextMuted);
    if (nextMuted) {
      teacherVoiceService.stopSpeaking();
    }
  };

  const toggleMicListening = () => {
    if (voiceState === 'LISTENING') {
      teacherVoiceService.stopListening();
    } else {
      teacherVoiceService.startListening(isTamil ? 'ta' : 'en');
    }
  };

  const handleClose = () => {
    teacherVoiceService.stopSpeaking();
    teacherVoiceService.stopListening();
    onClose();
  };

  if (!isOpen || !context) return null;

  const currentStep = lessonSteps[currentStepIndex];
  const conceptName = context.concept || context.topic || 'Indian Polity';
  const bookTitle = context.bookTitle || 'Samacheer Kalvi Indian Polity';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-teacher-title"
      ref={modalRef}
      tabIndex={-1}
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
        className="w-full max-w-2xl codedex-card-raised overflow-hidden flex flex-col max-h-[92vh] text-gray-100"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '740px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '20px',
          backgroundColor: '#0A0F1D',
          border: '3px solid #000000',
          color: '#F3F4F6',
          boxShadow: '10px 10px 0px #000000',
          overflow: 'hidden',
        }}
      >
        {/* ========================================================
            1. CONTEXT HEADER & PROVENANCE BAR (Codedex 3D Neo-Brutalist)
            ======================================================== */}
        <div
          className="p-3.5 sm:p-4 bg-gradient-to-r from-[#1E1B4B] via-[#0F172A] to-[#1E293B] flex items-center justify-between"
          style={{ borderBottom: '3px solid #000000' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl bg-[#FFC759] flex items-center justify-center text-black font-black"
              style={{ border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
            >
              <BookOpen size={20} className="stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="text-[10px] font-headline font-black tracking-wider uppercase px-2.5 py-0.5 rounded-lg bg-[#FFC759] text-black"
                  style={{ border: '1.5px solid #000000', boxShadow: '1.5px 1.5px 0px #000000' }}
                >
                  AI TEACHER • {context.entryPoint.replace(/_/g, ' ')}
                </span>
                <span className="text-[11px] text-gray-300 font-semibold hidden sm:inline">
                  {openingData?.sourceTagEn || 'OFFICIAL VERIFIED CURRICULUM'}
                </span>
              </div>
              <h2 id="ai-teacher-title" className="text-sm sm:text-base font-headline font-black text-white line-clamp-1 mt-0.5">
                {conceptName}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Audio Mute/Unmute */}
            <button
              onClick={toggleVoiceMute}
              className={`codedex-btn p-2 rounded-xl transition-all ${
                isVoiceMuted
                  ? 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30'
                  : 'bg-[#FFC759]/20 text-[#FFC759] hover:bg-[#FFC759]/30'
              }`}
              style={{ border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
              title={isVoiceMuted ? 'Unmute Teacher Voice' : 'Mute Teacher Voice'}
              aria-label={isVoiceMuted ? 'Unmute Teacher Voice' : 'Mute Teacher Voice'}
            >
              {isVoiceMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>

            {/* Tap to Speak Microphone */}
            <button
              onClick={toggleMicListening}
              className={`codedex-btn p-2 rounded-xl transition-all ${
                voiceState === 'LISTENING'
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'codedex-btn-dark text-gray-300 hover:text-white'
              }`}
              style={{ border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
              title={voiceState === 'LISTENING' ? 'Listening... Tap to stop' : 'Tap to speak'}
              aria-label={voiceState === 'LISTENING' ? 'Listening... Tap to stop' : 'Tap to speak'}
            >
              {voiceState === 'LISTENING' ? <MicOff size={16} /> : <Mic size={16} />}
            </button>

            {/* Language Toggle (EN / TA) */}
            <button
              onClick={() => setUiLanguage(isTamil ? 'en' : 'ta')}
              className="codedex-btn codedex-btn-dark px-2.5 py-1 text-xs font-headline font-bold text-gray-200"
              style={{ border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
              title="Toggle English / Tamil"
              aria-label="Toggle language"
            >
              {isTamil ? 'English' : 'தமிழ்'}
            </button>

            {/* Close Modal */}
            <button
              onClick={handleClose}
              className="codedex-btn codedex-btn-dark p-2 rounded-xl text-gray-400 hover:text-white hover:border-[#FFC759] transition-all ml-1"
              style={{ border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
              aria-label="Close AI Teacher"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* ========================================================
            STAGE 9: LIVE VOICE INTERACTION & SPEECH BAR (Codedex 3D)
            ======================================================== */}
        {(voiceState === 'LISTENING' || voiceState === 'TEACHING' || voiceTranscript) && (
          <div
            className="px-4 py-2 bg-[#0F172A] flex items-center justify-between text-xs animate-fadeIn"
            style={{ borderBottom: '2px solid #000000' }}
            data-testid="voice-interaction-banner"
          >
            <div className="flex items-center gap-2.5">
              {voiceState === 'LISTENING' ? (
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                  <span className="font-headline font-bold text-rose-400">
                    {isTamil ? 'கேட்கிறது...' : 'Listening to doubt...'}
                  </span>
                </div>
              ) : voiceState === 'TEACHING' ? (
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFC759] animate-pulse" />
                  <span className="font-headline font-bold text-[#FFC759]">
                    {isTamil ? 'ஆசிரியர் குரல் பேசுகிறது...' : 'Teacher speaking...'}
                  </span>
                </div>
              ) : null}

              {voiceTranscript && (
                <span className="font-mono text-gray-200 line-clamp-1 italic text-[11px]">
                  "{voiceTranscript}"
                </span>
              )}
            </div>

            <button
              onClick={() => {
                teacherVoiceService.stop();
                setVoiceTranscript('');
              }}
              className="codedex-btn codedex-btn-dark px-2.5 py-0.5 text-gray-300 text-[10px] font-headline font-bold"
              style={{ border: '1.5px solid #000000', boxShadow: '1.5px 1.5px 0px #000000' }}
            >
              {isTamil ? 'நிறுத்து' : 'Stop Audio'}
            </button>
          </div>
        )}

        {/* ========================================================
            2. PREREQUISITE BOTTLENECK ALERT (Codedex 3D)
            ======================================================== */}
        {context.bottleneckWarning?.hasBottleneck && context.bottleneckWarning.bottleneckConcept && (
          <div
            className="bg-amber-950/70 px-4 py-2.5 flex items-center justify-between text-xs text-amber-200"
            style={{ borderBottom: '2px solid #000000' }}
          >
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-[#FFC759] shrink-0" />
              <span className="font-medium">
                {isTamil ? context.bottleneckWarning.explanationTa : context.bottleneckWarning.explanationEn}
              </span>
            </div>
            <button
              onClick={() => switchMode('TEACH_FROM_BASICS')}
              className="codedex-btn codedex-btn-gold shrink-0 px-3 py-1 text-black font-headline font-black text-[11px]"
              style={{ border: '1.5px solid #000000', boxShadow: '2px 2px 0px #000000' }}
            >
              {isTamil ? 'முன்நிபந்தனை பயில்க' : 'Repair Prerequisite'}
            </button>
          </div>
        )}

        {/* ========================================================
            3. TEACHING MODE SELECTOR BAR (Codedex 3D Neo-Brutalist)
            ======================================================== */}
        <div
          className="p-2.5 bg-[#080D1A] flex items-center gap-2 overflow-x-auto no-scrollbar"
          style={{ borderBottom: '2.5px solid #000000' }}
        >
          {(
            [
              { mode: 'EXPLAIN', labelEn: 'Explain', labelTa: 'விளக்கம்' },
              { mode: 'TEACH_FROM_BASICS', labelEn: 'From Basics', labelTa: 'அடிப்படை முதல்' },
              { mode: 'EXPLAIN_PYQ', labelEn: 'PYQ Breakdown', labelTa: 'தேர்வு வினா' },
              { mode: 'EXPLAIN_MISTAKE', labelEn: 'Mistake Repair', labelTa: 'தவறு திருத்தம்' },
              { mode: 'GIVE_SHORTCUT', labelEn: 'Shortcut', labelTa: 'குறுக்குவழி' },
              { mode: 'COMPARE_CONCEPTS', labelEn: 'Compare', labelTa: 'ஒப்பீடு' },
              { mode: 'GIVE_EXAMPLE', labelEn: 'Example', labelTa: 'உதாரணம்' },
              { mode: 'QUIZ_ME', labelEn: 'Quiz Me', labelTa: 'பயிற்சி வினா' },
              { mode: 'REVISION_MODE', labelEn: 'Revision', labelTa: 'மீள்பார்வை' },
            ] as const
          ).map((item) => (
            <button
              key={item.mode}
              onClick={() => switchMode(item.mode)}
              className={`codedex-btn px-3 py-1.5 text-xs font-headline font-black whitespace-nowrap transition-all ${
                activeMode === item.mode
                  ? 'codedex-btn-gold text-black'
                  : 'codedex-btn-dark text-gray-300'
              }`}
              style={{
                border: '2px solid #000000',
                boxShadow: activeMode === item.mode ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
              }}
            >
              {isTamil ? item.labelTa : item.labelEn}
            </button>
          ))}
        </div>

        {/* ========================================================
            4. VOICE STATUS OR TRANSCRIPT PILL
            ======================================================== */}
        {voiceState === 'LISTENING' && (
          <div
            className="px-4 py-2 bg-rose-950/40 text-xs flex items-center justify-between text-rose-300"
            style={{ borderBottom: '2px solid #000000' }}
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
              <span className="font-headline font-bold">{isTamil ? 'நான் கேட்கிறேன்... உங்கள் வினாவைக் கூறுங்கள்' : 'Listening... Speak your question naturally'}</span>
            </div>
            {voiceTranscript && <span className="text-gray-200 italic font-medium">"{voiceTranscript}"</span>}
          </div>
        )}

        {/* ========================================================
            5. MAIN LEARNING BODY (Codedex 3D)
            ======================================================== */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 sm:space-y-5 flex-1">
          {/* Resume Banner */}
          {resumePrompt && (
            <div
              className="p-3.5 rounded-xl bg-[#1E1B4B] flex items-center justify-between text-xs text-indigo-200"
              style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
            >
              <span className="font-semibold">
                {isTamil
                  ? `முந்தைய "${resumePrompt.topicName}" பாடத்தைத் தொடர விரும்புகிறீர்களா?`
                  : `Resume previous lesson on "${resumePrompt.topicName}"?`}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => initSession(resumePrompt.mode)}
                  className="codedex-btn codedex-btn-purple px-3 py-1 text-white font-headline font-bold"
                  style={{ border: '1.5px solid #000000', boxShadow: '2px 2px 0px #000000' }}
                >
                  {isTamil ? 'தொடர்க' : 'Continue'}
                </button>
                <button
                  onClick={() => initSession('EXPLAIN')}
                  className="codedex-btn codedex-btn-dark px-3 py-1 text-gray-200 font-headline font-bold"
                  style={{ border: '1.5px solid #000000', boxShadow: '2px 2px 0px #000000' }}
                >
                  {isTamil ? 'புதிதாக' : 'Start Fresh'}
                </button>
              </div>
            </div>
          )}

          {/* Opening context callout */}
          {openingData && (
            <div
              className="codedex-card p-4 space-y-1.5"
              style={{
                backgroundColor: '#0F172A',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-headline font-black text-[#FFC759] tracking-wide">
                  {isTamil ? openingData.headlineTa : openingData.headlineEn}
                </span>
                <span className="text-[10px] text-gray-300 font-bold flex items-center gap-1 bg-black/40 px-2 py-0.5 rounded border border-black">
                  <ShieldCheck size={12} className="text-emerald-400" />
                  {isTamil ? openingData.sourceTagTa : openingData.sourceTagEn}
                </span>
              </div>
              <p className="text-xs text-gray-200 leading-relaxed font-medium">
                {isTamil ? openingData.openingTa : openingData.openingEn}
              </p>
            </div>
          )}

          {/* Session Summary View (Section 17 - Codedex 3D) */}
          {sessionSummary ? (
            <div
              className="codedex-card-raised p-5 space-y-4 animate-fadeIn"
              style={{
                backgroundColor: '#0F172A',
                border: '3px solid #000000',
                boxShadow: '6px 6px 0px #000000',
              }}
            >
              <div className="flex items-center gap-3 text-emerald-400">
                <div
                  className="w-11 h-11 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-black"
                  style={{ border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
                >
                  <Award size={24} className="stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-base font-headline font-black text-white">
                    {isTamil ? 'கற்றல் அமர்வு நிறைவடைந்தது' : 'Learning Session Complete'}
                  </h3>
                  <p className="text-xs text-emerald-300 font-semibold">
                    {isTamil
                      ? `${sessionSummary.durationSeconds} விநாடிகளில் ${sessionSummary.stepsCompleted} நிலைகள் நிறைவு`
                      : `${sessionSummary.stepsCompleted} steps completed in ${sessionSummary.durationSeconds}s`}
                  </p>
                </div>
              </div>

              {/* What You Learned */}
              <div className="space-y-1.5">
                <span className="text-xs font-headline font-black text-gray-400 uppercase tracking-wider">
                  {isTamil ? 'நீங்கள் கற்றுக்கொண்டவை (What You Learned)' : 'What You Learned'}
                </span>
                <ul className="text-xs text-gray-200 space-y-1 list-disc list-inside font-medium">
                  {sessionSummary.whatLearned.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>

              {/* What You Fixed */}
              <div className="space-y-1.5">
                <span className="text-xs font-headline font-black text-gray-400 uppercase tracking-wider">
                  {isTamil ? 'சரிசெய்யப்பட்ட தவறுகள் (What You Fixed)' : 'What You Fixed'}
                </span>
                <ul className="text-xs text-emerald-200 space-y-1 list-disc list-inside font-medium">
                  {sessionSummary.whatFixed.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>

              {/* Next Action */}
              <div
                className="codedex-card p-3.5 flex items-center justify-between"
                style={{
                  backgroundColor: '#1E293B',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                }}
              >
                <div>
                  <span className="text-[10px] text-gray-400 font-headline font-bold uppercase">
                    {isTamil ? 'அடுத்த கட்ட நடவடிக்கை' : 'Recommended Next Action'}
                  </span>
                  <p className="text-sm font-headline font-bold text-white">
                    {isTamil ? sessionSummary.nextAction.titleTa : sessionSummary.nextAction.titleEn}
                  </p>
                </div>
                <button
                  onClick={() => {
                    handleClose();
                    if (onNavigateToJourney) onNavigateToJourney();
                  }}
                  className="codedex-btn codedex-btn-gold px-4 py-2 text-black font-headline font-black text-xs flex items-center gap-1.5"
                  style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
                >
                  <span>{isTamil ? sessionSummary.nextAction.ctaTextTa : sessionSummary.nextAction.ctaTextEn}</span>
                  <ArrowRight size={14} className="stroke-[3]" />
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Educational Step Card (Codedex 3D) */}
              {currentStep && (
                <div
                  className="codedex-card-raised p-5 space-y-3.5"
                  style={{
                    backgroundColor: '#0F172A',
                    border: '3px solid #000000',
                    boxShadow: '5px 5px 0px #000000',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-headline font-black text-[#FFC759] uppercase tracking-wider">
                      {isTamil ? currentStep.titleTa : currentStep.titleEn}
                    </span>
                    <span
                      className="text-[11px] font-headline font-bold text-gray-300 px-2 py-0.5 rounded bg-black/50 border border-black"
                    >
                      Step {currentStepIndex + 1} of {lessonSteps.length}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-gray-100 leading-relaxed font-normal whitespace-pre-line">
                    {isTamil ? currentStep.explanationTa : currentStep.explanationEn}
                  </p>

                  {/* Textbook citation footnote */}
                  {currentStep.sourceCitation && (
                    <div
                      className="pt-2 text-[11px] text-gray-300 flex items-center gap-1.5 font-medium"
                      style={{ borderTop: '1.5px solid #1E293B' }}
                    >
                      <ShieldCheck size={14} className="text-[#FFC759] shrink-0" />
                      <span>{currentStep.sourceCitation}</span>
                    </div>
                  )}

                  {/* Shortcut Callout if present */}
                  {currentStep.shortcutEn && (
                    <div
                      className="codedex-card p-3 rounded-xl text-xs text-amber-200 flex items-center gap-2"
                      style={{
                        backgroundColor: '#1E1B10',
                        border: '2px solid #000000',
                        boxShadow: '3px 3px 0px #000000',
                      }}
                    >
                      <Zap size={16} className="text-[#FFC759] shrink-0 fill-current" />
                      <span className="font-headline font-bold">
                        {isTamil ? currentStep.shortcutTa : currentStep.shortcutEn}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Step Navigation Controls */}
              {lessonSteps.length > 1 && currentStepIndex < lessonSteps.length - 1 && (
                <div className="flex justify-end">
                  <button
                    onClick={handleNextStep}
                    className="codedex-btn codedex-btn-dark px-4 py-2 text-white font-headline font-bold text-xs flex items-center gap-1.5"
                    style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
                  >
                    <span>{isTamil ? 'அடுத்த படி' : 'Next Step'}</span>
                    <ChevronRight size={14} className="stroke-[3]" />
                  </button>
                </div>
              )}

              {/* Socratic Question Prompt (Codedex 3D) */}
              {activeMode === 'EXPLAIN' && !socraticAnswered && (
                <div
                  className="codedex-card p-4 rounded-xl space-y-2.5"
                  style={{
                    backgroundColor: '#16192E',
                    border: '2px solid #000000',
                    boxShadow: '4px 4px 0px #000000',
                  }}
                >
                  <div className="flex items-center gap-2 text-xs font-headline font-black text-indigo-300">
                    <Lightbulb size={15} />
                    <span>{isTamil ? 'சிந்தனைக்கான கேள்வி' : 'Guided Socratic Reflection'}</span>
                  </div>
                  <p className="text-xs text-gray-200 italic font-medium">
                    {isTamil
                      ? 'தொடர்வதற்கு முன்: கருத்துரிமையைப் பாதுகாக்க ஒரு குடிமகன் 10 ஆண்டுகள் கீழ் நீதிமன்றங்களில் காத்திருக்க நேர்ந்தால் என்னவாகும்?'
                      : 'Before we continue: what do you think would happen if a citizen had to wait 10 years in lower courts to protect their freedom of speech?'}
                  </p>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={socraticInput}
                      onChange={(e) => setSocraticInput(e.target.value)}
                      placeholder={isTamil ? 'உங்கள் கருத்தைக் கூறவும்...' : 'Your thought in brief...'}
                      className="flex-1 bg-[#0B0F19] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#FFC759]"
                      style={{ border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
                    />
                    <button
                      onClick={() => setSocraticAnswered(true)}
                      className="codedex-btn codedex-btn-purple px-3 py-1.5 text-white font-headline font-bold text-xs"
                      style={{ border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
                    >
                      {isTamil ? 'பதில்' : 'Submit'}
                    </button>
                    {/* Student control first: Just explain it */}
                    <button
                      onClick={() => setSocraticAnswered(true)}
                      className="codedex-btn codedex-btn-dark px-3 py-1.5 text-gray-300 text-xs font-headline font-bold"
                      style={{ border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
                    >
                      {isTamil ? 'நேரடியாக விளக்கு' : 'Just Explain'}
                    </button>
                  </div>
                </div>
              )}

              {/* Interactive Quick Check Card (Codedex 3D) */}
              {quickCheck && (
                <div
                  className="codedex-card-raised p-5 space-y-4"
                  style={{
                    backgroundColor: '#0E1626',
                    border: '3px solid #000000',
                    boxShadow: '6px 6px 0px #000000',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <HelpCircle size={18} className="text-[#FFC759]" />
                      <span className="text-xs font-headline font-black text-white uppercase tracking-wider">
                        {isTamil ? 'விரைவு சரிபார்ப்பு (Quick Check)' : 'Quick Check — 1 Question'}
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-300 font-bold bg-black/40 px-2 py-0.5 rounded border border-black">
                      {isTamil ? 'இப்போது கற்ற பகுதியைச் சோதிக்கவும்' : 'Tests concept just taught'}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-headline font-bold text-gray-100 leading-relaxed whitespace-pre-line">
                    {isTamil ? quickCheck.questionTa : quickCheck.questionEn}
                  </p>

                  {/* Options */}
                  <div className="space-y-2.5">
                    {(isTamil ? quickCheck.optionsTa : quickCheck.optionsEn).map((opt, idx) => {
                      const isSelected = selectedOption === idx;
                      const isCorrect = idx === quickCheck.correctIndex;
                      let optionBg = '#141B2D';
                      let optionShadow = '3px 3px 0px #000000';
                      let optionTextColor = 'text-gray-200';
                      let badgeBg = 'bg-black/40';
                      let badgeColor = 'text-gray-300';

                      if (quickCheckSubmitted) {
                        if (isCorrect) {
                          optionBg = '#064E3B';
                          optionTextColor = 'text-emerald-100 font-bold';
                          optionShadow = '5px 5px 0px #000000';
                          badgeBg = 'bg-emerald-400';
                          badgeColor = 'text-black';
                        } else if (isSelected && !isCorrect) {
                          optionBg = '#881337';
                          optionTextColor = 'text-rose-100 font-bold';
                          optionShadow = '5px 5px 0px #000000';
                          badgeBg = 'bg-rose-500';
                          badgeColor = 'text-white';
                        } else {
                          optionBg = '#0B0F19';
                          optionTextColor = 'text-gray-500 opacity-60';
                        }
                      } else if (isSelected) {
                        optionBg = '#2A2008';
                        optionTextColor = 'text-amber-100 font-bold';
                        optionShadow = '4px 4px 0px #000000';
                        badgeBg = 'bg-[#FFC759]';
                        badgeColor = 'text-black';
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => handleOptionSelect(idx)}
                          disabled={quickCheckSubmitted}
                          className={`codedex-card w-full p-3 text-left text-xs transition-all flex items-start gap-3 active:translate-x-[1px] active:translate-y-[1px] ${optionTextColor}`}
                          style={{
                            backgroundColor: optionBg,
                            border: '2px solid #000000',
                            boxShadow: optionShadow,
                            transform: isSelected ? 'translate(-1px, -1px)' : 'none',
                          }}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg ${badgeBg} border-2 border-black flex items-center justify-center text-[11px] font-black shrink-0 ${badgeColor}`}
                            style={{ boxShadow: '1.5px 1.5px 0px #000000' }}
                          >
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="leading-snug mt-0.5">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Submit / Action button */}
                  {!quickCheckSubmitted ? (
                    <button
                      onClick={handleQuickCheckSubmit}
                      disabled={selectedOption === null}
                      className={`codedex-btn w-full py-2.5 font-headline font-black text-xs transition-all ${
                        selectedOption !== null
                          ? 'codedex-btn-gold text-black'
                          : 'codedex-btn-dark text-gray-500 cursor-not-allowed opacity-50'
                      }`}
                      style={{ border: '2px solid #000000', boxShadow: '4px 4px 0px #000000' }}
                    >
                      {isTamil ? 'விடையைச் சரிபார்க்கவும்' : 'Check My Understanding'}
                    </button>
                  ) : (
                    /* Instant pedagogical feedback */
                    <div className="space-y-3 pt-2">
                      <div
                        className={`codedex-card p-3.5 text-xs leading-relaxed ${
                          selectedOption === quickCheck.correctIndex
                            ? 'bg-emerald-950/60 text-emerald-200'
                            : 'bg-rose-950/60 text-rose-200'
                        }`}
                        style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
                      >
                        <p className="font-headline font-black">
                          {selectedOption === quickCheck.correctIndex
                            ? isTamil
                              ? 'சரியான விடை! (Correct)'
                              : 'Outstanding! Correct.'
                            : isTamil
                            ? 'சரியான விடை அல்ல.'
                            : 'Not quite right.'}
                        </p>
                        <p className="mt-1 text-gray-200 font-medium">
                          {isTamil ? quickCheck.explanationTa : quickCheck.explanationEn}
                        </p>
                      </div>

                      {/* Adapted explanation if incorrect */}
                      {adaptedFeedback && (
                        <div
                          className="codedex-card p-3.5 text-xs text-amber-200 space-y-1.5"
                          style={{
                            backgroundColor: '#251A08',
                            border: '2px solid #000000',
                            boxShadow: '3px 3px 0px #000000',
                          }}
                        >
                          <span className="font-headline font-black flex items-center gap-1.5 text-[#FFC759]">
                            <Lightbulb size={15} />
                            {isTamil ? 'எளிய ஒப்புமை வழிகாட்டல்' : 'Simpler Concept Analogy'}
                          </span>
                          <p className="font-medium">{isTamil ? adaptedFeedback.simplerAnalogyTa : adaptedFeedback.simplerAnalogyEn}</p>
                        </div>
                      )}

                      {/* Finish session button */}
                      <button
                        onClick={handleFinishSession}
                        className="codedex-btn codedex-btn-gold w-full py-2.5 text-black font-headline font-black text-xs flex items-center justify-center gap-1.5"
                        style={{ border: '2px solid #000000', boxShadow: '4px 4px 0px #000000' }}
                      >
                        <span>{isTamil ? 'அமர்வை நிறைவு செய்து சுருக்கம் காண்க' : 'Finish Lesson & View Summary'}</span>
                        <ArrowRight size={14} className="stroke-[3]" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* ========================================================
            6. FOOTER: CONTEXTUAL ACTIONS & EXIT (Codedex 3D)
            ======================================================== */}
        {!sessionSummary && (
          <div
            className="p-3.5 bg-[#080D1A] flex items-center justify-between"
            style={{ borderTop: '2.5px solid #000000' }}
          >
            <div className="flex items-center gap-2">
              <button
                onClick={() => switchMode('QUIZ_ME')}
                className="codedex-btn codedex-btn-dark px-3 py-1.5 text-gray-200 text-xs font-headline font-bold"
                style={{ border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
              >
                {isTamil ? 'பயிற்சி வினா' : 'Practice Similar'}
              </button>
              <button
                onClick={() => switchMode('RETEST_ME')}
                className="codedex-btn codedex-btn-dark px-3 py-1.5 text-gray-200 text-xs font-headline font-bold"
                style={{ border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
              >
                {isTamil ? 'மறுபயிற்சி' : 'Retest Me'}
              </button>
            </div>

            <button
              onClick={handleFinishSession}
              className="codedex-btn codedex-btn-gold px-4 py-2 text-black font-headline font-black text-xs"
              style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
            >
              {isTamil ? 'அமர்வை நிறைவு செய்க' : 'Wrap Up Lesson'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
