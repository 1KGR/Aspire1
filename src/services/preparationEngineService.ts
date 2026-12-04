import {
  DailyPlanTask,
  DailyPlanSummary,
  WeeklyPlanDay,
  WeeklyTarget,
  WeeklyReview,
} from '../types';

export const INITIAL_PLAN_TASKS: DailyPlanTask[] = [
  {
    id: 'task-01-academy',
    orderNumber: 1,
    titleEn: 'Academy Portion Sync',
    titleTa: 'பயிற்சி மையப் பாட ஒருங்கிணைப்பு',
    subtitleEn: 'Indian Polity: Articles 12–35',
    subtitleTa: 'இந்திய அரசியலமைப்பு: சரத்து 12–35',
    subject: 'Indian Polity',
    topicId: 'fundamental-rights',
    type: 'academy_sync',
    durationMinutes: 30,
    status: 'NOT_STARTED',
    priority: 'IMPORTANT',
    reasonType: 'ACADEMY',
    reasonEn: 'Assigned in your active study plan syllabus: Fundamental Rights.',
    reasonTa: 'உங்கள் தீவிர படிப்புத் திட்டப் பாடத்திட்டத்தில் ஒதுக்கப்பட்டது.',
    xpAward: 40,
    targetScreen: 'topic',
    targetTopicId: 'fundamental-rights',
  },
  {
    id: 'task-02-learn',
    orderNumber: 2,
    titleEn: 'Learn Article 32 & Writs',
    titleTa: 'சரத்து 32 & 5 பேராணைகள் கற்றல்',
    subtitleEn: 'The Heart & Soul of Constitution',
    subtitleTa: 'அரசியலமைப்பின் இதயம் மற்றும் ஆன்மா',
    subject: 'Indian Polity',
    topicId: 'fundamental-rights',
    type: 'learn',
    durationMinutes: 25,
    status: 'NOT_STARTED',
    priority: 'UP_NEXT',
    reasonType: 'SYLLABUS',
    reasonEn: 'Highest weighted polity topic. Tested in every single TNPSC prelims.',
    reasonTa: 'அரசியலமைப்பில் மிக அதிக மதிப்பெண் தரும் தலையாய பகுதி.',
    xpAward: 40,
    targetScreen: 'learning-session',
    targetTopicId: 'fundamental-rights',
  },
  {
    id: 'task-03-practice',
    orderNumber: 3,
    titleEn: 'Practice 15 Verified PYQs',
    titleTa: '15 உண்மை முந்தைய வினாக்கள் பயிற்சி',
    subtitleEn: 'TNPSC Group I & II (2021–2024)',
    subtitleTa: 'TNPSC குரூப் I & II (2021–2024)',
    subject: 'Indian Polity',
    topicId: 'fundamental-rights',
    type: 'practice',
    durationMinutes: 20,
    status: 'NOT_STARTED',
    priority: 'RECOMMENDED',
    reasonType: 'PYQ',
    reasonEn: 'Authentic previous year exam patterns on Fundamental Rights.',
    reasonTa: 'அடிப்படை உரிமைகள் தொடர்பான உண்மையான தேர்வு வினாக்கள்.',
    xpAward: 30,
    targetScreen: 'topic',
    targetTopicId: 'fundamental-rights',
  },
  {
    id: 'task-04-weakness',
    orderNumber: 4,
    titleEn: 'Weakness Fix: DPSP Non-Justiciability',
    titleTa: 'பலவீனப் பகுதி: அரசு வழிகாட்டு நெறிமுறைகள்',
    subtitleEn: 'Concept Gap Resolution (Articles 36–51)',
    subtitleTa: 'குழப்பங்களைத் தீர்க்கும் சிறப்புப் பகுதி',
    subject: 'Indian Polity',
    topicId: 'dpsp',
    type: 'weakness_fix',
    durationMinutes: 20,
    status: 'NOT_STARTED',
    priority: 'RECOMMENDED',
    reasonType: 'WEAKNESS',
    reasonEn: 'You missed 3 questions related to DPSP vs Fundamental Rights recently.',
    reasonTa: 'சமீபத்திய வினாடி வினாவில் இதில் 3 தவறுகள் பதிவாகியுள்ளன.',
    xpAward: 30,
    targetScreen: 'topic',
    targetTopicId: 'dpsp',
  },
  {
    id: 'task-05-revision',
    orderNumber: 5,
    titleEn: 'Quick Cards Spaced Revision',
    titleTa: 'விரைவு அட்டைகள் மறுஆய்வு',
    subtitleEn: 'Tamil Grammar: வேற்றுமை உருபுகள் (5 cards)',
    subtitleTa: 'தமிழ் இலக்கணம்: வேற்றுமை உருபுகள் (5 அட்டைகள்)',
    subject: 'General Tamil',
    topicId: 'vetrumai',
    type: 'revision',
    durationMinutes: 10,
    status: 'NOT_STARTED',
    priority: 'RECOMMENDED',
    reasonType: 'REVISION',
    reasonEn: 'Spaced repetition schedule: 48-hour recall check due today.',
    reasonTa: 'நினைவுத்திறன் இடைவெளி மறுஆய்வு இன்று நிலுவையில் உள்ளது.',
    xpAward: 20,
    targetScreen: 'learn',
  },
  {
    id: 'task-06-quiz',
    orderNumber: 6,
    titleEn: 'Daily Diagnostic Challenge',
    titleTa: 'தினசரி சவால் வினாடி வினா',
    subtitleEn: '10 Mixed Questions (Polity + Tamil + Aptitude)',
    subtitleTa: '10 கலப்பு வினாக்கள்',
    subject: 'Mixed Prelims',
    type: 'daily_quiz',
    durationMinutes: 15,
    status: 'NOT_STARTED',
    priority: 'OPTIONAL',
    reasonType: 'EXAM_URGENCY',
    reasonEn: 'Tests retention under exam timer pressure.',
    reasonTa: 'தேர்வு நேர அழுத்தத்தில் நினைவுகூர்தலை சோதிக்கிறது.',
    xpAward: 30,
    targetScreen: 'learn',
  },
];

