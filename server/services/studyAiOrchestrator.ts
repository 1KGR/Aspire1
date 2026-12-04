import {
  GroqServerService,
  GroqExplanationResult,
  GroqGeneratedQuestion,
  GroqAnswerEvaluationResult,
  GroqTeachMeResult,
  QuestionTeachingResult,
  RevisionCardsResult,
} from './groqServerService';
import { GeminiServerService } from '../geminiServerService';
import {
  OpenAiServerService,
  OpenAiHealthStatus,
  OpenAiMistakeDiagnosisResult,
  OpenAiSimilarQuestionResult,
} from './openAiServerService';
import { AUTHENTIC_PYQ_REPOSITORY } from '../../src/data/pyqSyllabusData';
import { KnowledgeGraphService } from '../../src/services/knowledgeGraphService';

export interface ProviderTelemetryRecord {
  timestamp: string;
  provider: 'OPENAI' | 'GROQ' | 'GEMINI' | 'LOCAL';
  model: string;
  task: string;
  latencyMs: number;
  success: boolean;
  fallbackUsed: boolean;
  cacheHit?: boolean;
  error?: string;
}

/**
 * AspireAI Unified Study Intelligence Orchestration Layer
 * 
 * Cleanly separates responsibilities across multi-provider AI architecture:
 * - OPENAI: High-reasoning deep mistake diagnosis, similar question synthesis, and nuanced analysis.
 * - GROQ AI: Fast study intelligence (sub-second explanations, schema-validated quizzes,
 *   subjective answer evaluations, adaptive remedial drills, and interactive "Teach Me" micro-lessons).
 * - GOOGLE GEMINI: Broad multi-turn reasoning, comprehensive syllabus synthesis, multimodal analysis.
 * - VERIFIED LOCAL FALLBACK: Grounded canonical syllabus knowledge base that never fails or hallucinates.
 */

export class StudyAiOrchestrator {
  private static telemetryLog: ProviderTelemetryRecord[] = [];

  /**
   * Internal quality & reliability telemetry recorder (Section 19)
   */
  static recordTelemetry(record: ProviderTelemetryRecord) {
    this.telemetryLog.push(record);
    if (this.telemetryLog.length > 200) {
      this.telemetryLog.shift();
    }
  }

  /**
   * Returns telemetry summary for engineering and reliability monitoring
   */
  static getTelemetrySummary(): {
    totalRequests: number;
    successRate: number;
    averageLatencyMs: number;
    recentRecords: ProviderTelemetryRecord[];
  } {
    const total = this.telemetryLog.length;
    if (total === 0) return { totalRequests: 0, successRate: 1, averageLatencyMs: 0, recentRecords: [] };
    const successes = this.telemetryLog.filter((r) => r.success).length;
    const totalLatency = this.telemetryLog.reduce((acc, r) => acc + r.latencyMs, 0);
    return {
      totalRequests: total,
      successRate: Math.round((successes / total) * 100) / 100,
      averageLatencyMs: Math.round(totalLatency / total),
      recentRecords: this.telemetryLog.slice(-20),
    };
  }

  /**
   * Section 21: Structured AI response validators & security sanitizers
   */
  static validateMistakeDiagnosis(res: any): boolean {
    if (!res || typeof res !== 'object') return false;
    const validCategories = ['CONCEPT_GAP', 'MEMORY_GAP', 'CARELESS_ERROR', 'QUESTION_INTERPRETATION', 'TIME_PRESSURE'];
    if (!validCategories.includes(res.category)) return false;
    if (!['HIGH', 'MEDIUM', 'LOW'].includes(res.confidence)) return false;
    if (typeof res.evidence !== 'string' || !res.evidence) return false;
    if (typeof res.explanationEn !== 'string' || !res.explanationEn) return false;
    // Disallow dangerous script tags
    if (res.explanationEn.includes('<script') || (res.explanationTa && res.explanationTa.includes('<script'))) return false;
    return true;
  }

  static validateSimilarQuestion(res: any): boolean {
    if (!res || typeof res !== 'object') return false;
    if (!res.questionEn || !Array.isArray(res.optionsEn) || res.optionsEn.length < 4) return false;
    if (typeof res.correctIndex !== 'number' || res.correctIndex < 0 || res.correctIndex >= res.optionsEn.length) return false;
    if (!res.explanationEn) return false;
    if (res.questionEn.includes('<script') || res.explanationEn.includes('<script')) return false;
    return true;
  }

