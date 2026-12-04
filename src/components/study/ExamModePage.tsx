import React, { useState, useEffect, useMemo } from 'react';
import {
  Timer,
  CheckCircle2,
  AlertCircle,
  Flag,
  ArrowRight,
  ArrowLeft,
  Award,
  Zap,
  RotateCcw,
  BookOpen,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  Volume2,
  VolumeX,
  Bell,
  Sliders,
  TrendingUp,
  BarChart2,
  FileText,
  AlertTriangle,
  BookMarked,
  Eye,
  Columns,
  Layers,
  X,
} from 'lucide-react';
import {
  AcademicPYQ,
  SyllabusUnitId,
  ExamSessionResult,
} from '../../types/pyq';
import { pyqService } from '../../services/pyqService';
import { TeachMeModal } from './TeachMeModal';
import { OmrBubbleSheet } from './OmrBubbleSheet';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

// Official TNPSC 2024-2026 Reservation Benchmark Cut-Off Percentages
export const TNPSC_COMMUNITY_BENCHMARKS = {
  OC: { code: 'OC', labelEn: 'Open Competition (General)', labelTa: 'பொதுப் பிரிவு (OC)', cutoff: 84 },
  BC: { code: 'BC', labelEn: 'Backward Class (BC)', labelTa: 'பிற்படுத்தப்பட்டோர் (BC)', cutoff: 80 },
  BCM: { code: 'BCM', labelEn: 'BC Muslim (BCM)', labelTa: 'பிற்படுத்தப்பட்ட முஸ்லிம் (BCM)', cutoff: 75 },
  MBC: { code: 'MBC', labelEn: 'MBC / DNC', labelTa: 'மிகவும் பிற்படுத்தப்பட்டோர் (MBC/DNC)', cutoff: 78 },
  SC: { code: 'SC', labelEn: 'Scheduled Caste (SC)', labelTa: 'பட்டியலினத்தவர் (SC)', cutoff: 72 },
  SCA: { code: 'SCA', labelEn: 'SC Arunthathiyar (SCA)', labelTa: 'அருந்ததியர் (SCA)', cutoff: 68 },
  ST: { code: 'ST', labelEn: 'Scheduled Tribe (ST)', labelTa: 'பழங்குடியினர் (ST)', cutoff: 64 },
} as const;

export type CommunityCode = keyof typeof TNPSC_COMMUNITY_BENCHMARKS;

export type ExamPresetType =
  | 'DIAGNOSTIC'
  | 'UNIT_MOCK'
  | 'SECTIONAL'
  | 'FULL_SIMULATION'
  | 'CUSTOM';

