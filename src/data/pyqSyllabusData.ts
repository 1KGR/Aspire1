import {
  AcademicPYQ,
  SyllabusUnitMetadata,
  SyllabusUnitId,
  ExamFamily,
} from '../types/pyq';

/**
 * Canonical Syllabus Units (Official TNPSC Curriculum Hierarchy)
 * Preserves the exact 12-unit structure of the reference source with full bilingual naming.
 */
export const CANONICAL_SYLLABUS_UNITS: SyllabusUnitMetadata[] = [
  {
    id: '1',
    code: 'UNIT-1',
    nameEn: 'General Science',
    nameTa: 'பொது அறிவியல்',
    descriptionEn: 'Scientific Knowledge, Nature of Universe, Elements, Genetics, Ecology, Human Physiology & Diseases.',
    descriptionTa: 'அறிவியல் அறிவு, பேரண்டத்தின் இயல்பு, தனிமங்கள், மரபியல், சூழலியல், மனித உடலியல் மற்றும் நோய்கள்.',
    themes: [
      {
        themeName: 'Life Science',
        topics: [
          'Classification of living organisms',
          'Genetics',
          'Human Diseases',
          'Nutrition and Dietetics',
          'Respiration and Excretion',
        ],
      },
      {
        themeName: 'Physical Science',
        topics: ['Mechanics and properties of matter', 'Electricity and Magnetism', 'Heat and Thermodynamics', 'Optics and Sound'],
      },
      {
        themeName: 'Chemical Science',
        topics: ['Acids, Bases and Salts', 'Carbon and its compounds', 'Fertilizers and Pesticides', 'Polymers and Plastics'],
      },
    ],
    totalPYQCount: 763,
    highYieldTopics: ['Human Diseases', 'Classification of living organisms', 'Genetics', 'Acids, Bases and Salts'],
  },
  {
    id: '2',
    code: 'UNIT-2',
    nameEn: 'Geography of India',
    nameTa: 'இந்தியாவின் புவியியல்',
    descriptionEn: 'Location, Physical features, Monsoon, Rainfall, Weather, Water resources, Soils, Minerals & Disaster Management.',
    descriptionTa: 'அமைவிடம், இயற்கை அமைவுகள், பருவமழை, மழைப்பொழிவு, காலநிலை, நீர் வளங்கள், மண், கனிமங்கள் மற்றும் பேரிடர் மேலாண்மை.',
    themes: [
      {
        themeName: 'Physical Geography',
        topics: ['Location and Physical features', 'River systems in India', 'Soils and Natural vegetation'],
      },
      {
        themeName: 'Climate and Weather',
        topics: ['Monsoon', 'Rainfall distribution', 'Climate change', 'Cyclones and weather patterns'],
      },
      {
        themeName: 'Natural Resources',
        topics: ['Minerals and natural resources', 'Forests and Wildlife', 'Agricultural patterns', 'Energy resources'],
      },
      {
        themeName: 'Disaster Management',
        topics: ['Natural calamity', 'Flood and Drought management', 'Environmental pollution', 'Disaster risk mitigation'],
      },
    ],
    totalPYQCount: 542,
    highYieldTopics: ['Monsoon', 'Minerals and natural resources', 'Natural calamity', 'River systems in India'],
  },
  {
    id: '3A',
    code: 'UNIT-3A',
    nameEn: 'History and Culture of India',
    nameTa: 'இந்தியாவின் வரலாறும் பண்பாடும்',
    descriptionEn: 'Indus Valley Civilization, Guptas, Delhi Sultans, Mughals, Marathas, Vijayanagar and South Indian Kingdoms.',
    descriptionTa: 'சிந்து சமவெளி நாகரிகம், குப்தர்கள், தில்லி சுல்தான்கள், முகலாயர்கள், மராத்தியர்கள், விஜயநகர மற்றும் தென்னிந்திய அரசுகள்.',
    themes: [
      {
        themeName: 'Ancient India',
        topics: ['Indus Valley Civilization', 'Vedic Age', 'Buddhism and Jainism', 'Mauryan Empire', 'Gupta Empire'],
      },
      {
        themeName: 'Medieval India',
        topics: ['Delhi Sultanate', 'Mughal Empire', 'Marathas and Peshwas', 'Vijayanagar and Bahmani Kingdoms'],
      },
      {
        themeName: 'South Indian History',
        topics: ['Pallavas', 'Imperial Cholas', 'Pandyas', 'Sangam Polity', 'Temple architecture and culture'],
      },
    ],
    totalPYQCount: 489,
    highYieldTopics: ['Indus Valley Civilization', 'Imperial Cholas', 'Mughal Empire', 'Gupta Empire'],
  },
  {
    id: '3B',
    code: 'UNIT-3B',
    nameEn: 'Indian National Movement',
    nameTa: 'இந்திய தேசிய இயக்கம்',
    descriptionEn: 'National Renaissance, Early uprising, 1857 Revolt, Indian National Congress, Extremism, Swadeshi & Leaders.',
    descriptionTa: 'தேசிய மறுமலர்ச்சி, தொடக்ககால எழுச்சிகள், 1857 புரட்சி, இந்திய தேசிய காங்கிரஸ், தீவிரவாதம், சுதேசி இயக்கம் மற்றும் தலைவர்கள்.',
    themes: [
      {
        themeName: 'Freedom Fighters and Leaders',
        topics: [
          'Netaji Subash Chandra Bose',
          'Mahatma Gandhi',
          'Bhagat Singh',
          'Jawaharlal Nehru',
          'B.R. Ambedkar',
          'Sardar Vallabhbhai Patel',
        ],
      },
      {
        themeName: 'Extremism & Swadeshi Era (1905–1917)',
        topics: ['Partition of Bengal', 'Swadeshi Movement', 'Revolutionary Movement', 'Surat Split', 'Home Rule League'],
      },
      {
        themeName: 'Gandhian Era (1917–1947)',
        topics: ['Non-Cooperation Movement', 'Civil Disobedience Movement', 'Quit India Movement', 'Cabinet Mission & Partition'],
      },
    ],
    totalPYQCount: 681,
    highYieldTopics: ['Netaji Subash Chandra Bose', 'Revolutionary Movement', 'Swadeshi Movement', '1857 Revolt'],
  },
  {
    id: '4',
    code: 'UNIT-4',
    nameEn: 'Indian Polity',
    nameTa: 'இந்திய ஆட்சியியல்',
    descriptionEn: 'Constitution of India, Preamble, Salient features, Fundamental Rights & Duties, DPSP, Union & State Executive, Judiciary.',
    descriptionTa: 'இந்திய அரசியலமைப்பு, முகப்புரை, சிறப்புக் கூறுகள், அடிப்படை உரிமைகள், கடமைகள், நெறிமுறைக் கோட்பாடுகள், நிர்வாகம், நீதித்துறை.',
    themes: [
      {
        themeName: 'Constitutional Framework',
        topics: [
          'Historical background and Making of Constitution',
          'Preamble to the Constitution',
          'Salient features of Constitution',
          'Citizenship',
        ],
      },
      {
        themeName: 'Rights and Principles',
        topics: [
          'Fundamental Rights (Articles 12-35)',
          'Directive Principles of State Policy (DPSP)',
          'Fundamental Duties (Article 51A)',
          'Constitutional Remedies (Article 32 & 226)',
        ],
      },
      {
        themeName: 'Union and State Executive',
        topics: [
          'President and Vice-President',
          'Prime Minister and Council of Ministers',
          'Parliament of India',
          'Governor and Chief Minister',
          'State Legislature',
        ],
      },
      {
        themeName: 'Judiciary and Local Governance',
        topics: [
          'Supreme Court of India',
          'High Courts and Subordinate Courts',
          'Panchayati Raj (73rd Amendment)',
          'Municipalities (74th Amendment)',
          'Constitutional Bodies (Election Commission, CAG, UPSC)',
        ],
      },
    ],
    totalPYQCount: 894,
    highYieldTopics: [
      'Fundamental Rights (Articles 12-35)',
      'Constitutional Remedies (Article 32 & 226)',
      'Preamble to the Constitution',
      'Panchayati Raj (73rd Amendment)',
    ],
  },
  {
    id: '5A',
    code: 'UNIT-5A',
    nameEn: 'Indian Economy',
    nameTa: 'இந்தியப் பொருளாதாரம்',
    descriptionEn: 'Nature of Indian economy, Five year plan models, NITI Aayog, Sources of revenue, Reserve Bank of India, Fiscal policy & GST.',
    descriptionTa: 'இந்தியப் பொருளாதாரத்தின் இயல்புகள், ஐந்தாண்டு திட்ட மாதிரிகள், நிதி ஆயோக், வருவாய் ஆதாரங்கள், ரிசர்வ் வங்கி, நிதிக் கொள்கை, ஜி.எஸ்.டி.',
    themes: [
      {
        themeName: 'Economic Structure & Planning',
        topics: ['Nature of Indian Economy', 'Five Year Plans and NITI Aayog', 'National Income accounting', 'Agriculture & Food Security'],
      },
      {
        themeName: 'Money, Banking & Public Finance',
        topics: ['Reserve Bank of India & Monetary Policy', 'Fiscal Policy and Budgeting', 'GST and Indirect Taxation', 'Finance Commission'],
      },
    ],
    totalPYQCount: 495,
    highYieldTopics: ['Reserve Bank of India & Monetary Policy', 'GST and Indirect Taxation', 'Five Year Plans and NITI Aayog'],
  },
  {
    id: '5B',
    code: 'UNIT-5B',
    nameEn: 'Development Administration in Tamil Nadu',
    nameTa: 'தமிழ்நாட்டின் வளர்ச்சி நிர்வாகம்',
    descriptionEn: 'Human Development Indicators, Social welfare schemes, Political parties & welfare programs, Economic trends in TN.',
    descriptionTa: 'மனித மேம்பாட்டுக் குறியீடுகள், சமூக நலத் திட்டங்கள், நலத்திட்டங்கள், தமிழ்நாட்டின் பொருளாதார போக்குகள், மின்னாளுமை.',
    themes: [
      {
        themeName: 'Social Welfare & Human Development',
        topics: ['Human Development Indicators in TN', 'Social Justice and Social Harmony', 'Education and Health systems in TN'],
      },
      {
        themeName: 'Tamil Nadu Geography & Schemes',
        topics: ['Disasters & its management', 'E-Governance initiatives in TN', 'Industrial map of Tamil Nadu', 'Welfare schemes for marginalized'],
      },
    ],
    totalPYQCount: 578,
    highYieldTopics: ['Disasters & its management', 'E-Governance initiatives in TN', 'Human Development Indicators in TN'],
  },
  {
    id: '6A',
    code: 'UNIT-6A',
    nameEn: 'Socio-Political Movements in Tamil Nadu',
    nameTa: 'தமிழ்நாட்டின் சமூக-அரசியல் இயக்கங்கள்',
    descriptionEn: 'Justice Party, Self Respect Movement, Dravidian Movement, Periyar E.V.R., C.N. Annadurai & Freedom Fighters in TN.',
    descriptionTa: 'நீதிக்கட்சி, சுயமரியாதை இயக்கம், திராவிட இயக்கம், தந்தை பெரியார், பேரறிஞர் அண்ணா மற்றும் தமிழ்நாட்டு விடுதலைப் போராட்ட வீரர்கள்.',
    themes: [
      {
        themeName: 'Periyar E.V. Ramasamy',
        topics: ['Justice Party and Dravidar Kazhagam', 'Self Respect Movement', 'Social reforms and women empowerment', 'Miscellaneous'],
      },
      {
        themeName: 'Tamil Nadu Freedom Fighters',
        topics: [
          'V.O. Chidambaranar',
          'Mahakavi Subramania Bharathiyar',
          'Subramaniya Siva',
          'Tiruppur Kumaran',
          'Veerapandiya Kattabomman',
          'Velu Nachiyar',
          'Other Freedom Fighters',
        ],
      },
    ],
    totalPYQCount: 521,
    highYieldTopics: ['Periyar E.V. Ramasamy', 'Justice Party and Dravidar Kazhagam', 'Tamil Nadu Freedom Fighters', 'Velu Nachiyar'],
  },
  {
    id: '6B',
    code: 'UNIT-6B',
    nameEn: 'History, Culture, Heritage & Socio-Political Movements in TN',
    nameTa: 'தமிழ்நாட்டின் வரலாறு, மரபு மற்றும் பண்பாடு',
    descriptionEn: 'History of Tamil Society, Archaeological discoveries, Sangam Age Literature, Folk arts, Music & Heritage.',
    descriptionTa: 'தமிழ் சமுதாய வரலாறு, தொல்லியல் கண்டுபிடிப்புகள் (கீழடி), சங்ககால இலக்கியம், நாட்டுப்புறக் கலைகள், இசை மற்றும் மரபு.',
    themes: [
      {
        themeName: 'Archaeology & Heritage',
        topics: ['Keezhadi and other Excavation sites', 'Sangam Age Society and Economy', 'Epigraphy and Inscriptions'],
      },
      {
        themeName: 'Tamil Literature',
        topics: ['Sangam Literature', 'Post-Sangam Epics (Silappadikaram, Manimekalai)', 'Bhakti Literature'],
      },
    ],
    totalPYQCount: 462,
    highYieldTopics: ['Keezhadi and other Excavation sites', 'Sangam Literature', 'Sangam Age Society and Economy'],
  },
  {
    id: '6C',
    code: 'UNIT-6C',
    nameEn: 'Thirukkural',
    nameTa: 'திருக்குறள்',
    descriptionEn: 'Significance of Thirukkural as secular literature, Relevance to everyday life, Impact on humanity, Universal values, Governance & Economics.',
    descriptionTa: 'மதச்சார்பற்ற இலக்கியம் என்ற வகையில் திருக்குறளின் முக்கியத்துவம், அன்றாட வாழ்வியல் தொடர்பு, ஆளுமை, உலகளாவிய விழுமியங்கள்.',
    themes: [
      {
        themeName: 'Philosophical & Secular Values',
        topics: ['Secular nature of Thirukkural', 'Universal brotherhood and Human values', 'Ethics in personal and public life'],
      },
      {
        themeName: 'Governance & Society in Kural',
        topics: ['Good Governance (Iraimaatchi)', 'Leadership and Administration', 'Economic principles and Agriculture in Kural'],
      },
    ],
    totalPYQCount: 298,
    highYieldTopics: ['Good Governance (Iraimaatchi)', 'Secular nature of Thirukkural', 'Universal brotherhood and Human values'],
  },
  {
    id: '7',
    code: 'UNIT-7',
    nameEn: 'Aptitude and Mental Ability',
    nameTa: 'திறனறிவும் மனக்கணக்கு நுண்ணறிவும்',
    descriptionEn: 'Simplification, Percentage, Highest Common Factor (HCF), Lowest Common Multiple (LCM), Ratio and Proportion, Simple & Compound Interest, Area & Volume.',
    descriptionTa: 'சுருக்குதல், சதவீதம், மீப்பெரு பொதுக் காரணி (HCF), மீச்சிறு பொது மடங்கு (LCM), விகிதம் மற்றும் விகிதாசாரம், தனிவட்டி, கூட்டுவட்டி, பரப்பளவு மற்றும் கனஅளவு.',
    themes: [
      {
        themeName: 'Arithmetic Aptitude',
        topics: ['Percentages', 'HCF and LCM', 'Ratio and Proportion', 'Simple and Compound Interest', 'Time and Work', 'Area and Volume'],
      },
    ],
    totalPYQCount: 812,
    highYieldTopics: ['Time and Work', 'Simple and Compound Interest', 'HCF and LCM', 'Percentages'],
  },
  {
    id: '8',
    code: 'UNIT-8',
    nameEn: 'Reasoning',
    nameTa: 'தருக்கக் காரணவியல்',
    descriptionEn: 'Logical Reasoning, Puzzles, Dice, Visual Reasoning, Alpha numeric Reasoning, Number Series.',
    descriptionTa: 'தருக்க அறிவு, புதிர்கள், பகடை, காட்சி காரணவியல், எண்ணெழுத்து காரணவியல், எண் வரிசை.',
    themes: [
      {
        themeName: 'Logical & Visual Reasoning',
        topics: ['Number Series', 'Logical Puzzles', 'Visual Reasoning & Patterns', 'Coding and Decoding'],
      },
    ],
    totalPYQCount: 345,
    highYieldTopics: ['Number Series', 'Visual Reasoning & Patterns', 'Logical Puzzles'],
  },
];

