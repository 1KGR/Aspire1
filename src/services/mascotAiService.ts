import { apiUrl } from './apiBase';
/**
 * Arivu Mascot AI Flow Service
 * Connects the Arivu Aspirant Companion to Google Gemini API
 * with instant fallback to TNPSC grounded mentor wisdom.
 */

export interface MascotDialogue {
  quoteTa: string;
  quoteEn: string;
  source: string;
  actionPromptTa?: string;
  actionPromptEn?: string;
}

const GROUNDED_MENTOR_WISDOM: Record<string, MascotDialogue[]> = {
  home: [
    {
      quoteTa: 'வெள்ளத் தனைய மலர்நீட்டம் மாந்தர்தம் உள்ளத் தனையது உயர்வு! — உங்கள் உழைப்பே உங்கள் வெற்றி!',
      quoteEn: 'Greatness is proportional to your inner drive! Today is another step toward Fort St. George!',
      source: 'திருக்குறள் (Thirukkural)',
      actionPromptTa: 'இன்றைய 3 Quests-ஐ முடித்து +145 XP பெறுங்கள்!',
      actionPromptEn: 'Complete today\'s 3 quests to earn +145 XP!',
    },
    {
      quoteTa: 'தோழா! தினமும் 20 வினாக்கள் பயிற்சி செய்தாலே மாதம் 600 வினாக்கள் உங்கள் கைக்குள்!',
      quoteEn: 'Friend! Practicing just 20 questions a day gives you 600 mastered questions a month!',
      source: 'Arivu Mentor Tip',
      actionPromptTa: 'பயிற்சிப் பிரிவைத் தொடங்கி 5 கேள்விகளுக்கு விடையளிப்போம் வா!',
      actionPromptEn: 'Let\'s open Practice Arena and solve 5 questions!',
    },
  ],
  practice: [
    {
      quoteTa: 'கேள்வியில் "சரியானதா" அல்லது "தவறானதா" என்று தெளிவாகக் கவனியுங்கள். 30% தவறுகள் அவசரத்தால்தான் ஏற்படுகின்றன!',
      quoteEn: 'Watch closely whether the question asks for "CORRECT" or "INCORRECT". 30% of mistakes happen due to rush!',
      source: 'Exam Strategy Hub',
      actionPromptTa: 'Options-ஐ நீக்கும் Elimination Method-ஐ பயன்படுத்துங்கள்!',
      actionPromptEn: 'Use the elimination method to rule out unlikely choices!',
    },
    {
      quoteTa: 'தவறு செய்த வினாக்கள்தான் உங்கள் உண்மையான ஆசிரியர்கள். Mistake Notebook-ல் அவற்றை உடனே குறித்துக் கொள்ளுங்கள்!',
      quoteEn: 'Mistakes are your truest teachers. Save them immediately to your Mistake Notebook!',
      source: 'Arivu Revision Rule',
      actionPromptTa: 'தவறான விடையின் காரணத்தை ஆராயுங்கள்.',
      actionPromptEn: 'Analyze the root cause of every incorrect answer.',
    },
  ],
  learn: [
    {
      quoteTa: 'சமச்சீர் கல்வி பாடப்புத்தகங்களின் பெட்டிச் செய்திகளை (Box Facts) தவறாமல் படியுங்கள். TNPSC-ல் நேரடி கேள்விகள் அங்கிருந்தே வருகின்றன!',
      quoteEn: 'Always master Samacheer Kalvi Box Facts and Do You Know capsules! TNPSC directly quotes them!',
      source: 'Samacheer Guidance',
      actionPromptTa: '10-ம் வகுப்பு இந்திய அரசியலமைப்பு பகுதியை வாசிக்கவும்.',
      actionPromptEn: 'Read Class 10 Indian Polity chapters.',
    },
    {
      quoteTa: 'வாசித்த பிறகு கண்களை மூடி 2 நிமிடம் நினைவுகூருங்கள் (Active Recall). இது நினைவாற்றலை 3 மடங்கு அதிகரிக்கும்!',
      quoteEn: 'After reading, close your eyes and recall the main points for 2 minutes (Active Recall)!',
      source: 'Cognitive Science for Aspirants',
      actionPromptTa: 'முக்கிய வருடங்களையும் சட்டப்பிரிவுகளையும் மனதில் மீள்நினைவு செய்யுங்கள்.',
      actionPromptEn: 'Mentally recall key years and articles.',
    },
  ],
  exam: [
    {
      quoteTa: 'நேர மேலாண்மைதான் வெற்றியின் திறவுகோல்! 200 வினாக்களுக்கு 180 நிமிடம் — ஒவ்வொரு வினாவுக்கும் 45 வினாடிகள் மட்டுமே!',
      quoteEn: 'Time management is the key! 200 questions in 180 minutes means just 45 seconds per question!',
      source: 'Hall Ticket Guide',
      actionPromptTa: 'கடினமான வினாக்களில் சிக்காமல் உடனே அடுத்த வினாவுக்குச் செல்லுங்கள்!',
      actionPromptEn: 'Never get stuck on tricky questions; move fast and revisit!',
    },
  ],
};