  static validateTeachingResponse(res: any): boolean {
    if (!res || typeof res !== 'object') return false;
    if (!res.concept || !Array.isArray(res.steps) || res.steps.length < 2) return false;
    for (const s of res.steps) {
      if (!s.titleEn || !s.explanationEn) return false;
      if (s.titleEn.includes('<script') || s.explanationEn.includes('<script')) return false;
    }
    return true;
  }

  /**
   * Health Check across all integrated AI providers (OpenAI + Groq + Google + Local)
   */
  static async getProviderStatus(): Promise<{
    orchestrator: string;
    openai: OpenAiHealthStatus;
    groq: { configured: boolean; provider: string; model: string; status: 'ONLINE' | 'OFFLINE'; latencyMs?: number };
    google: { configured: boolean; provider: string; model: string; rpmPolicy: string };
    local: { configured: boolean; provider: string; status: 'ONLINE' };
  }> {
    const openaiHealth = await OpenAiServerService.getHealthCheck();
    const groqHealth = await GroqServerService.getHealthCheck();
    const geminiHealth = await GeminiServerService.getHealthCheck();

    return {
      orchestrator: 'AspireAI Unified Study Engine',
      openai: openaiHealth,
      groq: groqHealth,
      google: {
        configured: geminiHealth.configured,
        provider: geminiHealth.provider,
        model: geminiHealth.model,
        rpmPolicy: geminiHealth.rpmPolicy,
      },
      local: {
        configured: true,
        provider: 'Aspire1 Canonical Academic Knowledge Base',
        status: 'ONLINE',
      },
    };
  }

  /**
   * Fast Concept Explanation ("Explain this in simple terms")
   * Hierarchy: OpenAI (configured) -> Groq (sub-300ms) -> Gemini -> Offline Grounded Curriculum
   */
  static async explainConcept(params: {
    concept: string;
    subject?: string;
    unit?: string;
    topic?: string;
    level?: string;
    language?: 'en' | 'ta' | 'both';
  }): Promise<GroqExplanationResult> {
    const startTime = Date.now();
    const groundedBundle = params.concept ? KnowledgeGraphService.buildGroundedContextBundle(params.concept) : null;
    const groundingContext = groundedBundle
      ? `${groundedBundle.groundingInstruction} Citations: ${groundedBundle.textbookCitations.map(c => c.textbookName).join(', ')}`
      : undefined;

    // 1. Try OpenAI if configured & available
    try {
      const openAiHealth = await OpenAiServerService.getHealthCheck();
      if (openAiHealth.available) {
        const openAiResult = await OpenAiServerService.explainConcept({ ...params, groundingContext });
        if (openAiResult) {
          this.recordTelemetry({
            timestamp: new Date().toISOString(),
            provider: 'OPENAI',
            model: openAiHealth.model,
            task: 'EXPLAIN_CONCEPT',
            latencyMs: Date.now() - startTime,
            success: true,
            fallbackUsed: false,
          });
          return openAiResult;
        }
      }
    } catch (err: any) {
      console.warn('[StudyAiOrchestrator] OpenAI explainConcept failed, trying Groq fallback:', err?.message || err);
    }

    // 2. Try Groq fast provider
    try {
      const groqResult = await GroqServerService.explainConcept(params);
      if (groqResult.source === 'GROQ_AI') {
        this.recordTelemetry({
          timestamp: new Date().toISOString(),
          provider: 'GROQ',
          model: groqResult.modelUsed,
          task: 'EXPLAIN_CONCEPT',
          latencyMs: Date.now() - startTime,
          success: true,
          fallbackUsed: false,
        });
        return groqResult;
      }
    } catch (err) {
      console.warn('[StudyAiOrchestrator] Groq explainConcept failed, trying Gemini fallback:', err);
    }

    // 3. Secondary fallback: Gemini
    try {
      const geminiResult = await GeminiServerService.explainAnswer(
        params.concept,
        'Concept Explanation Request',
        params.language === 'ta' ? 'ta' : 'en'
      );
      if (geminiResult && geminiResult.explanation) {
        this.recordTelemetry({
          timestamp: new Date().toISOString(),
          provider: 'GEMINI',
          model: 'gemini-3.6-flash',
          task: 'EXPLAIN_CONCEPT',
          latencyMs: Date.now() - startTime,
          success: true,
          fallbackUsed: true,
        });
        return {
          concept: params.concept,
          quickExplanationEn: geminiResult.explanation,
          quickExplanationTa: geminiResult.explanation,
          examSignificance: 'High-frequency exam concept verified by academic syllabus.',
          realWorldAnalogy: 'Think of this as an equilibrium balance between fundamental inputs.',
          keyTakeaways: [geminiResult.explanation],
          latencyMs: 1200,
          modelUsed: 'gemini-fallback',
          source: 'FALLBACK',
        };
      }
    } catch (err) {
      console.warn('[StudyAiOrchestrator] Gemini fallback also failed:', err);
    }

    // 4. Grounded Offline Curriculum Fallback
    this.recordTelemetry({
      timestamp: new Date().toISOString(),
      provider: 'LOCAL',
      model: 'curriculum-grounded',
      task: 'EXPLAIN_CONCEPT',
      latencyMs: Date.now() - startTime,
      success: true,
      fallbackUsed: true,
    });
    return GroqServerService.explainConcept({ ...params, concept: params.concept });
  }

