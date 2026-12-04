import { AUTHENTIC_PYQ_REPOSITORY } from '../../src/data/pyqSyllabusData';
import { KnowledgeGraphService } from '../../src/services/knowledgeGraphService';
import { GroqServerService } from './groqServerService';
import { GeminiServerService } from '../geminiServerService';

export interface CustomLlmStatus {
  engineName: string;
  model: string;
  mode: 'LOCAL_OLLAMA' | 'CLOUD_HYBRID_RAG';
  endpoint: string;
  localOnline: boolean;
  ragCorpusIndexed: number;
}

export interface CustomLlmResponse {
  answerEn: string;
  answerTa: string;
  ragCitations: string[];
  engineUsed: 'ASPIRE_LOCAL_LLM' | 'ASPIRE_HYBRID_GROQ' | 'ASPIRE_HYBRID_GEMINI' | 'ASPIRE_LOCAL_CORPUS';
  modelUsed: string;
  latencyMs: number;
}

const ASPIRE_SYSTEM_PROMPT = `You are Aspire-TNPSC, a domain-specialized TNPSC (Group I, II, IIA, IV) AI Tutor.
Always ground answers in Samacheer Kalvi (Std 6–12), Indian Constitution, Unit 8/9 Tamil Nadu heritage & administration, and official TNPSC PYQs.
Return crisp, accurate JSON with keys: { "answerEn": "...", "answerTa": "...", "keyTakeaway": "..." }.`;

export class AspireCustomLlmService {
  private static readonly DEFAULT_OLLAMA_URL = process.env.ASPIRE_CUSTOM_LLM_URL || 'http://127.0.0.1:11434';
  private static readonly CUSTOM_MODEL_NAME = process.env.ASPIRE_CUSTOM_LLM_MODEL || 'aspire-tnpsc';

