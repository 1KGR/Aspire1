/**
 * ASPIRE1 — TNeGA & E-GOVERNANCE CITIZEN SERVICES KNOWLEDGE VAULT
 * 
 * Statutory repository of Tamil Nadu e-Governance Agency (TNeGA) portals,
 * e-Sevai citizen services, mobile applications, and administrative workflows
 * for TNPSC Unit 9 (Development Administration in Tamil Nadu) & General Studies.
 */

export interface EgovCitizenService {
  id: string;
  nameEn: string;
  nameTa: string;
  departmentEn: string;
  departmentTa: string;
  portal: 'e-Sevai' | 'TN e-District' | 'Tamil Nilam' | 'TN-REGINET' | 'TNPDS' | 'Uzhavan' | 'Police CCTNS';
  issuingAuthorityEn: string;
  issuingAuthorityTa: string;
  statutorySlaDays: number; // Citizen's Charter delivery timeline in working days
  govtFee: number; // in INR
  category: 'REVENUE' | 'SOCIAL_WELFARE' | 'CIVIL_SUPPLIES' | 'REGISTRATION' | 'AGRICULTURE_POLICE' | 'EDUCATION';
  mandatoryDocumentsEn: string[];
  mandatoryDocumentsTa: string[];
  workflowStepsEn: string[];
  workflowStepsTa: string[];
  fatalRejectionCausesEn: string[];
  fatalRejectionCausesTa: string[];
  examKeyFactEn: string;
  examKeyFactTa: string;
  validityPeriodEn: string;
  validityPeriodTa: string;
}

export interface EgovInitiative {
  id: string;
  titleEn: string;
  titleTa: string;
  acronym: string;
  launchYear: number;
  objectiveEn: string;
  objectiveTa: string;
  impactMetricsEn: string;
  impactMetricsTa: string;
  keyFeaturesEn: string[];
  keyFeaturesTa: string[];
  examRelevanceEn: string;
  examRelevanceTa: string;
}

export interface EgovApp {
  id: string;
  nameEn: string;
  nameTa: string;
  departmentEn: string;
  departmentTa: string;
  taglineEn: string;
  taglineTa: string;
  coreModulesEn: string[];
  coreModulesTa: string[];
  slaEn: string;
  slaTa: string;
  uniqueInnovationEn: string;
  uniqueInnovationTa: string;
}

export interface EgovQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  options: {
    key: string;
    textEn: string;
    textTa: string;
  }[];
  correctAnswer: string;
  explanationEn: string;
  explanationTa: string;
  unit9Topic: string;
}

