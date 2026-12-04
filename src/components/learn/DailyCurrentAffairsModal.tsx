import React, { useState, useMemo } from 'react';
import {
  Newspaper,
  Calendar,
  Sparkles,
  Printer,
  ChevronRight,
  AlertTriangle,
  Award,
  BookOpen,
  Filter,
  CheckCircle2,
  XCircle,
  HelpCircle,
  X,
  Zap,
  BookmarkCheck,
  Send,
  RotateCcw,
} from 'lucide-react';
import {
  DAILY_CURRENT_AFFAIRS_ITEMS,
  DAILY_CURRENT_AFFAIRS_MCQS,
  CurrentAffairsCategory,
  CurrentAffairsItem,
  CurrentAffairsMcq,
} from '../../data/currentAffairsData';

interface DailyCurrentAffairsModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const DailyCurrentAffairsModal: React.FC<DailyCurrentAffairsModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const [activeTab, setActiveTab] = useState<'digest' | 'speedDrill'>('digest');
  const [selectedCategory, setSelectedCategory] = useState<CurrentAffairsCategory | 'ALL'>('ALL');
  const [activeLang, setActiveLang] = useState<'ta' | 'en'>('ta');
  const [selectedItemId, setSelectedItemId] = useState<string>(
    DAILY_CURRENT_AFFAIRS_ITEMS[0].id
  );

  // Speed drill quiz states
  const [drillAnswers, setDrillAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D' | 'E'>>({});
  const [isDrillSubmitted, setIsDrillSubmitted] = useState<boolean>(false);

  const filteredItems: CurrentAffairsItem[] = useMemo(() => {
    if (selectedCategory === 'ALL') return DAILY_CURRENT_AFFAIRS_ITEMS;
    return DAILY_CURRENT_AFFAIRS_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem: CurrentAffairsItem = useMemo(() => {
    return (
      DAILY_CURRENT_AFFAIRS_ITEMS.find((item) => item.id === selectedItemId) ||
      DAILY_CURRENT_AFFAIRS_ITEMS[0]
    );
  }, [selectedItemId]);

  if (!isOpen && !asPage) return null;

  const categories: { id: CurrentAffairsCategory | 'ALL'; labelEn: string; labelTa: string }[] = [
    { id: 'ALL', labelEn: 'All Categories', labelTa: 'அனைத்துப் பகுதிகள்' },
    { id: 'TN_GOVERNANCE', labelEn: 'TN Governance', labelTa: 'தமிழ்நாடு ஆளுமை' },
    { id: 'ENVIRONMENT', labelEn: 'Environment', labelTa: 'சுற்றுச்சூழல்' },
    { id: 'SCIENCE_TECH', labelEn: 'Science & ISRO', labelTa: 'அறிவியல் & இஸ்ரோ' },
    { id: 'ECONOMY', labelEn: 'Economy', labelTa: 'பொருளாதாரம்' },
    { id: 'AWARDS_CULTURE', labelEn: 'Culture & Awards', labelTa: 'பண்பாடு & விருதுகள்' },
  ];

  const handleSelectOption = (mcqId: string, opt: 'A' | 'B' | 'C' | 'D' | 'E') => {
    if (isDrillSubmitted) return;
    setDrillAnswers((prev) => ({ ...prev, [mcqId]: opt }));
  };

  const handleResetDrill = () => {
    setDrillAnswers({});
    setIsDrillSubmitted(false);
  };

  const calculateDrillScore = () => {
    let score = 0;
    DAILY_CURRENT_AFFAIRS_MCQS.forEach((mcq) => {
      if (drillAnswers[mcq.id] === mcq.correctOption) {
        score++;
      }
    });
    return score;
  };

  const handlePrint = () => {
    if (typeof window === 'undefined') return;
    const printWin = window.open('', '_blank', 'width=900,height=700');
    if (!printWin) {
      window.print();
      return;
    }
    const isTa = activeLang === 'ta';
    const rows = DAILY_CURRENT_AFFAIRS_ITEMS.map(
      (item, idx) => `
      <div style="margin-bottom:14px;padding:12px 14px;border:1.5px solid #1e293b;border-radius:8px;page-break-inside:avoid;">
        <div style="font-size:11px;font-weight:700;color:#b45309;text-transform:uppercase;margin-bottom:4px;">
          #${idx + 1} • ${isTa ? item.categoryNameTa : item.categoryNameEn} • ${item.date} • ${item.syllabusTag}
        </div>
        <div style="font-size:15px;font-weight:800;color:#0f172a;margin-bottom:4px;">
          ${isTa ? item.titleTa : item.titleEn}
        </div>
        <div style="font-size:13px;color:#334155;line-height:1.5;margin-bottom:6px;">
          ${isTa ? item.summaryTa : item.summaryEn}
        </div>
        <ul style="margin:0;padding-left:18px;font-size:12px;color:#1e293b;line-height:1.45;">
          ${(isTa ? item.corePointsTa : item.corePointsEn).map((pt) => `<li>${pt}</li>`).join('')}
        </ul>
      </div>`
    ).join('');

    printWin.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Aspire1 Monthly Current Affairs One-Liner Digest</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; padding: 28px; color: #0f172a; max-width: 820px; margin: 0 auto; }
    @media print { body { padding: 12px; } }
  </style>
</head>
<body>
  <div style="border-bottom:3px solid #0f172a;padding-bottom:10px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:flex-end;">
    <div>
      <div style="font-size:11px;font-weight:800;letter-spacing:0.08em;color:#b45309;">ASPIRE1 TNPSC & TNUSRB GAZETTE</div>
      <h1 style="margin:4px 0 0;font-size:20px;">${isTa ? 'மாதாந்திர நடப்பு நிகழ்வுகள் ஒன்-லைனர் தொகுப்பு (PDF)' : 'Monthly Current Affairs One-Liner Digest (PDF)'}</h1>
    </div>
    <div style="font-size:11px;color:#475569;font-weight:600;">${DAILY_CURRENT_AFFAIRS_ITEMS.length} ${isTa ? 'முக்கிய செய்திகள்' : 'High-Yield Capsules'}</div>
  </div>
  ${rows}
</body>
</html>`);
    printWin.document.close();
    printWin.focus();
    setTimeout(() => {
      printWin.print();
    }, 250);
  };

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
        backdropFilter: 'blur(12px)',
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
        className={asPage ? '' : 'codedex-card-raised'}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: asPage ? '100%' : '1320px',
          maxHeight: asPage ? 'none' : '95vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          display: 'flex',
          flexDirection: 'column',
          background: asPage ? 'transparent' : 'linear-gradient(180deg, #0A1324 0%, #060B14 100%)',
          border: asPage ? 'none' : '3px solid #000000',
          borderRadius: asPage ? '0px' : '18px',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          overflow: asPage ? 'visible' : 'hidden',
          color: '#F1F5F9',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        }}
      >
        {/* HEADER BAR */}
        <div
          style={{
            padding: '16px 24px',
            borderBottom: '3px solid #000000',
            background: 'linear-gradient(90deg, #0C1830 0%, #162444 100%)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #4F46E5 100%)',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                flexShrink: 0,
              }}
            >
              <Newspaper style={{ width: '22px', height: '22px', strokeWidth: 2.5 }} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: '11px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: '#2563EB',
                    color: '#FFFFFF',
                    fontWeight: 900,
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  DAILY GAZETTE CAPSULE
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    color: '#CBD5E1',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Calendar style={{ width: '13px', height: '13px', color: '#60A5FA' }} />
                  18 October 2026
                </span>
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: '19px',
                  fontWeight: 900,
                  letterSpacing: '-0.3px',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                தினசரி நடப்பு நிகழ்வுகள் & அரசிதழ் சுருக்கம்
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#93C5FD',
                    borderLeft: '2px solid #000000',
                    paddingLeft: '10px',
                  }}
                >
                  DIPR Tamil Nadu & Central High-Yield Digest
                </span>
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {/* Monthly One-Liner PDF Digest */}
            <button
              type="button"
              onClick={handlePrint}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 12px',
                borderRadius: '8px',
                background: '#D9A74A',
                color: '#000000',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                fontSize: '12px',
                fontWeight: 800,
                cursor: 'pointer',
              }}
              title={activeLang === 'ta' ? 'மாதாந்திர ஒன்-லைனர் PDF அச்சிடு' : 'Print Monthly One-Liner PDF'}
            >
              <Printer size={14} />
              <span>{activeLang === 'ta' ? 'மாதாந்திர ஒன்-லைனர் PDF' : 'Monthly One-Liner PDF'}</span>
            </button>

            {/* Language Toggle */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                background: '#070D18',
                borderRadius: '8px',
                padding: '3px',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                gap: '2px',
              }}
            >
              <button
                onClick={() => setActiveLang('ta')}
                className={activeLang === 'ta' ? "codedex-btn codedex-btn-cyan" : "codedex-btn codedex-btn-dark"}
                style={{
                  padding: '4px 10px',
                  borderRadius: '5px',
                  fontSize: '11.5px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  border: 'none',
                  boxShadow: 'none',
                }}
              >
                தமிழ்
              </button>
              <button
                onClick={() => setActiveLang('en')}
                className={activeLang === 'en' ? "codedex-btn codedex-btn-cyan" : "codedex-btn codedex-btn-dark"}
                style={{
                  padding: '4px 10px',
                  borderRadius: '5px',
                  fontSize: '11.5px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  border: 'none',
                  boxShadow: 'none',
                }}
              >
                English
              </button>
            </div>

            {/* View Mode Tabs */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                background: '#070D18',
                borderRadius: '8px',
                padding: '3px',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                gap: '4px',
              }}
            >
              <button
                onClick={() => setActiveTab('digest')}
                className={activeTab === 'digest' ? "codedex-btn codedex-btn-cyan" : "codedex-btn codedex-btn-dark"}
                style={{
                  padding: '5px 12px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  border: 'none',
                  boxShadow: 'none',
                }}
              >
                {activeLang === 'ta' ? 'அரசிதழ் குறிப்புகள்' : 'Gazette Digest'}
              </button>
              <button
                onClick={() => setActiveTab('speedDrill')}
                className={activeTab === 'speedDrill' ? "codedex-btn codedex-btn-gold" : "codedex-btn codedex-btn-dark"}
                style={{
                  padding: '5px 12px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  border: 'none',
                  boxShadow: 'none',
                }}
              >
                <Zap style={{ width: '13px', height: '13px', color: '#000000' }} />
                {activeLang === 'ta' ? '5 வினா பயிற்சி' : 'Speed Drill (5 MCQs)'}
              </button>
            </div>

            {/* Print Action */}
            <button
              onClick={handlePrint}
              className="codedex-btn codedex-btn-dark"
              style={{
                padding: '8px',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#60A5FA',
              }}
              title="Print Daily 1-Page Summary"
            >
              <Printer style={{ width: '16px', height: '16px' }} />
            </button>

            {asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-cyan font-headline"
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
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
                <span>{activeLang === 'ta' ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
              </button>
            )}

            {/* Close Button */}
            {!asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-dark"
                style={{
                  padding: '8px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                aria-label="Close Modal"
              >
                <X style={{ width: '18px', height: '18px' }} />
              </button>
            )}
          </div>
        </div>

        {/* CATEGORY FILTER STRIP (For Digest View) */}
        {activeTab === 'digest' && (
          <div
            style={{
              padding: '10px 24px',
              background: '#08101E',
              borderBottom: '3px solid #000000',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              overflowX: 'auto',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontSize: '11px',
                color: '#94A3B8',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                flexShrink: 0,
                marginRight: '4px',
              }}
            >
              <Filter style={{ width: '13px', height: '13px', color: '#60A5FA' }} />
              பிரிவு:
            </span>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={isSelected ? "codedex-btn codedex-btn-cyan" : "codedex-btn codedex-btn-dark"}
                  style={{
                    padding: '5px 14px',
                    borderRadius: '8px',
                    fontSize: '11.5px',
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                  }}
                >
                  {activeLang === 'ta' ? cat.labelTa : cat.labelEn}
                </button>
              );
            })}
          </div>
        )}

        {/* MAIN BODY CONTENT */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
          {activeTab === 'digest' ? (
            /* DIGEST SPLIT VIEW: LIST & ACTIVE CAPSULE DOSSIER */
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(320px, 400px) 1fr',
                gap: '20px',
              }}
            >
              {/* LEFT: Capsule Article List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    color: '#94A3B8',
                    textTransform: 'uppercase',
                    letterSpacing: '0.8px',
                    marginBottom: '2px',
                  }}
                >
                  {activeLang === 'ta' ? 'இன்றைய முக்கிய தலைப்புகள்' : 'Today’s High-Yield Capsules'} (
                  {filteredItems.length})
                </span>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {filteredItems.map((item) => {
                    const isCur = item.id === selectedItemId;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedItemId(item.id)}
                        className="codedex-card"
                        style={{
                          padding: '14px 16px 14px 18px',
                          borderRadius: '12px',
                          border: isCur ? '3px solid #38BDF8' : '3px solid #000000',
                          background: isCur ? '#142548' : '#0B1426',
                          boxShadow: isCur ? '5px 5px 0px #38BDF8' : '3px 3px 0px #000000',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                          flexShrink: 0,
                          position: 'relative',
                        }}
                      >
                        {/* 3D Capsule Spine Edge */}
                        <div
                          style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: '6px',
                            backgroundColor: isCur ? '#38BDF8' : '#334155',
                            borderRadius: '8px 0 0 8px',
                            boxShadow: 'inset -1px 0 2px rgba(0,0,0,0.6)',
                          }}
                        />

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '10.5px' }}>
                          <span
                            style={{
                              padding: '2px 8px',
                              borderRadius: '5px',
                              background: '#1E293B',
                              color: '#93C5FD',
                              fontWeight: 800,
                              border: '1.5px solid #000000',
                              boxShadow: '1px 1px 0px #000000',
                            }}
                          >
                            {activeLang === 'ta' ? item.categoryNameTa : item.categoryNameEn}
                          </span>
                          <span style={{ color: '#94A3B8', fontFamily: 'monospace', fontWeight: 700 }}>{item.date}</span>
                        </div>
                        <h4
                          style={{
                            margin: 0,
                            fontSize: '13px',
                            fontWeight: 800,
                            color: '#FFFFFF',
                            lineHeight: 1.45,
                          }}
                        >
                          {activeLang === 'ta' ? item.titleTa : item.titleEn}
                        </h4>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontSize: '11px',
                            color: '#94A3B8',
                            marginTop: '2px',
                          }}
                        >
                          <span style={{ color: '#34D399', fontFamily: 'monospace', fontSize: '10.5px', fontWeight: 700 }}>
                            {item.syllabusTag}
                          </span>
                          <ChevronRight
                            style={{
                              width: '14px',
                              height: '14px',
                              color: isCur ? '#38BDF8' : '#64748B',
                              transform: isCur ? 'translateX(2px)' : 'none',
                              transition: 'transform 0.2s',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT: Detailed Capsule Dossier & Trap Box */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div
                  className="codedex-card"
                  style={{
                    padding: '20px',
                    borderRadius: '14px',
                    background: '#0D172A',
                    border: '3px solid #000000',
                    boxShadow: '6px 6px 0px #000000',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    flexShrink: 0,
                  }}
                >
                  {/* Article Header */}
                  <div
                    style={{
                      borderBottom: '2px solid #000000',
                      paddingBottom: '14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', fontSize: '12px' }}>
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: '6px',
                          background: '#2563EB',
                          color: '#FFFFFF',
                          fontWeight: 900,
                          border: '2px solid #000000',
                          boxShadow: '2px 2px 0px #000000',
                        }}
                      >
                        {activeLang === 'ta'
                          ? activeItem.categoryNameTa
                          : activeItem.categoryNameEn}
                      </span>
                      <span style={{ color: '#94A3B8', fontFamily: 'monospace', fontSize: '11px', fontWeight: 700 }}>
                        {activeItem.date}
                      </span>
                    </div>

                    <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.4 }}>
                      {activeLang === 'ta' ? activeItem.titleTa : activeItem.titleEn}
                    </h3>

                    {/* Source Citation */}
                    <div
                      className="codedex-card"
                      style={{
                        fontSize: '11.5px',
                        color: '#FDE68A',
                        fontFamily: 'monospace',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: '#070D18',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        border: '2px solid #000000',
                        boxShadow: '2px 2px 0px #000000',
                      }}
                    >
                      <BookmarkCheck style={{ width: '14px', height: '14px', color: '#F59E0B', flexShrink: 0 }} />
                      <span>
                        <strong>Source:</strong> {activeItem.sourceCitation}
                      </span>
                    </div>
                  </div>

                  {/* Summary Paragraph */}
                  <p
                    className="codedex-card"
                    style={{
                      margin: 0,
                      fontSize: '13px',
                      color: '#E2E8F0',
                      lineHeight: 1.6,
                      background: '#08101E',
                      padding: '14px',
                      borderRadius: '10px',
                      border: '2px solid #000000',
                      boxShadow: '2px 2px 0px #000000',
                      fontWeight: 500,
                    }}
                  >
                    {activeLang === 'ta' ? activeItem.summaryTa : activeItem.summaryEn}
                  </p>

                  {/* Core High-Yield Bullet Points */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <h4
                      style={{
                        margin: 0,
                        fontSize: '11.5px',
                        fontWeight: 900,
                        color: '#93C5FD',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Sparkles style={{ width: '14px', height: '14px', color: '#60A5FA' }} />
                      {activeLang === 'ta'
                        ? 'தேர்வுக்கான முக்கியக் குறிப்புகள் (Core Facts)'
                        : 'Core Exam Dimensions'}
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {(activeLang === 'ta'
                        ? activeItem.corePointsTa
                        : activeItem.corePointsEn
                      ).map((pt, pIdx) => (
                        <div
                          key={pIdx}
                          className="codedex-card"
                          style={{
                            padding: '12px 14px',
                            borderRadius: '8px',
                            background: '#081122',
                            border: '2px solid #000000',
                            boxShadow: '2px 2px 0px #000000',
                            fontSize: '12.5px',
                            color: '#E2E8F0',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                          }}
                        >
                          <span
                            style={{
                              width: '22px',
                              height: '22px',
                              borderRadius: '999px',
                              background: '#2563EB',
                              color: '#FFFFFF',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '10px',
                              fontWeight: 900,
                              flexShrink: 0,
                              marginTop: '2px',
                              border: '1px solid #000000',
                            }}
                          >
                            {pIdx + 1}
                          </span>
                          <span style={{ lineHeight: 1.55, fontWeight: 500 }}>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* EXAMINER TRAP ALERT BOX */}
                  <div
                    className="codedex-card"
                    style={{
                      padding: '14px 16px',
                      borderRadius: '10px',
                      background: 'rgba(225, 29, 72, 0.18)',
                      border: '2px solid #000000',
                      boxShadow: '4px 4px 0px #F43F5E',
                      color: '#FECDD3',
                      fontSize: '12px',
                      display: 'flex',
                      gap: '12px',
                    }}
                  >
                    <AlertTriangle style={{ width: '20px', height: '20px', flexShrink: 0, color: '#FB7185', marginTop: '2px' }} />
                    <div>
                      <strong style={{ display: 'block', color: '#FDA4AF', fontWeight: 900, marginBottom: '4px', fontSize: '12px' }}>
                        {activeLang === 'ta'
                          ? 'தேர்வாணையர் பொறி (TNPSC Examiner Trap Alert):'
                          : 'TNPSC Examiner Trap Alert:'}
                      </strong>
                      <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.6, color: '#FFE4E6', fontWeight: 500 }}>
                        {activeLang === 'ta'
                          ? activeItem.examinerTrapTa
                          : activeItem.examinerTrapEn}
                      </p>
                    </div>
                  </div>

                  {/* Syllabus Citation Footer */}
                  <div
                    style={{
                      fontSize: '11px',
                      color: '#94A3B8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderTop: '2px solid #000000',
                      paddingTop: '8px',
                      fontFamily: 'monospace',
                    }}
                  >
                    <span>Syllabus: {activeItem.syllabusTag}</span>
                    <span style={{ color: '#34D399', fontWeight: 800 }}>
                      Prelims & Mains High-Probability
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* SPEED DRILL (5 MCQs) TAB */
            <div style={{ maxWidth: '960px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div
                className="codedex-card"
                style={{
                  padding: '16px 20px',
                  borderRadius: '12px',
                  background: '#161F38',
                  border: '3px solid #000000',
                  boxShadow: '5px 5px 0px #000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 900, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Zap style={{ width: '16px', height: '16px', color: '#F59E0B' }} />
                    {activeLang === 'ta'
                      ? 'தினசரி 5 வினாக்கள் வேகப் பயிற்சி (Daily 5-Question Drill)'
                      : 'Daily 5-Question Speed Drill'}
                  </h3>
                  <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#CBD5E1', fontWeight: 600 }}>
                    {activeLang === 'ta'
                      ? 'இன்றைய அரசிதழ் தகவல்களை அடிப்படையாகக் கொண்ட மாதிரித் தேர்வு.'
                      : 'High-yield prelims-standard questions with official Option E.'}
                  </p>
                </div>

                {isDrillSubmitted ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '22px', fontWeight: 900, color: '#FCD34D', fontFamily: 'monospace' }}>
                        {calculateDrillScore()} / {DAILY_CURRENT_AFFAIRS_MCQS.length}
                      </span>
                      <span style={{ display: 'block', fontSize: '10px', color: '#94A3B8', fontWeight: 700 }}>Score</span>
                    </div>
                    <button
                      onClick={handleResetDrill}
                      className="codedex-btn codedex-btn-dark"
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
                      <RotateCcw style={{ width: '14px', height: '14px' }} />
                      {activeLang === 'ta' ? 'மீண்டும் செய்' : 'Retake'}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsDrillSubmitted(true)}
                    className="codedex-btn codedex-btn-gold"
                    style={{
                      padding: '9px 20px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      cursor: 'pointer',
                    }}
                  >
                    <Send style={{ width: '14px', height: '14px' }} />
                    {activeLang === 'ta' ? 'விடைகளைச் சமர்ப்பி' : 'Submit Answers'}
                  </button>
                )}
              </div>

              {/* MCQ Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {DAILY_CURRENT_AFFAIRS_MCQS.map((mcq, idx) => {
                  const userAnswer = drillAnswers[mcq.id];
                  const isCorrect = userAnswer === mcq.correctOption;
                  return (
                    <div
                      key={mcq.id}
                      className="codedex-card"
                      style={{
                        padding: '18px 20px',
                        borderRadius: '12px',
                        background: '#0D172A',
                        border: '3px solid #000000',
                        boxShadow: '5px 5px 0px #000000',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                        <span
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '999px',
                            background: '#2563EB',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '11px',
                            fontWeight: 900,
                            flexShrink: 0,
                            marginTop: '2px',
                            border: '1px solid #000000',
                          }}
                        >
                          {idx + 1}
                        </span>
                        <h4
                          style={{
                            margin: 0,
                            flex: 1,
                            fontSize: '13.5px',
                            fontWeight: 800,
                            color: '#FFFFFF',
                            lineHeight: 1.5,
                          }}
                        >
                          {activeLang === 'ta' ? mcq.questionTa : mcq.questionEn}
                        </h4>
                      </div>

                      {/* Options Grid */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
                        {(['A', 'B', 'C', 'D', 'E'] as const).map((optKey) => {
                          const optText =
                            activeLang === 'ta' ? mcq.optionsTa[optKey] : mcq.optionsEn[optKey];
                          const isSelected = userAnswer === optKey;
                          const isThisCorrect = isDrillSubmitted && optKey === mcq.correctOption;
                          const isThisWrong = isDrillSubmitted && isSelected && !isCorrect;

                          let btnBg = '#070E1A';
                          let btnBorder = '2px solid #000000';
                          let btnShadow = '3px 3px 0px #000000';
                          let btnColor = '#CBD5E1';

                          if (isSelected && !isDrillSubmitted) {
                            btnBg = '#1E3A8A';
                            btnBorder = '2px solid #000000';
                            btnShadow = '3px 3px 0px #38BDF8';
                            btnColor = '#FFFFFF';
                          } else if (isThisCorrect) {
                            btnBg = '#064E3B';
                            btnBorder = '2px solid #000000';
                            btnShadow = '3px 3px 0px #10B981';
                            btnColor = '#A7F3D0';
                          } else if (isThisWrong) {
                            btnBg = '#881337';
                            btnBorder = '2px solid #000000';
                            btnShadow = '3px 3px 0px #F43F5E';
                            btnColor = '#FECDD3';
                          }

                          return (
                            <button
                              key={optKey}
                              onClick={() => handleSelectOption(mcq.id, optKey)}
                              disabled={isDrillSubmitted}
                              className="codedex-btn"
                              style={{
                                padding: '12px 14px',
                                borderRadius: '8px',
                                border: btnBorder,
                                background: btnBg,
                                color: btnColor,
                                boxShadow: btnShadow,
                                textAlign: 'left',
                                fontSize: '12.5px',
                                cursor: isDrillSubmitted ? 'default' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '10px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span
                                  style={{
                                    width: '22px',
                                    height: '22px',
                                    borderRadius: '999px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontFamily: 'monospace',
                                    fontSize: '11px',
                                    fontWeight: 900,
                                    border: '1.5px solid #000000',
                                    background: isSelected ? '#38BDF8' : '#1E293B',
                                    color: isSelected ? '#000000' : '#E2E8F0',
                                  }}
                                >
                                  {optKey}
                                </span>
                                <span style={{ lineHeight: 1.45, fontWeight: isSelected || isThisCorrect ? 800 : 500 }}>
                                  {optText}
                                </span>
                              </div>
                              {isDrillSubmitted && isThisCorrect && (
                                <CheckCircle2 style={{ width: '16px', height: '16px', color: '#34D399', flexShrink: 0 }} />
                              )}
                              {isDrillSubmitted && isThisWrong && (
                                <XCircle style={{ width: '16px', height: '16px', color: '#F43F5E', flexShrink: 0 }} />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Explanation Box (Visible After Submission) */}
                      {isDrillSubmitted && (
                        <div
                          className="codedex-card"
                          style={{
                            marginTop: '8px',
                            padding: '14px',
                            borderRadius: '8px',
                            background: '#070E1A',
                            border: '2px solid #000000',
                            boxShadow: '3px 3px 0px #000000',
                            fontSize: '12px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                padding: '2px 8px',
                                borderRadius: '5px',
                                fontSize: '10px',
                                fontWeight: 900,
                                background: isCorrect ? '#064E3B' : '#881337',
                                color: isCorrect ? '#A7F3D0' : '#FECDD3',
                                border: '1.5px solid #000000',
                              }}
                            >
                              {isCorrect ? 'சரியான விடை (+15 XP)' : 'தவறான விடை'}
                            </span>
                            <span style={{ fontSize: '11px', color: '#FCD34D', fontFamily: 'monospace', fontWeight: 800 }}>
                              Correct Option: {mcq.correctOption}
                            </span>
                          </div>
                          <p style={{ margin: 0, color: '#E2E8F0', lineHeight: 1.6, fontWeight: 500 }}>
                            {activeLang === 'ta' ? mcq.explanationTa : mcq.explanationEn}
                          </p>
                          <span style={{ fontSize: '10.5px', color: '#94A3B8', fontFamily: 'monospace', marginTop: '2px', fontWeight: 600 }}>
                            Citation: {mcq.citation}
                          </span>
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

