import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Search,
  CheckCircle,
  HelpCircle,
  Award,
  Sparkles,
  ChevronDown,
  ChevronUp,
  BookmarkCheck,
  Layers,
  GraduationCap,
  X,
  Flame,
  FileText,
  Filter,
} from 'lucide-react';
import {
  SAMACHEER_CHAPTER_VAULT,
  SamacheerChapter,
} from '../../data/samacheerData';

interface SamacheerMappingModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const SamacheerMappingModal: React.FC<SamacheerMappingModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStd, setSelectedStd] = useState<number | 'ALL'>('ALL');
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [selectedUnit, setSelectedUnit] = useState<string>('ALL');
  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(
    SAMACHEER_CHAPTER_VAULT[0]?.id || null
  );

  // Read status persisted in localStorage
  const [readChapterIds, setReadChapterIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('aspire1_samacheer_read');
      return saved ? JSON.parse(saved) : ['sam-10-soc-v1-ch5', 'sam-6-soc-t1-his-ch4'];
    } catch {
      return ['sam-10-soc-v1-ch5', 'sam-6-soc-t1-his-ch4'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('aspire1_samacheer_read', JSON.stringify(readChapterIds));
    } catch {
      // Ignore local storage error
    }
  }, [readChapterIds]);

  const toggleReadStatus = (chapterId: string) => {
    setReadChapterIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const filteredChapters = useMemo(() => {
    return SAMACHEER_CHAPTER_VAULT.filter((chap) => {
      // Standard filter
      if (selectedStd !== 'ALL' && chap.std !== selectedStd) return false;

      // Subject filter
      if (selectedSubject !== 'ALL' && chap.subject !== selectedSubject) return false;

      // TNPSC Unit filter
      if (selectedUnit !== 'ALL' && !chap.tnpscUnit.toLowerCase().includes(selectedUnit.toLowerCase())) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle =
          chap.chapterTitleEnglish.toLowerCase().includes(query) ||
          chap.chapterTitleTamil.toLowerCase().includes(query);
        const matchesTopic = chap.keyRevisionPoints.some((p) =>
          p.toLowerCase().includes(query)
        );
        const matchesBoxes = chap.doYouKnowPoints.some(
          (b) =>
            b.title.toLowerCase().includes(query) ||
            b.content.toLowerCase().includes(query)
        );
        return matchesTitle || matchesTopic || matchesBoxes;
      }

      return true;
    });
  }, [selectedStd, selectedSubject, selectedUnit, searchQuery]);

  const totalCount = SAMACHEER_CHAPTER_VAULT.length;
  const readCount = readChapterIds.filter((id) =>
    SAMACHEER_CHAPTER_VAULT.some((c) => c.id === id)
  ).length;
  const progressPercent = Math.round((readCount / totalCount) * 100);

  // Chapter count by standard
  const countByStd = useMemo(() => {
    const map: Record<number, number> = { 6: 0, 7: 0, 8: 0, 9: 0, 10: 0, 11: 0, 12: 0 };
    SAMACHEER_CHAPTER_VAULT.forEach((c) => {
      if (map[c.std] !== undefined) map[c.std]++;
    });
    return map;
  }, []);

  if (!isOpen && !asPage) return null;

  return (
    <div
      style={asPage ? {
        width: '100%',
        maxWidth: '1360px',
        margin: '0 auto',
        padding: '16px 16px 100px 16px',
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
        backgroundColor: 'rgba(3, 7, 18, 0.95)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
    >
      <div
        className={asPage ? '' : 'animate-in fade-in zoom-in-95 duration-150'}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: asPage ? '100%' : '1240px',
          height: asPage ? 'auto' : '92vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: asPage ? 'transparent' : 'var(--bg-surface)',
          border: asPage ? 'none' : '2.5px solid #000000',
          borderRadius: asPage ? '0px' : '20px',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          overflow: asPage ? 'visible' : 'hidden',
          color: 'var(--text-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER BAR */}
        <div
          style={{
            padding: '16px 24px',
            background: 'var(--bg-elevated)',
            borderBottom: '2px solid #000000',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                backgroundColor: 'var(--bg-secondary)',
                border: '1.5px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--codedex-cyan)',
                flexShrink: 0,
              }}
            >
              <BookOpen style={{ width: '22px', height: '22px', strokeWidth: 2.2 }} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px', flexWrap: 'wrap' }}>
                <span
                  className="codedex-pill codedex-pill-cyan"
                  style={{
                    fontSize: '10px',
                    padding: '2px 8px',
                    fontWeight: 900,
                  }}
                >
                  TNSCERT (சமச்சீர் கல்வி) SYLLABUS VAULT
                </span>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Classes 6 to 12 • 24 Core Exam Chapters
                </span>
              </div>
              <h2
                className="font-headline"
                style={{
                  margin: 0,
                  fontSize: '18px',
                  fontWeight: 800,
                  letterSpacing: '0px',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flexWrap: 'wrap',
                }}
              >
                <span>சமச்சீர் கல்வி பாடத்திட்ட வழிகாட்டி</span>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 500,
                    color: 'var(--text-muted)',
                    borderLeft: '1px solid var(--border-medium)',
                    paddingLeft: '8px',
                  }}
                >
                  School Textbooks Chapter-by-Chapter Mapping & "Do You Know" Nuggets
                </span>
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Progress Badge */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '10px',
                backgroundColor: 'var(--bg-secondary)',
                border: '1.5px solid #000000',
                fontSize: '12px',
              }}
            >
              <BookmarkCheck style={{ width: '16px', height: '16px', color: 'var(--codedex-green)' }} />
              <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                Mastered: <strong style={{ color: 'var(--text-primary)' }}>{readCount}</strong> / {totalCount}
              </span>
              <span
                className="codedex-pill codedex-pill-green"
                style={{
                  padding: '2px 8px',
                  fontSize: '11px',
                  fontWeight: 900,
                }}
              >
                {progressPercent}%
              </span>
            </div>

            {asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-cyan font-headline"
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
                <span>முகப்புக்கு திரும்பு (Back)</span>
              </button>
            )}

            {!asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-dark"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  fontSize: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                aria-label="Close"
              >
                <X style={{ width: '18px', height: '18px' }} />
              </button>
            )}
          </div>
        </div>

        {/* STANDARDS & SUBJECTS SELECTOR STRIP */}
        <div
          style={{
            padding: '14px 24px',
            backgroundColor: 'var(--bg-secondary)',
            borderBottom: '2px solid #000000',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            flexShrink: 0,
          }}
        >
          {/* Class Filter Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--codedex-cyan)', textTransform: 'uppercase', letterSpacing: '0.05em', marginRight: '4px', fontFamily: 'var(--font-family-mono)' }}>
              Class:
            </span>
            <button
              onClick={() => setSelectedStd('ALL')}
              className={`codedex-btn text-[11px] px-3 py-1.5 ${
                selectedStd === 'ALL' ? 'codedex-btn-gold text-black font-black' : ''
              }`}
              style={{
                borderRadius: '8px',
                background: selectedStd === 'ALL' ? undefined : 'var(--bg-surface)',
                color: selectedStd === 'ALL' ? '#111114' : 'var(--text-primary)',
                border: '1.5px solid #000000',
                boxShadow: selectedStd === 'ALL' ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
              }}
            >
              <span>All Classes</span>
              <span style={{ padding: '1px 6px', borderRadius: '4px', backgroundColor: 'rgba(0,0,0,0.2)', fontSize: '10px', fontFamily: 'var(--font-family-mono)' }}>
                {totalCount}
              </span>
            </button>

            {[6, 7, 8, 9, 10, 11, 12].map((std) => {
              const isSelected = selectedStd === std;
              return (
                <button
                  key={std}
                  onClick={() => setSelectedStd(std)}
                  className={`codedex-btn text-[11px] px-3 py-1.5 ${
                    isSelected ? 'codedex-btn-gold text-black font-black' : ''
                  }`}
                  style={{
                    borderRadius: '8px',
                    background: isSelected ? undefined : 'var(--bg-surface)',
                    color: isSelected ? '#111114' : 'var(--text-primary)',
                    border: '1.5px solid #000000',
                    boxShadow: isSelected ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                  }}
                >
                  <span>Std {std}</span>
                  {std === 10 && <span style={{ fontSize: '10px' }}>🔥</span>}
                  <span style={{ padding: '1px 6px', borderRadius: '4px', backgroundColor: 'rgba(0,0,0,0.2)', fontSize: '10px', fontFamily: 'var(--font-family-mono)' }}>
                    {countByStd[std] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Subjects Strip & Search Box */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', paddingTop: '10px', borderTop: '1px solid var(--border-subtle)' }}>
            {/* Subject Filters */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', flex: '1 1 560px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--codedex-cyan)', textTransform: 'uppercase', letterSpacing: '0.05em', marginRight: '4px', fontFamily: 'var(--font-family-mono)' }}>
                Subject:
              </span>
              {[
                { id: 'ALL', label: 'All Subjects' },
                { id: 'History', label: 'History (வரலாறு)' },
                { id: 'Polity', label: 'Polity (அரசியலமைப்பு)' },
                { id: 'Economics', label: 'Economics (பொருளாதாரம்)' },
                { id: 'Geography', label: 'Geography (புவியியல்)' },
                { id: 'Ethics & Culture', label: 'Ethics (அறவியல்)' },
                { id: 'Science', label: 'Science (அறிவியல்)' },
              ].map((subj) => {
                const isSelected = selectedSubject === subj.id;
                return (
                  <button
                    key={subj.id}
                    onClick={() => setSelectedSubject(subj.id)}
                    className={`codedex-btn ${
                      isSelected ? 'codedex-btn-cyan text-black font-black' : ''
                    }`}
                    style={{
                      fontSize: '11px',
                      padding: '5px 11px',
                      lineHeight: 1.4,
                      borderRadius: '8px',
                      background: isSelected ? undefined : 'var(--bg-surface)',
                      color: isSelected ? '#111114' : 'var(--text-primary)',
                      border: '1.5px solid #000000',
                      boxShadow: isSelected ? '2.5px 2.5px 0px #000000' : '1.5px 1.5px 0px #000000',
                    }}
                  >
                    {subj.label}
                  </button>
                );
              })}
            </div>

            {/* Search Box */}
            <div style={{ position: 'relative', flex: '0 1 280px', minWidth: '220px' }}>
              <Search style={{ width: '14px', height: '14px', position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search box nuggets, topics..."
                style={{
                  width: '100%',
                  padding: '8px 12px 8px 34px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg-surface)',
                  border: '2px solid #000000',
                  fontSize: '12px',
                  color: 'var(--text-primary)',
                  outline: 'none',
                  boxSizing: 'border-box',
                  boxShadow: '2px 2px 0px #000000',
                }}
              />
            </div>
          </div>
        </div>

        {/* MAIN BODY: CHAPTER CARDS LIST */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            padding: '18px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            backgroundColor: 'var(--bg-primary)',
          }}
        >
          {filteredChapters.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#64748B', fontSize: '14px' }}>
              No Samacheer chapters match your current filter.
            </div>
          ) : (
            filteredChapters.map((chap) => {
              const isExpanded = expandedChapterId === chap.id;
              const isRead = readChapterIds.includes(chap.id);

              return (
                <div
                  key={chap.id}
                  className="codedex-card transition-all"
                  style={{
                    flexShrink: 0,
                    borderRadius: '14px',
                    border: isExpanded ? '3px solid #38BDF8' : '3px solid #000000',
                    backgroundColor: isRead ? '#09101F' : '#0B1324',
                    boxShadow: isExpanded ? '6px 6px 0px #38BDF8' : '4px 4px 0px #000000',
                    overflow: 'hidden',
                  }}
                >
                  {/* CHAPTER TOP BAR */}
                  <div
                    style={{
                      padding: '16px 18px',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '14px',
                      cursor: 'pointer',
                      userSelect: 'none',
                      backgroundColor: isExpanded ? 'rgba(56, 189, 248, 0.08)' : 'transparent',
                    }}
                    onClick={() => setExpandedChapterId(isExpanded ? null : chap.id)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: '260px' }}>
                      {/* 3D Physical Samacheer Codex Spine & Book */}
                      <div className="codex-book-wrapper" style={{ width: '48px', height: '68px', flexShrink: 0, perspective: '600px' }}>
                        <div
                          className="codex-3d-book"
                          style={{
                            width: '42px',
                            height: '64px',
                            transform: 'rotateY(-18deg) rotateX(4deg)',
                            backgroundColor: chap.subject === 'History' ? '#991B1B' : chap.subject === 'Polity' ? '#1E40AF' : chap.subject === 'Economics' ? '#065F46' : '#B45309',
                            borderRadius: '3px 8px 8px 3px',
                            border: '2px solid #000000',
                            boxShadow: '4px 5px 0px rgba(0,0,0,0.85), inset -2px 0 6px rgba(0,0,0,0.5)',
                            position: 'relative',
                            transition: 'transform 0.25s ease',
                          }}
                        >
                          {/* 3D Spine & Foil */}
                          <div className="codex-3d-spine" style={{ width: '8px' }}>
                            <div className="codex-spine-foil-bar" style={{ top: '8px' }} />
                            <div className="codex-spine-foil-bar" style={{ bottom: '8px' }} />
                          </div>
                          {/* Book Cover Content */}
                          <div style={{ padding: '6px 4px 4px 10px', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '8px', fontWeight: 900, color: '#FCD34D', letterSpacing: '0.05em', lineHeight: 1 }}>
                              STD
                            </span>
                            <span style={{ fontSize: '18px', fontWeight: 900, color: '#FFFFFF', lineHeight: 1, textShadow: '1px 1px 0px #000' }}>
                              {chap.std}
                            </span>
                            <span style={{ fontSize: '7px', fontWeight: 800, color: '#E2E8F0', textTransform: 'uppercase', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                              {chap.subject.slice(0, 4)}
                            </span>
                          </div>
                          {/* 3D Stratified Page Depth */}
                          <div className="codex-3d-pages" style={{ right: '-5px', width: '5px' }} />
                          {/* 3D Ribbon Bookmark */}
                          {isRead && <div className="codex-3d-ribbon" style={{ backgroundColor: '#10B981', right: '10px' }} />}
                        </div>
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <span
                            style={{
                              padding: '2px 8px',
                              borderRadius: '6px',
                              fontSize: '10px',
                              fontWeight: 800,
                              backgroundColor: '#4338CA',
                              color: '#EEF2FF',
                              border: '2px solid #000000',
                              boxShadow: '2px 2px 0px #000000',
                            }}
                          >
                            {chap.subject} ({chap.subjectTamil})
                          </span>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'monospace', fontWeight: 700 }}>
                            Ch {chap.chapterNumber} • {chap.termOrVol}
                          </span>
                          <span
                            style={{
                              padding: '2px 8px',
                              borderRadius: '6px',
                              fontSize: '10px',
                              fontWeight: 800,
                              backgroundColor: '#D97706',
                              color: '#000000',
                              border: '2px solid #000000',
                              boxShadow: '2px 2px 0px #000000',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontFamily: 'monospace',
                            }}
                          >
                            <Flame style={{ width: '12px', height: '12px', fill: 'currentColor' }} />
                            {chap.priorityLevel}
                          </span>
                        </div>

                        <h3
                          style={{
                            margin: 0,
                            fontSize: '15px',
                            fontWeight: 800,
                            color: 'var(--text-primary)',
                            fontFamily: 'serif',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {chap.chapterTitleEnglish}
                        </h3>
                        <p
                          style={{
                            margin: '2px 0 0 0',
                            fontSize: '12px',
                            color: 'var(--accent-gold)',
                            fontFamily: 'serif',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {chap.chapterTitleTamil}
                        </p>
                      </div>
                    </div>

                    {/* Right Controls: Read Toggle & Expand */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => toggleReadStatus(chap.id)}
                        className={isRead ? "codedex-btn codedex-btn-green" : "codedex-btn codedex-btn-dark"}
                        style={{
                          padding: '6px 14px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontWeight: 800,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          cursor: 'pointer',
                        }}
                      >
                        <CheckCircle
                          style={{
                            width: '15px',
                            height: '15px',
                            color: isRead ? '#000000' : '#38BDF8',
                          }}
                        />
                        {isRead ? 'Completed' : 'Mark as Read'}
                      </button>

                      <button
                        onClick={() => setExpandedChapterId(isExpanded ? null : chap.id)}
                        className="codedex-btn codedex-btn-dark"
                        style={{
                          padding: '6px 8px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        aria-label="Toggle details"
                      >
                        {isExpanded ? (
                          <ChevronUp style={{ width: '16px', height: '16px' }} />
                        ) : (
                          <ChevronDown style={{ width: '16px', height: '16px' }} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* EXPANDED CONTENT: DO YOU KNOW BOXES & REVISION POINTS */}
                  {isExpanded && (
                    <div
                      style={{
                        padding: '16px 20px 20px 20px',
                        borderTop: '2px solid var(--border-subtle)',
                        backgroundColor: 'var(--bg-surface)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                      }}
                    >
                      {/* Syllabus & PYQ Frequency Tag Strip */}
                      <div
                        className="codedex-card"
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          backgroundColor: 'var(--bg-elevated)',
                          border: '2px solid #000000',
                          boxShadow: '3px 3px 0px #000000',
                          fontSize: '12px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                          <Layers style={{ width: '15px', height: '15px', color: 'var(--accent-cyan)' }} />
                          <strong style={{ color: 'var(--text-primary)' }}>TNPSC Syllabus:</strong>{' '}
                          <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>{chap.tnpscUnit}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px' }}>
                          <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>Exam PYQs:</span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', fontFamily: 'monospace' }}>
                            {chap.pyqFrequencyYears.map((yr, idx) => (
                              <span
                                key={idx}
                                style={{
                                  padding: '2px 8px',
                                  borderRadius: '6px',
                                  backgroundColor: '#F59E0B',
                                  color: '#000000',
                                  border: '2px solid #000000',
                                  boxShadow: '2px 2px 0px #000000',
                                  fontSize: '10px',
                                  fontWeight: 800,
                                }}
                              >
                                {yr}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* DO YOU KNOW / தகவல் பேழை SECTION */}
                      <div>
                        <h4
                          style={{
                            margin: '0 0 10px 0',
                            fontSize: '12px',
                            fontWeight: 900,
                            color: 'var(--accent-gold)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontFamily: 'serif',
                          }}
                        >
                          <Sparkles style={{ width: '15px', height: '15px', color: 'var(--accent-gold)' }} />
                          தெரிந்து கொள்வோம் / தகவல் பேழை (Official Box Nuggets):
                        </h4>
                        <div className="aspire-grid-2" style={{ gap: '12px' }}>
                          {chap.doYouKnowPoints.map((box, bIdx) => (
                            <div
                              key={bIdx}
                              className="codedex-card"
                              style={{
                                padding: '14px',
                                borderRadius: '10px',
                                backgroundColor: 'var(--bg-elevated)',
                                border: '2px solid #000000',
                                boxShadow: '3px 3px 0px #000000',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '12px',
                                  fontWeight: 800,
                                  color: 'var(--accent-gold)',
                                  marginBottom: '6px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  fontFamily: 'serif',
                                }}
                              >
                                <Award style={{ width: '14px', height: '14px', color: 'var(--accent-gold)' }} />
                                {box.title}
                              </span>
                              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-primary)', lineHeight: 1.6, fontFamily: 'sans-serif' }}>
                                {box.content}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* ONE-LINER REVISION NUGGETS */}
                      <div
                        className="codedex-card"
                        style={{
                          padding: '14px',
                          borderRadius: '10px',
                          backgroundColor: 'var(--bg-elevated)',
                          border: '2px solid #000000',
                          boxShadow: '3px 3px 0px #000000',
                        }}
                      >
                        <h4
                          className="font-headline"
                          style={{
                            margin: '0 0 8px 0',
                            fontSize: '12px',
                            fontWeight: 900,
                            color: 'var(--accent-emerald)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          <FileText style={{ width: '15px', height: '15px', color: 'var(--accent-emerald)' }} />
                          High-Yield Examination Key Points:
                        </h4>
                        <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                          {chap.keyRevisionPoints.map((pt, pIdx) => (
                            <li key={pIdx}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
