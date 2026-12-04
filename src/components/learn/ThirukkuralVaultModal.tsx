import React, { useState, useEffect, useRef, useId } from 'react';
import { X } from 'lucide-react';
import { TNPSC_THIRUKKURAL_VAULT, KuralItem } from '../../data/thirukkuralData';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { bilingualAudioEngine } from '../../services/bilingualAudioEngine';

export interface ThirukkuralVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStateMerit?: () => void;
  asPage?: boolean;
}

export const ThirukkuralVaultModal: React.FC<ThirukkuralVaultModalProps> = ({
  isOpen,
  onClose,
  onOpenStateMerit,
  asPage = false,
}) => {
  const { learningLanguage, addXp } = useApp();
  const isTa = learningLanguage === 'ta';
  const titleId = useId();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPal, setSelectedPal] = useState<string>('ALL');
  const [selectedTheme, setSelectedTheme] = useState<string>('ALL');
  const [selectedKuralId, setSelectedKuralId] = useState<number>(1);
  const [commentaryTab, setCommentaryTab] = useState<'muva' | 'kalaignar' | 'pappaiah' | 'pope' | 'exam' | 'quiz'>('muva');

  // Audio Playback & Rhythmic Cir Highlight State
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeCirIndex, setActiveCirIndex] = useState<{ line: 1 | 2; index: number } | null>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(0.95);
  const [isLooping, setIsLooping] = useState<boolean>(false);
  const [speechNotice, setSpeechNotice] = useState<string>('');

  // Quiz interactive state
  const [quizSelectedOption, setQuizSelectedOption] = useState<string | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const cirTimerRef = useRef<any>(null);

  const filteredKurals = TNPSC_THIRUKKURAL_VAULT.filter((k) => {
    if (selectedPal !== 'ALL' && k.palTa !== selectedPal) return false;
    if (selectedTheme !== 'ALL' && k.themeCategoryTa !== selectedTheme) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchText = k.fullTextTa.toLowerCase().includes(q);
      const matchNum = k.kuralNumber.toString().includes(q);
      const matchAthikaram = k.athikaramTa.toLowerCase().includes(q) || k.athikaramEn.toLowerCase().includes(q);
      const matchTrans = k.transliterationEn.toLowerCase().includes(q);
      if (!matchText && !matchNum && !matchAthikaram && !matchTrans) return false;
    }
    return true;
  });

  const activeKural = TNPSC_THIRUKKURAL_VAULT.find((k) => k.id === selectedKuralId) || TNPSC_THIRUKKURAL_VAULT[0];

  // Stop audio on close or unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  useEffect(() => {
    // Reset audio and quiz states on switching active kural
    stopAudio();
    setQuizSelectedOption(null);
    setQuizSubmitted(false);
  }, [selectedKuralId]);

  const stopAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (cirTimerRef.current) {
      clearInterval(cirTimerRef.current);
      cirTimerRef.current = null;
    }
    setIsPlaying(false);
    setActiveCirIndex(null);
    bilingualAudioEngine.stop();
  };

  /**
   * Recite couplet + commentary using BilingualAudioEngine
   */
  const handleReciteWithMeaning = async () => {
    if (isPlaying) {
      stopAudio();
      return;
    }
    stopAudio();
    arcadeAudio.play('click');
    setIsPlaying(true);

    const meaning = isTa
      ? commentaryTab === 'kalaignar'
        ? activeKural.meaningKalaignar
        : commentaryTab === 'pappaiah'
        ? activeKural.meaningPappaiah
        : activeKural.meaningMuVa
      : activeKural.translationPope;

    await bilingualAudioEngine.reciteKural(
      activeKural.line1Cirs.join(' '),
      activeKural.line2Cirs.join(' '),
      meaning,
      isTa ? 'ta' : 'en',
      () => setIsPlaying(false)
    );
  };

  /**
   * Play Tamil Voice Recitation with Rhythmic Cir Highlighting
   */
  const handlePlayVoice = () => {
    if (isPlaying) {
      stopAudio();
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNotice(isTa ? 'இந்த உலாவியில் குரல் வாசிப்பு ஆதரிக்கப்படவில்லை.' : 'Speech synthesis is not supported on this browser.');
      return;
    }
    setSpeechNotice('');

    arcadeAudio.play('click');
    window.speechSynthesis.cancel();

    const textToRead = `${activeKural.fullTextTa}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'ta-IN';
    utterance.rate = playbackSpeed;
    utterance.pitch = 1.0;

    // Select Tamil voice if available
    const voices = window.speechSynthesis.getVoices();
    const tamilVoice = voices.find((v) => v.lang.startsWith('ta'));
    if (tamilVoice) {
      utterance.voice = tamilVoice;
    }

    // Simulate metrical rhythmic cir pacing
    const totalCirs = 7;
    const cirIntervalMs = Math.round((550 / playbackSpeed));
    let step = 0;

    setIsPlaying(true);
    setActiveCirIndex({ line: 1, index: 0 });

    cirTimerRef.current = setInterval(() => {
      step++;
      if (step < 4) {
        setActiveCirIndex({ line: 1, index: step });
      } else if (step < totalCirs) {
        setActiveCirIndex({ line: 2, index: step - 4 });
      } else {
        clearInterval(cirTimerRef.current);
        cirTimerRef.current = null;
      }
    }, cirIntervalMs);

    utterance.onend = () => {
      clearInterval(cirTimerRef.current);
      cirTimerRef.current = null;
      setActiveCirIndex(null);

      if (isLooping) {
        setTimeout(() => {
          handlePlayVoice();
        }, 800);
      } else {
        setIsPlaying(false);
      }
    };

    utterance.onerror = (e) => {
      if (e.error !== 'canceled' && e.error !== 'interrupted') {
        console.warn('Speech error:', e);
      }
      stopAudio();
    };

    speechUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const handleQuizAnswer = (option: string) => {
    if (quizSubmitted) return;
    setQuizSelectedOption(option);
    setQuizSubmitted(true);

    if (option === activeKural.quiz.correctAnswer) {
      arcadeAudio.play('correct');
      addXp(15);
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  if (!isOpen && !asPage) return null;

  return (
    <div
      style={asPage ? {
        width: '100%',
        maxWidth: '1360px',
        margin: '0 auto',
        padding: '20px 16px 120px 16px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      } : {
        position: 'fixed',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 99999,
        backgroundColor: 'rgba(3, 7, 18, 0.92)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
      aria-labelledby={titleId}
    >
      <div
        className={asPage ? '' : 'animate-in fade-in zoom-in-95 duration-150'}
        style={{
          width: '100%',
          maxWidth: asPage ? '100%' : '1240px',
          maxHeight: asPage ? 'none' : '94vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          backgroundColor: asPage ? 'transparent' : 'var(--bg-surface)',
          border: asPage ? 'none' : '2.5px solid #000000',
          borderRadius: asPage ? '0px' : '20px',
          boxShadow: asPage ? 'none' : '8px 8px 0px #000000',
          display: 'flex',
          flexDirection: 'column',
          overflow: asPage ? 'visible' : 'hidden',
          color: 'var(--text-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div
          style={{
            padding: '14px 22px',
            background: 'var(--bg-elevated)',
            borderBottom: '2.5px solid #000000',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {/* Decorative Tamil Kural Emblem (Flat editorial badge, non-interactive) */}
            <div
              className="font-headline"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: 'var(--codedex-gold, #F5B731)',
                border: '1.5px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#111114',
                fontSize: '21px',
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              கு
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="codedex-pill codedex-pill-gold text-[10px] px-2.5 py-0.5 font-mono font-bold">
                  TNPSC UNIT 8 FLAGSHIP
                </span>
                <span className="codedex-pill codedex-pill-dark text-[10px] px-2 py-0.5 text-slate-300 font-mono">
                  {isTa ? '10–12 கட்டாய வினாக்கள் உறுதி' : 'Guaranteed 10-12 Questions in Prelims & Mains'}
                </span>
              </div>
              <h2
                id={titleId}
                className="font-headline"
                style={{
                  fontSize: '17px',
                  fontWeight: 900,
                  color: 'var(--text-primary)',
                  margin: '4px 0 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  letterSpacing: '0.02em',
                  lineHeight: 1.3,
                }}
              >
                {isTa ? 'திருக்குறள் ஒலிநயப் பெட்டகம் & தேர்வு அறிவுக்களஞ்சியம்' : 'Thirukkural Rhythmic Voice Vault & Exam Intelligence'}
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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
                }}
              >
                <span>←</span>
                <span>{isTa ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
              </button>
            )}
            {!asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-dark"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  color: '#CBD5E1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
                aria-label="Close modal"
              >
                <svg style={{ width: '18px', height: '18px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Filters & Search Toolbar: Tactile Strip */}
        <div
          style={{
            padding: '12px 22px',
            backgroundColor: 'var(--bg-secondary)',
            borderBottom: '2.5px solid #000000',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
            {/* Pal Filter Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {['ALL', 'அறத்துப்பால்', 'பொருட்பால்'].map((pal) => (
                <button
                  key={pal}
                  onClick={() => {
                    arcadeAudio.play('click');
                    setSelectedPal(pal);
                  }}
                  className={`px-3.5 py-1.5 text-[11px] rounded-lg font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedPal === pal
                      ? 'codedex-btn codedex-btn-gold text-slate-950 font-black'
                      : 'codedex-btn codedex-btn-dark text-slate-300'
                  }`}
                  style={{
                    border: '2px solid #000000',
                    boxShadow: selectedPal === pal ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                  }}
                >
                  {pal === 'ALL' ? (isTa ? 'அனைத்து பால்கள்' : 'All Sections') : pal}
                </button>
              ))}
            </div>

            {/* Theme Filter Dropdown */}
            <select
              value={selectedTheme}
              onChange={(e) => {
                arcadeAudio.play('click');
                setSelectedTheme(e.target.value);
              }}
              className="codedex-card"
              style={{
                backgroundColor: '#141B2D',
                border: '2px solid #000000',
                boxShadow: '2.5px 2.5px 0px #000000',
                borderRadius: '8px',
                padding: '6px 12px',
                fontSize: '11px',
                color: '#FFC759',
                fontWeight: 900,
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="ALL">{isTa ? 'அனைத்து தலைப்புகள்' : 'All TNPSC Themes'}</option>
              <option value="மதச்சார்பற்ற இலக்கியம்">{isTa ? 'மதச்சார்பற்ற இலக்கியம்' : 'Secular Literature'}</option>
              <option value="அரசியல் & நிர்வாகம்">{isTa ? 'அரசியல் & அரசு நிர்வாகம்' : 'Statecraft & Administration'}</option>
              <option value="அறநெறி & கடமை">{isTa ? 'அறநெறி & கடமை' : 'Ethics & Duty'}</option>
              <option value="நட்பு & சமூகம்">{isTa ? 'நட்பு & சமூகம்' : 'Friendship & Society'}</option>
              <option value="பொருளாதார சிந்தனை">{isTa ? 'பொருளாதார சிந்தனை' : 'Economic Philosophy'}</option>
            </select>
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative', width: '280px' }}>
            <input
              type="text"
              placeholder={isTa ? 'குறள் எண், சொல், அதிகாரம் தேடுக...' : 'Search Kural, Athikaram, or word...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="codedex-card"
              style={{
                width: '100%',
                backgroundColor: '#141B2D',
                border: '2px solid #000000',
                boxShadow: '2.5px 2.5px 0px #000000',
                borderRadius: '8px',
                padding: '7px 12px 7px 34px',
                fontSize: '11px',
                color: '#F8FAFC',
                outline: 'none',
              }}
            />
            <svg
              style={{ width: '15px', height: '15px', color: '#94A3B8', position: 'absolute', left: '10px', top: '9px' }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Modal Main Content (2-Column Grid: Left Sidebar Kurals List + Right Active Kural View) */}
        <div
          style={{
            flex: 1,
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: 'minmax(300px, 360px) 1fr',
          }}
        >
          {/* Column 1: Kurals Selector List */}
          <div
            style={{
              borderRight: '3px solid #000000',
              overflowY: 'auto',
              backgroundColor: '#0B0F1C',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <span
              className="codedex-pill codedex-pill-dark text-[10px] font-mono font-bold uppercase tracking-wider block"
              style={{ padding: '4px 8px', marginBottom: '2px', border: '1.5px solid #000000', boxShadow: '1.5px 1.5px 0px #000000' }}
            >
              {isTa ? `பாடத்திட்ட குறள்கள் (${filteredKurals.length})` : `Syllabus Kurals (${filteredKurals.length})`}
            </span>
            {filteredKurals.map((k) => {
              const isSelected = k.id === activeKural.id;
              return (
                <div
                  key={k.id}
                  onClick={() => {
                    arcadeAudio.play('click');
                    setSelectedKuralId(k.id);
                  }}
                  className="codedex-card p-3.5 cursor-pointer transition-all"
                  style={{
                    borderRadius: '12px',
                    border: isSelected ? '2.5px solid #FFC759' : '2px solid #000000',
                    backgroundColor: isSelected ? '#1C2640' : '#141B2D',
                    boxShadow: isSelected ? '4px 4px 0px #000000' : '2.5px 2.5px 0px #000000',
                    transform: isSelected ? 'translate(-1px, -1px)' : 'none',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span className="codedex-pill codedex-pill-gold font-mono text-[11px] font-bold px-2 py-0.5">
                      குறள் #{k.kuralNumber}
                    </span>
                    <span className="codedex-pill codedex-pill-dark text-[10px] px-2 py-0.5 text-slate-300">
                      {k.athikaramTa}
                    </span>
                  </div>
                  <p
                    className="font-headline"
                    style={{
                      fontSize: '13px',
                      color: '#F8FAFC',
                      fontWeight: 700,
                      margin: '6px 0 4px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {k.line1Cirs.join(' ')}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '10px',
                      color: '#94A3B8',
                      marginTop: '6px',
                    }}
                  >
                    <span className="font-mono text-slate-400">{k.themeCategoryTa}</span>
                    <span className="codedex-pill codedex-pill-green text-[9px] font-mono font-bold px-1.5 py-0.2">
                      {k.pyqAppearances[0]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Column 2: Active Kural Deep Study Panel */}
          <div
            style={{
              overflowY: 'auto',
              padding: '22px 26px',
              backgroundColor: 'var(--bg-surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
            }}
          >
            {/* Header: Athikaram & Pal Tagging */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="codedex-pill codedex-pill-gold text-[11px] font-bold px-2.5 py-0.5 font-mono">
                  {activeKural.palTa} ({activeKural.palEn})
                </span>
                <span className="codedex-pill codedex-pill-dark text-[11px] font-bold px-2.5 py-0.5 text-slate-200">
                  {activeKural.athikaramNumber}. {activeKural.athikaramTa} ({activeKural.athikaramEn})
                </span>
              </div>
              <span className="codedex-pill codedex-pill-cyan text-[10px] font-mono px-2 py-0.5">
                {isTa ? 'கேட்கப்பட்ட தேர்வுகள்:' : 'Tested in:'} {activeKural.pyqAppearances.join(', ')}
              </span>
            </div>

            {/* The Classical Couplet Card with Cir-by-Cir Highlight */}
            <div
              className="p-5 sm:p-6 relative"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '2px solid #000000',
                borderRadius: '16px',
                boxShadow: '4px 4px 0px #000000',
              }}
            >
              {/* Palm leaf background watermark */}
              <div
                className="font-headline"
                style={{
                  position: 'absolute',
                  right: '18px',
                  top: '12px',
                  fontSize: '76px',
                  color: 'rgba(255, 199, 89, 0.08)',
                  userSelect: 'none',
                  pointerEvents: 'none',
                  fontWeight: 900,
                }}
              >
                {activeKural.kuralNumber}
              </div>

              {/* Line 1 (4 Cirs) */}
              <div
                className="font-headline"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '18px',
                  fontWeight: 900,
                  letterSpacing: '0.02em',
                  marginBottom: '10px',
                }}
              >
                {activeKural.line1Cirs.map((cir, i) => {
                  const isCurrent = activeCirIndex?.line === 1 && activeCirIndex?.index === i;
                  return (
                    <span
                      key={i}
                      className="transition-all"
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        backgroundColor: isCurrent ? '#FFC759' : '#0B0F1C',
                        color: isCurrent ? '#000000' : '#FFEDB3',
                        border: isCurrent ? '2px solid #000000' : '1.5px solid #000000',
                        boxShadow: isCurrent ? '2px 2px 0px #000000' : '1px 1px 0px #000000',
                        fontWeight: 900,
                      }}
                    >
                      {cir}
                    </span>
                  );
                })}
              </div>

              {/* Line 2 (3 Cirs) */}
              <div
                className="font-headline"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '18px',
                  fontWeight: 900,
                  letterSpacing: '0.02em',
                }}
              >
                {activeKural.line2Cirs.map((cir, i) => {
                  const isCurrent = activeCirIndex?.line === 2 && activeCirIndex?.index === i;
                  return (
                    <span
                      key={i}
                      className="transition-all"
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        backgroundColor: isCurrent ? '#FFC759' : '#0B0F1C',
                        color: isCurrent ? '#000000' : '#FFEDB3',
                        border: isCurrent ? '2px solid #000000' : '1.5px solid #000000',
                        boxShadow: isCurrent ? '2px 2px 0px #000000' : '1px 1px 0px #000000',
                        fontWeight: 900,
                      }}
                    >
                      {cir}
                    </span>
                  );
                })}
              </div>

              {/* Transliteration */}
              <p
                style={{
                  margin: '14px 0 0',
                  fontSize: '12px',
                  color: '#94A3B8',
                  fontFamily: 'monospace',
                  fontStyle: 'italic',
                }}
              >
                "{activeKural.transliterationEn}"
              </p>

              {/* Audio Controls Bar: Codedex Tactile Buttons */}
              <div
                style={{
                  marginTop: '18px',
                  paddingTop: '16px',
                  borderTop: '2px solid #000000',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                  <button
                    onClick={handlePlayVoice}
                    className={`codedex-btn text-xs px-4 py-2 font-bold flex items-center gap-2 cursor-pointer ${
                      isPlaying ? 'codedex-btn-red text-white' : 'codedex-btn-gold text-slate-950 font-black'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <svg style={{ width: '14px', height: '14px' }} fill="currentColor" viewBox="0 0 24 24">
                          <rect x="6" y="4" width="4" height="16" />
                          <rect x="14" y="4" width="4" height="16" />
                        </svg>
                        <span>{isTa ? 'ஒலிநிறுத்து' : 'Pause Voice'}</span>
                      </>
                    ) : (
                      <>
                        <svg style={{ width: '14px', height: '14px' }} fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        <span>{isTa ? 'ஒலிநயப் பயிற்சி (Listen Rhythm)' : 'Recite Couplet'}</span>
                      </>
                    )}
                  </button>

                  {/* Speed Selector */}
                  <div
                    className="codedex-card"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      backgroundColor: '#0B0F1C',
                      padding: '2px',
                      borderRadius: '6px',
                      border: '1.5px solid #000000',
                      boxShadow: '2px 2px 0px #000000',
                      fontSize: '11px',
                    }}
                  >
                    {[0.75, 0.95, 1.25].map((spd) => (
                      <button
                        key={spd}
                        onClick={() => {
                          arcadeAudio.play('click');
                          setPlaybackSpeed(spd);
                          if (isPlaying) {
                            stopAudio();
                          }
                        }}
                        style={{
                          padding: '3px 7px',
                          borderRadius: '4px',
                          fontFamily: 'monospace',
                          border: 'none',
                          cursor: 'pointer',
                          backgroundColor: playbackSpeed === spd ? '#FFC759' : 'transparent',
                          color: playbackSpeed === spd ? '#000000' : '#94A3B8',
                          fontWeight: playbackSpeed === spd ? 900 : 500,
                        }}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>

                  {/* Loop Toggle */}
                  <button
                    onClick={() => {
                      arcadeAudio.play('click');
                      setIsLooping(!isLooping);
                    }}
                    className={`codedex-btn text-[11px] px-3 py-1.5 flex items-center gap-1.5 cursor-pointer ${
                      isLooping ? 'codedex-btn-gold text-slate-950 font-black' : 'codedex-btn-dark text-slate-300'
                    }`}
                    style={{
                      border: '1.5px solid #000000',
                      boxShadow: isLooping ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                    }}
                    title="Continuous repetition for memorization"
                  >
                    <span>🔁</span>
                    <span>{isTa ? 'தொடர் உச்சரிப்பு' : 'Auto Repeat'}</span>
                  </button>

                  {/* Recite with Meaning */}
                  <button
                    onClick={handleReciteWithMeaning}
                    className="codedex-btn codedex-btn-cyan text-[11px] px-3.5 py-1.5 text-slate-950 font-bold flex items-center gap-1.5 cursor-pointer"
                    title="Recite couplet followed by scholarly commentary"
                  >
                    <span>📜</span>
                    <span>{isTa ? 'குரல் + உரை ஓதுதல்' : 'Recite + Meaning'}</span>
                  </button>
                </div>

                <div
                  className="codedex-pill codedex-pill-dark text-[11px] px-2.5 py-1 font-mono"
                  style={{ border: '1.5px solid #000000', boxShadow: '2px 2px 0px #000000' }}
                >
                  <span className="text-slate-400">{isTa ? 'அணி:' : 'Figure of Speech:'}</span>{' '}
                  <strong className="text-[#FFC759]">{activeKural.figureOfSpeechTa.split('—')[0]}</strong>
                </div>
              </div>

              {speechNotice && (
                <div
                  role="status"
                  className="mt-3 px-3 py-2 rounded-lg bg-[#2A0B10] border-2 border-black text-rose-200 text-xs font-bold flex items-center justify-between gap-2 shadow-[2px_2px_0px_#000]"
                >
                  <span>{speechNotice}</span>
                  <button
                    type="button"
                    onClick={() => setSpeechNotice('')}
                    className="text-rose-300 hover:text-white flex items-center justify-center p-1 cursor-pointer"
                    aria-label="Dismiss notice"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>

            {/* Commentary & Examination Tabs: Chunky Codedex Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  overflowX: 'auto',
                  paddingBottom: '4px',
                }}
              >
                {[
                  { id: 'muva', labelTa: 'மு. வரதராசனார் உரை', labelEn: 'Dr. Mu. Va Commentary' },
                  { id: 'kalaignar', labelTa: 'கலைஞர் உரை', labelEn: 'Kalaignar Karunanidhi' },
                  { id: 'pappaiah', labelTa: 'சாலமன் பாப்பையா உரை', labelEn: 'Solomon Pappaiah' },
                  { id: 'pope', labelTa: 'ஜி.யு. போப் ஆங்கில உரை', labelEn: 'Rev. G.U. Pope' },
                  { id: 'exam', labelTa: '🎯 டி.என்.பி.எஸ்.சி வினா அரங்கம்', labelEn: 'TNPSC Exam Intelligence' },
                  { id: 'quiz', labelTa: '⚡ நினைவுத் தேர்வு (Drill)', labelEn: '⚡ Recall Challenge' },
                ].map((tab) => {
                  const isActive = commentaryTab === tab.id;
                  let btnVariant = 'codedex-btn-dark text-slate-300';
                  if (isActive) {
                    if (tab.id === 'quiz') {
                      btnVariant = 'codedex-btn-green text-slate-950 font-black';
                    } else if (tab.id === 'exam') {
                      btnVariant = 'codedex-btn-cyan text-slate-950 font-black';
                    } else {
                      btnVariant = 'codedex-btn-gold text-slate-950 font-black';
                    }
                  }

                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        arcadeAudio.play('click');
                        setCommentaryTab(tab.id as any);
                      }}
                      className={`codedex-btn ${btnVariant} text-xs px-3.5 py-1.5 whitespace-nowrap cursor-pointer`}
                      style={{
                        border: '1.5px solid #000000',
                        boxShadow: isActive ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                      }}
                    >
                      {isTa ? tab.labelTa : tab.labelEn}
                    </button>
                  );
                })}
              </div>

              {/* Tab 1: Mu. Va */}
              {commentaryTab === 'muva' && (
                <div
                  className="codedex-card p-4 space-y-2"
                  style={{
                    backgroundColor: '#141B2D',
                    border: '2px solid #000000',
                    borderRadius: '8px',
                    boxShadow: '4px 4px 0px #000000',
                    fontSize: '13px',
                    lineHeight: 1.7,
                    color: '#F8FAFC',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#FFC759', fontWeight: 900 }}>
                    <span className="codedex-pill codedex-pill-gold text-[10px] px-2 py-0.5">
                      📖 டாக்டர் மு. வரதராசனார் விளக்கவுரை
                    </span>
                  </div>
                  <p style={{ margin: 0, fontWeight: 600 }}>{activeKural.meaningMuVa}</p>
                </div>
              )}

              {/* Tab 2: Kalaignar Karunanidhi */}
              {commentaryTab === 'kalaignar' && (
                <div
                  className="codedex-card p-4 space-y-2"
                  style={{
                    backgroundColor: '#141B2D',
                    border: '2px solid #000000',
                    borderRadius: '8px',
                    boxShadow: '4px 4px 0px #000000',
                    fontSize: '13px',
                    lineHeight: 1.7,
                    color: '#F8FAFC',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#FFC759', fontWeight: 900 }}>
                    <span className="codedex-pill codedex-pill-gold text-[10px] px-2 py-0.5">
                      ✍️ கலைஞர் மு. கருணாநிதி உரை
                    </span>
                  </div>
                  <p style={{ margin: 0, fontWeight: 600 }}>{activeKural.meaningKalaignar}</p>
                </div>
              )}

              {/* Tab 3: Solomon Pappaiah */}
              {commentaryTab === 'pappaiah' && (
                <div
                  className="codedex-card p-4 space-y-2"
                  style={{
                    backgroundColor: '#141B2D',
                    border: '2px solid #000000',
                    borderRadius: '8px',
                    boxShadow: '4px 4px 0px #000000',
                    fontSize: '13px',
                    lineHeight: 1.7,
                    color: '#F8FAFC',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#FFC759', fontWeight: 900 }}>
                    <span className="codedex-pill codedex-pill-gold text-[10px] px-2 py-0.5">
                      🎙️ சாலமன் பாப்பையா எளிய நடை உரை
                    </span>
                  </div>
                  <p style={{ margin: 0, fontWeight: 600 }}>{activeKural.meaningPappaiah}</p>
                </div>
              )}

              {/* Tab 4: G.U. Pope */}
              {commentaryTab === 'pope' && (
                <div
                  className="codedex-card p-4 space-y-2"
                  style={{
                    backgroundColor: '#141B2D',
                    border: '2px solid #000000',
                    borderRadius: '8px',
                    boxShadow: '4px 4px 0px #000000',
                    fontSize: '13px',
                    lineHeight: 1.7,
                    color: '#F8FAFC',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#8FDCE7', fontWeight: 900 }}>
                    <span className="codedex-pill codedex-pill-cyan text-[10px] px-2 py-0.5">
                      🇬🇧 Rev. G.U. Pope English Translation & Couplet
                    </span>
                  </div>
                  <p style={{ margin: 0, fontStyle: 'italic', color: '#FEF08A', fontWeight: 600 }}>"{activeKural.translationPope}"</p>
                </div>
              )}

              {/* Tab 5: TNPSC Exam Intelligence & Traps */}
              {commentaryTab === 'exam' && (
                <div
                  className="codedex-card p-4 space-y-3"
                  style={{
                    backgroundColor: '#141B2D',
                    border: '2px solid #000000',
                    borderRadius: '8px',
                    boxShadow: '4px 4px 0px #000000',
                    fontSize: '12px',
                  }}
                >
                  <div>
                    <span className="codedex-pill codedex-pill-gold text-[10px] px-2 py-0.5 font-bold uppercase tracking-wider block mb-2 font-mono">
                      {isTa ? 'அணி இலக்கணம் (Figure of Speech):' : 'Literary Device / Figure of Speech:'}
                    </span>
                    <div
                      className="p-3 rounded-lg text-slate-200 codedex-card font-medium"
                      style={{ backgroundColor: '#0B0F1C', border: '1.5px solid #000000', boxShadow: '2px 2px 0px #000000' }}
                    >
                      {activeKural.figureOfSpeechTa}
                    </div>
                  </div>
                  <div>
                    <span className="codedex-pill codedex-pill-green text-[10px] px-2 py-0.5 font-bold uppercase tracking-wider block mb-2 font-mono">
                      {isTa ? 'பாடத்திட்ட பொருத்தம் & நிர்வாகப் பார்வை:' : 'Syllabus Mapping & Governance Logic:'}
                    </span>
                    <div
                      className="p-3 rounded-lg text-slate-200 codedex-card font-medium"
                      style={{ backgroundColor: '#0B0F1C', border: '1.5px solid #000000', boxShadow: '2px 2px 0px #000000' }}
                    >
                      {isTa ? activeKural.tnpscRelevanceTa : activeKural.tnpscRelevanceEn}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 6: Recall Challenge / Drill */}
              {commentaryTab === 'quiz' && (
                <div
                  className="codedex-card p-4 space-y-3.5"
                  style={{
                    backgroundColor: '#141B2D',
                    border: '2px solid #000000',
                    borderRadius: '8px',
                    boxShadow: '4px 4px 0px #000000',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="codedex-pill codedex-pill-green text-[10px] px-2.5 py-0.5 font-bold uppercase tracking-wider font-mono">
                      {isTa ? 'நினைவு மீட்டல் பயிற்சி (+15 XP)' : 'Recall Drill Challenge (+15 XP)'}
                    </span>
                    <span className="codedex-pill codedex-pill-dark text-[10px] px-2 py-0.5 text-slate-400 font-mono">
                      Instant Feedback
                    </span>
                  </div>

                  <p className="font-headline" style={{ fontSize: '14px', fontWeight: 800, color: '#FFFFFF', margin: 0, lineHeight: 1.5 }}>
                    {isTa ? activeKural.quiz.questionTa : activeKural.quiz.questionEn}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                    {activeKural.quiz.options.map((opt, i) => {
                      const isSelected = quizSelectedOption === opt;
                      const isCorrect = opt === activeKural.quiz.correctAnswer;
                      let bg = isSelected ? '#1C2640' : '#0B0F1C';
                      let border = isSelected ? '2px solid #FFC759' : '2px solid #000000';
                      let shadow = isSelected ? '3px 3px 0px #000000' : '2px 2px 0px #000000';
                      let color = '#F8FAFC';

                      if (quizSubmitted) {
                        if (isCorrect) {
                          bg = '#133529';
                          border = '2px solid #3BCA6D';
                          color = '#3BCA6D';
                        } else if (isSelected) {
                          bg = '#38161D';
                          border = '2px solid #FF5757';
                          color = '#FF5757';
                        }
                      }

                      return (
                        <button
                          key={i}
                          disabled={quizSubmitted}
                          onClick={() => handleQuizAnswer(opt)}
                          className="codedex-card p-3 rounded-lg text-left text-xs transition-all flex items-center justify-between cursor-pointer"
                          style={{
                            border,
                            backgroundColor: bg,
                            boxShadow: shadow,
                            color,
                            fontWeight: isSelected || (quizSubmitted && isCorrect) ? 800 : 600,
                          }}
                        >
                          <span>{opt}</span>
                          {quizSubmitted && isCorrect && <span className="font-sans font-black text-[#3BCA6D]">✅</span>}
                          {quizSubmitted && isSelected && !isCorrect && <span className="font-sans font-black text-[#FF5757]">❌</span>}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div
                      className="p-3.5 rounded-lg text-xs codedex-card"
                      style={{
                        backgroundColor: '#0B0F1C',
                        border: '2px solid #000000',
                        boxShadow: '3px 3px 0px #000000',
                        color: '#CBD5E1',
                      }}
                    >
                      <strong
                        className="block mb-1.5 uppercase font-mono font-bold"
                        style={{ color: quizSelectedOption === activeKural.quiz.correctAnswer ? '#3BCA6D' : '#FF5757' }}
                      >
                        {quizSelectedOption === activeKural.quiz.correctAnswer ? '🎉 சரியானது! +15 XP சேர்க்கப்பட்டது!' : '⚠️ சரியான விடை:'}
                      </strong>
                      <p style={{ margin: 0, lineHeight: 1.6 }}>{activeKural.quiz.explanationTa}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer (Only shown in Modal mode, hidden when rendered as full page) */}
        {!asPage && (
        <div
          style={{
            padding: '12px 20px',
            backgroundColor: 'var(--bg-elevated)',
            borderTop: '2.5px solid #000000',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '12px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
            <span
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: '#3BCA6D',
                border: '1.5px solid #000000',
                display: 'inline-block',
              }}
            />
            <span className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
              Unit 8 Mastery Index: 14 High-Yield Kurals Indexed
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {onOpenStateMerit && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                  onOpenStateMerit();
                }}
                className="codedex-btn codedex-btn-green text-xs px-4 py-2 font-bold cursor-pointer"
              >
                <span>📊 {isTa ? 'தரவரிசை முன்கணிப்பான்' : 'State Merit Simulator'}</span>
              </button>
            )}
            <button
              onClick={() => {
                arcadeAudio.play('click');
                onClose();
              }}
              className="codedex-btn text-xs px-5 py-2 font-bold cursor-pointer"
              style={{ background: 'var(--bg-surface)', color: 'var(--text-primary)', border: '2px solid #000' }}
            >
              {isTa ? 'மூடுக' : 'Close'}
            </button>
          </div>
        </div>
        )}
      </div>
    </div>
  );
};
