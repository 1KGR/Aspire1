/**
 * TAMIL NADU PUBLIC HEALTH, TNMSC DRUG LOGISTICS & MEDICAL INFRASTRUCTURE DATABASE
 * Syllabus: TNPSC Group 1/2/4 Unit 9 (Human Development Indicators & Health Schemes) & Unit 2
 * Authoritative citations: Directorate of Public Health (DPH), TNMSC, NHM-TN, NFHS-5, SRS Bulletins.
 */

export interface HealthIndicator {
  id: string;
  metricEn: string;
  metricTa: string;
  tnValue: string;
  indiaValue: string;
  sdgTarget: string;
  category: 'MORTALITY' | 'DEMOGRAPHY' | 'INFRASTRUCTURE' | 'COVERAGE';
  trend: 'EXCEEDED' | 'ON_TRACK' | 'MODEL_STATE';
  analysisEn: string;
  analysisTa: string;
}

export interface HealthScheme {
  id: string;
  nameEn: string;
  nameTa: string;
  launchYear: number;
  nodalDepartment: string;
  beneficiaryEn: string;
  beneficiaryTa: string;
  financialOutlay: string;
  coreComponentsEn: string[];
  coreComponentsTa: string[];
  keyImpact: string;
  examMainsPoint: string;
}

export interface HealthcareTier {
  id: string;
  tierLevel: string;
  nameEn: string;
  nameTa: string;
  populationNormPlain: string;
  populationNormHilly: string;
  totalFacilitiesInTN: number;
  staffingPattern: string;
  servicesProvided: string[];
  governingDirectorate: 'DPH' | 'DMS' | 'DME';
}

export interface TnmscWarehouse {
  id: string;
  district: string;
  code: string;
  storageCapacityMetricTon: number;
  attachedFacilitiesCount: number;
  dailyDispatchRate: string;
  coldChainEquipped: boolean;
  testingLabAttached: string;
}

export interface PublicHealthMcq {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  examTag: 'Group 1' | 'Group 2' | 'Group 4';
}

