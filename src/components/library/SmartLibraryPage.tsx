import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import {
  SMART_LIBRARY_CATEGORIES,
  LibraryBook,
  LibraryCategory,
} from '../../data/smartLibraryData';
import { BookDefinition, ShelfDefinition } from './3d/library3dTypes';
import { PhysicalLibraryCanvas } from './3d/PhysicalLibraryCanvas';
import { BookFocusPanel } from './BookFocusPanel';
import { BookOrientationModal } from './BookOrientationModal';
import { BookItem } from './BookItem';
import { BookDetailDrawer } from './BookDetailDrawer';
import { journeyService } from '../../services/journeyService';
import { bookmarkService } from '../../services/bookmarkService';
import { revisionService } from '../../services/revisionService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { QuickCardsModal } from '../learn/QuickCardsModal';
import './smartLibrary3d.css';
import {
  Search,
  BookOpen,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Filter,
  Flame,
  Star,
  AlertCircle,
  Clock,
  Layers,
  Box,
  LayoutGrid,
} from 'lucide-react';

export const SmartLibraryPage: React.FC = () => {
  const {
    uiLanguage,
    setScreen,
    goBack,
    startPracticeSession,
    navigateToTopic,
    completedTopicsList = [],
    mistakes = [],
    activeTopicId,
    openAiTeacher,
    openStudyCircles,
    openBookReader,
    isLowDataMode,
  } = useApp();

  const isTamil = uiLanguage === 'ta';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('category');
      if (cat) return cat;
    }
    return 'ALL';
  });

  const handleCategoryChange = useCallback((catId: string) => {
    arcadeAudio.play('click');
    setSelectedCategory(catId);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (catId === 'ALL') {
        url.searchParams.delete('category');
      } else {
        url.searchParams.set('category', catId);
      }
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  const [activeFilter, setActiveFilter] = useState<'ALL' | 'RECENT' | 'NEEDS_REVISION' | 'HIGH_PYQ'>('ALL');
  const [flashcardTopicId, setFlashcardTopicId] = useState<string | null>(null);

  // Accessibility: prefers-reduced-motion support disables camera-heavy interpolation
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Book Selection with URL query parameter preservation
  const [selectedBook, setSelectedBook] = useState<BookDefinition | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const bookId = params.get('book');
      if (bookId) {
        for (const cat of SMART_LIBRARY_CATEGORIES) {
          const found = cat.books.find((b) => b.id === bookId);
          if (found) return found as BookDefinition;
        }
      }
    }
    return null;
  });

  // Cinematic Book Opening Gateway Transition States & Orientation Moment (Stage C1 + C2)
  const [isOpeningBook, setIsOpeningBook] = useState(false);
  const [openingProgress, setOpeningProgress] = useState(0);
  const [isOrientationOpen, setIsOrientationOpen] = useState(false);
  const [orientationBook, setOrientationBook] = useState<BookDefinition | null>(null);

  // 3D vs 2D Display Mode (defaults to signature 3D Cinematic Library unless low data mode is active)
  const [viewMode, setViewMode] = useState<'3D' | '2D'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const vm = params.get('view');
      if (vm === '2d' || vm === '2D') return '2D';
    }
    return '3D';
  });

  const effectiveViewMode = isLowDataMode ? '2D' : viewMode;
  const [webglSupported, setWebglSupported] = useState<boolean>(true);

  // Canonical syllabus topic resolver
  const resolveTopicId = useCallback((book: BookDefinition): string => {
    if (book.id === 'book-fundamental-rights') return 'fundamental-rights';
    if (book.id === 'book-preamble-amendments') return 'preamble';
    if (book.id === 'book-dpsp-duties') return 'dpsp';
    if (book.id === 'book-union-judiciary') return 'judiciary';
    if (book.id === 'book-indus-valley') return 'indus-valley';
    if (book.id === 'book-national-movement') return 'national-movement';
    if (book.id === 'book-tamil-nadu-freedom') return 'tamil-nadu-freedom';
    if (book.id === 'book-physiography-india') return 'physiography-india';
    if (book.id === 'book-monsoon-drainage') return 'monsoon-drainage';
    if (book.id === 'book-five-year-plans') return 'five-year-plans';
    return book.unitId || book.id;
  }, []);

  // Filter categories and books dynamically, synchronizing real progress without fake data
  const filteredCategories = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return SMART_LIBRARY_CATEGORIES.map((cat) => {
      // Category filter match
      if (selectedCategory !== 'ALL' && cat.id !== selectedCategory) {
        return null;
      }

      // Filter and map books with authentic physical learning state from journeyService (Section 3 & 4)
      const books = cat.books
        .map((b) => {
          const targetTopicId = resolveTopicId(b as BookDefinition);
          const isTopicCompleted = completedTopicsList.includes(targetTopicId);
          const hasTopicMistakes = mistakes.some((m) => m.topicId === targetTopicId);

          const libState = journeyService.getLibraryBookState(b.id, b.unitId || b.id, {
            completedTopics: completedTopicsList,
            mistakes,
            activeTopicId: targetTopicId,
          });

          // Check spaced review due (Section 12) & Bookmark resolution (Section 8)
          const isReviewDue = revisionService.isUnitReviewDue(b.unitId || b.id);
          const rawBookmark = bookmarkService.getBookmark(b.id) || bookmarkService.getBookmark(b.unitId || b.id) || libState.bookmark;
          const bookmarkResolution = bookmarkService.resolveBookmark(rawBookmark, [targetTopicId], targetTopicId);
          const activeBookmark = bookmarkResolution.bookmark;

          const physicalState =
            isReviewDue && libState.visualState !== 'MASTERED' && libState.visualState !== 'WEAK'
              ? 'REVIEW_DUE'
              : libState.visualState;

          let masteryStatus = b.masteryStatus;
          if (libState.academicState.isMastered) {
            masteryStatus = 'MASTERED';
          } else if (libState.academicState.hasUnresolvedTrap) {
            masteryStatus = 'NEEDS_REVISION';
          } else if (libState.academicState.isLearning) {
            masteryStatus = 'IN_PROGRESS';
          }

          return {
            ...b,
            physicalState,
            bookmark: activeBookmark,
            masteryStatus,
            masteryScore: libState.academicState.isMastered ? 100 : b.masteryScore,
          };
        })
        .filter((b) => {
          const matchesQuery =
            !q ||
            b.titleEn.toLowerCase().includes(q) ||
            b.titleTa.toLowerCase().includes(q) ||
            b.syllabusTag.toLowerCase().includes(q) ||
            b.keyConcepts.some((c) => c.toLowerCase().includes(q));

          if (!matchesQuery) return false;

          if (activeFilter === 'RECENT') return Boolean(b.lastStudied);
          if (activeFilter === 'NEEDS_REVISION') return b.masteryStatus === 'NEEDS_REVISION';
          if (activeFilter === 'HIGH_PYQ') return b.pyqCount >= 20;

          return true;
        });

      if (books.length === 0) return null;

      return {
        ...cat,
        books,
      };
    }).filter(Boolean) as LibraryCategory[];
  }, [searchQuery, selectedCategory, activeFilter, completedTopicsList, mistakes, resolveTopicId]);

  // Convert to 3D Shelf Definitions
  const shelfDefinitions = useMemo<ShelfDefinition[]>(() => {
    return filteredCategories.map((cat, idx) => ({
      id: cat.id,
      categoryId: cat.id,
      nameEn: cat.nameEn,
      nameTa: cat.nameTa,
      syllabusCode: cat.syllabusCode,
      shelfTag: cat.shelfTag,
      accent: cat.accent,
      shelfY: -idx * 3.6,
      books: cat.books as BookDefinition[],
    }));
  }, [filteredCategories]);

  // Total book count
  const totalBooksCount = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.books.length, 0);
  }, [filteredCategories]);

  // Deterministic Hero / Active Book computation from authentic user progress
  const heroBook = useMemo<BookDefinition | null>(() => {
    // 1. If activeTopicId matches any book, prioritize it
    if (activeTopicId) {
      for (const cat of SMART_LIBRARY_CATEGORIES) {
        const found = cat.books.find(
          (b) =>
            b.id === activeTopicId ||
            b.unitId === activeTopicId ||
            resolveTopicId(b as BookDefinition) === activeTopicId
        );
        if (found) return found as BookDefinition;
      }
    }
    // 2. Otherwise, check for any in-progress or needs-revision book
    for (const cat of SMART_LIBRARY_CATEGORIES) {
      const inProg = cat.books.find(
        (b) => b.masteryStatus === 'IN_PROGRESS' || b.masteryStatus === 'NEEDS_REVISION'
      );
      if (inProg) return inProg as BookDefinition;
    }
    // 3. Fallback to first book on first shelf (Fundamental Rights)
    return (SMART_LIBRARY_CATEGORIES[0]?.books[0] as BookDefinition) || null;
  }, [activeTopicId, resolveTopicId]);

  // Book Selection handler with URL synchronization
  const handleSelectBook = useCallback((book: BookDefinition | null) => {
    if (book) {
      arcadeAudio.play('pop');
    } else {
      arcadeAudio.play('click');
    }
    setSelectedBook(book);
    setIsOpeningBook(false);
    setOpeningProgress(0);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (book) {
        url.searchParams.set('book', book.id);
      } else {
        url.searchParams.delete('book');
      }
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  // Keyboard Accessibility: Escape key exits focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedBook && !isOpeningBook) {
          handleSelectBook(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedBook, isOpeningBook, handleSelectBook]);

  // Proceed directly to Reader or TopicPage from Flyleaf Orientation Gateway
  const handleProceedToStudy = useCallback(
    (book: BookDefinition) => {
      setIsOrientationOpen(false);
      setOrientationBook(null);
      if (book.standards && book.standards.length > 0 && openBookReader) {
        openBookReader(book as LibraryBook);
        return;
      }
      const targetTopicId = resolveTopicId(book);
      if (navigateToTopic) {
        navigateToTopic(book.subjectId, targetTopicId);
      } else {
        setScreen('learn');
      }
    },
    [openBookReader, resolveTopicId, navigateToTopic, setScreen]
  );

  // Primary Action: Trigger 3D Book Opening animation -> Reveal Orientation Flyleaf
  const handleLearn = useCallback(
    (book: BookDefinition) => {
      setIsOpeningBook(true);
      setOrientationBook(book);
      const start = Date.now();
      const duration = 800;
      const animate = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(1, elapsed / duration);
        setOpeningProgress(progress);
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setIsOpeningBook(false);
          setIsOrientationOpen(true);
        }
      };
      requestAnimationFrame(animate);
    },
    []
  );

  const handleReadInReader = useCallback(
    (book: BookDefinition, standard?: string) => {
      if (openBookReader) {
        openBookReader(book as LibraryBook, standard);
      } else {
        setScreen('book-reader');
      }
    },
    [openBookReader, setScreen]
  );

  // Home Shelf & External Deep Link Sync: Auto-select book from URL
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const bookId = params.get('book');
      if (bookId && (!selectedBook || selectedBook.id !== bookId)) {
        for (const cat of SMART_LIBRARY_CATEGORIES) {
          const found = cat.books.find((b) => b.id === bookId);
          if (found) {
            setSelectedBook(found as BookDefinition);
            break;
          }
        }
      }
    }
  }, [selectedBook]);

  // Section 14: HOME → LIBRARY CONTINUITY
  // Auto-focus and open active book when directed from Calm Desk
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const autoOpen = params.get('autoOpen');
      if (autoOpen === '1' && selectedBook && !isOpeningBook) {
        const url = new URL(window.location.href);
        url.searchParams.delete('autoOpen');
        window.history.replaceState({}, '', url.toString());
        handleProceedToStudy(selectedBook);
      }
    }
  }, [selectedBook, isOpeningBook, handleProceedToStudy]);

  // Secondary Action: Topic Practice Drill
  const handlePractice = useCallback(
    (book: BookDefinition) => {
      const targetTopicId = resolveTopicId(book);
      if (startPracticeSession) {
        startPracticeSession({
          mode: 'TOPIC',
          titleEn: `${book.titleEn} Drill`,
          titleTa: `${book.titleTa} பயிற்சி`,
          questionCount: 5,
          topicId: targetTopicId,
        });
      } else {
        setScreen('practice');
      }
    },
    [startPracticeSession, setScreen, resolveTopicId]
  );

  // Secondary Action: Verified Previous Year Questions (PYQs) - Section 15 Continuity
  const handlePyqs = useCallback(
    (book: BookDefinition) => {
      const targetTopicId = resolveTopicId(book);
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        const unitParam = book.unitId ? (book.unitId.startsWith('unit_') ? book.unitId : `unit_${book.unitId}`) : 'unit_5';
        url.searchParams.set('unit', unitParam);
        url.searchParams.set('topic', targetTopicId);
        window.history.replaceState({}, '', url.toString());
      }
      setScreen('pyq-archive');
    },
    [setScreen, resolveTopicId]
  );

  // Secondary Action: Quick Cards (Active Recall SRS Deck)
  const handleFlashcards = useCallback(
    (book: BookDefinition) => {
      const targetTopicId = resolveTopicId(book);
      setFlashcardTopicId(targetTopicId);
    },
    [resolveTopicId]
  );

  // Secondary Action: AI Tutor - Section 16 Contextual Tutoring Continuity
  const handleAiTutor = useCallback(
    (book: BookDefinition) => {
      const targetTopicId = resolveTopicId(book);
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('contextBook', book.titleEn);
        url.searchParams.set('contextUnit', book.unitId || '5');
        url.searchParams.set('contextTopic', targetTopicId);
        window.history.replaceState({}, '', url.toString());
      }
      if (openAiTeacher) {
        openAiTeacher({
          entryPoint: 'SMART_LIBRARY_BOOK',
          bookId: book.id,
          bookTitle: isTamil ? book.titleTa : book.titleEn,
          topicId: targetTopicId,
          topicTitle: isTamil ? book.titleTa : book.titleEn,
          unitId: book.unitId || '5',
          bookState: book.physicalState || book.masteryStatus,
          language: isTamil ? 'ta' : 'en',
        });
      } else {
        setScreen('ai-coach');
      }
    },
    [setScreen, resolveTopicId, openAiTeacher, isTamil]
  );

  // Stage 7B: Smart Library Co-Learning Continuity
  const handleStudyWithOthers = useCallback(
    (book: BookDefinition) => {
      let circleTopicId = 'topic_polity_fundamental_rights';
      if (book.id === 'book-preamble-amendments' || book.id.includes('preamble')) {
        circleTopicId = 'topic_polity_preamble';
      } else if (book.id.includes('tamil') || book.id.includes('thirukkural') || book.categoryId === 'unit8') {
        circleTopicId = 'topic_unit8_thirukkural';
      } else if (book.id.includes('aptitude') || book.id.includes('math') || book.id.includes('time') || book.categoryId === 'aptitude') {
        circleTopicId = 'topic_aptitude_time_work';
      } else if (book.id === 'book-fundamental-rights' || book.categoryId === 'polity') {
        circleTopicId = 'topic_polity_fundamental_rights';
      }

      openStudyCircles({
        topicId: circleTopicId,
        fromBookId: book.id,
        fromBookTitle: isTamil && book.titleTa ? book.titleTa : book.titleEn,
      });
    },
    [openStudyCircles, isTamil]
  );

  const handleWebGLUnavailable = useCallback(() => {
    setWebglSupported(false);
    setViewMode('2D');
  }, []);

  return (
    <div
      className={`smart-library-page ${
        effectiveViewMode === '2D' || !webglSupported ? 'mode-2d' : ''
      }`}
    >
      {/* Top Header Bar */}
      <header className={`smart-library-shelf-nav px-3 sm:px-6 py-3.5 flex flex-col gap-3 flex-shrink-0 ${selectedBook ? 'shelf-nav-minimized' : ''}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                arcadeAudio.play('click');
                goBack ? goBack() : setScreen('home');
              }}
              className="btn-3d-dark flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-gray-200 hover:text-white transition-colors min-h-[44px] min-w-[44px]"
              aria-label="Back to Home"
            >
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">{isTamil ? 'பின்செல்' : 'Back'}</span>
            </button>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-white flex items-center gap-2">
                  <span>{isTamil ? 'அறிவு நூலகம் 2.0' : 'SMART LIBRARY 2.0'}</span>
                </h1>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[var(--accent-gold)]/15 text-[var(--accent-gold)] border border-[var(--accent-gold)]/30">
                  3D SHELVES
                </span>
              </div>
              <p className="text-[11px] text-gray-400 mt-0.5 hidden sm:block">
                {isTamil
                  ? 'அதிகாரப்பூர்வ TNPSC பாடநூல்கள் & தேர்வுக் குறிப்புகள்'
                  : 'Official TNPSC Curriculum Textbooks & Standard Volumes'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* 3D vs 2D View Mode Toggle */}
            {webglSupported && (
              <button
                onClick={() => {
                  arcadeAudio.play('toggle');
                  setViewMode(viewMode === '3D' ? '2D' : '3D');
                }}
                className="btn-3d-dark flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-gray-200 hover:text-white transition-all min-h-[44px]"
                title={viewMode === '3D' ? 'Switch to 2D Shelf Grid' : 'Switch to 3D Physical Shelves'}
                aria-label="Toggle View Mode"
              >
                {viewMode === '3D' ? (
                  <>
                    <LayoutGrid size={14} className="text-gray-400" />
                    <span className="hidden sm:inline">2D Grid</span>
                  </>
                ) : (
                  <>
                    <Box size={14} className="text-[var(--accent-gold)]" />
                    <span className="hidden sm:inline">3D Library</span>
                  </>
                )}
              </button>
            )}

            {/* AI Teacher Shortcut */}
            <button
              onClick={() => {
                arcadeAudio.play('buttonPress');
                setScreen('ai-coach');
              }}
              className="btn-3d-dark flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#FF8585] border-[#B52B32]/40 hover:text-white transition-all min-h-[44px]"
              aria-label="Ask AI Teacher"
            >
              <Sparkles size={14} className="text-[#FF6B6B]" />
              <span className="hidden sm:inline">{isTamil ? 'AI பயிற்றுநர்' : 'AI Teacher'}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Chips (Always accessible with >=44px touch targets) */}
        <div className="shelf-category-chips-row flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs w-full mt-1">
          <button
            onClick={() => handleCategoryChange('ALL')}
            className={`shelf-category-chip ${selectedCategory === 'ALL' ? 'active' : ''}`}
          >
            <span>{isTamil ? 'அனைத்தும்' : 'All Shelves'}</span>
            <span className="text-[10px] opacity-70">({totalBooksCount})</span>
          </button>

          {SMART_LIBRARY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`shelf-category-chip ${selectedCategory === cat.id ? 'active' : ''}`}
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: cat.accent }}
              />
              <span>{isTamil ? cat.nameTa : cat.nameEn}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="smart-library-3d-wrapper flex-1 relative">
        {filteredCategories.length === 0 ? (
          /* Empty / Search Miss State */
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center py-12 px-6 bg-[#121218] rounded-2xl border border-[#22222E] max-w-md">
              <BookOpen size={38} className="mx-auto text-gray-500 mb-3" />
              <h3 className="text-base font-bold text-gray-200">
                {isTamil ? 'உங்கள் நூலகம் காத்திருக்கிறது' : 'Your library is waiting.'}
              </h3>
              <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                {isTamil
                  ? 'தேர்ந்தெடுக்கப்பட்ட பிரிவில் நூல்கள் இல்லை. அனைத்து அலமாரிகளையும் பார்வையிட வடிகட்டியை மீட்டமைக்கவும்.'
                  : 'No physical books match your current search. Explore all syllabus shelves to discover verified study volumes.'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('ALL');
                  setActiveFilter('ALL');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-[var(--accent-gold)] text-black text-xs font-bold min-h-[44px]"
              >
                {isTamil ? 'அனைத்தையும் காட்டு' : 'Reset Filters'}
              </button>
            </div>
          </div>
        ) : effectiveViewMode === '3D' && webglSupported ? (
          /* ==========================================================
             SIGNATURE PHYSICAL 3D LIBRARY (STAGE A, B & C1)
             ========================================================== */
          <div className="relative w-full h-full flex-1 flex flex-col">
            {/* Memory / Return Loop: Hero Book Continue Banner */}
            {heroBook && !selectedBook && !isOpeningBook && (
              <div className="library-hero-continue-bar px-3 sm:px-6 pt-3 pb-1 z-20">
                <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#14141E]/95 border border-[var(--accent-gold,#d6a84f)]/35 backdrop-blur-md shadow-xl">
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-gold,#d6a84f)] animate-pulse flex-shrink-0" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-[var(--accent-gold,#d6a84f)] flex-shrink-0">
                      {isTamil ? 'தொடர்ந்து வாசிக்க' : 'CONTINUE READING'}
                    </span>
                    <span className="text-gray-500">•</span>
                    <span className="text-xs font-bold text-white truncate">
                      {isTamil && heroBook.titleTa ? heroBook.titleTa : heroBook.titleEn}
                    </span>
                    <span className="text-[10px] text-gray-400 hidden sm:inline truncate">
                      ({heroBook.syllabusTag})
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      arcadeAudio.play('buttonPress');
                      handleSelectBook(heroBook);
                    }}
                    className="btn-3d-gold px-3.5 py-1.5 text-black text-xs font-black flex-shrink-0 min-h-[44px] flex items-center gap-1.5 shadow-sm"
                    aria-label={`Continue reading ${heroBook.titleEn}`}
                  >
                    <span>{isTamil ? 'தொடங்கு' : 'Resume'}</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            )}

            <PhysicalLibraryCanvas
              shelves={shelfDefinitions}
              selectedBook={selectedBook}
              onSelectBook={handleSelectBook}
              isTamil={isTamil}
              onWebGLUnavailable={handleWebGLUnavailable}
              isOpening={isOpeningBook}
              openingProgress={openingProgress}
              heroBookId={heroBook?.id}
            />

            {/* Floating Navigation Hint */}
            {!selectedBook && !isOpeningBook && (
              <div className="library-scroll-hint">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)] animate-pulse" />
                <span>
                  {isTamil
                    ? 'புத்தகத்தைத் தொட்டுப் படிக்கவும்  •  அலமாரிகளை உருட்டிப் பார்வையிடவும்'
                    : 'Select any volume to read  •  Scroll or swipe to browse shelves'}
                </span>
              </div>
            )}

            {/* Stage B & C1: Focused Book Hero Panel */}
            {selectedBook && (
              <>
                <div
                  className="library-focus-backdrop"
                  onClick={() => !isOpeningBook && handleSelectBook(null)}
                />
                <BookFocusPanel
                  book={selectedBook}
                  isTamil={isTamil}
                  onClose={() => handleSelectBook(null)}
                  onLearn={handleLearn}
                  onPractice={handlePractice}
                  onPyqs={handlePyqs}
                  onFlashcards={handleFlashcards}
                  onAiTutor={handleAiTutor}
                  onStudyWithOthers={handleStudyWithOthers}
                  onReadInReader={handleReadInReader}
                  isOpening={isOpeningBook}
                />
                {orientationBook && (
                  <BookOrientationModal
                    book={orientationBook}
                    isTamil={isTamil}
                    isOpen={isOrientationOpen}
                    onBeginLearning={() => handleProceedToStudy(orientationBook)}
                    onPractice={handlePractice}
                    onPyqs={handlePyqs}
                    onAiTutor={handleAiTutor}
                    onClose={() => {
                      setIsOrientationOpen(false);
                      setOrientationBook(null);
                      handleSelectBook(null);
                    }}
                  />
                )}
              </>
            )}

          </div>
        ) : (
          /* ==========================================================
             ACCESSIBLE 2D SHELF GRID (FALLBACK & BACKWARD-COMPATIBLE)
             ========================================================== */
          <div className="max-w-5xl mx-auto w-full px-3 sm:px-6 py-6 space-y-10 pb-32">
            {filteredCategories.map((category) => (
              <section key={category.id} className="category-shelf space-y-3">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: category.accent }}
                    />
                    <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
                      {category.nameEn}
                    </h2>
                    <span className="text-xs text-[var(--accent-gold)] hidden sm:inline">
                      • {category.nameTa}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#181822] text-gray-400 border border-[#282835]">
                      {category.syllabusCode}
                    </span>
                    <span className="text-xs text-gray-500">
                      {category.books.length} {isTamil ? 'நூல்கள்' : 'Books'}
                    </span>
                  </div>
                </div>

                <div className="relative pt-4 pb-2">
                  <div className="flex items-end gap-6 overflow-x-auto pb-4 px-2 scrollbar-none">
                    {category.books.map((book) => (
                      <BookItem
                        key={book.id}
                        book={book}
                        isTamil={isTamil}
                        onSelect={(b: LibraryBook) => setSelectedBook(b as unknown as BookDefinition)}
                        isSelected={selectedBook?.id === book.id}
                      />
                    ))}
                  </div>

                  <div
                    className="shelf-ledge w-full h-4 rounded-b-md relative mt-1"
                    style={{
                      background:
                        'linear-gradient(180deg, #2A2A35 0%, #17171F 50%, #0E0E14 100%)',
                      borderTop: '2px solid rgba(255,255,255,0.12)',
                      boxShadow:
                        '0 8px 18px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.2)',
                    }}
                  >
                    <div
                      className="absolute left-6 right-6 bottom-0 h-1 rounded-full opacity-30"
                      style={{ background: category.accent }}
                    />
                  </div>
                </div>
              </section>
            ))}

            {selectedBook && (
              <BookDetailDrawer
                book={selectedBook}
                onClose={() => setSelectedBook(null)}
              />
            )}

            {flashcardTopicId && (
              <QuickCardsModal
                topicId={flashcardTopicId}
                onClose={() => setFlashcardTopicId(null)}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
};
