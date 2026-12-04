import {
  ExamDetail,
  ProcessGuideStep,
  BeginnerGlossaryItem,
  NotificationChannelConfig
} from '../types';
import { getDaysRemaining, OFFICIAL_EXAM_DATES } from '../utils/examDateUtils';

export const EXAMS_DATABASE: Record<string, ExamDetail> = {
  tnpsc_g2: {
    id: 'tnpsc_g2',
    code: 'TNPSC G-II / IIA',
    name: 'Combined Civil Services Examination II (Group II & IIA)',
    nameTa: 'ஒருங்கிணைந்த குடிமைப் பணிகள் தேர்வு II (குரூப் II & IIA)',
    category: 'TNPSC',
    relationship: 'EXPERIENCE_ATTEMPT',
    targetYear: 2027,
    currentStage: 'PREPARATION_PERIOD',
    currentStageLabel: 'Intensive Preparation Period',
    currentStageDescription: 'Prelims preparation window is active. Group II & IIA Preliminary Examination is scheduled for 21 February 2027.',
    nextMilestone: {
      title: 'Preliminary Written Examination',
      date: OFFICIAL_EXAM_DATES.tnpsc_g2.labelEn,
      daysRemaining: getDaysRemaining(OFFICIAL_EXAM_DATES.tnpsc_g2.iso),
      status: 'OFFICIAL'
    },
    nextAction: {
      title: 'Complete Indian Polity (Articles 12-35)',
      subtitle: 'Target today: 30m concept mastery + 15 verified PYQs on Fundamental Rights.',
      ctaText: 'Start Today\'s Practice',
      isUrgent: false
    },
    events: [
      {
        id: 'ev_g2_1',
        examId: 'tnpsc_g2',
        title: 'Official Notification Released (No. 08/2026)',
        titleTa: 'அதிகாரப்பூர்வ அறிவிக்கை வெளியீடு',
        date: '15 July 2026',
        monthGroup: 'July 2026',
        status: 'OFFICIAL',
        source: 'TNPSC Gazette Notification',
        lastVerified: '15 Jul 2026',
        isCurrentStage: false,
        isPassed: true
      },
      {
        id: 'ev_g2_2',
        examId: 'tnpsc_g2',
        title: 'Online Application Window Opened',
        titleTa: 'விண்ணப்பப் பதிவு தொடக்கம்',
        date: '16 July 2026',
        monthGroup: 'July 2026',
        status: 'OFFICIAL',
        source: 'tnpscexams.in portal',
        lastVerified: '16 Jul 2026',
        isCurrentStage: false,
        isPassed: true
      },
      {
        id: 'ev_g2_3',
        examId: 'tnpsc_g2',
        title: 'Application Submission Closed',
        titleTa: 'விண்ணப்பப் பதிவு முடிவு',
        date: '16 August 2026',
        monthGroup: 'August 2026',
        status: 'OFFICIAL',
        source: 'Commission Notice',
        lastVerified: '16 Aug 2026',
        isCurrentStage: false,
        isPassed: true
      },
      {
        id: 'ev_g2_4',
        examId: 'tnpsc_g2',
        title: 'Preparation & PYQ Consolidation Phase',
        titleTa: 'தீவிர பயிற்சி மற்றும் மீள்பார்வை காலம்',
        date: 'September – November 2026',
        monthGroup: 'September 2026',
        status: 'OFFICIAL',
        source: 'Academic Schedule',
        lastVerified: 'Today',
        isCurrentStage: true,
        nextActionPrompt: 'Solve 15-20 PYQs daily and address weak concepts in Indian Polity & Tamil Society.'
      },
      {
        id: 'ev_g2_5',
        examId: 'tnpsc_g2',
        title: 'Hall Ticket Download Window',
        titleTa: 'நுழைவுச் சீட்டு (Hall Ticket) பதிவிறக்கம்',
        date: 'Expected ~14 November 2026',
        monthGroup: 'November 2026',
        status: 'EXPECTED',
        source: 'Standard 10-day pre-exam cycle',
        lastVerified: '17 Sep 2026',
        isCurrentStage: false
      },
      {
        id: 'ev_g2_6',
        examId: 'tnpsc_g2',
        title: 'Preliminary Examination (Offline OMR)',
        titleTa: 'முதல்நிலைத் தேர்வு (OMR முறை)',
        date: '24 November 2026',
        monthGroup: 'November 2026',
        status: 'OFFICIAL',
        source: 'TNPSC Annual Planner 2026',
        lastVerified: '17 Sep 2026',
        isCurrentStage: false
      },
      {
        id: 'ev_g2_7',
        examId: 'tnpsc_g2',
        title: 'Tentative Answer Key Release',
        titleTa: 'உத்தேச விடைக் குறிப்புகள் வெளியீடு',
        date: 'Late November 2026',
        monthGroup: 'November 2026',
        status: 'EXPECTED',
        source: 'Commission practice (within 6 days)',
        lastVerified: '17 Sep 2026',
        isCurrentStage: false
      },
      {
        id: 'ev_g2_8',
        examId: 'tnpsc_g2',
        title: 'Prelims Result & Mains Shortlist',
        titleTa: 'முதல்நிலைத் தேர்வு முடிவுகள்',
        date: 'January 2027',
        monthGroup: 'January 2027',
        status: 'EXPECTED',
        source: 'TNPSC Evaluation Schedule',
        lastVerified: '17 Sep 2026',
        isCurrentStage: false
      }
    ],
    eligibility: {
      ageLimit: 'Minimum 18 years; Maximum 32 years (Relaxations applicable for BC/MBC/SC/ST as per rules)',
      educationalQualification: 'Any Bachelor Degree from a recognised university (Degree awarded by final year)',
      attemptsLimit: 'No restriction on number of attempts within prescribed age limits'
    },
    examPattern: {
      stagesCount: 2,
      prelimsPattern: 'Single paper of 200 questions (300 Marks, 3 Hours): 100 Qs General Tamil / General English + 75 Qs General Studies + 25 Qs Aptitude & Mental Ability',
      mainsPattern: 'Paper I (Tamil Eligibility - Qualifying) + Paper II (General Studies - Descriptive for Group II / Objective for Group IIA)',
      negativeMarking: 'No negative marking in TNPSC Prelims examination'
    },
    documentChecklist: [
      { name: 'One Time Registration (OTR) ID', required: true, note: 'Valid within 5-year renewal window with linked Aadhaar' },
      { name: 'Recent Passport Size Photograph', required: true, note: 'White background with candidate name and date printed' },
      { name: 'Scanned Signature', required: true, note: 'Blue/black ink on white paper within 10-20 KB' },
      { name: 'Community Certificate', required: true, note: 'Issued by competent authority (Tahsildar / Sub-Collector)' },
      { name: 'Undergraduate Provisional / Degree Certificate', required: true, note: 'Proof of basic educational qualification' }
    ],
    officialWebsite: 'https://www.tnpsc.gov.in',
    preparationIntegration: {
      syllabusCoverage: 64,
      pyqCoverage: 48,
      accuracy: 72
    }
  },

  ssc_cgl_2026: {
    id: 'ssc_cgl_2026',
    code: 'SSC CGL 2026',
    name: 'Combined Graduate Level Examination 2026 (Tier I)',
    nameTa: 'மத்திய அரசு ஒருங்கிணைந்த பட்டதாரி நிலைத் தேர்வு',
    category: 'SSC',
    relationship: 'TARGET_ATTEMPT',
    targetYear: 2026,
    currentStage: 'APPLICATION_CLOSING_SOON',
    currentStageLabel: 'Application Window Closing Soon',
    currentStageDescription: 'The Staff Selection Commission application portal is active. Submissions close in 4 days.',
    nextMilestone: {
      title: 'Online Application Deadline',
      date: '21 September 2026 (23:00 Hrs)',
      daysRemaining: 4,
      status: 'OFFICIAL'
    },
    nextAction: {
      title: 'Submit Online Application on ssc.gov.in',
      subtitle: 'Double-check live photograph capture and exam city choices before final fee payment.',
      ctaText: 'View Application Guide',
      isUrgent: true
    },
    events: [
      {
        id: 'ev_ssc_1',
        examId: 'ssc_cgl_2026',
        title: 'Official Notification Released',
        titleTa: 'அதிகாரப்பூர்வ அறிவிக்கை வெளியீடு',
        date: '24 June 2026',
        monthGroup: 'June 2026',
        status: 'OFFICIAL',
        source: 'SSC Gazette Notification',
        lastVerified: '24 Jun 2026',
        isCurrentStage: false,
        isPassed: true
      },
      {
        id: 'ev_ssc_2',
        examId: 'ssc_cgl_2026',
        title: 'Application Window Open',
        titleTa: 'விண்ணப்பப் பதிவு நடைமுறையில் உள்ளது',
        date: '24 June – 21 September 2026',
        monthGroup: 'September 2026',
        status: 'OFFICIAL',
        source: 'ssc.gov.in live portal',
        lastVerified: 'Today',
        isCurrentStage: true,
        nextActionPrompt: 'Complete one-time profile verification and submit form before server congestion.'
      },
      {
        id: 'ev_ssc_3',
        examId: 'ssc_cgl_2026',
        title: 'Tier I Computer Based Test (CBT)',
        titleTa: 'நிலை I கணினி வழித் தேர்வு',
        date: '18 December 2026',
        monthGroup: 'December 2026',
        status: 'OFFICIAL',
        source: 'SSC Exam Calendar',
        lastVerified: '17 Sep 2026',
        isCurrentStage: false
      }
    ],
    eligibility: {
      ageLimit: '18 to 30/32 years depending on specific Central Ministry posts',
      educationalQualification: 'Bachelor Degree in any discipline from a recognized University',
      attemptsLimit: 'No limit within specified age boundaries'
    },
    examPattern: {
      stagesCount: 2,
      prelimsPattern: 'Tier I: 100 questions (200 marks, 60 minutes) covering Reasoning, GA, Quant, English',
      mainsPattern: 'Tier II: Mathematical Abilities, Reasoning, English, General Awareness, Computer Knowledge',
      negativeMarking: '0.50 marks deducted for each wrong answer in Tier I'
    },
    documentChecklist: [
      { name: 'SSC One Time Registration (New Portal)', required: true, note: 'Aadhaar / Photo ID verified' },
      { name: 'Live Web Camera Photo', required: true, note: 'Must capture without spectacles or head covering' },
      { name: 'Degree Certificate / Marksheet', required: true, note: 'Roll number and passing year required' }
    ],
    officialWebsite: 'https://ssc.gov.in',
    preparationIntegration: {
      syllabusCoverage: 42,
      pyqCoverage: 30,
      accuracy: 68
    }
  },

  tnpsc_g4: {
    id: 'tnpsc_g4',
    code: 'TNPSC GROUP IV',
    name: 'Group IV Services & Village Administrative Officer (VAO)',
    nameTa: 'குரூப் IV மற்றும் கிராம நிர்வாக அலுவலர் (VAO) தேர்வு',
    category: 'TNPSC',
    relationship: 'WATCHLIST',
    targetYear: 2027,
    currentStage: 'PREPARATION_PERIOD',
    currentStageLabel: 'Official Exam Countdown Active',
    currentStageDescription: 'According to the TNPSC notification schedule, Group IV & VAO Examination is scheduled for 10 January 2027.',
    nextMilestone: {
      title: 'Group IV & VAO Written Examination (OMR)',
      date: OFFICIAL_EXAM_DATES.tnpsc_g4.labelEn,
      daysRemaining: getDaysRemaining(OFFICIAL_EXAM_DATES.tnpsc_g4.iso),
      status: 'OFFICIAL'
    },
    nextAction: {
      title: 'Master Tamil Grammar & General Studies Basics',
      subtitle: 'Cover 6th to 10th standard Samacheer Kalvi Tamil textbooks during this foundation phase.',
      ctaText: 'Explore Tamil Syllabus',
      isUrgent: false
    },
    events: [
      {
        id: 'ev_g4_1',
        examId: 'tnpsc_g4',
        title: 'Annual Planner Mention',
        titleTa: 'ஆண்டு திட்ட அட்டவணை குறிப்பு',
        date: 'Tentative Planner Entry',
        monthGroup: 'October 2026',
        status: 'TENTATIVE',
        source: 'TNPSC Annual Planner',
        lastVerified: '17 Sep 2026',
        isCurrentStage: true
      },
      {
        id: 'ev_g4_2',
        examId: 'tnpsc_g4',
        title: 'Expected Notification Release',
        titleTa: 'எதிர்பார்க்கப்படும் அறிவிக்கை',
        date: 'December 2026 (Estimate)',
        monthGroup: 'December 2026',
        status: 'EXPECTED',
        source: 'Estimated cycle',
        lastVerified: '17 Sep 2026',
        isCurrentStage: false
      },
      {
        id: 'ev_g4_3',
        examId: 'tnpsc_g4',
        title: 'Estimated Examination Date',
        titleTa: 'எதிர்பார்க்கப்படும் தேர்வுத் தேதி',
        date: 'March 2027 (Estimate)',
        monthGroup: 'March 2027',
        status: 'EXPECTED',
        source: 'Historical gap between notification & exam',
        lastVerified: '17 Sep 2026',
        isCurrentStage: false
      }
    ],
    eligibility: {
      ageLimit: 'Minimum 21 years for VAO (18 for Junior Assistant); Maximum 32-37 depending on category',
      educationalQualification: 'Must have passed S.S.L.C. (10th Standard) with eligibility for Higher Secondary',
      attemptsLimit: 'No attempt ceiling'
    },
    examPattern: {
      stagesCount: 1,
      prelimsPattern: 'Single offline OMR paper: 100 Qs General Tamil + 75 Qs General Studies + 25 Qs Aptitude (300 Marks)',
      mainsPattern: 'No Mains Examination; direct certificate verification based on written mark rank',
      negativeMarking: 'No negative marking'
    },
    documentChecklist: [
      { name: 'SSLC 10th Marksheet', required: true, note: 'Must prove Tamil as one of the subjects studied' },
      { name: 'Community Certificate', required: true, note: 'For reservation eligibility' },
      { name: 'Typewriting / Shorthand Certificate', required: false, note: 'Mandatory only for Typist and Steno-Typist posts' }
    ],
    officialWebsite: 'https://www.tnpsc.gov.in',
    preparationIntegration: {
      syllabusCoverage: 35,
      pyqCoverage: 22,
      accuracy: 65
    }
  },

  tnpsc_g1: {
    id: 'tnpsc_g1',
    code: 'TNPSC GROUP I',
    name: 'Combined Civil Services Examination I (Group I Services)',
    nameTa: 'ஒருங்கிணைந்த குடிமைப் பணிகள் தேர்வு I (குரூப் I பணிகள்)',
    category: 'TNPSC',
    relationship: 'WATCHLIST',
    targetYear: 2027,
    currentStage: 'NOTIFICATION_RELEASED',
    currentStageLabel: 'Notification Released Stage',
    currentStageDescription: 'Official notification published. Online application portal opens shortly for Gazetted Officer posts.',
    nextMilestone: {
      title: 'Online Application Portal Opening',
      date: '02 October 2026 (Estimate)',
      daysRemaining: 15,
      status: 'TENTATIVE'
    },
    nextAction: {
      title: 'Review Group I Detailed Syllabus & Services List',
      subtitle: 'Understand the Deputy Collector, DSP, and Assistant Commissioner vacancy breakdown.',
      ctaText: 'Inspect Group I Scheme',
      isUrgent: false
    },
    events: [
      {
        id: 'ev_g1_1',
        examId: 'tnpsc_g1',
        title: 'Official Notification Announcement',
        titleTa: 'அதிகாரப்பூர்வ அறிவிக்கை',
        date: '10 September 2026',
        monthGroup: 'September 2026',
        status: 'OFFICIAL',
        source: 'TNPSC Press Release',
        lastVerified: '12 Sep 2026',
        isCurrentStage: true,
        isPassed: true
      },
      {
        id: 'ev_g1_2',
        examId: 'tnpsc_g1',
        title: 'Preliminary Exam Date',
        titleTa: 'முதல்நிலைத் தேர்வு நாள்',
        date: 'January 2027 (Expected)',
        monthGroup: 'January 2027',
        status: 'EXPECTED',
        source: 'Press release reference',
        lastVerified: '12 Sep 2026',
        isCurrentStage: false
      }
    ],
    eligibility: {
      ageLimit: '21 to 34 years for General; 39 years for SC/ST/MBC/BC',
      educationalQualification: 'A Degree of any of the Universities incorporated by an Act of the Central or State Legislature',
      attemptsLimit: 'No attempt cap'
    },
    examPattern: {
      stagesCount: 3,
      prelimsPattern: 'Preliminary: 200 Questions (175 General Studies + 25 Aptitude), 300 Marks',
      mainsPattern: 'Mains: 4 Descriptive Papers (Paper I Tamil Eligibility + Papers II, III, IV GS)',
      negativeMarking: 'No negative marking in Prelims'
    },
    documentChecklist: [
      { name: 'Undergraduate Degree Certificate', required: true, note: 'Required before notification date' },
      { name: 'Community Certificate', required: true, note: 'Permanent card format' }
    ],
    officialWebsite: 'https://www.tnpsc.gov.in',
    preparationIntegration: {
      syllabusCoverage: 28,
      pyqCoverage: 15,
      accuracy: 60
    }
  }
};