export const INITIAL_PLAN_SUMMARY: DailyPlanSummary = {
  date: 'Thursday, Sep 17',
  dateTa: 'வியாழன், செப்டம்பர் 17',
  totalMinutes: 120,
  completedMinutes: 0,
  totalTasks: 6,
  completedTasks: 0,
  streakDays: 5,
  xpEarned: 0,
  isAdjustedForMissedDay: false,
};

export const INITIAL_WEEKLY_DAYS: WeeklyPlanDay[] = [
  { dayName: 'Monday', dayShort: 'Mon', dayShortTa: 'திங்கள்', dateNumber: 14, isToday: false, isCompleted: true, isMissed: false, tasksCount: 5 },
  { dayName: 'Tuesday', dayShort: 'Tue', dayShortTa: 'செவ்வாய்', dateNumber: 15, isToday: false, isCompleted: true, isMissed: false, tasksCount: 5 },
  { dayName: 'Wednesday', dayShort: 'Wed', dayShortTa: 'புதன்', dateNumber: 16, isToday: false, isCompleted: true, isMissed: false, tasksCount: 6 },
  { dayName: 'Thursday', dayShort: 'Thu', dayShortTa: 'வியாழன்', dateNumber: 17, isToday: true, isCompleted: false, isMissed: false, tasksCount: 6 },
  { dayName: 'Friday', dayShort: 'Fri', dayShortTa: 'வெள்ளி', dateNumber: 18, isToday: false, isCompleted: false, isMissed: false, tasksCount: 5 },
  { dayName: 'Saturday', dayShort: 'Sat', dayShortTa: 'சனி', dateNumber: 19, isToday: false, isCompleted: false, isMissed: false, tasksCount: 6 },
  { dayName: 'Sunday', dayShort: 'Sun', dayShortTa: 'ஞாயிறு', dateNumber: 20, isToday: false, isCompleted: false, isMissed: false, tasksCount: 4 },
];

export const INITIAL_WEEKLY_TARGET: WeeklyTarget = {
  focusSubjectsEn: ['Indian Polity', 'General Tamil', 'HCF / LCM'],
  focusSubjectsTa: ['இந்திய ஆட்சியியல்', 'பொதுத்தமிழ்', 'மீ.பொ.வ / மீ.சி.ம'],
  sessionsTarget: 6,
  sessionsDone: 3,
  pyqsTarget: 80,
  pyqsDone: 45,
  revisionsTarget: 3,
  revisionsDone: 2,
};

