import fs from 'fs';
import path from 'path';
import { getConfig } from '../config/environment';
import {
  GroqExplanationResult,
  GroqGeneratedQuestion,
  GroqAnswerEvaluationResult,
  GroqTeachMeResult,
  RevisionCardsResult,
} from './groqServerService';

// Ensure .env is loaded if needed
if (!process.env.OPENAI_API_KEY && typeof process.loadEnvFile === 'function') {
  const possiblePaths = [
    path.resolve(process.cwd(), '.env'),
    path.resolve(process.cwd(), 'server/.env'),
  ];
  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      try {
        process.loadEnvFile(p);
        break;
      } catch {}
    }
  }
}

export interface OpenAiHealthStatus {
  configured: boolean;
  provider: string;
  model: string;
  status: 'ONLINE' | 'OFFLINE' | 'QUOTA_EXHAUSTED';
  available: boolean;
  latencyMs?: number;
  reason?: string;
}

export interface OpenAiMistakeDiagnosisResult {
  category: 'CONCEPT_GAP' | 'MEMORY_GAP' | 'CARELESS_ERROR' | 'QUESTION_INTERPRETATION' | 'TIME_PRESSURE';
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  evidence: string;
  explanationEn: string;
  explanationTa: string;
  remediationAction: string;
  conceptTarget: string;
  source: 'OPENAI' | 'FALLBACK';
}

export interface OpenAiSimilarQuestionResult {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  concept: string;
  provenance: 'AI_PRACTICE';
  source: 'OPENAI' | 'FALLBACK';
}

/**
 * Server-Side OpenAI Study Intelligence Service
 * Interacts with OpenAI API strictly on the server (never exposed to client bundle).
 * Implements graceful degradation when quota is exhausted or network is unavailable.
 */
export class OpenAiServerService {
  private static cachedHealth: { status: OpenAiHealthStatus; timestamp: number } | null = null;
  private static HEALTH_CACHE_TTL_MS = 60000; // 1 minute

