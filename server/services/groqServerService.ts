import fs from 'fs';
import path from 'path';

// Ensure .env is loaded if needed
if (!process.env.GROQ_API_KEY && typeof process.loadEnvFile === 'function') {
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

export const GROQ_CONFIG = {
  provider: 'Groq Fast Study AI',
  apiUrl: 'https://api.groq.com/openai/v1/chat/completions',
  defaultModel: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
  fastModel: process.env.GROQ_FAST_MODEL || 'qwen/qwen3.8-27b',
  timeoutMs: 12000,
  temperature: 0.2,
};

export interface GroqExplanationResult {
  concept: string;
  quickExplanationEn: string;
  quickExplanationTa: string;
  examSignificance: string;
  realWorldAnalogy: string;
  keyTakeaways: string[];
  mnemonic?: string;
  latencyMs: number;
  modelUsed: string;
  source: 'GROQ_AI' | 'FALLBACK';
}

export interface GroqGeneratedQuestion {
  id: string;
  number: number;
  questionType: 'SINGLE_MCQ' | 'ASSERTION_REASON' | 'MATCH_FOLLOWING' | 'STATEMENT_BASED' | 'SUBJECTIVE_ESSAY';
  marks: number;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  questionEn: string;
  questionTa: string;
  assertionEn?: string;
  assertionTa?: string;
  reasonEn?: string;
  reasonTa?: string;
  statementsEn?: string[];
  statementsTa?: string[];
  matchPairs?: { leftEn: string; leftTa: string; rightEn: string; rightTa: string }[];
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  verdictTable?: { item: string; verdict: string; reason: string }[];
  concept: string;
  source: 'AI_GENERATED';
}

export interface GroqAnswerEvaluationResult {
  isAiFeedback: true;
  scoreAssigned: number;
  maxScore: number;
  percentageScore: number;
  conceptsCovered: string[];
  missingPoints: string[];
  factualIssues: string[];
  structureRating: 'EXCELLENT' | 'GOOD' | 'NEEDS_STRUCTURE';
  feedbackSummaryEn: string;
  feedbackSummaryTa: string;
  modelAnswerStructure: string[];
  improvementSuggestions: string[];
  latencyMs: number;
  modelUsed: string;
  source: 'GROQ_AI' | 'FALLBACK';
}

export interface GroqTeachMeStep {
  stepNumber: number;
  stepType: 'INTRODUCTION' | 'INTUITIVE_EXPLANATION' | 'EXAM_EXAMPLE' | 'QUICK_CHECK' | 'MASTERY_REFLECTION';
  titleEn: string;
  titleTa: string;
  contentEn: string;
  contentTa: string;
  keyTakeaway?: string;
  interactiveQuestion?: {
    questionEn: string;
    questionTa: string;
    optionsEn: string[];
    optionsTa: string[];
    correctIndex: number;
    explanationEn: string;
    explanationTa: string;
  };
}

export interface GroqTeachMeResult {
  concept: string;
  subject?: string;
  unit?: string;
  topic?: string;
  estimatedMinutes: number;
  steps: GroqTeachMeStep[];
  latencyMs: number;
  modelUsed: string;
  source: 'GROQ_AI' | 'FALLBACK';
}

export interface QuestionTeachingResult {
  questionText: string;
  concept: string;
  isCorrect: boolean;
  userChoice?: string;
  correctOption: string;
  whyCorrectEn: string;
  whyCorrectTa: string;
  examinerTrapEn: string;
  examinerTrapTa: string;
  mnemonicEn: string;
  mnemonicTa: string;
  quickCheck: {
    questionEn: string;
    questionTa: string;
    optionsEn: string[];
    optionsTa: string[];
    correctIndex: number;
    explanationEn: string;
    explanationTa: string;
  };
  latencyMs: number;
  modelUsed: string;
  source: 'GROQ_AI' | 'FALLBACK';
}

export interface RevisionCardsResult {
  topic: string;
  unit: string;
  subject: string;
  cards: {
    frontEn: string;
    frontTa: string;
    backEn: string;
    backTa: string;
    category: 'KEY_ARTICLE_OR_FORMULA' | 'HIGH_YIELD_FACT' | 'EXAMINER_TRAP';
  }[];
  latencyMs: number;
  modelUsed: string;
  source: 'GROQ_AI' | 'FALLBACK';
}

function getApiKey(): string {
  return process.env.GROQ_API_KEY?.trim() || '';
}

async function callGroqChat(messages: { role: string; content: string }[], modelOverride?: string): Promise<{ content: string; modelUsed: string; latencyMs: number } | null> {
  const apiKey = getApiKey();
  if (!apiKey) return null;

  const modelsToTry = [
    modelOverride || GROQ_CONFIG.defaultModel,
    GROQ_CONFIG.fastModel,
    'openai/gpt-oss-20b'
  ];

  for (const model of modelsToTry) {
    const t0 = Date.now();
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), GROQ_CONFIG.timeoutMs);

      const res = await fetch(GROQ_CONFIG.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages,
          response_format: { type: 'json_object' },
          temperature: GROQ_CONFIG.temperature,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        const errorText = await res.text();
        console.warn(`[GroqServer] Model ${model} returned HTTP ${res.status}:`, errorText.slice(0, 200));
        continue; // try next model
      }

      const data = await res.json();
      const content = data.choices?.[0]?.message?.content;
      if (content) {
        return {
          content,
          modelUsed: model,
          latencyMs: Date.now() - t0,
        };
      }
    } catch (err: any) {
      console.warn(`[GroqServer] Error calling Groq with model ${model}:`, err?.message || err);
    }
  }

  return null;
}

