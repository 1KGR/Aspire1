/**
 * ASPIRE1 — CANONICAL PEER COHORT & MAINS RUBRIC BENCHMARK DATASET (STAGE 21)
 * Government-Grade TNPSC Group 1 Mains Rubric, District Circles & Peer Submissions
 */

import { MainsRubricCriteria, StudyCircle, MainsQuestionPrompt, PeerAnswerSubmission } from '../types/peerCohort';

export const CANONICAL_TNPSC_MAINS_RUBRIC: MainsRubricCriteria[] = [
  {
    id: 'intro_context',
    labelEn: 'Introduction & Contextual Grounding',
    labelTa: 'முன்னுரை & சூழல் விளக்கம்',
    maxMarks: 2,
    descriptionEn: 'Clear definition, constitutional/historical origin, and framing of the core issue.',
    descriptionTa: 'துல்லியமான வரையறை, அரசமைப்பு அல்லது வரலாற்று தொடக்கம் மற்றும் தலைப்பின் அடிப்படை கட்டமைப்பு.',
  },
  {
    id: 'content_depth',
    labelEn: 'Content Depth & Statutory / Samacheer Citations',
    labelTa: 'உள்ளடக்க ஆழம் & சமச்சீர் கல்வி / சட்டப்பூர்வ ஆதாரங்கள்',
    maxMarks: 5,
    descriptionEn: 'Rigorous empirical facts, textbook grounding, articles, and statutory provisions.',
    descriptionTa: 'ஆதாரப்பூர்வ உண்மைகள், பாடநூல் குறிப்புகள், சட்டப் பிரிவுகள் மற்றும் வரலாற்றுத் தரவுகள்.',
  },
  {
    id: 'tn_policy_cases',
    labelEn: 'TN Government Schemes / Landmark Case Law',
    labelTa: 'தமிழக அரசு திட்டங்கள் / உச்சநீதிமன்ற முக்கிய தீர்ப்புகள்',
    maxMarks: 3,
    descriptionEn: 'Direct citation of relevant Tamil Nadu Government Orders (G.O.), schemes, or court rulings.',
    descriptionTa: 'தொடர்புடைய தமிழக அரசு ஆணைகள் (G.O.), நலத்திட்டங்கள் அல்லது நீதிமன்றத் தீர்ப்புகள்.',
  },
  {
    id: 'structure_subheadings',
    labelEn: 'Structure, Flow & Analytical Subheadings',
    labelTa: 'அமைப்பு, பாய்வு & பகுப்பாய்வு உட்தலைப்புகள்',
    maxMarks: 2,
    descriptionEn: 'Logical flow with bulleted points, sub-headings, and clear thematic segregation.',
    descriptionTa: 'தெளிவான உட்தலைப்புகள், புள்ளிவிவர வரிசை மற்றும் சீரான கருத்து ஒழுங்குமுறை.',
  },
  {
    id: 'critical_analysis',
    labelEn: 'Critical Analysis / Multi-Dimensional Perspective',
    labelTa: 'விமர்சனப் பகுப்பாய்வு & பன்முகக் கண்ணோட்டம்',
    maxMarks: 2,
    descriptionEn: 'Balanced appraisal of challenges, implementation hurdles, and socio-economic dimensions.',
    descriptionTa: 'சவால்கள், செயலாக்கத் தடைகள் மற்றும் சமூக-பொருளாதார பரிமாணங்களின் நடுநிலையான ஆய்வு.',
  },
  {
    id: 'conclusion_admin_solution',
    labelEn: 'Conclusion & Forward-Looking Administrative Solution',
    labelTa: 'முடிவுரை & முன்னோக்கு நிர்வாகத் தீர்வு',
    maxMarks: 1,
    descriptionEn: 'Constructive administrative roadmap aligned with constitutional welfare ideals.',
    descriptionTa: 'அரசமைப்புச் சட்ட நலன் சார்ந்த ஆக்கப்பூர்வமான எதிர்கால நிர்வாகப் பரிந்துரை.',
  },
];

