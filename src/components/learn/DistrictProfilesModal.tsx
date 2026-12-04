import React, { useState } from 'react';
import {
  MapPin,
  Compass,
  Layers,
  Award,
  Trees,
  Factory,
  Search,
  X,
  Sparkles,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Building2,
  Wheat
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  TN_DISTRICT_PROFILES,
  TN_GIS_OVERVIEW,
  DISTRICT_QUIZ_QUESTIONS,
  DistrictProfile,
  DistrictZone
} from '../../data/tnDistrictsData';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface DistrictProfilesModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const DistrictProfilesModal: React.FC<DistrictProfilesModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, addXp } = useApp();
  const isTa = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'DISTRICTS' | 'GIS_OVERVIEW' | 'QUIZ'>('DISTRICTS');
  const [selectedZone, setSelectedZone] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>(TN_DISTRICT_PROFILES[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  const handleTabChange = (tab: 'DISTRICTS' | 'GIS_OVERVIEW' | 'QUIZ') => {
    arcadeAudio.play('buttonPress');
    setActiveTab(tab);
  };

  const handleSelectDistrict = (id: string) => {
    arcadeAudio.play('buttonPress');
    setSelectedDistrictId(id);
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

  const filteredDistricts = TN_DISTRICT_PROFILES.filter((dist) => {
    const matchesZone = selectedZone === 'ALL' || dist.zone === selectedZone;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      dist.nameEn.toLowerCase().includes(q) ||
      dist.nameTa.toLowerCase().includes(q) ||
      dist.headquartersEn.toLowerCase().includes(q) ||
      dist.headquartersTa.toLowerCase().includes(q) ||
      dist.giTagsEn.some((g) => g.toLowerCase().includes(q)) ||
      dist.giTagsTa.some((g) => g.toLowerCase().includes(q));
    return matchesZone && matchesSearch;
  });

  const activeDistrict: DistrictProfile =
    TN_DISTRICT_PROFILES.find((d) => d.id === selectedDistrictId) || TN_DISTRICT_PROFILES[0];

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
        <div className="p-4 sm:p-5 bg-[#1F294D] border-b-[3px] border-black flex items-center justify-between flex-wrap gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#06B6D4] border-2 border-black flex items-center justify-center text-black shadow-[3px_3px_0px_#000] shrink-0 font-black">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {isTa ? 'தமிழக 38 மாவட்டங்கள் & புவியியல் கட்டமைப்பு' : 'TN 38 Districts & TNGIS Economic Profiles'}
                </h2>
                <span className="px-2 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                  Unit 3 & 9
                </span>
              </div>
              <p className="text-xs sm:text-sm text-cyan-200/90 font-medium mt-0.5">
                {isTa
                  ? 'மாவட்ட மறுசீரமைப்பு வரலாறு, 60+ புவிசார் குறியீடுகள், 16 ராம்சார் தலங்கள் & தொழிலகங்கள்'
                  : 'District bifurcation chronology, 60+ GI tags, 16 Ramsar wetlands & industrial corridors'}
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
            onClick={() => handleTabChange('DISTRICTS')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'DISTRICTS'
                ? 'bg-[#06B6D4] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <MapPin className="w-4 h-4" />
            {isTa ? '38 மாவட்டங்கள் விரிவான கையேடு' : '38 District Profiles'}
          </button>

          <button
            onClick={() => handleTabChange('GIS_OVERVIEW')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'GIS_OVERVIEW'
                ? 'bg-[#06B6D4] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Layers className="w-4 h-4" />
            {isTa ? 'TNGIS புவியியல் மேலோட்டம் (புதிய மாவட்டங்கள் / GI / ராம்சார்)' : 'TNGIS State Overview'}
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
            {isTa ? 'மாவட்டங்கள் & புவியியல் வினாக்கள் (MCQ Quiz)' : 'Districts & GIS Quiz'}
          </button>
        </div>

        {/* Tab 1: District Profiles */}
        {activeTab === 'DISTRICTS' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Column: Filter & District List */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isTa ? 'மாவட்டம், தலைமை இடம், அல்லது GI குறியீடு தேடுக...' : 'Search district, HQ, or GI tag...'}
                  className="w-full pl-9 pr-3 py-2 bg-[#0E1424] border-2 border-black rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#06B6D4]"
                />
              </div>

              {/* Zone Filter Pills */}
              <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {[
                  { key: 'ALL', labelEn: 'All Zones', labelTa: 'அனைத்தும்' },
                  { key: 'CAUVERY_DELTA', labelEn: 'Delta', labelTa: 'டெல்டா' },
                  { key: 'NORTHERN', labelEn: 'North', labelTa: 'வடக்கு' },
                  { key: 'WESTERN', labelEn: 'West', labelTa: 'மேற்கு' },
                  { key: 'SOUTHERN', labelEn: 'South', labelTa: 'தெற்கு' }
                ].map((z) => (
                  <button
                    key={z.key}
                    onClick={() => {
                      arcadeAudio.play('buttonPress');
                      setSelectedZone(z.key);
                    }}
                    style={{ minHeight: '44px' }}
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-bold rounded-xl border border-black whitespace-nowrap flex items-center justify-center cursor-pointer shrink-0 transition ${
                      selectedZone === z.key
                        ? 'bg-[#06B6D4] text-black shadow-[2px_2px_0px_#000]'
                        : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
                    }`}
                  >
                    {isTa ? z.labelTa : z.labelEn}
                  </button>
                ))}
              </div>

              {/* District List Cards */}
              <div className="flex flex-col gap-2 max-h-[520px] overflow-y-auto pr-1">
                {filteredDistricts.map((dist) => {
                  const isSelected = dist.id === selectedDistrictId;
                  return (
                    <div
                      key={dist.id}
                      onClick={() => handleSelectDistrict(dist.id)}
                      className={`p-3 rounded-xl border-2 border-black cursor-pointer transition text-left ${
                        isSelected
                          ? 'bg-[#06B6D4] text-black shadow-[4px_4px_0px_#000] translate-x-1'
                          : 'bg-[#1A2342] text-white hover:bg-[#222E54] shadow-[2px_2px_0px_#000]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h4 className="text-xs sm:text-sm font-black leading-snug">
                            {isTa ? dist.nameTa : dist.nameEn}
                          </h4>
                          <p className={`text-[11px] mt-0.5 ${isSelected ? 'text-black/80 font-bold' : 'text-slate-300'}`}>
                            {isTa ? `தலைமையகம்: ${dist.headquartersTa}` : `HQ: ${dist.headquartersEn}`}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-0.5 text-[10px] font-black rounded border border-black whitespace-nowrap ${
                            isSelected ? 'bg-black text-[#06B6D4]' : 'bg-[#0E1424] text-cyan-300'
                          }`}
                        >
                          {dist.zone}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[11px]">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border border-black ${
                          isSelected ? 'bg-black/10 text-black' : 'bg-black/40 text-amber-300'
                        }`}>
                          {dist.taluksCount} {isTa ? 'வட்டங்கள் (Taluks)' : 'Taluks'}
                        </span>
                        <span className={isSelected ? 'text-black font-black' : 'text-emerald-400 font-bold'}>
                          {dist.giTagsEn.length} GI Tags
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Detailed District Profile */}
            <div className="lg:col-span-7 flex flex-col gap-4 bg-[#0E1424] border-2 border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#000] overflow-y-auto max-h-[580px]">
              {/* Header Box */}
              <div className="border-b-2 border-slate-700/80 pb-3">
                <div className="flex items-center gap-2 flex-wrap justify-between">
                  <span className="px-2.5 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[2px_2px_0px_#000]">
                    {activeDistrict.zone}
                  </span>
                  <span className="px-2 py-0.5 text-xs font-bold bg-[#1F294D] text-cyan-300 border border-black rounded">
                    {isTa ? `தோற்றம்: ${activeDistrict.formationYear}` : `Formed: ${activeDistrict.formationYear}`}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-white mt-2">
                  {isTa ? activeDistrict.nameTa : activeDistrict.nameEn}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5 font-medium italic">
                  {isTa ? activeDistrict.bifurcatedFromTa : activeDistrict.bifurcatedFromEn}
                </p>
              </div>

              {/* Administrative Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="p-2.5 bg-[#151C33] border border-black rounded-xl">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">
                    {isTa ? 'தலைமையகம்' : 'Headquarters'}
                  </span>
                  <span className="text-xs font-black text-white mt-0.5 block truncate">
                    {isTa ? activeDistrict.headquartersTa : activeDistrict.headquartersEn}
                  </span>
                </div>

                <div className="p-2.5 bg-[#151C33] border border-black rounded-xl">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">
                    {isTa ? 'கோட்டங்கள்' : 'Rev. Divisions'}
                  </span>
                  <span className="text-xs font-black text-cyan-300 mt-0.5 block">
                    {activeDistrict.revenueDivisionsCount}
                  </span>
                </div>

                <div className="p-2.5 bg-[#151C33] border border-black rounded-xl">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">
                    {isTa ? 'வட்டங்கள்' : 'Taluks'}
                  </span>
                  <span className="text-xs font-black text-amber-300 mt-0.5 block">
                    {activeDistrict.taluksCount}
                  </span>
                </div>

                <div className="p-2.5 bg-[#151C33] border border-black rounded-xl">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">
                    {isTa ? 'பரப்பளவு' : 'Area'}
                  </span>
                  <span className="text-xs font-black text-emerald-300 mt-0.5 block">
                    {activeDistrict.areaSqKm} sq.km
                  </span>
                </div>
              </div>

              {/* GI Tags Section */}
              {activeDistrict.giTagsEn.length > 0 && (
                <div className="p-3.5 bg-[#151C33] border-2 border-black rounded-xl">
                  <h4 className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                    <Award className="w-4 h-4 text-amber-400" />
                    {isTa ? 'அங்கீகரிக்கப்பட்ட புவிசார் குறியீடுகள் (GI Tags)' : 'Registered Geographical Indications'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {(isTa ? activeDistrict.giTagsTa : activeDistrict.giTagsEn).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 text-xs font-bold bg-amber-500/10 text-amber-200 border border-amber-500/30 rounded-lg"
                      >
                        🏷️ {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Ramsar & Protected Areas Section */}
              {(activeDistrict.ramsarWetlandsEn.length > 0 || activeDistrict.protectedAreasEn.length > 0) && (
                <div className="p-3.5 bg-[#151C33] border-2 border-black rounded-xl space-y-2">
                  <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Trees className="w-4 h-4 text-emerald-400" />
                    {isTa ? 'ராம்சார் சதுப்புநிலங்கள் & காப்பகங்கள்' : 'Ramsar Wetlands & Protected Eco-Zones'}
                  </h4>

                  {activeDistrict.ramsarWetlandsEn.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[10px] font-black text-cyan-300 uppercase">
                        {isTa ? 'சர்வதேச ராம்சார் சதுப்புநிலம்:' : 'Ramsar Wetland Site:'}
                      </span>
                      {(isTa ? activeDistrict.ramsarWetlandsTa : activeDistrict.ramsarWetlandsEn).map((r, idx) => (
                        <div key={idx} className="text-xs text-cyan-100 flex items-start gap-1.5 font-semibold">
                          <span>🌊</span>
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeDistrict.protectedAreasEn.length > 0 && (
                    <div className="space-y-1 pt-1">
                      <span className="text-[10px] font-black text-emerald-300 uppercase">
                        {isTa ? 'சரணாலயங்கள் & தேசியப் பூங்காக்கள்:' : 'Sanctuaries & Parks:'}
                      </span>
                      {(isTa ? activeDistrict.protectedAreasTa : activeDistrict.protectedAreasEn).map((pa, idx) => (
                        <div key={idx} className="text-xs text-emerald-100 flex items-start gap-1.5">
                          <span>🌲</span>
                          <span>{pa}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Industrial Clusters & Economy */}
              <div className="p-3.5 bg-[#151C33] border-2 border-black rounded-xl">
                <h4 className="text-xs font-black text-[#06B6D4] uppercase tracking-wider flex items-center gap-1.5 mb-2">
                  <Factory className="w-4 h-4" />
                  {isTa ? 'தொழிலக மண்டலங்கள் & பொருளாதார கட்டமைப்பு' : 'Industrial Clusters & Economic Corridors'}
                </h4>
                <div className="space-y-1.5">
                  {(isTa ? activeDistrict.industrialClustersTa : activeDistrict.industrialClustersEn).map((ind, idx) => (
                    <div key={idx} className="text-xs text-slate-200 flex items-start gap-2">
                      <span className="text-[#06B6D4] font-bold">›</span>
                      <span>{ind}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* TNPSC Exam Pointers */}
              <div className="p-3.5 bg-[#FFE600]/10 border-2 border-[#FFE600]/60 rounded-xl">
                <h4 className="text-xs font-black text-[#FFE600] uppercase tracking-wide flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-4 h-4" />
                  {isTa ? 'TNPSC தேர்வுக்கான முக்கிய குறிப்புகள் (High-Yield Traps)' : 'TNPSC High-Yield Exam Takeaways'}
                </h4>
                <div className="space-y-1.5">
                  {(isTa ? activeDistrict.tnpscExamPointersTa : activeDistrict.tnpscExamPointersEn).map((pt, idx) => (
                    <div key={idx} className="text-xs text-amber-100 flex items-start gap-2 leading-relaxed">
                      <span className="text-[#FFE600] font-black">•</span>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: TNGIS State Overview */}
        {activeTab === 'GIS_OVERVIEW' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            {/* 4 Stat Boxes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 bg-[#0E1424] border-2 border-black rounded-2xl shadow-[3px_3px_0px_#000] text-center">
                <span className="text-2xl sm:text-3xl font-black text-[#06B6D4] block">
                  {TN_GIS_OVERVIEW.totalDistricts}
                </span>
                <span className="text-xs font-bold text-slate-300 mt-1 block">
                  {isTa ? 'வருவாய் மாவட்டங்கள்' : 'Revenue Districts'}
                </span>
              </div>

              <div className="p-4 bg-[#0E1424] border-2 border-black rounded-2xl shadow-[3px_3px_0px_#000] text-center">
                <span className="text-2xl sm:text-3xl font-black text-amber-300 block">
                  {TN_GIS_OVERVIEW.totalGiTags}+
                </span>
                <span className="text-xs font-bold text-slate-300 mt-1 block">
                  {isTa ? 'புவிசார் குறியீடுகள் (#1 இந்தியா)' : 'GI Tags (#1 in India)'}
                </span>
              </div>

              <div className="p-4 bg-[#0E1424] border-2 border-black rounded-2xl shadow-[3px_3px_0px_#000] text-center">
                <span className="text-2xl sm:text-3xl font-black text-emerald-400 block">
                  {TN_GIS_OVERVIEW.totalRamsarSites}
                </span>
                <span className="text-xs font-bold text-slate-300 mt-1 block">
                  {isTa ? 'ராம்சார் சதுப்புநிலங்கள் (#1 இந்தியா)' : 'Ramsar Sites (#1 in India)'}
                </span>
              </div>

              <div className="p-4 bg-[#0E1424] border-2 border-black rounded-2xl shadow-[3px_3px_0px_#000] text-center">
                <span className="text-2xl sm:text-3xl font-black text-rose-400 block">
                  {TN_GIS_OVERVIEW.totalTigerReserves}
                </span>
                <span className="text-xs font-bold text-slate-300 mt-1 block">
                  {isTa ? 'புலிகள் காப்பகங்கள்' : 'Tiger Reserves'}
                </span>
              </div>
            </div>

            {/* Chronology of 6 Newest Districts */}
            <div className="bg-[#0E1424] border-2 border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#000]">
              <h3 className="text-sm sm:text-base font-black text-[#06B6D4] uppercase tracking-wider mb-3">
                {isTa ? 'அண்மையில் உருவாக்கப்பட்ட 6 புதிய மாவட்டங்கள் (2019-2020)' : 'Chronology of 6 Newest Districts (2019–2020)'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {TN_GIS_OVERVIEW.newestDistricts.map((d) => (
                  <div key={d.number} className="p-3 bg-[#151C33] border border-black rounded-xl">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="px-2 py-0.5 text-[10px] font-black bg-[#FFE600] text-black rounded border border-black">
                        #{d.number} {isTa ? 'வது மாவட்டம்' : 'District'}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">
                        {d.bifurcationDate}
                      </span>
                    </div>
                    <h4 className="text-sm font-black text-white">
                      {isTa ? d.nameTa : d.nameEn}
                    </h4>
                    <p className="text-xs text-cyan-200 mt-0.5">
                      {isTa ? `தாய் மாவட்டம்: ${d.parentDistrictTa}` : `Bifurcated from: ${d.parentDistrictEn}`}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: District Geography Quiz */}
        {activeTab === 'QUIZ' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            <div className="max-w-3xl mx-auto space-y-4">
              {DISTRICT_QUIZ_QUESTIONS.map((q, idx) => {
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
                        {q.syllabusTopic}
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
                            className={`p-3 rounded-xl border-2 text-left text-xs sm:text-sm font-semibold transition flex items-center justify-between gap-2 cursor-pointer ${btnStyle}`}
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
                        <span className="font-bold text-[#06B6D4] block mb-1">
                          {isTa ? 'அதிகாரப்பூர்வ விளக்கம்:' : 'Official Explanation:'}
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
        <div className="p-3 sm:p-4 bg-[#1F294D] border-t-2 border-black flex items-center justify-between text-xs font-bold text-slate-300 shrink-0">
          <span>
            {isTa
              ? 'தமிழ்நாடு புவியியல் தகவல் கட்டமைப்பு (TNGIS) & வருவாய்த்துறை ஆவணங்கள்'
              : 'Tamil Nadu Geographic Information System (TNGIS) & Revenue Records'}
          </span>
          <span className="text-[#06B6D4]">38 Districts Fully Indexed</span>
        </div>
      </div>
    </div>
  );
};