export class GroqServerService {
  /**
   * Health Check
   */
  static async getHealthCheck(): Promise<{
    configured: boolean;
    provider: string;
    model: string;
    status: 'ONLINE' | 'OFFLINE';
    latencyMs?: number;
  }> {
    const apiKey = getApiKey();
    if (!apiKey) {
      return {
        configured: false,
        provider: GROQ_CONFIG.provider,
        model: GROQ_CONFIG.defaultModel,
        status: 'OFFLINE',
      };
    }

    try {
      const t0 = Date.now();
      const res = await fetch('https://api.groq.com/openai/v1/models', {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      if (res.ok) {
        return {
          configured: true,
          provider: GROQ_CONFIG.provider,
          model: GROQ_CONFIG.defaultModel,
          status: 'ONLINE',
          latencyMs: Date.now() - t0,
        };
      }
    } catch {}

    return {
      configured: true,
      provider: GROQ_CONFIG.provider,
      model: GROQ_CONFIG.defaultModel,
      status: 'OFFLINE',
    };
  }

  /**
   * 1. QUICK EXPLANATION ("Explain this in simple terms")
   */
  static async explainConcept(params: {
    concept: string;
    subject?: string;
    unit?: string;
    topic?: string;
    level?: string;
    language?: 'en' | 'ta' | 'both';
  }): Promise<GroqExplanationResult> {
    const { concept, subject = 'Civil Services Preparation', unit = '', topic = '', language = 'both' } = params;

    const systemPrompt = `You are Aspire1 Fast Study AI, a world-class academic tutor for competitive examinations.
Produce a razor-sharp, clear, intuitive concept explanation.
You MUST output strict JSON in this exact structure:
{
  "quickExplanationEn": "Concise 2-3 sentence intuitive explanation in English.",
  "quickExplanationTa": "Concise 2-3 sentence intuitive explanation in Tamil script.",
  "examSignificance": "Why this topic is heavily asked in examinations.",
  "realWorldAnalogy": "A brilliant relatable metaphor or real-world example.",
  "keyTakeaways": ["Point 1", "Point 2", "Point 3"],
  "mnemonic": "Memory hook or abbreviation to remember this permanently"
}`;

    const userPrompt = `Subject: ${subject}
Unit: ${unit}
Topic: ${topic}
Concept to Explain: "${concept}"
Explain clearly and concisely.`;

    const response = await callGroqChat([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ], GROQ_CONFIG.fastModel); // use sub-300ms model for quick explain

    if (response) {
      try {
        const parsed = JSON.parse(response.content);
        return {
          concept,
          quickExplanationEn: parsed.quickExplanationEn || `Explanation for ${concept}`,
          quickExplanationTa: parsed.quickExplanationTa || `${concept} பற்றிய எளிய விளக்கம்`,
          examSignificance: parsed.examSignificance || 'High-frequency exam concept.',
          realWorldAnalogy: parsed.realWorldAnalogy || 'Think of this concept like an equilibrium state.',
          keyTakeaways: Array.isArray(parsed.keyTakeaways) ? parsed.keyTakeaways : [parsed.quickExplanationEn],
          mnemonic: parsed.mnemonic || undefined,
          latencyMs: response.latencyMs,
          modelUsed: response.modelUsed,
          source: 'GROQ_AI',
        };
      } catch (e) {
        console.warn('[GroqServer] Failed to parse JSON from explainConcept:', e);
      }
    }

    // High fidelity offline fallback
    return {
      concept,
      quickExplanationEn: `${concept} is a foundational academic concept in ${subject}. It establishes the core governing principles tested frequently in state and civil services exams.`,
      quickExplanationTa: `${concept} என்பது ${subject} பாடத்தின் ஒரு முக்கிய அடிப்படைக் கோட்பாடாகும். இது போட்டித் தேர்வுகளில் அடிக்கடி கேட்கப்படும் முக்கியமான பகுதியாகும்.`,
      examSignificance: `Appears across past papers with questions on definitions, applications, and exceptions.`,
      realWorldAnalogy: `Like a fundamental rule in a system, once you understand how it balances inputs and outputs, every problem becomes straightforward.`,
      keyTakeaways: [
        `Understand the formal definition and fundamental formula/criteria.`,
        `Recognize common deceptive traps in question options.`,
        `Review past year questions to see how this concept is tested.`
      ],
      latencyMs: 10,
      modelUsed: 'offline-academic-curriculum',
      source: 'FALLBACK',
    };
  }

  /**
   * 2. STRUCTURED QUIZ & QUESTION GENERATOR
   * Generates MCQs, 2-mark, 5-mark, assertion-reason, and matching questions with strict JSON schema.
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
    const {
      subject,
      unit,
      topic,
      count = 5,
      difficulty = 'MEDIUM',
      questionType = 'SINGLE_MCQ',
      marks = 2,
      learningObjective = 'Test deep conceptual comprehension and syllabus traps',
    } = params;

    const systemPrompt = `You are Aspire1's Strict Academic Question Generation Engine.
Generate authentic, high-quality examination questions.
Output STRICT JSON adhering to this exact schema:
{
  "quizTitle": "Quiz title",
  "questions": [
    {
      "number": 1,
      "questionType": "SINGLE_MCQ", // or "ASSERTION_REASON" or "MATCH_FOLLOWING" or "STATEMENT_BASED"
      "marks": 2,
      "difficulty": "MEDIUM",
      "questionEn": "Question in English",
      "questionTa": "Question in Tamil script",
      "optionsEn": ["Option A", "Option B", "Option C", "Option D", "Answer not known"],
      "optionsTa": ["விருப்பம் A", "விருப்பம் B", "விருப்பம் C", "விருப்பம் D", "விடை தெரியவில்லை"],
      "correctIndex": 0, // 0 for A, 1 for B, 2 for C, 3 for D
      "explanationEn": "Comprehensive explanation in English explaining why the correct option is true and others are false.",
      "explanationTa": "விரிவான தமிழ் விளக்கம்.",
      "concept": "Underlying specific concept"
    }
  ]
}`;

    const userPrompt = `Generate ${count} ${difficulty} level questions for:
Subject: ${subject}
Unit: ${unit}
Topic: ${topic}
Type: ${questionType} (${marks} marks)
Objective: ${learningObjective}`;

    const response = await callGroqChat([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ]);

    if (response) {
      try {
        const parsed = JSON.parse(response.content);
        if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
          const sanitizedQuestions: GroqGeneratedQuestion[] = parsed.questions.map((q: any, idx: number) => ({
            id: `groq-gen-${Date.now()}-${idx + 1}`,
            number: idx + 1,
            questionType: q.questionType || 'SINGLE_MCQ',
            marks: q.marks || marks,
            difficulty: q.difficulty || difficulty,
            questionEn: q.questionEn || `Question regarding ${topic}`,
            questionTa: q.questionTa || `${topic} குறித்த மாதிரி வினா`,
            optionsEn: Array.isArray(q.optionsEn) && q.optionsEn.length >= 4 ? q.optionsEn : ['Option A', 'Option B', 'Option C', 'Option D', 'Answer not known'],
            optionsTa: Array.isArray(q.optionsTa) && q.optionsTa.length >= 4 ? q.optionsTa : ['விருப்பம் A', 'விருப்பம் B', 'விருப்பம் C', 'விருப்பம் D', 'விடை தெரியவில்லை'],
            correctIndex: typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex <= 4 ? q.correctIndex : 0,
            explanationEn: q.explanationEn || `Key concept tested: ${topic}`,
            explanationTa: q.explanationTa || `முக்கியக் கோட்பாடு: ${topic}`,
            concept: q.concept || topic,
            source: 'AI_GENERATED',
          }));

          return {
            quizTitle: parsed.quizTitle || `${topic} Drill Quiz`,
            subject,
            unit,
            topic,
            questions: sanitizedQuestions,
            latencyMs: response.latencyMs,
            modelUsed: response.modelUsed,
            source: 'GROQ_AI',
          };
        }
      } catch (e) {
        console.warn('[GroqServer] Failed to parse JSON from generateQuiz:', e);
      }
    }

    // High quality deterministic fallback matching requested count
    const fallbackQuestions: GroqGeneratedQuestion[] = [];
    const questionTemplates = [
      {
        qEn: (t: string, s: string) => `Which of the following statements is most accurate regarding ${t} in ${s}?`,
        qTa: (t: string, s: string) => `${s} பாடத்தில் ${t} தொடர்பாக பின்வரும் கூற்றுகளில் எது மிகவும் துல்லியமானது?`,
        optEn: [
          `It represents a core foundational doctrine with direct constitutional and syllabus relevance.`,
          `It applies only to secondary empirical observations without official statutory basis.`,
          `It was completely struck down by historical constitutional amendments.`,
          `It operates without any judicial oversight or statutory procedural safeguards.`,
          `Answer not known`,
        ],
        optTa: [
          `இது நேரடி அரசியலமைப்பு மற்றும் பாடத்திட்ட முக்கியத்துவம் கொண்ட அடிப்படைக் கோட்பாடாகும்.`,
          `இது சட்டப்பூர்வ அடிப்படைகளின்றி இரண்டாம் நிலை உற்றுநோக்கல்களுக்கு மட்டுமே பொருந்தும்.`,
          `இது வரலாற்று அரசியலமைப்பு திருத்தங்களால் முற்றிலும் நீக்கப்பட்டது.`,
          `இது எந்தவொரு ஒழுங்குமுறை அல்லது இயற்பியல் விதிகளையும் சாராமல் செயல்படுகிறது.`,
          `விடை தெரியவில்லை`,
        ],
        explEn: (t: string, s: string) => `${t} is universally recognized as a foundational principle within ${s}, directly informing syllabus expectations.`,
        explTa: (t: string, s: string) => `${t} என்பது ${s} பாடத்திட்டத்தில் பரவலாக ஏற்றுக்கொள்ளப்பட்ட அடிப்படைக் கொள்கையாகும்.`,
      },
      {
        qEn: (t: string, s: string) => `In the context of ${s}, what is the primary operational objective of ${t}?`,
        qTa: (t: string, s: string) => `${s} அடிப்படையில் ${t} என்பதன் முதன்மையான செயல்பாட்டு நோக்கம் என்ன?`,
        optEn: [
          `To enforce and safeguard substantive rights through direct procedural remedies.`,
          `To serve purely as an optional administrative guidance without legal enforceability.`,
          `To suspend ordinary governance mechanisms during standard legislative sessions.`,
          `To delegate supreme adjudicatory powers solely to local executive councils.`,
          `Answer not known`,
        ],
        optTa: [
          `நேரடி நடைமுறைப் பரிகாரங்கள் மூலம் அடிப்படை உரிமைகளை நிலைநிறுத்திப் பாதுகாத்தல்.`,
          `சட்டப்பூர்வ அமலாக்கமின்றி விருப்பத்தேர்வு வழிகாட்டுதலாக மட்டுமே செயல்படுதல்.`,
          `வழக்கமான சட்டமன்றக் கூட்டத்தொடரின் போது அரசு நிர்வாகத்தை முடக்குதல்.`,
          `உச்சக்கட்ட தீர்ப்பு வழங்கும் அதிகாரத்தை உள்ளூர் நிர்வாகக் குழுக்களுக்கு மாற்றுதல்.`,
          `விடை தெரியவில்லை`,
        ],
        explEn: (t: string, s: string) => `The fundamental objective of ${t} is to provide authentic procedural machinery for guaranteed enforcement.`,
        explTa: (t: string, s: string) => `${t} என்பதன் நோக்கம் உத்தரவாதமளிக்கப்பட்ட உரிமைகளை நிலைநாட்டும் நடைமுறைப் பரிகாரத்தை வழங்குவதாகும்.`,
      },
      {
        qEn: (t: string, s: string) => `Consider the legal and academic provenance of ${t}. Which doctrine directly reinforces its constitutional authority?`,
        qTa: (t: string, s: string) => `${t} கோட்பாட்டின் சட்ட ரீதியான அதிகாரத்தை நேரடியாக உறுதிப்படுத்தும் தத்துவம் எது?`,
        optEn: [
          `The doctrine of Constitutional Supremacy and judicial review of legislative action.`,
          `The doctrine of absolute executive immunity from all judicial inquiry.`,
          `The doctrine of non-justiciable directive principles overriding guaranteed remedies.`,
          `The doctrine of unilateral statutory nullification without judicial pronouncement.`,
          `Answer not known`,
        ],
        optTa: [
          `அரசியலமைப்பு மேலாதிக்கம் மற்றும் சட்டமன்ற நடவடிக்கைகளின் மீதான நீதித்துறை மறுஆய்வு.`,
          `அனைத்து நீதித்துறை விசாரணைகளிலிருந்தும் நிர்வாகத்திற்கு முழுமையான விலக்கு.`,
          `நீதிமன்றங்களால் நிலைநாட்ட முடியாத வழிகாட்டு நெறிமுறைகள் பரிகாரங்களை மீறுதல்.`,
          `நீதிமன்றத் தீர்ப்பின்றி சட்டங்களை ஒருதலைப்பட்சமாக ரத்து செய்யும் முறைமை.`,
          `விடை தெரியவில்லை`,
        ],
        explEn: (t: string, s: string) => `Constitutional supremacy and judicial review provide the bedrock foundation for ${t}.`,
        explTa: (t: string, s: string) => `அரசியலமைப்பு மேலாதிக்கமும் நீதித்துறை மறுஆய்வும் ${t} கோட்பாட்டின் அடிப்படைத் தூண்களாகும்.`,
      },
    ];

    for (let i = 0; i < count; i++) {
      const tmpl = questionTemplates[i % questionTemplates.length];
      fallbackQuestions.push({
        id: `groq-fallback-${Date.now()}-${i + 1}`,
        number: i + 1,
        questionType: 'SINGLE_MCQ',
        marks,
        difficulty,
        questionEn: tmpl.qEn(topic, subject),
        questionTa: tmpl.qTa(topic, subject),
        optionsEn: tmpl.optEn,
        optionsTa: tmpl.optTa,
        correctIndex: 0,
        explanationEn: tmpl.explEn(topic, subject),
        explanationTa: tmpl.explTa(topic, subject),
        concept: topic,
        source: 'AI_GENERATED',
      });
    }

    return {
      quizTitle: `${topic} Practice Set`,
      subject,
      unit,
      topic,
      questions: fallbackQuestions,
      latencyMs: 15,
      modelUsed: 'offline-academic-curriculum',
      source: 'FALLBACK',
    };
  }

  /**
   * 3. AI SUBJECTIVE ANSWER EVALUATOR
   * Evaluates student's written/subjective answer against academic rubrics with model answer structure.
   */
  static async evaluateAnswer(params: {
    questionText: string;
    questionMarks: number;
    modelAnswerGuidelines?: string;
    studentAnswer: string;
    subject?: string;
    topic?: string;
  }): Promise<GroqAnswerEvaluationResult> {
    const {
      questionText,
      questionMarks = 10,
      modelAnswerGuidelines = 'Standard comprehensive civil services / university syllabus evaluation rubric',
      studentAnswer,
      subject = '',
      topic = '',
    } = params;

    const systemPrompt = `You are an AI Academic Evaluator providing formative, constructive feedback for competitive exam practice.
IMPORTANT: You provide AI-assisted evaluation feedback, NOT official examiner grades.
Evaluate the student's answer based on:
1. Concept coverage
2. Missing key points
3. Factual accuracy & misconceptions
4. Structural coherence (Introduction, Core arguments, Examples, Conclusion)
5. Approximate score out of ${questionMarks} marks

Output STRICT JSON:
{
  "scoreAssigned": 7.5,
  "maxScore": ${questionMarks},
  "percentageScore": 75,
  "conceptsCovered": ["Identified definition", "Mentioned relevant landmark cases/formulas"],
  "missingPoints": ["Omitted exception under Article/Clause X", "Did not include real-world data point"],
  "factualIssues": [],
  "structureRating": "GOOD", // "EXCELLENT", "GOOD", or "NEEDS_STRUCTURE"
  "feedbackSummaryEn": "Constructive 2-3 sentence overview of strengths and main areas for improvement.",
  "feedbackSummaryTa": "ஆக்கபூர்வமான தமிழ் சுருக்கம்.",
  "modelAnswerStructure": [
    "Introduction: Formal definition and constitutional/scientific context",
    "Body Paragraph 1: Primary mechanism and operative scope",
    "Body Paragraph 2: Key landmarks and precedents",
    "Conclusion: Forward-looking perspective and synthesis"
  ],
  "improvementSuggestions": [
    "Include specific sub-headings for readability",
    "Cite the specific committee/report or numerical constant"
  ]
}`;

    const userPrompt = `Subject: ${subject}
Topic: ${topic}
Question (${questionMarks} marks): "${questionText}"
Model Guidelines: "${modelAnswerGuidelines}"

Student's Written Answer:
"""
${studentAnswer}
"""`;

    const response = await callGroqChat([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ]);

    if (response) {
      try {
        const parsed = JSON.parse(response.content);
        const score = typeof parsed.scoreAssigned === 'number' ? Math.min(questionMarks, Math.max(0, parsed.scoreAssigned)) : Math.round(questionMarks * 0.7 * 10) / 10;
        return {
          isAiFeedback: true,
          scoreAssigned: score,
          maxScore: questionMarks,
          percentageScore: Math.round((score / questionMarks) * 100),
          conceptsCovered: Array.isArray(parsed.conceptsCovered) ? parsed.conceptsCovered : ['Addressed key theme'],
          missingPoints: Array.isArray(parsed.missingPoints) ? parsed.missingPoints : ['Could elaborate on specific syllabus precedents'],
          factualIssues: Array.isArray(parsed.factualIssues) ? parsed.factualIssues : [],
          structureRating: ['EXCELLENT', 'GOOD', 'NEEDS_STRUCTURE'].includes(parsed.structureRating) ? parsed.structureRating : 'GOOD',
          feedbackSummaryEn: parsed.feedbackSummaryEn || 'Good attempt covering core principles. Incorporate additional data points and structured headings to maximize marks.',
          feedbackSummaryTa: parsed.feedbackSummaryTa || 'நல்ல முயற்சி. கூடுதல் தலைப்புகள் மற்றும் தொடர்புடைய மேற்கோள்களைச் சேர்ப்பது மதிப்பெண்களை உயர்த்தும்.',
          modelAnswerStructure: Array.isArray(parsed.modelAnswerStructure) ? parsed.modelAnswerStructure : [
            '1. Clear introduction with formal terminology',
            '2. Core conceptual analysis with point-wise breakdown',
            '3. Relevant precedents, statistics, or case studies',
            '4. Balanced conclusion'
          ],
          improvementSuggestions: Array.isArray(parsed.improvementSuggestions) ? parsed.improvementSuggestions : [
            'Use bullet points for legibility under timed exam conditions',
            'Highlight keywords and technical terminology'
          ],
          latencyMs: response.latencyMs,
          modelUsed: response.modelUsed,
          source: 'GROQ_AI',
        };
      } catch (e) {
        console.warn('[GroqServer] Failed to parse JSON from evaluateAnswer:', e);
      }
    }

    // Fallback evaluation
    const fallbackScore = Math.round(questionMarks * 0.65 * 10) / 10;
    return {
      isAiFeedback: true,
      scoreAssigned: fallbackScore,
      maxScore: questionMarks,
      percentageScore: 65,
      conceptsCovered: ['Addressed the main question stem', 'Demonstrated understanding of core terms'],
      missingPoints: ['Comparative analysis with related units', 'Specific case law or standard syllabus tables'],
      factualIssues: [],
      structureRating: 'GOOD',
      feedbackSummaryEn: 'Your answer demonstrates good foundational knowledge. To reach top percentile marks, organize into explicit subheadings and cite specific examples.',
      feedbackSummaryTa: 'உங்கள் விடை நல்ல புரிதலைக் காட்டுகிறது. கூடுதல் மதிப்பெண்களுக்கு குறிப்புகளை உட்பிரிவுகளாகப் பிரித்து எழுதவும்.',
      modelAnswerStructure: [
        '1. Introduction: Concise definition & syllabus context',
        '2. Core Dimensions: 3-4 structured analytical points',
        '3. Practical illustrations or statutory provisions',
        '4. Concluding summary with balanced evaluation'
      ],
      improvementSuggestions: [
        'Underline key terms for quick examiner scanning',
        'Directly answer all sub-parts of the prompt'
      ],
      latencyMs: 12,
      modelUsed: 'offline-rubric-evaluator',
      source: 'FALLBACK',
    };
  }

  /**
   * 4. ADAPTIVE PRACTICE GENERATOR
   * Uses student history (strong topics, weak topics, recent mistakes) to generate next practice set.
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
    const {
      subject,
      strongTopics = [],
      weakTopics = ['Thermodynamics Entropy', 'Indian Polity Fundamental Rights'],
      recentMistakes = [],
      language = 'en',
    } = params;

    const primaryWeakness = weakTopics[0] || 'Core Subject Fundamentals';

    const prompt = `Student Learning Profile:
Subject: ${subject}
Demonstrated Strong Areas: ${strongTopics.join(', ') || 'General basics'}
Current Identified Weak Areas: ${weakTopics.join(', ')}
Recent Mistakes / Missed Questions: ${recentMistakes.join('; ') || 'Conceptual mixups in application questions'}

Generate a targeted 3-question adaptive remedial drill that isolates and cures the misconception in "${primaryWeakness}".
Output strict JSON matching the question schema with "diagnosticRationale" explaining why this question targets their specific gap.`;

    const response = await callGroqChat([
      { role: 'system', content: 'You are Aspire1 Adaptive Learning AI. Output strict JSON with { "diagnosticRationale": string, "questions": [...] }' },
      { role: 'user', content: prompt }
    ]);

    if (response) {
      try {
        const parsed = JSON.parse(response.content);
        if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
          return {
            targetedWeakness: primaryWeakness,
            diagnosticRationale: parsed.diagnosticRationale || `Targeted practice for ${primaryWeakness}`,
            questions: parsed.questions.map((q: any, idx: number) => ({
              id: `groq-adaptive-${Date.now()}-${idx + 1}`,
              number: idx + 1,
              questionType: q.questionType || 'SINGLE_MCQ',
              marks: 2,
              difficulty: 'MEDIUM',
              questionEn: q.questionEn,
              questionTa: q.questionTa || q.questionEn,
              optionsEn: q.optionsEn,
              optionsTa: q.optionsTa || q.optionsEn,
              correctIndex: q.correctIndex ?? 0,
              explanationEn: q.explanationEn,
              explanationTa: q.explanationTa || q.explanationEn,
              concept: primaryWeakness,
              source: 'AI_GENERATED',
            })),
            latencyMs: response.latencyMs,
            modelUsed: response.modelUsed,
          };
        }
      } catch (e) {
        console.warn('[GroqServer] Failed to parse JSON from generateAdaptivePractice:', e);
      }
    }

    // Fallback
    return {
      targetedWeakness: primaryWeakness,
      diagnosticRationale: `Targeting observed gap in ${primaryWeakness} based on your recent attempt history.`,
      questions: [
        {
          id: `adaptive-fallback-1`,
          number: 1,
          questionType: 'SINGLE_MCQ',
          marks: 2,
          difficulty: 'MEDIUM',
          questionEn: `In analyzing ${primaryWeakness}, which criterion differentiates a valid implementation from a common mistake?`,
          questionTa: `${primaryWeakness} பகுப்பாய்வில், பொதுவான தவறுகளிலிருந்து சரியானதை வேறுபடுத்துவது எது?`,
          optionsEn: [
            `Rigorous boundary condition verification against fundamental principles`,
            `Ignoring secondary variables without justification`,
            `Assuming all components have equal weight unconditionally`,
            `Skipping intermediate check steps`,
            `Answer not known`
          ],
          optionsTa: [
            `அடிப்படைக் கொள்கைகளுடன் எல்லை நிபந்தனைகளைச் சரிபார்த்தல்`,
            `நியாயமின்றி இரண்டாம் நிலை மாறிகளைப் புறக்கணித்தல்`,
            `அனைத்துக் கூறுகளும் சம எடை கொண்டவை எனக் கருதுதல்`,
            `இடைநிலை சரிபார்ப்பு படிகளைத் தவிர்த்தல்`,
            `விடை தெரியவில்லை`
          ],
          correctIndex: 0,
          explanationEn: `Mastery in ${primaryWeakness} requires strict verification of boundary rules rather than applying rote formulas.`,
          explanationTa: `${primaryWeakness} பகுதியில் தேர்ச்சி பெற எல்லை விதிகளைத் தெளிவாகச் சரிபார்க்க வேண்டும்.`,
          concept: primaryWeakness,
          source: 'AI_GENERATED',
        }
      ],
      latencyMs: 15,
      modelUsed: 'offline-adaptive-engine',
    };
  }

  /**
   * 5. "TEACH ME" INTERACTIVE LESSON GENERATOR
   * 5 structured learning steps: Intro -> Intuition -> Exam Example -> Quick Check -> Mastery Check
   */
  static async generateTeachMeSequence(params: {
    concept: string;
    subject?: string;
    unit?: string;
    topic?: string;
  }): Promise<GroqTeachMeResult> {
    const { concept, subject = 'General Studies', unit = '', topic = '' } = params;

    const systemPrompt = `You are Aspire1's "Teach Me" Interactive Pedagogical Engine.
Create a step-by-step interactive micro-lesson for the concept: "${concept}".
You MUST output strict JSON in this exact structure:
{
  "estimatedMinutes": 4,
  "steps": [
    {
      "stepNumber": 1,
      "stepType": "INTRODUCTION",
      "titleEn": "1. Why This Matters",
      "titleTa": "1. இது ஏன் முக்கியம்?",
      "contentEn": "Compelling introduction explaining why examiners ask this and what it controls.",
      "contentTa": "தேர்வில் இது ஏன் முக்கியம் என்பதை விளக்கும் சுருக்கமான அறிமுகம்.",
      "keyTakeaway": "Single memorable anchor phrase."
    },
    {
      "stepNumber": 2,
      "stepType": "INTUITIVE_EXPLANATION",
      "titleEn": "2. The Big Picture",
      "titleTa": "2. எளிய புரிதல்",
      "contentEn": "Clear, jargon-free explanation with a relatable metaphor.",
      "contentTa": "எளிய உதாரணத்துடன் கூடிய தெளிவான விளக்கம்.",
      "keyTakeaway": "Visual mental model."
    },
    {
      "stepNumber": 3,
      "stepType": "EXAM_EXAMPLE",
      "titleEn": "3. Exam In Action",
      "titleTa": "3. தேர்வில் பயன்பாடு",
      "contentEn": "How this concept appears in official Previous Year Questions, highlighting common distractors.",
      "contentTa": "முந்தைய ஆண்டு வினாக்களில் இது எவ்வாறு கேட்கப்பட்டது என்பதற்கான மாதிரி.",
      "keyTakeaway": "Exam trap to avoid."
    },
    {
      "stepNumber": 4,
      "stepType": "QUICK_CHECK",
      "titleEn": "4. Quick Mastery Check",
      "titleTa": "4. விரைவு சரிபார்ப்பு",
      "contentEn": "Test your grasp in 10 seconds before moving forward.",
      "contentTa": "உங்கள் புரிதலை சோதிக்க ஒரு எளிய வினா.",
      "interactiveQuestion": {
        "questionEn": "Sharp conceptual question testing the core idea.",
        "questionTa": "கருத்தை சோதிக்கும் வினா.",
        "optionsEn": ["Option A (Correct)", "Option B (Trap)", "Option C", "Option D"],
        "optionsTa": ["விருப்பம் A (சரி)", "விருப்பம் B (தவறு)", "விருப்பம் C", "விருப்பம் D"],
        "correctIndex": 0,
        "explanationEn": "Clear explanation of why option A is correct.",
        "explanationTa": "ஏன் விருப்பம் A சரியானது என்பதற்கான விளக்கம்."
      }
    },
    {
      "stepNumber": 5,
      "stepType": "MASTERY_REFLECTION",
      "titleEn": "5. Mastery Sealed",
      "titleTa": "5. தேர்ச்சி உறுதி",
      "contentEn": "Summary formula, revision rule, and congratulatory energy unlock (+12 Aura).",
      "contentTa": "நினைவில் வைக்க வேண்டிய சுருக்க விதி (+12 ஆரா ஆற்றல்).",
      "keyTakeaway": "You now own this concept for the exam."
    }
  ]
}`;

    const userPrompt = `Subject: ${subject}
Unit: ${unit}
Topic: ${topic}
Concept: "${concept}"
Design a high-yield, engaging 5-step learning sequence.`;

    const response = await callGroqChat([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ]);

    if (response) {
      try {
        const parsed = JSON.parse(response.content);
        if (Array.isArray(parsed.steps) && parsed.steps.length === 5) {
          return {
            concept,
            subject,
            unit,
            estimatedMinutes: parsed.estimatedMinutes || 4,
            steps: parsed.steps,
            latencyMs: response.latencyMs,
            modelUsed: response.modelUsed,
            source: 'GROQ_AI',
          };
        }
      } catch (e) {
        console.warn('[GroqServer] Failed to parse JSON from generateTeachMeSequence:', e);
      }
    }

    // High fidelity offline fallback
    return {
      concept,
      subject,
      unit,
      estimatedMinutes: 4,
      steps: [
        {
          stepNumber: 1,
          stepType: 'INTRODUCTION',
          titleEn: '1. Why This Matters',
          titleTa: '1. இது ஏன் முக்கியம்?',
          contentEn: `${concept} is a recurring theme in ${subject}. Examiners consistently test it because it separates surface memorization from genuine conceptual understanding.`,
          contentTa: `${concept} என்பது ${subject} பாடத்தில் அடிக்கடி கேட்கப்படும் முக்கியப் பகுதியாகும். இது வெறும் மனப்பாடத்தைத் தாண்டி ஆழமான புரிதலைச் சோதிக்கிறது.`,
          keyTakeaway: `High-yield syllabus anchor for ${subject}.`,
        },
        {
          stepNumber: 2,
          stepType: 'INTUITIVE_EXPLANATION',
          titleEn: '2. The Big Picture',
          titleTa: '2. எளிய புரிதல்',
          contentEn: `At its core, ${concept} defines how principles govern real-world outcomes. Once you understand the fundamental mechanism, you can answer questions even when the phrasing is tricky.`,
          contentTa: `இதன் அடிப்படை விதியை நீங்கள் புரிந்து கொண்டால், வினாக்கள் எவ்வளவு மாற்றி கேட்கப்பட்டாலும் எளிதாக விடையளிக்கலாம்.`,
          keyTakeaway: `Focus on the underlying mechanism, not just the title.`,
        },
        {
          stepNumber: 3,
          stepType: 'EXAM_EXAMPLE',
          titleEn: '3. Exam In Action',
          titleTa: '3. தேர்வில் பயன்பாடு',
          contentEn: `In past year papers, questions on ${concept} frequently include a classic distractor option that swaps causes and consequences. Always look for the foundational clause or condition.`,
          contentTa: `முந்தைய தேர்வுகளில் காரணம் மற்றும் விளைவுகளை மாற்றி வழங்கி குழப்ப முயற்சிப்பர். சரியான மூல விதியை நினைவில் கொள்ளுங்கள்.`,
          keyTakeaway: `Spot distractor traps before choosing your answer.`,
        },
        {
          stepNumber: 4,
          stepType: 'QUICK_CHECK',
          titleEn: '4. Quick Mastery Check',
          titleTa: '4. விரைவு சரிபார்ப்பு',
          contentEn: 'Confirm your intuition with this quick test.',
          contentTa: 'உங்கள் புரிதலை சோதிக்க இந்த வினாவை எதிர்கொள்ளுங்கள்.',
          interactiveQuestion: {
            questionEn: `Which statement represents the core governing truth of ${concept}?`,
            questionTa: `${concept} குறித்த அடிப்படை உண்மை எது?`,
            optionsEn: [
              `It operates as a primary governing standard within its syllabus scope.`,
              `It can be ignored under normal conditions.`,
              `It applies only when explicitly exempted.`,
              `It contradicts the foundational laws of the subject.`
            ],
            optionsTa: [
              `இது பாடத்திட்டத்தின் முக்கிய நெறிமுறையாகச் செயல்படுகிறது.`,
              `சாதாரண சூழ்நிலைகளில் இதைப் புறக்கணிக்கலாம்.`,
              `விதிவிலக்கு அளிக்கப்படும்போது மட்டுமே இது பொருந்தும்.`,
              `இது பாடத்தின் அடிப்படைக் கொள்கைகளுக்கு முரணானது.`
            ],
            correctIndex: 0,
            explanationEn: `Correct! ${concept} forms the structural backbone of ${subject} problem-solving.`,
            explanationTa: `சரியான விடை! இது கோட்பாட்டின் அடிப்படைக் கட்டமைப்பாகும்.`
          }
        },
        {
          stepNumber: 5,
          stepType: 'MASTERY_REFLECTION',
          titleEn: '5. Mastery Sealed',
          titleTa: '5. தேர்ச்சி உறுதி',
          contentEn: `Outstanding! You have connected the concept, its exam pattern, and verified your intuition. Your learning energy increases by +12 Aura points.`,
          contentTa: `அருமை! நீங்கள் இக்கோட்பாட்டைத் தெளிவாகக் கற்றுவிட்டீர்கள். உங்கள் ஆரா கற்றல் ஆற்றல் +12 புள்ளிகள் உயர்ந்துள்ளது!`,
          keyTakeaway: `Concept mastered. Ready for official PYQ practice.`
        }
      ],
      latencyMs: 10,
      modelUsed: 'offline-teach-me-engine',
      source: 'FALLBACK',
    };
  }

  /**
   * Interactive Question Teaching (Deep Breakdown of Answer & Trap)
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
    const { questionText, correctOption, userChoice, isCorrect = false, subject = 'General Studies', unit = '', topic = 'Exam Concept' } = params;

    const systemPrompt = `You are AspireAI Exam Tutor for Civil Services.
Explain this question to the aspirant.
Provide strict JSON:
{
  "whyCorrectEn": string,
  "whyCorrectTa": string,
  "examinerTrapEn": string,
  "examinerTrapTa": string,
  "mnemonicEn": string,
  "mnemonicTa": string,
  "quickCheck": {
    "questionEn": string,
    "questionTa": string,
    "optionsEn": [string, string, string, string],
    "optionsTa": [string, string, string, string],
    "correctIndex": number (0-3),
    "explanationEn": string,
    "explanationTa": string
  }
}`;

    const userPrompt = `Subject: ${subject}
Unit: ${unit}
Topic: ${topic}
Question: ${questionText}
Official Correct Option: ${correctOption}
Student Choice: ${userChoice || 'None'}
Did Student Get It Right: ${isCorrect ? 'Yes' : 'No'}

Explain why ${correctOption} is correct, analyze the examiner's trap${userChoice && !isCorrect ? ` regarding student's choice ${userChoice}` : ''}, provide a memorable mnemonic, and a 1-question verification check.`;

    const groqRes = await callGroqChat([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ], GROQ_CONFIG.fastModel);

    if (groqRes && groqRes.content) {
      try {
        const parsed = JSON.parse(groqRes.content);
        return {
          questionText,
          concept: topic,
          isCorrect,
          userChoice,
          correctOption,
          whyCorrectEn: parsed.whyCorrectEn || `Option ${correctOption} directly reflects the statutory and conceptual principles governing ${topic}.`,
          whyCorrectTa: parsed.whyCorrectTa || `விடைக்குறிப்பு ${correctOption} என்பது ${topic} தொடர்பான அதிகாரப்பூர்வ விதியாகும்.`,
          examinerTrapEn: parsed.examinerTrapEn || 'The examiner uses subtle wordplay to swap positive and negative conditions.',
          examinerTrapTa: parsed.examinerTrapTa || 'தேர்வாணையம் நேர்மறை மற்றும் எதிர்மறை விதிகளில் மாணவர்களைக் குழப்ப முனைகிறது.',
          mnemonicEn: parsed.mnemonicEn || `Remember: ${topic} stands on constitutional certainty.`,
          mnemonicTa: parsed.mnemonicTa || `நினைவில் கொள்க: ${topic} நேரடி விதிகளின் கீழ் செயல்படுகிறது.`,
          quickCheck: parsed.quickCheck || {
            questionEn: `What is the core takeaway regarding ${topic}?`,
            questionTa: `${topic} குறித்த முக்கிய கருத்து என்ன?`,
            optionsEn: ['Governed by foundational statutory principles', 'Arbitrary and unregulated', 'Repealed without replacement', 'None of the above'],
            optionsTa: ['அடிப்படை விதிகளின்படி நிர்வகிக்கப்படுகிறது', 'கட்டுப்பாடற்றது', 'நீக்கப்பட்டது', 'எதுவுமில்லை'],
            correctIndex: 0,
            explanationEn: 'It is grounded in fundamental curriculum principles.',
            explanationTa: 'இது பாடத்திட்டத்தின் முக்கிய நெறிமுறையாகும்.',
          },
          latencyMs: groqRes.latencyMs,
          modelUsed: groqRes.modelUsed,
          source: 'GROQ_AI',
        };
      } catch (err) {
        console.warn('[GroqServer] Error parsing teachQuestion JSON:', err);
      }
    }

    return {
      questionText,
      concept: topic,
      isCorrect,
      userChoice,
      correctOption,
      whyCorrectEn: `Option ${correctOption} aligns with the established commission answer key and verified syllabus provisions for ${topic}.`,
      whyCorrectTa: `விடைக்குறிப்பு ${correctOption} என்பது ${topic} தொடர்பான தேர்வாணையத்தின் அதிகாரப்பூர்வ விடையாகும்.`,
      examinerTrapEn: 'The distractor options use absolute terms like "never" or "always" to mislead candidates.',
      examinerTrapTa: 'தவறான விடைகளில் பொதுவாக தீவிரமான நிபந்தனைகள் சேர்க்கப்பட்டு குழப்பப்படும்.',
      mnemonicEn: `Formula Hook: Link ${topic} with its primary governing article.`,
      mnemonicTa: `நினைவுச் சுருக்கம்: ${topic} பாடத்தை அதன் முக்கிய சரத்துடன் இணைத்து நினைவில் கொள்க.`,
      quickCheck: {
        questionEn: `Which standard applies to ${topic}?`,
        questionTa: `${topic} பாடத்திற்குப் பொருந்தும் விதி எது?`,
        optionsEn: ['Established syllabus standard', 'Ad-hoc temporary exemption', 'Unenforceable circular', 'Invalid guideline'],
        optionsTa: ['அங்கீகரிக்கப்பட்ட பாடத்திட்ட விதி', 'தற்காலிக விலக்கு', 'செயல்படுத்த முடியாத சுற்றறிக்கை', 'செல்லாத வழிகாட்டுதல்'],
        correctIndex: 0,
        explanationEn: 'Correct! It is an established academic syllabus standard.',
        explanationTa: 'சரியான விடை! இது பாடத்திட்டத்தின் அடிப்படை விதியாகும்.',
      },
      latencyMs: 12,
      modelUsed: 'offline-academic-tutor',
      source: 'FALLBACK',
    };
  }

  /**
   * Fast 30-Second Bedtime Micro-Revision Cards
   */
  static async generateRevision(params: {
    topic: string;
    unit?: string;
    subject?: string;
    language?: 'en' | 'ta' | 'both';
  }): Promise<RevisionCardsResult> {
    const { topic, unit = '', subject = 'General Studies' } = params;

    const systemPrompt = `You are AspireAI Revision Engine. Generate 3 compressed revision cards for active recall. Output strict JSON:
{
  "cards": [
    { "frontEn": string, "frontTa": string, "backEn": string, "backTa": string, "category": "KEY_ARTICLE_OR_FORMULA" },
    { "frontEn": string, "frontTa": string, "backEn": string, "backTa": string, "category": "HIGH_YIELD_FACT" },
    { "frontEn": string, "frontTa": string, "backEn": string, "backTa": string, "category": "EXAMINER_TRAP" }
  ]
}`;

    const userPrompt = `Subject: ${subject}, Unit: ${unit}, Topic: ${topic}. Generate 3 crisp revision cards.`;

    const groqRes = await callGroqChat([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ], GROQ_CONFIG.fastModel);

    if (groqRes && groqRes.content) {
      try {
        const parsed = JSON.parse(groqRes.content);
        if (Array.isArray(parsed.cards) && parsed.cards.length >= 3) {
          return {
            topic,
            unit,
            subject,
            cards: parsed.cards.slice(0, 3),
            latencyMs: groqRes.latencyMs,
            modelUsed: groqRes.modelUsed,
            source: 'GROQ_AI',
          };
        }
      } catch (err) {
        console.warn('[GroqServer] Error parsing revision JSON:', err);
      }
    }

    return {
      topic,
      unit,
      subject,
      cards: [
        {
          frontEn: `Key Foundation: What is the primary anchor of ${topic}?`,
          frontTa: `${topic} பாடத்தின் முக்கிய அடிப்படை என்ன?`,
          backEn: `It is the foundational statutory principle frequently examined under ${subject}.`,
          backTa: `இது ${subject} பாடத்தில் அடிக்கடி கேட்கப்படும் அடிப்படை விதியாகும்.`,
          category: 'KEY_ARTICLE_OR_FORMULA',
        },
        {
          frontEn: `High-Yield Fact: What distinction is crucial for ${topic}?`,
          frontTa: `${topic} பாடத்தில் கவனிக்க வேண்டிய முக்கிய வேறுபாடு என்ன?`,
          backEn: `Pay careful attention to the scope, constitutional authority, and exceptions.`,
          backTa: `இதன் அதிகார வரம்பு மற்றும் விதிவிலக்குகளைத் தெளிவாகக் கவனிக்கவும்.`,
          category: 'HIGH_YIELD_FACT',
        },
        {
          frontEn: `Examiner Trap: Where do aspirants lose marks on ${topic}?`,
          frontTa: `${topic} வினாக்களில் தேர்வர்கள் செய்யும் பொதுவான தவறு என்ன?`,
          backEn: `Candidates confuse similar constitutional provisions or swap chronological dates.`,
          backTa: `ஒரே மாதிரியான விதிகளையோ அல்லது ஆண்டுகளையோ மாற்றி விடையளித்தல்.`,
          category: 'EXAMINER_TRAP',
        },
      ],
      latencyMs: 10,
      modelUsed: 'offline-revision-engine',
      source: 'FALLBACK',
    };
  }
}