export const EGOV_CITIZEN_SERVICES: EgovCitizenService[] = [
  {
    id: 'community-cert',
    nameEn: 'Community Certificate (BC / BCM / MBC / DNC)',
    nameTa: 'சாதிச் சான்றிதழ் (BC / BCM / MBC / DNC)',
    departmentEn: 'Revenue & Disaster Management Department',
    departmentTa: 'வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை',
    portal: 'e-Sevai',
    issuingAuthorityEn: 'Zonal Deputy Tahsildar (Tahsildar cadre)',
    issuingAuthorityTa: 'மண்டல துணை வட்டாட்சியர் (வட்டாட்சியர் நிலை)',
    statutorySlaDays: 15,
    govtFee: 60,
    category: 'REVENUE',
    mandatoryDocumentsEn: [
      'Applicant Passport Size Photo',
      'Proof of Residence (Smart Ration Card / Aadhaar / Voter ID)',
      'Community Certificate of Father / Mother / Siblings',
      'School Transfer Certificate (TC) mentioning caste',
      'Self-Declaration of Applicant / Parent'
    ],
    mandatoryDocumentsTa: [
      'விண்ணப்பதாரரின் பாஸ்போர்ட் அளவு புகைப்படம்',
      'இருப்பிடச் சான்று (ஸ்மார்ட் குடும்ப அட்டை / ஆதார் / வாக்காளர் அட்டை)',
      'தந்தை / தாய் / உடன்பிறந்தோரின் சாதிச் சான்றிதழ்',
      'சாதி குறிப்பிடப்பட்ட பள்ளி மாற்றுச் சான்றிதழ் (TC)',
      'விண்ணப்பதாரர் / பெற்றோரின் சுய உறுதிமொழி ஆவணம்'
    ],
    workflowStepsEn: [
      'Citizen submits e-Sevai application with scanned originals',
      'Village Administrative Officer (VAO) conducts local inquiry & scrutinizes village accounts',
      'Revenue Inspector (RI) inspects and forwards with verification endorsement',
      'Zonal Deputy Tahsildar verifies records and applies digital signature with cryptographic QR code'
    ],
    workflowStepsTa: [
      'இ-சேவை மையத்தில் அசல் ஆவணங்களுடன் இணைய வழி விண்ணப்பம் சமர்ப்பித்தல்',
      'கிராம நிர்வாக அலுவலர் (VAO) கள ஆய்வு மற்றும் கிராம பதிவேடுகளை சரிபார்த்தல்',
      'வருவாய் ஆய்வாளர் (RI) பரிந்துரையுடன் கோப்பை வட்டாட்சியர் அலுவலகத்திற்கு அனுப்புதல்',
      'மண்டல துணை வட்டாட்சியர் ஒப்புதல் அளித்து டிஜிட்டல் கையொப்பமிட்ட QR சான்றிதழ் வழங்கல்'
    ],
    fatalRejectionCausesEn: [
      'Producing only maternal certificate without father\'s proof (unless legal orphan/single mother affidavit submitted)',
      'Mismatch between School TC caste entry and applied sub-caste gazette code',
      'Submitting expired manual certificates without genealogical tree proof'
    ],
    fatalRejectionCausesTa: [
      'தந்தையின் சாதிச்சான்று இன்றி தாயின் சான்றை மட்டும் சமர்ப்பித்தல் (சட்டப்படியான ஆவணமின்றி)',
      'பள்ளி மாற்றுச் சான்றிதழில் உள்ள சாதிப் பெயரும் விண்ணப்பித்த உட்பிரிவுப் பெயரும் வேறுபடுதல்',
      'வம்சாவளி வழித்தோன்றல் ஆவணமின்றி பழைய கையெழுத்துச் சான்றுகளை மட்டும் இணைத்தல்'
    ],
    examKeyFactEn: 'Community certificates in TN are permanent life-time valid documents; no renewal is required unless issued for OBC creamy layer purpose.',
    examKeyFactTa: 'தமிழகத்தில் சாதிச் சான்றிதழ் வாழ்நாள் முழுவதும் செல்லுபடியாகும் நிரந்தர ஆவணம்; ஓபிசி கிரீமிலேயர் சான்று தவிர இதற்கு காலாவதி தேதி கிடையாது.',
    validityPeriodEn: 'Permanent / Lifetime Validity',
    validityPeriodTa: 'நிரந்தரமானது / வாழ்நாள் செல்லுபடி'
  },
  {
    id: 'st-community-cert',
    nameEn: 'Scheduled Tribe (ST) Community Certificate',
    nameTa: 'பழங்குடியினர் (ST) சாதிச் சான்றிதழ்',
    departmentEn: 'Revenue & Disaster Management Department',
    departmentTa: 'வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை',
    portal: 'TN e-District',
    issuingAuthorityEn: 'Revenue Divisional Officer (RDO) / Sub-Collector ONLY',
    issuingAuthorityTa: 'வருவாய் கோட்டாட்சியர் (RDO) / சார் ஆட்சியர் மட்டுமே',
    statutorySlaDays: 30,
    govtFee: 60,
    category: 'REVENUE',
    mandatoryDocumentsEn: [
      'Father / Close Paternal Relative ST Certificate issued by RDO',
      'Genealogy Tree Certificate (வம்சாவளிப் பட்டியல்) signed by Tahsildar',
      'School TC of applicant and father',
      'Anthropological inquiry report if required by District Level Vigilance Committee'
    ],
    mandatoryDocumentsTa: [
      'வருவாய் கோட்டாட்சியரால் (RDO) வழங்கப்பட்ட தந்தை அல்லது இரத்தவழி உறவினரின் ST சான்று',
      'வட்டாட்சியரால் சான்றளிக்கப்பட்ட குடும்ப மரபு வழித்தோன்றல் (வம்சாவளி) வரைபடம்',
      'விண்ணப்பதாரர் மற்றும் தந்தையின் பள்ளி மாற்றுச் சான்றிதழ்கள்',
      'மாவட்டக் கண்காணிப்புக் குழு கோரும் மானிடவியல் கள ஆய்வு அறிக்கை'
    ],
    workflowStepsEn: [
      'Online e-Sevai filing forwarded directly to RDO office',
      'Field inquiry conducted jointly by Special Tahsildar (Tribal Welfare) & RDO office staff',
      'Cross-verification with State Level Scrutiny Committee / Anthropological records',
      'RDO executes digital signature after quasi-judicial satisfaction'
    ],
    workflowStepsTa: [
      'இ-சேவை வழி விண்ணப்பம் நேரடியாக வருவாய் கோட்டாட்சியர் (RDO) அலுவலகத்திற்குப் பகிர்தல்',
      'பழங்குடியினர் நல தனி வட்டாட்சியர் மற்றும் RDO கள அலுவலர்கள் நேரடி ஆய்வு',
      'மாநில அளவிலான கூர்ந்தாய்வுக் குழு வழிகாட்டுதலின்படி மானிடவியல் பண்புகள் சரிபார்ப்பு',
      'கோட்டாட்சியர் முழு திருப்தியடைந்த பின்னர் டிஜிட்டல் கையொப்பமிட்டு சான்று வழங்குதல்'
    ],
    fatalRejectionCausesEn: [
      'FATAL TRAP: ST Certificate issued by Tahsildar or ZDT is completely void in law (Supreme Court ruling in Kumari Madhuri Patil case)',
      'Submitting maternal relative ST proof instead of paternal lineage',
      'Absence of cultural/anthropological affinity proof'
    ],
    fatalRejectionCausesTa: [
      'முக்கியப் பொறி: வட்டாட்சியரால் வழங்கப்படும் ST சான்றிதழ் சட்டப்படி செல்லாது (மாதுரி பாட்டீல் உச்சநீதிமன்றத் தீர்ப்பு)',
      'தந்தை வழி உறவினருக்குப் பதிலாக தாய் வழி உறவினரின் சான்றுகளை மட்டும் இணைத்தல்',
      'பாரம்பரிய பழங்குடி சமூக வாழ்க்கை முறை மற்றும் மரபு வழிப் பிணைப்பு சான்றின்மை'
    ],
    examKeyFactEn: 'As per Kumari Madhuri Patil (1994) judgment, only RDO can issue ST certificates. Tahsildar has zero jurisdiction.',
    examKeyFactTa: 'குமாரி மாதுரி பாட்டீல் (1994) உச்ச நீதிமன்றத் தீர்ப்பின்படி, ST சான்றிதழை RDO மட்டுமே வழங்க முடியும். வட்டாட்சியருக்கு அதிகாரமில்லை.',
    validityPeriodEn: 'Permanent (Subject to verification by State Level Scrutiny Committee)',
    validityPeriodTa: 'நிரந்தரமானது (மாநில கூர்ந்தாய்வுக் குழு சரிபார்ப்புக்கு உட்பட்டது)'
  },
  {
    id: 'nativity-cert',
    nameEn: 'Nativity Certificate (இருப்பிடச் சான்றிதழ்)',
    nameTa: 'இருப்பிடச் சான்றிதழ் (Nativity Certificate)',
    departmentEn: 'Revenue & Disaster Management Department',
    departmentTa: 'வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை',
    portal: 'e-Sevai',
    issuingAuthorityEn: 'Zonal Deputy Tahsildar / Tahsildar',
    issuingAuthorityTa: 'மண்டல துணை வட்டாட்சியர் / வட்டாட்சியர்',
    statutorySlaDays: 7,
    govtFee: 60,
    category: 'REVENUE',
    mandatoryDocumentsEn: [
      'Birth Certificate of applicant or parent',
      'Continuous 5-year study proof in Tamil Nadu or parent continuous residence proof',
      'Family Smart Ration Card / Electoral Photo Identity Card (EPIC)',
      'Property Tax Receipt / EB Bill / Rental Agreement'
    ],
    mandatoryDocumentsTa: [
      'விண்ணப்பதாரர் அல்லது பெற்றோரின் பிறப்புச் சான்றிதழ்',
      'தமிழகத்தில் தொடர்ந்து 5 ஆண்டுகள் படித்ததற்கான பள்ளிச் சான்று அல்லது குடியிருப்புச் சான்று',
      'குடும்ப ஸ்மார்ட் அட்டை / வாக்காளர் அடையாள அட்டை (EPIC)',
      'வீட்டு வரி ரசீது / மின் கட்டண அட்டை / வாடகை ஒப்பந்தப் பத்திரம்'
    ],
    workflowStepsEn: [
      'e-Sevai submission with residence proofs',
      'VAO physically inspects residence in village/ward & checks electoral roll',
      'RI endorses residence duration',
      'Zonal Deputy Tahsildar approves and issues with digital signature'
    ],
    workflowStepsTa: [
      'குடியிருப்பு ஆவணங்களுடன் இ-சேவையில் விண்ணப்பப் பதிவு',
      'கிராம நிர்வாக அலுவலர் வாக்காளர் பட்டியல் மற்றும் நேரடி வசிப்பிட ஆய்வு செய்தல்',
      'வருவாய் ஆய்வாளர் வசிப்பிட கால அளவை உறுதி செய்து பரிந்துரைத்தல்',
      'மண்டல துணை வட்டாட்சியர் சரிபார்த்து டிஜிட்டல் சான்றொப்பம் இடுதல்'
    ],
    fatalRejectionCausesEn: [
      'Inability to prove 5 years continuous residence in Tamil Nadu',
      'Ration card registered in another state without formal surrender certificate',
      'Discrepancy in address across Aadhaar and EB receipt'
    ],
    fatalRejectionCausesTa: [
      'தமிழகத்தில் தொடர்ந்து 5 ஆண்டுகள் வசித்ததற்கான போதுமான ஆவணங்கள் சமர்ப்பிக்காமை',
      'பிற மாநிலத்தில் உள்ள குடும்ப அட்டையை ரத்து செய்த சான்று இன்றி விண்ணப்பித்தல்',
      'ஆதார் மற்றும் மின்கட்டண ரசீது முகவரிகளில் உள்ள முரண்பாடுகள்'
    ],
    examKeyFactEn: 'Nativity Certificate is mandatory for medical/engineering counseling and claiming 85% state quota seats under Directorate of Medical Education.',
    examKeyFactTa: 'மருத்துவப் படிப்பு 85% மாநில இடஒதுக்கீடு மற்றும் தொழிற்கல்வி கலந்தாய்வுகளுக்கு இருப்பிடச் சான்றிதழ் கட்டாய ஆவணமாகும்.',
    validityPeriodEn: 'Permanent unless domicile is permanently relocated',
    validityPeriodTa: 'நிரந்தரமானது (நிரந்தரமாக மாநிலத்தை விட்டு வெளியேறாதவரை)'
  },
  {
    id: 'income-cert',
    nameEn: 'Income Certificate (வருமானச் சான்றிதழ்)',
    nameTa: 'வருமானச் சான்றிதழ் (Income Certificate)',
    departmentEn: 'Revenue & Disaster Management Department',
    departmentTa: 'வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை',
    portal: 'e-Sevai',
    issuingAuthorityEn: 'Zonal Deputy Tahsildar',
    issuingAuthorityTa: 'மண்டல துணை வட்டாட்சியர்',
    statutorySlaDays: 7,
    govtFee: 60,
    category: 'REVENUE',
    mandatoryDocumentsEn: [
      'Salary Slip / Form 16 / ITR of earning family members',
      'Land Holding Details (Chitta / Adangal) for agricultural income',
      'Self-declaration of annual family income from all sources',
      'Smart Ration Card copy'
    ],
    mandatoryDocumentsTa: [
      'ஊதியச் சீட்டு (Salary Slip) / படிவம் 16 / வருமான வரி கணக்கு தாக்கல் ஆவணம்',
      'விவசாய வருமானத்திற்கான சிட்டா மற்றும் அடங்கல் விவரங்கள்',
      'குடும்பத்தின் அனைத்து வழியிலான ஆண்டு வருமானத்திற்கான சுய உறுதிமொழி',
      'ஸ்மார்ட் குடும்ப அட்டை நகல்'
    ],
    workflowStepsEn: [
      'e-Sevai filing with financial receipts',
      'VAO assesses gross annual family income from land, profession, and business',
      'RI scrutinizes and records net annual income assessment',
      'ZDT verifies and digitally signs the certificate'
    ],
    workflowStepsTa: [
      'வருமான ஆவணங்களுடன் இ-சேவை வழி பதிவு',
      'VAO விவசாயம், தொழில் மற்றும் பிற வழியிலான ஆண்டு மொத்த வருமானத்தை மதிப்பிடுதல்',
      'வருவாய் ஆய்வாளர் வருமான அளவை உறுதி செய்து பரிந்துரைத்தல்',
      'துணை வட்டாட்சியர் இறுதி ஒப்புதல் அளித்து டிஜிட்டல் சான்றிதழ் வெளியிடுதல்'
    ],
    fatalRejectionCausesEn: [
      'Concealing government/organized sector employment of spouse or parent',
      'Non-disclosure of agricultural land revenue recorded in Chitta',
      'Mismatch between ITR filed income and self-declared amount'
    ],
    fatalRejectionCausesTa: [
      'பெற்றோர் அல்லது வாழ்க்கைத் துணையின் அரசு/தனியார் துறை நிரந்தர ஊதியத்தை மறைத்தல்',
      'பட்டா/சிட்டாவில் உள்ள விவசாய நில வருவாயைத் தெரிவிக்கத் தவறுதல்',
      'வருமான வரி தாக்கல் (ITR) செய்த தொகைக்கும் விண்ணப்பித்த தொகைக்கும் முரண்பாடு'
    ],
    examKeyFactEn: 'Income Certificate validity in Tamil Nadu is strictly 6 MONTHS from the date of issue. Scholarships require renewal every financial year.',
    examKeyFactTa: 'வருமானச் சான்றிதழ் வழங்கப்பட்ட தேதியிலிருந்து சரியாக 6 மாதங்கள் மட்டுமே செல்லுபடியாகும். கல்வி உதவித்தொகைக்கு ஆண்டுதோறும் புதுப்பிக்க வேண்டும்.',
    validityPeriodEn: '6 Months from Date of Issue',
    validityPeriodTa: 'வழங்கப்பட்ட தேதியிலிருந்து 6 மாதங்கள் மட்டுமே'
  },
  {
    id: 'first-graduate-cert',
    nameEn: 'First Graduate Certificate (முதல் பட்டதாரி சான்றிதழ்)',
    nameTa: 'முதல் பட்டதாரி சான்றிதழ் (First Graduate)',
    departmentEn: 'Revenue & Disaster Management Department',
    departmentTa: 'வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை',
    portal: 'e-Sevai',
    issuingAuthorityEn: 'Zonal Deputy Tahsildar',
    issuingAuthorityTa: 'மண்டல துணை வட்டாட்சியர்',
    statutorySlaDays: 15,
    govtFee: 60,
    category: 'EDUCATION',
    mandatoryDocumentsEn: [
      'Self-declaration of candidate stating no graduate in family',
      'Joint declaration signed by parents and candidate',
      'Educational certificates / TC of Father, Mother, Brothers, Sisters',
      'Smart Ration Card establishing family composition'
    ],
    mandatoryDocumentsTa: [
      'குடும்பத்தில் எவரும் பட்டதாரி இல்லை என்பதற்கான விண்ணப்பதாரரின் உறுதிமொழி',
      'பெற்றோர் மற்றும் விண்ணப்பதாரர் கையொப்பமிட்ட கூட்டு உறுதிமொழிப் படிவம்',
      'தந்தை, தாய், உடன்பிறந்த சகோதர, சகோதரிகளின் பள்ளி மாற்றுச் சான்றிதழ்கள் (TC)',
      'குடும்ப உறுப்பினர்களை உறுதி செய்யும் ஸ்மார்ட் குடும்ப அட்டை'
    ],
    workflowStepsEn: [
      'e-Sevai application with family educational records',
      'VAO conducts door-to-door inquiry to verify sibling educational attainment',
      'RI reviews verification sheet and family tree',
      'ZDT approves First Graduate entitlement with digital QR'
    ],
    workflowStepsTa: [
      'குடும்ப உறுப்பினர்களின் கல்விச் சான்றுகளுடன் இ-சேவை வழி விண்ணப்பம்',
      'VAO நேரடி கள ஆய்வு மேற்கொண்டு உடன்பிறப்புகள் பட்டப்படிப்பு படிக்கவில்லை என்பதை உறுதி செய்தல்',
      'RI குடும்ப மரம் மற்றும் பள்ளி ஆவணங்களை கூர்ந்தாய்வு செய்து பரிந்துரைத்தல்',
      'துணை வட்டாட்சியர் ஒப்புதல் அளித்து டிஜிட்டல் சான்றிதழ் வழங்குதல்'
    ],
    fatalRejectionCausesEn: [
      'Older sibling has already enrolled in or completed a degree program',
      'Omission of sibling names from joint declaration',
      'Claiming benefit when sibling previously availed First Graduate fee concession'
    ],
    fatalRejectionCausesTa: [
      'மூத்த சகோதரரோ சகோதரியோ ஏதேனும் ஒரு பட்டப்படிப்பில் சேர்ந்திருந்தாலோ முடித்திருந்தாலோ நிராகரிக்கப்படும்',
      'கூட்டு உறுதிமொழிப் படிவத்தில் உடன் பிறந்தவர்களின் விவரங்களை மறைத்தல்',
      'ஏற்கனவே குடும்பத்தில் ஒரு உறுப்பினர் இச்சலுகையைப் பெற்றிருத்தல் (ஒரு குடும்பத்திற்கு ஒருவருக்கு மட்டுமே)'
    ],
    examKeyFactEn: 'Under G.O. Ms. No. 85 Higher Education, tuition fee waiver in engineering/medical counseling is given to only ONE member per family.',
    examKeyFactTa: 'அரசாணை எண் 85 உயர் கல்வித் துறையின்படி, முதல் பட்டதாரி கல்விக் கட்டணச் சலுகை ஒரு குடும்பத்தில் ஒருவருக்கு மட்டுமே வழங்கப்படும்.',
    validityPeriodEn: 'Permanent for Undergraduate Professional Course',
    validityPeriodTa: 'இளங்கலை தொழிற்கல்வி படிப்பிற்கு நிரந்தரமானது'
  },
  {
    id: 'destitute-widow-cert',
    nameEn: 'Destitute Widow Certificate (ஆதரவற்ற விதவை சான்றிதழ்)',
    nameTa: 'ஆதரவற்ற விதவை சான்றிதழ் (Destitute Widow)',
    departmentEn: 'Revenue & Disaster Management Department',
    departmentTa: 'வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை',
    portal: 'TN e-District',
    issuingAuthorityEn: 'Revenue Divisional Officer (RDO) / Sub-Collector ONLY',
    issuingAuthorityTa: 'வருவாய் கோட்டாட்சியர் (RDO) / சார் ஆட்சியர் மட்டுமே',
    statutorySlaDays: 15,
    govtFee: 60,
    category: 'SOCIAL_WELFARE',
    mandatoryDocumentsEn: [
      'Husband Death Certificate',
      'Marriage Certificate or proof of marriage (Ration card / Voter ID)',
      'Legal Heir Certificate of deceased husband',
      'Income Certificate (Annual income must NOT exceed ₹48,000 as per statutory ceiling)',
      'Immovable Property Certificate from VAO proving property value under ₹1,00,000'
    ],
    mandatoryDocumentsTa: [
      'கணவரின் இறப்புச் சான்றிதழ் (Death Certificate)',
      'திருமணச் சான்றிதழ் அல்லது திருமணத்திற்கான ஆதாரம் (குடும்ப அட்டை / வாக்காளர் அட்டை)',
      'மறைந்த கணவரின் வாரிசுச் சான்றிதழ் (Legal Heir Certificate)',
      'வருமானச் சான்றிதழ் (சட்டப்படியான உச்சவரம்பு: ஆண்டு வருமானம் ₹48,000-க்குள் இருக்க வேண்டும்)',
      'சொத்து மதிப்பு ₹1,00,000-க்கு மிகாமல் உள்ளதற்கான கிராம நிர்வாக அலுவலர் சொத்து மதிப்புச் சான்று'
    ],
    workflowStepsEn: [
      'Application submitted online with death certificate and asset valuation',
      'VAO conducts local inquiry verifying widow status, remarriage status, and income limits',
      'Tahsildar reviews inquiry report and forwards recommendation to RDO',
      'RDO / Sub-Collector executes statutory digital signature'
    ],
    workflowStepsTa: [
      'இறப்புச் சான்று மற்றும் சொத்து மதிப்பு ஆவணங்களுடன் இ-சேவை வழி சமர்ப்பிப்பு',
      'VAO விதவை நிலை, மறுமணம் செய்யாமை மற்றும் வருமான உச்சவரம்பை நேரில் கள ஆய்வு செய்தல்',
      'வட்டாட்சியர் அறிக்கையை ஆய்வு செய்து RDO பரிந்துரைக்கு அனுப்புதல்',
      'வருவாய் கோட்டாட்சியர் (RDO) சட்டப்பூர்வமாக சான்றளித்து டிஜிட்டல் கையொப்பமிடுதல்'
    ],
    fatalRejectionCausesEn: [
      'FATAL TRAP: Destitute Widow certificate issued by Tahsildar is rejected outright by TNPSC during CV',
      'Annual family income exceeding ₹48,000 or owning residential house/land worth over ₹1,00,000',
      'Applicant has remarried after husband\'s demise'
    ],
    fatalRejectionCausesTa: [
      'முக்கியப் பொறி: வட்டாட்சியர் வழங்கிய விதவைச் சான்றிதழை TNPSC சான்றிதழ் சரிபார்ப்பில் நிராகரிக்கும் (RDO மட்டுமே வழங்க வேண்டும்)',
      'ஆண்டு வருமானம் ₹48,000-க்கு மேல் இருத்தல் அல்லது ₹1 லட்சத்திற்கு மேல் சொத்து உடமை இருத்தல்',
      'கணவர் இறந்த பின்னர் விண்ணப்பதாரர் மறுமணம் செய்திருத்தல்'
    ],
    examKeyFactEn: 'Destitute Widows get age relaxation up to 37/42 years in TNPSC exams and special reservation preference under horizontal quota.',
    examKeyFactTa: 'ஆதரவற்ற விதவைகளுக்கு TNPSC தேர்வுகளில் உச்ச வயது வரம்பில் தளர்வும் (37/42 வயது வரை) கிடைமட்ட இடஒதுக்கீட்டு முன்னுரிமையும் உண்டு.',
    validityPeriodEn: 'Valid until remarriage or financial status alteration',
    validityPeriodTa: 'மறுமணம் அல்லது நிதி நிலை மாறும் வரை செல்லுபடியாகும்'
  },
  {
    id: 'pstm-certificate',
    nameEn: 'PSTM Certificate (Persons Studied in Tamil Medium - தமிழ் வழிக் கல்வி)',
    nameTa: 'தமிழ் வழிக் கல்விச் சான்றிதழ் (PSTM)',
    departmentEn: 'School Education & Higher Education Departments',
    departmentTa: 'பள்ளிக் கல்வி மற்றும் உயர் கல்வித் துறைகள்',
    portal: 'e-Sevai',
    issuingAuthorityEn: 'Headmaster / Principal / Registrar & Counter-signed by DEO/BEO',
    issuingAuthorityTa: 'தலைமையாசிரியர் / முதல்வர் / பதிவாளர் & மாவட்டக் கல்வி அலுவலர் மேலொப்பம்',
    statutorySlaDays: 7,
    govtFee: 0,
    category: 'EDUCATION',
    mandatoryDocumentsEn: [
      'School / College Transfer Certificate mentioning Tamil Medium as medium of instruction',
      'Mark sheets of all standards / semesters',
      'Degree Convocation Certificate',
      'G.O. Ms. No. 82 P&AR prescribed Annexure-I (School) or Annexure-II (College) format'
    ],
    mandatoryDocumentsTa: [
      'பயிற்று மொழி "தமிழ்" எனக் குறிப்பிடப்பட்ட பள்ளி/கல்லூரி மாற்றுச் சான்றிதழ் (TC)',
      'அனைத்துப் பருவ / வகுப்பு மதிப்பெண் சான்றிதழ்கள்',
      'பல்கலைக்கழகப் பட்டமளிப்பு விழா சான்றிதழ் (Degree Certificate)',
      'அரசாணை எண் 82 P&AR வகுத்த நிர்ணயிக்கப்பட்ட படிவம்-I (பள்ளி) அல்லது படிவம்-II (கல்லூரி)'
    ],
    workflowStepsEn: [
      'Candidate requests Headmaster of studied school/college using official Annexure format',
      'Headmaster verifies school admission register (Admission No, Medium of Instruction)',
      'Headmaster signs with institutional seal; forwarded to District Educational Officer (DEO) if required',
      'Candidate uploads verified PSTM during OTR and application window'
    ],
    workflowStepsTa: [
      'அரசாணை 82-ல் உள்ள மாதிரிப் படிவத்தில் படித்த கல்வி நிலைய தலைமையாசிரியரிடம் கோரிக்கை',
      'தலைமையாசிரியர் பள்ளி மாணவர் சேர்க்கை பதிவேட்டை (Admission Register) சரிபார்த்தல்',
      'கல்வி நிலைய முத்திரையுடன் தலைமையாசிரியர் கையொப்பமிட்டு தேவைப்படின் DEO மேலொப்பம் பெறுதல்',
      'TNPSC இணையதளத்தில் OTR மற்றும் விண்ணப்பத்தில் அசல் PSTM சான்றிதழைப் பதிவேற்றுதல்'
    ],
    fatalRejectionCausesEn: [
      'FATAL TRAP: Studied 1st to 10th in English and 11th-12th in Tamil (Must be 100% Tamil medium throughout 1st to prescribed qualification)',
      'Writing exams in Tamil while medium of instruction in college syllabus was English',
      'Using outdated pre-2021 non-gazetted format without institutional recognition code'
    ],
    fatalRejectionCausesTa: [
      'முக்கியப் பொறி: 1 முதல் 10 வரை ஆங்கில வழியிலும் 11, 12 தமிழில் படித்தால் நிராகரிக்கப்படும் (1 முதல் நிர்ணயிக்கப்பட்ட தகுதி வரை முழுவதும் தமிழிலேயே படித்திருக்க வேண்டும்)',
      'கல்லூரி பாடத்திட்ட பயிற்றுமொழி ஆங்கிலமாக இருக்கும் போது, பல்கலைக்கழகத் தேர்வுகளை தமிழில் எழுதியதைக் காட்டுதல்',
      'அரசாணை 82 வகுத்த திருத்தப்பட்ட படிவத்திற்குப் பதிலாக பழைய படிவத்தைப் பயன்படுத்துதல்'
    ],
    examKeyFactEn: 'Under TN Act 30 of 2020 & G.O. Ms. No. 82 P&AR, 20% horizontal reservation is granted ONLY if candidate studied entirely in Tamil medium from 1st standard.',
    examKeyFactTa: 'தமிழ்நாடு சட்டம் 30/2020 மற்றும் அரசாணை 82-ன் படி, 1-ஆம் வகுப்பு முதல் நிர்ணயிக்கப்பட்ட கல்வி வரை முழுமையாக தமிழில் படித்தவருக்கு மட்டுமே 20% முன்னுரிமை.',
    validityPeriodEn: 'Permanent / Lifetime Validity',
    validityPeriodTa: 'நிரந்தரமானது / வாழ்நாள் செல்லுபடி'
  },
  {
    id: 'patta-transfer',
    nameEn: 'Patta Transfer (பட்டா மாறுதல் - உட்பிரிவற்ற & உட்பிரிவுடன்)',
    nameTa: 'பட்டா மாறுதல் (Patta Transfer - Tamil Nilam Portal)',
    departmentEn: 'Revenue & Disaster Management / Survey and Settlement',
    departmentTa: 'வருவாய் & நில அளவை மற்றும் நிலவரித் திட்டம்',
    portal: 'Tamil Nilam',
    issuingAuthorityEn: 'Tahsildar (Full field) / Tahsildar with Surveyor Field Sub-division',
    issuingAuthorityTa: 'வட்டாட்சியர் (உட்பிரிவற்ற) / நில அளவர் அளவீட்டுடன் வட்டாட்சியர் (உட்பிரிவு)',
    statutorySlaDays: 15, // 15 days for non-subdivision, 30 days for sub-division
    govtFee: 60,
    category: 'REVENUE',
    mandatoryDocumentsEn: [
      'Registered Sale Deed / Gift Deed / Partition Deed copy',
      'Previous Patta copy with Survey & Sub-division number',
      'Encumbrance Certificate (EC) from Sub-Registrar Office',
      'Field Measurement Book (FMB) sketch if sub-division is required'
    ],
    mandatoryDocumentsTa: [
      'பதிவு செய்யப்பட்ட கிரையப் பத்திரம் / தானப் பத்திரம் / பாகப்பிரிவினை பத்திரம்',
      'சர்வே எண் மற்றும் உட்பிரிவு எண் கொண்ட முந்தைய பட்டா நகல்',
      'சார்பதிவாளர் அலுவலக வில்லங்கச் சான்றிதழ் (EC)',
      'உட்பிரிவு தேவைப்படும் பட்சத்தில் புல வரைபட (FMB) வரைபடம்'
    ],
    workflowStepsEn: [
      'Auto-generation or online filing via Tamil Nilam Citizen Portal',
      'VAO conducts village account scrutiny against A-Register & Chitta',
      'Firka Surveyor carries out differential GPS measurement if sub-division is needed',
      'Tahsildar approves online and updates web-based A-Register instantly'
    ],
    workflowStepsTa: [
      'பத்திரப் பதிவின் போது தானியங்கி முறையில் அல்லது தமிழ் நிலம் இணையதளத்தில் பதிவு',
      'VAO கிராம ‘அ’ பதிவேடு மற்றும் சிட்டா பதிவேடுகளை ஒப்பிட்டு சரிபார்த்தல்',
      'உட்பிரிவு இருப்பின் பிர்கா சர்வேயர் கள ஆய்வு செய்து நிலத்தை அளவீடு செய்தல்',
      'வட்டாட்சியர் இணைய வழியில் ஒப்புதல் அளித்து கணினி பட்டா மாறுதல் உத்தரவு பிறப்பித்தல்'
    ],
    fatalRejectionCausesEn: [
      'Discrepancy in extent of land between registered sale deed and parent document',
      'Land classified as Anadheenam / Poramboke / Temple (Inam) land in A-Register',
      'Civil suit pending in Competent Court with stay order'
    ],
    fatalRejectionCausesTa: [
      'கிரையப் பத்திரத்தில் உள்ள நில அளவிற்கும் தாய் பத்திரத்தின் அளவிற்கும் முரண்பாடு இருத்தல்',
      '‘அ’ பதிவேட்டில் நிலம் அரசு புறம்போக்கு / அனாதீனம் / கோவில் நிலம் என வகைப்படுத்தப்பட்டிருத்தல்',
      'உரிமையியல் நீதிமன்றத்தில் நில உரிமை வழக்கு நிலுவையில் இருத்தல்'
    ],
    examKeyFactEn: 'Tamil Nilam (தமிழ் நிலம்) web application powers 100% computerized land records across Tamil Nadu. e-Patta and Chitta are digitally signed and verifiable via QR code.',
    examKeyFactTa: 'தமிழகத்தில் 100% கணினிமயமாக்கப்பட்ட நில ஆவணங்களை நிர்வகிப்பது ‘தமிழ் நிலம்’ மென்பொருள் ஆகும். இணையவழி இ-பட்டா QR குறியீட்டுடன் வழங்கப்படுகிறது.',
    validityPeriodEn: 'Valid until subsequent legal conveyance / transfer',
    validityPeriodTa: 'அடுத்த சட்டப்பூர்வ நிலப் பரிமாற்றம் வரை செல்லுபடியாகும்'
  },
  {
    id: 'encumbrance-cert',
    nameEn: 'Encumbrance Certificate (EC - வில்லங்கச் சான்றிதழ்)',
    nameTa: 'வில்லங்கச் சான்றிதழ் (TN-REGINET Portal)',
    departmentEn: 'Commercial Taxes and Registration Department',
    departmentTa: 'வணிக வரிகள் மற்றும் பதிவுத் துறை',
    portal: 'TN-REGINET',
    issuingAuthorityEn: 'Sub-Registrar (சார்பதிவாளர்)',
    issuingAuthorityTa: 'சார்பதிவாளர்',
    statutorySlaDays: 1, // Instant download for digitized periods (from 1975 onwards)
    govtFee: 100,
    category: 'REGISTRATION',
    mandatoryDocumentsEn: [
      'Property Village, Survey Number, Sub-division Number',
      'Search Period (From Date to To Date)',
      'Boundaries of Property (North, South, East, West)'
    ],
    mandatoryDocumentsTa: [
      'சொத்து அமைந்துள்ள கிராமம், சர்வே எண் மற்றும் உட்பிரிவு எண்',
      'தேடப்படும் கால அளவு (ஆரம்ப தேதி முதல் இறுதி தேதி வரை)',
      'சொத்தின் நான்கு பக்க எல்லைகள் (வடக்கு, தெற்கு, கிழக்கு, மேற்கு)'
    ],
    workflowStepsEn: [
      'Citizen searches property index on TN-REGINET (tnreginet.gov.in)',
      'Automated database query retrieves index-II registrations from 1975 to current date',
      'Online payment of search fee',
      'Digitally signed Encumbrance Certificate with Barcode generated instantaneously'
    ],
    workflowStepsTa: [
      'TN-REGINET இணையதளத்தில் சர்வே எண் கொண்டு சொத்து விபரம் தேடுதல்',
      '1975 முதல் கணினிமயமாக்கப்பட்ட அட்டவணை-II ஆவணப் பதிவுகள் கணினி மூலம் மீட்டெடுக்கப்படல்',
      'இணையவழி கட்டணம் செலுத்துதல்',
      'பார்கோட் மற்றும் டிஜிட்டல் சான்றொப்பத்துடன் கூடிய வில்லங்கச் சான்றிதழ் உடனடியாகப் பதிவிறக்கம்'
    ],
    fatalRejectionCausesEn: [
      'Mismatch in survey number format or misidentifying revenue village boundary',
      'Requesting search for pre-1975 manual records without physical archives requisition'
    ],
    fatalRejectionCausesTa: [
      'சர்வே எண் வடிவமைப்பு பிழை அல்லது தவறான வருவாய் கிராமத்தைத் தேர்ந்தெடுத்தல்',
      '1975-க்கு முந்தைய ஆவணங்களைத் தேடும் போது நேரில் சார்பதிவாளர் அலுவலகம் அணுகாமை'
    ],
    examKeyFactEn: 'TN-REGINET portal allows free public viewing of EC and Guideline Value (வழிகாட்டி மதிப்பு) across all 575+ Sub-Registrar Offices in Tamil Nadu.',
    examKeyFactTa: 'தமிழகத்தின் அனைத்து 575+ சார்பதிவாளர் அலுவலகங்களின் வில்லங்க விவரங்கள் மற்றும் வழிகாட்டி மதிப்பை TN-REGINET தளம் இலவசமாகப் பார்க்க அனுமதிக்கிறது.',
    validityPeriodEn: 'Valid for the queried transaction timestamp',
    validityPeriodTa: 'தேடப்பட்ட குறிப்பிட்ட நேரப் பதிவு வரை செல்லுபடியாகும்'
  },
  {
    id: 'legal-heir-cert',
    nameEn: 'Legal Heir Certificate (வாரிசுச் சான்றிதழ்)',
    nameTa: 'வாரிசுச் சான்றிதழ் (Legal Heir)',
    departmentEn: 'Revenue & Disaster Management Department',
    departmentTa: 'வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை',
    portal: 'e-Sevai',
    issuingAuthorityEn: 'Tahsildar (வட்டாட்சியர்)',
    issuingAuthorityTa: 'வட்டாட்சியர்',
    statutorySlaDays: 15,
    govtFee: 60,
    category: 'REVENUE',
    mandatoryDocumentsEn: [
      'Death Certificate of deceased person',
      'Smart Ration Card of deceased and legal heirs',
      'Aadhaar / Voter ID of all surviving legal heirs',
      'Marriage Certificate of deceased / spouse',
      'Birth Certificates of children'
    ],
    mandatoryDocumentsTa: [
      'இறந்தவரின் இறப்புச் சான்றிதழ் (Death Certificate)',
      'இறந்தவர் மற்றும் வாரிசுதாரர்களின் ஸ்மார்ட் குடும்ப அட்டை',
      'உயிருடன் உள்ள அனைத்து வாரிசுதாரர்களின் ஆதார் / வாக்காளர் அட்டை',
      'இறந்தவரின் திருமணப் பதிவுச் சான்று அல்லது குடும்ப ஆவணம்',
      'வாரிசுதாரர்களான பிள்ளைகளின் பிறப்புச் சான்றிதழ்கள்'
    ],
    workflowStepsEn: [
      'e-Sevai application listing all Class-I legal heirs',
      'VAO conducts inquiry in deceased person\'s residence and publishes notification',
      'RI checks survivorship status and submits recommendation to Tahsildar',
      'Tahsildar issues digitally signed certificate listing all lawful heirs'
    ],
    workflowStepsTa: [
      'வகுப்பு-1 (Class-I) நேரடி வாரிசுகள் அனைவரின் பெயர்களுடன் இ-சேவை வழி விண்ணப்பம்',
      'VAO கிராமத்தில் நேரடி கள விசாரணை மேற்கொண்டு வாரிசுகளை உறுதி செய்தல்',
      'வருவாய் ஆய்வாளர் (RI) விசாரணை அறிக்கையை ஆய்வு செய்து வட்டாட்சியருக்கு அனுப்புதல்',
      'வட்டாட்சியர் டிஜிட்டல் கையொப்பமிட்ட சட்டப்பூர்வ வாரிசுச் சான்றிதழ் வழங்குதல்'
    ],
    fatalRejectionCausesEn: [
      'Omitting female heirs (daughters have equal coparcenary rights under Hindu Succession Amendment Act 2005)',
      'Applying for Class-II heirs (brothers, sisters, nephews) at Tahsildar level without Civil Court Succession Certificate',
      'Deceased had multiple wives with legal dispute over legitimacy'
    ],
    fatalRejectionCausesTa: [
      'பெண் வாரிசுகளை விடுத்து விண்ணப்பித்தல் (2005 இந்து வாரிசு திருத்தச் சட்டப்படி மகள்களுக்கு சம பங்கு உண்டு)',
      'இரண்டாம் நிலை வாரிசுகளுக்கு (சகோதரர், சகோதரி) சிவில் நீதிமன்ற வாரிசுரிமை சான்று இன்றி வட்டாட்சியரிடம் கோருதல்',
      'ஒன்றுக்கும் மேற்பட்ட மனைவிகள் மற்றும் வாரிசுரிமை சட்டச் சிக்கல்கள் இருத்தல்'
    ],
    examKeyFactEn: 'Tahsildars can issue legal heir certificates ONLY for Class-I direct heirs (Spouse, Children, Mother). Class-II heirs must approach the Civil Court.',
    examKeyFactTa: 'வகுப்பு-1 நேரடி வாரிசுகளுக்கு மட்டுமே (மனைவி/கணவர், பிள்ளைகள், தாய்) வட்டாட்சியர் சான்றளிக்க முடியும். இரண்டாம் நிலை வாரிசுகள் சிவில் நீதிமன்றத்தை அணுக வேண்டும்.',
    validityPeriodEn: 'Permanent / Lifetime Validity',
    validityPeriodTa: 'நிரந்தரமானது / வாழ்நாள் செல்லுபடி'
  }
];

