/**
 * ASPIRE1 — TNPSC ORAL TEST & INTERVIEW BOARD SIMULATOR (STAGE 17)
 * 
 * Provides official-grade civil services interview board simulation:
 * - Group 1 Oral Test (100 Marks) & Group 2 Oral Test (40 Marks).
 * - 3 Board Members with specialized probing questions (IAS Chair, Academic, Psychologist).
 * - Real-world administrative dilemmas rooted in Tamil Nadu governance.
 * - Multi-criteria rubric evaluation with actionable feedback and model responses.
 */

export interface BoardMember {
  id: string;
  nameEn: string;
  nameTa: string;
  designationEn: string;
  designationTa: string;
  avatarColor: string;
  focusAreaEn: string;
  focusAreaTa: string;
  evaluationCriteria: string;
}

export interface InterviewScenario {
  id: string;
  titleEn: string;
  titleTa: string;
  serviceCategory: 'Group 1 (Deputy Collector / DSP)' | 'Group 2 (Sub-Registrar / Municipal Commissioner)';
  districtContextEn: string;
  districtContextTa: string;
  scenarioBackgroundEn: string;
  scenarioBackgroundTa: string;
  keyDilemmaEn: string;
  keyDilemmaTa: string;
  questions: {
    memberId: string;
    questionEn: string;
    questionTa: string;
    trapHintEn: string;
    trapHintTa: string;
  }[];
  modelAnswerEn: {
    immediateAction: string;
    constitutionalLegalBasis: string;
    stakeholderCoordination: string;
    longTermPolicy: string;
  };
  modelAnswerTa: {
    immediateAction: string;
    constitutionalLegalBasis: string;
    stakeholderCoordination: string;
    longTermPolicy: string;
  };
  keyKeywords: string[];
  rubricThresholds: {
    administrative: number;
    constitutional: number;
    composure: number;
    communication: number;
  };
}

export interface InterviewEvaluationResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  verdictEn: 'Outstanding Recommended' | 'Good - Likely Selection' | 'Average - Needs Refinement' | 'Below Threshold';
  verdictTa: 'தலைசிறந்த பரிந்துரை' | 'நன்று - வாய்ப்பு பிரகாசம்' | 'சராசரி - கூடுதல் பயிற்சி தேவை' | 'வரம்புக்குக் கீழ்';
  breakdown: {
    administrativeAcumen: { score: number; max: number; feedbackEn: string; feedbackTa: string };
    constitutionalEthics: { score: number; max: number; feedbackEn: string; feedbackTa: string };
    crisisComposure: { score: number; max: number; feedbackEn: string; feedbackTa: string };
    communicationClarity: { score: number; max: number; feedbackEn: string; feedbackTa: string };
  };
  boardMemberRemarks: {
    memberId: string;
    memberName: string;
    remarksEn: string;
    remarksTa: string;
  }[];
  strengths: string[];
  improvements: string[];
}

export const TNPSC_BOARD_MEMBERS: BoardMember[] = [
  {
    id: 'chairperson',
    nameEn: 'Thiru. S. Rajendran, IAS (Retd.)',
    nameTa: 'திரு. எஸ். ராஜேந்திரன், இ.ஆ.ப. (ஓய்வு)',
    designationEn: 'Board Chairperson & Former Additional Chief Secretary',
    designationTa: 'தேர்வுக் குழு தலைவர் & முன்னாள் கூடுதல் தலைமைச் செயலாளர்',
    avatarColor: 'from-amber-600 to-amber-800',
    focusAreaEn: 'Administrative feasibility, chain of command, zero-tolerance to corruption, executive law',
    focusAreaTa: 'நிர்வாக சாத்தியக்கூறு, அதிகாரப் படிநிலை, ஊழலற்ற வெளிப்படைத்தன்மை, சட்ட விதிமுறைகள்',
    evaluationCriteria: 'Administrative practicality & adherence to service conduct rules',
  },
  {
    id: 'academic',
    nameEn: 'Dr. K. Meenakshi Sundaram',
    nameTa: 'பேராசிரியர் முனைவர் கி. மீனாட்சி சுந்தரம்',
    designationEn: 'Honorary Member & Professor of Public Policy & Tamil History',
    designationTa: 'கௌரவ உறுப்பினர் & பொதுக் கொள்கை மற்றும் வரலாற்றுத் துறைப் பேராசிரியர்',
    avatarColor: 'from-emerald-600 to-teal-800',
    focusAreaEn: 'Social justice, Tamil Nadu welfare delivery models, grassroots empathy, inclusive growth',
    focusAreaTa: 'சமூக நீதி, தமிழ்நாடு நலத்திட்ட அமலாக்கம், விளிம்புநிலை மக்களின் வாழ்வாதாரம், அனைவருக்குமான வளர்ச்சி',
    evaluationCriteria: 'Knowledge of Tamil Nadu affirmative policies and grassroots sensitivity',
  },
  {
    id: 'psychologist',
    nameEn: 'Dr. Priya Varma',
    nameTa: 'முனைவர் பிரியா வர்மா',
    designationEn: 'Behavioural Psychologist & Civil Services Leadership Assessor',
    designationTa: 'நடத்தை உளவியல் நிபுணர் & தலைமைப் பண்பு மதிப்பீட்டாளர்',
    avatarColor: 'from-indigo-600 to-purple-800',
    focusAreaEn: 'Emotional equilibrium, non-defensiveness under cross-examination, firmness without arrogance',
    focusAreaTa: 'மன உறுதி, குறுக்குக் கேள்விகளைத் தற்காப்பின்றி எதிர்கொள்ளுதல், பணிவான தலைமைத்துவம்',
    evaluationCriteria: 'Emotional stability, non-partisan disposition, ethical spine',
  },
];

