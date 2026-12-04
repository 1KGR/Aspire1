/**
 * ASPIRE1 — 12-YEAR PYQ FORENSIC TREND SERVICE
 * Provides filtering, yield tier categorization, recurrence probability analysis,
 * and high-yield topic recommendations across 2014–2026.
 */

import {
  CANONICAL_MICRO_TOPICS,
  CANONICAL_UNIT_SUMMARIES,
} from '../data/canonicalPyqTrendData';
import {
  ExaminerYieldTier,
  MicroTopicForensic,
  PyqForensicFilter,
  QuestionArchetype,
  UnitWeightageSummary,
} from '../types/pyqTrend';

export class PyqTrendService {
  /**
   * Get all unit weightage summaries (Units 1 to 10)
   */
  static getUnitSummaries(): UnitWeightageSummary[] {
    return CANONICAL_UNIT_SUMMARIES;
  }

  /**
   * Get summary for a specific unit number (1 to 10)
   */
  static getUnitSummary(unitNumber: number): UnitWeightageSummary | undefined {
    return CANONICAL_UNIT_SUMMARIES.find((u) => u.unitNumber === unitNumber);
  }

  /**
   * Filter micro-topics by comprehensive criteria
   */
  static getFilteredTopics(filter: PyqForensicFilter): MicroTopicForensic[] {
    return CANONICAL_MICRO_TOPICS.filter((topic) => {
      // Unit number filter
      if (filter.unitNumber !== null && topic.unitNumber !== filter.unitNumber) {
        return false;
      }

      // Yield tier filter
      if (filter.yieldTier !== 'ALL' && topic.yieldTier !== filter.yieldTier) {
        return false;
      }

      // Archetype filter
      if (filter.archetype !== 'ALL' && topic.primaryArchetype !== filter.archetype) {
        return false;
      }

      // Search query filter (matches English or Tamil names, subtopics, or Samacheer chapters)
      if (filter.searchQuery.trim().length > 0) {
        const q = filter.searchQuery.toLowerCase().trim();
        const matchesEn = topic.topicNameEn.toLowerCase().includes(q);
        const matchesTa = topic.topicNameTa.toLowerCase().includes(q);
        const matchesSub = topic.subtopic.toLowerCase().includes(q);
        const matchesUnit = topic.unitNameEn.toLowerCase().includes(q) || topic.unitNameTa.toLowerCase().includes(q);
        if (!matchesEn && !matchesTa && !matchesSub && !matchesUnit) {
          return false;
        }
      }

      return true;
    });
  }

  /**
   * Get top high-yield topics (repeat probability >= 90%)
   */
  static getUltraHighYieldTopics(): MicroTopicForensic[] {
    return CANONICAL_MICRO_TOPICS.filter((t) => t.yieldTier === 'ULTRA_HIGH');
  }

  /**
   * Get a specific micro topic by ID
   */
  static getTopicById(id: string): MicroTopicForensic | undefined {
    return CANONICAL_MICRO_TOPICS.find((t) => t.id === id);
  }

  /**
   * Compute overall forensic metrics
   */
  static getOverallStats() {
    const totalTopics = CANONICAL_MICRO_TOPICS.length;
    const ultraHighCount = CANONICAL_MICRO_TOPICS.filter((t) => t.yieldTier === 'ULTRA_HIGH').length;
    const highCount = CANONICAL_MICRO_TOPICS.filter((t) => t.yieldTier === 'HIGH').length;
    const avgRepeatProbability = Math.round(
      CANONICAL_MICRO_TOPICS.reduce((acc, t) => acc + t.repeatProbabilityPercent, 0) / totalTopics
    );

    const archetypeCounts: Record<QuestionArchetype, number> = {
      CHRONOLOGY_ORDER: 0,
      MATCH_PAIRS: 0,
      NEGATIVE_ASSERTION: 0,
      ASSERTION_REASON: 0,
      FACTUAL_STATUTE: 0,
      CONCEPTUAL_THEORY: 0,
    };

    CANONICAL_MICRO_TOPICS.forEach((t) => {
      archetypeCounts[t.primaryArchetype] = (archetypeCounts[t.primaryArchetype] || 0) + 1;
    });

    return {
      totalTopics,
      ultraHighCount,
      highCount,
      avgRepeatProbability,
      archetypeCounts,
    };
  }
}