export const TN_VITAL_HEALTH_INDICATORS: HealthIndicator[] = [
  {
    id: 'IMR',
    metricEn: 'Infant Mortality Rate (IMR)',
    metricTa: 'குழந்தை இறப்பு விகிதம் (1,000 பிறப்புகளுக்கு)',
    tnValue: '13',
    indiaValue: '28',
    sdgTarget: '< 12 (UN SDG 3.2)',
    category: 'MORTALITY',
    trend: 'MODEL_STATE',
    analysisEn: 'Tamil Nadu ranks among the lowest in India, driven by 99.9% institutional deliveries and Comprehensive Emergency Obstetric and Newborn Care (CEmONC) centres.',
    analysisTa: 'தமிழ்நாடு 99.9% மருத்துவமனைப் பிரசவங்கள் மற்றும் 24x7 சிறப்பு அவசர மகப்பேறு-பச்சிளங்குழந்தை பராமரிப்பு மையங்கள் (CEmONC) மூலம் தேசிய சராசரியை விட இருமடங்கு சிறந்து விளங்குகிறது.',
  },
  {
    id: 'MMR',
    metricEn: 'Maternal Mortality Ratio (MMR)',
    metricTa: 'தாய்மார்கள் இறப்பு விகிதம் (1,00,000 பிறப்புகளுக்கு)',
    tnValue: '54',
    indiaValue: '97',
    sdgTarget: '< 70 (UN SDG Target)',
    category: 'MORTALITY',
    trend: 'EXCEEDED',
    analysisEn: 'Already surpassed the UN Sustainable Development Goal target of 70 maternal deaths per 100,000 live births well ahead of the 2030 deadline.',
    analysisTa: 'ஐக்கிய நாடுகளின் 2030 நீடித்த வளர்ச்சி இலக்கான 70-ஐ தமிழ்நாடு 54 என்ற சாதனையின் மூலம் முன்கூட்டியே எட்டி சாதனை படைத்துள்ளது.',
  },
  {
    id: 'INST_DELIVERY',
    metricEn: 'Institutional Deliveries Rate',
    metricTa: 'மருத்துவமனைப் பிரசவங்களின் சதவீதம்',
    tnValue: '99.9%',
    indiaValue: '88.6%',
    sdgTarget: '100%',
    category: 'COVERAGE',
    trend: 'MODEL_STATE',
    analysisEn: 'Near-universal institutional delivery achieved through Dr. Muthulakshmi Reddy Maternity Benefit Scheme financial incentives and 108 Emergency Ambulance network.',
    analysisTa: 'டாக்டர் முத்துலட்சுமி ரெட்டி மகப்பேறு உதவித் திட்டம் மற்றும் 108 ஆம்புலன்ஸ் சேவைகளால் ஏறத்தாழ 100% பிரசவங்கள் மருத்துவமனையிலேயே உறுதி செய்யப்பட்டுள்ளன.',
  },
  {
    id: 'TFR',
    metricEn: 'Total Fertility Rate (TFR)',
    metricTa: 'மொத்தக் கருவுறுதல் விகிதம்',
    tnValue: '1.4',
    indiaValue: '2.0',
    sdgTarget: '2.1 (Replacement Level)',
    category: 'DEMOGRAPHY',
    trend: 'MODEL_STATE',
    analysisEn: 'Tamil Nadu achieved below-replacement fertility through women literacy, female autonomy, and voluntary family welfare adoption without coercive policies.',
    analysisTa: 'பெண் கல்வி மற்றும் சமூக விழிப்புணர்வு மூலம் தமிழ்நாடு கட்டாயக் கட்டுப்பாடுகள் எதுவுமின்றி 1.4 என்ற மாற்று நிலைக் கருவுறுதல் அளவை எட்டியுள்ளது.',
  },
  {
    id: 'LIFE_EXPECTANCY',
    metricEn: 'Life Expectancy at Birth',
    metricTa: 'பிறப்பின் போது வாழ்நாள் எதிர்பார்ப்பு',
    tnValue: '72.5 Years',
    indiaValue: '69.7 Years',
    sdgTarget: '> 75 Years',
    category: 'DEMOGRAPHY',
    trend: 'ON_TRACK',
    analysisEn: 'Higher than national average driven by extensive primary healthcare, sanitation, clean piped drinking water, and NCD management.',
    analysisTa: 'விரிவான ஆரம்ப சுகாதாரக் கட்டமைப்பு, குடிநீர் வசதி மற்றும் தொற்றா நோய்கள் தடுப்புத் திட்டங்களால் ஆயுட்காலம் 72.5 ஆண்டுகளாக உயர்ந்துள்ளது.',
  },
  {
    id: 'NITI_RANK',
    metricEn: 'NITI Aayog Health Index Rank',
    metricTa: 'நிதி ஆயோக் மாநில சுகாதாரக் குறியீடு தரம்',
    tnValue: 'Rank 2 (Score 72.42)',
    indiaValue: 'Composite Average 50.1',
    sdgTarget: 'Top 3 States',
    category: 'INFRASTRUCTURE',
    trend: 'EXCEEDED',
    analysisEn: 'Consistently ranked among the Top 2 large states in India across governance, clinical outcomes, and health human resources.',
    analysisTa: 'நிர்வாகத் திறன், மருத்துவ விளைவுகள் மற்றும் சுகாதாரப் பணியாளர்கள் பங்களிப்பில் தமிழ்நாடு இந்தியாவின் முதல் இரண்டு மாநிலங்களில் தொடர்ந்து நீடிக்கிறது.',
  },
];