export const INITIAL_WEEKLY_REVIEW: WeeklyReview = {
  weekRange: 'Sep 14 — Sep 20, 2026',
  consistencyScore: 88,
  daysActive: 4,
  questionsSolved: 58,
  accuracyPct: 82,
  topicsCompleted: 3,
  weaknessProgress: [
    { topicEn: 'Writ Jurisdiction (Art 32 vs 226)', topicTa: 'பேராணை வரம்பு (சரத்து 32 vs 226)', state: 'Improving' },
    { topicEn: 'Preamble 42nd Amendment', topicTa: 'முகப்புரை 42வது திருத்தம்', state: 'Mastered' },
    { topicEn: 'DPSP Articles 36–51', topicTa: 'அரசு வழிகாட்டு நெறிமுறைகள்', state: 'Needs Review' },
  ],
  nextWeekPrioritiesEn: [
    'Union Executive: President Pardoning vs Governor (Art 72 vs 161)',
    'General Tamil: திருக்குறள் — ஊக்கமுடைமை & செய்ந்நன்றி அறிதல்',
    'Aptitude: Percentage to Profit & Loss Transitions',
  ],
  nextWeekPrioritiesTa: [
    'குடியரசுத் தலைவர் மன்னிப்பளிக்கும் அதிகாரம் vs ஆளுநர் (சரத்து 72 vs 161)',
    'பொதுத்தமிழ்: திருக்குறள் — ஊக்கமுடைமை & செய்ந்நன்றி அறிதல்',
    'கணிதம்: சதவீதம் மற்றும் லாப-நட்டக் கணக்குகள்',
  ],
};

/**
 * Personal Preparation Engine Service
 * Synthesizes adaptive schedules, dynamic time compression, and guilt-free adjustments.
 */
