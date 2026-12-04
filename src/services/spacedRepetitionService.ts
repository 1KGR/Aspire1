/**
 * ASPIRE1 — SPACED REPETITION SYSTEM (SRS) & LEITNER ENGINE
 * 
 * Implements an authentic, deterministic SuperMemo SM-2 & Leitner 5-Box algorithm
 * specifically calibrated for TNPSC Group 1, 2, and 4 civil service aspirants.
 * 
 * CORE ALGORITHM PRINCIPLES:
 * 1. SM-2 Easiness Factor (EF): Starts at 2.5, clamped between 1.3 and 3.0.
 * 2. Leitner Boxes 1 to 5:
 *    - Box 1: Immediate Review (1 Day)
 *    - Box 2: Early Consolidation (3 Days)
 *    - Box 3: Medium Retrieval (7 Days)
 *    - Box 4: Long-term Fortification (14 Days)
 *    - Box 5: Permanent Milestone Mastery (30 Days)
 * 3. Rating Scale (1 to 4):
 *    - 1 (Again / மறந்தது): Failed recall. Resets interval to 1 day and Box to 1.
 *    - 2 (Hard / கடினம்): Strained recall. Interval grows slowly (1.2x), EF drops.
 *    - 3 (Good / நன்று): Successful recall. Interval grows by EF, Box advances.
 *    - 4 (Easy / மிக எளிது): Instant recall. Interval grows by EF * 1.3, EF boosts.
 * 
 * ZERO-DATA-LOSS & OFFLINE-FIRST:
 * - Persists to localStorage ('aspire1_srs_cards_v2').
 * - High-yield initial cards covering Polity, History, Tamil, Economy, and Math.
 * - Enqueues background sync events to SyncService when online.
 */

import { QuickCard } from '../types';
import { SyncService } from './syncService';
import { journeyService } from './journeyService';
import { CANONICAL_SRS_FLASHCARDS } from '../data/canonicalFlashcardsData';
import {
  CognitiveFatigueZone,
  CognitiveStaminaMetric,
  LeitnerBoxNumber,
  LeitnerBoxSummary,
  ReviewConfidence,
  SrsFlashcard,
} from '../types/spacedRepetition';

const LEITNER_BOX_INTERVALS: Record<LeitnerBoxNumber, number> = {
  1: 1,
  2: 3,
  3: 7,
  4: 14,
  5: 30,
};

const LEITNER_STABILITY_FACTORS: Record<LeitnerBoxNumber, number> = {
  1: 1.2,
  2: 3.5,
  3: 8.0,
  4: 16.0,
  5: 35.0,
};

const LEITNER_BOX_COLORS: Record<LeitnerBoxNumber, string> = {
  1: '#EF4444',
  2: '#F97316',
  3: '#FBBF24',
  4: '#3B82F6',
  5: '#10B981',
};

export type SrsRating = 1 | 2 | 3 | 4; // 1: Again, 2: Hard, 3: Good, 4: Easy

export interface SrsCalculationResult {
  intervalDays: number;
  repetitionCount: number;
  easinessFactor: number;
  leitnerBox: 1 | 2 | 3 | 4 | 5;
  nextReviewDueAt: string;
}

export interface DeckStatistics {
  totalCards: number;
  dueTodayCount: number;
  masteredCount: number; // Box 5
  learningCount: number; // Box 1-2
  reviewingCount: number; // Box 3-4
  retentionRatePercent: number;
}

