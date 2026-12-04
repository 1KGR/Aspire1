import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  Library,
  Zap,
  PenTool,
  Archive,
  Timer,
  Calendar,
  Award,
  Users,
  User,
  Settings,
  Sparkles,
  Brain,
  Sun,
  Moon,
  BookOpen,
  LogOut,
  Bell,
  Flame,
  ChevronLeft,
  ChevronRight,
  FileText,
  FileCheck2,
  BarChart2,
  Landmark,
  Newspaper,
  MessageSquare,
  WifiOff,
  HardDrive,
  Share2,
} from 'lucide-react';
import { ScreenName } from '../../types';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface DesktopSidebarProps {
  currentScreen: ScreenName;
}

interface NavItem {
  id: ScreenName;
  labelEn: string;
  labelTa: string;
  icon: React.ReactNode;
  badge?: string;
  onClick?: () => void;
}

interface NavGroup {
  groupKey: string;
  titleEn: string;
  titleTa: string;
  items: NavItem[];
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({ currentScreen }) => {
  const {
    setScreen,
    uiLanguage,
    currentUser,
    streakDays,
    xpPoints,
    theme,
    setTheme,
    unreadNotificationCount,
    logoutUser,
    isStudyCirclesOpen,
    setIsStudyCirclesOpen,
    openMockHallTicket,
    openPrintableOmr,
    openStateMerit,
    openThirukkuralVault,
    openTnSchemes,
    openMainsStudio,
    openSamacheerMapping,
    openArchaeology,
    openInterviewBoard,
    openCurrentAffairs,
    openOfflineVault,
    openKnowledgeGraph,
    openMockArena,
    openPeerCohort,
    openTamilEligibility,
    openCutoffPredictor,
    openPyqTrendModal,
    openSpacedRepetition,
    isLowDataMode,
    toggleLowDataMode,
    isSidebarCollapsed,
    toggleSidebar,
  } = useApp();

  const isTamil = uiLanguage === 'ta';

  // Keyboard shortcut: Toggle sidebar with '[' or Ctrl/Cmd + B
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        toggleSidebar();
      } else if (e.key === '[' && !['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleSidebar]);

  // Section 2: Reorganized 5 Conceptual Mental Groups (ASPIRE1 Tactical Architecture)
  const navGroups: NavGroup[] = [
    {
      groupKey: 'MY_WORLD',
      titleEn: 'MY WORLD',
      titleTa: 'என் உலகம்',
      items: [
        {
          id: 'home',
          labelEn: 'My World',
          labelTa: 'என் உலகம்',
          icon: <Compass size={17} />,
        },
        {
          id: 'smart-library',
          labelEn: 'Smart Library',
          labelTa: 'அறிவு நூலகம்',
          icon: <Library size={17} />,
          badge: '3D',
        },
      ],
    },
    {
      groupKey: 'STUDY',
      titleEn: 'STUDY',
      titleTa: 'கற்றல்',
      items: [
        {
          id: 'today',
          labelEn: "Today's Plan",
          labelTa: 'இன்றைய திட்டம்',
          icon: <Zap size={17} />,
          badge: 'QUEST',
        },
        {
          id: 'practice',
          labelEn: 'Practice',
          labelTa: 'பயிற்சி',
          icon: <PenTool size={17} />,
        },
        {
          id: 'pyq-archive',
          labelEn: 'Official PYQs',
          labelTa: 'முந்தைய வினாக்கள்',
          icon: <Archive size={17} />,
        },
        {
          id: 'mock-hub',
          labelEn: 'Mock Test Hub',
          labelTa: 'மாதிரித் தேர்வுகள்',
          icon: <Timer size={17} />,
        },
        {
          id: 'ai-coach',
          labelEn: 'AI Teacher',
          labelTa: 'AI ஆசிரியர்',
          icon: <Sparkles size={17} />,
          badge: '24/7',
          onClick: () => {
            setIsStudyCirclesOpen(false);
            setScreen('ai-coach');
          },
        },
        {
          id: 'thirukkural-vault',
          labelEn: 'Thirukkural Vault',
          labelTa: 'திருக்குறள் பெட்டகம்',
          icon: <BookOpen size={17} />,
          badge: 'Unit 8',
        },
        {
          id: 'tn-schemes',
          labelEn: 'TN Schemes Digest',
          labelTa: 'அரசுத் திட்டங்கள்',
          icon: <Landmark size={17} />,
          badge: 'Unit 9',
        },
        {
          id: 'samacheer-mapping',
          labelEn: 'Samacheer [6–12]',
          labelTa: 'சமச்சீர் கல்வி',
          icon: <Library size={17} />,
          badge: 'Nuggets',
        },
        {
          id: 'archaeology',
          labelEn: 'TN Archaeology',
          labelTa: 'அகழாய்வுகள்',
          icon: <Compass size={17} />,
          badge: 'Unit 8',
        },
        {
          id: 'daily-gazette',
          labelEn: 'Daily Gazette',
          labelTa: 'நடப்பு நிகழ்வுகள்',
          icon: <Newspaper size={17} />,
          badge: 'Daily',
        },
        {
          id: 'offline-vault',
          labelEn: 'Offline Vault',
          labelTa: 'ஆஃப்லைன் களஞ்சியம்',
          icon: <HardDrive size={17} />,
          badge: 'Zero Data',
        },
        {
          id: 'knowledge-graph',
          labelEn: 'Knowledge Graph',
          labelTa: 'அறிவு வரைபடம்',
          icon: <Share2 size={17} />,
          badge: 'Matrix',
        },
        {
          id: 'peer-cohort',
          labelEn: 'Peer Circles',
          labelTa: 'கூட்டுப் படிப்பு',
          icon: <Users size={17} />,
          badge: 'Mains',
        },
        {
          id: 'tamil-eligibility',
          labelEn: 'Tamil Paper I',
          labelTa: 'கட்டாயத் தமிழ்',
          icon: <Award size={17} />,
          badge: '40% Gate',
        },
        {
          id: 'cutoff-predictor',
          labelEn: 'Cutoff Forecaster',
          labelTa: 'கட்-ஆஃப் கணிப்பொறி',
          icon: <BarChart2 size={17} />,
          badge: '69%',
        },
        {
          id: 'pyq-trend',
          labelEn: '12-Yr PYQ Heatmap',
          labelTa: '12-ஆண்டு PYQ வரைபடம்',
          icon: <Flame size={17} />,
          badge: '2014-26',
        },
        {
          id: 'current-on-trend',
          labelEn: 'Current On Trend',
          labelTa: 'தற்போதைய டிரெண்ட்',
          icon: <Flame size={17} />,
          badge: '8-Subj',
        },
        {
          id: 'spaced-repetition',
          labelEn: 'SRS Leitner Revision',
          labelTa: 'லைட்னர் இடைவெளி மீள்பார்வை',
          icon: <Brain size={17} />,
          badge: '5-Box',
        },
      ],
    },
    {
      groupKey: 'EXAM',
      titleEn: 'EXAM',
      titleTa: 'தேர்வு',
      items: [
        {
          id: 'exam-mode',
          labelEn: 'Exam Hall Simulator',
          labelTa: 'தேர்வு அரங்கம்',
          icon: <Timer size={17} />,
        },
        {
          id: 'mock-arena',
          labelEn: 'Mock Arena',
          labelTa: 'மாதிரி அரங்கம்',
          icon: <Award size={17} />,
          badge: 'Live',
        },
        {
          id: 'exam-calendar',
          labelEn: 'Exam Watch',
          labelTa: 'தேர்வு நாட்காட்டி',
          icon: <Calendar size={17} />,
        },
        {
          id: 'exam-readiness',
          labelEn: 'Exam Readiness',
          labelTa: 'தேர்வு தயார்நிலை',
          icon: <Award size={17} />,
        },
        {
          id: 'mains-studio',
          labelEn: 'Mains Studio',
          labelTa: 'முதன்மைத் தேர்வு',
          icon: <PenTool size={17} />,
          badge: 'Group 1/2',
        },
        {
          id: 'interview-board',
          labelEn: 'Interview Board',
          labelTa: 'நேர்முகத் தேர்வு',
          icon: <MessageSquare size={17} />,
          badge: 'Unit 10',
        },
        {
          id: 'state-merit',
          labelEn: 'State Merit [69%]',
          labelTa: 'மாநிலத் தரவரிசை',
          icon: <BarChart2 size={17} />,
          badge: 'Roster',
        },
        {
          id: 'mock-hall-ticket',
          labelEn: 'Mock Hall Ticket',
          labelTa: 'தேர்வுக்கூட அனுமதி',
          icon: <FileText size={17} />,
          badge: 'TNPSC',
        },
        {
          id: 'printable-omr',
          labelEn: '200-Q OMR Sheet',
          labelTa: 'விடைத்தாள் OMR',
          icon: <FileCheck2 size={17} />,
          badge: 'PDF',
        },
      ],
    },
    {
      groupKey: 'TOGETHER',
      titleEn: 'TOGETHER',
      titleTa: 'ஒன்றாக',
      items: [
        {
          id: 'study-circles',
          labelEn: 'Study Circles',
          labelTa: 'படிப்பு வட்டங்கள்',
          icon: <Users size={17} />,
          badge: 'LIVE',
        },
        {
          id: 'group-play',
          labelEn: 'Group Play',
          labelTa: 'குழு விளையாட்டு',
          icon: <Users size={17} />,
          badge: 'ROOM',
        },
      ],
    },
    {
      groupKey: 'ME',
      titleEn: 'ME',
      titleTa: 'சுயவிவரம்',
      items: [
        {
          id: 'profile',
          labelEn: 'Aspirant Identity',
          labelTa: 'அடையாளம்',
          icon: <User size={17} />,
        },
        {
          id: 'settings',
          labelEn: 'Settings & Privacy',
          labelTa: 'அமைப்புகள்',
          icon: <Settings size={17} />,
        },
      ],
    },
  ];

  return (
    <aside
      className={`desktop-sidebar hidden lg:flex flex-col justify-between h-screen max-h-screen sticky top-0 z-50 select-none flex-shrink-0 overflow-hidden ${isSidebarCollapsed ? 'collapsed' : ''}`}
      aria-label="Desktop Navigation"
      style={{
        overflowY: 'hidden',
        overflowX: 'hidden',
        width: isSidebarCollapsed ? '72px' : '264px',
        minWidth: isSidebarCollapsed ? '72px' : '264px',
        maxWidth: isSidebarCollapsed ? '72px' : '264px',
        background: 'var(--sidebar-bg, #0E1424)',
        borderRight: '2.5px solid #000000',
        boxShadow: '3px 0px 0px #000000',
        transition: 'width 0.28s cubic-bezier(0.16, 1, 0.3, 1), min-width 0.28s cubic-bezier(0.16, 1, 0.3, 1), max-width 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Top Brand & Workspace Header */}
      <div
        className="sidebar-header-card flex-shrink-0"
        style={{
          padding: isSidebarCollapsed ? '12px 8px 10px' : '16px 14px 12px',
          borderBottom: '2px solid #000000',
          background: 'var(--sidebar-footer-bg, #0A0F1D)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: isSidebarCollapsed ? 'center' : 'space-between', gap: '8px' }}>
          <div
            className="sidebar-brand-badge"
            onClick={() => {
              arcadeAudio.play('buttonPress');
              if (isSidebarCollapsed) {
                toggleSidebar();
              } else {
                setIsStudyCirclesOpen(false);
                setScreen('home');
              }
            }}
            style={{
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              minWidth: 0,
              textDecoration: 'none',
            }}
            title={isSidebarCollapsed ? (isTamil ? 'பக்கப்பட்டையை விரிக்கவும் (Ctrl+B / [ )' : 'Expand Sidebar (Ctrl+B / [ )') : 'Aspire1 Dashboard'}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                minWidth: '36px',
                minHeight: '36px',
                borderRadius: '10px',
                background: 'var(--bg-elevated, #151C33)',
                border: '2px solid #000000',
                padding: '2px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '2px 2px 0px #000000',
                overflow: 'hidden',
                flexShrink: 0,
                transition: 'transform 0.18s ease',
              }}
            >
              <img
                src="/logo.png"
                alt="Aspire1"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '6px',
                  display: 'block',
                }}
              />
            </div>
            {!isSidebarCollapsed && (
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '16px', fontWeight: 900, fontFamily: 'var(--font-family-headline)', letterSpacing: '-0.02em', color: 'var(--sidebar-text-title, #FFFFFF)', lineHeight: 1.1 }}>
                  Aspire<span style={{ color: 'var(--codedex-gold, #FFC759)' }}>1</span>
                </div>
                <div style={{ fontSize: '10px', color: 'var(--codedex-cyan, #8FDCE7)', fontWeight: 700, marginTop: '2px', fontFamily: 'var(--font-family-label)', letterSpacing: '0.02em' }}>
                  {isTamil ? 'தமிழ்நாடு அரசுப் பணிகள்' : 'TNPSC & Combined'}
                </div>
              </div>
            )}
          </div>
          {!isSidebarCollapsed && (
            <button
              onClick={() => {
                arcadeAudio.play('pop');
                toggleSidebar();
              }}
              className="codedex-btn"
              style={{
                padding: '4px 6px',
                borderRadius: '6px',
                background: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
                border: '1.5px solid var(--card-border, #000000)',
                boxShadow: '1.5px 1.5px 0px #000000',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
              title={isTamil ? 'பக்கப்பட்டையை சுருக்கு ( [ )' : 'Collapse Sidebar ( [ )'}
              aria-label="Collapse Sidebar"
            >
              <ChevronLeft size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Conceptual Groups Navigation */}
      <nav
        className="sidebar-nav-container flex-1 overflow-y-auto overflow-x-hidden"
        aria-label="Syllabus and Tool Destinations"
        style={{
          padding: isSidebarCollapsed ? '8px 6px' : '8px 10px',
          minHeight: 0,
        }}
      >
        {navGroups.map((group) => (
          <div key={group.groupKey} style={{ marginBottom: isSidebarCollapsed ? '4px' : '6px' }}>
            {!isSidebarCollapsed ? (
              <div
                className="sidebar-group-heading"
                style={{
                  fontFamily: isTamil ? 'var(--font-family-tamil)' : 'var(--font-family-label)',
                  letterSpacing: isTamil ? '0.01em' : '0.08em',
                  fontSize: isTamil ? '10.5px' : '10px',
                  fontWeight: 800,
                  color: 'var(--text-muted)',
                  padding: '8px 8px 4px',
                }}
              >
                {isTamil ? group.titleTa : group.titleEn}
              </div>
            ) : (
              <div style={{ height: '1.5px', background: '#000000', margin: '8px 6px 4px' }} />
            )}

            {group.items.map((item) => {
              const isSelected =
                (item.id === ('study-circles' as ScreenName) ? isStudyCirclesOpen : currentScreen === item.id) ||
                (item.id === 'smart-library' && (currentScreen === 'learn' || currentScreen === 'subject' || currentScreen === 'topic' || currentScreen === 'book-reader')) ||
                (item.id === 'practice' && (currentScreen === 'mock-result' || currentScreen === 'practice-session')) ||
                (item.id === 'exam-calendar' && currentScreen === 'exam-details');

              const handleClick = () => {
                arcadeAudio.play('click');
                if (item.onClick) {
                  item.onClick();
                } else {
                  setIsStudyCirclesOpen(false);
                  setScreen(item.id as ScreenName);
                }
              };

              const tooltipLabel = isTamil ? item.labelTa : item.labelEn;

              return (
                <button
                  key={`${group.groupKey}_${item.id}_${item.labelEn}`}
                  onClick={handleClick}
                  className={`sidebar-nav-item ${isSelected ? 'active' : ''}`}
                  title={isSidebarCollapsed ? tooltipLabel : undefined}
                  data-tooltip={tooltipLabel}
                  style={{
                    justifyContent: isSidebarCollapsed ? 'center' : 'space-between',
                    padding: isSidebarCollapsed ? '9px 0' : '8px 10px',
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: isSidebarCollapsed ? 'center' : 'flex-start', gap: isSidebarCollapsed ? 0 : '10px', minWidth: 0, flex: 1 }}>
                    <span
                      className="sidebar-icon"
                      style={{
                        position: 'relative',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isSelected ? 'var(--codedex-gold, #FFC759)' : undefined,
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                      {item.badge && isSidebarCollapsed && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '-3px',
                            right: '-4px',
                            width: '7px',
                            height: '7px',
                            borderRadius: '50%',
                            background: item.badge === 'LIVE' ? '#3BCA6D' : 'var(--codedex-gold, #FFC759)',
                            border: '1.5px solid #0A0F1D',
                            boxShadow: item.badge === 'LIVE' ? '0 0 6px #3BCA6D' : '0 0 6px var(--codedex-gold, #FFC759)',
                          }}
                        />
                      )}
                    </span>
                    {!isSidebarCollapsed && (
                      <span
                        className={isTamil ? 'font-tamil' : undefined}
                        style={{
                          fontSize: isTamil ? '12px' : '12.5px',
                          fontWeight: isSelected ? 800 : 600,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          letterSpacing: isTamil ? '0px' : '-0.01em',
                          lineHeight: isTamil ? 1.4 : 1.25,
                          paddingBlock: isTamil ? '1px' : undefined,
                        }}
                      >
                        {tooltipLabel}
                      </span>
                    )}
                  </div>
                  {item.badge && !isSidebarCollapsed && (
                    <span
                      className="font-mono-numbers"
                      style={{
                        background:
                          item.badge === 'LIVE' || item.badge === 'Live'
                            ? 'var(--status-success-bg)'
                            : item.badge === '3D' || item.badge === 'QUEST'
                            ? 'var(--accent-gold-subtle)'
                            : 'var(--bg-secondary)',
                        color:
                          item.badge === 'LIVE' || item.badge === 'Live'
                            ? 'var(--codedex-green)'
                            : item.badge === '3D' || item.badge === 'QUEST'
                            ? 'var(--accent-gold)'
                            : 'var(--text-muted)',
                        fontWeight: 700,
                        fontSize: '9.5px',
                        padding: '2px 6px',
                        borderRadius: '6px',
                        border:
                          item.badge === 'LIVE' || item.badge === 'Live'
                            ? '1px solid var(--status-success-border)'
                            : item.badge === '3D' || item.badge === 'QUEST'
                            ? '1px solid var(--accent-gold-border)'
                            : '1px solid var(--border-subtle)',
                        letterSpacing: '0.02em',
                        flexShrink: 0,
                        marginLeft: '6px',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom Status, Streak & User Footer (ASPIRE1 Player HUD) */}
      <div
        className="sidebar-footer flex-shrink-0"
        style={{
          marginTop: 'auto',
          padding: isSidebarCollapsed ? '10px 8px 12px' : '12px',
          borderTop: '2px solid #000000',
          background: 'var(--sidebar-footer-bg, #0A0F1D)',
          display: 'flex',
          flexDirection: 'column',
          gap: isSidebarCollapsed ? '6px' : '10px',
          alignItems: isSidebarCollapsed ? 'center' : 'stretch',
        }}
      >
        {isSidebarCollapsed ? (
          <>
            {/* Collapsed Streak Indicator */}
            <div
              className="codedex-btn"
              data-tooltip={`Streak: ${streakDays} days | ${xpPoints} XP`}
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                padding: '6px 4px',
                borderRadius: '8px',
                background: 'var(--sidebar-card-bg)',
                border: '1.5px solid #000000',
                boxShadow: '1.5px 1.5px 0px #000000',
                width: '100%',
                cursor: 'pointer',
              }}
              title={`Streak: ${streakDays} days | XP: ${xpPoints}`}
              onClick={() => {
                arcadeAudio.play('pop');
                setScreen('today');
              }}
            >
              <Flame size={13} style={{ color: 'var(--codedex-red)', flexShrink: 0 }} />
              <span style={{ fontWeight: 900, fontSize: '11px', color: 'var(--sidebar-text-title)' }} className="font-mono-numbers">{streakDays}d</span>
            </div>

            {/* Collapsed Quick Actions: 2-column grid for Alerts & Theme */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', width: '100%' }}>
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  setScreen('notification-center');
                }}
                className="codedex-btn"
                data-tooltip="Notifications"
                style={{
                  position: 'relative',
                  padding: '7px 0',
                  borderRadius: '7px',
                  background: 'var(--sidebar-card-bg)',
                  color: 'var(--text-secondary)',
                  border: '1.5px solid #000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                }}
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell size={14} />
                {unreadNotificationCount > 0 && (
                  <span style={{ position: 'absolute', top: '3px', right: '4px', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--codedex-red)', border: '1px solid #000' }} />
                )}
              </button>

              <button
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  const nextTheme = theme === 'dark' ? 'paper' : theme === 'paper' ? 'light' : 'dark';
                  setTheme(nextTheme);
                }}
                className="codedex-btn"
                data-tooltip={theme === 'dark' ? 'Paper/E-Ink Mode' : theme === 'paper' ? 'Light Mode' : 'Dark Mode'}
                style={{
                  padding: '7px 0',
                  borderRadius: '7px',
                  background: 'var(--sidebar-card-bg)',
                  color: 'var(--text-secondary)',
                  border: '1.5px solid #000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  width: '100%',
                }}
                title={theme === 'dark' ? 'Switch to Paper Mode' : theme === 'paper' ? 'Switch to Light' : 'Switch to Dark'}
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? (
                  <BookOpen size={14} style={{ color: 'var(--codedex-gold)' }} />
                ) : theme === 'paper' ? (
                  <Sun size={14} style={{ color: 'var(--accent-gold)' }} />
                ) : (
                  <Moon size={14} style={{ color: 'var(--codedex-cyan)' }} />
                )}
              </button>
            </div>

            {/* Collapsed User Avatar */}
            {currentUser && (
              <div
                onClick={() => {
                  arcadeAudio.play('click');
                  setScreen('profile');
                }}
                data-tooltip={`${currentUser.name} (${currentUser.email || 'Aspirant'})`}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'var(--codedex-gold, #FFC759)',
                  border: '2px solid #000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                  color: '#000000',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  cursor: 'pointer',
                  marginTop: '2px',
                  flexShrink: 0,
                }}
                title={`${currentUser.name} (${currentUser.email || 'Aspirant'})`}
              >
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
            )}
          </>
        ) : (
          <>
            {/* Streak & XP Metric Bar (ASPIRE1 HUD Badges) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '6px' }}>
              <div
                className="codedex-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 8px',
                  borderRadius: '8px',
                  background: 'var(--sidebar-card-bg)',
                  border: '1.5px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  arcadeAudio.play('pop');
                  setScreen('today');
                }}
              >
                <Flame size={14} style={{ color: 'var(--codedex-red)', flexShrink: 0 }} />
                <span style={{ fontWeight: 900, color: 'var(--sidebar-text-title)', fontSize: '11px' }} className="font-mono-numbers">{streakDays}d</span>
                <span style={{ fontSize: isTamil ? '10px' : '9.5px', color: 'var(--text-muted)', lineHeight: 1.3 }}>{isTamil ? 'தொடர்' : 'Streak'}</span>
              </div>
              <div
                className="codedex-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 8px',
                  borderRadius: '8px',
                  background: 'var(--sidebar-card-bg)',
                  border: '1.5px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                  fontSize: '12px',
                }}
              >
                <Award size={14} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                <span style={{ fontWeight: 900, color: 'var(--accent-gold)', fontSize: '11px' }} className="font-mono-numbers">{xpPoints}</span>
                <span style={{ fontSize: '9.5px', color: 'var(--text-muted)' }}>XP</span>
              </div>
            </div>

            {/* Notifications & Theme Quick Switch */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', paddingTop: '2px' }}>
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  setScreen('notification-center');
                }}
                className="codedex-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: isTamil ? '10.5px' : '11px',
                  fontWeight: 700,
                  background: 'var(--sidebar-card-bg)',
                  color: 'var(--text-secondary)',
                  padding: '5px 10px',
                  borderRadius: '7px',
                  border: '1.5px solid #000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                  minHeight: '34px',
                  lineHeight: 1.3,
                  cursor: 'pointer',
                  flex: 1,
                  justifyContent: 'center',
                }}
                title="Notifications"
              >
                <Bell size={13} style={{ flexShrink: 0 }} />
                <span style={{ whiteSpace: 'nowrap' }}>{isTamil ? 'அறிவிப்பு' : 'Alerts'}</span>
                {unreadNotificationCount > 0 && (
                  <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--codedex-red)', color: '#FFF', fontSize: '9px', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #000', flexShrink: 0 }}>
                    {unreadNotificationCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  const nextTheme = theme === 'dark' ? 'paper' : theme === 'paper' ? 'light' : 'dark';
                  setTheme(nextTheme);
                }}
                className="codedex-btn"
                style={{
                  padding: '6px',
                  borderRadius: '7px',
                  background: 'var(--sidebar-card-bg)',
                  color: 'var(--text-secondary)',
                  border: '1.5px solid #000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                  minHeight: '34px',
                  minWidth: '34px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
                title={theme === 'dark' ? 'Switch to Paper Mode' : theme === 'paper' ? 'Switch to Light' : 'Switch to Dark'}
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? (
                  <BookOpen size={14} style={{ color: 'var(--codedex-gold)' }} />
                ) : theme === 'paper' ? (
                  <Sun size={14} style={{ color: 'var(--accent-gold)' }} />
                ) : (
                  <Moon size={14} style={{ color: 'var(--codedex-cyan)' }} />
                )}
              </button>

              <button
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  toggleLowDataMode();
                }}
                className="codedex-btn"
                style={{
                  padding: '6px',
                  borderRadius: '7px',
                  color: isLowDataMode ? 'var(--codedex-green)' : 'var(--text-secondary)',
                  background: isLowDataMode ? 'var(--status-success-bg)' : 'var(--sidebar-card-bg)',
                  border: isLowDataMode ? '1.5px solid var(--codedex-green)' : '1.5px solid #000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                  minHeight: '34px',
                  minWidth: '34px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
                title={isLowDataMode ? 'Low Data Rural Mode: Active (Savings ~82%)' : 'Enable Low Data Rural Mode'}
                aria-label="Toggle Low Data Mode"
              >
                <WifiOff size={14} style={{ color: isLowDataMode ? 'var(--codedex-green)' : 'var(--text-secondary)' }} />
              </button>
            </div>

            {/* Aspirant Identity Card */}
            {currentUser && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', paddingTop: '8px', borderTop: '1px solid var(--border-subtle)' }}>
                <div
                  onClick={() => {
                    arcadeAudio.play('click');
                    setScreen('profile');
                  }}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden', cursor: 'pointer', flex: 1, minWidth: 0 }}
                  title={`${currentUser.name} (${currentUser.email || 'Aspirant Explorer'})`}
                >
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--codedex-gold)', color: '#111114', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', flexShrink: 0, border: '1.5px solid #000000', boxShadow: '1.5px 1.5px 0px #000000' }}>
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ overflow: 'hidden', minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: '11.5px', fontWeight: 800, color: 'var(--sidebar-text-title)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', lineHeight: 1.25 }}>{currentUser.name}</div>
                    <div style={{ fontSize: '9.5px', color: 'var(--codedex-cyan)', fontWeight: 700, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', marginTop: '1px' }}>{currentUser.email || 'Aspirant Explorer'}</div>
                  </div>
                </div>
                <button
                  onClick={logoutUser}
                  className="codedex-btn"
                  style={{ padding: '6px', borderRadius: '6px', background: 'var(--sidebar-card-bg)', color: 'var(--text-muted)', border: '1.5px solid #000000', boxShadow: '1.5px 1.5px 0px #000000', cursor: 'pointer', minHeight: '30px', minWidth: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                  title="Sign Out"
                  aria-label="Sign Out"
                >
                  <LogOut size={13} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
};