  private static getHeaders(apiKey: string): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    };
  }

  /**
   * Safe health check verifying both key validity and actual credit availability.
   * If quota is exhausted, flags status as QUOTA_EXHAUSTED and available=false.
   */
  static async getHealthCheck(): Promise<OpenAiHealthStatus> {
    const config = getConfig();
    const apiKey = config.openaiApiKey || process.env.OPENAI_API_KEY;
    const model = config.openaiModel || process.env.OPENAI_MODEL || 'gpt-4o-mini';

    if (!apiKey) {
      return {
        configured: false,
        provider: 'OpenAI Server Engine',
        model,
        status: 'OFFLINE',
        available: false,
        reason: 'OPENAI_API_KEY not configured',
      };
    }

    if (this.cachedHealth && Date.now() - this.cachedHealth.timestamp < this.HEALTH_CACHE_TTL_MS) {
      return this.cachedHealth.status;
    }

    const startTime = Date.now();
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const res = await fetch('https://api.openai.com/v1/models', {
        headers: this.getHeaders(apiKey),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const latencyMs = Date.now() - startTime;

      if (res.status === 401) {
        const status: OpenAiHealthStatus = {
          configured: true,
          provider: 'OpenAI Server Engine',
          model,
          status: 'OFFLINE',
          available: false,
          latencyMs,
          reason: 'Invalid API key (HTTP 401)',
        };
        this.cachedHealth = { status, timestamp: Date.now() };
        return status;
      }

      if (res.status === 429) {
        const bodyText = await res.text();
        const isQuota = bodyText.includes('insufficient_quota') || bodyText.includes('credit_balance_exhausted');
        const status: OpenAiHealthStatus = {
          configured: true,
          provider: 'OpenAI Server Engine',
          model,
          status: isQuota ? 'QUOTA_EXHAUSTED' : 'OFFLINE',
          available: false,
          latencyMs,
          reason: isQuota ? 'Account credit balance exhausted (HTTP 429)' : 'Rate limited (HTTP 429)',
        };
        this.cachedHealth = { status, timestamp: Date.now() };
        return status;
      }

      if (res.ok) {
        // Quick 1-token capability probe to check quota on chat/completions without large cost
        try {
          const probeController = new AbortController();
          const probeTimeout = setTimeout(() => probeController.abort(), 4000);
          const probeRes = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: this.getHeaders(apiKey),
            body: JSON.stringify({
              model,
              messages: [{ role: 'user', content: 'hi' }],
              max_tokens: 1,
            }),
            signal: probeController.signal,
          });
          clearTimeout(probeTimeout);

          if (probeRes.status === 429) {
            const probeText = await probeRes.text();
            const isQuota = probeText.includes('insufficient_quota') || probeText.includes('credit_balance_exhausted');
            const status: OpenAiHealthStatus = {
              configured: true,
              provider: 'OpenAI Server Engine',
              model,
              status: isQuota ? 'QUOTA_EXHAUSTED' : 'OFFLINE',
              available: false,
              latencyMs,
              reason: isQuota ? 'Account credit balance exhausted (HTTP 429)' : 'Rate limited',
            };
            this.cachedHealth = { status, timestamp: Date.now() };
            return status;
          }

          if (probeRes.ok) {
            const status: OpenAiHealthStatus = {
              configured: true,
              provider: 'OpenAI Server Engine',
              model,
              status: 'ONLINE',
              available: true,
              latencyMs,
            };
            this.cachedHealth = { status, timestamp: Date.now() };
            return status;
          }
        } catch {
          // Probe timeout or network error
        }

        const status: OpenAiHealthStatus = {
          configured: true,
          provider: 'OpenAI Server Engine',
          model,
          status: 'ONLINE',
          available: true,
          latencyMs,
        };
        this.cachedHealth = { status, timestamp: Date.now() };
        return status;
      }

      const status: OpenAiHealthStatus = {
        configured: true,
        provider: 'OpenAI Server Engine',
        model,
        status: 'OFFLINE',
        available: false,
        latencyMs,
        reason: `Unexpected HTTP status ${res.status}`,
      };
      this.cachedHealth = { status, timestamp: Date.now() };
      return status;
    } catch (err: any) {
      const status: OpenAiHealthStatus = {
        configured: true,
        provider: 'OpenAI Server Engine',
        model,
        status: 'OFFLINE',
        available: false,
        reason: err?.message || 'Connection timeout to OpenAI API',
      };
      this.cachedHealth = { status, timestamp: Date.now() };
      return status;
    }
  }

  /**
   * Generic Chat Completion with structured JSON output enforcement
   */
  static async chatCompletion(params: {
    systemPrompt: string;
    userPrompt: string;
    temperature?: number;
    jsonMode?: boolean;
    maxTokens?: number;
  }): Promise<{ content: string; latencyMs: number; model: string } | null> {
    const config = getConfig();
    const apiKey = config.openaiApiKey || process.env.OPENAI_API_KEY;
    const model = config.openaiModel || process.env.OPENAI_MODEL || 'gpt-4o-mini';

    if (!apiKey) return null;

    const startTime = Date.now();
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      const requestBody: any = {
        model,
        messages: [
          { role: 'system', content: params.systemPrompt },
          { role: 'user', content: params.userPrompt },
        ],
        temperature: params.temperature ?? 0.2,
      };

      if (params.maxTokens) {
        requestBody.max_tokens = params.maxTokens;
      }

      if (params.jsonMode) {
        requestBody.response_format = { type: 'json_object' };
      }

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: this.getHeaders(apiKey),
        body: JSON.stringify(requestBody),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const latencyMs = Date.now() - startTime;

      if (!res.ok) {
        const errorText = await res.text();
        console.warn(`[OpenAiServerService] Chat completion error HTTP ${res.status}:`, errorText.slice(0, 200));
        return null;
      }

      const data = await res.json();
      const content = data.choices?.[0]?.message?.content?.trim() || '';
      return { content, latencyMs, model };
    } catch (err: any) {
      console.warn('[OpenAiServerService] chatCompletion failed:', err?.message || err);
      return null;
    }
  }

  /**
   * Classify user's mistake according to Aspire1's 5 taxonomies:
   * CONCEPT_GAP, MEMORY_GAP, CARELESS_ERROR, QUESTION_INTERPRETATION, TIME_PRESSURE
   */
  static async classifyMistake(params: {
    questionText: string;
    options: string[];
    correctIndex: number;
    userIndex: number;
    responseTimeMs?: number;
    concept?: string;
  }): Promise<OpenAiMistakeDiagnosisResult | null> {
    const systemPrompt = `You are the Aspire1 Learning Diagnostic Engine for Civil Services and Competitive Exams.
Classify the student's mistake into exactly ONE of the 5 authorized categories:
1. CONCEPT_GAP (Student misunderstood the underlying principle, article, formula, or doctrine)
2. MEMORY_GAP (Student understood the principle but misremembered a specific date, year, constitutional number, or factual detail)
3. CARELESS_ERROR (Student selected an adjacent or obvious wrong option despite likely knowing the concept, e.g. very fast response time)
4. QUESTION_INTERPRETATION (Student misread the question prompt, e.g. missed 'NOT correct', 'except', 'incorrect')
5. TIME_PRESSURE (Rushed answer with high timer pressure or near deadline)

Respond STRICTLY in JSON:
{
  "category": "CONCEPT_GAP" | "MEMORY_GAP" | "CARELESS_ERROR" | "QUESTION_INTERPRETATION" | "TIME_PRESSURE",
  "confidence": "HIGH" | "MEDIUM" | "LOW",
  "evidence": "Concrete reason for this diagnosis based on option choices and timing",
  "explanationEn": "Clear explanation of what confused the student",
  "explanationTa": "Tamil explanation of the learning trap",
  "remediationAction": "Actionable next step",
  "conceptTarget": "The specific constitutional article or syllabus topic to review"
}`;

    const userPrompt = JSON.stringify({
      question: params.questionText,
      options: params.options,
      correctOption: params.options[params.correctIndex] || '',
      studentChoice: params.options[params.userIndex] || '',
      responseTimeSeconds: params.responseTimeMs ? Math.round(params.responseTimeMs / 1000) : undefined,
      concept: params.concept || 'General Studies',
    });

    const completion = await this.chatCompletion({
      systemPrompt,
      userPrompt,
      jsonMode: true,
      temperature: 0.1,
    });

    if (!completion) return null;

    try {
      const parsed = JSON.parse(completion.content);
      return {
        category: parsed.category || 'CONCEPT_GAP',
        confidence: parsed.confidence || 'MEDIUM',
        evidence: parsed.evidence || 'Distractor option selected indicating confusion on core criteria.',
        explanationEn: parsed.explanationEn || 'The selected option confuses the jurisdictional boundaries.',
        explanationTa: parsed.explanationTa || 'தேர்ந்தெடுக்கப்பட்ட விடை முக்கிய கோட்பாட்டு வேறுபாட்டை தெளிவுபடுத்த வேண்டும்.',
        remediationAction: parsed.remediationAction || 'Review the core constitutional provision before retesting.',
        conceptTarget: parsed.conceptTarget || params.concept || 'Core Concept',
        source: 'OPENAI',
      };
    } catch {
      return null;
    }
  }

  /**
   * Generate a targeted similar practice question testing the EXACT same concept
   * Strictly marked provenance: AI_PRACTICE (NEVER OFFICIAL_PYQ)
   */
  static async generateSimilarQuestion(params: {
    originalQuestion: string;
    concept: string;
    subject?: string;
    unit?: string;
    difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  }): Promise<OpenAiSimilarQuestionResult | null> {
    const systemPrompt = `You are the Aspire1 Academic Question Generator.
Generate ONE high-quality exam practice question that tests the EXACT SAME underlying academic concept as the input question, but uses a different scenario, wording, or application.
STRICT PROVENANCE RULE: This question is strictly marked AI_PRACTICE. Do NOT claim it is an official past paper question.

Respond STRICTLY in JSON:
{
  "questionEn": "English question text",
  "questionTa": "Tamil question text",
  "optionsEn": ["Option A", "Option B", "Option C", "Option D"],
  "optionsTa": ["Option A Ta", "Option B Ta", "Option C Ta", "Option D Ta"],
  "correctIndex": 0,
  "explanationEn": "Comprehensive academic explanation of why correct option is right and others are distractors",
  "explanationTa": "Tamil explanation",
  "concept": "Underlying concept name"
}`;

    const userPrompt = JSON.stringify({
      concept: params.concept,
      originalQuestion: params.originalQuestion,
      subject: params.subject || 'General Studies',
      unit: params.unit || '',
      difficulty: params.difficulty || 'MEDIUM',
    });

    const completion = await this.chatCompletion({
      systemPrompt,
      userPrompt,
      jsonMode: true,
      temperature: 0.2,
    });

    if (!completion) return null;

    try {
      const parsed = JSON.parse(completion.content);
      if (!parsed.questionEn || !Array.isArray(parsed.optionsEn) || parsed.optionsEn.length < 4) {
        return null;
      }
      return {
        id: `ai-sim-${Date.now()}`,
        questionEn: parsed.questionEn,
        questionTa: parsed.questionTa || parsed.questionEn,
        optionsEn: parsed.optionsEn,
        optionsTa: parsed.optionsTa || parsed.optionsEn,
        correctIndex: typeof parsed.correctIndex === 'number' ? parsed.correctIndex : 0,
        explanationEn: parsed.explanationEn || '',
        explanationTa: parsed.explanationTa || parsed.explanationEn || '',
        concept: parsed.concept || params.concept,
        provenance: 'AI_PRACTICE',
        source: 'OPENAI',
      };
    } catch {
      return null;
    }
  }

  /**
   * Concept Explanation with grounded academic context
   */
  static async explainConcept(params: {
    concept: string;
    subject?: string;
    unit?: string;
    topic?: string;
    level?: string;
    language?: 'en' | 'ta' | 'both';
    groundingContext?: string;
  }): Promise<GroqExplanationResult | null> {
    const systemPrompt = `You are the Aspire1 Academic Learning Engine for TNPSC and Civil Services.
Explain the requested syllabus concept accurately, simply, and memorably.
ACADEMIC GROUNDING RULE: You are NOT authority for official exam dates, official syllabus, official PYQs, official answer keys, or government notifications.
GROUNDED CURRICULUM CONTEXT: Always base academic explanations on verified syllabus and canonical textbooks.

Respond STRICTLY in JSON format:
{
  "concept": "${params.concept}",
  "quickExplanationEn": "Clear, accessible explanation in English",
  "quickExplanationTa": "Clear, accurate explanation in Tamil",
  "examSignificance": "Why this appears frequently in TNPSC/Civil Services exams",
  "realWorldAnalogy": "A practical relatable mental model",
  "keyTakeaways": ["Key point 1", "Key point 2", "Key point 3"],
  "mnemonic": "Simple memorable mnemonic code or rule"
}`;

    const userPrompt = JSON.stringify({
      concept: params.concept,
      subject: params.subject || 'General Studies',
      unit: params.unit || '',
      groundingContext: params.groundingContext || '',
    });

    const completion = await this.chatCompletion({
      systemPrompt,
      userPrompt,
      jsonMode: true,
      temperature: 0.2,
      maxTokens: 1000,
    });

    if (!completion) return null;

    try {
      const parsed = JSON.parse(completion.content);
      return {
        concept: params.concept,
        quickExplanationEn: parsed.quickExplanationEn || 'Core syllabus concept explanation.',
        quickExplanationTa: parsed.quickExplanationTa || 'அடிப்படை பாடத்திட்ட விளக்கம்.',
        examSignificance: parsed.examSignificance || 'High-frequency exam milestone.',
        realWorldAnalogy: parsed.realWorldAnalogy || 'An equilibrium of inputs and checks.',
        keyTakeaways: Array.isArray(parsed.keyTakeaways) ? parsed.keyTakeaways : [parsed.quickExplanationEn],
        mnemonic: parsed.mnemonic || undefined,
        latencyMs: completion.latencyMs,
        modelUsed: completion.model,
        source: 'GROQ_AI', // Compatible result type
      };
    } catch {
      return null;
    }
  }

  /**
   * Structured Quiz Generation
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
    groundingContext?: string;
  }): Promise<{
    quizTitle: string;
    subject: string;
    unit: string;
    topic: string;
    questions: GroqGeneratedQuestion[];
    latencyMs: number;
    modelUsed: string;
    source: 'GROQ_AI' | 'FALLBACK';
  } | null> {
    const count = Math.min(params.count || 3, 5);
    const systemPrompt = `You are the Aspire1 Academic Assessment Generator.
Generate a structured ${count}-question quiz for ${params.topic}.
ACADEMIC GROUNDING RULE: All questions test verified syllabus standards. Mark provenance AI_GENERATED.

Respond STRICTLY in JSON format:
{
  "quizTitle": "${params.topic} Practice Drill",
  "questions": [
    {
      "id": "q1",
      "number": 1,
      "questionType": "SINGLE_MCQ",
      "marks": 2,
      "difficulty": "${params.difficulty || 'MEDIUM'}",
      "questionEn": "Question in English",
      "questionTa": "Question in Tamil",
      "optionsEn": ["Opt A", "Opt B", "Opt C", "Opt D"],
      "optionsTa": ["Opt A Ta", "Opt B Ta", "Opt C Ta", "Opt D Ta"],
      "correctIndex": 0,
      "explanationEn": "Explanation in English",
      "explanationTa": "Explanation in Tamil"
    }
  ]
}`;

    const userPrompt = JSON.stringify({
      topic: params.topic,
      subject: params.subject,
      unit: params.unit,
      count,
      groundingContext: params.groundingContext || '',
    });

    const completion = await this.chatCompletion({
      systemPrompt,
      userPrompt,
      jsonMode: true,
      temperature: 0.2,
      maxTokens: 1500,
    });

    if (!completion) return null;

    try {
      const parsed = JSON.parse(completion.content);
      if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) return null;

      const questions: GroqGeneratedQuestion[] = parsed.questions.map((q: any, idx: number) => ({
        id: `ai-q-${Date.now()}-${idx + 1}`,
        number: idx + 1,
        questionType: 'SINGLE_MCQ',
        marks: params.marks || 2,
        difficulty: params.difficulty || 'MEDIUM',
        questionEn: q.questionEn,
        questionTa: q.questionTa || q.questionEn,
        optionsEn: q.optionsEn,
        optionsTa: q.optionsTa || q.optionsEn,
        correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : 0,
        explanationEn: q.explanationEn || '',
        explanationTa: q.explanationTa || '',
        concept: params.topic,
        source: 'AI_GENERATED',
      }));

      return {
        quizTitle: parsed.quizTitle || `${params.topic} Quiz`,
        subject: params.subject,
        unit: params.unit,
        topic: params.topic,
        questions,
        latencyMs: completion.latencyMs,
        modelUsed: completion.model,
        source: 'GROQ_AI',
      };
    } catch {
      return null;
    }
  }

  /**
   * Subjective Answer Evaluation
   */
  static async evaluateAnswer(params: {
    questionText: string;
    questionMarks: number;
    modelAnswerGuidelines?: string;
    studentAnswer: string;
    subject?: string;
    topic?: string;
  }): Promise<GroqAnswerEvaluationResult | null> {
    const systemPrompt = `You are the Aspire1 Civil Services Mains & Subjective Answer Evaluator.
Evaluate the student's written response against academic rubrics with constructive, non-punitive feedback.

Respond STRICTLY in JSON format:
{
  "marksAwarded": 7,
  "maxMarks": ${params.questionMarks},
  "overallFeedback": "Evaluation summary",
  "strengths": ["Strength 1", "Strength 2"],
  "improvements": ["Area 1 to improve"],
  "rubricScores": {
    "contentRelevance": 8,
    "conceptualClarity": 7,
    "structureAndFlow": 7,
    "terminologyAndKeywords": 8
  },
  "modelAnswerHighlights": ["Key point expected in standard answer"],
  "nextStepAdvice": "Specific actionable next step"
}`;

    const userPrompt = JSON.stringify({
      question: params.questionText,
      marks: params.questionMarks,
      studentAnswer: params.studentAnswer,
      guidelines: params.modelAnswerGuidelines || '',
    });

    const completion = await this.chatCompletion({
      systemPrompt,
      userPrompt,
      jsonMode: true,
      temperature: 0.1,
      maxTokens: 1000,
    });

    if (!completion) return null;

    try {
      const parsed = JSON.parse(completion.content);
      const score = typeof parsed.scoreAssigned === 'number'
        ? Math.min(params.questionMarks, Math.max(0, parsed.scoreAssigned))
        : typeof parsed.marksAwarded === 'number'
        ? Math.min(params.questionMarks, Math.max(0, parsed.marksAwarded))
        : Math.round(params.questionMarks * 0.7 * 10) / 10;
      return {
        isAiFeedback: true,
        scoreAssigned: score,
        maxScore: params.questionMarks,
        percentageScore: Math.round((score / params.questionMarks) * 100),
        conceptsCovered: Array.isArray(parsed.conceptsCovered) ? parsed.conceptsCovered : ['Addressed core principles'],
        missingPoints: Array.isArray(parsed.missingPoints) ? parsed.missingPoints : [],
        factualIssues: Array.isArray(parsed.factualIssues) ? parsed.factualIssues : [],
        structureRating: ['EXCELLENT', 'GOOD', 'NEEDS_STRUCTURE'].includes(parsed.structureRating) ? parsed.structureRating : 'GOOD',
        feedbackSummaryEn: parsed.feedbackSummaryEn || parsed.overallFeedback || 'Good attempt covering core principles.',
        feedbackSummaryTa: parsed.feedbackSummaryTa || 'நல்ல முயற்சி. கூடுதல் தலைப்புகள் மற்றும் தொடர்புடைய மேற்கோள்களைச் சேர்ப்பது மதிப்பெண்களை உயர்த்தும்.',
        modelAnswerStructure: Array.isArray(parsed.modelAnswerStructure) ? parsed.modelAnswerStructure : ['Introduction', 'Core Arguments', 'Conclusion'],
        improvementSuggestions: Array.isArray(parsed.improvementSuggestions) ? parsed.improvementSuggestions : (Array.isArray(parsed.improvements) ? parsed.improvements : ['Use structured subheadings']),
        latencyMs: completion.latencyMs,
        modelUsed: completion.model,
        source: 'GROQ_AI',
      };
    } catch {
      return null;
    }
  }

  /**
   * "Teach Me" 5-Step Learning Sequence
   */
  static async generateTeachMeSequence(params: {
    concept: string;
    subject?: string;
    unit?: string;
    topic?: string;
    groundingContext?: string;
  }): Promise<GroqTeachMeResult | null> {
    const systemPrompt = `You are the Aspire1 AI Interactive Teacher.
Create a structured 5-step learning sequence for: ${params.concept}.
Steps: 1. Core Idea, 2. The Constitutional/Academic Mechanism, 3. The Examiner Trap, 4. Memory Aid/Mnemonic, 5. Quick Check.

Respond STRICTLY in JSON format:
{
  "concept": "${params.concept}",
  "estimatedMinutes": 5,
  "steps": [
    {
      "stepNumber": 1,
      "titleEn": "Core Concept",
      "titleTa": "அடிப்படை கருத்து",
      "explanationEn": "English explanation",
      "explanationTa": "Tamil explanation",
      "keyTerm": "Key term",
      "isExamTrap": false
    },
    {
      "stepNumber": 2,
      "titleEn": "Constitutional Mechanism",
      "titleTa": "செயல்முறை",
      "explanationEn": "Mechanism explanation",
      "explanationTa": "செயல்முறை விளக்கம்",
      "isExamTrap": false
    },
    {
      "stepNumber": 3,
      "titleEn": "Examiner Trap",
      "titleTa": "தேர்வுப் பொறி",
      "explanationEn": "Common distractor trap",
      "explanationTa": "குழப்பக் கூற்று",
      "isExamTrap": true
    },
    {
      "stepNumber": 4,
      "titleEn": "Memory Hook",
      "titleTa": "நினைவுக் குறிப்பு",
      "explanationEn": "Mnemonic rule",
      "explanationTa": "நினைவுக் குறிப்பு விளக்கம்",
      "isExamTrap": false
    },
    {
      "stepNumber": 5,
      "titleEn": "Summary & Synthesis",
      "titleTa": "சுருக்கம்",
      "explanationEn": "Consolidated takeaway",
      "explanationTa": "பாடச் சுருக்கம்",
      "isExamTrap": false
    }
  ],
  "quickCheck": {
    "questionEn": "Fast 1-question check",
    "questionTa": "விரைவு வினா",
    "optionsEn": ["Opt 1", "Opt 2", "Opt 3", "Opt 4"],
    "optionsTa": ["Opt 1 Ta", "Opt 2 Ta", "Opt 3 Ta", "Opt 4 Ta"],
    "correctIndex": 0,
    "explanationEn": "Why this is correct",
    "explanationTa": "விளக்கம்"
  }
}`;

    const userPrompt = JSON.stringify({
      concept: params.concept,
      subject: params.subject || 'General Studies',
      groundingContext: params.groundingContext || '',
    });

    const completion = await this.chatCompletion({
      systemPrompt,
      userPrompt,
      jsonMode: true,
      temperature: 0.2,
      maxTokens: 1500,
    });

    if (!completion) return null;

    try {
      const parsed = JSON.parse(completion.content);
      if (!Array.isArray(parsed.steps) || parsed.steps.length < 3) return null;

      return {
        concept: params.concept,
        subject: params.subject,
        unit: params.unit,
        topic: params.topic,
        estimatedMinutes: parsed.estimatedMinutes || 5,
        steps: parsed.steps,
        latencyMs: completion.latencyMs,
        modelUsed: completion.model,
        source: 'GROQ_AI',
      };
    } catch {
      return null;
    }
  }

  /**
   * 30-Second Micro-Revision Flashcards
   */
  static async generateRevision(params: {
    topic: string;
    unit?: string;
    subject?: string;
    language?: 'en' | 'ta' | 'both';
    groundingContext?: string;
  }): Promise<RevisionCardsResult | null> {
    const systemPrompt = `You are the Aspire1 Micro-Revision Generator.
Generate 3 high-yield flashcards for rapid 30-second revision of: ${params.topic}.

Respond STRICTLY in JSON format:
{
  "topic": "${params.topic}",
  "totalCards": 3,
  "cards": [
    {
      "id": "c1",
      "frontEn": "Core prompt/question",
      "frontTa": "வினா/தலைப்பு",
      "backEn": "Concise key point/article/date",
      "backTa": "சுருக்கமான விடை",
      "highlight": "High-yield keyword",
      "cardType": "FACT"
    },
    {
      "id": "c2",
      "frontEn": "Key Distinction",
      "frontTa": "முக்கிய வேறுபாடு",
      "backEn": "Distinction explanation",
      "backTa": "வேறுபாட்டு விளக்கம்",
      "highlight": "Distinction term",
      "cardType": "CONCEPT"
    },
    {
      "id": "c3",
      "frontEn": "Examiner Trap",
      "frontTa": "தேர்வுப் பொறி",
      "backEn": "Distractor trap explanation",
      "backTa": "பொறி விளக்கம்",
      "highlight": "Watch out keyword",
      "cardType": "EXAM_TRAP"
    }
  ]
}`;

    const userPrompt = JSON.stringify({
      topic: params.topic,
      subject: params.subject || 'General Studies',
      groundingContext: params.groundingContext || '',
    });

    const completion = await this.chatCompletion({
      systemPrompt,
      userPrompt,
      jsonMode: true,
      temperature: 0.2,
      maxTokens: 1000,
    });

    if (!completion) return null;

    try {
      const parsed = JSON.parse(completion.content);
      if (!Array.isArray(parsed.cards) || parsed.cards.length === 0) return null;

      return {
        topic: params.topic,
        unit: params.unit || '',
        subject: params.subject || '',
        cards: parsed.cards,
        latencyMs: completion.latencyMs,
        modelUsed: completion.model,
        source: 'GROQ_AI',
      };
    } catch {
      return null;
    }
  }
}
