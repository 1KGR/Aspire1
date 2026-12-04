import React, { useState, useId, useEffect } from 'react';
import {
  Compass,
  X,
  Sparkles,
  TrendingUp,
  Clock,
  Building,
  Shield,
  Award,
  ChevronRight,
  Copy,
  Check,
  Printer,
  Info,
  MapPin,
  Briefcase,
  SlidersHorizontal,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  DepartmentCounselingItem,
  TN_DEPARTMENTS_COUNSELING_DATABASE,
} from '../../data/counselingDepartmentData';
import {
  CounselingAdvisorService,
  CandidatePriorityGoal,
} from '../../services/counselingAdvisorService';

export interface DepartmentCounselingModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const DepartmentCounselingModal: React.FC<DepartmentCounselingModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, setScreen } = useApp();
  const isTamil = uiLanguage === 'ta';
  const titleId = useId();

  // Candidate preference filters
  const [selectedExam, setSelectedExam] = useState<
    'GROUP_1' | 'GROUP_2' | 'GROUP_2A' | 'GROUP_4_VAO'
  >('GROUP_4_VAO');
  const [primaryGoal, setPrimaryGoal] = useState<CandidatePriorityGoal>('FAST_PROMOTION');
  const [preferJobNature, setPreferJobNature] = useState<'ANY' | 'MAINLY_OFFICE' | 'MAINLY_FIELD'>(
    'ANY'
  );
  const [activeDeptId, setActiveDeptId] = useState<string>(
    TN_DEPARTMENTS_COUNSELING_DATABASE[0]?.id || ''
  );
  const [copied, setCopied] = useState<boolean>(false);

  // Close on Escape key
  useEffect(() => {
    if (asPage || !isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [asPage, isOpen, onClose]);

  // Compute recommendations
  const recommendations = CounselingAdvisorService.recommendDepartments({
    targetExam: selectedExam,
    primaryGoal,
    preferFieldOrOffice: preferJobNature,
  });

  const activeDepartment =
    TN_DEPARTMENTS_COUNSELING_DATABASE.find((d) => d.id === activeDeptId) ||
    recommendations[0]?.department ||
    TN_DEPARTMENTS_COUNSELING_DATABASE[0];

  const handleCopyPreferenceList = async () => {
    try {
      const text = recommendations
        .map(
          (rec) =>
            `${rec.rank}. [${rec.department.shortCode}] ${
              isTamil ? rec.department.departmentNameTa : rec.department.departmentNameEn
            } (${rec.fitScore}% Match) - ${rec.department.primaryEntryPostEn}`
        )
        .join('\n');

      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate?.(40);
      }
      arcadeAudio.play('correct');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrint = () => {
    arcadeAudio.play('click');
    window.print();
  };

  if (!isOpen && !asPage) return null;

  return (
    <div
      role={asPage ? 'region' : 'dialog'}
      aria-labelledby={titleId}
      aria-modal={asPage ? undefined : true}
      className={
        asPage
          ? 'w-full max-w-6xl mx-auto px-4 py-8 text-slate-100'
          : 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md overflow-y-auto'
      }
    >
      <div
        className={`w-full max-w-5xl bg-[#0E1424] border-[3px] border-black rounded-2xl shadow-[8px_8px_0px_#000] overflow-hidden flex flex-col my-auto ${
          asPage ? 'min-h-[85vh]' : 'max-h-[92vh]'
        }`}
      >
        {/* Top Government Title Bar */}
        <div className="bg-[#151C33] border-b-[3px] border-black px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-cyan-400 border-2 border-black flex items-center justify-center text-black font-black shadow-[2px_2px_0px_#000] shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider bg-cyan-400 text-black px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">
                  TNMS PROMOTION PIPELINE
                </span>
                <span className="text-[10px] font-black uppercase tracking-wider bg-amber-400 text-black px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">
                  {isTamil ? 'கலந்தாய்வு வழிகாட்டி' : 'Counseling Advisor'}
                </span>
              </div>
              <h1
                id={titleId}
                className="text-base sm:text-xl font-black text-white truncate flex items-center gap-2 mt-0.5"
              >
                {isTamil
                  ? 'TNPSC துறை கலந்தாய்வு & பணி முன்னுரிமை வழிகாட்டி'
                  : 'TNPSC Department Counseling & Post Preference Advisor'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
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
                  minHeight: '36px',
                }}
              >
                <span>←</span>
                <span>{isTamil ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
              </button>
            )}

            {!asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('pop');
                  onClose();
                }}
                style={{ minWidth: '44px', minHeight: '44px', width: '44px', height: '44px' }}
                className="rounded-xl bg-[#0B101E] border-2 border-black text-slate-300 hover:text-white hover:bg-rose-600 flex items-center justify-center transition-all shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 shrink-0"
                aria-label={isTamil ? 'மூடு' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Priority Filter Controls Bar */}
        <div className="p-4 bg-[#151C33] border-b-2 border-black space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Target Exam Switcher */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
              {[
                { id: 'GROUP_4_VAO', label: 'Group 4 & VAO' },
                { id: 'GROUP_2', label: 'Group 2 (Interview)' },
                { id: 'GROUP_2A', label: 'Group 2A (Non-Int)' },
                { id: 'GROUP_1', label: 'Group 1' },
              ].map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => {
                    arcadeAudio.play('pop');
                    setSelectedExam(ex.id as any);
                  }}
                  style={{ minHeight: '44px' }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-black transition-all flex items-center justify-center ${
                    selectedExam === ex.id
                      ? 'bg-amber-400 text-black shadow-[2px_2px_0px_#000]'
                      : 'bg-[#0B101E] text-slate-300 hover:bg-[#1a233d]'
                  }`}
                >
                  {ex.label}
                </button>
              ))}
            </div>

            {/* Candidate Aspiration Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
              {[
                { id: 'FAST_PROMOTION', en: '⚡ Fastest Promotion', ta: '⚡ அதிவேக பதவி உயர்வு' },
                { id: 'HIGHER_STUDY_TIME', en: '📚 Higher Study Time', ta: '📚 உயர்தேர்வு படிக்க நேரம்' },
                { id: 'ADMINISTRATIVE_POWER', en: '🏛️ Max Power', ta: '🏛️ அதிகபட்ச அதிகாரம்' },
                { id: 'WORK_LIFE_BALANCE', en: '🧘 Calm Work-Life', ta: '🧘 அமைதியான பணிச்சூழல்' },
                { id: 'HOME_DISTRICT_POSTING', en: '🏡 Home District', ta: '🏡 சொந்த மாவட்டம்' },
              ].map((goal) => (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => {
                    arcadeAudio.play('pop');
                    setPrimaryGoal(goal.id as any);
                  }}
                  style={{ minHeight: '44px' }}
                  className={`px-3 py-2 rounded-xl text-xs font-black border-2 border-black transition-all flex items-center justify-center ${
                    primaryGoal === goal.id
                      ? 'bg-cyan-400 text-black shadow-[2px_2px_0px_#000]'
                      : 'bg-[#0B101E] text-slate-300 hover:bg-[#1a233d]'
                  }`}
                >
                  {isTamil ? goal.ta : goal.en}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Body: Left Ranked Roster & Right Department Deep-Dive */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column: Ranked Recommendations List */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-400 uppercase tracking-wider px-1">
              <span>{isTamil ? 'பரிந்துரைக்கப்பட்ட துறை வரிசை' : 'Recommended Priority Roster'}</span>
              <span>{recommendations.length} Departments</span>
            </div>

            <div className="space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
              {recommendations.map((rec) => {
                const isSelected = activeDepartment.id === rec.department.id;
                return (
                  <div
                    key={rec.department.id}
                    onClick={() => {
                      arcadeAudio.play('click');
                      setActiveDeptId(rec.department.id);
                    }}
                    className={`p-3.5 rounded-2xl border-2 border-black cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#151C33] border-cyan-400 shadow-[4px_4px_0px_#000] -translate-y-0.5'
                        : 'bg-[#0B101E] hover:bg-[#141b30] shadow-[2px_2px_0px_#000]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-6 h-6 rounded-lg bg-amber-400 text-black font-mono font-black text-xs flex items-center justify-center border border-black">
                          #{rec.rank}
                        </span>
                        <span className="font-mono text-xs font-black text-cyan-300">
                          {rec.department.shortCode}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono font-black bg-emerald-950/60 text-emerald-400 border border-emerald-500/40 px-2 py-0.5 rounded">
                        {rec.fitScore}% MATCH
                      </span>
                    </div>

                    <h4 className="text-sm font-black text-white m-0 line-clamp-1">
                      {isTamil ? rec.department.departmentNameTa : rec.department.departmentNameEn}
                    </h4>

                    <p className="text-xs text-slate-400 line-clamp-1 mt-1">
                      {isTamil ? rec.department.primaryEntryPostTa : rec.department.primaryEntryPostEn}
                    </p>

                    <div className="mt-2 text-[11px] text-amber-300 font-medium line-clamp-1">
                      💡 {isTamil ? rec.matchReasonTa : rec.matchReasonEn}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Copy & Print Roster Actions */}
            <div className="pt-2 flex items-center gap-2">
              <button
                id="btn-copy-counseling-roster"
                type="button"
                onClick={handleCopyPreferenceList}
                style={{ minHeight: '44px' }}
                className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-wider rounded-xl border-2 border-black transition-all shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    {isTamil ? 'வரிசை நகலெடுக்கப்பட்டது!' : 'Roster Copied!'}
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    {isTamil ? 'முன்னுரிமை வரிசையை நகலெடு' : 'Copy Priority Roster'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handlePrint}
                style={{ minHeight: '44px', minWidth: '44px' }}
                className="bg-[#0B101E] hover:bg-[#1a233d] text-slate-200 border-2 border-black rounded-xl p-2.5 flex items-center justify-center transition-all shadow-[2px_2px_0px_#000] cursor-pointer"
                title={isTamil ? 'அச்சிடு' : 'Print'}
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Full Department Dossier */}
          <div className="lg:col-span-7">
            <div className="bg-[#151C33] border-2 border-black rounded-2xl p-5 sm:p-6 shadow-[5px_5px_0px_#000] space-y-5">
              {/* Department Title & Key Tags */}
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className="text-xs font-black uppercase tracking-wider bg-cyan-400 text-black px-2.5 py-0.5 rounded border border-black">
                    {activeDepartment.shortCode} DEPARTMENT
                  </span>
                  <span className="text-xs font-bold text-slate-300 bg-black/40 px-2.5 py-0.5 rounded border border-slate-700">
                    {activeDepartment.unitType === 'DISTRICT_UNIT'
                      ? isTamil
                        ? 'மாவட்ட அளவிலான அலகு (District Unit)'
                        : 'District Unit (Seniority within District)'
                      : isTamil
                      ? 'மண்டல / மாநில அளவிலான அலகு'
                      : 'Zonal / State Unit'}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-black text-white m-0">
                  {isTamil ? activeDepartment.departmentNameTa : activeDepartment.departmentNameEn}
                </h2>
                <p className="text-xs text-amber-300 font-bold mt-1">
                  🎯 {isTamil ? 'தொடக்கப் பணி:' : 'Primary Entry Post:'}{' '}
                  {isTamil ? activeDepartment.primaryEntryPostTa : activeDepartment.primaryEntryPostEn}
                </p>
              </div>

              {/* 4 Metrics Rating Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="bg-[#0B101E] p-3 rounded-xl border border-black text-center">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    {isTamil ? 'அதிகாரம்' : 'Admin Power'}
                  </div>
                  <div className="text-sm font-black text-amber-400 mt-1">
                    {'★'.repeat(activeDepartment.adminPowerRating)}
                    {'☆'.repeat(5 - activeDepartment.adminPowerRating)}
                  </div>
                </div>

                <div className="bg-[#0B101E] p-3 rounded-xl border border-black text-center">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    {isTamil ? 'பணிச்சூழல்' : 'Work-Life Balance'}
                  </div>
                  <div className="text-sm font-black text-emerald-400 mt-1">
                    {'★'.repeat(activeDepartment.workLifeBalanceRating)}
                    {'☆'.repeat(5 - activeDepartment.workLifeBalanceRating)}
                  </div>
                </div>

                <div className="bg-[#0B101E] p-3 rounded-xl border border-black text-center">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    {isTamil ? 'பதவி உயர்வு வேகம்' : 'Promotion Pace'}
                  </div>
                  <div className="text-sm font-black text-cyan-400 mt-1">
                    {'★'.repeat(activeDepartment.promotionPaceRating)}
                    {'☆'.repeat(5 - activeDepartment.promotionPaceRating)}
                  </div>
                </div>

                <div className="bg-[#0B101E] p-3 rounded-xl border border-black text-center">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    {isTamil ? 'சொந்த மாவட்டம்' : 'Home District'}
                  </div>
                  <div className="text-xs font-black text-white mt-1.5">
                    {activeDepartment.homeDistrictFeasibility === 'HIGH'
                      ? '🟢 HIGH'
                      : activeDepartment.homeDistrictFeasibility === 'MEDIUM'
                      ? '🟡 MEDIUM'
                      : '🔴 LOW'}
                  </div>
                </div>
              </div>

              {/* Promotion Pipeline Ladder */}
              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" />
                  {isTamil
                    ? 'பதவி உயர்வு ஏணிப்படி (Official Promotion Pipeline)'
                    : 'Official Promotion Pipeline & Cadre Progression'}
                </h3>

                <div className="space-y-2 bg-[#0B101E] p-3.5 rounded-xl border border-black">
                  {activeDepartment.promotionLadder.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-slate-200 border-b border-slate-800/80 pb-2 last:border-b-0 last:pb-0"
                    >
                      <span className="w-5 h-5 rounded-full bg-cyan-400 text-black font-mono font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 flex-wrap">
                          <span className="font-bold text-white">
                            {isTamil ? step.cadreTitleTa : step.cadreTitleEn}
                          </span>
                          <span className="font-mono text-[11px] text-amber-300">
                            {step.typicalYearsRequired}
                          </span>
                        </div>
                        {step.isGazetted && (
                          <span className="inline-block text-[9px] font-black uppercase tracking-wider bg-rose-600 text-white px-1.5 py-0.2 rounded mt-0.5">
                            GAZETTED OFFICER
                          </span>
                        )}
                        {(step.notesTa || step.notesEn) && (
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                            {isTamil ? step.notesTa : step.notesEn}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Transfer & Rule Warnings */}
              <div className="bg-[#0B101E] p-3.5 rounded-xl border border-black space-y-1.5 text-xs">
                <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {isTamil ? 'பணியிட மாறுதல் விதிகள்:' : 'Transfer & Seniority Policy:'}
                </div>
                <p className="text-slate-300 leading-relaxed m-0">
                  {isTamil
                    ? activeDepartment.transferPolicyTa
                    : activeDepartment.transferPolicyEn}
                </p>
              </div>

              {/* Insider Counseling Advice Box */}
              <div className="p-4 rounded-xl bg-amber-950/30 border-2 border-amber-500/50 space-y-1.5">
                <div className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-amber-400" />
                  {isTamil ? 'தேர்வாணைய கலந்தாய்வு ரகசிய வழிகாட்டல்' : 'Insider Counseling Advice'}
                </div>
                <p className="text-xs text-slate-200 leading-relaxed m-0">
                  {isTamil ? activeDepartment.counselingAdviceTa : activeDepartment.counselingAdviceEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-[#151C33] border-t-[3px] border-black px-4 sm:px-6 py-3 flex items-center justify-between text-xs text-slate-400">
          <span>
            {isTamil
              ? 'தமிழ்நாடு அரசுப் பணியாளர் தேர்வு விதிமுறைகளின்படி தொகுக்கப்பட்டது'
              : 'Synthesized under official Tamil Nadu Ministerial Service (TNMS) Rules'}
          </span>
          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('pop');
              if (asPage) {
                setScreen('exam-details');
              } else {
                onClose();
              }
            }}
            style={{ minHeight: '44px' }}
            className="px-4 py-2 bg-amber-400 text-black font-black uppercase tracking-wider rounded-lg border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center cursor-pointer"
          >
            {isTamil ? 'முடிந்தது' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DepartmentCounselingModal;
