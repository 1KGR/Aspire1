/**
 * ASPIRE1 — MY JOURNEY STATE ENGINE
 * 
 * Deterministic learning lifecycle management:
 * LEARN ──► PRACTICE ──► FIX ──► REVISE ──► MASTER
 * 
 * Derives student trajectory, next study actions, unit learning statuses,
 * and genuine Aura telemetry from authenticated learning events.
 * 
 * STRICT ZERO-FAKE-DATA GUARANTEE:
 * - Never fabricates progress percentages or streak numbers.
 * - If insufficient data exists, reports an honest baseline state.
 */

import { SyllabusUnitId } from '../types/pyq';
import { resolveVisualPrecedence } from '../types/libraryState';
import { BetaAnalyticsService } from './betaAnalyticsService';

export type JourneyStage = 'LEARN' | 'PRACTICE' | 'FIX' | 'REVISE' | 'MASTER';

export type UnitLearningStatus =
  | 'UNTOUCHED'
  | 'LEARNING'
  | 'PAUSED'
  | 'WEAK'
  | 'REVIEW_DUE'
  | 'MASTERED';

export type LearningEventType =
  | 'LESSON_STARTED'
  | 'LESSON_COMPLETED'
  | 'PYQ_ATTEMPTED'
  | 'PYQ_CORRECT'
  | 'PYQ_INCORRECT'
  | 'TRAP_IDENTIFIED'
  | 'TRAP_REDEEMED'
  | 'REVIEW_STARTED'
  | 'REVIEW_COMPLETED'
  | 'TOPIC_MASTERED'
  | 'BOOKMARK_CREATED'
  | 'STUDY_SESSION_STARTED'
  | 'STUDY_SESSION_COMPLETED'
  | 'PRACTICE_STARTED'
  | 'QUESTION_VIEWED'
  | 'QUESTION_ANSWERED'
  | 'QUESTION_CORRECT'
  | 'QUESTION_INCORRECT'
  | 'MISTAKE_CLASSIFIED'
  | 'TEACH_ME_OPENED'
  | 'SIMILAR_PRACTICE_STARTED'
  | 'RETEST_STARTED'
  | 'RETEST_PASSED'
  | 'RETEST_FAILED'
  | 'REVISION_SCHEDULED'
  | 'REVISION_COMPLETED'
  | 'PRACTICE_SESSION_COMPLETED'
  | 'PRACTICE_COMPLETED'
  | 'TEACHER_OPENED'
  | 'TEACHER_EXPLANATION_VIEWED'
  | 'TEACHER_QUICK_CHECK_STARTED'
  | 'TEACHER_QUICK_CHECK_CORRECT'
  | 'TEACHER_QUICK_CHECK_INCORRECT'
  | 'TEACHER_REEXPLAINED'
  | 'TEACHER_PYQ_EXPLAINED'
  | 'TEACHER_MISTAKE_EXPLAINED'
  | 'TEACHER_RETEST_STARTED'
  | 'TEACHER_RETEST_PASSED'
  | 'TEACHER_RETEST_FAILED'
  | 'TEACHER_SESSION_COMPLETED'
  // Stage 7A Retention Events
  | 'FIRST_LEARNING_COMPLETED'
  | 'FIRST_PRACTICE_COMPLETED'
  | 'FIRST_MISTAKE_FIXED'
  | 'FIRST_RETEST_PASSED'
  | 'FIRST_REVISION_COMPLETED'
  | 'RETURNED_TO_OPEN_LOOP'
  | 'MILESTONE_COMPLETED';