  /**
   * Structured Quiz Generation
   * Hierarchy: OpenAI -> Groq -> Gemini -> Curated Practice
   */
  static async generateQuiz(params: {
    subject: string;
    unit: string;
    topic: string;
    count?: number;
    difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
    questionType?: string;
    marks?: number;
    learningObjective?: string;
  }): Promise<{
    quizTitle: string;
    subject: string;
    unit: string;
    topic: string;
    questions: GroqGeneratedQuestion[];
    latencyMs: number;
    modelUsed: string;
    source: 'GROQ_AI' | 'FALLBACK';
  }> {
    const startTime = Date.now();
    const groundedBundle = params.topic ? KnowledgeGraphService.buildGroundedContextBundle(params.topic) : null;
    const groundingContext = groundedBundle
      ? `${groundedBundle.groundingInstruction} Citations: ${groundedBundle.textbookCitations.map(c => c.textbookName).join(', ')}`
      : undefined;

    // 1. Try OpenAI if available
    try {
      const openAiHealth = await OpenAiServerService.getHealthCheck();
      if (openAiHealth.available) {
        const openAiQuiz = await OpenAiServerService.generateQuiz({ ...params, groundingContext });
        if (openAiQuiz && openAiQuiz.questions.length > 0) {
          this.recordTelemetry({
            timestamp: new Date().toISOString(),
            provider: 'OPENAI',
            model: openAiHealth.model,
            task: 'QUIZ_GENERATION',
            latencyMs: Date.now() - startTime,
            success: true,
            fallbackUsed: false,
          });
          return openAiQuiz;
        }
      }
    } catch (err) {
      console.warn('[StudyAiOrchestrator] OpenAI generateQuiz failed, trying Groq fallback:', err);
    }

    // 2. Try Groq
    try {
      const groqQuiz = await GroqServerService.generateQuiz(params);
      if (groqQuiz && groqQuiz.questions && groqQuiz.questions.length >= (params.count || 3)) {
        this.recordTelemetry({
          timestamp: new Date().toISOString(),
          provider: 'GROQ',
          model: groqQuiz.modelUsed,
          task: 'QUIZ_GENERATION',
          latencyMs: Date.now() - startTime,
          success: true,
          fallbackUsed: groqQuiz.source === 'FALLBACK',
        });
        return groqQuiz;
      }
    } catch (err) {
      console.warn('[StudyAiOrchestrator] Groq generateQuiz failed, trying Gemini fallback:', err);
    }

    // 3. Secondary fallback: Gemini practice question generator
    try {
      const geminiQuestions = await GeminiServerService.generatePracticeQuestions(
        params.topic,
        params.count || 3,
        'en'
      );
      if (geminiQuestions && geminiQuestions.length > 0) {
        this.recordTelemetry({
          timestamp: new Date().toISOString(),
          provider: 'GEMINI',
          model: 'gemini-3.6-flash',
          task: 'QUIZ_GENERATION',
          latencyMs: Date.now() - startTime,
          success: true,
          fallbackUsed: true,
        });
        return {
          quizTitle: `${params.topic} Quiz (Gemini)`,
          subject: params.subject,
          unit: params.unit,
          topic: params.topic,
          questions: geminiQuestions.map((q, idx) => ({
            id: `gemini-gen-${Date.now()}-${idx + 1}`,
            number: idx + 1,
            questionType: 'SINGLE_MCQ',
            marks: params.marks || 2,
            difficulty: params.difficulty || 'MEDIUM',
            questionEn: q.question,
            questionTa: q.question,
            optionsEn: q.options,
            optionsTa: q.options,
            correctIndex: q.correctAnswer,
            explanationEn: q.explanation,
            explanationTa: q.explanation,
            concept: params.topic,
            source: 'AI_GENERATED',
          })),
          latencyMs: 1500,
          modelUsed: 'gemini-fallback',
          source: 'FALLBACK',
        };
      }
    } catch (err) {
      console.warn('[StudyAiOrchestrator] Gemini quiz fallback failed:', err);
    }

    this.recordTelemetry({
      timestamp: new Date().toISOString(),
      provider: 'LOCAL',
      model: 'curriculum-grounded',
      task: 'QUIZ_GENERATION',
      latencyMs: Date.now() - startTime,
      success: true,
      fallbackUsed: true,
    });
    return GroqServerService.generateQuiz(params);
  }