export const CANONICAL_STUDY_CIRCLES: StudyCircle[] = [
  {
    id: 'circle_chennai_sec',
    nameEn: 'Chennai Secretariat Focus Circle',
    nameTa: 'சென்னை தலைமைச் செயலக இலக்கு வட்டம்',
    district: 'Chennai',
    targetExam: 'TNPSC Group 1 (Prelims & Mains)',
    memberCount: 128,
    activeTodayCount: 42,
    weeklyTarget: 'Complete 3 Mains Answers & Unit 9 Digest Review',
    weeklyTargetTa: '3 முதன்மைத் தேர்வு விடைகள் & அலகு 9 தொகுப்பு ஆய்வு',
    progressPercent: 78,
    rankInState: 1,
    bannerGradient: 'linear-gradient(135deg, #1e3a8a 0%, #0284c7 100%)',
    members: [
      {
        id: 'mem_1',
        name: 'Karthik S.',
        district: 'Chennai',
        targetExam: 'TNPSC Group 1',
        streakDays: 42,
        accuracyRate: 91,
        reviewsCompleted: 34,
        avatarColor: '#3b82f6',
        isOnline: true,
        role: 'Leader',
      },
      {
        id: 'mem_2',
        name: 'Ananya Raman',
        district: 'Chennai',
        targetExam: 'TNPSC Group 1',
        streakDays: 28,
        accuracyRate: 88,
        reviewsCompleted: 26,
        avatarColor: '#10b981',
        isOnline: true,
        role: 'Moderator',
      },
      {
        id: 'mem_3',
        name: 'Vignesh M.',
        district: 'Chennai',
        targetExam: 'TNPSC Group 2 / 2A',
        streakDays: 14,
        accuracyRate: 83,
        reviewsCompleted: 15,
        avatarColor: '#f59e0b',
        isOnline: false,
        role: 'Member',
      },
    ],
    activities: [
      {
        id: 'act_1',
        circleId: 'circle_chennai_sec',
        memberId: 'mem_1',
        memberName: 'Karthik S.',
        action: 'SUBMITTED_ANSWER',
        titleEn: 'Submitted Paper II Answer on Article 213 Ordinance Powers',
        titleTa: 'பிரிவு 213 அவசரச்சட்ட அதிகாரங்கள் தொடர்பான விடையை சமர்ப்பித்தார்',
        timestamp: '12m ago',
        badge: 'Top Submission',
      },
      {
        id: 'act_2',
        circleId: 'circle_chennai_sec',
        memberId: 'mem_2',
        memberName: 'Ananya Raman',
        action: 'REVIEWED_PEER',
        titleEn: 'Completed Verified Peer Review on Pudhumai Penn Impact',
        titleTa: 'புதுமைப் பெண் திட்ட தாக்கம் தொடர்பான சக-தேர்வர் மதிப்பீட்டை முடித்தார்',
        timestamp: '35m ago',
      },
      {
        id: 'act_3',
        circleId: 'circle_chennai_sec',
        memberId: 'mem_3',
        memberName: 'Vignesh M.',
        action: 'ACHIEVED_STREAK',
        titleEn: 'Reached 14-Day Consistent Study Streak',
        titleTa: '14-நாள் தொடர் படிப்பு மைல்கல்லை எட்டினார்',
        timestamp: '2h ago',
        badge: '14-Day Streak',
      },
    ],
  },
  {
    id: 'circle_madurai_meenakshi',
    nameEn: 'Madurai Meenakshi Group 1 Circle',
    nameTa: 'மதுரை மீனாட்சி குரூப் 1 படிப்பு வட்டம்',
    district: 'Madurai',
    targetExam: 'TNPSC Group 1 & 2',
    memberCount: 94,
    activeTodayCount: 31,
    weeklyTarget: 'Unit 8 Keezhadi/Porunai Chronology & Thirukkural Analysis',
    weeklyTargetTa: 'அலகு 8 கீழடி/பொருநை காலவரிசை & திருக்குறள் ஆய்வு',
    progressPercent: 82,
    rankInState: 2,
    bannerGradient: 'linear-gradient(135deg, #7c2d12 0%, #ea580c 100%)',
    members: [
      {
        id: 'mem_4',
        name: 'Muthuraman P.',
        district: 'Madurai',
        targetExam: 'TNPSC Group 1',
        streakDays: 35,
        accuracyRate: 89,
        reviewsCompleted: 29,
        avatarColor: '#f97316',
        isOnline: true,
        role: 'Leader',
      },
      {
        id: 'mem_5',
        name: 'Meena Sundaram',
        district: 'Madurai',
        targetExam: 'TNPSC Group 1',
        streakDays: 21,
        accuracyRate: 86,
        reviewsCompleted: 19,
        avatarColor: '#ec4899',
        isOnline: false,
        role: 'Senior Aspirant',
      },
    ],
    activities: [
      {
        id: 'act_4',
        circleId: 'circle_madurai_meenakshi',
        memberId: 'mem_4',
        memberName: 'Muthuraman P.',
        action: 'SUBMITTED_ANSWER',
        titleEn: 'Submitted Paper II Answer on Archaeological Evidence & Tamil Identity',
        titleTa: 'தொல்லியல் சான்றுகள் & தமிழ் அடையாளம் விடையை சமர்ப்பித்தார்',
        timestamp: '18m ago',
        badge: 'Unit 8 Focus',
      },
    ],
  },
  {
    id: 'circle_coimbatore_kongu',
    nameEn: 'Coimbatore Kongu Civil Service Cohort',
    nameTa: 'கோவை கொங்கு சிவில் சர்வீஸ் கூட்டிணைவு',
    district: 'Coimbatore',
    targetExam: 'TNPSC Group 1, 2 & UPSC',
    memberCount: 112,
    activeTodayCount: 38,
    weeklyTarget: 'Unit 10 Aptitude Sprint & Environmental Policy in TN',
    weeklyTargetTa: 'அலகு 10 கணிதம் & தமிழக சுற்றுச்சூழல் கொள்கை பயிற்சி',
    progressPercent: 74,
    rankInState: 3,
    bannerGradient: 'linear-gradient(135deg, #065f46 0%, #10b981 100%)',
    members: [
      {
        id: 'mem_6',
        name: 'Senthil Nathan',
        district: 'Coimbatore',
        targetExam: 'TNPSC Group 1',
        streakDays: 31,
        accuracyRate: 92,
        reviewsCompleted: 27,
        avatarColor: '#10b981',
        isOnline: true,
        role: 'Leader',
      },
    ],
    activities: [
      {
        id: 'act_5',
        circleId: 'circle_coimbatore_kongu',
        memberId: 'mem_6',
        memberName: 'Senthil Nathan',
        action: 'COMPLETED_MOCK',
        titleEn: 'Scored 89.5% in State Adaptive Mock Exam',
        titleTa: 'அரசு மாதிரித் தேர்வில் 89.5% மதிப்பெண் பெற்றார்',
        timestamp: '45m ago',
        badge: 'Top 1% Rank',
      },
    ],
  },
  {
    id: 'circle_trichy_kaveri',
    nameEn: 'Tiruchirappalli Kaveri Aspirants Circle',
    nameTa: 'திருச்சி காவிரி தேர்வர் வட்டம்',
    district: 'Tiruchirappalli',
    targetExam: 'TNPSC Group 1 & 2',
    memberCount: 76,
    activeTodayCount: 22,
    weeklyTarget: 'Social Welfare Schemes & Self-Respect Movement Evaluation',
    weeklyTargetTa: 'சமூக நலத்திட்டங்கள் & சுயமரியாதை இயக்க ஆய்வுக் கட்டுரை',
    progressPercent: 69,
    rankInState: 4,
    bannerGradient: 'linear-gradient(135deg, #4c1d95 0%, #8b5cf6 100%)',
    members: [
      {
        id: 'mem_7',
        name: 'Kavitha R.',
        district: 'Tiruchirappalli',
        targetExam: 'TNPSC Group 1',
        streakDays: 19,
        accuracyRate: 84,
        reviewsCompleted: 14,
        avatarColor: '#8b5cf6',
        isOnline: true,
        role: 'Leader',
      },
    ],
    activities: [],
  },
  {
    id: 'circle_salem_steel',
    nameEn: 'Salem Steel Prep Guild',
    nameTa: 'சேலம் ஸ்டீல் பயிற்சி சங்கம்',
    district: 'Salem',
    targetExam: 'TNPSC Group 2 / 2A Focus',
    memberCount: 65,
    activeTodayCount: 19,
    weeklyTarget: 'Indian Polity Writs & Panchayati Raj Governance',
    weeklyTargetTa: 'நீதிப்பேராணைகள் & பஞ்சாயத்து ராஜ் ஆட்சிமுறை',
    progressPercent: 65,
    rankInState: 5,
    bannerGradient: 'linear-gradient(135deg, #374151 0%, #64748b 100%)',
    members: [],
    activities: [],
  },
  {
    id: 'circle_tirunelveli_porunai',
    nameEn: 'Tirunelveli Porunai Scholars Cohort',
    nameTa: 'திருநெல்வேலி பொருநை அறிஞர்கள் வட்டம்',
    district: 'Tirunelveli',
    targetExam: 'TNPSC Group 1',
    memberCount: 88,
    activeTodayCount: 29,
    weeklyTarget: 'Porunai Civilization Dating & 69% Reservation Legal Protection',
    weeklyTargetTa: 'பொருநை நாகரிக காலக்கணிப்பு & 69% இடஒதுக்கீடு சட்டப் பாதுகாப்பு',
    progressPercent: 81,
    rankInState: 6,
    bannerGradient: 'linear-gradient(135deg, #831843 0%, #db2777 100%)',
    members: [],
    activities: [],
  },
];

