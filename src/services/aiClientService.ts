import { apiUrl } from './apiBase';
import { auraDB, STORES } from './database';
import { AICacheEntry } from '../types';

const CONTENT_VERSION = '2026.1';

export class AIClientService {
  /**
   * Helper: Check cache before making an AI request
   */
  private static async getFromCache<T>(cacheKey: string): Promise<T | null> {
    try {
      const entry = await auraDB.get<AICacheEntry>(STORES.AI_CACHE, cacheKey);
      if (entry && entry.contentVersion === CONTENT_VERSION) {
        return entry.response as T;
      }
    } catch (e) {
      console.warn('[AIClient] Cache read error:', e);
    }
    return null;
  }

  /**
   * Helper: Save response into persistent AI cache
   */
  private static async saveToCache(cacheKey: string, topicId: string, language: any, response: any): Promise<void> {
    try {
      const entry: AICacheEntry = {
        cacheKey,
        contentVersion: CONTENT_VERSION,
        topicId,
        language,
        model: 'gemini-2.5-flash',
        response,
        timestamp: Date.now(),
      };
      await auraDB.set(STORES.AI_CACHE, entry);
    } catch (e) {
      console.warn('[AIClient] Cache write error:', e);
    }
  }

  /**
   * 1. Generate Structured Lesson with Caching
   */
  static async generateLesson(topicId: string, language: 'en' | 'ta' = 'ta', depth: string = 'detailed'): Promise<any> {
    const cacheKey = `lesson_${topicId}_${language}_${depth}_${CONTENT_VERSION}`;
    const cached = await this.getFromCache<any>(cacheKey);
    if (cached) {
      return { ...cached, _fromCache: true };
    }

    try {
      const res = await fetch(apiUrl('/api/ai/generate-lesson'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId, language, depth }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      await this.saveToCache(cacheKey, topicId, language, data);
      return data;
    } catch (err) {
      console.warn('[AIClient] Lesson API failed, using cached fallback:', err);
      // Fallback
      return {
        title: language === 'ta' ? 'அடிப்படை உரிமைகள் (சரத்து 12–35)' : 'Fundamental Rights (Articles 12–35)',
        objective: language === 'ta' ? 'சரத்து 32 பேராணை அதிகார வரம்பைப் புரிந்துகொள்ளுதல்.' : 'Master Article 32 writ jurisdictions.',
        quickContext: language === 'ta' ? 'பகுதி III — இந்தியாவின் மகாசாசனம்.' : 'Part III of the Constitution — Magna Carta of India.',
        explanation: language === 'ta'
          ? 'உச்ச நீதிமன்றம் சரத்து 32 இன் கீழும், உயர் நீதிமன்றம் சரத்து 226 இன் கீழும் பேராணை பிறப்பிக்கலாம்.'
          : 'The Supreme Court under Article 32 and High Courts under Article 226 issue prerogative writs.',
        importantFacts: [
          language === 'ta' ? 'ஆட்கொணர்வு பேராணை அரசு மற்றும் தனிநபர்களுக்கு எதிராகவும் பொருந்தும்.' : 'Habeas Corpus lies against both private and public actors.'
        ],
        commonConfusions: language === 'ta' ? 'சரத்து 32 ஐ விட 226 இன் எல்லை பரந்தது.' : 'Article 226 has wider scope than Article 32.',
        memoryHook: 'H-M-P-C-Q',
        examConnection: 'Repeatedly tested in TNPSC Group II.',
        sourceType: 'AI_EXPLANATION',
        contentVersion: CONTENT_VERSION,
        _fallback: true
      };
    }
  }

  /**
   * 2. Explain Answer with Caching
   */
  static async explainAnswer(questionId: string, selectedAnswer: number, language: 'en' | 'ta' = 'ta'): Promise<any> {
    const cacheKey = `expl_${questionId}_${selectedAnswer}_${language}`;
    const cached = await this.getFromCache<any>(cacheKey);
    if (cached) return cached;

    try {
      const res = await fetch(apiUrl('/api/ai/explain-answer'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId, selectedAnswer, language }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      await this.saveToCache(cacheKey, questionId, language, data);
      return data;
    } catch (err) {
      return {
        explanation: language === 'ta'
          ? 'உயர் நீதிமன்றங்களின் பேராணை அதிகாரம் சரத்து 226 இன் கீழ் உச்ச நீதிமன்றத்தை விட பரந்தது.'
          : 'High Courts enjoy wider writ jurisdiction under Article 226 than Supreme Court under Article 32.',
        keyConcept: 'Articles 32 vs 226',
        commonTrap: 'Assuming Supreme Court has wider writ powers.',
        sourceType: 'AI_EXPLANATION',
      };
    }
  }

  /**
   * 3. Generate Quick Check with Caching
   */
  static async generateQuickCheck(topicId: string, language: 'en' | 'ta' = 'ta'): Promise<any> {
    const cacheKey = `check_${topicId}_${language}`;
    const cached = await this.getFromCache<any>(cacheKey);
    if (cached) return cached;

    try {
      const res = await fetch(apiUrl('/api/ai/generate-quick-check'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId, language }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      await this.saveToCache(cacheKey, topicId, language, data);
      return data;
    } catch {
      return {
        topicId,
        question: language === 'ta' ? 'சரத்து 32 எப்போது நிறுத்தி வைக்கப்படலாம்?' : 'When can Article 32 be suspended?',
        options: ['Article 359', 'Article 356', 'Article 360', 'Never'],
        correctIndex: 0,
        explanation: 'Suspended only by Presidential Order during National Emergency under Article 359.',
        sourceType: 'AI_PRACTICE'
      };
    }
  }

  /**
   * 4. Generate AI Practice Questions (Always strictly tagged AI_PRACTICE)
   */
  static async generatePracticeQuestions(topicId: string, count: number = 3, language: 'en' | 'ta' = 'ta'): Promise<any[]> {
    try {
      const res = await fetch(apiUrl('/api/ai/generate-practice'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId, count, language }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      return data.questions || [];
    } catch {
      return [];
    }
  }

  /**
   * 5. Analyze Mistake
   */
  static async analyzeMistake(mistake: any, language: 'en' | 'ta' = 'ta'): Promise<any> {
    try {
      const res = await fetch(apiUrl('/api/ai/analyze-mistake'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mistake, language }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      return await res.json();
    } catch {
      return {
        mistakeType: mistake.mistakeType || 'CONCEPT_GAP',
        diagnostic: 'Slight statutory confusion identified between Supreme Court and High Court jurisdictions.',
        actionItem: 'Review the comparison chart in Learn Path.',
        sourceType: 'AI_EXPLANATION'
      };
    }
  }

  /**
   * 6. Generate Memory Hook
   */
  static async generateMemoryHook(concept: string, language: 'en' | 'ta' = 'ta'): Promise<any> {
    try {
      const res = await fetch(apiUrl('/api/ai/memory-hook'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concept, language }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      return await res.json();
    } catch {
      return {
        concept,
        mnemonic: 'H-M-P-C-Q',
        explanation: 'Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto order.',
        sourceType: 'AI_EXPLANATION'
      };
    }
  }

  /**
   * 7. Generate Daily Plan AI Explanation
   */
  static async generateDailyPlanExplanation(tasks: any[], language: 'en' | 'ta' = 'ta'): Promise<any> {
    try {
      const res = await fetch(apiUrl('/api/ai/daily-plan-explanation'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tasks, language }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      return await res.json();
    } catch {
      return {
        summary: language === 'ta'
          ? 'இன்றைய திட்டம் உங்கள் அகாடமி பாடத்திட்டம் மற்றும் முந்தைய வினாக்களின் அடிப்படையில் வடிவமைக்கப்பட்டுள்ளது.'
          : "Today's plan is prioritized according to your academy portion and PYQ frequency.",
        keyFocus: 'Articles 14–32',
        sourceType: 'AI_EXPLANATION'
      };
    }
  }
}
