import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';
import { SamacheerCitation, SamacheerCitationService } from '../../services/samacheerCitationService';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';

export interface SamacheerCitationBadgeProps {
  conceptQuery: string;
  subjectQuery?: string;
  className?: string;
  showExcerptDefault?: boolean;
}

export const SamacheerCitationBadge: React.FC<SamacheerCitationBadgeProps> = ({
  conceptQuery,
  subjectQuery,
  className = '',
  showExcerptDefault = false,
}) => {
  const { learningLanguage, setScreen, openBookReader } = useApp();
  const isTamil = learningLanguage === 'ta';
  const [expanded, setExpanded] = useState<boolean>(showExcerptDefault);

  const citation = SamacheerCitationService.getCitation(conceptQuery, subjectQuery);
  if (!citation) return null;

  return (
    <div
      className={`rounded-xl border-2 border-black transition-all duration-200 overflow-hidden ${
        expanded
          ? 'bg-[#151C33] shadow-[4px_4px_0px_#000000]'
          : 'bg-[#0E1424] hover:bg-[#151C33] shadow-[2px_2px_0px_#000000]'
      } ${className}`}
    >
      {/* Badge Header Row */}
      <div
        onClick={() => {
          arcadeAudio.play('toggle');
          setExpanded((prev) => !prev);
        }}
        className="px-3.5 py-2.5 flex items-center justify-between gap-2.5 cursor-pointer select-none"
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded-md bg-[#982B1C]/20 border border-[#982B1C]/50 flex items-center justify-center text-[#E55353] flex-shrink-0">
            <ShieldCheck size={14} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-mono text-[9px] uppercase px-1.5 py-0.2 rounded font-black tracking-wider bg-[#982B1C]/20 text-[#FF8585] border border-[#982B1C]/30">
                TNSCERT OFFICIAL
              </span>
              <span className="text-[11px] font-bold text-gray-200 truncate">
                {isTamil ? citation.subjectTa : citation.subjectEn} ({citation.standard})
              </span>
              <span className="font-mono text-[10px] text-[#D6A84F] font-bold">
                {citation.pageRange}
              </span>
            </div>
            <div className="text-[10px] text-gray-400 truncate mt-0.5">
              {isTamil ? citation.chapterTitleTa : citation.chapterTitleEn}
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-label={expanded ? 'Collapse citation' : 'Expand citation'}
          className="text-gray-400 hover:text-white p-1 rounded transition-colors flex-shrink-0"
        >
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* Expanded Provenance Details */}
      {expanded && (
        <div className="px-3.5 pb-3.5 pt-1 border-t border-white/5 space-y-2.5 text-xs text-gray-300">
          {/* Official Gazette / Book Citation */}
          <div className="bg-black/30 p-2.5 rounded-lg border border-white/5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9.5px] font-black uppercase text-[#D6A84F] tracking-wider flex items-center gap-1">
                <BookOpen size={11} />
                {isTamil ? 'அரசுப் பாடநூல் விவரக்குறிப்பு' : 'Official Curriculum Reference'}
              </span>
              <span className="font-mono text-[9px] text-emerald-400 font-bold">
                100% VERIFIED
              </span>
            </div>
            <div className="text-[11px] text-gray-200 font-medium">
              {citation.officialGazetteRef}
            </div>
          </div>

          {/* Verbatim Excerpt */}
          <div className="border-l-2 border-[#D6A84F] pl-2.5 py-0.5 space-y-1">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
              {isTamil ? 'பாடநூல் மூல வாசகம் (Textbook Excerpt):' : 'Verbatim Source Text:'}
            </div>
            <blockquote className="text-[11.5px] italic text-gray-200 leading-relaxed m-0">
              "{isTamil ? citation.verbatimExcerptTa : citation.verbatimExcerptEn}"
            </blockquote>
          </div>

          {/* Exam Frequency & Yield Note */}
          <div className="flex items-center justify-between gap-3 pt-1 flex-wrap">
            <div className="flex items-center gap-1.5 text-[10.5px] text-amber-300">
              <Sparkles size={12} className="flex-shrink-0" />
              <span>{isTamil ? citation.examRelevanceNoteTa : citation.examRelevanceNoteEn}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('buttonPress');
                setScreen('smart-library');
              }}
              className="px-2.5 py-1 rounded-md text-[10.5px] font-bold bg-[#D6A84F]/15 hover:bg-[#D6A84F]/25 text-[#D6A84F] border border-[#D6A84F]/30 flex items-center gap-1 transition-all ml-auto"
            >
              <ExternalLink size={11} />
              <span>{isTamil ? '3D நூலகத்தில் பார்க்க' : 'View in 3D Shelf'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
