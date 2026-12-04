import React, { useState, useId } from 'react';
import {
  HeartPulse,
  Truck,
  Building2,
  ShieldCheck,
  Activity,
  Award,
  CheckCircle2,
  X,
  Copy,
  Check,
  Stethoscope,
  Pill,
  Hospital,
  AlertTriangle,
  HelpCircle,
  FileText,
  TrendingDown,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  TN_VITAL_HEALTH_INDICATORS,
  TN_FLAGSHIP_HEALTH_SCHEMES,
  TN_HEALTHCARE_TIERS,
  TNMSC_DRUG_WAREHOUSES,
  TN_PUBLIC_HEALTH_MCQS,
  HealthIndicator,
  HealthScheme,
  HealthcareTier,
  TnmscWarehouse,
  PublicHealthMcq,
} from '../../data/tnPublicHealthData';

export interface TnPublicHealthModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

type TabType = 'TNMSC_LOGISTICS' | 'THREE_TIER_INFRA' | 'FLAGSHIP_SCHEMES' | 'VITAL_STATS' | 'EXAM_ARENA';

export const TnPublicHealthModal: React.FC<TnPublicHealthModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { learningLanguage, setScreen } = useApp();
  const isTa = learningLanguage === 'ta';
  const titleId = useId();

  // Active Tab
  const [activeTab, setActiveTab] = useState<TabType>('TNMSC_LOGISTICS');

  // Interactive Tab 1: TNMSC Warehouse Simulator
  const [selectedWarehouse, setSelectedWarehouse] = useState<TnmscWarehouse>(TNMSC_DRUG_WAREHOUSES[0]);
  const [indentSimulated, setIndentSimulated] = useState<boolean>(false);
  const [indentBatchCode, setIndentBatchCode] = useState<string>('TNMSC-BATCH-2026-9481');

  // Interactive Tab 2: Healthcare Tier Selector
  const [selectedTier, setSelectedTier] = useState<HealthcareTier>(TN_HEALTHCARE_TIERS[1]); // PHC default

  // Interactive Tab 3: Scheme Selector
  const [selectedScheme, setSelectedScheme] = useState<HealthScheme>(TN_FLAGSHIP_HEALTH_SCHEMES[0]);
  const [copiedMains, setCopiedMains] = useState<boolean>(false);

  // Interactive Tab 5: Quiz State
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [score, setScore] = useState<number>(0);

  if (!isOpen && !asPage) return null;

  const handleSimulateIndent = () => {
    arcadeAudio.play('click');
    const randomBatch = `TNMSC-QC-${selectedWarehouse.id}-${Math.floor(1000 + Math.random() * 9000)}`;
    setIndentBatchCode(randomBatch);
    setIndentSimulated(true);
  };

  const handleCopyMainsBlueprint = async () => {
    try {
      const blueprintText = `[TNPSC MAINS HEALTH POLICY BLUEPRINT]\nSCHEME: ${selectedScheme.nameEn} (${selectedScheme.nameTa})\nNODAL DEPARTMENT: ${selectedScheme.nodalDepartment}\nBENEFICIARIES: ${selectedScheme.beneficiaryEn}\nFINANCIAL OUTLAY: ${selectedScheme.financialOutlay}\nCORE COMPONENTS:\n${selectedScheme.coreComponentsEn.map(c => `• ${c}`).join('\n')}\nKEY IMPACT: ${selectedScheme.keyImpact}\nEXAM MAINS CITATION: ${selectedScheme.examMainsPoint}`;
      await navigator.clipboard.writeText(blueprintText);
      arcadeAudio.play('correct');
      setCopiedMains(true);
      setTimeout(() => setCopiedMains(false), 2000);
    } catch {
      setCopiedMains(true);
      setTimeout(() => setCopiedMains(false), 2000);
    }
  };

  const handleAnswerSelect = (optionIdx: number) => {
    if (selectedAnswers[currentQIndex] !== undefined) return;
    arcadeAudio.play('pop');
    const isCorrect = optionIdx === TN_PUBLIC_HEALTH_MCQS[currentQIndex].correctIndex;
    if (isCorrect) {
      arcadeAudio.play('correct');
      setScore(prev => prev + 10);
    } else {
      arcadeAudio.play('incorrect');
    }
    setSelectedAnswers(prev => ({ ...prev, [currentQIndex]: optionIdx }));
  };

  const activeQ = TN_PUBLIC_HEALTH_MCQS[currentQIndex];

  return (
    <div
      role={asPage ? 'region' : 'dialog'}
      aria-labelledby={titleId}
      aria-modal={asPage ? undefined : true}
      className={
        asPage
          ? 'w-full max-w-7xl mx-auto px-4 py-8 text-slate-100'
          : 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md overflow-y-auto'
      }
    >
      <div
        className={`w-full max-w-6xl bg-[#0E1424] border-[3px] border-black rounded-2xl shadow-[8px_8px_0px_#000] overflow-hidden flex flex-col my-auto ${
          asPage ? 'min-h-[85vh]' : 'max-h-[92vh]'
        }`}
      >
        {/* TOP GOVERNMENT TITLE BAR */}
        <div className="bg-[#151C33] border-b-[3px] border-black px-4 sm:px-6 py-4 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#10B981] border-2 border-black flex items-center justify-center text-black font-black shadow-[2px_2px_0px_#000] shrink-0">
              <HeartPulse className="w-6 h-6 animate-pulse" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider bg-[#10B981] text-black px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">
                  TNPSC UNIT 9 HEALTHCARE REVOLUTION
                </span>
                <span className="text-[10px] font-black uppercase tracking-wider bg-[#38BDF8] text-black px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">
                  TNMSC LOGISTICS MODEL
                </span>
              </div>
              <h1
                id={titleId}
                className="font-headline text-base sm:text-xl font-black text-white truncate flex items-center gap-2 mt-0.5"
                style={{ lineHeight: 1.3 }}
              >
                {isTa
                  ? 'தமிழ்நாடு பொதுச் சுகாதாரம், TNMSC மருந்து மேலாண்மை & மருத்துவக் கட்டமைப்பு'
                  : 'Tamil Nadu Public Health, TNMSC Drug Logistics & Medical Infrastructure Studio'}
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
                <span>{isTa ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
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
                aria-label={isTa ? 'மூடு' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* PRIMARY NAVIGATION TABS (5 Core Pillars) */}
        <div className="flex items-center gap-1.5 p-2.5 bg-[#080C17] border-b-2 border-black overflow-x-auto no-scrollbar shrink-0">
          {[
            { id: 'TNMSC_LOGISTICS', en: '💊 TNMSC Drug Warehouses', ta: '💊 TNMSC மருந்து கிடங்குகள்' },
            { id: 'THREE_TIER_INFRA', en: '🏥 3-Tier Healthcare Grid', ta: '🏥 3-அடுக்கு மருத்துவ கட்டமைப்பு' },
            { id: 'FLAGSHIP_SCHEMES', en: '🛡️ Flagship Schemes & MTM', ta: '🛡️ மக்களைத் தேடி மருத்துவம்' },
            { id: 'VITAL_STATS', en: '📊 IMR/MMR Vital Stats', ta: '📊 குழந்தை/தாய் இறப்பு விகிதம்' },
            { id: 'EXAM_ARENA', en: '🎯 TNPSC Exam Arena', ta: '🎯 தேர்வுப் பயிற்சி வினாக்கள்' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                arcadeAudio.play('click');
                setActiveTab(tab.id as TabType);
              }}
              style={{ minHeight: '38px' }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-black transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === tab.id
                  ? 'bg-[#FFC759] text-black shadow-[2.5px_2.5px_0px_#000] translate-y-[-1px]'
                  : 'bg-[#151C33] text-slate-300 hover:bg-[#1E294B]'
              }`}
            >
              {isTa ? tab.ta : tab.en}
            </button>
          ))}
        </div>

        {/* BODY CONTENT BY TAB */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">

          {/* TAB 1: TNMSC CENTRAL DRUG LOGISTICS */}
          {activeTab === 'TNMSC_LOGISTICS' && (
            <div className="space-y-6">
              {/* Highlight Hero Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/60 to-slate-900 border-2 border-black shadow-[4px_4px_0px_#000] space-y-3">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-emerald-400 text-black border border-black font-black text-xs">
                      1994 PIONEER MODEL
                    </span>
                    <h3 className="font-headline text-base sm:text-lg font-black text-white">
                      {isTa ? 'தமிழ்நாடு மருத்துவப் பணிகள் கழகம் (TNMSC) மருந்து விநியோக மாதிரி' : 'Tamil Nadu Medical Services Corporation (TNMSC) Procurement Architecture'}
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-500/40">
                    WHO & World Bank Benchmark
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {isTa
                    ? '1994-ல் தொடங்கப்பட்ட TNMSC, இந்தியாவில் மருந்து ஊழலை ஒழித்து, மையப்படுத்தப்பட்ட டெண்டர் மற்றும் பார்கோடு தரக்கட்டுப்பாடு சோதனைக்குப் பின்னரே 25+ மாவட்ட சேமிப்புக் கிடங்குகளுக்கு விநியோகிக்கும் தனித்துவ முறையை உருவாக்கியது.'
                    : 'Founded in 1994, TNMSC pioneered centralized transparent procurement with decentralized passbook-based indenting. No drug enters a government hospital without independent NABL quality verification, providing 100% free generic medicines across Tamil Nadu.'}
                </p>
              </div>

              {/* District Warehouse Selector Grid */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2.5">
                  {isTa ? 'மாவட்ட மருந்து சேமிப்புக் கிடங்குகள் (TNMSC District Drug Warehouses)' : 'Select Regional TNMSC Central Warehouse Hub:'}
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {TNMSC_DRUG_WAREHOUSES.map((wh) => (
                    <button
                      key={wh.id}
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setSelectedWarehouse(wh);
                        setIndentSimulated(false);
                      }}
                      style={{ minHeight: '44px' }}
                      className={`p-3 rounded-xl border-2 border-black text-left transition-all ${
                        selectedWarehouse.id === wh.id
                          ? 'bg-[#38BDF8] text-black shadow-[3px_3px_0px_#000] font-black'
                          : 'bg-[#151C33] text-slate-300 hover:bg-[#1E294B]'
                      }`}
                    >
                      <div className="text-xs font-black truncate">{wh.district.split('(')[0]}</div>
                      <div className="text-[10px] font-mono mt-0.5 opacity-80">{wh.code}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Warehouse Details & Indent Simulator */}
              <div className="p-5 rounded-2xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-cyan-400" />
                    <h4 className="font-headline text-base font-black text-white">
                      {selectedWarehouse.district} Logistics Hub
                    </h4>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-slate-700">
                      <span className="text-slate-400">Warehouse Storage Capacity:</span>
                      <span className="font-mono font-bold text-white">{selectedWarehouse.storageCapacityMetricTon} Metric Tons</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-700">
                      <span className="text-slate-400">Attached Govt Hospitals & PHCs:</span>
                      <span className="font-mono font-bold text-cyan-300">{selectedWarehouse.attachedFacilitiesCount} Facilities</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-700">
                      <span className="text-slate-400">Daily Average Drug Dispatches:</span>
                      <span className="font-mono font-bold text-emerald-400">{selectedWarehouse.dailyDispatchRate} / Day</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-700">
                      <span className="text-slate-400">Cold Chain Storage (2°C - 8°C):</span>
                      <span className="font-mono font-bold text-emerald-300">
                        {selectedWarehouse.coldChainEquipped ? '✅ Active 24x7 Generator Backup' : 'Standard'}
                      </span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span className="text-slate-400">Quality Testing Cell:</span>
                      <span className="font-bold text-amber-300 text-right">{selectedWarehouse.testingLabAttached}</span>
                    </div>
                  </div>
                </div>

                {/* Interactive Indent Simulator Action */}
                <div className="p-4 rounded-xl bg-[#0B101E] border-2 border-black flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-600/40">
                      HOSPITAL INDENT SIMULATOR
                    </span>
                    <h5 className="font-headline text-sm font-black text-white mt-2">
                      {isTa ? 'தானியங்கி மருந்து விநியோக செயல்முறை' : 'Hospital Passbook Indent & QC Release'}
                    </h5>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {isTa
                        ? 'அரசு ஆரம்ப சுகாதார நிலையம் மருந்து பாஸ்புக் மூலம் மருந்துகளைக் கோரும்போது, TNMSC ஆய்வகச் சான்றிதழ் உள்ள பார்கோடு மருந்துகளையே விடுவிக்கிறது.'
                        : 'Simulate how a rural PHC places a generic drug indent. The warehouse system cross-verifies NABL laboratory clearance before truck loading.'}
                    </p>
                  </div>

                  {indentSimulated ? (
                    <div className="p-3 bg-emerald-950/60 border border-emerald-500 rounded-lg space-y-1.5 animate-in fade-in">
                      <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-black">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>QC CLEARANCE & BARCODE RELEASE APPROVED</span>
                      </div>
                      <div className="text-[11px] font-mono text-slate-200">
                        Batch No: <strong className="text-amber-300">{indentBatchCode}</strong> | Passbook: Verified
                      </div>
                      <div className="text-[11px] text-emerald-200">
                        Insulin, Metformin, Amoxicillin, and IV Fluids dispatched via GPS fleet.
                      </div>
                    </div>
                  ) : null}

                  <button
                    onClick={handleSimulateIndent}
                    style={{ minHeight: '44px' }}
                    className="codedex-btn codedex-btn-cyan w-full font-headline text-xs font-black flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer"
                  >
                    <Pill className="w-4 h-4" />
                    <span>{isTa ? 'மருந்து கோரிக்கை உருவகப்படுத்துக (Issue Indent)' : 'Simulate Hospital Indent & QC Release'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: 3-TIER HEALTHCARE HIERARCHY */}
          {activeTab === 'THREE_TIER_INFRA' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <h3 className="font-headline text-base sm:text-lg font-black text-white">
                    {isTa ? 'தமிழ்நாடு முப்பரிமாண சுகாதாரக் கட்டமைப்பு (3-Tier Healthcare Grid)' : 'Tamil Nadu 3-Tier Healthcare Delivery Pyramid'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isTa
                      ? 'துணை நிலையம் முதல் அரசு மருத்துவக் கல்லூரி மருத்துவமனை வரையிலான அடுக்கமைவு'
                      : 'From Primary Health Sub-Centres to Tertiary Government Medical Colleges'}
                  </p>
                </div>
                <div className="text-xs font-mono font-bold text-amber-300 bg-amber-950/60 px-3 py-1.5 rounded-xl border border-amber-500/40">
                  36 Govt Medical Colleges • 2,286 PHCs
                </div>
              </div>

              {/* Tiers Horizontal Navigation Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                {TN_HEALTHCARE_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setSelectedTier(tier);
                    }}
                    style={{ minHeight: '44px' }}
                    className={`p-3 rounded-xl border-2 border-black text-left transition-all ${
                      selectedTier.id === tier.id
                        ? 'bg-[#FFC759] text-black shadow-[3px_3px_0px_#000] font-black'
                        : 'bg-[#151C33] text-slate-300 hover:bg-[#1E294B]'
                    }`}
                  >
                    <div className="text-[10px] font-black uppercase tracking-wider opacity-75">{tier.tierLevel}</div>
                    <div className="text-xs font-black truncate mt-0.5">{tier.nameEn.split('(')[0]}</div>
                    <div className="text-[11px] font-mono mt-1 text-emerald-400 font-bold">
                      {tier.totalFacilitiesInTN} Facilities
                    </div>
                  </button>
                ))}
              </div>

              {/* Active Tier Deep-Dive Card */}
              <div className="p-5 rounded-2xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] space-y-4">
                <div className="flex items-center justify-between gap-3 border-b border-slate-700 pb-3 flex-wrap">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded border border-black">
                      DIRECTORATE: {selectedTier.governingDirectorate}
                    </span>
                    <h4 className="font-headline text-lg font-black text-white mt-1">
                      {isTa ? selectedTier.nameTa : selectedTier.nameEn}
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-slate-400">Total Statewide Count:</span>
                    <div className="text-2xl font-black font-mono text-emerald-400">{selectedTier.totalFacilitiesInTN}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-[#0B101E] border border-black space-y-2">
                    <div className="font-black text-amber-300 flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-amber-400" />
                      <span>Population Norm & Staffing Pattern:</span>
                    </div>
                    <div className="text-slate-300">
                      <strong>Plain Areas:</strong> {selectedTier.populationNormPlain}
                    </div>
                    <div className="text-slate-300">
                      <strong>Hilly/Tribal Areas:</strong> {selectedTier.populationNormHilly}
                    </div>
                    <div className="text-slate-300 pt-1 border-t border-slate-800">
                      <strong>Staff Pattern:</strong> {selectedTier.staffingPattern}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0B101E] border border-black space-y-2">
                    <div className="font-black text-cyan-300 flex items-center gap-1.5">
                      <Stethoscope className="w-4 h-4 text-cyan-400" />
                      <span>Statutory Clinical Scope of Services:</span>
                    </div>
                    <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                      {selectedTier.servicesProvided.map((serv, sIdx) => (
                        <li key={sIdx} className="leading-relaxed">{serv}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: FLAGSHIP HEALTH SCHEMES */}
          {activeTab === 'FLAGSHIP_SCHEMES' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <h3 className="font-headline text-base sm:text-lg font-black text-white">
                    {isTa ? 'தமிழ்நாடு முதன்மைச் சுகாதாரத் திட்டங்கள் (Flagship Health Schemes)' : 'Tamil Nadu Landmark Health Schemes & Welfare Missions'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isTa ? 'மக்களைத் தேடி மருத்துவம் முதல் இன்னுயிர் காப்போம் வரை' : 'Doorstep Chronic Disease Care to Emergency Road Accident Golden-Hour Surgery'}
                  </p>
                </div>
                <button
                  onClick={handleCopyMainsBlueprint}
                  style={{ minHeight: '38px' }}
                  className="codedex-btn codedex-btn-gold px-3.5 py-1.5 text-xs font-headline font-black flex items-center gap-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer"
                >
                  {copiedMains ? <Check className="w-4 h-4 text-black" /> : <Copy className="w-4 h-4 text-black" />}
                  <span>{copiedMains ? (isTa ? 'நகலெடுக்கப்பட்டது!' : 'Copied!') : (isTa ? 'Mains விடை வரைவு நகலெடு' : 'Copy Mains Answer')}</span>
                </button>
              </div>

              {/* Schemes Selector Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {TN_FLAGSHIP_HEALTH_SCHEMES.map((scheme) => (
                  <button
                    key={scheme.id}
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setSelectedScheme(scheme);
                    }}
                    style={{ minHeight: '44px' }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-black transition-all whitespace-nowrap flex items-center gap-1.5 ${
                      selectedScheme.id === scheme.id
                        ? 'bg-[#10B981] text-black shadow-[2.5px_2.5px_0px_#000]'
                        : 'bg-[#151C33] text-slate-300 hover:bg-[#1E294B]'
                    }`}
                  >
                    <span>{scheme.nameEn.split('(')[0]}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/20 text-black">
                      {scheme.launchYear}
                    </span>
                  </button>
                ))}
              </div>

              {/* Active Scheme Detailed Breakdown Card */}
              <div className="p-5 rounded-2xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] space-y-4">
                <div className="flex items-center justify-between gap-3 border-b border-slate-700 pb-3 flex-wrap">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-amber-400 text-black px-2 py-0.5 rounded border border-black">
                      LAUNCHED: {selectedScheme.launchYear} • {selectedScheme.nodalDepartment}
                    </span>
                    <h4 className="font-headline text-lg font-black text-white mt-1">
                      {isTa ? selectedScheme.nameTa : selectedScheme.nameEn}
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-bold text-slate-400">Financial Outlay:</span>
                    <div className="text-sm font-black font-mono text-emerald-400">{selectedScheme.financialOutlay}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0B101E] border border-black text-xs text-slate-300 space-y-1">
                  <strong className="text-amber-300">Beneficiary Target Group:</strong>
                  <p>{isTa ? selectedScheme.beneficiaryTa : selectedScheme.beneficiaryEn}</p>
                </div>

                <div className="space-y-2">
                  <h5 className="text-xs font-black uppercase tracking-wider text-cyan-300">
                    {isTa ? 'திட்டத்தின் முதன்மைக் கூறுகள் (Core Pillars):' : 'Key Statutory Components:'}
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                    {(isTa ? selectedScheme.coreComponentsTa : selectedScheme.coreComponentsEn).map((comp, cIdx) => (
                      <div key={cIdx} className="p-3 rounded-lg bg-[#0E1424] border border-slate-800 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-slate-200 leading-relaxed">{comp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-950/40 to-slate-900 border border-amber-500/40 text-xs space-y-1">
                  <strong className="text-amber-300 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>TNPSC Mains 15-Mark Examination Key Takeaway:</span>
                  </strong>
                  <p className="text-slate-200 leading-relaxed italic">
                    "{selectedScheme.examMainsPoint}"
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: VITAL STATS & UN SDG COMPARISON */}
          {activeTab === 'VITAL_STATS' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <h3 className="font-headline text-base sm:text-lg font-black text-white">
                    {isTa ? 'தமிழ்நாடு சுகாதாரக் குறியீடுகள் (Vital Health Indicators)' : 'Tamil Nadu Vital Health Statistics vs All-India & UN SDG Targets'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isTa
                      ? 'SRS மற்றும் NFHS-5 அடிப்படையிலான அதிகாரப்பூர்வ தரவுகள்'
                      : 'Authoritative data from Sample Registration System (SRS) & NFHS-5'}
                  </p>
                </div>
                <div className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-500/40">
                  SDG 3.1 & 3.2 Targets Achieved
                </div>
              </div>

              {/* Comparative Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {TN_VITAL_HEALTH_INDICATORS.map((ind) => (
                  <div
                    key={ind.id}
                    className="p-4 rounded-2xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black uppercase tracking-wider bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-black">
                          {ind.category}
                        </span>
                        <span className="text-[10px] font-mono font-black text-emerald-300 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/50">
                          {ind.trend}
                        </span>
                      </div>
                      <h4 className="font-headline text-sm font-black text-white mt-2">
                        {isTa ? ind.metricTa : ind.metricEn}
                      </h4>
                    </div>

                    <div className="p-3 rounded-xl bg-[#0B101E] border border-black grid grid-cols-2 gap-2 text-center">
                      <div className="border-r border-slate-800 pr-2">
                        <div className="text-[10px] font-bold text-slate-400 uppercase">Tamil Nadu</div>
                        <div className="text-lg font-black font-mono text-emerald-400">{ind.tnValue}</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase">All India</div>
                        <div className="text-lg font-black font-mono text-rose-400">{ind.indiaValue}</div>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-300 leading-relaxed bg-[#0E1424] p-2.5 rounded-lg border border-slate-800">
                      <strong className="text-amber-300">Analysis:</strong> {isTa ? ind.analysisTa : ind.analysisEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: TNPSC EXAM ARENA (MCQs) */}
          {activeTab === 'EXAM_ARENA' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3 flex-wrap">
                <div>
                  <h3 className="font-headline text-base sm:text-lg font-black text-white">
                    {isTa ? 'TNPSC பொதுச் சுகாதாரத் துறை மாதிரி வினாக்கள்' : 'TNPSC Public Health High-Yield Exam Arena'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Question {currentQIndex + 1} of {TN_PUBLIC_HEALTH_MCQS.length} • {activeQ.examTag}
                  </p>
                </div>
                <div className="text-xs font-mono font-bold text-amber-300 bg-amber-950/60 px-3 py-1.5 rounded-xl border border-amber-500/40">
                  Arena Score: {score} XP
                </div>
              </div>

              {/* Question Card */}
              <div className="p-5 rounded-2xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] space-y-4">
                <p className="font-headline text-sm sm:text-base font-black text-white leading-relaxed">
                  {isTa ? activeQ.questionTa : activeQ.questionEn}
                </p>

                {/* Options List */}
                <div className="space-y-2.5">
                  {(isTa ? activeQ.optionsTa : activeQ.optionsEn).map((opt, oIdx) => {
                    const isSelected = selectedAnswers[currentQIndex] === oIdx;
                    const isCorrect = oIdx === activeQ.correctIndex;
                    const isAnswered = selectedAnswers[currentQIndex] !== undefined;

                    let btnClass = 'bg-[#0B101E] text-slate-200 hover:bg-[#1a233d] border-black';
                    if (isAnswered) {
                      if (isCorrect) {
                        btnClass = 'bg-emerald-950/80 text-emerald-200 border-emerald-500 shadow-[2px_2px_0px_#10B981] font-black';
                      } else if (isSelected) {
                        btnClass = 'bg-rose-950/80 text-rose-200 border-rose-500 shadow-[2px_2px_0px_#EF4444]';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={isAnswered}
                        onClick={() => handleAnswerSelect(oIdx)}
                        style={{ minHeight: '44px' }}
                        className={`w-full p-3 rounded-xl text-xs sm:text-sm font-semibold border-2 text-left transition-all flex items-center justify-between ${btnClass}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Box */}
                {selectedAnswers[currentQIndex] !== undefined && (
                  <div className="p-4 rounded-xl bg-[#080C17] border border-amber-500/50 text-xs text-slate-300 space-y-1.5 animate-in fade-in">
                    <strong className="text-amber-300 font-bold flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-amber-400" />
                      <span>{isTa ? 'அதிகாரப்பூர்வ தேர்வு விளக்கம்:' : 'Statutory Exam Explanation:'}</span>
                    </strong>
                    <p className="leading-relaxed">
                      {isTa ? activeQ.explanationTa : activeQ.explanationEn}
                    </p>
                  </div>
                )}

                {/* Question Navigation */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    disabled={currentQIndex === 0}
                    onClick={() => {
                      arcadeAudio.play('click');
                      setCurrentQIndex(prev => prev - 1);
                    }}
                    style={{ minHeight: '38px' }}
                    className="codedex-btn codedex-btn-dark px-3 py-1.5 text-xs font-bold rounded-xl border border-black disabled:opacity-40 cursor-pointer"
                  >
                    ← Previous
                  </button>

                  <button
                    disabled={currentQIndex === TN_PUBLIC_HEALTH_MCQS.length - 1}
                    onClick={() => {
                      arcadeAudio.play('click');
                      setCurrentQIndex(prev => prev + 1);
                    }}
                    style={{ minHeight: '38px' }}
                    className="codedex-btn codedex-btn-gold px-3.5 py-1.5 text-xs font-black rounded-xl border border-black disabled:opacity-40 cursor-pointer"
                  >
                    Next Question →
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
