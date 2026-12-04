/**
 * ASPIRE1 — TNPSC MAINS DESCRIPTIVE ANSWER EVALUATION & RUBRIC DATA
 * Modeled after TNPSC Group 1 & Group 2 Mains Descriptive Papers:
 * - Group 1 Paper II (Modern History of India and Indian Culture, Social Issues)
 * - Group 1 Paper III (Indian Polity and Emerging Political Trends, Science & Technology)
 * - Group 1 Paper IV (Tamil Nadu Economy, Geography & Environment)
 * - Group 2 Mains Paper II (General Studies - Degree Standard)
 */

export interface MainsQuestion {
  id: string;
  exam: 'Group 1' | 'Group 2' | 'Group 1 & 2';
  paper: string;
  paperTamil: string;
  topic: string;
  topicTamil: string;
  marks: 10 | 15;
  wordLimit: number;
  timeLimitMinutes: number;
  questionEnglish: string;
  questionTamil: string;
  blueprint: {
    introHint: string;
    bodyDimensions: string[];
    tamilNaduSpecificFocus: string[];
    diagramRecommendation: string;
    conclusionHint: string;
  };
  sampleAspirantAnswer: string;
  modelAnswer: {
    introduction: string;
    bodySections: {
      heading: string;
      headingTamil: string;
      points: string[];
    }[];
    schematicDiagramDescription: string;
    conclusion: string;
  };
  highYieldKeywords: string[];
  rubricCriteria: {
    name: string;
    weightagePercent: number;
    description: string;
  }[];
}