export class PreparationEngineService {
  /**
   * Adjusts daily plan dynamically to fit user available minutes
   */
  static adjustPlanForAvailableTime(
    _currentTasks: DailyPlanTask[],
    targetMinutes: number
  ): DailyPlanTask[] {
    if (targetMinutes <= 20) {
      return [
        {
          id: 'task-20m-repair',
          orderNumber: 1,
          titleEn: 'Focused Concept Repair: Article 32 Writs',
          titleTa: 'கவனம் செலுத்தும் கருத்து சரிசெய்தல்: சரத்து 32 பேராணைகள்',
          subtitleEn: '20-minute repair: Resolve confusion before drilling',
          subtitleTa: '20 நிமிட சரிசெய்தல்: குழப்பங்களைத் தீர்க்கவும்',
          subject: 'Indian Polity',
          topicId: 'fundamental-rights',
          type: 'weakness_fix',
          durationMinutes: 12,
          status: 'NOT_STARTED',
          priority: 'UP_NEXT',
          reasonType: 'WEAKNESS',
          reasonEn: 'High-speed 20-minute calibration: Addresses most urgent gap without overload.',
          reasonTa: '20 நிமிட சீரமைப்பு: சுமையின்றி மிக அவசியமான பகுதியை சரிசெய்கிறது.',
          xpAward: 25,
          targetScreen: 'learning-session',
          targetTopicId: 'fundamental-rights',
        },
        {
          id: 'task-20m-revision',
          orderNumber: 2,
          titleEn: 'One Focused Revision Drill',
          titleTa: 'ஒருமுகப்படுத்தப்பட்ட விரைவு மீளாய்வு',
          subtitleEn: '5 high-frequency recall cards',
          subtitleTa: '5 விரைவு நினைவுகூர்தல் அட்டைகள்',
          subject: 'Indian Polity',
          type: 'revision',
          durationMinutes: 8,
          status: 'NOT_STARTED',
          priority: 'RECOMMENDED',
          reasonType: 'REVISION',
          reasonEn: 'Protects active retention interval under tight schedule.',
          reasonTa: 'நினைவுத்திறனைத் தக்கவைக்கும் விரைவுப் பயிற்சி.',
          xpAward: 15,
          targetScreen: 'learn',
        },
      ];
    }

    if (targetMinutes <= 30) {
      return [
        {
          id: 'task-30m-learn',
          orderNumber: 1,
          titleEn: 'Learn Article 32 & 5 Writs (High Yield)',
          titleTa: 'சரத்து 32 & 5 பேராணைகள் (அதிமுக்கியம்)',
          subtitleEn: 'High-speed concept breakdown',
          subtitleTa: 'விரைவுக் கோட்பாட்டு விளக்கம்',
          subject: 'Indian Polity',
          topicId: 'fundamental-rights',
          type: 'learn',
          durationMinutes: 10,
          status: 'NOT_STARTED',
          priority: 'UP_NEXT',
          reasonType: 'SYLLABUS',
          reasonEn: 'Compressed focus: Highest yield concept for your 30-minute block.',
          reasonTa: '30 நிமிட நேர ஒதுக்கீட்டிற்கு ஏற்ற அதிமுக்கியக் கருத்து.',
          xpAward: 30,
          targetScreen: 'learning-session',
          targetTopicId: 'fundamental-rights',
        },
        {
          id: 'task-30m-practice',
          orderNumber: 2,
          titleEn: '5 Essential PYQs',
          titleTa: '5 முக்கிய முந்தைய வினாக்கள்',
          subtitleEn: 'Direct TNPSC Group II repeat patterns',
          subtitleTa: 'TNPSC குரூப் 2 நேரடி வினாக்கள்',
          subject: 'Indian Polity',
          topicId: 'fundamental-rights',
          type: 'practice',
          durationMinutes: 10,
          status: 'NOT_STARTED',
          priority: 'RECOMMENDED',
          reasonType: 'PYQ',
          reasonEn: 'Active recall under speed constraint.',
          reasonTa: 'குறைந்த நேரத்தில் உடனடி நினைவுகூர்தல் பயிற்சி.',
          xpAward: 20,
          targetScreen: 'topic',
          targetTopicId: 'fundamental-rights',
        },
        {
          id: 'task-30m-revision',
          orderNumber: 3,
          titleEn: '5-Card Spaced Flashcards',
          titleTa: '5 விரைவு நினைவுகூர்தல் அட்டைகள்',
          subtitleEn: 'High-yield memory anchors',
          subtitleTa: 'அரசியலமைப்பு சரத்துகள் & திருத்தங்கள்',
          subject: 'General Studies',
          type: 'revision',
          durationMinutes: 5,
          status: 'NOT_STARTED',
          priority: 'RECOMMENDED',
          reasonType: 'REVISION',
          reasonEn: 'Protects active streak & memory retention.',
          reasonTa: 'நினைவுத்திறனைத் தக்கவைக்கும் விரைவுப் பயிற்சி.',
          xpAward: 15,
          targetScreen: 'learn',
        },
        {
          id: 'task-30m-quiz',
          orderNumber: 4,
          titleEn: 'Quick Check Diagnostic',
          titleTa: 'விரைவுப் புரிதல் சோதனை',
          subtitleEn: 'Instant active feedback',
          subtitleTa: 'உடனடி விடை விளக்கம்',
          subject: 'Mixed',
          type: 'daily_quiz',
          durationMinutes: 5,
          status: 'NOT_STARTED',
          priority: 'OPTIONAL',
          reasonType: 'USER_REQUEST',
          reasonEn: 'Day closure check.',
          reasonTa: 'இன்றைய இறுதிப் பயிற்சி.',
          xpAward: 15,
          targetScreen: 'learn',
        },
      ];
    }

    if (targetMinutes <= 45) {
      return [
        {
          ...INITIAL_PLAN_TASKS[0],
          durationMinutes: 15,
        },
        {
          ...INITIAL_PLAN_TASKS[1],
          durationMinutes: 15,
          priority: 'UP_NEXT',
        },
        {
          ...INITIAL_PLAN_TASKS[2],
          durationMinutes: 10,
        },
        {
          ...INITIAL_PLAN_TASKS[4],
          durationMinutes: 5,
        },
      ];
    }

    if (targetMinutes <= 90) {
      return [
        { ...INITIAL_PLAN_TASKS[0], durationMinutes: 20 },
        { ...INITIAL_PLAN_TASKS[1], durationMinutes: 25, priority: 'UP_NEXT' },
        { ...INITIAL_PLAN_TASKS[2], durationMinutes: 20 },
        { ...INITIAL_PLAN_TASKS[3], durationMinutes: 15 },
        { ...INITIAL_PLAN_TASKS[4], durationMinutes: 10 },
      ];
    }

    if (targetMinutes >= 300) {
      // 5-hour deep immersion schedule
      return [
        { ...INITIAL_PLAN_TASKS[0], durationMinutes: 45 },
        { ...INITIAL_PLAN_TASKS[1], durationMinutes: 60, priority: 'UP_NEXT' },
        { ...INITIAL_PLAN_TASKS[2], durationMinutes: 60, titleEn: 'Practice 40 Comprehensive PYQs', titleTa: '40 விரிவான முந்தைய வினாக்கள்' },
        { ...INITIAL_PLAN_TASKS[3], durationMinutes: 45 },
        { ...INITIAL_PLAN_TASKS[4], durationMinutes: 45, titleEn: 'In-Depth Tamil Grammar & Literature Revision', titleTa: 'தமிழ் இலக்கணம் & இலக்கியம் ஆழமான மறுஆய்வு' },
        { ...INITIAL_PLAN_TASKS[5], durationMinutes: 45, titleEn: 'Full 50-Question Prelims Sectional Mock', titleTa: '50 வினாக்கள் கொண்ட மாதிரித் தேர்வு' },
      ];
    }

    // Default 2-hour standard schedule
    return INITIAL_PLAN_TASKS;
  }

