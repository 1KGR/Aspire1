/**
 * ASPIRE1 — OFFICIAL TNPSC DEPARTMENT COUNSELING & POST PREFERENCE VAULT
 *
 * Detailed departmental intelligence, promotion pipelines, transfer rules,
 * work-life balance ratings, and counseling guidance across Tamil Nadu
 * Ministerial & Subordinate Services (Group 1, Group 2/2A, Group 4 & VAO).
 */

export interface PromotionStage {
  cadreTitleEn: string;
  cadreTitleTa: string;
  typicalYearsRequired: string;
  isGazetted: boolean;
  notesEn?: string;
  notesTa?: string;
}

export interface DepartmentCounselingItem {
  id: string;
  departmentNameEn: string;
  departmentNameTa: string;
  shortCode: string;
  examCadres: ('GROUP_1' | 'GROUP_2' | 'GROUP_2A' | 'GROUP_4_VAO')[];
  primaryEntryPostEn: string;
  primaryEntryPostTa: string;
  unitType: 'DISTRICT_UNIT' | 'STATE_UNIT' | 'ZONAL_UNIT';
  transferPolicyEn: string;
  transferPolicyTa: string;
  adminPowerRating: 1 | 2 | 3 | 4 | 5;
  workLifeBalanceRating: 1 | 2 | 3 | 4 | 5;
  publicContactRating: 1 | 2 | 3 | 4 | 5;
  promotionPaceRating: 1 | 2 | 3 | 4 | 5;
  homeDistrictFeasibility: 'HIGH' | 'MEDIUM' | 'LOW';
  jobNature: 'MAINLY_FIELD' | 'MAINLY_OFFICE' | 'BALANCED';
  specialAllowancesOrPerksEn: string;
  specialAllowancesOrPerksTa: string;
  promotionLadder: PromotionStage[];
  counselingAdviceEn: string;
  counselingAdviceTa: string;
  idealForAspirantsWhoWant: string;
  idealForAspirantsWhoWantTa: string;
}

