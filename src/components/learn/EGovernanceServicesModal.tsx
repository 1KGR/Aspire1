import React, { useState } from 'react';
import {
  Globe,
  FileCheck,
  Smartphone,
  HelpCircle,
  Clock,
  ShieldCheck,
  AlertTriangle,
  Building2,
  CheckCircle2,
  Search,
  BookOpen,
  X,
  ExternalLink,
  Cpu,
  Sparkles,
  Layers
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  EGOV_CITIZEN_SERVICES,
  EGOV_FLAGSHIP_INITIATIVES,
  EGOV_CITIZEN_APPS,
  EGOV_QUIZ_QUESTIONS,
  EgovCitizenService
} from '../../data/eGovernanceServicesData';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface EGovernanceServicesModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const EGovernanceServicesModal: React.FC<EGovernanceServicesModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, addXp } = useApp();
  const isTa = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'SERVICES' | 'INITIATIVES' | 'APPS' | 'QUIZ'>('SERVICES');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(EGOV_CITIZEN_SERVICES[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  const handleTabChange = (tab: 'SERVICES' | 'INITIATIVES' | 'APPS' | 'QUIZ') => {
    arcadeAudio.play('buttonPress');
    setActiveTab(tab);
  };

  const handleSelectService = (id: string) => {
    arcadeAudio.play('buttonPress');
    setSelectedServiceId(id);
  };

  const handleQuizAnswer = (qId: string, answerKey: string, correctKey: string) => {
    if (quizAnswers[qId]) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: answerKey }));
    if (answerKey === correctKey) {
      arcadeAudio.play('correct');
      addXp(25);
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  const filteredServices = EGOV_CITIZEN_SERVICES.filter((svc) => {
    const matchesCategory = selectedCategory === 'ALL' || svc.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      svc.nameEn.toLowerCase().includes(query) ||
      svc.nameTa.toLowerCase().includes(query) ||
      svc.departmentEn.toLowerCase().includes(query) ||
      svc.departmentTa.toLowerCase().includes(query) ||
      svc.portal.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const activeService: EgovCitizenService =
    EGOV_CITIZEN_SERVICES.find((s) => s.id === selectedServiceId) || EGOV_CITIZEN_SERVICES[0];

  if (!isOpen && !asPage) return null;

  return (
    <div
      className={
        asPage
          ? 'w-full min-h-[calc(100vh-4rem)] p-3 sm:p-6 bg-[#0E1424] text-white'
          : 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto'
      }
    >
      <div className={`w-full max-w-6xl bg-[#151C33] border-[3px] border-black rounded-2xl shadow-[6px_6px_0px_#000] overflow-hidden flex flex-col ${
        asPage ? 'min-h-[85vh]' : 'max-h-[92vh]'
      }`}>
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-[#1F294D] border-b-[3px] border-black flex items-center justify-between flex-wrap gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#00E5FF] border-2 border-black flex items-center justify-center text-black shadow-[3px_3px_0px_#000]">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {isTa ? 'TNeGA & மின்னாளுமை குடிமக்கள் சேவைகள்' : 'TNeGA & e-Governance Citizen Services'}
                </h2>
                <span className="px-2 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                  Unit 9
                </span>
              </div>
              <p className="text-xs sm:text-sm text-cyan-200/90 font-medium mt-0.5">
                {isTa
                  ? 'இ-சேவை நடைமுறைகள், சேவை காலக்கெடு (SLA), செயலிகள் & யூனிட் 9 வினாக்கள்'
                  : 'Official e-Sevai citizen workflows, statutory SLAs, citizen apps & Unit 9 repository'}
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
            onClick={() => handleTabChange('SERVICES')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'SERVICES'
                ? 'bg-[#00E5FF] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            {isTa ? 'இ-சேவை சான்றிதழ்கள் & சேவைகள் (e-Sevai)' : 'e-Sevai Citizen Services'}
          </button>

          <button
            onClick={() => handleTabChange('INITIATIVES')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'INITIATIVES'
                ? 'bg-[#00E5FF] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Cpu className="w-4 h-4" />
            {isTa ? 'முதன்மைக் கட்டமைப்புகள் (TNeGA / SDC / TANFINET)' : 'Flagship Infrastructure'}
          </button>

          <button
            onClick={() => handleTabChange('APPS')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'APPS'
                ? 'bg-[#00E5FF] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            {isTa ? 'அரசு மக்கள் செயலிகள் (Uzhavan / Kaaval)' : 'TN Citizen Apps'}
          </button>

          <button
            onClick={() => handleTabChange('QUIZ')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'QUIZ'
                ? 'bg-[#FFE600] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            {isTa ? 'Unit 9 தேர்வு வினாக்கள் (MCQ Quiz)' : 'Unit 9 Quiz'}
          </button>
        </div>

        {/* Tab 1: Citizen Services Simulator */}
        {activeTab === 'SERVICES' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Column: Filter & Service List */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isTa ? 'சேவை அல்லது துறை பெயர் தேடுக...' : 'Search service or department...'}
                  className="w-full pl-9 pr-3 py-2 bg-[#0E1424] border-2 border-black rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#00E5FF]"
                />
              </div>

              {/* Category Pills */}
              <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {[
                  { key: 'ALL', labelEn: 'All', labelTa: 'அனைத்தும்' },
                  { key: 'REVENUE', labelEn: 'Revenue', labelTa: 'வருவாய்' },
                  { key: 'SOCIAL_WELFARE', labelEn: 'Welfare', labelTa: 'சமூகநலம்' },
                  { key: 'EDUCATION', labelEn: 'Education', labelTa: 'கல்வி' },
                  { key: 'REGISTRATION', labelEn: 'Regn', labelTa: 'பதிவு' }
                ].map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => {
                      arcadeAudio.play('buttonPress');
                      setSelectedCategory(cat.key);
                    }}
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-bold rounded-xl border border-black whitespace-nowrap flex items-center justify-center transition ${
                      selectedCategory === cat.key
                        ? 'bg-[#00E5FF] text-black shadow-[2px_2px_0px_#000]'
                        : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
                    }`}
                  >
                    {isTa ? cat.labelTa : cat.labelEn}
                  </button>
                ))}
              </div>

              {/* Service Cards */}
              <div className="flex flex-col gap-2 max-h-[520px] overflow-y-auto pr-1">
                {filteredServices.map((svc) => {
                  const isSelected = svc.id === selectedServiceId;
                  return (
                    <div
                      key={svc.id}
                      onClick={() => handleSelectService(svc.id)}
                      className={`p-3 rounded-xl border-2 border-black cursor-pointer transition text-left ${
                        isSelected
                          ? 'bg-[#00E5FF] text-black shadow-[4px_4px_0px_#000] translate-x-1'
                          : 'bg-[#1A2342] text-white hover:bg-[#222E54] shadow-[2px_2px_0px_#000]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h4 className="text-xs sm:text-sm font-black leading-snug">
                            {isTa ? svc.nameTa : svc.nameEn}
                          </h4>
                          <p className={`text-[11px] mt-0.5 line-clamp-1 ${isSelected ? 'text-black/80 font-bold' : 'text-slate-300'}`}>
                            {isTa ? svc.departmentTa : svc.departmentEn}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-0.5 text-[10px] font-black rounded border border-black whitespace-nowrap ${
                            isSelected ? 'bg-black text-[#00E5FF]' : 'bg-[#0E1424] text-cyan-300'
                          }`}
                        >
                          {svc.statutorySlaDays} {isTa ? 'நாட்கள்' : 'Days'}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[11px] font-semibold">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-black border border-black ${
                          isSelected ? 'bg-black/10 text-black' : 'bg-black/40 text-amber-300'
                        }`}>
                          {svc.portal}
                        </span>
                        <span className={isSelected ? 'text-black font-black' : 'text-emerald-400 font-bold'}>
                          ₹{svc.govtFee} fee
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Detailed Service Journey & Rules */}
            <div className="lg:col-span-7 flex flex-col gap-4 bg-[#0E1424] border-2 border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#000] overflow-y-auto max-h-[580px]">
              {/* Header Box */}
              <div className="border-b-2 border-slate-700/80 pb-3">
                <div className="flex items-center gap-2 flex-wrap justify-between">
                  <span className="px-2.5 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[2px_2px_0px_#000]">
                    {activeService.portal}
                  </span>
                  <span className="px-2 py-0.5 text-xs font-bold bg-[#1F294D] text-cyan-300 border border-black rounded">
                    SLA: {activeService.statutorySlaDays} {isTa ? 'வேலை நாட்கள்' : 'Working Days'}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-white mt-2">
                  {isTa ? activeService.nameTa : activeService.nameEn}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5 font-medium">
                  {isTa ? activeService.departmentTa : activeService.departmentEn}
                </p>
              </div>

              {/* Key Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-[#151C33] border-2 border-black rounded-xl">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    {isTa ? 'வழங்கும் அதிகாரி (Issuing Authority)' : 'Issuing Authority'}
                  </span>
                  <span className="text-xs sm:text-sm font-black text-amber-300 mt-1 block">
                    {isTa ? activeService.issuingAuthorityTa : activeService.issuingAuthorityEn}
                  </span>
                </div>

                <div className="p-3 bg-[#151C33] border-2 border-black rounded-xl">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    {isTa ? 'செல்லுபடி கால அளவு (Validity)' : 'Validity Period'}
                  </span>
                  <span className="text-xs sm:text-sm font-black text-emerald-300 mt-1 block">
                    {isTa ? activeService.validityPeriodTa : activeService.validityPeriodEn}
                  </span>
                </div>
              </div>

              {/* Workflow Journey Steps */}
              <div className="p-3.5 bg-[#151C33] border-2 border-black rounded-xl">
                <h4 className="text-xs font-black text-[#00E5FF] uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
                  <Layers className="w-4 h-4" />
                  {isTa ? 'அதிகாரப்பூர்வ 4-நிலை நிர்வாக நடைமுறை (Official Workflow)' : 'Official 4-Step Administrative Workflow'}
                </h4>
                <div className="space-y-2">
                  {(isTa ? activeService.workflowStepsTa : activeService.workflowStepsEn).map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                      <span className="w-5 h-5 rounded-full bg-[#00E5FF] text-black font-black flex items-center justify-center text-[10px] shrink-0 border border-black shadow-[1px_1px_0px_#000]">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5 leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mandatory Documents Checklist */}
              <div className="p-3.5 bg-[#151C33] border-2 border-black rounded-xl">
                <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
                  <CheckCircle2 className="w-4 h-4" />
                  {isTa ? 'கட்டாய இணைக்க வேண்டிய ஆவணங்கள் (Mandatory Documents)' : 'Mandatory Enclosures & Proofs'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(isTa ? activeService.mandatoryDocumentsTa : activeService.mandatoryDocumentsEn).map((doc, idx) => (
                    <div key={idx} className="p-2 bg-[#0E1424] border border-slate-700 rounded-lg flex items-start gap-2 text-[11px] text-slate-300">
                      <span className="text-emerald-400 font-bold shrink-0">✔</span>
                      <span className="leading-snug">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fatal Traps Warning */}
              <div className="p-3.5 bg-rose-950/40 border-2 border-rose-600 rounded-xl">
                <h4 className="text-xs font-black text-rose-300 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  {isTa ? 'கட்டாய நிராகரிப்புப் பொறிகள் (Fatal Rejection Traps)' : 'Fatal Rejection & Invalidation Traps'}
                </h4>
                <div className="space-y-1.5">
                  {(isTa ? activeService.fatalRejectionCausesTa : activeService.fatalRejectionCausesEn).map((trap, idx) => (
                    <div key={idx} className="text-xs text-rose-200/90 flex items-start gap-2 leading-relaxed">
                      <span className="text-rose-400 font-black">•</span>
                      <span>{trap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Unit 9 Exam Takeaway */}
              <div className="p-3 bg-[#FFE600]/10 border-2 border-[#FFE600] rounded-xl text-xs text-amber-200">
                <div className="font-black text-[#FFE600] uppercase tracking-wide flex items-center gap-1.5 mb-1">
                  <Sparkles className="w-4 h-4" />
                  {isTa ? 'தேர்வு முக்கியக் குறிப்பு (TNPSC Unit 9 Exam Takeaway)' : 'TNPSC Exam Takeaway'}
                </div>
                <p className="leading-relaxed font-medium">
                  {isTa ? activeService.examKeyFactTa : activeService.examKeyFactEn}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Flagship Infrastructure */}
        {activeTab === 'INITIATIVES' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EGOV_FLAGSHIP_INITIATIVES.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#0E1424] border-2 border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#000] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                      <span className="px-2.5 py-0.5 text-xs font-black bg-[#00E5FF] text-black border border-black rounded shadow-[2px_2px_0px_#000]">
                        {item.acronym}
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        {isTa ? `தொடக்கம்: ${item.launchYear}` : `Launched: ${item.launchYear}`}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-black text-white">
                      {isTa ? item.titleTa : item.titleEn}
                    </h3>

                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      {isTa ? item.objectiveTa : item.objectiveEn}
                    </p>

                    <div className="mt-3 p-2.5 bg-[#151C33] border border-black rounded-xl">
                      <span className="text-[11px] font-bold text-cyan-300 block mb-1">
                        {isTa ? 'முக்கிய சிறப்பம்சங்கள்' : 'Core Features & Infrastructure'}
                      </span>
                      <ul className="space-y-1">
                        {(isTa ? item.keyFeaturesTa : item.keyFeaturesEn).map((feat, idx) => (
                          <li key={idx} className="text-[11px] text-slate-300 flex items-start gap-1.5 leading-snug">
                            <span className="text-[#00E5FF] font-bold">›</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-700/60">
                    <span className="text-[11px] font-black text-amber-300 uppercase tracking-wider block">
                      {isTa ? 'அளவிடப்பட்ட தாக்கம் (Impact)' : 'Statewide Impact'}
                    </span>
                    <p className="text-xs text-emerald-300 font-semibold mt-0.5">
                      {isTa ? item.impactMetricsTa : item.impactMetricsEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Citizen Mobile Apps */}
        {activeTab === 'APPS' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EGOV_CITIZEN_APPS.map((app) => (
                <div
                  key={app.id}
                  className="bg-[#0E1424] border-2 border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#000] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[2px_2px_0px_#000]">
                        {app.nameEn.split(' ')[0]}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-400">
                        SLA: {isTa ? app.slaTa : app.slaEn}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-black text-white">
                      {isTa ? app.nameTa : app.nameEn}
                    </h3>
                    <p className="text-xs text-cyan-300 font-medium">
                      {isTa ? app.departmentTa : app.departmentEn}
                    </p>
                    <p className="text-xs text-slate-300 italic mt-1">
                      "{isTa ? app.taglineTa : app.taglineEn}"
                    </p>

                    <div className="mt-3 p-3 bg-[#151C33] border border-black rounded-xl">
                      <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                        {isTa ? 'முக்கிய வசதிகள் (Core Modules)' : 'Core Modules'}
                      </span>
                      <div className="space-y-1">
                        {(isTa ? app.coreModulesTa : app.coreModulesEn).map((mod, idx) => (
                          <div key={idx} className="text-xs text-slate-300 flex items-start gap-1.5 leading-snug">
                            <span className="text-[#00E5FF] font-bold">✔</span>
                            <span>{mod}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-2.5 bg-[#00E5FF]/10 border border-[#00E5FF]/40 rounded-xl">
                    <span className="text-[11px] font-black text-[#00E5FF] uppercase tracking-wide block">
                      {isTa ? 'புதுமையான தொழில்நுட்பம் (Innovation)' : 'Key Innovation'}
                    </span>
                    <p className="text-xs text-cyan-100 font-medium mt-0.5 leading-relaxed">
                      {isTa ? app.uniqueInnovationTa : app.uniqueInnovationEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Unit 9 MCQ Quiz */}
        {activeTab === 'QUIZ' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            <div className="max-w-3xl mx-auto space-y-4">
              {EGOV_QUIZ_QUESTIONS.map((q, idx) => {
                const selected = quizAnswers[q.id];
                const isAnswered = !!selected;
                return (
                  <div
                    key={q.id}
                    className="p-4 sm:p-5 bg-[#0E1424] border-2 border-black rounded-2xl shadow-[4px_4px_0px_#000]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                        Q{idx + 1}
                      </span>
                      <span className="text-xs text-slate-400 font-bold">
                        {q.unit9Topic}
                      </span>
                    </div>

                    <h4 className="text-sm sm:text-base font-black text-white leading-relaxed mb-3">
                      {isTa ? q.questionTa : q.questionEn}
                    </h4>

                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt) => {
                        const isChosen = selected === opt.key;
                        const isCorrect = opt.key === q.correctAnswer;
                        let btnStyle = 'bg-[#151C33] text-slate-200 hover:bg-[#202B4D] border-slate-700';

                        if (isAnswered) {
                          if (isCorrect) {
                            btnStyle = 'bg-emerald-600 text-white border-black font-black shadow-[2px_2px_0px_#000]';
                          } else if (isChosen) {
                            btnStyle = 'bg-rose-600 text-white border-black font-black';
                          } else {
                            btnStyle = 'bg-[#151C33]/50 text-slate-500 border-slate-800';
                          }
                        }

                        return (
                          <button
                            key={opt.key}
                            disabled={isAnswered}
                            onClick={() => handleQuizAnswer(q.id, opt.key, q.correctAnswer)}
                            className={`p-3 rounded-xl border-2 text-left text-xs sm:text-sm font-semibold transition flex items-center justify-between gap-2 ${btnStyle}`}
                          >
                            <span>
                              <span className="font-black mr-2">[{opt.key}]</span>
                              {isTa ? opt.textTa : opt.textEn}
                            </span>
                            {isAnswered && isCorrect && <span className="font-black text-white">✓</span>}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="mt-3 p-3 bg-[#151C33] border border-cyan-500/40 rounded-xl text-xs text-cyan-200 leading-relaxed">
                        <span className="font-bold text-[#00E5FF] block mb-1">
                          {isTa ? 'விளக்கம் (Explanation):' : 'Official Explanation:'}
                        </span>
                        {isTa ? q.explanationTa : q.explanationEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="p-3 sm:p-4 bg-[#1F294D] border-t-2 border-black flex items-center justify-between text-xs font-bold text-slate-300">
          <span>
            {isTa
              ? 'தமிழ்நாடு மின்னாளுமை முகமை (TNeGA) & தகவல் தொழில்நுட்பத் துறை'
              : 'Tamil Nadu e-Governance Agency (TNeGA) & IT Department Reference'}
          </span>
          <span className="text-[#00E5FF]">25+ Citizen Services Loaded</span>
        </div>
      </div>
    </div>
  );
};