export const HIGH_YIELD_TNPSC_SRS_SEED_CARDS: QuickCard[] = [
  // POLITY (Unit V)
  {
    id: 'srs-pol-01',
    topicId: 'fundamental-rights',
    subjectId: 'indian-polity',
    concept: 'Article 32 & 226 Comparison',
    frontEn: 'Under which Article can the Supreme Court issue writs, and under which can the High Court issue them?',
    frontTa: 'உச்ச நீதிமன்றம் எந்த சரத்தின் கீழும், உயர் நீதிமன்றம் எந்த சரத்தின் கீழும் நீதிப்பேராணைகளை பிறப்பிக்க முடியும்?',
    backEn: 'Supreme Court: Article 32 (Fundamental Rights ONLY). High Court: Article 226 (Fundamental Rights AND other legal rights).',
    backTa: 'உச்ச நீதிமன்றம்: சரத்து 32 (அடிப்படை உரிமைகளுக்கு மட்டும்). உயர் நீதிமன்றம்: சரத்து 226 (அடிப்படை உரிமைகள் மற்றும் பிற சாதாரண சட்ட உரிமைகளுக்கும்).',
    category: 'Polity',
    pyqReference: 'TNPSC Gr II 2024 / Gr I 2022',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 10,
      subject: 'Social Science (Civics)',
      unitNumber: 1,
      unitTitle: 'Indian Constitution',
      pageRange: '172-174',
    },
  },
  {
    id: 'srs-pol-02',
    topicId: 'fundamental-rights',
    subjectId: 'indian-polity',
    concept: 'Quo-Warranto Writ',
    frontEn: 'What does the writ of "Quo-Warranto" literally translate to, and what is its specific purpose?',
    frontTa: '"தகுதி முறை வினவும் பேராணை" (Quo-Warranto) என்பதன் நேரடிப் பொருள் என்ன? அதன் நோக்கம் என்ன?',
    backEn: '"By what authority or warrant?" It prevents illegal usurpation of a public office by someone not qualified.',
    backTa: '"எந்த அதிகாரத்தின் கீழ்?" தகுதியற்ற ஒருவர் பொது அலுவலகத்தை சட்டவிரோதமாக ஆக்கிரமிப்பதைத் தடுக்கிறது.',
    category: 'Polity',
    pyqReference: 'TNPSC Gr IV 2022',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 10,
      subject: 'Social Science (Civics)',
      unitNumber: 1,
      unitTitle: 'Indian Constitution',
      pageRange: '173-174',
    },
  },
  {
    id: 'srs-pol-03',
    topicId: 'directive-principles',
    subjectId: 'indian-polity',
    concept: 'Article 40 (Village Panchayats)',
    frontEn: 'Which Article of the DPSP instructs the State to organise Village Panchayats?',
    frontTa: 'கிராம ஊராட்சிகளை அமைக்க அரசுக்கு வழிகாட்டும் அரசு நெறிமுறைக் கோட்பாட்டின் சரத்து எது?',
    backEn: 'Article 40 (Gandhian Principle). Led to the 73rd Constitutional Amendment Act, 1992.',
    backTa: 'சரத்து 40 (காந்தியக் கொள்கை). இதுவே 73வது அரசியலமைப்புச் சட்டத்திருத்தம், 1992-க்கு வித்திட்டது.',
    category: 'Polity',
    pyqReference: 'TNPSC Gr I 2021',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 12,
      subject: 'Political Science',
      unitNumber: 3,
      unitTitle: 'Indian Federalism & Local Self Government',
      pageRange: '74-78',
    },
  },
  {
    id: 'srs-pol-04',
    topicId: 'fundamental-duties',
    subjectId: 'indian-polity',
    concept: 'Swaran Singh Committee & 42nd Amendment',
    frontEn: 'Which committee recommended Fundamental Duties and which amendment added them to Part IV-A?',
    frontTa: 'அடிப்படை கடமைகளை பரிந்துரைத்த குழு எது? எந்த சட்டத்திருத்தத்தின் மூலம் அவை பகுதி IV-A-ல் சேர்க்கப்பட்டன?',
    backEn: 'Sardar Swaran Singh Committee (1976). Added by the 42nd Amendment Act, 1976 (Article 51A).',
    backTa: 'சர்தார் ஸ்வரண் சிங் குழு (1976). 42வது சட்டத்திருத்தம் (1976) மூலம் சரத்து 51A சேர்க்கப்பட்டது.',
    category: 'Polity',
    pyqReference: 'TNPSC Gr II 2022',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 10,
      subject: 'Social Science (Civics)',
      unitNumber: 1,
      unitTitle: 'Indian Constitution',
      pageRange: '175-176',
    },
  },
  {
    id: 'srs-pol-05',
    topicId: 'preamble',
    subjectId: 'indian-polity',
    concept: '42nd Amendment Preamble Additions',
    frontEn: 'Which three words were added to the Preamble of the Indian Constitution by the 42nd Amendment, 1976?',
    frontTa: '1976-ஆம் ஆண்டின் 42-வது சட்டத்திருத்தத்தால் முகவுரையில் சேர்க்கப்பட்ட மூன்று சொற்கள் யாவை?',
    backEn: 'Socialist, Secular, and Integrity (சமதர்ம, சமயச்சார்பற்ற, ஒருமைப்பாடு).',
    backTa: 'சமதர்ம (Socialist), சமயச்சார்பற்ற (Secular), மற்றும் ஒருமைப்பாடு (Integrity).',
    category: 'Polity',
    pyqReference: 'TNPSC Gr IV 2024',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 10,
      subject: 'Social Science (Civics)',
      unitNumber: 1,
      unitTitle: 'Indian Constitution',
      pageRange: '170-171',
    },
  },

  // HISTORY & TAMIL CULTURE (Unit IV & VIII)
  {
    id: 'srs-his-01',
    topicId: 'sangam-age',
    subjectId: 'tamil-nadu-history',
    concept: 'Keezhadi Archaeological Excavations',
    frontEn: 'In which river basin is the Keezhadi excavation site located, and what century BCE has carbon dating confirmed?',
    frontTa: 'கீழடி அகழாய்வு எந்த ஆற்றுப்படுகையில் அமைந்துள்ளது? கதிரியக்க கார்பன் கணிப்பு எந்த நூற்றாண்டை உறுதி செய்துள்ளது?',
    backEn: 'Vaigai River basin (Sivagangai district). Dated back to 6th Century BCE (c. 580 BCE), proving contemporary Sangam urban literacy.',
    backTa: 'வைகை ஆற்றுப்படுகை (சிவகங்கை மாவட்டம்). கி.மு. 6-ஆம் நூற்றாண்டு (கி.மு. 580) என உறுதிப்படுத்தப்பட்டுள்ளது.',
    category: 'History',
    pyqReference: 'TNPSC Gr I 2023 / Gr II 2024',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 9,
      subject: 'Social Science (History)',
      unitNumber: 3,
      unitTitle: 'Early Tamil Society and Culture',
      pageRange: '42-46',
    },
  },
  {
    id: 'srs-his-02',
    topicId: 'indus-valley-civilization',
    subjectId: 'history-and-culture-of-india',
    concept: 'Great Bath & Dockyard Locations',
    frontEn: 'Where was the Great Bath discovered, and where was the world\'s oldest tidal dockyard found in the Indus Valley Civilization?',
    frontTa: 'சிந்துவெளி நாகரிகத்தின் "பெருங்குளம்" எங்கு கண்டறியப்பட்டது? உலகின் பழமையான கப்பல் கட்டும் தளம் எங்குள்ளது?',
    backEn: 'Great Bath: Mohenjo-daro. Tidal Dockyard: Lothal (Gujarat, on Bhogavo river).',
    backTa: 'பெருங்குளம்: மொகஞ்சதாரோ. கப்பல் கட்டும் தளம்: லோத்தல் (குஜராத், போகோவா நதிக்கரை).',
    category: 'History',
    pyqReference: 'TNPSC Gr IV 2021',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 6,
      subject: 'Social Science (Term 1)',
      unitNumber: 3,
      unitTitle: 'Indus Valley Civilisation',
      pageRange: '135-140',
    },
  },
  {
    id: 'srs-his-03',
    topicId: 'tirukkural',
    subjectId: 'general-tamil',
    concept: 'வள்ளுவர் குறிக்கும் நாட்டின் ஐந்து அணிகலன்கள்',
    frontEn: 'According to Tirukkural (Couplet 738), what are the 5 jewels (அணிகலன்கள்) that make a glorious nation?',
    frontTa: 'திருக்குறள் (குறள் 738) வழி, ஒரு நாட்டிற்குரிய ஐந்து அணிகலன்களாக வள்ளுவர் எவற்றைக் குறிப்பிடுகிறார்?',
    backEn: '1. Freedom from disease (பிணியின்மை), 2. Wealth (செல்வம்), 3. Abundant harvest (விளைவு), 4. Happiness (இன்பம்), 5. Sound defense/security (ஏமம்).',
    backTa: '"பிணியின்மை செல்வம் விளைவின்பம் ஏமம் / இவையென்ப நாட்டிற்கணிகலன் ஐந்து" — 1. நோயின்மை, 2. செல்வம், 3. விளைச்சல், 4. இன்பம், 5. பாதுகாப்பு.',
    category: 'Tamil',
    pyqReference: 'TNPSC Gr I 2022 / Gr II 2022',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 10,
      subject: 'Tamil',
      unitNumber: 3,
      unitTitle: 'திருக்குறள் — நாடு அதிகாரம்',
      pageRange: '78-80',
    },
  },
  {
    id: 'srs-his-04',
    topicId: 'inm-revolt-1806',
    subjectId: 'indian-national-movement',
    concept: 'Vellore Mutiny (July 10, 1806)',
    frontEn: 'Who introduced the controversial leather cockade/turban that triggered the Vellore Mutiny of 1806?',
    frontTa: '1806 வேலூர் புரட்சிக்குக் காரணமான புதிய தலைப்பாகை மற்றும் தோல் தொப்பியை அறிமுகப்படுத்தியவர் யார்?',
    backEn: 'Commander-in-Chief Sir John Cradock (under Governor William Bentinck).',
    backTa: 'படைத்தளபதி சர் ஜான் கிரடாக் (Sir John Cradock). அப்போது சென்னை ஆளுநராக இருந்தவர் வில்லியம் பெண்டிங் பிரபு.',
    category: 'History',
    pyqReference: 'TNPSC Gr II 2022',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 8,
      subject: 'Social Science (Term 1)',
      unitNumber: 2,
      unitTitle: 'From Trade to Territory & People\'s Revolt',
      pageRange: '24-28',
    },
  },

  // ECONOMICS & DEVELOPMENT (Unit VI & IX)
  {
    id: 'srs-eco-01',
    topicId: 'monetary-policy',
    subjectId: 'indian-economy',
    concept: 'Repo Rate vs Reverse Repo Rate',
    frontEn: 'What is Repo Rate, and how does RBI raising the Repo Rate affect inflation and market liquidity?',
    frontTa: 'ரெப்போ விகிதம் என்றால் என்ன? ரிசர்வ் வங்கி ரெப்போ விகிதத்தை உயர்த்தினால் சந்தைப் பணப்புழக்கம் மற்றும் பணவீக்கம் எவ்வாறு மாறும்?',
    backEn: 'Repo Rate: Rate at which RBI lends short-term funds to commercial banks against government securities. Raising it reduces money supply and curbs inflation.',
    backTa: 'ரெப்போ விகிதம்: வணிக வங்கிகளுக்கு ரிசர்வ் வங்கி வழங்கும் குறுகிய காலக் கடன் வட்டி. இதை உயர்த்தினால் பணப்புழக்கம் குறைந்து, பணவீக்கம் கட்டுப்படுத்தப்படும்.',
    category: 'Economy',
    pyqReference: 'TNPSC Gr I 2024',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 12,
      subject: 'Economics',
      unitNumber: 6,
      unitTitle: 'Banking & Monetary Policy',
      pageRange: '128-132',
    },
  },
  {
    id: 'srs-eco-02',
    topicId: 'tamil-nadu-economy',
    subjectId: 'tamil-nadu-administration',
    concept: 'Detroit of Asia & Textile Capital',
    frontEn: 'Which city in Tamil Nadu is famously known as the "Detroit of Asia", and which is known as the "Textile Valley of Tamil Nadu"?',
    frontTa: 'தமிழ்நாட்டின் எந்த நகரம் "ஆசியாவின் டெட்ராய்ட்" எனவும், எது "ஜவுளிப் பள்ளத்தாக்கு" எனவும் அழைக்கப்படுகிறது?',
    backEn: 'Detroit of Asia: Chennai (due to heavy automobile manufacturing). Textile Valley / Knitwear capital: Tiruppur and Coimbatore-Erode belt.',
    backTa: 'ஆசியாவின் டெட்ராய்ட்: சென்னை (தானியங்கி வாகனத் தயாரிப்பு). பின்னலாடை / ஜவுளி தலைநகரம்: திருப்பூர் மற்றும் கோவை-ஈரோடு மண்டலம்.',
    category: 'TN-Admin',
    pyqReference: 'TNPSC Gr II 2024 / Gr IV 2022',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 11,
      subject: 'Economics',
      unitNumber: 11,
      unitTitle: 'Tamil Nadu Economy',
      pageRange: '254-260',
    },
  },

  // APTITUDE & MENTAL ABILITY (Unit X)
  {
    id: 'srs-apt-01',
    topicId: 'lcm-and-hcf',
    subjectId: 'aptitude-and-mental-ability',
    concept: 'Product of Two Numbers Formula',
    frontEn: 'What is the golden mathematical relationship between LCM, HCF, and two numbers A and B?',
    frontTa: 'மீ.பொ.வ (HCF), மீ.சி.ம (LCM) மற்றும் இரண்டு எண்கள் A, B ஆகியவற்றிற்கு இடையிலான தங்கத் தொடர்பு சமன்பாடு என்ன?',
    backEn: 'Product of two numbers = LCM × HCF (i.e., A × B = LCM × HCF).',
    backTa: 'இரு எண்களின் பெருக்கற்பலன் = அவற்றின் மீ.சி.ம × மீ.பொ.வ (A × B = LCM × HCF).',
    category: 'Aptitude',
    pyqReference: 'TNPSC Gr IV 2022 / 2024',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 6,
      subject: 'Mathematics (Term 2)',
      unitNumber: 1,
      unitTitle: 'Numbers: HCF and LCM',
      pageRange: '12-18',
    },
  },
  {
    id: 'srs-apt-02',
    topicId: 'simple-and-compound-interest',
    subjectId: 'aptitude-and-mental-ability',
    concept: 'CI - SI Difference for 2 Years',
    frontEn: 'What is the exact shortcut formula for the difference between Compound Interest and Simple Interest for 2 years?',
    frontTa: '2 ஆண்டுகளுக்கு கூட்டு வட்டிக்கும் தனிவட்டிக்கும் இடையேயான வித்தியாசத்திற்கான விரைவுச் சமன்பாடு என்ன?',
    backEn: 'Difference (D) = P × (R / 100)²',
    backTa: 'வித்தியாசம் (D) = P × (R / 100)²',
    category: 'Aptitude',
    pyqReference: 'TNPSC Gr II 2022 / Gr I 2023',
    repetitionCount: 0,
    easinessFactor: 2.5,
    intervalDays: 1,
    leitnerBox: 1,
    samacheerCitation: {
      standard: 8,
      subject: 'Mathematics',
      unitNumber: 4,
      unitTitle: 'Life Mathematics',
      pageRange: '136-138',
    },
  },
];