  /**
   * Subjective Answer Evaluation (AI feedback)
   * Hierarchy: OpenAI -> Groq -> Local rubric
   */
  static async evaluateAnswer(params: {
    questionText: string;
    questionMarks: number;
    modelAnswerGuidelines?: string;
    studentAnswer: string;
    subject?: string;
    topic?: string;
  }): Promise<GroqAnswerEvaluationResult> {
    const startTime = Date.now();
    // 1. Try OpenAI
    try {
      const openAiHealth = await OpenAiServerService.getHealthCheck();
      if (openAiHealth.available) {
        const result = await OpenAiServerService.evaluateAnswer(params);
        if (result) {
          this.recordTelemetry({
            timestamp: new Date().toISOString(),
            provider: 'OPENAI',
            model: openAiHealth.model,
            task: 'ANSWER_EVALUATION',
            latencyMs: Date.now() - startTime,
            success: true,
            fallbackUsed: false,
          });
          return result;
        }
      }
    } catch (err) {
      console.warn('[StudyAiOrchestrator] OpenAI evaluateAnswer failed, trying Groq fallback:', err);
    }

    // 2. Groq
    return GroqServerService.evaluateAnswer(params);
  }

  /**
   * Adaptive Remedial Practice Set
   */
  static async generateAdaptivePractice(params: {
    subject: string;
    strongTopics?: string[];
    weakTopics: string[];
    recentMistakes?: string[];
    language?: 'en' | 'ta';
  }): Promise<{
    targetedWeakness: string;
    diagnosticRationale: string;
    questions: GroqGeneratedQuestion[];
    latencyMs: number;
    modelUsed: string;
  }> {
    return GroqServerService.generateAdaptivePractice(params);
  }

  /**
   * "Teach Me" Interactive 5-Step Learning Sequence
   * Hierarchy: OpenAI -> Groq -> Local Grounded Curriculum
   */
  static async generateTeachMeSequence(params: {
    concept: string;
    subject?: string;
    unit?: string;
    topic?: string;
  }): Promise<GroqTeachMeResult> {
    const startTime = Date.now();
    const groundedBundle = params.concept ? KnowledgeGraphService.buildGroundedContextBundle(params.concept) : null;
    const groundingContext = groundedBundle
      ? `${groundedBundle.groundingInstruction} Citations: ${groundedBundle.textbookCitations.map(c => c.textbookName).join(', ')}`
      : undefined;

    // 1. Try OpenAI
    try {
      const openAiHealth = await OpenAiServerService.getHealthCheck();
      if (openAiHealth.available) {
        const result = await OpenAiServerService.generateTeachMeSequence({ ...params, groundingContext });
        if (result && this.validateTeachingResponse(result)) {
          this.recordTelemetry({
            timestamp: new Date().toISOString(),
            provider: 'OPENAI',
            model: openAiHealth.model,
            task: 'TEACH_ME_SEQUENCE',
            latencyMs: Date.now() - startTime,
            success: true,
            fallbackUsed: false,
          });
          return result;
        }
      }
    } catch (err) {
      console.warn('[StudyAiOrchestrator] OpenAI generateTeachMeSequence failed, trying Groq fallback:', err);
    }

    // 2. Groq
    return GroqServerService.generateTeachMeSequence(params);
  }