export const TN_FLAGSHIP_HEALTH_SCHEMES: HealthScheme[] = [
  {
    id: 'MTM',
    nameEn: 'Makkalai Thedi Maruthuvam (MTM)',
    nameTa: 'மக்களைத் தேடி மருத்துவம்',
    launchYear: 2021,
    nodalDepartment: 'Health and Family Welfare Department (DPH)',
    beneficiaryEn: 'Over 1 Crore beneficiaries screened and supplied with hypertension & diabetes drugs at doorsteps',
    beneficiaryTa: '1 கோடிக்கும் மேற்பட்ட குடிமக்களுக்கு இல்லங்களிலேயே உயர் ரத்த அழுத்தம் மற்றும் நீரிழிவு மருந்துகள் வழங்கல்',
    financialOutlay: '₹258 Crore annual budget allocation',
    coreComponentsEn: [
      'Doorstep screening for Non-Communicable Diseases (NCDs) like Diabetes and Hypertension',
      'Delivery of monthly maintenance medications directly to residences by Women Health Volunteers (WHVs)',
      'Home-based peritoneal dialysis supplies and palliative physiotherapy care for bedridden patients',
      'Pre-cancer oral, cervical, and breast cancer door-to-door preliminary screening',
    ],
    coreComponentsTa: [
      'நீரிழிவு மற்றும் உயர் ரத்த அழுத்தத்திற்கான வீடு தேடி பரிசோதனை முறை',
      'பெண் சுகாதார தன்னார்வலர்கள் மூலம் மாதாந்திர மருந்துகளை வீட்டிற்கே சென்று வழங்குதல்',
      'படுக்கையில் உள்ள நோயாளிகளுக்கு வீட்டிலேயே டயாலிசிஸ் பைகள் மற்றும் இயன்முறை மருத்துவம் (Physiotherapy)',
      'வாய், கர்ப்பப்பை வாய் மற்றும் மார்பகப் புற்றுநோய் ஆரம்பக்கட்ட களப்பரிசோதனை',
    ],
    keyImpact: 'Dramatically reduced out-of-pocket expenditure and dropped hospital OPD crowding for chronic ailments.',
    examMainsPoint: 'Model community-medicine outreach cited by WHO as a gold standard for addressing epidemiological transition from infectious to lifestyle diseases.',
  },
  {
    id: 'INNUYIR_48',
    nameEn: 'Innuyir Kaappom – Nammai Kaakkum 48',
    nameTa: 'இன்னுயிர் காப்போம் – நம்மை காக்கும் 48',
    launchYear: 2021,
    nodalDepartment: 'Tamil Nadu Health Systems Project (TNHSP)',
    beneficiaryEn: 'Any road accident victim within Tamil Nadu territory regardless of domicile, state, or nationality',
    beneficiaryTa: 'தமிழ்நாடு எல்லைக்குள் விபத்தில் சிக்கும் அனைத்து நபர்களுக்கும் (மாநில/நாட்டின வேறுபாடின்றி)',
    financialOutlay: '₹1 Lakh cashless trauma care for first 48 hours per victim',
    coreComponentsEn: [
      'Cashless emergency medical and surgical treatment during the critical "Golden Hour"',
      'Covers 81 designated life-saving surgical and ICU treatment packages',
      'Empanels 680+ hospitals (both government medical colleges and private tertiary hospitals)',
      'Zero paperwork or insurance card mandate for initial trauma admission',
    ],
    coreComponentsTa: [
      'விபத்து நடந்த முதல் "பொன்னான நேரத்தில்" (Golden Hour) கட்டணமில்லா அவசர அறுவைசிகிச்சை',
      '81 அத்தியாவசிய உயிர் காக்கும் மருத்துவ மற்றும் தீவிர சிகிச்சைப் பிரிவுகள் முழுமையாக உள்ளடக்கம்',
      '680-க்கும் மேற்பட்ட அரசு மற்றும் தனியார் மருத்துவமனைகள் ஒருங்கிணைப்பு',
      'ஆரம்ப அவசரச் சேர்க்கைக்கு எந்தவித காப்பீட்டு அட்டையோ ஆவணங்களோ தேவையில்லை',
    ],
    keyImpact: 'Reduced accidental mortality by 22% along high-speed corridors (National & State Highways).',
    examMainsPoint: 'Fulfills constitutional Right to Health (Article 21) by removing financial barriers during emergency trauma care.',
  },
  {
    id: 'MRMBS',
    nameEn: 'Dr. Muthulakshmi Reddy Maternity Benefit Scheme',
    nameTa: 'டாக்டர் முத்துலட்சுமி ரெட்டி மகப்பேறு நிதி உதவித் திட்டம்',
    launchYear: 2006,
    nodalDepartment: 'Directorate of Public Health and Preventive Medicine',
    beneficiaryEn: 'Poor pregnant mothers undergoing ante-natal care and institutional deliveries in govt hospitals',
    beneficiaryTa: 'அரசு மருத்துவமனைகளில் பரிசோதனை மற்றும் பிரசவம் மேற்கொள்ளும் ஏழை தாய்மார்கள்',
    financialOutlay: '₹18,000 cash assistance + ₹4,000 value Amma Baby Care Nutrition Kit',
    coreComponentsEn: [
      'Phased financial disbursal in 5 conditional installments linked to PICME registration and immunization',
      'Provision of two Poshan nutrition kits containing iron tonic, dates, ghee, and maternal supplements',
      'Compulsory registration on Pregnancy and Infant Cohort Monitoring and Evaluation (PICME) portal',
      'Delivery incentive of ₹4,000 on completing institutional delivery in govt facility',
    ],
    coreComponentsTa: [
      'PICME பதிவு மற்றும் தடுப்பூசி அட்டவணையுடன் இணைக்கப்பட்ட 5 தவணைகளில் ₹18,000 உதவித்தொகை',
      'இரும்புச்சத்து டானிக், பேரீச்சம்பழம், நெய் அடங்கிய 2 ஊட்டச்சத்து பெட்டகங்கள் (Nutrition Kits)',
      'PICME போர்ட்டலில் கட்டாய இணையவழி கண்காணிப்பு',
      'அரசு மருத்துவமனையில் பிரசவம் முடித்தவுடன் ₹4,000 நேரடி வங்கிக் கணக்கு வரவு',
    ],
    keyImpact: 'Virtually eradicated home deliveries, elevated maternal nutritional status, and eliminated neonatal tetanus.',
    examMainsPoint: 'Pioneered direct benefit transfers (DBT) in maternal health long before national Pradhan Mantri Matru Vandana Yojana (PMMVY).',
  },
  {
    id: 'CMCHIS',
    nameEn: 'Chief Ministers Comprehensive Health Insurance Scheme',
    nameTa: 'முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டம்',
    launchYear: 2012,
    nodalDepartment: 'Tamil Nadu Health Systems Society (TNHSS)',
    beneficiaryEn: 'Families with annual income below ₹1.2 Lakh (over 1.4 Crore families enrolled)',
    beneficiaryTa: 'ஆண்டு வருமானம் ₹1.2 லட்சத்திற்கு குறைவான 1.4 கோடி குடும்பங்கள்',
    financialOutlay: '₹5 Lakh per family per year on floater basis',
    coreComponentsEn: [
      'Covers 1,513 medical and surgical procedures across multi-specialities',
      'Includes specialized treatments like bone marrow transplant, cochlear implant, and organ transplantation',
      'Seamless integration with Ayushman Bharat-PMJAY to enable pan-India portability',
      'Dedicated diagnostic packages with cashless coverage in government and private empanelled hospitals',
    ],
    coreComponentsTa: [
      '1,513 மருத்துவ மற்றும் நவீன அறுவை சிகிச்சைகள் முழுமையாகக் காப்பீட்டு வரம்பில்',
      'எலும்பு மஜ்ஜை மாற்று, காது கேட்கும் கருவி பொருத்துதல் (Cochlear) மற்றும் உறுப்பு மாற்று அறுவைசிகிச்சைகள்',
      'ஆயுஷ்மான் பாரத் திட்டத்துடன் ஒருங்கிணைக்கப்பட்டு தேசிய அளவிலான பயன்பாடு',
      'அரசு மற்றும் தனியார் அங்கீகரிக்கப்பட்ட மருத்துவமனைகளில் ரொக்கமில்லா சேவை',
    ],
    keyImpact: 'Shields low-income families from catastrophic health expenditures (CHE).',
    examMainsPoint: 'Standard case study in state-level universal health coverage (UHC) architectures in public policy.',
  },
  {
    id: 'IDHAYAM_KAAPPOM',
    nameEn: 'Idhayam Kaappom Scheme',
    nameTa: 'இதயம் காப்போம் திட்டம்',
    launchYear: 2023,
    nodalDepartment: 'Directorate of Public Health & Preventive Medicine',
    beneficiaryEn: 'Patients presenting with acute chest pain and cardiac symptoms at rural PHCs and HSCs',
    beneficiaryTa: 'கிராமப்புற ஆரம்ப சுகாதார நிலையங்களுக்கு நெஞ்சுவலியுடன் வரும் பொதுமக்கள்',
    financialOutlay: 'Equipping all 2,286 PHCs with ECG and emergency loading doses',
    coreComponentsEn: [
      'Emergency cardiac drug loading dose (Aspirin, Clopidogrel, Atorvastatin) administered free of cost at PHCs',
      'Immediate 12-lead digital ECG transmission to nodal government cardiology department',
      'Expedited green corridor transfer via 108 ambulance for Primary Percutaneous Coronary Intervention (PCI)',
      'Training of staff nurses in early diagnosis of Acute Myocardial Infarction (AMI)',
    ],
    coreComponentsTa: [
      'ஆரம்ப சுகாதார நிலையத்திலேயே உயிர்காக்கும் அவசர மாத்திரைகள் (Loading Dose) உடனடியாக வழங்குதல்',
      'டிஜிட்டல் இசிஜி (ECG) எடுக்கப்பட்டு அரசு மருத்துவக் கல்லூரி இதயவியல் நிபுணர்களுக்கு உடனடியாக பகிர்தல்',
      '108 ஆம்புலன்ஸ் மூலம் ஆஞ்சியோபிளாஸ்டி சிகிச்சைக்கான சிறப்பு விரைவுப் போக்குவரத்து',
      'மாரடைப்பு அறிகுறிகளை விரைந்து கண்டறிய கிராமப்புற செவிலியர்களுக்கு சிறப்புப் பயிற்சி',
    ],
    keyImpact: 'Reduces pre-hospital cardiac death by preventing thrombus extension during rural transit.',
    examMainsPoint: 'Decentralizes emergency cardiology protocols into the primary care tier.',
  },
];

