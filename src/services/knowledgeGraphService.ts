import {
  ExamNode,
  SubjectNode,
  UnitNode,
  TopicNode,
  ConceptNode,
  CanonicalPYQNode,
  GroundedContextBundle,
  CrossSyllabusBridge,
  DiagnosticDrillQuestion,
  BottleneckDiagnosticSummary,
} from '../types/knowledgeGraph';
import { TeacherGroundingBundle } from '../types/teacher';
import {
  CANONICAL_EXAMS,
  CANONICAL_SUBJECTS,
  CANONICAL_UNITS,
  CANONICAL_TOPICS,
  CANONICAL_CONCEPTS,
  CANONICAL_PYQS,
  CANONICAL_CROSS_SYLLABUS_BRIDGES,
  CANONICAL_DIAGNOSTIC_DRILL_QUESTIONS,
} from '../data/canonicalKnowledgeGraph';

export class KnowledgeGraphService {
  /* =========================================================
     1. BASIC ENTITY RETRIEVAL
     ========================================================= */
  static getExam(examId: string): ExamNode | null {
    return CANONICAL_EXAMS.find(e => e.id === examId) || null;
  }

  static getAllExams(): ExamNode[] {
    return CANONICAL_EXAMS;
  }

  static getSubjectsForExam(examId: string): SubjectNode[] {
    return CANONICAL_SUBJECTS.filter(s => s.examId === examId);
  }

  static getSubject(subjectId: string): SubjectNode | null {
    return CANONICAL_SUBJECTS.find(s => s.id === subjectId) || null;
  }

  static getUnitsForSubject(subjectId: string): UnitNode[] {
    return CANONICAL_UNITS.filter(u => u.subjectId === subjectId);
  }

  static getUnit(unitId: string): UnitNode | null {
    return CANONICAL_UNITS.find(u => u.id === unitId) || null;
  }

  static getTopicsForUnit(unitId: string): TopicNode[] {
    return CANONICAL_TOPICS.filter(t => t.unitId === unitId);
  }

  static getTopic(topicId: string): TopicNode | null {
    return CANONICAL_TOPICS.find(t => t.id === topicId) || null;
  }

  static getConcept(conceptId: string): ConceptNode | null {
    return CANONICAL_CONCEPTS.find(c => c.id === conceptId) || null;
  }

  static getConceptsForTopic(topicId: string): ConceptNode[] {
    return CANONICAL_CONCEPTS.filter(c => c.topicId === topicId);
  }

  /* =========================================================
     2. GRAPH RELATIONSHIP QUERIES
     ========================================================= */
  static getPYQsForConcept(conceptId: string): CanonicalPYQNode[] {
    return CANONICAL_PYQS.filter(p => p.conceptId === conceptId);
  }

  static getPYQsForTopic(topicId: string): CanonicalPYQNode[] {
    return CANONICAL_PYQS.filter(p => p.topicId === topicId);
  }

  static getPrerequisites(conceptId: string): ConceptNode[] {
    const concept = this.getConcept(conceptId);
    if (!concept || concept.prerequisiteConceptIds.length === 0) return [];
    return CANONICAL_CONCEPTS.filter(c => concept.prerequisiteConceptIds.includes(c.id));
  }

  /**
   * STAGE 5: Multi-Hop Prerequisite Traversal
   * 
   * Traverses prerequisite relationships up to maxDepth (default: 4).
   * Guarantees:
   * - Cycle protection via visited set.
   * - Strict bounds via maxDepth.
   * - Duplicate prevention.
   * - Missing-node tolerance (ignores non-existent concept IDs).
   * - Deterministic ordering (immediate prerequisites first, then their ancestors).
   * - ONLY traverses real relationships that exist in the canonical knowledge graph.
   */
  static getMultiHopPrerequisites(
    conceptId: string,
    options?: { maxDepth?: number }
  ): ConceptNode[] {
    const maxDepth = options?.maxDepth ?? 4;
    if (maxDepth <= 0) return [];

    const result: ConceptNode[] = [];
    const visited = new Set<string>();
    visited.add(conceptId);

    const queue: Array<{ id: string; depth: number }> = [];

    const rootConcept = this.getConcept(conceptId);
    if (!rootConcept) return [];

    for (const prereqId of rootConcept.prerequisiteConceptIds) {
      if (!visited.has(prereqId)) {
        queue.push({ id: prereqId, depth: 1 });
      }
    }

    while (queue.length > 0) {
      const item = queue.shift()!;
      if (visited.has(item.id)) continue;
      visited.add(item.id);

      const concept = this.getConcept(item.id);
      if (!concept) continue;

      result.push(concept);

      if (item.depth < maxDepth) {
        for (const nextPrereqId of concept.prerequisiteConceptIds) {
          if (!visited.has(nextPrereqId)) {
            queue.push({ id: nextPrereqId, depth: item.depth + 1 });
          }
        }
      }
    }

    return result;
  }

