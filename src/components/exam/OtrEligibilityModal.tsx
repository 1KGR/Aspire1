import React, { useState, useId, useEffect } from 'react';
import {
  ShieldCheck,
  X,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Award,
  Users,
  ChevronRight,
  BookOpen,
  HelpCircle,
  FileText,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  OtrEligibilityService,
  UserEligibilityInput,
  OverallEligibilityReport,
} from '../../services/otrEligibilityService';
import { CommunalCategory } from '../../data/otrEligibilityData';

export interface OtrEligibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const OtrEligibilityModal: React.FC<OtrEligibilityModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, setScreen } = useApp();
  const isTamil = uiLanguage === 'ta';
  const titleId = useId();

  // Form State
  const [birthDate, setBirthDate] = useState<string>('1998-05-15');
  const [community, setCommunity] = useState<CommunalCategory>('MBC_DNC');
  const [highestEducation, setHighestEducation] = useState<UserEligibilityInput['highestEducation']>('Any_Degree');
  const [isPstm1to10, setIsPstm1to10] = useState<boolean>(true);
  const [isPstm11to12, setIsPstm11to12] = useState<boolean>(true);
  const [isPstmDegree, setIsPstmDegree] = useState<boolean>(false);
  const [isDestituteWidow, setIsDestituteWidow] = useState<boolean>(false);
  const [isExServiceman, setIsExServiceman] = useState<boolean>(false);
  const [exServicemanYears, setExServicemanYears] = useState<number>(5);
  const [isDifferentlyAbled, setIsDifferentlyAbled] = useState<boolean>(false);
  const [hasTypewritingCertification, setHasTypewritingCertification] = useState<boolean>(false);

  // Keyboard navigation: Escape closes modal
  useEffect(() => {
    if (!isOpen || asPage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, asPage, onClose]);

  if (!isOpen) return null;

  const currentInput: UserEligibilityInput = {
    birthDate,
    community,
    highestEducation,
    isPstm1to10,
    isPstm11to12,
    isPstmDegree,
    isDestituteWidow,
    isExServiceman,
    exServicemanServiceYears: exServicemanYears,
    isDifferentlyAbled,
    hasTypewritingCertification,
  };

  const report: OverallEligibilityReport = OtrEligibilityService.evaluateEligibility(currentInput);

  return (
    <div
      role="dialog"
      aria-modal={!asPage}
      aria-labelledby={titleId}
      className={
        asPage
          ? 'min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] pb-28 pt-4 px-3 sm:px-6 max-w-6xl mx-auto page-enter-motion matiks-grid-bg relative'
          : 'fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn'
      }
    >
      <div
        className={
          asPage
            ? 'w-full'
            : 'w-full max-w-5xl bg-[#0E1424] border-[3px] border-black rounded-3xl shadow-[8px_8px_0px_#000000] overflow-hidden flex flex-col max-h-[92vh]'
        }
      >
        {/* Header Bar */}
        <div className="codedex-card bg-[#0B101E] border-b-[3px] border-black p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FFC759] border-2 border-black flex items-center justify-center text-black font-black shadow-[3px_3px_0px_#000] shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="codedex-pill bg-[#8FDCE7] text-black font-mono text-[10px] font-black uppercase">
                  TN ACT 14/2016 &amp; ACT 30/2020
                </span>
                <span className="codedex-pill bg-[#151C33] text-slate-300 font-mono text-[10px] font-bold border border-black">
                  Rule 12(d) Concession
                </span>
              </div>
              <h1 id={titleId} className="font-headline text-lg sm:text-2xl font-black text-white m-0 tracking-tight">
                {isTamil ? 'அதிகாரப்பூர்வ OTR, PSTM & இனச்சுழற்சி தகுதி கால்குலேட்டர்' : 'Official TNPSC OTR, PSTM & Roster Eligibility Engine'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {asPage && (
              <button
                type="button"
                onClick={() => setScreen('home')}
                className="codedex-btn codedex-btn-dark px-3 py-2 min-h-[44px] text-xs font-bold text-slate-200 border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center"
              >
                ← {isTamil ? 'முகப்பு' : 'Home'}
              </button>
            )}
            {!asPage && (
              <button
                type="button"
                onClick={onClose}
                className="codedex-btn codedex-btn-dark p-2 min-h-[44px] min-w-[44px] rounded-xl text-slate-300 hover:text-white border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Form Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="codedex-card-raised bg-[#151C33] border-2 border-black p-4 sm:p-5 rounded-2xl shadow-[4px_4px_0px_#000] space-y-4">
              <h3 className="font-headline text-xs font-black text-[#FFC759] uppercase tracking-wider m-0">
                {isTamil ? 'விண்ணப்பதாரர் சுயவிவர உள்ளீடு' : 'Candidate Statutory Profile'}
              </h3>

              {/* DOB */}
              <div>
                <label className="text-[11px] font-mono font-bold text-slate-300 block mb-1">
                  {isTamil ? 'பிறந்த தேதி (DOB)' : 'Date of Birth (DOB)'}
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => {
                    arcadeAudio.play('click');
                    setBirthDate(e.target.value);
                  }}
                  className="w-full bg-[#0B101E] border-2 border-black rounded-xl px-3 py-2 text-xs font-mono font-bold text-white shadow-[2px_2px_0px_#000] focus:outline-none focus:border-[#FFC759]"
                />
              </div>

              {/* Community Category */}
              <div>
                <label className="text-[11px] font-mono font-bold text-slate-300 block mb-1">
                  {isTamil ? 'வகுப்பு (Communal Category)' : 'Communal Category'}
                </label>
                <select
                  value={community}
                  onChange={(e) => {
                    arcadeAudio.play('click');
                    setCommunity(e.target.value as CommunalCategory);
                  }}
                  className="w-full bg-[#0B101E] border-2 border-black rounded-xl px-3 py-2 text-xs font-bold text-white shadow-[2px_2px_0px_#000] focus:outline-none focus:border-[#FFC759]"
                >
                  <option value="OC">Open Competition / OC (General Turn)</option>
                  <option value="BC">Backward Classes (BC)</option>
                  <option value="BCM">Backward Classes Muslims (BCM)</option>
                  <option value="MBC_DNC">Most Backward Classes / Denotified Communities (MBC/DNC)</option>
                  <option value="SC">Scheduled Castes (SC)</option>
                  <option value="SCA">Scheduled Castes Arunthathiyar (SCA)</option>
                  <option value="ST">Scheduled Tribes (ST)</option>
                </select>
              </div>

              {/* Highest Educational Qualification */}
              <div>
                <label className="text-[11px] font-mono font-bold text-slate-300 block mb-1">
                  {isTamil ? 'உயர்கல்வித் தகுதி' : 'Highest Educational Qualification'}
                </label>
                <select
                  value={highestEducation}
                  onChange={(e) => {
                    arcadeAudio.play('click');
                    setHighestEducation(e.target.value as any);
                  }}
                  className="w-full bg-[#0B101E] border-2 border-black rounded-xl px-3 py-2 text-xs font-bold text-white shadow-[2px_2px_0px_#000] focus:outline-none focus:border-[#FFC759]"
                >
                  <option value="10th_SSLC">SSLC (10th Standard)</option>
                  <option value="12th_HSC">HSC (+2 / Higher Secondary)</option>
                  <option value="Diploma">Diploma (3 Years)</option>
                  <option value="Any_Degree">Bachelor's Degree (Any Degree)</option>
                  <option value="Post_Graduation">Post Graduation (PG / Master's)</option>
                </select>
              </div>

              {/* PSTM Checkbox Group */}
              <div className="pt-2 border-t border-black space-y-2">
                <div className="text-[11px] font-mono font-black text-[#FFC759] uppercase">
                  {isTamil ? 'தமிழ் வழிப் பயிற்றுமொழி (PSTM - 20% ஒதுக்கீடு)' : 'PSTM (20% Horizontal Quota)'}
                </div>

                <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPstm1to10}
                    onChange={(e) => setIsPstm1to10(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#FFC759]"
                  />
                  <span>{isTamil ? '1 முதல் 10 வரை தமிழ் வழியில் பயின்றேன்' : 'Studied Class 1 to 10 in Tamil Medium'}</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPstm11to12}
                    onChange={(e) => setIsPstm11to12(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#FFC759]"
                  />
                  <span>{isTamil ? '11 மற்றும் 12-ஆம் வகுப்பு தமிழ் வழியில் பயின்றேன்' : 'Studied 11th & 12th in Tamil Medium'}</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPstmDegree}
                    onChange={(e) => setIsPstmDegree(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#FFC759]"
                  />
                  <span>{isTamil ? 'பட்டப்படிப்பை தமிழ் வழியில் பயின்றேன்' : 'Studied Bachelor’s Degree in Tamil Medium'}</span>
                </label>
              </div>

              {/* Special Categories */}
              <div className="pt-2 border-t border-black space-y-2">
                <div className="text-[11px] font-mono font-black text-[#8FDCE7] uppercase">
                  {isTamil ? 'சிறப்பு சலுகைப் பிரிவுகள்' : 'Special Concessions'}
                </div>

                <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isDestituteWidow}
                    onChange={(e) => setIsDestituteWidow(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#FFC759]"
                  />
                  <span>{isTamil ? 'ஆதரவற்ற விதவை (Destitute Widow - DW)' : 'Destitute Widow (DW Certificate issued by RDO)'}</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isDifferentlyAbled}
                    onChange={(e) => setIsDifferentlyAbled(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#FFC759]"
                  />
                  <span>{isTamil ? 'மாற்றுத்திறனாளி (PwD - 10 ஆண்டுகள் வயது சலுகை)' : 'Differently Abled (PwD - 10 Years Age Relaxation)'}</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isExServiceman}
                    onChange={(e) => setIsExServiceman(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#FFC759]"
                  />
                  <span>{isTamil ? 'முன்னாள் ராணுவத்தினர் (Ex-Servicemen)' : 'Ex-Servicemen'}</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasTypewritingCertification}
                    onChange={(e) => setHasTypewritingCertification(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#FFC759]"
                  />
                  <span>{isTamil ? 'அரசு தட்டச்சுத் தேர்வு தேர்ச்சி (தமிழ் & ஆங்கிலம்)' : 'Typewriting Technical Certification (Tamil & English)'}</span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Results & Posts Column */}
          <div className="lg:col-span-7 space-y-5">
            {/* Top Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="codedex-card bg-[#0B101E] border-2 border-black rounded-2xl p-3.5 shadow-[3px_3px_0px_#000]">
                <div className="text-[10px] font-mono text-slate-400 font-bold uppercase mb-0.5">
                  {isTamil ? 'கணக்கிடப்பட்ட வயது (ஜூலை 1 நிலவரம்)' : 'Age on July 1 Cutoff'}
                </div>
                <div className="text-xl font-black font-mono text-[#FFC759]">
                  {report.calculatedAgeYears}y {report.calculatedAgeMonths}m
                </div>
              </div>

              <div className="codedex-card bg-[#0B101E] border-2 border-black rounded-2xl p-3.5 shadow-[3px_3px_0px_#000]">
                <div className="text-[10px] font-mono text-slate-400 font-bold uppercase mb-0.5">
                  {isTamil ? 'இனச்சுழற்சி ஒதுக்கீடு' : '200-Pt Communal Quota'}
                </div>
                <div className="text-xl font-black font-mono text-[#3BCA6D]">
                  {report.communalQuotaPct}% ({report.community})
                </div>
              </div>

              <div className="codedex-card bg-[#0B101E] border-2 border-black rounded-2xl p-3.5 shadow-[3px_3px_0px_#000]">
                <div className="text-[10px] font-mono text-slate-400 font-bold uppercase mb-0.5">
                  {isTamil ? 'PSTM 20% தகுதி' : 'PSTM 20% Quota'}
                </div>
                <div className={`text-base font-black font-mono ${report.pstmOverallQualified ? 'text-[#3BCA6D]' : 'text-amber-400'}`}>
                  {report.pstmOverallQualified ? '✓ QUALIFIED' : 'NOT QUALIFIED'}
                </div>
              </div>
            </div>

            {/* PSTM Warning Card if invalidated by English medium graduation */}
            {report.pstmWarningEn && (
              <div className="codedex-card bg-[#28180E] border-2 border-amber-500 rounded-2xl p-4 shadow-[4px_4px_0px_#000] flex items-start gap-3 text-xs text-amber-200">
                <AlertTriangle size={18} className="text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-headline font-black text-amber-300">
                    {isTamil ? 'முக்கிய PSTM சட்ட எச்சரிக்கை (TN Act 30/2020)' : 'Statutory PSTM Rule Warning'}
                  </div>
                  <p className="m-0 leading-relaxed">
                    {isTamil ? report.pstmWarningTa : report.pstmWarningEn}
                  </p>
                </div>
              </div>
            )}

            {/* Eligible Posts Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300 px-1">
                <span className="flex items-center gap-1.5 text-white font-headline font-black uppercase text-xs">
                  <CheckCircle2 size={16} className="text-[#3BCA6D]" />
                  <span>{isTamil ? 'நீங்கள் விண்ணப்பிக்கத் தகுதியான பதவிகள்' : 'Eligible Flagship Posts'}</span>
                  <span className="font-mono text-[#3BCA6D]">({report.eligiblePosts.length})</span>
                </span>
                <span className="text-[11px] font-mono text-slate-400">Rule 12(d) Validated</span>
              </div>

              <div className="space-y-3">
                {report.eligiblePosts.map(({ post, applicableMaxAge, ageRemarkEn, ageRemarkTa, pstmStatus }) => (
                  <div
                    key={post.id}
                    className="codedex-card bg-[#0E1424] border-2 border-black rounded-2xl p-4 shadow-[3px_3px_0px_#000] space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="codedex-pill bg-[#FFC759] text-black font-mono text-[10px] font-black uppercase">
                          {post.exam}
                        </span>
                        <h4 className="font-headline text-sm font-black text-white m-0">
                          {isTamil ? post.postNameTa : post.postNameEn}
                        </h4>
                      </div>
                      <span className="text-[11px] font-mono font-black text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                        {isTamil ? 'தகுதியானது ✓' : 'ELIGIBLE ✓'}
                      </span>
                    </div>

                    <div className="text-xs text-slate-300 flex items-center gap-2">
                      <span className="text-slate-400">{isTamil ? 'சேவை வகை:' : 'Service:'}</span>
                      <span className="font-medium text-slate-200">{post.serviceCategory}</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0B101E] border border-black flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="text-slate-400 font-mono text-[10px] block">
                          {isTamil ? 'வயது வரம்பு நிலை:' : 'Age Status:'}
                        </span>
                        <span className="font-bold text-slate-200">
                          {isTamil ? ageRemarkTa : ageRemarkEn}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-slate-400 font-mono text-[10px] block">
                          {isTamil ? 'PSTM சலுகை:' : 'PSTM Benefit:'}
                        </span>
                        <span className={`font-bold font-mono ${pstmStatus.qualified ? 'text-[#3BCA6D]' : 'text-slate-400'}`}>
                          {pstmStatus.qualified ? (isTamil ? '20% முன்னுரிமை உண்டு' : '20% Quota Applies') : (isTamil ? 'பொதுப் போட்டி' : 'General Quota')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ineligible Posts (with transparent explanation of reason) */}
            {report.ineligiblePosts.length > 0 && (
              <div className="space-y-3 pt-3 border-t-2 border-black">
                <div className="flex items-center gap-1.5 text-rose-300 font-headline font-black text-xs uppercase px-1">
                  <AlertTriangle size={15} />
                  <span>{isTamil ? 'தகுதியற்ற பதவிகள் & அதற்கான காரணங்கள்' : 'Ineligible Posts & Statutory Reasons'}</span>
                  <span className="font-mono text-rose-400">({report.ineligiblePosts.length})</span>
                </div>

                <div className="space-y-2.5">
                  {report.ineligiblePosts.map(({ post, isAgeEligible, isEducationEligible, isTechnicalEligible, ageRemarkTa, ageRemarkEn }) => (
                    <div
                      key={post.id}
                      className="p-3.5 rounded-2xl bg-[#1C0D12] border-2 border-black text-xs text-rose-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <div className="font-headline font-black text-sm text-white">
                          {isTamil ? post.postNameTa : post.postNameEn} ({post.exam})
                        </div>
                        <div className="text-[11px] text-rose-200 mt-0.5">
                          {!isEducationEligible && (isTamil ? '• கல்வித் தகுதி போதாது (குறைந்தபட்சம் பட்டப்படிப்பு தேவை)' : '• Educational requirement not met (Degree required)')}
                          {!isAgeEligible && ` • ${isTamil ? ageRemarkTa : ageRemarkEn}`}
                          {!isTechnicalEligible && (isTamil ? ' • அரசு தட்டச்சுத் தேர்வு சான்றிதழ் தேவை' : ' • Typewriting technical certification required')}
                        </div>
                      </div>

                      <span className="font-mono text-[10px] font-black text-rose-400 bg-rose-950/60 px-2.5 py-1 rounded border border-rose-500/30 shrink-0 self-start sm:self-center">
                        NOT ELIGIBLE
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