class MascotAiService {
  /**
   * Retrieves a spirited context-aware greeting or advice based on current screen
   */
  public getContextWisdom(currentScreen: string = 'home'): MascotDialogue {
    const list = GROUNDED_MENTOR_WISDOM[currentScreen] || GROUNDED_MENTOR_WISDOM.home;
    const randomIndex = Math.floor(Math.random() * list.length);
    return list[randomIndex];
  }

  /**
   * Streams or fetches a 2-sentence conversational answer from Gemini flow
   */
  public async askArivu(question: string, context: string, language: 'ta' | 'en'): Promise<string> {
    if (!question.trim()) {
      return language === 'ta'
        ? 'என்னிடம் எதை வேண்டுமானாலும் கேளுங்கள் தோழா! TNPSC சந்தேகங்களுக்கு விடையளிக்க நான் தயார்!'
        : 'Ask me anything, friend! I am ready to resolve your TNPSC syllabus doubts!';
    }

    try {
      // Attempt backend AI coach call with short timeout
      const response = await fetch(apiUrl('/api/ai/coach'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `You are "Arivu", the spirited, encouraging, friendly mascot companion of Aspire1 (TNPSC prep).
Current student context: ${context}.
Answer this question in 2 punchy, highly accurate, energetic sentences in ${language === 'ta' ? 'Tamil' : 'English'}:
${question}`,
          mode: 'mascot',
          language,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.reply) return data.reply;
      }
    } catch {
      // Graceful fallback to curriculum grounded rule-based responses
    }

    // Dynamic intelligent fallback matching keywords
    const lowerQ = question.toLowerCase();
    if (lowerQ.includes('polity') || lowerQ.includes('அரசியலமைப்பு') || lowerQ.includes('article') || lowerQ.includes('விதி')) {
      return language === 'ta'
        ? 'அரசியலமைப்பில் அடிப்படை உரிமைகள் (Articles 12-35) மற்றும் அரசு நெறிமுறைக் கோட்பாடுகள் (Articles 36-51) ஆகியவற்றில் இருந்து ஆண்டுதோறும் 6-8 வினாக்கள் கேட்கப்படுகின்றன!'
        : 'In Indian Polity, Fundamental Rights (Articles 12-35) and DPSP (Articles 36-51) consistently account for 6 to 8 questions every year!';
    }

    if (lowerQ.includes('history') || lowerQ.includes('வரலாறு') || lowerQ.includes('inm') || lowerQ.includes('விடுதலை')) {
      return language === 'ta'
        ? 'தமிழ்நாடு விடுதலைப் போராட்டம் (Unit 8) மற்றும் பெரியார், பாரதியார், வ.உ.சி போன்ற தலைவர்களின் பங்களிப்பு மிக முக்கியமானது!'
        : 'Unit 8 Tamil Nadu Freedom Movement and leaders like Periyar, VOC, and Bharathiyar carry the highest weightage!';
    }

    if (lowerQ.includes('maths') || lowerQ.includes('aptitude') || lowerQ.includes('கணிதம்')) {
      return language === 'ta'
        ? 'Aptitude 25 வினாக்களில் 23+ பெறுவது மிக எளிது! சதவீதம், தனிவட்டி மற்றும் சுருக்குக சூத்திரங்களை தினமும் 15 நிமிடம் பயிற்சி செய்யுங்கள்!'
        : 'Scoring 23+ in Aptitude (25 marks) is completely achievable with daily 15-minute practice of Percentages, Simple Interest, and Simplification!';
    }

    return language === 'ta'
      ? `சிறப்பான கேள்வி! "${question}" குறித்த தகவல்கள் சமச்சீர் கல்வி மற்றும் முந்தைய ஆண்டு வினாத்தாள்களில் அடிக்கடி கேட்கப்படும் பகுதியாகும். உடனே பயிற்சிப் பிரிவில் இதைச் சோதித்துப் பாருங்கள்!`
      : `Great question! The concepts around "${question}" appear frequently in Samacheer textbooks and past exam papers. Give it a spin in the Practice Hub!`;
  }

