/**
 * ASPIRE1 — CLOSED BETA ANALYTICS DEFINITIONS (STAGE 7A)
 * 
 * Strict specifications for activation, learning, continuity, and retention metrics.
 * Every metric has an explicit EVENT, DEFINITION, TIME WINDOW, and POPULATION.
 * 
 * ZERO-FAKE-DATA CONTRACT:
 * - Real human cohort verification only.
 * - Meaningful learning action requirement for retention (page opens never count).
 * - Displays "INSUFFICIENT DATA" until minimum cohort threshold is met.
 */

export interface MetricSpecification {
  event: string;
  name: string;
  category: 'ACTIVATION' | 'LEARNING' | 'CONTINUITY' | 'RETENTION';
  definition: string;
  timeWindow: string;
  population: string;
  minimumSampleSize: number;
}

export const BETA_EVENT_DEFINITIONS: Record<string, MetricSpecification> = {
  // --- ACTIVATION ---
  ONBOARDING_COMPLETED: {
    event: 'ONBOARDING_COMPLETED',
    name: 'Onboarding Completion',
    category: 'ACTIVATION',
    definition: 'Student completes Phase 1 (Goal & Timeline), Phase 2 (Rhythm & Method), and Phase 3 (Diagnostic & Launch Blueprint).',
    timeWindow: 'First 24 hours of installation',
    population: 'All authenticated beta participants who initiated onboarding.',
    minimumSampleSize: 5,
  },
  FIRST_LEARNING_STARTED: {
    event: 'LESSON_STARTED',
    name: 'First Learning Started',
    category: 'ACTIVATION',
    definition: 'Student launches their first foundational concept lesson from the Home Dominant Recommendation.',
    timeWindow: 'Within 48 hours of onboarding completion',
    population: 'Participants who completed onboarding.',
    minimumSampleSize: 5,
  },
  FIRST_LEARNING_COMPLETED: {
    event: 'FIRST_LEARNING_COMPLETED',
    name: 'First Milestone Established',
    category: 'ACTIVATION',
    definition: 'Student completes the 7-step pedagogical cycle (Context, Explanation, Facts, Traps, Memory Hook, Exam PYQ, and Quick Check) without early exit.',
    timeWindow: 'Single study session',
    population: 'Participants who started their first lesson.',
    minimumSampleSize: 5,
  },
  FIRST_PRACTICE_COMPLETED: {
    event: 'FIRST_PRACTICE_COMPLETED',
    name: 'First Practice Completed',
    category: 'ACTIVATION',
    definition: 'Student finishes a verified PYQ practice set or closes an active Open Loop with authentic question submission.',
    timeWindow: 'Within 72 hours of onboarding',
    population: 'Participants who established their first learning milestone.',
    minimumSampleSize: 5,
  },

  // --- LEARNING ---
  CONCEPTS_LEARNED: {
    event: 'LESSON_COMPLETED',
    name: 'Concepts Learned',
    category: 'LEARNING',
    definition: 'Total count of unique syllabus concepts where explanation and quick check have been successfully completed.',
    timeWindow: 'Cumulative across participant lifetime',
    population: 'All active learning participants.',
    minimumSampleSize: 1,
  },
  PRACTICE_COMPLETED: {
    event: 'PRACTICE_COMPLETED',
    name: 'Practice Sets Completed',
    category: 'LEARNING',
    definition: 'Total count of practice drills or PYQ test sessions submitted with evaluated answers.',
    timeWindow: 'Cumulative across participant lifetime',
    population: 'All active learning participants.',
    minimumSampleSize: 1,
  },
  FIRST_MISTAKE_FIXED: {
    event: 'FIRST_MISTAKE_FIXED',
    name: 'First Mistake Resolved',
    category: 'LEARNING',
    definition: 'Student identifies an examiner trap or concept gap, reviews the pedagogical explanation, and clears the red warning.',
    timeWindow: 'Cumulative across participant lifetime',
    population: 'Participants who have recorded at least one question error in their mistake log.',
    minimumSampleSize: 3,
  },
  FIRST_RETEST_PASSED: {
    event: 'FIRST_RETEST_PASSED',
    name: 'First Retest Passed',
    category: 'LEARNING',
    definition: 'Student correctly answers a targeted retest question on a previously failed concept, demonstrating genuine recall repair.',
    timeWindow: 'Cumulative across participant lifetime',
    population: 'Participants with active mistake records who attempted a retest.',
    minimumSampleSize: 3,
  },
  FIRST_REVISION_COMPLETED: {
    event: 'FIRST_REVISION_COMPLETED',
    name: 'First Spaced Revision Completed',
    category: 'LEARNING',
    definition: 'Student executes a scheduled spaced repetition checkpoint (2, 7, 14, or 30 days) to prevent cognitive decay.',
    timeWindow: 'On or after the scheduled interval date',
    population: 'Participants with due revision checkpoints.',
    minimumSampleSize: 3,
  },

  // --- CONTINUITY ---
  RETURNED_TO_OPEN_LOOP: {
    event: 'RETURNED_TO_OPEN_LOOP',
    name: 'Open Loop Resumed',
    category: 'CONTINUITY',
    definition: 'Student returns to Home and clicks the CONTINUE dominant move to close yesterday\'s cognitive open loop without decision friction.',
    timeWindow: 'Within 96 hours of open loop creation',
    population: 'Participants who have a pending open loop seed saved from a previous session.',
    minimumSampleSize: 5,
  },
  MILESTONE_COMPLETED: {
    event: 'MILESTONE_COMPLETED',
    name: 'Syllabus Milestone Mastered',
    category: 'CONTINUITY',
    definition: 'Student achieves 80%+ accuracy across foundational PYQs in an entire syllabus topic node.',
    timeWindow: 'Cumulative across participant lifetime',
    population: 'All active learning participants.',
    minimumSampleSize: 3,
  },

  // --- RETENTION (MEANINGFUL LEARNING ACTIONS ONLY) ---
  D1_RETENTION: {
    event: 'D1_RETENTION',
    name: 'Day 1 Learning Retention',
    category: 'RETENTION',
    definition: 'A real beta participant who returns between 20 and 36 hours after onboarding and executes at least ONE meaningful learning action (lesson, practice, retest, or revision). A page open alone does NOT count.',
    timeWindow: '20 to 36 hours from first onboarding event',
    population: 'Real human participants who completed onboarding >= 24 hours ago (simulated personas strictly excluded).',
    minimumSampleSize: 5,
  },
  D3_RETENTION: {
    event: 'D3_RETENTION',
    name: 'Day 3 Learning Retention',
    category: 'RETENTION',
    definition: 'A real beta participant who returns between 60 and 84 hours after onboarding and executes at least ONE meaningful learning action. A page open alone does NOT count.',
    timeWindow: '60 to 84 hours from first onboarding event',
    population: 'Real human participants who completed onboarding >= 72 hours ago (simulated personas strictly excluded).',
    minimumSampleSize: 5,
  },
  D7_RETENTION: {
    event: 'D7_RETENTION',
    name: 'Day 7 Learning Retention',
    category: 'RETENTION',
    definition: 'A real beta participant who returns between 144 and 192 hours (6-8 days) after onboarding and executes at least ONE meaningful learning action. A page open alone does NOT count.',
    timeWindow: '144 to 192 hours from first onboarding event',
    population: 'Real human participants who completed onboarding >= 168 hours ago (simulated personas strictly excluded).',
    minimumSampleSize: 5,
  },
  D14_RETENTION: {
    event: 'D14_RETENTION',
    name: 'Day 14 Learning Retention',
    category: 'RETENTION',
    definition: 'A real beta participant who returns between 312 and 360 hours (13-15 days) after onboarding and executes at least ONE meaningful learning action. A page open alone does NOT count.',
    timeWindow: '312 to 360 hours from first onboarding event',
    population: 'Real human participants who completed onboarding >= 336 hours ago (simulated personas strictly excluded).',
    minimumSampleSize: 5,
  },
};
