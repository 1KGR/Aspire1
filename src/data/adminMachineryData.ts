/**
 * ASPIRE1 — TAMIL NADU ADMINISTRATIVE MACHINERY & REVENUE MANUAL
 * 
 * Authoritative compendium of Government of Tamil Nadu revenue administrative hierarchy,
 * village revenue accounts (கிராமக் கணக்குகள் 1–24), land records (A-Register, Patta, Chitta, Adangal, FMB),
 * and local self-governance structures essential for Unit 9 and Group 4 VAO / Group 2 Sub-Registrar aspirants.
 */

export interface RevenueHierarchyLevel {
  levelOrder: number; // 1 to 8
  titleEn: string;
  titleTa: string;
  cadrePostEn: string;
  cadrePostTa: string;
  jurisdictionEn: string;
  jurisdictionTa: string;
  tnpscRecruitmentCadre: 'Direct Group 1' | 'Direct Group 2' | 'Direct Group 4' | 'Promotion Only';
  keyStatutoryPowersEn: string[];
  keyStatutoryPowersTa: string[];
  insiderFactEn: string;
  insiderFactTa: string;
}

export interface VillageLandRecord {
  id: string;
  nameEn: string;
  nameTa: string;
  issuingOrMaintainingAuthorityEn: string;
  issuingOrMaintainingAuthorityTa: string;
  contentAndPurposeEn: string;
  contentAndPurposeTa: string;
  highYieldExamFactEn: string;
  highYieldExamFactTa: string;
}

export interface AdminMachineryQuiz {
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
}

