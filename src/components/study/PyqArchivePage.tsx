import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  BookOpen,
  Calendar,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Star,
  MessageSquare,
  Zap,
  ArrowRight,
  RotateCcw,
  SlidersHorizontal,
  ChevronDown,
} from 'lucide-react';
import {
  AcademicPYQ,
  SyllabusUnitId,
  ExamFamily,
  AcademicQuestionType,
  QuestionProvenanceType,
  UserPracticeStatus,
} from '../../types/pyq';
import { pyqService } from '../../services/pyqService';
import { journeyService } from '../../services/journeyService';
import { AUTHENTIC_PYQ_REPOSITORY } from '../../data/pyqSyllabusData';
import { LearnFromThisModal } from './LearnFromThisModal';
import { TeachMeModal } from './TeachMeModal';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

const resolveUnitParam = (raw: string | null): SyllabusUnitId | 'all' => {
  if (!raw || raw === 'all') return 'all';
  const clean = raw.replace(/^unit[-_]?/i, '').trim();
  const canonicalIds = ['1', '2', '3A', '3B', '4', '5A', '5B', '6A', '6B', '6C', '7', '8'];
  if (canonicalIds.includes(clean)) {
    return clean as SyllabusUnitId;
  }
  const lower = clean.toLowerCase();
  if (lower === 'polity' || clean === '5' || lower.includes('foundation') || lower.includes('right')) {
    return '4'; // Canonical Polity Unit in PYQ archive
  }
  if (lower.includes('science')) return '1';
  if (lower.includes('geography')) return '2';
  if (lower.includes('economy')) return '5A';
  if (lower.includes('thirukkural') || lower.includes('kural')) return '6C';
  return 'all';
};