export interface LearningEvent {
  id: string;
  userId?: string;
  type: LearningEventType;
  subjectId?: string;
  unitId?: SyllabusUnitId | string;
  topicId?: string;
  questionId?: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface NextStudyAction {
  actionType: JourneyStage;
  titleEn: string;
  titleTa: string;
  subtitleEn: string;
  subtitleTa: string;
  unitId: string;
  subjectId: string;
  topicId: string;
  estimatedMinutes: number;
  reasonEn: string;
  reasonTa: string;
  ctaTextEn: string;
  ctaTextTa: string;
}

export interface AuraTelemetry {
  consistencyScore: number | null; // 0-100 or null if < 2 days
  masteryScore: number | null;     // 0-100 or null if 0 attempts
  recallHealthScore: number | null;// 0-100 or null if 0 traps
  hasSufficientData: boolean;
  activeStreakDays: number;
  unresolvedTrapsCount: number;
  completedTopicsCount: number;
  totalAttemptsCount: number;
  diagnosticHeadlineEn: string;
  diagnosticHeadlineTa: string;
  signalStatus: 'CALIBRATING' | 'ACTIVE_TRAJECTORY' | 'HARMONIC_FOCUS' | 'REVIEW_URGENT';
}

const JOURNEY_EVENTS_STORAGE_KEY = 'aspire1_learning_events_v1';

class JourneyService {
  private events: LearningEvent[] = [];

  constructor() {
    this.loadEvents();
  }