  /**
   * Returns prerequisite chain with explicit hop depth metadata
   */
  static getPrerequisiteChain(
    conceptId: string,
    options?: { maxDepth?: number }
  ): Array<{ concept: ConceptNode; hopLevel: number; parentConceptId: string }> {
    const maxDepth = options?.maxDepth ?? 4;
    if (maxDepth <= 0) return [];

    const result: Array<{ concept: ConceptNode; hopLevel: number; parentConceptId: string }> = [];
    const visited = new Set<string>();
    visited.add(conceptId);

    const queue: Array<{ id: string; depth: number; parentId: string }> = [];

    const rootConcept = this.getConcept(conceptId);
    if (!rootConcept) return [];

    for (const prereqId of rootConcept.prerequisiteConceptIds) {
      if (!visited.has(prereqId)) {
        queue.push({ id: prereqId, depth: 1, parentId: conceptId });
      }
    }

    while (queue.length > 0) {
      const item = queue.shift()!;
      if (visited.has(item.id)) continue;
      visited.add(item.id);

      const concept = this.getConcept(item.id);
      if (!concept) continue;

      result.push({
        concept,
        hopLevel: item.depth,
        parentConceptId: item.parentId,
      });

      if (item.depth < maxDepth) {
        for (const nextPrereqId of concept.prerequisiteConceptIds) {
          if (!visited.has(nextPrereqId)) {
            queue.push({ id: nextPrereqId, depth: item.depth + 1, parentId: concept.id });
          }
        }
      }
    }

    return result;
  }