export const EGOV_FLAGSHIP_INITIATIVES: EgovInitiative[] = [
  {
    id: 'tnega-core',
    titleEn: 'Tamil Nadu e-Governance Agency (TNeGA)',
    titleTa: 'தமிழ்நாடு மின்னாளுமை முகமை (TNeGA)',
    acronym: 'TNeGA',
    launchYear: 2006,
    objectiveEn: 'State nodal agency responsible for conceptualizing, standardizing, and implementing e-Governance solutions across all government departments in Tamil Nadu.',
    objectiveTa: 'தமிழக அரசின் அனைத்துத் துறைகளிலும் மின்னாளுமைத் திட்டங்களை ஒருங்கிணைத்து, தர நிர்ணயம் செய்து, செயல்படுத்தும் முதன்மை மாநில முகமை.',
    impactMetricsEn: 'Powers 300+ citizen services, 13,000+ e-Sevai centres, and 2.5+ crore digital transactions per month.',
    impactMetricsTa: '300-க்கும் மேற்பட்ட அரசு சேவைகள், 13,000-க்கும் அதிகமான இ-சேவை மையங்கள் மற்றும் மாதம் 2.5 கோடிக்கும் மேலான பரிவர்த்தனைகள்.',
    keyFeaturesEn: [
      'Unified Citizen Service Portal (tnesevai.tn.gov.in)',
      'State Enterprise Architecture (TNEA) blueprint for departmental data sharing',
      'Facial Recognition Attendance System (FRAS) for welfare hostels & schools',
      'AI & Emerging Technologies Cell developing Tamil Natural Language Processing (NLP) models'
    ],
    keyFeaturesTa: [
      'ஒருங்கிணைந்த குடிமக்கள் சேவை இணையதளம் (tnesevai.tn.gov.in)',
      'துறைகளுக்கு இடையேயான தகவல் பகிர்வுக்கான தமிழ்நாடு நிறுவன கட்டமைப்பு (TNEA)',
      'பள்ளிகள் மற்றும் விடுதிகளுக்கான முக அங்கீகார வருகைப் பதிவு முறை (FRAS)',
      'தமிழ் இயற்கை மொழி செயலாக்க (NLP) மாதிரிகளை உருவாக்கும் செயற்கை நுண்ணறிவுப் பிரிவு'
    ],
    examRelevanceEn: 'TNeGA is a frequent question in TNPSC Unit 9. Questions test its nodal status under Information Technology and Digital Services Department.',
    examRelevanceTa: 'TNPSC யூனிட் 9-ல் தகவல் தொழில்நுட்பம் மற்றும் டிஜிட்டல் சேவைகள் துறையின் கீழ் இயங்கும் TNeGA பற்றி அடிக்கடி வினாக்கள் கேட்கப்படுகின்றன.'
  },
  {
    id: 'tnswan-sdc',
    titleEn: 'Tamil Nadu State Wide Area Network (TNSWAN) & State Data Centre (TNSDC)',
    titleTa: 'தமிழ்நாடு மாநில அகண்ட அலைவரிசை வலைப்பின்னல் (TNSWAN) & மாநில தரவு மையம்',
    acronym: 'TNSWAN & TNSDC',
    launchYear: 2008,
    objectiveEn: 'High-speed secured telecommunication backbone and Tier-II cloud data infrastructure connecting Secretariat down to Block Development Offices.',
    objectiveTa: 'தலைமைச் செயலகம் முதல் வட்டார வளர்ச்சி அலுவலகங்கள் வரை இணைக்கும் அதிவேக பாதுகாப்பு தொலைத்தொடர்பு வலைப்பின்னல் மற்றும் மேகக்கணி தரவு மையம்.',
    impactMetricsEn: 'Connects 7,500+ government offices across all 38 districts with 99.9% uptime SLA.',
    impactMetricsTa: '38 மாவட்டங்களில் உள்ள 7,500-க்கும் மேற்பட்ட அரசு அலுவலகங்களை 99.9% இணைப்பில் வைத்திருக்கிறது.',
    keyFeaturesEn: [
      'ISO/IEC 27001:2013 certified secured green data centre located in ELCOT IT Park, Chennai',
      'Secondary Disaster Recovery Centre (DRC) established at ELCOT IT Park, Tiruchirappalli',
      'Dedicated fiber-optic voice, data, and video conferencing channels for administrative reviews',
      'Integrated Security Operations Centre (SOC) safeguarding state data against cyber threats'
    ],
    keyFeaturesTa: [
      'சென்னை எல்காட் ஐடி பூங்காவில் உள்ள ISO/IEC 27001 தரச்சான்று பெற்ற பசுமை தரவு மையம்',
      'திருச்சிராப்பள்ளி எல்காட் ஐடி பூங்காவில் உள்ள இரண்டாம் நிலை பேரிடர் மீட்பு மையம் (DRC)',
      'ஆட்சிப் பணிகளுக்கான பிரத்யேக ஃபைபர்-ஆப்டிக் குரல், தரவு மற்றும் காணொளிக் காட்சி வசதி',
      'சைபர் அச்சுறுத்தல்களைத் தடுக்கும் ஒருங்கிணைந்த பாதுகாப்பு செயல்பாட்டு மையம் (SOC)'
    ],
    examRelevanceEn: 'Questions often test the location of the Disaster Recovery Centre (Trichy) and Tier rating of TNSDC.',
    examRelevanceTa: 'மாநில தரவு மையத்தின் பேரிடர் மீட்பு மையம் திருச்சியில் அமைந்துள்ள இடம் மற்றும் அதன் சான்றிதழ்கள் தேர்வில் கேட்கப்படுகின்றன.'
  },
  {
    id: 'tanfinet-bharatnet',
    titleEn: 'Tamil Nadu FibreNet Corporation (TANFINET) - BharatNet Project',
    titleTa: 'தமிழ்நாடு ஃபைபர்நெட் கழகம் (TANFINET) - பாரத்நெட் திட்டம்',
    acronym: 'TANFINET',
    launchYear: 2019,
    objectiveEn: 'Special Purpose Vehicle (SPV) tasked with laying optical fiber to provide minimum 1 Gbps high-speed broadband connectivity to all 12,525 Village Panchayats.',
    objectiveTa: 'தமிழகத்தின் அனைத்து 12,525 கிராம ஊராட்சிகளுக்கும் குறைந்தபட்சம் 1 Gbps அதிவேக பிராட்பேண்ட் இணைய வசதி வழங்கும் திட்ட முகமை.',
    impactMetricsEn: 'Connects 12,525 Village Panchayats; empowers rural students, telemedicine, and Grama Sabha e-Governance.',
    impactMetricsTa: '12,525 கிராம ஊராட்சிகளை இணைத்து கிராமப்புற கல்வி, டெலிமெடிசின் மற்றும் இ-கிராம சபை நிர்வாகத்திற்கு வித்திடுகிறது.',
    keyFeaturesEn: [
      'Package A, B, C, D geographical execution model covering all districts',
      'Enables digital e-Sevai kiosks directly inside every Village Panchayat office',
      'Backhaul connectivity to Government Primary Health Centres (PHCs) and High Schools',
      'Paves the way for Smart Village governance and agricultural IoT sensors'
    ],
    keyFeaturesTa: [
      'அனைத்து மாவட்டங்களையும் உள்ளடக்கிய ஏ, பி, சி, டி புவியியல் பேக்கேஜ் மாதிரி',
      'ஒவ்வொரு கிராம ஊராட்சி அலுவலகத்திலும் நேரடி இ-சேவை மையங்களை செயல்படுத்துதல்',
      'கிராம ஆரம்ப சுகாதார நிலையங்கள் (PHC) மற்றும் பள்ளிகளுக்கு ஃபைபர் இணைப்பு',
      'ஸ்மார்ட் கிராம நிர்வாகம் மற்றும் வேளாண் IoT உணரிகளை இணைக்க வழிவகை'
    ],
    examRelevanceEn: 'TNPSC tests TANFINET as the State Special Purpose Vehicle implementing BharatNet Phase-II in Tamil Nadu.',
    examRelevanceTa: 'பாரத்நெட் இரண்டாம் கட்டத்தை தமிழகத்தில் செயல்படுத்தும் சிறப்பு நோக்கு நிறுவனமாக (SPV) TANFINET கேட்கப்படுகிறது.'
  },
  {
    id: 'cm-helpline-1100',
    titleEn: 'Chief Minister\'s Helpline & Makkaludan Mudhalvar (1100)',
    titleTa: 'முதல்வரின் உதவி மையம் & மக்களுடன் முதல்வர் (1100)',
    acronym: 'CM 1100',
    launchYear: 2021,
    objectiveEn: 'Single window unified grievance redressal platform integrating CM Cell, Special Cell, and departmental complaint portals into a single toll-free number 1100.',
    objectiveTa: 'முதலமைச்சரின் தனிப்பிரிவு, துறைசார் குறைகேள் பிரிவுகள் அனைத்தையும் 1100 என்ற ஒரே கட்டணமில்லா எண்ணில் இணைக்கும் ஒருங்கிணைந்த குறைதீர்க்கும் தளம்.',
    impactMetricsEn: 'Over 25 lakh grievances processed with statutory SMS tracking and citizen feedback audit.',
    impactMetricsTa: '25 லட்சத்திற்கும் அதிகமான மனுக்கள் மீது நடவடிக்கை, குறுஞ்செய்தி வழி கண்காணிப்பு மற்றும் குடிமக்கள் திருப்தி ஆய்வு.',
    keyFeaturesEn: [
      'Unique Petition Tracking Number (PTN) issued via SMS immediately on registration',
      'Geo-tagging and escalation matrix: grievance escalates automatically to District Collector and Head of Department if SLA is breached',
      'Field service delivery camps under "Makkaludan Mudhalvar" bringing 13 departments directly to public doorsteps',
      'Independent Citizen Feedback Cell calling petition filers to verify ground resolution before closing ticket'
    ],
    keyFeaturesTa: [
      'மனு பதிவு செய்தவுடன் குறுஞ்செய்தி மூலம் தனித்துவ மனு கண்காணிப்பு எண் (PTN) வழங்கல்',
      'நேர வரம்பிற்குள் தீர்வு காணாவிடில் மாவட்ட ஆட்சியர் மற்றும் துறைத் தலைவருக்கு தானியங்கி மேல்முறையீடு',
      '13 அரசுத் துறைகளை நேரடியாக மக்களிடம் கொண்டு செல்லும் "மக்களுடன் முதல்வர்" கள முகாம்கள்',
      'மனுதாரரை நேரடியாகத் தொலைபேசியில் அழைத்து குறை தீர்க்கப்பட்டதை உறுதி செய்த பின்னரே மனுவை முடித்தல்'
    ],
    examRelevanceEn: 'Crucial for Mains GS-II Good Governance & Citizen Charters, and Prelims Unit 9 administrative initiatives.',
    examRelevanceTa: 'குடிமக்கள் குறைதீர்ப்பு, நல்லாட்சி மற்றும் பொதுச் சாசனங்கள் தொடர்பான முதன்மை மற்றும் முதல்நிலைத் தேர்வு வினாக்களுக்கு மிக முக்கியமானது.'
  }
];