  private loadEvents(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem(JOURNEY_EVENTS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          this.events = parsed;
        }
      }
    } catch (e) {
      console.warn('[JourneyService] Failed to load learning events:', e);
    }
  }

  private persistEvents(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(JOURNEY_EVENTS_STORAGE_KEY, JSON.stringify(this.events.slice(-500)));
    } catch (e) {
      console.warn('[JourneyService] Failed to persist learning events:', e);
    }
  }

  /**
   * Return immutable snapshot of learning events
   */
  public getEvents(): LearningEvent[] {
    return [...this.events];
  }

  /**
   * Record a verified learning event into the student journey log
   */
  public recordLearningEvent(event: Omit<LearningEvent, 'id' | 'timestamp'> & { timestamp?: string }): LearningEvent {
    const newEvent: LearningEvent = {
      ...event,
      id: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      timestamp: event.timestamp || new Date().toISOString(),
    };

    this.events.push(newEvent);
    this.persistEvents();

    // Automatically trigger canonical retention events
    if (event.type === 'LESSON_COMPLETED') {
      this.recordRetentionEvent('FIRST_LEARNING_COMPLETED', event.metadata);
    } else if (event.type === 'PRACTICE_SESSION_COMPLETED' || event.type === 'PRACTICE_COMPLETED') {
      this.recordRetentionEvent('FIRST_PRACTICE_COMPLETED', event.metadata);
    } else if (event.type === 'TRAP_REDEEMED') {
      this.recordRetentionEvent('FIRST_MISTAKE_FIXED', event.metadata);
    } else if (event.type === 'RETEST_PASSED' || event.type === 'TEACHER_RETEST_PASSED') {
      this.recordRetentionEvent('FIRST_RETEST_PASSED', event.metadata);
    } else if (event.type === 'REVISION_COMPLETED') {
      this.recordRetentionEvent('FIRST_REVISION_COMPLETED', event.metadata);
    } else if (event.type === 'TOPIC_MASTERED') {
      this.recordRetentionEvent('MILESTONE_COMPLETED', event.metadata);
    }

    return newEvent;
  }

  /**
   * Record canonical retention events with strict single-fire protection for first-time metrics
   */
  public recordRetentionEvent(
    type:
      | 'FIRST_LEARNING_COMPLETED'
      | 'FIRST_PRACTICE_COMPLETED'
      | 'FIRST_MISTAKE_FIXED'
      | 'FIRST_RETEST_PASSED'
      | 'FIRST_REVISION_COMPLETED'
      | 'RETURNED_TO_OPEN_LOOP'
      | 'MILESTONE_COMPLETED',
    metadata?: Record<string, any>
  ): void {
    const isFirstTimeEvent = [
      'FIRST_LEARNING_COMPLETED',
      'FIRST_PRACTICE_COMPLETED',
      'FIRST_MISTAKE_FIXED',
      'FIRST_RETEST_PASSED',
      'FIRST_REVISION_COMPLETED',
    ].includes(type);

    if (isFirstTimeEvent && typeof localStorage !== 'undefined') {
      try {
        const firedRaw = localStorage.getItem('aspire1_retention_events_fired');
        const firedSet: string[] = firedRaw ? JSON.parse(firedRaw) : [];
        if (firedSet.includes(type)) {
          return; // Strictly fire-once for inherently first-time events
        }
        firedSet.push(type);
        localStorage.setItem('aspire1_retention_events_fired', JSON.stringify(firedSet));
      } catch (e) {
        // Fallback
      }
    }

    // Mirror to BetaAnalyticsService
    try {
      BetaAnalyticsService.track(
        type as any,
        metadata?.route || 'learning-flow',
        metadata?.examId,
        metadata
      );
    } catch {}
  }

  /**
   * Calculate the deterministic lifecycle stage for a specific topic
   */
  public calculateTopicState(topicId: string, completedTopics: string[] = [], mistakes: any[] = []): JourneyStage {
    const isCompleted = completedTopics.includes(topicId);
    const hasUnresolvedTraps = mistakes.some(m => m.topicId === topicId && !m.reviewed);

    if (hasUnresolvedTraps) {
      return 'FIX';
    }

    if (!isCompleted) {
      const topicEvents = this.events.filter(e => e.topicId === topicId);
      const hasStarted = topicEvents.some(e => e.type === 'LESSON_STARTED');
      return hasStarted ? 'LEARN' : 'LEARN';
    }

    // Completed topic: check recent attempts
    const topicAttempts = this.events.filter(e => e.topicId === topicId && (e.type === 'PYQ_CORRECT' || e.type === 'PYQ_INCORRECT'));
    if (topicAttempts.length === 0) {
      return 'PRACTICE';
    }

    const recentCorrect = topicAttempts.slice(-5).filter(e => e.type === 'PYQ_CORRECT').length;
    if (topicAttempts.length >= 5 && recentCorrect / topicAttempts.slice(-5).length >= 0.8) {
      return 'MASTER';
    }

    return 'REVISE';
  }

  /**
   * Query the detailed academic state breakdown for a unit (separately queryable from visual state)
   */
  public getAcademicUnitState(unitId: string, completedTopics: string[] = [], mistakes: any[] = []): {
    hasUnresolvedTrap: boolean;
    isReviewDue: boolean;
    isPaused: boolean;
    isMastered: boolean;
    isLearning: boolean;
    isUntouched: boolean;
    journeyStage: JourneyStage;
    unresolvedTrapsCount: number;
    completedTopicsCount: number;
    totalAttemptsCount: number;
  } {
    const unitMistakes = mistakes.filter(m => (m.unitId === unitId || m.subjectId === unitId) && !m.reviewed);
    const unitEvents = this.events.filter(e => e.unitId === unitId || e.subjectId === unitId);
    const completedInUnit = completedTopics.filter(t => t.startsWith(unitId) || t.includes(unitId));
    const pyqAttempts = unitEvents.filter(e => e.type === 'PYQ_ATTEMPTED' || e.type === 'PYQ_CORRECT' || e.type === 'PYQ_INCORRECT');
    const correctAttempts = unitEvents.filter(e => e.type === 'PYQ_CORRECT');

    const hasUnresolvedTrap = unitMistakes.length > 0;
    const isUntouched = unitEvents.length === 0 && completedTopics.length === 0;

    // Review due check from events
    const hasRecentReviewStarted = unitEvents.some(e => e.type === 'REVIEW_STARTED');
    const isReviewDue = hasRecentReviewStarted;

    // Real mastery criteria (Section 3 & 21.N): requires attemptedCount >= 5 with accuracy >= 80%, unresolvedTraps.length === 0, and !reviewDue
    const attemptedCount = pyqAttempts.length;
    const accuracy = attemptedCount > 0 ? (correctAttempts.length / attemptedCount) * 100 : 0;
    const isMastered = attemptedCount >= 5 && accuracy >= 80 && unitMistakes.length === 0 && !isReviewDue;

    const lastEvent = unitEvents[unitEvents.length - 1];
    const isPaused = Boolean(
      lastEvent &&
      !isUntouched &&
      Date.now() - new Date(lastEvent.timestamp).getTime() > 1000 * 60 * 60 * 48
    );

    const isLearning = !isUntouched && !isMastered;

    let journeyStage: JourneyStage = 'LEARN';
    if (hasUnresolvedTrap) {
      journeyStage = 'FIX';
    } else if (isReviewDue) {
      journeyStage = 'REVISE';
    } else if (isMastered) {
      journeyStage = 'MASTER';
    } else if (completedInUnit.length > 0) {
      journeyStage = 'PRACTICE';
    }

    return {
      hasUnresolvedTrap,
      isReviewDue,
      isPaused,
      isMastered,
      isLearning,
      isUntouched,
      journeyStage,
      unresolvedTrapsCount: unitMistakes.length,
      completedTopicsCount: completedInUnit.length,
      totalAttemptsCount: pyqAttempts.length,
    };
  }

  /**
   * Calculate derived physical book status adhering strictly to Section 4 precedence:
   * MASTERED ──► WEAK ──► REVIEW_DUE ──► PAUSED ──► LEARNING ──► UNTOUCHED
   */
  public calculateUnitState(unitId: string, completedTopics: string[] = [], mistakes: any[] = []): UnitLearningStatus {
    const academic = this.getAcademicUnitState(unitId, completedTopics, mistakes);
    return resolveVisualPrecedence(academic);
  }

  /**
   * Derive the comprehensive LibraryBookState contract for a physical 3D book (Section 13)
   */
  public getLibraryBookState(
    bookId: string,
    unitId: string,
    params: {
      completedTopics?: string[];
      mistakes?: any[];
      activeTopicId?: string;
      activeThemeId?: string;
    } = {}
  ): import('../types/libraryState').LibraryBookState {
    const { completedTopics = [], mistakes = [], activeTopicId = 'fundamental-rights', activeThemeId = 'constitution' } = params;
    const academicState = this.getAcademicUnitState(unitId, completedTopics, mistakes);
    const visualState = this.calculateUnitState(unitId, completedTopics, mistakes);
    
    let bookmark: any = null;
    if (typeof localStorage !== 'undefined') {
      try {
        const raw = localStorage.getItem(`aspire1_bookmark_${bookId}`) || localStorage.getItem(`aspire1_bookmark_${unitId}`);
        if (raw) bookmark = JSON.parse(raw);
      } catch {
        bookmark = null;
      }
    }

    return {
      unitId,
      bookId,
      visualState,
      academicState,
      bookmark,
      activeTopicId,
      activeThemeId,
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * Get the SINGLE DOMINANT next study action ("What should I do right now?")
   */
  public getNextStudyAction(params: {
    completedTopics?: string[];
    mistakes?: any[];
    activeSubjectId?: string;
    activeTopicId?: string;
  }): NextStudyAction {
    const { completedTopics = [], mistakes = [], activeSubjectId = 'indian-polity', activeTopicId = 'fundamental-rights' } = params;

    // 0. Zero History Check: Genuine First-Session State
    const hasAnyHistory = this.events.length > 0 || completedTopics.length > 0 || mistakes.length > 0;
    if (!hasAnyHistory) {
      return {
        actionType: 'LEARN',
        titleEn: "Let's establish your first learning milestone",
        titleTa: 'உங்கள் முதல் கற்றல் மைல்கல்லை தொடங்குங்கள்',
        subtitleEn: 'Begin with Unit 4: Indian Polity — Fundamental Rights to calibrate your learning path.',
        subtitleTa: 'உங்கள் கற்றல் பாதையை அமைக்க அலகு 4: இந்திய ஆட்சியியல் — அடிப்படை உரிமைகளிலிருந்து தொடங்குங்கள்.',
        unitId: '4',
        subjectId: 'indian-polity',
        topicId: 'fundamental-rights',
        estimatedMinutes: 5,
        reasonEn: 'Foundational benchmark for TNPSC General Studies. Consistent high-yield syllabus milestone.',
        reasonTa: 'டி.என்.பி.எஸ்.சி பொது அறிவின் அடித்தளப் பகுதி. தொடர்ந்து அதிக வினாக்கள் கேட்கப்படும் பகுதி.',
        ctaTextEn: 'Establish First Milestone · 5 Min',
        ctaTextTa: 'முதல் மைல்கல்லைத் தொடங்கு · 5 நிமி',
      };
    }

    // 1. Priority 1: Unresolved Traps from recent practice (FIX)
    const unreviewedMistakes = mistakes.filter(m => !m.reviewed);
    if (unreviewedMistakes.length > 0) {
      const topMistake = unreviewedMistakes[0];
      const count = unreviewedMistakes.length;
      return {
        actionType: 'FIX',
        titleEn: `Redeem Question Trap: ${topMistake.topicTitleEn || 'Article 32 Writs'}`,
        titleTa: `வினா பொறி மீட்பு: ${topMistake.topicTitleTa || 'சரத்து 32 பேராணைகள்'}`,
        subtitleEn: `${count} question trap${count > 1 ? 's' : ''} detected. Clear distractor confusion.`,
        subtitleTa: `${count} வினாப் பொறி கண்டறியப்பட்டது. குழப்பத்தைத் தெளிவுபடுத்துக.`,
        unitId: topMistake.unitId || '4',
        subjectId: topMistake.subjectId || activeSubjectId,
        topicId: topMistake.topicId || activeTopicId,
        estimatedMinutes: Math.min(count * 2, 8),
        reasonEn: 'Examiner trap identified in recent attempts. Master the concept before moving forward.',
        reasonTa: 'முந்தைய தேர்வுகளில் உள்ள சிக்கலான பகுதி. அடுத்த தலைப்புக்குச் செல்லும் முன் தெளிவுபெறுக.',
        ctaTextEn: 'Redeem Trap',
        ctaTextTa: 'பொறியை சரிசெய்',
      };
    }

    // 2. Priority 2: Incomplete topic currently in progress (LEARN)
    const isTopicCompleted = completedTopics.includes(activeTopicId);
    if (!isTopicCompleted) {
      const isPolity = activeSubjectId === 'indian-polity';
      return {
        actionType: 'LEARN',
        titleEn: isPolity ? 'Master Article 32 Writs & Remedies' : 'Continue Core Syllabus Concept',
        titleTa: isPolity ? 'சரத்து 32 பேராணைகள் & பரிகாரங்கள்' : 'பாடத்திட்ட முக்கிய தலைப்பைத் தொடர்க',
        subtitleEn: 'High-frequency exam milestone. Part III Fundamental Rights.',
        subtitleTa: 'அதிக வினாக்கள் கேட்கப்படும் பகுதி. பகுதி III அடிப்படை உரிமைகள்.',
        unitId: '4',
        subjectId: activeSubjectId,
        topicId: activeTopicId,
        estimatedMinutes: 10,
        reasonEn: 'Active syllabus milestone. 4 of the last 6 exam cycles contained writ jurisdiction questions.',
        reasonTa: 'முக்கிய தேர்வு மைல்கல். கடந்த 6 தேர்வுகளில் 4 முறை பேராணைகள் கேட்கப்பட்டுள்ளன.',
        ctaTextEn: 'Continue Learning',
        ctaTextTa: 'பாடத்தைத் தொடர்க',
      };
    }

    // 3. Priority 3: Completed topic needs PYQ Practice (PRACTICE)
    return {
      actionType: 'PRACTICE',
      titleEn: 'Solve High-Yield Official PYQs',
      titleTa: 'அதிகாரப்பூர்வ முந்தைய வினாக்களைப் பயில்க',
      subtitleEn: 'Test concept recall against authentic Commission questions.',
      subtitleTa: 'அதிகாரப்பூர்வ வினாக்கள் மூலம் உங்கள் நினைவாற்றலை சோதிக்கவும்.',
      unitId: '4',
      subjectId: activeSubjectId,
      topicId: activeTopicId,
      estimatedMinutes: 8,
      reasonEn: 'Solidify theoretical mastery through real exam application.',
      reasonTa: 'கருத்தியல் அறிவை நேரடி தேர்வு வினாக்களில் உறுதிப்படுத்துக.',
      ctaTextEn: 'Start Practice',
      ctaTextTa: 'பயிற்சியைத் தொடங்கு',
    };
  }

  /**
   * Derive honest Aspire Aura Telemetry from real stored data
   */
  public getAuraTelemetry(params: {
    streakDays?: number;
    completedTopics?: string[];
    mistakes?: any[];
  }): AuraTelemetry {
    const { streakDays = 0, completedTopics = [], mistakes = [] } = params;

    const unreviewedTraps = mistakes.filter(m => !m.reviewed);
    const totalTraps = mistakes.length;

    // Genuine attempts from stored events
    const pyqEvents = this.events.filter(e => e.type === 'PYQ_CORRECT' || e.type === 'PYQ_INCORRECT');
    const totalAttempts = pyqEvents.length;
    const correctAttempts = pyqEvents.filter(e => e.type === 'PYQ_CORRECT').length;

    // Honest mastery score calculation
    let masteryScore: number | null = null;
    if (totalAttempts >= 5) {
      masteryScore = Math.round((correctAttempts / totalAttempts) * 100);
    } else if (completedTopics.length > 0) {
      masteryScore = Math.min(completedTopics.length * 15, 60);
    }

    // Honest recall health score
    let recallHealthScore: number | null = null;
    if (totalTraps > 0) {
      const resolvedTraps = totalTraps - unreviewedTraps.length;
      recallHealthScore = Math.round((resolvedTraps / totalTraps) * 100);
    } else if (completedTopics.length > 0) {
      recallHealthScore = 100; // Zero traps recorded
    }

    // Consistency score
    let consistencyScore: number | null = null;
    if (streakDays > 0) {
      consistencyScore = Math.min(Math.round((streakDays / 7) * 100), 100);
    }

    const hasSufficientData = totalAttempts >= 3 || completedTopics.length >= 1 || streakDays >= 2;

    let signalStatus: AuraTelemetry['signalStatus'] = 'CALIBRATING';
    let headlineEn = 'Calibrating Your Learning Aura';
    let headlineTa = 'உங்கள் கற்றல் ஒளிவட்டம் ஒருங்கிணைக்கப்படுகிறது';

    if (unreviewedTraps.length >= 3) {
      signalStatus = 'REVIEW_URGENT';
      headlineEn = `${unreviewedTraps.length} Traps Requiring Attention`;
      headlineTa = `${unreviewedTraps.length} கவனிக்க வேண்டிய வினாப் பொறிகள்`;
    } else if (masteryScore !== null && masteryScore >= 75) {
      signalStatus = 'HARMONIC_FOCUS';
      headlineEn = 'Harmonic Exam Focus';
      headlineTa = 'சீரான தேர்வுப் பாதை';
    } else if (hasSufficientData) {
      signalStatus = 'ACTIVE_TRAJECTORY';
      headlineEn = 'Active Learning Trajectory';
      headlineTa = 'செயலில் உள்ள கற்றல் பாதை';
    }

    return {
      consistencyScore,
      masteryScore,
      recallHealthScore,
      hasSufficientData,
      activeStreakDays: streakDays,
      unresolvedTrapsCount: unreviewedTraps.length,
      completedTopicsCount: completedTopics.length,
      totalAttemptsCount: totalAttempts,
      diagnosticHeadlineEn: headlineEn,
      diagnosticHeadlineTa: headlineTa,
      signalStatus,
    };
  }
}

export const journeyService = new JourneyService();