export const PROCESS_GUIDE_STEPS: ProcessGuideStep[] = [
  {
    stepNumber: '01',
    titleEn: 'Understand the Exam',
    titleTa: 'தேர்வை முழுமையாகப் புரிந்துகொள்ளுதல்',
    whatHappensEn: 'The state or central commission releases general information about the cadre posts, pay level, service duties, and examination pattern.',
    whatHappensTa: 'பணியிடங்கள், ஊதிய விகிதம், பணித் தேவைகள் மற்றும் தேர்வு முறைகள் குறித்த பொதுவான விவரங்களை ஆணையம் வெளியிடுகிறது.',
    whatYouDoEn: 'Read the exam structure, determine if you are eligible, and assess whether this exam fits your career aspirations and preparation timeline.',
    whatYouDoTa: 'தேர்வு அமைப்பைப் படித்து, உங்கள் கல்வித்தகுதி பொருந்துகிறதா என்பதை உறுதிசெய்து கொள்ளவும்.',
    keyTip: 'Don’t blindly start reading books before checking the latest prescribed official syllabus.'
  },
  {
    stepNumber: '02',
    titleEn: 'Wait for the Notification',
    titleTa: 'அதிகாரப்பூர்வ அறிவிக்கைக்காகக் காத்திருத்தல்',
    whatHappensEn: 'The commission publishes a formal Gazetted Notification specifying exact vacancies, reservation categories, syllabus, and application dates.',
    whatHappensTa: 'துல்லியமான காலிப்பணியிடங்கள், இடஒதுக்கீடு, பாடத்திட்டம் மற்றும் விண்ணப்ப தேதிகளுடன் கூடிய அறிவிக்கை அரசிதழில் வெளியிடப்படும்.',
    whatYouDoEn: 'Check the release date. Do not trust unverified social media rumors about date changes until updated on the official commission portal.',
    whatYouDoTa: 'ஆணையத்தின் அதிகாரப்பூர்வ தளத்தை மட்டுமே நம்பவும்; வதந்திகளைத் தவிர்க்கவும்.',
    keyTip: 'Aspire1 validates official notifications against TNPSC gazettes and updates date badges from EXPECTED to OFFICIAL.'
  },
  {
    stepNumber: '03',
    titleEn: 'Check Eligibility Criteria',
    titleTa: 'தகுதி வரம்புகளைச் சரிபார்த்தல்',
    whatHappensEn: 'Every exam defines strict age limits (calculated as of a specific cutoff date) and minimum educational qualifications.',
    whatHappensTa: 'வயது வரம்புகள் மற்றும் குறைந்தபட்ச கல்வித்தகுதி ஒவ்வொரு தேர்வுக்கும் தெளிவாக வரையறுக்கப்படுகிறது.',
    whatYouDoEn: 'Verify that your degree results were declared on or before the notification date, and check whether community age relaxations apply to you.',
    whatYouDoTa: 'அறிவிக்கை நாளுக்கு முன்பாக உங்கள் பட்டம் பெறப்பட்டுள்ளதா என்பதை உறுதிசெய்யவும்.',
    keyTip: 'In TNPSC, final year students can only apply if their degree results are officially published before the notification date.'
  },
  {
    stepNumber: '04',
    titleEn: 'Prepare Your Documents',
    titleTa: 'தேவையான ஆவணங்களைத் தயார் செய்தல்',
    whatHappensEn: 'Application portals require exact digital specifications for photos, signatures, community certificates, and One Time Registration (OTR).',
    whatHappensTa: 'புகைப்படம், கையொப்பம் மற்றும் சான்றிதழ்கள் குறிப்பிட்ட அளவில் பதிவேற்றம் செய்யப்பட வேண்டும்.',
    whatYouDoEn: 'Scan recent passport photos with white background, ensure signature is clear on white paper, and verify your Aadhaar-linked OTR account.',
    whatYouDoTa: 'வெள்ளை பின்னணியுடன் கூடிய புகைப்படம் மற்றும் தெளிவான கையொப்பக் கோப்புகளை முன்கூட்டியே தயார் செய்யவும்.',
    keyTip: 'Never leave document gathering for the final application day.'
  },
  {
    stepNumber: '05',
    titleEn: 'Application Window Opens',
    titleTa: 'விண்ணப்பப் பதிவு தொடக்கம்',
    whatHappensEn: 'The commission activates the live online submission server, usually for a duration of 30 days.',
    whatHappensTa: 'பொதுவாக 30 நாட்கள் வரை ஆன்லைன் விண்ணப்ப இணையத்தளம் பயன்பாட்டில் இருக்கும்.',
    whatYouDoEn: 'Log in to your OTR profile, select the desired examination, and begin filling the required details carefully.',
    whatYouDoTa: 'OTR கணக்கில் உள்நுழைந்து, கவனமாக விவரங்களைப் பூர்த்தி செய்யவும்.',
    keyTip: 'Apply in the first 10 days to avoid the severe server slowdown that routinely occurs during the last 48 hours.'
  },
  {
    stepNumber: '06',
    titleEn: 'Submit Application & Pay Fee',
    titleTa: 'விண்ணப்பத்தைச் சமர்ப்பித்து கட்டணம் செலுத்துதல்',
    whatHappensEn: 'The portal verifies candidate inputs, generates an application preview, and initiates fee payment (or fee exemption for eligible categories).',
    whatHappensTa: 'விவரங்களை உறுதிசெய்த பின் கட்டணச் செலுத்துகை முடிந்து விண்ணப்பம் ஏற்கப்படும்.',
    whatYouDoEn: 'Preview every line for spelling mistakes in your name or registration number. Pay the fee and download the final PDF receipt.',
    whatYouDoTa: 'பெயர், பதிவெண் ஆகியவற்றை இருமுறை சரிபார்த்து விண்ணப்ப நகலை (PDF) சேமிக்கவும்.',
    keyTip: 'Keep a hard copy and cloud backup of your generated Application PDF.'
  },
  {
    stepNumber: '07',
    titleEn: 'Application Closes & Correction Window',
    titleTa: 'விண்ணப்பப் பதிவு முடிவு மற்றும் திருத்தும் காலம்',
    whatHappensEn: 'The primary submission window terminates. Many commissions (including TNPSC) open a brief 3-day correction window for errors.',
    whatHappensTa: 'விண்ணப்பப் பதிவு முடிவடைந்ததும், தவறுகளைத் திருத்த 3 நாட்கள் கால அவகாசம் வழங்கப்படும்.',
    whatYouDoEn: 'If you made any minor error in educational details or address, utilize this correction window immediately.',
    whatYouDoTa: 'தவறுகள் ஏதேனும் இருப்பின் திருத்தும் காலத்தைப் பயன்படுத்தி உடனடியாக சரிசெய்யவும்.',
    keyTip: 'Once the correction window closes, no changes can ever be made to your application.'
  },
  {
    stepNumber: '08',
    titleEn: 'Hall Ticket Download',
    titleTa: 'நுழைவுச் சீட்டு (Hall Ticket) வெளியீடு',
    whatHappensEn: 'Approximately 7 to 10 days before the exam, the commission uploads Hall Tickets indicating your exact exam venue, session, and roll number.',
    whatHappensTa: 'தேர்வுக்கு 7-10 நாட்களுக்கு முன்பு தேர்வு மையம் மற்றும் நேரம் குறித்த நுழைவுச்சீட்டு வெளியாகும்.',
    whatYouDoEn: 'Download the Hall Ticket immediately. Read venue instructions, check permitted items, and plan travel in advance.',
    whatYouDoTa: 'உடனடியாக பதிவிறக்கம் செய்து தேர்வு மைய இருப்பிடத்தை முன்கூட்டியே பார்வையிடவும்.',
    keyTip: 'Print at least two physical copies of your Hall Ticket.'
  },
  {
    stepNumber: '09',
    titleEn: 'The Examination Day',
    titleTa: 'தேர்வு நாள் நெறிமுறைகள்',
    whatHappensEn: 'The offline OMR or Computer Based Test (CBT) takes place under biometric and invigilator supervision.',
    whatHappensTa: 'தேர்வுக் கூடத்தில் OMR அல்லது கணினி வழித் தேர்வு நடைபெறும்.',
    whatYouDoEn: 'Reach the exam centre at least 60 minutes before gates close. Carry your Hall Ticket, original photo ID, and black ballpoint pens.',
    whatYouDoTa: 'தேர்வு தொடங்குவதற்கு 1 மணி நேரம் முன்பே மையத்தை அடையவும்; கருப்பு மை பால்பாயிண்ட் பேனாக்களைப் பயன்படுத்தவும்.',
    keyTip: 'In TNPSC OMR exams, bubbling mistakes or using ink other than black ballpoint will lead to deduction of marks.'
  },
  {
    stepNumber: '10',
    titleEn: 'Tentative Answer Key & Objections',
    titleTa: 'விடைக் குறிப்புகள் & ஆட்சேபனைகள்',
    whatHappensEn: 'Within 3 to 7 days after the exam, the commission publishes the provisional answer key and opens a window for challenges.',
    whatHappensTa: 'தேர்வு முடிந்த சில நாட்களில் உத்தேச விடைக் குறிப்புகள் வெளியிடப்படும்.',
    whatYouDoEn: 'Cross-check your question paper against the official key. If a question is genuinely flawed, submit supported textbook citations during the objection window.',
    whatYouDoTa: 'விடைகளைச் சரிபார்த்து, பிழைகள் இருப்பின் ஆதாரங்களுடன் மறுப்பு தெரிவிக்கவும்.',
    keyTip: 'Only standard textbooks (like Tamil Nadu State Board or NCERT) are accepted as valid objection proofs.'
  },
  {
    stepNumber: '11',
    titleEn: 'Publication of Results',
    titleTa: 'தேர்வு முடிவுகள் வெளியீடு',
    whatHappensEn: 'After evaluating objections and normalizing OMR sheets, the commission publishes the list of register numbers qualified for the next stage.',
    whatHappensTa: 'ஆட்சேபனைகளை பரிசீலித்த பின் அடுத்த கட்டத்திற்கு தேர்வானோரின் பட்டியல் வெளியாகும்.',
    whatYouDoEn: 'Check your roll number in the qualified list and note your cutoff percentile.',
    whatYouDoTa: 'தேர்வு முடிவுகள் பட்டியலில் உங்கள் பதிவெண் உள்ளதா எனச் சரிபார்க்கவும்.',
    keyTip: 'Regardless of result outcome, review your question paper to identify weak areas for subsequent cycles.'
  },
  {
    stepNumber: '12',
    titleEn: 'Next Stage (Mains / Certificate Verification)',
    titleTa: 'அடுத்த கட்டம் (முதன்மைத் தேர்வு / சான்றிதழ் சரிபார்ப்பு)',
    whatHappensEn: 'Candidates progress to the descriptive Mains exam, Certificate Verification (CV), Physical Test, or Oral Test (Interview) depending on the post.',
    whatHappensTa: 'பணியிடத்திற்கு ஏற்ப முதன்மைத் தேர்வு, சான்றிதழ் சரிபார்ப்பு அல்லது நேர்முகத் தேர்வு நடைபெறும்.',
    whatYouDoEn: 'Follow the specific schedule issued for your qualified stage. Upload original certificates promptly.',
    whatYouDoTa: 'அடுத்த கட்டத் தேர்வுக்குரிய அட்டவணையைப் பின்பற்றி முழுமையாகத் தயாராகுங்கள்.',
    keyTip: 'Aspire1 transitions your daily study schedule automatically into Mains / CV mode.'
  }
];