export const TNPSC_INTERVIEW_SCENARIOS: InterviewScenario[] = [
  {
    id: 'dilemma-delta-flood',
    titleEn: 'Cauvery Delta Breach & Minister Political Pressure',
    titleTa: 'காவிரி டெல்டா கரை உடைப்பு & அமைச்சர் அரசியல் நெருக்குதல்',
    serviceCategory: 'Group 1 (Deputy Collector / DSP)',
    districtContextEn: 'Mayiladuthurai / Thanjavur District (Kollidam River Lowlands)',
    districtContextTa: 'மயிலாடுதுறை / தஞ்சாவூர் மாவட்டம் (கொள்ளிடம் ஆற்றங்கரை பகுதி)',
    scenarioBackgroundEn:
      'Continuous monsoon rains have triggered a 40-meter breach along the Kollidam river embankment. 12 low-lying hamlets are marooned under 5 feet of floodwater. The District Collector has designated you as the Incident Commander in charge of 4 NDRF motorboats and rescue operations.',
    scenarioBackgroundTa:
      'தொடர் கனமழையால் கொள்ளிடம் ஆற்றுக்கரை 40 மீட்டர் அளவிற்கு உடைந்துள்ளது. 12 கிராமங்கள் 5 அடி வெள்ள நீரில் மூழ்கியுள்ளன. மாவட்ட ஆட்சியர் உங்களை மீட்புப் பணிகளுக்கான முதன்மை அதிகாரியாக (Incident Commander) நியமித்துள்ளார். உங்களிடம் 4 தேசிய பேரிடர் மீட்புப் படகுகள் (NDRF boats) உள்ளன.',
    keyDilemmaEn:
      'While 45 elderly citizens and infants are stranded on a submerged primary school rooftop with water rising, an influential local Minister calls directly on your mobile, ordering you to immediately divert 3 of the 4 rescue boats to evacuate valuable commercial inventory from his party functionary’s private textile warehouse 8 km upstream.',
    keyDilemmaTa:
      'வெள்ளம் உயரும் தொடக்கப்பள்ளி மேற்கூரையில் 45 முதியோர்களும் குழந்தைகளும் உயிருக்குப் போராடுகின்றனர். அந்நேரத்தில் செல்வாக்குமிக்க உள்ளூர் அமைச்சர் உங்கள் அலைபேசியில் அழைத்து, 3 மீட்புப் படகுகளை 8 கி.மீ தூரத்திலுள்ள தனது கட்சி நிர்வாகியின் ஜவுளிக் கிடங்கிற்கு திருப்பிவிடக் கட்டளையிடுகிறார்.',
    questions: [
      {
        memberId: 'chairperson',
        questionEn:
          'Candidate, you are speaking directly to a powerful Cabinet Minister who controls transfers. What exact words do you use on that phone call, and what order do you issue to the NDRF commander on the ground?',
        questionTa:
          'அமைச்சரின் உத்தரவை நீங்கள் எவ்வாறு கையாளுவீர்கள்? அவரிடம் என்ன பதில் கூறுவீர்கள்? களத்தில் உள்ள பேரிடர் மீட்புக் குழுவிற்கு உங்கள் நேரடி உத்தரவு என்ன?',
        trapHintEn:
          'Do not be insubordinate or aggressive, but never compromise life-saving priority under the Disaster Management Act, 2005.',
        trapHintTa:
          'அமைச்சரிடம் தர்க்கம் செய்யாமல், பேரிடர் மேலாண்மை சட்டம் 2005-இன் உயிர் காக்கும் முன்னுரிமையை பணிவாகவும் உறுதியாகவும் நிலைநாட்ட வேண்டும்.',
      },
      {
        memberId: 'academic',
        questionEn:
          'In post-disaster rehabilitation, marginalized communities often face discrimination in relief camp distribution. As an administrator, what affirmative safeguards will you enforce in relief camps?',
        questionTa:
          'வெள்ள நிவாரண முகாம்களில் உணவு மற்றும் உடை விநியோகத்தில் விளிம்புநிலை மக்கள் புறக்கணிக்கப்படுவதைத் தடுக்க உங்கள் நேரடி கள நடவடிக்கை என்ன?',
        trapHintEn:
          'Cite direct supervision, community volunteer involvement, and transparent ration registers.',
        trapHintTa:
          'நேரடி அதிகாரிகளின் கண்காணிப்பு, சமூக ஆர்வலர்கள் பங்களிப்பு மற்றும் வெளிப்படையான பதிவேடுகள் பராமரித்தல்.',
      },
      {
        memberId: 'psychologist',
        questionEn:
          'If the Minister files a false disciplinary report against you the next morning accusing you of dereliction of duty, how will you protect your mental composure and service record?',
        questionTa:
          'அடுத்த நாள் காலை உங்கள் மீது அமைச்சர் பொய்ப் புகார் அளித்து பணி மாறுதல் செய்ய முயன்றால், உங்கள் மன அமைதியை எவ்வாறு பாதுகாப்பீர்கள்?',
        trapHintEn:
          'Focus on maintaining a contemporaneous official Incident Logbook and relying on Article 311 safeguards.',
        trapHintTa:
          'களப்பணி டைரி (Logbook) பதிவு, உடனடி அறிக்கை சமர்ப்பித்தல் மற்றும் அரசியலமைப்பு சரத்து 311 பாதுகாப்பு.',
      },
    ],
    modelAnswerEn: {
      immediateAction:
        'Courteously inform the Minister: "Sir, under Section 34 of the Disaster Management Act, 2005, my statutory duty mandates saving human lives currently at imminent risk of drowning. All 4 boats are actively evacuating 45 infants and senior citizens. As soon as the human evacuation is secured, assets will be assessed as per SOP."',
      constitutionalLegalBasis:
        'Article 21 (Right to Life) takes absolute constitutional precedence over property preservation. The Incident Command System grants statutory authority to the on-ground officer.',
      stakeholderCoordination:
        'Maintain a timestamped radio log with NDRF officers; immediately send a 2-line flash sitrep to the District Collector and Superintendent of Police.',
      longTermPolicy:
        'Establish a digital geo-tagged flood risk map for all 12 hamlets with pre-identified elevated shelters.',
    },
    modelAnswerTa: {
      immediateAction:
        'அமைச்சரிடம் பணிவுடன்: "ஐயா, பேரிடர் மேலாண்மை சட்டம் பிரிவு 34-இன் படி உயிருக்கு ஆபத்தான நிலையில் உள்ள 45 முதியவர்கள் மற்றும் குழந்தைகளை மீட்பதே எனது முதல் சட்டப்பூர்வ கடமை. மனித உயிர்கள் பாதுகாக்கப்பட்ட உடனே இதர பகுதிகள் கவனிக்கப்படும்" என்று கூறி, படகுகளை மனித மீட்பிற்கே முழுமையாகப் பயன்படுத்துவேன்.',
      constitutionalLegalBasis:
        'அரசியலமைப்புச் சரத்து 21 (உயிர் வாழும் உரிமை) சொத்துப் பாதுகாப்பை விட மேலானது. பேரிடர் காலத்தில் கள அதிகாரிக்கே முழு சட்ட அதிகாரம் உண்டு.',
      stakeholderCoordination:
        'ஒவ்வொரு உத்தரவையும் பேரிடர் கட்டுப்பாட்டு அறை மற்றும் மாவட்ட ஆட்சியருக்கு உடனுக்குடன் எழுத்துப்பூர்வ பதிவாகப் பகிர்வேன்.',
      longTermPolicy:
        'டெல்டா பகுதிகளில் நிரந்தர வெள்ளத்தடுப்பு சுவர்கள் மற்றும் முன்கூட்டியே எச்சரிக்கும் டிஜிட்டல் அமைப்பை உருவாக்குதல்.',
    },
    keyKeywords: [
      'Disaster Management Act',
      'Article 21',
      'Life over Property',
      'Incident Command',
      'District Collector',
      'NDRF',
      'Courteous Firmness',
      'உயிர் காக்கும்',
      'பேரிடர் மேலாண்மை சட்டம்',
      'சரத்து 21',
      'பணிவான உறுதி',
    ],
    rubricThresholds: {
      administrative: 22,
      constitutional: 22,
      composure: 20,
      communication: 20,
    },
  },
  {
    id: 'dilemma-communal-route',
    titleEn: 'Communal Procession Route Tension & Law and Order Crisis',
    titleTa: 'மத ஊர்வலப் பாதை சர்ச்சை & சட்டம் ஒழுங்கு நெருக்கடி',
    serviceCategory: 'Group 1 (Deputy Collector / DSP)',
    districtContextEn: 'Tirunelveli / Madurai District',
    districtContextTa: 'திருநெல்வேலி / மதுரை மாவட்டம்',
    scenarioBackgroundEn:
      'An annual festival procession organizers have submitted an application demanding to pass through an communally sensitive thoroughfare where Section 144 was imposed two years ago following stone-pelting. State Special Branch intelligence reports confirm that anti-social elements are stockpiling missiles on rooftops along that specific route.',
    scenarioBackgroundTa:
      'வருடாந்திர திருவிழா ஊர்வலத்தை, இரண்டு ஆண்டுகளுக்கு முன்பு கல்வீச்சு கலவரம் நடந்த பதற்றமான பிரதான வீதி வழியாக நடத்த விழாக்குழுவினர் அனுமதி கோருகின்றனர். உளவுத்துறை அறிக்கையில், குறிப்பிட்ட வீட்டின் மேற்கூரைகளில் சில சமூக விரோதிகள் கற்களைச் சேகரித்து வைத்துள்ளதாக எச்சரிக்கப்பட்டுள்ளது.',
    keyDilemmaEn:
      'Organizers refuse to use the alternate 4-lane bypass route, threatening a state-wide highway roko within 3 hours if denied permission. Meanwhile, residents of the sensitive street threaten violent resistance if police permits the procession.',
    keyDilemmaTa:
      'மாற்றுப் பாதையை ஏற்க விழாக்குழுவினர் திட்டவட்டமாக மறுத்து, 3 மணி நேரத்திற்குள் அனுமதி வழங்காவிட்டால் மாநில நெடுஞ்சாலையை மறித்துப் போராடுவோம் என மிரட்டுகின்றனர். மறுபுறம், அந்த வீதி மக்கள் அனுமதித்தால் வன்முறை வெடிக்கும் என எச்சரிக்கின்றனர்.',
    questions: [
      {
        memberId: 'chairperson',
        questionEn:
          'As Sub-Divisional Magistrate / DSP, what preemptive executive and police powers will you invoke under the Criminal Procedure Code / BNSS?',
        questionTa:
          'வருவாய் கோட்டாட்சியர் / டிஎஸ்பி என்ற முறையில், குற்றவியல் நடைமுறைச் சட்டம் (CrPC / BNSS) கீழ் நீங்கள் எடுக்கும் உடனடி முன்யோசனை நடவடிக்கைகள் என்ன?',
        trapHintEn:
          'Mention preventive searches under CrPC, Peace Committee Meeting (107/116), drone surveillance, and conditional route orders.',
        trapHintTa:
          'அமைதிப் பேச்சுவார்த்தை, முன்னெச்சரிக்கை சோதனைகள், ட்ரோன் கண்காணிப்பு மற்றும் நிபந்தனையுடன் கூடிய நிர்வாக உத்தரவுகள்.',
      },
      {
        memberId: 'academic',
        questionEn:
          'Tamil Nadu has a long tradition of communal harmony through Samathuva Purams and village festivals. How will you use local community elders rather than just police lathis to defuse this standoff?',
        questionTa:
          'தமிழ்நாட்டின் சமூக நல்லிணக்க பாரம்பரியத்தை அடிப்படையாகக் கொண்டு, வெறும் தடியடி நடத்தாமல் ஊர்ப் பெரியவர்களைக் கொண்டு எவ்வாறு சுமூகத் தீர்வு காண்பீர்கள்?',
        trapHintEn:
          'Highlight All-Community Peace Committee involving respected temple trust & jamaath/church elders with live video guarantees.',
        trapHintTa:
          'இரு தரப்பு ஊர்ப் பெரியவர்கள், அனைத்து மதத் தலைவர்களைக் கொண்ட சமாதானக் குழு மற்றும் நேரடி உத்தரவாதங்கள்.',
      },
      {
        memberId: 'psychologist',
        questionEn:
          'A mob of 500 angry youth surrounds your official vehicle chanting slogans. You have only 6 armed police personnel with you. What is your instantaneous psychological posture?',
        questionTa:
          'உங்கள் வாகனத்தை 500 பேர் சூழ்ந்து முழக்கமிடும் போது, உங்களுடன் 6 காவலர்கள் மட்டுமே உள்ளனர். அச்சமயம் உங்கள் மனநிலை மற்றும் எதிர்வினை என்னவாக இருக்கும்?',
        trapHintEn:
          'Never show panic or retaliate rashly. Step out with open body language, hold a megaphone, appeal to reason, and radio for reserve reinforcements.',
        trapHintTa:
          'பதற்றமின்றி வாகனத்திலிருந்து வெளிவந்து, ஒலிபெருக்கி மூலம் பேசி அமைதி காக்கச் செய்தல் மற்றும் கூடுதல் படைகளை வரவழைத்தல்.',
      },
    ],
    modelAnswerEn: {
      immediateAction:
        'Convene an emergency Peace Committee meeting under CrPC Section 107 within 60 minutes with leaders of both communities. Simultaneously deploy QRT and conduct rooftop cordon-and-search operations to seize illicit stone stockpiles under video recording.',
      constitutionalLegalBasis:
        'Article 25 guarantees freedom of religion subject to Public Order, Morality, and Health. Reasonable restrictions under Article 19(2) & 19(3) empower the State to regulate routes.',
      stakeholderCoordination:
        'Coordinate with District Superintendent of Police for deployment of 3 companies of Tamil Nadu Special Police (TSP) and drone videography along all alternate routes.',
      longTermPolicy:
        'Form permanent Ward-level Harmony Councils with biometric event passes and CCTV corridor integration.',
    },
    modelAnswerTa: {
      immediateAction:
        '60 நிமிடங்களுக்குள் இருதரப்பு பெரியவர்களுடன் அமைதிக் கூட்டத்தை (Peace Committee) கூட்டுவேன். அதே நேரத்தில் மேற்கூரைகளில் உள்ள கற்களை பறிமுதல் செய்ய உடனடி சோதனையையும், ட்ரோன் கண்காணிப்பையும் மேற்கொள்வேன்.',
      constitutionalLegalBasis:
        'சரத்து 25 மத சுதந்திரத்தை வழங்கினாலும் அது பொது அமைதிக்கு (Public Order) உட்பட்டது. சட்டம் ஒழுங்கைப் பாதுகாக்க மாற்றுப் பாதையை நிர்ணயிக்க நிர்வாகத்திற்கு உரிமை உண்டு.',
      stakeholderCoordination:
        'காவல்துறை கண்காணிப்பாளருடன் இணைந்து தமிழ்நாடு சிறப்புக் காவல்படையை தயார் நிலையில் வைப்பேன்.',
      longTermPolicy:
        'அனைத்து சமுதாயத்தினரும் பங்கேற்கும் நிரந்தர நல்லிணக்கக் குழுக்களையும் சிசிடிவி கண்காணிப்பையும் உருவாக்குதல்.',
    },
    keyKeywords: [
      'Public Order',
      'CrPC 107',
      'Article 25',
      'Peace Committee',
      'Drone Surveillance',
      'De-escalation',
      'Tamil Nadu Special Police',
      'பொது அமைதி',
      'அமைதிக் கூட்டம்',
      'சரத்து 25',
      'முன்னெச்சரிக்கை',
    ],
    rubricThresholds: {
      administrative: 23,
      constitutional: 22,
      composure: 22,
      communication: 21,
    },
  },
  {
    id: 'dilemma-pds-exclusion',
    titleEn: 'e-POS Aadhaar Biometric Failure & PDS Ration Denial to Destitute',
    titleTa: 'கைரேகை பதிவு தோல்வி & முதியவருக்கு நியாயவிலைக் கடை ரேஷன் மறுப்பு',
    serviceCategory: 'Group 2 (Sub-Registrar / Municipal Commissioner)',
    districtContextEn: 'Dharmapuri / Ariyalur Rural Taluk',
    districtContextTa: 'தருமபுரி / அரியலூர் ஊரக வட்டம்',
    scenarioBackgroundEn:
      'During your field inspection of a rural Fair Price Shop (PDS) as Taluk Supply Officer / Municipal Officer, you discover that a 76-year-old destitute widow has been turned away for three consecutive months. Her manual labour has worn down her fingerprints, causing the electronic Point of Sale (e-POS) biometric authentication to repeatedly fail.',
    scenarioBackgroundTa:
      'ஊரகப் பகுதியில் உள்ள நியாயவிலைக் கடையை நீங்கள் ஆய்வு செய்யும் போது, 76 வயது முதிய பெண்மணிக்கு கடந்த 3 மாதங்களாக ரேஷன் பொருட்கள் மறுக்கப்பட்டதைக் காண்கிறீர்கள். கூலி வேலை செய்ததால் அவரது கைரேகை தேய்ந்து மின்னணு e-POS கருவி அங்கீகரிக்க மறுக்கிறது.',
    keyDilemmaEn:
      'The PDS shop salesman states that under strict Government anti-leakage audit directives, dishing out grain without live biometrics leads to automatic audit recovery from his salary and suspension. The widow is visibly malnourished and on the verge of fainting in front of the crowd.',
    keyDilemmaTa:
      'பயோமெட்ரிக் பதிவு இல்லாமல் அரிசி வழங்கினால் தனது சம்பளத்தில் பிடித்தம் செய்யப்பட்டு பணிநீக்கம் செய்யப்படுவேன் என கடை ஊழியர் கூறுகிறார். ஆனால் அந்த முதிய பெண்மணி பசியால் மயங்கி விழும் நிலையில் உள்ளார்.',
    questions: [
      {
        memberId: 'chairperson',
        questionEn:
          'What is the immediate executive remedy you authorize on the spot to ensure the citizen does not starve, while preserving audit integrity?',
        questionTa:
          'அரசு விதிகளையும் மீறாமல், அதே சமயம் அந்த முதியவர் பசியால் வாடாமல் இருக்க நீங்கள் ஸ்பாட்டிலேயே எடுக்கும் நிர்வாக முடிவு என்ன?',
        trapHintEn:
          'Cite Government of Tamil Nadu Executive Orders for Iris authentication fallback, Proxy Authorisation Form, and Manual Register overrides.',
        trapHintTa:
          'தமிழ்நாடு அரசின் மாற்று அங்கீகார விதிமுறை (Proxy Authorization / Iris Scanner), நேரடி ஆணை மற்றும் கையேடு பதிவேடு அனுமதி.',
      },
      {
        memberId: 'academic',
        questionEn:
          'Tamil Nadu’s Universal PDS model is hailed nationally over targeted PDS. Why is algorithmic biometric exclusion an affront to the concept of the Dravidian Welfare State?',
        questionTa:
          'தமிழ்நாட்டின் அனைத்து மக்களுக்குமான பொது விநியோகத் திட்டத்தில் (Universal PDS), தொழில்நுட்பக் குறைபாட்டால் ஏழைகள் விடுபடுவது எவ்வாறு சமூக நீதிக்கு எதிரானது?',
        trapHintEn:
          'Explain that technology is an enabler, not an exclusionary gatekeeper. Food security under NFSA 2013 is a statutory right.',
        trapHintTa:
          'தொழில்நுட்பம் மக்களுக்கு உதவவே அன்றி அவர்களைத் தவிர்க்க அல்ல; உணவு உரிமைச் சட்டம் 2013 மற்றும் சமூக நீதி கோட்பாடு.',
      },
      {
        memberId: 'psychologist',
        questionEn:
          'The salesman is trembling and defensive, afraid of punitive action. How do you communicate with him to build compliance without instilling workplace terror?',
        questionTa:
          'பயத்தில் நடுங்கும் நியாயவிலைக் கடை ஊழியருக்கு எந்தவித அச்சுறுத்தலும் இன்றி விழிப்புணர்வை எவ்வாறு ஏற்படுத்துவீர்கள்?',
        trapHintEn:
          'Reassure him by signing an on-spot official endorsement in the inspection book, taking institutional responsibility as the supervising officer.',
        trapHintTa:
          'ஆய்வுப் புத்தகத்தில் நீங்களே நேரடியாகக் கையொப்பமிட்டு பொறுப்பேற்று ஊழியருக்கு தைரியம் அளித்தல்.',
      },
    ],
    modelAnswerEn: {
      immediateAction:
        'Immediately invoke G.O. guidelines for Proxy Authorization & Iris Scan fallback. Endorse the physical inspection register with my official seal, authorizing the salesman to issue 3 months of pending rations instantly under my signature.',
      constitutionalLegalBasis:
        'Puttaswamy (Privacy/Biometrics) judgment and Supreme Court rulings mandate that no citizen can be denied subsistence food solely due to biometric technical failure under Article 21 & NFSA 2013.',
      stakeholderCoordination:
        'Instruct the Village Administrative Officer (VAO) to issue a permanent authorized family caregiver card for doorstep delivery.',
      longTermPolicy:
        'Deploy Iris-enabled e-POS machines across all 35,000 PDS outlets in Tamil Nadu and establish a zero-exclusion ombudsman helpline.',
    },
    modelAnswerTa: {
      immediateAction:
        'அரசாணை விதிமுறைகளின்படி கண் கருவிழி ஸ்கேனர் (Iris Scanner) அல்லது பொறுப்பு நபர் படிவத்தைப் (Proxy Form) பயன்படுத்தி, எனது நேரடி கையொப்பத்துடன் உடனடியாக 3 மாதங்களுக்கான ரேஷன் பொருட்களை வழங்க உத்தரவிடுவேன்.',
      constitutionalLegalBasis:
        'உச்சநீதிமன்ற தீர்ப்புகளின்படி பயோமெட்ரிக் தோல்வியினால் யாருக்கும் உணவு மறுக்கப்படக்கூடாது (சரத்து 21 மற்றும் தேசிய உணவுப் பாதுகாப்புச் சட்டம் 2013).',
      stakeholderCoordination:
        'கிராம நிர்வாக அலுவலர் (VAO) மூலம் அந்த முதியவருக்கு மாற்று அட்டை மற்றும் வீட்டிற்கே சென்று வழங்கும் வசதியை ஏற்படுத்துவேன்.',
      longTermPolicy:
        'அனைத்து நியாயவிலைக் கடைகளிலும் கருவிழிப் பதிவு இயந்திரங்களை முழுமையாகப் பயன்பாட்டிற்கு கொண்டு வருதல்.',
    },
    keyKeywords: [
      'Universal PDS',
      'Article 21',
      'NFSA 2013',
      'Proxy Authorization',
      'Iris Scan Fallback',
      'Inspection Register Endorsement',
      'Social Justice',
      'பொது விநியோகத் திட்டம்',
      'உணவு உரிமை',
      'கருவிழி ஸ்கேனர்',
      'சமூக நீதி',
    ],
    rubricThresholds: {
      administrative: 22,
      constitutional: 23,
      composure: 20,
      communication: 22,
    },
  },
  {
    id: 'dilemma-archaeology-highway',
    titleEn: 'Sangam Archaeology Site vs ₹5,000 Crore Industrial Corridor',
    titleTa: 'சங்ககால அகழாய்வு எச்சங்கள் vs ₹5,000 கோடி தொழில் வழித்தட திட்டம்',
    serviceCategory: 'Group 1 (Deputy Collector / DSP)',
    districtContextEn: 'Sivagangai / Madurai District (Vaigai River Basin)',
    districtContextTa: 'சிவகங்கை / மதுரை மாவட்டம் (வைகை நதிக்கரை)',
    scenarioBackgroundEn:
      'During excavation for an 8-lane expressway connecting an industrial tech park, earthmovers uncover intact Sangam-era black-and-red ware pottery with Tamil-Brahmi script and a ring well dating back to the 6th century BCE, similar to Keezhadi. The State Archaeological Department sends an urgent alert to halt construction.',
    scenarioBackgroundTa:
      'தொழில் பூங்காவை இணைக்கும் 8 வழி விரைவுச் சாலை பணிகளின் போது, கீழடியைப் போன்ற கிமு 6-ஆம் நூற்றாண்டைச் சேர்ந்த தமிழ்-பிராமி எழுத்துக்கள் பொறிக்கப்பட்ட மண்பாண்டங்களும், உறை கிணறும் கண்டுபிடிக்கப்படுகின்றன. தொல்லியல் துறை பணிகளை உடனடியாக நிறுத்தக் கோருகிறது.',
    keyDilemmaEn:
      'The multi-national industrial consortium threatens to scrap their ₹5,000 Crore project and migrate to a neighboring state if work is delayed beyond 14 days, citing a penalty clause. The State Industries Secretary urges you to "clear the dirt fast and quietly", while heritage activists are staging a sit-in protest on site.',
    keyDilemmaTa:
      'பணிகள் 14 நாட்களுக்கு மேல் தாமதமானால் திட்டத்தை அண்டை மாநிலத்திற்கு மாற்றிவிடுவோம் என முதலீட்டு நிறுவனம் மிரட்டுகிறது. தொழில்துறை உயரதிகாரி பணிகளை விரைந்து முடிக்கக் கூறுகிறார். ஆனால் வரலாற்று ஆர்வலர்கள் அகழாய்வுப் பகுதியில் அமர்ந்து தர்ணா போராட்டம் நடத்துகின்றனர்.',
    questions: [
      {
        memberId: 'chairperson',
        questionEn:
          'What are the statutory mandates under the Ancient Monuments and Archaeological Sites and Remains Act, 1958, and what interim stay order must you issue?',
        questionTa:
          'தொல் சின்னங்கள் மற்றும் தொல்லியல் தளங்கள் சட்டம் 1958-இன் படி உங்கள் சட்டப்பூர்வ கடமை என்ன? என்ன இடைக்கால உத்தரவை பிறப்பிப்பீர்கள்?',
        trapHintEn:
          'Construction must be immediately paused within the protected perimeter under Section 20A/B; never allow bulldozing of national heritage.',
        trapHintTa:
          'சட்டப்படி தொல்லியல் எல்லைக்குள் பணிகளை உடனடியாக நிறுத்தி தொல்லியல் துறை ஆய்வுக்கு உத்தரவிட வேண்டும்.',
      },
      {
        memberId: 'academic',
        questionEn:
          'Tamil Nadu prides itself on civilisational antiquity proven by Porunai and Keezhadi. How will you broker a win-win realignment of the highway without destroying heritage or losing investment?',
        questionTa:
          'தொல்லியல் ஆய்வையும் காப்பாற்றி, அதே சமயம் ₹5,000 கோடி தொழில் முதலீட்டையும் இழக்காமல் இருக்க நீங்கள் முன்வைக்கும் "வெற்றி-வெற்றி" (Win-Win) தீர்வு என்ன?',
        trapHintEn:
          'Propose an elevated viaduct (flyover) or an 800m slight curve realignment that bypasses the 20-acre historical cluster while retaining the expressway.',
        trapHintTa:
          'தொல்லியல் தளத்தை தொடாமல் 800 மீட்டர் வளைவுப் பாதையை (Realignment) அமைத்தல் அல்லது மேம்பாலம் (Elevated Viaduct) கட்டுதல்.',
      },
      {
        memberId: 'psychologist',
        questionEn:
          'You are caught between a powerful Industries Secretary and passionate civil society activists shouting slogans. How do you handle high-stake bureaucratic conflict?',
        questionTa:
          'உயரதிகாரியின் நெருக்குதலுக்கும் மக்களின் உணர்ச்சிகரமான போராட்டத்திற்கும் இடையே நீங்கள் எவ்வாறு நடுநிலையாக முடிவெடுப்பீர்கள்?',
        trapHintEn:
          'Ground all communication in written statutory rules, scientific archaeological preliminary findings, and formal committee minutes.',
        trapHintTa:
          'சட்ட விதிமுறைகள் மற்றும் அறிவியல் பூர்வமான அறிக்கைகளின் அடிப்படையில் நடுநிலையாக ஆவணப்படுத்துதல்.',
      },
    ],
    modelAnswerEn: {
      immediateAction:
        'Issue a temporary stop-work notice for the specific 2-hectare cluster under the Tamil Nadu Ancient and Historical Monuments and Archaeological Sites and Remains Act, 1966. Direct the police to cordon off the artifact discovery zone to prevent damage or looting.',
      constitutionalLegalBasis:
        'Article 49 (Directive Principles) places a constitutional obligation on the State to protect monuments and objects of artistic or historic interest. Article 51A(f) mandates every citizen to value and preserve our rich heritage.',
      stakeholderCoordination:
        'Convene a Joint Technical Taskforce involving the Chief Engineer (Highways), State Archaeology Commissioner, and Consortium Directors to approve a 750m curve realignment that bypasses the site in 5 days without cost escalation.',
      longTermPolicy:
        'Mandate Pre-Construction Archaeological Heritage Impact Assessments (AHIA) for all mega infrastructure corridors across river basins in Tamil Nadu.',
    },
    modelAnswerTa: {
      immediateAction:
        'தமிழ்நாடு வரலாற்று சின்னங்கள் மற்றும் தொல்லியல் பாதுகாப்புச் சட்டம் 1966-இன் படி குறிப்பிட்ட 2 ஹெக்டேர் பகுதியில் பணிகளை தற்காலிகமாக நிறுத்தி, பொருட்களைப் பாதுகாக்க காவல்துறை பாதுகாப்பை அமைப்பேன்.',
      constitutionalLegalBasis:
        'அரசியலமைப்புச் சரத்து 49 (அரசு வழிகாட்டு நெறிமுறை) வரலாற்று முக்கியத்துவம் வாய்ந்த இடங்களைப் பாதுகாக்க உத்தரவிடுகிறது. சரத்து 51A(f) நமது பாரம்பரியத்தை மதித்துப் போற்றுவதை அடிப்படைக் கடமையாக்குகிறது.',
      stakeholderCoordination:
        'தொல்லியல் துறை மற்றும் நெடுஞ்சாலைத்துறை பொறியாளர்களைக் கொண்டு 5 நாட்களுக்குள் மாற்று வளைவுப் பாதையை (Realignment) முடிவு செய்து முதலீட்டையும் பாரம்பரியத்தையும் ஒருசேரக் காப்பாற்றுவேன்.',
      longTermPolicy:
        'ஆற்றுப்படுகைகளில் அமையும் அனைத்து புதிய மெகா திட்டங்களுக்கும் முன்கூட்டியே தொல்லியல் தாக்க மதிப்பீட்டை (AHIA) கட்டாயமாக்குதல்.',
    },
    keyKeywords: [
      'Ancient Monuments Act',
      'Article 49',
      'Article 51A(f)',
      'Realignment',
      'Elevated Viaduct',
      'Heritage Preservation',
      'Joint Taskforce',
      'Keezhadi Antiquity',
      'தொல்லியல் பாதுகாப்புச் சட்டம்',
      'சரத்து 49',
      'மாற்றுப் பாதை',
      'பாரம்பரியம்',
    ],
    rubricThresholds: {
      administrative: 22,
      constitutional: 23,
      composure: 21,
      communication: 21,
    },
  },
];

