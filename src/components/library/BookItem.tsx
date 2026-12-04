import React from 'react';
import { LibraryBook } from '../../data/smartLibraryData';
import { Bookmark, Star, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

interface BookItemProps {
  book: LibraryBook;
  isTamil: boolean;
  onSelect: (book: LibraryBook) => void;
  isSelected?: boolean;
}

export const BookItem: React.FC<BookItemProps> = ({
  book,
  isTamil,
  onSelect,
  isSelected = false,
}) => {
  const getStatusBadge = () => {
    switch (book.masteryStatus) {
      case 'MASTERED':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            <CheckCircle2 size={10} />
            {isTamil ? 'முழுமை' : 'Mastered'}
          </span>
        );
      case 'STRONG':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-extrabold bg-[var(--accent-gold)]/15 text-[var(--accent-gold)] border border-[var(--accent-gold)]/30">
            <Star size={10} />
            {book.masteryScore ? `${book.masteryScore}%` : (isTamil ? 'வலுவானது' : 'Strong')}
          </span>
        );
      case 'NEEDS_REVISION':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#B52B32]/20 text-[#FF6B6B] border border-[#B52B32]/40">
            <AlertCircle size={10} />
            {isTamil ? 'மறுபார்வை' : 'Needs Revision'}
          </span>
        );
      case 'IN_PROGRESS':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <Clock size={10} />
            {book.masteryScore ? `${book.masteryScore}%` : (isTamil ? 'பயில்கிறது' : 'In Progress')}
          </span>
        );
      case 'NOT_STARTED':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-[#1F1F24] text-gray-400 border border-[#2A2A32]">
            {isTamil ? 'தொடங்கவில்லை' : 'Not Started'}
          </span>
        );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(book);
    }
  };

  return (
    <div
      className="book-wrapper flex-shrink-0 cursor-pointer select-none group focus:outline-none"
      onClick={() => onSelect(book)}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`${book.titleEn}, ${isTamil ? book.titleTa : ''}, ${book.masteryStatus}`}
      style={{
        perspective: '900px',
        width: '160px',
        height: '245px',
      }}
    >
      {/* 3D Transformable Book Element */}
      <div
        className={`book-3d relative w-full h-full rounded-r-xl rounded-l-sm transition-all duration-300 ease-out ${
          isSelected
            ? 'ring-2 ring-[var(--accent-gold)] shadow-[0_12px_28px_rgba(214,168,79,0.35)] -translate-y-3'
            : 'group-hover:-translate-y-2 group-hover:shadow-[0_12px_24px_rgba(0,0,0,0.6)] group-focus-visible:ring-2 group-focus-visible:ring-[var(--accent-gold)]'
        }`}
        style={{
          transformStyle: 'preserve-3d',
          transform: isSelected
            ? 'rotateY(0deg) translateZ(10px)'
            : 'rotateY(-12deg)',
          background: `linear-gradient(135deg, ${book.spineColor} 0%, #15151A 100%)`,
          border: `1px solid ${isSelected ? 'var(--accent-gold)' : 'rgba(255,255,255,0.08)'}`,
          boxShadow: 'inset 3px 0 6px rgba(0,0,0,0.6), -4px 6px 12px rgba(0,0,0,0.4)',
        }}
      >
        {/* Physical Spine Emboss on Left Edge */}
        <div
          className="absolute left-0 top-0 bottom-0 w-4 rounded-l-sm flex flex-col items-center justify-between py-3 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(255,255,255,0.05) 50%, rgba(0,0,0,0.7) 100%)',
            borderRight: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div className="w-1.5 h-6 rounded-full bg-[var(--accent-gold)]/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <div className="w-1.5 h-6 rounded-full bg-[var(--accent-gold)]/40" />
        </div>

        {/* Ribbon Bookmark Accent */}
        <div
          className="absolute top-0 right-4 w-3 h-7 rounded-b-sm pointer-events-none shadow-sm"
          style={{
            background: book.coverAccent || 'var(--accent-gold)',
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)',
          }}
        />

        {/* Book Face / Cover Content */}
        <div className="pl-6 pr-3.5 pt-4 pb-3 flex flex-col justify-between h-full">
          {/* Top Syllabus Tag & Category Badge */}
          <div>
            <div className="text-[9px] font-extrabold tracking-wider uppercase text-[var(--accent-gold)] truncate mb-1">
              {book.syllabusTag}
            </div>

            {/* Title (Dual Language) */}
            <h4 className="text-xs font-bold text-white line-clamp-2 leading-snug group-hover:text-[var(--accent-gold)] transition-colors">
              {book.titleEn}
            </h4>
            <div className="text-[11px] font-tamil text-gray-400 line-clamp-1 mt-0.5">
              {book.titleTa}
            </div>
          </div>

          {/* Book Mid-section: PYQ / Chapter Count */}
          <div className="my-2 py-1.5 px-2 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between text-[10px]">
            <span className="text-gray-400 font-medium">
              {book.totalChapters} {isTamil ? 'அத்தியாயம்' : 'Ch'}
            </span>
            <span className="font-extrabold text-[var(--accent-gold)]">
              {book.pyqCount} PYQ
            </span>
          </div>

          {/* Bottom Status Pill */}
          <div className="pt-1 flex items-center justify-between">
            {getStatusBadge()}
          </div>
        </div>

        {/* 3D Page Depth Edge (Right Side) */}
        <div
          className="absolute right-0 top-1 bottom-1 w-1.5 pointer-events-none rounded-r-sm"
          style={{
            background: 'repeating-linear-gradient(to bottom, #E8E5DD 0px, #C5C2BA 2px, #E8E5DD 4px)',
            opacity: 0.25,
          }}
        />
      </div>

      {/* Book Shadow on Shelf */}
      <div
        className="w-11/12 mx-auto h-2 rounded-full mt-1.5 transition-all duration-300"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.65) 0%, transparent 70%)',
          transform: isSelected ? 'scale(1.2)' : 'scale(1)',
        }}
      />
    </div>
  );
};