export const BEGINNER_GLOSSARY: BeginnerGlossaryItem[] = [
  {
    id: 'gloss_1',
    questionEn: 'What is a Notification?',
    questionTa: 'அறிவிக்கை (Notification) என்றால் என்ன?',
    answerEn: 'A Notification is the official legal document published by the examination commission. It provides the exact list of vacancies, eligibility criteria, exam syllabus, and the official opening and closing dates for applications.',
    answerTa: 'தேர்வு ஆணையத்தால் அரசிதழில் வெளியிடப்படும் அதிகாரப்பூர்வ சட்ட ஆவணம். இதில் காலிப்பணியிடங்கள், வயது வரம்பு, கல்வித்தகுதி, பாடத்திட்டம் மற்றும் விண்ணப்ப தேதிகள் குறிப்பிடப்பட்டிருக்கும்.'
  },
  {
    id: 'gloss_2',
    questionEn: 'What is OTR (One Time Registration)?',
    questionTa: 'ஒருமுறைப் பதிவு (OTR) என்றால் என்ன?',
    answerEn: 'In commissions like TNPSC, candidates must first create a One Time Registration profile with their basic details, photo, signature, and Aadhaar linkage. An OTR is valid for 5 years, but it is NOT an exam application on its own; you must still apply separately for each individual exam.',
    answerTa: 'தேர்வு ஆணையத்தின் இணையதளத்தில் அடிப்படை விவரங்களை ஒருமுறை பதிவு செய்யும் முறை. இது 5 ஆண்டுகளுக்கு செல்லுபடியாகும். OTR செய்தது மட்டுமே தேர்வுக்கு விண்ணப்பித்ததாகாது; ஒவ்வொரு தேர்வுக்கும் தனித்தனியாக விண்ணப்பிக்க வேண்டும்.'
  },
  {
    id: 'gloss_3',
    questionEn: 'What is a Hall Ticket?',
    questionTa: 'நுழைவுச் சீட்டு (Hall Ticket) என்றால் என்ன?',
    answerEn: 'The official admission pass issued 7-10 days prior to the exam. It contains your roll number, allocated examination venue address, reporting time, and exam hall rules. You must carry a printed physical copy along with photo ID.',
    answerTa: 'தேர்வுக்கு 7-10 நாட்களுக்கு முன்பு இணையத்தில் வெளியிடப்படும் அனுமதிச் சீட்டு. இதில் உங்கள் பதிவெண், தேர்வு மையம், நேரம் மற்றும் விதிமுறைகள் இருக்கும்.'
  },
  {
    id: 'gloss_4',
    questionEn: 'What is an Answer Key?',
    questionTa: 'விடைக் குறிப்பு (Answer Key) என்றால் என்ன?',
    answerEn: 'The set of answers recognized by the commission after the exam. First, a Tentative Key is published for candidates to raise objections against disputed questions. Later, the Final Key is used for official mark calculation.',
    answerTa: 'தேர்வு முடிந்ததும் ஆணையம் வெளியிடும் சரியான விடைகள் பட்டியல். இதில் சந்தேகம் இருப்பின் ஆதாரங்களுடன் ஆட்சேபனை தெரிவிக்கலாம்.'
  },
  {
    id: 'gloss_5',
    questionEn: 'What is an Experience Attempt?',
    questionTa: 'அனுபவ முயற்சி (Experience Attempt) என்றால் என்ன?',
    answerEn: 'If your target preparation year is 2027, an exam occurring in 2026 serves as an Experience Attempt. It allows you to experience real exam-hall conditions, OMR pacing, and strict time limits without personal pressure or false expectations.',
    answerTa: 'உங்கள் முதன்மை இலக்கு அடுத்த ஆண்டு என்றாலும், இந்த ஆண்டு நடக்கும் தேர்வை அனுபவத்திற்காக எழுதுவது. இதன் மூலம் தேர்வுக் கூட பயம் நீங்கி, நிஜமான தேர்வு அனுபவம் கிடைக்கும்.'
  }
];