/**
 * Intelligent Evaluation Algorithm for TNPSC Oral Interview
 */
export function evaluateInterviewAnswer(
  scenarioId: string,
  answer: string,
  examType: 'group1' | 'group2' = 'group1'
): InterviewEvaluationResult {
  const scenario =
    TNPSC_INTERVIEW_SCENARIOS.find((s) => s.id === scenarioId) ||
    TNPSC_INTERVIEW_SCENARIOS[0];

  const trimmed = answer.trim();
  const lower = trimmed.toLowerCase();
  const maxScore = examType === 'group1' ? 100 : 40;
  const scale = maxScore / 100;

  let keywordHits = 0;
  scenario.keyKeywords.forEach((kw) => {
    if (lower.includes(kw.toLowerCase())) {
      keywordHits++;
    }
  });

  const wordCount = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;

  // 1. Administrative Acumen (max 25 * scale)
  let adminScore = 12;
  if (lower.includes('act') || lower.includes('section') || lower.includes('sop') || lower.includes('சட்டம்') || lower.includes('விதி')) adminScore += 4;
  if (lower.includes('collector') || lower.includes('police') || lower.includes('committee') || lower.includes('ஆட்சியர்') || lower.includes('குழு')) adminScore += 4;
  if (keywordHits >= 3) adminScore += 4;
  if (wordCount >= 80) adminScore += 1;
  adminScore = Math.min(25, adminScore);

  // 2. Constitutional Ethics (max 25 * scale)
  let constScore = 12;
  if (lower.includes('article') || lower.includes('constitution') || lower.includes('fundamental') || lower.includes('சரத்து') || lower.includes('அரசியலமைப்பு')) constScore += 5;
  if (lower.includes('life') || lower.includes('right') || lower.includes('justice') || lower.includes('உரிமை') || lower.includes('நீதி')) constScore += 4;
  if (lower.includes('public order') || lower.includes('heritage') || lower.includes('welfare') || lower.includes('பொது அமைதி') || lower.includes('நலன்')) constScore += 3;
  if (keywordHits >= 4) constScore += 1;
  constScore = Math.min(25, constScore);

  // 3. Crisis Composure & Non-Defensiveness (max 25 * scale)
  let compScore = 14;
  if (!lower.includes('quarrel') && !lower.includes('shout') && !lower.includes('corrupt') && !lower.includes('angry')) compScore += 4;
  if (lower.includes('courteous') || lower.includes('calm') || lower.includes('dialogue') || lower.includes('பணிவு') || lower.includes('அமைதி')) compScore += 4;
  if (wordCount >= 60 && wordCount <= 350) compScore += 3;
  compScore = Math.min(25, compScore);

  // 4. Communication Clarity & Balance (max 25 * scale)
  let commScore = 13;
  if (wordCount >= 70) commScore += 4;
  if (lower.includes('firstly') || lower.includes('secondly') || lower.includes('1.') || lower.includes('2.') || lower.includes('முதலாவதாக') || lower.includes('இரண்டாவதாக')) commScore += 4;
  if (keywordHits >= 2) commScore += 4;
  commScore = Math.min(25, commScore);

  const rawTotal = adminScore + constScore + compScore + commScore;
  const finalTotal = Math.round(rawTotal * scale);
  const percentage = Math.round((finalTotal / maxScore) * 100);

  let verdictEn: InterviewEvaluationResult['verdictEn'] = 'Outstanding Recommended';
  let verdictTa: InterviewEvaluationResult['verdictTa'] = 'தலைசிறந்த பரிந்துரை';

  if (percentage < 55) {
    verdictEn = 'Below Threshold';
    verdictTa = 'வரம்புக்குக் கீழ்';
  } else if (percentage < 70) {
    verdictEn = 'Average - Needs Refinement';
    verdictTa = 'சராசரி - கூடுதல் பயிற்சி தேவை';
  } else if (percentage < 85) {
    verdictEn = 'Good - Likely Selection';
    verdictTa = 'நன்று - வாய்ப்பு பிரகாசம்';
  }

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (adminScore >= 20) {
    strengths.push('Demonstrated firm command over executive SOPs and departmental coordination.');
  } else {
    improvements.push('Strengthen citation of statutory sections (e.g. Disaster Management Act, CrPC/BNSS).');
  }

  if (constScore >= 20) {
    strengths.push('Grounded response in foundational Constitutional articles (Articles 14, 21, 49).');
  } else {
    improvements.push('Explicitly articulate the constitutional balance between individual rights and public interest.');
  }

  if (compScore >= 20) {
    strengths.push('Maintained calm, non-partisan, and non-defensive administrative demeanour.');
  } else {
    improvements.push('Refrain from emotional or confrontational language when responding to political pressure.');
  }

  const remarks = [
    {
      memberId: 'chairperson',
      memberName: 'Thiru. S. Rajendran, IAS (Retd.)',
      remarksEn:
        adminScore >= 20
          ? 'Strong administrative posture. The candidate understands field chain-of-command and statutory duty.'
          : 'The candidate needs a more structured executive action plan rather than generic opinions.',
      remarksTa:
        adminScore >= 20
          ? 'சிறந்த நிர்வாக முதிர்ச்சி. களப் பணி மற்றும் சட்டப்பூர்வ கடமைகளை நன்கு உணர்ந்துள்ளார்.'
          : 'வெறும் கருத்துக்களைத் தவிர்த்து, தெளிவான நிர்வாகச் செயல் திட்டங்களை முன்வைக்க வேண்டும்.',
    },
    {
      memberId: 'academic',
      memberName: 'Dr. K. Meenakshi Sundaram',
      remarksEn:
        constScore >= 20
          ? 'Commendable constitutional grounding and sensitivity to Tamil Nadu affirmative welfare ethos.'
          : 'Candidate should link problem resolution to social justice and statutory food/heritage protections.',
      remarksTa:
        constScore >= 20
          ? 'அரசியலமைப்பு அறிவு மற்றும் சமூக நீதி நலத்திட்டங்கள் குறித்த ஆழமான புரிதல் தெரிகிறது.'
          : 'சமூக நீதி மற்றும் சட்டப்பூர்வ உணவு/பாரம்பரிய பாதுகாப்பை விடையுடன் மேலும் இணைக்க வேண்டும்.',
    },
    {
      memberId: 'psychologist',
      memberName: 'Dr. Priya Varma',
      remarksEn:
        compScore >= 20
          ? 'High emotional composure. Shows genuine empathy without losing institutional backbone.'
          : 'Work on structured brevity and avoiding defensive tone under high-pressure scenarios.',
      remarksTa:
        compScore >= 20
          ? 'சிறந்த மன உறுதி. பணிவு மற்றும் துணிவு இரண்டையும் சமநிலையில் வெளிப்படுத்தியுள்ளார்.'
          : 'நெருக்கடியான சூழல்களில் பதற்றமின்றி சுருக்கமாகவும் ஆணித்தரமாகவும் பேசப் பழக வேண்டும்.',
    },
  ];

  return {
    totalScore: finalTotal,
    maxScore,
    percentage,
    verdictEn,
    verdictTa,
    breakdown: {
      administrativeAcumen: {
        score: Math.round(adminScore * scale),
        max: Math.round(25 * scale),
        feedbackEn: 'Knowledge of official hierarchy, SOPs, and procedural law.',
        feedbackTa: 'நிர்வாக அதிகார படிநிலை, நிலையான வழிகாட்டு நெறிமுறைகள் மற்றும் சட்ட அறிவு.',
      },
      constitutionalEthics: {
        score: Math.round(constScore * scale),
        max: Math.round(25 * scale),
        feedbackEn: 'Constitutional articles, fundamental rights, and ethical spine.',
        feedbackTa: 'அரசியலமைப்புச் சரத்துகள், அடிப்படை உரிமைகள் மற்றும் அறநெறி சார்ந்த பார்வை.',
      },
      crisisComposure: {
        score: Math.round(compScore * scale),
        max: Math.round(25 * scale),
        feedbackEn: 'Poise under intense cross-questioning and political pressure.',
        feedbackTa: 'அரசியல் நெருக்குதல் மற்றும் கடுமையான கேள்விகளை அமைதியாக எதிர்கொள்ளும் திறன்.',
      },
      communicationClarity: {
        score: Math.round(commScore * scale),
        max: Math.round(25 * scale),
        feedbackEn: 'Logical structuring, crisp bilingual vocabulary, and empathetic delivery.',
        feedbackTa: 'தெளிவான இருமொழி சொற்கள், கருத்துக்களை வரிசைப்படுத்தி எடுத்துரைக்கும் பாங்கு.',
      },
    },
    boardMemberRemarks: remarks,
    strengths,
    improvements,
  };
}