const SRS_STORAGE_KEY = 'aspire1_srs_cards_v2';
const REVIEW_HISTORY_KEY = 'aspire1_srs_history_v2';

export class SpacedRepetitionService {
  private static cachedCards: QuickCard[] | null = null;

  /**
   * Loads all cards from storage, seeding with high-yield items if not present
   */
  public static getAllCards(): QuickCard[] {
    if (this.cachedCards) return [...this.cachedCards];

    if (typeof localStorage === 'undefined') {
      return [...HIGH_YIELD_TNPSC_SRS_SEED_CARDS];
    }

    try {
      const raw = localStorage.getItem(SRS_STORAGE_KEY);
      if (raw) {
        const parsed: QuickCard[] = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Merge with any new seed cards that might not exist yet
          const existingIds = new Set(parsed.map(c => c.id));
          const missingSeeds = HIGH_YIELD_TNPSC_SRS_SEED_CARDS.filter(s => !existingIds.has(s.id));
          const combined = [...parsed, ...missingSeeds];
          this.cachedCards = combined;
          return combined;
        }
      }
    } catch (e) {
      console.warn('[SpacedRepetitionService] Failed to load cards from storage, using seed cards:', e);
    }

    // First run initialization
    this.cachedCards = [...HIGH_YIELD_TNPSC_SRS_SEED_CARDS];
    this.saveAllCards(this.cachedCards);
    return [...this.cachedCards];
  }

  /**
   * Persists cards to storage and sync queue
   */
  public static saveAllCards(cards: QuickCard[]): void {
    this.cachedCards = [...cards];
    if (typeof localStorage === 'undefined') return;

    try {
      localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(cards));
      // Queue offline sync
      SyncService.enqueue('usr_default_aspirant', 'card', 'UPDATE', {
        cardCount: cards.length,
        updatedAt: new Date().toISOString(),
      }).catch(console.warn);
    } catch (e) {
      console.warn('[SpacedRepetitionService] Failed to persist cards:', e);
    }
  }

  /**
   * Core SM-2 Calculation Function
   */
  public static calculateSm2Review(
    currentCard: QuickCard,
    rating: SrsRating // 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
  ): SrsCalculationResult {
    let rep = currentCard.repetitionCount || 0;
    let ef = currentCard.easinessFactor || 2.5;
    let box: 1 | 2 | 3 | 4 | 5 = currentCard.leitnerBox || 1;
    let intervalDays = 1;

    // SuperMemo mapping: 1 -> 1 (Again), 2 -> 3 (Pass with difficulty), 3 -> 4 (Good), 4 -> 5 (Easy)
    const q = rating === 1 ? 1 : rating === 2 ? 3 : rating === 3 ? 4 : 5;

    // Update Easiness Factor: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    ef = ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    if (ef < 1.3) ef = 1.3;
    if (ef > 3.0) ef = 3.0;

    if (rating === 1) {
      // Again: Reset repetitions and return to Box 1
      rep = 0;
      intervalDays = 1;
      box = 1;
    } else {
      // Successful recall
      rep += 1;
      if (rep === 1) {
        intervalDays = rating === 4 ? 3 : 1;
      } else if (rep === 2) {
        intervalDays = rating === 4 ? 6 : 3;
      } else {
        const factor = rating === 2 ? 1.2 : rating === 4 ? ef * 1.3 : ef;
        intervalDays = Math.round((currentCard.intervalDays || 1) * factor);
      }

      // Progress Leitner box based on intervals
      if (intervalDays < 3) box = 1;
      else if (intervalDays < 7) box = 2;
      else if (intervalDays < 14) box = 3;
      else if (intervalDays < 30) box = 4;
      else box = 5;
    }

    const now = new Date();
    const nextReview = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);

    return {
      intervalDays,
      repetitionCount: rep,
      easinessFactor: Math.round(ef * 100) / 100,
      leitnerBox: box,
      nextReviewDueAt: nextReview.toISOString(),
    };
  }

  /**
   * Records a user's review outcome for a card
   */
  public static recordReview(cardId: string, rating: SrsRating): QuickCard {
    const allCards = this.getAllCards();
    const index = allCards.findIndex(c => c.id === cardId);
    if (index === -1) {
      throw new Error(`Card with ID ${cardId} not found`);
    }

    const currentCard = allCards[index];
    const calc = this.calculateSm2Review(currentCard, rating);

    const updatedCard: QuickCard = {
      ...currentCard,
      repetitionCount: calc.repetitionCount,
      easinessFactor: calc.easinessFactor,
      intervalDays: calc.intervalDays,
      leitnerBox: calc.leitnerBox,
      lastReviewedAt: new Date().toISOString(),
      nextReviewDueAt: calc.nextReviewDueAt,
      status: rating === 1 ? 'DIDNT_KNOW' : rating === 2 ? 'REVIEW_LATER' : 'GOT_IT',
    };

    allCards[index] = updatedCard;
    this.saveAllCards(allCards);

    // Save history event
    this.appendHistory(cardId, rating, calc);

    // Record formal journey learning event
    journeyService.recordLearningEvent({
      type: 'REVIEW_COMPLETED',
      topicId: updatedCard.topicId,
      unitId: 'srs-deck',
      subjectId: updatedCard.subjectId,
      metadata: {
        cardId,
        rating,
        leitnerBox: calc.leitnerBox,
        intervalDays: calc.intervalDays,
      },
    });

    return updatedCard;
  }

  /**
   * Retrieves all cards currently due for review
   */
  public static getDueCards(subjectId?: string): QuickCard[] {
    const all = this.getAllCards();
    const now = new Date().getTime();

    return all.filter(c => {
      if (subjectId && c.subjectId !== subjectId) return false;
      if (!c.nextReviewDueAt) return true; // Never reviewed -> due immediately
      const dueTime = new Date(c.nextReviewDueAt).getTime();
      return now >= dueTime;
    });
  }

  /**
   * Retrieves cards filtered by specific topic or book
   */
  public static getCardsForTopic(topicId: string): QuickCard[] {
    const all = this.getAllCards();
    return all.filter(c => c.topicId === topicId);
  }

  /**
   * Retrieves rich aggregate stats for UI dashboards
   */
  public static getDeckStats(): DeckStatistics {
    const all = this.getAllCards();
    const now = new Date().getTime();

    let dueCount = 0;
    let masteredCount = 0;
    let learningCount = 0;
    let reviewingCount = 0;
    let positiveRecalls = 0;
    let totalRecalls = 0;

    for (const c of all) {
      if (!c.nextReviewDueAt || now >= new Date(c.nextReviewDueAt).getTime()) {
        dueCount++;
      }

      const box = c.leitnerBox || 1;
      if (box === 5) masteredCount++;
      else if (box >= 3) reviewingCount++;
      else learningCount++;

      if (c.status === 'GOT_IT') positiveRecalls++;
      if (c.status) totalRecalls++;
    }

    const retentionRate = totalRecalls > 0 ? Math.round((positiveRecalls / totalRecalls) * 100) : 85;

    return {
      totalCards: all.length,
      dueTodayCount: dueCount,
      masteredCount,
      learningCount,
      reviewingCount,
      retentionRatePercent: retentionRate,
    };
  }

  private static appendHistory(cardId: string, rating: SrsRating, calc: SrsCalculationResult): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem(REVIEW_HISTORY_KEY);
      const history = raw ? JSON.parse(raw) : [];
      history.push({
        cardId,
        rating,
        intervalDays: calc.intervalDays,
        box: calc.leitnerBox,
        timestamp: new Date().toISOString(),
      });
      // Cap at last 500 reviews
      if (history.length > 500) history.splice(0, history.length - 500);
      localStorage.setItem(REVIEW_HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Ignore history persistence error
    }
  }

  // ==========================================
  // STAGE 25: LEITNER 5-BOX & COGNITIVE STAMINA
  // ==========================================
  private static srsFlashcards: SrsFlashcard[] = [...CANONICAL_SRS_FLASHCARDS];

  public static getSrsFlashcards(): SrsFlashcard[] {
    return this.srsFlashcards;
  }

  public static getDueSrsFlashcards(): SrsFlashcard[] {
    const now = new Date();
    return this.srsFlashcards.filter((card) => {
      if (!card.nextReviewDueAt) return true;
      return new Date(card.nextReviewDueAt) <= now;
    });
  }

  public static getBoxSummaries(): LeitnerBoxSummary[] {
    const boxes: LeitnerBoxNumber[] = [1, 2, 3, 4, 5];
    const now = new Date();

    return boxes.map((box) => {
      const boxCards = this.srsFlashcards.filter((c) => c.currentBox === box);
      const dueCards = boxCards.filter((c) => new Date(c.nextReviewDueAt) <= now);

      const labelsEn = ['Box 1 (Daily)', 'Box 2 (3 Days)', 'Box 3 (Weekly)', 'Box 4 (Bi-Weekly)', 'Box 5 (Mastered)'];
      const labelsTa = ['பெட்டி 1 (தினசரி)', 'பெட்டி 2 (3 நாட்கள்)', 'பெட்டி 3 (வாரம்)', 'பெட்டி 4 (14 நாட்கள்)', 'பெட்டி 5 (தேர்ச்சி)'];

      return {
        box,
        labelEn: labelsEn[box - 1],
        labelTa: labelsTa[box - 1],
        intervalDays: LEITNER_BOX_INTERVALS[box],
        cardCount: boxCards.length,
        dueCount: dueCards.length,
        colorHex: LEITNER_BOX_COLORS[box],
      };
    });
  }

  public static processCardReview(cardId: string, confidence: ReviewConfidence): SrsFlashcard {
    const cardIndex = this.srsFlashcards.findIndex((c) => c.id === cardId);
    if (cardIndex === -1) throw new Error(`Card ${cardId} not found`);

    const card = { ...this.srsFlashcards[cardIndex] };
    const now = new Date();

    let nextBox = card.currentBox;
    if (confidence === 'AGAIN') {
      nextBox = 1;
      card.correctStreak = 0;
    } else if (confidence === 'HARD') {
      card.correctStreak = Math.max(1, card.correctStreak);
    } else if (confidence === 'GOOD') {
      nextBox = Math.min(5, card.currentBox + 1) as LeitnerBoxNumber;
      card.correctStreak += 1;
    } else if (confidence === 'EASY') {
      nextBox = Math.min(5, card.currentBox + 2) as LeitnerBoxNumber;
      card.correctStreak += 2;
    }

    const intervalDays = LEITNER_BOX_INTERVALS[nextBox];
    const nextDueDate = new Date(now.getTime() + intervalDays * 86400000);

    card.currentBox = nextBox;
    card.intervalDays = intervalDays;
    card.lastReviewedAt = now.toISOString();
    card.nextReviewDueAt = nextDueDate.toISOString();
    card.totalReviews += 1;
    card.retentionProbability = this.calculateRetention(0, nextBox);

    this.srsFlashcards[cardIndex] = card;
    return card;
  }

  public static calculateRetention(daysElapsed: number, box: LeitnerBoxNumber): number {
    const stability = LEITNER_STABILITY_FACTORS[box];
    const retention = Math.exp(-daysElapsed / stability) * 100;
    return Math.max(10, Math.min(100, Math.round(retention)));
  }

  public static calculateCognitiveStamina(activeMinutes: number): CognitiveStaminaMetric {
    let zone: CognitiveFatigueZone = 'PEAK_FOCUS';
    let staminaScore = 100;
    let fatigueRiskPct = 5;
    let speedDropPct = 0;
    let actionEn = 'Prime cognitive performance. Attack complex assertion-reason questions and aptitude now.';
    let actionTa = 'உச்சகட்ட மூளை செயல்பாடு. சிக்கலான கூற்று வினாக்கள் மற்றும் திறனறிவுக் கணக்குகளை இப்போதே முடிக்கவும்.';

    if (activeMinutes <= 60) {
      staminaScore = Math.max(88, Math.round(100 - activeMinutes * 0.2));
      fatigueRiskPct = Math.round(activeMinutes * 0.15);
      speedDropPct = 0;
      zone = 'PEAK_FOCUS';
    } else if (activeMinutes <= 120) {
      zone = 'MODERATE_FATIGUE';
      const m2 = activeMinutes - 60;
      staminaScore = Math.max(65, Math.round(88 - m2 * 0.35));
      fatigueRiskPct = Math.round(15 + m2 * 0.4);
      speedDropPct = 12;
      actionEn = 'Moderate fatigue detected. Take a 30-second deep breath, hydrate, and maintain 54s/question tempo.';
      actionTa = 'மிதமான சோர்வு. 30 விநாடி ஆழ மூச்சுப் பயிற்சி எடுத்து, ஒரு வினாவிற்கு 54 விநாடி வேகத்தைத் தொடரவும்.';
    } else {
      zone = 'SEVERE_EXHAUSTION';
      const m3 = activeMinutes - 120;
      staminaScore = Math.max(35, Math.round(65 - m3 * 0.5));
      fatigueRiskPct = Math.min(85, Math.round(40 + m3 * 0.7));
      speedDropPct = 28;
      actionEn = 'High cognitive decay risk! Circle negative keywords (NOT/INCORRECT) to avoid reading traps in final OMR shading.';
      actionTa = 'கடும் கவனக்குறைவு அபாயம்! இறுதி OMR நிழலிடலில் தவறுகள் நேராமல் "NOT/தவறானது" சொற்களை கவனமாக வாசிக்கவும்.';
    }

    return {
      sessionMinutesActive: activeMinutes,
      staminaScore,
      zone,
      fatigueRiskPct,
      recommendedActionEn: actionEn,
      recommendedActionTa: actionTa,
      speedDropPct,
    };
  }
}