export const TNPSC_MAINS_QUESTIONS: MainsQuestion[] = [
  {
    id: 'mains-q1-self-respect',
    exam: 'Group 1 & 2',
    paper: 'Paper II - General Studies (History & Social Justice)',
    paperTamil: 'தாள் II - வரலாறு & சமூக நீதி',
    topic: 'Self-Respect Movement & Socio-Political Transformation',
    topicTamil: 'சுயமரியாதை இயக்கம் & சமூக-அரசியல் மாற்றம்',
    marks: 15,
    wordLimit: 250,
    timeLimitMinutes: 15,
    questionEnglish:
      'Critically evaluate the contribution of the Self-Respect Movement founded by Thanthai Periyar to gender equality, eradication of caste hegemony, and social democracy in Tamil Nadu.',
    questionTamil:
      'தந்தை பெரியார் தோற்றுவித்த சுயமரியாதை இயக்கம் தமிழ்நாட்டில் பாலினச் சமத்துவம், சாதிய ஆதிக்க ஒழிப்பு மற்றும் சமூக ஜனநாயகத்திற்கு ஆற்றிய பங்களிப்பினைத் திறனாய்வு செய்க.',
    blueprint: {
      introHint: 'Founding of Self-Respect Movement (1925), Kanchipuram Congress exit, core ideology of rationalism (பகுத்தறிவு) and human dignity (சுயமரியாதை).',
      bodyDimensions: [
        'Women Empowerment: 1929 Chengalpattu First Self-Respect Conference resolutions (equal property rights, widow remarriage, Devadasi abolition).',
        'Self-Respect Marriages (சுயமரியாதைத் திருமணம்): Legally recognized by CN Annadurai in 1967 (Hindu Marriage TN Amendment Act).',
        'Anti-Caste Measures: Dropping caste surnames, temple entry movements (Vaikom Satyagraha), equality dining.',
        'Social Democracy & Reservation: Foundation for First Constitutional Amendment (1951, Article 15(4)) championed by Periyar and Kamarajar.',
      ],
      tamilNaduSpecificFocus: [
        '1929 Chengalpattu Conference',
        'Kudi Arasu, Viduthalai, Revolt publications',
        'Moovalur Ramamirtham Ammaiyar & Muthulakshmi Reddy alliance',
        'TN Hindu Marriage Act Amendment 1967 (Sec 7-A)',
      ],
      diagramRecommendation: 'Flowchart: Rationalism -> Social Reform -> Legal Enactments (1967 Marriage Act, 1989 Equal Inheritance Act) -> Current Dravidian Model.',
      conclusionHint: 'Conclude with how Tamil Nadu emerged as a pioneer in social indicators (HDI, female literacy, industrial workforce) through this ideological bedrock.',
    },
    sampleAspirantAnswer: `The Self-Respect Movement was started by Periyar E.V. Ramasamy in 1925 after he left the Congress party over the Cheranmadevi Gurukulam issue where caste discrimination was practiced in dining.

Women Empowerment:
Periyar fought for women rights. In the 1929 Chengalpattu conference, resolutions were passed demanding equal property rights for women, legal right to divorce, and widow remarriage. He encouraged women to cut their hair and avoid traditional enslaving rituals. Self-respect marriages were conducted without Brahmin priests and sanskrit mantras, which gave equal respect to the bride. Later in 1967, Chief Minister C.N. Annadurai legalized self-respect marriages.

Eradication of Caste:
Periyar led the Vaikom Satyagraha in 1924 for temple road access. He advised people to drop their caste surnames like Mudaliar, Pillai, Naicker, and Iyer. His newspapers like Kudi Arasu propagated rationalism and scientific temper.

Social Democracy:
When the Communal G.O. of 1921 was struck down by the Supreme Court in the Champakam Dorairajan case (1951), Periyar launched statewide protests. This forced Prime Minister Nehru to bring the First Constitutional Amendment adding Article 15(4).

Conclusion:
Thus, Periyar's Self-Respect Movement transformed Tamil Nadu from an orthodox feudal society into a progressive welfare state with highest social justice.`,
    modelAnswer: {
      introduction:
        'The Self-Respect Movement (சுயமரியாதை இயக்கம்), initiated by Thanthai Periyar in 1925 following the Cheranmadevi Gurukulam dining controversy and Kanchipuram Congress session, revolutionized the socio-political landscape of Tamil Nadu by placing human dignity, rationalism, and gender parity at the center of governance.',
      bodySections: [
        {
          heading: '1. Vanguard of Gender Equality & Women\'s Liberation',
          headingTamil: '1. பாலினச் சமத்துவம் & பெண் விடுதலை',
          points: [
            '1929 Chengalpattu First Provincial Conference: Historic resolutions demanding equal ancestral property rights for women, right to education, abolition of Devadasi system, and mutual consent divorce.',
            'Institutionalization of Self-Respect Marriages (சுயமரியாதைத் திருமணம்): Replaced patriarchal, caste-based ritualistic weddings with secular covenants of equality. Later institutionalized under Section 7-A of Hindu Marriage Act by the C.N. Annadurai government in 1967.',
            'Pioneer of Reproductive Autonomy: Periyar advocated birth control not merely for economic planning but as an instrument of bodily liberation for women decades before global feminist discourse.',
          ],
        },
        {
          heading: '2. Annihilation of Caste Hegemony & Cultural Renaissance',
          headingTamil: '2. சாதிய ஆதிக்க ஒழிப்பு & பண்பாட்டு மறுமலர்ச்சி',
          points: [
            'Shedding of Caste Surnames: Popularized the collective abandonment of patriarchal caste suffixes, establishing horizontal civic fraternity.',
            'Universal Temple Entry & Priesthood: Vaikom Satyagraha (1924) and Suchindram Satyagraha laid the groundwork for the 1970/2021 All Castes as Priests (அனைத்து சாதியினரும் அர்ச்சகர்) initiatives.',
            'Alternative Media: Propagated egalitarian ideas through Tamil publications like Kudi Arasu (1925), Puratchi, Pagutharivu, and English weekly Revolt.',
          ],
        },
        {
          heading: '3. Catalyst for Constitutional Social Democracy & Affirmative Action',
          headingTamil: '3. சமூக ஜனநாயகமும் இடஒதுக்கீட்டுப் பாதுகாப்பும்',
          points: [
            'First Constitutional Amendment (1951): Following the Champakam Dorairajan ruling, Periyar\'s mass agitation compelled Parliament to insert Article 15(4), safeguarding affirmative action across India.',
            'Bedrock for TN 69% Reservation: Created systemic consensus culminating in the Tamil Nadu Act 45 of 1994, which is shielded under the Ninth Schedule.',
          ],
        },
      ],
      schematicDiagramDescription:
        '[Self-Respect Ideology 1925] ──► [1929 Chengalpattu Platform] ──► [1951 Art 15(4) Amendment] ──► [1967 Marriage Act Sec 7-A] ──► [1989 Equal Property Rights Act (TN)] ──► [Modern Dravidian Welfare Model]',
      conclusion:
        'The Self-Respect Movement transformed political freedom into substantial socio-economic democracy. The progressive human development index of modern Tamil Nadu—including a 47% Higher Education Gross Enrolment Ratio and robust female workforce participation—is the direct structural legacy of this transformative mass movement.',
    },
    highYieldKeywords: [
      'Cheranmadevi Gurukulam',
      'Chengalpattu Conference 1929',
      'Self-Respect Marriage Sec 7-A',
      'Champakam Dorairajan 1951',
      'Article 15(4)',
      'Kudi Arasu',
      'Vaikom Satyagraha',
      'Social Democracy',
      'Act 45 of 1994',
      'Human Dignity',
    ],
    rubricCriteria: [
      {
        name: 'Content Relevance & Historical Evidence',
        weightagePercent: 40,
        description: 'Accuracy of historical milestones, conferences, legal acts, and specific dates.',
      },
      {
        name: 'Analytical Structure & Multi-dimensional Coverage',
        weightagePercent: 25,
        description: 'Categorization into Gender, Caste, Democracy with balanced sub-headings.',
      },
      {
        name: 'Tamil Nadu Specific Governance Focus',
        weightagePercent: 20,
        description: 'Direct linkage to modern Tamil Nadu social indicators, acts, and institutional policies.',
      },
      {
        name: 'Administrative Synthesis & Conclusion',
        weightagePercent: 15,
        description: 'Mature civil services tone, schematic flow, and forward-looking governance synthesis.',
      },
    ],
  },
  {
    id: 'mains-q2-69-reservation',
    exam: 'Group 1',
    paper: 'Paper III - General Studies (Indian Polity & Governance)',
    paperTamil: 'தாள் III - இந்திய அரசியல் & நிருவாகம்',
    topic: 'Tamil Nadu 69% Reservation & Ninth Schedule Safeguard',
    topicTamil: 'தமிழ்நாடு 69% இடஒதுக்கீடு & 9-வது அட்டவணைப் பாதுகாப்பு',
    marks: 15,
    wordLimit: 250,
    timeLimitMinutes: 15,
    questionEnglish:
      'Analyze the constitutional, legal, and sociological validity of the Tamil Nadu 69% reservation quota in light of the Indra Sawhney judgment and the 76th Constitutional Amendment Act.',
    questionTamil:
      'இந்திரா சாஹ்னி தீர்ப்பு மற்றும் 76-வது அரசியலமைப்புத் திருத்தச் சட்டத்தின் பின்னணியில், தமிழ்நாட்டின் 69% இடஒதுக்கீட்டின் அரசியலமைப்பு, சட்டம் மற்றும் சமூகவியல் செல்லுபடியாகும் தன்மையை ஆராய்க.',
    blueprint: {
      introHint: 'Evolution from 1921 Communal G.O. to 69% in 1990. Indra Sawhney (1992) 50% ceiling rule.',
      bodyDimensions: [
        'Indra Sawhney Judgement (1992): 50% cap on vertical reservations, but allowed exceptions for extraordinary situations in far-flung areas/special conditions.',
        'Enactment of Tamil Nadu Act 45 of 1994: Unanimous state assembly resolution to maintain 69% quota under Article 31C and Article 46.',
        '76th Constitutional Amendment Act 1994: Placed TN Act 45 of 1994 under the Ninth Schedule of the Indian Constitution.',
        'I.R. Coelho Case (2007): Supreme Court held Ninth Schedule laws inserted after April 24, 1973 (Kesavananda Bharati date) are subject to judicial review for Basic Structure violation.',
        'Empirical Justification: Backward Classes Commission reports (Ambasankar Commission, Janarthanam Commission) establishing over 87% backward demographic.',
      ],
      tamilNaduSpecificFocus: [
        'Tamil Nadu Act 45 of 1994',
        '76th Constitutional Amendment 1994',
        'Article 31C & Article 46',
        'Ambasankar Commission',
        'SV. Ramasamy / Minorities Welfare Dept data',
      ],
      diagramRecommendation: 'Timeline Box: 1992 Indra Sawhney 50% Rule ➔ 1993 TN Assembly Resolution ➔ 1994 TN Act 45 ➔ 1994 76th CAA (9th Sched) ➔ 2007 I.R. Coelho Test.',
      conclusionHint: 'Conclude on proportionate social justice balancing merit and representation, urging national demographic caste census.',
    },
    sampleAspirantAnswer: `Tamil Nadu has a long history of reservation starting from the Communal G.O. of 1921 by the Justice Party.

Background:
In the Indra Sawhney case of 1992, the Supreme Court fixed a 50% ceiling limit on reservations. However, in Tamil Nadu, 69% reservation was already in place (BC 30%, MBC 20%, SC 18%, ST 1%). To protect this, Chief Minister J. Jayalalithaa passed a special act in the Tamil Nadu Assembly.

Tamil Nadu Act 45 of 1994:
This act was passed under Article 31C of the Directive Principles of State Policy (Article 46 to protect educational and economic interests of SC, ST and weaker sections). The state requested the central government to place this act in the Ninth Schedule so that it cannot be challenged in court.

76th Amendment:
In 1994, Parliament enacted the 76th Constitutional Amendment Act placing the Tamil Nadu Act in entry 257A of the Ninth Schedule.

Judicial Scrutiny:
Later in the I.R. Coelho case (2007), the Supreme Court ruled that all laws added to the 9th Schedule after 1973 are open to judicial review if they violate the Basic Structure. The Supreme Court has asked Tamil Nadu to produce quantifiable data on backward classes.

Conclusion:
The 69% model has helped Tamil Nadu achieve high literacy and industrial growth by empowering all communities.`,
    modelAnswer: {
      introduction:
        'Tamil Nadu\'s 69% reservation matrix is a landmark statutory framework embodying substantive equality (Articles 14, 15(4), 16(4)) and Directive Principles (Article 46). In response to the 50% cap formulated in Indra Sawhney v. Union of India (1992), Tamil Nadu created a sui generis constitutional defense via state legislation and Ninth Schedule immunity.',
      bodySections: [
        {
          heading: '1. The Constitutional Crisis & Enactment of TN Act 45 of 1994',
          headingTamil: '1. அரசியலமைப்பு நெருக்கடியும் 1994 தமிழ்நாடு சட்டம் 45-ம்',
          points: [
            'Indra Sawhney (1992) ruling imposed a 50% rule for vertical reservations, while permitting departures in "extraordinary situations" based on quantifiable demographic conditions.',
            'Tamil Nadu Legislative Assembly unanimously passed the Tamil Nadu Backward Classes, Scheduled Castes and Scheduled Tribes (Reservation of Seats in Educational Institutions and of Appointments or Posts in the Services under the State) Act, 1993 (Act 45 of 1994).',
            'Enacted invoking Article 31C to give effect to Article 46 of the Directive Principles, protecting state policy against Article 14 and 19 challenges.',
          ],
        },
        {
          heading: '2. The 76th Constitutional Amendment & Ninth Schedule Shield',
          headingTamil: '2. 76-வது திருத்தச் சட்டமும் ஒன்பதாம் அட்டவணைப் பாதுகாப்பும்',
          points: [
            'To insulate the legislation from Article 31B immunity challenge, Parliament passed the 76th Constitutional Amendment Act, 1994, placing Act 45 of 1994 as Entry 257-A in the Ninth Schedule.',
            'Evolution of Judicial Review: In I.R. Coelho v. State of Tamil Nadu (2007), the Supreme Court affirmed that laws inserted into the Ninth Schedule post-April 24, 1973 (Kesavananda Bharati) remain subject to judicial review if they abrogate the Basic Structure doctrine (golden triangle of Arts 14, 19, 21).',
            'Quantifiable Data Mandate: In M. Nagaraj (2006) and Jarnail Singh (2018), the apex court reiterated the necessity of empirical data demonstrating backwardness and inadequacy of representation.',
          ],
        },
        {
          heading: '3. Sociological Justification & Empirical Grounding',
          headingTamil: '3. சமூகவியல் நியாயமும் அனுபவப்பூர்வத் தரவுகளும்',
          points: [
            'Demographic Reality: Backward classes (BC, BCM, MBC/DNC, SC, ST) constitute over 87% of Tamil Nadu\'s population, making a 50% cap disproportionate to social reality.',
            'Demonstrable Outcomes: Far from diluting administrative efficiency (Art 335), Tamil Nadu ranks among India\'s top states in Gross State Domestic Product (GSDP), industrial output, and healthcare infrastructure.',
          ],
        },
      ],
      schematicDiagramDescription:
        '[Indra Sawhney 1992 (50% rule)] ──► [TN Act 45 of 1994 (Art 31C/46)] ──► [76th CAA 1994 (9th Sched Entry 257A)] ──► [I.R. Coelho 2007 (Basic Structure test)] ──► [EWS 103rd CAA 2022 (Breached 50% cap nationally)]',
      conclusion:
        'The recent Supreme Court affirmation of the 103rd Constitutional Amendment (EWS Quota) established that the 50% ceiling is neither inviolable nor part of the Basic Structure. Tamil Nadu\'s 69% reservation model stands vindicated as a proactive institutional mechanism reconciling affirmative action with state economic dynamism.',
    },
    highYieldKeywords: [
      'Indra Sawhney 1992',
      'Tamil Nadu Act 45 of 1994',
      '76th Constitutional Amendment',
      'Ninth Schedule Entry 257-A',
      'Article 31C & 46',
      'I.R. Coelho Case 2007',
      'Basic Structure Doctrine',
      'Substantive Equality',
      'Article 335 Efficiency',
      'EWS 103rd Amendment',
    ],
    rubricCriteria: [
      {
        name: 'Constitutional Case Law & Statutory Precision',
        weightagePercent: 40,
        description: 'Mention of Indra Sawhney, 76th Amendment, Act 45 of 1994, I.R. Coelho, and Articles 31C/46.',
      },
      {
        name: 'Logical Flow & Analytical Defense',
        weightagePercent: 25,
        description: 'Coherent progression from legal crisis to legislative remedy and judicial review.',
      },
      {
        name: 'Empirical Governance & Sociological Impact',
        weightagePercent: 20,
        description: 'Demographic rationale, social indicators, and administrative performance in TN.',
      },
      {
        name: 'Administrative Synthesis & Balanced Perspective',
        weightagePercent: 15,
        description: 'Neutral constitutional analysis reflecting civil service examination maturity.',
      },
    ],
  },
  {
    id: 'mains-q3-egovernance',
    exam: 'Group 2',
    paper: 'Paper II - General Studies (Administration of Union & States)',
    paperTamil: 'தாள் II - மத்திய & மாநில நிருவாகம்',
    topic: 'Digital Governance & e-Sevai Delivery in Tamil Nadu',
    topicTamil: 'டிஜிட்டல் நிருவாகம் & இ-சேவை மக்கள் சேவை',
    marks: 10,
    wordLimit: 150,
    timeLimitMinutes: 10,
    questionEnglish:
      'Discuss the role of the Tamil Nadu e-Governance Agency (TNeGA) in fostering transparent, paperless, and citizen-centric public service delivery. Highlight two flagship citizen portals.',
    questionTamil:
      'வெளிப்படையான, காகிதமில்லா மற்றும் மக்களை மையமாகக் கொண்ட பொது சேவை வழங்கலில் தமிழ்நாடு மின்னாளுமை முகமையின் (TNeGA) பங்கினை விவாதிக்க. இரண்டு முக்கிய மக்கள் இணையதளங்களை விளக்குக.',
    blueprint: {
      introHint: 'TNeGA formed under Information Technology and Digital Services Department. Mission of SMART governance.',
      bodyDimensions: [
        'TNeGA Architecture: State Data Centre (TNSDC), Tamil Nadu State Wide Area Network (TNSWANS), BharatNet/TNeGA fiber backbone.',
        'e-Sevai Portal: Delivery of over 300+ G2C services (Community certificates, Nativity, Income, Encumbrance, Patta/Chitta transfers).',
        'Flagship Portal 1 - e-Sevai / e-District: Real-time digital signing, QR-code verification, eliminating physical touts.',
        'Flagship Portal 2 - Uzhavan App (உழவன் செயலி): Comprehensive farmer portal for subsidies, crop insurance, market prices, and farm machinery booking.',
        'Makkal Number (People Registry): Unified citizen database preventing leakage and facilitating direct benefit transfer.',
      ],
      tamilNaduSpecificFocus: [
        'TNeGA',
        'e-Sevai Centers',
        'Uzhavan App',
        'Tnreginet (Inspector General of Registration)',
        'Makkal Portal',
      ],
      diagramRecommendation: 'Diagram: Citizen ◄──► e-Sevai Portal / Mobile App ◄──► TNeGA Cloud / TNSDC ◄──► Direct Benefit Transfer / Digital Certificate.',
      conclusionHint: 'Conclude on bridging digital divide, ensuring last-mile delivery, and cyber security safeguards.',
    },
    sampleAspirantAnswer: `Tamil Nadu e-Governance Agency (TNeGA) is the nodal agency for implementing IT projects in Tamil Nadu under the IT Department.

Role of TNeGA:
1. Paperless Governance: Issues online certificates like Community, Income, First Graduate certificates.
2. Transparency: Reduces corruption and bureaucratic delays by direct digital delivery.
3. Common Service Centers: Operates e-Sevai centers across all districts through PACS, TACTV, and Village Poverty Reduction Committees.

Flagship Portals:
1. e-Sevai Portal: Delivers over 300 government-to-citizen (G2C) services. Citizens can track application status online and download QR-code enabled certificates.
2. Uzhavan App: A mobile application for farmers providing information on seed availability, weather forecasts, crop insurance, and agricultural equipment rental.

Conclusion:
TNeGA has made Tamil Nadu one of the leading digital states in India ensuring doorstep governance.`,
    modelAnswer: {
      introduction:
        'The Tamil Nadu e-Governance Agency (TNeGA), functioning under the Information Technology and Digital Services Department, acts as the sovereign technological catalyst for realizing SMART (Simple, Moral, Accountable, Responsive, and Transparent) governance across Tamil Nadu.',
      bodySections: [
        {
          heading: '1. Pillars of TNeGA Digital Infrastructure',
          headingTamil: '1. TNeGA டிஜிட்டல் உள்கட்டமைப்புத் தூண்கள்',
          points: [
            'State-of-the-Art Core: Powers the Tamil Nadu State Data Centre (TNSDC) and TNSWAN-2, providing high-speed secure connectivity to all taluk and block headquarters.',
            'Decentralized e-Sevai Network: Over 14,000+ e-Sevai centers operated via TACTV, PACS, and CSCs delivering 350+ G2C and G2B services with verifiable cryptographic QR codes.',
            'Predictive Governance: Implementing AI-driven systems like the Tamil Nadu People Hub (Makkal ID) for seamless direct benefit transfers (DBT).',
          ],
        },
        {
          heading: '2. Flagship Citizen Platforms',
          headingTamil: '2. முதன்மையான மக்கள் சேவைத் தளங்கள்',
          points: [
            'Tnreginet & e-District: Revolutionized revenue administration through instant Patta-Chitta transfers, encumbrance certificates (EC), and marriage registrations, curbing intermediary corruption.',
            'Uzhavan Mobile App (உழவன் செயலி): Integrated bilingual portal offering 12 agricultural services including PM-KISAN tracking, subsidized seed stocks, custom hiring centers for farm machinery, and daily market mandi prices.',
          ],
        },
      ],
      schematicDiagramDescription:
        '[Citizen Demand] ──► [e-Sevai / Mobile App] ──► [TNeGA Blockchain / People Hub] ──► [Department Approval] ──► [QR-Verified Certificate / DBT]',
      conclusion:
        'Through TNeGA, Tamil Nadu has transitioned from passive bureaucracy to proactive digital service delivery, ensuring administrative equity for both rural and urban citizens.',
    },
    highYieldKeywords: [
      'TNeGA',
      'SMART Governance',
      'TNSDC & TNSWAN',
      'e-Sevai Network',
      'Tnreginet',
      'Uzhavan App',
      'QR Code Verification',
      'Makkal Hub (People Hub)',
      'Paperless Administration',
    ],
    rubricCriteria: [
      {
        name: 'Institutional Understanding & Digital Architecture',
        weightagePercent: 40,
        description: 'Mention of TNeGA, TNSDC, G2C services, paperless administration.',
      },
      {
        name: 'Flagship Platform Analysis',
        weightagePercent: 30,
        description: 'Specific features of e-Sevai and Uzhavan App / Tnreginet.',
      },
      {
        name: 'Citizen Impact & Transparency Outcomes',
        weightagePercent: 30,
        description: 'Reduction in corruption, last-mile reach, administrative velocity.',
      },
    ],
  },
];