export interface BoardScoringParameter {
  parameterEn: string;
  parameterTa: string;
  weightagePercent: number;
  marksGroup1: number;
  marksGroup2: number;
  descriptionEn: string;
  descriptionTa: string;
  goodIndicatorEn: string;
  goodIndicatorTa: string;
}

export interface DafCategoryQuestion {
  category: 'district' | 'degree' | 'cadre' | 'ethics';
  labelEn: string;
  labelTa: string;
  promptEn: string;
  promptTa: string;
  expectedDepthEn: string;
  expectedDepthTa: string;
}

export const TNPSC_SCORING_PARAMETERS: BoardScoringParameter[] = [
  {
    parameterEn: 'Leadership, Decision-Making & Crisis Composure',
    parameterTa: 'தலைமைப் பண்பு, முடிவெடுக்கும் திறன் & நெருக்கடி மேலாண்மை',
    weightagePercent: 25,
    marksGroup1: 25,
    marksGroup2: 10,
    descriptionEn: 'Ability to take legal, prompt, and calm decisions during administrative gridlocks without yielding to unlawful pressure.',
    descriptionTa: 'சட்ட வரம்பிற்குட்பட்டு, பதற்றமின்றி துணிச்சலுடன் முடிவெடுத்து நிர்வாக சிக்கல்களைத் தீர்க்கும் திறன்.',
    goodIndicatorEn: 'Balanced composure, citing exact legal sections (e.g. Sec 144 CrPC / BNSS), and empathetic public handling.',
    goodIndicatorTa: 'சட்டப்பிரிவுகளைத் துல்லியமாக மேற்கோள் காட்டி, மக்களை சமாதானப்படுத்தும் அணுகுமுறை.',
  },
  {
    parameterEn: 'Understanding of TN Governance, Schemes & Socio-Economic Realities',
    parameterTa: 'தமிழக அரசு நிர்வாகம், திட்டங்கள் & சமூகப் பொருளாதார புரிதல்',
    weightagePercent: 25,
    marksGroup1: 25,
    marksGroup2: 10,
    descriptionEn: 'Deep awareness of Tamil Nadu welfare schemes, GSDP milestones, industrial corridors, and social justice history.',
    descriptionTa: 'தமிழகத்தின் முன்னோடி நலத்திட்டங்கள், தொழிற்பெருவழிகள், பட்ஜெட் மற்றும் திராவிட சமூகநீதி வரலாறு குறித்த ஆழமான அறிவு.',
    goodIndicatorEn: 'Refers to actual flagship schemes (Pudhumai Penn, Kalaignar Magalir Urimai Thogai) and field realities.',
    goodIndicatorTa: 'அரசுத் திட்டங்களின் பெயர்கள், பயனாளிகள் மற்றும் களநிலவரங்களை துல்லியமாகப் பேசுதல்.',
  },
  {
    parameterEn: 'Administrative Ethics, Integrity & Rule of Law',
    parameterTa: 'நிர்வாக அறநெறி, நாணயம் & சட்டத்தின் ஆட்சி',
    weightagePercent: 20,
    marksGroup1: 20,
    marksGroup2: 8,
    descriptionEn: 'Zero tolerance to corruption, adherence to Tamil Nadu Government Servants Conduct Rules 1973.',
    descriptionTa: 'ஊழலற்ற தூய நிர்வாகம் மற்றும் தமிழ்நாடு அரசு ஊழியர் நடத்தை விதிகள் 1973 மீதான பற்றுறுதி.',
    goodIndicatorEn: 'Polite refusal of unlawful verbal orders; insisting on official note files and statutory compliance.',
    goodIndicatorTa: 'வாய்மொழி சட்டவிரோத அழுத்தங்களை மறுத்து, கோப்புகளில் எழுத்துப்பூர்வமாக பதிவு செய்யும் நேர்மை.',
  },
  {
    parameterEn: 'Communication Clarity, Poise & Bilingual Expression',
    parameterTa: 'கருத்துத் தெளிவு, ஆளுமை & இருமொழிப் புலமை',
    weightagePercent: 15,
    marksGroup1: 15,
    marksGroup2: 6,
    descriptionEn: 'Structured expression, polite tone, crisp vocabulary in English/Tamil without defensive arguments.',
    descriptionTa: 'பணிவான அணுகுமுறை, இருமொழிகளிலும் சரளமாக விடையளித்தல் மற்றும் நேர்மறையான உடல்மொழி.',
    goodIndicatorEn: 'Direct answers, no beating around the bush, acknowledging counter-views gracefully.',
    goodIndicatorTa: 'நேரடி விடை, எதிர்வாதங்களை கண்ணியமாக செவிமடுத்து விளக்கம் அளிக்கும் பாங்கு.',
  },
  {
    parameterEn: 'DAF Depth, Academic Relevance & Hobbies',
    parameterTa: 'விண்ணப்ப விவரங்கள் (DAF), கல்விப் பின்புலம் & பொழுதுபோக்கு',
    weightagePercent: 15,
    marksGroup1: 15,
    marksGroup2: 6,
    descriptionEn: 'Knowledge of native district, graduation domain application to civil governance, and authenticity.',
    descriptionTa: 'சொந்த மாவட்டம், பட்டப்படிப்பு அறிவை அரசுப் பணியில் பயன்படுத்தும் விதம் மற்றும் பொழுதுபோக்கின் உண்மைத்தன்மை.',
    goodIndicatorEn: 'District economic statistics, industrial map, and clear rationale for civil service career switch.',
    goodIndicatorTa: 'மாவட்ட புள்ளிவிவரங்கள், பாசன ஆதாரங்கள் மற்றும் அரசுப் பணிக்கு வரத் தேர்ந்தெடுத்ததற்கான தெளிவான காரணம்.',
  },
];