export const INITIAL_NOTIFICATION_CHANNELS: NotificationChannelConfig[] = [
  {
    category: 'EXAM',
    label: 'Exam Announcements',
    description: 'Notifications when official exam dates or venue rosters are gazetted',
    enabled: true,
    isUrgent: true
  },
  {
    category: 'APPLICATION',
    label: 'Application Window Opening',
    description: 'Alert on the day online application portals open',
    enabled: true,
    isUrgent: false
  },
  {
    category: 'DEADLINE',
    label: 'Application Deadlines',
    description: 'High-urgency alerts 7 days and 48 hours before portals close',
    enabled: true,
    isUrgent: true
  },
  {
    category: 'HALL_TICKET',
    label: 'Hall Ticket Availability',
    description: 'Direct alert as soon as Hall Tickets are uploaded for download',
    enabled: true,
    isUrgent: true
  },
  {
    category: 'RESULT',
    label: 'Results & Answer Keys',
    description: 'Instant notification on provisional key releases and shortlisted merit rolls',
    enabled: true,
    isUrgent: false
  },
  {
    category: 'REVISION',
    label: 'Spaced Recall Reminders',
    description: 'Daily prompt when mistake notebook items are due for review',
    enabled: true,
    isUrgent: false
  },
  {
    category: 'STUDY',
    label: 'Daily Study Block Rhythm',
    description: 'Gentle reminder at your preferred daily study hour',
    enabled: true,
    isUrgent: false
  },
  {
    category: 'MOTIVATION',
    label: 'Weekly Progress Milestones',
    description: 'Occasional calm streak and syllabus milestone confirmations',
    enabled: false,
    isUrgent: false
  }
];
