import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  Send,
  BookOpen,
  HelpCircle,
  Settings as SettingsIcon,
  Sparkles,
  RefreshCw,
  Volume2,
  VolumeX,
  Square,
  CheckCircle2,
  XCircle,
  Brain,
  Lightbulb,
  ShieldAlert,
  Mic,
  MicOff,
  ChevronRight,
  Zap,
  Award,
  Flame,
  UserCheck,
  Play,
  RotateCcw,
} from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { teacherVoiceService } from '../../services/teacherVoiceService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

export type TeacherPersonaId = 'prof_kalaimagal' | 'officer_vetrivel';
export type TeachingLens = 'DOUBT' | 'TRAP' | 'MNEMONIC';

export interface DiagnosticQuiz {
  questionEn: string;
  questionTa: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D' | 'E';
    textEn: string;
    textTa: string;
  }[];
  correctAnswer: 'A' | 'B' | 'C' | 'D' | 'E';
  explanationEn: string;
  explanationTa: string;
  trapWarningEn: string;
  trapWarningTa: string;
  pyqYear: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  personaId?: TeacherPersonaId;
  lens?: TeachingLens;
  sourceCitation?: string;
  mnemonic?: string;
  trapAlert?: string;
  quiz?: DiagnosticQuiz;
  actionCta?: {
    label: string;
    action: () => void;
  };
  timestamp: string;
}

