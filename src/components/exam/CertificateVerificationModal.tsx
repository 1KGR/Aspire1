import React, { useState, useId, useEffect } from 'react';
import {
  FileCheck2,
  X,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Building,
  Printer,
  RotateCcw,
  Info,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  CertificateVerificationItem,
  TNPSC_CV_CHECKLIST_DATABASE,
} from '../../data/certificateVerificationData';

export interface CertificateVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const CertificateVerificationModal: React.FC<CertificateVerificationModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, setScreen } = useApp();
  const isTamil = uiLanguage === 'ta';
  const titleId = useId();

  // Checked state for documents
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('aspire1_cv_checklist_v1');
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return {
      'cv-sslc-dob': true,
      'cv-degree-provisional': true,
    };
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [expandedDocId, setExpandedDocId] = useState<string>(
    TNPSC_CV_CHECKLIST_DATABASE[0]?.id || ''
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('aspire1_cv_checklist_v1', JSON.stringify(checkedDocs));
      } catch {}
    }
  }, [checkedDocs]);

  // Handle ESC close
  useEffect(() => {
    if (asPage || !isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [asPage, isOpen, onClose]);

  const toggleCheck = (id: string) => {
    arcadeAudio.play('pop');
    setCheckedDocs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleResetChecklist = () => {
    arcadeAudio.play('click');
    setCheckedDocs({});
  };

  const handlePrint = () => {
    arcadeAudio.play('click');
    window.print();
  };

  const totalDocs = TNPSC_CV_CHECKLIST_DATABASE.length;
  const verifiedCount = Object.values(checkedDocs).filter(Boolean).length;
  const readinessPercent = Math.round((verifiedCount / totalDocs) * 100);

  const filteredDocs = TNPSC_CV_CHECKLIST_DATABASE.filter((doc) => {
    if (selectedCategory === 'ALL') return true;
    return doc.category === selectedCategory;
  });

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
            <div className="w-11 h-11 rounded-xl bg-emerald-400 border-2 border-black flex items-center justify-center text-black font-black shadow-[2px_2px_0px_#000] shrink-0">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-400 text-black px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">
                  ON-SCREEN CV VALIDATOR
                </span>
                <span className="text-[10px] font-black uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">
                  {isTamil ? 'சான்றிதழ் சரிபார்ப்பு' : 'Certificate Verification'}
                </span>
              </div>
              <h1
                id={titleId}
                className="text-base sm:text-xl font-black text-white truncate flex items-center gap-2 mt-0.5"
              >
                {isTamil
                  ? 'TNPSC சான்றிதழ் சரிபார்ப்பு ஆவண வழிகாட்டி'
                  : 'TNPSC Certificate Verification (CV) & Dossier Checklist'}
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

        {/* Readiness Meter Hero Bar */}
        <div className="bg-[#151C33] border-b-2 border-black px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#0B101E] border-2 border-black flex items-center justify-center font-mono font-black text-emerald-400 text-sm shrink-0 shadow-[2px_2px_0px_#000]">
              {readinessPercent}%
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-slate-300">
                {isTamil ? 'சான்றிதழ் தயார்நிலை மதிப்பெண்' : 'CV Clearance Readiness'}
              </div>
              <div className="text-sm font-black text-white mt-0.5">
                {verifiedCount} of {totalDocs} {isTamil ? 'ஆவணங்கள் சரிபார்க்கப்பட்டது' : 'Documents Verified'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              style={{ minHeight: '44px' }}
              className="px-3.5 py-2 bg-[#0B101E] hover:bg-[#1a233d] text-slate-200 font-black text-xs uppercase tracking-wider rounded-xl border-2 border-black transition-all shadow-[2px_2px_0px_#000] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{isTamil ? 'அச்சிடு / PDF' : 'Print Checklist'}</span>
            </button>
            <button
              type="button"
              onClick={handleResetChecklist}
              style={{ minHeight: '44px' }}
              className="px-3.5 py-2 bg-[#0B101E] hover:bg-[#1a233d] text-slate-400 hover:text-white font-black text-xs uppercase tracking-wider rounded-xl border-2 border-black transition-all shadow-[2px_2px_0px_#000] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{isTamil ? 'மீட்டமை' : 'Reset'}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#0B101E] border-b border-black flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { id: 'ALL', en: 'All Mandatory Documents', ta: 'அனைத்து ஆவணங்கள்' },
            { id: 'IDENTITY_AGE', en: '10th / DOB', ta: '10-ஆம் வகுப்பு / பிறந்த தேதி' },
            { id: 'EDUCATIONAL', en: 'Degree / Provisional', ta: 'பட்டப்படிப்பு சான்று' },
            { id: 'RESERVATION_COMMUNITY', en: 'PSTM & Community', ta: 'PSTM & சாதிச் சான்றிதழ்' },
            { id: 'SPECIAL_CATEGORY', en: 'Destitute Widow / PwD', ta: 'சிறப்பு இடஒதுக்கீடு' },
            { id: 'TECHNICAL_SERVICE', en: 'Typewriting / NOC', ta: 'தட்டச்சு & NOC' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                arcadeAudio.play('pop');
                setSelectedCategory(cat.id);
              }}
              style={{ minHeight: '44px' }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border border-black shadow-[1.5px_1.5px_0px_#000] whitespace-nowrap transition-all flex items-center justify-center cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-emerald-400 text-black font-black'
                  : 'bg-[#151C33] text-slate-300 hover:bg-[#1c243f]'
              }`}
            >
              {isTamil ? cat.ta : cat.en}
            </button>
          ))}
        </div>

        {/* Document Cards List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {filteredDocs.map((doc) => {
            const isChecked = Boolean(checkedDocs[doc.id]);
            const isExpanded = expandedDocId === doc.id;

            return (
              <div
                key={doc.id}
                className={`rounded-2xl border-2 border-black transition-all shadow-[4px_4px_0px_#000] overflow-hidden ${
                  isChecked ? 'bg-[#121c2e] border-emerald-500/70' : 'bg-[#151C33]'
                }`}
              >
                {/* Header Row */}
                <div className="p-4 sm:p-5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => toggleCheck(doc.id)}
                      style={{ minWidth: '44px', minHeight: '44px', width: '44px', height: '44px' }}
                      className={`rounded-xl border-2 border-black flex items-center justify-center transition-all shrink-0 cursor-pointer shadow-[2px_2px_0px_#000] ${
                        isChecked
                          ? 'bg-emerald-500 text-black'
                          : 'bg-[#0B101E] text-transparent hover:text-slate-500'
                      }`}
                      aria-label="Toggle Document Verification"
                    >
                      <CheckCircle2 className="w-6 h-6" />
                    </button>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        {doc.officialAnnexureNumber && (
                          <span className="text-[10px] font-black uppercase tracking-wider bg-amber-400 text-black px-2 py-0.5 rounded border border-black">
                            {doc.officialAnnexureNumber}
                          </span>
                        )}
                        <span className="text-[10px] font-mono text-slate-300 bg-[#0B101E] px-2 py-0.5 rounded border border-slate-700">
                          {doc.mandatoryFor}
                        </span>
                      </div>

                      <h3 className="text-base font-black text-white leading-snug">
                        {isTamil ? doc.nameTa : doc.nameEn}
                      </h3>

                      <p className="text-xs text-slate-400 mt-1">
                        <strong>{isTamil ? 'வழங்கும் அதிகாரி:' : 'Issuing Authority:'}</strong>{' '}
                        {isTamil ? doc.issuingAuthorityTa : doc.issuingAuthorityEn}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setExpandedDocId(isExpanded ? '' : doc.id);
                    }}
                    style={{ minWidth: '44px', minHeight: '44px' }}
                    className="p-2 rounded-xl bg-[#0B101E] border border-black text-slate-300 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label="Toggle Details"
                  >
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>

                {/* Expanded Details Panel */}
                {isExpanded && (
                  <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-slate-800 space-y-3.5 bg-[#0B101E]">
                    {/* Golden Rules Checklist */}
                    <div>
                      <div className="text-xs font-black uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" />
                        {isTamil ? 'கட்டாய தகுதி விதிகள் (Golden Rules)' : 'Mandatory Statutory Verification Rules'}
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-200 list-disc list-inside">
                        {(isTamil ? doc.goldenRulesTa : doc.goldenRulesEn).map((rule, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {rule}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Fatal Rejection Traps Warning */}
                    <div className="p-3.5 rounded-xl bg-rose-950/40 border-2 border-rose-500/50 space-y-1.5">
                      <div className="text-xs font-black text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-rose-400" />
                        {isTamil ? 'உடனடி நிராகரிப்பு அபாயம் (Fatal Rejection Traps)' : 'Fatal Disqualification Traps'}
                      </div>
                      <ul className="space-y-1 text-xs text-rose-200/90 list-disc list-inside">
                        {(isTamil ? doc.fatalRejectionTrapsTa : doc.fatalRejectionTrapsEn).map(
                          (trap, idx) => (
                            <li key={idx} className="leading-relaxed">
                              {trap}
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Specimen / Upload Notice */}
                    <div className="text-xs text-slate-400 italic">
                      ℹ️ {isTamil ? doc.specimenNoticeTa : doc.specimenNoticeEn}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Bar */}
        <div className="bg-[#151C33] border-t-[3px] border-black px-4 sm:px-6 py-3 flex items-center justify-between text-xs text-slate-400">
          <span>
            {isTamil
              ? 'TNPSC அறிவிக்கைகளின்படி சான்றிதழ்கள் பதிவேற்றம் செய்யப்பட வேண்டும்'
              : 'Keep scanned color PDFs (200 DPI, < 500 KB) ready for On-Screen Certificate Verification'}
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
            className="px-4 py-2 bg-emerald-400 text-black font-black uppercase tracking-wider rounded-lg border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center cursor-pointer"
          >
            {isTamil ? 'முடிந்தது' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificateVerificationModal;