  /**
   * STAGE 5: Prerequisite Bottleneck Detection
   * 
   * Uses multi-hop graph traversal and actual student learning evidence
   * to determine if a foundational concept is acting as a bottleneck.
   * 
   * Example: Student struggling with Writs (concept_art32_226_writs).
   * Graph: concept_preamble_sovereignty -> concept_art14_equality -> concept_art19_freedoms -> concept_art21_life_liberty -> concept_art32_226_writs.
   * If Article 32 or Article 21 has high mistakes / unresolved traps,
   * flags that the prerequisite concept needs reinforcement first.
   */
  static detectPrerequisiteBottleneck(
    conceptId: string,
    options?: {
      maxDepth?: number;
      mistakeHistory?: Array<{ conceptId?: string; topicId?: string; mistakeType?: string; reviewed?: boolean }>;
      learningEvents?: Array<{ type: string; conceptId?: string; topicId?: string }>;
    }
  ): {
    hasBottleneck: boolean;
    targetConceptId: string;
    bottleneckConcept: ConceptNode | null;
    hopLevel: number;
    weakPrerequisites: ConceptNode[];
    explanationEn: string;
    explanationTa: string;
    recommendedAction: 'REPAIR_PREREQUISITE' | 'PROCEED_CURRENT';
  } {
    const chain = this.getPrerequisiteChain(conceptId, { maxDepth: options?.maxDepth ?? 4 });
    const targetConcept = this.getConcept(conceptId);

    if (chain.length === 0 || !targetConcept) {
      return {
        hasBottleneck: false,
        targetConceptId: conceptId,
        bottleneckConcept: null,
        hopLevel: 0,
        weakPrerequisites: [],
        explanationEn: 'No prerequisite bottlenecks detected.',
        explanationTa: 'முன்நிபந்தனை தடைகள் ஏதும் கண்டறியப்படவில்லை.',
        recommendedAction: 'PROCEED_CURRENT',
      };
    }

    // Inspect real mistakes or learning events
    const mistakes = options?.mistakeHistory || (options as any)?.recentMistakes || [];
    const events = options?.learningEvents || [];

    const weakPrerequisites: ConceptNode[] = [];
    let primaryBottleneck: { concept: ConceptNode; hopLevel: number } | null = null;

    for (const hop of chain) {
      const pId = hop.concept.id;
      const pTopicId = hop.concept.topicId;

      // Count unresolved mistakes for this prerequisite
      const unreviewedMistakes = mistakes.filter(
        (m: any) => {
          const mConcept = String(m.conceptId || m.concept || '');
          const mTopic = String(m.topicId || m.topic || '');
          const matchConcept = mConcept && (
            mConcept === pId ||
            hop.concept.titleEn.toLowerCase().includes(mConcept.toLowerCase()) ||
            mConcept.toLowerCase().includes(hop.concept.titleEn.toLowerCase()) ||
            (mConcept.toLowerCase().includes('fundamental rights') && pTopicId === 'topic_polity_fundamental_rights') ||
            (mConcept.toLowerCase().includes('remedies') && hop.concept.titleEn.toLowerCase().includes('remedies'))
          );
          const matchTopic = (mTopic === pTopicId) || (mTopic && pTopicId.includes(mTopic));
          return (matchConcept || matchTopic) && !m.reviewed;
        }
      );

      // Check failed attempts or quick checks
      const failedAttempts = events.filter(
        (e) => (e.conceptId === pId || e.topicId === pTopicId) &&
               (e.type === 'PYQ_INCORRECT' || e.type === 'QUESTION_INCORRECT' || e.type === 'TEACHER_QUICK_CHECK_INCORRECT')
      );

      const correctAttempts = events.filter(
        (e) => (e.conceptId === pId || e.topicId === pTopicId) &&
               (e.type === 'PYQ_CORRECT' || e.type === 'QUESTION_CORRECT' || e.type === 'TEACHER_QUICK_CHECK_CORRECT')
      );

      const totalAttempts = failedAttempts.length + correctAttempts.length;
      const isWeak = unreviewedMistakes.length >= 1 || (totalAttempts >= 2 && (correctAttempts.length / totalAttempts) < 0.6);

      if (isWeak) {
        weakPrerequisites.push(hop.concept);
        if (!primaryBottleneck) {
          primaryBottleneck = { concept: hop.concept, hopLevel: hop.hopLevel };
        }
      }
    }

    if (primaryBottleneck) {
      const bConcept = primaryBottleneck.concept;
      return {
        hasBottleneck: true,
        targetConceptId: conceptId,
        bottleneckConcept: bConcept,
        hopLevel: primaryBottleneck.hopLevel,
        weakPrerequisites,
        explanationEn: `You're working on ${targetConcept.titleEn}. Your recent attempts suggest the prerequisite concept, ${bConcept.titleEn}, needs reinforcement first.`,
        explanationTa: `நீங்கள் ${targetConcept.titleTa} பகுதியில் பயில்கிறீர்கள். உங்கள் சமீபத்திய வினாக்கள், இதன் முன்நிபந்தனையான ${bConcept.titleTa}-ஐ முதலில் வலுப்படுத்த வேண்டும் என்பதைக் காட்டுகின்றன.`,
        recommendedAction: 'REPAIR_PREREQUISITE',
      };
    }

    return {
      hasBottleneck: false,
      targetConceptId: conceptId,
      bottleneckConcept: null,
      hopLevel: 0,
      weakPrerequisites: [],
      explanationEn: `Foundational prerequisites for ${targetConcept.titleEn} are in good standing.`,
      explanationTa: `${targetConcept.titleTa}-க்கான அடிப்படைக் கோட்பாடுகள் நல்ல நிலையில் உள்ளன.`,
      recommendedAction: 'PROCEED_CURRENT',
    };
  }

  static getCrossSubjectOverlaps(topicId: string): TopicNode[] {
    const topic = this.getTopic(topicId);
    if (!topic || topic.crossSubjectOverlapTopicIds.length === 0) return [];
    return CANONICAL_TOPICS.filter(t => topic.crossSubjectOverlapTopicIds.includes(t.id));
  }

  /* =========================================================
     3. COMPLETE EXAM HIERARCHY TREE
     ========================================================= */
  static getExamHierarchy(examId: string) {
    const exam = this.getExam(examId);
    if (!exam) return null;

    const subjects = this.getSubjectsForExam(examId).map(subject => {
      const units = this.getUnitsForSubject(subject.id).map(unit => {
        const topics = this.getTopicsForUnit(unit.id).map(topic => {
          const concepts = this.getConceptsForTopic(topic.id).map(concept => {
            const pyqs = this.getPYQsForConcept(concept.id);
            return {
              ...concept,
              pyqs,
            };
          });
          return {
            ...topic,
            concepts,
          };
        });
        return {
          ...unit,
          topics,
        };
      });
      return {
        ...subject,
        units,
      };
    });

    return {
      ...exam,
      subjects,
    };
  }