export const CANONICAL_MAINS_QUESTIONS: MainsQuestionPrompt[] = [
  {
    id: 'mains_q1',
    paper: 'Paper II',
    unit: 'Unit 5: Polity',
    marks: 15,
    wordLimit: 250,
    questionEn:
      'Critically analyze the scope and constitutional limitations of the Ordinance-making powers of the Governor under Article 213 of the Constitution. Discuss in the light of landmark Supreme Court judgments regarding executive law-making.',
    questionTa:
      'அரசமைப்புச் சட்டப் பிரிவு 213-ன் கீழ் ஆளுநருக்கு வழங்கப்பட்டுள்ள அவசரச் சட்டம் பிறப்பிக்கும் அதிகாரத்தின் வரம்புகள் மற்றும் அரசமைப்புச் சட்டக் கட்டுப்பாடுகளை விமர்சன ரீதியாக ஆராய்க. நிர்வாகத்தின் சட்டமியற்றும் அதிகாரம் குறித்த உச்சநீதிமன்றத்தின் முக்கியத் தீர்ப்புகளின் வெளிச்சத்தில் விவாதிக்கவும்.',
    mandatoryCitations: [
      'Article 213 (Governor) vs Article 123 (President)',
      'D.C. Wadhwa v. State of Bihar (1987) — Ordinance Raj',
      'Krishna Kumar Singh v. State of Bihar (2017) — Constitutional Fraud doctrine',
      'Satisfaction of the Governor is subject to judicial review',
    ],
    modelOutlineEn: [
      'Introduction: Constitutional mandate of Article 213; an extraordinary emergency legislative mechanism when state legislature is in recess.',
      'Core Prerequisites: Both houses not in session; immediate action circumstances; co-extensive legislative competency.',
      'Judicial Guardrails: D.C. Wadhwa (1987) outlawed repromulgation without tabling; Krishna Kumar Singh (2017) established that repromulgation is a fraud on the Constitution.',
      'S.R. Bommai principles on subjective satisfaction and objective justiciable facts.',
      'Administrative Conclusion: Ordinance power cannot substitute the democratically deliberated legislative assembly; need for legislative self-restraint.',
    ],
    modelOutlineTa: [
      'முன்னுரை: பிரிவு 213-ன் நோக்கம்; சட்டமன்றம் கூடாத காலங்களில் அவசரச் சூழலை எதிர்கொள்ளும் விதிவிலக்கான அதிகாரம்.',
      'அடிப்படை நிபந்தனைகள்: சட்டமன்றக் கூட்டத்தொடர் இல்லாதிருத்தல்; உடனடி நடவடிக்கைக்கான தேவையை ஆளுநர் உணருதல்; சட்டமன்ற அதிகார வரம்பிற்கு உட்பட்டிருத்தல்.',
      'நீதிமன்றக் கட்டுப்பாடுகள்: டி.சி. வாத்வா வழக்கு (1987) - மறுபிறப்பீடு முறைக்குத் தடை; கிருஷ்ண குமார் சிங் வழக்கு (2017) - சட்டமன்றத்தைத் தவிர்த்து சட்டம் பிறப்பிப்பது அரசமைப்பு மோசடி.',
      'முடிவுரை: ஜனநாயக சட்டமன்ற விவாதங்களுக்கு அவசரச் சட்டம் மாற்று ஆகாது; நிர்வாகக் கட்டுப்பாடு அவசியம்.',
    ],
    activeSubmissionsCount: 38,
  },
  {
    id: 'mains_q2',
    paper: 'Paper II',
    unit: 'Unit 9: Development Administration',
    marks: 15,
    wordLimit: 250,
    questionEn:
      'Evaluate the socio-economic impact of the "Moovalur Ramamirtham Ammaiyar Pudhumai Penn Scheme" on female gross enrolment ratio (GER) in higher education in Tamil Nadu. How does it strengthen human resource development?',
    questionTa:
      'தமிழகத்தில் உயர்கல்வியில் பெண்களின் மொத்த சேர்க்கை விகிதத்தில் (GER) "மூவலூர் ராமாமிர்தம் அம்மையார் புதுமைப் பெண் திட்டம்" ஏற்படுத்தியுள்ள சமூக-பொருளாதார தாக்கத்தை மதிப்பிடுக. இது மனிதவள மேம்பாட்டை எவ்வாறு வலுப்படுத்துகிறது?',
    mandatoryCitations: [
      '₹1,000 monthly direct bank transfer (DBT)',
      'Eligibility: Government schools Class 6 to 12',
      'GER of Tamil Nadu (51.3%) vs All-India (28.4%)',
      'Curbing early child marriages & enhancing economic autonomy',
    ],
    modelOutlineEn: [
      'Introduction: Re-structured from marriage assistance to higher education incentive; direct DBT cash incentive of ₹1,000/month.',
      'Target Beneficiaries: Girls studying from 6th to 12th in Tamil Nadu Government schools entering collegiate degrees, diplomas, or ITI.',
      'Impact on GER: Jump in first-year female admissions; Tamil Nadu leading nationally with 51.3% GER.',
      'Socio-Economic Dimensions: Eliminates financial drop-out after +2; raises marriage age; drives female labor force participation (FLFPR).',
      'Administrative Synergy: Convergence with Naan Mudhalvan skill training and CM Breakfast scheme foundation.',
      'Conclusion: Exemplary paradigm of welfare state transitioning from dole to capability building (Amartya Sen model).',
    ],
    modelOutlineTa: [
      'முன்னுரை: திருமண உதவித் திட்டத்திலிருந்து பெண்கல்வி ஊக்கத்தொகையாக மாற்றியமைக்கப்பட்ட வரலாறு; மாதந்தோறும் ₹1,000 நேரடி வங்கிப் பரிமாற்றம்.',
      'பயனாளிகள்: அரசுப் பள்ளிகளில் 6 முதல் 12 வரை பயின்று உயர்கல்வி சேரும் மாணவிகள்.',
      'சேர்க்கை விகிதத் தாக்கம்: முதல் தலைமுறை மாணவிகள் சேர்க்கை அதிகரிப்பு; தேசிய சராசரியான 28.4%-ஐ விட தமிழகம் 51.3% பெற்று முதலிடம்.',
      'சமூக விளைவுகள்: இடைநிற்றல் தடுப்பு, குழந்தைத் திருமணக் கட்டுப்பாடு, வேலைவாய்ப்புப் பங்கேற்பு உயர்வு.',
      'முடிவுரை: அமர்த்தியா சென்னின் "திறன் மேம்பாட்டு அணுகுமுறைக்கு" தலைசிறந்த நிர்வாகச் சான்று.',
    ],
    activeSubmissionsCount: 52,
  },
  {
    id: 'mains_q3',
    paper: 'Paper II',
    unit: 'Unit 8: Heritage & Social Movements',
    marks: 10,
    wordLimit: 150,
    questionEn:
      'Explain the historical significance of the 1921 First Communal Government Order (G.O. No. 613) issued by the Justice Party government. How did it lay the foundational framework for affirmative action in independent India?',
    questionTa:
      'நீதிக்கட்சி அரசால் 1921-ல் பிறப்பிக்கப்பட்ட முதலாவது வகுப்புவாரி அரசாணையின் (G.O. எண் 613) வரலாற்று முக்கியத்துவத்தை விளக்குக. சுதந்திர இந்தியாவின் இடஒதுக்கீட்டுக் கொள்கைக்கு இது எவ்வாறு அடித்தளமிட்டது?',
    mandatoryCitations: [
      'G.O. No. 613 (September 16, 1921)',
      'Raja of Panagal & Staff Selection Board (1924)',
      'Non-Brahmin representation in public appointments',
      'Article 16(4) and First Amendment Act (1951)',
    ],
    modelOutlineEn: [
      'Introduction: Issued on 16 September 1921 by the Madras Presidency Government under the Justice Party.',
      'Core Mandate: Mandated proportional reservation for Brahmins, Non-Brahmins, Muslims, Indian Christians, and Depressed Classes in public employment.',
      'Institutional Follow-up: Establishment of the Staff Selection Board (1924), transforming into the Madras PSC (1929) — the precursor to TNPSC.',
      'Constitutional Legacy: Direct catalyst for the 1st Constitutional Amendment (1951, Art 15(4)) following the Champakam Dorairajan ruling.',
      'Conclusion: The fountainhead of social justice governance across India.',
    ],
    modelOutlineTa: [
      'முன்னுரை: செப்டம்பர் 16, 1921 அன்று நீதிக்கட்சி அரசால் பிறப்பிக்கப்பட்ட வரலாற்று ஆணை.',
      'நோக்கம்: அரசுப் பணிகளில் பிராமணர், பிராமணரல்லாதார், முஸ்லிம்கள், இந்திய கிறிஸ்தவர்கள் மற்றும் தாழ்த்தப்பட்டோருக்கான விகிதாச்சாரப் பங்கீடு.',
      'தொடர் வளர்ச்சி: 1924 பணியாளர் தேர்வுக் குழு $\\rightarrow$ 1929 மெட்ராஸ் அரசுப் பணியாளர் தேர்வாணையம் (TNPSC-ன் மூல வடிவம்).',
      'அரசமைப்புத் தாக்கம்: 1951-ல் செண்பகம் துரைராஜன் வழக்கைத் தொடர்ந்து உருவான 1-வது அரசமைப்புச் சட்டத் திருத்தத்திற்கு (பிரிவு 15(4)) அடித்தளம்.',
      'முடிவுரை: இந்திய சமூக நீதி அரசியலின் தொடக்கப் புள்ளி.',
    ],
    activeSubmissionsCount: 44,
  },
];