export const TNPSC_DAF_QUESTIONS: DafCategoryQuestion[] = [
  {
    category: 'district',
    labelEn: 'Native District & Local Economy',
    labelTa: 'சொந்த மாவட்டம் & உள்ளூர் பொருளாதாரம்',
    promptEn: 'Tell us about the economic lifeline, historic significance, and current administrative challenges of your native district.',
    promptTa: 'உங்கள் சொந்த மாவட்டத்தின் பொருளாதார பலம், வரலாற்றுச் சிறப்பு மற்றும் தற்போதைய முக்கிய சவால்கள் யாவை?',
    expectedDepthEn: 'Candidate should know: District Collector\'s name, agricultural crops, irrigation sources, major industries, sex ratio, and burning developmental issues.',
    expectedDepthTa: 'மாவட்ட ஆட்சியர் பெயர், முதன்மை பயிர்கள், பாசன ஆறுகள், பாலின விகிதம் மற்றும் முக்கிய வளர்ச்சிப் பிரச்சனைகள்.',
  },
  {
    category: 'degree',
    labelEn: 'Academic Degree & Professional Background',
    labelTa: 'கல்வித் தகுதி & அரசுப் பணி இணைப்பு',
    promptEn: 'You have completed an Engineering / Medical / Arts degree. Why do you want to leave your lucrative private sector / technical field to join state civil administration?',
    promptTa: 'நீங்கள் ஒரு பொறியியல் / மருத்துவப் பட்டம் பெற்றுவிட்டு, தனியார் துறையை விடுத்து அரசு நிர்வாகத்திற்கு ஏன் வர விரும்புகிறீர்கள்?',
    expectedDepthEn: 'Avoid generic clichés ("to serve people"). Show how your domain skills (data analysis, project planning, public health knowledge) will enhance e-governance and service delivery.',
    expectedDepthTa: 'பொதுவான பதில்களைத் தவிர்த்து, உங்கள் தொழில்நுட்ப அறிவை (தரவு பகுப்பாய்வு, கள மேலாண்மை) அரசு நிர்வாகத்திற்கு எவ்வாறு பயன்படுத்துவீர்கள் என விளக்குதல்.',
  },
  {
    category: 'cadre',
    labelEn: 'Service & Post Preference Rationale',
    labelTa: 'பணி முன்னுரிமை & இலக்கு',
    promptEn: 'Why did you give Deputy Collector as first preference over DSP (or vice-versa)? What distinct change do you envision bringing in your first 100 days?',
    promptTa: 'காவல்துறை துணைக் கண்காணிப்பாளரை (DSP) விட துணை ஆட்சியர் (DC) பதவிக்கு ஏன் முதல் முன்னுரிமை அளித்தீர்கள்? உங்கள் முதல் 100 நாட்களில் என்ன மாற்றம் கொண்டு வருவீர்கள்?',
    expectedDepthEn: 'Candidate should understand exact job responsibilities, executive powers, and realistic legal constraints of the cadre.',
    expectedDepthTa: 'அப்பதவியின் சட்டப்பூர்வ அதிகாரங்கள், மக்கள் தொடர்பு மற்றும் நடைமுறை எல்லைகளை உணர்ந்து பதிலளித்தல்.',
  },
  {
    category: 'ethics',
    labelEn: 'Civil Service Integrity & Pressure Handling',
    labelTa: 'நேர்மை, ஊழல் தடுப்பு & அழுத்தம் கையாளுதல்',
    promptEn: 'A senior departmental officer or political executive asks you to approve an incomplete file or grant a tender against procurement rules. How do you respond?',
    promptTa: 'விதிமுறைகளை மீறி ஒரு ஒப்பந்தப் புள்ளியை (Tender) அங்கீகரிக்குமாறு மேலதிகாரியோ அல்லது அரசியல்வாதியோ அழுத்தினால் என்ன செய்வீர்கள்?',
    expectedDepthEn: 'Candidate must maintain polite firmness: Put concerns clearly in the official note-sheet citing rule numbers; never obey verbal unlawful orders.',
    expectedDepthTa: 'எழுத்துப்பூர்வ குறிப்புக் கோப்பில் (Note file) விதிமுறைகளைச் சுட்டிக்காட்டி கண்ணியமாக மறுத்தல்; வாய்மொழி சட்டவிரோத ஆணைகளுக்கு பணியாதிருத்தல்.',
  },
];

