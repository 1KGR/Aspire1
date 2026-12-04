import React, { useState } from 'react';
import {
  Shield,
  Flag,
  Award,
  Clock,
  MapPin,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  X,
  Sparkles,
  BookOpen,
  HelpCircle,
  Flame,
  Crown,
  Heart,
  ChevronRight,
  Copy,
  Check,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  TN_FREEDOM_FIGHTERS,
  TN_FREEDOM_BATTLE_SITES,
  TN_FREEDOM_QUIZ,
  FreedomFighterProfile,
  FreedomBattleSite,
  FreedomPeriod,
} from '../../data/tnFreedomStruggleData';

type FreedomTab = 'PATRIOTS' | 'BATTLE_SITES' | 'WOMEN_HEROINES' | 'UNIT_8_QUIZ';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnFreedomStruggleModal: React.FC<Props> = ({ isOpen, onClose, asPage = false }) => {
  const { uiLanguage, addXp } = useApp();
  const isTa = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<FreedomTab>('PATRIOTS');
  const [selectedPeriod, setSelectedPeriod] = useState<FreedomPeriod | 'ALL' | 'WOMEN'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPatriotId, setSelectedPatriotId] = useState<string>('velu-nachiyar');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  const activePatriot: FreedomFighterProfile =
    TN_FREEDOM_FIGHTERS.find((f) => f.id === selectedPatriotId) || TN_FREEDOM_FIGHTERS[0];

  const handleTabChange = (tab: FreedomTab) => {
    arcadeAudio.play('buttonPress');
    setActiveTab(tab);
  };

  const handleSelectPatriot = (id: string) => {
    arcadeAudio.play('buttonPress');
    setSelectedPatriotId(id);
  };

  const handleQuizAnswer = (qId: string, chosenIdx: number, correctIdx: number) => {
    if (quizAnswers[qId] !== undefined) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: chosenIdx }));
    setShowExplanation((prev) => ({ ...prev, [qId]: true }));

    if (chosenIdx === correctIdx) {
      arcadeAudio.play('correct');
      addXp(25);
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  const handleCopyPatriotDossier = (fighter: FreedomFighterProfile) => {
    arcadeAudio.play('buttonPress');
    const dossier = `[TAMIL NADU FREEDOM FIGHTER DOSSIER - UNIT 8]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Patriot: ${fighter.nameEn} (${fighter.nameTa})
Title: ${fighter.titleEn} (${fighter.titleTa})
Place of Origin: ${fighter.placeOfBirth}
Associated Region: ${fighter.associatedRegion}
Martyrdom / Year: ${fighter.martyrdomYearPlaceEn}
Key British Opposition: ${fighter.britishOppositionEntity}
Key Battles & Events:
${fighter.keyEventsEn.map((e) => `• ${e}`).join('\n')}
Examiner Traps & Provenance:
${fighter.examTrapPointsEn.map((t) => `⚠️ ${t}`).join('\n')}
Source: TNSCERT Samacheer Kalvi 10th & 11th History
Verified by: Aspire1 TNPSC Government Prep Studio`;

    navigator.clipboard.writeText(dossier);
    setCopiedId(fighter.id);
    setTimeout(() => setCopiedId(null), 3000);
  };

  const filteredFighters = TN_FREEDOM_FIGHTERS.filter((f) => {
    let matchesCategory = true;
    if (selectedPeriod === 'WOMEN') {
      matchesCategory = f.isWomanPatriot;
    } else if (selectedPeriod !== 'ALL') {
      matchesCategory = f.period === selectedPeriod;
    }

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      f.nameEn.toLowerCase().includes(q) ||
      f.nameTa.toLowerCase().includes(q) ||
      f.titleEn.toLowerCase().includes(q) ||
      f.placeOfBirth.toLowerCase().includes(q) ||
      f.associatedRegion.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  const womenHeroines = TN_FREEDOM_FIGHTERS.filter((f) => f.isWomanPatriot);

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
            <div className="w-11 h-11 rounded-xl bg-[#EF4444] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center text-white shrink-0">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black tracking-wide text-white">
                  {isTa ? 'தமிழக விடுதலைப் போராட்டம் & பெண் தியாகிகள் அரங்கம்' : 'Tamil Nadu Freedom Struggle & Women Patriots'}
                </h2>
                <span className="px-2 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                  Unit 8 Titan
                </span>
              </div>
              <p className="text-xs sm:text-sm text-red-200/90 font-medium mt-0.5">
                {isTa
                  ? 'பாளையக்காரர் எழுச்சி, வேலு நாச்சியார், 1801 திருச்சி பிரகடனம், 1806 வேலூர் புரட்சி & வீரப் பெண்மணிகள்'
                  : 'Early Palayakkarar resistance, Velu Nachiyar, 1801 Tiruchirappalli Proclamation & Vellore Mutiny'}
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
            onClick={() => handleTabChange('PATRIOTS')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'PATRIOTS'
                ? 'bg-[#EF4444] text-white shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Shield className="w-4 h-4" />
            {isTa ? 'மாவீரர்கள் & தியாகிகள்' : 'Patriots Matrix'}
          </button>

          <button
            onClick={() => handleTabChange('WOMEN_HEROINES')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'WOMEN_HEROINES'
                ? 'bg-[#EC4899] text-white shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Heart className="w-4 h-4" />
            {isTa ? 'வீரப் பெண்மணிகள் அரங்கம்' : 'Women Freedom Patriots'}
          </button>

          <button
            onClick={() => handleTabChange('BATTLE_SITES')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'BATTLE_SITES'
                ? 'bg-[#EF4444] text-white shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <MapPin className="w-4 h-4" />
            {isTa ? 'போர்க்களங்கள் & வரலாற்று இடங்கள்' : 'Key Battles & Sites'}
          </button>

          <button
            onClick={() => handleTabChange('UNIT_8_QUIZ')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'UNIT_8_QUIZ'
                ? 'bg-[#EF4444] text-white shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            {isTa ? 'அலகு 8 மாதிரித் தேர்வு' : 'Unit 8 Exam Drill'}
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* TAB 1: PATRIOTS MATRIX */}
          {activeTab === 'PATRIOTS' && (
            <div className="space-y-6">
              {/* Search & Era Filter */}
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isTa
                        ? 'தியாகிகள், ஊர், போர்கள், நிகழ்வுகள் தேடுக...'
                        : 'Search freedom fighters, places, battles, events...'
                    }
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#0B101E] border-2 border-black rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-[#EF4444]"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
                  <Filter className="w-4 h-4 text-red-400 shrink-0 ml-1 mr-1" />
                  {(['ALL', 'WOMEN', 'EARLY_REVOLT_1755_1801', 'SWADESHI_ERA_1905_1919', 'GANDHIAN_ERA_1920_1947'] as const).map(
                    (p) => (
                      <button
                        key={p}
                        onClick={() => {
                          arcadeAudio.play('buttonPress');
                          setSelectedPeriod(p);
                        }}
                        style={{ minHeight: '38px' }}
                        className={`min-h-[38px] px-3 py-1.5 text-xs font-bold rounded-lg border border-black transition shrink-0 cursor-pointer ${
                          selectedPeriod === p
                            ? 'bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]'
                            : 'bg-[#1E293B] text-slate-300 hover:bg-[#334155]'
                        }`}
                      >
                        {p === 'WOMEN' ? 'Women Patriots' : p.replace(/_/g, ' ')}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Patriots Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredFighters.map((fighter) => {
                  const isSelected = fighter.id === selectedPatriotId;
                  return (
                    <div
                      key={fighter.id}
                      onClick={() => handleSelectPatriot(fighter.id)}
                      className={`p-4 rounded-xl border-2 border-black transition cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#1E294D] shadow-[4px_4px_0px_#EF4444]'
                          : 'bg-[#11172A] hover:bg-[#1A233D] shadow-[3px_3px_0px_#000]'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`px-2 py-0.5 text-[11px] font-black rounded border border-black shadow-[1px_1px_0px_#000] ${
                              fighter.isWomanPatriot
                                ? 'bg-pink-500 text-white'
                                : 'bg-red-500 text-white'
                            }`}
                          >
                            {fighter.isWomanPatriot ? 'Heroine' : 'Leader'}
                          </span>
                          <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {fighter.period.replace(/_/g, ' ')}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-black text-sm text-white">
                            {isTa ? fighter.nameTa : fighter.nameEn}
                          </h3>
                          <p className="text-xs text-amber-200/90 font-medium mt-0.5 line-clamp-2">
                            {isTa ? fighter.titleTa : fighter.titleEn}
                          </p>
                        </div>

                        <div className="bg-[#0B101E] p-2.5 rounded-lg border border-black/50 space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-400">{isTa ? 'பிறந்த ஊர்:' : 'Origin:'}</span>
                            <span className="font-bold text-cyan-300">{fighter.placeOfBirth}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">{isTa ? 'ஆங்கில எதிர்ப்பாளர்:' : 'Opposition:'}</span>
                            <span className="font-mono text-slate-300 truncate max-w-[150px]">
                              {fighter.britishOppositionEntity}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyPatriotDossier(fighter);
                          }}
                          style={{ minHeight: '36px' }}
                          className="px-2.5 py-1 text-xs font-bold bg-[#1E293B] hover:bg-[#334155] text-slate-200 rounded border border-black flex items-center gap-1.5 cursor-pointer transition active:translate-x-0.5 active:translate-y-0.5"
                          title="Copy Unit 8 Exam Dossier"
                        >
                          {copiedId === fighter.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400">{isTa ? 'நகலெடுக்கப்பட்டது!' : 'Copied!'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{isTa ? 'குறிப்பு நகல்' : 'Copy Dossier'}</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => {
                            setSelectedPatriotId(fighter.id);
                          }}
                          style={{ minHeight: '36px' }}
                          className="px-3 py-1 text-xs font-black bg-[#FFE600] text-black rounded border border-black shadow-[2px_2px_0px_#000] flex items-center gap-1 cursor-pointer transition active:translate-x-0.5 active:translate-y-0.5"
                        >
                          <span>{isTa ? 'விவரம்' : 'Details'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Selected Patriot Detailed Inspection Pane */}
              <div className="p-5 bg-[#0E152B] border-2 border-black rounded-xl shadow-[5px_5px_0px_#000] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-black text-white">
                        {isTa ? activePatriot.nameTa : activePatriot.nameEn}
                      </h3>
                      {activePatriot.isWomanPatriot && (
                        <span className="px-2 py-0.5 text-xs font-black bg-pink-500 text-white rounded border border-black">
                          Women Patriot
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-amber-300 font-medium mt-0.5">
                      {isTa ? activePatriot.titleTa : activePatriot.titleEn}
                    </p>
                  </div>

                  <button
                    onClick={() => handleCopyPatriotDossier(activePatriot)}
                    style={{ minHeight: '44px' }}
                    className="min-h-[44px] px-4 py-2 text-xs font-black bg-[#FFE600] text-black rounded-xl border border-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5 cursor-pointer transition active:translate-x-0.5 active:translate-y-0.5"
                  >
                    {copiedId === activePatriot.id ? (
                      <>
                        <Check className="w-4 h-4 text-black" />
                        <span>{isTa ? 'ஆவணம் நகலெடுக்கப்பட்டது!' : 'Dossier Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-black" />
                        <span>{isTa ? 'தேர்வு மேற்கோள் நகல்' : 'Copy Unit 8 Citation'}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-[#11172A] rounded-lg border border-slate-800 space-y-1">
                    <span className="text-slate-400 font-bold block">{isTa ? 'பிறந்த ஊர் & பிராந்தியம்:' : 'Place & Region:'}</span>
                    <span className="text-white font-bold">{activePatriot.placeOfBirth}</span>
                    <p className="text-[11px] text-cyan-300">{activePatriot.associatedRegion}</p>
                  </div>

                  <div className="p-3 bg-[#11172A] rounded-lg border border-slate-800 space-y-1">
                    <span className="text-slate-400 font-bold block">{isTa ? 'எதிர்ப்பு நிறுவனம் / படைத்தலைவர்:' : 'British Opposition:'}</span>
                    <span className="text-amber-300 font-bold">{activePatriot.britishOppositionEntity}</span>
                  </div>

                  <div className="p-3 bg-[#11172A] rounded-lg border border-slate-800 space-y-1">
                    <span className="text-slate-400 font-bold block">{isTa ? 'வீரமரணம் / காலம்:' : 'Martyrdom:'}</span>
                    <span className="text-rose-400 font-bold">
                      {isTa ? activePatriot.martyrdomYearPlaceTa : activePatriot.martyrdomYearPlaceEn}
                    </span>
                  </div>
                </div>

                {/* Key Events List */}
                <div className="space-y-2">
                  <span className="text-xs font-black text-slate-300 uppercase tracking-wider block">
                    {isTa ? 'வரலாற்று முக்கிய நிகழ்வுகள் & போர்க்களப் பங்களிப்பு:' : 'Key Historic Events & Battle Contributions:'}
                  </span>
                  <div className="space-y-1.5">
                    {(isTa ? activePatriot.keyEventsTa : activePatriot.keyEventsEn).map((ev, i) => (
                      <div key={i} className="p-2.5 bg-[#11172A] rounded-lg border border-slate-800 text-xs text-slate-200 flex items-start gap-2">
                        <span className="text-red-400 font-black shrink-0">⚔️</span>
                        <span className="leading-relaxed">{ev}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Exam Traps Alert */}
                <div className="p-3.5 bg-amber-950/30 rounded-lg border border-amber-500/40 space-y-1 text-xs">
                  <span className="text-amber-300 font-black block flex items-center gap-1.5">
                    ⚠️ {isTa ? 'தேர்வாணைய பொறி & அடிக்கடி கேட்கப்படும் வினாக்கள்:' : 'TNPSC Examiner Traps & High-Yield Facts:'}
                  </span>
                  {(isTa ? activePatriot.examTrapPointsTa : activePatriot.examTrapPointsEn).map((tp, i) => (
                    <p key={i} className="text-amber-100 font-medium leading-relaxed">
                      • {tp}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WOMEN HEROINES SPOTLIGHT */}
          {activeTab === 'WOMEN_HEROINES' && (
            <div className="space-y-6">
              <div className="bg-[#0B101E] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000]">
                <h3 className="font-black text-sm sm:text-base text-pink-300 flex items-center gap-2">
                  <Crown className="w-5 h-5 text-pink-400" />
                  {isTa ? 'இந்திய விடுதலைப் போராட்டத்தில் தமிழகப் பெண்களின் பங்களிப்பு' : 'Tamil Nadu Women Patriots in the Indian Freedom Struggle'}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  {isTa
                    ? '1857 ஜான்சி ராணிக்கு 77 ஆண்டுகளுக்கு முன்பே ஆங்கிலேயரை வென்ற வேலு நாச்சியார், தற்கொலைப்படை வீராங்கனை குயிலி, சிறை சென்ற முதல் பெண் ருக்மணி லட்சுமிபதி, தென்னாட்டின் ஜான்சி ராணி அஞ்சலை அம்மாள்.'
                    : 'From Velu Nachiyar (defeating the British 77 years before 1857) and Kuyili to Rukmini Lakshmipathi and South India’s Jhansi Rani Anjalai Ammal.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {womenHeroines.map((heroine) => (
                  <div
                    key={heroine.id}
                    className="p-5 bg-[#11172A] border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-slate-700/60 pb-3">
                      <div>
                        <h4 className="font-black text-base text-white">
                          {isTa ? heroine.nameTa : heroine.nameEn}
                        </h4>
                        <span className="text-xs text-pink-400 font-bold">
                          {isTa ? heroine.titleTa : heroine.titleEn}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 text-xs font-black bg-pink-500/20 text-pink-300 border border-pink-500/40 rounded-lg shrink-0">
                        Patriot
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 bg-[#0B101E] rounded-lg border border-slate-800">
                        <span className="text-slate-400 font-bold block mb-1">
                          {isTa ? 'வீரப் பங்களிப்பு & வரலாற்றுத் தடம்:' : 'Historic Contribution:'}
                        </span>
                        <p className="text-slate-200 leading-relaxed font-medium">
                          {(isTa ? heroine.keyEventsTa : heroine.keyEventsEn)[0]}
                        </p>
                      </div>

                      <div className="p-2.5 bg-[#1A233D] rounded-lg border border-slate-700 text-amber-200">
                        <span className="text-amber-300 font-bold block mb-0.5">
                          {isTa ? 'தேர்வாணையப் பொறி:' : 'TNPSC Exam Distinction:'}
                        </span>
                        {(isTa ? heroine.examTrapPointsTa : heroine.examTrapPointsEn)[0]}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: KEY BATTLES & SITES */}
          {activeTab === 'BATTLE_SITES' && (
            <div className="space-y-6">
              <div className="bg-[#0B101E] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000]">
                <h3 className="font-black text-sm sm:text-base text-white">
                  {isTa ? 'தமிழக விடுதலைப் போராட்டக் களங்கள் & தியாக பூமிகள்' : 'Historic Battle Sites & Execution Grounds'}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isTa
                    ? 'களக்காடு, காளையார் கோவில், கயத்தாறு, திருச்சி பிரகடனம், வேலூர் கோட்டை, வேதாரண்யம் உப்புச் சத்தியாகிரகம்'
                    : 'Chronological timeline of decisive military confrontations and public proclamations against British colonial forces.'}
                </p>
              </div>

              <div className="space-y-4">
                {TN_FREEDOM_BATTLE_SITES.map((site) => (
                  <div
                    key={site.id}
                    className="p-4 bg-[#11172A] border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700/60 pb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-[#EF4444] text-white font-black text-xs flex items-center justify-center border border-black shadow-[1.5px_1.5px_0px_#000] shrink-0">
                          {site.year}
                        </span>
                        <div>
                          <h4 className="font-black text-sm text-white">
                            {isTa ? site.siteNameTa : site.siteNameEn}
                          </h4>
                          <span className="text-xs text-cyan-300 font-medium">{site.district} District</span>
                        </div>
                      </div>

                      <span className="text-xs text-slate-400 font-mono self-start sm:self-center">
                        Opponent: {site.britishCommanderEn}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 bg-[#0B101E] rounded-lg border border-slate-800">
                        <span className="text-slate-400 font-bold block mb-1">
                          {isTa ? 'தலைவர்கள்:' : 'Leaders Involved:'}
                        </span>
                        <span className="text-amber-300 font-bold">
                          {isTa ? site.leadersInvolvedTa : site.leadersInvolvedEn}
                        </span>
                      </div>

                      <div className="p-2.5 bg-[#0B101E] rounded-lg border border-slate-800">
                        <span className="text-slate-400 font-bold block mb-1">
                          {isTa ? 'வரலாற்று முக்கியத்துவம்:' : 'Significance:'}
                        </span>
                        <span className="text-slate-200">
                          {isTa ? site.historicalSignificanceTa : site.historicalSignificanceEn}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: UNIT 8 EXAM DRILL */}
          {activeTab === 'UNIT_8_QUIZ' && (
            <div className="space-y-6">
              <div className="bg-[#0B101E] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-black text-sm sm:text-base text-white">
                    {isTa ? 'அலகு 8: விடுதலைப் போராட்ட வினா வங்கி' : 'Unit 8: Freedom Struggle Practice Questions'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isTa
                      ? 'டிஎன்பிஎஸ்சி குரூப் 1, 2, 4 தேர்வுகளில் கேட்கப்பட்ட அசல் வினாக்கள் மாதிரி'
                      : 'High-yield Unit 8 questions curated from past TNPSC question papers'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-amber-300 bg-amber-400/20 px-3 py-1 rounded-lg border border-amber-400/30">
                    +25 XP per correct answer
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {TN_FREEDOM_QUIZ.map((q, idx) => {
                  const answered = quizAnswers[q.id] !== undefined;
                  const chosen = quizAnswers[q.id];
                  const isCorrect = chosen === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className="p-5 bg-[#11172A] border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] space-y-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <span className="w-6 h-6 rounded bg-[#EF4444] text-white font-black text-xs flex items-center justify-center border border-black shadow-[1px_1px_0px_#000] shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <h4 className="font-black text-sm text-white leading-snug">
                            {isTa ? q.questionTa : q.questionEn}
                          </h4>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 bg-[#0B101E] px-2 py-0.5 rounded border border-slate-800 shrink-0">
                          {q.pyqRef}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {(isTa ? q.optionsTa : q.optionsEn).map((opt, optIdx) => {
                          const isOptionChosen = chosen === optIdx;
                          const isOptionCorrect = optIdx === q.correctIndex;

                          let btnStyle = 'bg-[#0B101E] border-slate-700 text-slate-300 hover:border-slate-500';
                          if (answered) {
                            if (isOptionCorrect) {
                              btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200';
                            } else if (isOptionChosen) {
                              btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200';
                            } else {
                              btnStyle = 'bg-[#0B101E]/50 border-slate-800 text-slate-500';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleQuizAnswer(q.id, optIdx, q.correctIndex)}
                              disabled={answered}
                              style={{ minHeight: '44px' }}
                              className={`min-h-[44px] p-3 rounded-lg border text-left text-xs font-bold transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {answered && isOptionCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                              )}
                              {answered && isOptionChosen && !isOptionCorrect && (
                                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {showExplanation[q.id] && (
                        <div
                          className={`p-3 rounded-lg border text-xs leading-relaxed ${
                            isCorrect
                              ? 'bg-emerald-950/40 border-emerald-500 text-emerald-200'
                              : 'bg-rose-950/40 border-rose-500 text-rose-200'
                          }`}
                        >
                          <span className="font-black block mb-1">
                            {isCorrect ? '✅ சரியான விடை! (Correct Answer)' : '❌ தவறான விடை (Incorrect)'}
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
        </div>

        {/* Footer Bar */}
        <div className="bg-[#0B101E] border-t-2 border-black p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2 text-slate-400">
            <Sparkles className="w-4 h-4 text-red-400 shrink-0" />
            <span>
              {isTa
                ? 'தமிழ்நாடு சமச்சீர் 10 & 11-ஆம் வகுப்பு வரலாற்று பாடநூல்கள் மற்றும் அரசிதழ் ஆவணங்களின்படி தொகுக்கப்பட்டது.'
                : 'Curated strictly as per TNSCERT Samacheer Kalvi 10th & 11th History & official gazette records.'}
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