export const ExamModePage: React.FC = () => {
  const { uiLanguage, setScreen, addXp, recordMistake, openMockHallTicket, openPrintableOmr } = useApp();
  const isTamil = uiLanguage === 'ta';

  // Exam Stages: 'CONFIG' | 'INSTRUCTIONS' | 'IN_PROGRESS' | 'RESULT'
  const [stage, setStage] = useState<'CONFIG' | 'INSTRUCTIONS' | 'IN_PROGRESS' | 'RESULT'>('CONFIG');

  // Config parameters
  const [selectedPreset, setSelectedPreset] = useState<ExamPresetType>('DIAGNOSTIC');
  const [selectedUnits, setSelectedUnits] = useState<SyllabusUnitId[]>(['1', '2', '4']);
  const [durationMinutes, setDurationMinutes] = useState(15);
  const [questionCount, setQuestionCount] = useState(10);
  const [difficulty, setDifficulty] = useState<'EASY' | 'MEDIUM' | 'HARD' | 'MIXED'>('MIXED');
  const [bookletSeries, setBookletSeries] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [ambientSound, setAmbientSound] = useState(true);
  const [communityCategory, setCommunityCategory] = useState<CommunityCode>('BC');

  // Live Exam State
  const [examQuestions, setExamQuestions] = useState<AcademicPYQ[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D' | 'E'>>({});
  const [markedForReview, setMarkedForReview] = useState<Set<string>>(new Set());
  const [secondsRemaining, setSecondsRemaining] = useState(durationMinutes * 60);
  const [examStartTime, setExamStartTime] = useState<number>(0);
  const [warningBellFired, setWarningBellFired] = useState(false);
  const [showWarningBanner, setShowWarningBanner] = useState(false);

  // In-Progress View: 'SPLIT' (Question Paper + OMR side-by-side) | 'BOOKLET' | 'OMR'
  const [viewMode, setViewMode] = useState<'SPLIT' | 'BOOKLET' | 'OMR'>('SPLIT');

  // Exam Result & Mistake Notebook State
  const [examResult, setExamResult] = useState<(ExamSessionResult & {
    unshadedPenaltyMarks: number;
    optECount: number;
    avgSecondsPerQ: number;
  }) | null>(null);
  const [mistakesLogged, setMistakesLogged] = useState(false);

  // Active Teach Me review modal
  const [activeTeachMeTopic, setActiveTeachMeTopic] = useState<{ topic: string; unit: string } | null>(null);

  const units = useMemo(() => pyqService.getUnits(), []);

  // Handle Preset Selection
  const applyPreset = (preset: ExamPresetType) => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    setSelectedPreset(preset);

    switch (preset) {
      case 'DIAGNOSTIC':
        setQuestionCount(10);
        setDurationMinutes(15);
        setDifficulty('MIXED');
        break;
      case 'UNIT_MOCK':
        setQuestionCount(25);
        setDurationMinutes(30);
        setDifficulty('MEDIUM');
        break;
      case 'SECTIONAL':
        setQuestionCount(50);
        setDurationMinutes(60);
        setDifficulty('MIXED');
        break;
      case 'FULL_SIMULATION':
        setQuestionCount(100);
        setDurationMinutes(120);
        setDifficulty('MIXED');
        break;
      case 'CUSTOM':
        // Keep current settings
        break;
    }
  };

  // Timer Countdown in IN_PROGRESS with Ambient Sound & Official Warning Bell
  useEffect(() => {
    if (stage !== 'IN_PROGRESS') return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          arcadeAudio.play('examOverBell');
          handleSubmitExam();
          return 0;
        }

        // 10-Minute Official Warning Bell (or 50% marker if paper is shorter than 20 mins)
        const warningThreshold = durationMinutes >= 20 ? 600 : Math.floor((durationMinutes * 60) / 2);
        if (prev === warningThreshold && !warningBellFired) {
          setWarningBellFired(true);
          setShowWarningBanner(true);
          if (ambientSound) {
            arcadeAudio.play('warningBell');
          }
          setTimeout(() => setShowWarningBanner(false), 9000);
        }

        // Subtle ambient wall-clock tick
        if (ambientSound) {
          // Continuous tick in final 3 minutes, or soft intermittent pacing pulse
          if (prev <= 180 || prev % 10 === 0) {
            arcadeAudio.play('clockTick');
          }
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [stage, ambientSound, durationMinutes, warningBellFired]);

  const handleStartExam = () => {
    arcadeAudio.play('buttonPress');
    arcadeAudio.haptic('medium');

    // Collect questions matching selected units
    const pool = pyqService.getFilteredQuestions({
      unitId: selectedUnits.length === 1 ? selectedUnits[0] : 'all',
      difficulty: difficulty === 'MIXED' ? 'all' : difficulty,
    });

    // Randomize according to series seed and slice requested count
    const randomized = [...pool].sort(() => 0.5 - Math.random()).slice(0, questionCount);
    
    // Ensure fallback if question bank pool is smaller than requested count
    if (randomized.length === 0) {
      const allPool = pyqService.getFilteredQuestions({ unitId: 'all' });
      setExamQuestions([...allPool].slice(0, questionCount));
    } else {
      setExamQuestions(randomized);
    }

    setCurrentIdx(0);
    setAnswers({});
    setMarkedForReview(new Set());
    setSecondsRemaining(durationMinutes * 60);
    setExamStartTime(Date.now());
    setWarningBellFired(false);
    setShowWarningBanner(false);
    setMistakesLogged(false);
    setStage('IN_PROGRESS');
  };

  const handleSelectOption = (qId: string, opt: 'A' | 'B' | 'C' | 'D' | 'E') => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    setAnswers((prev) => ({ ...prev, [qId]: opt }));
  };

  const handleToggleReview = (qId: string) => {
    arcadeAudio.play('click');
    arcadeAudio.haptic('light');
    setMarkedForReview((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  const handleSubmitExam = () => {
    const elapsedSeconds = Math.max(1, Math.round((Date.now() - examStartTime) / 1000));
    let correct = 0;
    let incorrect = 0;
    let optECount = 0;
    let unshadedCount = 0;
    const weakMap = new Map<string, { unitId: SyllabusUnitId; topic: string; count: number }>();

    const reviewed = examQuestions.map((q, idx) => {
      const userSel = answers[q.id] || null;
      const isCorrect = userSel === q.correctOption;

      if (!userSel) {
        unshadedCount++;
      } else if (userSel === 'E') {
        optECount++;
      } else if (isCorrect) {
        correct++;
      } else {
        incorrect++;
        const key = `${q.unitId}:${q.topic}`;
        const cur = weakMap.get(key) || { unitId: q.unitId, topic: q.topic, count: 0 };
        cur.count++;
        weakMap.set(key, cur);
      }

      return {
        questionId: q.id,
        questionNumber: idx + 1,
        userSelected: userSel,
        correctOption: q.correctOption,
        isCorrect,
      };
    });

    // Official TNPSC Scoring standard:
    // +1.5 marks for each correct question
    // 0 marks for Option E (Answer not known)
    // -0.5 penalty for completely unshaded questions (leaving blank row without even shading E)
    const marksPerQ = 1.5;
    const maxScore = examQuestions.length * marksPerQ;
    const earnedGross = correct * marksPerQ;
    const unshadedPenaltyMarks = unshadedCount * 0.5;
    const netScore = Math.max(0, Number((earnedGross - unshadedPenaltyMarks).toFixed(2)));
    const percentage = maxScore > 0 ? Math.round((netScore / maxScore) * 100) : 0;
    const avgSec = Math.round(elapsedSeconds / examQuestions.length);

    const weakTopics = Array.from(weakMap.values()).map((w) => ({
      unitId: w.unitId,
      topic: w.topic,
      incorrectCount: w.count,
    }));

    setExamResult({
      sessionId: `exam-${Date.now()}`,
      score: netScore,
      maxScore,
      percentageScore: percentage,
      timeSpentSeconds: elapsedSeconds,
      totalTimeSeconds: durationMinutes * 60,
      totalQuestions: examQuestions.length,
      attemptedCount: correct + incorrect + optECount,
      correctCount: correct,
      incorrectCount: incorrect,
      skippedCount: unshadedCount,
      unshadedPenaltyMarks,
      optECount,
      avgSecondsPerQ: avgSec,
      weakTopics,
      strongTopics: [],
      reviewedQuestions: reviewed,
    });

    if (percentage >= 60) {
      arcadeAudio.play('fanfare');
      arcadeAudio.haptic('success');
      triggerNeonBurst({ count: 50, sound: false });
    } else {
      arcadeAudio.play('buttonPress');
      arcadeAudio.haptic('medium');
    }

    if (addXp) {
      addXp(Math.round(netScore * 10) + 30);
    }

    setStage('RESULT');
  };

  // Auto-log missed questions to Mistake Notebook
  const handleAutoLogMistakes = () => {
    if (!examResult || !recordMistake || mistakesLogged) return;

    let count = 0;
    examQuestions.forEach((q) => {
      const userSel = answers[q.id];
      // Only log if user answered something other than 'E' and got it wrong
      if (userSel && userSel !== 'E' && userSel !== q.correctOption) {
        recordMistake({
          questionId: q.id,
          topicId: q.topic,
          topicTitleEn: q.topic,
          topicTitleTa: q.topic,
          concept: q.topic,
          userAnswerIndex: 'ABCDE'.indexOf(userSel),
          correctAnswerIndex: 'ABCDE'.indexOf(q.correctOption),
          mistakeType: 'QUESTION_INTERPRETATION',
          noteEn: q.explanation.whyEn || q.explanation.verdictTable?.[0]?.reasonEn || 'Examiner distractor trap in exam hall',
          noteTa: q.explanation.whyTa || q.explanation.verdictTable?.[0]?.reasonTa || 'தேர்வுக்கூட வினாப் புரிதல் பிழை',
        });
        count++;
      }
    });

    arcadeAudio.play('correct');
    arcadeAudio.haptic('success');
    setMistakesLogged(true);
  };

  const formatTimer = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // =========================================================================
  // 1. CONFIG STAGE
  // =========================================================================
  if (stage === 'CONFIG') {
    return (
      <div className="flex-1 w-full max-w-full mx-auto px-2 sm:px-4 py-4 space-y-6 animate-fadeIn">
        {/* Banner Header */}
        <div className="text-center space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FFC759] border-2 border-black text-black shadow-[2px_2px_0px_#000]">
            <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
            <span className="font-mono text-[10px] font-black uppercase tracking-widest">
              {isTamil ? 'அஸ்பயர்1 அதிகாரப்பூர்வ தேர்வுக்கூடப் பாவனை' : 'OFFICIAL TNPSC EXAM HALL SIMULATOR'}
            </span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl font-black text-white tracking-tight">
            {isTamil ? 'தேர்வுக்கூடப் பயிற்சி முறை & OMR விடைத்தாள்' : 'Timed Exam Hall & Interactive OMR Sheet'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            {isTamil
              ? 'உண்மையான தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம் (TNPSC) தேர்வு சூழல், நேரக் கடிகாரம், எச்சரிக்கை மணி மற்றும் அதிகாரப்பூர்வ OMR விடைத்தாள் பயிற்சி.'
              : 'Authentic TNPSC commission exam hall simulation with real past questions, 10-minute warning bells, Option (E) compliance, and live OMR bubble shading.'}
          </p>
        </div>

        {/* Configuration Card: Codédex Raised Card */}
        <div className="codedex-card-raised p-5 sm:p-7 rounded-2xl space-y-6">
          {/* Section 1: Official Exam Hall Presets */}
          <div className="space-y-3">
            <label className="font-headline text-xs font-black text-white flex items-center justify-between uppercase tracking-wider">
              <span>{isTamil ? '1. அதிகாரப்பூர்வ தேர்வு முன்மாதிரி (Presets):' : '1. Official Commission Preset:'}</span>
              <span className="codedex-pill bg-[#FFC759] text-black text-[10px] font-mono font-black">
                {selectedPreset} MODE
              </span>
            </label>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  id: 'DIAGNOSTIC' as ExamPresetType,
                  titleEn: 'Diagnostic Drill',
                  titleTa: 'விரைவுப் பயிற்சி',
                  qs: 10,
                  mins: 15,
                  tag: 'Express 10Q',
                  desc: 'Quick 15m skill calibration',
                },
                {
                  id: 'UNIT_MOCK' as ExamPresetType,
                  titleEn: 'Unit Mock Test',
                  titleTa: 'அலகு மாதிரித் தேர்வு',
                  qs: 25,
                  mins: 30,
                  tag: 'Unit Master 25Q',
                  desc: 'High-yield 30m unit trial',
                },
                {
                  id: 'SECTIONAL' as ExamPresetType,
                  titleEn: 'Sectional Paper',
                  titleTa: 'பகுதி மாதிரித் தேர்வு',
                  qs: 50,
                  mins: 60,
                  tag: 'Deep Mock 50Q',
                  desc: 'Standard 60m stamina builder',
                },
                {
                  id: 'FULL_SIMULATION' as ExamPresetType,
                  titleEn: 'Commission Slice',
                  titleTa: 'முழு பாவனைத் தேர்வு',
                  qs: 100,
                  mins: 120,
                  tag: 'Full Paper 100Q',
                  desc: '120m authentic Prelims slice',
                },
              ].map((p) => {
                const isCur = selectedPreset === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPreset(p.id)}
                    className={`codedex-card p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer relative overflow-hidden ${
                      isCur
                        ? 'bg-[#1C2640] border-[#FFC759] shadow-[5px_5px_0px_#000] ring-2 ring-[#FFC759]'
                        : 'bg-[#0E1424] border-black text-slate-300 shadow-[3px_3px_0px_#000] hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`codedex-pill text-[9px] font-mono font-black ${
                        isCur ? 'bg-[#FFC759] text-black' : 'bg-[#1E2742] text-slate-300'
                      }`}>
                        {p.tag}
                      </span>
                      <Timer size={14} className={isCur ? 'text-[#FFC759]' : 'text-slate-400'} />
                    </div>
                    <div className="font-headline text-xs font-black text-white">
                      {isTamil ? p.titleTa : p.titleEn}
                    </div>
                    <div className="font-mono text-[10px] text-slate-400 mt-1 font-semibold">
                      {p.qs} Questions · {p.mins} Mins
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Units Selection */}
          <div className="space-y-3 pt-4 border-t-2 border-black/40">
            <div className="flex items-center justify-between">
              <label className="font-headline text-xs font-black text-white flex items-center gap-2 uppercase tracking-wider">
                <span>{isTamil ? '2. பாடத்திட்ட அலகுகளைத் தேர்ந்தெடுக்கவும்:' : '2. Select Syllabus Units:'}</span>
                <span className="codedex-pill bg-[#3BCA6D] text-black text-[10px] font-mono font-black">
                  {selectedUnits.length} Selected
                </span>
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    arcadeAudio.play('pop');
                    setSelectedUnits(units.map((u) => u.id));
                  }}
                  className="codedex-btn codedex-btn-dark px-2.5 py-1 text-[10px] font-mono font-bold text-[#FFC759]"
                >
                  {isTamil ? 'அனைத்தும்' : 'Select All'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    arcadeAudio.play('click');
                    setSelectedUnits([]);
                  }}
                  className="codedex-btn codedex-btn-dark px-2.5 py-1 text-[10px] font-mono font-bold text-slate-400"
                >
                  {isTamil ? 'அகற்று' : 'Clear'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-52 overflow-y-auto pr-1">
              {units.map((u) => {
                const isSelected = selectedUnits.includes(u.id);
                return (
                  <button
                    key={u.id}
                    onClick={() => {
                      arcadeAudio.play('pop');
                      arcadeAudio.haptic('light');
                      setSelectedUnits((prev) =>
                        isSelected ? prev.filter((id) => id !== u.id) : [...prev, u.id]
                      );
                    }}
                    className={`codedex-card p-3 rounded-xl border-2 text-left text-xs transition-all flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-[#142922] border-[#3BCA6D] shadow-[4px_4px_0px_#000] text-white ring-1 ring-[#3BCA6D]'
                        : 'bg-[#0E1424] border-black text-slate-300 shadow-[2px_2px_0px_#000] hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0 pr-1">
                      <span className={`codedex-pill text-[9px] font-mono font-black shrink-0 ${
                        isSelected ? 'bg-[#3BCA6D] text-black' : 'bg-[#1E2742] text-slate-300'
                      }`}>
                        {u.code.replace('-', ' ')}
                      </span>
                      <span className="truncate font-sans font-bold text-white">{u.nameEn}</span>
                    </div>
                    {isSelected ? (
                      <CheckCircle2 size={16} className="text-[#3BCA6D] flex-shrink-0" />
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-500 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Booklet Series & Community Category for Cut-Off Benchmark */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t-2 border-black/40">
            {/* Booklet Series */}
            <div className="space-y-1.5">
              <label className="font-headline text-xs font-black text-white block uppercase tracking-wider">
                {isTamil ? '3. வினாத்தாள் வரிசை (Series):' : '3. Question Booklet Series:'}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {(['A', 'B', 'C', 'D'] as const).map((s) => {
                  const isCur = bookletSeries === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        arcadeAudio.play('pop');
                        arcadeAudio.haptic('light');
                        setBookletSeries(s);
                      }}
                      className={`codedex-btn py-2 text-center font-mono font-black text-xs transition-all cursor-pointer ${
                        isCur
                          ? 'codedex-btn-gold text-black'
                          : 'codedex-btn-dark text-slate-300'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Community Cut-off Benchmark Target */}
            <div className="space-y-1.5">
              <label className="font-headline text-xs font-black text-white block uppercase tracking-wider">
                {isTamil ? '4. இடஒதுக்கீட்டுப் பிரிவு (Cut-off Target):' : '4. Community Quota Benchmark:'}
              </label>
              <select
                value={communityCategory}
                onChange={(e) => {
                  arcadeAudio.play('pop');
                  setCommunityCategory(e.target.value as CommunityCode);
                }}
                className="w-full bg-[#0E1424] border-2 border-black text-xs text-white rounded-xl p-2.5 outline-none font-bold shadow-[3px_3px_0px_#000] cursor-pointer"
              >
                {Object.entries(TNPSC_COMMUNITY_BENCHMARKS).map(([code, meta]) => (
                  <option key={code} value={code}>
                    {meta.code} — {meta.labelEn} (~{meta.cutoff}% Cutoff)
                  </option>
                ))}
              </select>
            </div>

            {/* Ambient Soundscape Toggle */}
            <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
              <label className="font-headline text-xs font-black text-white block uppercase tracking-wider">
                {isTamil ? '5. தேர்வுக்கூடச் சூழல் ஒலி (Soundscape):' : '5. Exam Hall Soundscape:'}
              </label>
              <button
                type="button"
                onClick={() => {
                  arcadeAudio.play('toggle');
                  setAmbientSound(!ambientSound);
                }}
                className={`codedex-card w-full p-2.5 rounded-xl border-2 border-black text-xs font-headline font-bold flex items-center justify-between transition-all cursor-pointer shadow-[3px_3px_0px_#000] ${
                  ambientSound
                    ? 'bg-[#142922] border-[#3BCA6D] text-[#3BCA6D]'
                    : 'bg-[#0E1424] text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  {ambientSound ? <Volume2 size={16} /> : <VolumeX size={16} />}
                  <span>{ambientSound ? 'Hall Ticking & Bells Active' : 'Soundscape Muted'}</span>
                </div>
                <span className={`codedex-pill text-[10px] font-mono font-black ${
                  ambientSound ? 'bg-[#3BCA6D] text-black' : 'bg-[#1E2742] text-slate-300'
                }`}>
                  {ambientSound ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-4 flex flex-wrap items-center justify-between border-t-2 border-black/40 gap-3">
            <button
              onClick={() => {
                arcadeAudio.play('click');
                setScreen('practice');
              }}
              className="codedex-btn codedex-btn-dark px-4 py-2.5 text-xs font-headline font-bold text-slate-300 hover:text-white"
            >
              {isTamil ? '← பயிற்சிக் களம்' : '← Return to Practice'}
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  openMockHallTicket();
                }}
                className="codedex-btn codedex-btn-dark px-3.5 py-2.5 text-xs font-bold text-[#FF8585] flex items-center gap-1.5"
                title="View Official TNPSC Mock Hall Ticket"
              >
                <FileText size={14} />
                <span>{isTamil ? 'அனுமதிச் சீட்டு' : 'Hall Ticket'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  openPrintableOmr();
                }}
                className="codedex-btn codedex-btn-dark px-3.5 py-2.5 text-xs font-bold text-[#FFC759] flex items-center gap-1.5"
                title="Print 200-Question OMR Practice Sheet"
              >
                <ShieldCheck size={14} />
                <span>{isTamil ? 'OMR விடைத்தாள்' : '200-Q OMR'}</span>
              </button>

              <button
                disabled={selectedUnits.length === 0}
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  arcadeAudio.haptic('medium');
                  setStage('INSTRUCTIONS');
                }}
                className="codedex-btn codedex-btn-green flex items-center gap-2 px-6 py-2.5 text-xs font-headline font-black disabled:opacity-40 shadow-[5px_5px_0px_#000]"
              >
                <span>{isTamil ? 'தேர்வுக்கூட விதிமுறைகள்' : 'Review Hall Regulations'}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. INSTRUCTIONS STAGE
  // =========================================================================
  if (stage === 'INSTRUCTIONS') {
    return (
      <div className="flex-1 w-full max-w-2xl mx-auto px-4 py-8 space-y-6 animate-fadeIn">
        <div className="codedex-card-raised p-6 sm:p-7 rounded-2xl border-[#FFC759] space-y-6">
          <div className="flex items-center gap-3.5 pb-4 border-b-2 border-black/50">
            <div className="w-12 h-12 rounded-xl bg-[#FFC759] border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center text-black">
              <ShieldCheck size={26} />
            </div>
            <div>
              <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#FFC759]">
                COMMISSION EXAM CODE · SERIES [{bookletSeries}]
              </span>
              <h2 className="font-headline text-lg sm:text-xl font-black text-white">
                {isTamil ? 'தேர்வுக்கூட விதிமுறைகள் & OMR அறிவுரைகள்' : 'Official TNPSC Examination Code'}
              </h2>
            </div>
          </div>

          <ul className="space-y-3.5 text-xs text-slate-300 leading-relaxed font-sans">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={16} className="text-[#FFC759] mt-0.5 flex-shrink-0" />
              <span>
                <strong className="text-white">Duration & Question Count:</strong> Exactly {durationMinutes} minutes for {questionCount} questions ({examQuestions.length || questionCount} total items). The timer starts upon clicking Begin.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={16} className="text-[#FFC759] mt-0.5 flex-shrink-0" />
              <span>
                <strong className="text-white">Option (E) Mandatory Rule:</strong> If you do not know the answer, you <strong className="text-[#FFC759]">must shade Option (E) (Answer not known / விடை தெரியவில்லை)</strong>. Leaving rows completely unshaded attracts a 0.5-mark penalty per Commission regulations.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={16} className="text-[#FFC759] mt-0.5 flex-shrink-0" />
              <span>
                <strong className="text-white">Official 10-Minute Bell:</strong> A warning chime will ring at the final 10 minutes to verify your OMR sheet and Section IV bubble tallies.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={16} className="text-[#FFC759] mt-0.5 flex-shrink-0" />
              <span>
                <strong className="text-white">Scorecard & Cut-off Diagnostic:</strong> Instant evaluation against official {TNPSC_COMMUNITY_BENCHMARKS[communityCategory].labelEn} benchmarks with 1-click mistake auto-logging.
              </span>
            </li>
          </ul>

          <div className="pt-4 border-t-2 border-black/50 flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={() => {
                arcadeAudio.play('click');
                setStage('CONFIG');
              }}
              className="codedex-btn codedex-btn-dark px-4 py-2.5 text-xs font-headline font-bold text-slate-200 hover:text-white"
            >
              {isTamil ? 'மாற்றியமை' : 'Adjust Settings'}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  openMockHallTicket();
                }}
                className="codedex-btn codedex-btn-crimson px-3 py-2 text-xs font-black text-white flex items-center gap-1.5"
                title="View Official TNPSC Mock Hall Ticket"
              >
                <FileText size={14} />
                <span>{isTamil ? 'அனுமதிச் சீட்டு' : 'Hall Ticket'}</span>
              </button>

              <button
                onClick={handleStartExam}
                className="codedex-btn codedex-btn-gold flex items-center gap-2 px-6 py-2.5 text-xs font-headline font-black"
              >
                <Zap size={16} />
                <span>{isTamil ? 'தேர்வைத் தொடங்கு' : 'Enter Exam Hall'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. IN_PROGRESS LIVE EXAM
  // =========================================================================
  if (stage === 'IN_PROGRESS') {
    const currentQ: AcademicPYQ | undefined = examQuestions[currentIdx];
    if (!currentQ) return null;

    const currentAnswer = answers[currentQ.id];
    const isMarked = markedForReview.has(currentQ.id);

    return (
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 py-3 space-y-3 animate-fadeIn">
        {/* Warning Bell Toast Banner */}
        {showWarningBanner && (
          <div className="p-3 rounded-xl bg-amber-500/20 border-2 border-amber-400 text-amber-200 flex items-center justify-between gap-3 text-xs font-headline font-black animate-bounce shadow-xl">
            <div className="flex items-center gap-2.5">
              <Bell size={18} className="text-amber-400 animate-pulse" />
              <span>
                {isTamil
                  ? 'எச்சரிக்கை மணி ஒலித்தது! இன்னும் 10 நிமிடங்கள் மட்டுமே உள்ளன. விடை தெரியாத வினாக்களுக்கு (E) வட்டத்தை நிழலிட்டுள்ளீர்களா என சரிபார்க்கவும்.'
                  : '10-Minute Warning Bell Rang! Verify your OMR bubbles and ensure Option (E) is shaded for unknown items.'}
              </span>
            </div>
            <button
              onClick={() => setShowWarningBanner(false)}
              className="text-amber-400 hover:text-white flex items-center justify-center p-1.5 cursor-pointer min-w-[36px] min-h-[36px]"
              aria-label="Dismiss warning banner"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Top Commission Hall Bar */}
        <div className="codedex-card p-3.5 rounded-xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="font-headline text-xs font-black text-white flex items-center gap-2">
              <span>Q. {currentIdx + 1} / {examQuestions.length}</span>
              <span className="codedex-pill bg-[#FFC759] text-black font-mono text-[9px] font-black uppercase">
                SERIES [{bookletSeries}]
              </span>
            </div>
            <span className="font-mono text-[10px] text-slate-400 hidden md:inline truncate max-w-xs">
              {currentQ.unitNameEn}
            </span>
          </div>

          {/* Center: Countdown Clock with Soundscape indicator */}
          <div className="flex items-center gap-2.5">
            <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg border-2 border-black font-mono font-black text-sm shadow-[3px_3px_0px_#000] ${
              secondsRemaining <= 300
                ? 'bg-[#FF5757] text-white animate-pulse'
                : 'bg-[#151C33] text-[#FFC759]'
            }`}>
              <Timer size={15} />
              <span>{formatTimer(secondsRemaining)}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('toggle');
                setAmbientSound(!ambientSound);
              }}
              className="codedex-btn codedex-btn-dark p-1.5 rounded-lg text-slate-300 hover:text-white cursor-pointer"
              title={ambientSound ? 'Mute Exam Soundscape' : 'Unmute Exam Soundscape'}
            >
              {ambientSound ? <Volume2 size={14} className="text-[#3BCA6D]" /> : <VolumeX size={14} />}
            </button>
          </div>

          {/* Right: Layout Switcher & Submit */}
          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-[#0B101E] border-2 border-black rounded-lg p-0.5 text-[11px] font-headline font-bold">
              <button
                type="button"
                onClick={() => setViewMode('SPLIT')}
                className={`px-2 py-1 rounded-md transition-all ${
                  viewMode === 'SPLIT'
                    ? 'bg-[var(--accent-gold)] text-black font-black'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
                title="Split View: Question Paper and OMR Sheet side by side"
              >
                Split
              </button>
              <button
                type="button"
                onClick={() => setViewMode('BOOKLET')}
                className={`px-2 py-1 rounded-md transition-all ${
                  viewMode === 'BOOKLET'
                    ? 'bg-[var(--accent-gold)] text-black font-black'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
                title="Question Booklet only"
              >
                Booklet
              </button>
              <button
                type="button"
                onClick={() => setViewMode('OMR')}
                className={`px-2 py-1 rounded-md transition-all ${
                  viewMode === 'OMR'
                    ? 'bg-[var(--accent-gold)] text-black font-black'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
                title="OMR Sheet only"
              >
                OMR
              </button>
            </div>

            <button
              data-qa="submit-paper-btn"
              onClick={() => {
                arcadeAudio.play('buttonPress');
                handleSubmitExam();
              }}
              className="btn-3d-volt px-3.5 py-1.5 text-xs font-headline font-black text-black"
            >
              {isTamil ? 'தேர்வை முடி' : 'Submit Paper'}
            </button>
          </div>
        </div>

        {/* Main Exam Area */}
        <div className={viewMode === 'SPLIT' ? 'exam-hall-split-grid' : 'w-full'}>
          {/* Left Column: Question Booklet Paper */}
          {(viewMode === 'SPLIT' || viewMode === 'BOOKLET') && (
            <div className="codedex-card p-5 sm:p-6 rounded-2xl space-y-5 w-full">
              {/* Question Stem Header */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="codedex-pill bg-[#151C33] text-slate-200 font-mono text-[9px] font-black uppercase tracking-wider">
                    {currentQ.provenance.badgeText}
                  </span>
                  <span className="font-mono text-[#FFC759] font-black">
                    1.5 Marks · TNPSC Standard
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
                  {currentQ.stemEn}
                </h3>
                {currentQ.stemTa && (
                  <p className="font-tamil text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {currentQ.stemTa}
                  </p>
                )}
              </div>

              {/* Specialized Question Types */}
              {currentQ.questionType === 'assertion_reason' && (
                <div className="p-3.5 rounded-xl bg-[#0B101E] border-2 border-black shadow-[2px_2px_0px_#000] space-y-2 text-xs text-slate-200">
                  <p><strong className="font-mono font-black text-[#FFC759]">Assertion [A]:</strong> {currentQ.assertionEn}</p>
                  <p><strong className="font-mono font-black text-[#8FDCE7]">Reason [R]:</strong> {currentQ.reasonEn}</p>
                </div>
              )}

              {currentQ.questionType === 'match_table' && currentQ.tableRows && (
                <div className="rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] overflow-hidden text-xs">
                  <div className="grid grid-cols-2 bg-[#151C33] p-2.5 font-headline font-black text-white uppercase tracking-wider border-b-2 border-black">
                    <span>Column I</span>
                    <span>Column II</span>
                  </div>
                  {currentQ.tableRows.map((row, rIdx) => (
                    <div key={rIdx} className={`grid grid-cols-2 p-2.5 ${rIdx % 2 === 0 ? 'bg-[#0E1424]' : 'bg-[#0B101E]'}`}>
                      <span className="font-medium text-slate-200">{row.leftEn}</span>
                      <span className="font-medium text-slate-200">{row.rightEn}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Options List */}
              <div className="space-y-2.5 pt-1">
                {currentQ.options.map((opt) => {
                  const isSelected = currentAnswer === opt.label;
                  const isOptE = opt.label === 'E';

                  return (
                    <button
                      key={opt.label}
                      data-qa={`booklet-opt-${opt.label}`}
                      onClick={() => handleSelectOption(currentQ.id, opt.label as any)}
                      className={`w-full p-3 rounded-xl border-2 text-left text-xs transition-all flex items-start gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-[#151C33] border-[#FFC759] text-white font-bold shadow-[4px_4px_0px_#000]'
                          : isOptE
                          ? 'bg-[#0B101E] border-dashed border-[#FFC759]/60 text-slate-300 hover:border-[#FFC759] shadow-[2px_2px_0px_#000]'
                          : 'bg-[#0B101E] border-black text-slate-200 hover:border-[#FFC759]/70 shadow-[3px_3px_0px_#000]'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-lg font-mono font-black text-xs flex items-center justify-center flex-shrink-0 border-2 border-black ${
                        isSelected
                          ? 'bg-[#FFC759] text-black'
                          : isOptE
                          ? 'bg-[#151C33] text-[#FFC759]'
                          : 'bg-[#151C33] text-slate-300'
                      }`}>
                        {opt.label}
                      </span>
                      <div className="flex-1 leading-snug">
                        <span>{opt.textEn}</span>
                        {opt.textTa && (
                          <span className="block font-tamil text-[11px] text-slate-400 mt-0.5">
                            {opt.textTa}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Navigation & Review Bar */}
              <div className="flex items-center justify-between pt-4 border-t border-[#20202D]">
                <div className="flex items-center gap-2">
                  <button
                    disabled={currentIdx === 0}
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setCurrentIdx((prev) => prev - 1);
                    }}
                    className="btn-3d-dark px-3.5 py-2 text-xs font-headline font-bold text-gray-300 hover:text-white disabled:opacity-30 transition-all flex items-center gap-1.5"
                  >
                    <ArrowLeft size={14} />
                    <span>Previous</span>
                  </button>
                  <button
                    disabled={currentIdx === examQuestions.length - 1}
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setCurrentIdx((prev) => prev + 1);
                    }}
                    className="btn-3d-dark px-3.5 py-2 text-xs font-headline font-bold text-gray-300 hover:text-white disabled:opacity-30 transition-all flex items-center gap-1.5"
                  >
                    <span>Next</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

                <button
                  onClick={() => handleToggleReview(currentQ.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-headline font-bold transition-all ${
                    isMarked
                      ? 'bg-purple-950/60 border border-purple-500 text-purple-300 border-b-[3px] border-b-purple-600'
                      : 'btn-3d-dark text-gray-400 hover:text-white'
                  }`}
                >
                  <Flag size={14} />
                  <span>{isMarked ? 'Marked for Review' : 'Mark for Review'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Right Column: Interactive OMR Bubble Sheet */}
          {(viewMode === 'SPLIT' || viewMode === 'OMR') && (
            <div className="w-full">
              <OmrBubbleSheet
                questions={examQuestions}
                currentIdx={currentIdx}
                answers={answers}
                markedForReview={markedForReview}
                onSelectOption={handleSelectOption}
                onSelectQuestion={(idx) => {
                  arcadeAudio.play('click');
                  setCurrentIdx(idx);
                }}
                isTamil={isTamil}
                bookletSeries={bookletSeries}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4. DIAGNOSTIC RESULT STAGE (With Community Cut-off Predictor)
  // =========================================================================
  if (stage === 'RESULT' && examResult) {
    const targetMeta = TNPSC_COMMUNITY_BENCHMARKS[communityCategory];
    const diffToCutoff = examResult.percentageScore - targetMeta.cutoff;
    const isCleared = diffToCutoff >= 0;

    return (
      <div className="flex-1 w-full max-w-full mx-auto px-2 sm:px-4 py-4 space-y-6 animate-fadeIn">
        {/* Scorecard Hero */}
        <div className="codedex-card-raised matiks-grid-bg p-6 sm:p-8 rounded-2xl border-[#FFC759] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="codedex-pill bg-[#FFC759] text-black font-mono text-[10px] font-black uppercase tracking-widest">
                OFFICIAL COMMISSION SCORECARD · SERIES [{bookletSeries}]
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-black text-white tracking-tight">
                {isTamil ? 'தேர்வு முடிவுகள் & கட்-ஆஃப் கணிப்பு' : 'Diagnostic Scorecard & Cut-Off Predictor'}
              </h2>
            </div>

            <div className="flex items-center gap-3.5 bg-[#0B101E] border-2 border-black p-3.5 rounded-2xl shadow-[4px_4px_0px_#000]">
              <Award size={32} className="text-[#FFC759]" />
              <div>
                <div className="font-headline text-2xl font-black text-white">
                  {examResult.score} / {examResult.maxScore} <span className="text-xs font-mono text-slate-400">Marks</span>
                </div>
                <div className="font-mono text-xs font-black text-[#3BCA6D]">
                  {examResult.percentageScore}% Overall Score
                </div>
              </div>
            </div>
          </div>

          {/* Metric Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-[#0B101E] border-2 border-black border-b-[4px] border-b-[#3BCA6D] text-center shadow-[3px_3px_0px_#000]">
              <div className="font-mono text-xl font-black text-[#3BCA6D]">{examResult.correctCount}</div>
              <div className="font-headline text-[11px] font-bold text-slate-300 mt-0.5">Correct Answers</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B101E] border-2 border-black border-b-[4px] border-b-[#FF5757] text-center shadow-[3px_3px_0px_#000]">
              <div className="font-mono text-xl font-black text-[#FF5757]">{examResult.incorrectCount}</div>
              <div className="font-headline text-[11px] font-bold text-slate-300 mt-0.5">Incorrect Attempts</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B101E] border-2 border-black border-b-[4px] border-b-[#FFC759] text-center shadow-[3px_3px_0px_#000]">
              <div className="font-mono text-xl font-black text-[#FFC759]">{examResult.optECount}</div>
              <div className="font-headline text-[11px] font-bold text-slate-300 mt-0.5">Option (E) Shaded</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B101E] border-2 border-black border-b-[4px] border-b-[#8FDCE7] text-center shadow-[3px_3px_0px_#000]">
              <div className="font-mono text-xl font-black text-[#8FDCE7]">{examResult.avgSecondsPerQ}s</div>
              <div className="font-headline text-[11px] font-bold text-slate-300 mt-0.5">Pacing Velocity / Q</div>
            </div>
          </div>

          {/* Unshaded Penalty Warning if applicable */}
          {examResult.unshadedPenaltyMarks > 0 && (
            <div className="p-3.5 rounded-xl bg-[#2E1118] border-2 border-black border-l-4 border-l-[#FF5757] text-xs text-rose-200 flex items-center gap-2.5 shadow-[3px_3px_0px_#000]">
              <AlertTriangle size={16} className="text-[#FF5757] shrink-0" />
              <span>
                <strong>TNPSC OMR Discipline Penalty Applied:</strong> -{examResult.unshadedPenaltyMarks} marks deducted for {examResult.skippedCount} completely unshaded rows. Always shade Option (E) for unknown questions!
              </span>
            </div>
          )}

          {/* TNPSC Community Quota Cut-Off Clearance Predictor */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-[#FFC759]" />
                <h3 className="font-headline text-xs sm:text-sm font-black text-white">
                  {isTamil ? 'சமூக இடஒதுக்கீட்டு கட்-ஆஃப் தேர்ச்சி கணிப்பு:' : 'Commission Community Cut-Off Clearance Engine:'}
                </h3>
              </div>

              {/* Status Badge */}
              <div className={`codedex-pill text-xs font-headline font-black flex items-center gap-1.5 w-fit ${
                diffToCutoff >= 4
                  ? 'bg-[#3BCA6D] text-black'
                  : diffToCutoff >= -2
                  ? 'bg-[#FFC759] text-black'
                  : 'bg-[#FF5757] text-white'
              }`}>
                <span>
                  {diffToCutoff >= 4
                    ? 'SAFE ZONE (Qualified with Margin)'
                    : diffToCutoff >= -2
                    ? 'BORDERLINE (Within Strike Range)'
                    : 'BELOW CUT-OFF THRESHOLD'}
                </span>
                <span className="font-mono text-[10px]">
                  ({diffToCutoff >= 0 ? `+${diffToCutoff}%` : `${diffToCutoff}%`})
                </span>
              </div>
            </div>

            {/* Cut-off Comparative Scale */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-1 font-mono text-[11px]">
              {Object.entries(TNPSC_COMMUNITY_BENCHMARKS).map(([code, meta]) => {
                const passed = examResult.percentageScore >= meta.cutoff;
                const isSelectedCat = communityCategory === code;

                return (
                  <div
                    key={code}
                    className={`p-2 rounded-lg border-2 text-center transition-all shadow-[2px_2px_0px_#000] ${
                      isSelectedCat
                        ? passed
                          ? 'bg-[#0E2B1E] border-[#3BCA6D] text-white'
                          : 'bg-[#2E1118] border-[#FF5757] text-white'
                        : 'bg-[#0B101E] border-black text-slate-400'
                    }`}
                  >
                    <div className="font-black text-xs text-white">{code}</div>
                    <div className="text-[10px] text-slate-400">Target: {meta.cutoff}%</div>
                    <div className={`text-[10px] font-bold mt-1 ${passed ? 'text-[#3BCA6D]' : 'text-[#FF5757]'}`}>
                      {passed ? 'CLEAR' : 'GAP'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Weak Topics & Remediation */}
          {examResult.weakTopics.length > 0 && (
            <div className="p-4 rounded-xl bg-[#0B101E] border-2 border-black border-l-4 border-l-[#FFC759] shadow-[3px_3px_0px_#000] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-headline font-black text-[#FFC759]">
                  <AlertCircle size={15} />
                  <span>{isTamil ? 'மீள்பார்வை தேவைப்படும் பலவீன பகுதிகள்:' : 'Identified Weak Areas (Remediation):'}</span>
                </div>

                {/* One-Click Auto-Log into Mistake Notebook */}
                {examResult.incorrectCount > 0 && (
                  <button
                    data-qa="autolog-mistakes-btn"
                    disabled={mistakesLogged}
                    onClick={handleAutoLogMistakes}
                    className={`codedex-btn flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-headline font-black transition-all cursor-pointer ${
                      mistakesLogged
                        ? 'codedex-btn-green text-black cursor-default'
                        : 'codedex-btn-gold text-black'
                    }`}
                  >
                    <BookMarked size={12} />
                    <span>
                      {mistakesLogged
                        ? '✓ Missed Questions Logged in Notebook'
                        : `Auto-Log ${examResult.incorrectCount} Misconceptions to Notebook`}
                    </span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {examResult.weakTopics.map((w, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#151C33] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="font-bold text-white">{w.topic}</span>
                      <span className="font-mono text-[11px] text-slate-400 ml-2">
                        ({w.incorrectCount} incorrect attempt)
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        arcadeAudio.play('buttonPress');
                        arcadeAudio.haptic('light');
                        setActiveTeachMeTopic({ topic: w.topic, unit: w.unitId });
                      }}
                      className="codedex-btn codedex-btn-gold flex items-center gap-1.5 px-3 py-1.5 text-xs font-headline font-black flex-shrink-0"
                    >
                      <Sparkles size={13} className="text-black" />
                      <span>Teach Me This</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Return & Next Actions */}
          <div className="pt-4 border-t border-[#222230] flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                arcadeAudio.play('click');
                setStage('CONFIG');
              }}
              className="btn-3d-dark flex items-center gap-1.5 px-4 py-2.5 text-xs font-headline font-bold text-gray-200 hover:text-white"
            >
              <RotateCcw size={14} />
              <span>{isTamil ? 'மீண்டும் தேர்வு எழுது' : 'Retake New Exam Paper'}</span>
            </button>

            <button
              onClick={() => {
                arcadeAudio.play('buttonPress');
                setScreen('practice');
              }}
              className="btn-3d-gold px-5 py-2.5 text-xs font-headline font-black"
            >
              {isTamil ? 'பயிற்சிக் களத்திற்குத் திரும்பு' : 'Return to Practice Vault'}
            </button>
          </div>
        </div>

        {/* Teach Me Sub-Modal for Weak Area Remediation */}
        {activeTeachMeTopic && (
          <TeachMeModal
            concept={activeTeachMeTopic.topic}
            unit={activeTeachMeTopic.unit}
            isOpen={!!activeTeachMeTopic}
            onClose={() => setActiveTeachMeTopic(null)}
          />
        )}
      </div>
    );
  }

  return null;
};
