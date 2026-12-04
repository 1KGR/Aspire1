import React, { useMemo, useState } from 'react';
import { Flame, Search, Sparkles, Repeat, Calendar, BookOpen, ChevronDown, ChevronUp, Play } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  CURRENT_ON_TREND_ITEMS,
  TREND_SECTIONS,
  TrendSectionId,
  TrendTagType,
  TrendItem,
} from '../../data/currentOnTrendData';

export const CurrentOnTrendPage: React.FC = () => {
  const { uiLanguage, setScreen, startPracticeSession } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [selectedSection, setSelectedSection] = useState<TrendSectionId | 'ALL'>('ALL');
  const [selectedTag, setSelectedTag] = useState<TrendTagType | 'ALL'>('ALL');
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleReveal = (id: string) => {
    arcadeAudio.play('pop');
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePracticeItem = (item: TrendItem) => {
    arcadeAudio.play('buttonPress');
    arcadeAudio.haptic('medium');
    startPracticeSession({
      mode: 'TOPIC_PRACTICE',
      titleEn: `On-Trend Drill: ${item.titleEn}`,
      titleTa: `டிரெண்ட் பயிற்சி: ${item.titleTa}`,
      questionCount: 5,
      subject: item.practiceSubject,
      topicId: item.id,
    });
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CURRENT_ON_TREND_ITEMS.filter((item) => {
      if (selectedSection !== 'ALL' && item.section !== selectedSection) return false;
      if (selectedTag !== 'ALL' && item.tag !== selectedTag) return false;
      if (selectedYear !== 'ALL' && item.year !== selectedYear) return false;
      if (!q) return true;
      const haystack = `${item.titleEn} ${item.titleTa} ${item.summaryEn} ${item.summaryTa} ${item.questionEn} ${item.questionTa} ${item.dateLabel}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedSection, selectedTag, selectedYear, searchQuery]);

  const tagMeta = (tag: TrendTagType) => {
    switch (tag) {
      case 'PYQ_BASED':
        return {
          labelEn: 'PYQ Based',
          labelTa: 'முந்தைய வினா (PYQ)',
          bg: '#2EC4B6',
          color: '#000000',
        };
      case 'EXPECTED':
        return {
          labelEn: 'Expected 2027',
          labelTa: 'எதிர்பார்க்கப்படும் 2027',
          bg: '#E09F3E',
          color: '#000000',
        };
      case 'REPEATED':
        return {
          labelEn: 'Repeated',
          labelTa: 'மீண்டும் கேட்கப்பட்டது',
          bg: '#E05A47',
          color: '#FFFFFF',
        };
      case 'DATE_YEAR_CA':
        return {
          labelEn: 'Date & Year CA',
          labelTa: 'தேதி & ஆண்டு CA',
          bg: '#34C77B',
          color: '#000000',
        };
    }
  };

  const visibleSections = useMemo(() => {
    return TREND_SECTIONS.filter((sec) => {
      if (selectedSection !== 'ALL' && sec.id !== selectedSection) return false;
      return filteredItems.some((it) => it.section === sec.id);
    });
  }, [selectedSection, filteredItems]);

  return (
    <div style={{ width: '100%', padding: '0 0 48px 0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Header */}
      <div
        style={{
          padding: '12px 4px 16px 4px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            className="codedex-card"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'var(--accent-gold)',
              color: '#000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Flame size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="codedex-pill codedex-pill-gold" style={{ fontSize: '10px', fontWeight: 900 }}>
                {isTamil ? '8 பாடப் பிரிவுகள் • நேரடித் தொகுப்பு' : '8 SUBJECT SECTIONS • LIVE PULSE'}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700 }}>
                {filteredItems.length} {isTamil ? 'டிரெண்ட் குறிப்புகள்' : 'Active Trend Cards'}
              </span>
            </div>
            <h1
              className="font-headline"
              style={{
                margin: '4px 0 0 0',
                fontSize: '20px',
                fontWeight: 900,
                color: 'var(--text-primary)',
                lineHeight: 1.25,
              }}
            >
              {isTamil
                ? 'தற்போதைய டிரெண்ட் (Current On Trend) — தேர்வுப் போக்கு மையம்'
                : 'Current On Trend — Subject-Wise Exam Pulse'}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            arcadeAudio.play('click');
            setScreen('home');
          }}
          className="codedex-btn codedex-btn-gold"
          style={{ padding: '7px 14px', fontSize: '12px', borderRadius: '10px' }}
        >
          ← {isTamil ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}
        </button>
      </div>

      {/* Lens / Tag + Year + Search Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '12px 14px',
          borderRadius: '14px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        {/* Mode / Tag Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
          {(
            [
              { id: 'ALL', en: 'All Trends', ta: 'அனைத்தும்', icon: <Sparkles size={12} /> },
              { id: 'PYQ_BASED', en: 'PYQ Based', ta: 'PYQ அடிப்படை', icon: <BookOpen size={12} /> },
              { id: 'EXPECTED', en: 'Expected 2027', ta: 'எதிர்பார்ப்பு', icon: <Flame size={12} /> },
              { id: 'REPEATED', en: 'Repeated Qs', ta: 'மீண்டும் வந்தவை', icon: <Repeat size={12} /> },
              { id: 'DATE_YEAR_CA', en: 'Date & Year CA', ta: 'தேதி & ஆண்டு CA', icon: <Calendar size={12} /> },
            ] as const
          ).map((lens) => {
            const active = selectedTag === lens.id;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => {
                  arcadeAudio.play('pop');
                  setSelectedTag(lens.id);
                }}
                className={`codedex-btn ${active ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                style={{
                  padding: '6px 11px',
                  fontSize: '11px',
                  borderRadius: '8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  whiteSpace: 'nowrap',
                }}
              >
                {lens.icon}
                <span>{isTamil ? lens.ta : lens.en}</span>
              </button>
            );
          })}
        </div>

        {/* Year Select + Search */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', flex: '1 1 280px', justifyContent: 'flex-end' }}>
          <select
            value={selectedYear}
            onChange={(e) => {
              arcadeAudio.play('pop');
              setSelectedYear(e.target.value);
            }}
            style={{
              padding: '7px 10px',
              borderRadius: '8px',
              background: 'var(--bg-elevated)',
              border: '1.5px solid var(--border-medium)',
              color: 'var(--text-primary)',
              fontSize: '11.5px',
              fontWeight: 700,
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            <option value="ALL">{isTamil ? 'அனைத்து ஆண்டுகள்' : 'All Years'}</option>
            <option value="2027 Forecast">2027 Forecast</option>
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024 & Earlier">2024 &amp; Earlier</option>
          </select>

          <div style={{ position: 'relative', minWidth: '210px', flex: '1 1 210px', maxWidth: '300px' }}>
            <Search
              size={14}
              style={{
                position: 'absolute',
                left: '11px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
                pointerEvents: 'none',
              }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isTamil ? 'தலைப்பு, சரத்து, ஆண்டு தேடுக...' : 'Search topic, article, year...'}
              style={{
                width: '100%',
                padding: '7px 12px 7px 34px',
                borderRadius: '8px',
                background: 'var(--bg-elevated)',
                border: '1.5px solid var(--border-medium)',
                color: 'var(--text-primary)',
                fontSize: '12px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>
        </div>
      </div>

      {/* 8 Subject Section Quick-Filter Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        <button
          type="button"
          onClick={() => {
            arcadeAudio.play('pop');
            setSelectedSection('ALL');
          }}
          className={`codedex-btn ${selectedSection === 'ALL' ? 'codedex-btn-cyan' : 'codedex-btn-dark'}`}
          style={{ padding: '6px 12px', fontSize: '11.5px', borderRadius: '9999px', whiteSpace: 'nowrap' }}
        >
          {isTamil ? 'அனைத்து 8 பிரிவுகள்' : 'All 8 Sections'}
        </button>
        {TREND_SECTIONS.map((sec) => {
          const active = selectedSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                arcadeAudio.play('pop');
                setSelectedSection(sec.id);
              }}
              className={`codedex-btn ${active ? 'codedex-btn-cyan' : 'codedex-btn-dark'}`}
              style={{
                padding: '6px 12px',
                fontSize: '11.5px',
                borderRadius: '9999px',
                whiteSpace: 'nowrap',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <span>{sec.icon}</span>
              <span>{isTamil ? sec.labelTa : sec.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* Separate Sections Stream */}
      {visibleSections.length === 0 ? (
        <div
          className="codedex-card"
          style={{
            padding: '40px 20px',
            textAlign: 'center',
            background: 'var(--bg-surface)',
            color: 'var(--text-muted)',
            fontSize: '13px',
          }}
        >
          {isTamil ? 'தேர்ந்தெடுத்த வடிகட்டிகளுக்கு பொருத்தமான குறிப்புகள் இல்லை.' : 'No trend cards match the active filters.'}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {visibleSections.map((section) => {
            const sectionItems = filteredItems.filter((it) => it.section === section.id);
            return (
              <section
                key={section.id}
                style={{
                  padding: '16px 18px',
                  borderRadius: '16px',
                  background: 'var(--bg-surface)',
                  border: '1.5px solid var(--border-medium)',
                  borderLeft: `5px solid ${section.accentColor}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                {/* Section Header */}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '22px' }}>{section.icon}</span>
                    <div>
                      <h2
                        className="font-headline"
                        style={{
                          margin: 0,
                          fontSize: '16px',
                          fontWeight: 900,
                          color: 'var(--text-primary)',
                        }}
                      >
                        {isTamil ? section.labelTa : section.labelEn}
                      </h2>
                      <p style={{ margin: '2px 0 0 0', fontSize: '11.5px', color: 'var(--text-muted)' }}>
                        {isTamil ? section.descTa : section.descEn}
                      </p>
                    </div>
                  </div>
                  <span
                    className="codedex-pill"
                    style={{
                      fontSize: '10.5px',
                      fontWeight: 900,
                      background: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                      border: '1.5px solid #000000',
                    }}
                  >
                    {sectionItems.length} {isTamil ? 'குறிப்புகள்' : 'Trends'}
                  </span>
                </div>

                {/* Section Cards Grid */}
                <div className="aspire-grid-2" style={{ gap: '12px' }}>
                  {sectionItems.map((item) => {
                    const tMeta = tagMeta(item.tag);
                    const isRevealed = Boolean(revealedIds[item.id]);
                    return (
                      <div
                        key={item.id}
                        className="codedex-card"
                        style={{
                          padding: '14px 16px',
                          borderRadius: '14px',
                          background: 'var(--bg-elevated)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          gap: '10px',
                        }}
                      >
                        <div>
                          {/* Top Meta Badges */}
                          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '6px', marginBottom: '8px' }}>
                            <span
                              style={{
                                fontSize: '10px',
                                fontWeight: 900,
                                padding: '2px 8px',
                                borderRadius: '9999px',
                                background: tMeta.bg,
                                color: tMeta.color,
                                border: '1.5px solid #000000',
                              }}
                            >
                              {isTamil ? tMeta.labelTa : tMeta.labelEn}
                              {item.repeatCount ? ` (${item.repeatCount}x)` : ''}
                            </span>
                            <span
                              style={{
                                fontSize: '10.5px',
                                fontFamily: 'var(--font-family-mono)',
                                fontWeight: 700,
                                color: 'var(--accent-gold)',
                              }}
                            >
                              📅 {item.dateLabel}
                            </span>
                          </div>

                          {/* Title & Summary */}
                          <h3
                            className="font-headline"
                            style={{
                              margin: '0 0 6px 0',
                              fontSize: '14px',
                              fontWeight: 800,
                              color: 'var(--text-primary)',
                              lineHeight: 1.35,
                            }}
                          >
                            {isTamil ? item.titleTa : item.titleEn}
                          </h3>
                          <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                            {isTamil ? item.summaryTa : item.summaryEn}
                          </p>
                        </div>

                        {/* Interactive Question & Answer Toggle */}
                        <div
                          style={{
                            padding: '10px 12px',
                            borderRadius: '10px',
                            background: 'var(--bg-surface)',
                            border: '1px solid var(--border-subtle)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                          }}
                        >
                          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.45 }}>
                            ❓ {isTamil ? item.questionTa : item.questionEn}
                          </div>

                          {isRevealed && (
                            <div
                              style={{
                                fontSize: '12px',
                                fontWeight: 700,
                                color: 'var(--accent-emerald)',
                                paddingTop: '6px',
                                borderTop: '1px dashed var(--border-medium)',
                              }}
                            >
                              ✅ {isTamil ? item.answerTa : item.answerEn}
                            </div>
                          )}

                          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', paddingTop: '2px' }}>
                            <button
                              type="button"
                              onClick={() => toggleReveal(item.id)}
                              className="codedex-btn codedex-btn-dark"
                              style={{
                                padding: '5px 10px',
                                fontSize: '11px',
                                borderRadius: '8px',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                              }}
                            >
                              {isRevealed ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                              <span>{isRevealed ? (isTamil ? 'விடையை மறை' : 'Hide Answer') : (isTamil ? 'விடை காண்க' : 'Reveal Answer')}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handlePracticeItem(item)}
                              className="codedex-btn codedex-btn-gold"
                              style={{
                                padding: '5px 11px',
                                fontSize: '11px',
                                borderRadius: '8px',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                              }}
                            >
                              <Play size={11} />
                              <span>{isTamil ? 'பயிற்சி செய்க' : 'Quick Drill'}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