export const TN_HEALTHCARE_TIERS: HealthcareTier[] = [
  {
    id: 'TIER_1_HSC',
    tierLevel: 'Primary (Sub-Tier)',
    nameEn: 'Health Sub-Centres (HSCs) / Health & Wellness Centres',
    nameTa: 'சுகாதார துணை நிலையங்கள் / நல்வாழ்வு மையங்கள்',
    populationNormPlain: '5,000 Population',
    populationNormHilly: '3,000 Population (Hilly / Tribal)',
    totalFacilitiesInTN: 8712,
    staffingPattern: 'Village Health Nurse (VHN), Multi-Purpose Health Worker (MPHW), Community Health Officer (CHO)',
    servicesProvided: [
      'Maternal & Child Health tracking (PICME registration)',
      'Universal Immunization Program vaccines',
      'Contraceptive distribution & family welfare counselling',
      'NCD preliminary screening & village health registers',
    ],
    governingDirectorate: 'DPH',
  },
  {
    id: 'TIER_1_PHC',
    tierLevel: 'Primary (Main)',
    nameEn: 'Primary Health Centres (PHCs) – 24x7 Delivery Centres',
    nameTa: 'ஆரம்ப சுகாதார நிலையங்கள் (24 மணி நேர பிரசவ மையங்கள்)',
    populationNormPlain: '30,000 Population',
    populationNormHilly: '20,000 Population',
    totalFacilitiesInTN: 2286,
    staffingPattern: '2 Medical Officers (MBBS), 3 Staff Nurses, Pharmacist, Lab Technician, Health Inspector',
    servicesProvided: [
      '24x7 normal deliveries and newborn stabilization',
      'Outpatient consultation & free generic drug dispensing',
      'Laboratory diagnostics (Biochemistry, Hemoglobin, Blood Sugar, Urine analysis)',
      'School health screening (Rashtriya Bal Swasthya Karyakram - RBSK)',
    ],
    governingDirectorate: 'DPH',
  },
  {
    id: 'TIER_2_CHC',
    tierLevel: 'Secondary (First Referral)',
    nameEn: 'Community Health Centres (CHCs) / Upgraded PHCs',
    nameTa: 'சமூக சுகாதார நிலையங்கள் / தரம் உயர்த்தப்பட்ட ஆரம்ப சுகாதார நிலையங்கள்',
    populationNormPlain: '1,20,000 Population',
    populationNormHilly: '80,000 Population',
    totalFacilitiesInTN: 385,
    staffingPattern: '4 Medical Specialists (Surgeon, Physician, Gynaecologist, Paediatrician), 7 Nurses, Radiographer',
    servicesProvided: [
      '30-bed in-patient ward and emergency minor operation theatre',
      'First Referral Unit (FRU) for obstetric emergencies',
      'X-Ray, Ultrasound, and full haematology lab services',
      'Blood Storage Unit and ambulance transport hub',
    ],
    governingDirectorate: 'DPH',
  },
  {
    id: 'TIER_2_DHQH',
    tierLevel: 'Secondary (District Core)',
    nameEn: 'Taluk Hospitals & District Headquarters Hospitals (DHQH)',
    nameTa: 'வட்டார & மாவட்ட தலைமை மருத்துவமனைகள்',
    populationNormPlain: 'District-wide Secondary Catchment',
    populationNormHilly: 'District-wide Secondary Catchment',
    totalFacilitiesInTN: 310,
    staffingPattern: 'Multi-speciality Civil Surgeons, Anaesthetists, Nursing Superintendents, Allied Health Staff',
    servicesProvided: [
      '100 to 500 bed tertiary-referral bridge facilities',
      'Comprehensive Emergency Obstetric and Newborn Care (CEmONC) centres',
      'Dialysis units, Blood Banks, and 24x7 trauma stabilisation wards',
      'Specialised orthopaedic, ophthalmic, and ENT surgeries',
    ],
    governingDirectorate: 'DMS',
  },
  {
    id: 'TIER_3_GMCH',
    tierLevel: 'Tertiary (Apex Academic & Super-Speciality)',
    nameEn: 'Government Medical College Hospitals & Apex Institutes',
    nameTa: 'அரசு மருத்துவக் கல்லூரி மருத்துவமனைகள் & உயர் சிறப்பு நிறுவனங்கள்',
    populationNormPlain: 'One per District Policy (36 Government Medical Colleges active)',
    populationNormHilly: 'Nilgiris Medical College (Ooty)',
    totalFacilitiesInTN: 36,
    staffingPattern: 'Professors, Associate Professors, Senior Residents, Super-Specialists (DM/MCh)',
    servicesProvided: [
      'Super-speciality services (Cardiothoracic, Neurosurgery, Nephrology, Oncology)',
      'Organ transplantation (Cadaveric & Live via TRANSTAN authority)',
      'MBBS, MD, MS, and Super-Speciality post-graduate medical education',
      'State-level bio-safety level (BSL-2 & BSL-3) diagnostic virology labs',
    ],
    governingDirectorate: 'DME',
  },
];

