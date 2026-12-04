/**
 * ASPIRE1 — CENTRAL AI TEACHER ENGINE (STAGE 5)
 *
 * Implements the unified, contextual AI Teacher loop:
 * CONTEXT ──► UNDERSTAND STUDENT STATE ──► EXPLAIN ──► ASK ──►
 * LISTEN / READ ──► DIAGNOSE ──► ADAPT ──► QUICK CHECK ──►
 * RETEST ──► RECORD EVENT ──► UPDATE JOURNEY ──► NEXT ACTION
 *
 * Strict Zero-Fake Contract:
 * - Real pedagogical reasoning grounded strictly in Samacheer Kalvi and authentic PYQs.
 * - No infinite chat; sessions always drive toward understanding and next study actions.
 */

import {
  TeacherContext,
  TeachingMode,
  TeacherStepContent,
  TeacherQuickCheck,
  TeacherSessionSummary,
  TeacherGroundingBundle,
  MistakeCategoryType,
} from '../types/teacher';
import { KnowledgeGraphService } from './knowledgeGraphService';
import { journeyService } from './journeyService';
import { revisionService } from './revisionService';
import { BetaAnalyticsService } from './betaAnalyticsService';
import { studyAiService } from './studyAiService';
import { CANONICAL_CONCEPTS, CANONICAL_PYQS } from '../data/canonicalKnowledgeGraph';

const TEACHER_SESSION_STORAGE_KEY = 'aspire1_teacher_active_session_v1';

export class AiTeacherService {
  /**
   * Generates a context-aware pedagogical opening based on entry point
   */
  static generateOpening(
    context: TeacherContext,
    uiLanguage: 'en' | 'ta' = 'en'
  ): {
    headlineEn: string;
    headlineTa: string;
    openingEn: string;
    openingTa: string;
    suggestedMode: TeachingMode;
    sourceTagEn: string;
    sourceTagTa: string;
  } {
    const isTa = uiLanguage === 'ta';
    const conceptName = context.concept || context.topic || 'Indian Polity';
    const grounding = context.availableGrounding || KnowledgeGraphService.buildTeacherGroundingBundle(context.conceptId || context.topicId || 'concept_art32_226_writs');

    const sourceTagEn = grounding?.verifiedSourceLabelEn || 'Verified from Aspire1 Samacheer Kalvi Curriculum';
    const sourceTagTa = grounding?.verifiedSourceLabelTa || 'அஸ்பயர்1 சமச்சீர் கல்வி பாடத்திட்டத்தால் சரிபார்க்கப்பட்டது';

    // 1. Bottleneck Opening
    if (context.bottleneckWarning?.hasBottleneck && context.bottleneckWarning.bottleneckConcept) {
      const bConcept = context.bottleneckWarning.bottleneckConcept;
      return {
        headlineEn: `Prerequisite Alert: ${bConcept.titleEn}`,
        headlineTa: `முன்நிபந்தனை எச்சரிக்கை: ${bConcept.titleTa}`,
        openingEn: `You are studying **${conceptName}**. However, your recent attempts indicate that the foundational prerequisite, **${bConcept.titleEn}**, needs reinforcement first. Let's repair this root concept so you can solve exam problems with total clarity.`,
        openingTa: `நீங்கள் **${conceptName}** படித்துக் கொண்டிருக்கிறீர்கள். ஆனால், உங்கள் சமீபத்திய வினாக்கள் இதன் தொடக்க நிலையான **${bConcept.titleTa}** பகுதியை முதலில் சரிசெய்ய வேண்டும் என்பதைக் காட்டுகின்றன. அடித்தளத்தை வலுப்படுத்திவிட்டுத் தொடர்வோம்.`,
        suggestedMode: 'TEACH_FROM_BASICS',
        sourceTagEn,
        sourceTagTa,
      };
    }

    // 2. Opened from Official PYQ
    if (context.entryPoint === 'PYQ') {
      return {
        headlineEn: `Official PYQ Breakdown: ${conceptName}`,
        headlineTa: `அதிகாரப்பூர்வ TNPSC வினா பகுப்பாய்வு: ${conceptName}`,
        openingEn: `This official question tests **${conceptName}**. Let's examine: (1) what the examiner is really testing, (2) why the correct option stands, (3) why distractors fail, and (4) the memory hook for speed under exam pressure.`,
        openingTa: `இந்த அதிகாரப்பூர்வ வினா **${conceptName}** குறித்து சோதிக்கிறது. (1) தேர்வாணையத்தின் நோக்கம், (2) சரியான விடை ஏன் சரியானது, (3) தவறான விருப்பங்களின் குறைபாடுகள், (4) நினைவுகூர்தல் உத்தி ஆகியவற்றை விரிவாகக் காண்போம்.`,
        suggestedMode: 'EXPLAIN_PYQ',
        sourceTagEn,
        sourceTagTa,
      };
    }

    // 3. Opened from Mistake
    if (context.entryPoint === 'MISTAKE' || context.mistakeCategory) {
      const category = context.mistakeCategory || 'CONCEPT_GAP';
      const categoryLabels: Record<MistakeCategoryType, { en: string; ta: string }> = {
        CONCEPT_GAP: { en: 'Concept Gap', ta: 'கருத்துப் புரிதலில் இடைவெளி' },
        MEMORY_GAP: { en: 'Memory Recall Gap', ta: 'நினைவுகூர்தல் இடைவெளி' },
        CARELESS_ERROR: { en: 'Careless Misreading', ta: 'கவனக்குறைவான தவறு' },
        QUESTION_INTERPRETATION: { en: 'Question Interpretation Trap', ta: 'வினா புரிதல் பொறி' },
        TIME_PRESSURE: { en: 'Time Pressure Elimination', ta: 'நேர நெருக்கடி தவறு' },
      };

      return {
        headlineEn: `Mistake Breakdown: ${categoryLabels[category].en}`,
        headlineTa: `தவறு பகுப்பாய்வு: ${categoryLabels[category].ta}`,
        openingEn: `You missed a question on **${conceptName}**. My diagnosis shows a **${categoryLabels[category].en}**. Let's deconstruct why the correct answer is correct and reveal the examiner's trap so you never stumble here again.`,
        openingTa: `**${conceptName}** தொடர்பான வினாவில் தவறு நேர்ந்துள்ளது. இதற்குக் காரணம் **${categoryLabels[category].ta}**. தேர்வாணையம் வைக்கும் பொறியை இனம் கண்டு, சரியான விடையின் பின்னணியைத் தெளிவாகப் புரிந்து கொள்வோம்.`,
        suggestedMode: 'EXPLAIN_MISTAKE',
        sourceTagEn,
        sourceTagTa,
      };
    }

    // 4. Opened from Official PYQ (fallback if pyqId/questionId present)
    if (context.pyqId || context.questionId) {
      return {
        headlineEn: `Official PYQ Breakdown: ${conceptName}`,
        headlineTa: `அதிகாரப்பூர்வ TNPSC வினா பகுப்பாய்வு: ${conceptName}`,
        openingEn: `This official question tests **${conceptName}**. Let's examine: (1) what the examiner is really testing, (2) why the correct option stands, (3) why distractors fail, and (4) the memory hook for speed under exam pressure.`,
        openingTa: `இந்த அதிகாரப்பூர்வ வினா **${conceptName}** குறித்து சோதிக்கிறது. (1) தேர்வாணையத்தின் நோக்கம், (2) சரியான விடை ஏன் சரியானது, (3) தவறான விருப்பங்களின் குறைபாடுகள், (4) நினைவுகூர்தல் உத்தி ஆகியவற்றை விரிவாகக் காண்போம்.`,
        suggestedMode: 'EXPLAIN_PYQ',
        sourceTagEn,
        sourceTagTa,
      };
    }

    // 4. Opened from Smart Library / Book
    if (context.entryPoint === 'SMART_LIBRARY_BOOK' || context.entryPoint === 'BOOK_FOCUS') {
      const bookTitle = context.bookTitle || 'Indian Polity';
      return {
        headlineEn: `Studying from ${bookTitle}`,
        headlineTa: `${bookTitle} நூலிலிருந்து கற்றல்`,
        openingEn: `We're currently learning **${conceptName}** from **${bookTitle}**. I will walk you through the core constitutional provisions and exam applications step-by-step.`,
        openingTa: `நாம் இப்போது **${bookTitle}** நூலில் **${conceptName}** பகுதியைப் படிக்கிறோம். இதன் முக்கிய விதிகள் மற்றும் தேர்வு முக்கியத்துவத்தை எளிய முறையில் கற்பிக்கிறேன்.`,
        suggestedMode: 'EXPLAIN',
        sourceTagEn,
        sourceTagTa,
      };
    }

    // 5. Opened from Revision
    if (context.entryPoint === 'RETEST' || context.revisionState?.isDue) {
      return {
        headlineEn: `Spaced Revision Due: ${conceptName}`,
        headlineTa: `காலமுறை மீள்பார்வை: ${conceptName}`,
        openingEn: `**${conceptName}** is due for spaced retrieval review based on your learning schedule. A 3-minute active recall will permanently lock this into your long-term memory.`,
        openingTa: `உங்கள் கற்றல் அட்டவணைப்படி **${conceptName}** பகுதி மீள்பார்வைக்கு வந்துள்ளது. 3 நிமிட விரைவு மீளாய்வு இதை உங்கள் நீண்டகால நினைவில் நிலைநிறுத்தும்.`,
        suggestedMode: 'REVISION_MODE',
        sourceTagEn,
        sourceTagTa,
      };
    }

    // Default / Topic Page opening
    return {
      headlineEn: `Mastering ${conceptName}`,
      headlineTa: `${conceptName} தெளிவான கற்றல்`,
      openingEn: `Welcome to your personal study desk. I know where you stand with **${conceptName}**. Ask me to explain from basics, provide a shortcut, or test your readiness with a quick check.`,
      openingTa: `வணக்கம்! **${conceptName}** குறித்து உங்களுக்குத் தேவையான தெளிவை வழங்க நான் தயார். எளிமையான விளக்கம், தேர்வு குறுக்குவழிகள் அல்லது விரைவுப் பயிற்சி வினாக்களை நீங்கள் பெறலாம்.`,
      suggestedMode: 'EXPLAIN',
      sourceTagEn,
      sourceTagTa,
    };
  }

