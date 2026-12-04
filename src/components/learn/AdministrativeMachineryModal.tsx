import React, { useState } from 'react';
import {
  Landmark,
  Building2,
  FileText,
  MapPin,
  Calendar,
  CheckCircle,
  XCircle,
  Award,
  ChevronRight,
  ShieldCheck,
  X,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  TN_REVENUE_HIERARCHY,
  VILLAGE_LAND_RECORDS,
  MANDATORY_GRAMA_SABHA_DATES,
  ADMIN_MACHINERY_QUIZ,
  RevenueHierarchyLevel,
} from '../../data/adminMachineryData';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface AdministrativeMachineryModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const AdministrativeMachineryModal: React.FC<AdministrativeMachineryModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, addXp } = useApp();
  const isTa = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'HIERARCHY' | 'LAND_RECORDS' | 'GRAMA_SABHA' | 'QUIZ'>('HIERARCHY');
  const [selectedLevelOrder, setSelectedLevelOrder] = useState<number>(7); // Default to Level 7: VAO
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  const activeLevel =
    TN_REVENUE_HIERARCHY.find((lvl) => lvl.levelOrder === selectedLevelOrder) ||
    TN_REVENUE_HIERARCHY[6]; // VAO

  const handleSelectLevel = (levelOrder: number) => {
    arcadeAudio.play('buttonPress');
    setSelectedLevelOrder(levelOrder);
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
        className={`w-full max-w-6xl bg-[#151C33] border-[2.5px] border-black rounded-2xl shadow-[6px_6px_0px_#000] overflow-hidden flex flex-col ${
          asPage ? 'min-h-[85vh]' : 'max-h-[92vh]'
        }`}
      >
        {/* Header Bar */}
        <div className="bg-[#0B101E] px-4 py-3 sm:px-6 sm:py-4 border-b-[2.5px] border-black flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#06B6D4] text-black border-2 border-black flex items-center justify-center font-black shadow-[2px_2px_0px_#000]">
              <Landmark className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-[#06B6D4] text-black rounded border border-black">
                  Unit 9 & VAO Special
                </span>
                <span className="text-xs text-slate-400 hidden sm:inline">
                  State to Village Level Revenue Manual
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white tracking-tight">
                {isTa ? 'தமிழக நிர்வாக அமைப்பு & கிராம நிர்வாகக் கையேடு' : 'TN Administrative Machinery & Revenue Manual'}
              </h2>
            </div>
          </div>

          {!asPage && (
            <button
              onClick={() => {
                arcadeAudio.play('buttonPress');
                onClose();
              }}
              style={{ minWidth: '44px', minHeight: '44px' }}
              className="w-11 h-11 rounded-xl bg-red-500 hover:bg-red-600 active:translate-y-0.5 text-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000] cursor-pointer"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Tab Selector */}
        <div className="p-3 sm:p-4 bg-[#11172A] border-b-[2.5px] border-black flex items-center gap-2 overflow-x-auto scrollbar-none">
          {[
            { id: 'HIERARCHY', labelEn: 'Revenue Hierarchy (படிநிலைகள்)', labelTa: 'வருவாய்த்துறை படிநிலைகள்' },
            { id: 'LAND_RECORDS', labelEn: 'Village Land Records (A-Reg, Patta, Chitta)', labelTa: 'நில ஆவணங்கள் & பதிவேடுகள்' },
            { id: 'GRAMA_SABHA', labelEn: 'Grama Sabha & Local Bodies (உள்ளாட்சி)', labelTa: 'கிராம சபை & உள்ளாட்சி' },
            { id: 'QUIZ', labelEn: 'Revenue Manual Master Quiz', labelTa: 'வருவாய் கையேடு தேர்வு' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                arcadeAudio.play('buttonPress');
                setActiveTab(tab.id as any);
              }}
              style={{ minHeight: '44px' }}
              className={`px-4 py-2 rounded-xl border-2 border-black text-xs font-black uppercase whitespace-nowrap transition-all shadow-[2px_2px_0px_#000] ${
                activeTab === tab.id
                  ? 'bg-[#06B6D4] text-black translate-x-0.5 translate-y-0.5 shadow-none'
                  : 'bg-[#151C33] text-slate-300 hover:bg-[#1E2749]'
              }`}
            >
              {isTa ? tab.labelTa : tab.labelEn}
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#0E1424]">
          {/* TAB 1: Revenue Hierarchy */}
          {activeTab === 'HIERARCHY' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left Column: Vertical Ladder */}
              <div className="lg:col-span-5 space-y-2">
                <span className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-2">
                  {isTa ? 'வருவாய்த்துறை படிநிலை ஏணி (Level 1 to 8):' : 'Revenue Hierarchy Ladder (Level 1 to 8):'}
                </span>
                {TN_REVENUE_HIERARCHY.map((lvl) => {
                  const isSelected = lvl.levelOrder === selectedLevelOrder;
                  return (
                    <div
                      key={lvl.levelOrder}
                      onClick={() => handleSelectLevel(lvl.levelOrder)}
                      className={`p-3 rounded-xl border-2 border-black cursor-pointer transition-all flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-[#223157] border-[#06B6D4] shadow-[3px_3px_0px_#000] translate-x-1'
                          : 'bg-[#151C33] hover:bg-[#1C2746] shadow-[2px_2px_0px_#000]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-7 h-7 rounded-lg border border-black font-black text-xs flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-[#06B6D4] text-black' : 'bg-[#0B101E] text-slate-400'
                          }`}
                        >
                          L{lvl.levelOrder}
                        </span>
                        <div>
                          <h4 className="text-xs sm:text-sm font-black text-white leading-tight">
                            {isTa ? lvl.cadrePostTa.split('(')[0] : lvl.cadrePostEn.split('/')[0]}
                          </h4>
                          <span className="text-[10px] text-slate-400">
                            {isTa ? lvl.jurisdictionTa : lvl.jurisdictionEn}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border ${
                          lvl.tnpscRecruitmentCadre === 'Direct Group 1'
                            ? 'bg-amber-950 text-amber-300 border-amber-600'
                            : lvl.tnpscRecruitmentCadre === 'Direct Group 2'
                            ? 'bg-cyan-950 text-cyan-300 border-cyan-600'
                            : lvl.tnpscRecruitmentCadre === 'Direct Group 4'
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-600'
                            : 'bg-slate-800 text-slate-300 border-slate-600'
                        }`}
                      >
                        {lvl.tnpscRecruitmentCadre}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Detailed Post Dossier */}
              <div className="lg:col-span-7 space-y-4">
                <div className="bg-[#151C33] p-4 sm:p-5 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-black px-2.5 py-1 bg-[#06B6D4] text-black rounded-lg border border-black">
                      Level {activeLevel.levelOrder} • {activeLevel.titleEn}
                    </span>
                    <span className="text-xs font-bold text-slate-400 bg-[#0B101E] px-3 py-1 rounded-lg border border-black">
                      {isTa ? activeLevel.jurisdictionTa : activeLevel.jurisdictionEn}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-black text-white">
                    {isTa ? activeLevel.cadrePostTa : activeLevel.cadrePostEn}
                  </h3>

                  <div className="p-3 bg-[#0B101E] rounded-xl border border-black text-xs text-cyan-300 font-bold">
                    {isTa ? `TNPSC நியமன முறை: ${activeLevel.tnpscRecruitmentCadre}` : `Recruitment Pathway: ${activeLevel.tnpscRecruitmentCadre}`}
                  </div>
                </div>

                {/* Key Statutory Powers */}
                <div className="bg-[#151C33] p-4 sm:p-5 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-3">
                  <h4 className="text-xs sm:text-sm font-black text-[#06B6D4] uppercase tracking-wider flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    {isTa ? 'சட்டப்பூர்வ அதிகாரங்கள் & முக்கியப் பணிகள்' : 'Statutory Powers & Executive Duties'}
                  </h4>

                  <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                    {(isTa ? activeLevel.keyStatutoryPowersTa : activeLevel.keyStatutoryPowersEn).map((pwr, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-md bg-[#0B101E] border border-black text-[#06B6D4] font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{pwr}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Insider Fact */}
                <div className="bg-amber-950/20 p-4 rounded-2xl border-2 border-amber-600/50 text-xs text-amber-200 space-y-1">
                  <span className="font-bold text-amber-400 uppercase tracking-wider block">
                    {isTa ? 'தேர்வுப் பார்வை & துறை சார்ந்த தகவல் (High Yield):' : 'Exam Perspective & Service Note:'}
                  </span>
                  <p>{isTa ? activeLevel.insiderFactTa : activeLevel.insiderFactEn}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Village Land Records */}
          {activeTab === 'LAND_RECORDS' && (
            <div className="space-y-4">
              <div className="p-4 bg-[#11172A] rounded-2xl border-2 border-black">
                <h3 className="text-sm sm:text-base font-black text-white mb-1">
                  {isTa ? 'கிராம வருவாய்ப் பதிவேடுகள் & நில ஆவணங்கள்' : 'Village Land Records & Statutory Accounts (A-Reg, Patta, Chitta, Adangal, FMB)'}
                </h3>
                <p className="text-xs text-slate-300">
                  {isTa
                    ? 'கிராம நிர்வாக அலுவலரால் (VAO) பராமரிக்கப்படும் 24 கிராமக் கணக்குகளில் மிக முக்கியமான ஆவணங்கள்.'
                    : 'The master land administration documents maintained by the VAO and Taluk Office.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {VILLAGE_LAND_RECORDS.map((rec) => (
                  <div
                    key={rec.id}
                    className="bg-[#151C33] p-4 sm:p-5 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-slate-700/60 pb-2">
                      <span className="text-sm font-black text-[#06B6D4]">
                        {isTa ? rec.nameTa : rec.nameEn}
                      </span>
                      <FileText className="w-4 h-4 text-[#06B6D4]" />
                    </div>

                    <div className="text-xs text-slate-400">
                      <strong className="text-slate-300 block mb-0.5">{isTa ? 'பராமரிக்கும் அதிகாரி:' : 'Authority:'}</strong>
                      {isTa ? rec.issuingOrMaintainingAuthorityTa : rec.issuingOrMaintainingAuthorityEn}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {isTa ? rec.contentAndPurposeTa : rec.contentAndPurposeEn}
                    </p>

                    <div className="p-3 bg-[#0B101E] rounded-xl border border-black text-xs text-amber-300">
                      <span className="font-bold text-amber-400 block mb-0.5">
                        {isTa ? 'தேர்வு முக்கியத்துவம்:' : 'Exam High-Yield Fact:'}
                      </span>
                      {isTa ? rec.highYieldExamFactTa : rec.highYieldExamFactEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Grama Sabha & Local Governance */}
          {activeTab === 'GRAMA_SABHA' && (
            <div className="space-y-5">
              <div className="p-4 bg-[#11172A] rounded-2xl border-2 border-black">
                <h3 className="text-sm sm:text-base font-black text-white mb-1">
                  {isTa ? 'தமிழ்நாட்டில் 6 கட்டாய கிராம சபை கூட்ட நாட்கள்' : 'Tamil Nadu 6 Mandatory Grama Sabha Meeting Dates'}
                </h3>
                <p className="text-xs text-slate-300">
                  {isTa
                    ? 'தமிழ்நாடு ஊராட்சிகள் சட்டம் 1994 மற்றும் 2022-ஆம் ஆண்டு அரசாணைப்படி ஆண்டுதோறும் நடைபெறும் 6 கட்டாய கூட்டங்கள்.'
                    : 'Statutory meetings mandated under TN Panchayats Act 1994 and amended in 2022.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {MANDATORY_GRAMA_SABHA_DATES.map((gs, idx) => (
                  <div
                    key={idx}
                    className="bg-[#151C33] p-4 rounded-2xl border-2 border-black shadow-[3px_3px_0px_#000] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black px-2.5 py-0.5 bg-[#06B6D4] text-black rounded-lg border border-black">
                        {isTa ? gs.dateTa : gs.date}
                      </span>
                      <Calendar className="w-4 h-4 text-[#06B6D4]" />
                    </div>
                    <h4 className="text-sm font-black text-white">
                      {isTa ? gs.occasionTa : gs.occasionEn}
                    </h4>
                  </div>
                ))}
              </div>

              {/* 3-Tier Local Bodies System */}
              <div className="bg-[#151C33] p-4 sm:p-5 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-3">
                <h4 className="text-sm font-black text-[#06B6D4] uppercase tracking-wider">
                  {isTa ? 'உள்ளாட்சி அமைப்புகளின் கட்டமைப்பு (73 & 74-வது திருத்தங்கள்)' : '3-Tier Rural & Urban Local Bodies Architecture'}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 bg-[#0B101E] rounded-xl border border-black space-y-2">
                    <span className="font-black text-emerald-400 block text-xs uppercase">
                      {isTa ? 'ஊரக உள்ளாட்சி (Panchayati Raj - 3 நிலைகள்):' : 'Rural Local Bodies (3 Tiers):'}
                    </span>
                    <ul className="space-y-1.5 text-slate-300">
                      <li>• <strong>District Panchayat (மாவட்ட ஊராட்சி):</strong> District level, Chairperson elected indirectly by ward members.</li>
                      <li>• <strong>Panchayat Union (ஊராட்சி ஒன்றியம்):</strong> Block level, BDO (Block Development Officer - Group 2 cadre) as executive head.</li>
                      <li>• <strong>Village Panchayat (கிராம ஊராட்சி):</strong> Village level, President elected directly by villagers.</li>
                    </ul>
                  </div>

                  <div className="p-3 bg-[#0B101E] rounded-xl border border-black space-y-2">
                    <span className="font-black text-cyan-400 block text-xs uppercase">
                      {isTa ? 'நகர்ப்புற உள்ளாட்சி (Urban Local Bodies):' : 'Urban Local Bodies:'}
                    </span>
                    <ul className="space-y-1.5 text-slate-300">
                      <li>• <strong>Municipal Corporation (மாநகராட்சி - 25 in TN):</strong> Mayor as political head, Commissioner (IAS / Group 1) as executive head.</li>
                      <li>• <strong>Municipality (நகராட்சி - 140+ in TN):</strong> Municipal Commissioner (Group 2 post) as executive head.</li>
                      <li>• <strong>Town Panchayat (பேரூராட்சி - 490+ in TN):</strong> Executive Officer (EO - Group 4 post) as administrative head.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Quiz */}
          {activeTab === 'QUIZ' && (
            <div className="space-y-4">
              <div className="p-4 bg-[#11172A] rounded-2xl border-2 border-black flex items-center justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white">
                    {isTa ? 'கிராம நிர்வாகம் & வருவாய்த்துறை வினாக்கள்' : 'Revenue Administration & Village Manual Drill'}
                  </h3>
                  <p className="text-xs text-slate-300">
                    {isTa ? 'குரூப் 4 VAO மற்றும் அலகு 9 தேர்வுகளில் கேட்கப்படும் முதன்மை வினாக்கள்.' : 'High-yield MCQs for Group 4 VAO and Unit 9 exams.'}
                  </p>
                </div>
                <span className="text-xs font-black text-[#06B6D4] bg-black/40 px-3 py-1 rounded-xl border border-black">
                  +25 XP / Q
                </span>
              </div>

              <div className="space-y-4">
                {ADMIN_MACHINERY_QUIZ.map((q, idx) => {
                  const userAnswer = quizAnswers[q.id];
                  const isAnswered = Boolean(userAnswer);

                  return (
                    <div
                      key={q.id}
                      className="bg-[#151C33] p-4 sm:p-5 rounded-2xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] space-y-3"
                    >
                      <span className="text-xs font-black text-[#06B6D4] uppercase">
                        Question {idx + 1}
                      </span>

                      <p className="text-sm font-black text-white">
                        {isTa ? q.questionTa : q.questionEn}
                      </p>

                      <div className="space-y-2 pt-1">
                        {q.options.map((opt) => {
                          const isSelected = userAnswer === opt.key;
                          const isCorrect = opt.key === q.correctAnswer;
                          let btnStyle = 'bg-[#0B101E] text-slate-200 hover:bg-[#11172A] border-black';

                          if (isAnswered) {
                            if (isCorrect) {
                              btnStyle = 'bg-emerald-600/30 text-emerald-200 border-emerald-500 font-black';
                            } else if (isSelected) {
                              btnStyle = 'bg-rose-600/30 text-rose-200 border-rose-500 font-bold';
                            }
                          }

                          return (
                            <button
                              key={opt.key}
                              onClick={() => handleQuizAnswer(q.id, opt.key, q.correctAnswer)}
                              disabled={isAnswered}
                              style={{ minHeight: '44px' }}
                              className={`w-full text-left p-3 rounded-xl border-2 text-xs sm:text-sm transition-all flex items-center justify-between gap-2 shadow-[2px_2px_0px_#000] cursor-pointer ${btnStyle}`}
                            >
                              <span>
                                <strong className="mr-2 text-slate-400">{opt.key})</strong>
                                {isTa ? opt.textTa : opt.textEn}
                              </span>
                              {isAnswered && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
                              {isAnswered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div className="mt-3 p-3 bg-[#0B101E] rounded-xl border border-black text-xs text-slate-300">
                          <span className="font-bold text-[#06B6D4] block mb-1">
                            {isTa ? 'விளக்கம்:' : 'Explanation:'}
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
      </div>
    </div>
  );
};
