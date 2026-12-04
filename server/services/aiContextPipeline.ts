import { KnowledgeGraphService } from '../../src/services/knowledgeGraphService';

export interface GroundedPrompt {
  systemInstruction: string;
  userPrompt: string;
  citationNotes: string[];
}

export class AIContextPipeline {
  /**
   * Resolves grounding bundle from the Canonical Knowledge Graph
   */
  static getGroundingBundle(topicOrConceptId: string) {
    return KnowledgeGraphService.buildGroundedContextBundle(topicOrConceptId);
  }

  /**
   * Builds a tightly grounded prompt for Gemini 2.5 Flash
   */
  static buildPromptForLesson(
    topicOrConceptId: string,
    language: 'en' | 'ta',
    depth: string = 'detailed'
  ): GroundedPrompt {
    const isTamil = language === 'ta';
    const bundle = this.getGroundingBundle(topicOrConceptId);

    const citations = bundle
      ? bundle.textbookCitations.map(
          c => `${c.textbookName} Grade ${c.grade}, Ch ${c.chapterNumber} "${c.chapterTitleEn}" (${c.pageRange || ''})`
        )
      : ['Tamil Nadu State Board Samacheer Kalvi Standard Textbooks'];

    const pyqRefs = bundle?.authenticPYQs.length
      ? bundle.authenticPYQs.map(p => `${p.provenance.examName} (${p.provenance.year}) Q.${p.provenance.questionNumber}`)
      : ['TNPSC Group II / Group I Previous Year Examinations'];

    const traps = bundle?.examinerTraps.map(t => isTamil ? t.trapTa : t.trapEn).join(' | ') || '';

    const systemInstruction = `
You are the Chief Academic Officer and Master Pedagogy Engine of Aspire1, an elite Indian Government Examination platform (TNPSC & UPSC).
All your teaching MUST strictly ground itself in:
1. Tamil Nadu State Board (Samacheer Kalvi) textbooks.
2. Official TNPSC answer key precedents and standard statutory provisions.
3. Zero question fabrication: never claim a question is an official PYQ unless it matches verified citations.
4. If teaching in Tamil, use standard official academic terminology (e.g. ஆட்கொணர்வு பேராணை for Habeas Corpus; அரசு வழிகாட்டு நெறிமுறைகள் for DPSP).
`.trim();

    const userPrompt = `
Generate a structured pedagogy lesson.
Target Topic / Concept: "${bundle?.concept.titleEn || topicOrConceptId}" (${bundle?.concept.titleTa || ''})
Unit: ${bundle?.unitTitleEn || 'Indian Polity'} (${bundle?.unitTitleTa || ''})
Official Samacheer Kalvi Textbook Citations: ${citations.join('; ')}
Key Articles / Statutory Text: ${bundle?.canonicalArticlesOrFormulas.join(', ') || 'Standard provisions'}
Authentic Tested PYQ Provenance: ${pyqRefs.join('; ')}
Key Examiner Trap to Address: ${traps}
Target Language: ${isTamil ? 'Tamil (தமிழ்)' : 'English'}.
Depth: ${depth}.

Return strictly valid JSON matching this exact schema:
{
  "title": string,
  "objective": string,
  "quickContext": string,
  "explanation": string,
  "importantFacts": string[],
  "commonConfusions": string,
  "memoryHook": string,
  "examConnection": string,
  "samacheerCitation": string,
  "checkQuestion": {
    "question": string,
    "options": string[],
    "correctIndex": number,
    "explanation": string
  }
}
`.trim();

    return {
      systemInstruction,
      userPrompt,
      citationNotes: citations,
    };
  }

  /**
   * Builds grounded prompt for Answer Explanations
   */
  static buildPromptForAnswerExplanation(
    questionId: string,
    selectedAnswer: string,
    language: 'en' | 'ta'
  ): GroundedPrompt {
    const isTamil = language === 'ta';

    const systemInstruction = `
You are an expert TNPSC diagnostic tutor.
Provide a calm, non-punitive, 3-tier explanation for the question choice.
Tier 1: Factual explanation of the correct answer.
Tier 2: Key statutory/constitutional concept cited from Samacheer Kalvi.
Tier 3: The examiner trap: why candidates frequently pick the distractor option.
`.trim();

    const userPrompt = `
Analyze the candidate's answer for question "${questionId}".
Candidate chose: "${selectedAnswer}".
Target Language: ${isTamil ? 'Tamil (தமிழ்)' : 'English'}.

Return strictly valid JSON:
{
  "explanation": string,
  "keyConcept": string,
  "examinerTrap": string,
  "recommendedAction": string
}
`.trim();

    return {
      systemInstruction,
      userPrompt,
      citationNotes: ['Tamil Nadu State Board Samacheer Kalvi Textbooks'],
    };
  }
}