export const TN_REVENUE_HIERARCHY: RevenueHierarchyLevel[] = [
  {
    levelOrder: 1,
    titleEn: 'State Level / Secretariat',
    titleTa: 'மாநில தலைமைச் செயலகம்',
    cadrePostEn: 'Chief Secretary / Additional Chief Secretary & Commissioner of Revenue Administration (CRA)',
    cadrePostTa: 'தலைமைச் செயலாளர் / கூடுதல் தலைமைச் செயலாளர் & வருவாய் நிருவாக ஆணையர் (CRA)',
    jurisdictionEn: 'Entire State of Tamil Nadu',
    jurisdictionTa: 'தமிழ்நாடு மாநிலம் முழுவதும்',
    tnpscRecruitmentCadre: 'Promotion Only',
    keyStatutoryPowersEn: [
      'Highest civil servant and secretary to the State Cabinet.',
      'Head of State Disaster Management Authority (SDMA) Executive Committee.',
      'Statutory appellate authority under Tamil Nadu Land Reforms and Revenue Code.',
    ],
    keyStatutoryPowersTa: [
      'மாநிலத்தின் தலைமை அரசு ஊழியர் மற்றும் அமைச்சரவைச் செயலாளர்.',
      'மாநில பேரிடர் மேலாண்மை ஆணையத்தின் (SDMA) தலைமை நிர்வாகி.',
      'வருவாய்த்துறை மற்றும் நில சீர்திருத்தங்களின் உச்சநிலை மேல்முறையீட்டு அதிகாரி.',
    ],
    insiderFactEn: 'The office of Commissioner of Revenue Administration (CRA) is housed at Chepauk Ezhilagam, Chennai.',
    insiderFactTa: 'வருவாய் நிருவாக ஆணையரகம் (CRA) சென்னை சேப்பாக்கம் எழிலகத்தில் அமைந்துள்ளது.',
  },
  {
    levelOrder: 2,
    titleEn: 'District Level / Collectorate',
    titleTa: 'மாவட்ட ஆட்சியரகம்',
    cadrePostEn: 'District Collector & District Magistrate (IAS / Conferred IAS)',
    cadrePostTa: 'மாவட்ட ஆட்சியர் & மாவட்ட நீதிபதி (IAS)',
    jurisdictionEn: 'District (மாவட்டம் - 38 Districts in TN)',
    jurisdictionTa: 'வருவாய் மாவட்டம் (38 மாவட்டங்கள்)',
    tnpscRecruitmentCadre: 'Direct Group 1',
    keyStatutoryPowersEn: [
      'Overall administrative, law and order, and revenue head of the district.',
      'District Magistrate under Section 20 of Code of Criminal Procedure (CrPC / BNSS).',
      'Chairman of District Planning Committee and District Disaster Management Authority (DDMA).',
      'Chief Electoral Officer and Returning Officer (RO) for parliamentary elections.',
    ],
    keyStatutoryPowersTa: [
      'மாவட்டத்தின் ஒட்டுமொத்த நிருவாகம், சட்டம்-ஒழுங்கு மற்றும் வருவாய்த் தலைவர்.',
      'குற்றவியல் நடைமுறைச் சட்டத்தின் கீழ் மாவட்ட குற்றவியல் நடுவர் (Executive Magistrate).',
      'மாவட்ட பேரிடர் மேலாண்மை ஆணையம் மற்றும் தேர்தல் நடத்தும் முதன்மை அலுவலர்.',
    ],
    insiderFactEn: 'Group 1 Deputy Collectors are conferred IAS after 8–10 years of gazetted service and elevated to District Collector.',
    insiderFactTa: 'குரூப் 1 துணை ஆட்சியர்கள் 8-10 ஆண்டுகளில் IAS அந்தஸ்து பெற்று மாவட்ட ஆட்சியராகப் பதவி உயர்வு பெறுகின்றனர்.',
  },
  {
    levelOrder: 3,
    titleEn: 'District Revenue Level',
    titleTa: 'மாவட்ட வருவாய் நிலை',
    cadrePostEn: 'District Revenue Officer (DRO / Additional District Magistrate)',
    cadrePostTa: 'மாவட்ட வருவாய் அலுவலர் (DRO / கூடுதல் மாவட்ட நடுவர்)',
    jurisdictionEn: 'District Revenue Wing',
    jurisdictionTa: 'மாவட்ட வருவாய்ப் பிரிவு',
    tnpscRecruitmentCadre: 'Promotion Only',
    keyStatutoryPowersEn: [
      'Acts as second-in-command to District Collector.',
      'Hears appeals against orders passed by Revenue Divisional Officers (RDO) on patta disputes.',
      'In-charge of land acquisition for major state infrastructure and highway projects.',
    ],
    keyStatutoryPowersTa: [
      'மாவட்ட ஆட்சியரின் இரண்டாம் நிலை அதிகாரி.',
      'பட்டா மாறுதல் தொடர்பான கோட்டாட்சியர் (RDO) உத்தரவுகளுக்கு எதிரான மேல்முறையீடுகளை விசாரிக்கும் அதிகாரி.',
      'நெடுஞ்சாலை மற்றும் உள்கட்டமைப்பு பணிகளுக்கான நில எடுப்புப் பிரிவு தலைவர்.',
    ],
    insiderFactEn: 'DRO is designated as Additional District Magistrate (ADM) to exercise judicial magisterial powers.',
    insiderFactTa: 'DRO என்பவர் கூடுதல் மாவட்ட நீதிபதியாக (ADM) செயல்படும் அதிகாரம் கொண்டவர்.',
  },
  {
    levelOrder: 4,
    titleEn: 'Revenue Division / Sub-Division',
    titleTa: 'வருவாய்க் கோட்டம்',
    cadrePostEn: 'Revenue Divisional Officer (RDO) / Sub-Collector (IAS probationer)',
    cadrePostTa: 'வருவாய் கோட்டாட்சியர் (RDO) / சார் ஆட்சியர் (Sub-Collector)',
    jurisdictionEn: 'Revenue Division (வருவாய்க் கோட்டம் - typically 2 to 4 taluks)',
    jurisdictionTa: 'வருவாய்க் கோட்டம் (2 முதல் 4 வட்டங்கள்)',
    tnpscRecruitmentCadre: 'Direct Group 1',
    keyStatutoryPowersEn: [
      'Direct entry cadre for TNPSC Group 1 Deputy Collector recruits.',
      'Executive Magistrate under Section 144 CrPC / BNSS (curfew and unlawful assembly dispersal).',
      'Conducts mandatory statutory inquest into custodial deaths, dowry deaths within 7 years of marriage (CrPC 176).',
      'Sole statutory issuing authority for Scheduled Tribe (ST) Community Certificates and Destitute Widow (DW) certificates.',
    ],
    keyStatutoryPowersTa: [
      'டிஎன்பிஎஸ்சி குரூப் 1 துணை ஆட்சியர் தேர்வர்களின் நேரடி நியமனப் பதவி.',
      'சரத்து 144 தடை உத்தரவு பிறப்பிக்கும் நிர்வாக நீதித்துறை நடுவர் அதிகாரம்.',
      'மர்ம மரணங்கள், வரதட்சணை மரணங்கள் மற்றும் போலீஸ் காவல் மரணங்களில் நீதி விசாரணை நடத்தும் அதிகாரம்.',
      'பழங்குடியினர் (ST) சான்றிதழ் மற்றும் ஆதரவற்ற விதவை (DW) சான்றிதழ் வழங்கும் ஒரே தகுதிவாய்ந்த அதிகாரி.',
    ],
    insiderFactEn: 'Tahsildars CANNOT issue ST or DW certificates; only RDO / Sub-Collector has the legal jurisdiction under TN rules.',
    insiderFactTa: 'வட்டாட்சியரால் ST அல்லது விதவை சான்றிதழ் வழங்க முடியாது; கோட்டாட்சியர் மட்டுமே சட்டப்படி வழங்க முடியும்.',
  },
  {
    levelOrder: 5,
    titleEn: 'Taluk Level',
    titleTa: 'வட்ட அளவிலான நிருவாகம் (தாலுகா)',
    cadrePostEn: 'Tahsildar (வட்டாட்சியர் / Taluk Executive Magistrate)',
    cadrePostTa: 'வட்டாட்சியர் (தாலுகா நிர்வாக நடுவர்)',
    jurisdictionEn: 'Taluk (வருவாய் வட்டம் - 310+ Taluks in TN)',
    jurisdictionTa: 'வருவாய் வட்டம் (தாலுகா)',
    tnpscRecruitmentCadre: 'Promotion Only',
    keyStatutoryPowersEn: [
      'Head of Taluk Office and primary issuing authority for Community, Income, Nativity, and Legal Heir Certificates.',
      'Taluk Executive Magistrate maintaining local public order and presiding over local peace committee meetings.',
      'Competent authority for sanctioning undisputed Patta transfers (பரிசீலனை மனுக்கள்).',
    ],
    keyStatutoryPowersTa: [
      'வட்டார அலுவலகத்தின் தலைவர் மற்றும் சாதி, வருமானம், இருப்பிடம், வாரிசு சான்றிதழ்களை வழங்கும் முதன்மை அதிகாரி.',
      'சட்ட-ஒழுங்கு அமைதிக் கூட்டங்களை நடத்தும் வட்ட நிர்வாக நீதிபதி.',
      'எதிர்ப்பில்லாத உட்பிரிவற்ற பட்டா மாறுதல்களை அங்கீகரிக்கும் அதிகாரி.',
    ],
    insiderFactEn: 'Direct Group 2 Junior Assistants and Group 2A Assistants rise to Tahsildar through seniority and passing Departmental Tests.',
    insiderFactTa: 'குரூப் 2 மற்றும் 2A பணியாளர்கள் துறைத் தேர்வுகளில் தேர்ச்சி பெற்று வட்டாட்சியராகப் பதவி உயர்வு பெறுகின்றனர்.',
  },
  {
    levelOrder: 6,
    titleEn: 'Firka Level',
    titleTa: 'பிர்கா அளவிலான நிருவாகம் (வருவாய் ஆய்வாளர் வட்டம்)',
    cadrePostEn: 'Revenue Inspector (RI / வருவாய் ஆய்வாளர்)',
    cadrePostTa: 'வருவாய் ஆய்வாளர் (RI)',
    jurisdictionEn: 'Firka (வருவாய்க் குறுவட்டம் - group of 10 to 15 villages)',
    jurisdictionTa: 'வருவாய்க் குறுவட்டம் (10 முதல் 15 கிராமங்கள்)',
    tnpscRecruitmentCadre: 'Direct Group 2',
    keyStatutoryPowersEn: [
      'Direct recruitment cadre under TNPSC Group 2 (Executive Post).',
      'Supervises Village Administrative Officers (VAOs) across the firka.',
      'Conducts on-site physical verification of crop loss during droughts or floods for relief distribution.',
      'Verifies field reports for issuance of caste, income, and legal heir certificates.',
    ],
    keyStatutoryPowersTa: [
      'டிஎன்பிஎஸ்சி குரூப் 2 நேரடி நியமனப் பதவி (Executive Post).',
      'பிர்காவிற்குட்பட்ட அனைத்து கிராம நிர்வாக அலுவலர்களின் (VAO) பணிகளை ஆய்வு செய்யும் அதிகாரி.',
      'வறட்சி மற்றும் வெள்ள காலங்களில் பயிர் சேதங்களை நேரில் ஆய்வு செய்து நிவாரணப் பரிந்துரை செய்பவர்.',
      'வருமானம், சாதி மற்றும் வாரிசுச் சான்றிதழ்களுக்கான கள ஆய்வை மேற்கொள்பவர்.',
    ],
    insiderFactEn: 'Direct RI recruits undergo 2-year mandatory service in taluk office before qualifying for promotion as Deputy Tahsildar.',
    insiderFactTa: 'நேரடி வருவாய் ஆய்வாளர்கள் 2 ஆண்டுகள் வட்ட அலுவலகத்தில் பணிபுரிந்த பிறகே துணை வட்டாட்சியராக தகுதி பெறுவர்.',
  },
  {
    levelOrder: 7,
    titleEn: 'Village Level',
    titleTa: 'கிராம அளவிலான நிருவாகம்',
    cadrePostEn: 'Village Administrative Officer (VAO / கிராம நிர்வாக அலுவலர்)',
    cadrePostTa: 'கிராம நிர்வாக அலுவலர் (VAO)',
    jurisdictionEn: 'Revenue Village (வருவாய் கிராமம் - 16,500+ Villages in TN)',
    jurisdictionTa: 'வருவாய் கிராமம் (16,500-க்கும் மேற்பட்ட கிராமங்கள்)',
    tnpscRecruitmentCadre: 'Direct Group 4',
    keyStatutoryPowersEn: [
      'Custodian of all 24 Village Accounts and land survey records (A-Register, Chitta, Adangal, FMB).',
      'Reporting officer for natural deaths, accidental deaths, and local law-and-order incidents to police and Tahsildar.',
      'Collects land revenue, water charges (kist), and loans on behalf of the Government.',
      'Primary verifier of residence, family tree for legal heirs, and crop cultivation details for Adangal.',
    ],
    keyStatutoryPowersTa: [
      '24 கிராமக் கணக்குகள் மற்றும் நில ஆவணங்களின் (அ-பதிவேடு, சிட்டா, அடங்கல், FMB) சட்டப்பூர்வ பாதுகாவலர்.',
      'கிராமத்தில் நிகழும் பிறப்பு, இறப்பு, தீ விபத்து, கலவரங்கள் குறித்து காவல்துறைக்கும் வட்டாட்சியருக்கும் முதன்மை தகவல் அளிப்பவர்.',
      'நிலவரி (கிஸ்தி), தண்ணீர்த் தீர்வை ஆகியவற்றை அரசுக்கு வசூலித்து செலுத்துபவர்.',
      'வாரிசு உரிமை, இருப்பிடம் மற்றும் பயிர் சாகுபடி குறித்த முதல்நிலை கள விசாரணை அலுவலர்.',
    ],
    insiderFactEn: 'VAO post was created in 1980 by abolishing the hereditary Karnam and Village Munsif system under Tamil Nadu Ordinance 14 of 1980.',
    insiderFactTa: '1980-ல் எம்.ஜி.ஆர் அரசால் பரம்பரை கர்ணம், கிராம முன்சீப் முறை ஒழிக்கப்பட்டு VAO பதவி உருவாக்கப்பட்டது.',
  },
  {
    levelOrder: 8,
    titleEn: 'Village Assistant',
    titleTa: 'கிராம உதவியாளர்',
    cadrePostEn: 'Village Assistant (தலையாரி / கிராம உதவியாளர்)',
    cadrePostTa: 'கிராம உதவியாளர் (தலையாரி)',
    jurisdictionEn: 'Revenue Village',
    jurisdictionTa: 'வருவாய் கிராமம்',
    tnpscRecruitmentCadre: 'Direct Group 4',
    keyStatutoryPowersEn: [
      'Assists VAO in revenue collection, summoning villagers for enquiries, and serving statutory court notices.',
      'Protects survey stones, government trees, and water bodies in the village from encroachment.',
    ],
    keyStatutoryPowersTa: [
      'வரி வசூலித்தல், கிராம மக்களுக்கு சம்மன் மற்றும் அரசு அறிவிப்புகளை வழங்குதல்.',
      'கிராம புல எல்லைக் கற்கள், அரசு மரங்கள் மற்றும் நீர்நிலைகளை ஆக்கிரமிப்புகளிலிருந்து பாதுகாத்தல்.',
    ],
    insiderFactEn: 'Formerly called "Thalayari" (தலையாரி) and regularized into time-scale government service in Tamil Nadu.',
    insiderFactTa: 'முன்னர் "தலையாரி" என்று அழைக்கப்பட்டவர்கள், தற்போது அரசு ஊழியர்களாக முறைப்படுத்தப்பட்டுள்ளனர்.',
  },
];