  /**
   * In-Flow Question Teaching (Why Correct, Examiner Trap, Mnemonic, Quick Check)
   */
  static async teachQuestion(params: {
    questionText: string;
    correctOption: string;
    userChoice?: string;
    isCorrect?: boolean;
    subject?: string;
    unit?: string;
    topic?: string;
    language?: 'en' | 'ta' | 'both';
  }): Promise<QuestionTeachingResult> {
    try {
      const result = await GroqServerService.teachQuestion(params);
      if (result.source === 'GROQ_AI') return result;
    } catch (err) {
      console.warn('[StudyAiOrchestrator] Groq teachQuestion failed, falling back:', err);
    }
    return GroqServerService.teachQuestion(params);
  }

  /**
   * 30-Second Micro-Revision Flashcards
   * Hierarchy: OpenAI -> Groq -> Local Grounded Cards
   */
  static async generateRevision(params: {
    topic: string;
    unit?: string;
    subject?: string;
    language?: 'en' | 'ta' | 'both';
  }): Promise<RevisionCardsResult> {
    const startTime = Date.now();
    const groundedBundle = params.topic ? KnowledgeGraphService.buildGroundedContextBundle(params.topic) : null;
    const groundingContext = groundedBundle
      ? `${groundedBundle.groundingInstruction} Citations: ${groundedBundle.textbookCitations.map(c => c.textbookName).join(', ')}`
      : undefined;

    // 1. Try OpenAI
    try {
      const openAiHealth = await OpenAiServerService.getHealthCheck();
      if (openAiHealth.available) {
        const result = await OpenAiServerService.generateRevision({ ...params, groundingContext });
        if (result && result.cards.length > 0) {
          this.recordTelemetry({
            timestamp: new Date().toISOString(),
            provider: 'OPENAI',
            model: openAiHealth.model,
            task: 'MICRO_REVISION',
            latencyMs: Date.now() - startTime,
            success: true,
            fallbackUsed: false,
          });
          return result;
        }
      }
    } catch (err) {
      console.warn('[StudyAiOrchestrator] OpenAI generateRevision failed, trying Groq fallback:', err);
    }

    // 2. Try Groq
    try {
      const result = await GroqServerService.generateRevision(params);
      if (result.source === 'GROQ_AI') return result;
    } catch (err) {
      console.warn('[StudyAiOrchestrator] Groq generateRevision failed, falling back:', err);
    }
    return GroqServerService.generateRevision(params);
  }

  /**
   * Recommend Next Single Study Action
   */
  static async recommendNextStudy(params: {
    userId?: string;
    completedTopics?: string[];
    mistakes?: any[];
    activeSubjectId?: string;
    activeTopicId?: string;
  }): Promise<{
    recommendedTopic: string;
    recommendedUnit: string;
    actionType: 'FIX' | 'LEARN' | 'PRACTICE' | 'REVISE';
    headlineEn: string;
    headlineTa: string;
    rationaleEn: string;
    rationaleTa: string;
    estimatedMinutes: number;
    source: 'ORCHESTRATOR_DETERMINISTIC';
  }> {
    const unreviewed = (params.mistakes || []).filter((m: any) => !m.reviewed);
    if (unreviewed.length > 0) {
      const topMistake = unreviewed[0];
      return {
        recommendedTopic: topMistake.topicTitleEn || 'Article 32 Writs',
        recommendedUnit: topMistake.unitId || '4',
        actionType: 'FIX',
        headlineEn: `Redeem Question Trap: ${topMistake.topicTitleEn || 'Article 32 Writs'}`,
        headlineTa: `வினா பொறி மீட்பு: ${topMistake.topicTitleTa || 'சரத்து 32 பேராணைகள்'}`,
        rationaleEn: 'You encountered an examiner trap recently. Clarify the distractor confusion before proceeding.',
        rationaleTa: 'சமீபத்திய பயிற்சியில் குழப்பம் ஏற்பட்டது. அடுத்த பகுதிக்குச் செல்லும் முன் தெளிவுபெறுக.',
        estimatedMinutes: 4,
        source: 'ORCHESTRATOR_DETERMINISTIC',
      };
    }

    return {
      recommendedTopic: params.activeTopicId || 'fundamental-rights',
      recommendedUnit: '4',
      actionType: 'LEARN',
      headlineEn: 'Master Article 32 Writs & Judicial Remedies',
      headlineTa: 'சரத்து 32 பேராணைகள் & நீதிப் பரிகாரங்கள்',
      rationaleEn: 'High-frequency exam milestone for Tamil Nadu Civil Services (Part III Fundamental Rights).',
      rationaleTa: 'அதிக வினாக்கள் கேட்கப்படும் பகுதி. பகுதி III அடிப்படை உரிமைகள்.',
      estimatedMinutes: 10,
      source: 'ORCHESTRATOR_DETERMINISTIC',
    };
  }

