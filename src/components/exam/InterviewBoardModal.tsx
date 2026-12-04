import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Users,
  Award,
  ShieldAlert,
  Clock,
  Sparkles,
  BookOpen,
  Send,
  RotateCcw,
  Printer,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  Play,
  Pause,
  X,
  FileCheck2,
  Scale,
  HeartHandshake,
  MessageSquare,
  HelpCircle,
  Landmark,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
} from 'lucide-react';
import { bilingualAudioEngine, AudioPersona } from '../../services/bilingualAudioEngine';
import {
  TNPSC_BOARD_MEMBERS,
  TNPSC_INTERVIEW_SCENARIOS,
  InterviewScenario,
  InterviewEvaluationResult,
  evaluateInterviewAnswer,
} from '../../data/interviewBoardData';

interface InterviewBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const InterviewBoardModal: React.FC<InterviewBoardModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    TNPSC_INTERVIEW_SCENARIOS[0].id
  );
  const [examType, setExamType] = useState<'group1' | 'group2'>('group1');
  const [activeLang, setActiveLang] = useState<'ta' | 'en'>('ta');
  const isTa = activeLang === 'ta';
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [activeMemberTab, setActiveMemberTab] = useState<string>('chairperson');
  const [timerSeconds, setTimerSeconds] = useState<number>(180); // 3 minutes standard per question
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [evaluationResult, setEvaluationResult] = useState<InterviewEvaluationResult | null>(null);
  const [isSpeakingQuestion, setIsSpeakingQuestion] = useState<boolean>(false);
  const [validationNotice, setValidationNotice] = useState<string | null>(null);

  // Live Speech Recognition (Microphone dictation) state
  const [isListening, setIsListening] = useState<boolean>(false);
  const [speechSupported, setSpeechSupported] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);

  // Check Web Speech API support
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        setSpeechSupported(true);
        const recog = new SpeechRecognition();
        recog.continuous = true;
        recog.interimResults = true;
        recog.lang = activeLang === 'ta' ? 'ta-IN' : 'en-IN';

        recog.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              const text = event.results[i][0].transcript;
              setUserAnswer((prev) => (prev ? `${prev} ${text}` : text));
            } else {
              currentTranscript += event.results[i][0].transcript;
            }
          }
        };

        recog.onerror = (e: any) => {
          console.warn('Speech recognition error:', e);
          setIsListening(false);
        };

        recog.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recog;
      }
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, [activeLang]);

  // Toggle live microphone dictation
  const toggleListening = () => {
    setValidationNotice(null);
    if (!recognitionRef.current) {
      setValidationNotice(
        activeLang === 'ta'
          ? 'இந்த உலாவியில் பேச்சுணர்தல் வசதி (Speech Recognition) ஆதரிக்கப்படவில்லை. Chrome அல்லது Edge உலாவியைப் பயன்படுத்தவும்.'
          : 'Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.'
      );
      return;
    }

    if (isListening) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.lang = activeLang === 'ta' ? 'ta-IN' : 'en-IN';
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.warn('Failed to start speech recognition:', err);
      }
    }
  };

  // Subscribe to audio engine state
  useEffect(() => {
    const unsub = bilingualAudioEngine.subscribe((state) => {
      setIsSpeakingQuestion(state.isSpeaking);
    });
    return () => {
      unsub();
      bilingualAudioEngine.stop();
    };
  }, []);

  // Stop speech when scenario changes or member tab changes
  useEffect(() => {
    bilingualAudioEngine.stop();
  }, [selectedScenarioId, activeMemberTab, activeLang]);

  const handleToggleSpeakQuestion = (questionText: string) => {
    if (isSpeakingQuestion) {
      bilingualAudioEngine.stop();
    } else {
      let persona: AudioPersona = 'STANDARD_NARRATOR';
      if (activeMemberTab === 'chairperson') persona = 'IAS_CHAIR';
      else if (activeMemberTab === 'academic') persona = 'ACADEMIC';
      else if (activeMemberTab === 'psychologist') persona = 'PSYCHOLOGIST';

      bilingualAudioEngine.speak(questionText, {
        language: activeLang,
        persona,
      });
    }
  };

  const scenario: InterviewScenario = useMemo(() => {
    return (
      TNPSC_INTERVIEW_SCENARIOS.find((s) => s.id === selectedScenarioId) ||
      TNPSC_INTERVIEW_SCENARIOS[0]
    );
  }, [selectedScenarioId]);

  // Reset state on scenario change
  useEffect(() => {
    setTimerSeconds(180);
    setIsTimerRunning(false);
    setEvaluationResult(null);
    setUserAnswer('');
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListening(false);
    }
  }, [selectedScenarioId, examType]);

  // Countdown timer
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  if (!isOpen && !asPage) return null;

  const wordCount = userAnswer.trim()
    ? userAnswer.trim().split(/\s+/).filter(Boolean).length
    : 0;

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEvaluate = () => {
    if (!userAnswer.trim()) {
      setValidationNotice(
        activeLang === 'ta'
          ? 'தயவுசெய்து உங்கள் பதிலை விவரிக்கவும் அல்லது பேசவும்.'
          : 'Please present your spoken or typed answer to the Board before requesting evaluation.'
      );
      return;
    }
    setValidationNotice(null);
    const result = evaluateInterviewAnswer(selectedScenarioId, userAnswer, examType);
    setEvaluationResult(result);
  };

  const handleLoadModelAnswer = () => {
    if (activeLang === 'ta') {
      const model = scenario.modelAnswerTa;
      setUserAnswer(
        `1. உடனடி கள நடவடிக்கை:\n${model.immediateAction}\n\n2. சட்டப்பூர்வ & அரசியலமைப்பு அடிப்படை:\n${model.constitutionalLegalBasis}\n\n3. துறைசார் ஒருங்கிணைப்பு:\n${model.stakeholderCoordination}\n\n4. நீண்டகால தீர்வு:\n${model.longTermPolicy}`
      );
    } else {
      const model = scenario.modelAnswerEn;
      setUserAnswer(
        `1. Immediate Executive Action:\n${model.immediateAction}\n\n2. Constitutional & Statutory Grounding:\n${model.constitutionalLegalBasis}\n\n3. Inter-Agency Coordination:\n${model.stakeholderCoordination}\n\n4. Long-Term Policy Remedy:\n${model.longTermPolicy}`
      );
    }
    setEvaluationResult(null);
  };

  const handleInsertTemplate = () => {
    const template =
      activeLang === 'ta'
        ? `[அறிமுகம் & நிலைப்பாடு]
ஐயா/அம்மா, இது மிகவும் முக்கியமான நிர்வாகச் சவால். ஒரு பொறுப்புள்ள அதிகாரியாக எனது நடவடிக்கைகள் பின்வருமாறு:

1. உடனடி கள நடவடிக்கை (Immediate Action):
• 

2. சட்டப்பூர்வ அடிப்படை (Constitutional & Statutory Basis):
• சம்பந்தப்பட்ட சட்டம் மற்றும் அரசியலமைப்புச் சரத்து: 

3. துறைசார் ஒருங்கிணைப்பு & சமாதானப் பேச்சுவார்த்தை:
• மாவட்ட ஆட்சியர் மற்றும் காவல்துறையுடன் ஒருங்கிணைப்பு: 

4. நீண்டகால தீர்வு (Long-Term Measure):
• எதிர்காலத்தில் இதுபோன்ற நிகழ்வுகளைத் தவிர்க்கும் கட்டமைப்பு:`
        : `[Introductory Stance]
Respected Chairperson and Members of the Board, this is a delicate administrative challenge requiring both firm procedural discipline and human empathy.

1. Immediate Field Directive:
• 

2. Statutory and Constitutional Grounding:
• Relevant Act / Section & Fundamental Rights: 

3. Multi-Stakeholder Coordination:
• Consultation with District Magistrate, SP, and Community Representatives: 

4. Permanent Systemic Safeguard:
• Policy mechanism to prevent recurrence:`;
    setUserAnswer(template);
  };

  const handlePrintCertificate = () => {
    window.print();
  };

  return (
    <div
      style={asPage ? {
        width: '100%',
        maxWidth: '1360px',
        margin: '0 auto',
        padding: '16px 16px 100px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      } : {
        position: 'fixed',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 99999,
        backgroundColor: 'rgba(3, 7, 18, 0.95)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
    >
      <div
        className={asPage ? '' : 'codedex-card-raised'}
        style={{
          width: '100%',
          maxWidth: asPage ? '100%' : '1240px',
          maxHeight: asPage ? 'none' : '94vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: asPage ? 'transparent' : '#0A0E18',
          border: asPage ? 'none' : '3px solid #000000',
          borderRadius: asPage ? '0px' : '16px',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          overflow: asPage ? 'visible' : 'hidden',
          color: '#F8FAFC',
        }}
      >
        {/* EXECUTIVE HEADER BAR */}
        <div
          style={{
            padding: '14px 20px',
            borderBottom: '3px solid #000000',
            background: 'linear-gradient(135deg, #451A03 0%, #1E293B 50%, #451A03 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
            flexShrink: 0,
          }}
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FFC759] border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] text-black shrink-0">
              <Landmark className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-[#FFC759] text-black font-black border border-black shadow-[2px_2px_0px_#000] font-mono">
                  TNPSC ORAL TEST & VIVA-VOCE CHAMBER
                </span>
                <span className="text-xs text-amber-300 font-bold hidden sm:inline">
                  {examType === 'group1' ? 'Group 1 (100 Marks)' : 'Group 2 (40 Marks)'}
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black tracking-tight text-white flex items-center gap-2 font-headline">
                {isTa ? 'நேர்முகத் தேர்வு ஆளுமைக் கூடம்' : 'Simulated Board Room & Administrative Dilemmas'}
                <span className="text-xs font-normal text-slate-300 border-l border-slate-700 pl-2 hidden md:inline font-sans">
                  {isTa ? 'உண்மையான ஆணைய நேர்முகத் தேர்வு சூழல்' : 'Executive Boardroom Simulation'}
                </span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <div className="flex items-center bg-slate-950 rounded-xl p-0.5 border-2 border-black shadow-[2px_2px_0px_#000] text-xs">
              <button
                onClick={() => setActiveLang('ta')}
                style={{ minHeight: '36px', minWidth: '44px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                className={`px-3 py-1 rounded-lg font-black transition cursor-pointer ${
                  activeLang === 'ta'
                    ? 'bg-[#FFC759] text-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                தமிழ்
              </button>
              <button
                onClick={() => setActiveLang('en')}
                style={{ minHeight: '36px', minWidth: '44px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                className={`px-3 py-1 rounded-lg font-black transition cursor-pointer ${
                  activeLang === 'en'
                    ? 'bg-[#FFC759] text-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                English
              </button>
            </div>

            {/* Exam Mode Toggle */}
            <div className="flex items-center bg-slate-950 rounded-xl p-0.5 border-2 border-black shadow-[2px_2px_0px_#000] text-xs">
              <button
                onClick={() => setExamType('group1')}
                style={{ minHeight: '36px', minWidth: '44px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                className={`px-2.5 py-1 rounded-lg transition font-black cursor-pointer ${
                  examType === 'group1'
                    ? 'bg-[#10B981] text-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Gr 1 (100M)
              </button>
              <button
                onClick={() => setExamType('group2')}
                style={{ minHeight: '36px', minWidth: '44px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                className={`px-2.5 py-1 rounded-lg transition font-black cursor-pointer ${
                  examType === 'group2'
                    ? 'bg-[#10B981] text-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Gr 2 (40M)
              </button>
            </div>

            {/* Timer Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border-2 border-black shadow-[2px_2px_0px_#000] text-xs font-mono">
              <Clock className="w-4 h-4 text-[#FFC759]" />
              <span
                className={`font-black ${
                  timerSeconds < 30 ? 'text-rose-400 animate-pulse' : 'text-slate-200'
                }`}
              >
                {formatTimer(timerSeconds)}
              </span>
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                style={{ minHeight: '36px', minWidth: '36px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-300 ml-1 cursor-pointer"
                title={isTimerRunning ? 'Pause timer' : 'Start countdown'}
              >
                {isTimerRunning ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current" />
                )}
              </button>
            </div>

            {asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-gold font-headline"
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  fontSize: '11px',
                  fontWeight: 900,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <span>←</span>
                <span>{isTa ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
              </button>
            )}

            {/* Close Button */}
            {!asPage && (
              <button
                onClick={onClose}
                style={{ minHeight: '44px', minWidth: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                className="codedex-btn codedex-btn-dark p-2 rounded-xl border-2 border-black text-slate-300 hover:text-white shadow-[2px_2px_0px_#000] transition-transform active:translate-x-[2px] active:translate-y-[2px] cursor-pointer"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* 3 BOARD MEMBERS TOP STRIP */}
        <div
          style={{
            backgroundColor: '#070B14',
            borderBottom: '2px solid #000000',
            padding: '12px 20px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '12px',
            flexShrink: 0,
          }}
        >
          {TNPSC_BOARD_MEMBERS.map((member) => {
            const isSelected = activeMemberTab === member.id;
            return (
              <div
                key={member.id}
                onClick={() => setActiveMemberTab(member.id)}
                className="codedex-card"
                style={{
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: isSelected ? '2px solid #FFC759' : '2px solid #000000',
                  backgroundColor: isSelected ? 'rgba(245, 158, 11, 0.15)' : '#0F172A',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  boxShadow: isSelected ? '3px 3px 0px #FFC759' : '3px 3px 0px #000000',
                  transition: 'all 0.15s ease',
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: isSelected ? '#FFC759' : '#1E293B',
                    color: isSelected ? '#000000' : '#FFFFFF',
                    border: '1.5px solid #000000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Users className="w-5 h-5" />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px' }}>
                    <h4 style={{ fontSize: '12px', fontWeight: 900, color: '#FFFFFF', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {activeLang === 'ta' ? member.nameTa : member.nameEn}
                    </h4>
                    {isSelected && (
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#FFC759', border: '1px solid #000000' }} />
                    )}
                  </div>
                  <p style={{ fontSize: '11px', color: '#FCD34D', fontWeight: 700, margin: '2px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {activeLang === 'ta' ? member.designationTa : member.designationEn}
                  </p>
                  <p style={{ fontSize: '10px', color: '#94A3B8', margin: '2px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {activeLang === 'ta' ? member.focusAreaTa : member.focusAreaEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* BODY CONTAINER */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '24px',
          }}
        >
          {/* LEFT COLUMN: SCENARIOS & ACTIVE QUESTION */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Scenario Selector Pills */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '11px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldAlert style={{ width: '16px', height: '16px', color: '#F59E0B' }} />
                {isTa ? 'நிர்வாக நெருக்கடிகள் (Administrative Cases)' : 'Administrative Dilemma Scenarios'}
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {TNPSC_INTERVIEW_SCENARIOS.map((sc, idx) => {
                  const isCur = sc.id === selectedScenarioId;
                  return (
                    <button
                      key={sc.id}
                      onClick={() => setSelectedScenarioId(sc.id)}
                      style={{
                        textAlign: 'left',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: isCur ? '1.5px solid #F59E0B' : '1px solid #1E293B',
                        fontSize: '12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        backgroundColor: isCur ? 'rgba(245, 158, 11, 0.15)' : '#0F172A',
                        boxShadow: isCur ? '0 4px 12px rgba(245, 158, 11, 0.2)' : 'none',
                        color: '#F8FAFC',
                      }}
                    >
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#94A3B8' }}>
                          <span style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#1E293B', border: '1px solid #334155', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#F59E0B' }}>
                            {idx + 1}
                          </span>
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sc.serviceCategory}</span>
                        </div>
                        <p style={{ fontSize: '12px', fontWeight: 700, color: '#FFFFFF', margin: '4px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {activeLang === 'ta' ? sc.titleTa : sc.titleEn}
                        </p>
                      </div>
                      <ChevronRight
                        style={{
                          width: '16px',
                          height: '16px',
                          flexShrink: 0,
                          color: isCur ? '#F59E0B' : '#64748B',
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Dilemma Card */}
            <div
              style={{
                padding: '18px',
                borderRadius: '16px',
                backgroundColor: '#0D1424',
                border: '1.5px solid rgba(245, 158, 11, 0.35)',
                boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', borderBottom: '1px solid #1E293B', paddingBottom: '8px' }}>
                <span className="font-headline" style={{ color: '#F59E0B', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Landmark style={{ width: '14px', height: '14px' }} />
                  {activeLang === 'ta' ? scenario.districtContextTa : scenario.districtContextEn}
                </span>
                <span style={{ padding: '2px 8px', borderRadius: '6px', backgroundColor: '#1E293B', color: '#CBD5E1', fontSize: '10px', fontFamily: 'monospace', fontWeight: 600 }}>
                  {scenario.serviceCategory.split('(')[0]}
                </span>
              </div>

              <div>
                <h3 className="font-headline" style={{ fontSize: '16px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.4, margin: 0 }}>
                  {activeLang === 'ta' ? scenario.titleTa : scenario.titleEn}
                </h3>
                <p style={{ fontSize: '12px', color: '#CBD5E1', lineHeight: 1.6, backgroundColor: '#060A12', padding: '12px 14px', borderRadius: '12px', border: '1px solid #1E293B', margin: '10px 0 0' }}>
                  {activeLang === 'ta' ? scenario.scenarioBackgroundTa : scenario.scenarioBackgroundEn}
                </p>
              </div>

              {/* Crux of Dilemma Alert */}
              <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: 'rgba(225, 29, 72, 0.12)', border: '1.5px solid rgba(225, 29, 72, 0.35)', color: '#FDA4AF', fontSize: '12px', display: 'flex', gap: '10px' }}>
                <AlertTriangle style={{ width: '16px', height: '16px', flexShrink: 0, color: '#F43F5E', marginTop: '2px' }} />
                <div>
                  <strong style={{ display: 'block', color: '#FDA4AF', fontWeight: 800, marginBottom: '2px' }}>
                    {activeLang === 'ta' ? 'முதன்மைச் சிக்கல் (Core Conflict):' : 'Core Conflict:'}
                  </strong>
                  <p style={{ fontSize: '11px', lineHeight: 1.5, margin: 0 }}>
                    {activeLang === 'ta' ? scenario.keyDilemmaTa : scenario.keyDilemmaEn}
                  </p>
                </div>
              </div>

              {/* Probing Questions by Board Member */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
                <h4 style={{ fontSize: '11px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}>
                  <MessageSquare style={{ width: '14px', height: '14px', color: '#F59E0B' }} />
                  {isTa ? 'குழு உறுப்பினரின் கேள்வி (Active Board Question):' : 'Active Board Question:'}
                </h4>

                {scenario.questions
                  .filter((q) => q.memberId === activeMemberTab)
                  .map((q, qIdx) => {
                    const qText = activeLang === 'ta' ? q.questionTa : q.questionEn;
                    return (
                      <div
                        key={qIdx}
                        style={{
                          padding: '14px',
                          borderRadius: '12px',
                          backgroundColor: '#060A14',
                          border: '1.5px solid rgba(245, 158, 11, 0.4)',
                          color: '#FEF08A',
                          fontSize: '13px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                          <p className="font-headline" style={{ fontWeight: 800, lineHeight: 1.6, color: '#FEF08A', flex: 1, fontSize: '14px', margin: 0 }}>
                            "{qText}"
                          </p>
                          <button
                            onClick={() => handleToggleSpeakQuestion(qText)}
                            style={{
                              padding: '8px 12px',
                              borderRadius: '10px',
                              fontSize: '11px',
                              fontWeight: 800,
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              flexShrink: 0,
                              border: 'none',
                              cursor: 'pointer',
                              backgroundColor: isSpeakingQuestion ? '#F59E0B' : '#1E293B',
                              color: isSpeakingQuestion ? '#0F172A' : '#F59E0B',
                            }}
                            title={isSpeakingQuestion ? 'Stop speech' : 'Listen to panelist question'}
                          >
                            {isSpeakingQuestion ? (
                              <>
                                <VolumeX style={{ width: '14px', height: '14px' }} />
                                <span style={{ fontSize: '10px' }}>நிறுத்து</span>
                              </>
                            ) : (
                              <>
                                <Volume2 style={{ width: '14px', height: '14px' }} />
                                <span style={{ fontSize: '10px' }}>கேட்க</span>
                              </>
                            )}
                          </button>
                        </div>
                        <div style={{ fontSize: '11px', color: '#94A3B8', display: 'flex', alignItems: 'start', gap: '8px', borderTop: '1px solid #1E293B', paddingTop: '8px' }}>
                          <HelpCircle style={{ width: '14px', height: '14px', color: '#10B981', flexShrink: 0, marginTop: '2px' }} />
                          <span>
                            <strong style={{ color: '#6EE7B7' }}>
                              {activeLang === 'ta' ? 'தேர்வு உத்தி:' : 'Board Hint:'}{' '}
                            </strong>
                            {activeLang === 'ta' ? q.trapHintTa : q.trapHintEn}
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: CANDIDATE SPOKEN/TYPED RESPONSE & AI EVALUATOR */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Quick Actions Toolbar */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                backgroundColor: '#0D1424',
                padding: '10px 14px',
                borderRadius: '14px',
                border: '1px solid #1E293B',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={handleInsertTemplate}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '10px',
                    backgroundColor: '#1E293B',
                    color: '#E2E8F0',
                    fontSize: '12px',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    border: '1px solid #334155',
                    cursor: 'pointer',
                  }}
                  title="Insert 4-stage administrative framework"
                >
                  <FileCheck2 style={{ width: '14px', height: '14px', color: '#F59E0B' }} />
                  {activeLang === 'ta' ? 'நிர்வாகப் படிவம்' : '4-Stage Template'}
                </button>

                <button
                  onClick={handleLoadModelAnswer}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(6, 78, 59, 0.6)',
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                    color: '#6EE7B7',
                    fontSize: '12px',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                  }}
                  title="Load IAS topper model answer"
                >
                  <Sparkles style={{ width: '14px', height: '14px', color: '#34D399' }} />
                  {activeLang === 'ta' ? 'IAS முன்மாதிரி விடை' : 'Topper Model Answer'}
                </button>

                {/* Microphone Live Dictation Button */}
                <button
                  onClick={toggleListening}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '10px',
                    fontSize: '12px',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    border: 'none',
                    cursor: 'pointer',
                    backgroundColor: isListening ? '#E11D48' : '#F59E0B',
                    color: isListening ? '#FFFFFF' : '#0F172A',
                    boxShadow: isListening ? '0 0 15px rgba(225, 29, 72, 0.5)' : 'none',
                  }}
                  title="Speak your answer using microphone"
                >
                  {isListening ? (
                    <>
                      <MicOff style={{ width: '14px', height: '14px' }} />
                      <span>{isTa ? 'கேட்கிறது... (நிறுத்து)' : 'Listening... (Stop)'}</span>
                    </>
                  ) : (
                    <>
                      <Mic style={{ width: '14px', height: '14px' }} />
                      <span>{isTa ? 'பேசி பதிலளிக்கவும்' : 'Dictate / Speak'}</span>
                    </>
                  )}
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#94A3B8', fontFamily: 'monospace' }}>
                <span>{wordCount} words</span>
                <button
                  onClick={() => setUserAnswer('')}
                  style={{
                    padding: '6px',
                    minHeight: '36px',
                    minWidth: '36px',
                    borderRadius: '8px',
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: '#94A3B8',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  title="Clear text"
                  aria-label="Clear answer text"
                >
                  <RotateCcw style={{ width: '16px', height: '16px' }} />
                </button>
              </div>
            </div>

            {/* Listening Wave Banner */}
            {isListening && (
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(245, 158, 11, 0.15)',
                  border: '1px solid rgba(245, 158, 11, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  color: '#FCD34D',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#F43F5E' }} />
                  <span>
                    {isTa
                      ? 'மைக் செயலில் உள்ளது: உங்கள் பதிலை இயல்பாகப் பேசவும்...'
                      : 'Microphone Active: Articulate your response clearly...'}
                  </span>
                </div>
                <span style={{ fontFamily: 'monospace', fontSize: '10px', color: '#F59E0B' }}>
                  {activeLang === 'ta' ? 'தமிழ் ஒலிபெயர்ப்பு' : 'English Dictation'}
                </span>
              </div>
            )}

            {/* Response Input Editor */}
            {validationNotice && (
              <div
                role="status"
                style={{
                  padding: '10px 14px',
                  borderRadius: '10px',
                  backgroundColor: '#2E1118',
                  border: '2px solid #000000',
                  borderLeft: '4px solid #FF5757',
                  color: '#FECDD3',
                  fontSize: '12px',
                  fontWeight: 700,
                }}
              >
                {validationNotice}
              </div>
            )}
            <div style={{ position: 'relative', flex: 1, minHeight: '220px' }}>
              <textarea
                value={userAnswer}
                onChange={(e) => {
                  setUserAnswer(e.target.value);
                  if (validationNotice) setValidationNotice(null);
                }}
                placeholder={
                  activeLang === 'ta'
                    ? 'உங்கள் பதிலை இங்கே பேசவும் அல்லது எழுதவும்... (கள நடவடிக்கை, அரசியலமைப்புச் சரத்துகள், சட்ட நடைமுறைகள் மற்றும் அமைதியான அணுகுமுறையை முன்வையுங்கள்)'
                    : 'Articulate your response to the Board here or use the microphone... (Outline immediate executive action, relevant Constitutional articles, SOPs, and de-escalation posture)'
                }
                style={{
                  width: '100%',
                  height: '100%',
                  minHeight: '220px',
                  padding: '16px',
                  borderRadius: '14px',
                  backgroundColor: '#050811',
                  border: '1.5px solid #334155',
                  color: '#F8FAFC',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                  lineHeight: 1.6,
                  resize: 'vertical',
                  outline: 'none',
                  boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.6)',
                }}
              />
            </div>

            {/* Evaluate Action Button */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '11px', color: '#94A3B8' }}>
                {activeLang === 'ta'
                  ? 'நான்கு அளவுகோல்களில் மதிப்பிடப்படும் (நிர்வாக முதிர்ச்சி, சட்டம், அமைதி, தொடர்பு).'
                  : 'Scored across Administrative Acumen, Constitutional Ethics, Composure, and Delivery.'}
              </span>
              <button
                onClick={handleEvaluate}
                style={{
                  padding: '12px 24px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                  color: '#0F172A',
                  fontWeight: 900,
                  fontSize: '13px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 14px rgba(245, 158, 11, 0.35)',
                }}
              >
                <Send style={{ width: '16px', height: '16px' }} />
                {activeLang === 'ta' ? 'தேர்வுக் குழுவின் மதிப்பீடு பெறுக' : 'Submit to Board for Evaluation'}
              </button>
            </div>

            {/* EVALUATION RESULTS PANEL */}
            {evaluationResult && (
              <div
                style={{
                  padding: '20px',
                  borderRadius: '16px',
                  backgroundColor: '#080D1A',
                  border: '2px solid rgba(245, 158, 11, 0.5)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.7)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}
              >
                {/* Board Certificate Header */}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', borderBottom: '1px solid #1E293B', paddingBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(245, 158, 11, 0.2)',
                        border: '1px solid rgba(245, 158, 11, 0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#F59E0B',
                      }}
                    >
                      <Award style={{ width: '20px', height: '20px' }} />
                    </div>
                    <div>
                      <h4 className="font-headline" style={{ fontSize: '12px', fontWeight: 800, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.04em', margin: 0 }}>
                        {activeLang === 'ta'
                          ? 'தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம் — நேர்முகத் தேர்வு மதிப்பீட்டுச் சான்றிதழ்'
                          : 'TNPSC ORAL TEST PERFORMANCE & BOARD EVALUATION CERTIFICATE'}
                      </h4>
                      <p style={{ fontSize: '11px', color: '#F59E0B', fontWeight: 700, margin: '2px 0 0' }}>
                        {activeLang === 'ta' ? evaluationResult.verdictTa : evaluationResult.verdictEn} •{' '}
                        {evaluationResult.percentage}% Overall Rating
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '24px', fontWeight: 900, color: '#F59E0B', fontFamily: 'monospace' }}>
                        {evaluationResult.totalScore}
                      </span>
                      <span style={{ fontSize: '12px', color: '#94A3B8', fontFamily: 'monospace' }}>
                        /{evaluationResult.maxScore} Marks
                      </span>
                    </div>
                    <button
                      onClick={handlePrintCertificate}
                      style={{
                        padding: '10px',
                        borderRadius: '10px',
                        backgroundColor: '#1E293B',
                        border: '1px solid #334155',
                        color: '#E2E8F0',
                        cursor: 'pointer',
                        marginLeft: '8px',
                      }}
                      title="Print Certificate"
                    >
                      <Printer style={{ width: '16px', height: '16px', color: '#F59E0B' }} />
                    </button>
                  </div>
                </div>

                {/* 4 Parameter Progress Bars */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                  {/* 1. Administrative Acumen */}
                  <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: '#0D1424', border: '1px solid #1E293B' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 700, color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Scale style={{ width: '14px', height: '14px', color: '#60A5FA' }} />
                        {activeLang === 'ta' ? 'நிர்வாக சாத்தியக்கூறு' : 'Administrative Acumen'}
                      </span>
                      <span style={{ fontWeight: 900, fontFamily: 'monospace', color: '#60A5FA' }}>
                        {evaluationResult.breakdown.administrativeAcumen.score}/
                        {evaluationResult.breakdown.administrativeAcumen.max}
                      </span>
                    </div>
                    <div style={{ width: '100%', backgroundColor: '#1E293B', height: '8px', borderRadius: '9999px', overflow: 'hidden', marginTop: '4px' }}>
                      <div
                        style={{
                          backgroundColor: '#3B82F6',
                          height: '100%',
                          borderRadius: '9999px',
                          width: `${(evaluationResult.breakdown.administrativeAcumen.score / evaluationResult.breakdown.administrativeAcumen.max) * 100}%`,
                          transition: 'width 0.5s ease',
                        }}
                      />
                    </div>
                    <p style={{ fontSize: '10px', color: '#94A3B8', marginTop: '6px', lineHeight: 1.5, margin: '6px 0 0' }}>
                      {activeLang === 'ta'
                        ? evaluationResult.breakdown.administrativeAcumen.feedbackTa
                        : evaluationResult.breakdown.administrativeAcumen.feedbackEn}
                    </p>
                  </div>

                  {/* 2. Constitutional Ethics */}
                  <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: '#0D1424', border: '1px solid #1E293B' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 700, color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <ShieldAlert style={{ width: '14px', height: '14px', color: '#34D399' }} />
                        {activeLang === 'ta' ? 'அரசியலமைப்பு & அறநெறி' : 'Constitutional Ethics'}
                      </span>
                      <span style={{ fontWeight: 900, fontFamily: 'monospace', color: '#34D399' }}>
                        {evaluationResult.breakdown.constitutionalEthics.score}/
                        {evaluationResult.breakdown.constitutionalEthics.max}
                      </span>
                    </div>
                    <div style={{ width: '100%', backgroundColor: '#1E293B', height: '8px', borderRadius: '9999px', overflow: 'hidden', marginTop: '4px' }}>
                      <div
                        style={{
                          backgroundColor: '#10B981',
                          height: '100%',
                          borderRadius: '9999px',
                          width: `${(evaluationResult.breakdown.constitutionalEthics.score / evaluationResult.breakdown.constitutionalEthics.max) * 100}%`,
                          transition: 'width 0.5s ease',
                        }}
                      />
                    </div>
                    <p style={{ fontSize: '10px', color: '#94A3B8', marginTop: '6px', lineHeight: 1.5, margin: '6px 0 0' }}>
                      {activeLang === 'ta'
                        ? evaluationResult.breakdown.constitutionalEthics.feedbackTa
                        : evaluationResult.breakdown.constitutionalEthics.feedbackEn}
                    </p>
                  </div>

                  {/* 3. Crisis Composure */}
                  <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: '#0D1424', border: '1px solid #1E293B' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 700, color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <HeartHandshake style={{ width: '14px', height: '14px', color: '#C084FC' }} />
                        {activeLang === 'ta' ? 'நெருக்கடியில் மன உறுதி' : 'Crisis Composure'}
                      </span>
                      <span style={{ fontWeight: 900, fontFamily: 'monospace', color: '#C084FC' }}>
                        {evaluationResult.breakdown.crisisComposure.score}/
                        {evaluationResult.breakdown.crisisComposure.max}
                      </span>
                    </div>
                    <div style={{ width: '100%', backgroundColor: '#1E293B', height: '8px', borderRadius: '9999px', overflow: 'hidden', marginTop: '4px' }}>
                      <div
                        style={{
                          backgroundColor: '#A855F7',
                          height: '100%',
                          borderRadius: '9999px',
                          width: `${(evaluationResult.breakdown.crisisComposure.score / evaluationResult.breakdown.crisisComposure.max) * 100}%`,
                          transition: 'width 0.5s ease',
                        }}
                      />
                    </div>
                    <p style={{ fontSize: '10px', color: '#94A3B8', marginTop: '6px', lineHeight: 1.5, margin: '6px 0 0' }}>
                      {activeLang === 'ta'
                        ? evaluationResult.breakdown.crisisComposure.feedbackTa
                        : evaluationResult.breakdown.crisisComposure.feedbackEn}
                    </p>
                  </div>

                  {/* 4. Communication Clarity */}
                  <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: '#0D1424', border: '1px solid #1E293B' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 700, color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <MessageSquare style={{ width: '14px', height: '14px', color: '#FCD34D' }} />
                        {activeLang === 'ta' ? 'தொடர்பாடல் & சமநிலை' : 'Communication Clarity'}
                      </span>
                      <span style={{ fontWeight: 900, fontFamily: 'monospace', color: '#FCD34D' }}>
                        {evaluationResult.breakdown.communicationClarity.score}/
                        {evaluationResult.breakdown.communicationClarity.max}
                      </span>
                    </div>
                    <div style={{ width: '100%', backgroundColor: '#1E293B', height: '8px', borderRadius: '9999px', overflow: 'hidden', marginTop: '4px' }}>
                      <div
                        style={{
                          backgroundColor: '#F59E0B',
                          height: '100%',
                          borderRadius: '9999px',
                          width: `${(evaluationResult.breakdown.communicationClarity.score / evaluationResult.breakdown.communicationClarity.max) * 100}%`,
                          transition: 'width 0.5s ease',
                        }}
                      />
                    </div>
                    <p style={{ fontSize: '10px', color: '#94A3B8', marginTop: '6px', lineHeight: 1.5, margin: '6px 0 0' }}>
                      {activeLang === 'ta'
                        ? evaluationResult.breakdown.communicationClarity.feedbackTa
                        : evaluationResult.breakdown.communicationClarity.feedbackEn}
                    </p>
                  </div>
                </div>

                {/* Individual Board Member Remarks */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
                  <h5 style={{ fontSize: '11px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0 }}>
                    {activeLang === 'ta'
                      ? 'குழு உறுப்பினர்களின் தனிப்பட்ட குறிப்புகள் (Individual Panelist Opinions):'
                      : 'Individual Board Member Opinions:'}
                  </h5>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
                    {evaluationResult.boardMemberRemarks.map((bm) => (
                      <div
                        key={bm.memberId}
                        style={{
                          padding: '14px',
                          borderRadius: '12px',
                          backgroundColor: '#060A14',
                          border: '1px solid #1E293B',
                          fontSize: '12px',
                        }}
                      >
                        <strong style={{ display: 'block', color: '#FCD34D', fontWeight: 700, marginBottom: '4px', fontSize: '11px' }}>
                          {bm.memberName}
                        </strong>
                        <p style={{ color: '#CBD5E1', fontSize: '12px', lineHeight: 1.6, fontStyle: 'italic', margin: 0 }}>
                          "{activeLang === 'ta' ? bm.remarksTa : bm.remarksEn}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