  /* =========================================================
     4. GROUNDED AI CONTEXT BUNDLE BUILDER
     ========================================================= */
  static buildGroundedContextBundle(conceptIdOrTopicId: string): GroundedContextBundle | null {
    // Check if directly a concept
    let concept = this.getConcept(conceptIdOrTopicId);

    // If a topic ID was supplied, pick its highest-yield primary concept
    let topic: TopicNode | null = null;
    if (!concept) {
      topic = this.getTopic(conceptIdOrTopicId);
      if (topic) {
        const concepts = this.getConceptsForTopic(topic.id);
        concept = concepts.find(c => c.importance === 'CRITICAL') || concepts[0] || null;
      }
    } else {
      topic = this.getTopic(concept.topicId);
    }

    if (!concept || !topic) return null;

    const unit = this.getUnit(topic.unitId);
    const authenticPYQs = this.getPYQsForConcept(concept.id);

    const groundingInstruction = `
STRICT TNPSC PEDAGOGICAL GROUNDING:
You are an expert TNPSC academic faculty at the highest level.
Your explanation must strictly adhere to the Tamil Nadu State Board (Samacheer Kalvi) textbooks cited below and official TNPSC answer key precedents.
Do NOT fabricate legal interpretations, unverified dates, or hypothetical syllabus modifications.
Textbook Citation Reference: ${concept.samacheerCitations.map(c => `${c.textbookName} Ch.${c.chapterNumber} "${c.chapterTitleEn}" (${c.pageRange || ''})`).join('; ')}.
Key Statutory / Constitutional Text: ${concept.keyArticlesOrFormulas.join(', ')}.
Beware of Examiner Traps: ${concept.examinerTraps.map(t => t.trapEn).join(' | ')}.
`.trim();

    return {
      concept,
      topicTitleEn: topic.titleEn,
      topicTitleTa: topic.titleTa,
      unitTitleEn: unit?.officialTitleEn || 'Indian Polity',
      unitTitleTa: unit?.officialTitleTa || 'இந்திய ஆட்சியியல்',
      textbookCitations: concept.samacheerCitations,
      examinerTraps: concept.examinerTraps,
      authenticPYQs,
      canonicalArticlesOrFormulas: concept.keyArticlesOrFormulas,
      groundingInstruction,
    };
  }

  /**
   * STAGE 5: Smallest Useful Grounding Bundle for AI Teacher
   * Includes concept, citations, official PYQs, examiner traps, multi-hop prerequisites,
   * and prerequisite bottleneck diagnosis.
   */
  static buildTeacherGroundingBundle(
    conceptIdOrTopicId: string,
    options?: {
      mistakeHistory?: any[];
      learningEvents?: any[];
    }
  ): TeacherGroundingBundle | null {
    const baseBundle = this.buildGroundedContextBundle(conceptIdOrTopicId);
    if (!baseBundle) return null;

    const multiHopPrerequisites = this.getMultiHopPrerequisites(baseBundle.concept.id, { maxDepth: 4 });
    const bottleneckAnalysis = this.detectPrerequisiteBottleneck(baseBundle.concept.id, {
      maxDepth: 4,
      mistakeHistory: options?.mistakeHistory,
      learningEvents: options?.learningEvents,
    });

    const isOfficialPyq = baseBundle.authenticPYQs.length > 0;
    const verifiedSourceLabelEn = isOfficialPyq
      ? `Official TNPSC Question Provenance (${baseBundle.authenticPYQs[0].provenance.examCode} ${baseBundle.authenticPYQs[0].provenance.year})`
      : 'Verified from Aspire1 Samacheer Kalvi Curriculum';
    const verifiedSourceLabelTa = isOfficialPyq
      ? `அதிகாரப்பூர்வ TNPSC வினா ஆதாரம் (${baseBundle.authenticPYQs[0].provenance.examCode} ${baseBundle.authenticPYQs[0].provenance.year})`
      : 'அஸ்பயர்1 சமச்சீர் கல்வி பாடத்திட்டத்தால் சரிபார்க்கப்பட்டது';

    const verifiedFacts = [
      ...baseBundle.canonicalArticlesOrFormulas,
      ...baseBundle.textbookCitations.map(c => `${c.textbookName} Ch.${c.chapterNumber} "${c.chapterTitleEn}" (${c.pageRange || ''})`),
      ...baseBundle.examinerTraps.map(t => `${t.trapEn} Correct: ${t.correctResolution}`),
      baseBundle.groundingInstruction,
    ];

    return {
      ...baseBundle,
      multiHopPrerequisites,
      bottleneckAnalysis,
      verifiedSourceLabelEn,
      verifiedSourceLabelTa,
      verifiedFacts,
    };
  }

