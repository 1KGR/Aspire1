import React, { useState } from 'react';
import {
  BellRing,
  FileCheck2,
  AlertOctagon,
  Copy,
  Check,
  Search,
  Filter,
  X,
  Share2,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  TNPSC_BULLETIN_ITEMS,
  TNPSC_MYTH_VS_FACTS,
  TnpscBulletinItem,
  MythVsFactItem
} from '../../data/tnpscBulletinData';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface TnpscBulletinModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const TnpscBulletinModal: React.FC<TnpscBulletinModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage } = useApp();
  const isTa = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'BULLETINS' | 'MYTH_BUSTER'>('BULLETINS');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const handleTabChange = (tab: 'BULLETINS' | 'MYTH_BUSTER') => {
    arcadeAudio.play('buttonPress');
    setActiveTab(tab);
  };

  const handleCopyCitation = (id: string, citationText: string) => {
    arcadeAudio.play('correct');
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(citationText);
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const filteredBulletins = TNPSC_BULLETIN_ITEMS.filter((item) => {
    const matchesType = selectedType === 'ALL' || item.bulletinType === selectedType;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.titleEn.toLowerCase().includes(q) ||
      item.titleTa.toLowerCase().includes(q) ||
      item.referenceNumber.toLowerCase().includes(q) ||
      item.targetExams.some((e) => e.toLowerCase().includes(q));
    return matchesType && matchesSearch;
  });

  const filteredMyths = TNPSC_MYTH_VS_FACTS.filter((m) => {
    return selectedCategory === 'ALL' || m.category === selectedCategory;
  });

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
            <div className="w-11 h-11 rounded-xl bg-[#FFE600] border-2 border-black flex items-center justify-center text-black shadow-[3px_3px_0px_#000]">
              <BellRing className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {isTa ? 'அரசிதழ் & TNPSC அதிகாரப்பூர்வ செய்தி வெளியீடு' : 'Official Gazette & TNPSC Press Releases'}
                </h2>
                <span className="px-2 py-0.5 text-xs font-black bg-rose-500 text-white border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                  Official
                </span>
              </div>
              <p className="text-xs sm:text-sm text-amber-200/90 font-medium mt-0.5">
                {isTa
                  ? 'தேர்வாணைய செய்தி வெளியீடுகள், சிறப்பு அரசிதழ்கள் & வதந்தி மறுப்புப் பலகை'
                  : 'Official commission press releases, gazette notifications & myth-buster desk'}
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
            onClick={() => handleTabChange('BULLETINS')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'BULLETINS'
                ? 'bg-[#FFE600] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <FileCheck2 className="w-4 h-4" />
            {isTa ? 'அதிகாரப்பூர்வ அறிவிக்கைகள் & செய்தி வெளியீடுகள்' : 'Official Press Releases & Gazettes'}
          </button>

          <button
            onClick={() => handleTabChange('MYTH_BUSTER')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'MYTH_BUSTER'
                ? 'bg-rose-500 text-white shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            {isTa ? 'வதந்தி Vs உண்மை பலகை (Myth Buster)' : 'Truth vs WhatsApp Rumors'}
          </button>
        </div>

        {/* Tab 1: Official Bulletins */}
        {activeTab === 'BULLETINS' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isTa ? 'அறிவிக்கை எண், தலைப்பு, அல்லது தேர்வு தேடுக...' : 'Search notification number, title, or exam...'}
                  className="w-full pl-9 pr-3 py-2 bg-[#0E1424] border-2 border-black rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#FFE600]"
                />
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {[
                  { key: 'ALL', labelEn: 'All', labelTa: 'அனைத்தும்' },
                  { key: 'PRESS_RELEASE', labelEn: 'Press Release', labelTa: 'செய்தி வெளியீடு' },
                  { key: 'GAZETTE_EXTRAORDINARY', labelEn: 'Gazette', labelTa: 'அரசிதழ்' },
                  { key: 'CORRIGENDUM_ADDENDUM', labelEn: 'Addendum', labelTa: 'கூடுதல் சேர்க்கை' }
                ].map((type) => (
                  <button
                    key={type.key}
                    onClick={() => {
                      arcadeAudio.play('buttonPress');
                      setSelectedType(type.key);
                    }}
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-bold rounded-xl border border-black whitespace-nowrap flex items-center justify-center transition ${
                      selectedType === type.key
                        ? 'bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]'
                        : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
                    }`}
                  >
                    {isTa ? type.labelTa : type.labelEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Bulletins List */}
            <div className="space-y-4">
              {filteredBulletins.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`p-4 sm:p-5 rounded-2xl border-2 border-black shadow-[4px_4px_0px_#000] transition ${
                      item.isHighAlert ? 'bg-[#1B223D] border-amber-400/60' : 'bg-[#0E1424]'
                    }`}
                  >
                    {/* Top Meta Bar */}
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-2.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 text-[11px] font-black bg-[#FFE600] text-black border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                          {item.referenceNumber}
                        </span>
                        <span className="px-2 py-0.5 text-[10px] font-black bg-cyan-900/60 text-cyan-200 border border-cyan-600 rounded">
                          {item.issueDate}
                        </span>
                        {item.isHighAlert && (
                          <span className="px-2 py-0.5 text-[10px] font-black bg-rose-600 text-white rounded border border-black">
                            HIGH PRIORITY
                          </span>
                        )}
                      </div>

                      {/* Target Exams */}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {item.targetExams.map((ex, idx) => (
                          <span key={idx} className="px-1.5 py-0.5 text-[10px] font-bold bg-[#151C33] text-slate-300 border border-slate-700 rounded">
                            {ex}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Notification Title */}
                    <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                      {isTa ? item.titleTa : item.titleEn}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium mt-1">
                      {isTa ? item.issuingAuthorityTa : item.issuingAuthorityEn}
                    </p>

                    {/* Summary */}
                    <p className="text-xs sm:text-sm text-slate-200 mt-2.5 leading-relaxed bg-[#151C33] p-3 rounded-xl border border-slate-700/80">
                      {isTa ? item.summaryTa : item.summaryEn}
                    </p>

                    {/* Statutory Impact Banner */}
                    <div className="mt-3 p-3 bg-amber-500/10 border-2 border-amber-500/40 rounded-xl">
                      <span className="text-[11px] font-black text-[#FFE600] uppercase tracking-wider block mb-1">
                        {isTa ? 'சட்டப்படியான தாக்கம் & விண்ணப்பதாரர் தகுதி விதி' : 'Statutory Impact & Applicant Eligibility Rule'}
                      </span>
                      <p className="text-xs text-amber-100 font-medium leading-relaxed">
                        {isTa ? item.statutoryImpactTa : item.statutoryImpactEn}
                      </p>
                    </div>

                    {/* Core Clauses */}
                    <div className="mt-3 space-y-1">
                      {(isTa ? item.coreClausesTa : item.coreClausesEn).map((clause, idx) => (
                        <div key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                          <span className="text-[#FFE600] font-black">•</span>
                          <span className="leading-relaxed">{clause}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Bar */}
                    <div className="mt-4 pt-3 border-t border-slate-700/80 flex items-center justify-between flex-wrap gap-2 text-xs">
                      <div className="text-[11px] text-slate-400 italic">
                        {item.officialCitation}
                      </div>

                      <button
                        onClick={() => handleCopyCitation(item.id, item.officialCitation)}
                        className="px-3 py-1.5 bg-[#00E5FF] hover:bg-cyan-400 text-black font-black rounded-lg border-2 border-black flex items-center gap-1.5 shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {isCopied ? (isTa ? 'நகலெடுக்கப்பட்டது!' : 'Copied!') : (isTa ? 'அரசாணை மேற்கோளை நகலெடு' : 'Copy Citation')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Myth vs Fact Desk */}
        {activeTab === 'MYTH_BUSTER' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            <div className="p-3.5 bg-rose-500/10 border-2 border-rose-500/40 rounded-xl text-xs text-rose-200 flex items-start gap-2.5">
              <AlertOctagon className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-black text-rose-400 block mb-0.5">
                  {isTa ? 'வதந்திகளை நம்பாதீர்கள் - தேர்வாணையத்தின் அதிகாரப்பூர்வ நிலைப்பாடு' : 'Official Commission Warning on Social Media Rumors'}
                </span>
                <p className="leading-relaxed">
                  {isTa
                    ? 'வாட்ஸ்அப், யூடியூப் போன்ற சமூக வலைதளங்களில் பரவும் போலியான வழிகாட்டுதல்களைப் பின்பற்றி தேர்வர்கள் மதிப்பெண்களை இழப்பதைத் தடுக்க இந்த அதிகாரப்பூர்வ பலகை உருவாக்கப்பட்டுள்ளது.'
                    : 'Aspirants often lose marks or face disqualification due to misleading WhatsApp circulars. This desk provides statutory clarifications directly from TNPSC Standing Instructions.'}
                </p>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {[
                { key: 'ALL', labelEn: 'All Myths', labelTa: 'அனைத்து வதந்திகள்' },
                { key: 'OMR_RULES', labelEn: 'OMR Rules', labelTa: 'OMR விதிகள்' },
                { key: 'RESERVATION_PSTM', labelEn: 'PSTM Rules', labelTa: 'PSTM வழிகாட்டுதல்' },
                { key: 'ELIGIBILITY_AGE', labelEn: 'Eligibility & Age', labelTa: 'வயது & தகுதி' },
                { key: 'INTERVIEW_CV', labelEn: 'Certificate Verification', labelTa: 'சான்றிதழ் சரிபார்ப்பு' }
              ].map((c) => (
                <button
                  key={c.key}
                  onClick={() => {
                    arcadeAudio.play('buttonPress');
                    setSelectedCategory(c.key);
                  }}
                  className={`min-h-[44px] px-3.5 py-2 text-xs font-bold rounded-xl border border-black whitespace-nowrap flex items-center justify-center transition ${
                    selectedCategory === c.key
                      ? 'bg-rose-500 text-white shadow-[2px_2px_0px_#000]'
                      : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
                  }`}
                >
                  {isTa ? c.labelTa : c.labelEn}
                </button>
              ))}
            </div>

            {/* Myth vs Fact Grid */}
            <div className="grid grid-cols-1 gap-4">
              {filteredMyths.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#0E1424] border-2 border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#000] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="px-2 py-0.5 text-[10px] font-black bg-rose-600 text-white border border-black rounded">
                      {item.severity}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">
                      {item.category}
                    </span>
                  </div>

                  {/* Myth Box */}
                  <div className="p-3 bg-rose-950/40 border-2 border-rose-600/70 rounded-xl">
                    <div className="flex items-center gap-1.5 text-rose-400 font-black text-xs uppercase tracking-wide mb-1">
                      <X className="w-4 h-4" />
                      {isTa ? 'பொதுவான தவறான வதந்தி (Common Social Media Myth)' : 'Common Misconception / WhatsApp Myth'}
                    </div>
                    <p className="text-xs sm:text-sm text-rose-100 font-medium italic">
                      "{isTa ? item.mythTa : item.mythEn}"
                    </p>
                  </div>

                  {/* Fact Box */}
                  <div className="p-3 bg-emerald-950/40 border-2 border-emerald-600/70 rounded-xl">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-black text-xs uppercase tracking-wide mb-1">
                      <Check className="w-4 h-4" />
                      {isTa ? 'சட்டப்பூர்வ உண்மை & தேர்வாணைய விதி (Statutory Fact)' : 'Statutory Fact & Official Rule'}
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-100 font-semibold leading-relaxed">
                      {isTa ? item.factTa : item.factEn}
                    </p>
                  </div>

                  {/* Source Footer */}
                  <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1">
                    <span>
                      <strong className="text-slate-300">{isTa ? 'அதிகாரப்பூர்வ ஆதாரம்: ' : 'Official Authority: '}</strong>
                      {isTa ? item.officialSourceTa : item.officialSourceEn}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="p-3 sm:p-4 bg-[#1F294D] border-t-2 border-black flex items-center justify-between text-xs font-bold text-slate-300">
          <span>
            {isTa
              ? 'தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம் (TNPSC) அதிகாரப்பூர்வ வெளியீடுகள்'
              : 'Tamil Nadu Public Service Commission (TNPSC) Official Gazettes & Bulletins'}
          </span>
          <span className="text-[#FFE600]">Directly Synced</span>
        </div>
      </div>
    </div>
  );
};