export const TN_DEPARTMENTS_COUNSELING_DATABASE: DepartmentCounselingItem[] = [
  {
    id: 'dept-revenue',
    departmentNameEn: 'Revenue and Disaster Management Department',
    departmentNameTa: 'வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை',
    shortCode: 'REV',
    examCadres: ['GROUP_1', 'GROUP_2', 'GROUP_2A', 'GROUP_4_VAO'],
    primaryEntryPostEn: 'Village Administrative Officer (VAO) / Junior Assistant / Deputy Collector (Gr 1)',
    primaryEntryPostTa: 'கிராம நிர்வாக அலுவலர் (VAO) / இளநிலை உதவியாளர் / துணை ஆட்சியர் (Gr 1)',
    unitType: 'DISTRICT_UNIT',
    transferPolicyEn: 'Strictly District Unit. Inter-district transfer results in loss of seniority under TN Ministerial Service Rule 20.',
    transferPolicyTa: 'மாவட்ட அளவிலான அலகு. மாவட்ட மாறுதல் பெற்றால் பணி மூப்பு இழப்பு (Rule 20) ஏற்படும்.',
    adminPowerRating: 5,
    workLifeBalanceRating: 2,
    publicContactRating: 5,
    promotionPaceRating: 5,
    homeDistrictFeasibility: 'HIGH',
    jobNature: 'MAINLY_FIELD',
    specialAllowancesOrPerksEn: 'Government vehicle for Tahsildar/DC, Special protocol allowances, Magisterial powers under CrPC.',
    specialAllowancesOrPerksTa: 'தாசில்தார்/துணை ஆட்சியருக்கு அரசு வாகனம், நீதித்துறை அதிகாரங்கள் (Executive Magistrate).',
    promotionLadder: [
      {
        cadreTitleEn: 'Junior Assistant / VAO',
        cadreTitleTa: 'இளநிலை உதவியாளர் / VAO',
        typicalYearsRequired: 'Entry (Level 8 / 10)',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Assistant (வருவாய் உதவியாளர்)',
        cadreTitleTa: 'வருவாய் உதவியாளர்',
        typicalYearsRequired: '3 – 5 Years',
        isGazetted: false,
        notesEn: 'Requires clearing Revenue Test (Part I, II, III) & Bhavani Sagar Foundational Training.',
        notesTa: 'பவானி சாகர் அடிப்படைப் பயிற்சி மற்றும் துறைத் தேர்வுகள் தேர்ச்சி அவசியம்.',
      },
      {
        cadreTitleEn: 'Deputy Tahsildar (DT)',
        cadreTitleTa: 'மண்டல துணை வட்டாட்சியர்',
        typicalYearsRequired: '7 – 9 Years',
        isGazetted: false,
        notesEn: 'Crucial milestone. Directly exercises executive magisterial & patta transfer powers.',
        notesTa: 'பட்டா மாறுதல் மற்றும் நிர்வாக அதிகாரங்கள் கொண்ட முக்கிய நிலை.',
      },
      {
        cadreTitleEn: 'Tahsildar (வட்டாட்சியர்)',
        cadreTitleTa: 'வட்டாட்சியர்',
        typicalYearsRequired: '11 – 14 Years',
        isGazetted: true,
        notesEn: 'Gazetted Officer. Taluk administrative head with official vehicle and staff.',
        notesTa: 'அரசிதழ் பதிவுபெற்ற அதிகாரி. வட்ட நிர்வாகத் தலைவர்.',
      },
      {
        cadreTitleEn: 'Deputy Collector / Revenue Divisional Officer (RDO)',
        cadreTitleTa: 'துணை ஆட்சியர் / கோட்டாட்சியர்',
        typicalYearsRequired: '16 – 20 Years',
        isGazetted: true,
        notesEn: 'Eligible for conferment into Indian Administrative Service (IAS) quota after 8 years.',
        notesTa: '8 ஆண்டுகள் பணிக்குப் பின் பதவி உயர்வு மூலம் ஐ.ஏ.எஸ் (IAS) அந்தஸ்து பெறத் தகுதி.',
      },
    ],
    counselingAdviceEn: 'Unrivalled administrative prestige and fastest promotion pipeline to Gazetted ranks in Tamil Nadu. However, expect emergency flood duties, election night shifts, protocol VIP visits, and heavy public contact. Highly recommended if you seek administrative authority.',
    counselingAdviceTa: 'அதிகாரமும், வேகமான பதவி உயர்வும் கொண்ட முதன்மையான துறை. ஆனால் இரவுப் பணிகள், தேர்தல் மற்றும் பேரிடர் காலப் பணிகள் அதிகம் இருக்கும். நிர்வாக அதிகாரம் விரும்புவோருக்கு முதல் தேர்வு.',
    idealForAspirantsWhoWant: 'Maximum administrative power, fast promotions to Tahsildar/RDO, and high social recognition in home district.',
    idealForAspirantsWhoWantTa: 'அதிகபட்ச நிர்வாக அதிகாரம், வேகமான பதவி உயர்வு மற்றும் சொந்த மாவட்டத்தில் சமூக அங்கீகாரம்.',
  },
  {
    id: 'dept-commercial-taxes',
    departmentNameEn: 'Commercial Taxes Department',
    departmentNameTa: 'வணிகவரித் துறை',
    shortCode: 'CT',
    examCadres: ['GROUP_1', 'GROUP_2', 'GROUP_2A', 'GROUP_4_VAO'],
    primaryEntryPostEn: 'Junior Assistant / Assistant Commercial Tax Officer (ACTO) / Assistant Commissioner (Gr 1)',
    primaryEntryPostTa: 'இளநிலை உதவியாளர் / உதவி வணிகவரி அலுவலர் (ACTO) / உதவி ஆணையர் (Gr 1)',
    unitType: 'ZONAL_UNIT',
    transferPolicyEn: 'Zonal Unit (divisions like Chennai, Coimbatore, Madurai, Trichy, Salem). Periodic rotational transfers within division.',
    transferPolicyTa: 'மண்டல அளவிலான அலகு (சென்னை, கோவை, மதுரை, திருச்சி). கோட்டத்திற்குள் எளிதான பணியிட மாறுதல்.',
    adminPowerRating: 4,
    workLifeBalanceRating: 4,
    publicContactRating: 3,
    promotionPaceRating: 4,
    homeDistrictFeasibility: 'MEDIUM',
    jobNature: 'BALANCED',
    specialAllowancesOrPerksEn: 'State GST intelligence squad incentives, quasi-judicial assessment powers.',
    specialAllowancesOrPerksTa: 'மாநில ஜி.எஸ்.டி புலனாய்வுப் பிரிவு, நீதித்துறை போன்ற வரி மதிப்பீட்டு அதிகாரங்கள்.',
    promotionLadder: [
      {
        cadreTitleEn: 'Junior Assistant',
        cadreTitleTa: 'இளநிலை உதவியாளர்',
        typicalYearsRequired: 'Entry (Level 8)',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Assistant / Senior Tax Inspector',
        cadreTitleTa: 'உதவியாளர் / வரி ஆய்வாளர்',
        typicalYearsRequired: '3 – 5 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Deputy Commercial Tax Officer (DCTO)',
        cadreTitleTa: 'துணை வணிகவரி அலுவலர்',
        typicalYearsRequired: '8 – 10 Years',
        isGazetted: true,
      },
      {
        cadreTitleEn: 'Commercial Tax Officer (CTO)',
        cadreTitleTa: 'வணிகவரி அலுவலர்',
        typicalYearsRequired: '12 – 15 Years',
        isGazetted: true,
      },
      {
        cadreTitleEn: 'Assistant Commissioner (Commercial Taxes)',
        cadreTitleTa: 'உதவி ஆணையர் (வணிகவரி)',
        typicalYearsRequired: '17 – 20 Years',
        isGazetted: true,
      },
    ],
    counselingAdviceEn: 'Excellent balance of administrative prestige and urban postings (mostly in district headquarters and commercial hubs). Lower emergency public duties compared to Revenue, making it great for future civil service study while enjoying Gazetted growth.',
    counselingAdviceTa: 'நகர்ப்புற பணியிடம், சிறந்த பணிச்சூழல் மற்றும் கௌரவமான சம்பளம். பேரிடர் இரவுப் பணிகள் கிடையாது. தொடர்ந்து குரூப் 1 படிக்க விரும்புவோருக்கு மிகச் சிறந்த தேர்வு.',
    idealForAspirantsWhoWant: 'Urban posting, corporate GST interface, prestigious tax administration, and good study-life balance.',
    idealForAspirantsWhoWantTa: 'நகரப் பணி, வணிக வரி மதிப்பீடு, கௌரவமான பதவி மற்றும் அமைதியான பணிச்சூழல்.',
  },
  {
    id: 'dept-registration',
    departmentNameEn: 'Registration Department',
    departmentNameTa: 'வணிகவரி மற்றும் பதிவுத் துறை (பதிவுத் துறை)',
    shortCode: 'REG',
    examCadres: ['GROUP_2', 'GROUP_2A', 'GROUP_4_VAO'],
    primaryEntryPostEn: 'Junior Assistant / Sub-Registrar Grade II',
    primaryEntryPostTa: 'இளநிலை உதவியாளர் / சார்பதிவாளர் நிலை II',
    unitType: 'ZONAL_UNIT',
    transferPolicyEn: 'Registration Zone based. Sub-Registrar offices exist in almost every taluk and municipal block.',
    transferPolicyTa: 'மண்டல அளவிலான அலகு. அனைத்து தாலுகா மற்றும் முக்கிய பேரூராட்சிகளிலும் சார்பதிவாளர் அலுவலகங்கள் உண்டு.',
    adminPowerRating: 4,
    workLifeBalanceRating: 3,
    publicContactRating: 5,
    promotionPaceRating: 4,
    homeDistrictFeasibility: 'HIGH',
    jobNature: 'MAINLY_OFFICE',
    specialAllowancesOrPerksEn: 'Document registration fees supervision, official seal authentication authority.',
    specialAllowancesOrPerksTa: 'பத்திரப் பதிவு மற்றும் முத்திரைத்தாள் அதிகார முத்திரை அங்கீகாரம்.',
    promotionLadder: [
      {
        cadreTitleEn: 'Junior Assistant',
        cadreTitleTa: 'இளநிலை உதவியாளர்',
        typicalYearsRequired: 'Entry (Level 8)',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Assistant',
        cadreTitleTa: 'உதவியாளர்',
        typicalYearsRequired: '3 – 5 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Sub-Registrar Grade II (சார்பதிவாளர் நிலை 2)',
        cadreTitleTa: 'சார்பதிவாளர் நிலை 2',
        typicalYearsRequired: '7 – 9 Years (Direct in Gr 2)',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Sub-Registrar Grade I',
        cadreTitleTa: 'சார்பதிவாளர் நிலை 1',
        typicalYearsRequired: '11 – 13 Years',
        isGazetted: true,
      },
      {
        cadreTitleEn: 'District Registrar (மாவட்டப் பதிவாளர்)',
        cadreTitleTa: 'மாவட்டப் பதிவாளர்',
        typicalYearsRequired: '15 – 18 Years',
        isGazetted: true,
      },
    ],
    counselingAdviceEn: 'One of the most preferred departments in Group 2 and Group 4. Office timings are largely daytime (10 AM to 5:45 PM), although month-ends and auspicious muhurtham days see heavy public footfalls.',
    counselingAdviceTa: 'குரூப் 2 மற்றும் குரூப் 4-ல் அதிக தேவைகொண்ட துறை. அலுவலக நேரம் காலை 10 முதல் மாலை 5:45 வரை. சுபமுகூர்த்த நாட்களில் பணிச்சுமை அதிகமாக இருக்கும்.',
    idealForAspirantsWhoWant: 'Sub-Registrar trajectory, independent office heading, and clear daytime office hours.',
    idealForAspirantsWhoWantTa: 'சார்பதிவாளர் பதவி உயர்வு மற்றும் பகல் நேர நிலையான அலுவலகப் பணி.',
  },
  {
    id: 'dept-rural-development',
    departmentNameEn: 'Rural Development and Panchayat Raj Department',
    departmentNameTa: 'ஊரக வளர்ச்சி மற்றும் ஊராட்சித் துறை',
    shortCode: 'RD',
    examCadres: ['GROUP_1', 'GROUP_2', 'GROUP_2A', 'GROUP_4_VAO'],
    primaryEntryPostEn: 'Junior Assistant / Deputy Block Development Officer (BDO) / Assistant Director (RD)',
    primaryEntryPostTa: 'இளநிலை உதவியாளர் / துணை வட்டார வளர்ச்சி அலுவலர் / உதவி இயக்குநர் (ஊரக வளர்ச்சி)',
    unitType: 'DISTRICT_UNIT',
    transferPolicyEn: 'District Unit (Seniority maintained inside district collectorate union). Block to Block transfers common.',
    transferPolicyTa: 'மாவட்ட அளவிலான அலகு. மாவட்டத்திற்குள் உள்ள ஊராட்சி ஒன்றியங்களுக்குள் பணியிட மாறுதல்.',
    adminPowerRating: 4,
    workLifeBalanceRating: 2,
    publicContactRating: 5,
    promotionPaceRating: 4,
    homeDistrictFeasibility: 'HIGH',
    jobNature: 'MAINLY_FIELD',
    specialAllowancesOrPerksEn: 'Scheme implementation monitoring allowances, MGNREGS inspection facilities.',
    specialAllowancesOrPerksTa: 'நூறு நாள் வேலை மற்றும் மத்திய/மாநில திட்ட நிதி செயலாக்க மேற்பார்வை.',
    promotionLadder: [
      {
        cadreTitleEn: 'Junior Assistant',
        cadreTitleTa: 'இளநிலை உதவியாளர்',
        typicalYearsRequired: 'Entry (Level 8)',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Assistant',
        cadreTitleTa: 'உதவியாளர்',
        typicalYearsRequired: '3 – 5 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Deputy BDO (துணை பி.டி.ஓ)',
        cadreTitleTa: 'துணை வட்டார வளர்ச்சி அலுவலர்',
        typicalYearsRequired: '7 – 9 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Block Development Officer (BDO / ஆணையாளர்)',
        cadreTitleTa: 'வட்டார வளர்ச்சி அலுவலர் (பி.டி.ஓ)',
        typicalYearsRequired: '11 – 14 Years',
        isGazetted: true,
      },
      {
        cadreTitleEn: 'Assistant Director (Panchayats / Audit)',
        cadreTitleTa: 'உதவி இயக்குநர் (ஊராட்சிகள்)',
        typicalYearsRequired: '16 – 19 Years',
        isGazetted: true,
      },
    ],
    counselingAdviceEn: 'Heavy government scheme implementation (MGNREGS, PM Awas Yojana, Kalaignar Kanavu Illam). Very close contact with Village Panchayat Presidents and local public. Fast progression to BDO.',
    counselingAdviceTa: 'அரசு திட்டங்கள், ஊரக சாலைகள் மற்றும் கிராம ஊராட்சி நிதிகளை நிர்வகிக்கும் துறை. மக்கள் தொடர்பு அதிகம் இருக்கும். பி.டி.ஓ பதவிக்கு விரைந்து முன்னேறலாம்.',
    idealForAspirantsWhoWant: 'Direct rural welfare leadership, grassroot panchayat administration, and high impact.',
    idealForAspirantsWhoWantTa: 'கிராமப்புற வளர்ச்சி, திட்டச் செயலாக்கம் மற்றும் உள்ளாட்சி நிர்வாகத்தில் நாட்டம் உள்ளவர்களுக்கு ஏற்றது.',
  },
  {
    id: 'dept-treasury',
    departmentNameEn: 'Treasuries and Accounts Department',
    departmentNameTa: 'கருவூலம் மற்றும் கணக்குத் துறை',
    shortCode: 'TRY',
    examCadres: ['GROUP_1', 'GROUP_2', 'GROUP_2A', 'GROUP_4_VAO'],
    primaryEntryPostEn: 'Junior Accountant / Accountant / Assistant Treasury Officer (ATO)',
    primaryEntryPostTa: 'இளநிலை கணக்கர் / கணக்கர் / உதவி கருவூல அலுவலர்',
    unitType: 'DISTRICT_UNIT',
    transferPolicyEn: 'District Unit for non-gazetted cadres (District Treasury / Sub-Treasuries).',
    transferPolicyTa: 'மாவட்ட கருவூலம் மற்றும் சார் கருவூலங்களுக்குள் மாறுதல்.',
    adminPowerRating: 3,
    workLifeBalanceRating: 5,
    publicContactRating: 2,
    promotionPaceRating: 3,
    homeDistrictFeasibility: 'HIGH',
    jobNature: 'MAINLY_OFFICE',
    specialAllowancesOrPerksEn: 'IFHRMS Integrated Financial & Human Resource Management System control.',
    specialAllowancesOrPerksTa: 'IFHRMS அரசு நிதி மற்றும் சம்பள பட்டியல் அனுமதியளிக்கும் அதிகார மையம்.',
    promotionLadder: [
      {
        cadreTitleEn: 'Junior Accountant',
        cadreTitleTa: 'இளநிலை கணக்கர்',
        typicalYearsRequired: 'Entry (Level 8)',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Accountant (கணக்கர்)',
        cadreTitleTa: 'கணக்கர்',
        typicalYearsRequired: '3 – 5 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Sub-Treasury Officer (STO) / Superintendent',
        cadreTitleTa: 'சார் கருவூல அலுவலர் / கண்காணிப்பாளர்',
        typicalYearsRequired: '8 – 11 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Assistant Treasury Officer (ATO)',
        cadreTitleTa: 'உதவி கருவூல அலுவலர்',
        typicalYearsRequired: '13 – 16 Years',
        isGazetted: true,
      },
      {
        cadreTitleEn: 'Treasury Officer / Chief Accounts Officer',
        cadreTitleTa: 'கருவூல அலுவலர் / முதன்மைக் கணக்கு அலுவலர்',
        typicalYearsRequired: '18 – 22 Years',
        isGazetted: true,
      },
    ],
    counselingAdviceEn: 'The #1 choice for aspirants who want to study for Group 1 / UPSC while working! Fixed 10 AM to 5:45 PM office timings, zero public grievance queues, zero election night duties. Deals strictly with Government employee payroll and pension disbursements through IFHRMS.',
    counselingAdviceTa: 'அடுத்த கட்டமாக குரூப் 1 / யு.பி.எஸ்.சி தேர்வுக்கு படிக்க விரும்புவோருக்கு இதுவே முதல் தேர்வு! நிலையான அலுவலக நேரம் (10 முதல் 5:45), பொதுமக்கள் சண்டை கிடையாது, அமைதியான மேஜைப் பணி.',
    idealForAspirantsWhoWant: 'Calm office desk, predictable working hours, zero night emergency duties, and maximum free time for competitive exam preparation.',
    idealForAspirantsWhoWantTa: 'அமைதியான பணிச்சூழல், நிலையான வேலை நேரம், இரவுப் பணிகள் இன்மை மற்றும் உயர்தேர்வுகளுக்கு படிக்க நேரம்.',
  },
  {
    id: 'dept-school-education',
    departmentNameEn: 'School Education Department',
    departmentNameTa: 'பள்ளிக் கல்வித் துறை',
    shortCode: 'SE',
    examCadres: ['GROUP_2', 'GROUP_2A', 'GROUP_4_VAO'],
    primaryEntryPostEn: 'Junior Assistant / Assistant (DEO / CEO Offices)',
    primaryEntryPostTa: 'இளநிலை உதவியாளர் / உதவியாளர் (மாவட்டக் கல்வி / முதன்மைக் கல்வி அலுவலகம்)',
    unitType: 'DISTRICT_UNIT',
    transferPolicyEn: 'District Unit (District Educational Officer - DEO / Chief Educational Officer - CEO offices / Govt High Schools).',
    transferPolicyTa: 'மாவட்டத்தில் உள்ள சி.இ.ஓ, டி.இ.ஓ அல்லது அரசு மேல்நிலைப் பள்ளி அலுவலகங்கள்.',
    adminPowerRating: 2,
    workLifeBalanceRating: 5,
    publicContactRating: 2,
    promotionPaceRating: 3,
    homeDistrictFeasibility: 'HIGH',
    jobNature: 'MAINLY_OFFICE',
    specialAllowancesOrPerksEn: 'Follows school academic calendar rhythm; relaxed summer schedules in school posts.',
    specialAllowancesOrPerksTa: 'கல்வித்துறை விடுமுறை நாட்கள் மற்றும் அமைதியான பணிச்சூழல்.',
    promotionLadder: [
      {
        cadreTitleEn: 'Junior Assistant',
        cadreTitleTa: 'இளநிலை உதவியாளர்',
        typicalYearsRequired: 'Entry (Level 8)',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Assistant',
        cadreTitleTa: 'உதவியாளர்',
        typicalYearsRequired: '4 – 6 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Superintendent (கண்காணிப்பாளர்)',
        cadreTitleTa: 'கண்காணிப்பாளர்',
        typicalYearsRequired: '9 – 12 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Administrative Officer (AO) in CEO Office',
        cadreTitleTa: 'நிர்வாக அலுவலர் (முதன்மைக் கல்வி அலுவலகம்)',
        typicalYearsRequired: '15 – 18 Years',
        isGazetted: true,
      },
    ],
    counselingAdviceEn: 'Extremely peaceful, family-friendly department. If posted in a Government Higher Secondary School, the work environment is serene with low stress. Promotion pace is moderate.',
    counselingAdviceTa: 'அமைதியான, குடும்பப் பொறுப்புகள் உள்ளவர்களுக்கு ஏற்ற நிம்மதியான துறை. பள்ளி தலைமை ஆசிரியர் மற்றும் ஆசிரியர்களுடன் இணைந்து செயல்படும் கனிவான சூழல்.',
    idealForAspirantsWhoWant: 'Low stress, family-friendly working atmosphere, and posting close to native home town/village.',
    idealForAspirantsWhoWantTa: 'குறைந்த பணி அழுத்தம், குடும்பத்துடன் நேரம் செலவிட வாய்ப்பு மற்றும் அமைதியான சூழல்.',
  },
  {
    id: 'dept-police-ministerial',
    departmentNameEn: 'Tamil Nadu Police Department (Ministerial Wing)',
    departmentNameTa: 'காவல்துறை (அமைச்சுப் பணிப் பிரிவு)',
    shortCode: 'POL-M',
    examCadres: ['GROUP_2', 'GROUP_2A', 'GROUP_4_VAO'],
    primaryEntryPostEn: 'Junior Assistant / Typist / Assistant (SP Office / Commissionerate)',
    primaryEntryPostTa: 'இளநிலை உதவியாளர் / தட்டச்சர் (மாவட்ட எஸ்.பி அலுவலகம் / ஆணையரகம்)',
    unitType: 'DISTRICT_UNIT',
    transferPolicyEn: 'Superintendent of Police (SP) Office or Commissioner of Police (COP) Office.',
    transferPolicyTa: 'மாவட்ட காவல் கண்காணிப்பாளர் (SP) அல்லது காவல் ஆணையர் அலுவலகம்.',
    adminPowerRating: 3,
    workLifeBalanceRating: 3,
    publicContactRating: 2,
    promotionPaceRating: 3,
    homeDistrictFeasibility: 'HIGH',
    jobNature: 'MAINLY_OFFICE',
    specialAllowancesOrPerksEn: 'Police canteen card facilities, police hospital medical cover, high administrative discipline.',
    specialAllowancesOrPerksTa: 'காவல் கேண்டீன் சலுகை, காவலர் மருத்துவமனை சிகிச்சை, ஒழுக்கமான பணிச்சூழல்.',
    promotionLadder: [
      {
        cadreTitleEn: 'Junior Assistant',
        cadreTitleTa: 'இளநிலை உதவியாளர்',
        typicalYearsRequired: 'Entry (Level 8)',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Assistant',
        cadreTitleTa: 'உதவியாளர்',
        typicalYearsRequired: '4 – 6 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Superintendent / Manager',
        cadreTitleTa: 'கண்காணிப்பாளர் / மேலாளர்',
        typicalYearsRequired: '10 – 13 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Administrative Officer (AO) to Superintendent of Police',
        cadreTitleTa: 'நிர்வாக அலுவலர் (எஸ்.பி அலுவலகம்)',
        typicalYearsRequired: '16 – 20 Years',
        isGazetted: true,
      },
    ],
    counselingAdviceEn: 'Ministerial (clerical) staff in Police department enjoy regular office hours and do NOT have uniform policing duties. Comes with exclusive police canteen access and disciplined office setup.',
    counselingAdviceTa: 'சீருடைப் பணி கிடையாது; அலுவலக நிர்வாகப் பணி மட்டுமே. போலீஸ் கேண்டீன் அட்டை உள்ளிட்ட காவல்துறை சலுகைகள் உண்டு.',
    idealForAspirantsWhoWant: 'Police department perks without uniform physical field duties, disciplined hierarchy, and SP office posting.',
    idealForAspirantsWhoWantTa: 'சீருடைப் பணி இல்லாமல் காவல்துறை சலுகைகள் மற்றும் ஒழுக்கமான அலுவலகப் பணி.',
  },
  {
    id: 'dept-social-welfare',
    departmentNameEn: 'Social Welfare and Women Rights Department',
    departmentNameTa: 'சமூக நலம் மற்றும் மகளிர் உரிமைத் துறை',
    shortCode: 'SW',
    examCadres: ['GROUP_2', 'GROUP_2A', 'GROUP_4_VAO'],
    primaryEntryPostEn: 'Junior Assistant / Assistant (District Social Welfare Office - DSWO)',
    primaryEntryPostTa: 'இளநிலை உதவியாளர் / உதவியாளர் (மாவட்ட சமூக நல அலுவலகம்)',
    unitType: 'DISTRICT_UNIT',
    transferPolicyEn: 'Collectorate complex / District Social Welfare Offices.',
    transferPolicyTa: 'மாவட்ட ஆட்சியர் அலுவலக வளாகத்தில் உள்ள சமூக நல அலுவலகங்கள்.',
    adminPowerRating: 3,
    workLifeBalanceRating: 4,
    publicContactRating: 4,
    promotionPaceRating: 3,
    homeDistrictFeasibility: 'HIGH',
    jobNature: 'BALANCED',
    specialAllowancesOrPerksEn: 'Marriage assistance schemes & cradle baby scheme monitoring.',
    specialAllowancesOrPerksTa: 'திருமண உதவித் திட்டங்கள், மூவலூர் ராமாமிர்தம் அம்மையார் திட்டம் கண்காணிப்பு.',
    promotionLadder: [
      {
        cadreTitleEn: 'Junior Assistant',
        cadreTitleTa: 'இளநிலை உதவியாளர்',
        typicalYearsRequired: 'Entry (Level 8)',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Assistant',
        cadreTitleTa: 'உதவியாளர்',
        typicalYearsRequired: '4 – 6 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'Superintendent',
        cadreTitleTa: 'கண்காணிப்பாளர்',
        typicalYearsRequired: '10 – 13 Years',
        isGazetted: false,
      },
      {
        cadreTitleEn: 'District Social Welfare Officer (DSWO)',
        cadreTitleTa: 'மாவட்ட சமூக நல அலுவலர்',
        typicalYearsRequired: '16 – 20 Years',
        isGazetted: true,
      },
    ],
    counselingAdviceEn: 'Very fulfilling department dedicated to women, children, and senior citizen welfare. Good work-life balance and respectable position in the District Collectorate.',
    counselingAdviceTa: 'பெண்கள், முதியோர் மற்றும் குழந்தைகள் நலத்திட்டங்களை செயல்படுத்தும் மனநிறைவான துறை. குடும்பப் பெண்களுக்கு மிகவும் ஏற்றது.',
    idealForAspirantsWhoWant: 'Social welfare focus, women empowerment initiatives, and comfortable office atmosphere.',
    idealForAspirantsWhoWantTa: 'மகளிர் முன்னேற்றம், சமுதாயப் பணி மற்றும் அமைதியான மாவட்ட ஆட்சியரகப் பணி.',
  },
];