export const EGOV_CITIZEN_APPS: EgovApp[] = [
  {
    id: 'uzhavan-app',
    nameEn: 'Uzhavan App (உழவன் செயலி)',
    nameTa: 'உழவன் செயலி (Uzhavan App)',
    departmentEn: 'Department of Agriculture & Farmers Welfare',
    departmentTa: 'வேளாண்மை மற்றும் உழவர் நலத்துறை',
    taglineEn: 'Farmer-in-Pocket digital empowerment platform launched in 2018',
    taglineTa: 'விவசாயிகளின் கரங்களில் 12-க்கும் மேற்பட்ட அரசு சேவைகளை வழங்கும் டிஜிட்டல் தளம்',
    coreModulesEn: [
      'Subsidy Schemes (மானியத் திட்டங்கள்) registration and token generation',
      'Farm Machinery Rental (வேளாண் இயந்திரங்கள் வாடகை) booking from Agricultural Engineering Dept',
      'Fertilizer & Seed Stock availability in PACCS and private dealers',
      'Crop Insurance (பயிர் காப்பீடு) status tracking under PMFBY',
      'Daily Mandi Market Price (சந்தை விலை நிலவரம்) across regulated markets',
      'Localized Weather Forecast (வானிலை முன்னறிவிப்பு) and agro-advisories'
    ],
    coreModulesTa: [
      'வேளாண் மானியத் திட்டங்களில் பதிவு செய்து வரிசை டோக்கன் பெறுதல்',
      'வேளாண் பொறியியல் துறையின் டிராக்டர்கள் மற்றும் இயந்திரங்களை வாடகைக்கு முன்பதிவு செய்தல்',
      'தொடக்க வேளாண் கூட்டுறவு வங்கிகள் (PACCS) மற்றும் கடைகளில் உரம், விதை இருப்பு நிலவரம்',
      'பயிர் காப்பீட்டு நிலை மற்றும் இழப்பீட்டுத் தொகையைக் கண்காணித்தல்',
      'ஒழுங்குமுறை விற்பனைக் கூடங்களின் தினசரி விளைபொருள் விலை நிலவரம்',
      'துல்லியமான உள்ளூர் வானிலை முன்னறிவிப்பு மற்றும் பயிர் பாதுகாப்பு ஆலோசனைகள்'
    ],
    slaEn: 'Instant stock info; 48 hours for subsidy token approval',
    slaTa: 'உடனடி இருப்பு விவரம்; மானிய டோக்கன்களுக்கு 48 மணி நேர ஒப்புதல்',
    uniqueInnovationEn: 'Integrated AI Disease Identification: farmer uploads a photo of affected crop leaf; computer vision model suggests remedy.',
    uniqueInnovationTa: 'AI பயிர் நோய் கண்டறிதல்: பாதிக்கப்பட்ட பயிரின் இலையைப் படம் பிடித்துப் பதிவேற்றினால், செயற்கை நுண்ணறிவு நோயைக் கண்டறிந்து தீர்வு கூறுகிறது.'
  },
  {
    id: 'kaaval-uthavi-app',
    nameEn: 'Kaaval Uthavi App (காவல் உதவி செயலி)',
    nameTa: 'காவல் உதவி செயலி (Kaaval Uthavi App)',
    departmentEn: 'Tamil Nadu Police Department (Home Department)',
    departmentTa: 'தமிழ்நாடு காவல்துறை (உள்துறை)',
    taglineEn: 'One-touch Emergency SOS & 60+ Police Citizen Services',
    taglineTa: 'ஆபத்து அவசர உதவி SOS & 60-க்கும் மேற்பட்ட காவல்துறை சேவைகள்',
    coreModulesEn: [
      'Emergency SOS trigger transmitting live GPS location and audio to Police Master Control Room',
      'Shake-to-Alert feature: shaking the phone rapidly triggers silent alert to 5 registered family contacts',
      'Nearest Police Station Locator with live navigation and Inspector contact details',
      'Cyber Crime Financial Fraud 1930 reporting gateway',
      'Lost Document Report (LDR) filing for lost driving licenses, passports, or RCs without visiting station',
      'Online Police Verification Services for domestic help and tenants'
    ],
    coreModulesTa: [
      'கட்டுப்பாட்டு அறைக்கு உடனடி GPS இருப்பிடம் மற்றும் ஆடியோவை அனுப்பும் அவசர SOS பொத்தான்',
      'மொபைலை வேகமாக அசைத்தால் (Shake) குடும்பத்தினருக்கு எச்சரிக்கை அனுப்பும் வசதி',
      'அருகிலுள்ள காவல் நிலையம் மற்றும் ஆய்வாளரின் நேரடித் தொடர்பு விவரங்கள்',
      'சைபர் நிதி மோசடிக்கு எதிரான 1930 அவசர அழைப்பு இணைப்பு',
      'தொலைந்த ஓட்டுநர் உரிமம், பாஸ்போர்ட் போன்றவற்றிற்கு காவல் நிலையம் செல்லாமல் LDR சான்று பெறுதல்',
      'வாடகைதாரர் மற்றும் பணியாளர் சரிபார்ப்பு சான்றிதழ் இணைய வழி பதிவு'
    ],
    slaEn: 'Immediate 112 PCR van dispatch (average urban response under 8 minutes)',
    slaTa: 'உடனடி அவசர ரோந்து வாகனம் விரைவு (நகர்ப்புறங்களில் சராசரியாக 8 நிமிடங்களுக்குள்)',
    uniqueInnovationEn: 'Direct integration with CCTNS (Crime and Criminal Tracking Network & Systems) and dial 112 emergency response vehicle CAD.',
    uniqueInnovationTa: 'குற்றவியல் கண்காணிப்பு வலைப்பின்னல் (CCTNS) மற்றும் 112 அவசர உதவி வாகன கணினி அமைப்புடன் நேரடி இணைப்பு.'
  },
  {
    id: 'namma-salai-app',
    nameEn: 'Namma Salai App (நம்ம சாலை செயலி)',
    nameTa: 'நம்ம சாலை செயலி (Namma Salai App)',
    departmentEn: 'Highways and Minor Ports Department',
    departmentTa: 'நெடுஞ்சாலைகள் மற்றும் சிறு துறைமுகங்கள் துறை',
    taglineEn: 'Citizen road condition monitoring and pothole redressal portal',
    taglineTa: 'நெடுஞ்சாலைக் குழிகளைப் படம் பிடித்து புகார் அளிக்கும் மக்கள் செயலி',
    coreModulesEn: [
      'Geo-tagged photo capture of road potholes, damaged culverts, or blocked drains',
      'Automatic routing to relevant Assistant Divisional Engineer (ADE) Highways',
      'Statutory 48-hour SLA for temporary pothole patch-up',
      'Before-and-After photo upload by field engineer for citizen verification'
    ],
    coreModulesTa: [
      'சாலைக் குழிகள் மற்றும் சேதமடைந்த பகுதிகளை GPS இருப்பிடத்துடன் படம் பிடித்தல்',
      'புகார் தானாகவே சம்மந்தப்பட்ட நெடுஞ்சாலை உதவி கோட்டப் பொறியாளருக்கு (ADE) பகிரப்படுதல்',
      'குழிகளை தற்காலிகமாக சீரமைக்க நிர்ணயிக்கப்பட்ட 48 மணி நேரக் காலக்கெடு',
      'பணி முடிந்ததும் பொறியாளர் சீரமைத்த புகைப்படத்தைப் பதிவேற்றி மனுதாரருக்கு தெரிவித்தல்'
    ],
    slaEn: '48 Hours for pothole patching; 7 days for major culvert clearance',
    slaTa: 'குழிகளை சீரமைக்க 48 மணி நேரம்; பெரிய பாலப் பணிகளுக்கு 7 நாட்கள்',
    uniqueInnovationEn: 'GIS-mapped highway network preventing departmental passing of buck between Highways, Municipalities, and NHAI.',
    uniqueInnovationTa: 'GIS வரைபட இணைப்பு மூலம் மாநில நெடுஞ்சாலை, நகராட்சி சாலை மற்றும் தேசிய நெடுஞ்சாலை எல்லைகளை துல்லியமாக பிரித்து குறைதீர்க்கிறது.'
  },
  {
    id: 'tn-alert-app',
    nameEn: 'TN-Alert App (தமிழ்நாடு பேரிடர் எச்சரிக்கை)',
    nameTa: 'தமிழ்நாடு பேரிடர் எச்சரிக்கை செயலி (TN-Alert)',
    departmentEn: 'Tamil Nadu State Disaster Management Authority (TNSDMA)',
    departmentTa: 'தமிழ்நாடு மாநில பேரிடர் மேலாண்மை ஆணையம் (TNSDMA)',
    taglineEn: 'Real-time multi-hazard warning & dam water discharge monitor',
    taglineTa: 'நிகழ்நேர பேரிடர் எச்சரிக்கை மற்றும் அணைகளின் நீர்வரத்து கண்காணிப்பு',
    coreModulesEn: [
      'Nowcasting: localized rainfall and thunderstorm radar alerts for every taluk',
      'Dam Storage & Discharge Level updates (Mettur, Bhavanisagar, Vaigai, Chembarambakkam)',
      'Cyclone track visualizer integrated with IMD satellite feeds',
      'Designated Flood Relief Shelter locations with route map and capacity status',
      'Dos and Don\'ts during lightning strikes, inundation, and industrial gas leaks'
    ],
    coreModulesTa: [
      'ஒவ்வொரு வட்டத்திற்குமான நிகழ்நேர மழை மற்றும் இடிமின்னல் ரேடார் எச்சரிக்கைகள்',
      'முக்கிய அணைகளின் (மேட்டூர், பவானிசாகர், வைகை, செம்பரம்பாக்கம்) நீர் இருப்பு மற்றும் வெளியேற்ற அளவு',
      'வானிலை ஆய்வு மைய (IMD) செயற்கைக்கோள் வழி புயல் நகர்வு வரைபடம்',
      'அருகிலுள்ள அரசு பேரிடர் நிவாரண முகாம்களின் இருப்பிடம் மற்றும் தங்குமிடம் அளவு',
      'மின்னல், வெள்ளப்பெருக்கு மற்றும் பேரிடர் காலங்களில் செய்ய வேண்டியவை, செய்யக்கூடாதவை'
    ],
    slaEn: 'Real-time telemetry feeds updated every 15 minutes',
    slaTa: 'ஒவ்வொரு 15 நிமிடங்களுக்கும் தானியங்கி முறையில் புதுப்பிக்கப்படும் நேரடித் தரவுகள்',
    uniqueInnovationEn: 'Common Alerting Protocol (CAP) integrated cell broadcast sending emergency siren warnings directly to mobile phones in flood zones without internet.',
    uniqueInnovationTa: 'இணைய வசதி இன்றியும் வெள்ள அபாயப் பகுதி செல்போன்களுக்கு அவசர சைரன் எச்சரிக்கை அனுப்பும் பொது எச்சரிக்கை நெறிமுறை (CAP).'
  }
];