export const AICoachPage: React.FC = () => {
  const {
    uiLanguage,
    goBack,
    setScreen,
    startLearningSession,
    startPracticeSession,
    openAiTeacher,
  } = useApp();

  const isTamil = uiLanguage === 'ta';
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Core interactive states
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [teachingLens, setTeachingLens] = useState<TeachingLens>('DOUBT');
  const [activePersona, setActivePersona] = useState<TeacherPersonaId>('prof_kalaimagal');

  // Voice playback & recognition state
  const [currentSpeakingId, setCurrentSpeakingId] = useState<string | null>(null);
  const [isListeningMic, setIsListeningMic] = useState<boolean>(false);
  const [voiceTranscript, setVoiceTranscript] = useState<string>('');
  const [autoVoiceSpeech, setAutoVoiceSpeech] = useState<boolean>(false);

  // In-chat mini diagnostic quiz state
  const [quizResponses, setQuizResponses] = useState<Record<string, { selectedOption: string; isCorrect: boolean }>>({});
  const [expandedQuizzes, setExpandedQuizzes] = useState<Record<string, boolean>>({});

  // Contextual params from Smart Library or Topic Page
  const [contextualBook] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search);
      return p.get('contextBook');
    }
    return null;
  });

  const [contextualTopic] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search);
      return p.get('contextTopic');
    }
    return null;
  });

  // Wire Voice Listeners from teacherVoiceService
  useEffect(() => {
    const unsubState = teacherVoiceService.onStateChange((state) => {
      if (state === 'LISTENING') {
        setIsListeningMic(true);
      } else {
        setIsListeningMic(false);
      }

      if (state === 'READY' || state === 'ERROR') {
        setCurrentSpeakingId(null);
      }
    });

    const unsubTranscript = teacherVoiceService.onTranscript((transcript, isFinal) => {
      setVoiceTranscript(transcript);
      if (transcript) {
        setInputQuery(transcript);
      }
      if (isFinal) {
        setIsListeningMic(false);
      }
    });

    return () => {
      unsubState();
      unsubTranscript();
      teacherVoiceService.stopSpeaking();
      teacherVoiceService.stopListening();
    };
  }, []);

  // Contextual book initialization
  useEffect(() => {
    if (contextualBook && messages.length === 0) {
      const topicName = contextualTopic ? contextualTopic.replace(/[-_]+/g, ' ') : '';
      setMessages([
        {
          id: 'welcome-context',
          sender: 'assistant',
          personaId: activePersona,
          lens: 'DOUBT',
          text: isTamil
            ? `வணக்கம்! நீங்கள் "${contextualBook}" நூலில் ${topicName ? `"${topicName}" அத்தியாயத்தில்` : ''} பயின்று வருகிறீர்கள். இந்தக் குறிப்பிட்ட தலைப்பில் உங்களுக்கு ஏதேனும் சந்தேகங்கள், தேர்வுப் பொறிகள் அல்லது நினைவுக்குறிப்புகள் தேவையா?`
            : `Hello! I see you are studying "${contextualBook}"${topicName ? ` on chapter "${topicName}"` : ''}. What concept, examiner trap, or active recall question can I help you master for this specific topic?`,
          sourceCitation: `Active Physical Book: ${contextualBook}`,
          mnemonic: isTamil ? '💡 நினைவில் வைக்க: பாடத்தின் முக்கிய விதிகளை குறிப்பெடுத்துக் கொள்ளுங்கள்.' : '💡 Tip: Always connect theoretical articles with real-world landmark cases.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  }, [contextualBook, contextualTopic, isTamil, messages.length, activePersona]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, expandedQuizzes]);

  // Voice Read Aloud Toggle for a message
  const handleToggleVoicePlay = (msg: ChatMessage) => {
    if (currentSpeakingId === msg.id) {
      teacherVoiceService.stopSpeaking();
      setCurrentSpeakingId(null);
      arcadeAudio.play('click');
    } else {
      teacherVoiceService.stopSpeaking();
      setCurrentSpeakingId(msg.id);
      arcadeAudio.play('buttonPress');

      const speechRate = activePersona === 'officer_vetrivel' ? 1.05 : 0.95;
      teacherVoiceService.speak(msg.text, isTamil ? 'ta' : 'en');
    }
  };

  // Toggle Microphone Input
  const handleToggleMic = () => {
    if (isListeningMic) {
      teacherVoiceService.stopListening();
      setIsListeningMic(false);
      arcadeAudio.play('click');
    } else {
      arcadeAudio.play('pop');
      setVoiceTranscript('');
      teacherVoiceService.startListening(isTamil ? 'ta' : 'en');
      setIsListeningMic(true);
    }
  };

  // Switch Teacher Persona
  const handleSwitchPersona = (pId: TeacherPersonaId) => {
    if (activePersona === pId) return;
    arcadeAudio.play('buttonPress');
    setActivePersona(pId);
    teacherVoiceService.stopSpeaking();
    setCurrentSpeakingId(null);

    const announcement = pId === 'officer_vetrivel'
      ? (isTamil
          ? 'வணக்கம் ஆஸ்பிரண்ட்! நான் வெற்றிவேல் இ.ஆ.ப. தேர்வாணையப் பொறிகளைத் தகர்த்து, விரைவு நீக்கல் உத்திகளுடன் முதன்மை மதிப்பெண் பெறுவோம்!'
          : 'Welcome aspirant! I am Officer Vetrivel, IAS. Let us eliminate distractor traps and conquer prelims with laser accuracy!')
      : (isTamil
          ? 'வணக்கம்! நான் முனைவர் கலைமகள். சமச்சீர் கல்வி பாடப்புத்தகங்களின் ஆழமான அடிப்படைக் கருத்துகளையும் ஆதாரங்களையும் கற்பிக்க நான் தயார்.'
          : 'Greetings! I am Professor Kalaimagal. Let us build foundational mastery grounded in standard Samacheer Kalvi texts.');

    teacherVoiceService.speak(announcement, isTamil ? 'ta' : 'en');
  };

  // High-yield syllabus prompt chips (12 Modules)
  const SYLLABUS_CHIPS = [
    {
      category: isTamil ? 'சரத்து 32 பேராணைகள்' : 'Article 32 Writs',
      icon: '🏛️',
      queryEn: 'Explain Article 32 Writs with a Tamil mnemonic for TNPSC Prelims.',
      queryTa: 'சரத்து 32 பேராணைகளை எளிய தமிழ் நினைவுக்குறிப்புடன் விளக்குங்கள்.',
    },
    {
      category: isTamil ? 'எட்டுத்தொகை நூல்கள்' : 'Eight Anthologies',
      icon: '📜',
      queryEn: 'List the Eight Anthologies (எட்டுத்தொகை நூல்கள்) and how to remember them.',
      queryTa: 'எட்டுத்தொகை நூல்களை நினைவில் வைக்க எளிய பாடல் சூத்திரத்தை விளக்குக.',
    },
    {
      category: isTamil ? 'மன்னிக்கும் அதிகாரம்' : 'Pardoning Powers',
      icon: '⚖️',
      queryEn: 'Explain the difference between Pardoning Powers of President (Art 72) and Governor (Art 161).',
      queryTa: 'குடியரசுத் தலைவர் (சரத்து 72) மற்றும் ஆளுநர் (சரத்து 161) மன்னிக்கும் அதிகாரங்களின் வேறுபாடுகள் என்ன?',
    },
    {
      category: isTamil ? 'காலம் & வேலை' : 'Time & Work',
      icon: '🔢',
      queryEn: 'What is the 20-second shortcut formula for Time & Work problems?',
      queryTa: 'காலம் மற்றும் வேலை கணக்குகளை 20 நொடிகளில் தீர்க்கும் குறுக்குவழி சூத்திரம் என்ன?',
    },
    {
      category: isTamil ? 'கூட்டுவட்டி vs தனிவட்டி' : 'CI vs SI Shortcuts',
      icon: '📊',
      queryEn: 'What is the direct difference formula between Compound Interest and Simple Interest for 2 and 3 years?',
      queryTa: '2 மற்றும் 3 ஆண்டுகளுக்கான கூட்டுவட்டி மற்றும் தனிவட்டி வேறுபாட்டின் நேரடி சூத்திரம் என்ன?',
    },
    {
      category: isTamil ? 'திருக்குறள் ஆளுகை' : 'Kural Governance',
      icon: '📖',
      queryEn: 'Which Thirukkurals on good governance and leadership are most frequently asked in TNPSC?',
      queryTa: 'ஆள்வினை உடைமை மற்றும் சிறந்த ஆளுகை தொடர்பான TNPSC முக்கிய திருக்குறள்கள் எவை?',
    },
    {
      category: isTamil ? 'கீழடி அகழாய்வு' : 'Keezhadi Excavation',
      icon: '🏺',
      queryEn: 'Explain the archaeological findings of Keezhadi and its 6th Century BCE carbon dating.',
      queryTa: 'கீழடி அகழாய்வு சான்றுகள் மற்றும் கிமு 6-ஆம் நூற்றாண்டு கார்பன் காலக்கணிப்பு முக்கியத்துவம் என்ன?',
    },
    {
      category: isTamil ? 'நீதிக்கட்சி & இடஒதுக்கீடு' : 'Justice Party & G.O.',
      icon: '✊',
      queryEn: 'Explain the 1921 First Communal G.O. and the social justice achievements of the Justice Party.',
      queryTa: 'நீதிக்கட்சியின் 1921 முதல் வகுப்புவாரி அரசாணை மற்றும் முக்கிய சமூக சீர்திருத்தங்களை விளக்குக.',
    },
    {
      category: isTamil ? 'புதுமைப் பெண் திட்டம்' : 'Puthumai Penn Scheme',
      icon: '🎓',
      queryEn: 'What are the core eligibility rules and benefits of the Moovalur Ramamirtham Puthumai Penn Scheme?',
      queryTa: 'மூவலூர் ராமாமிர்தம் அம்மையார் புதுமைப் பெண் திட்டத்தின் விதிகள் மற்றும் மாத உதவித்தொகை என்ன?',
    },
    {
      category: isTamil ? '1806 வேலூர் புரட்சி' : '1806 Vellore Mutiny',
      icon: '⚔️',
      queryEn: 'Explain the causes, leadership, and suppression of the 1806 Vellore Mutiny.',
      queryTa: '1806 வேலூர் புரட்சியின் காரணங்கள், கலகம் மற்றும் கில்லஸ்பியின் ஒடுக்குமுறை பற்றி விளக்குக.',
    },
    {
      category: isTamil ? 'வரையாடு பாதுகாப்பு' : 'Project Nilgiri Tahr',
      icon: '🦌',
      queryEn: 'Explain the ecological significance of Nilgiri Tahr and the Tamil Nadu Project Nilgiri Tahr initiative.',
      queryTa: 'தமிழ்நாட்டின் மாநில விலங்கான வரையாடு மற்றும் அதன் பாதுகாப்புத் திட்டத்தின் விவரங்கள் என்ன?',
    },
    {
      category: isTamil ? 'சட்டத்திருத்தப் பொறிகள்' : 'Amendment Traps',
      icon: '⚠️',
      queryEn: 'What are the top examiner traps regarding the 42nd vs 44th Constitutional Amendments?',
      queryTa: '42 மற்றும் 44-வது அரசியலமைப்பு சட்டத்திருத்தங்களில் தேர்வாணையம் வைக்கும் முக்கிய பொறிகள் எவை?',
    },
  ];

  // Answer generation engine with authentic Samacheer Kalvi data and PYQ Diagnostic Quizzes
  const handleSend = (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query) return;

    teacherVoiceService.stopSpeaking();
    setCurrentSpeakingId(null);

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setVoiceTranscript('');
    setIsTyping(true);

    setTimeout(() => {
      let responseText = '';
      let citation = 'Samacheer Kalvi 10th & 11th Political Science • Indian Polity Unit 5';
      let mnemonic = '';
      let trapAlert = '';
      let quiz: DiagnosticQuiz | undefined = undefined;
      let actionCta: ChatMessage['actionCta'] = undefined;

      const lowerQ = query.toLowerCase();

      // Module 1: Article 32 & 226 Writs
      if (lowerQ.includes('writ') || lowerQ.includes('32') || lowerQ.includes('226') || lowerQ.includes('பேராணை')) {
        responseText = isTamil
          ? `அடிப்படை உரிமைகள் பாதுகாப்பு — சரத்து 32 & 226 நீதிப்பேராணைகள் (Writs):
டாக்டர் அம்பேத்கர் சரத்து 32-ஐ "அரசியலமைப்பின் இதயம் மற்றும் ஆன்மா" என வர்ணித்தார்.

1. ஆட்கொணர்வு நீதிப்பேராணை (Habeas Corpus - சட்டத்தின்படி ஆஜர்படுத்துதல்):
   • சட்டவிரோத காவலில் வைக்கப்பட்டவரை விடுவிக்க உத்தரவிடப்படும்.
   • முக்கிய விதி: இது அரசு அதிகாரிகளுக்கு மட்டுமல்லாமல், தனிநபர்களுக்கும் எதிராகவும் பொருந்தும்!

2. செயலுறுத்தும் நீதிப்பேராணை (Mandamus - கட்டளையிடுகிறோம்):
   • பொதுக் கடமையை செய்ய தவறும் அதிகாரி அல்லது பொது அமைப்பிற்கு பணி செய்ய உத்தரவிடுதல்.

3. தடையுறுத்தும் நீதிப்பேராணை (Prohibition - தடுத்தல்):
   • கீழ் நீதிமன்றங்கள் அல்லது தீர்ப்பாயங்கள் தங்களின் அதிகார வரம்பை மீறி செயல்படுவதைத் தடுத்தல்.

4. ஆவணக்கேட்பு நீதிப்பேராணை (Certiorari - சான்றளித்தல்):
   • கீழ் நீதிமன்றத்தின் முறைகேடான உத்தரவை மறுஆய்வு செய்து ரத்து செய்தல் (Quash).

5. தகுதிமுறை வினவும் நீதிப்பேராணை (Quo-Warranto - எந்த தகுதியின் அடிப்படையில்):
   • ஒருவர் எந்த சட்டப்பூர்வ தகுதியின் அடிப்படையில் பொதுப்பதவியில் அமர்ந்துள்ளார் என விசாரித்தல்.`
          : `Article 32 & 226 — Constitutional Remedies & The 5 High-Yield Writs:
Dr. B.R. Ambedkar famously called Article 32 the "Heart and Soul of the Constitution".

1. Habeas Corpus ("To have the body"):
   • Directs release of a person detained illegally without lawful justification.
   • Key Prelims Rule: Applicable against BOTH public authorities AND private individuals!

2. Mandamus ("We command"):
   • Compels a public official, statutory body, or lower court to perform a mandatory public duty.

3. Prohibition ("To forbid"):
   • Issued by a higher court to an inferior court/tribunal to prevent it from exceeding its jurisdiction.

4. Certiorari ("To be certified"):
   • Curative writ that quashes an illegal order passed by a lower judicial or quasi-judicial body.

5. Quo-Warranto ("By what warrant/authority"):
   • Inquires into the legality of a person's claim to a public office to prevent unlawful usurpation.`;

        citation = 'TN Samacheer Kalvi Std 10 Civics Unit 1 & Std 11 Political Science Chapter 4';
        mnemonic = isTamil
          ? '💡 தமிழ் நினைவுக்குறிப்பு சூத்திரம்: "ஆள்-செயல்-தடை-ஆவண-தகுதி" (5 விரல்கள் போல 5 பேராணைகள்).'
          : '💡 Memory Anchor: "H-M-P-C-Q" (Have My Pure Coffee Quick!) — Habeas, Mandamus, Prohibition, Certiorari, Quo-Warranto.';
        trapAlert = isTamil
          ? '⚠️ தேர்வாணையப் பொறி: உச்ச நீதிமன்றத்தை விட (சரத்து 32), உயர் நீதிமன்றத்தின் (சரத்து 226) பேராணை அதிகார வரம்பு பரந்தது (அடிப்படை உரிமை + பிற சட்ட உரிமைகள்)!'
          : '⚠️ Examiner Trap: High Court (Art 226) has WIDER writ jurisdiction than Supreme Court (Art 32) because HC can issue writs for ordinary legal rights too!';

        quiz = {
          questionEn: 'Under which Article can the High Court of Madras issue writs for the enforcement of Fundamental Rights as well as ordinary legal rights?',
          questionTa: 'அடிப்படை உரிமைகள் மற்றும் பிற சாதாரண சட்ட உரிமைகளை நிலைநாட்ட சென்னை உயர்நீதிமன்றம் எந்த சரத்தின் கீழ் நீதிப்பேராணைகளை பிறப்பிக்கிறது?',
          options: [
            { key: 'A', textEn: 'Article 32', textTa: 'சரத்து 32' },
            { key: 'B', textEn: 'Article 131', textTa: 'சரத்து 131' },
            { key: 'C', textEn: 'Article 226', textTa: 'சரத்து 226' },
            { key: 'D', textEn: 'Article 143', textTa: 'சரத்து 143' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'C',
          explanationEn: 'Article 226 empowers High Courts to issue writs for Fundamental Rights and any other legal purpose. Article 32 is restricted only to the Supreme Court for Fundamental Rights.',
          explanationTa: 'சரத்து 226 உயர்நீதிமன்றங்களுக்கு அடிப்படை உரிமைகள் மற்றும் பிற சட்ட நோக்கங்களுக்காக பேராணைகளை பிறப்பிக்க அதிகாரம் அளிக்கிறது. சரத்து 32 உச்சநீதிமன்றத்திற்கு மட்டுமே பொருந்தும்.',
          trapWarningEn: 'Classic distractor: Many mark Article 32 assuming the apex remedy, but Article 226 is specifically for High Courts and has a wider legal scope.',
          trapWarningTa: 'சரத்து 32 உச்சநீதிமன்றத்திற்கானதே; உயர்நீதிமன்றத்திற்கு சரத்து 226-ஐ மட்டுமே குறிக்க வேண்டும்.',
          pyqYear: 'TNPSC Group 1 Prelims 2021',
        };

        actionCta = {
          label: isTamil ? '7-படி ஊடாடும் பாடத்தைத் தொடங்கு' : 'Open 7-Step Interactive Lesson',
          action: () => startLearningSession('fundamental-rights'),
        };
      }
      // Module 2: Sangam Eight Anthologies (எட்டுத்தொகை)
      else if (lowerQ.includes('எட்டுத்தொகை') || lowerQ.includes('eight') || lowerQ.includes('anthologies') || lowerQ.includes('unit 8')) {
        responseText = isTamil
          ? `சங்க இலக்கியம் — எட்டுத்தொகை நூல்கள் & வெண்பா சூத்திரம்:
பழம்பாடல் வெண்பா:
"நற்றிணை நல்ல குறுந்தொகை ஐங்குறுநூறு
ஒத்த பதிற்றுப்பத்து ஓங்கு பரிபாடல்
கற்றறிந்தார் ஏத்தும் கலியோடு அகம் புறம் என்று
இத்திறத்த எட்டுத் தொகை."

வகைப்பாடு மற்றும் தேர்வு உண்மைகள்:
• அகம் சார்ந்தவை (5): நற்றிணை, குறுந்தொகை, ஐங்குறுநூறு, கலித்தொகை, அகநானூறு.
• புறம் சார்ந்தவை (2): பதிற்றுப்பத்து, புறநானூறு.
• அகமும் புறமும் கலந்தது (1): பரிபாடல் (இசைப்பாடல்!).`
          : `Sangam Literature — Eight Anthologies (Ettuthogai):
Categorization & Core Commission Facts:
• Agam (Inner Emotional Life / Love - 5): Natrinai, Kurunthogai, Aingurunooru, Kalithogai, Agananooru.
• Puram (Valour, Warfare & Statecraft - 2): Pathitrupathu, Purananooru.
• Mixed (Agam + Puram - 1): Paripaadal.

Key High-Yield Fact:
Paripaadal is the ONLY Sangam text set to structured musical tunes (Pann) that bridges both internal devotional/love themes and external civic descriptions of Madurai and Vaigai.`;

        citation = 'Samacheer Kalvi 11th & 12th General Tamil • Unit 8 Tamil Heritage';
        mnemonic = isTamil
          ? '💡 தேர்வு நினைவுக்குறிப்பு: அகம் = 5, புறம் = 2, இரண்டும் = 1 (பரிபாடல் மட்டுமே இரண்டும்).'
          : '💡 Exam Anchor: 5 Agam + 2 Puram + 1 Mixed (Paripaadal). Remember: "Pari" rides both horses!';
        trapAlert = isTamil
          ? '⚠️ தேர்வுப் பொறி: கலித்தொகையும் இசையோடு பாடக்கூடியது எனினும், அகமும் புறமும் கலந்தது "பரிபாடல்" மட்டுமே!'
          : '⚠️ Examiner Trap: Aspirants often confuse Kalithogai with Paripaadal; both have rhythm, but ONLY Paripaadal treats both Agam and Puram!';

        quiz = {
          questionEn: 'Among the Eight Anthologies (எட்டுத்தொகை), which unique work deals with both Agam (inner life) and Puram (valour), accompanied by musical notations?',
          questionTa: 'எட்டுத்தொகை நூல்களுள் அகப்பொருள் மற்றும் புறப்பொருள் ஆகிய இரண்டையும் ஒருங்கே கொண்டு இசைப்பாடலாக அமைந்துள்ள நூல் எது?',
          options: [
            { key: 'A', textEn: 'Agananooru', textTa: 'அகநானூறு' },
            { key: 'B', textEn: 'Kalithogai', textTa: 'கலித்தொகை' },
            { key: 'C', textEn: 'Paripaadal', textTa: 'பரிபாடல்' },
            { key: 'D', textEn: 'Pathitrupathu', textTa: 'பதிற்றுப்பத்து' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'C',
          explanationEn: 'Paripaadal is the sole text among the Eight Anthologies classified under both Agam and Puram. It contains hymns praising Thirumal, Murugan, and river Vaigai with specified musical tunes.',
          explanationTa: 'எட்டுத்தொகையில் அகமும் புறமும் கலந்த ஒரே நூல் பரிபாடல். இதில் திருமால், முருகன், வைகை ஆறு பற்றிய இசைப்பாடல்கள் இடம்பெற்றுள்ளன.',
          trapWarningEn: 'Kalithogai is purely Agam (staged with dramatic dialogues), whereas Paripaadal combines both.',
          trapWarningTa: 'கலித்தொகை அகம் சார்ந்த நூல் மட்டுமே; இரண்டையும் கொண்டது பரிபாடல்.',
          pyqYear: 'TNPSC Group 2 Prelims 2022',
        };

        actionCta = {
          label: isTamil ? 'அலகு 8 வினாக்களைப் பயிற்சி செய்' : 'Practice Unit 8 PYQs',
          action: () => startPracticeSession({
            mode: 'TOPIC',
            titleEn: 'Unit 8 Sangam Heritage',
            titleTa: 'அலகு 8 சங்க கால வரலாறு',
            subject: 'tamil-society',
            topicId: 'sangam-age-archaeology',
            questionCount: 10,
            timeLimitMinutes: 8,
          }),
        };
      }
      // Module 3: Pardoning Powers: President (Art 72) vs Governor (Art 161)
      else if (lowerQ.includes('governor') || lowerQ.includes('president') || lowerQ.includes('ஆளுநர்') || lowerQ.includes('மன்னிக்கும்') || lowerQ.includes('72') || lowerQ.includes('161')) {
        responseText = isTamil
          ? `குடியரசுத் தலைவர் (சரத்து 72) vs ஆளுநர் (சரத்து 161) மன்னிக்கும் அதிகார ஒப்பீடு:

1. மரண தண்டனை (Death Sentence):
   • குடியரசுத் தலைவர் மட்டுமே மரண தண்டனையை முழுமையாக ரத்து (Pardon) செய்ய முடியும்.
   • ஆளுநர் மரண தண்டனையை நிறுத்தி வைக்கலாம் (Suspend, Remit, Commute) அல்லது குறைக்கலாம், ஆனால் ஒருபோதும் முழுமையாக மன்னிக்க (Pardon) முடியாது!

2. இராணுவ நீதிமன்றத் தண்டனை (Court Martial):
   • குடியரசுத் தலைவருக்கு மட்டுமே அதிகாரம் உண்டு.
   • ஆளுநருக்கு இராணுவ நீதிமன்ற தண்டனைகளில் எந்த அதிகாரமும் இல்லை.

3. சட்ட வரம்பு:
   • குடியரசுத் தலைவர்: மத்திய சட்டங்களின் கீழ் வரும் அனைத்து குற்றங்களுக்கும்.
   • ஆளுநர்: மாநில நிர்வாக வரம்புக்குட்பட்ட சட்டங்களின் குற்றங்களுக்கு மட்டும்.`
          : `President (Art 72) vs Governor (Art 161) Pardoning Powers:

1. Death Sentence Jurisdiction:
   • The President is the SOLE constitutional authority empowered to grant complete PARDON (absolving guilt completely) for a death sentence.
   • The Governor can suspend, remit, or commute a death sentence, but CANNOT completely pardon it!

2. Military Sentences (Court Martial):
   • The President possesses exclusive power over punishments awarded by Court Martial.
   • The Governor has ZERO jurisdiction in military sentences.

3. Scope of Law:
   • President exercises powers across Union Executive laws.
   • Governor exercises powers strictly across State Executive laws.`;

        citation = 'Samacheer Kalvi 10th Civics Unit 2 & 12th Political Science Chapter 3';
        mnemonic = isTamil
          ? '💡 தேர்வுப் பொறி: ஆளுநரால் மரண தண்டனையை ஆயுள் தண்டனையாக குறைக்க (Commute) முடியும், ஆனால் முற்றிலுமாக மன்னிக்க (Pardon) முடியாது!'
          : '💡 Frequent Exam Trap: Governor CAN commute death sentence, but CANNOT pardon it!';
        trapAlert = isTamil
          ? '⚠️ மரண தண்டனை விவகாரத்தில் ஆளுநருக்கு அதிகாரம் உண்டு என பொதுவாக கேட்டால் "சரி", ஆனால் முழு மன்னிப்பு (Pardon) என்றால் குடியரசுத் தலைவர் மட்டுமே!'
          : '⚠️ Trap alert: Governor can commute death to life, but full Pardon is exclusive to President!';

        quiz = {
          questionEn: 'Which of the following statements regarding the Pardoning Power of the Governor under Article 161 is TRUE?',
          questionTa: 'சரத்து 161-இன் கீழ் ஆளுநரின் மன்னிக்கும் அதிகாரம் குறித்த பின்வரும் கூற்றுகளில் எது சரியானது?',
          options: [
            { key: 'A', textEn: 'Governor can completely pardon a death sentence', textTa: 'ஆளுநர் மரண தண்டனையை முழுமையாக மன்னிக்க (Pardon) முடியும்' },
            { key: 'B', textEn: 'Governor has no power over court-martial sentences', textTa: 'ஆளுநருக்கு இராணுவ நீதிமன்றத் தண்டனைகளில் எந்த அதிகாரமும் இல்லை' },
            { key: 'C', textEn: 'Governor\'s pardoning power is wider than President\'s', textTa: 'ஆளுநரின் மன்னிக்கும் அதிகாரம் குடியரசுத் தலைவரை விட பரந்தது' },
            { key: 'D', textEn: 'Governor can pardon offences under Union law', textTa: 'மத்திய சட்டத்தின் கீழ் வரும் குற்றங்களுக்கு ஆளுநர் மன்னிப்பு வழங்கலாம்' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'B',
          explanationEn: 'The Governor has no authority to pardon or commute sentences passed by a Court Martial. That power is exclusively vested in the President under Article 72.',
          explanationTa: 'இராணுவ நீதிமன்றம் விதிக்கும் தண்டனைகளில் ஆளுநருக்கு எந்த அதிகாரமும் இல்லை. அந்த அதிகாரம் குடியரசுத் தலைவருக்கு மட்டுமே உரியது.',
          trapWarningEn: 'Option A is the most chosen distractor: Governor can commute, but never pardon a death sentence.',
          trapWarningTa: 'ஆளுநரால் மரண தண்டனையை குறைக்கலாமே தவிர முழுமையாக மன்னிக்க இயலாது.',
          pyqYear: 'TNPSC Group 1 Prelims 2019',
        };

        actionCta = {
          label: isTamil ? 'ஆட்சியியல் வினாக்களைத் தொடங்கு' : 'Practice Polity PYQs',
          action: () => startPracticeSession({
            mode: 'TOPIC',
            titleEn: 'Executive: President & Governor',
            titleTa: 'நிர்வாகம்: குடியரசுத் தலைவர் & ஆளுநர்',
            subject: 'indian-polity',
            topicId: 'fundamental-rights',
            questionCount: 10,
            timeLimitMinutes: 10,
          }),
        };
      }
      // Module 4: Time & Work (20-Second LCM Unit Method)
      else if (lowerQ.includes('time') || lowerQ.includes('work') || lowerQ.includes('வேலை') || lowerQ.includes('கணிதம்')) {
        responseText = isTamil
          ? `காலம் மற்றும் வேலை — 20-நொடி மீ.சி.ம (LCM) குறுக்குவழி முறை:

எடுத்துக்காட்டு: A ஒரு வேலையை 10 நாட்களில், B அதே வேலையை 15 நாட்களில் முடித்தால், இருவரும் இணைந்து எத்தனை நாட்களில் முடிப்பர்?

1. மொத்த வேலை = 10, 15 இன் மீ.சி.ம = 30 அலகுகள் (Units).
2. ஒரு நாள் செயல்திறன்:
   • A இன் செயல்திறன் = 30 / 10 = 3 அலகுகள்/நாள்.
   • B இன் செயல்திறன் = 30 / 15 = 2 அலகுகள்/நாள்.
3. இருவரும் சேர்ந்த செயல்திறன் = 3 + 2 = 5 அலகுகள்/நாள்.
4. தேவையான நாட்கள் = மொத்த வேலை / செயல்திறன் = 30 / 5 = 6 நாட்கள்!

நேரடி குறுக்குவழி சூத்திரம்: (A × B) / (A + B) = (10 × 15) / 25 = 150 / 25 = 6 நாட்கள்.`
          : `Time & Work — 20-Second LCM Unit Efficiency Method:

Problem: A finishes work in 10 days, B finishes in 15 days. Working together, how many days?

Step 1: Total Work = LCM of (10, 15) = 30 Units.
Step 2: Daily Efficiency:
   • A = 30 / 10 = 3 units/day.
   • B = 30 / 15 = 2 units/day.
Step 3: Combined efficiency = 3 + 2 = 5 units/day.
Step 4: Days required = 30 / 5 = 6 days!

Instant Shortcut Formula: (A × B) / (A + B) = (10 × 15) / 25 = 6 days.`;

        citation = 'TNPSC Aptitude & Mental Ability Syllabus • Samacheer Kalvi 8th Maths Chapter 4';
        mnemonic = isTamil
          ? '💡 நினைவுக்குறிப்பு: பின்னம் போட்டு 1/A + 1/B என கூட்டாமல் எப்போதுமே மீ.சி.ம (LCM) எடுத்து அலகுகளாக மாற்றி விடுங்கள்!'
          : '💡 Golden Rule: Never add fractions 1/A + 1/B. Always use LCM units for zero-mistake speed.';
        trapAlert = isTamil
          ? '⚠️ தேர்வுப் பொறி: 3 பேர் வேலை செய்தால் (A×B×C)/(A+B+C) போடக்கூடாது! மீ.சி.ம முறையே 100% பாதுகாப்பானது!'
          : '⚠️ Trap alert: (A*B*C)/(A+B+C) does NOT work for 3 people! Always use LCM units for 3 or more people.';

        quiz = {
          questionEn: 'If A can complete a task in 12 days and B can finish it in 24 days, how many days will they take working together?',
          questionTa: 'A ஒரு வேலையை 12 நாட்களிலும், B அதே வேலையை 24 நாட்களிலும் செய்து முடித்தால், இருவரும் சேர்ந்து அந்த வேலையை எத்தனை நாட்களில் முடிப்பர்?',
          options: [
            { key: 'A', textEn: '6 days', textTa: '6 நாட்கள்' },
            { key: 'B', textEn: '8 days', textTa: '8 நாட்கள்' },
            { key: 'C', textEn: '18 days', textTa: '18 நாட்கள்' },
            { key: 'D', textEn: '9 days', textTa: '9 நாட்கள்' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'B',
          explanationEn: 'Total Work = LCM(12, 24) = 24 units. A\'s efficiency = 24/12 = 2 units/day. B\'s efficiency = 24/24 = 1 unit/day. Combined = 3 units/day. Days required = 24 / 3 = 8 days.',
          explanationTa: 'மொத்த வேலை = மீ.சி.ம(12, 24) = 24 அலகுகள். A-இன் திறன் = 2 அலகுகள்/நாள். B-இன் திறன் = 1 அலகு/நாள். சேர்ந்த திறன் = 3. நாட்கள் = 24 / 3 = 8 நாட்கள்.',
          trapWarningEn: 'Aspirants often average the days (12+24)/2 = 18 days, which is mathematically completely wrong.',
          trapWarningTa: 'நாட்களைக் கூட்டி இரண்டால் வகுத்து 18 நாட்கள் என தவறாக குறித்து விடாதீர்கள்.',
          pyqYear: 'TNPSC Group 4 2022',
        };

        actionCta = {
          label: isTamil ? 'கணித விரைவு பயிற்சி எடு' : 'Start Aptitude Drill',
          action: () => startPracticeSession({
            mode: 'TOPIC',
            titleEn: 'Aptitude Time & Work Sprint',
            titleTa: 'கணிதம் காலம் & வேலை பயிற்சி',
            subject: 'aptitude',
            topicId: 'time-and-work',
            questionCount: 10,
            timeLimitMinutes: 10,
          }),
        };
      }
      // Module 5: Compound Interest vs Simple Interest (2-Year & 3-Year Difference Shortcuts)
      else if (lowerQ.includes('compound') || lowerQ.includes('கூட்டுவட்டி') || lowerQ.includes('தனிவட்டி') || lowerQ.includes('வட்டி')) {
        responseText = isTamil
          ? `கூட்டுவட்டி vs தனிவட்டி — நேரடி 15-நொடி வேறுபாட்டுச் சூத்திரங்கள்:

1. 2 ஆண்டுகளுக்கான வேறுபாடு (Difference for 2 Years):
   • D = P × (R / 100)²
   • இதில் D = வட்டி வேறுபாடு, P = அசல் (Principal), R = வட்டி விகிதம் (Rate %).

2. 3 ஆண்டுகளுக்கான வேறுபாடு (Difference for 3 Years):
   • D = P × (R / 100)² × [ 3 + (R / 100) ]

முக்கியப் பயன்:
தேர்வில் முழுமையாக தனிவட்டி, கூட்டுவட்டி தனித்தனியாக கணக்கிட தேவையில்லை. இந்த சூத்திரத்தைப் பயன்படுத்தினால் 15 நொடிகளில் தீர்க்கலாம்!`
          : `Compound Interest vs Simple Interest — 15-Second Direct Difference Formulas:

1. Difference for 2 Years:
   • Diff = P × (R / 100)²
   • Where P = Principal, R = Rate of interest per annum.

2. Difference for 3 Years:
   • Diff = P × (R / 100)² × [ 3 + (R / 100) ]

Strategic Exam Insight:
Never compute full CI and SI separately in TNPSC Prelims. Direct substitution saves 5 minutes and prevents complex fractional errors.`;

        citation = 'Samacheer Kalvi 8th Standard Mathematics • Chapter 4 Compound Variation & Interest';
        mnemonic = isTamil
          ? '💡 நினைவுக்குறிப்பு: 2 ஆண்டுகளுக்கு P(R/100)²; 3 ஆண்டுகளுக்கு கூடுதலாக (3 + R/100) காரணியை பெருக்க வேண்டும்.'
          : '💡 Formula Anchor: 2-Year Diff is P(R/100)². For 3-Year, just multiply by (3 + R/100)!';
        trapAlert = isTamil
          ? '⚠️ தேர்வுப் பொறி: அரையாண்டுக்கு ஒருமுறை வட்டி கணக்கிடப்பட்டால் R-ஐ பாதியாகவும் (R/2), காலத்தை இரட்டிப்பாகவும் (2n) மாற்ற வேண்டும்!'
          : '⚠️ Trap alert: If compounded half-yearly, halve the rate (R/2) and double the period (2n) before applying formulas!';

        quiz = {
          questionEn: 'The difference between Compound Interest and Simple Interest on Rs. 5000 at 10% per annum for 2 years is:',
          questionTa: 'ரூ. 5000-க்கு 10% ஆண்டு வட்டி வீதத்தில் 2 ஆண்டுகளுக்கு கிடைக்கும் கூட்டு வட்டிக்கும் தனி வட்டிக்கும் உள்ள வித்தியாசம் யாது?',
          options: [
            { key: 'A', textEn: 'Rs. 50', textTa: 'ரூ. 50' },
            { key: 'B', textEn: 'Rs. 100', textTa: 'ரூ. 100' },
            { key: 'C', textEn: 'Rs. 25', textTa: 'ரூ. 25' },
            { key: 'D', textEn: 'Rs. 55', textTa: 'ரூ. 55' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'A',
          explanationEn: 'Difference = P * (R/100)^2 = 5000 * (10/100)^2 = 5000 * (1/100) = Rs. 50.',
          explanationTa: 'வித்தியாசம் = P * (R/100)² = 5000 * (10/100)² = 5000 * (1/100) = ரூ. 50.',
          trapWarningEn: 'Calculating CI manually often results in Rs. 1050 - Rs. 1000 = Rs. 50, but formula does it in 5 seconds.',
          trapWarningTa: 'நேரடி சூத்திரத்தில் R/100-ஐ வர்க்கப்படுத்தி உடனே விடை காணலாம்.',
          pyqYear: 'TNPSC Combined Engineering 2023',
        };

        actionCta = {
          label: isTamil ? 'வட்டி கணக்குகள் பயிற்சி எடு' : 'Practice Interest Problems',
          action: () => setScreen('practice'),
        };
      }
      // Module 6: Unit 8: Thirukkural Governance & Leadership
      else if (lowerQ.includes('kural') || lowerQ.includes('குறள்') || lowerQ.includes('ஆளுகை') || lowerQ.includes('leadership')) {
        responseText = isTamil
          ? `அலகு 8 — திருக்குறள்: சிறந்த ஆளுகை மற்றும் ஆள்வினை உடைமை:

1. சிறந்த அரசின் ஆறு அங்கங்கள் (குறள் 381 - இறைமாட்சி):
"படை குடி கூழ் அமைச்சு நட்பு அரண் ஆறும்
உடையான் அரசருள் ஏறு."
விளக்கம்: சிறந்த ஆட்சியாளனுக்கு உரிய ஆறு அங்கங்கள்:
• படை (Army)
• குடி (Citizens / Subjects)
• கூழ் (Treasury / Revenue)
• அமைச்சு (Cabinet / Ministers)
• நட்பு (Allies)
• அரண் (Impregnable Fort)

2. மனித விடாமுயற்சியின் பெருமை (குறள் 619 - ஆள்வினை உடைமை):
"தெய்வத்தான் ஆகா தெனினும் முயற்சிதன்
மெய்வருத்தக் கூலி தரும்."
விளக்கம்: விதியால் ஒரு செயல் நிறைவேறாது போனாலும், உடலால் உழைத்த முயற்சி அதற்கான பயனைத் தராமல் போகாது.`
          : `Unit 8 — Thirukkural on Good Governance & Resilient Leadership:

1. Six Limbs of an Ideal Sovereign State (Kural 381 - Chapter: The Majesty of the King):
"Padai Kudi Koozh Amaichu Natpu Aran Aarum
Udaiyaan Arasarul Eru."
Six Pillar Components:
• Padai (Brave Armed Force)
• Kudi (Contented Citizens)
• Koozh (Abundant Wealth / Treasury)
• Amaichu (Wise Council of Ministers)
• Natpu (Trustworthy Allies)
• Aran (Impregnable Fortress)

2. Inevitability of Hard Diligence (Kural 619 - Manly Effort):
"Though fate decree your endeavor should not succeed, diligent bodily toil still yields its guaranteed wages."`;

        citation = 'Samacheer Kalvi 11th & 12th Advanced Tamil • Thirukkural Unit 8';
        mnemonic = isTamil
          ? '💡 நினைவுக்குறிப்பு: அரசுக்கு 6 கண்கள் = படை-குடி-கூழ்-அமைச்சு-நட்பு-அரண்.'
          : '💡 Leadership Hexagon: Army, Citizens, Treasury, Ministers, Allies, Fort.';
        trapAlert = isTamil
          ? '⚠️ தேர்வுப் பொறி: அரசருக்கு உரிய ஆறு உறுப்புகளில் தவம் (Penance) அல்லது கல்வி (Education) இடம்பெறவில்லை!'
          : '⚠️ Trap alert: Penance or religion is NOT one of the six constitutional limbs of the state in Kural 381!';

        quiz = {
          questionEn: 'According to Thiruvalluvar in Kural 381, which of the following is NOT one of the six essential limbs of an ideal government (இறைமாட்சி)?',
          questionTa: 'குறள் 381-இல் திருவள்ளுவர் குறிப்பிடும் சிறந்த அரசின் ஆறு அங்கங்களில் இடம்பெறாதது எது?',
          options: [
            { key: 'A', textEn: 'கூழ் (Abundant Wealth/Revenue)', textTa: 'கூழ் (செல்வம் / நிதி)' },
            { key: 'B', textEn: 'அமைச்சு (Ministers/Cabinet)', textTa: 'அமைச்சு (அமைச்சரவை)' },
            { key: 'C', textEn: 'தவம் (Ascetic Penance)', textTa: 'தவம் (துறவு நிலை)' },
            { key: 'D', textEn: 'அரண் (Impregnable Fort)', textTa: 'அரண் (பாதுகாப்பு கோட்டை)' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'C',
          explanationEn: 'The six limbs explicitly outlined in Kural 381 are Army (படை), Citizens (குடி), Treasury (கூழ்), Ministers (அமைச்சு), Allies (நட்பு), and Fort (அரண்). Penance (தவம்) belongs to ascetic chapters, not statecraft.',
          explanationTa: 'படை, குடி, கூழ், அமைச்சு, நட்பு, அரண் ஆகிய ஆறே அரசின் அங்கங்கள். தவம் என்பது துறவறவியலைச் சேர்ந்தது, அரசவியலைச் சேர்ந்ததல்ல.',
          trapWarningEn: 'Examiners place spiritual virtues to distract candidates who do not know the exact hexagram.',
          trapWarningTa: 'அரசியல் அங்கங்களில் தவம் வராது என்பதை கவனத்தில் கொள்ளவும்.',
          pyqYear: 'TNPSC Group 2 Prelims 2022',
        };

        actionCta = {
          label: isTamil ? 'திருக்குறள் வினாக்களைப் பயில்' : 'Study Thirukkural PYQs',
          action: () => setScreen('learn'),
        };
      }
      // Module 7: Unit 8: Keezhadi Excavations (6th c. BCE Carbon Dating)
      else if (lowerQ.includes('keezhadi') || lowerQ.includes('கீழடி') || lowerQ.includes('excavation') || lowerQ.includes('அகழாய்வு')) {
        responseText = isTamil
          ? `அலகு 8 — கீழடி அகழாய்வு & தமிழ் பண்பாட்டுத் தொன்மை:

1. அமைவிடம் & நதிப் பள்ளத்தாக்கு:
   • சிவகங்கை மாவட்டம், திருப்புவனம் வட்டம், வைகை நதிக்கரை சமவெளி.

2. அறிவியல் காலக்கணிப்பு (Carbon-14 Dating):
   • அமெரிக்காவின் புளோரிடாவில் உள்ள பீட்டா அனாலிடிக் (Beta Analytic) ஆய்வகம் கீழடி மாதிரிகளை கி.மு. 6-ஆம் நூற்றாண்டு (கி.மு. 580) என உறுதிப்படுத்தியது.

3. முக்கிய கண்டுபிடிப்புகள் & TNPSC தேர்வுக் குறிப்புகள்:
   • தமிழ்-பிராமி எழுத்துப் பொறிக்கப்பட்ட மண்பாண்ட ஓடுகள் (எ.கா: குவிரன் ஆதன், ஆதன்).
   • 2600 ஆண்டுகளுக்கு முன்பே சங்கத் தமிழர்கள் எழுத்தறிவு பெற்றிருந்தனர் என்பதை இது மெய்ப்பித்தது.
   • சுடுமண் செங்கல் கட்டுமானங்கள், வடிகால் அமைப்புகள், நெசவுத் தொழிலுக்கான தக்களிகள் (Spindle whorls) மற்றும் சூதுபவளம் (Carnelian beads).`
          : `Unit 8 — Keezhadi Archaeological Excavations:

1. Geographic Location:
   • Sivagangai district, Thiruppuvanam taluk, along the ancient Vaigai River valley.

2. Scientific Dating Breakthrough:
   • Accelerator Mass Spectrometry (AMS) Carbon-14 dating by Beta Analytic (Florida) conclusively dated charcoal and pottery samples to 6th Century BCE (580 BCE).

3. Historical Transformation:
   • Pushed the antiquity of the Sangam Age and Tamil-Brahmi script back by 300 years (pre-dating Ashokan Brahmi).
   • Proved an advanced urbanized trading civilization with drainage networks, brick structures, carnelian beads, and widespread literacy among common folk.`;

        citation = 'Tamil Nadu State Archaeology Department Keezhadi Report • Samacheer Kalvi 9th History';
        mnemonic = isTamil
          ? '💡 நினைவுக்குறிப்பு: கீழடி = வைகை நதி = சிவகங்கை = கிமு 580 (கிமு 6-ஆம் நூற்றாண்டு).'
          : '💡 Core Triad: Vaigai River Basin + Sivagangai District + 580 BCE (6th c. BCE).';
        trapAlert = isTamil
          ? '⚠️ தேர்வுப் பொறி: கீழடி அமைந்திருப்பது மதுரை மாவட்டம் அல்ல; சிவகங்கை மாவட்டம்!'
          : '⚠️ Frequent Trap: Keezhadi is located in Sivagangai district, NOT Madurai district!';

        quiz = {
          questionEn: 'Carbon-14 accelerator mass spectrometry dating of artifacts from the Keezhadi excavation established the antiquity of the Sangam Vaigai civilization to which era?',
          questionTa: 'கீழடி அகழாய்வுப் பொருட்களின் கார்பன்-14 அறிவியல் காலக்கணிப்பு சங்க கால வைகை நாகரிகத்தின் தொன்மையை எந்த காலத்தைச் சேர்ந்தது என நிறுவியுள்ளது?',
          options: [
            { key: 'A', textEn: '3rd Century BCE', textTa: 'கி.மு. 3-ஆம் நூற்றாண்டு' },
            { key: 'B', textEn: '6th Century BCE (580 BCE)', textTa: 'கி.மு. 6-ஆம் நூற்றாண்டு (கி.மு. 580)' },
            { key: 'C', textEn: '1st Century CE', textTa: 'கி.பி. 1-ஆம் நூற்றாண்டு' },
            { key: 'D', textEn: '10th Century BCE', textTa: 'கி.மு. 10-ஆம் நூற்றாண்டு' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'B',
          explanationEn: 'Beta Analytic testing established the samples to 580 BCE (6th century BCE), proving that second urbanization in South India was contemporary with the Gangetic civilization.',
          explanationTa: 'பீட்டா அனாலிடிக் பரிசோதனை முடிவுகள் கீழடி நாகரிகம் கி.மு. 580 (கி.மு. 6-ஆம் நூற்றாண்டு) என உறுதிசெய்தன.',
          trapWarningEn: 'Older school textbooks previously cited 3rd Century BCE before Keezhadi findings revised the chronology.',
          trapWarningTa: 'பழைய பாடப்புத்தகங்களில் கி.மு. 3-ஆம் நூற்றாண்டு எனக் கூறப்பட்டிருந்ததை தற்போதைய கண்டுபிடிப்புகளுடன் குழப்பிக் கொள்ளாதீர்கள்.',
          pyqYear: 'TNPSC Group 1 Prelims 2020',
        };

        actionCta = {
          label: isTamil ? 'அலகு 8 அகழாய்வுகள் வினாக்கள்' : 'Practice Archaeology PYQs',
          action: () => setScreen('practice'),
        };
      }
      // Module 8: Unit 9: Justice Party & 1921 First Communal G.O.
      else if (lowerQ.includes('justice') || lowerQ.includes('நீதிக்கட்சி') || lowerQ.includes('communal') || lowerQ.includes('இடஒதுக்கீடு')) {
        responseText = isTamil
          ? `அலகு 9 — நீதிக்கட்சியின் வரலாறு & 1921 வகுப்புவாரி அரசாணை:

1. தோற்றம் & தொடக்கம்:
   • 1916 நவம்பர் 20 அன்று டாக்டர் சி. நடேசனார், சர் பி. தியாகராய செட்டியார், டாக்டர் டி.எம். நாயர் ஆகியோரால் தென்னிந்திய நல உரிமைச் சங்கம் (SILF) உருவாக்கப்பட்டது.
   • டிசம்பர் 1916-இல் "பிராமணர் அல்லாதோர் அறிக்கை" (Non-Brahmin Manifesto) வெளியிடப்பட்டது.

2. முக்கிய ஆட்சிக் காலம் & சாதனைகள்:
   • 1920 மாண்டேகு-செம்ஸ்போர்டு சீர்திருத்தத் தேர்தலில் வெற்றி பெற்று ஏ. சுப்பராயலு ரெட்டியார் முதல் முதல்வரானார்.
   • பனகல் அரசர் காலத்தில், 1921 செப்டம்பர் 16 அன்று வரலாற்று சிறப்புமிக்க முதல் வகுப்புவாரி அரசாணை (Communal G.O. No. 613) பிறப்பிக்கப்பட்டது.
   • 1921-இல் சென்னை ஆயிரம் விளக்குப் பகுதியில் சர் பி.டி. தியாகராயரால் மதிய உணவுத் திட்டம் முதன்முதலில் தொடங்கப்பட்டது.
   • 1926-இல் இந்து சமய அறநிலையச் சட்டம் இயற்றப்பட்டது.`
          : `Unit 9 — Justice Party & The 1921 Historic First Communal G.O.:

1. Genesis & Manifesto:
   • Founded on 20 November 1916 as the South Indian Liberal Federation (SILF) by Dr. C. Natesa Mudaliar, Sir P. Theagaraya Chetty, and Dr. T.M. Nair.
   • Published the pioneering "Non-Brahmin Manifesto" in December 1916.

2. Governance Milestones:
   • Won the 1920 elections; A. Subbarayalu Reddiar took charge as the first Chief Minister.
   • Under Raja of Panagal's ministry, the historic First Communal Representation G.O. (G.O. No. 613) was issued on September 16, 1921.
   • Midday Meal Scheme was first introduced in Thousand Lights, Madras in 1920–1921 by Sir P. Theagaraya Chetty.
   • Enacted the Hindu Religious Endowments Act in 1926.`;

        citation = 'Samacheer Kalvi 10th Social Science Unit 10 Social Transformation in Tamil Nadu';
        mnemonic = isTamil
          ? '💡 நினைவுக்குறிப்பு: 1916 = நீதிக்கட்சி தொடக்கம், 1920 = முதல் தேர்தல் வெற்றி, 1921 = முதல் இடஒதுக்கீடு அரசாணை & மதிய உணவு திட்டம்.'
          : '💡 Timeline Anchor: 1916 (SILF) -> 1920 (First Ministry) -> 1921 (Communal G.O. + Midday Meal) -> 1926 (Hindu Religious Endowments).';
        trapAlert = isTamil
          ? '⚠️ தேர்வுப் பொறி: நீதிக்கட்சியின் முதல் தலைவர் சர் பி. தியாகராயர் முதல்வர் பதவியை ஏற்க மறுத்தார்; முதல் முதல்வர் ஏ. சுப்பராயலு ரெட்டியார் ஆவார்!'
          : '⚠️ Examiner Trap: Sir P. Theagaraya Chetty declined premiership; A. Subbarayalu Reddiar was the first Chief Minister!';

        quiz = {
          questionEn: 'In which year was the historic First Communal Representation Government Order (Communal G.O.) issued by the Justice Party government in Madras Presidency?',
          questionTa: 'சென்னை மாகாணத்தில் நீதிக்கட்சி அரசால் வரலாற்றுச் சிறப்புமிக்க முதல் வகுப்புவாரி பிரதிநிதித்துவ அரசாணை (Communal G.O.) எந்த ஆண்டு பிறப்பிக்கப்பட்டது?',
          options: [
            { key: 'A', textEn: '1916', textTa: '1916' },
            { key: 'B', textEn: '1921', textTa: '1921' },
            { key: 'C', textEn: '1926', textTa: '1926' },
            { key: 'D', textEn: '1937', textTa: '1937' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'B',
          explanationEn: 'The historic First Communal G.O. (No. 613) was issued on 16 September 1921 during the premiership of Raja of Panagal to ensure proportional representation in public employment.',
          explanationTa: 'பனகல் அரசர் அமைச்சரவையில் 1921 செப்டம்பர் 16 அன்று அரசுப் பணிகளில் இடஒதுக்கீட்டை உறுதிசெய்யும் முதல் வகுப்புவாரி அரசாணை பிறப்பிக்கப்பட்டது.',
          trapWarningEn: '1916 is when the Justice Party was formed; the G.O. was passed in 1921.',
          trapWarningTa: '1916 நீதிக்கட்சி உருவான ஆண்டு; அரசாணை பிறப்பிக்கப்பட்டது 1921-இல்.',
          pyqYear: 'TNPSC Group 2 Prelims 2022',
        };

        actionCta = {
          label: isTamil ? 'நீதிக்கட்சி வினாக்கள் பயிற்சி' : 'Practice Justice Party PYQs',
          action: () => setScreen('practice'),
        };
      }
      // Module 9: Unit 9: Welfare Schemes (Puthumai Penn, Naan Mudhalvan)
      else if (lowerQ.includes('puthumai') || lowerQ.includes('scheme') || lowerQ.includes('புதுமை') || lowerQ.includes('திட்டம்') || lowerQ.includes('முதலமைச்சர்')) {
        responseText = isTamil
          ? `அலகு 9 — தமிழ்நாட்டின் முக்கிய முன்னோடி மக்கள் நல்வாழ்வுத் திட்டங்கள்:

1. மூவலூர் ராமாமிர்தம் அம்மையார் புதுமைப் பெண் திட்டம்:
   • அரசுப் பள்ளிகளில் 6 முதல் 12-ஆம் வகுப்பு வரை பயின்று உயர்கல்வி சேரும் மாணவிகளுக்கு மாதம் ரூ. 1,000 வங்கிக் கணக்கில் நேரடியாக வழங்கப்படுகிறது.
   • குறிக்கோள்: பெண் கல்வியை உயர்த்துதல் மற்றும் குழந்தைத் திருமணங்களைத் தடுத்தல்.

2. நான் முதல்வன் திட்டம்:
   • தமிழ்நாட்டு இளைஞர்களுக்கு நவீன தொழில்நுட்பத் திறன் மற்றும் வேலைவாய்ப்புப் பயிற்சிகளை வழங்கி ஆண்டுதோறும் 10 லட்சம் மாணவர்களைத் தகுதிப்படுத்துதல்.

3. கலைஞர் மகளிர் உரிமைத் திட்டம்:
   • குடும்பத் தலைவிகளுக்கு மாதம் ரூ. 1,000 அடிப்படை உரிமைத் தொகையாக வழங்கப்படும் உலகளாவிய சமூகப் பாதுகாப்புத் திட்டம்.

4. மக்களைத் தேடி மருத்துவம்:
   • தொற்றா நோய்களுக்கான (உயர் ரத்த அழுத்தம், சர்க்கரை நோய்) மருந்துகளை பொதுமக்களின் இல்லங்களுக்கே நேரில் சென்று வழங்கும் முன்னோடித் திட்டம்.`
          : `Unit 9 — Flagship Tamil Nadu Socio-Economic Welfare Schemes:

1. Moovalur Ramamirtham Ammaiyar Puthumai Penn Scheme:
   • Provides Rs. 1,000/month directly to girl students entering undergraduate, diploma, or ITI programs who studied from Standards 6 to 12 in Tamil Nadu Government schools.

2. Naan Mudhalvan Scheme:
   • Flagship skilling initiative training 10 lakh college students annually in emerging technologies (AI, Robotics, Cloud, Data Analytics) and soft skills.

3. Kalaignar Magalir Urimai Thogai:
   • Universal basic income model providing Rs. 1,000/month dignity allowance to eligible female family heads across Tamil Nadu.

4. Makkalai Thedi Maruthuvam:
   • Community doorstep healthcare delivering free essential medicines and screening for non-communicable diseases (hypertension, diabetes) at citizens' doorsteps.`;

        citation = 'Tamil Nadu Government Policy Note on Social Welfare & Women Empowerment';
        mnemonic = isTamil
          ? '💡 தேர்வு நினைவுக்குறிப்பு: புதுமைப் பெண் = மாணவிகள் (6-12 அரசுப் பள்ளி); தமிழ் புதல்வன் = மாணவர்கள் (6-12 அரசுப் பள்ளி).'
          : '💡 Anchor: Puthumai Penn = Girls (6-12 Govt School); Tamizh Puthalvan = Boys (6-12 Govt School).';
        trapAlert = isTamil
          ? '⚠️ தேர்வுப் பொறி: தனியார் பள்ளிகளில் பயின்ற மாணவிகளுக்கு இத்திட்டம் பொருந்தாது; 6 முதல் 12 வரை அரசுப் பள்ளியில் பயின்றிருக்க வேண்டும்!'
          : '⚠️ Trap alert: Private school students are NOT eligible; continuous education from Standards 6 to 12 in Government schools is mandatory!';

        quiz = {
          questionEn: 'Under the \'Moovalur Ramamirtham Ammaiyar Puthumai Penn Scheme\', what is the fundamental eligibility criterion for female students to receive the Rs. 1,000 monthly grant?',
          questionTa: '\'மூவலூர் ராமாமிர்தம் அம்மையார் புதுமைப் பெண் திட்டத்தின்\' கீழ் மாணவிகள் மாதம் ரூ. 1,000 உதவித்தொகை பெற முக்கியமான தகுதி நிபந்தனை எது?',
          options: [
            { key: 'A', textEn: 'Must study in private matriculation schools', textTa: 'தனியார் மெட்ரிகுலேஷன் பள்ளியில் பயின்றிருக்க வேண்டும்' },
            { key: 'B', textEn: 'Must have studied from 6th to 12th standard in Government schools', textTa: '6 முதல் 12-ஆம் வகுப்பு வரை அரசுப் பள்ளிகளில் பயின்றிருக்க வேண்டும்' },
            { key: 'C', textEn: 'Must secure 100% marks in 12th board exams', textTa: '12-ஆம் வகுப்பு பொதுத்தேர்வில் 100% மதிப்பெண் பெற்றிருக்க வேண்டும்' },
            { key: 'D', textEn: 'Applicable only for PhD research scholars', textTa: 'முனைவர் பட்ட ஆய்வு மாணவர்களுக்கு மட்டுமே பொருந்தும்' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'B',
          explanationEn: 'The core statutory condition is continuous schooling in Tamil Nadu Government schools from Standards 6th to 12th.',
          explanationTa: 'தமிழ்நாடு அரசுப் பள்ளிகளில் 6 முதல் 12-ஆம் வகுப்பு வரை தொடர்ந்து பயின்று உயர்கல்வியில் சேர்ந்திருக்க வேண்டும்.',
          trapWarningEn: 'Beware of options asserting family income ceilings or board exam ranks; schooling in government schools is the primary qualifying pillar.',
          trapWarningTa: 'மதிப்பெண் அல்லது வருமான வரம்பை விட, 6-12 அரசுப் பள்ளி கல்வி என்பதே முதன்மை விதியாகும்.',
          pyqYear: 'TNPSC Group 4 2024',
        };

        actionCta = {
          label: isTamil ? 'அலகு 9 திட்டங்கள் வினாக்கள்' : 'Practice Unit 9 Schemes',
          action: () => setScreen('practice'),
        };
      }
      // Module 10: 1806 Vellore Mutiny & Rani Velu Nachiyar
      else if (lowerQ.includes('vellore') || lowerQ.includes('வேலூர்') || lowerQ.includes('velu nachiyar') || lowerQ.includes('நாச்சியார்') || lowerQ.includes('mutiny')) {
        responseText = isTamil
          ? `விடுதலைப் போராட்டம் — 1806 வேலூர் புரட்சி & வீரமங்கை வேலு நாச்சியார்:

1. வீரமங்கை வேலு நாச்சியார் (1730–1796):
   • சிவகங்கை அரசி; ஆங்கிலேயக் கிழக்கிந்திய கம்பெனியை போரில் வென்ற முதல் இந்திய பெண் விடுதலைப் போராளி (1780 - சிப்பாய் புரட்சிக்கு 77 ஆண்டுகளுக்கு முன்பே!).
   • தளபதிகள்: மருது சகோதரர்கள் மற்றும் தாண்டவராயன் பிள்ளை.
   • குயிலி: ஆங்கிலேயரின் ஆயுதக் கிடங்கை அழிக்க தன் உடலில் தீ வைத்துக் கொண்டு வெடிமருந்து கிடங்கில் குதித்த முதல் பெண் தற்கொலைப்படை வீராங்கனை.

2. 1806 வேலூர் புரட்சி (சூலை 10, 1806):
   • 1857-க்கு அரை நூற்றாண்டுக்கு முன்பே வெடித்த முதல் சிப்பாய் கலகம்!
   • உடனடிக் காரணம்: சர் ஜான் கிராடக்கின் புதிய இராணுவ விதிமுறைகள் (அக்னியூ தலைப்பாகை, சிலுவை குறியீடு கொண்ட தோல்பட்டை, நெற்றியில் சாதிக்குறி பூசத் தடை).
   • முதல் பலி: கர்னல் பேன்கோர்ட் (Col. Fancourt).
   • புரட்சியாளர்கள் திப்பு சுல்தானின் மூத்த மகன் ஃபதே ஹைதரை மன்னராக அறிவித்தனர்.
   • ஆற்காட்டிலிருந்து விரைந்து வந்த கர்னல் கில்லஸ்பி (Col. Gillespie) இப்புரட்சியை கொடூரமாக ஒடுக்கினார்.`
          : `Freedom Struggle — 1806 Vellore Mutiny & Queen Velu Nachiyar:

1. Rani Velu Nachiyar (1730–1796):
   • The brave Queen of Sivagangai who defeated the British East India Company in 1780 (77 years before the 1857 Great Revolt!).
   • Aided by Hyder Ali of Mysore and Gopala Nayaker of Virupachi.
   • Commander Kuyili became India\'s first woman suicide bomber, sacrificing herself in the British ammunition depot at Sivagangai.

2. The 1806 Vellore Mutiny (July 10, 1806):
   • First major uprising by Indian sepoys against the British East India Company, preceding 1857 by 50 years.
   • Immediate Catalyst: Commander-in-Chief Sir John Cradock\'s new dress code (Agnew turban with leather cockade, banning caste marks and beards).
   • First casualty: Colonel Fancourt.
   • Rebels proclaimed Tipu Sultan\'s eldest son, Fateh Hyder, as their ruler.
   • Ruthlessly crushed by Colonel Gillespie, who rushed cavalry from Arcot.`;

        citation = 'Samacheer Kalvi 10th Social Science Unit 6 Early Revolts Against British Rule in Tamil Nadu';
        mnemonic = isTamil
          ? '💡 நினைவுக்குறிப்பு: 1806 வேலூர் புரட்சி -> அக்னியூ தலைப்பாகை -> முதலில் இறந்தவர் பேன்கோர்ட் -> ஒடுக்கியவர் கில்லஸ்பி (ஆற்காட்டிலிருந்து வந்தவர்).'
          : '💡 Mutiny Chain: New Turban (Agnew) -> 1st Casualty (Fancourt) -> Proclaimed (Fateh Hyder) -> Suppressor (Gillespie from Arcot).';
        trapAlert = isTamil
          ? '⚠️ தேர்வுப் பொறி: முதலில் கொல்லப்பட்டவர் கர்னல் பேன்கோர்ட்; புரட்சியை அடக்கியவர் கர்னல் கில்லஸ்பி! இருவரையும் மாற்றி தேர்வு செய்யாதீர்கள்!'
          : '⚠️ Examiner Trap: Col. Fancourt was killed first by rebels; Col. Gillespie was the one who arrived from Arcot and crushed it!';

        quiz = {
          questionEn: 'Who commanded the British cavalry that arrived from Arcot and ruthlessly suppressed the Vellore Mutiny on 10th July 1806?',
          questionTa: '1806 சூலை 10 அன்று நடைபெற்ற வேலூர் புரட்சியை ஆற்காட்டிலிருந்து குதிரைப்படையுடன் விரைந்து வந்து கொடூரமாக ஒடுக்கிய பிரிட்டிஷ் தளபதி யார்?',
          options: [
            { key: 'A', textEn: 'Colonel Fancourt', textTa: 'கர்னல் பேன்கோர்ட்' },
            { key: 'B', textEn: 'Colonel Gillespie', textTa: 'கர்னல் கில்லஸ்பி' },
            { key: 'C', textEn: 'Lord William Bentinck', textTa: 'வில்லியம் பெண்டிங் பிரபு' },
            { key: 'D', textEn: 'Sir John Cradock', textTa: 'சர் ஜான் கிராடக்' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'B',
          explanationEn: 'Colonel Robert Rollo Gillespie marched his 19th Light Dragoons from Arcot to Vellore Fort and brutally crushed the sepoy rebellion.',
          explanationTa: 'கர்னல் ராபர்ட் ரோல்லோ கில்லஸ்பி ஆற்காட்டிலிருந்து தன் குதிரைப்படையுடன் வந்து வேலூர் கோட்டைப் புரட்சியை அடக்கினார்.',
          trapWarningEn: 'Colonel Fancourt was the commander who was killed first by the mutineers at dawn.',
          trapWarningTa: 'கர்னல் பேன்கோர்ட் புரட்சியாளர்களால் முதலில் கொல்லப்பட்ட கோட்டைத் தளபதியாவார்.',
          pyqYear: 'TNPSC Group 1 Prelims 2022',
        };

        actionCta = {
          label: isTamil ? 'வேலூர் புரட்சி வினாக்கள் பயிற்சி' : 'Practice Vellore Mutiny PYQs',
          action: () => setScreen('practice'),
        };
      }
      // Module 11: Science & Ecology: Nilgiri Tahr & Project Nilgiri Tahr
      else if (lowerQ.includes('tahr') || lowerQ.includes('வரையாடு') || lowerQ.includes('ecology') || lowerQ.includes('சுற்றுச்சூழல்')) {
        responseText = isTamil
          ? `சுற்றுச்சூழல் & அறிவியல் — வரையாடு & தமிழ்நாடு வரையாடு பாதுகாப்புத் திட்டம்:

1. வரையாடு (Nilgiri Tahr - *Nilgiritragus hylocrius*):
   • தமிழ்நாட்டின் அதிகாரப்பூர்வ மாநில விலங்கு.
   • மேற்குத் தொடர்ச்சி மலையின் சோலை புல்வெளி (Shola-grassland) சுற்றுச்சூழல் அமைப்பில் மட்டுமே வாழும் அபூர்வ காட்டு ஆடு.
   • IUCN தகுதி: அருகிவரும் இனம் (Endangered). வனவிலங்கு பாதுகாப்புச் சட்டம் 1972-இல் அட்டவணை 1-இல் பாதுகாக்கப்படுகிறது.

2. தமிழ்நாடு வரையாடு பாதுகாப்புத் திட்டம் (Project Nilgiri Tahr):
   • தமிழ்நாடு அரசால் 2023 அக்டோபர் 12 அன்று ரூ. 25.14 கோடி மதிப்பீட்டில் தொடங்கப்பட்டது.
   • வரையாடு தினமாக அக்டோபர் 7 அனுசரிக்கப்படுகிறது (புகழ்பெற்ற சூழலியலாளர் டாக்டர் ஈ.ஆர்.சி. டேவிடார் அவர்களின் பிறந்தநாளையொட்டி).
   • முக்குர்த்தி மற்றும் ஆனைமலை தேசிய பூங்காக்களில் ரேடியோ காலர் (Radio-collaring) பொருத்தி கண்காணிக்கப்படுகிறது.`
          : `Science & Environment — State Animal Nilgiri Tahr & Project Nilgiri Tahr:

1. The Nilgiri Tahr (*Nilgiritragus hylocrius*):
   • Official State Animal of Tamil Nadu.
   • Endemic to the Montane Shola-grassland ecosystems of the Western Ghats.
   • Conservation Status: IUCN Red List: Endangered; Schedule I of the Wildlife Protection Act, 1972.

2. Project Nilgiri Tahr:
   • Launched by the Tamil Nadu Government on October 12, 2023 with an outlay of Rs. 25.14 crores.
   • October 7 is celebrated as annual "Nilgiri Tahr Day" in honour of pioneering wildlife biologist Dr. E.R.C. Davidar.
   • Major focus areas: Mukurthi National Park, Anamalai Tiger Reserve, and radio-telemetry collaring studies.`;

        citation = 'Tamil Nadu Environment, Climate Change & Forests Department • Samacheer Kalvi 10th Science';
        mnemonic = isTamil
          ? '💡 தேர்வு நினைவுக்குறிப்பு: அக்டோபர் 7 = வரையாடு தினம் (டேவிடார் பிறந்தநாள்); அக்டோபர் 12 = திட்டம் தொடங்கப்பட்ட நாள்.'
          : '💡 Date Anchor: October 7 is Tahr Day (Davidar birthday); October 12 is Project Launch.';
        trapAlert = isTamil
          ? '⚠️ தேர்வுப் பொறி: வரையாடு நாள் அக்டோபர் 7; திட்டம் தொடங்கப்பட்ட அக்டோபர் 12-உடன் குழப்பிக் கொள்ளாதீர்கள்!'
          : '⚠️ Trap alert: Nilgiri Tahr Day is October 7, while project was launched on October 12!';

        quiz = {
          questionEn: 'On which date does Tamil Nadu observe \'Nilgiri Tahr Day\' every year to commemorate the birthday of wildlife biologist Dr. E.R.C. Davidar?',
          questionTa: 'சுற்றுச்சூழல் அறிஞர் டாக்டர் ஈ.ஆர்.சி. டேவிடாரின் பிறந்தநாளை முன்னிட்டு தமிழ்நாடு அரசு எந்த நாளை ஆண்டுதோறும் \'வரையாடு தினமாக\' கடைப்பிடிக்கிறது?',
          options: [
            { key: 'A', textEn: 'October 7', textTa: 'அக்டோபர் 7' },
            { key: 'B', textEn: 'October 12', textTa: 'அக்டோபர் 12' },
            { key: 'C', textEn: 'June 5', textTa: 'ஜூன் 5' },
            { key: 'D', textEn: 'November 1', textTa: 'நவம்பர் 1' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'A',
          explanationEn: 'October 7 is celebrated as Nilgiri Tahr Day to honour Dr. E.R.C. Davidar, who conducted pioneering census surveys of the mountain ungulate in 1975.',
          explanationTa: '1975-இல் வரையாடுகள் குறித்து முதன்முதலில் ஆய்வு மேற்கொண்ட டாக்டர் ஈ.ஆர்.சி. டேவிடாரின் பிறந்தநாளான அக்டோபர் 7 வரையாடு நாளாகும்.',
          trapWarningEn: 'October 12 was the project launch date in 2023, but October 7 is the dedicated commemorative day.',
          trapWarningTa: 'திட்டம் தொடங்கப்பட்ட அக்டோபர் 12 தேதியை விட அக்டோபர் 7 என்பதே வரையாடு நாளாகும்.',
          pyqYear: 'TNPSC Group 1 Prelims 2024',
        };

        actionCta = {
          label: isTamil ? 'சுற்றுச்சூழல் வினாக்கள் பயிற்சி' : 'Practice Environment PYQs',
          action: () => setScreen('practice'),
        };
      }
      // Module 12: Examiner Traps Masterclass (42nd vs 44th Amendment)
      else if (lowerQ.includes('trap') || lowerQ.includes('பொறி') || lowerQ.includes('amendment') || lowerQ.includes('திருத்தம்')) {
        responseText = isTamil
          ? `TNPSC தேர்வாணையத்தின் முக்கிய தேர்வுப் பொறிகள் — 42 vs 44-வது அரசியலமைப்பு திருத்தங்கள்:

1. சொத்துரிமை நீக்கம் (Deletion of Right to Property):
   • பொறி: பலர் அவசரப்பட்டு 42-வது திருத்தம் (1976) என குறிக்கின்றனர்.
   • உண்மை: சொத்துரிமை அடிப்படை உரிமையிலிருந்து நீக்கப்பட்டு சட்ட உரிமையாக (சரத்து 300A) மாற்றப்பட்டது 44-வது திருத்தச் சட்டம், 1978 (மொரார்ஜி தேசாய் அரசு)!

2. முகப்புரை திருத்தம் (Preamble Amendment):
   • முகப்புரை ஒரே ஒருமுறை மட்டுமே திருத்தப்பட்டுள்ளது — அது 42-வது திருத்தம் 1976 ("சமதர்ம, மதச்சார்பற்ற, ஒருமைப்பாடு" - Socialist, Secular, Integrity சேர்க்கப்பட்டது).

3. அடிப்படைக் கடமைகள் (Fundamental Duties):
   • 42-வது திருத்தம் 1976: 10 அடிப்படைக் கடமைகளை சேர்த்தது (சுவரண் சிங் கமிட்டி).
   • 86-வது திருத்தம் 2002: 11-வது கடமையை (6 முதல் 14 வயது வரை கல்வி வாய்ப்பு) சேர்த்தது.`
          : `Top TNPSC Examiner Traps — 42nd vs 44th Constitutional Amendments:

1. Right to Property Deletion:
   • Trap: Aspirants hastily mark 42nd Amendment (1976).
   • Truth: Right to Property was removed from Fundamental Rights and made an ordinary legal right under Article 300A by the 44th Amendment Act, 1978 (Morarji Desai Government)!

2. Preamble Amendment:
   • The Preamble has been amended ONLY ONCE in history — by the 42nd Amendment Act 1976 (added: Socialist, Secular, Integrity).

3. Fundamental Duties Evolution:
   • 42nd Amendment (1976): Added 10 Fundamental Duties via Swaran Singh Committee.
   • 86th Amendment (2002): Added the 11th Fundamental Duty (education for children aged 6 to 14) under Article 51A(k).`;

        citation = 'TN Samacheer Kalvi 10th Civics & 12th Political Science Chapter 1';
        mnemonic = isTamil
          ? '💡 நினைவுக்குறிப்பு: சொத்துரிமை போனது 4+4=8 (1978-இல் 44-வது திருத்தம்); முகப்புரை திருத்தப்பட்டது 4+2=6 (1976-இல் 42-வது திருத்தம்).'
          : '💡 Number Trick: Property went in 44th (1978: 4+4=8); Preamble altered in 42nd (1976: 4+2=6).';
        trapAlert = isTamil
          ? '⚠️ தேர்வுப் பொறி: "எந்த திருத்தம் சொத்துரிமையை நீக்கியது?" என்ற கேள்விக்கு 42 அல்ல, 44 மட்டுமே சரி!'
          : '⚠️ Trap alert: 42 added things (Mini-Constitution); 44 undone Emergency excesses and removed Property!';

        quiz = {
          questionEn: 'By which Constitutional Amendment Act was the Right to Property deleted from the list of Fundamental Rights and placed under Article 300A as a legal right?',
          questionTa: 'எந்த அரசியலமைப்பு திருத்தச் சட்டத்தின் மூலம் சொத்துரிமை அடிப்படை உரிமைகள் பட்டியலிலிருந்து நீக்கப்பட்டு சரத்து 300A-இன் கீழ் சட்டப்பூர்வ உரிமையாக மாற்றப்பட்டது?',
          options: [
            { key: 'A', textEn: '42nd Amendment Act 1976', textTa: '42-வது திருத்தச் சட்டம் 1976' },
            { key: 'B', textEn: '44th Amendment Act 1978', textTa: '44-வது திருத்தச் சட்டம் 1978' },
            { key: 'C', textEn: '86th Amendment Act 2002', textTa: '86-வது திருத்தச் சட்டம் 2002' },
            { key: 'D', textEn: '91st Amendment Act 2003', textTa: '91-வது திருத்தச் சட்டம் 2003' },
            { key: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
          ],
          correctAnswer: 'B',
          explanationEn: 'The 44th Constitutional Amendment Act 1978 enacted by the Janata Government deleted Article 19(1)(f) and Article 31, making property an ordinary legal right under Article 300A.',
          explanationTa: '1978-ஆம் ஆண்டின் 44-வது அரசியலமைப்பு திருத்தச் சட்டம் சொத்துரிமையை அடிப்படை உரிமைகளிலிருந்து நீக்கி சாதாரண சட்ட உரிமையாக்கியது.',
          trapWarningEn: 'Option A (42nd) is deliberately set by the commission as the primary distractor.',
          trapWarningTa: '42-வது திருத்தம் என்ற ஆப்ஷனை தேர்வாணையம் எப்போதும் முதலாவதாக பொறியாக வைக்கும்.',
          pyqYear: 'TNPSC Group 2 Prelims 2020',
        };

        actionCta = {
          label: isTamil ? 'பிழை குறிப்பேட்டைத் திற' : 'Open Mistake Notebook',
          action: () => setScreen('learn'),
        };
      }
      // Default Fallback with Adaptive Persona Tone
      else {
        responseText = isTamil
          ? `சமச்சீர் கல்வி மற்றும் TNPSC பாடத்திட்ட வழிகாட்டுதல்:
"${query}" தொடர்பான முக்கிய குறிப்புகள்:
1. பாடத்திட்ட முக்கியத்துவம்: இத்தலைப்பு பொது அறிவுப் பிரிவில் தொடர்ந்து வினாக்கள் இடம்பெறும் முக்கிய பகுதியாகும்.
2. தேர்வாணையப் பாணி: நேரடி கோட்பாடுகளை விட, ஒப்பீட்டு வினாக்கள் மற்றும் கூற்று-காரண வினாக்களே அதிகமாக கேட்கப்படுகின்றன.
3. திருப்புதல் முறை: முக்கிய கலைச்சொற்கள் மற்றும் விதிகளை நினைவில் கொண்டு மாதிரி வினாக்களை உடனடியாக பயிற்சி செய்யுங்கள்.`
          : `Academic Guidance on your query:
Regarding "${query}", based on the official TNPSC Samacheer Kalvi syllabus:
1. High-Yield Significance: This area consistently contributes to scoring marks in General Studies.
2. Examiner Pattern: Conceptual clarity and comparative questions are preferred over rote facts.
3. Recommended Strategy: Review the standard textbook chapter and test yourself with active recall MCQs.`;

        citation = 'TNPSC Official Syllabus Blueprint • Samacheer Kalvi Guidelines';
        mnemonic = isTamil ? '💡 சீரான பயிற்சி மற்றும் மீள்பார்வையே தேர்ச்சிக்கான வழி.' : '💡 Consistency & Active Recall is the key to cracking TNPSC.';
        trapAlert = isTamil
          ? '⚠️ வினாவை வாசிக்கும் போது "எது தவறானது" அல்லது "பொருந்தாதது" எனக் கேட்கப்பட்டுள்ளதா என்பதை கவனியுங்கள்!'
          : '⚠️ Always check whether the question asks "Which of the following is NOT correct"!';

        actionCta = {
          label: isTamil ? 'பயிற்சி வினாக்களைத் தொடங்கு' : 'Start Practice Drill',
          action: () => setScreen('practice'),
        };
      }

      const assistantMsg: ChatMessage = {
        id: `ast_${Date.now()}`,
        sender: 'assistant',
        personaId: activePersona,
        lens: teachingLens,
        text: responseText,
        sourceCitation: citation,
        mnemonic,
        trapAlert,
        quiz,
        actionCta,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);

      // Auto-speak if enabled
      if (autoVoiceSpeech) {
        setCurrentSpeakingId(assistantMsg.id);
        teacherVoiceService.speak(assistantMsg.text, isTamil ? 'ta' : 'en');
      }
    }, 450);
  };

  // Grade In-Chat Diagnostic Quiz
  const handleAnswerQuiz = (msgId: string, optionKey: 'A' | 'B' | 'C' | 'D' | 'E', quiz: DiagnosticQuiz) => {
    if (quizResponses[msgId]) return; // already answered

    const isCorrect = optionKey === quiz.correctAnswer;
    setQuizResponses((prev) => ({
      ...prev,
      [msgId]: { selectedOption: optionKey, isCorrect },
    }));

    if (isCorrect) {
      arcadeAudio.play('correct');
      triggerNeonBurst({ count: 36, sound: false });
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  const personaConfig = {
    prof_kalaimagal: {
      nameTa: 'முனைவர் கலைமகள்',
      nameEn: 'Professor Kalaimagal',
      titleTa: 'சமச்சீர் கல்வி மற்றும் வரலாற்று ஆய்வறிஞர்',
      titleEn: 'Senior Academic Historian & Samacheer Kalvi Scholar',
      avatar: '🏛️',
      badgeColor: 'border-[var(--accent-gold)]/50 text-[var(--accent-gold)] bg-[var(--accent-gold)]/15',
    },
    officer_vetrivel: {
      nameTa: 'வெற்றிவேல் இ.ஆ.ப',
      nameEn: 'Officer Vetrivel, IAS',
      titleTa: 'குரூப் 1 முதன்மை வழிகாட்டி & விரைவு தேர்வு உத்தி நிபுணர்',
      titleEn: 'Tactical Prelims Strategist & Rapid Elimination Coach',
      avatar: '⚡',
      badgeColor: 'border-emerald-500/50 text-emerald-400 bg-emerald-500/15',
    },
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] pb-28 pt-6 px-4 max-w-6xl mx-auto flex flex-col page-enter-motion matiks-grid-bg relative">
      {/* 1. Top Header Bar (Codedex 3D) */}
      <div
        className="codedex-card-raised p-4 sm:p-5 mb-5 flex items-center justify-between"
        style={{
          backgroundColor: '#0F172A',
          border: '3px solid #000000',
          boxShadow: '6px 6px 0px #000000',
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              arcadeAudio.play('click');
              teacherVoiceService.stopSpeaking();
              goBack ? goBack() : setScreen('home');
            }}
            className="codedex-btn codedex-btn-dark w-10 h-10 rounded-xl flex items-center justify-center text-gray-200 hover:text-white shrink-0"
            style={{ width: '40px', height: '40px', minWidth: '40px', minHeight: '40px', flexShrink: 0, border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
            aria-label="Back"
          >
            <ArrowLeft size={18} className="stroke-[2.5]" />
          </button>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-headline text-xl sm:text-2xl font-black tracking-tight text-white m-0">
                {isTamil ? 'AI ஆசிரியர் 24/7' : 'AI Teacher 24/7'}
              </h1>
              <span
                className="font-headline text-[10px] font-black px-2.5 py-0.5 rounded-lg bg-emerald-500 text-black flex items-center gap-1.5"
                style={{ border: '1.5px solid #000000', boxShadow: '1.5px 1.5px 0px #000000' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping" />
                ONLINE 24/7
              </span>
            </div>
            <p className="text-xs text-gray-300 font-medium mt-0.5">
              {isTamil
                ? 'சமச்சீர் கல்வி (6-12) & அதிகாரப்பூர்வ TNPSC வினாக்கள் ஆதாரத்துடன் இயங்குகிறது'
                : 'Grounded in Samacheer Kalvi (6th–12th) & Authentic TNPSC PYQs'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Auto voice output toggle */}
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setAutoVoiceSpeech(!autoVoiceSpeech);
            }}
            className={`codedex-btn px-3 py-1.5 text-xs font-headline font-black flex items-center gap-1.5 ${
              autoVoiceSpeech
                ? 'codedex-btn-gold text-black'
                : 'codedex-btn-dark text-gray-300 hover:text-white'
            }`}
            style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
            title={autoVoiceSpeech ? 'Auto-voice ON' : 'Auto-voice OFF'}
          >
            {autoVoiceSpeech ? <Volume2 size={15} className="text-black" /> : <VolumeX size={15} />}
            <span className="hidden sm:inline">{isTamil ? 'தானியங்கி குரல்' : 'Auto Voice'}</span>
          </button>

          {messages.length > 0 && (
            <button
              onClick={() => {
                arcadeAudio.play('click');
                teacherVoiceService.stopSpeaking();
                setMessages([]);
                setQuizResponses({});
                setExpandedQuizzes({});
                setCurrentSpeakingId(null);
              }}
              className="codedex-btn codedex-btn-dark px-3 py-1.5 text-xs text-gray-200 hover:text-white font-headline font-bold flex items-center gap-1.5"
              style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
              title="Clear chat"
            >
              <RefreshCw size={14} className="stroke-[2.5]" />
              <span>{isTamil ? 'புதிய உரையாடல்' : 'New Chat'}</span>
            </button>
          )}

          <button
            data-testid="open-ai-teacher-btn"
            onClick={() => {
              arcadeAudio.play('pop');
              teacherVoiceService.stopSpeaking();
              openAiTeacher({
                entryPoint: 'GLOBAL_ACTION',
                topicId: 'fundamental-rights',
                topicTitle: 'Indian Polity: Core Syllabus & Writs',
                subjectId: 'indian-polity',
              });
            }}
            className="codedex-btn codedex-btn-gold px-3.5 py-1.5 text-xs text-black font-headline font-black flex items-center gap-1.5"
            style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
            title="Launch Fullscreen Voice Modal"
          >
            <Sparkles size={14} className="stroke-[2.5]" />
            <span>{isTamil ? 'குரல் பயிற்றுவிப்பாளர்' : 'Spoken Teacher'}</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              setScreen('settings');
            }}
            className="codedex-btn codedex-btn-dark w-10 h-10 rounded-xl flex items-center justify-center text-gray-300 hover:text-white shrink-0"
            style={{ width: '40px', height: '40px', minWidth: '40px', minHeight: '40px', flexShrink: 0, border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
            aria-label="Settings"
          >
            <SettingsIcon size={18} />
          </button>
        </div>
      </div>

      {/* 2. Main 2-Column Responsive Workspace */}
      <div className="desktop-workspace-grid flex-1 min-h-0">
        {/* =========================================================
            LEFT COLUMN: Persona Selector, Pedagogical Lenses & Presets (Codedex 3D)
            ========================================================= */}
        <div className="flex flex-col gap-4">
          {/* Teacher Persona Card */}
          <div
            className="codedex-card-raised p-5"
            style={{
              backgroundColor: '#0F172A',
              border: '3px solid #000000',
              boxShadow: '6px 6px 0px #000000',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-headline text-[10px] font-black uppercase text-[#FFC759] tracking-widest">
                {isTamil ? 'ஆசிரியர் தேர்வு' : 'AI GURU PERSONA'}
              </span>
              <span
                className="font-headline text-[10px] font-black px-2.5 py-0.5 rounded-lg bg-[#FFC759] text-black"
                style={{ border: '1.5px solid #000000', boxShadow: '1.5px 1.5px 0px #000000' }}
              >
                ACTIVE
              </span>
            </div>

            {/* Persona Switcher Buttons */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <button
                data-qa="persona-kalaimagal"
                onClick={() => handleSwitchPersona('prof_kalaimagal')}
                className={`codedex-btn p-3 rounded-xl flex items-center gap-2.5 text-left transition-all ${
                  activePersona === 'prof_kalaimagal'
                    ? 'codedex-btn-gold text-black'
                    : 'codedex-btn-dark text-gray-300 hover:text-white'
                }`}
                style={{
                  border: '2px solid #000000',
                  boxShadow: activePersona === 'prof_kalaimagal' ? '4px 4px 0px #000000' : '2.5px 2.5px 0px #000000',
                }}
              >
                <span className="text-xl">🏛️</span>
                <div className="min-w-0">
                  <div className="text-xs font-headline font-black truncate">
                    {isTamil ? 'முனைவர் கலைமகள்' : 'Prof. Kalaimagal'}
                  </div>
                  <div className="text-[10px] opacity-80 font-semibold truncate">
                    {isTamil ? 'சமச்சீர் கல்வி' : 'Academic Rigor'}
                  </div>
                </div>
              </button>

              <button
                data-qa="persona-vetrivel"
                onClick={() => handleSwitchPersona('officer_vetrivel')}
                className={`codedex-btn p-3 rounded-xl flex items-center gap-2.5 text-left transition-all ${
                  activePersona === 'officer_vetrivel'
                    ? 'codedex-btn-green text-black'
                    : 'codedex-btn-dark text-gray-300 hover:text-white'
                }`}
                style={{
                  border: '2px solid #000000',
                  boxShadow: activePersona === 'officer_vetrivel' ? '4px 4px 0px #000000' : '2.5px 2.5px 0px #000000',
                }}
              >
                <span className="text-xl">⚡</span>
                <div className="min-w-0">
                  <div className="text-xs font-headline font-black truncate">
                    {isTamil ? 'வெற்றிவேல் இ.ஆ.ப' : 'Officer Vetrivel'}
                  </div>
                  <div className="text-[10px] opacity-80 font-semibold truncate">
                    {isTamil ? 'தேர்வு உத்திகள்' : 'Prelims Tactical'}
                  </div>
                </div>
              </button>
            </div>

            <div
              className="codedex-card p-3 rounded-xl text-[11px] text-gray-200 leading-snug"
              style={{
                backgroundColor: '#1E293B',
                border: '2px solid #000000',
                boxShadow: '2.5px 2.5px 0px #000000',
              }}
            >
              <p className="m-0 font-medium">
                {isTamil ? personaConfig[activePersona].titleTa : personaConfig[activePersona].titleEn}
              </p>
            </div>

            {/* Pedagogical Lenses Selector */}
            <div className="flex flex-col gap-1.5 mt-4">
              <span className="font-headline text-[10px] font-black uppercase text-gray-400 tracking-wider">
                {isTamil ? 'கற்பித்தல் பார்வை' : 'PEDAGOGICAL LENS'}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'DOUBT' as const, labelEn: 'Concepts', labelTa: 'விளக்கம்', icon: '💡' },
                  { id: 'TRAP' as const, labelEn: 'Traps', labelTa: 'பொறிகள்', icon: '⚠️' },
                  { id: 'MNEMONIC' as const, labelEn: 'Mnemonics', labelTa: 'சூத்திரம்', icon: '📝' },
                ].map((m) => {
                  const isSelected = teachingLens === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => {
                        arcadeAudio.play('click');
                        setTeachingLens(m.id);
                      }}
                      className={`codedex-btn p-2 text-xs font-headline font-black rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all ${
                        isSelected
                          ? 'codedex-btn-gold text-black'
                          : 'codedex-btn-dark text-gray-300 hover:text-white'
                      }`}
                      style={{
                        border: '2px solid #000000',
                        boxShadow: isSelected ? '3.5px 3.5px 0px #000000' : '2px 2px 0px #000000',
                      }}
                    >
                      <span className="text-base">{m.icon}</span>
                      <span className="text-[10px]">{isTamil ? m.labelTa : m.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Syllabus Questions Palette (12 Canonical Modules) */}
          <div
            className="codedex-card-raised p-5 flex flex-col flex-1"
            style={{
              backgroundColor: '#0F172A',
              border: '3px solid #000000',
              boxShadow: '6px 6px 0px #000000',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-headline text-[11px] font-black uppercase tracking-wider text-gray-300">
                {isTamil ? 'பாடத்திட்ட கேள்விகள் (12 பிரிவுகள்)' : 'SYLLABUS DOUBT CHIPS (12 MODULES)'}
              </span>
              <span
                className="font-headline text-[10px] font-black px-2 py-0.5 rounded bg-[#FFC759] text-black"
                style={{ border: '1.5px solid #000000', boxShadow: '1.5px 1.5px 0px #000000' }}
              >
                1-Tap
              </span>
            </div>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {SYLLABUS_CHIPS.map((chip, idx) => (
                <div
                  key={idx}
                  data-qa={`syllabus-chip-${idx}`}
                  onClick={() => {
                    arcadeAudio.play('buttonPress');
                    handleSend(isTamil ? chip.queryTa : chip.queryEn);
                  }}
                  className="codedex-card p-2.5 flex items-center gap-2.5 cursor-pointer group transition-all text-xs"
                  style={{
                    backgroundColor: '#141B2D',
                    border: '2px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                  }}
                >
                  <span className="text-base flex-shrink-0">{chip.icon}</span>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <div className="font-headline font-bold text-gray-200 group-hover:text-[#FFC759] transition-colors text-xs leading-normal truncate">
                      {chip.category}
                    </div>
                    <div className="text-[10px] text-gray-400 truncate leading-normal mt-0.5 font-medium">
                      {isTamil ? chip.queryTa : chip.queryEn}
                    </div>
                  </div>
                  <div
                    className="w-6 h-6 rounded-lg bg-[#FFC759] text-black flex items-center justify-center flex-shrink-0 transition-all font-black"
                    style={{ border: '1.5px solid #000000', boxShadow: '1.5px 1.5px 0px #000000' }}
                  >
                    <Zap size={12} className="fill-current" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =========================================================
            RIGHT COLUMN: Interactive Chat Stream & Input Bar (Codedex 3D)
            ========================================================= */}
        <div
          className="codedex-card-raised p-4 sm:p-5 flex flex-col min-h-[580px] relative"
          style={{
            backgroundColor: '#0F172A',
            border: '3px solid #000000',
            boxShadow: '6px 6px 0px #000000',
          }}
        >
          {/* Chat Messages Stream */}
          <div className="flex-1 overflow-y-auto pr-1 mb-4 space-y-4">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center py-10 px-4 h-full">
                {/* 3D Neo-Brutalist Avatar */}
                <div
                  className="w-20 h-20 rounded-2xl bg-[#FFC759] text-black flex items-center justify-center mb-4"
                  style={{ border: '3px solid #000000', boxShadow: '5px 5px 0px #000000' }}
                >
                  <Sparkles size={38} className="text-black stroke-[2.5]" />
                </div>

                <h2 className="font-headline text-xl sm:text-2xl font-black text-white m-0">
                  {isTamil ? 'எந்தவொரு பாடச் சந்தேகத்தையும் கேளுங்கள்' : 'Ask Any TNPSC Syllabus Doubt'}
                </h2>
                <p className="text-xs text-gray-300 max-w-md mt-1 mb-6 leading-relaxed font-medium">
                  {isTamil
                    ? 'சரத்து 32 பேராணைகள், எட்டுத்தொகை, கீழடி, நீதிக்கட்சி, கணிதக் குறுக்குவழிகள் — தமிழ் குரல் விளக்கத்துடன் கற்போம்.'
                    : 'Constitutional writs, Sangam anthologies, Keezhadi archaeology, Justice party, math shortcuts — master all with voice.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-xl">
                  {[
                    { labelEn: 'Article 32 & 226 Writs', labelTa: 'சரத்து 32 பேராணைகள் விளக்கம்', qEn: 'Explain Article 32 Writs with a Tamil mnemonic for TNPSC Prelims.', qTa: 'சரத்து 32 பேராணைகளை எளிய தமிழ் நினைவுக்குறிப்புடன் விளக்குங்கள்.' },
                    { labelEn: 'Keezhadi Archaeological Dating', labelTa: 'கீழடி அகழாய்வு காலக்கணிப்பு', qEn: 'Explain the archaeological findings of Keezhadi and its 6th Century BCE carbon dating.', qTa: 'கீழடி அகழாய்வு சான்றுகள் மற்றும் கிமு 6-ஆம் நூற்றாண்டு கார்பன் காலக்கணிப்பு முக்கியத்துவம் என்ன?' },
                    { labelEn: 'Time & Work 20s Shortcut', labelTa: 'காலம் & வேலை குறுக்குவழி', qEn: 'What is the 20-second shortcut formula for Time & Work problems?', qTa: 'காலம் மற்றும் வேலை கணக்குகளை 20 நொடிகளில் தீர்க்கும் குறுக்குவழி சூத்திரம் என்ன?' },
                    { labelEn: '1806 Vellore Sepoy Mutiny', labelTa: '1806 வேலூர் புரட்சி வரலாறு', qEn: 'Explain the causes, leadership, and suppression of the 1806 Vellore Mutiny.', qTa: '1806 வேலூர் புரட்சியின் காரணங்கள், கலகம் மற்றும் கில்லஸ்பியின் ஒடுக்குமுறை பற்றி விளக்குக.' },
                  ].map((card, i) => (
                    <button
                      key={i}
                      data-qa={`quick-prompt-${i}`}
                      onClick={() => {
                        arcadeAudio.play('buttonPress');
                        handleSend(isTamil ? card.qTa : card.qEn);
                      }}
                      className="codedex-card p-3.5 rounded-xl text-left text-xs font-headline font-bold text-gray-200 hover:text-white flex items-center gap-2 group transition-all"
                      style={{
                        backgroundColor: '#141B2D',
                        border: '2px solid #000000',
                        boxShadow: '3px 3px 0px #000000',
                      }}
                    >
                      <span className="text-amber-400 flex-shrink-0 text-base">💡</span>
                      <span className="flex-1 group-hover:text-[#FFC759] transition-colors">
                        {isTamil ? card.labelTa : card.labelEn}
                      </span>
                      <ChevronRight size={14} className="text-gray-400 group-hover:text-white flex-shrink-0 stroke-[3]" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => {
                  const isSpeakingThis = currentSpeakingId === msg.id;
                  const quizAnswer = quizResponses[msg.id];
                  const isQuizExpanded = expandedQuizzes[msg.id] || false;

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={
                          msg.sender === 'user'
                            ? 'codedex-card p-4 text-white text-xs sm:text-sm font-medium shadow-lg max-w-[85%] leading-relaxed rounded-tr-sm'
                            : 'codedex-card-raised p-4 text-gray-100 text-xs sm:text-sm shadow-xl max-w-[92%] leading-relaxed w-full sm:w-auto rounded-tl-sm'
                        }
                        style={{
                          backgroundColor: msg.sender === 'user' ? '#2A1F08' : '#141B2D',
                          border: msg.sender === 'user' ? '2.5px solid #000000' : '2.5px solid #000000',
                          boxShadow: msg.sender === 'user' ? '4px 4px 0px #000000' : '5px 5px 0px #000000',
                        }}
                      >
                        {/* Assistant Header: Persona Badge & Voice Audio Trigger */}
                        {msg.sender === 'assistant' && (
                          <div
                            className="flex items-center justify-between gap-3 pb-2.5 mb-2.5"
                            style={{ borderBottom: '1.5px solid #1E293B' }}
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-base">
                                {msg.personaId === 'officer_vetrivel' ? '⚡' : '🏛️'}
                              </span>
                              <span className="font-headline text-[11px] font-black text-amber-300">
                                {msg.personaId === 'officer_vetrivel'
                                  ? (isTamil ? 'வெற்றிவேல் இ.ஆ.ப' : 'Officer Vetrivel, IAS')
                                  : (isTamil ? 'முனைவர் கலைமகள்' : 'Prof. Kalaimagal')}
                              </span>
                            </div>

                            {/* Spoken Voice Button */}
                            <button
                              data-qa="voice-speak-btn"
                              onClick={() => handleToggleVoicePlay(msg)}
                              className={`codedex-btn px-2.5 py-1 text-[11px] font-headline font-bold transition-all ${
                                isSpeakingThis
                                  ? 'codedex-btn-gold text-black'
                                  : 'codedex-btn-dark text-gray-300 hover:text-white'
                              }`}
                              style={{ border: '1.5px solid #000000', boxShadow: '2px 2px 0px #000000' }}
                              title={isSpeakingThis ? 'Stop speaking' : 'Read aloud'}
                            >
                              {isSpeakingThis ? (
                                <>
                                  <div className="flex items-center gap-0.5 h-3">
                                    <span className="voice-equalizer-bar" />
                                    <span className="voice-equalizer-bar" />
                                    <span className="voice-equalizer-bar" />
                                    <span className="voice-equalizer-bar" />
                                  </div>
                                  <span>{isTamil ? 'நிறுத்து' : 'Stop Audio'}</span>
                                  <Square size={10} className="fill-current text-black ml-0.5" />
                                </>
                              ) : (
                                <>
                                  <Volume2 size={13} className="text-[#FFC759]" />
                                  <span>{isTamil ? 'வாசி' : 'Speak'}</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}

                        <div className="whitespace-pre-wrap">{msg.text}</div>

                        {/* Samacheer Citation */}
                        {msg.sourceCitation && (
                          <div
                            className="codedex-card mt-3 p-2 font-headline text-[11px] font-black text-[#FFC759] flex items-center gap-1.5"
                            style={{
                              backgroundColor: '#0A0F1D',
                              border: '1.5px solid #000000',
                              boxShadow: '2px 2px 0px #000000',
                            }}
                          >
                            <BookOpen size={13} className="stroke-[2.5]" />
                            <span>{msg.sourceCitation}</span>
                          </div>
                        )}

                        {/* Examiner Trap Warning */}
                        {msg.trapAlert && (
                          <div
                            className="codedex-card mt-2.5 p-3 rounded-xl bg-rose-950/70 text-xs font-headline font-bold text-rose-200 flex items-start gap-2"
                            style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
                          >
                            <ShieldAlert size={16} className="text-rose-400 flex-shrink-0 mt-0.5" />
                            <span>{msg.trapAlert}</span>
                          </div>
                        )}

                        {/* Memory Trick / Mnemonic */}
                        {msg.mnemonic && (
                          <div
                            className="codedex-card mt-2 p-3 rounded-xl bg-[#2A2008] text-xs font-headline font-bold text-amber-200 flex items-start gap-2"
                            style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
                          >
                            <Lightbulb size={16} className="text-[#FFC759] flex-shrink-0 mt-0.5" />
                            <span>{msg.mnemonic}</span>
                          </div>
                        )}

                        {/* Diagnostic Quiz Trigger & Embedded Interactive Card */}
                        {msg.quiz && (
                          <div className="mt-3 pt-3" style={{ borderTop: '1.5px solid #1E293B' }}>
                            {!isQuizExpanded && !quizAnswer ? (
                              <button
                                data-qa="test-understanding-btn"
                                onClick={() => {
                                  arcadeAudio.play('pop');
                                  setExpandedQuizzes((prev) => ({ ...prev, [msg.id]: true }));
                                }}
                                className="codedex-btn codedex-btn-gold w-full py-2.5 px-3 text-xs font-headline font-black text-black flex items-center justify-between group"
                                style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
                              >
                                <div className="flex items-center gap-2">
                                  <Brain size={16} className="text-black stroke-[2.5] animate-pulse" />
                                  <span>{isTamil ? '🧠 எனது புரிதலைச் சோதி (1-வினா மினி தேர்வு)' : '🧠 Test My Understanding (1-Question Sprint)'}</span>
                                </div>
                                <ChevronRight size={14} className="stroke-[3] group-hover:translate-x-1 transition-transform" />
                              </button>
                            ) : (
                              <div
                                className="codedex-card p-4 mt-2"
                                data-qa="diagnostic-quiz-card"
                                style={{
                                  backgroundColor: '#0B0F19',
                                  border: '2px solid #000000',
                                  boxShadow: '4px 4px 0px #000000',
                                }}
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-headline text-[10px] font-black uppercase text-[#FFC759] tracking-wider flex items-center gap-1.5">
                                    <Brain size={14} />
                                    <span>{isTamil ? 'புரிதல் சோதனை வினா' : 'DIAGNOSTIC MINI-QUIZ'}</span>
                                  </span>
                                  <span
                                    className="text-[10px] font-headline font-bold px-2 py-0.5 rounded bg-black/60 text-gray-300 border border-black"
                                  >
                                    {msg.quiz.pyqYear}
                                  </span>
                                </div>

                                <p className="text-xs sm:text-sm font-headline font-bold text-white mb-3">
                                  {isTamil ? msg.quiz.questionTa : msg.quiz.questionEn}
                                </p>

                                {/* Quiz Options */}
                                <div className="space-y-2 mb-3">
                                  {msg.quiz.options.map((opt) => {
                                    const isSelected = quizAnswer?.selectedOption === opt.key;
                                    const isCorrect = opt.key === msg.quiz?.correctAnswer;

                                    let optionBg = '#141B2D';
                                    let optionTextColor = 'text-gray-200';
                                    let optionShadow = '2.5px 2.5px 0px #000000';
                                    let optionBorder = '2px solid #000000';

                                    if (quizAnswer) {
                                      if (isCorrect) {
                                        optionBg = '#064E3B';
                                        optionTextColor = 'text-emerald-100 font-bold';
                                        optionShadow = '3.5px 3.5px 0px #000000';
                                        optionBorder = '2px solid #10B981';
                                      } else if (isSelected && !isCorrect) {
                                        optionBg = '#881337';
                                        optionTextColor = 'text-rose-100 font-bold';
                                        optionShadow = '3.5px 3.5px 0px #000000';
                                        optionBorder = '2px solid #F43F5E';
                                      } else {
                                        optionBg = '#0E1424';
                                        optionTextColor = 'text-gray-500 opacity-50';
                                      }
                                    }

                                    return (
                                      <button
                                        key={opt.key}
                                        data-qa={`quiz-option-${opt.key}`}
                                        disabled={!!quizAnswer}
                                        onClick={() => handleAnswerQuiz(msg.id, opt.key, msg.quiz!)}
                                        className={`codedex-card p-2.5 rounded-xl text-left text-xs font-headline font-bold flex items-center gap-2.5 w-full ${optionTextColor}`}
                                        style={{
                                          backgroundColor: optionBg,
                                          border: optionBorder,
                                          boxShadow: optionShadow,
                                        }}
                                      >
                                        <span
                                          className="w-5 h-5 rounded-md bg-black/40 border border-black flex items-center justify-center font-black text-[11px] flex-shrink-0"
                                        >
                                          {opt.key}
                                        </span>
                                        <span className="flex-1">
                                          {isTamil ? opt.textTa : opt.textEn}
                                        </span>
                                        {quizAnswer && isCorrect && (
                                          <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0 stroke-[2.5]" />
                                        )}
                                        {quizAnswer && isSelected && !isCorrect && (
                                          <XCircle size={16} className="text-rose-400 flex-shrink-0 stroke-[2.5]" />
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>

                                {/* Instant Feedback Explanation */}
                                {quizAnswer && (
                                  <div
                                    className="codedex-card p-3 rounded-xl text-xs space-y-1.5 animate-fadeIn"
                                    style={{
                                      backgroundColor: '#141B2D',
                                      border: '2px solid #000000',
                                      boxShadow: '3px 3px 0px #000000',
                                    }}
                                  >
                                    <div className="flex items-center gap-1.5 font-headline font-black">
                                      {quizAnswer.isCorrect ? (
                                        <span className="text-emerald-400 flex items-center gap-1">
                                          <CheckCircle2 size={14} className="stroke-[2.5]" />
                                          {isTamil ? 'சரியான விடை! அருமை!' : 'Correct Answer! Excellent recall.'}
                                        </span>
                                      ) : (
                                        <span className="text-rose-400 flex items-center gap-1">
                                          <XCircle size={14} className="stroke-[2.5]" />
                                          {isTamil ? `தவறு! சரியான விடை: (${msg.quiz.correctAnswer})` : `Incorrect! Correct option is (${msg.quiz.correctAnswer})`}
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-gray-200 m-0 leading-relaxed font-medium">
                                      {isTamil ? msg.quiz.explanationTa : msg.quiz.explanationEn}
                                    </p>
                                    <div
                                      className="pt-1.5 text-[11px] text-amber-300 font-headline font-bold"
                                      style={{ borderTop: '1px solid #1E293B' }}
                                    >
                                      <span>⚠️ Examiner Trap: </span>
                                      <span>{isTamil ? msg.quiz.trapWarningTa : msg.quiz.trapWarningEn}</span>
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Action CTA */}
                        {msg.actionCta && (
                          <button
                            onClick={() => {
                              arcadeAudio.play('buttonPress');
                              teacherVoiceService.stopSpeaking();
                              msg.actionCta?.action();
                            }}
                            className="codedex-btn codedex-btn-gold w-full mt-3 py-2.5 text-xs font-headline font-black text-black flex items-center justify-center gap-1.5"
                            style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
                          >
                            <span>{msg.actionCta.label}</span>
                            <ChevronRight size={14} className="stroke-[3]" />
                          </button>
                        )}
                      </div>
                      <span className="text-[10px] text-gray-500 mt-1 px-1 font-mono">
                        {msg.timestamp}
                      </span>
                    </div>
                  );
                })}

                {isTyping && (
                  <div
                    className="codedex-card inline-flex items-center gap-2 px-3.5 py-2 text-xs font-headline font-black text-[#FFC759] animate-pulse"
                    style={{
                      backgroundColor: '#0F172A',
                      border: '2px solid #000000',
                      boxShadow: '3px 3px 0px #000000',
                    }}
                  >
                    <Sparkles size={14} className="animate-spin text-[#FFC759]" />
                    <span>{isTamil ? 'AI ஆசிரியர் யோசிக்கிறார்...' : 'AI Teacher is formulating answer...'}</span>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
            )}
          </div>

          {/* Active Voice Listening Banner (Codedex 3D) */}
          {isListeningMic && (
            <div
              data-qa="mic-listening-banner"
              className="codedex-card mb-2 p-2.5 bg-rose-950/80 flex items-center justify-between text-xs animate-pulse"
              style={{ border: '2px solid #000000', boxShadow: '3px 3px 0px #000000' }}
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                <span className="font-headline font-bold text-rose-200">
                  {isTamil ? 'குரலைக் கேட்கிறது... (சந்தேகத்தை தமிழில் அல்லது ஆங்கிலத்தில் பேசுங்கள்)' : 'Listening... Speak your syllabus doubt clearly'}
                </span>
              </div>
              <button
                onClick={handleToggleMic}
                className="codedex-btn codedex-btn-dark px-2.5 py-0.5 text-rose-300 font-headline font-bold text-[10px]"
                style={{ border: '1.5px solid #000000', boxShadow: '1.5px 1.5px 0px #000000' }}
              >
                {isTamil ? 'நிறுத்து' : 'Stop Mic'}
              </button>
            </div>
          )}

          {/* Bottom Fixed Input Pill Bar (Codedex 3D) */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="ai-coach-input-bar codedex-card flex items-center gap-2 p-2.5 transition-all"
            style={{
              backgroundColor: '#0F172A',
              border: '3px solid #000000',
              boxShadow: '5px 5px 0px #000000',
            }}
          >
            {/* Microphone Button */}
            <button
              type="button"
              data-qa="mic-input-btn"
              onClick={handleToggleMic}
              className={`codedex-btn rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                isListeningMic
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'codedex-btn-dark text-gray-300 hover:text-[#FFC759]'
              }`}
              style={{ width: '44px', height: '44px', minWidth: '44px', minHeight: '44px', flexShrink: 0, border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
              title={isListeningMic ? 'Stop microphone' : 'Speak your doubt'}
              aria-label="Microphone Voice Input"
            >
              {isListeningMic ? <MicOff size={18} /> : <Mic size={18} />}
            </button>

            <input
              type="text"
              data-qa="ai-coach-input"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder={
                isListeningMic
                  ? (isTamil ? 'பேசுவது பதிவு செய்யப்படுகிறது...' : 'Recording your doubt...')
                  : (isTamil
                      ? 'பாடச் சந்தேகங்களை இங்கே கேளுங்கள்... (எ.கா: சரத்து 32, கீழடி, வேலூர் புரட்சி)'
                      : 'Ask any syllabus question... (e.g., Article 32 Writs, Keezhadi, 1806 Mutiny)')
              }
              className="flex-1 bg-transparent border-none outline-none px-2 text-xs sm:text-sm text-white placeholder-gray-400 font-medium"
            />

            <button
              type="submit"
              data-qa="ai-coach-send-btn"
              disabled={!inputQuery.trim() || isTyping}
              className={`codedex-btn rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                inputQuery.trim()
                  ? 'codedex-btn-gold text-black'
                  : 'codedex-btn-dark text-gray-500 opacity-50 cursor-not-allowed'
              }`}
              style={{ width: '44px', height: '44px', minWidth: '44px', minHeight: '44px', flexShrink: 0, border: '2px solid #000000', boxShadow: '2px 2px 0px #000000' }}
              aria-label="Send query"
            >
              <Send size={15} className="stroke-[2.5]" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