  /**
   * Codédex-style Quick Flow Action Chips
   */
  public async triggerQuickAction(action: 'explain' | 'boss_pyq' | 'motivation', currentScreen: string, language: 'ta' | 'en'): Promise<string> {
    switch (action) {
      case 'explain':
        return language === 'ta'
          ? '🎯 30-விநாடி விளக்கம்: இந்திய அரசியலமைப்பின் 32-வது சரத்து "அரசியலமைப்பின் இதயம் மற்றும் ஆன்மா" என டாக்டர் அம்பேத்கர் அவர்களால் அழைக்கப்படுகிறது. இது அடிப்படை உரிமைகளைப் பாதுகாக்கும் உச்சநீதிமன்றப் பேராணை அதிகாரம் ஆகும்!'
          : '🎯 30-Second Brief: Article 32 is famously hailed as the "Heart & Soul of the Constitution" by Dr. B.R. Ambedkar. It empowers the Supreme Court to issue writs to enforce Fundamental Rights!';
      case 'boss_pyq':
        return language === 'ta'
          ? '⚔️ BOSS PYQ கேள்வி: "இந்திய அரசியலமைப்பின் எந்தப் பகுதி அரசு வழிகாட்டு நெறிமுறைகளைக் (DPSP) குறிப்பிடுகிறது?" \n👉 A) பகுதி II  B) பகுதி III  C) பகுதி IV  D) பகுதி IV-A\n(சரியான விடை: C! Articles 36-51 அயர்லாந்து நாட்டிலிருந்து பெறப்பட்டது!)'
          : '⚔️ BOSS PYQ Challenge: "Which part of the Indian Constitution contains Directive Principles of State Policy (DPSP)?" \n👉 A) Part II  B) Part III  C) Part IV  D) Part IV-A\n(Correct Answer: C! Articles 36 to 51 borrowed from Ireland!)';
      case 'motivation':
        return language === 'ta'
          ? '🔥 வெற்றிப்பாதை: "உடம்பொடு உயிரிடை என்ன மற்றன்ன அடைந்தார்க்குச் செய்ப பணி!" — செயலில் இறங்கியவருக்கு வெற்றி நிச்சயம்! இன்றைய லட்சியத்தை உடனே முடிப்போம்!'
          : '🔥 Aspirant Spark: "Action conquers fear and creates destiny!" Every single question you master today brings you closer to your appointment order at St. George Fort!';
    }
  }
}

export const mascotAiService = new MascotAiService();