  /* =========================================================
     5. STAGE 19: GRAPH EXPLORATION & BOTTLENECK DIAGNOSTICS
     ========================================================= */

  /**
   * Returns all canonical syllabus units
   */
  static getAllUnits(): UnitNode[] {
    return CANONICAL_UNITS;
  }

  /**
   * Returns all canonical concepts across all units
   */
  static getAllConcepts(): ConceptNode[] {
    return CANONICAL_CONCEPTS;
  }

  /**
   * Returns all concepts belonging to a specific unit
   */
  static getConceptsForUnit(unitId: string): ConceptNode[] {
    const topics = this.getTopicsForUnit(unitId);
    const topicIds = new Set(topics.map(t => t.id));
    return CANONICAL_CONCEPTS.filter(c => topicIds.has(c.topicId));
  }

  /**
   * Returns all cross-syllabus prerequisite bridges
   */
  static getCrossSyllabusBridges(): CrossSyllabusBridge[] {
    return CANONICAL_CROSS_SYLLABUS_BRIDGES;
  }

  /**
   * Returns diagnostic drill questions for a target concept
   * Falls back to generated 3-tier questions if not statically registered.
   */
  static getDiagnosticDrillForConcept(conceptId: string): DiagnosticDrillQuestion[] {
    const existing = CANONICAL_DIAGNOSTIC_DRILL_QUESTIONS.filter(q => q.conceptId === conceptId);
    if (existing.length > 0) return existing;

    const concept = this.getConcept(conceptId);
    if (!concept) return [];

    const samCitation = concept.samacheerCitations[0]
      ? `${concept.samacheerCitations[0].textbookName} Ch.${concept.samacheerCitations[0].chapterNumber}, ${concept.samacheerCitations[0].pageRange || ''}`
      : 'Samacheer Kalvi State Board Curriculum';

    const trap = concept.examinerTraps[0];

    return [
      {
        id: `diag_${concept.id}_prereq`,
        conceptId: concept.id,
        conceptTitleEn: concept.titleEn,
        conceptTitleTa: concept.titleTa,
        tier: 'PREREQUISITE_CHECK',
        questionEn: `What is the foundational prerequisite principle underlying ${concept.titleEn}?`,
        questionTa: `${concept.titleTa}-ன் அடிப்படைக் கொள்கைக் கட்டமைப்பு எது?`,
        optionsEn: [
          `Fundamental constitutional principle: ${concept.keyArticlesOrFormulas[0] || 'Constitutional Mandate'}`,
          'Direct general administrative convention without statutory basis',
          'Post-1990 liberal economic resolution',
          'Temporary executive gazette order',
        ],
        optionsTa: [
          `அரசியலமைப்பு அடிப்படை விதி: ${concept.keyArticlesOrFormulas[0] || 'அரசியலமைப்பு ஆணை'}`,
          'சட்டப்பூர்வமற்ற பொது நிருவாக மரபு',
          '1990-க்குப் பிந்தைய தாராளமய பொருளாதாரத் தீர்மானம்',
          'தற்காலிக நிருவாக அரசாணை',
        ],
        correctIndex: 0,
        explanationEn: `The core prerequisite foundation rests on ${concept.keyArticlesOrFormulas.join(', ')}.`,
        explanationTa: `இதன் அடிப்படைத் தூணாக அமைவது: ${concept.keyArticlesOrFormulas.join(', ')}.`,
        samacheerCitation: samCitation,
      },
      {
        id: `diag_${concept.id}_core`,
        conceptId: concept.id,
        conceptTitleEn: concept.titleEn,
        conceptTitleTa: concept.titleTa,
        tier: 'CORE_CONCEPT',
        questionEn: concept.definitionEn,
        questionTa: concept.definitionTa,
        optionsEn: [
          concept.titleEn,
          'Directive Principles non-binding recommendation only',
          'Concurrent List Section 4 rule',
          'Local body optional resolution',
        ],
        optionsTa: [
          concept.titleTa,
          'கட்டாயமில்லாத பொது வழிகாட்டுதல் மட்டுமே',
          'பொதுப் பட்டியல் பிரிவு 4 விதி',
          'உள்ளாட்சி விருப்பத் தீர்மானம்',
        ],
        correctIndex: 0,
        explanationEn: `Correctly identifies the canonical definition of ${concept.titleEn}.`,
        explanationTa: `${concept.titleTa}-ன் அதிகாரப்பூர்வ வரையறை இதுவே.`,
        samacheerCitation: samCitation,
      },
      {
        id: `diag_${concept.id}_trap`,
        conceptId: concept.id,
        conceptTitleEn: concept.titleEn,
        conceptTitleTa: concept.titleTa,
        tier: 'EXAMINER_TRAP',
        questionEn: trap ? trap.trapEn : `Which common misconception frequently trips candidates in ${concept.titleEn}?`,
        questionTa: trap ? trap.trapTa : `${concept.titleTa} பகுதியில் தேர்வர்கள் செய்யும் பொதுவான தவறு எது?`,
        optionsEn: [
          trap ? trap.correctResolution : 'Confusing statutory rules with constitutional articles',
          'Assuming this topic carries zero weightage in Prelims',
          'Treating it strictly as ancient mythology without historical evidence',
          'Assuming it was repealed by the 44th Constitutional Amendment',
        ],
        optionsTa: [
          trap ? trap.correctResolution : 'சட்டப்பூர்வ விதிகளையும் அரசியலமைப்புச் சரத்துகளையும் குழப்பிக் கொள்வது',
          'முதல்நிலைத் தேர்வில் இதற்கு மதிப்பெண் இல்லை என தவறாகக் கருதுவது',
          'வரலாற்றுச் சான்றுகளற்ற தொன்மமாக மட்டுமே கருதுவது',
          '44-வது அரசியலமைப்புத் திருத்தத்தால் நீக்கப்பட்டது என தவறாக நினைப்பது',
        ],
        correctIndex: 0,
        explanationEn: trap ? trap.whyCandidatesStumble : 'Adhere strictly to official TNPSC answer key precedents.',
        explanationTa: trap ? trap.whyCandidatesStumble : 'அதிகாரப்பூர்வ TNPSC விடைக் குறிப்புகளைச் சரியாகப் பின்பற்றுங்கள்.',
        examinerTrapWarning: trap ? trap.trapEn : undefined,
        samacheerCitation: samCitation,
      },
    ];
  }