export const VILLAGE_LAND_RECORDS: VillageLandRecord[] = [
  {
    id: 'rec-a-register',
    nameEn: 'A-Register (அ-பதிவேடு)',
    nameTa: 'அ-பதிவேடு (நிலங்களின் நிரந்தரப் பதிவேடு)',
    issuingOrMaintainingAuthorityEn: 'Maintained by VAO and Taluk Office / Settled by Survey & Settlement Dept',
    issuingOrMaintainingAuthorityTa: 'கிராம நிர்வாக அலுவலர் & வட்ட அலுவலகத்தால் பராமரிக்கப்படுகிறது',
    contentAndPurposeEn: 'The Master Land Census of the village. Records Survey Number, Sub-division, Classification (Wet/Dry/Natham/Government Poramboke), Extent (Hectares/Ares), Soil Rate, Assessment/Kist per acre, and Registered Pattadar Name.',
    contentAndPurposeTa: 'கிராமத்தின் மூலப் பதிவேடு. புல எண், உட்பிரிவு, நன்செய்/புன்செய்/நத்தம்/அரசு புறம்போக்கு வகைப்பாடு, நிலப்பரப்பு, மண் தரம், வரி மதிப்பீடு மற்றும் நில உரிமையாளர் பெயர் இதில் இருக்கும்.',
    highYieldExamFactEn: 'A-Register is permanent and cannot be modified without formal statutory sub-division order by the Tahsildar or RDO.',
    highYieldExamFactTa: 'அ-பதிவேடு நிரந்தர ஆவணம். வட்டாட்சியர் அல்லது கோட்டாட்சியரின் சட்டப்பூர்வ உத்தரவின்றி இதில் மாற்றம் செய்ய முடியாது.',
  },
  {
    id: 'rec-chitta',
    nameEn: 'Chitta (சிட்டா - கிராமக் கணக்கு எண் 1)',
    nameTa: 'சிட்டா (பட்டா நிலங்களின் வரிப் பதிவேடு)',
    issuingOrMaintainingAuthorityEn: 'Maintained by VAO / Accessible digitally via AnyTimeAnyWhere e-Services (eservices.tn.gov.in)',
    issuingOrMaintainingAuthorityTa: 'VAO பராமரிப்பு / இணையவழி மின்சேவை மூலமும் பெறலாம்',
    contentAndPurposeEn: 'Village Account No. 1. An individual ledger listing all survey numbers and sub-divisions owned by a single Patta holder in that village, total land area, and annual revenue tax (Kist) payable.',
    contentAndPurposeTa: 'கிராமக் கணக்கு எண் 1. ஒரு குறிப்பிட்ட பட்டாதாரருக்கு அந்த கிராமத்தில் உள்ள அனைத்து புல எண்கள், அவற்றின் பரப்பளவு மற்றும் செலுத்த வேண்டிய வரி விவரங்களை உள்ளடக்கியது.',
    highYieldExamFactEn: 'Chitta shows the individual’s cumulative ownership footprint in the revenue village.',
    highYieldExamFactTa: 'சிட்டா என்பது தனிநபர் ஒருவருக்கு ஒரு கிராமத்தில் உள்ள மொத்த நில உடைமை மற்றும் வரி விவரங்களைக் காட்டும் கணக்கு.',
  },
  {
    id: 'rec-adangal',
    nameEn: 'Adangal (அடங்கல் - கிராமக் கணக்கு எண் 2)',
    nameTa: 'அடங்கல் (பயிர் சாகுபடி பதிவேடு)',
    issuingOrMaintainingAuthorityEn: 'Maintained month-by-month and season-by-season exclusively by VAO',
    issuingOrMaintainingAuthorityTa: 'கிராம நிர்வாக அலுவலரால் (VAO) ஒவ்வொரு பருவத்திலும் நேரடியாக பதிவு செய்யப்படுகிறது',
    contentAndPurposeEn: 'Village Account No. 2. Real-time agricultural crop cultivation register. Mentions what crop (Paddy, Sugarcane, Cotton) was sown in each survey number, season (Kharif/Rabi/Navarai), irrigation source (Well/Canal/Rainfed), tree census, and encroachment details.',
    contentAndPurposeTa: 'கிராமக் கணக்கு எண் 2. ஒவ்வொரு பருவத்திலும் எந்த நிலத்தில் என்ன பயிர் (நெல், கரும்பு, பருத்தி) நடவு செய்யப்பட்டது, பாசன ஆதாரம் (கிணறு, கால்வாய், மழை), மரங்களின் விவரம் மற்றும் நில ஆக்கிரமிப்புகளைப் பதிவு செய்யும் ஏடு.',
    highYieldExamFactEn: 'Adangal extract is mandatory for claiming Crop Insurance (PMFBY), drought/flood relief subsidies, and agricultural gold loans.',
    highYieldExamFactTa: 'பயிர் காப்பீட்டுத் தொகை (PMFBY), இயற்கை சீற்ற நிவாரணம் மற்றும் விவசாயக் கடன் பெற அடங்கல் சான்றிதழ் கட்டாயமாகும்.',
  },
  {
    id: 'rec-patta',
    nameEn: 'Patta (பட்டா)',
    nameTa: 'பட்டா (உரிமை ஆவணம்)',
    issuingOrMaintainingAuthorityEn: 'Issued by Tahsildar / Digitally signed under "Tamil Nilam" (தமிழ் நிலம்) Portal',
    issuingOrMaintainingAuthorityTa: 'வட்டாட்சியரால் "தமிழ் நிலம்" போர்ட்டல் மூலம் டிஜிட்டல் கையொப்பமிட்டு வழங்கப்படுகிறது',
    contentAndPurposeEn: 'Official government title certificate proving ownership. Contains Patta Number, District, Taluk, Village, Survey Number, Sub-division, Extent, and Name of Owner(s).',
    contentAndPurposeTa: 'அரசால் வழங்கப்படும் நில உரிமைப் பட்டயம். பட்டா எண், மாவட்டம், வட்டம், கிராமம், புல எண், உட்பிரிவு, பரப்பளவு மற்றும் நில உரிமையாளர் பெயரைக் கொண்டிருக்கும்.',
    highYieldExamFactEn: 'Patta is granted in two types: Individual Patta (தனிப் பட்டா) and Joint Patta (கூட்டுப் பட்டா).',
    highYieldExamFactTa: 'பட்டா இரண்டு வகைப்படும்: தனிப் பட்டா (ஒருவருக்கு மட்டும்) மற்றும் கூட்டுப் பட்டா (பல பங்குதாரர்கள் இருக்கும்போது).',
  },
  {
    id: 'rec-fmb',
    nameEn: 'Field Measurement Book (FMB / புல வரைபடம்)',
    nameTa: 'புல வரைபடம் (FMB)',
    issuingOrMaintainingAuthorityEn: 'Survey & Land Records Department / Firka Surveyor & Taluk Surveyor',
    issuingOrMaintainingAuthorityTa: 'நில அளவைத் துறை / தாலுகா சர்வேயர் & பிர்கா சர்வேயர்',
    contentAndPurposeEn: 'Precise geometric map of each survey field drawn to scale (usually 1:1000 or 1:2000). Shows exact outer boundary dimensions in links/meters, diagonal split lines, ladder offsets (G-line and F-line), and sub-division boundaries.',
    contentAndPurposeTa: 'ஒவ்வொரு நிலப் புலத்தின் அளவீட்டு வரைபடம். வெளி எல்லை அளவுகள், மூலைவிட்டக் கோடுகள் (G-Line), மற்றும் உட்பிரிவு எல்லைகளை துல்லியமாக அளவுகளுடன் காட்டும் வரைபடம்.',
    highYieldExamFactEn: 'FMB ladder dimensions are crucial in resolving land boundary trespassing disputes under Section 10 of TN Survey and Boundaries Act 1923.',
    highYieldExamFactTa: 'எல்லைத் தகராறுகளைத் தீர்க்க தமிழ்நாடு நில அளவை மற்றும் எல்லைச் சட்டம் 1923-ன் கீழ் FMB வரைபடமே உச்சபட்ச ஆதாரமாகும்.',
  },
];

