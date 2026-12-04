import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Key,
  Home,
  Plus,
  Copy,
  Check,
  Zap,
  Flame,
  Award,
  Trophy,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  Share2,
  Sliders,
  Layers,
  Brain,
  Target,
  Crown,
  Lock,
} from 'lucide-react';
import { BetaAnalyticsService } from '../../services/betaAnalyticsService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

export type GroupPlayTopicId = 'MATH_BLITZ' | 'TAMIL_MEMORY' | 'POLITY_LOGIC' | 'TRAP_PUZZLE';
export type GroupPlayState = 'HUB' | 'JOIN_MODAL' | 'CREATE_MODAL' | 'LOBBY' | 'GROUP_MATCH' | 'PODIUM';

interface RoomPlayer {
  id: string;
  name: string;
  avatar: string;
  isHost: boolean;
  isReady: boolean;
  score: number;
  streak: number;
  correctAnswers: number;
  isBot?: boolean;
}

interface PublicRoom {
  id: string;
  name: string;
  topic: string;
  topicTa: string;
  hostName: string;
  playerCount: number;
  maxPlayers: number;
  mode: string;
}

interface SpeedQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  category: string;
}

const TNPSC_QUESTIONS_POOL: Record<GroupPlayTopicId, SpeedQuestion[]> = {
  MATH_BLITZ: [
    {
      id: 'm1',
      questionEn: 'What is the LCM of 12, 18, and 24?',
      questionTa: '12, 18 மற்றும் 24 ஆகியவற்றின் மீ.சி.ம (LCM) என்ன?',
      optionsEn: ['48', '72', '96', '36'],
      optionsTa: ['48', '72', '96', '36'],
      correctIndex: 1,
      category: 'MENTAL MATH',
    },
    {
      id: 'm2',
      questionEn: 'If A can do a work in 10 days and B in 15 days, in how many days can they complete it together?',
      questionTa: 'A ஒரு வேலையை 10 நாட்களிலும், B 15 நாட்களிலும் முடித்தால், இருவரும் சேர்ந்து எத்தனை நாட்களில் முடிப்பர்?',
      optionsEn: ['5 days', '6 days', '7.5 days', '8 days'],
      optionsTa: ['5 நாட்கள்', '6 நாட்கள்', '7.5 நாட்கள்', '8 நாட்கள்'],
      correctIndex: 1,
      category: 'TIME & WORK',
    },
    {
      id: 'm3',
      questionEn: 'What is 15% of 480?',
      questionTa: '480-ல் 15% எவ்வளவு?',
      optionsEn: ['64', '72', '80', '68'],
      optionsTa: ['64', '72', '80', '68'],
      correctIndex: 1,
      category: 'PERCENTAGE',
    },
    {
      id: 'm4',
      questionEn: 'Find the HCF of 36 and 84.',
      questionTa: '36 மற்றும் 84 ஆகியவற்றின் மீ.பொ.வ (HCF) என்ன?',
      optionsEn: ['6', '12', '18', '24'],
      optionsTa: ['6', '12', '18', '24'],
      correctIndex: 1,
      category: 'HCF SHORTCUT',
    },
    {
      id: 'm5',
      questionEn: 'The ratio of two numbers is 3:4 and their sum is 84. Find the larger number.',
      questionTa: 'இரு எண்களின் விகிதம் 3:4 மற்றும் அவற்றின் கூடுதல் 84 எனில், பெரிய எண் எது?',
      optionsEn: ['36', '48', '52', '60'],
      optionsTa: ['36', '48', '52', '60'],
      correctIndex: 1,
      category: 'RATIO & PROPORTION',
    },
    {
      id: 'm6',
      questionEn: 'Square root of 7056 is:',
      questionTa: '7056-ன் வர்க்கமூலம் என்ன?',
      optionsEn: ['82', '84', '86', '88'],
      optionsTa: ['82', '84', '86', '88'],
      correctIndex: 1,
      category: 'SPEED MATH',
    },
  ],
  TAMIL_MEMORY: [
    {
      id: 't1',
      questionEn: 'Which text begins with the line "நற்றிணை நல்ல குறுந்தொகை ஐங்குறுநூறு"?',
      questionTa: '"நற்றிணை நல்ல குறுந்தொகை ஐங்குறுநூறு" எனத் தொடங்கும் வெண்பா எத்தொகுப்பைக் குறிக்கிறது?',
      optionsEn: ['பத்துப்பாட்டு', 'எட்டுத்தொகை', 'பதினெண்கீழ்க்கணக்கு', 'ஐம்பெருங்காப்பியம்'],
      optionsTa: ['பத்துப்பாட்டு', 'எட்டுத்தொகை', 'பதினெண்கீழ்க்கணக்கு', 'ஐம்பெருங்காப்பியம்'],
      correctIndex: 1,
      category: 'சங்க இலக்கியம்',
    },
    {
      id: 't2',
      questionEn: 'How many Athikarams (Chapters) are in Thirukkural?',
      questionTa: 'திருக்குறளில் உள்ள அதிகாரங்களின் எண்ணிக்கை எத்தனை?',
      optionsEn: ['130', '133', '1330', '108'],
      optionsTa: ['130', '133', '1330', '108'],
      correctIndex: 1,
      category: 'திருக்குறள்',
    },
    {
      id: 't3',
      questionEn: 'Who is affectionately called "தமிழ்த்தாத்தா" (Grandfather of Tamil)?',
      questionTa: '"தமிழ்த்தாத்தா" என்று போற்றப்படுபவர் யார்?',
      optionsEn: ['மறைமலையடிகள்', 'உ.வே. சாமிநாதையர்', 'பாரதியார்', 'திரு.வி.க'],
      optionsTa: ['மறைமலையடிகள்', 'உ.வே. சாமிநாதையர்', 'பாரதியார்', 'திரு.வி.க'],
      correctIndex: 1,
      category: 'தமிழ் அறிஞர்கள்',
    },
    {
      id: 't4',
      questionEn: 'Which poetic meter is used exclusively in Sangam Eight Anthologies like Agananuru?',
      questionTa: 'அகநானூறு, புறநானூறு போன்ற சங்க நூல்களில் பயின்று வரும் பா வகை எது?',
      optionsEn: ['வெண்பா', 'ஆசிரியப்பா (அகவற்பா)', 'கலிப்பா', 'வஞ்சிப்பா'],
      optionsTa: ['வெண்பா', 'ஆசிரியப்பா (அகவற்பா)', 'கலிப்பா', 'வஞ்சிப்பா'],
      correctIndex: 1,
      category: 'யாப்பிலக்கணம்',
    },
  ],
  POLITY_LOGIC: [
    {
      id: 'p1',
      questionEn: 'Which Article of the Indian Constitution is termed the "Heart and Soul" by Dr. B.R. Ambedkar?',
      questionTa: 'அம்பேத்கரால் அரசியலமைப்பின் "இதயம் மற்றும் ஆன்மா" என வர்ணிக்கப்பட்ட சரத்து எது?',
      optionsEn: ['Article 14', 'Article 19', 'Article 21', 'Article 32'],
      optionsTa: ['சரத்து 14', 'சரத்து 19', 'சரத்து 21', 'சரத்து 32'],
      correctIndex: 3,
      category: 'FUNDAMENTAL RIGHTS',
    },
    {
      id: 'p2',
      questionEn: 'Which Constitutional Amendment is known as the "Mini-Constitution"?',
      questionTa: '"குட்டி அரசியலமைப்பு" (Mini-Constitution) என்று அழைக்கப்படும் சட்டத்திருத்தம் எது?',
      optionsEn: ['42nd Amendment (1976)', '44th Amendment (1978)', '73rd Amendment (1992)', '86th Amendment (2002)'],
      optionsTa: ['42வது திருத்தம் (1976)', '44வது திருத்தம் (1978)', '73வது திருத்தம் (1992)', '86வது திருத்தம் (2002)'],
      correctIndex: 0,
      category: 'AMENDMENTS',
    },
    {
      id: 'p3',
      questionEn: 'Who appoints the Advocate General of Tamil Nadu?',
      questionTa: 'தமிழ்நாட்டின் அட்வகேட் ஜெனரலை (Advocate General) நியமிப்பவர் யார்?',
      optionsEn: ['Chief Minister', 'Governor of Tamil Nadu', 'Chief Justice of Madras HC', 'President of India'],
      optionsTa: ['முதலமைச்சர்', 'தமிழ்நாடு ஆளுநர்', 'சென்னை உயர்நீதிமன்ற தலைமை நீதிபதி', 'இந்தியக் குடியரசுத் தலைவர்'],
      correctIndex: 1,
      category: 'STATE EXECUTIVE',
    },
  ],
  TRAP_PUZZLE: [
    {
      id: 'z1',
      questionEn: 'TRAP ALERT: Under Article 226, High Court writ jurisdiction is wider than Supreme Court Article 32 because:',
      questionTa: 'வினா பொறி: சரத்து 32-ஐ விட சரத்து 226-ன் கீழ் உயர்நீதிமன்ற நீதிப்பேராணை வரம்பு விரிவானது, ஏனெனில்:',
      optionsEn: [
        'High Court can issue writs only for Fundamental Rights',
        'High Court can issue writs for Fundamental Rights AND other legal purposes',
        'Supreme Court has no writ powers',
        'High Court orders cannot be appealed',
      ],
      optionsTa: [
        'உயர்நீதிமன்றம் அடிப்படை உரிமைகளுக்கு மட்டுமே பேராணை பிறப்பிக்க முடியும்',
        'அடிப்படை உரிமைகள் மட்டுமின்றி பிற சட்டப்பூர்வ உரிமைகளுக்கும் உயர்நீதிமன்றம் பேராணை பிறப்பிக்கலாம்',
        'உச்சநீதிமன்றத்திற்கு பேராணை அதிகாரம் இல்லை',
        'உயர்நீதிமன்ற ஆணையை மேல்முறையீடு செய்ய முடியாது',
      ],
      correctIndex: 1,
      category: 'EXAMINER TRAP',
    },
    {
      id: 'z2',
      questionEn: 'CHRONOLOGY TRAP: Arrange South Indian Rebellion leaders chronologically:',
      questionTa: 'காலவரிசைப் பொறி: பாளையக்காரர் புரட்சித் தலைவர்களை காலவரிசைப்படுத்துக:',
      optionsEn: [
        'Pooli Thevar → Kattabomman → Dheeran Chinnamalai',
        'Kattabomman → Pooli Thevar → Maruthu Pandiyars',
        'Dheeran Chinnamalai → Velu Nachiyar → Pooli Thevar',
        'Maruthu Pandiyars → Pooli Thevar → Kattabomman',
      ],
      optionsTa: [
        'பூலித்தேவர் → கட்டபொம்மன் → தீரன் சின்னமலை',
        'கட்டபொம்மன் → பூலித்தேவர் → மருது பாண்டியர்கள்',
        'தீரன் சின்னமலை → வேலு நாச்சியார் → பூலித்தேவர்',
        'மருது பாண்டியர்கள் → பூலித்தேவர் → கட்டபொம்மன்',
      ],
      correctIndex: 0,
      category: 'UNIT 8 TRAP',
    },
  ],
};