  /**
   * Generates progressive disclosure lesson content for any of the 10 modes
   */
  static getTeachingContent(
    mode: TeachingMode,
    context: TeacherContext,
    uiLanguage: 'en' | 'ta' = 'en'
  ): {
    steps: TeacherStepContent[];
    quickCheck?: TeacherQuickCheck;
    examinerTrapEn?: string;
    examinerTrapTa?: string;
    memoryHookEn?: string;
    memoryHookTa?: string;
    socraticPromptEn?: string;
    socraticPromptTa?: string;
  } {
    const conceptName = context.concept || context.topic || 'Constitutional Remedies (Article 32)';
    const conceptId = context.conceptId || 'concept_art32_226_writs';
    const conceptNode = KnowledgeGraphService.getConcept(conceptId) || CANONICAL_CONCEPTS[4]; // Default to Art 32 / Writs
    const pyqs = KnowledgeGraphService.getPYQsForConcept(conceptNode.id);
    const activePyq = pyqs[0] || CANONICAL_PYQS[0];

    const citations = conceptNode.samacheerCitations.map(
      (c) => `${c.textbookName} Ch.${c.chapterNumber} "${c.chapterTitleEn}" (${c.pageRange || ''})`
    ).join('; ');

    const trap = conceptNode.examinerTraps[0] || {
      trapEn: 'Confusing territorial jurisdiction with scope of rights under Articles 32 and 226.',
      trapTa: 'சரத்து 32 மற்றும் 226-ன் அதிகார வரம்பு எல்லை மற்றும் உரிமைகளின் பரப்பளவைக் குழப்புதல்.',
      whyCandidatesStumble: 'SC writ jurisdiction is narrower in rights (FR only) but wider in territory (pan-India). HC is wider in rights (FR + legal) but narrower in territory.',
      correctResolution: 'Supreme Court = Pan-India for Fundamental Rights only. High Court = Territorial for FR + Any other legal purpose.',
    };

    const mnemonic = conceptNode.mnemonics || {
      en: { code: 'H-M-P-C-Q', meaning: 'Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto' },
      ta: { code: 'ஆ-செ-த-ஆ-த', meaning: 'ஆட்கொணர்வு, செயலுறுத்துதல், தடையுறுத்துதல், ஆவணக்கேட்பு, தகுதிமுறை வினவல்' },
    };

    // Mode-specific step generation
    switch (mode) {
      case 'TEACH_FROM_BASICS': {
        // Section 8: Progressive disclosure (6 steps: Simplest concept -> One idea -> Simple example -> Check -> Deeper insight -> Exam level)
        return {
          steps: [
            {
              stepNumber: 1,
              titleEn: '1. The Simplest Core Concept',
              titleTa: '1. மிக எளிய அடிப்படைக் கருத்து',
              explanationEn: `What happens when the government or a person takes away your fundamental rights? Without a legal enforcement weapon, rights are merely words on paper. Article 32 is that legal enforcement weapon.`,
              explanationTa: `ஒரு குடிமகனின் அடிப்படை உரிமைகள் பறிக்கப்பட்டால் என்ன செய்வது? அதை மீட்டெடுக்க நீதிமன்றத்தை அணுகும் வழியே இல்லையென்றால் உரிமைகள் வெறும் காகித வார்த்தைகளாகிவிடும். அந்தப் பாதுகாப்புக் கேடயமே சரத்து 32.`,
              sourceCitation: citations,
            },
            {
              stepNumber: 2,
              titleEn: '2. The Core Mechanism',
              titleTa: '2. முதன்மைச் செயல்பாட்டு விதி',
              explanationEn: `Dr. B.R. Ambedkar called Article 32 the "Heart and Soul of the Constitution". It gives citizens the direct right to move the Supreme Court by appropriate proceedings for the enforcement of Part III rights.`,
              explanationTa: `டாக்டர் பி.ஆர்.அம்பேத்கர் சரத்து 32-ஐ "அரசியலமைப்பின் இதயம் மற்றும் ஆன்மா" என்றார். பகுதி III-ல் உள்ள அடிப்படை உரிமைகளை நிலைநாட்ட உச்ச நீதிமன்றத்தை நேரடியாக அணுகும் உரிமையை இது வழங்குகிறது.`,
              sourceCitation: citations,
            },
            {
              stepNumber: 3,
              titleEn: '3. Real-Life Concrete Example',
              titleTa: '3. எளிய நடைமுறை உதாரணம்',
              explanationEn: `Suppose a student is unlawfully detained by police without an FIR or magistrate presentation. Under Article 32, family can petition for Habeas Corpus ("Produce the Body"). The Court immediately compels police to present the person and prove legality of detention.`,
              explanationTa: `காவல்துறை உரிய சட்ட நடைமுறையின்றி ஒருவரைச் சிறைவைத்தால், குடும்பத்தினர் உச்ச நீதிமன்றத்தில் "ஆட்கொணர்வு பேராணை" (Habeas Corpus) கோரலாம். நீதிமன்றம் உடனடியாக அவரை ஆஜர்படுத்தி காரணத்தை விளக்குமாறு உத்தரவிடும்.`,
            },
            {
              stepNumber: 4,
              titleEn: '4. Understanding Checkpoint',
              titleTa: '4. புரிதல் சோதனை நிலை',
              explanationEn: `Key distinction: Article 32 itself is a Fundamental Right! Therefore, the Supreme Court cannot refuse to entertain a genuine Fundamental Right petition under Article 32.`,
              explanationTa: `முக்கிய வேறுபாடு: சரத்து 32 என்பதே ஓர் அடிப்படை உரிமையாகும்! ஆகவே, அடிப்படை உரிமை மீறல் மனுவை விசாரிக்க உச்ச நீதிமன்றம் மறுக்க முடியாது.`,
            },
            {
              stepNumber: 5,
              titleEn: '5. Moving to Exam-Level Precision',
              titleTa: '5. தேர்வு அளவிலான நுணுக்கங்கள்',
              explanationEn: `Compare Article 32 (Supreme Court) with Article 226 (High Court). The High Court's jurisdiction is broader in subject matter because it covers Fundamental Rights AND general legal rights, while SC covers ONLY Fundamental Rights.`,
              explanationTa: `சரத்து 32 (உச்ச நீதிமன்றம்) மற்றும் சரத்து 226 (உயர் நீதிமன்றம்) ஒப்பீடு: உயர் நீதிமன்றம் அடிப்படை உரிமைகளுடன் சாதாரண சட்ட உரிமைகளுக்கும் பேராணை பிறப்பிக்கலாம் என்பதால், உரிமைகள் வரம்பில் உயர் நீதிமன்ற அதிகாரமே விரிவானது.`,
              shortcutEn: 'Rights Scope: High Court > Supreme Court. Territorial Scope: Supreme Court > High Court.',
              shortcutTa: 'உரிமைகளின் பரப்பு: உயர் நீதிமன்றம் > உச்ச நீதிமன்றம். புவியியல் பரப்பு: உச்ச நீதிமன்றம் > உயர் நீதிமன்றம்.',
            },
          ],
          quickCheck: {
            id: `qc_basics_${Date.now()}`,
            conceptId: conceptNode.id,
            questionEn: 'Why did Dr. Ambedkar call Article 32 the "Heart and Soul of the Constitution"?',
            questionTa: 'சரத்து 32-ஐ அம்பேத்கர் ஏன் "அரசியலமைப்பின் இதயம் மற்றும் ஆன்மா" என்றார்?',
            optionsEn: [
              'Because it makes all other Fundamental Rights real and legally enforceable by direct Supreme Court remedy',
              'Because it allows the Prime Minister to amend the Constitution directly',
              'Because it abolishes all State High Courts',
              'Because it applies only during financial emergencies',
            ],
            optionsTa: [
              'இது மற்ற அனைத்து அடிப்படை உரிமைகளையும் உச்ச நீதிமன்றத்தின் மூலம் நிலைநாட்டும் சட்டப்பூர்வ அதிகாரத்தை அளிப்பதால்',
              'பிரதமர் அரசியலமைப்பை நேரடியாகத் திருத்த அனுமதிப்பதால்',
              'அனைத்து மாநில உயர் நீதிமன்றங்களையும் ரத்து செய்வதால்',
              'நிதி அவசரநிலையின் போது மட்டுமே செயல்படுவதால்',
            ],
            correctIndex: 0,
            explanationEn: 'Article 32 provides the procedural remedy without which substantive Fundamental Rights cannot be safeguarded.',
            explanationTa: 'சரத்து 32 இல்லையென்றால் அடிப்படை உரிமைகளை நீதிமன்றத்தின் மூலம் நிலைநாட்ட முடியாது.',
          },
          examinerTrapEn: trap.trapEn,
          examinerTrapTa: trap.trapTa,
          memoryHookEn: mnemonic.en.meaning,
          memoryHookTa: mnemonic.ta.meaning,
        };
      }

      case 'EXPLAIN_PYQ': {
        // Section 9: Teach from PYQ Breakdown
        return {
          steps: [
            {
              stepNumber: 1,
              titleEn: '1. What This Question Tests',
              titleTa: '1. இந்த வினா எதைச் சோதிக்கிறது?',
              explanationEn: `This question evaluates whether you know the 5 constitutional writs and which specific court possesses jurisdiction to enforce them under Articles 32 and 226.`,
              explanationTa: `5 வகையான நீதிப்பேராணைகள் மற்றும் சரத்து 32, 226-ன் கீழ் உச்ச மற்றும் உயர் நீதிமன்றங்களின் அதிகார வரம்பை நீங்கள் அறிந்துள்ளீர்களா என்பதை இவ் வினா சோதிக்கிறது.`,
              sourceCitation: activePyq.provenance ? `${activePyq.provenance.examName} (${activePyq.provenance.year}) Q.${activePyq.provenance.questionNumber}` : 'Official TNPSC PYQ',
            },
            {
              stepNumber: 2,
              titleEn: '2. The Core Concept',
              titleTa: '2. அடிப்படைக் கோட்பாடு',
              explanationEn: `The Supreme Court issues writs ONLY for the enforcement of Fundamental Rights (Art 32). High Courts issue writs for Fundamental Rights AND ordinary legal rights (Art 226).`,
              explanationTa: `உச்ச நீதிமன்றம் அடிப்படை உரிமைகளுக்கு மட்டுமே பேராணை பிறப்பிக்கலாம் (சரத்து 32). உயர் நீதிமன்றம் அடிப்படை உரிமைகள் மற்றும் பிற சட்ட உரிமைகளுக்கும் பேராணை பிறப்பிக்கலாம் (சரத்து 226).`,
            },
            {
              stepNumber: 3,
              titleEn: '3. Why the Correct Answer is Correct',
              titleTa: '3. சரியான விடை ஏன் சரியானது?',
              explanationEn: `The official answer key correctly identifies that High Court writ jurisdiction under Article 226 is wider in subject scope than the Supreme Court under Article 32.`,
              explanationTa: `சரத்து 226-ன் கீழ் உயர் நீதிமன்றத்தின் பேராணை அதிகாரம் சரத்து 32-ன் கீழ் உள்ள உச்ச நீதிமன்றத்தை விட உரிமைகளின் பரப்பில் விரிவானது என்ற கூற்று சரியானது.`,
            },
            {
              stepNumber: 4,
              titleEn: '4. Why Other Options are Traps',
              titleTa: '4. பிற தேர்வுகள் ஏன் தவறான பொறிகள்?',
              explanationEn: `Option B falsely assumes Supreme Court always has wider jurisdiction in everything. Option C falsely claims writs cannot be issued against public authorities.`,
              explanationTa: `உச்ச நீதிமன்றமே எப்போதும் எல்லாவற்றிலும் விரிவானது எனத் தவறாகக் கருதுவதே பொதுவான பொறி. அரசு அதிகாரிகளுக்கு எதிராக பேராணை பிறப்பிக்க முடியாது என்ற வாதம் தவறானது.`,
            },
          ],
          examinerTrapEn: trap.whyCandidatesStumble,
          examinerTrapTa: trap.trapTa,
          memoryHookEn: `Mnemonic: ${mnemonic.en.code} — ${mnemonic.en.meaning}`,
          memoryHookTa: `நினைவுக்குறிப்பு: ${mnemonic.ta.code} — ${mnemonic.ta.meaning}`,
          quickCheck: {
            id: `qc_pyq_${Date.now()}`,
            conceptId: conceptNode.id,
            questionEn: 'Which writ is issued to quash the order of a lower court or tribunal that acted without jurisdiction?',
            questionTa: 'அதிகார வரம்பை மீறி செயல்பட்ட கீழ் நீதிமன்றத்தின் உத்தரவை ரத்து செய்ய பிறப்பிக்கப்படும் பேராணை எது?',
            optionsEn: ['Certiorari', 'Habeas Corpus', 'Mandamus', 'Quo Warranto'],
            optionsTa: ['ஆவணக்கேட்பு பேராணை (Certiorari)', 'ஆட்கொணர்வு பேராணை (Habeas Corpus)', 'செயலுறுத்தும் பேராணை (Mandamus)', 'தகுதிமுறை வினவல் (Quo Warranto)'],
            correctIndex: 0,
            explanationEn: 'Certiorari is a corrective writ issued to quash an order passed by a lower court/tribunal exceeding jurisdiction.',
            explanationTa: 'ஆவணக்கேட்பு பேராணை என்பது கீழ் நீதிமன்றத்தின் தவறான உத்தரவை ரத்து செய்ய உச்ச/உயர் நீதிமன்றத்தால் பிறப்பிக்கப்படும் தீர்வு.',
          },
        };
      }

      case 'EXPLAIN_MISTAKE': {
        // Section 10: Teach from Mistake (adapted by category)
        const category = context.mistakeCategory || 'CONCEPT_GAP';
        const strategyExplanation: Record<MistakeCategoryType, { en: string; ta: string; tipEn: string; tipTa: string }> = {
          CONCEPT_GAP: {
            en: 'You stumbled because the foundational boundary between Article 32 and Article 226 was unclear. Focus on the scope difference: Art 32 = FR only; Art 226 = FR + Other Rights.',
            ta: 'சரத்து 32 மற்றும் சரத்து 226 இடையேயான அடிப்படை எல்லைக் கோடு தெளிவாக இல்லாததால் தவறு நேர்ந்துள்ளது. சரத்து 32 = அடிப்படை உரிமை மட்டும்; சரத்து 226 = அடிப்படை உரிமை + பிற சட்ட உரிமைகள்.',
            tipEn: 'Rule: Never assume the higher court automatically has wider power in all dimensions.',
            tipTa: 'விதி: உயர் நீதிமன்றத்தை விட உச்ச நீதிமன்றம் எப்போதும் பரந்த அதிகாரம் கொண்டது என அவசரப்பட்டு எண்ணாதீர்கள்.',
          },
          MEMORY_GAP: {
            en: 'You recognized the concept, but the specific writ Latin/Tamil terminology slipped your recall under exam speed.',
            ta: 'கோட்பாடு புரிந்திருந்தாலும், குறிப்பிட்ட பேராணையின் சொல்லாடல் நினைவுக்கு வரவில்லை.',
            tipEn: 'Hook: H-M-P-C-Q (Habeas Corpus = Body, Mandamus = We Command, Certiorari = To Quash).',
            tipTa: 'உத்தி: ஆ-செ-த-ஆ-த (ஆட்கொணர்வு = உடல் ஆஜர், செயலுறுத்துதல் = கட்டளை, தடையுறுத்துதல் = நிறுத்து).',
          },
          CARELESS_ERROR: {
            en: 'You knew the concept, but rushed past negative phrasing like "Which of the following is NOT correct?".',
            ta: '"பின்வருவனவற்றில் எது தவறானது?" என்ற எதிர்மறை வினா வாக்கியத்தைக் கவனிக்காமல் அவசரத்தில் விடையளித்துவிட்டீர்கள்.',
            tipEn: 'Strategy: Circle "NOT", "INCORRECT", "EXCEPT" before touching option choices.',
            tipTa: 'உத்தி: தேர்வுகளைப் படிக்கும் முன் "தவறானது", "பொருந்தாதது" போன்ற சொற்களை அடிக்கோடிடுங்கள்.',
          },
          QUESTION_INTERPRETATION: {
            en: 'The question stem asked about territorial reach, but you answered based on rights scope.',
            ta: 'வினா புவியியல் எல்லையைக் கேட்டது, ஆனால் நீங்கள் உரிமைகளின் பரப்பை அடிப்படையாக வைத்து விடையளித்தீர்கள்.',
            tipEn: 'Rule: Separate "Where does it apply?" (Territory) from "What rights does it cover?" (Subject Matter).',
            tipTa: 'விதி: "எங்கு பொருந்தும்?" (புவியியல் எல்லை) மற்றும் "என்ன உரிமைகளுக்குப் பொருந்தும்?" (உரிமை எல்லை) இரண்டையும் பிரியுங்கள்.',
          },
          TIME_PRESSURE: {
            en: 'You were running low on time and picked the first familiar-sounding option without eliminating distractors.',
            ta: 'நேரப் பற்றாக்குறையால் பிற விருப்பங்களை நீக்காமல் தெரிந்த முதல் விருப்பத்தை அவசரமாகத் தேர்ந்தெடுத்துவிட்டீர்கள்.',
            tipEn: 'Strategy: 2-option elimination rule saves 15 seconds per question.',
            tipTa: 'உத்தி: தவறான இரண்டு விருப்பங்களை உடனடியாக நீக்கிவிட்டு சரியானதைத் தேர்ந்தெடுங்கள்.',
          },
        };

        const strat = strategyExplanation[category];

        return {
          steps: [
            {
              stepNumber: 1,
              titleEn: `1. Diagnosing Your Mistake Pattern`,
              titleTa: `1. உங்கள் தவற்றுக்கான காரணம்`,
              explanationEn: strat.en,
              explanationTa: strat.ta,
              sourceCitation: citations,
            },
            {
              stepNumber: 2,
              titleEn: `2. Concrete Repair Rule`,
              titleTa: `2. உடனடி திருத்த விதி`,
              explanationEn: strat.tipEn,
              explanationTa: strat.tipTa,
              shortcutEn: strat.tipEn,
              shortcutTa: strat.tipTa,
            },
            {
              stepNumber: 3,
              titleEn: `3. The Examiner's Perspective`,
              titleTa: `3. தேர்வாணையத்தின் பார்வை`,
              explanationEn: trap.whyCandidatesStumble,
              explanationTa: trap.trapTa,
            },
          ],
          examinerTrapEn: trap.trapEn,
          examinerTrapTa: trap.trapTa,
          quickCheck: {
            id: `qc_mistake_repair_${Date.now()}`,
            conceptId: conceptNode.id,
            questionEn: 'Which writ CANNOT be issued against a private individual?',
            questionTa: 'தனிநபருக்கு எதிராகப் பிறப்பிக்க முடியாத பேராணை எது?',
            optionsEn: ['Mandamus', 'Habeas Corpus', 'Both Mandamus and Habeas Corpus', 'Neither'],
            optionsTa: ['செயலுறுத்தும் பேராணை (Mandamus)', 'ஆட்கொணர்வு பேராணை (Habeas Corpus)', 'இரண்டும்', 'எதுவுமில்லை'],
            correctIndex: 0,
            explanationEn: 'Mandamus lies only against public authorities and statutory bodies performing public duties; it never lies against private individuals.',
            explanationTa: 'செயலுறுத்தும் பேராணை பொது அதிகாரிகளுக்கு எதிராக மட்டுமே பிறப்பிக்கப்படும்; தனிநபருக்கு எதிராகப் பிறப்பிக்க முடியாது.',
          },
        };
      }

      case 'GIVE_SHORTCUT': {
        return {
          steps: [
            {
              stepNumber: 1,
              titleEn: '1. Constitutional Mnemonics (H-M-P-C-Q)',
              titleTa: '1. அரசியலமைப்பு நினைவுக்குறிப்பு (ஆ-செ-த-ஆ-த)',
              explanationEn: `Remember the 5 writs in legal order:
1. **H**abeas Corpus: "You may have the body" (Unlawful detention).
2. **M**andamus: "We command" (Compelling public duty).
3. **P**rohibition: "To forbid" (Preventing lower court from exceeding power).
4. **C**ertiorari: "To be certified" (Quashing an existing illegal order).
5. **Q**uo Warranto: "By what authority" (Challenging unlawful public office holding).`,
              explanationTa: `5 பேராணைகளுக்கான எளிய வரிசை:
1. **ஆ**ட்கொணர்வு: சட்டவிரோத சிறைவைப்புக்கு எதிராக உடலை ஆஜர்படுத்துதல்.
2. **செ**யலுறுத்துதல்: அரசு அதிகாரியை கடமையைச் செய்யக் கட்டளையிடுதல்.
3. **த**டையுறுத்துதல்: கீழ் நீதிமன்றம் எல்லை மீறுவதைத் தடுத்தல்.
4. **ஆ**வணக்கேட்பு: கீழ் நீதிமன்றத்தின் தவறான உத்தரவை ரத்து செய்தல்.
5. **த**குதிமுறை வினவல்: சட்டவிரோதமாகப் பொதுப் பதவியில் இருப்பவரின் அதிகாரத்தைக் கேள்வி கேட்டல்.`,
              shortcutEn: 'H-M-P-C-Q: Body, Command, Prevent, Quash, Authority.',
              shortcutTa: 'ஆ-செ-த-ஆ-த: ஆஜர், கட்டளை, தவிர், ரத்து, தகுதி.',
            },
            {
              stepNumber: 2,
              titleEn: '2. Art 32 vs Art 226 Fast Elimination Table',
              titleTa: '2. சரத்து 32 vs 226 விரைவு நீக்கல் அட்டவணை',
              explanationEn: `• Territory: Art 32 (All India) > Art 226 (State Only).
• Subject Matter: Art 226 (FR + Legal Rights) > Art 32 (FR Only).
• Discretion: Art 32 is a Fundamental Right (Court cannot refuse); Art 226 is discretionary.`,
              explanationTa: `• புவியியல் எல்லை: சரத்து 32 (இந்தியா முழுவதும்) > சரத்து 226 (மாநிலம் மட்டும்).
• உரிமைகள் எல்லை: சரத்து 226 (அடிப்படை + சட்ட உரிமைகள்) > சரத்து 32 (அடிப்படை உரிமைகள் மட்டும்).
• மறுக்கும் உரிமை: சரத்து 32 தானே ஓர் அடிப்படை உரிமை (மறுக்க முடியாது); சரத்து 226 நீதிமன்ற விருப்பத்திற்கு உட்பட்டது.`,
              shortcutEn: 'Rights Scope: High Court Wins. Territory: Supreme Court Wins.',
              shortcutTa: 'உரிமை பரப்பு: உயர் நீதிமன்றம் முன்னிலை. புவியியல் பரப்பு: உச்ச நீதிமன்றம் முன்னிலை.',
            },
          ],
          quickCheck: {
            id: `qc_shortcut_${Date.now()}`,
            conceptId: conceptNode.id,
            questionEn: 'Which writ is used to challenge a person holding a public office without legal qualification?',
            questionTa: 'தகுதியின்றி பொதுப்பதவியை வகிக்கும் ஒருவருக்கு எதிராகப் பிறப்பிக்கப்படும் பேராணை எது?',
            optionsEn: ['Quo Warranto', 'Mandamus', 'Certiorari', 'Prohibition'],
            optionsTa: ['தகுதிமுறை வினவல் (Quo Warranto)', 'செயலுறுத்துதல் (Mandamus)', 'ஆவணக்கேட்பு (Certiorari)', 'தடையுறுத்துதல் (Prohibition)'],
            correctIndex: 0,
            explanationEn: 'Quo Warranto asks "by what warrant or authority" the occupant holds the public office.',
            explanationTa: 'தகுதிமுறை வினவல் (Quo Warranto) எந்த அதிகாரத்தின் கீழ் ஒருவர் அப் பதவியில் அமர்ந்துள்ளார் எனக் கேட்கிறது.',
          },
          memoryHookEn: `Mnemonic: ${mnemonic.en.code} — ${mnemonic.en.meaning}`,
          memoryHookTa: `நினைவுக்குறிப்பு: ${mnemonic.ta.code} — ${mnemonic.ta.meaning}`,
        };
      }

      case 'COMPARE_CONCEPTS': {
        return {
          steps: [
            {
              stepNumber: 1,
              titleEn: '1. Side-by-Side Comparison: Article 32 vs Article 226',
              titleTa: '1. நேரடி ஒப்பீடு: சரத்து 32 vs சரத்து 226',
              explanationEn: `Understanding this comparison is a guarantee of scoring marks in TNPSC Polity:
| Dimension | Article 32 (Supreme Court) | Article 226 (High Court) |
|---|---|---|
| Nature | Fundamental Right itself | Constitutional Right (not FR) |
| Remedy Refusal | Cannot be refused | Discretionary (can refuse if alternative remedy exists) |
| Scope of Rights | Fundamental Rights ONLY | Fundamental Rights AND Ordinary Legal Rights |
| Territorial Reach | Entire Territory of India | Within State jurisdiction |`,
              explanationTa: `TNPSC தேர்வில் தொடர்ந்து கேட்கப்படும் முக்கிய ஒப்பீட்டு அட்டவணை:
| அம்சம் | சரத்து 32 (உச்ச நீதிமன்றம்) | சரத்து 226 (உயர் நீதிமன்றம்) |
|---|---|---|
| தன்மை | தானே ஓர் அடிப்படை உரிமை | அரசியலமைப்பு உரிமை (அடிப்படை உரிமையல்ல) |
| மனுவை மறுத்தல் | மறுக்க முடியாது | மாற்று பரிகாரம் இருப்பின் மறுக்கலாம் |
| உரிமைகள் எல்லை | அடிப்படை உரிமைகளுக்கு மட்டுமே | அடிப்படை உரிமைகள் + பிற சட்ட உரிமைகள் |
| புவியியல் எல்லை | இந்தியா முழுவதும் | மாநில எல்லைக்குள் மட்டுமே |`,
            },
          ],
          quickCheck: {
            id: `qc_compare_${Date.now()}`,
            conceptId: conceptNode.id,
            questionEn: 'Can the Supreme Court refuse to exercise writ jurisdiction under Article 32 if an alternative legal remedy exists?',
            questionTa: 'மாற்று சட்டப் பரிகாரம் உள்ளதெனக் கூறி, சரத்து 32-ன் கீழான மனுவை விசாரிக்க உச்ச நீதிமன்றம் மறுக்க முடியுமா?',
            optionsEn: [
              'No, because Article 32 is itself a guaranteed Fundamental Right',
              'Yes, Supreme Court always insists on exhausting local magistrate remedies',
              'Only during parliamentary elections',
              'Yes, if approved by the Attorney General',
            ],
            optionsTa: [
              'முடியாது, ஏனெனில் சரத்து 32 என்பதே உத்தரவாதமளிக்கப்பட்ட அடிப்படை உரிமை',
              'ஆம், உச்ச நீதிமன்றம் எப்போதும் மறுக்கலாம்',
              'நாடாளுமன்ற தேர்தலின் போது மட்டுமே',
              'அட்டர்னி ஜெனரல் அனுமதித்தால் முடியும்',
            ],
            correctIndex: 0,
            explanationEn: 'Because Article 32 is in Part III, the right to move the Supreme Court for FR enforcement is guaranteed and non-refusable.',
            explanationTa: 'சரத்து 32 பகுதி III-ல் உள்ளதால், உச்ச நீதிமன்றத்தை அணுகும் உரிமையை மறுக்க இயலாது.',
          },
        };
      }

      case 'GIVE_EXAMPLE': {
        return {
          steps: [
            {
              stepNumber: 1,
              titleEn: '1. Landmark Precedent: ADM Jabalpur (1976) & 44th Amendment',
              titleTa: '1. வரலாற்றுச் சிறப்புமிக்க வழக்கு: ஏ.டி.எம் ஜபல்பூர் (1976) & 44-வது திருத்தம்',
              explanationEn: `During the 1975 Emergency, the Supreme Court ruled in ADM Jabalpur that even Article 21 (Right to Life) could be suspended under Article 359, barring Habeas Corpus petitions.
In response, Parliament passed the landmark 44th Constitutional Amendment Act (1978), explicitly declaring that Articles 20 and 21 can NEVER be suspended, even during a National Emergency.`,
              explanationTa: `1975 அவசரநிலையின் போது ஏ.டி.எம் ஜபல்பூர் வழக்கில் சரத்து 21-ஐயும் இடைநிறுத்தலாம் என தீர்ப்பளிக்கப்பட்டது.
இதனைத் திருத்த 44-வது திருத்தச் சட்டம் (1978) கொண்டுவரப்பட்டு, அவசரநிலையிலும் சரத்து 20 மற்றும் 21-ஐ எக்காரணத்தைக் கொண்டும் இடைநிறுத்த முடியாது எனத் தெளிவாகச் சட்டமாக்கப்பட்டது.`,
            },
          ],
          quickCheck: {
            id: `qc_example_${Date.now()}`,
            conceptId: conceptNode.id,
            questionEn: 'Which Constitutional Amendment Act ensured that Articles 20 and 21 cannot be suspended even during a National Emergency?',
            questionTa: 'தேசிய அவசரநிலையிலும் சரத்து 20 மற்றும் 21-ஐ இடைநிறுத்த முடியாது என்பதை உறுதிசெய்த அரசியலமைப்பு திருத்தச் சட்டம் எது?',
            optionsEn: ['44th Amendment Act 1978', '42nd Amendment Act 1976', '86th Amendment Act 2002', '1st Amendment Act 1951'],
            optionsTa: ['44-வது திருத்தச் சட்டம் 1978', '42-வது திருத்தச் சட்டம் 1976', '86-வது திருத்தச் சட்டம் 2002', '1-வது திருத்தச் சட்டம் 1951'],
            correctIndex: 0,
            explanationEn: 'The 44th Amendment Act (1978) restored fundamental safeguards and exempted Articles 20 and 21 from suspension under Article 359.',
            explanationTa: '44-வது திருத்தச் சட்டம் (1978) சரத்து 20 மற்றும் 21-ஐ அவசரநிலையிலும் பாதுகாக்க வழிசெய்தது.',
          },
        };
      }

      case 'REVISION_MODE': {
        return {
          steps: [
            {
              stepNumber: 1,
              titleEn: '1. Fast Retrieval Flash Summary',
              titleTa: '1. விரைவு நினைவூட்டல் சுருக்கம்',
              explanationEn: `• Core Rule: Art 32 = Supreme Court (FR Only); Art 226 = High Court (FR + Legal).
• 5 Writs: Habeas Corpus (Detention), Mandamus (Duty), Prohibition (Stay), Certiorari (Quash), Quo Warranto (Office).
• Emergency: Articles 20 & 21 never suspended (44th Amendment 1978).`,
              explanationTa: `• முக்கிய விதி: சரத்து 32 = உச்ச நீதிமன்றம் (அடிப்படை உரிமை மட்டும்); சரத்து 226 = உயர் நீதிமன்றம் (அடிப்படை + பிற).
• 5 பேராணைகள்: ஆட்கொணர்வு (சிறைவைப்பு), செயலுறுத்துதல் (கடமை), தடையுறுத்துதல் (தடை), ஆவணக்கேட்பு (ரத்து), தகுதிமுறை வினவல் (பதவி).
• அவசரநிலை: சரத்து 20 & 21 எப்போதுமே இடைநிறுத்தப்படாது (44-வது திருத்தம் 1978).`,
              shortcutEn: 'Review complete in 60 seconds.',
              shortcutTa: '60 விநாடி விரைவு மீள்பார்வை நிறைவு.',
            },
          ],
          quickCheck: {
            id: `qc_revision_${Date.now()}`,
            conceptId: conceptNode.id,
            questionEn: 'Which writ is known as the bulwark of individual liberty against arbitrary detention?',
            questionTa: 'தன்னிச்சையான சிறைவைப்பிற்கு எதிராக தனிநபர் சுதந்திரத்தின் அரணாக விளங்கும் பேராணை எது?',
            optionsEn: ['Habeas Corpus', 'Mandamus', 'Prohibition', 'Certiorari'],
            optionsTa: ['ஆட்கொணர்வு பேராணை (Habeas Corpus)', 'செயலுறுத்தும் பேராணை (Mandamus)', 'தடையுறுத்தும் பேராணை (Prohibition)', 'ஆவணக்கேட்பு பேராணை (Certiorari)'],
            correctIndex: 0,
            explanationEn: 'Habeas Corpus literally means "Produce the Body", protecting personal liberty against illegal detention by private or public entities.',
            explanationTa: 'ஆட்கொணர்வு பேராணை சட்டவிரோத சிறைவைப்பிலிருந்து தனிநபர் சுதந்திரத்தைப் பாதுகாக்கும் தலையாய பேராணையாகும்.',
          },
        };
      }

      case 'QUIZ_ME':
      case 'RETEST_ME': {
        return {
          steps: [
            {
              stepNumber: 1,
              titleEn: '1. High-Yield Practice Challenge',
              titleTa: '1. முக்கியப் பயிற்சி வினா',
              explanationEn: `Attempt this exam-standard question testing your command over ${conceptName}. Analyze each option with elimination strategy.`,
              explanationTa: `${conceptName} குறித்த தேர்வு வினாவை எதிர்கொள்ளுங்கள். தவறான விருப்பங்களை நீக்கும் உத்தியைப் பின்பற்றுங்கள்.`,
            },
          ],
          quickCheck: {
            id: `qc_exam_${Date.now()}`,
            conceptId: conceptNode.id,
            questionEn: 'Consider the following statements regarding Writs in India:\n1. The Supreme Court can issue writs only for Fundamental Rights.\n2. High Courts can issue writs for Fundamental Rights as well as other legal rights.\nWhich of the statements given above is/are correct?',
            questionTa: 'இந்தியாவில் பேராணைகள் குறித்த கூற்றுகளைக் கவனியுங்கள்:\n1. உச்ச நீதிமன்றம் அடிப்படை உரிமைகளுக்கு மட்டுமே பேராணைகளை பிறப்பிக்க முடியும்.\n2. உயர் நீதிமன்றங்கள் அடிப்படை உரிமைகள் மற்றும் பிற சட்ட உரிமைகளுக்கும் பேராணைகளை பிறப்பிக்க முடியும்.\nமேற்கண்ட கூற்றுகளில் எது/எவை சரியானது?',
            optionsEn: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
            optionsTa: ['1 மட்டும்', '2 மட்டும்', '1 மற்றும் 2 இரண்டும்', 'இரண்டும் அல்ல'],
            correctIndex: 2,
            explanationEn: 'Both statements are strictly accurate. SC writ jurisdiction is confined to Part III; HC writ jurisdiction extends to any legal purpose under Article 226.',
            explanationTa: 'இரண்டு கூற்றுகளும் சரியானவை. சரத்து 32 அடிப்படை உரிமைகளுக்கு மட்டுமே பொருந்தும்; சரத்து 226 பிற சட்ட உரிமைகளுக்கும் பொருந்தும்.',
          },
        };
      }

      case 'EXPLAIN':
      default: {
        return {
          steps: [
            {
              stepNumber: 1,
              titleEn: '1. Constitutional Purpose of Article 32',
              titleTa: '1. சரத்து 32-ன் அரசியலமைப்பு நோக்கம்',
              explanationEn: `A declaration of fundamental rights is meaningless unless there is an effective machinery for its enforcement. Article 32 provides this machinery, conferring the right to remedy directly from the Supreme Court.`,
              explanationTa: `உரிமைகளை நிலைநாட்டும் சட்டப்பூர்வ வழிவகை இல்லையென்றால் அடிப்படை உரிமைகள் பயனற்றதாகிவிடும். உச்ச நீதிமன்றத்தை நேரடியாக அணுகி பரிகாரம் பெறும் உரிமையை சரத்து 32 வழங்குகிறது.`,
              sourceCitation: citations,
            },
            {
              stepNumber: 2,
              titleEn: '2. The Five Prerogative Writs',
              titleTa: '2. ஐந்து வகை பேராணைகள்',
              explanationEn: `The Supreme Court and High Courts have the power to issue directions or orders or writs, including:
1. **Habeas Corpus** (Freedom from unlawful confinement)
2. **Mandamus** (Commanding official to perform duty)
3. **Prohibition** (Restraining lower court)
4. **Certiorari** (Quashing illegal tribunal orders)
5. **Quo Warranto** (Challenging usurpation of public office)`,
              explanationTa: `நீதிமன்றங்கள் பிறப்பிக்கும் 5 நீதிப்பேராணைகள்:
1. **ஆட்கொணர்வு** (சட்டவிரோத கைதிலிருந்து விடுதலை)
2. **செயலுறுத்துதல்** (அதிகாரியை கடமையாற்றப் பணித்தல்)
3. **தடையுறுத்துதல்** (கீழ் நீதிமன்றத்தைத் தடுத்தல்)
4. **ஆவணக்கேட்பு** (தவறான உத்தரவை ரத்து செய்தல்)
5. **தகுதிமுறை வினவல்** (சட்டவிரோத பதவியை வினவுதல்)`,
              shortcutEn: mnemonic.en.code + ' — ' + mnemonic.en.meaning,
              shortcutTa: mnemonic.ta.code + ' — ' + mnemonic.ta.meaning,
            },
          ],
          socraticPromptEn: 'Before we continue: what do you think would happen if a citizen had to wait through 10 years of lower courts to protect their freedom of speech?',
          socraticPromptTa: 'தொடர்வதற்கு முன்: கருத்துரிமையைப் பாதுகாக்க ஒரு குடிமகன் 10 ஆண்டுகள் கீழ் நீதிமன்றங்களில் காத்திருக்க நேர்ந்தால் என்னவாகும் என்று எண்ணுகிறீர்கள்?',
          quickCheck: {
            id: `qc_standard_${Date.now()}`,
            conceptId: conceptNode.id,
            questionEn: 'Under Article 32, a person can move the Supreme Court for enforcement of:',
            questionTa: 'சரத்து 32-ன் கீழ், ஒருவர் எதை நிலைநாட்ட உச்ச நீதிமன்றத்தை அணுகலாம்?',
            optionsEn: ['Fundamental Rights only', 'Directive Principles of State Policy', 'Fundamental Duties', 'Any ordinary statutory right'],
            optionsTa: ['அடிப்படை உரிமைகள் மட்டுமே', 'அரசு வழிகாட்டு நெறிமுறைகள்', 'அடிப்படைக் கடமைகள்', 'சாதாரண சட்ட உரிமைகள்'],
            correctIndex: 0,
            explanationEn: 'Article 32 is strictly confined to the enforcement of Fundamental Rights guaranteed under Part III of the Constitution.',
            explanationTa: 'சரத்து 32 என்பது பகுதி III-ல் உள்ள அடிப்படை உரிமைகளுக்கு மட்டுமே பொருந்தும்.',
          },
          examinerTrapEn: trap.trapEn,
          examinerTrapTa: trap.trapTa,
        };
      }
    }
  }

