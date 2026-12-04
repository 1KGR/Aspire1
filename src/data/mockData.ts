import { ExamOption, AssessmentQuestion, DailyFocusTask, UpcomingExamItem, AICoachInsight } from '../types';

export const INITIAL_EXAMS: ExamOption[] = [
  {
    id: 'tnpsc_all',
    code: 'TNPSC ALL',
    name: 'Entire TNPSC Track',
    nameTa: 'முழு டிஎன்பிஎஸ்சி பாடத்திட்டம்',
    level: 'Comprehensive',
    posts: 'All Group Cadres',
    selected: false
  },
  {
    id: 'tnpsc_g1',
    code: 'GROUP I',
    name: 'TNPSC Group I (Deputy Collector, DSP)',
    nameTa: 'குரூப் I (துணை ஆட்சியர், டிஎஸ்பி)',
    level: 'Gazetted Officer',
    posts: 'Level 22 Pay Matrix',
    selected: false
  },
  {
    id: 'tnpsc_g2',
    code: 'GROUP II',
    name: 'TNPSC Group II (Interview Posts)',
    nameTa: 'குரூப் II (நேர்முகப் பதவிகள்)',
    level: 'Sub-Registrar, Municipal Comm.',
    posts: 'Executive Cadre',
    selected: true
  },
  {
    id: 'tnpsc_g2a',
    code: 'GROUP IIA',
    name: 'TNPSC Group IIA (Non-Interview)',
    nameTa: 'குரூப் IIA (நேர்முகமற்ற பதவிகள்)',
    level: 'Assistant, Accountant',
    posts: 'Secretariat & Depts',
    selected: true
  },
  {
    id: 'tnpsc_g4',
    code: 'GROUP IV',
    name: 'TNPSC Group IV & VAO',
    nameTa: 'குரூப் IV மற்றும் கிராம நிர்வாக அலுவலர் (VAO)',
    level: 'Junior Assistant, VAO, Typist',
    posts: 'Statewide Entry',
    selected: false
  }
];

export const DIAGNOSTIC_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'diag_1',
    subject: 'Indian Polity',
    subjectTa: 'இந்திய அரசியலமைப்பு',
    questionEn: 'Which Article of the Indian Constitution is termed by Dr. B.R. Ambedkar as the "Heart and Soul of the Constitution"?',
    questionTa: 'டாக்டர் பி.ஆர். அம்பேத்கர் இந்திய அரசியலமைப்பின் "இதயம் மற்றும் ஆன்மா" என்று குறிப்பிட்ட உறுப்பு (Article) எது?',
    optionsEn: [
      'Article 14 (Equality before Law)',
      'Article 19 (Right to Freedom)',
      'Article 21 (Right to Life)',
      'Article 32 (Right to Constitutional Remedies)'
    ],
    optionsTa: [
      'உறுப்பு 14 (சட்டத்தின் முன் அனைவரும் சமம்)',
      'உறுப்பு 19 (சுதந்திர உரிமை)',
      'உறுப்பு 21 (வாழ்வுரிமை)',
      'உறுப்பு 32 (அரசியலமைப்பு தீர்வுக்கான உரிமை)'
    ],
    correctIndex: 3,
    explanationEn: 'Dr. B.R. Ambedkar called Article 32 the "heart and soul" because it empowers citizens to move the Supreme Court directly for enforcement of Fundamental Rights via writs.',
    explanationTa: 'அடிப்படை உரிமைகளை நிலைநாட்ட உச்சநீதிமன்றத்தில் நேரடியாக நீதிப்பேராணைகள் கோர உறுப்பு 32 வழிவகை செய்வதால், அம்பேத்கர் இதனை "இதயமும் ஆன்மாவும்" என்றார்.'
  },
  {
    id: 'diag_2',
    subject: 'History & Culture of Tamil Nadu',
    subjectTa: 'தமிழ்நாட்டின் வரலாறு & பண்பாடு',
    questionEn: 'The South Indian Liberal Federation, which laid the foundation for social justice politics in Tamil Nadu, was popularly known as:',
    questionTa: 'தமிழ்நாட்டில் சமூக நீதிக்கான அடித்தளத்தை அமைத்த "தென்னிந்திய நல உரிமைச் சங்கம்" பொதுவாக எவ்வாறு அழைக்கப்பட்டது?',
    optionsEn: [
      'Justice Party',
      'Self-Respect League',
      'Swadeshi Movement',
      'Home Rule League'
    ],
    optionsTa: [
      'நீதிக்கட்சி (Justice Party)',
      'சுயமரியாதை இயக்கம்',
      'சுதேசி இயக்கம்',
      'தன்னாட்சி இயக்கம்'
    ],
    correctIndex: 0,
    explanationEn: 'Founded in 1916 by Dr. C. Natesa Mudaliar, Sir P. Theagaraya Chetty, and Dr. T.M. Nair, it published the "Justice" newspaper and came to be known as the Justice Party.',
    explanationTa: '1916 இல் டாக்டர் சி. நடேசனார், சர் பி. தியாகராயர் மற்றும் டாக்டர் டி.எம். நாயர் ஆகியோரால் தொடங்கப்பட்டு, அதன் ஆங்கில இதழான "Justice" பெயரால் நீதிக்கட்சி என அழைக்கப்பட்டது.'
  },
  {
    id: 'diag_3',
    subject: 'Aptitude & Mental Ability',
    subjectTa: 'திறனறிவும் மனக்கணக்கும்',
    questionEn: 'If the Highest Common Factor (HCF) of two numbers is 12 and their Least Common Multiple (LCM) is 72, and one number is 24, find the other number:',
    questionTa: 'இரு எண்களின் மீப்பெரு பொது காரணி (HCF) 12 மற்றும் மீச்சிறு பொது மடங்கு (LCM) 72. அதில் ஓர் எண் 24 எனில், மற்றொரு எண் எது?',
    optionsEn: ['36', '48', '32', '18'],
    optionsTa: ['36', '48', '32', '18'],
    correctIndex: 0,
    explanationEn: 'Product of two numbers = HCF × LCM. Thus: 24 × x = 12 × 72 => x = (12 × 72) / 24 = 36.',
    explanationTa: 'இரு எண்களின் பெருக்கற்பலன் = HCF × LCM. எனவே 24 × x = 12 × 72 => x = (12 × 72) / 24 = 36.'
  }
];