const DEFAULT_PUBLIC_ROOMS: PublicRoom[] = [
  {
    id: 'TN-4821',
    name: 'Chennai Aspirants Polity Writs Clash',
    topic: 'Indian Polity & Articles',
    topicTa: 'இந்திய அரசியலமைப்பு சரத்துகள்',
    hostName: 'Ananya AIR 8',
    playerCount: 4,
    maxPlayers: 8,
    mode: 'Sprint Duel (60s)',
  },
  {
    id: 'TN-9034',
    name: 'Madurai Sangam Tamil Speed Battle',
    topic: 'General Tamil & Thirukkural',
    topicTa: 'பொதுத்தமிழ் & திருக்குறள்',
    hostName: 'Karthi TN',
    playerCount: 6,
    maxPlayers: 8,
    mode: 'Fastest Fingers',
  },
  {
    id: 'TN-1582',
    name: 'Coimbatore Mental Ability LCM & Time Sprint',
    topic: 'Aptitude & Mental Math',
    topicTa: 'கணிதம் & அறிவுக்கூர்மை',
    hostName: 'Deepa R',
    playerCount: 3,
    maxPlayers: 6,
    mode: 'Sprint Duel (60s)',
  },
];

export const GroupPlayRoomPage: React.FC = () => {
  const { uiLanguage, setScreen, streakDays, xpPoints, addXp, currentUser } = useApp();
  const isTamil = uiLanguage === 'ta';

  // State Management
  const [groupPlayState, setGroupPlayState] = useState<GroupPlayState>('HUB');
  const [activeRoomId, setActiveRoomId] = useState<string>('TN-4821');
  const [roomTitle, setRoomTitle] = useState<string>(
    currentUser ? `${currentUser.name}'s Speed Arena` : "Gurubaran's Speed Arena"
  );
  const [selectedTopic, setSelectedTopic] = useState<GroupPlayTopicId>('MATH_BLITZ');
  const [maxRoomPlayers, setMaxRoomPlayers] = useState<number>(8);
  const [roomCodeInput, setRoomCodeInput] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [userIsReady, setUserIsReady] = useState<boolean>(true);

  // Active Players in Lobby
  const userName = currentUser ? currentUser.name : 'GURUBARAN R C';
  const [roomPlayers, setRoomPlayers] = useState<RoomPlayer[]>([
    {
      id: 'p1',
      name: userName,
      avatar: '👨‍💼',
      isHost: true,
      isReady: true,
      score: 0,
      streak: 0,
      correctAnswers: 0,
    },
    {
      id: 'p2',
      name: 'Kaviya AIR 14',
      avatar: '👩‍🎓',
      isHost: false,
      isReady: true,
      score: 0,
      streak: 0,
      correctAnswers: 0,
      isBot: true,
    },
    {
      id: 'p3',
      name: 'Yashikakola...',
      avatar: '👩‍💻',
      isHost: false,
      isReady: true,
      score: 0,
      streak: 0,
      correctAnswers: 0,
      isBot: true,
    },
    {
      id: 'p4',
      name: 'Abhishekr...',
      avatar: '👨‍🎓',
      isHost: false,
      isReady: false,
      score: 0,
      streak: 0,
      correctAnswers: 0,
      isBot: true,
    },
  ]);

  // Game Engine State
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(60);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [userScore, setUserScore] = useState<number>(0);
  const [comboStreak, setComboStreak] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<'IDLE' | 'CORRECT' | 'WRONG'>('IDLE');
  const [fastestAnswerSec, setFastestAnswerSec] = useState<number>(99);

  const questionStartTimeRef = useRef<number>(Date.now());
  const timerIntervalRef = useRef<any>(null);
  const botIntervalRef = useRef<any>(null);

  const currentQuestions = TNPSC_QUESTIONS_POOL[selectedTopic] || TNPSC_QUESTIONS_POOL.MATH_BLITZ;
  const currentQ = currentQuestions[currentQIndex % currentQuestions.length];

  // Synchronous Timer Countdown
  useEffect(() => {
    if (!isPlaying) return;

    timerIntervalRef.current = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          endDuelGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Dynamic simulated multi-player bot score updates for group duel excitement
    botIntervalRef.current = setInterval(() => {
      setRoomPlayers((prev) =>
        prev.map((player) => {
          if (player.id === 'p1') return player;
          const shouldScore = Math.random() > 0.45;
          if (shouldScore) {
            const increment = 30 + Math.floor(Math.random() * 25);
            return {
              ...player,
              score: player.score + increment,
              streak: player.streak + 1,
              correctAnswers: player.correctAnswers + 1,
            };
          }
          return player;
        })
      );
    }, 2800);

    return () => {
      clearInterval(timerIntervalRef.current);
      clearInterval(botIntervalRef.current);
    };
  }, [isPlaying]);

  const handleStartGroupMatch = () => {
    arcadeAudio.play('buttonPress');
    triggerNeonBurst({ count: 24, sound: false });
    setGroupPlayState('GROUP_MATCH');
    setIsPlaying(true);
    setSecondsRemaining(60);
    setCurrentQIndex(0);
    setUserScore(0);
    setComboStreak(0);
    setSelectedOpt(null);
    setAnswerState('IDLE');
    questionStartTimeRef.current = Date.now();

    // Reset scores
    setRoomPlayers((prev) =>
      prev.map((p) => ({
        ...p,
        score: p.id === 'p1' ? 0 : 20 + Math.floor(Math.random() * 30),
        streak: 0,
        correctAnswers: 0,
      }))
    );
    BetaAnalyticsService.track('PRACTICE_STARTED', 'group-play', selectedTopic);
  };

  const endDuelGame = () => {
    setIsPlaying(false);
    clearInterval(timerIntervalRef.current);
    clearInterval(botIntervalRef.current);

    const bonusXp = Math.max(35, Math.floor(userScore / 10));
    addXp(bonusXp);

    arcadeAudio.play('fanfare');
    triggerNeonBurst({ count: 48, sound: false });

    setGroupPlayState('PODIUM');
  };

  const handleSelectAnswer = (optionIdx: number) => {
    if (selectedOpt !== null || !isPlaying) return;

    setSelectedOpt(optionIdx);
    const timeSpent = (Date.now() - questionStartTimeRef.current) / 1000;
    if (timeSpent < fastestAnswerSec) {
      setFastestAnswerSec(Number(timeSpent.toFixed(1)));
    }

    const isCorrect = optionIdx === currentQ.correctIndex;

    if (isCorrect) {
      setAnswerState('CORRECT');
      const newStreak = comboStreak + 1;
      setComboStreak(newStreak);
      const multiplier = newStreak >= 4 ? 2.0 : newStreak >= 2 ? 1.5 : 1.0;
      const points = Math.round(50 * multiplier);
      const nextUserScore = userScore + points;
      setUserScore(nextUserScore);

      arcadeAudio.play('correct');
      triggerNeonBurst({ count: newStreak >= 3 ? 36 : 18, sound: false });
      if (newStreak >= 3) {
        arcadeAudio.play('fanfare');
      }

      setRoomPlayers((prev) =>
        prev.map((p) =>
          p.id === 'p1'
            ? { ...p, score: nextUserScore, streak: newStreak, correctAnswers: p.correctAnswers + 1 }
            : p
        )
      );
    } else {
      arcadeAudio.play('incorrect');
      setAnswerState('WRONG');
      setComboStreak(0);
      const nextUserScore = Math.max(0, userScore - 10);
      setUserScore(nextUserScore);

      setRoomPlayers((prev) =>
        prev.map((p) =>
          p.id === 'p1' ? { ...p, score: nextUserScore, streak: 0 } : p
        )
      );
    }

    setTimeout(() => {
      setSelectedOpt(null);
      setAnswerState('IDLE');
      setCurrentQIndex((prev) => prev + 1);
      questionStartTimeRef.current = Date.now();
    }, 550);
  };

  const handleAddAIBot = () => {
    if (roomPlayers.length >= maxRoomPlayers) return;
    arcadeAudio.play('pop');
    const botNames = ['Deepa (Coimbatore)', 'Suresh AIR 22', 'Ravi (Trichy)', 'Priya TNPSC', 'Vignesh Madurai'];
    const availableNames = botNames.filter((name) => !roomPlayers.some((p) => p.name === name));
    const chosenName = availableNames[0] || `Aspirant Bot #${roomPlayers.length + 1}`;

    const newBot: RoomPlayer = {
      id: `bot_${Date.now()}`,
      name: chosenName,
      avatar: '🤖',
      isHost: false,
      isReady: true,
      score: 0,
      streak: 0,
      correctAnswers: 0,
      isBot: true,
    };
    setRoomPlayers((prev) => [...prev, newBot]);
  };

  const copyRoomCode = () => {
    arcadeAudio.play('click');
    navigator.clipboard?.writeText(activeRoomId);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const sortedPlayers = [...roomPlayers].sort((a, b) => b.score - a.score);

  return (
    <div
      className="page-enter-motion matiks-grid-bg relative"
      style={{
        minHeight: '100dvh',
        background: 'var(--bg-app, #0C0F14)',
        color: 'var(--text-primary, #FFFFFF)',
        fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
        padding: '24px 28px calc(80px + env(safe-area-inset-bottom, 0px))',
        boxSizing: 'border-box',
      }}
    >
      {/* 1. TOP ACTIVE PEERS & STATS BAR */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          paddingBottom: '20px',
          marginBottom: '28px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          flexWrap: 'wrap',
        }}
      >
        {/* Active Study Buddies Avatars */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', overflowX: 'auto' }}>
          {[
            { name: 'YOU', avatar: '👨‍💼', online: true },
            { name: 'Kaviya AIR 14', avatar: '👩‍🎓', online: true },
            { name: 'Ananya', avatar: '👩‍🏫', online: true },
            { name: 'Karthi TN', avatar: '👨‍🎓', online: true },
            { name: 'Deepa R', avatar: '👩‍💻', online: true },
            { name: 'Suresh', avatar: '👨‍💻', online: true },
          ].map((peer, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <div
                style={{
                  position: 'relative',
                  width: '38px',
                  height: '38px',
                  borderRadius: '12px',
                  backgroundColor: peer.name === 'YOU' ? '#151C33' : '#0E1424',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                  border: peer.name === 'YOU' ? '2.5px solid #3BCA6D' : '2px solid #000000',
                  boxShadow: '2px 2px 0px #000000',
                }}
              >
                {peer.avatar}
                {peer.online && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '-2px',
                      right: '-2px',
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: '#A3E635',
                      border: '2px solid #0C0F14',
                      boxShadow: '0 0 6px #A3E635',
                    }}
                  />
                )}
              </div>
              <span
                style={{
                  fontSize: '9px',
                  fontWeight: 800,
                  color: peer.name === 'YOU' ? '#A3E635' : '#94A3B8',
                  maxWidth: '56px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  letterSpacing: '0.02em',
                }}
              >
                {peer.name}
              </span>
            </div>
          ))}
        </div>

        {/* Currency & Stats Badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            className="btn-3d-dark"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '9999px',
              fontSize: '12px',
              fontWeight: 800,
              fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
            }}
          >
            <span>🪙</span>
            <span>500</span>
          </div>

          <div
            className="btn-3d-dark"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '9999px',
              fontSize: '12px',
              fontWeight: 800,
              fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
            }}
          >
            <Flame size={14} color="#F59E0B" />
            <span>{streakDays || 0}d</span>
          </div>

          <div
            className="btn-3d-dark"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '9999px',
              fontSize: '12px',
              fontWeight: 800,
              fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
            }}
          >
            <span style={{ color: '#38BDF8' }}>💎</span>
            <span>{xpPoints || 0} XP</span>
          </div>
        </div>
      </div>

      {/* 2. GROUP PLAY VIEW CONTAINER */}
      <div style={{ maxWidth: '980px', margin: '0 auto' }}>
        {/* Navigation Breadcrumb & Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '36px' }}>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              if (groupPlayState !== 'HUB') {
                setGroupPlayState('HUB');
                setIsPlaying(false);
              } else {
                setScreen('home');
              }
            }}
            className="btn-3d-dark"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            title="Back"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1
              style={{
                fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
                fontSize: '26px',
                fontWeight: 900,
                letterSpacing: '-0.02em',
                margin: 0,
                color: '#FFFFFF',
              }}
            >
              Play with Friends
            </h1>
            <p style={{ fontSize: '13px', color: '#94A3B8', margin: '4px 0 0' }}>
              Real-time TNPSC Syllabus Speed Duels & Group Battles
            </p>
          </div>
        </div>

        {/* =========================================================
            STATE A: HUB (Join / Create Room Cards)
            ========================================================= */}
        {groupPlayState === 'HUB' && (
          <div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                maxWidth: '620px',
                margin: '0 auto',
              }}
            >
              {/* CARD 1: JOIN EXISTING ROOM */}
              <div
                role="button"
                tabIndex={0}
                data-testid="join-existing-room-card"
                onClick={() => {
                  arcadeAudio.play('click');
                  setGroupPlayState('JOIN_MODAL');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    arcadeAudio.play('click');
                    setGroupPlayState('JOIN_MODAL');
                  }
                }}
                className="codedex-card"
                style={{
                  borderRadius: '20px',
                  padding: '24px 28px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <h2
                    style={{
                      fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
                      fontSize: '18px',
                      fontWeight: 900,
                      letterSpacing: '-0.01em',
                      color: '#FFFFFF',
                      margin: '0 0 6px',
                      textTransform: 'uppercase',
                    }}
                  >
                    JOIN EXISTING ROOM
                  </h2>
                  <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 500 }}>
                    Friends already studying?
                  </div>
                  <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 500 }}>
                    Join with a Room ID.
                  </div>
                </div>

                {/* Key badge icon */}
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    backgroundColor: '#0B101E',
                    border: '2px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFC759',
                    fontSize: '26px',
                  }}
                >
                  🔑
                </div>
              </div>

              {/* CARD 2: CREATE ROOM */}
              <div
                role="button"
                tabIndex={0}
                data-testid="create-room-card"
                onClick={() => {
                  arcadeAudio.play('click');
                  setGroupPlayState('CREATE_MODAL');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    arcadeAudio.play('click');
                    setGroupPlayState('CREATE_MODAL');
                  }
                }}
                className="codedex-card"
                style={{
                  borderRadius: '20px',
                  padding: '24px 28px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <h2
                    style={{
                      fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
                      fontSize: '18px',
                      fontWeight: 900,
                      letterSpacing: '-0.01em',
                      color: '#FFFFFF',
                      margin: '0 0 6px',
                      textTransform: 'uppercase',
                    }}
                  >
                    CREATE ROOM
                  </h2>
                  <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 500 }}>
                    No Room ID?
                  </div>
                  <div style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 500 }}>
                    Create one and invite friends.
                  </div>
                </div>

                {/* House + 8+ badge icon */}
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    backgroundColor: '#0B101E',
                    border: '2px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFC759',
                    fontSize: '24px',
                    position: 'relative',
                  }}
                >
                  <span>🏠</span>
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '6px',
                      right: '6px',
                      fontSize: '9px',
                      fontWeight: 900,
                      color: '#000000',
                      backgroundColor: '#3BCA6D',
                      border: '1.5px solid #000000',
                      padding: '1px 4px',
                      borderRadius: '4px',
                    }}
                  >
                    8+
                  </span>
                </div>
              </div>
            </div>

            {/* LIVE PUBLIC ASPIRANT ROOMS */}
            <div style={{ marginTop: '54px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginBottom: '18px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: '#3BCA6D',
                      boxShadow: '0 0 10px #3BCA6D',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
                      fontSize: '14px',
                      fontWeight: 800,
                      letterSpacing: '0.04em',
                      color: '#FFFFFF',
                    }}
                  >
                    LIVE PUBLIC ASPIRANT ROOMS
                  </span>
                </div>
                <span style={{ fontSize: '12px', color: '#94A3B8' }}>
                  Quick Join &amp; Duel with Active TNPSC Aspirants
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {DEFAULT_PUBLIC_ROOMS.map((pubRoom) => (
                  <div
                    key={pubRoom.id}
                    className="codedex-card"
                    style={{
                      borderRadius: '16px',
                      padding: '18px 22px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
                            fontWeight: 800,
                            fontSize: '15px',
                            color: '#FFFFFF',
                          }}
                        >
                          {pubRoom.name}
                        </span>
                        <span
                          className="codedex-pill"
                          style={{
                            fontSize: '10px',
                            fontWeight: 900,
                            backgroundColor: '#151C33',
                            color: '#3BCA6D',
                            letterSpacing: '0.04em',
                          }}
                        >
                          {pubRoom.id}
                        </span>
                      </div>
                      <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '4px' }}>
                        Host: {pubRoom.hostName} • Topic: {pubRoom.topic}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ fontSize: '12px', color: '#3BCA6D', fontWeight: 800 }}>
                        {pubRoom.playerCount}/{pubRoom.maxPlayers} Players
                      </div>
                      <button
                        onClick={() => {
                          arcadeAudio.play('click');
                          setActiveRoomId(pubRoom.id);
                          setRoomTitle(pubRoom.name);
                          setGroupPlayState('LOBBY');
                        }}
                        className="codedex-btn codedex-btn-green"
                        style={{
                          padding: '8px 18px',
                          borderRadius: '10px',
                          fontSize: '12px',
                          fontWeight: 900,
                          cursor: 'pointer',
                        }}
                      >
                        Join Lobby
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================
            STATE B: JOIN MODAL
            ========================================================= */}
        {groupPlayState === 'JOIN_MODAL' && (
          <div
            className="codedex-card-raised"
            style={{
              maxWidth: '480px',
              margin: '0 auto',
              borderRadius: '20px',
              padding: '32px 28px',
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
                fontSize: '20px',
                fontWeight: 900,
                marginBottom: '8px',
                color: '#FFFFFF',
              }}
            >
              JOIN WITH ROOM ID
            </h2>
            <p style={{ fontSize: '13px', color: '#94A3B8', marginBottom: '24px' }}>
              Enter the 6-character room code shared by your study circle or peer.
            </p>

            <div style={{ marginBottom: '20px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '11px',
                  fontWeight: 800,
                  color: 'rgba(255, 255, 255, 0.7)',
                  marginBottom: '8px',
                  letterSpacing: '0.04em',
                }}
              >
                ROOM CODE
              </label>
              <input
                type="text"
                placeholder="e.g. TN-4821"
                value={roomCodeInput}
                onChange={(e) => setRoomCodeInput(e.target.value.toUpperCase())}
                style={{
                  width: '100%',
                  backgroundColor: '#0B101E',
                  border: '2.5px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  color: '#FFFFFF',
                  fontSize: '16px',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '11px', color: '#94A3B8' }}>Try Demo Codes:</span>
              {['TN-4821', 'TN-9034', 'TN-1582'].map((code) => (
                <button
                  key={code}
                  onClick={() => {
                    arcadeAudio.play('click');
                    setRoomCodeInput(code);
                  }}
                  style={{
                    background: '#151C33',
                    border: '1.5px solid #000000',
                    borderRadius: '6px',
                    color: '#3BCA6D',
                    fontSize: '11px',
                    fontWeight: 900,
                    cursor: 'pointer',
                    padding: '2px 8px',
                  }}
                >
                  {code}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  setGroupPlayState('HUB');
                }}
                className="codedex-btn codedex-btn-dark"
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '12px',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (roomCodeInput.trim()) {
                    arcadeAudio.play('buttonPress');
                    setActiveRoomId(roomCodeInput.trim());
                    setGroupPlayState('LOBBY');
                  }
                }}
                className="codedex-btn codedex-btn-green"
                style={{
                  flex: 2,
                  backgroundColor: '#A3E635',
                  border: 'none',
                  borderBottom: '3px solid #365314',
                  color: '#0B0B0D',
                  padding: '12px',
                  borderRadius: '12px',
                  fontWeight: 900,
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(163, 230, 53, 0.35)',
                }}
              >
                Enter Room Lobby
              </button>
            </div>
          </div>
        )}

        {/* =========================================================
            STATE C: CREATE MODAL
            ========================================================= */}
        {groupPlayState === 'CREATE_MODAL' && (
          <div
            className="codedex-card-raised"
            style={{
              maxWidth: '540px',
              margin: '0 auto',
              borderRadius: '20px',
              padding: '32px 28px',
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
                fontSize: '20px',
                fontWeight: 900,
                marginBottom: '8px',
                color: '#FFFFFF',
              }}
            >
              CREATE GROUP PLAY ROOM
            </h2>
            <p style={{ fontSize: '13px', color: '#94A3B8', marginBottom: '24px' }}>
              Configure your room settings, choose syllabus topic, and invite friends.
            </p>

            {/* Room Title */}
            <div style={{ marginBottom: '18px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '11px',
                  fontWeight: 800,
                  color: 'rgba(255, 255, 255, 0.7)',
                  marginBottom: '8px',
                  letterSpacing: '0.04em',
                }}
              >
                ROOM NAME
              </label>
              <input
                type="text"
                value={roomTitle}
                onChange={(e) => setRoomTitle(e.target.value)}
                style={{
                  width: '100%',
                  backgroundColor: '#0B101E',
                  border: '2.5px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontWeight: 700,
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {/* Topic Selector */}
            <div style={{ marginBottom: '18px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '11px',
                  fontWeight: 800,
                  color: 'rgba(255, 255, 255, 0.7)',
                  marginBottom: '8px',
                  letterSpacing: '0.04em',
                }}
              >
                TOPIC / SYLLABUS
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                {[
                  { id: 'MATH_BLITZ', label: 'Mental Math & LCM', icon: '🧮' },
                  { id: 'TAMIL_MEMORY', label: 'General Tamil Literature', icon: '📜' },
                  { id: 'POLITY_LOGIC', label: 'Polity Writs & Articles', icon: '🏛️' },
                  { id: 'TRAP_PUZZLE', label: 'Unit 8 & Trap Puzzles', icon: '🧩' },
                ].map((top) => {
                  const isSel = selectedTopic === top.id;
                  return (
                    <button
                      type="button"
                      key={top.id}
                      onClick={() => {
                        arcadeAudio.play('click');
                        setSelectedTopic(top.id as GroupPlayTopicId);
                      }}
                      className="codedex-card"
                      style={{
                        padding: '12px 14px',
                        borderRadius: '12px',
                        backgroundColor: isSel ? '#151C33' : '#0B101E',
                        border: isSel ? '2.5px solid #3BCA6D' : '2px solid #000000',
                        color: isSel ? '#3BCA6D' : '#FFFFFF',
                        fontSize: '12px',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{ fontSize: '16px' }}>{top.icon}</span>
                      <span>{top.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Max Players */}
            <div style={{ marginBottom: '24px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '11px',
                  fontWeight: 800,
                  color: 'rgba(255, 255, 255, 0.7)',
                  marginBottom: '8px',
                  letterSpacing: '0.04em',
                }}
              >
                PLAYER CAPACITY
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '10px' }}>
                {[2, 4, 6, 8].map((cap) => {
                  const isCapSel = maxRoomPlayers === cap;
                  return (
                    <button
                      key={cap}
                      onClick={() => {
                        arcadeAudio.play('click');
                        setMaxRoomPlayers(cap);
                      }}
                      className={`codedex-btn ${isCapSel ? 'codedex-btn-green' : 'codedex-btn-dark'}`}
                      style={{
                        padding: '10px 6px',
                        borderRadius: '10px',
                        color: isCapSel ? '#000000' : '#FFFFFF',
                        fontSize: '12px',
                        fontWeight: 900,
                        cursor: 'pointer',
                      }}
                    >
                      {cap} Players
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  setGroupPlayState('HUB');
                }}
                className="codedex-btn codedex-btn-dark"
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '12px',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                data-testid="create-and-enter-lobby-btn"
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  const newCode = `TN-${Math.floor(1000 + Math.random() * 9000)}`;
                  setActiveRoomId(newCode);
                  setGroupPlayState('LOBBY');
                }}
                className="codedex-btn codedex-btn-green"
                style={{
                  flex: 2,
                  padding: '12px',
                  borderRadius: '12px',
                  fontWeight: 900,
                  cursor: 'pointer',
                }}
              >
                Create &amp; Enter Lobby
              </button>
            </div>
          </div>
        )}

        {/* =========================================================
            STATE D: ROOM LOBBY
            ========================================================= */}
        {groupPlayState === 'LOBBY' && (
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            {/* Room Info Header */}
            <div
              className="codedex-card-raised"
              style={{
                borderRadius: '18px',
                padding: '24px 28px',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                  <span
                    className="codedex-pill"
                    style={{
                      fontSize: '11px',
                      fontWeight: 900,
                      backgroundColor: '#3BCA6D',
                      color: '#000000',
                      letterSpacing: '0.08em',
                      fontFamily: 'Space Grotesk, sans-serif',
                    }}
                  >
                    ROOM LOBBY
                  </span>
                  <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.7)', fontWeight: 600 }}>
                    ⚡ 60s Sprint • {selectedTopic.replace('_', ' ')}
                  </span>
                </div>
                <h2 style={{ fontSize: '22px', fontWeight: 900, margin: 0, color: '#FFFFFF', fontFamily: 'Space Grotesk, sans-serif' }}>
                  {roomTitle}
                </h2>
              </div>

              {/* Room Code with Copy */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    backgroundColor: '#0B101E',
                    border: '2px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                    borderRadius: '12px',
                    padding: '8px 16px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 800, letterSpacing: '0.06em' }}>
                    ROOM CODE
                  </div>
                  <div style={{ fontSize: '17px', fontWeight: 900, color: '#3BCA6D', letterSpacing: '0.08em', fontFamily: 'JetBrains Mono, monospace' }}>
                    {activeRoomId}
                  </div>
                </div>

                <button
                  onClick={copyRoomCode}
                  className="codedex-btn codedex-btn-dark"
                  style={{
                    color: copiedCode ? '#3BCA6D' : '#FFFFFF',
                    borderRadius: '12px',
                    padding: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  title="Copy Room ID"
                >
                  {copiedCode ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
            </div>

            {/* Players Grid */}
            <div style={{ marginBottom: '28px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px',
                }}
              >
                <div style={{ fontSize: '14px', fontWeight: 900, color: '#FFFFFF', fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '0.04em' }}>
                  PLAYERS IN LOBBY ({roomPlayers.length}/{maxRoomPlayers})
                </div>
                <button
                  data-testid="add-ai-bot-btn"
                  onClick={handleAddAIBot}
                  disabled={roomPlayers.length >= maxRoomPlayers}
                  className="btn-3d-dark"
                  style={{
                    border: '1px solid rgba(163, 230, 53, 0.4)',
                    color: '#A3E635',
                    borderRadius: '10px',
                    padding: '8px 14px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: roomPlayers.length >= maxRoomPlayers ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    opacity: roomPlayers.length >= maxRoomPlayers ? 0.5 : 1,
                    borderBottom: '3px solid #0e0e16',
                  }}
                >
                  <span>🤖</span>
                  <span>+ Add AI Aspirant Bot</span>
                </button>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                  gap: '14px',
                }}
              >
                {roomPlayers.map((player) => (
                  <div
                    key={player.id}
                    className="codedex-card"
                    style={{
                      border: player.isHost
                        ? '2.5px solid #FFC759'
                        : '2.5px solid #000000',
                      borderRadius: '16px',
                      padding: '18px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '12px',
                      position: 'relative',
                    }}
                  >
                    {player.isHost && (
                      <span
                        className="codedex-pill"
                        style={{
                          position: 'absolute',
                          top: '10px',
                          left: '10px',
                          fontSize: '10px',
                          fontWeight: 900,
                          color: '#000000',
                          backgroundColor: '#FFC759',
                          padding: '2px 6px',
                          letterSpacing: '0.04em',
                        }}
                      >
                        👑 HOST
                      </span>
                    )}

                    <div
                      style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '50%',
                        backgroundColor: '#0B101E',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '24px',
                        border: '2px solid #000000',
                        boxShadow: '2px 2px 0px #000000',
                      }}
                    >
                      {player.avatar}
                    </div>

                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '13px', fontWeight: 800, color: '#FFFFFF', marginBottom: '4px' }}>
                        {player.name}
                      </div>
                      <div
                        className="codedex-pill"
                        style={{
                          fontSize: '10px',
                          fontWeight: 900,
                          padding: '3px 8px',
                          backgroundColor: player.isReady ? '#3BCA6D' : '#151C33',
                          color: player.isReady ? '#000000' : '#94A3B8',
                          display: 'inline-block',
                        }}
                      >
                        {player.isReady ? '✅ READY' : '⏳ WAITING'}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Empty slots */}
                {Array.from({ length: Math.max(0, maxRoomPlayers - roomPlayers.length) }).map((_, idx) => (
                  <div
                    role="button"
                    tabIndex={0}
                    key={idx}
                    onClick={copyRoomCode}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        copyRoomCode();
                      }
                    }}
                    className="codedex-card"
                    style={{
                      border: '2.5px dashed #334155',
                      backgroundColor: '#0B101E',
                      borderRadius: '16px',
                      padding: '18px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: '140px',
                      gap: '8px',
                      cursor: 'pointer',
                      color: '#94A3B8',
                    }}
                  >
                    <Plus size={22} color="#94A3B8" />
                    <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.04em' }}>Invite Slot</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Controls */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
              <button
                onClick={() => {
                  arcadeAudio.play('toggle');
                  setUserIsReady((prev) => !prev);
                }}
                className={`codedex-btn ${userIsReady ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                style={{
                  flex: '1 1 160px',
                  padding: '14px',
                  borderRadius: '12px',
                  fontWeight: 900,
                  cursor: 'pointer',
                  fontSize: '13px',
                }}
              >
                {userIsReady ? '✅ You are Ready' : 'Set Ready'}
              </button>

              <button
                data-testid="start-group-duel-btn"
                onClick={handleStartGroupMatch}
                className="codedex-btn codedex-btn-green"
                style={{
                  flex: '2 1 220px',
                  borderRadius: '12px',
                  padding: '14px',
                  fontWeight: 900,
                  fontSize: '14px',
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                <Zap size={18} fill="#000000" />
                <span>START GROUP DUEL NOW</span>
              </button>
            </div>
          </div>
        )}

        {/* =========================================================
            STATE E: LIVE GROUP DUEL MATCH
            ========================================================= */}
        {groupPlayState === 'GROUP_MATCH' && (
          <div style={{ maxWidth: '960px', margin: '0 auto' }}>
            {/* Timer & Multiplier Bar */}
            <div
              className="codedex-card"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                marginBottom: '20px',
                padding: '14px 20px',
                borderRadius: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Clock size={18} color="#3BCA6D" />
                <span style={{ fontSize: '22px', fontWeight: 900, color: '#3BCA6D', fontFamily: 'JetBrains Mono, monospace' }}>
                  {secondsRemaining}s
                </span>
                <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800, letterSpacing: '0.06em' }}>
                  REMAINING
                </span>
                <button
                  data-testid="finish-match-btn"
                  onClick={endDuelGame}
                  className="codedex-btn codedex-btn-dark"
                  style={{
                    borderRadius: '8px',
                    color: '#E2E8F0',
                    fontSize: '11px',
                    padding: '4px 10px',
                    cursor: 'pointer',
                    fontWeight: 800,
                  }}
                  title="Finish Match"
                >
                  Finish
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span
                  className="codedex-pill"
                  style={{
                    fontSize: '12px',
                    fontWeight: 900,
                    color: '#000000',
                    backgroundColor: '#FFC759',
                  }}
                >
                  {comboStreak >= 4 ? '🔥 2.0x GODLIKE' : comboStreak >= 2 ? '⚡ 1.5x FLOW' : '1.0x NORMAL'}
                </span>
                <div
                  className="codedex-pill"
                  style={{
                    backgroundColor: '#3BCA6D',
                    fontSize: '14px',
                    fontWeight: 900,
                    color: '#000000',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  {userScore} PTS
                </div>
              </div>
            </div>

            {/* Battle Layout: Question Left, Leaderboard Right (responsive on mobile) */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6">
              {/* Question Card */}
              <div
                data-testid="speed-question-card"
                className="codedex-card-raised"
                style={{
                  borderRadius: '20px',
                  padding: '24px',
                }}
              >
                <div style={{ marginBottom: '16px' }}>
                  <span
                    className="codedex-pill"
                    style={{
                      fontSize: '11px',
                      fontWeight: 900,
                      backgroundColor: '#151C33',
                      color: '#3BCA6D',
                      fontFamily: 'Space Grotesk, sans-serif',
                      letterSpacing: '0.04em',
                    }}
                  >
                    Q {currentQIndex + 1} • {currentQ.category}
                  </span>
                </div>

                <h3 style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1.4, color: '#FFFFFF', marginBottom: '10px', fontFamily: 'Space Grotesk, sans-serif' }}>
                  {currentQ.questionEn}
                </h3>
                {currentQ.questionTa && (
                  <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.5, marginBottom: '24px' }}>
                    {currentQ.questionTa}
                  </p>
                )}

                {/* 4 Options Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
                  {currentQ.optionsEn.map((optText, optIdx) => {
                    const isChosen = selectedOpt === optIdx;
                    let btnBg = '#0B101E';
                    let btnBorder = '2.5px solid #000000';
                    let textColor = '#FFFFFF';
                    let boxShadow = '3px 3px 0px #000000';

                    if (isChosen) {
                      if (answerState === 'CORRECT') {
                        btnBg = '#0E2B1E';
                        btnBorder = '2.5px solid #3BCA6D';
                        textColor = '#3BCA6D';
                        boxShadow = '4px 4px 0px #000000';
                      } else if (answerState === 'WRONG') {
                        btnBg = '#2E1118';
                        btnBorder = '2.5px solid #FF5757';
                        textColor = '#FCA5A5';
                        boxShadow = '4px 4px 0px #000000';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        data-testid={`option-btn-${optIdx}`}
                        onClick={() => handleSelectAnswer(optIdx)}
                        disabled={selectedOpt !== null}
                        className={isChosen ? '' : 'codedex-btn'}
                        style={{
                          backgroundColor: btnBg,
                          border: btnBorder,
                          borderRadius: '14px',
                          padding: '16px 14px',
                          color: textColor,
                          fontSize: '14px',
                          fontWeight: 800,
                          cursor: selectedOpt !== null ? 'default' : 'pointer',
                          textAlign: 'left',
                          transition: 'all 0.12s ease',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          boxShadow,
                        }}
                      >
                        <span>{optText}</span>
                        {isChosen && answerState === 'CORRECT' && <CheckCircle2 size={18} color="#3BCA6D" />}
                        {isChosen && answerState === 'WRONG' && <XCircle size={18} color="#FF5757" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Real-time Group Leaderboard */}
              <div
                className="codedex-card"
                style={{
                  borderRadius: '18px',
                  padding: '20px',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 900, color: '#3BCA6D', letterSpacing: '0.08em', marginBottom: '14px', fontFamily: 'Space Grotesk, sans-serif' }}>
                  LIVE LEADERBOARD
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {sortedPlayers.map((player, rankIdx) => {
                    const isSelf = player.id === 'p1';
                    return (
                      <div
                        key={player.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '10px 12px',
                          borderRadius: '10px',
                          backgroundColor: isSelf ? '#151C33' : '#0B101E',
                          border: isSelf ? '2px solid #3BCA6D' : '2px solid #000000',
                          boxShadow: '2px 2px 0px #000000',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 900,
                              color: rankIdx === 0 ? '#EAB308' : rankIdx === 1 ? '#CBD5E1' : rankIdx === 2 ? '#B45309' : 'rgba(255, 255, 255, 0.4)',
                              width: '16px',
                              fontFamily: 'JetBrains Mono, monospace',
                            }}
                          >
                            #{rankIdx + 1}
                          </span>
                          <span style={{ fontSize: '15px' }}>{player.avatar}</span>
                          <span
                            style={{
                              fontSize: '12px',
                              fontWeight: 800,
                              color: isSelf ? '#A3E635' : '#FFFFFF',
                              maxWidth: '100px',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {player.name}
                          </span>
                        </div>
                        <span style={{ fontSize: '12px', fontWeight: 900, color: isSelf ? '#A3E635' : '#FFFFFF', fontFamily: 'JetBrains Mono, monospace' }}>
                          {player.score}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================
            STATE F: PODIUM & VICTORY RESULTS
            ========================================================= */}
        {groupPlayState === 'PODIUM' && (
          <div data-testid="podium-view" style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ fontSize: '13px', fontWeight: 900, color: '#A3E635', letterSpacing: '0.12em', marginBottom: '8px', fontFamily: 'Space Grotesk, sans-serif' }}>
              MATCH COMPLETED
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: 900, color: '#FFFFFF', marginBottom: '32px', fontFamily: 'Space Grotesk, sans-serif' }}>
              VICTORY PODIUM 🏆
            </h2>

            {/* 3D Podium Layout */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: '12px',
                marginBottom: '36px',
                minHeight: '230px',
              }}
            >
              {/* 2nd Place */}
              {sortedPlayers[1] && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span style={{ fontSize: '26px', marginBottom: '4px' }}>{sortedPlayers[1].avatar}</span>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#CBD5E1' }}>
                    {sortedPlayers[1].name}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94A3B8', marginBottom: '8px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>
                    {sortedPlayers[1].score} pts
                  </div>
                  <div
                    style={{
                      width: '110px',
                      height: '96px',
                      background: 'linear-gradient(180deg, #334155 0%, #1E293B 100%)',
                      border: '1px solid #475569',
                      borderBottom: '5px solid #0F172A',
                      borderRadius: '14px 14px 0 0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      fontWeight: 900,
                      color: '#CBD5E1',
                      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
                    }}
                  >
                    🥈 2nd
                  </div>
                </div>
              )}

              {/* 1st Place */}
              {sortedPlayers[0] && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span style={{ fontSize: '20px', color: '#F59E0B' }}>👑</span>
                  <span style={{ fontSize: '36px', marginBottom: '4px' }}>{sortedPlayers[0].avatar}</span>
                  <div style={{ fontSize: '14px', fontWeight: 900, color: '#F59E0B' }}>
                    {sortedPlayers[0].name}
                  </div>
                  <div style={{ fontSize: '12px', color: '#F59E0B', fontWeight: 900, marginBottom: '8px', fontFamily: 'JetBrains Mono, monospace' }}>
                    {sortedPlayers[0].score} pts
                  </div>
                  <div
                    style={{
                      width: '136px',
                      height: '140px',
                      background: 'linear-gradient(180deg, #A3E635 0%, #65A30D 100%)',
                      borderBottom: '6px solid #14532D',
                      borderRadius: '16px 16px 0 0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '24px',
                      fontWeight: 900,
                      color: '#0B0B0D',
                      boxShadow: '0 0 35px rgba(163, 230, 53, 0.45)',
                    }}
                  >
                    🥇 1st
                  </div>
                </div>
              )}

              {/* 3rd Place */}
              {sortedPlayers[2] && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span style={{ fontSize: '26px', marginBottom: '4px' }}>{sortedPlayers[2].avatar}</span>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#B45309' }}>
                    {sortedPlayers[2].name}
                  </div>
                  <div style={{ fontSize: '11px', color: '#D97706', marginBottom: '8px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>
                    {sortedPlayers[2].score} pts
                  </div>
                  <div
                    style={{
                      width: '110px',
                      height: '76px',
                      background: 'linear-gradient(180deg, #451A03 0%, #291002 100%)',
                      border: '1px solid #78350F',
                      borderBottom: '5px solid #1c0a02',
                      borderRadius: '14px 14px 0 0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      fontWeight: 900,
                      color: '#B45309',
                      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
                    }}
                  >
                    🥉 3rd
                  </div>
                </div>
              )}
            </div>

            {/* Scorecard Box */}
            <div
              className="codedex-card-raised"
              style={{
                borderRadius: '16px',
                padding: '18px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-around',
                marginBottom: '28px',
              }}
            >
              <div>
                <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800, letterSpacing: '0.04em' }}>YOUR SCORE</div>
                <div style={{ fontSize: '20px', fontWeight: 900, color: '#3BCA6D', fontFamily: 'JetBrains Mono, monospace' }}>{userScore}</div>
              </div>
              <div style={{ width: '2px', height: '36px', backgroundColor: '#000000' }} />
              <div>
                <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800, letterSpacing: '0.04em' }}>FASTEST TIME</div>
                <div style={{ fontSize: '20px', fontWeight: 900, color: '#FFFFFF', fontFamily: 'JetBrains Mono, monospace' }}>
                  {fastestAnswerSec < 99 ? `${fastestAnswerSec}s` : '1.4s'}
                </div>
              </div>
              <div style={{ width: '2px', height: '36px', backgroundColor: '#000000' }} />
              <div>
                <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800, letterSpacing: '0.04em' }}>XP AWARDED</div>
                <div style={{ fontSize: '20px', fontWeight: 900, color: '#8FDCE7', fontFamily: 'JetBrains Mono, monospace' }}>
                  +{Math.max(35, Math.floor(userScore / 10))} XP
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  setGroupPlayState('HUB');
                }}
                className="codedex-btn codedex-btn-dark"
                style={{
                  flex: '1 1 160px',
                  padding: '14px',
                  borderRadius: '12px',
                  fontWeight: 900,
                  cursor: 'pointer',
                }}
              >
                Return to Group Play
              </button>
              <button
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  setGroupPlayState('LOBBY');
                }}
                className="codedex-btn codedex-btn-green"
                style={{
                  flex: '2 1 200px',
                  padding: '14px',
                  borderRadius: '12px',
                  fontWeight: 900,
                  cursor: 'pointer',
                }}
              >
                Rematch in Lobby
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