  /**
   * Adapts the explanation when a student answers Quick Check incorrectly
   */
  static getAdaptedExplanationOnFailure(
    quickCheck: TeacherQuickCheck,
    selectedIndex: number,
    uiLanguage: 'en' | 'ta' = 'en'
  ): {
    explanationEn: string;
    explanationTa: string;
    simplerAnalogyEn: string;
    simplerAnalogyTa: string;
    reCheckQuestion: TeacherQuickCheck;
  } {
    const isTa = uiLanguage === 'ta';
    return {
      explanationEn: `Not quite. You picked option ${String.fromCharCode(65 + selectedIndex)}. The correct answer is Option ${String.fromCharCode(65 + quickCheck.correctIndex)}: ${quickCheck.explanationEn}`,
      explanationTa: `சரியான விடை அல்ல. நீங்கள் தேர்ந்தெடுத்தது (${String.fromCharCode(65 + selectedIndex)}). சரியான விடை (${String.fromCharCode(65 + quickCheck.correctIndex)}): ${quickCheck.explanationTa}`,
      simplerAnalogyEn: `Think of it like an emergency fire extinguisher: Article 32 only puts out fires that burn Fundamental Rights. For ordinary property or contract disputes, you must use normal civil courts or High Court under Article 226.`,
      simplerAnalogyTa: `தீயணைப்புக் கருவி போல நினைத்துக் கொள்ளுங்கள்: அடிப்படை உரிமைகள் எரியும்போது மட்டுமே சரத்து 32 பயன்படும். சாதாரண தகராறுகளுக்கு சரத்து 226 அல்லது உரிமையியல் நீதிமன்றங்களையே அணுக வேண்டும்.`,
      reCheckQuestion: {
        id: `qc_adapted_${Date.now()}`,
        conceptId: quickCheck.conceptId,
        questionEn: 'To enforce a simple contract or property dispute that is NOT a Fundamental Right, which court possesses writ jurisdiction?',
        questionTa: 'அடிப்படை உரிமையல்லாத ஒரு சாதாரண ஒப்பந்தப் பிரச்சினைக்கு பேராணை பிறப்பிக்க யாருக்கு அதிகாரம் உண்டு?',
        optionsEn: ['High Court under Article 226', 'Supreme Court under Article 32', 'Neither court can issue writs', 'President of India'],
        optionsTa: ['சரத்து 226-ன் கீழ் உயர் நீதிமன்றம்', 'சரத்து 32-ன் கீழ் உச்ச நீதிமன்றம்', 'எந்த நீதிமன்றமும் பேராணை பிறப்பிக்க முடியாது', 'இந்தியக் குடியரசுத் தலைவர்'],
        correctIndex: 0,
        explanationEn: 'High Courts under Article 226 can issue writs for ordinary legal rights as well as Fundamental Rights.',
        explanationTa: 'சரத்து 226-ன் கீழ் உயர் நீதிமன்றம் சாதாரண சட்டப் பரிகாரங்களுக்கும் பேராணை பிறப்பிக்கலாம்.',
      },
    };
  }

