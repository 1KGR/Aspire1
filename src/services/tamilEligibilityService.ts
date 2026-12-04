/**
 * ASPIRE1 — COMPULSORY TAMIL ELIGIBILITY SERVICE (STAGE 22)
 * Manages Diagnostic Evaluations, 40% Gatekeeper Logic, Sandhi Rulebook & Glossary Queries
 */

import {
  TamilQuestion,
  TamilPartCategory,
  TamilDiagnosticResult,
  TamilSectionScore,
  TamilQuestionTopic,
  SandhiRuleItem,
  AdminGlossaryTerm,
  LiteratureScholarItem,
} from '../types/tamilEligibility';
import {
  CANONICAL_TAMIL_QUESTIONS,
  CANONICAL_SANDHI_RULES,
  CANONICAL_ADMIN_GLOSSARY,
  CANONICAL_TAMIL_SCHOLARS,
} from '../data/canonicalTamilEligibilityData';

const STORAGE_LAST_ATTEMPT_KEY = 'aspire1_tamil_diagnostic_last_attempt_v1';

export class TamilEligibilityService {
  /**
   * Retrieves questions with optional Part A/B/C filter
   */
  public static getQuestions(partFilter?: TamilPartCategory): TamilQuestion[] {
    if (!partFilter) return CANONICAL_TAMIL_QUESTIONS;
    return CANONICAL_TAMIL_QUESTIONS.filter((q) => q.part === partFilter);
  }

  /**
   * Retrieves single question by ID
   */
  public static getQuestionById(id: string): TamilQuestion | undefined {
    return CANONICAL_TAMIL_QUESTIONS.find((q) => q.id === id);
  }

  /**
   * Retrieves Sandhi Rules
   */
  public static getSandhiRules(typeFilter?: 'VALLINAM_MIGUM' | 'VALLINAM_MIGAADHU'): SandhiRuleItem[] {
    if (!typeFilter) return CANONICAL_SANDHI_RULES;
    return CANONICAL_SANDHI_RULES.filter((r) => r.ruleType === typeFilter);
  }

  /**
   * Retrieves Administrative Glossary terms with search filter
   */
  public static getAdminGlossary(query?: string): AdminGlossaryTerm[] {
    if (!query || !query.trim()) return CANONICAL_ADMIN_GLOSSARY;
    const q = query.toLowerCase().trim();
    return CANONICAL_ADMIN_GLOSSARY.filter(
      (term) =>
        term.englishTerm.toLowerCase().includes(q) ||
        term.officialTamilTerm.includes(q) ||
        term.departmentContext.toLowerCase().includes(q)
    );
  }

  /**
   * Retrieves Tamil Scholars and reform leaders
   */
  public static getTamilScholars(): LiteratureScholarItem[] {
    return CANONICAL_TAMIL_SCHOLARS;
  }

  /**
   * Evaluates diagnostic test based on G.O. Ms. No. 133 40% threshold
   */
  public static evaluateDiagnostic(
    answers: Record<string, 'A' | 'B' | 'C' | 'D' | 'E'>
  ): TamilDiagnosticResult {
    const questions = CANONICAL_TAMIL_QUESTIONS;
    const totalQuestions = questions.length;
    const maxMarks = totalQuestions * 1.5;

    let correctCount = 0;
    let wrongCount = 0;
    let optionECount = 0;
    let attempted = 0;

    const breakdown: Record<string, TamilSectionScore> = {
      'Part A': {
        part: 'Part A: Grammar (இலக்கணம்)',
        attempted: 0,
        correct: 0,
        wrong: 0,
        optionE: 0,
        marksObtained: 0,
        maxMarks: 0,
        accuracyRate: 0,
      },
      'Part B': {
        part: 'Part B: Literature (இலக்கியம்)',
        attempted: 0,
        correct: 0,
        wrong: 0,
        optionE: 0,
        marksObtained: 0,
        maxMarks: 0,
        accuracyRate: 0,
      },
      'Part C': {
        part: 'Part C: Scholars (அறிஞர்களும் தொண்டும்)',
        attempted: 0,
        correct: 0,
        wrong: 0,
        optionE: 0,
        marksObtained: 0,
        maxMarks: 0,
        accuracyRate: 0,
      },
    };

    const topicStats: Record<string, { correct: number; total: number; samacheerCitation: string }> = {};

    questions.forEach((q) => {
      const partKey = q.part.startsWith('Part A')
        ? 'Part A'
        : q.part.startsWith('Part B')
        ? 'Part B'
        : 'Part C';

      breakdown[partKey].maxMarks += 1.5;

      if (!topicStats[q.topic]) {
        topicStats[q.topic] = { correct: 0, total: 0, samacheerCitation: q.samacheerCitation };
      }
      topicStats[q.topic].total += 1;

      const chosen = answers[q.id];
      if (chosen) {
        attempted += 1;
        breakdown[partKey].attempted += 1;

        if (chosen === 'E') {
          optionECount += 1;
          breakdown[partKey].optionE += 1;
        } else if (chosen === q.correctOption) {
          correctCount += 1;
          breakdown[partKey].correct += 1;
          breakdown[partKey].marksObtained += 1.5;
          topicStats[q.topic].correct += 1;
        } else {
          wrongCount += 1;
          breakdown[partKey].wrong += 1;
        }
      }
    });

    Object.keys(breakdown).forEach((k) => {
      const sec = breakdown[k];
      const validAttempts = sec.correct + sec.wrong;
      sec.accuracyRate = validAttempts > 0 ? Math.round((sec.correct / validAttempts) * 100) : 0;
    });

    const rawMarks = correctCount * 1.5;
    const percentage = Math.round((rawMarks / maxMarks) * 1000) / 10;
    const isQualified = percentage >= 40.0;

    const weakTopics: TamilQuestionTopic[] = [];
    const strongTopics: TamilQuestionTopic[] = [];

    Object.entries(topicStats).forEach(([topic, stat]) => {
      if (stat.correct / stat.total >= 0.7) {
        strongTopics.push(topic as TamilQuestionTopic);
      } else {
        weakTopics.push(topic as TamilQuestionTopic);
      }
    });

    // Targeted Remediation Curriculum from Samacheer
    const prescribedRemediation = weakTopics.slice(0, 3).map((topic) => {
      const stat = topicStats[topic];
      return {
        unitTitle: `${topic} விதிகளும் பயிற்சிகளும்`,
        actionTa: `${topic} தொடர்பான விதிகளைப் படித்து, சமச்சீர் கல்விப் பயிற்சிகளை முடிக்கவும்.`,
        actionEn: `Revise fundamental grammatical/literary guidelines for ${topic}.`,
        samacheerBook: stat ? stat.samacheerCitation : '10th Std Tamil Unit 3',
      };
    });

    const result: TamilDiagnosticResult = {
      totalQuestions,
      attempted,
      correctCount,
      wrongCount,
      optionECount,
      rawMarks,
      maxMarks,
      percentage,
      isQualified,
      qualifyingThreshold: 40.0,
      partBreakdown: breakdown,
      weakTopics,
      strongTopics,
      prescribedRemediation,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    try {
      localStorage.setItem(STORAGE_LAST_ATTEMPT_KEY, JSON.stringify(result));
    } catch {
      // Storage unavailable fallback
    }

    return result;
  }

  /**
   * Retrieves last saved diagnostic attempt
   */
  public static getLatestAttempt(): TamilDiagnosticResult | null {
    try {
      const stored = localStorage.getItem(STORAGE_LAST_ATTEMPT_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }
}