export interface MainsEvaluationResult {
  score: number;
  maxMarks: number;
  percentage: number;
  gradeBand: 'Topper (Rank 1-50)' | 'Interview Call' | 'Borderline Competitive' | 'Needs Deep Revision';
  rubricBreakdown: {
    criterionName: string;
    maxScore: number;
    awardedScore: number;
    remarks: string;
  }[];
  detectedKeywords: string[];
  missingKeywords: string[];
  wordCount: number;
  wordLimitStatus: 'Optimal' | 'Under-length' | 'Over-length';
  structureCheck: {
    hasIntroduction: boolean;
    hasSubheadings: boolean;
    hasSchematicOrBox: boolean;
    hasTamilNaduReferences: boolean;
    hasConclusion: boolean;
  };
  examinerNotes: string[];
}

export function evaluateMainsAnswer(
  answerText: string,
  question: MainsQuestion
): MainsEvaluationResult {
  const cleanText = answerText.trim();
  const words = cleanText ? cleanText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  const lower = cleanText.toLowerCase();

  // Word count evaluation
  let wordLimitStatus: 'Optimal' | 'Under-length' | 'Over-length' = 'Optimal';
  if (wordCount < question.wordLimit * 0.7) {
    wordLimitStatus = 'Under-length';
  } else if (wordCount > question.wordLimit * 1.3) {
    wordLimitStatus = 'Over-length';
  }

  // High yield keywords detection
  const detectedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  for (const kw of question.highYieldKeywords) {
    const kwLower = kw.toLowerCase();
    if (lower.includes(kwLower) || lower.includes(kwLower.split(' ')[0])) {
      detectedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  // Structural feature inspection
  const hasIntroduction = /introduction|background|origin|founded|initiated|evolution|தொடக்க|முன்னுரை/i.test(lower) || words.length > 30;
  const hasSubheadings = /(\d+\.|\b(heading|section|pillar|dimension|role|features|challenge|impact)\b|:)/i.test(answerText);
  const hasSchematicOrBox = /(──►|->|---|\[.*\]|flowchart|timeline|schematic|வடிவமைப்பு)/i.test(answerText);
  const hasTamilNaduReferences = /tamil nadu|chennai|periyar|annadurai|dravidian|tnega|act 45|g\.o\.|kudi arasu|69%|esevai|uzhavan|தமிழ்நாடு|பெரியார்/i.test(lower);
  const hasConclusion = /conclusion|way forward|thus|hence|overall|future|முடிவுரை|சுருக்கம்/i.test(lower);

  const keywordRatio = question.highYieldKeywords.length > 0 
    ? detectedKeywords.length / question.highYieldKeywords.length 
    : 0.5;

  let structureScoreFactor = 0.5;
  if (hasIntroduction) structureScoreFactor += 0.1;
  if (hasSubheadings) structureScoreFactor += 0.15;
  if (hasSchematicOrBox) structureScoreFactor += 0.15;
  if (hasTamilNaduReferences) structureScoreFactor += 0.1;
  if (hasConclusion) structureScoreFactor += 0.1;
  structureScoreFactor = Math.min(1.0, structureScoreFactor);

  // Rubric calculation
  let totalScore = 0;
  const rubricBreakdown = question.rubricCriteria.map((crit) => {
    const criterionMax = (crit.weightagePercent / 100) * question.marks;
    let multiplier = 0.5;

    if (crit.name.includes('Content') || crit.name.includes('Historical') || crit.name.includes('Statutory')) {
      multiplier = 0.35 + keywordRatio * 0.6;
    } else if (crit.name.includes('Structure') || crit.name.includes('Analytical')) {
      multiplier = structureScoreFactor;
    } else if (crit.name.includes('Tamil Nadu')) {
      multiplier = hasTamilNaduReferences ? (0.6 + keywordRatio * 0.35) : 0.4;
    } else {
      multiplier = 0.5 + (hasConclusion ? 0.3 : 0.0) + (wordLimitStatus === 'Optimal' ? 0.15 : 0.0);
    }

    // Clamp multiplier
    multiplier = Math.min(0.96, Math.max(0.2, multiplier));
    const awarded = parseFloat((criterionMax * multiplier).toFixed(1));
    totalScore += awarded;

    return {
      criterionName: crit.name,
      maxScore: parseFloat(criterionMax.toFixed(1)),
      awardedScore: awarded,
      remarks:
        multiplier >= 0.8
          ? 'Exemplary coverage with authentic administrative precision.'
          : multiplier >= 0.6
          ? 'Good grasp of core concepts; could enrich with statistical data.'
          : 'Basic overview; needs deeper citation of commissions and government acts.',
    };
  });

  totalScore = parseFloat(Math.min(question.marks, totalScore).toFixed(1));
  const percentage = Math.round((totalScore / question.marks) * 100);

  let gradeBand: MainsEvaluationResult['gradeBand'] = 'Needs Deep Revision';
  if (percentage >= 75) gradeBand = 'Topper (Rank 1-50)';
  else if (percentage >= 60) gradeBand = 'Interview Call';
  else if (percentage >= 45) gradeBand = 'Borderline Competitive';

  const examinerNotes: string[] = [];
  if (wordLimitStatus === 'Under-length') {
    examinerNotes.push(`Answer is below target length (${wordCount}/${question.wordLimit} words). Expand on state policies and case citations.`);
  } else if (wordLimitStatus === 'Over-length') {
    examinerNotes.push(`Answer exceeds ideal word count (${wordCount}/${question.wordLimit} words). Practice concise point-form presentation to avoid negative marking.`);
  } else {
    examinerNotes.push(`Word count is within the optimal examination zone (${wordCount}/${question.wordLimit} words).`);
  }

  if (hasSchematicOrBox) {
    examinerNotes.push('Excellent use of schematic diagram/flowchart notation. TNPSC examiners reward visual summaries.');
  } else {
    examinerNotes.push('Recommendation: Add a simple 3-node flowchart or timeline diagram to secure +1.5 bonus presentation marks.');
  }

  if (missingKeywords.length > 0) {
    examinerNotes.push(`Key examiners terms to incorporate in next revision: ${missingKeywords.slice(0, 3).join(', ')}.`);
  }

  return {
    score: totalScore,
    maxMarks: question.marks,
    percentage,
    gradeBand,
    rubricBreakdown,
    detectedKeywords,
    missingKeywords,
    wordCount,
    wordLimitStatus,
    structureCheck: {
      hasIntroduction,
      hasSubheadings,
      hasSchematicOrBox,
      hasTamilNaduReferences,
      hasConclusion,
    },
    examinerNotes,
  };
}