export const TNPSC_INTERVIEW_PROTOCOL = {
  dos: [
    { en: 'Greet the Board Chairperson first, then other members with folded hands or a polite "Good Morning/Vanakkam".', ta: 'அரங்கினுள் நுழைந்தவுடன் முதலில் குழுவின் தலைவருக்கும், தொடர்ந்து மற்ற உறுப்பினர்களுக்கும் வணக்கம் கூறுங்கள்.' },
    { en: 'Sit only after being invited to take a seat; maintain upright posture with hands resting gently on lap.', ta: 'அமருங்கள் என்று கூறிய பிறகே அமருங்கள்; கைகளை மடியில் வைத்து நிமிர்ந்து நேராக அமருங்கள்.' },
    { en: 'Make gentle eye contact with the questioner while answering, occasionally glancing at other board members.', ta: 'கேள்வி கேட்பவரை நேருக்கு நேர் பார்த்து, கண்ணியமான கண் தொடர்பு கொண்டு பதிலளியுங்கள்.' },
    { en: 'Admit frankly if you do not know a factual answer ("I am sorry Sir, I am unable to recall at the moment").', ta: 'புள்ளிவிவர விடை தெரியாவிட்டால் தைரியமாக "மன்னிக்கவும் ஐயா, தற்போது நினைவுகூர இயலவில்லை" என்று கூறுங்கள்.' },
    { en: 'Answer in the language asked (Tamil/English); code-switching is permitted for administrative nuance.', ta: 'கேட்கப்படும் மொழியில் (தமிழ்/ஆங்கிலம்) விடையளியுங்கள்; தேவைப்படும் இடங்களில் பொருத்தமான இருமொழிச் சொற்களைப் பயன்படுத்தலாம்.' },
  ],
  donts: [
    { en: 'Never guess or speculate wildly on statutory provisions or factual numbers.', ta: 'சட்ட விதிகளையோ அல்லது புள்ளிவிவரங்களையோ தெரியாமல் யூகத்தின் அடிப்படையில் பேசாதீர்கள்.' },
    { en: 'Never argue aggressively or adopt a confrontational tone when a member challenges your viewpoint.', ta: 'உறுப்பினர்கள் உங்கள் கருத்தை மறுத்து வினா எழுப்பினால் அவர்களுடன் விவாதத்தில் இறங்காதீர்கள்.' },
    { en: 'Never display political bias, communal prejudice, or cynicism toward democratic institutions.', ta: 'அரசியல் கட்சி சார்பையோ, மத/சாதிய கருத்துகளையோ, ஜனநாயக அமைப்புகள் மீதான அவநம்பிக்கையையோ வெளிப்படுத்தாதீர்கள்.' },
    { en: 'Never interrupt a board member while they are framing a question.', ta: 'ஒரு உறுப்பினர் பேசும்போது இடையிட்டுப் பேசாதீர்கள்; அவர் பேசி முடித்த பிறகே பேசத் தொடங்குங்கள்.' },
    { en: 'Do not fidget with stationery, tie, watch, or hair while inside the boardroom.', ta: 'கடிகாரம், டை, பேனா அல்லது ஆடைகளை சரிசெய்து பதற்றத்தை வெளிப்படுத்தாதீர்கள்.' },
  ],
};