export const PyqArchivePage: React.FC = () => {
  const { uiLanguage, setScreen, recordMistake, openAiTeacher } = useApp();
  const isTamil = uiLanguage === 'ta';

  // Filters State — Section 15 Continuity (reads URL search params if navigated from Smart Library)
  const [selectedUnit, setSelectedUnit] = useState<SyllabusUnitId | 'all'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return resolveUnitParam(params.get('unit'));
    }
    return 'all';
  });
  const [selectedFamily, setSelectedFamily] = useState<ExamFamily | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<AcademicQuestionType | 'all'>('all');
  const [selectedProvenance, setSelectedProvenance] = useState<QuestionProvenanceType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const t = params.get('topic');
      if (t) {
        return t.replace(/[-_]+/g, ' ');
      }
    }
    return '';
  });
  const [selectedStatus, setSelectedStatus] = useState<UserPracticeStatus | 'all'>('all');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState<boolean>(false);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const u = params.get('unit');
      if (u) {
        setSelectedUnit(resolveUnitParam(u));
      }
      const t = params.get('topic');
      if (t) {
        setSearchQuery(t.replace(/[-_]+/g, ' '));
      }
      const b = params.get('bookmarked');
      if (b === '1' || b === 'true') {
        setShowBookmarkedOnly(true);
      }
    }
  }, []);

  // Question Interaction State
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [userSelectedOptions, setUserSelectedOptions] = useState<Record<string, 'A' | 'B' | 'C' | 'D' | 'E'>>({});
  const [learnFromQuestion, setLearnFromQuestion] = useState<AcademicPYQ | null>(null);
  const [activeTeachMeConcept, setActiveTeachMeConcept] = useState<{ concept: string; unit: string } | null>(null);
  const [understoodIds, setUnderstoodIds] = useState<Set<string>>(new Set());
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    AUTHENTIC_PYQ_REPOSITORY.forEach(q => {
      if (pyqService.isBookmarked(q.id)) initial.add(q.id);
    });
    return initial;
  });

  const units = useMemo(() => pyqService.getUnits(), []);

  const questions = useMemo(() => {
    const base = pyqService.getFilteredQuestions({
      unitId: selectedUnit,
      family: selectedFamily,
      year: selectedYear,
      questionType: selectedType,
      provenance: selectedProvenance,
      status: selectedStatus,
      searchQuery,
    });
    return showBookmarkedOnly ? base.filter(q => bookmarkedIds.has(q.id)) : base;
  }, [selectedUnit, selectedFamily, selectedYear, selectedType, selectedProvenance, selectedStatus, searchQuery, showBookmarkedOnly, bookmarkedIds]);

  const handleSelectOption = (
    q: AcademicPYQ,
    optLabel: 'A' | 'B' | 'C' | 'D' | 'E',
    e?: React.MouseEvent
  ) => {
    setUserSelectedOptions((prev) => ({ ...prev, [q.id]: optLabel }));
    setRevealedSolutions((prev) => ({ ...prev, [q.id]: true }));
    const isCorrect = optLabel === q.correctOption;
    pyqService.recordAttempt(q.id, optLabel, isCorrect);

    if (isCorrect) {
      arcadeAudio.play('correct');
      arcadeAudio.haptic('success');
      triggerNeonBurst({
        x: e?.clientX,
        y: e?.clientY,
        count: 32,
        sound: false,
      });
    } else {
      arcadeAudio.play('incorrect');
      arcadeAudio.haptic('warning');
    }

    // Record into deterministic Journey Engine
    journeyService.recordLearningEvent({
      type: isCorrect ? 'PYQ_CORRECT' : 'PYQ_INCORRECT',
      questionId: q.id,
      unitId: q.unitId,
      topicId: q.topic,
      metadata: {
        selectedOption: optLabel,
        correctOption: q.correctOption,
        provenanceType: q.provenance.type,
      },
    });

    if (!isCorrect && recordMistake) {
      recordMistake({
        questionId: q.id,
        topicId: q.topic,
        topicTitleEn: q.topic,
        topicTitleTa: q.topic,
        concept: q.topic,
        userAnswerIndex: 'ABCDE'.indexOf(optLabel),
        correctAnswerIndex: 'ABCDE'.indexOf(q.correctOption),
        mistakeType: 'QUESTION_INTERPRETATION',
        noteEn: q.explanation.whyEn || q.explanation.verdictTable?.[0]?.reasonEn || 'Examiner distractor trap',
        noteTa: q.explanation.whyTa || q.explanation.verdictTable?.[0]?.reasonTa || 'தேர்வாணைய குழப்பப் பொறி',
      });
    }
  };

  const handleToggleBookmark = (qId: string) => {
    arcadeAudio.play('click');
    arcadeAudio.haptic('light');
    const isNowBookmarked = pyqService.toggleBookmark(qId);
    setBookmarkedIds(prev => {
      const next = new Set(prev);
      if (isNowBookmarked) next.add(qId);
      else next.delete(qId);
      return next;
    });
    journeyService.recordLearningEvent({
      type: 'BOOKMARK_CREATED',
      questionId: qId,
      metadata: { isBookmarked: isNowBookmarked },
    });
  };

  const handleMarkUnderstood = (q: AcademicPYQ, e?: React.MouseEvent) => {
    arcadeAudio.play('correct');
    arcadeAudio.haptic('success');
    triggerNeonBurst({
      x: e?.clientX,
      y: e?.clientY,
      count: 24,
      sound: false,
    });
    setUnderstoodIds(prev => new Set(prev).add(q.id));
    journeyService.recordLearningEvent({
      type: 'TOPIC_MASTERED',
      questionId: q.id,
      unitId: q.unitId,
      topicId: q.topic,
      metadata: { action: 'user_marked_understood' },
    });
  };

  const handlePracticeSimilar = (q: AcademicPYQ) => {
    arcadeAudio.play('pop');
    arcadeAudio.haptic('light');
    setSelectedUnit(q.unitId);
    setSearchQuery(q.topic);
  };

  return (
    <div className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 page-enter-motion matiks-grid-bg relative">
      {/* Top Hero & Academic Header */}
      <div className="codedex-card-raised matiks-grid-bg flex flex-col md:flex-row md:items-center justify-between gap-5 p-6 rounded-2xl bg-[#0E1424] border-[3px] border-black shadow-[6px_6px_0px_#000000]">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md bg-[var(--accent-gold)]/15 border border-[var(--accent-gold)]/40 text-[var(--accent-gold)]">
              {isTamil ? 'அதிகாரப்பூர்வ முந்தைய வினாக்கள் காப்பகம்' : 'OFFICIAL TNPSC ARCHIVE'}
            </span>
            <span className="codedex-pill bg-[#8FDCE7] text-black font-mono font-black text-xs">
              ⚡ ASPIRE1 PYQ VAULT
            </span>
            <span className="codedex-pill bg-[#151C33] text-slate-300 font-mono text-xs font-bold border-2 border-black shadow-[2px_2px_0px_#000]">
              <span className="text-[#3BCA6D] font-black">{questions.length}</span> {isTamil ? 'வினாக்கள்' : 'Questions Matched'}
            </span>
            <span className="codedex-pill bg-[#151C33] text-slate-300 font-mono text-xs font-bold border-2 border-black shadow-[2px_2px_0px_#000]">
              Total <span className="text-[#FFC759] font-black">{units.reduce((acc, curr) => acc + curr.totalPYQCount, 0).toLocaleString()}</span> in Bank
            </span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl font-black text-white tracking-tight">
            {isTamil ? 'TNPSC பாடத்திட்ட வாரியான முந்தைய வினாக்கள்' : 'Unit-Wise Previous Year Questions'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            {isTamil
              ? 'பாடத்திட்ட அலகுகள், தேர்வுகள் மற்றும் ஆண்டுகள் வாரியாக அதிகாரப்பூர்வ வினாக்களை பயிலுங்கள். ஒவ்வொரு வினாவிலிருந்தும் நேரடி கற்றல் வழிகாட்டி இணைக்கப்பட்டுள்ளது.'
              : 'Browse authenticated questions by syllabus unit, exam family, and year. Directly bridge any question into interactive concept mastery.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              arcadeAudio.haptic('medium');
              setScreen('mock-test');
            }}
            className="codedex-btn codedex-btn-gold flex items-center gap-2 px-5 py-2.5 text-xs font-headline font-black tracking-wide"
          >
            <Zap size={15} />
            <span>{isTamil ? 'தேர்வு முறை பயிற்சி' : 'Enter Exam Mode'}</span>
          </button>
        </div>
      </div>

      {/* Syllabus Unit Tactile Card Deck Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-400 px-1">
          <div className="flex items-center gap-2 font-headline tracking-wide text-white font-extrabold uppercase text-xs">
            <BookOpen size={15} className="text-[#FFC759]" />
            <span>{isTamil ? 'பாடத்திட்ட அலகுகள்' : 'Syllabus Units'}</span>
          </div>
          {selectedUnit !== 'all' && (
            <button
              onClick={() => {
                arcadeAudio.play('pop');
                setSelectedUnit('all');
              }}
              className="codedex-pill bg-[#151C33] text-[#FFC759] hover:bg-[#1E294B] font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer border-2 border-black"
            >
              <span>{isTamil ? 'அனைத்து அலகுகளையும் காட்டு' : 'Reset to All Units'}</span>
              <RotateCcw size={12} />
            </button>
          )}
        </div>

        <div className="flex gap-3 overflow-x-auto pb-3 pt-1 no-scrollbar">
          {/* ALL SYLLABUS CARD */}
          <button
            onClick={() => {
              arcadeAudio.play('pop');
              arcadeAudio.haptic('light');
              setSelectedUnit('all');
            }}
            className={`codedex-card flex-shrink-0 text-left flex flex-col justify-between rounded-2xl ${
              selectedUnit === 'all'
                ? 'bg-gradient-to-b from-[#FFC759] to-[#E5A93C] text-black border-black shadow-[5px_5px_0px_#000] -translate-y-1'
                : 'text-gray-300'
            }`}
            style={{ minWidth: '175px', padding: '14px 16px' }}
          >
            <div className="flex items-center justify-between w-full gap-2 whitespace-nowrap">
              <span className={`font-mono text-[11px] uppercase font-black tracking-wider px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 ${
                selectedUnit === 'all' ? 'bg-black/25 text-black' : 'bg-white/10 text-gray-300'
              }`}>
                {isTamil ? 'அனைத்தும்' : 'ALL'}
              </span>
              <span className={`font-mono text-[11px] font-black px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 ${
                selectedUnit === 'all' ? 'bg-black/30 text-black' : 'bg-black/40 text-[#FFC759] border border-[#FFC759]/40'
              }`}>
                {units.reduce((acc, curr) => acc + curr.totalPYQCount, 0).toLocaleString()} Qs
              </span>
            </div>
            <span className={`font-headline text-sm font-black mt-3 leading-tight ${
              selectedUnit === 'all' ? 'text-black' : 'text-white'
            }`}>
              {isTamil ? 'அனைத்து அலகுகளும்' : 'All Syllabus Units'}
            </span>
          </button>

          {/* UNIT SPECIFIC CARDS */}
          {units.map((u) => {
            const isActive = selectedUnit === u.id;
            return (
              <button
                key={u.id}
                onClick={() => {
                  arcadeAudio.play('pop');
                  arcadeAudio.haptic('light');
                  setSelectedUnit(u.id);
                }}
                className={`codedex-card flex-shrink-0 text-left flex flex-col justify-between rounded-2xl ${
                  isActive
                    ? 'border-[#FFC759] bg-[#1E294B] shadow-[5px_5px_0px_#000] -translate-y-1'
                    : 'text-gray-300'
                }`}
                style={{ minWidth: '215px', maxWidth: '250px', padding: '14px 16px' }}
              >
                <div className="flex items-center justify-between w-full gap-2 whitespace-nowrap">
                  <span className={`font-mono text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 ${
                    isActive ? 'bg-[#FFC759] text-black' : 'bg-white/10 text-gray-300'
                  }`}>
                    {u.code.replace('-', ' ')}
                  </span>
                  <span className={`font-mono text-[11px] font-black px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#FFC759]/20 text-[#FFC759] border border-[#FFC759]/40'
                      : 'bg-black/40 text-gray-400 border border-white/5'
                  }`}>
                    {u.totalPYQCount.toLocaleString()} Qs
                  </span>
                </div>
                <span className={`font-headline text-xs font-bold mt-3 line-clamp-2 leading-snug ${
                  isActive ? 'text-white' : 'text-gray-300'
                }`}>
                  {isTamil ? u.nameTa : u.nameEn}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Matrix (Family, Year, Type, Provenance, Search) */}
      <div className="codedex-card p-4 rounded-2xl space-y-3 mb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[220px]">
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isTamil ? 'வினா, தலைப்பு அல்லது பாடம் தேடு...' : 'Search question text, topic, or keyword...'}
              className="w-full bg-[#181824] border border-[#2A2A3C] focus:border-[var(--accent-gold)] rounded-xl text-xs text-white placeholder-gray-500 outline-none transition-all shadow-inner"
              style={{ padding: '10px 14px 10px 38px' }}
            />
          </div>

          {/* Exam Family Filter */}
          <select
            value={selectedFamily}
            onChange={(e) => {
              arcadeAudio.play('pop');
              setSelectedFamily(e.target.value as any);
            }}
            className="bg-[#181824] border border-[#2A2A3C] text-xs text-gray-200 font-medium rounded-xl px-3 py-2.5 outline-none focus:border-[var(--accent-gold)] cursor-pointer"
          >
            <option value="all">{isTamil ? 'அனைத்து தேர்வுக் குழுக்கள்' : 'All Exam Families'}</option>
            <option value="Group I / IA / IB / IC">Group I / IA / IB / IC</option>
            <option value="Group II / IIA / III">Group II / IIA / III</option>
            <option value="Group IV / V-VIII">Group IV / V-VIII</option>
            <option value="Technical Services">Technical Services</option>
            <option value="Departmental / Other">Departmental / Other</option>
          </select>

          {/* Year Filter */}
          <select
            value={selectedYear}
            onChange={(e) => {
              arcadeAudio.play('pop');
              setSelectedYear(e.target.value);
            }}
            className="bg-[#181824] border border-[#2A2A3C] text-xs text-gray-200 font-medium rounded-xl px-3 py-2.5 outline-none focus:border-[var(--accent-gold)] cursor-pointer font-mono"
          >
            <option value="all">{isTamil ? 'அனைத்து ஆண்டுகள்' : 'All Years'}</option>
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
            <option value="2021">2021</option>
            <option value="2020">2020</option>
          </select>

          {/* Provenance Filter */}
          <select
            value={selectedProvenance}
            onChange={(e) => {
              arcadeAudio.play('pop');
              setSelectedProvenance(e.target.value as any);
            }}
            className="bg-[#181824] border border-[#2A2A3C] text-xs text-gray-200 font-medium rounded-xl px-3 py-2.5 outline-none focus:border-[var(--accent-gold)] cursor-pointer"
          >
            <option value="all">{isTamil ? 'அனைத்து ஆதாரங்கள்' : 'All Sources'}</option>
            <option value="OFFICIAL_PYQ">Official PYQs Only</option>
            <option value="AI_GENERATED">AI Generated Practice</option>
            <option value="COMMUNITY_SHARED">Community Shared</option>
          </select>

          {/* Question Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => {
              arcadeAudio.play('pop');
              setSelectedType(e.target.value as any);
            }}
            className="bg-[#181824] border border-[#2A2A3C] text-xs text-gray-200 font-medium rounded-xl px-3 py-2.5 outline-none focus:border-[var(--accent-gold)] cursor-pointer"
          >
            <option value="all">{isTamil ? 'அனைத்து வினா வகைகள்' : 'All Question Types'}</option>
            <option value="simple">Single MCQ</option>
            <option value="assertion_reason">Assertion & Reason</option>
            <option value="match_table">Match Table</option>
            <option value="multi_statement">Multi-statement</option>
          </select>

          {/* Saved / Bookmarked Questions Toggle */}
          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('pop');
              setShowBookmarkedOnly((prev) => !prev);
            }}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-headline font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
              showBookmarkedOnly
                ? 'bg-[#D9A74A] text-black border-black shadow-[2px_2px_0px_#000]'
                : 'bg-[#181824] text-amber-300 border-[#2A2A3C] hover:border-[var(--accent-gold)]'
            }`}
          >
            <span>⭐</span>
            <span>{isTamil ? `சேமித்தவை (${bookmarkedIds.size})` : `Saved (${bookmarkedIds.size})`}</span>
          </button>
        </div>
      </div>

      {/* Questions Stream */}
      <div className="space-y-5">
        {questions.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-[#14141B] border border-[#22222E] space-y-3 shadow-lg">
            <BookOpen size={36} className="mx-auto text-gray-600" />
            <p className="text-sm font-headline font-bold text-gray-300">
              {isTamil ? 'வினாக்கள் எதுவும் பொருந்தவில்லை' : 'No questions match the active filters.'}
            </p>
            <button
              onClick={() => {
                arcadeAudio.play('click');
                setSelectedUnit('all');
                setSelectedFamily('all');
                setSelectedYear('all');
                setSelectedType('all');
                setSelectedProvenance('all');
                setShowBookmarkedOnly(false);
                setSearchQuery('');
              }}
              className="btn-3d-gold inline-flex items-center gap-1.5 px-4 py-2 text-xs font-headline font-bold"
            >
              <RotateCcw size={13} />
              <span>{isTamil ? 'வடிகட்டிகளை மீட்டமை' : 'Reset all filters'}</span>
            </button>
          </div>
        ) : (
          questions.map((q) => {
            const isRevealed = revealedSolutions[q.id] || false;
            const selectedOpt = userSelectedOptions[q.id];
            const isBookmarked = bookmarkedIds.has(q.id) || pyqService.isBookmarked(q.id);
            const isUnderstood = understoodIds.has(q.id);
            const isAttempted = !!selectedOpt;
            const isCorrect = isAttempted && selectedOpt === q.correctOption;
            const isIncorrect = isAttempted && !isCorrect;

            // Provenance Badge Theme
            let badgeBg = 'bg-blue-950/40 text-blue-300 border-blue-800/40';
            if (q.provenance.type === 'AI_PRACTICE' || (q.provenance.type as string) === 'AI_GENERATED') {
              badgeBg = 'bg-purple-950/40 text-purple-300 border-purple-800/40';
            } else if (q.provenance.type === 'CURATED_PRACTICE' || (q.provenance.type as string) === 'COMMUNITY_SHARED') {
              badgeBg = 'bg-amber-950/40 text-amber-300 border-amber-800/40';
            }

            return (
              <div
                key={q.id}
                className="codedex-card-raised p-5 sm:p-6 rounded-2xl mb-5 space-y-4"
              >
                {/* Question Header & Provenance */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b-2 border-[#1E294B]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="codedex-pill bg-[#151C33] text-[#8FDCE7] border-2 border-black shadow-[2px_2px_0px_#000] text-[10px] font-mono font-black uppercase tracking-wider">
                      {q.provenance.badgeText}
                    </span>
                    <span className="font-mono text-xs text-slate-300 font-bold">
                      {q.unitNameEn} · {q.topic}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {q.intelligence?.repetitionFrequency && q.intelligence.repetitionFrequency >= 2 ? (
                      <span className="codedex-pill bg-[#FFC759] text-black text-[10px] font-mono font-black border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-1">
                        <Zap size={11} className="text-black" /> {q.intelligence.repetitionFrequency}x Repeat
                      </span>
                    ) : null}
                    <button
                      onClick={() => handleToggleBookmark(q.id)}
                      className={`codedex-btn ${isBookmarked ? 'codedex-btn-gold' : 'codedex-btn-dark'} p-2 rounded-xl text-xs`}
                      aria-label="Bookmark"
                    >
                      <Star size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>

                {/* Question Stem */}
                <div className="space-y-2">
                  <p className="text-sm sm:text-base font-black text-white leading-relaxed font-headline">
                    {q.stemEn}
                  </p>
                  {q.stemTa && (
                    <p className="font-tamil text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                      {q.stemTa}
                    </p>
                  )}
                </div>

                {/* Specialized Body: Assertion & Reason */}
                {q.questionType === 'assertion_reason' && (
                  <div className="p-4 rounded-xl bg-[#0A0F1D] border-2 border-black shadow-[3px_3px_0px_#000] space-y-2.5 text-xs text-slate-200">
                    <div>
                      <strong className="font-mono font-black text-[#FFC759]">Assertion [A]:</strong> {q.assertionEn}
                      {q.assertionTa && <p className="font-tamil text-slate-300 pt-0.5">{q.assertionTa}</p>}
                    </div>
                    <div>
                      <strong className="font-mono font-black text-[#FFC759]">Reason [R]:</strong> {q.reasonEn}
                      {q.reasonTa && <p className="font-tamil text-slate-300 pt-0.5">{q.reasonTa}</p>}
                    </div>
                  </div>
                )}

                {/* Specialized Body: Match Table */}
                {q.questionType === 'match_table' && q.tableRows && (
                  <div className="rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] overflow-hidden text-xs">
                    <div className="grid grid-cols-2 bg-[#151C33] p-3 font-headline font-black text-white uppercase tracking-wider border-b-2 border-black">
                      <span>Column I</span>
                      <span>Column II</span>
                    </div>
                    {q.tableRows.map((row, rIdx) => (
                      <div
                        key={rIdx}
                        className={`grid grid-cols-2 p-3 ${rIdx % 2 === 0 ? 'bg-[#0E1424]' : 'bg-[#12182B]'}`}
                      >
                        <div>
                          <p className="text-white font-semibold">{row.leftEn}</p>
                          <p className="font-tamil text-slate-400 text-[11px] pt-0.5">{row.leftTa}</p>
                        </div>
                        <div>
                          <p className="text-white font-semibold">{row.rightEn}</p>
                          <p className="font-tamil text-slate-400 text-[11px] pt-0.5">{row.rightTa}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Specialized Body: Multi-statement */}
                {q.questionType === 'multi_statement' && q.statements && (
                  <div className="p-4 rounded-xl bg-[#0A0F1D] border-2 border-black shadow-[3px_3px_0px_#000] space-y-2.5 text-xs">
                    {q.statements.map((st, sIdx) => (
                      <div key={sIdx} className="space-y-0.5">
                        <p className="text-slate-200">
                          <strong className="font-mono font-black text-[#FFC759]">{st.label}</strong> {st.textEn}
                        </p>
                        {st.textTa && <p className="font-tamil text-[11px] text-slate-400">{st.textTa}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {/* Options Grid with Tactile Neo-Brutalist Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {q.options.map((opt) => {
                    const isSelected = selectedOpt === opt.label;
                    const isCorrect = opt.label === q.correctOption;

                    let btnVariant = 'codedex-btn-dark';
                    if (isRevealed) {
                      if (isCorrect) {
                        btnVariant = 'codedex-btn-green font-bold';
                      } else if (isSelected) {
                        btnVariant = 'bg-[#FF5757] text-white border-2 border-black font-bold';
                      } else {
                        btnVariant = 'codedex-btn-dark opacity-50';
                      }
                    } else if (isSelected) {
                      btnVariant = 'codedex-btn-gold font-bold';
                    }

                    return (
                      <button
                        key={opt.label}
                        onClick={(e) => handleSelectOption(q, opt.label, e)}
                        className={`codedex-btn ${btnVariant} p-3.5 rounded-xl text-left text-xs transition-all flex items-start gap-3 w-full`}
                      >
                        <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono font-black text-xs flex-shrink-0 border-2 border-black shadow-[1px_1px_0px_#000] ${
                          isRevealed && isCorrect
                            ? 'bg-black text-[#3BCA6D]'
                            : isRevealed && isSelected
                            ? 'bg-black text-[#FF5757]'
                            : isSelected
                            ? 'bg-black text-[#FFC759]'
                            : 'bg-[#151C33] text-white'
                        }`}>
                          {opt.label}
                        </span>
                        <div className="flex-1 space-y-0.5">
                          <p className="leading-snug font-medium">{opt.textEn}</p>
                          {opt.textTa && <p className="font-tamil text-[11px] opacity-80 leading-snug">{opt.textTa}</p>}
                        </div>
                        {isRevealed && isCorrect && <CheckCircle2 size={16} className="text-[#3BCA6D] flex-shrink-0 mt-0.5" />}
                        {isRevealed && isSelected && !isCorrect && <AlertCircle size={16} className="text-[#FF5757] flex-shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>

                {/* Solution & Pedagogical Breakdown */}
                {isRevealed && (
                  <div className="p-4 rounded-xl bg-gradient-to-br from-[#12161A] to-[#141A16] border border-emerald-500/40 space-y-3 animate-fadeIn shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-headline font-black text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 size={15} />
                        <span>Correct Answer: Option {q.correctOption}</span>
                      </span>
                      {q.intelligence.commonTrapEn && (
                        <span className="font-mono text-[11px] text-amber-300 bg-amber-950/40 border border-amber-500/40 px-2 py-0.5 rounded font-semibold">
                          ⚠️ {q.intelligence.commonTrapEn}
                        </span>
                      )}
                    </div>

                    {/* Verdict Table if present */}
                    {q.explanation.verdictTable && (
                      <div className="rounded-lg border border-[#2D2D40] overflow-hidden text-[11px]">
                        <div className="grid grid-cols-3 bg-[#1D1D2B] p-2.5 font-headline font-black text-gray-300">
                          <span>Statement/Item</span>
                          <span>Verdict</span>
                          <span>Reason</span>
                        </div>
                        {q.explanation.verdictTable.map((v, vIdx) => (
                          <div key={vIdx} className="grid grid-cols-3 p-2.5 border-t border-[#262638] text-gray-300">
                            <span className="font-medium text-white">{v.item}</span>
                            <span className={v.verdictEn === 'True' || v.verdictEn.includes('Mercury') ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                              {v.verdictEn}
                            </span>
                            <span className="text-gray-400">{v.reasonEn}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {q.explanation.whyEn && (
                      <p className="text-xs text-gray-300 leading-relaxed font-sans">
                        {q.explanation.whyEn}
                      </p>
                    )}
                  </div>
                )}

                {/* Question Action Footer (PYQ as a Learning Object - ASPIRE1 Tactile Actions) */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-[#1E294B]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {/* 1. [Teach Me This] - Dominant when incorrect/trap */}
                    <button
                      onClick={() => {
                        arcadeAudio.play('buttonPress');
                        arcadeAudio.haptic('medium');
                        if (openAiTeacher) {
                          openAiTeacher({
                            entryPoint: 'PYQ',
                            pyqId: q.id,
                            questionId: q.id,
                            questionText: isTamil ? q.stemTa : q.stemEn,
                            conceptId: q.topic,
                            conceptTitle: q.topic,
                            topicId: q.topic,
                            topicTitle: q.topic,
                            unitId: q.unitId,
                            unitTitle: isTamil ? q.unitNameTa : q.unitNameEn,
                            language: isTamil ? 'ta' : 'en',
                            mistakeCategory: isIncorrect ? 'QUESTION_INTERPRETATION' : undefined,
                          });
                        } else {
                          setActiveTeachMeConcept({ concept: q.topic, unit: q.unitId });
                        }
                      }}
                      className={`codedex-btn ${
                        isIncorrect
                          ? 'codedex-btn-gold shadow-[3px_3px_0px_#000]'
                          : 'codedex-btn-dark'
                      } flex items-center gap-1.5 px-3 py-2 text-xs font-bold`}
                    >
                      <Sparkles size={14} className={isIncorrect ? 'text-black' : 'text-[#FFC759]'} />
                      <span>{isTamil ? 'கற்பித்தல் முறை' : 'Teach Me This'}</span>
                    </button>

                    {/* 2. [I Understand] - Dominant when correct */}
                    <button
                      onClick={(e) => handleMarkUnderstood(q, e)}
                      disabled={isUnderstood}
                      className={`codedex-btn ${
                        isUnderstood
                          ? 'codedex-btn-dark opacity-60 cursor-default'
                          : isCorrect
                          ? 'codedex-btn-green font-bold shadow-[3px_3px_0px_#000]'
                          : 'codedex-btn-dark'
                      } flex items-center gap-1.5 px-3 py-2 text-xs font-bold`}
                    >
                      <CheckCircle2 size={14} className={isUnderstood ? 'text-[#3BCA6D]' : isCorrect ? 'text-black' : 'text-slate-400'} />
                      <span>{isUnderstood ? (isTamil ? 'புரிந்துவிட்டது ✓' : 'Understood ✓') : (isTamil ? 'எனக்கு புரிந்தது' : 'I Understand')}</span>
                    </button>

                    {/* 3. [Practice Similar] */}
                    <button
                      onClick={() => handlePracticeSimilar(q)}
                      className="codedex-btn codedex-btn-cyan flex items-center gap-1.5 px-3 py-2 text-xs font-bold"
                      title={isTamil ? 'இதேபோன்ற வினாக்களைப் பயிற்சி செய்' : 'Practice similar questions in this topic'}
                    >
                      <RotateCcw size={13} className="text-black" />
                      <span>{isTamil ? 'இதே போன்ற பயிற்சி' : 'Practice Similar'}</span>
                    </button>

                    {/* 4. [Save Bookmark] */}
                    <button
                      onClick={() => handleToggleBookmark(q.id)}
                      className={`codedex-btn ${
                        isBookmarked
                          ? 'codedex-btn-gold'
                          : 'codedex-btn-dark'
                      } flex items-center gap-1.5 px-3 py-2 text-xs font-bold`}
                    >
                      <Star size={13} fill={isBookmarked ? 'currentColor' : 'none'} className={isBookmarked ? 'text-black' : 'text-[#FFC759]'} />
                      <span>{isBookmarked ? (isTamil ? 'சேமிக்கப்பட்டது' : 'Saved') : (isTamil ? 'சேமி' : 'Save')}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Learn From This deep bridge */}
                    <button
                      onClick={() => {
                        arcadeAudio.play('buttonPress');
                        arcadeAudio.haptic('light');
                        setLearnFromQuestion(q);
                      }}
                      className="codedex-btn codedex-btn-cyan text-xs font-bold px-3 py-2 flex items-center gap-1"
                    >
                      <span>{isTamil ? 'முழு ஆய்வு' : 'Deep Analysis'}</span>
                      <ArrowRight size={12} />
                    </button>

                    <button
                      onClick={() => {
                        arcadeAudio.play('click');
                        setRevealedSolutions((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
                      }}
                      className="codedex-btn codedex-btn-dark text-xs font-bold px-3 py-2 ml-1"
                    >
                      {isRevealed ? (isTamil ? 'விளக்கத்தை மறை' : 'Hide Solution') : (isTamil ? 'விளக்கத்தைக் காட்டு' : 'Reveal Solution')}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Learn From This Modal */}
      {learnFromQuestion && (
        <LearnFromThisModal
          question={learnFromQuestion}
          isOpen={!!learnFromQuestion}
          onClose={() => setLearnFromQuestion(null)}
        />
      )}

      {/* Teach Me Modal */}
      {activeTeachMeConcept && (
        <TeachMeModal
          concept={activeTeachMeConcept.concept}
          unit={activeTeachMeConcept.unit}
          isOpen={!!activeTeachMeConcept}
          onClose={() => setActiveTeachMeConcept(null)}
        />
      )}
    </div>
  );
};