export const EGOV_QUIZ_QUESTIONS: EgovQuizQuestion[] = [
  {
    id: 'egov-q1',
    questionEn: 'Which authority is statutorily empowered to issue Scheduled Tribe (ST) Community Certificates in Tamil Nadu as per the Supreme Court ruling in Kumari Madhuri Patil case?',
    questionTa: 'குமாரி மாதுரி பாட்டீல் வழக்கின் உச்ச நீதிமன்றத் தீர்ப்பின்படி, தமிழகத்தில் பழங்குடியினர் (ST) சாதிச் சான்றிதழை சட்டப்பூர்வமாக வழங்க அதிகாரம் உள்ள அலுவலர் யார்?',
    options: [
      { key: 'A', textEn: 'Tahsildar of the respective Taluk', textTa: 'சம்மந்தப்பட்ட வட்ட வட்டாட்சியர்' },
      { key: 'B', textEn: 'Zonal Deputy Tahsildar (ZDT)', textTa: 'மண்டல துணை வட்டாட்சியர்' },
      { key: 'C', textEn: 'Revenue Divisional Officer (RDO) / Sub-Collector', textTa: 'வருவாய் கோட்டாட்சியர் (RDO) / சார் ஆட்சியர்' },
      { key: 'D', textEn: 'District Collector directly', textTa: 'மாவட்ட ஆட்சியர் மட்டுமே நேரடியாக' }
    ],
    correctAnswer: 'C',
    explanationEn: 'In Kumari Madhuri Patil (1994), the Supreme Court ruled that only Revenue Divisional Officers / Sub-Collectors possess statutory jurisdiction to issue ST certificates. Certificates issued by Tahsildars are null and void.',
    explanationTa: 'குமாரி மாதுரி பாட்டீல் (1994) தீர்ப்பின்படி, ST சான்றிதழ்களை வருவாய் கோட்டாட்சியர் (RDO) அல்லது சார் ஆட்சியர் மட்டுமே வழங்க முடியும். வட்டாட்சியர் வழங்கும் சான்றிதழ் சட்டப்படி செல்லாது.',
    unit9Topic: 'Social Welfare & Affirmative Action Administration'
  },
  {
    id: 'egov-q2',
    questionEn: 'Under Tamil Nadu e-District citizen charter rules, what is the validity period of an Income Certificate issued by the Revenue Department?',
    questionTa: 'தமிழ்நாடு இ-மாவட்ட குடிமக்கள் சாசன விதிகளின்படி, வருவாய்த்துறையால் வழங்கப்படும் வருமானச் சான்றிதழின் செல்லுபடி கால அளவு என்ன?',
    options: [
      { key: 'A', textEn: 'Permanent / Lifetime', textTa: 'நிரந்தரமானது / வாழ்நாள் முழுவதும்' },
      { key: 'B', textEn: '6 Months from the date of issue', textTa: 'வழங்கப்பட்ட தேதியிலிருந்து 6 மாதங்கள் மட்டுமே' },
      { key: 'C', textEn: '1 Financial Year (April 1 to March 31)', textTa: '1 நிதியாண்டு (ஏப்ரல் 1 முதல் மார்ச் 31 வரை)' },
      { key: 'D', textEn: '3 Years', textTa: '3 ஆண்டுகள்' }
    ],
    correctAnswer: 'B',
    explanationEn: 'In Tamil Nadu, an Income Certificate is strictly valid for only 6 MONTHS from its date of issuance. For government scholarships and welfare schemes, applicants must furnish an updated certificate.',
    explanationTa: 'தமிழகத்தில் வருமானச் சான்றிதழ் வழங்கப்பட்ட தேதியிலிருந்து 6 மாதங்கள் மட்டுமே சட்டப்படி செல்லுபடியாகும். உதவித்தொகைகளுக்கு புதிதாகப் புதுப்பிக்கப்பட வேண்டும்.',
    unit9Topic: 'e-Governance in Tamil Nadu'
  },
  {
    id: 'egov-q3',
    questionEn: 'Where is the secondary Disaster Recovery Centre (DRC) of the Tamil Nadu State Data Centre (TNSDC) located?',
    questionTa: 'தமிழ்நாடு மாநில தரவு மையத்தின் (TNSDC) இரண்டாம் நிலை பேரிடர் மீட்பு மையம் (DRC) எங்கு அமைந்துள்ளது?',
    options: [
      { key: 'A', textEn: 'Coimbatore ELCOT IT Park', textTa: 'கோயம்புத்தூர் எல்காட் ஐடி பூங்கா' },
      { key: 'B', textEn: 'Madurai Vadapalanji IT Park', textTa: 'மதுரை வடபழஞ்சி ஐடி பூங்கா' },
      { key: 'C', textEn: 'Tiruchirappalli Navalpattu ELCOT IT Park', textTa: 'திருச்சிராப்பள்ளி நாவல்பட்டு எல்காட் ஐடி பூங்கா' },
      { key: 'D', textEn: 'Salem Jagirammapalayam IT Park', textTa: 'சேலம் ஜாகீரம்மாபாளையம் ஐடி பூங்கா' }
    ],
    correctAnswer: 'C',
    explanationEn: 'The Primary TNSDC is in ELCOT Perungudi, Chennai, while its secondary Disaster Recovery Centre (DRC) is established at the ELCOT IT Park in Navalpattu, Tiruchirappalli.',
    explanationTa: 'முதன்மை மாநில தரவு மையம் சென்னை பெருங்குடியிலும், அதன் இரண்டாம் நிலை பேரிடர் மீட்பு மையம் (DRC) திருச்சிராப்பள்ளி நாவல்பட்டு எல்காட் ஐடி பூங்காவிலும் அமைந்துள்ளது.',
    unit9Topic: 'IT Infrastructure & Digital Tamil Nadu'
  },
  {
    id: 'egov-q4',
    questionEn: 'Which entity acts as the State Special Purpose Vehicle (SPV) to execute the BharatNet optical fiber connectivity project across 12,525 Village Panchayats in Tamil Nadu?',
    questionTa: 'தமிழகத்தின் 12,525 கிராம ஊராட்சிகளுக்கும் பாரத்நெட் திட்டத்தின் கீழ் ஆப்டிகல் ஃபைபர் இணைய வசதியை செயல்படுத்தும் மாநில சிறப்பு நோக்கு நிறுவனம் (SPV) எது?',
    options: [
      { key: 'A', textEn: 'ELCOT', textTa: 'எல்காட் (ELCOT)' },
      { key: 'B', textEn: 'TANFINET (Tamil Nadu FibreNet Corporation)', textTa: 'டான்ஃபைநெட் (TANFINET)' },
      { key: 'C', textEn: 'TNeGA', textTa: 'டிஎன்இஜிஏ (TNeGA)' },
      { key: 'D', textEn: 'TACTV (Arasu Cable TV Corporation)', textTa: 'அரசு கேபிள் டிவி நிறுவனம் (TACTV)' }
    ],
    correctAnswer: 'B',
    explanationEn: 'TANFINET (Tamil Nadu FibreNet Corporation Limited) was incorporated as a State SPV to implement BharatNet Phase-II across all 12,525 Village Panchayats.',
    explanationTa: 'தமிழகத்தில் உள்ள 12,525 கிராம ஊராட்சிகளுக்கும் பாரத்நெட் இரண்டாம் கட்டத்தை செயல்படுத்த உருவான மாநில அரசு நிறுவனம் டான்ஃபைநெட் (TANFINET) ஆகும்.',
    unit9Topic: 'Development Administration in Tamil Nadu'
  },
  {
    id: 'egov-q5',
    questionEn: 'What is the maximum annual income ceiling prescribed for obtaining a Destitute Widow (DW) Certificate for claiming age and reservation concessions in TNPSC exams?',
    questionTa: 'TNPSC தேர்வுகளில் வயது மற்றும் இடஒதுக்கீட்டுச் சலுகை பெற தேவையான ஆதரவற்ற விதவைச் சான்றிதழ் (DW) பெற நிர்ணயிக்கப்பட்டுள்ள அதிகபட்ச ஆண்டு வருமான வரம்பு என்ன?',
    options: [
      { key: 'A', textEn: '₹24,000 per annum', textTa: 'ஆண்டுக்கு ₹24,000' },
      { key: 'B', textEn: '₹48,000 per annum', textTa: 'ஆண்டுக்கு ₹48,000' },
      { key: 'C', textEn: '₹72,000 per annum', textTa: 'ஆண்டுக்கு ₹72,000' },
      { key: 'D', textEn: '₹1,00,000 per annum', textTa: 'ஆண்டுக்கு ₹1,00,000' }
    ],
    correctAnswer: 'B',
    explanationEn: 'As per statutory guidelines, a woman claiming Destitute Widow status must not have an annual income exceeding ₹48,000, and immovable assets must not exceed ₹1,00,000.',
    explanationTa: 'சட்ட விதிகளின்படி, ஆதரவற்ற விதவை தகுதி பெற விண்ணப்பதாரரின் ஆண்டு வருமானம் ₹48,000-க்கு மிகாமலும், அசையாச் சொத்துகளின் மதிப்பு ₹1,00,000-க்கு மிகாமலும் இருக்க வேண்டும்.',
    unit9Topic: 'Social Welfare Schemes & Reservations'
  }
];
