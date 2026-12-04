import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, AlertTriangle, BookOpen, CheckCircle, RefreshCw, X, Sparkles, HelpCircle, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export interface ScannedQuestionResult {
  questionTextEn: string;
  questionTextTa: string;
  options: Array<{ key: 'A' | 'B' | 'C' | 'D'; textEn: string; textTa: string }>;
  detectedCorrectOption: 'A' | 'B' | 'C' | 'D';
  detectedStudentOption?: 'A' | 'B' | 'C' | 'D';
  examinerTrapType: string;
  examinerTrapExplanationEn: string;
  examinerTrapExplanationTa: string;
  canonicalConceptId: string;
  canonicalConceptTitle: string;
  samacheerSourceCitation: string;
  recommendedFixEn: string;
  recommendedFixTa: string;
  suggestedTag: string;
  realGemini?: boolean;
}

interface OfflineQuestionScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMistakeAdded?: (mistakeId: string) => void;
}

export const OfflineQuestionScannerModal: React.FC<OfflineQuestionScannerModalProps> = ({
  isOpen,
  onClose,
  onMistakeAdded,
}) => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [userNotes, setUserNotes] = useState<string>('');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanStep, setScanStep] = useState<number>(0);
  const [diagnosis, setDiagnosis] = useState<ScannedQuestionResult | null>(null);
  const [savedMistakeId, setSavedMistakeId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg(isTamil ? 'படக் கோப்பை மட்டுமே பதிவேற்றவும்' : 'Please upload an image file (PNG/JPG)');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      setDiagnosis(null);
      setSavedMistakeId(null);
      setErrorMsg(null);
    };
    reader.readAsDataURL(file);
  };

  const handleUseSampleQuestion = () => {
    // High-frequency authentic mock question snippet
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = 400;
    sampleCanvas.height = 200;
    const ctx = sampleCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 400, 200);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('Q.24 Which of the following is NOT correct?', 20, 40);
      ctx.font = '12px sans-serif';
      ctx.fillText('(A) SC Writ Jurisdiction under Art 32', 20, 75);
      ctx.fillText('(B) HC Writ Jurisdiction under Art 226', 20, 105);
      ctx.fillText('(C) SC Writ scope is wider than HC', 20, 135);
      ctx.fillText('(D) Direct High Court appeal permissible', 20, 165);
      setImagePreview(sampleCanvas.toDataURL('image/jpeg'));
      setDiagnosis(null);
      setSavedMistakeId(null);
      setErrorMsg(null);
    }
  };

  const handleExecuteScan = async () => {
    if (!imagePreview) {
      setErrorMsg(isTamil ? 'தயவுசெய்து ஒரு வினாத்தாளைப் பதிவேற்றவும்' : 'Please select or capture a test question image first');
      return;
    }

    setIsScanning(true);
    setErrorMsg(null);
    setScanStep(1);

    const stepInterval = setInterval(() => {
      setScanStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 600);

    try {
      const res = await fetch('/api/study/scan-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imagePreview,
          mimeType: 'image/jpeg',
          examContext: 'TNPSC Group II & IV Prelims',
          userNotes: userNotes.trim(),
          saveToMistakes: true,
          language: uiLanguage,
        }),
      });

      clearInterval(stepInterval);

      if (!res.ok) {
        throw new Error(`Server returned HTTP ${res.status}`);
      }

      const data = await res.json();
      if (data.diagnosis) {
        setDiagnosis(data.diagnosis);
        if (data.savedMistakeId) {
          setSavedMistakeId(data.savedMistakeId);
          onMistakeAdded?.(data.savedMistakeId);
        }
      } else {
        throw new Error('Invalid diagnostic output');
      }
    } catch (err: any) {
      clearInterval(stepInterval);
      console.warn('[ScannerModal] Scan error:', err);
      setErrorMsg(isTamil ? 'ஸ்கேன் செய்வதில் சிக்கல் ஏற்பட்டது. மீண்டும் முயலவும்.' : 'Could not scan question. Please try again.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleReset = () => {
    setImagePreview(null);
    setDiagnosis(null);
    setSavedMistakeId(null);
    setUserNotes('');
    setErrorMsg(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scanner-modal-title"
    >
      <div className="w-full max-w-2xl bg-[#0c0f17] border-2 border-black rounded-2xl shadow-[6px_6px_0px_#000] overflow-hidden flex flex-col max-h-[92vh] text-gray-100">
        {/* Header */}
        <div className="p-4 border-b-2 border-black bg-[#161b26] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFC759]/20 border-2 border-[#FFC759] flex items-center justify-center text-[#FFC759] shadow-inner">
              <Camera size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-[#FFC759] text-black">
                  STAGE 10 • GEMINI VISION OCR
                </span>
              </div>
              <h2 id="scanner-modal-title" className="text-base sm:text-lg font-headline font-black text-white">
                {isTamil ? 'அகாடமி வினாத்தாள் ஸ்கேனர் & பொறி பகுப்பாய்வு' : 'Academy Paper Scanner & Trap Diagnosis'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="codedex-btn codedex-btn-dark p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] text-gray-300 hover:text-white transition-colors"
            aria-label="Close Scanner"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {errorMsg && (
            <div className="p-3 bg-red-500/10 border-2 border-red-500/40 rounded-xl text-xs text-red-300 flex items-center gap-2">
              <AlertTriangle size={16} className="text-red-400 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {!diagnosis ? (
            <>
              {/* Image Input Area */}
              {!imagePreview ? (
                <div className="space-y-3">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-[#FFC759]/40 hover:border-[#FFC759] rounded-2xl p-8 sm:p-10 text-center cursor-pointer bg-[#121622] hover:bg-[#161c2c] transition-all group"
                  >
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FFC759]/10 border-2 border-[#FFC759]/30 flex items-center justify-center text-[#FFC759] group-hover:scale-110 transition-transform mb-3">
                      <Upload size={24} />
                    </div>
                    <h3 className="font-headline font-black text-sm text-white mb-1">
                      {isTamil ? 'வினாத்தாள் படத்தை பதிவேற்றவும் / கேமராவைப் பயன்படுத்தவும்' : 'Upload or Snap Test Question'}
                    </h3>
                    <p className="text-xs text-gray-400 max-w-md mx-auto">
                      {isTamil
                        ? 'அகாடமி மாதிரித் தேர்வுத் தாள் அல்லது பாடநூல் வினாவை புகைப்படம் எடுத்து பதிவேற்றவும் (PNG, JPG).'
                        : 'Capture printed questions from Shankar, Suresh, Vetri mock test papers or offline book snippets.'}
                    </p>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                    onChange={handleFileSelect}
                  />

                  {/* Sample Trigger for quick testing */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-gray-400 font-mono">
                      {isTamil ? 'சோதனை செய்ய வினா மாதிரி:' : 'Or test with an authentic sample:'}
                    </span>
                    <button
                      type="button"
                      onClick={handleUseSampleQuestion}
                      className="codedex-btn codedex-btn-dark px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_#000] text-xs text-[#FFC759] font-mono font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Sparkles size={13} />
                      <span>{isTamil ? 'மாதிரி வினாவை ஏற்று' : 'Load Sample Polity Trap Question'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Image Preview & Scan Action */
                <div className="space-y-4">
                  <div className="relative rounded-xl border-2 border-black overflow-hidden bg-black/50 max-h-56 flex items-center justify-center">
                    <img src={imagePreview} alt="Scanned Question" className="object-contain max-h-56 w-auto" />
                    <button
                      onClick={handleReset}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/75 text-white hover:bg-red-500 transition-colors text-xs flex items-center gap-1"
                    >
                      <X size={14} />
                      <span>{isTamil ? 'மாற்று' : 'Change'}</span>
                    </button>
                  </div>

                  {/* Optional candidate doubt note */}
                  <div>
                    <label className="block text-xs font-headline font-bold text-gray-300 mb-1.5">
                      {isTamil ? 'உங்கள் குறிப்பு அல்லது குழப்பம் (விரும்பினால்):' : 'Candidate note / where you got confused (optional):'}
                    </label>
                    <input
                      type="text"
                      value={userNotes}
                      onChange={(e) => setUserNotes(e.target.value)}
                      placeholder={isTamil ? 'எ.கா: நான் C என நினைத்தேன், ஆனால் பதில் A என்று அகாடமி கூறுகிறது' : 'e.g. I picked C because I missed the NOT word'}
                      className="w-full px-3 py-2 rounded-xl bg-[#121622] border-2 border-black text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#FFC759]"
                    />
                  </div>

                  {/* Execute Button */}
                  <button
                    onClick={handleExecuteScan}
                    disabled={isScanning}
                    className="w-full py-3 rounded-xl bg-[#FFC759] hover:bg-[#ffd580] text-black font-headline font-black text-sm border-2 border-black shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    {isScanning ? (
                      <>
                        <RefreshCw size={16} className="animate-spin" />
                        <span>
                          {scanStep === 1
                            ? isTamil ? 'எழுத்துக்களைப் படிக்கிறது (Vision OCR)...' : '1/3 Reading Physical Text (Gemini OCR)...'
                            : scanStep === 2
                            ? isTamil ? 'சமச்சீர் பாடத்திட்டத்துடன் இணைக்கிறது...' : '2/3 Aligning with Samacheer Kalvi...'
                            : isTamil ? 'தேர்வாணைய பொறியை வெளிப்படுத்துகிறது...' : '3/3 Diagnosing Examiner Trap...'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={16} />
                        <span>{isTamil ? 'வினாவை பகுப்பாய்வு செய்து பொறியைக் கண்டறி' : 'Diagnose Examiner Trap & Auto-Save'}</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Diagnostic Output View */
            <div className="space-y-4 animate-fadeIn">
              {/* Success Badge */}
              <div className="p-3 bg-[#3BCA6D]/15 border-2 border-[#3BCA6D]/40 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-[#3BCA6D] font-headline font-bold">
                  <CheckCircle size={16} />
                  <span>
                    {isTamil
                      ? 'வினா வெற்றிகரமாகப் பகுப்பாய்வு செய்யப்பட்டு தவறு நோட்புக்கில் பதிவு செய்யப்பட்டது!'
                      : 'Question diagnosed & logged into personal Mistake Notebook!'}
                  </span>
                </div>
                {savedMistakeId && (
                  <span className="font-mono text-[10px] text-gray-400">ID: {savedMistakeId.substring(0, 12)}...</span>
                )}
              </div>

              {/* Extracted Question Box */}
              <div className="p-4 rounded-xl bg-[#121622] border-2 border-black space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-white/10 text-gray-300">
                    {diagnosis.canonicalConceptTitle}
                  </span>
                  <span className="text-[10px] font-mono text-[#FFC759]">
                    {diagnosis.realGemini ? 'Gemini 2.5 Flash Verified' : 'Canonical Knowledge Grounded'}
                  </span>
                </div>
                <p className="text-sm font-semibold text-white leading-relaxed">
                  {isTamil ? diagnosis.questionTextTa : diagnosis.questionTextEn}
                </p>

                {/* Options List */}
                <div className="grid grid-cols-1 gap-1.5 pt-2">
                  {diagnosis.options.map((opt) => {
                    const isCorrect = opt.key === diagnosis.detectedCorrectOption;
                    const isStudent = opt.key === diagnosis.detectedStudentOption;
                    return (
                      <div
                        key={opt.key}
                        className={`p-2.5 rounded-lg border text-xs flex items-start gap-2.5 ${
                          isCorrect
                            ? 'bg-[#3BCA6D]/15 border-[#3BCA6D]/50 text-white'
                            : isStudent
                            ? 'bg-red-500/15 border-red-500/50 text-gray-200'
                            : 'bg-black/20 border-white/5 text-gray-300'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded flex items-center justify-center font-mono font-black text-[11px] ${
                          isCorrect ? 'bg-[#3BCA6D] text-black' : isStudent ? 'bg-red-500 text-white' : 'bg-white/10 text-gray-400'
                        }`}>
                          {opt.key}
                        </span>
                        <span className="flex-1">
                          {isTamil ? opt.textTa : opt.textEn}
                        </span>
                        {isCorrect && (
                          <span className="text-[10px] font-bold text-[#3BCA6D] font-mono">
                            {isTamil ? 'சரியான விடை' : 'CORRECT KEY'}
                          </span>
                        )}
                        {isStudent && !isCorrect && (
                          <span className="text-[10px] font-bold text-red-400 font-mono">
                            {isTamil ? 'மாணவர் குறித்தது' : 'TRAP PICKED'}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Examiner Trap Deep Dive */}
              <div className="p-4 rounded-xl bg-[#2a1b14] border-2 border-[#f97316]/50 space-y-2">
                <div className="flex items-center gap-2 text-[#f97316] font-headline font-black text-xs uppercase tracking-wider">
                  <AlertTriangle size={15} />
                  <span>{isTamil ? 'தேர்வாணைய வினாப் பொறி (Examiner Trap)' : 'Examiner Trap Unmasked'}</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#f97316]/20 text-[10px] font-mono">
                    {diagnosis.examinerTrapType}
                  </span>
                </div>
                <p className="text-xs text-gray-200 leading-relaxed">
                  {isTamil ? diagnosis.examinerTrapExplanationTa : diagnosis.examinerTrapExplanationEn}
                </p>
              </div>

              {/* Samacheer Textbook Source Reference */}
              <div className="p-3.5 rounded-xl bg-[#161c28] border-2 border-black flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#FFC759]/15 text-[#FFC759] mt-0.5">
                  <BookOpen size={16} />
                </div>
                <div className="space-y-0.5 flex-1">
                  <span className="text-[10px] uppercase font-mono font-bold text-gray-400">
                    {isTamil ? 'சமச்சீர் கல்வி பாடப்புத்தக ஆதாரம்' : 'Official Samacheer Kalvi Source Reference'}
                  </span>
                  <p className="text-xs font-semibold text-white">
                    {diagnosis.samacheerSourceCitation}
                  </p>
                </div>
              </div>

              {/* Memory Fix Rule */}
              <div className="p-3.5 rounded-xl bg-[#13221b] border-2 border-[#3BCA6D]/40 space-y-1">
                <span className="text-[10px] uppercase font-mono font-bold text-[#3BCA6D]">
                  {isTamil ? 'மீண்டும் தவறாமல் இருக்க நினைவுக் குறிப்பு' : 'Mental Rule for Future Tests'}
                </span>
                <p className="text-xs text-gray-100 font-medium">
                  {isTamil ? diagnosis.recommendedFixTa : diagnosis.recommendedFixEn}
                </p>
              </div>

              {/* Actions Footer */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={handleReset}
                  className="codedex-btn codedex-btn-dark px-4 py-2 rounded-xl text-xs font-headline font-bold text-gray-200 border-2 border-black shadow-[2px_2px_0px_#000] transition-colors"
                >
                  {isTamil ? 'மற்றொரு வினாவை ஸ்கேன் செய்' : 'Scan Another Question'}
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl bg-[#FFC759] hover:bg-[#ffd580] text-black font-headline font-black text-xs border-2 border-black shadow-[3px_3px_0px_#000] transition-all"
                >
                  {isTamil ? 'முடிந்தது' : 'Done & Continue'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