export const INITIAL_DAILY_TASKS: DailyFocusTask[] = [
  {
    id: 'task_1',
    titleEn: 'Fundamental Rights (Articles 12-35)',
    titleTa: 'அடிப்படை உரிமைகள் (உறுப்புகள் 12-35)',
    subject: 'Indian Polity',
    durationMinutes: 30,
    type: 'learn',
    completed: false
  },
  {
    id: 'task_2',
    titleEn: '15 High-Frequency TNPSC PYQs',
    titleTa: '15 முந்தைய ஆண்டு டிஎன்பிஎஸ்சி வினாக்கள்',
    subject: 'Polity & History',
    durationMinutes: 20,
    type: 'practice',
    completed: false
  },
  {
    id: 'task_3',
    titleEn: 'Revision: Writs & Judicial Review Mistakes',
    titleTa: 'மீள்பார்வை: நீதிப்பேராணைகள் மற்றும் முந்தைய தவறுகள்',
    subject: 'Mistake Notebook',
    durationMinutes: 10,
    type: 'revision',
    completed: false
  }
];

export const UPCOMING_EXAMS: UpcomingExamItem[] = [
  {
    id: 'exam_tnpsc_g2_2026',
    titleEn: 'TNPSC Combined Civil Services (Group II / IIA)',
    titleTa: 'டிஎன்பிஎஸ்சி ஒருங்கிணைந்த குரூப் II / IIA',
    group: 'Group II',
    daysRemaining: 68,
    examDate: '24 Nov 2026',
    isOfficial: true,
    stage: 'Prelims Examination',
    applicationStatus: 'Notification Released'
  },
  {
    id: 'exam_tnpsc_g4_2027',
    titleEn: 'TNPSC Group IV & VAO 2027',
    titleTa: 'டிஎன்பிஎஸ்சி குரூப் IV & VAO 2027',
    group: 'Group IV',
    daysRemaining: 184,
    examDate: '22 Mar 2027',
    isOfficial: false,
    stage: 'Annual Planner Estimate',
    applicationStatus: 'Expected in Dec 2026'
  },
  {
    id: 'exam_ssc_cgl_2026',
    titleEn: 'SSC Combined Graduate Level (Tier I)',
    titleTa: 'எஸ்.எஸ்.சி சிஜிஎல் (நிலை I)',
    group: 'Central Govt',
    daysRemaining: 92,
    examDate: '18 Dec 2026',
    isOfficial: true,
    stage: 'Computer Based Test',
    applicationStatus: 'Window Open'
  }
];

export const INITIAL_AI_INSIGHT: AICoachInsight = {
  id: 'insight_1',
  messageEn: "You have strong mastery over Constitutional Articles 12-21, but Parliament procedures (Money Bill vs Ordinary Bill) are still causing hesitation.",
  messageTa: "அரசியலமைப்பு உறுப்புகள் 12-21ல் நீங்கள் சிறந்து விளங்குகிறீர்கள், ஆனால் நாடாளுமன்ற செயல்முறைகளில் (பண மசோதா vs சாதாரண மசோதா) இன்னும் கூடுதல் கவனம் தேவைப்படுகிறது.",
  highlightConcept: "Parliamentary Procedures & Article 110",
  recommendationType: "practice"
};