export const CANONICAL_PEER_SUBMISSIONS: PeerAnswerSubmission[] = [
  {
    id: 'sub_1',
    questionId: 'mains_q1',
    authorId: 'mem_1',
    authorAlias: 'Aspirant #4812 (Chennai)',
    authorDistrict: 'Chennai',
    wordCount: 242,
    submittedAt: 'Today at 10:15 AM',
    submissionText: `**1. Introduction:**
Article 213 of the Indian Constitution confers legislative power upon the Governor to promulgate ordinances during the recess of the State Legislature. This is an extraordinary emergency power meant to tackle unforeseen circumstances and cannot be used as a routine bypass of the legislative assembly.

**2. Constitutional Safeguards & Requirements:**
- **Recess Mandate**: Can be promulgated only when either the Legislative Assembly (or both Houses in a bicameral state) is not in session.
- **Immediate Action**: The Governor must be satisfied that circumstances exist which render it necessary for him to take immediate action.
- **Co-extensive Power**: An ordinance has the same force and effect as an Act of the Legislature, subject to the same fundamental rights limitations under Article 13.

**3. Landmark Judicial Guardrails:**
- **D.C. Wadhwa v. State of Bihar (1987)**: The Supreme Court held that repeated repromulgation of ordinances without placing them before the legislature is a colorable exercise of power and a subversion of democratic governance.
- **Krishna Kumar Singh v. State of Bihar (2017)**: A Constitution Bench ruled that failure to lay an ordinance before the legislature is a constitutional fraud. The court affirmed that the subjective satisfaction of the Governor under Article 213 is justiciable and open to judicial review on grounds of mala fides.

**4. Conclusion:**
Ordinance powers must remain an emergency safety valve rather than a parallel track of executive legislation. Executive self-restraint and respect for legislative deliberation are paramount to preserve parliamentary democracy.`,
    status: 'EVALUATED',
    averageScore: 13.2,
    aiDiagnosticFeedback: {
      strengths: [
        'Accurate citation of both D.C. Wadhwa (1987) and Krishna Kumar Singh (2017).',
        'Structured presentation with clear constitutional subheadings.',
        'Proper emphasis on legislative recess condition.',
      ],
      missingKeywords: [
        'Mention Article 123 (President) comparison for comprehensive marks.',
        'Include S.R. Bommai doctrine on objective material scrutiny.',
      ],
      suggestedSchemeCitations: ['S.R. Bommai v. Union of India (1994)'],
    },
    reviews: [
      {
        id: 'rev_1',
        reviewerId: 'mem_2',
        reviewerName: 'Ananya Raman',
        reviewerDistrict: 'Chennai',
        isVerifiedEvaluator: true,
        timestamp: '1h ago',
        totalScore: 13.5,
        strengthsEn: 'Superb legal framing and exact citation of the 2017 Krishna Kumar Singh bench judgment.',
        strengthsTa: 'சிறந்த சட்டக் கட்டமைப்பு மற்றும் 2017 கிருஷ்ண குமார் சிங் தீர்ப்பின் துல்லியமான மேற்கோள்.',
        improvementEn: 'Could briefly compare with Article 123 to highlight state vs union differences.',
        improvementTa: 'பிரிவு 123 உடன் ஒப்பிட்டு மத்திய-மாநில அவசரச்சட்ட வேறுபாட்டைக் குறிப்பிட்டிருக்கலாம்.',
        scores: [
          { criteriaId: 'intro_context', assignedMarks: 2 },
          { criteriaId: 'content_depth', assignedMarks: 4.5 },
          { criteriaId: 'tn_policy_cases', assignedMarks: 3 },
          { criteriaId: 'structure_subheadings', assignedMarks: 2 },
          { criteriaId: 'critical_analysis', assignedMarks: 1.5 },
          { criteriaId: 'conclusion_admin_solution', assignedMarks: 0.5 },
        ],
      },
      {
        id: 'rev_2',
        reviewerId: 'mem_4',
        reviewerName: 'Muthuraman P.',
        reviewerDistrict: 'Madurai',
        isVerifiedEvaluator: true,
        timestamp: '45m ago',
        totalScore: 13.0,
        strengthsEn: 'Very clear flow and adherence to the 250-word limit.',
        strengthsTa: 'மிகத் தெளிவான எழுத்து நடை மற்றும் 250 வார்த்தை வரம்பை முறையாகக் கடைபிடித்துள்ளார்.',
        improvementEn: 'Mention the role of the Council of Ministers (Article 163 advice).',
        improvementTa: 'பிரிவு 163-ன் கீழ் அமைச்சரவையின் ஆலோசனையின் பங்கைக் குறிப்பிட்டிருக்கலாம்.',
        scores: [
          { criteriaId: 'intro_context', assignedMarks: 2 },
          { criteriaId: 'content_depth', assignedMarks: 4.0 },
          { criteriaId: 'tn_policy_cases', assignedMarks: 3 },
          { criteriaId: 'structure_subheadings', assignedMarks: 2 },
          { criteriaId: 'critical_analysis', assignedMarks: 1.5 },
          { criteriaId: 'conclusion_admin_solution', assignedMarks: 0.5 },
        ],
      },
    ],
  },
  {
    id: 'sub_2',
    questionId: 'mains_q2',
    authorId: 'mem_4',
    authorAlias: 'Aspirant #3109 (Madurai)',
    authorDistrict: 'Madurai',
    wordCount: 238,
    submittedAt: 'Today at 11:30 AM',
    submissionText: `**1. Introduction:**
The "Moovalur Ramamirtham Ammaiyar Higher Education Assurance Scheme" (Pudhumai Penn) represents a paradigm shift in Tamil Nadu's social welfare architecture. By transforming marriage assistance into a direct educational financial incentive of ₹1,000 per month, it incentivizes female higher education and demographic empowerment.

**2. Core Eligibility & DBT Modality:**
- Covers female students who studied from Class 6 to 12 in Tamil Nadu Government schools.
- Direct Bank Transfer (DBT) of ₹1,000/month disbursed directly into student accounts until completion of graduation, diploma, or ITI programs.

**3. Impact on Gross Enrolment Ratio (GER):**
- **Admission Surge**: Higher education department data reported an immediate 27% increase in girl student enrolments in government and aided colleges within its first year.
- **National Benchmark**: Catalyzed Tamil Nadu's GER to a nation-leading 51.3% (AISHE report), nearly double the national average of 28.4%.

**4. Multi-Dimensional Socio-Economic Transformation:**
- **Curbs Child Marriage**: Ensures girls remain in the formal education pipeline until ages 20–22.
- **Economic Autonomy**: The stipend covers commuting, textbooks, and examination fees, reducing family economic hesitation.
- **Labor Force Integration**: Enhances Female Labour Force Participation Rate (FLFPR) through skill acquisition and collegiate degrees.

**5. Conclusion:**
Pudhumai Penn embodies Amartya Sen's capability approach. Coupled with the "Naan Mudhalvan" skill scheme, it creates a robust talent pipeline transforming Tamil Nadu into a knowledge economy.`,
    status: 'MODEL_ANSWER',
    averageScore: 14.2,
    aiDiagnosticFeedback: {
      strengths: [
        'Excellent statistical backing (GER 51.3% vs 28.4% national average).',
        'Direct connection to Amartya Sen capability model.',
        'Proper articulation of marriage assistance transformation history.',
      ],
      missingKeywords: ['Mention Nodal Department (Social Welfare and Women Empowerment).'],
      suggestedSchemeCitations: ['Naan Mudhalvan Scheme', 'Pudhumai Penn G.O. Ms. No. 34'],
    },
    reviews: [
      {
        id: 'rev_3',
        reviewerId: 'mem_6',
        reviewerName: 'Senthil Nathan',
        reviewerDistrict: 'Coimbatore',
        isVerifiedEvaluator: true,
        timestamp: '30m ago',
        totalScore: 14.5,
        strengthsEn: 'Model answer calibre! Rich data points, AISHE report citation, and economic reasoning.',
        strengthsTa: 'மாதிரி விடை தரம்! புள்ளிவிவரங்கள், AISHE அறிக்கை மற்றும் பொருளாதார காரணங்கள் அருமை.',
        improvementEn: 'Could mention the extension of the scheme to government-aided school students in Tamil medium.',
        improvementTa: 'தமிழ் வழி அரசு உதவிபெறும் பள்ளி மாணவிகளுக்கும் இத்திட்டம் விரிவாக்கப்பட்டதைச் சேர்த்திருக்கலாம்.',
        scores: [
          { criteriaId: 'intro_context', assignedMarks: 2 },
          { criteriaId: 'content_depth', assignedMarks: 5 },
          { criteriaId: 'tn_policy_cases', assignedMarks: 3 },
          { criteriaId: 'structure_subheadings', assignedMarks: 2 },
          { criteriaId: 'critical_analysis', assignedMarks: 1.5 },
          { criteriaId: 'conclusion_admin_solution', assignedMarks: 1 },
        ],
      },
    ],
  },
];