  /**
   * Generates a holistic Bottleneck Diagnostic Summary across the candidate's syllabus profile
   */
  static calculateBottleneckDiagnosticSummary(options?: {
    mistakeHistory?: any[];
    learningEvents?: any[];
  }): BottleneckDiagnosticSummary {
    const allConcepts = this.getAllConcepts();
    const mistakes = options?.mistakeHistory || [];
    const events = options?.learningEvents || [];

    const criticalBottlenecks: BottleneckDiagnosticSummary['criticalBottlenecks'] = [];
    let masteredCount = 0;
    let developingCount = 0;

    for (const concept of allConcepts) {
      const diag = this.detectPrerequisiteBottleneck(concept.id, {
        mistakeHistory: mistakes,
        learningEvents: events,
      });

      if (diag.hasBottleneck && diag.bottleneckConcept) {
        const primaryCit = diag.bottleneckConcept.samacheerCitations[0] || {
          textbookName: 'Samacheer Kalvi Textbook',
          board: 'Tamil Nadu State Board (Samacheer Kalvi)',
          grade: 10,
          chapterNumber: 1,
          chapterTitleEn: 'Foundational Concepts',
          chapterTitleTa: 'அடிப்படை பாடப்பகுதிகள்',
        };

        criticalBottlenecks.push({
          concept,
          hopLevel: diag.hopLevel,
          unresolvedMistakesCount: mistakes.filter((m: any) => m.conceptId === diag.bottleneckConcept?.id).length || 1,
          recommendedSamacheer: primaryCit,
          prescribedFixStep: `Review ${primaryCit.textbookName} Ch.${primaryCit.chapterNumber} before re-attempting ${concept.titleEn}`,
          prerequisiteTitleEn: diag.bottleneckConcept.titleEn,
          prerequisiteTitleTa: diag.bottleneckConcept.titleTa,
        });
      }

      // Check events for mastery
      const successfulAttempts = events.filter((e: any) => e.conceptId === concept.id && (e.type === 'PYQ_CORRECT' || e.type === 'QUESTION_CORRECT'));
      if (successfulAttempts.length >= 3 && !diag.hasBottleneck) {
        masteredCount++;
      } else if (successfulAttempts.length >= 1 || mistakes.some((m: any) => m.conceptId === concept.id)) {
        developingCount++;
      }
    }

    const total = allConcepts.length;
    const bottleneckPenalty = Math.min(criticalBottlenecks.length * 15, 60);
    const masteryBonus = Math.round((masteredCount / Math.max(total, 1)) * 40);
    const overallHealthScore = Math.max(10, Math.min(98, 70 + masteryBonus - bottleneckPenalty));

    return {
      overallHealthScore,
      totalConceptsEvaluated: total,
      masteredCount,
      developingCount,
      criticalBottlenecksCount: criticalBottlenecks.length,
      criticalBottlenecks,
      bridgesCount: CANONICAL_CROSS_SYLLABUS_BRIDGES.length,
    };
  }

