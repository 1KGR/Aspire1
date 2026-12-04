import React, { useState, useEffect, useMemo } from 'react';
import {
  Calendar,
  Clock,
  Briefcase,
  Award,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Copy,
  Check,
  Search,
  Filter,
  AlertTriangle,
  X,
  Target,
  BookOpen,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  TNPSC_ANNUAL_PLANNER_DATA,
  AnnualPlannerItem,
  ExamCadreGroup,
} from '../../data/tnpscAnnualPlannerData';

type PlannerTab = 'CALENDAR' | 'COUNTDOWN' | 'CADRE_PROFILES' | 'MILESTONE_PACER';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnpscAnnualPlannerModal: React.FC<Props> = ({ isOpen, onClose, asPage = false }) => {
  const { uiLanguage, addXp } = useApp();
  const isTa = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<PlannerTab>('CALENDAR');
  const [selectedCadreId, setSelectedCadreId] = useState<string>('group-4-vao-services');
  const [selectedGroupFilter, setSelectedGroupFilter] = useState<ExamCadreGroup | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedCadreId, setCopiedCadreId] = useState<string | null>(null);
  const [completedMilestones, setCompletedMilestones] = useState<Record<string, boolean>>({});

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const activeCadre: AnnualPlannerItem = useMemo(() => {
    return TNPSC_ANNUAL_PLANNER_DATA.find((c) => c.id === selectedCadreId) || TNPSC_ANNUAL_PLANNER_DATA[0];
  }, [selectedCadreId]);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDate = new Date(activeCadre.targetExamDateIso).getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [activeCadre]);

  const filteredCadres = useMemo(() => {
    return TNPSC_ANNUAL_PLANNER_DATA.filter((item) => {
      const matchesGroup = selectedGroupFilter === 'ALL' || item.cadreGroup === selectedGroupFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.examNameEn.toLowerCase().includes(q) ||
        item.examNameTa.toLowerCase().includes(q) ||
        item.serviceEn.toLowerCase().includes(q) ||
        item.serviceTa.toLowerCase().includes(q) ||
        item.posts.some((p) => p.postNameEn.toLowerCase().includes(q) || p.postNameTa.toLowerCase().includes(q));
      return matchesGroup && matchesSearch;
    });
  }, [selectedGroupFilter, searchQuery]);

  const handleTabChange = (tab: PlannerTab) => {
    arcadeAudio.play('buttonPress');
    setActiveTab(tab);
  };

  const handleSelectCadre = (id: string) => {
    arcadeAudio.play('buttonPress');
    setSelectedCadreId(id);
  };

  const handleToggleMilestone = (key: string) => {
    arcadeAudio.play('buttonPress');
    setCompletedMilestones((prev) => {
      const nextState = !prev[key];
      if (nextState) {
        arcadeAudio.play('correct');
        addXp(20);
      }
      return { ...prev, [key]: nextState };
    });
  };

  const handleCopyNotificationBlueprint = (cadre: AnnualPlannerItem) => {
    arcadeAudio.play('buttonPress');
    const blueprint = `[TNPSC OFFICIAL RECRUITMENT ROADMAP CITATION]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Exam: ${cadre.examNameEn} (${cadre.examNameTa})
Service: ${cadre.serviceEn}
Notification Month: ${cadre.notificationMonth} | Exam Month: ${cadre.examMonth}
Tentative Vacancies: ~${cadre.tentativeVacancies} Posts
Pay Matrix: ${cadre.posts[0]?.payMatrixLevel || 'Level 8'} (${cadre.posts[0]?.payScale || '₹19,500 - ₹71,900'})
Educational Qualification: ${cadre.educationalQualificationEn}
PSTM Quota: ${cadre.pstmApplicabilityEn}
Statutory Age: General ${cadre.minAgeGeneral}–${cadre.maxAgeGeneral} Yrs | Reserved: Up to ${cadre.maxAgeReserved} Yrs (${cadre.ageConcessionGoEn})
Stages: ${cadre.stages.map((s) => `${s.stageNumber}. ${s.nameEn} (${s.marks} Marks)`).join(' -> ')}
Source: TNPSC Annual Recruitment Planner (Statutory Authority: www.tnpsc.gov.in)
Verified by: Aspire1 TNPSC Government Prep Studio`;

    navigator.clipboard.writeText(blueprint);
    setCopiedCadreId(cadre.id);
    setTimeout(() => setCopiedCadreId(null), 3000);
  };

  if (!isOpen && !asPage) return null;

  return (
    <div
      className={
        asPage
          ? 'w-full min-h-[calc(100vh-4rem)] p-3 sm:p-6 bg-[#0E1424] text-white'
          : 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto'
      }
    >
      <div
        className={`w-full max-w-6xl bg-[#151C33] border-[3px] border-black rounded-2xl shadow-[6px_6px_0px_#000] overflow-hidden flex flex-col ${
          asPage ? 'min-h-[85vh]' : 'max-h-[92vh]'
        }`}
      >
        {/* Header Bar */}
        <div className="bg-[#0B101E] border-b-2 border-black p-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#06B6D4] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center text-black shrink-0">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black tracking-wide text-white">
                  {isTa ? 'டிஎன்பிஎஸ்சி வருடாந்திர திட்டமிடல் & தேர்வு கவுண்ட்டவுன்' : 'TNPSC Annual Planner & Recruitment Roadmap'}
                </h2>
                <span className="px-2 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                  Official Calendar
                </span>
              </div>
              <p className="text-xs sm:text-sm text-cyan-200/90 font-medium mt-0.5">
                {isTa
                  ? 'அரசாணை நிலை வயதுத் தளர்வுகள், தேர்வு நிலைகள், சம்பள விகிதம் & 180 நாள் திட்டமிடல்'
                  : 'Statutory age concessions, selection stages, pay matrix levels & 180-day milestone pacing'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  onClose();
                }}
                style={{ minWidth: '44px', minHeight: '44px' }}
                className="w-11 h-11 bg-rose-500 hover:bg-rose-600 text-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000] flex items-center justify-center transition active:translate-x-0.5 active:translate-y-0.5 cursor-pointer shrink-0"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b-2 border-black bg-[#11172A] p-2 gap-2 overflow-x-auto no-scrollbar shrink-0">
          <button
            onClick={() => handleTabChange('CALENDAR')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'CALENDAR'
                ? 'bg-[#06B6D4] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            {isTa ? 'அரசாங்க தேர்வு அட்டவணை' : 'Recruitment Calendar'}
          </button>

          <button
            onClick={() => handleTabChange('COUNTDOWN')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'COUNTDOWN'
                ? 'bg-[#06B6D4] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Clock className="w-4 h-4" />
            {isTa ? 'நேரடி தேர்வு கவுண்ட்டவுன்' : 'Live Exam Countdown'}
          </button>

          <button
            onClick={() => handleTabChange('CADRE_PROFILES')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'CADRE_PROFILES'
                ? 'bg-[#06B6D4] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            {isTa ? 'பதவிகள் & ஊதிய நிலைகள்' : 'Cadres & Pay Matrix'}
          </button>

          <button
            onClick={() => handleTabChange('MILESTONE_PACER')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'MILESTONE_PACER'
                ? 'bg-[#06B6D4] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Target className="w-4 h-4" />
            {isTa ? '180 நாள் மைல்கல் திட்டம்' : '180-Day Milestone Pacer'}
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* TAB 1: CALENDAR VIEW */}
          {activeTab === 'CALENDAR' && (
            <div className="space-y-6">
              {/* Search & Filter Header */}
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isTa
                        ? 'தேர்வுப் பெயர், பணியிடங்கள், துறைகள் தேடுக...'
                        : 'Search exams, cadres, posts, departments...'
                    }
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#0B101E] border-2 border-black rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-[#06B6D4]"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
                  <Filter className="w-4 h-4 text-cyan-400 shrink-0 ml-1 mr-1" />
                  {(['ALL', 'GROUP_1', 'GROUP_2_2A', 'GROUP_4_VAO', 'TECH_DEGREE', 'ENGINEERING', 'FOREST'] as const).map(
                    (grp) => (
                      <button
                        key={grp}
                        onClick={() => {
                          arcadeAudio.play('buttonPress');
                          setSelectedGroupFilter(grp);
                        }}
                        style={{ minHeight: '38px' }}
                        className={`min-h-[38px] px-3 py-1.5 text-xs font-bold rounded-lg border border-black transition shrink-0 cursor-pointer ${
                          selectedGroupFilter === grp
                            ? 'bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]'
                            : 'bg-[#1E293B] text-slate-300 hover:bg-[#334155]'
                        }`}
                      >
                        {grp.replace('_', ' ')}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Cadre Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCadres.map((item) => {
                  const isSelected = item.id === selectedCadreId;
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelectCadre(item.id)}
                      className={`p-4 rounded-xl border-2 border-black transition cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#1E294D] shadow-[4px_4px_0px_#06B6D4]'
                          : 'bg-[#11172A] hover:bg-[#1A233D] shadow-[3px_3px_0px_#000]'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <span className="px-2 py-0.5 text-[11px] font-black bg-[#06B6D4] text-black rounded border border-black shadow-[1px_1px_0px_#000]">
                            {item.cadreGroup.replace('_', ' ')}
                          </span>
                          <span className="text-xs font-black text-amber-300 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {item.notificationMonth}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-black text-sm text-white line-clamp-2">
                            {isTa ? item.examNameTa : item.examNameEn}
                          </h3>
                          <p className="text-xs text-slate-400 mt-1">{isTa ? item.serviceTa : item.serviceEn}</p>
                        </div>

                        <div className="bg-[#0B101E] p-2.5 rounded-lg border border-black/50 space-y-1.5 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-400">{isTa ? 'காலிப்பணியிடங்கள்:' : 'Vacancies:'}</span>
                            <span className="font-black text-emerald-400">~{item.tentativeVacancies} Posts</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">{isTa ? 'தேர்வு மாதம்:' : 'Exam Month:'}</span>
                            <span className="font-bold text-amber-200">{item.examMonth}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">{isTa ? 'ஆரம்ப ஊதியம்:' : 'Starting Pay:'}</span>
                            <span className="font-mono text-cyan-300">{item.posts[0]?.payScale.split(' - ')[0]}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyNotificationBlueprint(item);
                          }}
                          style={{ minHeight: '36px' }}
                          className="px-2.5 py-1 text-xs font-bold bg-[#1E293B] hover:bg-[#334155] text-slate-200 rounded border border-black flex items-center gap-1.5 cursor-pointer transition active:translate-x-0.5 active:translate-y-0.5"
                          title="Copy Official Notification Blueprint"
                        >
                          {copiedCadreId === item.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400">{isTa ? 'நகலெடுக்கப்பட்டது!' : 'Copied!'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{isTa ? 'அறிவிப்பு நகல்' : 'Copy Citation'}</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => {
                            setSelectedCadreId(item.id);
                            setActiveTab('COUNTDOWN');
                          }}
                          style={{ minHeight: '36px' }}
                          className="px-3 py-1 text-xs font-black bg-[#FFE600] text-black rounded border border-black shadow-[2px_2px_0px_#000] flex items-center gap-1 cursor-pointer transition active:translate-x-0.5 active:translate-y-0.5"
                        >
                          <span>{isTa ? 'கவுண்ட்டவுன்' : 'Countdown'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: LIVE COUNTDOWN & TARGET EXAM TICKER */}
          {activeTab === 'COUNTDOWN' && (
            <div className="space-y-6">
              {/* Target Cadre Selector Ribbon */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar p-1">
                {TNPSC_ANNUAL_PLANNER_DATA.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleSelectCadre(c.id)}
                    style={{ minHeight: '44px' }}
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-black rounded-xl border-2 border-black flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
                      c.id === selectedCadreId
                        ? 'bg-[#06B6D4] text-black shadow-[3px_3px_0px_#000]'
                        : 'bg-[#1E294D] text-slate-300 hover:bg-[#283564]'
                    }`}
                  >
                    <span>{isTa ? c.examNameTa.split(' (')[0] : c.examNameEn.split(' (')[0]}</span>
                  </button>
                ))}
              </div>

              {/* Giant Countdown Hero Board */}
              <div className="p-6 bg-[#0E152B] border-[3px] border-black rounded-2xl shadow-[6px_6px_0px_#000] text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400 text-black font-black text-xs rounded-full border border-black shadow-[1.5px_1.5px_0px_#000]">
                  <Target className="w-3.5 h-3.5" />
                  {isTa ? 'தேர்வு இலக்கு நாள்' : 'Target Examination Date'}
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {isTa ? activeCadre.examNameTa : activeCadre.examNameEn}
                </h3>

                <p className="text-xs sm:text-sm text-cyan-300 font-medium max-w-2xl mx-auto">
                  {isTa ? activeCadre.serviceTa : activeCadre.serviceEn} • {activeCadre.examMonth}
                </p>

                {/* Ticking Digit Blocks */}
                <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto pt-2">
                  <div className="bg-[#151C33] p-3 sm:p-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_#000]">
                    <div className="text-2xl sm:text-4xl font-black text-amber-300 font-mono">{timeLeft.days}</div>
                    <div className="text-[10px] sm:text-xs font-black text-slate-400 uppercase mt-1">
                      {isTa ? 'நாட்கள்' : 'Days'}
                    </div>
                  </div>

                  <div className="bg-[#151C33] p-3 sm:p-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_#000]">
                    <div className="text-2xl sm:text-4xl font-black text-cyan-300 font-mono">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </div>
                    <div className="text-[10px] sm:text-xs font-black text-slate-400 uppercase mt-1">
                      {isTa ? 'மணிகள்' : 'Hours'}
                    </div>
                  </div>

                  <div className="bg-[#151C33] p-3 sm:p-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_#000]">
                    <div className="text-2xl sm:text-4xl font-black text-emerald-300 font-mono">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </div>
                    <div className="text-[10px] sm:text-xs font-black text-slate-400 uppercase mt-1">
                      {isTa ? 'நிமிடங்கள்' : 'Minutes'}
                    </div>
                  </div>

                  <div className="bg-[#151C33] p-3 sm:p-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_#000]">
                    <div className="text-2xl sm:text-4xl font-black text-rose-400 font-mono">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </div>
                    <div className="text-[10px] sm:text-xs font-black text-slate-400 uppercase mt-1">
                      {isTa ? 'நொடிகள்' : 'Seconds'}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => handleCopyNotificationBlueprint(activeCadre)}
                    style={{ minHeight: '44px' }}
                    className="min-h-[44px] px-4 py-2 text-xs sm:text-sm font-black bg-[#FFE600] text-black rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] flex items-center gap-2 cursor-pointer transition active:translate-x-0.5 active:translate-y-0.5"
                  >
                    {copiedCadreId === activeCadre.id ? (
                      <>
                        <Check className="w-4 h-4 text-black" />
                        <span>{isTa ? 'அறிவிப்பு தரவுகள் நகலெடுக்கப்பட்டது!' : 'Statutory Blueprint Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-black" />
                        <span>{isTa ? 'அதிகாரப்பூர்வ மேற்கோள் நகல்' : 'Copy Official Roadmap Blueprint'}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={activeCadre.officialPortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ minHeight: '44px' }}
                    className="min-h-[44px] px-4 py-2 text-xs sm:text-sm font-black bg-[#1E293B] hover:bg-[#334155] text-white rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] flex items-center gap-2 cursor-pointer transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{isTa ? 'TNPSC அதிகாரப்பூர்வ தளம்' : 'Visit TNPSC Portal'}</span>
                  </a>
                </div>
              </div>

              {/* Cadre Statutory Intelligence Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#11172A] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 font-black text-xs uppercase">
                    <Award className="w-4 h-4" />
                    {isTa ? 'வயது வரம்பு & அரசாணை தளர்வு' : 'Statutory Age Limits'}
                  </div>
                  <p className="text-sm font-black text-white">
                    {isTa
                      ? `பொதுப் பிரிவு: ${activeCadre.minAgeGeneral} - ${activeCadre.maxAgeGeneral} வயது`
                      : `General Turn: ${activeCadre.minAgeGeneral} - ${activeCadre.maxAgeGeneral} Yrs`}
                  </p>
                  <p className="text-xs text-amber-300 font-bold">
                    {isTa
                      ? `இடஒதுக்கீட்டுப் பிரிவினர்: ${activeCadre.maxAgeReserved} வயது வரை`
                      : `Reserved (SC/ST/MBC/BC): Up to ${activeCadre.maxAgeReserved} Yrs`}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {isTa ? activeCadre.ageConcessionGoTa : activeCadre.ageConcessionGoEn}
                  </p>
                </div>

                <div className="bg-[#11172A] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 font-black text-xs uppercase">
                    <BookOpen className="w-4 h-4" />
                    {isTa ? 'கல்வித் தகுதி' : 'Educational Qualification'}
                  </div>
                  <p className="text-xs text-white font-medium leading-relaxed">
                    {isTa ? activeCadre.educationalQualificationTa : activeCadre.educationalQualificationEn}
                  </p>
                  <div className="pt-1 text-[11px] text-cyan-300 font-bold border-t border-slate-800">
                    {isTa ? 'PSTM 20% முன்னுரிமை:' : 'PSTM 20% Quota:'}
                    <span className="block text-slate-400 font-normal">
                      {isTa ? activeCadre.pstmApplicabilityTa : activeCadre.pstmApplicabilityEn}
                    </span>
                  </div>
                </div>

                <div className="bg-[#11172A] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 font-black text-xs uppercase">
                    <Zap className="w-4 h-4" />
                    {isTa ? 'தேர்வு முறையின் நிலைகள்' : 'Selection Hierarchy'}
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {activeCadre.stages.map((stg) => (
                      <div key={stg.stageNumber} className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-[#FFE600] text-black font-black text-[11px] flex items-center justify-center shrink-0 border border-black">
                          {stg.stageNumber}
                        </span>
                        <div>
                          <p className="font-bold text-white">{isTa ? stg.nameTa : stg.nameEn}</p>
                          <p className="text-[11px] text-slate-400">
                            {stg.marks > 0 ? `${stg.marks} ${isTa ? 'மதிப்பெண்கள்' : 'Marks'}` : isTa ? 'சான்றிதழ் சரிபார்ப்பு' : 'Verification'} • {stg.durationHours} hrs
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CADRE POSTS & PAY MATRIX */}
          {activeTab === 'CADRE_PROFILES' && (
            <div className="space-y-6">
              {/* Cadre Selector */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar p-1">
                {TNPSC_ANNUAL_PLANNER_DATA.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleSelectCadre(c.id)}
                    style={{ minHeight: '44px' }}
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-black rounded-xl border-2 border-black flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
                      c.id === selectedCadreId
                        ? 'bg-[#06B6D4] text-black shadow-[3px_3px_0px_#000]'
                        : 'bg-[#1E294D] text-slate-300 hover:bg-[#283564]'
                    }`}
                  >
                    <span>{isTa ? c.examNameTa.split(' (')[0] : c.examNameEn.split(' (')[0]}</span>
                  </button>
                ))}
              </div>

              {/* Active Exam Posts Table */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-white">
                      {isTa ? activeCadre.examNameTa : activeCadre.examNameEn} — {isTa ? 'அரசுப் பதவிகள்' : 'Gazetted & Executive Posts'}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {isTa
                        ? 'அரசு ஊதிய நிலை, நியமன அதிகாரி மற்றும் சேவை விதிகள் விவரம்'
                        : 'Pay matrix level, appointing authority, and statutory service rules'}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500 rounded-lg text-xs font-black">
                    {activeCadre.posts.length} {isTa ? 'பதவிகள்' : 'Posts'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeCadre.posts.map((post, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-[#11172A] border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-black text-sm text-white">{isTa ? post.postNameTa : post.postNameEn}</h4>
                          <p className="text-xs text-cyan-300 font-medium">{isTa ? post.departmentTa : post.departmentEn}</p>
                        </div>
                        {post.gazettedStatus && (
                          <span className="px-2 py-0.5 text-[10px] font-black bg-purple-600 text-white rounded border border-black shadow-[1px_1px_0px_#000]">
                            Gazetted
                          </span>
                        )}
                      </div>

                      <div className="bg-[#0B101E] p-3 rounded-lg border border-slate-800 space-y-2 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">{isTa ? 'ஊதிய நிலை (Pay Matrix):' : 'Pay Matrix:'}</span>
                          <span className="font-mono font-black text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                            {post.payMatrixLevel}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">{isTa ? 'சம்பள விகிதம்:' : 'Pay Scale:'}</span>
                          <span className="font-mono text-emerald-400 font-bold">{post.payScale}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">{isTa ? 'நியமன அதிகாரி:' : 'Appointing Authority:'}</span>
                          <span className="text-slate-300 text-right font-medium">
                            {isTa ? post.appointingAuthorityTa : post.appointingAuthorityEn}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pt-1 border-t border-slate-800/80">
                          <span className="text-slate-400">{isTa ? 'சேவை விதிகள்:' : 'Service Rules:'}</span>
                          <span className="text-slate-400 text-right text-[11px]">{post.serviceRulesEn}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Exam Syllabus Structure Note */}
                <div className="p-4 bg-[#1E294D] border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 font-black text-xs uppercase">
                    <BookOpen className="w-4 h-4" />
                    {isTa ? 'பாடத்திட்ட கண்ணோட்டம் & முதன்மை அலகுகள்' : 'Syllabus Overview & High-Yield Units'}
                  </div>
                  <p className="text-xs sm:text-sm text-white leading-relaxed">
                    {isTa ? activeCadre.syllabusOverviewTa : activeCadre.syllabusOverviewEn}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {activeCadre.highYieldUnits.map((u, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 text-xs font-bold bg-[#0B101E] text-amber-200 border border-black rounded-lg"
                      >
                        ⚡ {u}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: 180-DAY MILESTONE PACER */}
          {activeTab === 'MILESTONE_PACER' && (
            <div className="space-y-6">
              {/* Cadre Selector */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar p-1">
                {TNPSC_ANNUAL_PLANNER_DATA.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleSelectCadre(c.id)}
                    style={{ minHeight: '44px' }}
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-black rounded-xl border-2 border-black flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
                      c.id === selectedCadreId
                        ? 'bg-[#06B6D4] text-black shadow-[3px_3px_0px_#000]'
                        : 'bg-[#1E294D] text-slate-300 hover:bg-[#283564]'
                    }`}
                  >
                    <span>{isTa ? c.examNameTa.split(' (')[0] : c.examNameEn.split(' (')[0]}</span>
                  </button>
                ))}
              </div>

              <div className="bg-[#0B101E] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-black text-sm sm:text-base text-white">
                    {isTa ? activeCadre.examNameTa : activeCadre.examNameEn} — 180-Day Preparation Blueprint
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isTa
                      ? 'நான்கு கட்டங்களாக பிரிக்கப்பட்ட பாடத்திட்ட முழுமை, முந்தைய வினாக்கள் & மாதிரித் தேர்வுகள்'
                      : 'Structured 4-Phase milestone pacing from Samacheer foundation to cut-off mastery'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-amber-300 bg-amber-400/20 px-3 py-1 rounded-lg border border-amber-400/30">
                    +20 XP per milestone
                  </span>
                </div>
              </div>

              {/* 4-Phase Milestones Cards */}
              <div className="space-y-4">
                {activeCadre.preparationMilestones180Days.map((m, idx) => {
                  return (
                    <div
                      key={idx}
                      className="p-5 bg-[#11172A] border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700/60 pb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-[#FFE600] text-black font-black text-xs flex items-center justify-center border border-black shadow-[1.5px_1.5px_0px_#000]">
                            {idx + 1}
                          </span>
                          <div>
                            <h4 className="font-black text-sm text-white">{isTa ? m.phaseTa : m.phase}</h4>
                            <span className="text-xs font-bold text-cyan-400">{m.daysRange}</span>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 text-xs font-black bg-[#1E294D] text-amber-300 rounded border border-black self-start sm:self-center">
                          {isTa ? 'இலக்கு வழிகாட்டல்' : 'Strategic Focus'}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                        {isTa ? m.focusTa : m.focusEn}
                      </p>

                      <div className="pt-2 space-y-2">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-wider">
                          {isTa ? 'அத்தியாவசிய இலக்குகள் (Deliverables):' : 'Key Deliverables:'}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {(isTa ? m.deliverablesTa : m.deliverablesEn).map((d, dIdx) => {
                            const milestoneKey = `${activeCadre.id}-m${idx}-d${dIdx}`;
                            const isDone = Boolean(completedMilestones[milestoneKey]);
                            return (
                              <button
                                key={dIdx}
                                onClick={() => handleToggleMilestone(milestoneKey)}
                                style={{ minHeight: '44px' }}
                                className={`min-h-[44px] p-2.5 rounded-lg border text-left text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                                  isDone
                                    ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                                    : 'bg-[#0B101E] border-slate-700 text-slate-300 hover:border-slate-500'
                                }`}
                              >
                                <div
                                  className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                                    isDone
                                      ? 'bg-emerald-500 border-black text-black'
                                      : 'border-slate-500 bg-transparent'
                                  }`}
                                >
                                  {isDone && <Check className="w-3.5 h-3.5" />}
                                </div>
                                <span className="line-clamp-2 leading-tight">{d}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Bar */}
        <div className="bg-[#0B101E] border-t-2 border-black p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2 text-slate-400">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              {isTa
                ? 'அட்டவணை உத்தேசமானது. அதிகாரப்பூர்வ அறிவிக்கை தமிழ்நாடு அரசிதழ் மற்றும் tnpsc.gov.in-ல் வெளியிடப்படும்.'
                : 'Schedule is tentative and subject to TNPSC statutory notification updates. Verified against G.O. 91.'}
            </span>
          </div>

          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              onClose();
            }}
            style={{ minHeight: '44px' }}
            className="min-h-[44px] px-5 py-2 font-black bg-[#FFE600] text-black border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] cursor-pointer transition active:translate-x-0.5 active:translate-y-0.5 ml-auto"
          >
            {isTa ? 'மூடு / நிறைவு' : 'Dismiss & Return'}
          </button>
        </div>
      </div>
    </div>
  );
};
