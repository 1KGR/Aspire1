import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { SMART_LIBRARY_CATEGORIES, LibraryBook, BookChapter, BookStandard } from '../../data/smartLibraryData';
import {
  ArrowLeft,
  BookOpen,
  Sparkles,
  Award,
  Clock,
  CheckCircle2,
  Bookmark,
  Share2,
  ChevronRight,
  ChevronLeft,
  Bot,
  Zap,
  Layers,
  HelpCircle,
  FileText,
  Flame,
  Volume2,
} from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';

export const BookReaderPage: React.FC = () => {
  const {
    uiLanguage,
    setScreen,
    activeReaderBook,
    activeReaderStandard,
    setActiveReaderStandard,
    activeReaderChapterId,
    setActiveReaderChapterId,
    startPracticeSession,
    openAiTeacher,
  } = useApp();

  const isTamil = uiLanguage === 'ta';

  // Fallback book if opened directly
  const book: LibraryBook = useMemo(() => {
    if (activeReaderBook) return activeReaderBook;
    // Default to General Tamil master book or first category book
    for (const cat of SMART_LIBRARY_CATEGORIES) {
      if (cat.id === 'tamil') return cat.books[0];
    }
    return SMART_LIBRARY_CATEGORIES[0].books[0];
  }, [activeReaderBook]);

  // Available standards in this book
  const availableStandards: BookStandard[] = useMemo(() => {
    if (book.standards && book.standards.length > 0) {
      return book.standards;
    }
    // Fallback single standard if book doesn't have multiple standards
    return [
      {
        standard: 'Standard',
        labelEn: 'Standard Curriculum',
        labelTa: 'நிலையான பாடத்திட்டம்',
        chaptersCount: book.totalChapters,
        chapters: [
          {
            id: 'ch-default-1',
            unitNumber: 1,
            titleEn: book.titleEn,
            titleTa: book.titleTa,
            subTitleEn: book.syllabusTag,
            subTitleTa: book.standardSource,
            keyExamPoints: book.keyConcepts,
            readTimeMinutes: 10,
            contentSummaryEn: book.descriptionEn,
            contentSummaryTa: book.descriptionTa,
            syllabusSections: [
              {
                headingEn: 'Core Conceptual Foundations',
                headingTa: 'முக்கிய பாடக் குறிப்புகள்',
                bodyEn: book.descriptionEn,
                bodyTa: book.descriptionTa,
                isRepeatedExamPoint: true,
              },
            ],
          },
        ],
      },
    ];
  }, [book]);

  // Current active standard
  const currentStandardObj: BookStandard = useMemo(() => {
    const found = availableStandards.find((s) => s.standard === activeReaderStandard);
    return found || availableStandards[0];
  }, [availableStandards, activeReaderStandard]);

  // Current active chapter
  const currentChapter: BookChapter = useMemo(() => {
    if (activeReaderChapterId) {
      const found = currentStandardObj.chapters.find((ch) => ch.id === activeReaderChapterId);
      if (found) return found;
    }
    return currentStandardObj.chapters[0];
  }, [currentStandardObj, activeReaderChapterId]);

  // Typography scaling
  const [fontSizeOffset, setFontSizeOffset] = useState<number>(0);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [isDrawerOpenMobile, setIsDrawerOpenMobile] = useState<boolean>(false);

  // Chapter indices
  const currentChapterIndex = currentStandardObj.chapters.findIndex((c) => c.id === currentChapter.id);
  const prevChapter = currentChapterIndex > 0 ? currentStandardObj.chapters[currentChapterIndex - 1] : null;
  const nextChapter = currentChapterIndex < currentStandardObj.chapters.length - 1 ? currentStandardObj.chapters[currentChapterIndex + 1] : null;

  const handleStartPractice = () => {
    if (startPracticeSession) {
      startPracticeSession({
        mode: 'TOPIC',
        titleEn: `${currentChapter.titleEn} Topic Drill`,
        titleTa: `${currentChapter.titleTa} நேரடிப் பயிற்சி`,
        questionCount: 5,
        topicId: currentChapter.id,
      });
    } else {
      setScreen('practice');
    }
  };

  const handleOpenAiTeacher = () => {
    if (openAiTeacher) {
      openAiTeacher({
        entryPoint: 'BOOK_FOCUS',
        bookId: book.id,
        bookTitle: isTamil ? book.titleTa : book.titleEn,
        topicId: currentChapter.id,
        topicTitle: isTamil ? currentChapter.titleTa : currentChapter.titleEn,
        unitId: book.unitId,
        bookState: book.masteryStatus,
        language: isTamil ? 'ta' : 'en',
      });
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary, #0A0A0E)',
        color: 'var(--text-primary, #FFFFFF)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* TOP COMPACT NAVIGATION BAR */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          backgroundColor: 'rgba(12, 12, 16, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setScreen('smart-library');
            }}
            className="btn-3d-dark flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-gray-200 hover:text-white"
          >
            <ArrowLeft size={14} />
            <span>{isTamil ? 'நூலகம்' : 'Library'}</span>
          </button>

          <div style={{ minWidth: 0 }}>
            <span style={{ fontSize: '10px', fontWeight: 800, color: 'var(--accent-gold, #D6A84F)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {isTamil ? currentStandardObj.labelTa : currentStandardObj.labelEn}
            </span>
            <div style={{ fontSize: '13px', fontWeight: 800, color: '#FFFFFF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {isTamil ? currentChapter.titleTa : currentChapter.titleEn}
            </div>
          </div>
        </div>

        {/* Action controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {/* Font resize */}
          <div style={{ display: 'inline-flex', gap: '4px' }}>
            <button
              onClick={() => {
                arcadeAudio.play('click');
                setFontSizeOffset((prev) => Math.max(-2, prev - 1));
              }}
              className="btn-3d-dark px-2.5 py-1 text-xs font-black text-gray-300"
              title="Decrease text size"
            >
              A-
            </button>
            <button
              onClick={() => {
                arcadeAudio.play('click');
                setFontSizeOffset((prev) => Math.min(4, prev + 1));
              }}
              className="btn-3d-dark px-2.5 py-1 text-xs font-black text-gray-300"
              title="Increase text size"
            >
              A+
            </button>
          </div>

          {/* AI Teacher */}
          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              handleOpenAiTeacher();
            }}
            className="btn-3d-dark flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#FFD77A] border-[var(--accent-gold)]/40 hover:text-white shadow-sm"
          >
            <Bot size={14} className="text-[var(--accent-gold)]" />
            <span className="hidden sm:inline">{isTamil ? 'AI ஆசிரியர்' : 'AI Teacher'}</span>
          </button>

          {/* Bookmark */}
          <button
            onClick={() => {
              arcadeAudio.play('toggle');
              setIsBookmarked((prev) => !prev);
            }}
            className={`btn-3d-dark w-9 h-9 flex items-center justify-center ${isBookmarked ? 'border-[var(--accent-gold)] text-[var(--accent-gold)] bg-[var(--accent-gold)]/15' : 'text-gray-400'}`}
            title="Bookmark"
          >
            <Bookmark size={14} />
          </button>
        </div>
      </header>

      {/* MAIN TWO-COLUMN SPLIT LAYOUT */}
      <div
        style={{
          display: 'flex',
          flex: 1,
          maxWidth: '1280px',
          width: '100%',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        {/* LEFT COLUMN: AUTHENTIC 3D BOOK & STANDARD SELECTOR (Corner Book Presentation) */}
        <aside
          style={{
            width: '320px',
            minWidth: '320px',
            borderRight: '1px solid rgba(255, 255, 255, 0.08)',
            backgroundColor: '#0D0D12',
            padding: '24px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            boxSizing: 'border-box',
          }}
          className="hidden md:flex"
        >
          {/* Authentic Corner Book Presentation Card */}
          <div
            style={{
              background: 'linear-gradient(145deg, #181822 0%, #0F0F16 100%)',
              border: `1px solid ${book.coverAccent}44`,
              borderRadius: '20px',
              padding: '20px 16px',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              position: 'relative',
            }}
          >
            {/* Book Spine / Cover Mockup */}
            <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginBottom: '14px' }}>
              <div
                style={{
                  width: '64px',
                  height: '88px',
                  borderRadius: '6px 12px 12px 6px',
                  background: `linear-gradient(135deg, ${book.coverAccent} 0%, #0A0A0D 100%)`,
                  borderLeft: `4px solid ${book.coverAccent}`,
                  boxShadow: '4px 6px 16px rgba(0, 0, 0, 0.6)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '8px 6px',
                  boxSizing: 'border-box',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: '7px', fontWeight: 900, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  ASPIRE1
                </span>
                <span style={{ fontSize: '9px', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1 }}>
                  {isTamil ? book.titleTa.slice(0, 16) : book.titleEn.slice(0, 16)}
                </span>
                <span style={{ fontSize: '7px', color: 'rgba(255, 255, 255, 0.7)' }}>
                  {currentStandardObj.standard}
                </span>
              </div>

              <div>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 800,
                    backgroundColor: `${book.coverAccent}26`,
                    color: book.coverAccent,
                    border: `1px solid ${book.coverAccent}4D`,
                    padding: '2px 8px',
                    borderRadius: '9999px',
                    display: 'inline-block',
                    marginBottom: '4px',
                  }}
                >
                  {isTamil ? 'அங்கீகரிக்கப்பட்ட பாடம்' : 'Master Subject'}
                </span>
                <h2 style={{ fontSize: '15px', fontWeight: 900, color: '#FFFFFF', margin: '0 0 4px 0', lineHeight: 1.3 }}>
                  {isTamil ? book.titleTa : book.titleEn}
                </h2>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                  {book.standardSource}
                </div>
              </div>
            </div>

            {/* Reading Progress */}
            <div style={{ marginTop: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>
                <span>{isTamil ? 'கற்றல் நிறைவு' : 'Progress'}</span>
                <span style={{ fontWeight: 800, color: 'var(--accent-gold)' }}>
                  {currentChapterIndex + 1} / {currentStandardObj.chapters.length} ({Math.round(((currentChapterIndex + 1) / currentStandardObj.chapters.length) * 100)}%)
                </span>
              </div>
              <div style={{ width: '100%', height: '4px', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${((currentChapterIndex + 1) / currentStandardObj.chapters.length) * 100}%`,
                    height: '100%',
                    backgroundColor: book.coverAccent,
                    borderRadius: '2px',
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            </div>
          </div>

          {/* CLASS / STANDARD SELECTOR CHIPS */}
          {availableStandards.length > 1 && (
            <div>
              <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                {isTamil ? 'வகுப்பு / தரம் தெரிவு (Select Standard)' : 'Class / Standard'}
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {availableStandards.map((std) => {
                  const isActive = activeReaderStandard === std.standard;
                  return (
                    <button
                      key={std.standard}
                      onClick={() => {
                        arcadeAudio.play('click');
                        setActiveReaderStandard(std.standard);
                        if (std.chapters[0]) {
                          setActiveReaderChapterId(std.chapters[0].id);
                        }
                      }}
                      className={isActive ? 'btn-3d-gold px-3 py-1 text-xs font-black text-black' : 'btn-3d-dark px-3 py-1 text-xs font-bold text-gray-300'}
                    >
                      {std.standard}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* CHAPTERS / UNITS LIST DRAWER */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
              {isTamil ? 'பாட இயல்கள் (Chapters)' : 'Chapters & Units'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {currentStandardObj.chapters.map((ch, idx) => {
                const isActive = ch.id === currentChapter.id;

                return (
                  <button
                    key={ch.id}
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setActiveReaderChapterId(ch.id);
                    }}
                    className={`btn-3d-dark w-full text-left p-2.5 text-xs transition-all ${
                      isActive
                        ? 'font-bold text-white border-l-4 border-l-[var(--accent-gold)] bg-[#191724] shadow-md'
                        : 'font-semibold text-gray-400 hover:text-white'
                    }`}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 800,
                          color: isActive ? 'var(--accent-gold)' : 'var(--text-muted)',
                        }}
                      >
                        {idx + 1}.
                      </span>
                      <span
                        style={{
                          fontSize: '12px',
                          lineHeight: 1.3,
                        }}
                      >
                        {isTamil ? ch.titleTa : ch.titleEn}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Left Panel Bottom Action: Quiz on Current Unit */}
          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              handleStartPractice();
            }}
            className="btn-3d-gold w-full justify-center text-xs font-black h-11"
          >
            <Zap size={14} className="mr-1.5" />
            <span>{isTamil ? 'இந்த இயலை பயிற்சி செய்' : 'Take Topic Drill'}</span>
          </button>
        </aside>

        {/* RIGHT / MAIN CONTENT AREA */}
        <main
          style={{
            flex: 1,
            padding: '24px 20px 100px 20px',
            maxWidth: '860px',
            boxSizing: 'border-box',
            margin: '0 auto',
            width: '100%',
          }}
        >
          {/* Mobile Corner Book Summary Badge */}
          <div
            className="flex md:hidden"
            style={{
              backgroundColor: '#121218',
              border: `1px solid ${book.coverAccent}44`,
              borderRadius: '14px',
              padding: '10px 14px',
              marginBottom: '20px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '32px',
                  height: '44px',
                  borderRadius: '4px',
                  background: `linear-gradient(135deg, ${book.coverAccent} 0%, #000 100%)`,
                  borderLeft: `3px solid ${book.coverAccent}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '9px',
                  fontWeight: 900,
                  color: '#FFF',
                }}
              >
                {currentStandardObj.standard}
              </div>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: book.coverAccent }}>
                  {isTamil ? book.titleTa : book.titleEn}
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                  {isTamil ? currentStandardObj.labelTa : currentStandardObj.labelEn}
                </div>
              </div>
            </div>

            {/* Standard switcher pills for mobile */}
            {availableStandards.length > 1 && (
              <select
                value={activeReaderStandard}
                onChange={(e) => {
                  const val = e.target.value;
                  setActiveReaderStandard(val);
                  const std = availableStandards.find((s) => s.standard === val);
                  if (std && std.chapters[0]) {
                    setActiveReaderChapterId(std.chapters[0].id);
                  }
                }}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px',
                  padding: '4px 8px',
                  fontSize: '11px',
                  fontWeight: 700,
                }}
              >
                {availableStandards.map((std) => (
                  <option key={std.standard} value={std.standard} style={{ backgroundColor: '#111' }}>
                    {std.standard}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* CHAPTER HERO TITLE */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  backgroundColor: 'rgba(214, 168, 79, 0.15)',
                  color: 'var(--accent-gold, #D6A84F)',
                  border: '1px solid rgba(214, 168, 79, 0.3)',
                  padding: '2px 10px',
                  borderRadius: '9999px',
                }}
              >
                {isTamil ? `அலகு ${currentChapter.unitNumber}` : `Unit ${currentChapter.unitNumber}`}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text-muted)' }}>
                <Clock size={12} />
                <span>{currentChapter.readTimeMinutes} {isTamil ? 'நிமிட வாசிப்பு' : 'mins read'}</span>
              </div>

              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  backgroundColor: 'rgba(34, 197, 94, 0.15)',
                  color: '#22C55E',
                  padding: '2px 8px',
                  borderRadius: '6px',
                }}
              >
                TNPSC Verified
              </span>
            </div>

            <h1
              style={{
                fontSize: `${24 + fontSizeOffset}px`,
                fontWeight: 900,
                color: '#FFFFFF',
                margin: '0 0 6px 0',
                lineHeight: 1.3,
                letterSpacing: '-0.02em',
              }}
            >
              {isTamil ? currentChapter.titleTa : currentChapter.titleEn}
            </h1>

            {(currentChapter.subTitleTa || currentChapter.subTitleEn) && (
              <p
                style={{
                  fontSize: `${13 + fontSizeOffset}px`,
                  color: 'var(--text-secondary, #9CA3AF)',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {isTamil ? currentChapter.subTitleTa : currentChapter.subTitleEn}
              </p>
            )}
          </div>

          {/* KEY EXAM POINTS CALLOUT CARD (High-yield for TNPSC) */}
          {currentChapter.keyExamPoints && currentChapter.keyExamPoints.length > 0 && (
            <div
              style={{
                background: 'linear-gradient(145deg, #161622 0%, #0F0F14 100%)',
                border: '1px solid rgba(214, 168, 79, 0.4)',
                borderRadius: '16px',
                padding: '18px 20px',
                marginBottom: '28px',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Sparkles size={16} color="var(--accent-gold, #D6A84F)" />
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 900,
                    color: 'var(--accent-gold, #D6A84F)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  {isTamil ? '🔴 தேர்வில் கேட்கப்படும் முக்கிய குறிப்புகள் (High-Yield Takeaways)' : 'KEY EXAM TAKEAWAYS'}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {currentChapter.keyExamPoints.map((pt, pIdx) => (
                  <div key={pIdx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <div
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--accent-gold, #D6A84F)',
                        marginTop: '8px',
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontSize: `${13 + fontSizeOffset}px`,
                        color: 'rgba(255, 255, 255, 0.9)',
                        lineHeight: isTamil ? '1.8' : '1.5',
                      }}
                    >
                      {pt}
                    </span>
                  </div>
                ))}
              </div>

              {currentChapter.pyqNotes && (
                <div
                  style={{
                    marginTop: '14px',
                    paddingTop: '12px',
                    borderTop: '1px solid rgba(214, 168, 79, 0.2)',
                    fontSize: `${12 + fontSizeOffset}px`,
                    color: '#FBBF24',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <Award size={14} />
                  <span>{currentChapter.pyqNotes}</span>
                </div>
              )}
            </div>
          )}

          {/* DETAILED SYLLABUS TEXTBOOK SECTIONS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '36px' }}>
            {currentChapter.syllabusSections && currentChapter.syllabusSections.map((sec, sIdx) => (
              <div
                key={sIdx}
                style={{
                  backgroundColor: 'var(--card-bg, #121217)',
                  border: '1px solid var(--card-border, #24242E)',
                  borderRadius: '16px',
                  padding: '20px',
                }}
              >
                <h3
                  style={{
                    fontSize: `${16 + fontSizeOffset}px`,
                    fontWeight: 800,
                    color: sec.isRepeatedExamPoint ? 'var(--accent-gold, #D6A84F)' : '#FFFFFF',
                    margin: '0 0 10px 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span>{isTamil ? sec.headingTa : sec.headingEn}</span>
                </h3>

                <p
                  style={{
                    fontSize: `${14 + fontSizeOffset}px`,
                    color: 'rgba(255, 255, 255, 0.85)',
                    lineHeight: isTamil ? '1.9' : '1.6',
                    margin: 0,
                    letterSpacing: isTamil ? '0.01em' : 'normal',
                  }}
                >
                  {isTamil ? sec.bodyTa : sec.bodyEn}
                </p>
              </div>
            ))}
          </div>

          {/* BOTTOM STEPPERS & PRACTICE LAUNCHER */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              paddingTop: '20px',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              flexWrap: 'wrap',
            }}
          >
            <div>
              {prevChapter ? (
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    setActiveReaderChapterId(prevChapter.id);
                  }}
                  className="btn-3d-dark flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-gray-300"
                >
                  <ChevronLeft size={14} />
                  <span>{isTamil ? 'முந்தைய இயல்' : 'Previous Unit'}</span>
                </button>
              ) : <div />}
            </div>

            <button
              onClick={() => {
                arcadeAudio.play('buttonPress');
                handleStartPractice();
              }}
              className="btn-3d-gold px-6 py-3 text-xs font-black text-black flex items-center gap-2 shadow-lg"
            >
              <Zap size={16} />
              <span>{isTamil ? 'இந்த இயலை தேர்வு செய்க (5 வினாக்கள்) →' : 'Test This Unit (5 Questions) →'}</span>
            </button>

            <div>
              {nextChapter && (
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    setActiveReaderChapterId(nextChapter.id);
                  }}
                  className="btn-3d-dark flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-gray-300"
                >
                  <span>{isTamil ? 'அடுத்த இயல்' : 'Next Unit'}</span>
                  <ChevronRight size={14} />
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