/**
 * Authentic Previous Year Questions Repository
 * Extracted directly from official commission gazette / TamizhiBooks source papers
 * with complete bilingual stems, tables, options, and structured explanations.
 */
export const AUTHENTIC_PYQ_REPOSITORY: AcademicPYQ[] = [
  // 1. PAPER 095 (2026) - Q.1: Commensalism, Mutualism (Match Table)
  {
    id: 'pyq-tnpsc-2026-095-001',
    number: 1,
    paperId: '095',
    paperName: 'COMBINED CIVIL SERVICES EXAMINATION - I IN GROUP - I SERVICES',
    paperYear: '2026',
    examFamily: 'Group I / IA / IB / IC',
    unitId: '1',
    unitNameEn: 'General Science',
    unitNameTa: 'பொது அறிவியல்',
    theme: 'Life Science',
    topic: 'Classification of living organisms',
    questionType: 'match_table',
    difficulty: 'MEDIUM',
    marks: 2,
    stemEn: 'Choose the right matches in the following pairs :',
    stemTa: 'பின்வரும் இணைகளில் சரியான பொருத்தங்களைத் தேர்ந்தெடுக்கவும் :',
    tableRows: [
      {
        leftEn: '(1) Commensalism',
        leftTa: '(1) கம்மென்சலிசம் (Commensalism)',
        rightEn: 'One population benefits but second one is neither benefited nor affected.',
        rightTa: 'ஒரு இனத்தொகுப்பு நன்மையடைகிறது. ஆனால் மற்றவைக்கு நன்மை தீமை இரண்டுமில்லை.',
      },
      {
        leftEn: '(2) Mutualism',
        leftTa: '(2) மியுச்சுயாலிசம் (Mutualism)',
        rightEn: 'Two populations living together but neither affects nor benefits.',
        rightTa: 'இரண்டு இனத்தொகுப்புகள் ஒன்றாக வாழ்பவை. ஆனால் நன்மையோ, தீமையோ இல்லை.',
      },
      {
        leftEn: '(3) Amensalism',
        leftTa: '(3) அமென்சலிசம் (Amensalism)',
        rightEn: 'One population prey on another at all times.',
        rightTa: 'எல்லா நேரங்களிலும் ஒரு இனத்தொகுப்பு மற்றொன்றை வேட்டையாடுகிறது.',
      },
      {
        leftEn: '(4) Competition',
        leftTa: '(4) போட்டி (Competition)',
        rightEn: 'Populations are not affecting directly but fight for resources.',
        rightTa: 'இனத்தொகுப்புகள் நேரடியாகப் பாதிக்கப்படாமல் வளங்களுக்காகப் போட்டியிடுகின்றன.',
      },
    ],
    options: [
      { label: 'A', textEn: '(2) and (3) are correct', textTa: '(2) மற்றும் (3) சரியானவை' },
      { label: 'B', textEn: '(1) and (3) are correct', textTa: '(1) மற்றும் (3) சரியானவை' },
      { label: 'C', textEn: '(1) and (4) are correct', textTa: '(1) மற்றும் (4) சரியானவை' },
      { label: 'D', textEn: '(3) and (4) are correct', textTa: '(3) மற்றும் (4) சரியானவை' },
      { label: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
    ],
    correctOption: 'C',
    explanation: {
      verdictTable: [
        {
          item: '(1) Commensalism',
          verdictEn: 'True',
          verdictTa: 'சரி',
          reasonEn: 'One species benefits, other unaffected — correct biological definition.',
          reasonTa: 'ஒன்று நன்மையடைகிறது, மற்றொன்று பாதிக்கப்படாது — சரியான வரையறை.',
        },
        {
          item: '(2) Mutualism',
          verdictEn: 'False',
          verdictTa: 'தவறு',
          reasonEn: 'The definition given is neutralism. Mutualism requires both species to benefit.',
          reasonTa: 'கொடுக்கப்பட்ட விளக்கம் நியூட்ரலிசம். மியுச்சுயாலிசத்தில் இருவரும் நன்மையடைவர்.',
        },
        {
          item: '(3) Amensalism',
          verdictEn: 'False',
          verdictTa: 'தவறு',
          reasonEn: 'The description given is predation. In amensalism, one is harmed while other is unaffected.',
          reasonTa: 'கொடுக்கப்பட்டது வேட்டையாடுதல் (predation). அமென்சலிசத்தில் ஒன்று பாதிக்கப்படும்.',
        },
        {
          item: '(4) Competition',
          verdictEn: 'True',
          verdictTa: 'சரி',
          reasonEn: 'Indirect harm through struggle for shared scarce resources.',
          reasonTa: 'வளங்களுக்காக மறைமுகமாக பாதிக்கப்படுதல் — சரியான வரையறை.',
        },
      ],
    },
    provenance: {
      type: 'OFFICIAL_PYQ',
      sourceName: 'Tamil Nadu Public Service Commission',
      paperName: 'Combined Civil Services Examination I (Group I Prelims)',
      year: '2026',
      verifiedAt: '2026-06-27',
      badgeText: 'Official PYQ · 2026 Group I (Q.1)',
    },
    intelligence: {
      repetitionFrequency: 4,
      appearanceYears: ['2026', '2024', '2022', '2021'],
      isHighYield: true,
      relatedTopicId: 'classification-living-organisms',
      relatedBookId: 'book-general-science',
      commonTrapEn: 'Do not confuse neutralism with mutualism or predation with amensalism.',
      commonTrapTa: 'நியூட்ரலிசத்தை மியுச்சுயாலிசத்துடனும், வேட்டையாடுதலை அமென்சலிசத்துடனும் குழப்பிக் கொள்ள வேண்டாம்.',
      insightTip: "You've seen ecological interactions appear across 4 recent exam cycles.",
    },
  },

  // 2. PAPER 095 (2026) - Q.3: Mendel's Law (Assertion & Reason)
  {
    id: 'pyq-tnpsc-2026-095-003',
    number: 3,
    paperId: '095',
    paperName: 'COMBINED CIVIL SERVICES EXAMINATION - I IN GROUP - I SERVICES',
    paperYear: '2026',
    examFamily: 'Group I / IA / IB / IC',
    unitId: '1',
    unitNameEn: 'General Science',
    unitNameTa: 'பொது அறிவியல்',
    theme: 'Life Science',
    topic: 'Genetics',
    questionType: 'assertion_reason',
    difficulty: 'HARD',
    marks: 2,
    stemEn: 'Assertion and Reason Type.',
    stemTa: 'வலியுறுத்தல் [A] மற்றும் காரணம் [R] வகை.',
    assertionEn:
      "Mendel's law of independent assortment: the genes for each character separate and enter the gametes independently of the genes of the other characters.",
    assertionTa:
      'மெண்டலின் சார்பின்றி ஒதுங்கும் விதியின்படி ஒவ்வொரு பண்புகள் மரபணுக்கள் தனித்தனியாக பிரிக்கப்பட்டு மற்ற பண்புகளின் மரபணுக்களில் இருந்து தனித்து ஒதுங்கும் கேமீட்டுகளை உள்ளிடுகின்றன.',
    reasonEn: 'Closely located genes assort independently.',
    reasonTa: 'நெருக்கமாக அமைந்துள்ள மரபணுக்கள் சார்பின்றி ஒதுங்கும்.',
    options: [
      { label: 'A', textEn: '[A] is correct but [R] is not correct', textTa: '[A] சரி ஆனால் [R] தவறு' },
      { label: 'B', textEn: '[A] is not correct but [R] is correct', textTa: '[A] தவறு ஆனால் [R] சரி' },
      { label: 'C', textEn: 'Both [A] and [R] are correct and [R] is the correct explanation of [A]', textTa: 'இரண்டும் சரியானவை மற்றும் [R] சரியான விளக்கம்' },
      { label: 'D', textEn: 'Both [A] and [R] are correct but [R] is not the correct explanation of [A]', textTa: 'இரண்டும் சரியானவை ஆனால் [R] சரியான விளக்கமல்ல' },
      { label: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
    ],
    correctOption: 'A',
    explanation: {
      verdictTable: [
        {
          item: 'Assertion [A]',
          verdictEn: 'True',
          verdictTa: 'சரி',
          reasonEn: 'Correct statement of Mendel’s Law of Independent Assortment.',
          reasonTa: 'மெண்டலின் சார்பின்றி ஒதுங்கும் விதியின் துல்லியமான வரைமுறை.',
        },
        {
          item: 'Reason [R]',
          verdictEn: 'False',
          verdictTa: 'தவறு',
          reasonEn: 'Genes located close together exhibit Genetic Linkage and tend to be inherited together, violating independent assortment.',
          reasonTa: 'ஒரே குரோமோசோமில் நெருக்கமாக அமைந்துள்ள மரபணுக்கள் பிணைப்படைந்து (linkage) இணைந்தே கடத்தப்படும்.',
        },
      ],
      whyEn: 'Independent assortment holds true only for unlinked genes located on different chromosomes or far apart on the same chromosome.',
      whyTa: 'சார்பின்றி ஒதுங்குதல் என்பது வெவ்வேறு குரோமோசோம்களில் உள்ள அல்லது வெகு தொலைவில் உள்ள மரபணுக்களுக்கே பொருந்தும்.',
    },
    provenance: {
      type: 'OFFICIAL_PYQ',
      sourceName: 'Tamil Nadu Public Service Commission',
      paperName: 'Combined Civil Services Examination I (Group I Prelims)',
      year: '2026',
      verifiedAt: '2026-06-27',
      badgeText: 'Official PYQ · 2026 Group I (Q.3)',
    },
    intelligence: {
      repetitionFrequency: 3,
      appearanceYears: ['2026', '2023', '2020'],
      isHighYield: true,
      relatedTopicId: 'genetics-mendel',
      relatedBookId: 'book-general-science',
      commonTrapEn: 'Examiners frequently test Morgan’s exception of Linkage against Mendel’s Independent Assortment.',
      commonTrapTa: 'மெண்டலின் சார்பின்றி ஒதுங்கும் விதிக்கு மோர்கனின் மரபணு பிணைப்பு (Linkage) விதிவிலக்கு என்பதை கவனிக்கவும்.',
      insightTip: 'Linked genes do not assort independently — high-yield genetic exception trap.',
    },
  },

  // 3. PAPER 095 (2026) - Q.4: Environmental Diseases (Match Table)
  {
    id: 'pyq-tnpsc-2026-095-004',
    number: 4,
    paperId: '095',
    paperName: 'COMBINED CIVIL SERVICES EXAMINATION - I IN GROUP - I SERVICES',
    paperYear: '2026',
    examFamily: 'Group I / IA / IB / IC',
    unitId: '1',
    unitNameEn: 'General Science',
    unitNameTa: 'பொது அறிவியல்',
    theme: 'Life Science',
    topic: 'Human Diseases',
    questionType: 'match_table',
    difficulty: 'EASY',
    marks: 2,
    stemEn: 'Match the following toxicological diseases with causative elements :',
    stemTa: 'பின்வருவனவற்றைப் பொருத்துக (நச்சு நோய்கள் மற்றும் காரணிகள்) :',
    tableRows: [
      { leftEn: '(a) Minamata disease', leftTa: '(a) மினமாட்டா நோய்', rightEn: '1. Nitrate', rightTa: '1. நைட்ரேட்' },
      { leftEn: '(b) Itai-Itai disease', leftTa: '(b) இடாய்-இடாய் நோய்', rightEn: '2. Mercury', rightTa: '2. பாதரசம்' },
      { leftEn: '(c) Black foot disease', leftTa: '(c) கருப்புப் பாத நோய்', rightEn: '3. Cadmium', rightTa: '3. காட்மியம்' },
      { leftEn: '(d) Blue baby syndrome', leftTa: '(d) நீலக் குழந்தை நோய்', rightEn: '4. Arsenic', rightTa: '4. ஆர்சனிக்' },
    ],
    options: [
      { label: 'A', textEn: '(a)-4, (b)-3, (c)-2, (d)-1', textTa: '(a)-4, (b)-3, (c)-2, (d)-1' },
      { label: 'B', textEn: '(a)-2, (b)-3, (c)-4, (d)-1', textTa: '(a)-2, (b)-3, (c)-4, (d)-1' },
      { label: 'C', textEn: '(a)-3, (b)-1, (c)-2, (d)-4', textTa: '(a)-3, (b)-1, (c)-2, (d)-4' },
      { label: 'D', textEn: '(a)-1, (b)-2, (c)-3, (d)-4', textTa: '(a)-1, (b)-2, (c)-3, (d)-4' },
      { label: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
    ],
    correctOption: 'B',
    explanation: {
      verdictTable: [
        { item: 'Minamata disease', verdictEn: 'Mercury (Hg)', verdictTa: 'பாதரசம் (Hg)', reasonEn: 'Methylmercury poisoning in Minamata Bay, Japan.', reasonTa: 'ஜப்பானின் மினமாட்டாவில் தொழிற்சாலை கழிவால் பாதரச நச்சு.' },
        { item: 'Itai-Itai disease', verdictEn: 'Cadmium (Cd)', verdictTa: 'காட்மியம் (Cd)', reasonEn: 'Cadmium mass poisoning causing excruciating bone and kidney damage.', reasonTa: 'காட்மியம் நச்சால் எலும்பு மற்றும் மூட்டு வலி நோய்.' },
        { item: 'Black foot disease', verdictEn: 'Arsenic (As)', verdictTa: 'ஆர்சனிக் (As)', reasonEn: 'Chronic arsenic poisoning through artesian well drinking water.', reasonTa: 'நிலத்தடி நீரில் ஆர்சனிக் கலப்பினால் ஏற்படும் நச்சு.' },
        { item: 'Blue baby syndrome', verdictEn: 'Nitrate (NO3)', verdictTa: 'நைட்ரேட் (NO3)', reasonEn: 'Methemoglobinemia in infants caused by high nitrate in groundwater.', reasonTa: 'அதிக நைட்ரேட் குழந்தைகளின் இரத்த ஆக்ஸிஜன் ஏற்புத் திறனைக் குறைக்கும்.' },
      ],
    },
    provenance: {
      type: 'OFFICIAL_PYQ',
      sourceName: 'Tamil Nadu Public Service Commission',
      paperName: 'Combined Civil Services Examination I (Group I Prelims)',
      year: '2026',
      verifiedAt: '2026-06-27',
      badgeText: 'Official PYQ · 2026 Group I (Q.4)',
    },
    intelligence: {
      repetitionFrequency: 5,
      appearanceYears: ['2026', '2024', '2023', '2022', '2020'],
      isHighYield: true,
      relatedTopicId: 'environmental-diseases',
      relatedBookId: 'book-general-science',
      commonTrapEn: 'Do not swap Minamata (Mercury) with Itai-Itai (Cadmium).',
      commonTrapTa: 'மினமாட்டா (பாதரசம்) மற்றும் இடாய்-இடாய் (காட்மியம்) இரண்டையும் குழப்பிக்கொள்ளாதீர்கள்.',
      insightTip: 'This exact 4-pollutant matching question has appeared in 5 out of the last 6 exam years.',
    },
  },

  // 4. PAPER 095 (2026) - Q.7: Tamil Nadu SW Monsoon (Assertion & Reason)
  {
    id: 'pyq-tnpsc-2026-095-007',
    number: 7,
    paperId: '095',
    paperName: 'COMBINED CIVIL SERVICES EXAMINATION - I IN GROUP - I SERVICES',
    paperYear: '2026',
    examFamily: 'Group I / IA / IB / IC',
    unitId: '2',
    unitNameEn: 'Geography of India',
    unitNameTa: 'இந்தியாவின் புவியியல்',
    theme: 'Climate and Weather',
    topic: 'Monsoon',
    questionType: 'assertion_reason',
    difficulty: 'MEDIUM',
    marks: 2,
    stemEn: 'Consider the geographical conditions and select the correct correlation :',
    stemTa: 'புவியியல் அமைப்பைக் கருத்தில் கொண்டு சரியான பொருத்தத்தைத் தேர்வு செய்க :',
    assertionEn: 'Tamil Nadu state remains dry during the South West Monsoon season.',
    assertionTa: 'தென்மேற்கு பருவக் காலத்தில் தமிழகத்தில் வறண்ட நிலையே காணப்படும்.',
    reasonEn:
      'Tamil Nadu coast lies in the rain shadow area of the Arabian sea current and is parallel to the Bay of Bengal current.',
    reasonTa:
      'தமிழ்நாட்டின் அமைவிடமானது அரபிக்கடல் நீரோட்டத்தின் மழை மறைவுப் பகுதியிலும், வங்காள விரிகுடா நீரோட்டத்திற்கு இணையாகவும் அமைந்துள்ளது.',
    options: [
      { label: 'A', textEn: '[A] is true but [R] is false', textTa: '[A] சரி ஆனால் [R] தவறானது' },
      { label: 'B', textEn: 'Both [A] and [R] are true and [R] is the correct explanation of [A]', textTa: 'இரண்டும் சரி மற்றும் [R] என்பது [A] இன் சரியான விளக்கம்' },
      { label: 'C', textEn: '[A] is false, [R] is true', textTa: '[A] தவறு, ஆனால் [R] சரி' },
      { label: 'D', textEn: 'Both [A] and [R] are true and [R] is not the correct explanation of [A]', textTa: 'இரண்டும் சரி ஆனால் [R] சரியான விளக்கமல்ல' },
      { label: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
    ],
    correctOption: 'B',
    explanation: {
      whyEn:
        'The Western Ghats act as a barrier to Arabian Sea branch winds, casting Tamil Nadu in the rain shadow. Concurrently, the Bay of Bengal branch winds blow parallel to the Coromandel coast without striking high terrain to cause orographic rainfall.',
      whyTa:
        'மேற்குத் தொடர்ச்சி மலைகள் அரபிக்கடல் கிளையைத் தடுத்து மழை மறைவுப் பகுதியாக தமிழ்நாட்டை மாற்றுகின்றன. அதே சமயம் வங்கக் கடல் கிளை கிழக்குக் கடற்கரைக்கு இணையாக வீசுகிறது.',
    },
    provenance: {
      type: 'OFFICIAL_PYQ',
      sourceName: 'Tamil Nadu Public Service Commission',
      paperName: 'Combined Civil Services Examination I (Group I Prelims)',
      year: '2026',
      verifiedAt: '2026-06-27',
      badgeText: 'Official PYQ · 2026 Group I (Q.7)',
    },
    intelligence: {
      repetitionFrequency: 4,
      appearanceYears: ['2026', '2023', '2022', '2021'],
      isHighYield: true,
      relatedTopicId: 'tn-monsoon-geography',
      relatedBookId: 'book-geography',
      commonTrapEn: 'Remember Tamil Nadu receives over 50% of its annual precipitation from the North East Monsoon, not SW Monsoon.',
      commonTrapTa: 'தமிழ்நாடு தன் 50%-க்கும் அதிகமான மழையை வடகிழக்குப் பருவமழையிலேயே பெறுகிறது என்பதை நினைவில் கொள்க.',
      insightTip: 'Rain shadow + Parallel current = core twin geographic rationale.',
    },
  },

  // 5. PAPER 095 (2026) - Q.10: Periyar Flag (Multi-statement)
  {
    id: 'pyq-tnpsc-2026-095-010',
    number: 10,
    paperId: '095',
    paperName: 'COMBINED CIVIL SERVICES EXAMINATION - I IN GROUP - I SERVICES',
    paperYear: '2026',
    examFamily: 'Group I / IA / IB / IC',
    unitId: '6A',
    unitNameEn: 'Socio-Political Movements in Tamil Nadu',
    unitNameTa: 'தமிழ்நாட்டின் சமூக-அரசியல் இயக்கங்கள்',
    theme: 'Periyar E.V. Ramasamy',
    topic: 'Justice Party and Dravidar Kazhagam',
    questionType: 'multi_statement',
    difficulty: 'HARD',
    marks: 2,
    stemEn: 'Which of the following statements are true about Thanthai Periyar?',
    stemTa: 'கீழே கொடுக்கப்பட்டுள்ள தொடர்களில் தந்தை பெரியார் பற்றிய சரியான தொடரைக் கூறுக.',
    statements: [
      {
        label: '(i)',
        textEn:
          'When the Justice party was renamed as Dravidar Kazhagam, Thanthai Periyar introduced the flag featuring a red circle on a black background.',
        textTa:
          'நீதிக்கட்சி திராவிடர் கழகம் என்று பெயர் மாற்றம் செய்யப்பட்ட போது கருப்பு பின்னணியுடன் சிவப்பு வட்டம் உள்ள கொடியை தந்தை பெரியார் அறிமுகப்படுத்தினார்.',
      },
      {
        label: '(ii)',
        textEn: 'The flag of Dravidar Kazhagam was introduced in the Trichy conference.',
        textTa: 'திருச்சி மாநாட்டில் திராவிடர் கழகத்தின் கொடி அறிமுகப்படுத்தப்பட்டது.',
      },
      {
        label: '(iii)',
        textEn: 'The red circle represented revolutionary thoughts.',
        textTa: 'கொடியின் சிவப்பு வட்டப்பகுதி புரட்சி சிந்தனைகளைக் குறிக்கிறது.',
      },
    ],
    options: [
      { label: 'A', textEn: '(i) only', textTa: '(i) மட்டும்' },
      { label: 'B', textEn: '(i) and (iii) only', textTa: '(i) மற்றும் (iii) மட்டும்' },
      { label: 'C', textEn: '(i) and (ii) only', textTa: '(i) மற்றும் (ii) மட்டும்' },
      { label: 'D', textEn: '(ii) and (iii) only', textTa: '(ii) மற்றும் (iii) மட்டும்' },
      { label: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
    ],
    correctOption: 'B',
    explanation: {
      verdictTable: [
        { item: 'Statement (i)', verdictEn: 'True', verdictTa: 'சரி', reasonEn: 'Flag was black background with central red circle.', reasonTa: 'கருப்பு பின்னணியில் சிவப்பு வட்டம் கொண்ட கொடி.' },
        { item: 'Statement (ii)', verdictEn: 'False', verdictTa: 'தவறு', reasonEn: 'It was introduced at the historic Salem Conference (1944), not Trichy.', reasonTa: '1944 சேலம் மாநாட்டில் அறிமுகப்படுத்தப்பட்டது, திருச்சியில் அல்ல.' },
        { item: 'Statement (iii)', verdictEn: 'True', verdictTa: 'சரி', reasonEn: 'Red circle symbolized rationalism and revolutionary change.', reasonTa: 'சிவப்பு வட்டம் புரட்சி மற்றும் பகுத்தறிவுக் கொள்கையைக் குறித்தது.' },
      ],
    },
    provenance: {
      type: 'OFFICIAL_PYQ',
      sourceName: 'Tamil Nadu Public Service Commission',
      paperName: 'Combined Civil Services Examination I (Group I Prelims)',
      year: '2026',
      verifiedAt: '2026-06-27',
      badgeText: 'Official PYQ · 2026 Group I (Q.10)',
    },
    intelligence: {
      repetitionFrequency: 3,
      appearanceYears: ['2026', '2024', '2022'],
      isHighYield: true,
      relatedTopicId: 'periyar-salem-conference',
      relatedBookId: 'book-tamil-nadu-movements',
      commonTrapEn: 'Salem Resolution (1944) vs Trichy Conference — Salem is the landmark renaming and flag launch venue.',
      commonTrapTa: 'சேலம் மாநாடு (1944) நீதிக்கட்சி பெயர் மாற்றப்பட்ட வரலாற்றுச் சிறப்புமிக்க நிகழ்வு.',
      insightTip: 'Salem Conference 1944 is a perpetual favourite in Unit 8 & 9 papers.',
    },
  },

  // 6. PAPER 095 (2026) - Q.12: Muslim League Founding (Simple MCQ)
  {
    id: 'pyq-tnpsc-2026-095-012',
    number: 12,
    paperId: '095',
    paperName: 'COMBINED CIVIL SERVICES EXAMINATION - I IN GROUP - I SERVICES',
    paperYear: '2026',
    examFamily: 'Group I / IA / IB / IC',
    unitId: '3B',
    unitNameEn: 'Indian National Movement',
    unitNameTa: 'இந்திய தேசிய இயக்கம்',
    theme: 'Extremism & Swadeshi Era (1905–1917)',
    topic: 'Miscellaneous',
    questionType: 'simple',
    difficulty: 'EASY',
    marks: 2,
    stemEn: 'Who was NOT among the founding members of the All India Muslim League in 1906?',
    stemTa: 'கீழ்க்காணும் தலைவர்களில் 1906 ஆம் ஆண்டு முஸ்லிம் லீக் நிறுவப்பட்ட போது அதன் நிறுவன உறுப்பினராக இல்லாதவர் யார்?',
    options: [
      { label: 'A', textEn: 'Nawab Salimullah', textTa: 'நவாப் சலீமுல்லா' },
      { label: 'B', textEn: 'Aga Khan', textTa: 'ஆகா கான்' },
      { label: 'C', textEn: 'Mohsin-Ul-Mulk', textTa: 'மொகசின்-உல்-முல்க்' },
      { label: 'D', textEn: 'M.A. Jinnah', textTa: 'மு.அ. ஜின்னா' },
      { label: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
    ],
    correctOption: 'D',
    explanation: {
      whyEn:
        'The All India Muslim League was established in December 1906 at Dacca by Nawab Salimullah, Aga Khan (first President), and Nawab Mohsin-ul-Mulk. Muhammad Ali Jinnah only joined the League in 1913.',
      whyTa:
        'முஸ்லிம் லீக் 1906 டிசம்பரில் டாக்காவில் நவாப் சலீமுல்லா, ஆகா கான் மற்றும் மொகசின்-உல்-முல்க் ஆகியோரால் தொடங்கப்பட்டது. மு.அ. ஜின்னா 1913-ல் தான் இணைந்தார்.',
    },
    provenance: {
      type: 'OFFICIAL_PYQ',
      sourceName: 'Tamil Nadu Public Service Commission',
      paperName: 'Combined Civil Services Examination I (Group I Prelims)',
      year: '2026',
      verifiedAt: '2026-06-27',
      badgeText: 'Official PYQ · 2026 Group I (Q.12)',
    },
    intelligence: {
      repetitionFrequency: 3,
      appearanceYears: ['2026', '2022', '2019'],
      isHighYield: false,
      relatedTopicId: 'muslim-league-1906',
      relatedBookId: 'book-national-movement',
      commonTrapEn: 'Jinnah was initially a member of the Indian National Congress and joined the Muslim League seven years after its founding.',
      commonTrapTa: 'ஜின்னா ஆரம்பத்தில் காங்கிரஸில் இருந்தார்; 1913-ல்தான் லீக்கில் சேர்ந்தார்.',
      insightTip: 'Negative phrasing ("Who was NOT...") is a classic time-trap.',
    },
  },

  // 7. PAPER 095 (2026) - Q.14: Assembly Bomb Case 1929 (Assertion & Reason)
  {
    id: 'pyq-tnpsc-2026-095-014',
    number: 14,
    paperId: '095',
    paperName: 'COMBINED CIVIL SERVICES EXAMINATION - I IN GROUP - I SERVICES',
    paperYear: '2026',
    examFamily: 'Group I / IA / IB / IC',
    unitId: '3B',
    unitNameEn: 'Indian National Movement',
    unitNameTa: 'இந்திய தேசிய இயக்கம்',
    theme: 'Extremism & Swadeshi Era (1905–1917)',
    topic: 'Revolutionary Movement',
    questionType: 'assertion_reason',
    difficulty: 'MEDIUM',
    marks: 2,
    stemEn: 'Assertion and Reason Type.',
    stemTa: 'வலியுறுத்தல் [A] மற்றும் காரணம் [R] வகை.',
    assertionEn:
      'On April 8, 1929 C.E. revolutionaries Bhagat Singh and Batukeshwar Dutt threw bombs into the Central Legislative Assembly.',
    assertionTa:
      'பொ.ஆ. 1929 ஏப்ரல் 8-ஆம் தேதி, புரட்சியாளர்களான பகத்சிங் மற்றும் பதுகேஷ்வர் தத் ஆகியோர் மத்திய சட்டப் பேரவையில் குண்டுகளை வீசினர்.',
    reasonEn:
      'Bhagat Singh and B.K. Dutt were protesting against the passage of the Public Safety Bill and the Trade Disputes Bill.',
    reasonTa:
      'பகத்சிங் மற்றும் பதுகேஷ்வர் தத் ஆகியோர் பொதுப் பாதுகாப்பு மசோதா மற்றும் தொழில் தகராறு மசோதாவை நிறைவேற்றுவதற்கு எதிராக செயல்பட்டனர்.',
    options: [
      { label: 'A', textEn: '[A] is true but [R] is false', textTa: '[A] சரியானது, ஆனால் [R] தவறானது' },
      { label: 'B', textEn: 'Both [A] and [R] are true and [R] is the correct explanation of [A]', textTa: 'இரண்டும் சரியானது, மேலும் [R] என்பது [A] விற்கான சரியான விளக்கம்' },
      { label: 'C', textEn: '[A] is false and [R] is true', textTa: '[A] தவறானது, [R] சரியானது' },
      { label: 'D', textEn: 'Both [A] and [R] are true, but [R] is not the correct explanation of [A]', textTa: 'இரண்டும் சரியானது, ஆனால் [R] சரியான விளக்கமல்ல' },
      { label: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
    ],
    correctOption: 'B',
    explanation: {
      whyEn:
        'The leaflets thrown along with smoke bombs declared "To make the deaf hear". The exact legislative provocation was the passing of the draconian Public Safety Bill and Trade Disputes Bill curbing civil liberties.',
      whyTa:
        'செவிடர் காது கேட்கவே இந்த குண்டு என துண்டுப்பிரசுரம் வீசினர். தொழிற்சங்க உரிமைகளை நசுக்கும் மசோதாக்களுக்கு எதிர்ப்பே இதன் நோக்கம்.',
    },
    provenance: {
      type: 'OFFICIAL_PYQ',
      sourceName: 'Tamil Nadu Public Service Commission',
      paperName: 'Combined Civil Services Examination I (Group I Prelims)',
      year: '2026',
      verifiedAt: '2026-06-27',
      badgeText: 'Official PYQ · 2026 Group I (Q.14)',
    },
    intelligence: {
      repetitionFrequency: 4,
      appearanceYears: ['2026', '2024', '2021', '2019'],
      isHighYield: true,
      relatedTopicId: 'bhagat-singh-hsra',
      relatedBookId: 'book-national-movement',
      commonTrapEn: 'Note that the bombs were harmless smoke canisters intended not to kill, but to create acoustic noise and disseminate leaflets.',
      commonTrapTa: 'குண்டுகள் யாரையும் காயப்படுத்த வீசப்படவில்லை, துண்டுப்பிரசுரங்கள் வழியே பிரச்சாரம் செய்யவே வீசப்பட்டது.',
      insightTip: 'April 8, 1929 + Trade Disputes Bill + Batukeshwar Dutt.',
    },
  },

  // 8. PAPER 014 (2025) - Indian Polity: Article 32 & Constitutional Remedies (Simple)
  {
    id: 'pyq-tnpsc-2025-014-042',
    number: 42,
    paperId: '014',
    paperName: 'COMBINED CIVIL SERVICES EXAMINATION - I IN GROUP - I and IA SERVICES',
    paperYear: '2025',
    examFamily: 'Group I / IA / IB / IC',
    unitId: '4',
    unitNameEn: 'Indian Polity',
    unitNameTa: 'இந்திய ஆட்சியியல்',
    theme: 'Rights and Principles',
    topic: 'Constitutional Remedies (Article 32 & 226)',
    questionType: 'simple',
    difficulty: 'EASY',
    marks: 2,
    stemEn: 'Under Article 32 of the Constitution of India, which of the following writs can be issued against both public and private bodies?',
    stemTa: 'இந்திய அரசியலமைப்பின் 32-வது பிரிவின் கீழ், அரசு மற்றும் தனியார் அமைப்புகளுக்கு எதிராக பிறப்பிக்கப்படக்கூடிய பேராணை எது?',
    options: [
      { label: 'A', textEn: 'Mandamus', textTa: 'செயலுறுத்தும் பேராணை (Mandamus)' },
      { label: 'B', textEn: 'Habeas Corpus', textTa: 'ஆட்கொணர்வு பேராணை (Habeas Corpus)' },
      { label: 'C', textEn: 'Certiorari', textTa: 'ஆவணக் கேட்பு பேராணை (Certiorari)' },
      { label: 'D', textEn: 'Quo-Warranto', textTa: 'தகுதிமுறை வினவும் பேராணை (Quo-Warranto)' },
      { label: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
    ],
    correctOption: 'B',
    explanation: {
      whyEn:
        'Habeas Corpus ("To have the body of") is the ONLY writ that can be enforced against both public authorities and private individuals who carry out unlawful detention. Mandamus and Quo-Warranto lie only against public/statutory bodies.',
      whyTa:
        'ஆட்கொணர்வு பேராணை (Habeas Corpus) மட்டுமே அரசு அதிகாரிகள் மற்றும் தனிநபர்கள் இருவருக்கும் எதிராக சட்டவிரோத தடுப்புக்காவலுக்கு எதிராகப் பிறப்பிக்கப்பட முடியும்.',
    },
    provenance: {
      type: 'OFFICIAL_PYQ',
      sourceName: 'Tamil Nadu Public Service Commission',
      paperName: 'Combined Civil Services Examination I (Group I Prelims)',
      year: '2025',
      verifiedAt: '2025-06-15',
      badgeText: 'Official PYQ · 2025 Group I (Q.42)',
    },
    intelligence: {
      repetitionFrequency: 6,
      appearanceYears: ['2025', '2024', '2023', '2022', '2021', '2019'],
      isHighYield: true,
      relatedTopicId: 'fundamental-rights-writs',
      relatedBookId: 'book-indian-polity',
      commonTrapEn: 'Mandamus CANNOT be issued against a private individual. Only Habeas Corpus applies to private actors.',
      commonTrapTa: 'செயலுறுத்தும் பேராணை தனிநபருக்கு எதிராகப் பொருந்தாது; ஆட்கொணர்வு மட்டுமே பொருந்தும்.',
      insightTip: "You've seen writ jurisdiction tested 6 times across past papers.",
    },
  },

  // 9. AI GENERATED QUESTION (DISTINCT PROVENANCE)
  {
    id: 'ai-gen-polity-dpsp-001',
    number: 101,
    paperId: 'ai-gen-adaptive',
    paperName: 'AspireAI Adaptive Diagnostic Drill (Groq Llama-3.3-70B / OSS-120B)',
    paperYear: '2026',
    examFamily: 'Group I / IA / IB / IC',
    unitId: '4',
    unitNameEn: 'Indian Polity',
    unitNameTa: 'இந்திய ஆட்சியியல்',
    theme: 'Rights and Principles',
    topic: 'Directive Principles of State Policy (DPSP)',
    questionType: 'assertion_reason',
    difficulty: 'HARD',
    marks: 2,
    stemEn: 'Consider the constitutional balance between Fundamental Rights and Directive Principles :',
    stemTa: 'அடிப்படை உரிமைகள் மற்றும் அரசு நெறிமுறைக் கோட்பாடுகளுக்கு இடையிலான தொடர்பை ஆராய்க :',
    assertionEn:
      'In the Minerva Mills case (1980), the Supreme Court ruled that the Constitution is founded on the bedrock of the balance between Part III and Part IV.',
    assertionTa:
      'மினர்வா மில்ஸ் வழக்கில் (1980), பகுதி III மற்றும் பகுதி IV ஆகியவற்றுக்கு இடையிலான சமநிலையின் அடித்தளத்தின் மீதே அரசியலமைப்பு நிறுவப்பட்டுள்ளது என உச்ச நீதிமன்றம் தீர்ப்பளித்தது.',
    reasonEn:
      'Directive Principles of State Policy are enforceable in a court of law under Article 37.',
    reasonTa:
      'அரசு நெறிமுறைக் கோட்பாடுகள் சரத்து 37-ன் கீழ் நீதிமன்றத்தால் நடைமுறைப்படுத்தத்தக்கவை.',
    options: [
      { label: 'A', textEn: '[A] is true but [R] is false', textTa: '[A] சரி ஆனால் [R] தவறு' },
      { label: 'B', textEn: 'Both [A] and [R] are true and [R] explains [A]', textTa: 'இரண்டும் சரி மற்றும் [R] சரியான விளக்கம்' },
      { label: 'C', textEn: '[A] is false but [R] is true', textTa: '[A] தவறு ஆனால் [R] சரி' },
      { label: 'D', textEn: 'Both [A] and [R] are false', textTa: 'இரண்டும் தவறு' },
      { label: 'E', textEn: 'Answer not known', textTa: 'விடை தெரியவில்லை' },
    ],
    correctOption: 'A',
    explanation: {
      whyEn:
        'Article 37 explicitly declares that Directive Principles are NOT enforceable by any court, though they are fundamental in the governance of the country. Minerva Mills (1980) cemented the doctrine of harmonious balance between Part III and IV.',
      whyTa:
        'சரத்து 37 அரசு நெறிமுறைக் கோட்பாடுகள் எந்தவொரு நீதிமன்றத்தாலும் நிலைநாட்ட முடியாதவை என்பதைத் தெளிவாகக் கூறுகிறது. எனவே [R] தவறு.',
    },
    provenance: {
      type: 'AI_GENERATED',
      sourceName: 'AspireAI Fast Study Engine',
      paperName: 'Adaptive Remedial Drill on Part IV Precedents',
      year: '2026',
      verifiedAt: '2026-09-28',
      badgeText: 'AI Generated · Adaptive Drill (Minerva Mills)',
    },
    intelligence: {
      repetitionFrequency: 1,
      appearanceYears: ['2026'],
      isHighYield: true,
      relatedTopicId: 'dpsp-vs-fr',
      relatedBookId: 'book-indian-polity',
      commonTrapEn: 'Do not confuse Article 37 (non-justiciable) with Article 32 (justiciable constitutional remedy).',
      commonTrapTa: 'சரத்து 37 (நீதிமன்றத்தால் கோர முடியாதது) மற்றும் சரத்து 32 ஆகியவற்றை குழப்ப வேண்டாம்.',
      insightTip: 'Generated to test your recent misconception on Article 37 enforceability.',
    },
  },

  // 10. COMMUNITY USER CONTRIBUTED QUESTION (DISTINCT PROVENANCE)
  {
    id: 'comm-user-thirukkural-001',
    number: 201,
    paperId: 'comm-study-circle',
    paperName: 'Chennai Civil Aspirants Study Circle — Peer Verified',
    paperYear: '2026',
    examFamily: 'Group II / IIA / III',
    unitId: '6C',
    unitNameEn: 'Thirukkural',
    unitNameTa: 'திருக்குறள்',
    theme: 'Governance & Society in Kural',
    topic: 'Good Governance (Iraimaatchi)',
    questionType: 'simple',
    difficulty: 'MEDIUM',
    marks: 2,
    stemEn: 'According to Thiruvalluvar in "Iraimaatchi" (Kural 385), which four qualities must an able ruler possess to gather wealth and protect his people?',
    stemTa: '"இயற்றலும் ஈட்டலும் காத்தலும் காத்த வகுத்தலும் வல்லது அரசு" (குறள் 385) — இக்குறளில் சிறந்த அரசிற்கு கூறப்படும் நான்கு கடமைகள் யாவை?',
    options: [
      {
        label: 'A',
        textEn: 'Creating revenue, accumulating it, protecting it, and justly distributing it.',
        textTa: 'பொருள் வரும் வழிகளை உருவாக்குதல், சேர்த்தல், பாதுகாத்தல், பகிர்ந்தளித்தல்.',
      },
      {
        label: 'B',
        textEn: 'Conquering lands, levying taxes, building forts, and rewarding soldiers.',
        textTa: 'நாடுகளை வெல்லுதல், வரி விதித்தல், கோட்டை கட்டுதல், படை வீரர்களுக்குப் பரிசு தருதல்.',
      },
      {
        label: 'C',
        textEn: 'Punishing foes, accumulating treasure, expanding boundaries, and maintaining spies.',
        textTa: 'பகைவரை தண்டித்தல், புதையல் சேர்த்தல், எல்லை விரிவாக்கம், ஒற்றரை வைத்திருத்தல்.',
      },
      {
        label: 'D',
        textEn: 'Conducting rituals, funding artists, building temples, and maintaining cavalry.',
        textTa: 'வேள்வி செய்தல், கலைஞர்களுக்கு நிதி அளித்தல், கோயில் கட்டுதல், குதிரைப்படை வளர்த்தல்.',
      },
      {
        label: 'E',
        textEn: 'Answer not known',
        textTa: 'விடை தெரியவில்லை',
      },
    ],
    correctOption: 'A',
    explanation: {
      whyEn:
        'Kural 385 defines the classic public finance mandate of a welfare state: 1. Creating resources (Iyattral), 2. Accumulating revenue (Eettal), 3. Safeguarding state assets (Kaathal), and 4. Equitable social distribution (Vaguthal).',
      whyTa:
        'பொருள் வரும் வழிகளை உண்டாக்குதல், சேர்த்தல், சேர்த்தவற்றைப் பாதுகாத்தல், காத்தவற்றை நல்வழியில் வகுத்துச் செலவு செய்தல் ஆகிய நான்கும் சிறந்த அரசின் கடமைகளாகும்.',
    },
    provenance: {
      type: 'COMMUNITY_SHARED',
      sourceName: 'Peer Study Circle (User: @Kavitha_IAS2026)',
      paperName: 'Thirukkural Governance Essentials Mock',
      year: '2026',
      verifiedAt: '2026-09-15',
      badgeText: 'Community Shared · Verified by Study Circle',
    },
    intelligence: {
      repetitionFrequency: 4,
      appearanceYears: ['2025', '2023', '2022', '2021'],
      isHighYield: true,
      relatedTopicId: 'thirukkural-governance',
      relatedBookId: 'book-thirukkural',
      commonTrapEn: 'Examiners frequently jumble the sequence of the four duties: Iyattral -> Eettal -> Kaathal -> Vaguthal.',
      commonTrapTa: 'நான்கு பணிகளின் வரிசை: இயற்றல் -> ஈட்டல் -> காத்தல் -> வகுத்தல்.',
      insightTip: 'Consistently asked in Group I & II Mains and Prelims under Unit 8.',
    },
  },
];

export const TAMIZHI_CANONICAL_UNITS = CANONICAL_SYLLABUS_UNITS;
export const ALL_ACADEMIC_PYQS = AUTHENTIC_PYQ_REPOSITORY;
