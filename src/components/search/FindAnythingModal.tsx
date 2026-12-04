import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { SMART_LIBRARY_BOOKS } from '../../data/smartLibraryData';
import { SUBJECT_DETAILS_MAP } from '../../data/learningData';
import { TAMIZHI_CANONICAL_UNITS } from '../../data/pyqSyllabusData';
import {
  Search,
  BookOpen,
  Zap,
  Clock,
  RotateCcw,
  Sparkles,
  ArrowRight,
  X,
  Compass,
  Layers,
  Flame,
  Award,
  ShieldAlert,
  GraduationCap,
} from 'lucide-react';

interface FindAnythingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCircles?: () => void;
}

export type FilterTab = 'ALL' | 'BLITZ' | 'MATERIALS' | 'EXAMS' | 'PYQ' | 'AI_TEACHER';

export interface SearchResultItem {
  id: string;
  category: 'LEARN' | 'BOOK' | 'PRACTICE' | 'REVISE' | 'QUICK_INTENT' | 'BLITZ' | 'MATERIAL' | 'EXAM' | 'AI_TEACHER';
  tab: FilterTab;
  titleEn: string;
  titleTa: string;
  subtitleEn: string;
  subtitleTa: string;
  badge: string;
  accent: string;
  speedBadge?: string;
  action: () => void;
}