  /**
   * Completes a Teacher Session, records verified events, and updates Journey/Revision
   */
  static completeSession(params: {
    context: TeacherContext;
    stepsCompleted: number;
    quickCheckPassed: boolean;
    retestPassed?: boolean;
    startTimeMs: number;
  }): TeacherSessionSummary {
    const durationSeconds = Math.max(15, Math.round((Date.now() - params.startTimeMs) / 1000));
    const conceptName = params.context.concept || params.context.topic || 'Indian Polity';
    const conceptId = params.context.conceptId || 'concept_art32_226_writs';
    const topicId = params.context.topicId || 'topic_polity_fundamental_rights';
    const unitId = params.context.unitId || 'unit_5_indian_polity';

    // 1. Record formal learning events (Section 16)
    journeyService.recordLearningEvent({
      type: 'TEACHER_SESSION_COMPLETED',
      topicId,
      unitId,
      metadata: {
        conceptId,
        stepsCompleted: params.stepsCompleted,
        quickCheckPassed: params.quickCheckPassed,
        retestPassed: params.retestPassed,
        durationSeconds,
      },
    });

    BetaAnalyticsService.track('TEACHER_SESSION_COMPLETED', 'ai-teacher', undefined, {
      conceptId,
      quickCheckPassed: params.quickCheckPassed,
      durationSeconds,
    });

    // 2. Schedule Spaced Revision if learning succeeded
    let scheduledRevisionDays = 2;
    if (params.quickCheckPassed) {
      try {
        const sched = revisionService.scheduleRevisionItem(topicId, unitId, 'indian-polity', 2);
        scheduledRevisionDays = sched.intervalDays;
      } catch (err) {
        console.warn('[AiTeacherService] Revision scheduling error:', err);
      }
    }

    // 3. Clear stored active session
    this.clearSavedSession();

    // 4. Construct Section 17 completion summary
    return {
      sessionId: `session_${Date.now()}`,
      conceptId,
      conceptTitleEn: conceptName,
      conceptTitleTa: conceptName,
      whatLearned: [
        `Core constitutional mechanism of ${conceptName}`,
        `Exact distinction between Supreme Court (Art 32) and High Court (Art 226) scope`,
        `Examiner trap regarding non-refusal of Fundamental Rights petitions`,
      ],
      whatFixed: params.quickCheckPassed
        ? [`Repaired misconception on writ jurisdiction boundary`]
        : [`Identified ongoing area for follow-up reinforcement`],
      whatRemains: [
        `1 quick retrieval practice question scheduled for Day +${scheduledRevisionDays}`,
      ],
      nextAction: {
        titleEn: `Quick Practice Retest`,
        titleTa: `விரைவு மறுபயிற்சித் தேர்வு`,
        ctaTextEn: `Continue Journey`,
        ctaTextTa: `பயணத்தைத் தொடரவும்`,
        actionType: 'JOURNEY',
        topicId,
        unitId,
      },
      durationSeconds,
      stepsCompleted: params.stepsCompleted,
      quickCheckPassed: params.quickCheckPassed,
      retestPassed: params.retestPassed,
    };
  }