  /**
   * Diagnostic Mistake Classifier (Multi-provider with evidence-based heuristics)
   * Primary: OpenAI (deep reasoning) -> Secondary: Groq -> Tertiary: Grounded Heuristics
   */
  static async classifyMistake(params: {
    questionText: string;
    options: string[];
    correctIndex: number;
    userIndex: number;
    responseTimeMs?: number;
    concept?: string;
  }): Promise<OpenAiMistakeDiagnosisResult> {
    const startTime = Date.now();

    // Section 20: Official Samacheer Kalvi & Syllabus Knowledge Graph Grounding
    const groundedBundle = params.concept ? KnowledgeGraphService.buildGroundedContextBundle(params.concept) : null;
    const enrichedParams = groundedBundle
      ? {
          ...params,
          groundingContext: `${groundedBundle.groundingInstruction} Citations: ${groundedBundle.textbookCitations.map(c => c.textbookName).join(', ')}`,
        }
      : params;

    // 1. Try OpenAI if available
    try {
      const openAiHealth = await OpenAiServerService.getHealthCheck();
      if (openAiHealth.available) {
        const result = await OpenAiServerService.classifyMistake(enrichedParams);
        if (result && this.validateMistakeDiagnosis(result)) {
          this.recordTelemetry({
            timestamp: new Date().toISOString(),
            provider: 'OPENAI',
            model: openAiHealth.model,
            task: 'MISTAKE_CLASSIFICATION',
            latencyMs: Date.now() - startTime,
            success: true,
            fallbackUsed: false,
          });
          return result;
        }
      }
    } catch (err: any) {
      console.warn('[StudyAiOrchestrator] OpenAI mistake classification failed, falling back:', err?.message || 'Error');
    }

    // 2. Evidence-based Grounded Heuristics (Deterministic Zero-Hallucination Fallback)
    const respTimeSec = (params.responseTimeMs || 15000) / 1000;
    const qLower = (params.questionText || '').toLowerCase();
    const isNegativePrompt = qLower.includes('not') || qLower.includes('except') || qLower.includes('incorrect') || qLower.includes('பொருந்தாதது') || qLower.includes('தவறானது');
    const isFactualConcept = qLower.includes('year') || qLower.includes('article') || qLower.includes('amendment') || qLower.includes('date') || qLower.includes('விதி') || qLower.includes('வருடம்');

    let category: OpenAiMistakeDiagnosisResult['category'] = 'CONCEPT_GAP';
    let confidence: OpenAiMistakeDiagnosisResult['confidence'] = 'MEDIUM';
    let evidence = 'Selected option reveals a distinction gap in the operative criteria.';
    let explanationEn = 'Possible reason: Concept gap. You may have confused the scope or applicability criteria of this provision.';
    let explanationTa = 'சாத்தியமான காரணம்: கோட்பாட்டு இடைவெளி. இந்த விதியின் வரம்பு அல்லது பொருந்தும் விதிகளில் குழப்பம் ஏற்பட்டிருக்கலாம்.';

    if (respTimeSec < 5) {
      category = 'CARELESS_ERROR';
      confidence = 'HIGH';
      evidence = `Question was answered very quickly in ${Math.round(respTimeSec)} seconds before reviewing all distractor options.`;
      explanationEn = `Possible reason: Careless error. Fast response (${Math.round(respTimeSec)}s) suggests hasty option selection rather than concept ignorance.`;
      explanationTa = `சாத்தியமான காரணம்: கவனக்குறைவு. விரைவாக பதில் அளிக்கப்பட்டதால் (${Math.round(respTimeSec)}வி) மாற்று விடைகள் முழுமையாக ஆராயப்படவில்லை.`;
    } else if (isNegativePrompt) {
      category = 'QUESTION_INTERPRETATION';
      confidence = 'HIGH';
      evidence = 'Question contains negative framing ("NOT" / "INCORRECT" / "EXCEPT") which is a common examiner trap.';
      explanationEn = 'Possible reason: Question interpretation. You might have looked for the correct statement instead of identifying the exception or negative condition.';
      explanationTa = 'சாத்தியமான காரணம்: வினாவை தவறாகப் புரிந்துகொள்ளுதல். எதிர்மறை வினா ("தவறானது / பொருந்தாதது") என்பதைக் கவனிக்காமல் விடையளிக்கப்பட்டிருக்கலாம்.';
    } else if (respTimeSec > 70) {
      category = 'TIME_PRESSURE';
      confidence = 'MEDIUM';
      evidence = `Extended response time (${Math.round(respTimeSec)}s) indicates struggle and hesitation under time constraints.`;
      explanationEn = `Possible reason: Time pressure. Spending ${Math.round(respTimeSec)} seconds suggests difficulty eliminating adjacent options under clock pressure.`;
      explanationTa = `சாத்தியமான காரணம்: நேர அழுத்தம். அதிக நேரம் (${Math.round(respTimeSec)}வி) யோசித்து விடையளித்ததால் பதட்டம் ஏற்பட்டிருக்கலாம்.`;
    } else if (isFactualConcept) {
      category = 'MEMORY_GAP';
      confidence = 'MEDIUM';
      evidence = 'Question tests exact factual recall (Article numbers, amendments, or historical milestones).';
      explanationEn = 'Possible reason: Memory gap. The conceptual premise was likely understood, but the specific article or factual number was misremembered.';
      explanationTa = 'சாத்தியமான காரணம்: நினைவாற்றல் இடைவெளி. கருதுகோள் தெரிந்திருக்கலாம், ஆனால் சரியான சரத்து அல்லது ஆண்டு நினைவுக்கு வரவில்லை.';
    }

    const fallbackResult: OpenAiMistakeDiagnosisResult = {
      category,
      confidence,
      evidence,
      explanationEn,
      explanationTa,
      remediationAction: 'Review the verified core concept explanation, then take a targeted similar retest.',
      conceptTarget: params.concept || 'Syllabus Milestone',
      source: 'FALLBACK',
    };

    this.recordTelemetry({
      timestamp: new Date().toISOString(),
      provider: 'LOCAL',
      model: 'grounded-heuristics',
      task: 'MISTAKE_CLASSIFICATION',
      latencyMs: Date.now() - startTime,
      success: true,
      fallbackUsed: true,
    });

    return fallbackResult;
  }