export const FindAnythingModal: React.FC<FindAnythingModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    uiLanguage,
    setScreen,
    navigateToTopic,
    startLearningSession,
    startPracticeSession,
    completedTopicsList = [],
    mistakes = [],
    openAiTeacher,
    openBookReader,
    setIsAttendingUpcomingExam,
  } = useApp();

  const isTamil = uiLanguage === 'ta';
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveTab('ALL');
      setSelectedIndex(0);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Global keyboard shortcuts (Cmd+K / Ctrl+K and ESC)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Tab Definitions (Rapid Speed Drills + AspirantSync Study Materials)
  const TABS: { id: FilterTab; labelEn: string; labelTa: string; icon: string }[] = [
    { id: 'ALL', labelEn: 'All', labelTa: 'அனைத்தும்', icon: '🔥' },
    { id: 'BLITZ', labelEn: 'Speed Drills', labelTa: 'விரைவுப் பயிற்சி', icon: '⚡' },
    { id: 'MATERIALS', labelEn: 'Study Materials', labelTa: 'பாடக் குறிப்புகள்', icon: '📚' },
    { id: 'EXAMS', labelEn: 'Exam Categories', labelTa: 'தேர்வு வகைகள்', icon: '🏛️' },
    { id: 'PYQ', labelEn: 'Official PYQs', labelTa: 'முந்தைய வினாக்கள்', icon: '📜' },
    { id: 'AI_TEACHER', labelEn: 'AI Teacher', labelTa: 'AI ஆசிரியர்', icon: '🤖' },
  ];

  // Compute results merging AspirantSync syllabus + Speed Drill sprints
  const allItems = useMemo<SearchResultItem[]>(() => {
    const q = query.toLowerCase().trim();
    const items: SearchResultItem[] = [];

    // =========================================================================
    // 1. SPEED DRILLS & ARCADE SPRINTS (60s Timers, Combo, Negative Shield)
    // =========================================================================
    const blitzDrills: SearchResultItem[] = [
      {
        id: 'blitz-60s-polity',
        category: 'BLITZ',
        tab: 'BLITZ',
        titleEn: '⚡ 60-Second Speed Blitz: Fundamental Rights & Writs',
        titleTa: '⚡ 60-நொடி மின்னல் வேகம்: அடிப்படை உரிமைகள் & பேராணைகள்',
        subtitleEn: 'High-octane 10-question speed drill • Instant combo multiplier & XP bonus',
        subtitleTa: '10 வினாக்கள் கொண்ட தீவிர வேகப் பயிற்சி • காம்போ பெருக்கம் மற்றும் கூடுதல் XP',
        badge: '60s BLITZ',
        speedBadge: '🔥 2.0x XP',
        accent: '#EF4444',
        action: () => {
          onClose();
          setScreen('group-play');
        },
      },
      {
        id: 'blitz-combo-unit8',
        category: 'BLITZ',
        tab: 'BLITZ',
        titleEn: '🎯 Combo Accuracy Streak: Unit 8 Tamil Society & Sangam Era',
        titleTa: '🎯 தொடர் துல்லிய வேகம்: அலகு 8 தமிழ் சமுதாய வரலாறு',
        subtitleEn: 'Answer without breaking your streak • Unlock negative mark immunity',
        subtitleTa: 'பிழையின்றி தொடர் துல்லியத்தை பராமரித்து கேடயம் பெறுங்கள்',
        badge: 'STREAK COMBO',
        speedBadge: '🛡️ SHIELD ACTIVE',
        accent: '#F59E0B',
        action: () => {
          onClose();
          setScreen('group-play');
        },
      },
      {
        id: 'blitz-negative-shield-aptitude',
        category: 'BLITZ',
        tab: 'BLITZ',
        titleEn: '🛡️ Negative Mark Shield: Aptitude Mental Ability Sprint',
        titleTa: '🛡️ எதிர்மறை மதிப்பெண் தடுப்பு: கணித விரைவுப் பயிற்சி',
        subtitleEn: 'Practice rapid 50/50 option elimination • Master Time, Work & Percentage',
        subtitleTa: 'நேரம் மற்றும் வேலை குறுக்குவழி சூத்திரங்கள் • விரைவு தீர்வு முறை',
        badge: 'SHIELD SPRINT',
        speedBadge: '⏱️ 20s/Q',
        accent: '#10B981',
        action: () => {
          onClose();
          setScreen('group-play');
        },
      },
      {
        id: 'blitz-trap-buster-polity',
        category: 'BLITZ',
        tab: 'BLITZ',
        titleEn: '⚠️ Trap Buster Blitz: Article 32 vs 226 Examiner Traps',
        titleTa: '⚠️ பொறி உடைக்கும் பயிற்சி: சரத்து 32 vs 226 தேர்வுப் பொறிகள்',
        subtitleEn: 'Bust the most repeated confusing options set by TNPSC examiners',
        subtitleTa: 'TNPSC தேர்வாணையம் அமைக்கும் பொதுவான குழப்ப வினாக்களை வெல்லுங்கள்',
        badge: 'TRAP BUSTER',
        speedBadge: '🧠 DEEP RECALL',
        accent: '#B52B32',
        action: () => {
          onClose();
          setScreen('group-play');
        },
      },
    ];

    // =========================================================================
    // 2. ASPIRANTSYNC.COM INSPIRED STUDY MATERIALS & CANONICAL COMPENDIUMS
    // =========================================================================
    const studyMaterials: SearchResultItem[] = [
      {
        id: 'mat-tamil-part-a',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📚 General Tamil — Part A: Grammar (இலக்கணம் Complete Guide)',
        titleTa: '📚 பொதுத்தமிழ் — பகுதி அ: இலக்கணம் முழு கையேடு',
        subtitleEn: 'Samacheer Kalvi 6th-12th Grammar • எழுத்து, சொல், பொருள், யாப்பு, அணி',
        subtitleTa: 'சமச்சீர் கல்வி 6-12ஆம் வகுப்பு இலக்கணம் • அனைத்து விதிகளும் தொகுப்பு',
        badge: 'PART A GRAMMAR',
        accent: '#D6A84F',
        action: () => {
          onClose();
          const book = SMART_LIBRARY_BOOKS.find((b) => b.id === 'book-general-tamil-master') || SMART_LIBRARY_BOOKS[0];
          openBookReader(book, '10th', 'ch-10-unit-1');
        },
      },
      {
        id: 'mat-tamil-part-b',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📚 General Tamil — Part B: Literature (இலக்கியம் Master Compendium)',
        titleTa: '📚 பொதுத்தமிழ் — பகுதி ஆ: இலக்கியம் முதன்மைக் குறிப்புகள்',
        subtitleEn: 'Thirukkural, Eight Anthologies (எட்டுத்தொகை), Ten Idylls (பத்துப்பாட்டு)',
        subtitleTa: 'திருக்குறள், பதினெண்கீழ்க்கணக்கு, ஐம்பெருங்காப்பியங்கள் முழு உரை',
        badge: 'PART B LITERATURE',
        accent: '#D6A84F',
        action: () => {
          onClose();
          const book = SMART_LIBRARY_BOOKS.find((b) => b.id === 'book-general-tamil-master') || SMART_LIBRARY_BOOKS[0];
          openBookReader(book, '10th', 'ch-10-unit-2');
        },
      },
      {
        id: 'mat-tamil-part-c',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📚 General Tamil — Part C: Tamil Scholars & Contributions (அறிஞர்கள்)',
        titleTa: '📚 பொதுத்தமிழ் — பகுதி இ: தமிழ் அறிஞர்களும் தமிழ்த் தொண்டும்',
        subtitleEn: 'Bharathiyar, Bharathidasan, U.Ve.Sa, Periyar, Maraimalai Adigal',
        subtitleTa: 'பாரதியார், பாரதிதாசன், உ.வே.சா, பெரியார், மறைமலையடிகள் குறிப்புகள்',
        badge: 'PART C SCHOLARS',
        accent: '#D6A84F',
        action: () => {
          onClose();
          const book = SMART_LIBRARY_BOOKS.find((b) => b.id === 'book-general-tamil-master') || SMART_LIBRARY_BOOKS[0];
          openBookReader(book, '9th', 'ch-9-unit-1');
        },
      },
      {
        id: 'mat-polity-master',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📖 Indian Polity & Constitution Master Study Notes (Samacheer 10th & 11th)',
        titleTa: '📖 இந்திய ஆட்சியியல் & அரசியலமைப்பு முதன்மைக் குறிப்புகள் (10 & 11)',
        subtitleEn: 'Preamble, Fundamental Rights, DPSP, Parliament, Judiciary & Amendments',
        subtitleTa: 'முகப்புரை, அடிப்படை உரிமைகள், வழிகாட்டு நெறிமுறைகள், நாடாளுமன்றம்',
        badge: 'POLITY NOTES',
        accent: '#3B82F6',
        action: () => {
          onClose();
          navigateToTopic('indian-polity', 'fundamental-rights');
        },
      },
      {
        id: 'mat-unit8-tamil-society',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🏛️ Unit 8: History, Culture, Heritage & Socio-Political Movements in TN',
        titleTa: '🏛️ அலகு 8: தமிழ்நாட்டின் வரலாறு, மரபு, பண்பாடு & இயக்கங்கள்',
        subtitleEn: 'Keezhadi, Sangam Era, Thirukkural Governance, Justice Party, Self-Respect',
        subtitleTa: 'கீழடி அகழாய்வு, திருக்குறள் நிர்வாகம், நீதிக்கட்சி மற்றும் சுயமரியாதை இயக்கம்',
        badge: 'UNIT 8 NOTES',
        accent: '#10B981',
        action: () => {
          onClose();
          navigateToTopic('tamil-society', 'sangam-age-archaeology');
        },
      },
      {
        id: 'mat-unit9-admin',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📊 Unit 9: Development Administration in Tamil Nadu (Schemes & HDI)',
        titleTa: '📊 அலகு 9: தமிழகத்தில் வளர்ச்சி நிர்வாகம் (திட்டங்கள் & மனிதவள குறியீடு)',
        subtitleEn: 'e-Governance, Social Justice, Health & Education Indicators, Welfare Schemes',
        subtitleTa: 'மின்-ஆளுகை, சமூக நீதி, கல்வி மற்றும் சுகாதாரக் குறியீடுகள், அரசு நலத்திட்டங்கள்',
        badge: 'UNIT 9 NOTES',
        accent: '#8B5CF6',
        action: () => {
          onClose();
          navigateToTopic('tn-admin', 'e-governance');
        },
      },
      {
        id: 'mat-aptitude-shortcuts',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🔢 Aptitude & Mental Ability: 15-Second Shortcuts & Formulas Cheatsheet',
        titleTa: '🔢 கணிதம் & நுண்ணறிவு: 15-நொடி குறுக்குவழி சூத்திரங்கள் கையேடு',
        subtitleEn: 'HCF/LCM, Simple/Compound Interest, Time & Work, Mensuration 2D/3D',
        subtitleTa: 'மீ.சி.ம/மீ.பொ.வ, எளிய/கூட்டு வட்டி, காலம் & வேலை, பரப்பளவு மற்றும் கனஅளவு',
        badge: 'MATH FORMULAS',
        accent: '#EC4899',
        action: () => {
          onClose();
          navigateToTopic('aptitude', 'time-and-work');
        },
      },
      {
        id: 'mat-samacheer-box-facts',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '★ Samacheer Kalvi "Do You Know?" (உங்களுக்குத் தெரியுமா?) Box-Facts Vault',
        titleTa: '★ சமச்சீர் கல்வி "உங்களுக்குத் தெரியுமா?" பெட்டகத் தகவல்கள்',
        subtitleEn: 'High-yield textbook box nuggets across 6th–12th • Official examiner trap highlights',
        subtitleTa: '6 முதல் 12-ஆம் வகுப்பு வரை உள்ள பாட பெட்டித் தகவல்கள் • உடனடி தேர்வுப் பொறி வழிகாட்டி',
        badge: 'BOX FACTS',
        accent: '#FFC759',
        action: () => {
          onClose();
          setScreen('box-facts');
        },
      },
      {
        id: 'mat-otr-pstm-eligibility',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📜 Official TNPSC OTR, PSTM & 200-Point Communal Roster Calculator',
        titleTa: '📜 அதிகாரப்பூர்வ OTR, PSTM & இனச்சுழற்சி தகுதி கால்குலேட்டர்',
        subtitleEn: 'Statutory eligibility check under Rule 12(d) & TN Act 30/2020 • All Group posts',
        subtitleTa: 'விதி 12(d) மற்றும் தமிழ்நாடு சட்டம் 30/2020 தகுதி கணிப்பு • வயது மற்றும் PSTM சரிபார்ப்பு',
        badge: 'OTR & PSTM',
        accent: '#8FDCE7',
        action: () => {
          onClose();
          setScreen('otr-eligibility');
        },
      },
      {
        id: 'mat-admin-tamil-glossary',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🏛️ Official Administrative Tamil Glossary & Grammar Traps (ஆட்சிச்சொல்)',
        titleTa: '🏛️ அதிகாரப்பூர்வ ஆட்சிச்சொல் அகராதி & இலக்கணப் பொறிகள்',
        subtitleEn: 'TN Gazette administrative translations & High-Yield General Tamil 100/100 rules',
        subtitleTa: 'அரசு அரசிதழ் கலைச்சொற்கள் & பொதுத்தமிழ் சந்திப்பிழை, மரபுச்சொற்கள் விதிகள்',
        badge: 'ADMIN TAMIL',
        accent: '#3BCA6D',
        action: () => {
          onClose();
          setScreen('admin-tamil');
        },
      },
      {
        id: 'mat-aptitude-shortcuts',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '⚡ TNPSC Aptitude 25/25 Shortcuts & 15-Second Speed Studio',
        titleTa: '⚡ கணிதம் 25/25 குறுக்குவழிகள் & 15 நொடி வேகப் பயிற்சி',
        subtitleEn: 'Time & Work, CI/SI difference, Clock angles & mental math tricks with timer',
        subtitleTa: 'காலம் & வேலை, கூட்டுவட்டி வித்தியாசம், கடிகாரக் கோணம் சூத்திரங்கள் & டைமர்',
        badge: 'APTITUDE 25/25',
        accent: '#3B82F6',
        action: () => {
          onClose();
          setScreen('aptitude-shortcuts');
        },
      },
      {
        id: 'mat-key-challenge-drafter',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '⚖️ Official TNPSC Answer Key Objection Drafter & Provenance Vault',
        titleTa: '⚖️ தற்காலிக விடைக்குறிப்பு ஆட்சேபனை மனு தயாரிப்பான் & அரசு பாடநூல் சான்றாதாரங்கள்',
        subtitleEn: 'Draft statutory representation letters with exact TNSCERT page & edition citations',
        subtitleTa: 'பாடநூல் பதிப்பு ஆண்டு & பக்க எண்களுடன் அதிகாரப்பூர்வ மறுப்பு மனு தயாரிப்பு',
        badge: 'KEY CHALLENGE',
        accent: '#F59E0B',
        action: () => {
          onClose();
          setScreen('key-challenge');
        },
      },
      {
        id: 'mat-counseling-advisor',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🧭 TNPSC Department Counseling & Post Preference Advisor (TNMS)',
        titleTa: '🧭 TNPSC துறை கலந்தாய்வு & பணி முன்னுரிமை வழிகாட்டி (TNMS)',
        subtitleEn: 'Department promotion ladders, work-life balance & native district transfer rules',
        subtitleTa: 'துறை பதவி உயர்வு ஏணிப்படி, பணிச்சூழல் மதிப்பீடு மற்றும் பணியிட மாறுதல் வழிகாட்டி',
        badge: 'COUNSELING',
        accent: '#06B6D4',
        action: () => {
          onClose();
          setScreen('counseling-advisor');
        },
      },
      {
        id: 'mat-cv-checklist',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📋 TNPSC Certificate Verification (CV) & Dossier Readiness Checklist',
        titleTa: '📋 TNPSC சான்றிதழ் சரிபார்ப்பு ஆவண வழிகாட்டி & தயார்நிலை பட்டியல்',
        subtitleEn: 'Mandatory Annexures I-V, issuing authority rules & fatal rejection trap alerts',
        subtitleTa: 'அரசு படிவங்கள் 1-5, வழங்கும் அதிகாரிகள் மற்றும் நிராகரிப்பு எச்சரிக்கை விதிகள்',
        badge: 'CV DOSSIER',
        accent: '#10B981',
        action: () => {
          onClose();
          setScreen('cv-checklist');
        },
      },
      {
        id: 'mat-go-tracker',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🏛️ Landmark Government Orders (G.O.s) & Policy Notes Hub',
        titleTa: '🏛️ அரசாணைகள் & கொள்கை விளக்கக் குறிப்புகள் களஞ்சியம்',
        subtitleEn: 'Statutory G.O. numbers, reservation mandates, budget outlays & Mains citation blueprints',
        subtitleTa: 'அரசாணை எண்கள், சமூக நீதி இடஒதுக்கீடு நெறிமுறைகள் & முதன்மைத் தேர்வு மேற்கோள்கள்',
        badge: 'GO TRACKER',
        accent: '#FACC15',
        action: () => {
          onClose();
          setScreen('go-tracker');
        },
      },
      {
        id: 'mat-samacheer-bookback',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📚 Samacheer 6th–12th Book-Back Questions & Evaluation Vault',
        titleTa: '📚 சமச்சீர் 6 முதல் 12-ஆம் வகுப்பு பாடநூல் வினா-விடைப் பெட்டகம்',
        subtitleEn: '35–45 direct questions in TNPSC from TNSCERT end-of-chapter exercises with trap warnings',
        subtitleTa: 'அரசு பாடநூல் இறுதி வினாக்கள் • அதிகாரப்பூர்வ விடைக்குறிப்பு & தேர்வுப் பொறி எச்சரிக்கை',
        badge: 'BOOK BACK',
        accent: '#22C55E',
        action: () => {
          onClose();
          setScreen('book-back');
        },
      },
      {
        id: 'mat-omr-simulator',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🎯 Official TNPSC OMR Valuation & Penalty Rules Simulator',
        titleTa: '🎯 OMR மதிப்பீட்டு விதிகள் & மதிப்பெண் குறைப்பு மாதிரி கால்குலேட்டர்',
        subtitleEn: 'Prevent 5-mark LTI penalty, Clause 17(e) Column IV count mismatch & Option E rules',
        subtitleTa: 'கைரேகை -5 மதிப்பெண், நிரல் IV எண்ணிக்கை பிழை & விடை தெரியாதவைகளுக்கு E விதி',
        badge: 'OMR SIMULATOR',
        accent: '#EF4444',
        action: () => {
          onClose();
          setScreen('omr-simulator');
        },
      },
      {
        id: 'mat-admin-machinery',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🏛️ Tamil Nadu Administrative Machinery & VAO Revenue Manual',
        titleTa: '🏛️ தமிழக நிர்வாக அமைப்பு & கிராம நிர்வாகக் கையேடு',
        subtitleEn: 'Collector to VAO hierarchy ladder, 24 Village Accounts (A-Reg, Patta, Chitta, Adangal) & Grama Sabha',
        subtitleTa: 'வருவாய்த்துறை படிநிலைகள், 24 கிராமக் கணக்குகள் (அ-பதிவேடு, சிட்டா, அடங்கல், FMB) & கிராம சபை',
        badge: 'VAO REVENUE',
        accent: '#06B6D4',
        action: () => {
          onClose();
          setScreen('admin-machinery');
        },
      },
      {
        id: 'mat-egov-services',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🌐 TNeGA & e-Governance Citizen Services Simulator (Unit 9)',
        titleTa: '🌐 TNeGA & மின்னாளுமை குடிமக்கள் சேவைகள் வழிகாட்டி',
        subtitleEn: '25+ e-Sevai certificates, statutory SLAs, required documents, citizen apps (Uzhavan/Kaaval) & Unit 9 quiz',
        subtitleTa: '25+ இ-சேவை சான்றிதழ்கள், சேவை காலக்கெடு (SLA), தேவையான ஆவணங்கள், மக்கள் செயலிகள் & யூனிட் 9 வினாக்கள்',
        badge: 'TNeGA & e-SEVAI',
        accent: '#00E5FF',
        action: () => {
          onClose();
          setScreen('egov-services');
        },
      },
      {
        id: 'mat-tnpsc-bulletin',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📢 Official Gazette & TNPSC Press Releases Bulletin',
        titleTa: '📢 அரசிதழ் & TNPSC அதிகாரப்பூர்வ செய்தி வெளியீடு பலகை',
        subtitleEn: 'Authentic commission circulars, planner revisions, vacancy addenda & WhatsApp myth-buster desk',
        subtitleTa: 'அதிகாரப்பூர்வ செய்தி வெளியீடுகள், கூடுதல் காலிப்பணியிடங்கள், அரசிதழ் ஆணைகள் & வதந்தி மறுப்புப் பலகை',
        badge: 'OFFICIAL DESK',
        accent: '#F43F5E',
        action: () => {
          onClose();
          setScreen('tnpsc-bulletin');
        },
      },
      {
        id: 'mat-district-profile',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🗺️ Tamil Nadu 38 Districts & TNGIS Economic Profiles',
        titleTa: '🗺️ தமிழக 38 மாவட்டங்கள் & புவியியல் கட்டமைப்பு',
        subtitleEn: '38 districts bifurcation history, 60+ GI tags, 16 Ramsar wetlands, industrial corridors & river basins',
        subtitleTa: '38 மாவட்டங்கள் மறுசீரமைப்பு, 60+ புவிசார் குறியீடுகள், 16 ராம்சார் சதுப்புநிலங்கள் & தொழில் மண்டலங்கள்',
        badge: '38 DISTRICTS',
        accent: '#06B6D4',
        action: () => {
          onClose();
          setScreen('district-profile');
        },
      },
      {
        id: 'mat-social-justice',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '⚖️ Tamil Nadu Social Justice & Stalwart Leaders Matrix',
        titleTa: '⚖️ சமூக நீதிக் களம் & தலைவர்கள் வரலாற்றுத் தடம்',
        subtitleEn: '100-year affirmative action chronology, Communal G.O.s, Ninth Schedule protection & reformer journals',
        subtitleTa: '100 ஆண்டு இடஒதுக்கீடு காலக்கோடு, வகுப்புவாரி அரசாணைகள், 9-வது அட்டவணை பாதுகாப்பு & தலைவர்கள் இதழ்கள்',
        badge: 'SOCIAL JUSTICE',
        accent: '#F59E0B',
        action: () => {
          onClose();
          setScreen('social-justice');
        },
      },
      {
        id: 'mat-annual-planner',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📅 TNPSC Official Annual Planner & Recruitment Roadmap',
        titleTa: '📅 டிஎன்பிஎஸ்சி வருடாந்திர திட்டமிடல் & தேர்வு கவுண்ட்டவுன்',
        subtitleEn: 'Statutory age limits, pay matrix levels, vacancy trends & 180-day milestone pacing blueprints',
        subtitleTa: 'அரசாணை நிலை வயது வரம்பு, சம்பள நிலைகள், காலிப்பணியிடங்கள் & 180 நாள் மைல்கல் வழிகாட்டி',
        badge: 'ANNUAL PLANNER',
        accent: '#06B6D4',
        action: () => {
          onClose();
          setScreen('tnpsc-annual-planner');
        },
      },
      {
        id: 'mat-budget-survey',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📊 Tamil Nadu State Budget & Economic Survey Navigator',
        titleTa: '📊 தமிழக பட்ஜெட் & பொருளாதார ஆய்வு வழிகாட்டி',
        subtitleEn: 'GSDP ₹31.55L Cr, Per Capita Income, sectoral outlays, flagship welfare schemes & Unit 9 exam quiz',
        subtitleTa: 'GSDP ₹31.55 லட்சம் கோடி, தனிநபர் வருமானம், துறைசார் நிதி ஒதுக்கீடு & அலகு 9 மாதிரி வினாக்கள்',
        badge: 'STATE BUDGET',
        accent: '#10B981',
        action: () => {
          onClose();
          setScreen('tn-budget-survey');
        },
      },
      {
        id: 'mat-freedom-struggle',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🇮🇳 Tamil Nadu Freedom Struggle & Stalwart Patriots Vault',
        titleTa: '🇮🇳 தமிழக விடுதலைப் போராட்டம் & தியாகிகள் களஞ்சியம்',
        subtitleEn: 'Puli Thevar, Velu Nachiyar, Marudu Brothers, Kuyili, 1801 Proclamation & Women Freedom Fighters',
        subtitleTa: 'பூலித்தேவர், வேலு நாச்சியார், மருது சகோதரர்கள், குயிலி, 1801 பிரகடனம் & தியாகப் பெண்மணிகள்',
        badge: 'UNIT 8 FREEDOM',
        accent: '#DC2626',
        action: () => {
          onClose();
          setScreen('tn-freedom-struggle');
        },
      },
      {
        id: 'mat-general-english',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🇬🇧 TNPSC General English 100/100 Master Studio',
        titleTa: '🇬🇧 டிஎன்பிஎஸ்சி பொது ஆங்கிலம் 100/100 மையம்',
        subtitleEn: 'Part A Grammar Traps (Concord, Tags, Voice), Part B Poetry Figures of Speech & Part C Literary Vault',
        subtitleTa: 'பகுதி A இலக்கணப் பொறிகள், பகுதி B கவிதை நயங்கள் & பகுதி C இலக்கியப் பயிற்சி',
        badge: 'GENERAL ENGLISH',
        accent: '#6366F1',
        action: () => {
          onClose();
          setScreen('general-english-vault');
        },
      },
      {
        id: 'mat-tn-ecology',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🌿 Tamil Nadu 18 Ramsar Wetlands & Wildlife Ecology Vault',
        titleTa: '🌿 தமிழக 18 ராம்சார் ஈரநிலங்கள் & வனவிலங்குகள் களஞ்சியம்',
        subtitleEn: '18 Ramsar sites (#1 in India), 5 Tiger Reserves, Project Nilgiri Tahr & Dugong Conservation Reserve',
        subtitleTa: 'இந்தியாவில் முதலிடம் பெற்ற 18 ராம்சார் தளங்கள், 5 புலிகள் காப்பகம் & பாக் நீர்ச்சந்தி கடற்பசு காப்பகம்',
        badge: 'RAMSAR & ECOLOGY',
        accent: '#059669',
        action: () => {
          onClose();
          setScreen('tn-ecology-wildlife');
        },
      },
      {
        id: 'mat-statutory-commissions',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '⚖️ Tamil Nadu Statutory Commissions & Constitutional Watchdogs',
        titleTa: '⚖️ தமிழக சட்டப்பூர்வ & அரசியலமைப்பு ஆணையங்கள் வழிகாட்டி',
        subtitleEn: 'State Human Rights Commission (SHRC), Information Commission (TNSIC/RTI), State Election Commission & Lokayukta',
        subtitleTa: 'மனித உரிமைகள் ஆணையம், தகவல் ஆணையம், மாநில தேர்தல் ஆணையம் & லோக்ஆயுக்தா சட்ட வரம்புகள்',
        badge: 'POLITY WATCHDOGS',
        accent: '#4F46E5',
        action: () => {
          onClose();
          setScreen('tn-statutory-commissions');
        },
      },
      {
        id: 'mat-ancient-epigraphy',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📜 Ancient Tamil Epigraphy, Copper Plates & Carbon Dating Vault',
        titleTa: '📜 பண்டைய தமிழக கல்வெட்டியல், செப்பேடுகள் & காலக்கணிப்பு களஞ்சியம்',
        subtitleEn: 'Uttiramerur Kudavolai, Mangulam, Velvikkudi & Mayiladumparai 4200-Year Iron Age Breakthrough',
        subtitleTa: 'உத்திரமேரூர் குடவோலை முறை, மாங்குளம், வேள்விக்குடி & மயிலாடும்பாறை 4200 ஆண்டு இரும்பு நாகரிகம்',
        badge: 'UNIT 8 EPIGRAPHY',
        accent: '#EA580C',
        action: () => {
          onClose();
          setScreen('ancient-epigraphy');
        },
      },
      {
        id: 'mat-tn-science-tech',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🚀 Tamil Nadu Science, Technology, Spaceport & Industrial Hubs',
        titleTa: '🚀 தமிழக அறிவியல் தொழில்நுட்பம், விண்வெளி & தொழிற்துறை மையம்',
        subtitleEn: 'Kulasekarapattinam SSLV Spaceport, IPRC Mahendragiri, TNDIC Defence Corridor & Muppandal Wind',
        subtitleTa: 'குலசேகரப்பட்டினம் SSLV ஏவுதளம், மகேந்திரகிரி இஸ்ரோ, பாதுகாப்பு பெருவழி & முப்பந்தல் காற்றாலை',
        badge: 'SCIENCE & TECH',
        accent: '#0284C7',
        action: () => {
          onClose();
          setScreen('tn-science-tech');
        },
      },
      {
        id: 'mat-tn-agriculture',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🌾 Tamil Nadu Agriculture, Irrigation Dams & Cropping Seasons',
        titleTa: '🌾 தமிழக வேளாண்மை, பாசன அணைகள் & பயிர் பருவங்கள் களஞ்சியம்',
        subtitleEn: '7 Agro-Climatic Zones, Kuruvai/Samba Cycles, Kallanai, Mettur Dam & Mullaperiyar',
        subtitleTa: '7 காலநிலை மண்டலங்கள், குறுவை/சம்பா பருவங்கள், கல்லணை, மேட்டூர் அணை & முல்லைப்பெரியாறு',
        badge: 'AGRICULTURE & DAMS',
        accent: '#059669',
        action: () => {
          onClose();
          setScreen('tn-agriculture-irrigation');
        },
      },
      {
        id: 'mat-tn-folk-culture',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🪘 Tamil Nadu Folk Performing Arts, Silambam & Sangam Ainthinai',
        titleTa: '🪘 தமிழக நாட்டுப்புற கலைகள், சிலம்பம் & சங்ககால ஐந்திணை நெறி',
        subtitleEn: 'Silambam (3% Sports Quota), Jallikattu Act 2017, Karagattam, Villupattu & Ainthinai Matrix',
        subtitleTa: 'சிலம்பம் (3% இடஒதுக்கீடு), ஜல்லிக்கட்டு சட்டம், கரகாட்டம், வில்லுப்பாட்டு & ஐந்திணை நில அமைப்பு',
        badge: 'FOLK ARTS & CULTURE',
        accent: '#D97706',
        action: () => {
          onClose();
          setScreen('tn-folk-culture');
        },
      },
      {
        id: 'mat-tn-welfare-schemes',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🏛️ Tamil Nadu Flagship Welfare Schemes & Social Justice Missions Vault',
        titleTa: '🏛️ தமிழக முன்னோடி நலத்திட்டங்கள் & சமூகநீதி இயக்கங்கள் களஞ்சியம்',
        subtitleEn: 'Pudhumai Penn, Tamil Pudhalvan, Basic Income for Women, Breakfast Scheme & Doorstep Health',
        subtitleTa: 'புதுமைப் பெண், தமிழ்ப் புதல்வன், மகளிர் உரிமைத் தொகை, காலை உணவு & மக்களைத் தேடி மருத்துவம்',
        badge: 'UNIT 9 SCHEMES',
        accent: '#EC4899',
        action: () => {
          onClose();
          setScreen('tn-welfare-schemes');
        },
      },
      {
        id: 'mat-tn-revenue-admin',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '📜 Tamil Nadu Revenue Administration, Board Standing Orders & Village Accounts',
        titleTa: '📜 தமிழக வருவாய்த்துறை நிர்வாகம், நில ஆணைகள் & கிராமக் கணக்குகள் (1-24)',
        subtitleEn: 'Collector to VAO Ranks, Adangal, Chitta, Patta, Encroachment Act 1905 & Jamabandi',
        subtitleTa: 'ஆட்சியர் முதல் VAO படிநிலை, அடங்கல், சிட்டா, ஆக்கிரமிப்பு அகற்றும் சட்டம் & ஜமாபந்தி தணிக்கை',
        badge: 'GROUP 1, 2 & VAO',
        accent: '#D97706',
        action: () => {
          onClose();
          setScreen('tn-revenue-administration');
        },
      },
      {
        id: 'mat-interstate-water-disputes',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🌊 Inter-State River Water Disputes, Tribunals & Cauvery Water Management (CWMA)',
        titleTa: '🌊 மாநிலங்களுக்கிடையேயான நதிநீர் தாவாக்கள், தீர்ப்பாயங்கள் & காவிரி ஆணையம்',
        subtitleEn: 'Cauvery (CWDT 2007 & SC 2018), Mullaperiyar 1886 Lease & 142 ft, Palar & Article 262',
        subtitleTa: 'காவிரி (2007 இறுதித் தீர்ப்பு, 2018 உச்ச நீதிமன்றம்), முல்லைப் பெரியாறு 999 ஆண்டு குத்தகை & பிரிவு 262',
        badge: 'WATER TRIBUNALS',
        accent: '#0284C7',
        action: () => {
          onClose();
          setScreen('interstate-water-disputes');
        },
      },
      {
        id: 'mat-tn-industrial-corridors',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🏭 Tamil Nadu Industrial Corridors, SIPCOT, TIDCO & Export Clusters',
        titleTa: '🏭 தமிழ்நாடு தொழிற்பெருவழிகள், சிப்காட், டிட்கோ & ஏற்றுமதி சிறப்பு மண்டலங்கள்',
        subtitleEn: 'Detroit of Asia (Automobile), Textile Valley, EV Corridor Hosur, TIIC 1949 & 3 Major Ports',
        subtitleTa: 'ஆசியாவின் டெட்ராய்ட், திருப்பூர் பின்னலாடை, ஓசூர் EV பெருவழி, TIIC 1949 & 3 பெருந்துறைமுகங்கள்',
        badge: 'INDUSTRIAL HUBS',
        accent: '#6366F1',
        action: () => {
          onClose();
          setScreen('tn-industrial-corridors');
        },
      },
      {
        id: 'mat-interview-board',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🎙️ TNPSC Oral Test & Interview Board Studio',
        titleTa: '🎙️ TNPSC நேர்முகத் தேர்வு மாதிரி & மதிப்பெண் அரங்கம்',
        subtitleEn: '100 Marks Group 1 / 40 Marks Group 2 Rubric, DAF Question Generator & Administrative Dilemmas',
        subtitleTa: '100 / 40 மதிப்பெண் மதிப்பீட்டு முறை, விண்ணப்பப் படிவ வினாக்கள் & நிர்வாக நெருக்கடி தீர்வுகள்',
        badge: 'INTERVIEW BOARD',
        accent: '#F59E0B',
        action: () => {
          onClose();
          setScreen('interview-board');
        },
      },
      {
        id: 'mat-tn-minerals-energy',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '⚡ Tamil Nadu Minerals, Geology & Renewable Energy Atlas',
        titleTa: '⚡ தமிழ்நாடு கனிம வளம் & புதுப்பிக்கத்தக்க ஆற்றல் வரைபடம்',
        subtitleEn: 'Neyveli Lignite (NLCIL), Salem Magnesite, Kudankulam Nuclear (KKNPP) & Muppandal Wind Farm',
        subtitleTa: 'நெய்வேலி பழுப்பு நிலக்கரி, சேலம் மேக்னசைட், கூடங்குளம் அணுமின் நிலையம் & முப்பந்தல் காற்றாலை',
        badge: 'MINERALS & ENERGY',
        accent: '#EAB308',
        action: () => {
          onClose();
          setScreen('tn-minerals-energy');
        },
      },
      {
        id: 'mat-tn-public-health',
        category: 'MATERIAL',
        tab: 'MATERIALS',
        titleEn: '🏥 Tamil Nadu Public Health, TNMSC Drug Logistics & Medical Infrastructure',
        titleTa: '🏥 தமிழ்நாடு பொதுச் சுகாதாரம், TNMSC மருந்து மேலாண்மை & மருத்துவக் கட்டமைப்பு',
        subtitleEn: 'TNMSC Warehouse Passbook Model, 3-Tier Healthcare (PHC/CHC/GMCH), Makkalai Thedi Maruthuvam & IMR/MMR Stats',
        subtitleTa: 'TNMSC மருந்து விநியோகம், 3-அடுக்கு மருத்துவக் கட்டமைப்பு, மக்களைத் தேடி மருத்துவம் & குழந்தை/தாய் இறப்பு விகிதம்',
        badge: 'PUBLIC HEALTH & TNMSC',
        accent: '#10B981',
        action: () => {
          onClose();
          setScreen('tn-public-health');
        },
      },
    ];

    // =========================================================================
    // 3. ASPIRANTSYNC.COM INSPIRED EXAM CATEGORIES (Group 1, 2/2A, 4/VAO)
    // =========================================================================
    const examCategories: SearchResultItem[] = [
      {
        id: 'exam-group-2',
        category: 'EXAM',
        tab: 'EXAMS',
        titleEn: '🏛️ TNPSC Group II / IIA Preliminary Exam (Nov 14, 2026)',
        titleTa: '🏛️ TNPSC குரூப் II / IIA முதல்நிலைத் தேர்வு (நவம்பர் 14, 2026)',
        subtitleEn: 'Target: 175+ Cutoff • 68 Days Remaining • Activate Intensive Sprint Mode',
        subtitleTa: 'இலக்கு: 175+ மதிப்பெண் • 68 நாட்கள் மீதம் • தீவிர பயிற்சி முறையை செயல்படுத்துங்கள்',
        badge: 'UPCOMING EXAM',
        accent: '#EF4444',
        action: () => {
          onClose();
          setIsAttendingUpcomingExam(true);
          setScreen('today');
        },
      },
      {
        id: 'exam-group-4-vao',
        category: 'EXAM',
        tab: 'EXAMS',
        titleEn: '🏛️ TNPSC Group 4 & VAO (Village Administrative Officer) Prep Track',
        titleTa: '🏛️ TNPSC குரூப் 4 & கிராம நிர்வாக அலுவலர் (VAO) பயிற்சித் தடம்',
        subtitleEn: '100 Questions General Tamil + 75 GS + 25 Aptitude Complete Syllabus Track',
        subtitleTa: '100 பொதுத்தமிழ் + 75 பொது அறிவு + 25 கணிதம் முழு பாடத்திட்டப் பயிற்சி',
        badge: 'GROUP 4 & VAO',
        accent: '#10B981',
        action: () => {
          onClose();
          setScreen('today');
        },
      },
      {
        id: 'exam-group-1',
        category: 'EXAM',
        tab: 'EXAMS',
        titleEn: '🏛️ TNPSC Group 1 (Deputy Collector / DSP) Elite Mastery Track',
        titleTa: '🏛️ TNPSC குரூப் 1 (துணை ஆட்சியர் / டி.எஸ்.பி) முதன்மைத் தடம்',
        subtitleEn: 'High-depth analytical General Studies + Descriptive Mains answer writing',
        subtitleTa: 'ஆழமான முதல்நிலை பொது அறிவு மற்றும் முதன்மைத் தேர்வு விடை எழுதும் பயிற்சி',
        badge: 'GROUP 1 ELITE',
        accent: '#D6A84F',
        action: () => {
          onClose();
          setScreen('practice');
        },
      },
    ];

    // =========================================================================
    // 4. AI TEACHER 24/7 INSTANT DOUBT ITEMS
    // =========================================================================
    const aiTeacherItems: SearchResultItem[] = [
      {
        id: 'ai-doubt-writs',
        category: 'AI_TEACHER',
        tab: 'AI_TEACHER',
        titleEn: '🤖 Ask AI Teacher: Explain Article 32 Writs with Tamil Mnemonic',
        titleTa: '🤖 AI ஆசிரியர்: சரத்து 32 பேராணைகளை நினைவுக்குறிப்புடன் விளக்கு',
        subtitleEn: 'Instant breakdown grounded in Samacheer Kalvi 10th & 11th Polity',
        subtitleTa: 'சமச்சீர் கல்வி பாடப்புத்தக ஆதாரத்துடன் உடனடி எளிய விளக்கம்',
        badge: '24/7 AI TEACHER',
        accent: '#D6A84F',
        action: () => {
          onClose();
          if (openAiTeacher) {
            openAiTeacher({
              entryPoint: 'GLOBAL_ACTION',
              topicId: 'fundamental-rights',
              topicTitle: 'Fundamental Rights & Writs',
              conceptId: 'Article 32 Writs',
              conceptTitle: 'Article 32 Writs',
              language: isTamil ? 'ta' : 'en',
            });
          } else {
            setScreen('ai-coach');
          }
        },
      },
      {
        id: 'ai-doubt-time-work',
        category: 'AI_TEACHER',
        tab: 'AI_TEACHER',
        titleEn: '🤖 Ask AI Teacher: Time & Work 20-Second Shortcut Tricks',
        titleTa: '🤖 AI ஆசிரியர்: காலம் மற்றும் வேலை 20-நொடி தீர்வு வழிகள்',
        subtitleEn: 'LCM method formula shortcuts for rapid mental calculation',
        subtitleTa: 'மீ.சி.ம முறையைப் பயன்படுத்தி வினாடிகளை மிச்சப்படுத்தும் வழிமுறைகள்',
        badge: '24/7 AI TEACHER',
        accent: '#D6A84F',
        action: () => {
          onClose();
          if (openAiTeacher) {
            openAiTeacher({
              entryPoint: 'GLOBAL_ACTION',
              topicId: 'time-and-work',
              topicTitle: 'Time and Work Shortcuts',
              conceptId: 'LCM Method',
              conceptTitle: 'LCM Method',
              language: isTamil ? 'ta' : 'en',
            });
          } else {
            setScreen('ai-coach');
          }
        },
      },
      {
        id: 'ai-doubt-unit8',
        category: 'AI_TEACHER',
        tab: 'AI_TEACHER',
        titleEn: '🤖 Ask AI Teacher: Sangam Literature Agam vs Puram Classification',
        titleTa: '🤖 AI ஆசிரியர்: சங்க இலக்கியம் அகம் vs புறம் வகைப்பாடு விளக்கம்',
        subtitleEn: 'Ettuthogai & Pathupattu mnemonics for TNPSC Prelims',
        subtitleTa: 'எட்டுத்தொகை & பத்துப்பாட்டு நூல்களை நினைவில் வைக்கும் எளிய சூத்திரம்',
        badge: '24/7 AI TEACHER',
        accent: '#D6A84F',
        action: () => {
          onClose();
          if (openAiTeacher) {
            openAiTeacher({
              entryPoint: 'GLOBAL_ACTION',
              topicId: 'sangam-literature',
              topicTitle: 'Sangam Literature Classification',
              conceptId: 'Agam vs Puram',
              conceptTitle: 'Agam vs Puram',
              language: isTamil ? 'ta' : 'en',
            });
          } else {
            setScreen('ai-coach');
          }
        },
      },
    ];

    // =========================================================================
    // 5. OFFICIAL PYQ ARCHIVES (12 Units)
    // =========================================================================
    const pyqItems: SearchResultItem[] = [
      {
        id: 'pyq-archive-all',
        category: 'PRACTICE',
        tab: 'PYQ',
        titleEn: '📜 Unit-Wise Official PYQ Archive (12 Syllabus Units)',
        titleTa: '📜 அலகுவாரியான அதிகாரப்பூர்வ முந்தைய வினாக்கள் (12 அலகுகள்)',
        subtitleEn: 'Authentic TNPSC questions with paper citations, bilingual English/Tamil & instant AI concept loops',
        subtitleTa: 'அசல் தேர்வு வினாக்கள், இருமொழி வடிவம் மற்றும் கருத்து விளக்கம்',
        badge: '12 UNITS',
        accent: '#D6A84F',
        action: () => {
          onClose();
          setScreen('pyq-archive');
        },
      },
    ];

    TAMIZHI_CANONICAL_UNITS.forEach((unit: any) => {
      pyqItems.push({
        id: `pyq-unit-${unit.id}`,
        category: 'PRACTICE',
        tab: 'PYQ',
        titleEn: `📜 ${unit.code}: ${unit.nameEn} (${unit.totalPYQCount} PYQs)`,
        titleTa: `📜 ${unit.code}: ${unit.nameTa} (${unit.totalPYQCount} வினாக்கள்)`,
        subtitleEn: `High-yield Prelims MCQs • ${unit.highYieldTopics?.slice(0, 2).join(', ')}`,
        subtitleTa: `முக்கிய தேர்வுக் குறிப்புகள் மற்றும் முந்தைய வினாக்கள்`,
        badge: `${unit.totalPYQCount} PYQs`,
        accent: '#D6A84F',
        action: () => {
          onClose();
          setScreen('pyq-archive');
        },
      });
    });

    // Special Quick Intents
    if (q.includes('20') || q.includes('minute') || q.includes('quick') || q.includes('time') || q.includes('நேரம்')) {
      items.push({
        id: 'intent-20min-sprint',
        category: 'QUICK_INTENT',
        tab: 'BLITZ',
        titleEn: '⚡ 20-Minute High-Yield Focus Sprint',
        titleTa: '⚡ 20-நிமிட அதிமுக்கிய விரைவு அமர்வு',
        subtitleEn: '10 min concept review (Fundamental Rights) + 10 min PYQ drill (10 questions)',
        subtitleTa: '10 நிமிடம் கருத்து மீள்பார்வை + 10 நிமிடம் தேர்வு வினாக்கள் பயிற்சி',
        badge: '20 MIN',
        accent: '#D6A84F',
        action: () => {
          onClose();
          startLearningSession('fundamental-rights');
        },
      });
    }

    if (q.includes('mistake') || q.includes('wrong') || q.includes('revise') || q.includes('review') || q.includes('பிழை')) {
      items.push({
        id: 'intent-mistakes-notebook',
        category: 'REVISE',
        tab: 'BLITZ',
        titleEn: `⚠️ Mistake Notebook (${mistakes.length} Active Traps)`,
        titleTa: `⚠️ பிழைப் பதிவேடு (${mistakes.length} வினாக்கள்)`,
        subtitleEn: 'Clear identified misconceptions and repeated exam traps with zero guilt',
        subtitleTa: 'தவறவிட்ட வினாக்களை மீண்டும் பயிற்சி செய்து துல்லியத்தை உயர்த்துக',
        badge: 'ACTIVE RECALL',
        accent: '#B52B32',
        action: () => {
          onClose();
          navigateToTopic('indian-polity', 'fundamental-rights');
        },
      });
    }

    // Add Blitz, Materials, Exams, AI Teacher, PYQs
    items.push(...blitzDrills);
    items.push(...studyMaterials);
    items.push(...examCategories);
    items.push(...aiTeacherItems);
    items.push(...pyqItems);

    // Search across Canonical Subjects & Topics
    Object.values(SUBJECT_DETAILS_MAP).forEach((subject) => {
      subject.units.forEach((unit) => {
        unit.topics.forEach((topic) => {
          const isCompleted = completedTopicsList.includes(topic.id);
          items.push({
            id: `learn-${topic.id}`,
            category: 'LEARN',
            tab: 'MATERIALS',
            titleEn: topic.titleEn,
            titleTa: topic.titleTa,
            subtitleEn: `${subject.nameEn} • Level ${topic.levelNumber} • ${isCompleted ? '✓ Mastered' : 'Ready to Learn'}`,
            subtitleTa: `${subject.nameTa} • நிலை ${topic.levelNumber} • ${isCompleted ? '✓ தேர்ச்சி' : 'பயிலத் தயார்'}`,
            badge: isCompleted ? 'MASTERED' : 'LEARN',
            accent: isCompleted ? '#4EBA73' : '#D6A84F',
            action: () => {
              onClose();
              startLearningSession(topic.id);
            },
          });
        });
      });
    });

    // Search across Physical 3D Books in Smart Library
    SMART_LIBRARY_BOOKS.forEach((book) => {
      items.push({
        id: `book-${book.id}`,
        category: 'BOOK',
        tab: 'MATERIALS',
        titleEn: `3D Volume: ${book.titleEn}`,
        titleTa: `இயற்பியல் நூல்: ${book.titleTa}`,
        subtitleEn: `Physical Shelf: ${book.syllabusTag} • ${book.pyqCount} Exam PYQs`,
        subtitleTa: `நூலக தட்டு: ${book.syllabusTag} • ${book.pyqCount} தேர்வுக் குறிப்புகள்`,
        badge: 'PHYSICAL BOOK',
        accent: book.coverAccent || '#D6A84F',
        action: () => {
          onClose();
          setScreen('smart-library');
        },
      });
    });

    return items;
  }, [query, mistakes.length, completedTopicsList, isTamil, onClose, startLearningSession, startPracticeSession, navigateToTopic, openBookReader, openAiTeacher, setIsAttendingUpcomingExam, setScreen]);

  // Tanglish / phonetic bilingual alias expansion for Tamil Nadu aspirants
  const expandTanglishQueries = (raw: string): string[] => {
    const aliases: Record<string, string[]> = {
      kural: ['thirukkural', 'திருக்குறள்'],
      kalvi: ['education', 'கல்வி', 'samacheer'],
      magalir: ['women', 'மகளிர்', 'urimai'],
      arivu: ['science', 'அறிவியல்'],
      varalaru: ['history', 'வரலாறு'],
      arasiyal: ['polity', 'constitution', 'அரசியல்'],
      thittam: ['scheme', 'திட்டம்', 'schemes'],
      porul: ['economy', 'பொருளாதாரம்'],
      pothu: ['tamil', 'பொதுத்தமிழ்'],
      ilakkanam: ['grammar', 'இலக்கணம்'],
      pugal: ['heritage', 'archaeology', 'தொல்லியல்'],
      si: ['tnusrb', 'police', 'sub-inspector'],
      pc: ['tnusrb', 'constable'],
    };
    const terms = [raw];
    for (const [key, expansions] of Object.entries(aliases)) {
      if (raw.includes(key)) {
        terms.push(...expansions);
      }
    }
    return terms;
  };

  // Filter items by search query and active tab
  const filteredResults = useMemo(() => {
    const q = query.toLowerCase().trim();
    const expandedTerms = q ? expandTanglishQueries(q) : [];

    return allItems.filter((item) => {
      // Tab filter
      if (activeTab !== 'ALL' && item.tab !== activeTab) {
        return false;
      }

      // Query filter
      if (!q) return true;

      // Quick intents are dynamically matched against user intent in allItems
      if (item.category === 'QUICK_INTENT') return true;

      const haystack = `${item.titleEn} ${item.titleTa} ${item.subtitleEn} ${item.subtitleTa} ${item.badge}`.toLowerCase();
      return expandedTerms.some((term) => haystack.includes(term));
    });
  }, [allItems, activeTab, query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filteredResults.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < filteredResults.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredResults.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredResults[selectedIndex]) {
        filteredResults[selectedIndex].action();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '50px 16px 20px',
        animation: 'fadeIn 0.15s ease',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isTamil ? 'அனைத்தையும் தேடுங்கள்' : 'Find Anything Command Palette'}
        style={{
          width: '100%',
          maxWidth: '760px',
          maxHeight: '85vh',
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderRadius: '20px',
          boxShadow: '8px 8px 0px #000000, 0 24px 60px rgba(0, 0, 0, 0.85)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onKeyDown={handleKeyDown}
      >
        {/* Search Command Input Header */}
        <div
          style={{
            padding: '16px 22px',
            borderBottom: '2.5px solid #000000',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            background: 'var(--codedex-surface-raised, #151C33)',
          }}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: '#FFC759',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Search size={18} color="#000000" strokeWidth={2.5} />
          </div>
          <input
            ref={inputRef}
            type="text"
            id="find-anything-input"
            placeholder={
              isTamil
                ? 'எதையும் தேடுங்கள்... (எ.கா: Speed Drills, Part A Tamil, Article 32, Group 2)'
                : 'Search anything... (e.g. Speed drills, General Tamil, Article 32, TNPSC Group 2)'
            }
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onInput={(e) => {
              setQuery((e.target as HTMLInputElement).value);
              setSelectedIndex(0);
            }}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              color: '#F8FAFC',
              fontSize: '16px',
              fontWeight: 700,
              outline: 'none',
              minWidth: 0,
            }}
          />

          {query && (
            <button
              onClick={() => setQuery('')}
              className="codedex-btn codedex-btn-dark"
              style={{
                borderRadius: '10px',
                width: '30px',
                height: '30px',
                padding: 0,
              }}
              aria-label="Clear search query"
            >
              <X size={14} />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="codedex-pill"
            style={{
              background: '#0B101E',
              color: '#94A3B8',
              cursor: 'pointer',
              padding: '4px 10px',
            }}
            aria-label="Close search"
          >
            ESC
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          style={{
            padding: '12px 18px',
            borderBottom: '2.5px solid #000000',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            overflowX: 'auto',
            background: '#0B101E',
            scrollbarWidth: 'none',
          }}
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSelectedIndex(0);
                }}
                className={`codedex-btn ${isActive ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                style={{
                  padding: '6px 14px',
                  fontSize: '12px',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                <span>{tab.icon}</span>
                <span>{isTamil ? tab.labelTa : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Results List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
          {filteredResults.length > 0 ? (
            filteredResults.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={item.action}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      item.action();
                    }
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '14px',
                    background: isSelected ? '#151C33' : 'transparent',
                    border: isSelected ? '2.5px solid #FFC759' : '2.5px solid transparent',
                    boxShadow: isSelected ? '4px 4px 0px #000000' : 'none',
                    transform: isSelected ? 'translate(-2px, -2px)' : 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '14px',
                    transition: 'all 0.12s cubic-bezier(0.16, 1, 0.3, 1)',
                    marginBottom: '6px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        background: `${item.accent}24`,
                        border: '2px solid #000000',
                        boxShadow: '2px 2px 0px #000000',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: item.accent,
                        flexShrink: 0,
                      }}
                    >
                      {item.category === 'BLITZ' ? (
                        <Flame size={18} />
                      ) : item.category === 'MATERIAL' ? (
                        <BookOpen size={18} />
                      ) : item.category === 'EXAM' ? (
                        <GraduationCap size={18} />
                      ) : item.category === 'AI_TEACHER' ? (
                        <Sparkles size={18} />
                      ) : item.category === 'LEARN' ? (
                        <BookOpen size={18} />
                      ) : item.category === 'BOOK' ? (
                        <Layers size={18} />
                      ) : item.category === 'PRACTICE' ? (
                        <Zap size={18} />
                      ) : item.category === 'REVISE' ? (
                        <RotateCcw size={18} />
                      ) : (
                        <Clock size={18} />
                      )}
                    </div>

                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                        <span style={{ fontSize: '13.5px', fontWeight: 800, color: '#F8FAFC', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {isTamil ? item.titleTa : item.titleEn}
                        </span>
                        {item.speedBadge && (
                          <span
                            className="codedex-pill"
                            style={{
                              fontSize: '9px',
                              padding: '2px 7px',
                              background: '#EF4444',
                              color: '#FFFFFF',
                              flexShrink: 0,
                            }}
                          >
                            {item.speedBadge}
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '12px', color: '#94A3B8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {isTamil ? item.subtitleTa : item.subtitleEn}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 900,
                        letterSpacing: '0.04em',
                        padding: '3px 9px',
                        borderRadius: '8px',
                        background: `${item.accent}22`,
                        color: item.accent,
                        border: '2px solid #000000',
                        boxShadow: '2px 2px 0px #000000',
                      }}
                    >
                      {item.badge}
                    </span>
                    <ArrowRight size={15} color={isSelected ? '#FFC759' : '#64748B'} />
                  </div>
                </div>
              );
            })
          ) : (
            <div style={{ textAlign: 'center', padding: '50px 20px', color: '#94A3B8' }}>
              <Compass size={32} style={{ margin: '0 auto 10px', opacity: 0.6, color: '#FFC759' }} />
              <div style={{ fontSize: '15px', fontWeight: 800, color: '#F8FAFC' }}>
                {isTamil ? 'பொருத்தமான முடிவுகள் இல்லை' : 'No matching items in this category'}
              </div>
              <p style={{ fontSize: '12px', margin: '6px 0 0' }}>
                {isTamil ? 'வேறு வார்த்தைகளைப் பயன்படுத்தி தேடவும் அல்லது "அனைத்தும்" பிரிவை தேர்ந்தெடுக்கவும்.' : 'Try selecting "All" or typing "Speed", "Tamil", "Polity", or "60s".'}
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer with Keyboard Nav Legend */}
        <div
          style={{
            padding: '12px 22px',
            borderTop: '2.5px solid #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px',
            fontSize: '11px',
            fontWeight: 700,
            color: '#94A3B8',
            background: '#0B101E',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span>↑↓ {isTamil ? 'நகர்த்த' : 'Navigate'}</span>
            <span>↵ {isTamil ? 'திறக்க' : 'Select'}</span>
            <span>ESC {isTamil ? 'மூட' : 'Close'}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: '#FFC759', fontWeight: 800 }}>
              ⚡ Speed Drills & Rapid Quizzes + 📚 AspirantSync Study Compendiums
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