export const MANDATORY_GRAMA_SABHA_DATES = [
  {
    date: 'January 26',
    dateTa: 'ஜனவரி 26',
    occasionEn: 'Republic Day',
    occasionTa: 'குடியரசு தினம்',
  },
  {
    date: 'March 22',
    dateTa: 'மார்ச் 22',
    occasionEn: 'World Water Day (Added by TN Govt)',
    occasionTa: 'உலக தண்ணீர் தினம் (அரசாணை மூலம் புதிதாக சேர்க்கப்பட்டது)',
  },
  {
    date: 'May 1',
    dateTa: 'மே 1',
    occasionEn: 'International Workers’ Day / May Day',
    occasionTa: 'மே தினம் / உழைப்பாளர் தினம்',
  },
  {
    date: 'August 15',
    dateTa: 'ஆகஸ்ட் 15',
    occasionEn: 'Independence Day',
    occasionTa: 'சுதந்திர தினம்',
  },
  {
    date: 'October 2',
    dateTa: 'அக்டோபர் 2',
    occasionEn: 'Mahatma Gandhi Jayanti',
    occasionTa: 'காந்தி ஜெயந்தி',
  },
  {
    date: 'November 1',
    dateTa: 'நவம்பர் 1',
    occasionEn: 'Tamil Nadu Local Governance Day (உள்ளாட்சிகள் தினம்)',
    occasionTa: 'உள்ளாட்சிகள் தினம் (தமிழ்நாடு அரசால் 2022-ல் அறிவிக்கப்பட்டது)',
  },
];