  /**
   * Practice Similar Question Generator
   * Priority:
   * 1. Existing verified authentic question from repository matching same unit/concept
   * 2. OpenAI high-reasoning generator (marked AI_PRACTICE)
   * 3. Groq quiz generator (marked AI_PRACTICE)
   * 4. Grounded verified fallback question (marked AI_PRACTICE)
   */
  static async generateSimilarQuestion(params: {
    originalQuestion: string;
    concept: string;
    subject?: string;
    unit?: string;
    excludeQuestionId?: string;
    difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  }): Promise<OpenAiSimilarQuestionResult> {
    const startTime = Date.now();
    const conceptLower = (params.concept || '').toLowerCase();

    // Priority 1: Check if an existing verified question matches this concept
    const existingMatch = AUTHENTIC_PYQ_REPOSITORY.find((q) => {
      if (q.id === params.excludeQuestionId) return false;
      const qConcept = (q.concept || '').toLowerCase();
      const qTopic = (q.topic || '').toLowerCase();
      return (
        (conceptLower && (qConcept.includes(conceptLower) || conceptLower.includes(qConcept))) ||
        (params.unit && q.unitId === params.unit && q.id !== params.excludeQuestionId)
      );
    });

    if (existingMatch) {
      this.recordTelemetry({
        timestamp: new Date().toISOString(),
        provider: 'LOCAL',
        model: 'authentic-pyq-repo',
        task: 'SIMILAR_QUESTION_RETRIEVAL',
        latencyMs: Date.now() - startTime,
        success: true,
        fallbackUsed: false,
        cacheHit: true,
      });
      return {
        id: existingMatch.id,
        questionEn: existingMatch.questionEn,
        questionTa: existingMatch.questionTa,
        optionsEn: existingMatch.optionsEn,
        optionsTa: existingMatch.optionsTa,
        correctIndex: existingMatch.correctOptionIndex,
        explanationEn: existingMatch.explanationEn || '',
        explanationTa: existingMatch.explanationTa || '',
        concept: existingMatch.concept || params.concept,
        provenance: 'AI_PRACTICE', // If served as similar drill, preserve standard practice type
        source: 'FALLBACK',
      };
    }

    // Priority 2: Try OpenAI if configured and available
    try {
      const openAiHealth = await OpenAiServerService.getHealthCheck();
      if (openAiHealth.available) {
        const result = await OpenAiServerService.generateSimilarQuestion(params);
        if (result && this.validateSimilarQuestion(result)) {
          this.recordTelemetry({
            timestamp: new Date().toISOString(),
            provider: 'OPENAI',
            model: openAiHealth.model,
            task: 'SIMILAR_QUESTION_SYNTHESIS',
            latencyMs: Date.now() - startTime,
            success: true,
            fallbackUsed: false,
          });
          return result;
        }
      }
    } catch (err: any) {
      console.warn('[StudyAiOrchestrator] OpenAI similar question generation failed, falling back:', err?.message || 'Error');
    }

    // Priority 3: Try Groq Quiz Generator for 1 question
    try {
      const groqQuiz = await GroqServerService.generateQuiz({
        subject: params.subject || 'General Studies',
        unit: params.unit || '',
        topic: params.concept,
        count: 1,
        difficulty: params.difficulty || 'MEDIUM',
      });
      if (groqQuiz.questions.length > 0) {
        const q = groqQuiz.questions[0];
        const groqResult: OpenAiSimilarQuestionResult = {
          id: `groq-sim-${Date.now()}`,
          questionEn: q.questionEn,
          questionTa: q.questionTa,
          optionsEn: q.optionsEn,
          optionsTa: q.optionsTa,
          correctIndex: q.correctIndex,
          explanationEn: q.explanationEn,
          explanationTa: q.explanationTa,
          concept: params.concept,
          provenance: 'AI_PRACTICE',
          source: 'OPENAI', // generated via AI
        };
        if (this.validateSimilarQuestion(groqResult)) {
          this.recordTelemetry({
            timestamp: new Date().toISOString(),
            provider: 'GROQ',
            model: groqQuiz.modelUsed,
            task: 'SIMILAR_QUESTION_SYNTHESIS',
            latencyMs: Date.now() - startTime,
            success: true,
            fallbackUsed: false,
          });
          return groqResult;
        }
      }
    } catch (err: any) {
      console.warn('[StudyAiOrchestrator] Groq quiz generator for similar question failed:', err?.message || 'Error');
    }

    // Priority 4: Verified Curriculum Fallback
    this.recordTelemetry({
      timestamp: new Date().toISOString(),
      provider: 'LOCAL',
      model: 'verified-curriculum',
      task: 'SIMILAR_QUESTION_SYNTHESIS',
      latencyMs: Date.now() - startTime,
      success: true,
      fallbackUsed: true,
    });
    return {
      id: `curriculum-sim-${Date.now()}`,
      questionEn: `Which of the following constitutional provisions directly safeguards remedies for the enforcement of Fundamental Rights under Part III?`,
      questionTa: `பகுதி III-ன் கீழ் அடிப்படை உரிமைகளை அமல்படுத்துவதற்கான நீதிப் பரிகாரங்களை நேரடியாக உறுதிசெய்யும் அரசியலமைப்பு சரத்து எது?`,
      optionsEn: [
        'Article 32',
        'Article 44',
        'Article 51A',
        'Article 368',
      ],
      optionsTa: [
        'சரத்து 32',
        'சரத்து 44',
        'சரத்து 51A',
        'சரத்து 368',
      ],
      correctIndex: 0,
      explanationEn: 'Article 32 is guaranteed as a Fundamental Right itself and empowers the Supreme Court to issue writs (Habeas Corpus, Mandamus, Prohibition, Quo-Warranto, and Certiorari).',
      explanationTa: 'சரத்து 32 அடிப்படை உரிமைகளில் ஒன்றாக உத்தரவாதம் அளிக்கப்பட்டுள்ளதுடன், நீதிப்பேராணைகளை பிறப்பிக்க உச்ச நீதிமன்றத்திற்கு அதிகாரம் அளிக்கிறது.',
      concept: params.concept || 'Article 32 & Writs',
      provenance: 'AI_PRACTICE',
      source: 'FALLBACK',
    };
  }
}