export const TNMSC_DRUG_WAREHOUSES: TnmscWarehouse[] = [
  { id: 'CHN', district: 'Chennai (Anna Nagar)', code: 'TNMSC-WH-01', storageCapacityMetricTon: 1850, attachedFacilitiesCount: 165, dailyDispatchRate: '₹48 Lakhs', coldChainEquipped: true, testingLabAttached: 'King Institute of Preventive Medicine (Guindy)' },
  { id: 'MDU', district: 'Madurai (K.Pudur)', code: 'TNMSC-WH-02', storageCapacityMetricTon: 1420, attachedFacilitiesCount: 128, dailyDispatchRate: '₹36 Lakhs', coldChainEquipped: true, testingLabAttached: 'Madurai Medical College Quality Testing Cell' },
  { id: 'CBE', district: 'Coimbatore (Peelamedu)', code: 'TNMSC-WH-03', storageCapacityMetricTon: 1380, attachedFacilitiesCount: 114, dailyDispatchRate: '₹34 Lakhs', coldChainEquipped: true, testingLabAttached: 'NABL Certified Drug Testing Unit' },
  { id: 'TRY', district: 'Tiruchirappalli (K.K. Nagar)', code: 'TNMSC-WH-04', storageCapacityMetricTon: 1250, attachedFacilitiesCount: 102, dailyDispatchRate: '₹29 Lakhs', coldChainEquipped: true, testingLabAttached: 'Central Zone Drug Testing Laboratory' },
  { id: 'SLM', district: 'Salem (Seelanaickenpatti)', code: 'TNMSC-WH-05', storageCapacityMetricTon: 1180, attachedFacilitiesCount: 98, dailyDispatchRate: '₹26 Lakhs', coldChainEquipped: true, testingLabAttached: 'Salem Govt Medical College QC Lab' },
  { id: 'TNJ', district: 'Thanjavur (Medical College Rd)', code: 'TNMSC-WH-06', storageCapacityMetricTon: 1120, attachedFacilitiesCount: 94, dailyDispatchRate: '₹24 Lakhs', coldChainEquipped: true, testingLabAttached: 'Delta Regional Testing Center' },
  { id: 'TNV', district: 'Tirunelveli (Palayamkottai)', code: 'TNMSC-WH-07', storageCapacityMetricTon: 1050, attachedFacilitiesCount: 88, dailyDispatchRate: '₹22 Lakhs', coldChainEquipped: true, testingLabAttached: 'South Zone Analytical Laboratory' },
  { id: 'VLR', district: 'Vellore (Adukkamparai)', code: 'TNMSC-WH-08', storageCapacityMetricTon: 980, attachedFacilitiesCount: 82, dailyDispatchRate: '₹20 Lakhs', coldChainEquipped: true, testingLabAttached: 'Northern Belt Drug Quality Cell' },
];