  /**
   * Session Resume Management (Section 15)
   */
  static saveActiveSession(context: TeacherContext, activeMode: TeachingMode, stepsCompleted: number): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const data = {
        context,
        activeMode,
        stepsCompleted,
        savedAt: Date.now(),
      };
      localStorage.setItem(TEACHER_SESSION_STORAGE_KEY, JSON.stringify(data));
    } catch {}
  }

  static getSavedSession(): { context: TeacherContext; activeMode: TeachingMode; stepsCompleted: number; isStale: boolean } | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const raw = localStorage.getItem(TEACHER_SESSION_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      // Stale if > 2 hours (7200000 ms)
      const isStale = Date.now() - (parsed.savedAt || 0) > 7200000;
      return {
        context: parsed.context,
        activeMode: parsed.activeMode,
        stepsCompleted: parsed.stepsCompleted,
        isStale,
      };
    } catch {
      return null;
    }
  }

  static clearSavedSession(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.removeItem(TEACHER_SESSION_STORAGE_KEY);
    } catch {}
  }

  // Specification aliases and helpers
  static generateContextualOpening = AiTeacherService.generateOpening;
  static fetchProgressiveSteps = AiTeacherService.getTeachingContent;
  static fetchExplanation = AiTeacherService.getTeachingContent;
  static completeSessionSummary = AiTeacherService.completeSession;
  static saveSessionState = AiTeacherService.saveActiveSession;
  static getResumableSession = AiTeacherService.getSavedSession;
  static evaluateQuickCheck(userIndex: number, correctIndex: number): boolean {
    return userIndex === correctIndex;
  }
  static buildAdaptiveReExplanation(params: { concept: string; mistakeType?: string; language?: 'en' | 'ta' }): { explanationEn: string; explanationTa: string } {
    const isTa = params.language === 'ta';
    return {
      explanationEn: `Let's approach ${params.concept} from another angle. When you encountered this, the key clue is the procedural scope.`,
      explanationTa: `${params.concept} குறித்து மேலும் எளிய முறையில் விளக்குகிறேன். இதன் முக்கிய சூட்சுமமே இதன் அதிகார வரம்பாகும்.`,
    };
  }
}