  /**
   * Guilt-Free Recalculation after a missed day
   * Never piles up massive backlog or shames the student
   */
  static recalculateAfterMissedDay(currentTasks: DailyPlanTask[] = INITIAL_PLAN_TASKS): {
    tasks: DailyPlanTask[];
    summaryPatch: Partial<DailyPlanSummary>;
  } {
    const tasks = currentTasks || INITIAL_PLAN_TASKS;
    // Re-sequence without adding extra hours
    const rebalanced = tasks.map((t, index) => {
      if (index === 0) {
        return {
          ...t,
          priority: 'UP_NEXT' as const,
          subtitleEn: 'Calm restart — key essentials first',
          subtitleTa: 'அமைதியான தொடக்கம் — முக்கியப் பாடங்கள் முதலில்',
        };
      }
      return { ...t, status: 'NOT_STARTED' as const };
    });

    return {
      tasks: rebalanced,
      summaryPatch: {
        isAdjustedForMissedDay: true,
        guiltFreeAdjustmentNoteEn:
          'You missed yesterday. No added backlog — your schedule has been smoothly recalibrated.',
        guiltFreeAdjustmentNoteTa:
          'நேற்று பயில இயலவில்லை. நிலுவைச் சுமை எதுவுமின்றி இன்றைய பாடத்திட்டம் சீராக திருத்தப்பட்டுள்ளது.',
      },
    };
  }

  /**
   * Promotes the next uncompleted task to UP_NEXT
   */
  static updatePrioritiesAfterCompletion(tasks: DailyPlanTask[]): DailyPlanTask[] {
    let assignedNext = false;
    return tasks.map((t) => {
      if (t.status === 'COMPLETED' || t.status === 'SKIPPED') {
        return { ...t, priority: 'RECOMMENDED' };
      }
      if (!assignedNext && t.status === 'NOT_STARTED') {
        assignedNext = true;
        return { ...t, priority: 'UP_NEXT' };
      }
      return t;
    });
  }

  /**
   * Recalculates remaining session after user spends focused minutes
   */
  static recalculateSession(
    currentTasks: DailyPlanTask[],
    spentMinutes: number,
    targetMinutes: number
  ): {
    updatedTasks: DailyPlanTask[];
    remainingMinutes: number;
    adaptationNoteEn: string;
    adaptationNoteTa: string;
  } {
    const remainingMinutes = Math.max(0, targetMinutes - spentMinutes);
    const adjusted = PreparationEngineService.adjustPlanForAvailableTime(currentTasks, remainingMinutes);

    return {
      updatedTasks: adjusted,
      remainingMinutes,
      adaptationNoteEn: `Session adapted: ${spentMinutes} min completed. ${remainingMinutes} min calibrated for remaining tasks.`,
      adaptationNoteTa: `நேரம் மாற்றியமைக்கப்பட்டது: ${spentMinutes} நிமிடம் முடிந்தது. மீதமுள்ள ${remainingMinutes} நிமிடங்களுக்கு பணிகள் சீரமைக்கப்பட்டுள்ளன.`,
    };
  }
}