export const ADMIN_MACHINERY_QUIZ: AdminMachineryQuiz[] = [
  {
    id: 'adm-q1',
    questionEn: 'Which Village Account is the "Adangal" (crop cultivation and land utilization register) maintained by the VAO?',
    questionTa: 'கிராம நிர்வாக அலுவலரால் (VAO) பராமரிக்கப்படும் "அடங்கல்" (பயிர் சாகுபடி பதிவேடு) எத்தனையாவது கிராமக் கணக்கு?',
    options: [
      { key: 'A', textEn: 'Village Account No. 2', textTa: 'கிராமக் கணக்கு எண் 2' },
      { key: 'B', textEn: 'Village Account No. 1', textTa: 'கிராமக் கணக்கு எண் 1' },
      { key: 'C', textEn: 'Village Account No. 10', textTa: 'கிராமக் கணக்கு எண் 10' },
      { key: 'D', textEn: 'Village Account No. 4', textTa: 'கிராமக் கணக்கு எண் 4' },
    ],
    correctAnswer: 'A',
    explanationEn: 'Account No. 1 is Chitta (land holding and revenue demand); Account No. 2 is Adangal (crop inspection register).',
    explanationTa: 'கிராமக் கணக்கு எண் 1 என்பது சிட்டா; கிராமக் கணக்கு எண் 2 என்பது அடங்கல் ஆகும்.',
  },
  {
    id: 'adm-q2',
    questionEn: 'How many mandatory Grama Sabha meetings must be convened in every Village Panchayat in Tamil Nadu in a calendar year?',
    questionTa: 'தமிழ்நாட்டில் ஒரு கிராம ஊராட்சியில் ஆண்டிற்கு எத்தனை முறை கட்டாய கிராம சபை கூட்டங்கள் கூட்டப்பட வேண்டும்?',
    options: [
      { key: 'A', textEn: '6 Times (6 முறை)', textTa: '6 முறை (ஜன 26, மார்ச் 22, மே 1, ஆக 15, அக் 2, நவ 1)' },
      { key: 'B', textEn: '4 Times (4 முறை)', textTa: '4 முறை' },
      { key: 'C', textEn: '2 Times (2 முறை)', textTa: '2 முறை' },
      { key: 'D', textEn: '12 Times (12 முறை)', textTa: '12 முறை' },
    ],
    correctAnswer: 'A',
    explanationEn: 'Previously 4 times, the Government of Tamil Nadu added March 22 (World Water Day) and November 1 (Local Governance Day) in 2022, making it 6 mandatory meetings per year.',
    explanationTa: 'முன்னர் 4 முறையாக இருந்தது; 2022-ல் உலக தண்ணீர் தினம் (மார்ச் 22) மற்றும் உள்ளாட்சிகள் தினம் (நவம்பர் 1) சேர்க்கப்பட்டு ஆண்டுக்கு 6 முறை கூட்டப்படுவது கட்டாயமாக்கப்பட்டுள்ளது.',
  },
  {
    id: 'adm-q3',
    questionEn: 'Who is the sole statutory issuing authority for Scheduled Tribe (ST) Community Certificates and Destitute Widow (DW) Certificates in Tamil Nadu?',
    questionTa: 'தமிழ்நாட்டில் பழங்குடியினர் (ST) சான்றிதழ் மற்றும் ஆதரவற்ற விதவை (DW) சான்றிதழ்களை வழங்கும் ஒரே தகுதிவாய்ந்த அதிகாரி யார்?',
    options: [
      { key: 'A', textEn: 'Revenue Divisional Officer (RDO) / Sub-Collector', textTa: 'வருவாய் கோட்டாட்சியர் (RDO) / சார் ஆட்சியர்' },
      { key: 'B', textEn: 'Tahsildar (வட்டாட்சியர்)', textTa: 'வட்டாட்சியர் (Tahsildar)' },
      { key: 'C', textEn: 'Revenue Inspector (RI)', textTa: 'வருவாய் ஆய்வாளர் (RI)' },
      { key: 'D', textEn: 'Village Administrative Officer (VAO)', textTa: 'கிராம நிர்வாக அலுவலர் (VAO)' },
    ],
    correctAnswer: 'A',
    explanationEn: 'Under Tamil Nadu revenue rules and Supreme Court guidelines, Tahsildars cannot issue ST certificates or DW certificates; only RDO / Sub-Collector has the legal power.',
    explanationTa: 'வட்டாட்சியருக்கு ST மற்றும் ஆதரவற்ற விதவை சான்றிதழ் வழங்க அதிகாரமில்லை; கோட்டாட்சியர் (RDO) மட்டுமே அதிகாரப்பூர்வமாக வழங்க முடியும்.',
  },
  {
    id: 'adm-q4',
    questionEn: 'In which year was the hereditary Karnam and Village Munsif system abolished in Tamil Nadu and the Village Administrative Officer (VAO) post created?',
    questionTa: 'தமிழ்நாட்டில் பரம்பரை கர்ணம், கிராம முன்சீப் முறை ஒழிக்கப்பட்டு, கிராம நிர்வாக அலுவலர் (VAO) பதவி எந்த ஆண்டு உருவாக்கப்பட்டது?',
    options: [
      { key: 'A', textEn: '1980 (November 14, 1980)', textTa: '1980 (நவம்பர் 14, 1980)' },
      { key: 'B', textEn: '1989', textTa: '1989' },
      { key: 'C', textEn: '1971', textTa: '1971' },
      { key: 'D', textEn: '1994', textTa: '1994' },
    ],
    correctAnswer: 'A',
    explanationEn: 'Chief Minister M.G. Ramachandran enacted the Tamil Nadu Abolition of Posts of Part-time Village Officers Ordinance on 14th November 1980, creating the modern regularized VAO cadre.',
    explanationTa: 'முதலமைச்சர் எம்.ஜி.ஆர் தலைமையிலான அரசால் 1980 நவம்பர் 14 அன்று அவசரச் சட்டம் மூலம் பரம்பரை கர்ணம் முறை ஒழிக்கப்பட்டு VAO பதவி உருவாக்கப்பட்டது.',
  },
];