  /**
   * Checks if a local custom LLM (Ollama / vLLM / LM Studio) is running
   */
  static async checkLocalLlmOnline(): Promise<boolean> {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 900);
      const res = await fetch(`${this.DEFAULT_OLLAMA_URL}/api/tags`, {
        method: 'GET',
        signal: controller.signal,
      });
      clearTimeout(timeout);
      return res.ok;
    } catch {
      return false;
    }
  }

  static async getStatus(): Promise<CustomLlmStatus> {
    const localOnline = await this.checkLocalLlmOnline();
    return {
      engineName: 'Aspire-TNPSC Custom AI',
      model: this.CUSTOM_MODEL_NAME,
      mode: localOnline ? 'LOCAL_OLLAMA' : 'CLOUD_HYBRID_RAG',
      endpoint: this.DEFAULT_OLLAMA_URL,
      localOnline,
      ragCorpusIndexed: AUTHENTIC_PYQ_REPOSITORY.length,
    };
  }

  /**
   * Retrieves grounded Samacheer + Official PYQ context for Retrieval-Augmented Generation (RAG)
   */
  static retrieveTnpscRagContext(query: string): { contextText: string; citations: string[] } {
    const terms = query
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length > 2);

    const matchedPyqs = AUTHENTIC_PYQ_REPOSITORY.filter((q) => {
      const hay = `${q.questionEn} ${q.topicId || ''} ${q.unit || ''} ${q.explanationEn || ''}`.toLowerCase();
      return terms.some((term) => hay.includes(term));
    }).slice(0, 3);

    const citations: string[] = [];
    const snippets: string[] = [];

    for (const q of matchedPyqs) {
      const cite = `${q.examFamily || 'TNPSC'} ${q.year || ''} (${q.unit || 'Syllabus'})`.trim();
      citations.push(cite);
      snippets.push(`- [${cite}] Q: ${q.questionEn} | Key: ${q.explanationEn || ''}`);
    }

    try {
      const prereqs = KnowledgeGraphService.getPrerequisiteChain('fundamental-rights');
      if (prereqs && prereqs.length > 0 && terms.some((t) => 'article fundamental rights constitution'.includes(t))) {
        citations.push('Samacheer Kalvi Std 10 & 12 Polity');
        snippets.push(`- [Knowledge Graph] Core sequence: ${prereqs.slice(0, 3).map((p: any) => p.titleEn || p.id).join(' -> ')}`);
      }
    } catch {
      // ignore optional graph lookup
    }

    return {
      contextText: snippets.length > 0 ? snippets.join('\n') : 'Ground strictly on Samacheer Kalvi (Std 6-12) and TNPSC syllabus.',
      citations: citations.length > 0 ? citations : ['TNSCERT Samacheer Kalvi (Std 6–12)', 'Official TNPSC PYQ Bank'],
    };
  }

  /**
   * Runs inference through Local Custom LLM (if online) -> Cloud Hybrid RAG (Groq/Gemini) -> Grounded Corpus
   */
  static async ask(params: {
    prompt: string;
    subject?: string;
    language?: 'en' | 'ta' | 'both';
  }): Promise<CustomLlmResponse> {
    const started = Date.now();
    const { contextText, citations } = this.retrieveTnpscRagContext(`${params.subject || ''} ${params.prompt}`);

    const fullUserPrompt = `Subject: ${params.subject || 'TNPSC General Studies'}
Grounded Curriculum Context (RAG):
${contextText}

Aspirant Question / Request:
${params.prompt}

Respond strictly as valid JSON: { "answerEn": "...", "answerTa": "..." }`;

    // 1. Try Local Custom LLM (Ollama / aspire-tnpsc)
    const localOnline = await this.checkLocalLlmOnline();
    if (localOnline) {
      try {
        const res = await fetch(`${this.DEFAULT_OLLAMA_URL}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: this.CUSTOM_MODEL_NAME,
            stream: false,
            format: 'json',
            messages: [
              { role: 'system', content: ASPIRE_SYSTEM_PROMPT },
              { role: 'user', content: fullUserPrompt },
            ],
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const content = data?.message?.content || '';
          const parsed = JSON.parse(content);
          return {
            answerEn: parsed.answerEn || content,
            answerTa: parsed.answerTa || parsed.answerEn || content,
            ragCitations: citations,
            engineUsed: 'ASPIRE_LOCAL_LLM',
            modelUsed: this.CUSTOM_MODEL_NAME,
            latencyMs: Date.now() - started,
          };
        }
      } catch (err) {
        console.warn('[AspireCustomLlm] Local Ollama fallback to Hybrid RAG:', err);
      }
    }

    // 2. Hybrid Cloud RAG via Groq Fast Study AI
    try {
      const groqRes = await GroqServerService.explainConcept({
        concept: params.prompt,
        subject: params.subject,
        language: params.language || 'both',
      });
      if (groqRes && groqRes.source === 'GROQ_AI') {
        return {
          answerEn: groqRes.quickExplanationEn,
          answerTa: groqRes.quickExplanationTa,
          ragCitations: citations,
          engineUsed: 'ASPIRE_HYBRID_GROQ',
          modelUsed: `aspire-tnpsc (${groqRes.modelUsed})`,
          latencyMs: Date.now() - started,
        };
      }
    } catch {
      // continue to Gemini
    }

    // 3. Hybrid Cloud RAG via Gemini
    try {
      const gem = await GeminiServerService.callJson<{ answerEn?: string; answerTa?: string }>(
        `${ASPIRE_SYSTEM_PROMPT}\n\n${fullUserPrompt}`,
        'ASPIRE_CUSTOM_LLM_HYBRID'
      );
      if (gem?.answerEn) {
        return {
          answerEn: gem.answerEn,
          answerTa: gem.answerTa || gem.answerEn,
          ragCitations: citations,
          engineUsed: 'ASPIRE_HYBRID_GEMINI',
          modelUsed: 'aspire-tnpsc (gemini-hybrid)',
          latencyMs: Date.now() - started,
        };
      }
    } catch {
      // continue to grounded local corpus
    }

    // 4. Deterministic Grounded Corpus Fallback
    return {
      answerEn: `Grounded TNPSC Insight for "${params.prompt}": Focus on exact Samacheer Kalvi definitions and past exam phrasing. Citations: ${citations.join(', ')}.`,
      answerTa: `"${params.prompt}" தொடர்பான சமச்சீர் கல்வி பாடநூல் வரையறைகள் மற்றும் முந்தைய TNPSC வினாக்களின் அடிப்படையில் பயிற்சி செய்யுங்கள்.`,
      ragCitations: citations,
      engineUsed: 'ASPIRE_LOCAL_CORPUS',
      modelUsed: 'aspire-tnpsc-rag-local',
      latencyMs: Date.now() - started,
    };
  }
}