  /**
   * Generates graph topology with nodes, prerequisites, and cross-syllabus bridge edges
   */
  static getInteractiveGraphTopology(filterUnitId?: string): {
    nodes: Array<{
      id: string;
      code: string;
      titleEn: string;
      titleTa: string;
      unitId: string;
      unitNumber: number;
      importance: 'CRITICAL' | 'HIGH' | 'MEDIUM';
      prerequisiteIds: string[];
      citationsCount: number;
      pyqCount: number;
      status: 'MASTERED' | 'DEVELOPING' | 'BOTTLENECK' | 'UNTESTED';
    }>;
    edges: Array<{
      id: string;
      source: string;
      target: string;
      type: 'PREREQUISITE' | 'CROSS_UNIT_BRIDGE';
      labelEn?: string;
    }>;
  } {
    let concepts = this.getAllConcepts();
    if (filterUnitId && filterUnitId !== 'all') {
      concepts = this.getConceptsForUnit(filterUnitId);
    }

    const conceptMap = new Map(this.getAllConcepts().map(c => [c.id, c]));

    const nodes = concepts.map(c => {
      const topic = this.getTopic(c.topicId);
      const unit = topic ? this.getUnit(topic.unitId) : null;
      const pyqs = this.getPYQsForConcept(c.id);

      return {
        id: c.id,
        code: c.code,
        titleEn: c.titleEn,
        titleTa: c.titleTa,
        unitId: unit ? unit.id : 'unit_5_indian_polity',
        unitNumber: unit ? unit.unitNumber : 5,
        importance: c.importance,
        prerequisiteIds: c.prerequisiteConceptIds,
        citationsCount: c.samacheerCitations.length,
        pyqCount: pyqs.length,
        status: (c.importance === 'CRITICAL' ? 'DEVELOPING' : 'UNTESTED') as any,
      };
    });

    const activeNodeIds = new Set(nodes.map(n => n.id));
    const edges: Array<{
      id: string;
      source: string;
      target: string;
      type: 'PREREQUISITE' | 'CROSS_UNIT_BRIDGE';
      labelEn?: string;
    }> = [];

    // 1. Prerequisite edges
    for (const node of nodes) {
      for (const prereqId of node.prerequisiteIds) {
        if (activeNodeIds.has(prereqId)) {
          edges.push({
            id: `edge_${prereqId}_to_${node.id}`,
            source: prereqId,
            target: node.id,
            type: 'PREREQUISITE',
            labelEn: 'Prerequisite',
          });
        }
      }
    }

    // 2. Cross-unit bridges
    for (const bridge of CANONICAL_CROSS_SYLLABUS_BRIDGES) {
      if (activeNodeIds.has(bridge.sourceConceptId) && activeNodeIds.has(bridge.targetConceptId)) {
        edges.push({
          id: bridge.id,
          source: bridge.sourceConceptId,
          target: bridge.targetConceptId,
          type: 'CROSS_UNIT_BRIDGE',
          labelEn: bridge.bridgeNameEn,
        });
      }
    }

    return { nodes, edges };
  }
}