export const TN_PUBLIC_HEALTH_MCQS: PublicHealthMcq[] = [
  {
    id: 'Q1',
    questionEn: 'Which state government body in Tamil Nadu is internationally renowned for pioneering the centralized generic drug procurement and passbook logistics system?',
    questionTa: 'மத்திய தரமான பொதுப் பயன்பாட்டு மருந்துகள் கொள்முதல் மற்றும் பாஸ்புக் விநியோக முறையை இந்தியாவில் முதன்முதலில் அறிமுகப்படுத்திய தமிழ்நாடு அரசு அமைப்பு எது?',
    optionsEn: [
      'A) Directorate of Medical Education (DME)',
      'B) Tamil Nadu Medical Services Corporation (TNMSC)',
      'C) Tamil Nadu State Health Transport Department',
      'D) Tamil Nadu Pharmacy Council',
    ],
    optionsTa: [
      'A) மருத்துவக் கல்வி இயக்ககம் (DME)',
      'B) தமிழ்நாடு மருத்துவப் பணிகள் கழகம் (TNMSC)',
      'C) தமிழ்நாடு அரசு சுகாதாரப் போக்குவரத்துத் துறை',
      'D) தமிழ்நாடு மருந்தியல் கவுன்சில்',
    ],
    correctIndex: 1,
    explanationEn: 'TNMSC was established in 1994. Its innovative barcode tracking, independent quality lab testing, and decentralized passbook indenting model has been praised by WHO and replicated across India.',
    explanationTa: '1994-ல் தொடங்கப்பட்ட TNMSC-ன் பார்கோடு முறை, தரச் சான்றிதழ் பெற்ற பிறகு விநியோகம் மற்றும் பாஸ்புக் முறை உலக சுகாதார நிறுவனத்தால் (WHO) பாராட்டப்பட்டு பிற மாநிலங்களால் பின்பற்றப்படுகிறது.',
    examTag: 'Group 1',
  },
  {
    id: 'Q2',
    questionEn: 'Under the Innuyir Kaappom – Nammai Kaakkum 48 scheme, what is the maximum coverage amount provided for road accident emergency treatment during the first 48 hours?',
    questionTa: 'இன்னுயிர் காப்போம் – நம்மை காக்கும் 48 திட்டத்தின் கீழ், விபத்து நடந்த முதல் 48 மணி நேரத்திற்குள் வழங்கப்படும் அதிகபட்ச கட்டணமில்லா அவசர சிகிச்சை தொகை எவ்வளவு?',
    optionsEn: [
      'A) ₹50,000',
      'B) ₹1,00,000',
      'C) ₹2,50,000',
      'D) ₹5,00,000',
    ],
    optionsTa: [
      'A) ₹50,000',
      'B) ₹1,00,000',
      'C) ₹2,50,000',
      'D) ₹5,00,000',
    ],
    correctIndex: 1,
    explanationEn: 'The scheme covers 81 life-saving medical procedures up to ₹1,00,000 per accident victim during the critical first 48 hours across both government and empanelled private hospitals.',
    explanationTa: 'விபத்தில் காயமடைந்த நபருக்கு முதல் 48 மணி நேரத்திற்குள் 81 வகையான அவசர உயிர் காக்கும் சிகிச்சைகளுக்கு ₹1,00,000 வரை அரசு மற்றும் தனியார் மருத்துவமனைகளில் இலவசமாக வழங்கப்படுகிறது.',
    examTag: 'Group 2',
  },
  {
    id: 'Q3',
    questionEn: 'According to latest official vital statistics (SRS), what is Tamil Nadu’s Infant Mortality Rate (IMR) compared to the National Average?',
    questionTa: 'சமீபத்திய மாதிரி பதிவு கணக்கெடுப்பு (SRS) அறிக்கையின்படி, தமிழ்நாட்டின் குழந்தை இறப்பு விகிதம் (IMR) தேசிய சராசரியோடு ஒப்பிடும்போது என்னவாக உள்ளது?',
    optionsEn: [
      'A) TN: 28 | All India: 28',
      'B) TN: 13 | All India: 28',
      'C) TN: 22 | All India: 35',
      'D) TN: 8 | All India: 15',
    ],
    optionsTa: [
      'A) தமிழ்நாடு: 28 | அகில இந்திய: 28',
      'B) தமிழ்நாடு: 13 | அகில இந்திய: 28',
      'C) தமிழ்நாடு: 22 | அகில இந்திய: 35',
      'D) தமிழ்நாடு: 8 | அகில இந்திய: 15',
    ],
    correctIndex: 1,
    explanationEn: 'Tamil Nadu has brought down its IMR to 13 per 1,000 live births, which is less than half of the national average of 28, inching close to the UN SDG 2030 target of 12.',
    explanationTa: 'தமிழ்நாடு தனது குழந்தை இறப்பு விகிதத்தை 1,000 குழந்தைகளுக்கு 13 என்ற அளவில் குறைத்துள்ளது. இது தேசிய சராசரியான 28-ல் பாதியாகும்.',
    examTag: 'Group 1',
  },
  {
    id: 'Q4',
    questionEn: 'What is the primary role of the TRANSTAN (Transplant Authority of Tamil Nadu)?',
    questionTa: 'டிரான்ஸ்டான் (TRANSTAN - Transplant Authority of Tamil Nadu) அமைப்பின் முதன்மைப் பணி என்ன?',
    optionsEn: [
      'A) Manufacture of generic insulin',
      'B) Transparent allocation and regulation of cadaver and live organ transplantation',
      'C) Licensing of private blood banks',
      'D) Monitoring communicable disease outbreaks',
    ],
    optionsTa: [
      'A) பொதுவான இன்சுலின் மருந்து தயாரித்தல்',
      'B) மூளைச்சாவு அடைந்தோர் மற்றும் நேரடி உடல் உறுப்பு மாற்று அறுவைசிகிச்சைகளை வெளிப்படையாக ஒழுங்குபடுத்துதல்',
      'C) தனியார் ரத்த வங்கிகளுக்கு உரிமம் வழங்குதல்',
      'D) தொற்றுநோய் பரவலைக் கண்காணித்தல்',
    ],
    correctIndex: 1,
    explanationEn: 'TRANSTAN was created by the Government of Tamil Nadu to regulate organ sharing with a state-wide registry, making Tamil Nadu India’s leader in deceased organ donations for over 7 consecutive years.',
    explanationTa: 'தமிழ்நாடு அரசு உருவாக்கிய TRANSTAN அமைப்பு, உறுப்பு மாற்று அறுவை சிகிச்சைகளை வெளிப்படையான மாநிலப் பதிவேடு மூலம் ஒழுங்குபடுத்தி, இந்தியாவில் தொடர்ந்து முதலிடம் வகிக்கச் செய்கிறது.',
    examTag: 'Group 2',
  },
];
