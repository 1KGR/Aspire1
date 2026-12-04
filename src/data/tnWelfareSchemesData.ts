/**
 * Tamil Nadu Flagship Welfare Schemes & Social Justice Missions Data
 * Unit 9 (Development Administration in TN) & Unit 2 (Current Events & Governance)
 *
 * Covers:
 * - Flagship Higher Education, Basic Income & Nutrition Schemes (Pudhumai Penn, Tamil Pudhalvan,
 *   Kalaignar Magalir Urimai Thogai, CM Breakfast Scheme, Makkalai Thedi Maruthuvam, Innuyir Kaappom)
 * - Nodal departments, Launch dates, Locations, Budgetary Allocations, Eligibility, & TNPSC Traps
 */

export interface TnWelfareScheme {
  id: string;
  nameEn: string;
  nameTa: string;
  taglineEn: string;
  taglineTa: string;
  category: 'women' | 'education' | 'health' | 'agriculture' | 'social_security';
  launchDate: string;
  launchLocationEn: string;
  launchLocationTa: string;
  nodalDepartmentEn: string;
  nodalDepartmentTa: string;
  financialBenefitEn: string;
  financialBenefitTa: string;
  targetBeneficiariesEn: string;
  targetBeneficiariesTa: string;
  keyFeatures: {
    en: string;
    ta: string;
  }[];
  tnpscTrap: {
    trapEn: string;
    trapTa: string;
    explanationEn: string;
    explanationTa: string;
  };
  pyqReference: string;
}

export interface SchemeSectorStats {
  sectorEn: string;
  sectorTa: string;
  metricEn: string;
  metricTa: string;
  value: string;
  icon: string;
  color: string;
}

export const TN_WELFARE_SECTOR_STATS: SchemeSectorStats[] = [
  {
    sectorEn: 'Universal Basic Income for Women',
    sectorTa: 'மகளிர் உரிமைத் தொகை',
    metricEn: 'Active Beneficiary Families',
    metricTa: 'பயனடையும் குடும்பத் தலைவிகள்',
    value: '1.15+ Crore',
    icon: '👩‍👧',
    color: '#EC4899',
  },
  {
    sectorEn: 'Nutritious Breakfast in Primary Schools',
    sectorTa: 'முதலமைச்சர் காலை உணவுத் திட்டம்',
    metricEn: 'Government Primary Students Served',
    metricTa: 'பயனடையும் தொடக்கப்பள்ளி மாணவர்கள்',
    value: '17.0+ Lakh',
    icon: '🍲',
    color: '#F59E0B',
  },
  {
    sectorEn: 'Higher Education Direct Benefit Transfer',
    sectorTa: 'புதுமைப் பெண் & தமிழ்ப் புதல்வன்',
    metricEn: 'Government School Students in College',
    metricTa: 'உயர் கல்வி பயிலும் அரசுப் பள்ளி மாணவர்கள்',
    value: '6.5+ Lakh',
    icon: '🎓',
    color: '#3B82F6',
  },
  {
    sectorEn: 'Doorstep Healthcare Delivery',
    sectorTa: 'மக்களைத் தேடி மருத்துவம்',
    metricEn: 'NCD Patients Treated at Home',
    metricTa: 'வீடு தேடி சிகிச்சைப் பெற்றோர்',
    value: '1.0+ Crore',
    icon: '🩺',
    color: '#10B981',
  },
];

export const TN_WELFARE_SCHEMES_DATA: TnWelfareScheme[] = [
  {
    id: 'pudhumai-penn',
    nameEn: 'Pudhumai Penn Scheme (Moovalur Ramamirtham Ammaiyar Higher Education Assurance Scheme)',
    nameTa: 'புதுமைப் பெண் திட்டம் (மூவலூர் இராமாமிர்தம் அம்மையார் உயர்கல்வி உறுதித் திட்டம்)',
    taglineEn: '₹1,000/month financial assistance to girl students from govt schools pursuing higher education',
    taglineTa: 'அரசுப் பள்ளிகளில் 6 முதல் 12-ஆம் வகுப்பு வரை பயின்று கல்லூரி செல்லும் மாணவிகளுக்கு மாதம் ₹1,000',
    category: 'education',
    launchDate: '5th September 2022 (Phase 1) & 8th February 2023 (Phase 2)',
    launchLocationEn: 'Bharathi Women’s College, Chennai (in presence of Delhi CM Arvind Kejriwal)',
    launchLocationTa: 'பாரதி மகளிர் கல்லூரி, சென்னை (தில்லி முதல்வர் முன்னிலையில்)',
    nodalDepartmentEn: 'Social Welfare and Women Empowerment Department',
    nodalDepartmentTa: 'சமூக நலம் மற்றும் மகளிர் உரிமைத் துறை',
    financialBenefitEn: '₹1,000 directly transferred to bank account per month until degree/diploma completion',
    financialBenefitTa: 'மாதம் ₹1,000 வங்கி கணக்கில் நேரடியாக இளங்கலை/பட்டயப் படிப்பு முடியும் வரை',
    targetBeneficiariesEn: 'Girl students who studied Classes 6 to 12 in Tamil Nadu Government schools',
    targetBeneficiariesTa: 'தமிழக அரசுப் பள்ளிகளில் 6 முதல் 12-ஆம் வகுப்பு வரை பயின்ற மாணவிகள்',
    keyFeatures: [
      {
        en: 'Replaced the legacy Moovalur Ramamirtham Ammaiyar Marriage Assistance Scheme with Higher Education DBT.',
        ta: 'பழைய மூவலூர் இராமாமிர்தம் திருமண உதவித் திட்டத்தை மாற்றி உயர்கல்வி நேரடி பணப்பரிமாற்றத் திட்டமாக மறுசீரமைக்கப்பட்டது.',
      },
      {
        en: 'Eligible for all undergraduate degrees (BA, BSc, BCom, BE/BTech, MBBS), diplomas, and ITI courses.',
        ta: 'அனைத்து இளநிலைப் பட்டப் படிப்புகள் (கலை, அறிவியல், பொறியியல், மருத்துவம்), பட்டயம் மற்றும் ITI படிப்புகளுக்கு பொருந்தும்.',
      },
      {
        en: 'Resulted in an unprecedented 27% increase in girl students enrolment across government and aided colleges within 2 years.',
        ta: 'இத்திட்டத்தால் அரசு கல்லூரிகளில் மாணவிகள் சேர்க்கை 2 ஆண்டுகளில் 27% வரை கணிசமாக உயர்ந்துள்ளது.',
      },
      {
        en: 'Students can avail this along with other government scholarships without restriction.',
        ta: 'மாணவிகள் மற்ற அரசு கல்வி உதவித்தொகைகளுடன் சேர்த்தும் இத்தொகையினை எவ்வித தடையுமின்றி பெறலாம்.',
      },
    ],
    tnpscTrap: {
      trapEn: 'Do students from government-aided schools qualify for Pudhumai Penn in its original form?',
      trapTa: 'புதுமைப் பெண் திட்டத்தில் அரசு உதவி பெறும் பள்ளி (Govt Aided) மாணவிகள் துவக்க விதிகளில் அனுமதிக்கப்பட்டனரா?',
      explanationEn: 'TRAP: Originally, only students who studied 6th to 12th in pure Government schools were eligible. Later expanded in 2024 to Tamil medium students in Government Aided schools.',
      explanationTa: 'பொறி: துவக்கத்தில் 6 முதல் 12 வரை முழுமையாக "அரசுப் பள்ளிகளில்" பயின்ற மாணவிகளுக்கு மட்டுமே வழங்கப்பட்டது. பின்னர் 2024-ல் அரசு உதவி பெறும் பள்ளிகளில் தமிழ் வழியில் பயின்றோருக்கும் விரிவுபடுத்தப்பட்டது.',
    },
    pyqReference: 'TNPSC Group 1 Prelims 2024 / Group 2 Prelims 2022',
  },
  {
    id: 'tamil-pudhalvan',
    nameEn: 'Tamil Pudhalvan Scheme (தமிழ்ப் புதல்வன் திட்டம்)',
    nameTa: 'தமிழ்ப் புதல்வன் திட்டம் (அரசுப் பள்ளி மாணவர் உயர்கல்வி உதவி)',
    taglineEn: '₹1,000/month financial aid to male students from government schools entering higher education',
    taglineTa: 'அரசுப் பள்ளிகளில் பயின்று உயர்கல்வி சேரும் மாணவர்களுக்கு மாதம் ₹1,000 உதவித்தொகை',
    category: 'education',
    launchDate: '9th August 2024',
    launchLocationEn: 'Government Arts College, Coimbatore',
    launchLocationTa: 'அரசு கலைக் கல்லூரி, கோயம்புத்தூர்',
    nodalDepartmentEn: 'Higher Education Department / Social Welfare Department',
    nodalDepartmentTa: 'உயர்கல்வித் துறை / சமூக நலத்துறை',
    financialBenefitEn: '₹1,000 per month DBT into student bank accounts for textbooks, stationery, and boarding',
    financialBenefitTa: 'பாடப்புத்தகங்கள், உபகரணங்கள் மற்றும் விடுதிக் கட்டணத்திற்காக மாதம் ₹1,000 நேரடி பணப்பரிமாற்றம்',
    targetBeneficiariesEn: 'Male students who studied Classes 6 to 12 in Tamil Nadu Government schools',
    targetBeneficiariesTa: 'அரசுப் பள்ளிகளில் 6 முதல் 12-ஆம் வகுப்பு வரை படித்த மாணவர்கள்',
    keyFeatures: [
      {
        en: 'Launched under the 2024–25 State Budget to achieve gender parity in higher education assurance.',
        ta: 'உயர்கல்வியில் பாலின சமநிலையை உறுதிசெய்ய 2024–25 மாநில பட்ஜெட்டில் அறிவிக்கப்பட்டு தொடங்கப்பட்டது.',
      },
      {
        en: 'Allocated ₹360 Crore in its first fiscal year, targeting over 3.28 lakh college-going boys.',
        ta: 'முதல் நிதியாண்டில் ₹360 கோடி ஒதுக்கப்பட்டு, 3.28 லட்சத்திற்கும் மேற்பட்ட கல்லூரி மாணவர்கள் பயனடைகின்றனர்.',
      },
      {
        en: 'Directly curtails college dropout rates among rural youth forced into early unskilled factory labor.',
        ta: 'கிராமப்புற இளைஞர்கள் குடும்ப வறுமையால் கூலி வேலைக்குச் செல்வதைத் தடுத்து கல்லூரி படிப்பை முடிக்க உதவுகிறது.',
      },
    ],
    tnpscTrap: {
      trapEn: 'What is the schooling criterion for Tamil Pudhalvan?',
      trapTa: 'தமிழ்ப் புதல்வன் திட்டத்திற்கான பள்ளிக் கல்வி தகுதி வரம்பு யாது?',
      explanationEn: 'TRAP: The student MUST have completed Classes 6 to 12 continuously in Tamil Nadu Government schools. Studying only 11th and 12th in a govt school does NOT qualify.',
      explanationTa: 'பொறி: 6 முதல் 12-ஆம் வகுப்பு வரை தொடர்ந்து அரசுப் பள்ளியில் படித்திருக்க வேண்டும். 11 மற்றும் 12-ஆம் வகுப்பை மட்டும் அரசுப் பள்ளியில் படித்தால் இத்திட்டம் பொருந்தாது.',
    },
    pyqReference: 'TNPSC Group 1 Mains 2024 Governance & Social Welfare Paper',
  },
  {
    id: 'kalaignar-magalir-urimai-thogai',
    nameEn: 'Kalaignar Magalir Urimai Thogai Thittam (Universal Basic Income for Women Heads)',
    nameTa: 'கலைஞர் மகளிர் உரிமைத் திட்டத் தொகை (குடும்பத் தலைவிகளுக்கு மாதம் ₹1,000)',
    taglineEn: '₹1,000/month rights-based basic entitlement to recognized female heads of households',
    taglineTa: 'தகுதிவாய்ந்த பெண் குடும்பத் தலைவிகளுக்கு மாதந்தோறும் ₹1,000 உரிமைத் தொகை வழங்கும் வரலாற்றுத் திட்டம்',
    category: 'women',
    launchDate: '15th September 2023 (115th Birth Anniversary of Arignar Anna)',
    launchLocationEn: 'Kanchipuram (Birthplace of Arignar Anna)',
    launchLocationTa: 'காஞ்சிபுரம் (பேரறிஞர் அண்ணாவின் பிறந்த மண்)',
    nodalDepartmentEn: 'Special Programme Implementation Department & Revenue Department',
    nodalDepartmentTa: 'சிறப்புத் திட்ட செயலாக்கத் துறை & வருவாய்த்துறை',
    financialBenefitEn: '₹1,000 directly deposited to bank accounts on 15th of every month',
    financialBenefitTa: 'ஒவ்வொரு மாதமும் 15-ஆம் தேதி வங்கி கணக்கில் நேரடியாக ₹1,000 வரவு வைக்கப்படுகிறது',
    targetBeneficiariesEn: '1.15+ Crore eligible women heads of families with annual family income below ₹2.5 Lakh',
    targetBeneficiariesTa: 'ஆண்டு குடும்ப வருமானம் ₹2.5 லட்சத்திற்கு குறைவான 1.15+ கோடி தகுதியுள்ள மகளிர் தலைவிகள்',
    keyFeatures: [
      {
        en: 'Framed not as an act of charity (இலவசம்/அறம்) but as a statutory recognition of women\'s unpaid care work (உரிமை).',
        ta: 'மகளிரின் ஊதியமில்லா வீட்டு உழைப்பை அங்கீகரிக்கும் "உரிமைத் தொகையாக" சட்டப்பூர்வமாக நிலைநிறுத்தப்பட்டது.',
      },
      {
        en: 'Annual family income ceiling: ₹2.5 Lakh; Annual household electricity consumption: below 3,600 units (300 units/month).',
        ta: 'தகுதி வரம்பு: குடும்ப ஆண்டு வருமானம் ₹2.5 லட்சத்திற்குள்; ஆண்டு மின் நுகர்வு 3,600 யூனிட்டிற்குள் (மாதம் 300 யூனிட்).',
      },
      {
        en: 'Land ceiling: Family should not hold more than 5 acres of wetland (நன்செய்) or 10 acres of dryland (புன்செய்).',
        ta: 'நில வரம்பு: குடும்பத்திற்கு 5 ஏக்கருக்கு மேல் நன்செய் நிலமோ அல்லது 10 ஏக்கருக்கு மேல் புன்செய் நிலமோ இருக்கக் கூடாது.',
      },
      {
        en: 'Special inclusion: Unmarried women heads above 21 years and transgender heads of households are explicitly eligible.',
        ta: 'சிறப்பு தகுதி: 21 வயது பூர்த்தியடைந்த திருமணமாகாத பெண் குடும்பத் தலைவிகள் மற்றும் திருநங்கைகளும் அனுமதிக்கப்படுகின்றனர்.',
      },
    ],
    tnpscTrap: {
      trapEn: 'Can government pensioners or families owning 4-wheelers claim Magalir Urimai Thogai?',
      trapTa: 'அரசு ஓய்வூதியம் பெறுவோர் அல்லது நான்கு சக்கர வாகனம் உள்ள குடும்பங்கள் உரிமைத் தொகை பெற முடியுமா?',
      explanationEn: 'TRAP: Families owning cars/SUVs (excluding commercial tractors) or having family members paying Income Tax / earning govt pension are EXCLUDED.',
      explanationTa: 'பொறி: உழவுக்கான டிராக்டர் தவிர்த்து, சொந்தமாக கார்/நான்கு சக்கர வாகனம் வைத்துள்ளோர் அல்லது வருமான வரி செலுத்துவோர் இத்திட்டத்தில் இருந்து விலக்கப்பட்டுள்ளனர்.',
    },
    pyqReference: 'TNPSC Group 4 2024 / Group 2 2024 Prelims',
  },
  {
    id: 'cm-breakfast-scheme',
    nameEn: 'Chief Minister\'s Nutritious Breakfast Scheme (முதலமைச்சர் காலை உணவுத் திட்டம்)',
    nameTa: 'முதலமைச்சரின் காலை உணவுத் திட்டம் (அரசு தொடக்கப்பள்ளிகள்)',
    taglineEn: 'Nutritious cooked morning breakfast for primary school children (Classes 1 to 5)',
    taglineTa: 'அரசு தொடக்கப் பள்ளி 1 முதல் 5-ஆம் வகுப்பு வரை பயிலும் குழந்தைகளுக்கு சத்தான காலை உணவு',
    category: 'education',
    launchDate: '15th September 2022 (Phase 1) & 25th August 2023 (Statewide Expansion)',
    launchLocationEn: 'Adimoolam Corporation Primary School, Nelpettai, Madurai (Phase 1); Thirukkuvalai, Nagapattinam (Statewide Expansion)',
    launchLocationTa: 'ஆதிமூலம் மாநகராட்சி தொடக்கப்பள்ளி, நெல்பேட்டை, மதுரை (கட்டம் 1); திருக்குவளை, நாகப்பட்டினம் (மாநில விரிவாக்கம்)',
    nodalDepartmentEn: 'Social Welfare and Nutritious Meal Programme Department',
    nodalDepartmentTa: 'சமூக நலம் மற்றும் சத்துணவுத் திட்டத் துறை',
    financialBenefitEn: 'Free hot cooked nutritious breakfast on all school working days (Pongal, Rava Kichadi, Semiya Upma, Sambar)',
    financialBenefitTa: 'அனைத்து பள்ளி வேலை நாட்களிலும் இலவச சூடான சத்தான காலை உணவு (பொங்கல், ரவா கிச்சடி, சாம்பார்)',
    targetBeneficiariesEn: '17+ Lakh children studying in 31,000+ Government primary schools across Tamil Nadu',
    targetBeneficiariesTa: 'தமிழகத்தில் உள்ள 31,000+ அரசு தொடக்கப் பள்ளிகளில் படிக்கும் 17+ லட்சம் மாணவ மாணவியர்',
    keyFeatures: [
      {
        en: 'First state in India to implement a comprehensive statewide hot cooked breakfast program in all government primary schools.',
        ta: 'அனைத்து அரசு தொடக்கப் பள்ளிகளிலும் காலை உணவுத் திட்டத்தை முழுமையாக நடைமுறைப்படுத்திய இந்தியாவின் முதல் மாநிலம் தமிழ்நாடு.',
      },
      {
        en: 'Historical continuity: Kamarajar introduced Mid-Day Meals in 1956; MGR expanded it to Nutritious Meals in 1982; Kalaignar added eggs in 1989.',
        ta: 'வரலாற்றுத் தொடர்ச்சி: 1956-ல் காமராஜர் மதிய உணவு; 1982-ல் எம்.ஜி.ஆர் சத்துணவுத் திட்டம்; 1989-ல் கருணாநிதி முட்டை வழங்கும் திட்டம்.',
      },
      {
        en: 'State Planning Commission study proved a 20%+ reduction in classroom hunger, elimination of morning lethargy, and increased school attendance.',
        ta: 'மாநில திட்டக்குழு ஆய்வில் பள்ளி வருகைப் பதிவு 20% அதிகரித்துள்ளதும், குழந்தைகளின் ஊட்டச்சத்து குறைபாடு நீங்கியதும் நிரூபிக்கப்பட்டுள்ளது.',
      },
      {
        en: 'Prepared exclusively by local Women Self Help Groups (SHGs / மகளிர் சுயஉதவிக் குழுக்கள்), ensuring micro-employment.',
        ta: 'உணவு சமைக்கும் பணி முழுமையாக உள்ளூர் மகளிர் சுயஉதவிக் குழுக்களிடம் ஒப்படைக்கப்பட்டு கிராமப்புற வேலைவாய்ப்பு உறுதி செய்யப்பட்டுள்ளது.',
      },
    ],
    tnpscTrap: {
      trapEn: 'What classes are covered under the Chief Minister Breakfast Scheme?',
      trapTa: 'முதலமைச்சரின் காலை உணவுத் திட்டத்தின் கீழ் பயன் பெறும் வகுப்புகள் எவை?',
      explanationEn: 'TRAP: The scheme covers ONLY Classes 1 to 5 (Primary level). It does NOT currently cover Middle or High schools (Classes 6–10).',
      explanationTa: 'பொறி: இத்திட்டம் 1 முதல் 5-ஆம் வகுப்பு வரை படிக்கும் "தொடக்கப்பள்ளி" குழந்தைகளுக்கு மட்டுமே பொருந்தும். 6 முதல் 10 வரை உள்ள நடுநிலைப் பள்ளிகளுக்கு அல்ல.',
    },
    pyqReference: 'TNPSC Group 1 Prelims 2024 / Unit 9 Specific Question',
  },
  {
    id: 'makkalai-thedi-maruthuvam',
    nameEn: 'Makkalai Thedi Maruthuvam (Healthcare at Doorsteps Scheme)',
    nameTa: 'மக்களைத் தேடி மருத்துவம் (வீடு தேடி வரும் மருத்துவ சேவை)',
    taglineEn: 'Doorstep screening and delivery of medicines for non-communicable diseases (NCDs)',
    taglineTa: 'நீரிழிவு, உயர் ரத்த அழுத்தம் உள்ளிட்ட தொற்றா நோய்களுக்கு வீடு தேடி மருந்து மற்றும் மருத்துவ சேவை',
    category: 'health',
    launchDate: '5th August 2021',
    launchLocationEn: 'Samanapalli Village, Shoolagiri Block, Krishnagiri District',
    launchLocationTa: 'சமணப்பள்ளி கிராமம், சூளகிரி வட்டம், கிருஷ்ணகிரி மாவட்டம்',
    nodalDepartmentEn: 'Health and Family Welfare Department',
    nodalDepartmentTa: 'மக்கள் நல்வாழ்வு மற்றும் குடும்ப நலத்துறை',
    financialBenefitEn: 'Free doorstep diagnosis, medicine kits (hypertension, diabetes), palliative care, and peritoneal dialysis bags',
    financialBenefitTa: 'இலவச வீடு தேடி பரிசோதனை, உயர் ரத்த அழுத்த/நீரிழிவு மருந்துப் பெட்டகம், இயன்முறை சிகிச்சை மற்றும் டயாலிசிஸ் பைகள்',
    targetBeneficiariesEn: 'People aged 45 and above, senior citizens, bedridden palliative patients across Tamil Nadu',
    targetBeneficiariesTa: '45 வயதுக்கு மேற்பட்டோர், முதியவர்கள், முடங்கிப் படுத்துள்ள நோயாளிகள்',
    keyFeatures: [
      {
        en: 'Recognized globally: Won the prestigious United Nations Interagency Task Force (UNIATF) Award 2022 for NCD prevention.',
        ta: 'சர்வதேச அங்கீகாரம்: தொற்றா நோய் தடுப்பிற்காக 2022-ஆம் ஆண்டிற்கான ஐக்கிய நாடுகள் சபையின் UNIATF விருதை வென்றது.',
      },
      {
        en: 'Crossed the milestone of treating 1.0 Crore individual beneficiaries in under two years.',
        ta: 'தொடங்கப்பட்ட இரண்டே ஆண்டுகளில் 1.0 கோடி தனிநபர் பயனாளிகளைக் கடந்து புதிய உலகளாவிய சாதனை படைத்தது.',
      },
      {
        en: 'Field force consists of Women Health Volunteers (WHVs), Village Health Nurses (VHNs), and Physiotherapists.',
        ta: 'பெண் சுகாதார தன்னார்வலர்கள் (WHVs), கிராம சுகாதார செவிலியர்கள் மற்றும் இயன்முறை மருத்துவர்கள் களப்பணியாற்றுகின்றனர்.',
      },
    ],
    tnpscTrap: {
      trapEn: 'Where was Makkalai Thedi Maruthuvam originally launched?',
      trapTa: 'மக்களைத் தேடி மருத்துவம் திட்டம் முதன்முதலில் எந்த கிராமத்தில் தொடங்கி வைக்கப்பட்டது?',
      explanationEn: 'TRAP: It was launched in Samanapalli village (Krishnagiri district), NOT in Chennai or Madurai.',
      explanationTa: 'பொறி: இத்திட்டம் கிருஷ்ணகிரி மாவட்டம் சூளகிரி ஒன்றியத்தில் உள்ள "சமணப்பள்ளி" கிராமத்தில் தொடங்கப்பட்டது; சென்னை அல்லது மதுரையில் அல்ல.',
    },
    pyqReference: 'TNPSC Group 2 2022 / Group 1 2022 Prelims',
  },
  {
    id: 'innuyir-kaappom-48',
    nameEn: 'Innuyir Kaappom - Nammai Kaakkum 48 (Road Accident Emergency Life Support)',
    nameTa: 'இன்னுயிர் காப்போம் - நம்மைக் காக்கும் 48 (சாலை விபத்து அவசர சிகிச்சை)',
    taglineEn: 'Free emergency medical treatment up to ₹1 Lakh for first 48 hours to road accident victims',
    taglineTa: 'சாலை விபத்தில் சிக்குவோருக்கு முதல் 48 மணி நேரத்திற்கு ₹1 லட்சம் வரை 81 மருத்துவ அவசர சிகிச்சைகள் இலவசம்',
    category: 'health',
    launchDate: '18th December 2021',
    launchLocationEn: 'Melmaruvathur, Chengalpattu District',
    launchLocationTa: 'மேல்மருவத்தூர், செங்கல்பட்டு மாவட்டம்',
    nodalDepartmentEn: 'Health and Family Welfare Department',
    nodalDepartmentTa: 'மக்கள் நல்வாழ்வு மற்றும் குடும்ப நலத்துறை',
    financialBenefitEn: 'Up to ₹1,00,000 cashless emergency trauma stabilization and 81 recognized surgical/ICU procedures',
    financialBenefitTa: 'முதல் 48 மணி நேரத்திற்கு ₹1,00,000 வரை பணமில்லா அவசர சிகிச்சை மற்றும் 81 வகையான அறுவை/தீவிர சிகிச்சைகள்',
    targetBeneficiariesEn: 'Anyone meeting with a road accident in Tamil Nadu, regardless of domicile, state, or nationality',
    targetBeneficiariesTa: 'தமிழக எல்லைக்குள் விபத்தில் சிக்கும் அனைவரும்; இருப்பிடம், மாநிலம், குடியுரிமை பாகுபாடின்றி',
    keyFeatures: [
      {
        en: 'Golden Hour intervention: Maximizes survival chances by eliminating hospital admission payment friction.',
        ta: 'பொன்னான நேரம் (Golden Hour): மருத்துவமனைக் கட்டணம் செலுத்தும் தயக்கத்தை நீக்கி உடனடி உயிர்காக்கும் சிகிச்சை அளிக்கிறது.',
      },
      {
        en: 'Empaneled over 680+ hospitals across Tamil Nadu, including top-tier private hospitals and government medical colleges.',
        ta: 'அரசு மருத்துவக் கல்லூரி மருத்துவமனைகள் மற்றும் 680-க்கும் மேற்பட்ட தனியார் மருத்துவமனைகள் இதில் இணைக்கப்பட்டுள்ளன.',
      },
      {
        en: 'Universal applicability: Applies equally to visitors from other Indian states and foreign tourists injured in TN roads.',
        ta: 'பிற மாநிலத்தவர் அல்லது வெளிநாட்டுச் சுற்றுலாப் பயணிகள் தமிழகத்தில் விபத்தில் சிக்கினாலும் இச்சலுகை முழுமையாகப் பொருந்தும்.',
      },
    ],
    tnpscTrap: {
      trapEn: 'Is a Chief Minister Comprehensive Health Insurance Card mandatory for Innuyir Kaappom 48?',
      trapTa: 'நம்மைக் காக்கும் 48 திட்டத்தில் சிகிச்சை பெற முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டு அட்டை அவசியமா?',
      explanationEn: 'TRAP: NO insurance card or identity card is required during the first 48 hours. Treatment is completely unconditional.',
      explanationTa: 'பொறி: முதல் 48 மணி நேர சிகிச்சைக்கு காப்பீட்டு அட்டையோ அல்லது எந்தவொரு அடையாள அட்டையோ கட்டாயமில்லை; முற்றிலும் நிபந்தனையற்றது.',
    },
    pyqReference: 'TNPSC Group 1 2024 Prelims',
  },
  {
    id: 'naan-mudhalvan',
    nameEn: 'Naan Mudhalvan Scheme (State Skilling, Upskilling & Competitive Career Mission)',
    nameTa: 'நான் முதல்வன் திட்டம் (மாநில திறன் மேம்பாடு & போட்டித் தேர்வு ஆதரவு)',
    taglineEn: 'Equipping 10 lakh college students annually with industry skills, AI/tech fluency & civil services stipends',
    taglineTa: 'ஆண்டுதோறும் 10 லட்சம் மாணவர்களுக்கு நவீன தொழிற்துறை தொழில்நுட்ப பயிற்சி மற்றும் TNPSC/UPSC ஊக்கத்தொகை',
    category: 'education',
    launchDate: '1st March 2022',
    launchLocationEn: 'Kalaivanar Arangam, Chennai',
    launchLocationTa: 'கலைவாணர் அரங்கம், சென்னை',
    nodalDepartmentEn: 'Tamil Nadu Skill Development Corporation (TNSDC) & Special Programme Implementation',
    nodalDepartmentTa: 'தமிழ்நாடு திறன் மேம்பாட்டுக் கழகம் (TNSDC)',
    financialBenefitEn: 'Curriculum-integrated courses + ₹7,500/month scholarship for 1,000 civil services aspirants clearing prelims screening',
    financialBenefitTa: 'இலவச திறன் பயிற்சி + UPSC/TNPSC முதல்நிலைத் தேர்வில் தேர்ச்சி பெறுவோருக்கு மாதம் ₹7,500 ஊக்கத்தொகை',
    targetBeneficiariesEn: 'Engineering, Arts & Science college students and youth preparing for competitive civil examinations',
    targetBeneficiariesTa: 'கல்லூரி மாணவர்கள் மற்றும் போட்டித் தேர்வுகளுக்கு தயாராகும் இளைஞர்கள்',
    keyFeatures: [
      {
        en: 'Integrated advanced curricula (AI, Data Science, Green Energy, Full-Stack Dev) directly into university semester timetables.',
        ta: 'செயற்கை நுண்ணறிவு, தரவு அறிவியல், பசுமை ஆற்றல் உள்ளிட்ட நவீன பாடங்களை பல்கலைக்கழக பாடத்திட்டத்திலேயே இணைத்துள்ளது.',
      },
      {
        en: 'All India Civil Services Coaching stipend: ₹7,500/month for 10 months to 1,000 students selected via state screening test.',
        ta: 'அகில இந்திய குடிமைப்பணி தேர்வு: மாநில அளவிலான நுழைவுத் தேர்வு மூலம் தேர்வு செய்யப்படும் 1,000 பேருக்கு மாதம் ₹7,500 ஊக்கத்தொகை (10 மாதங்கள்).',
      },
      {
        en: 'Maintains dedicated portals for engineering, arts, and competitive exams with leading industry MNC mentors.',
        ta: 'முன்னணி பன்னாட்டு நிறுவன வல்லுநர்களைக் கொண்டு கல்லூரிகளில் தொழிற்துறை சார்ந்த சான்றிதழ் பயிற்சிகள் அளிக்கப்படுகின்றன.',
      },
    ],
    tnpscTrap: {
      trapEn: 'Which statutory corporation executes the Naan Mudhalvan scheme?',
      trapTa: 'நான் முதல்வன் திட்டத்தை செயல்படுத்தும் அதிகாரப்பூர்வ அரசு நிறுவனம் எது?',
      explanationEn: 'TRAP: It is executed primarily by TNSDC (Tamil Nadu Skill Development Corporation), not by the School Education Department.',
      explanationTa: 'பொறி: இத்திட்டத்தை நிர்வகிப்பது தமிழ்நாடு திறன் மேம்பாட்டுக் கழகம் (TNSDC); பள்ளிக் கல்வித்துறை அல்ல.',
    },
    pyqReference: 'TNPSC Group 2 2022 Mains / Group 1 2024 Prelims',
  },
  {
    id: 'illam-thedi-kalvi',
    nameEn: 'Illam Thedi Kalvi (Education at Doorsteps Scheme)',
    nameTa: 'இல்லம் தேடிக் கல்வித் திட்டம் (கோவிட் கற்றல் இடைவெளி நீக்கம்)',
    taglineEn: 'Volunteer-driven evening supplementary education to address pandemic learning loss',
    taglineTa: 'கொரோனா பெருந்தொற்றால் ஏற்பட்ட கற்றல் இழப்பை ஈடுசெய்ய தன்னார்வலர்கள் மூலம் மாலை நேர கற்றல் மையம்',
    category: 'education',
    launchDate: '27th October 2021',
    launchLocationEn: 'Mudhiyarchempattu Village, Villupuram District',
    launchLocationTa: 'முதலியார்குப்பம் / முதலியார்செம்பட்டு கிராமம், விழுப்புரம் மாவட்டம்',
    nodalDepartmentEn: 'Department of School Education',
    nodalDepartmentTa: 'பள்ளிக் கல்வித்துறை',
    financialBenefitEn: 'Free evening tutoring for 1 to 1.5 hours daily with free learning material and activity kits',
    financialBenefitTa: 'தினமும் மாலை 1 முதல் 1.5 மணி நேரம் இலவச விளையாட்டு வழிக் கல்வி மற்றும் கற்றல் கையேடுகள்',
    targetBeneficiariesEn: '33+ Lakh students studying in Classes 1 to 8 across Tamil Nadu government schools',
    targetBeneficiariesTa: 'அரசுப் பள்ளிகளில் 1 முதல் 8-ஆம் வகுப்பு வரை பயிலும் 33+ லட்சம் குழந்தைகள்',
    keyFeatures: [
      {
        en: 'Enlisted over 2.0 lakh dedicated women volunteers who conducted classes in their own neighborhood streets and community halls.',
        ta: '2.0 லட்சத்திற்கும் மேற்பட்ட பெண் தன்னார்வலர்கள் தங்களது இருப்பிடப் பகுதிகளிலேயே மையங்களை அமைத்து நடத்தினர்.',
      },
      {
        en: 'Recognized as one of the largest community-based education recovery operations in South Asia post-COVID.',
        ta: 'தெற்காசியாவிலேயே கோவிட் கால கற்றல் இழப்பை மீட்டெடுத்த மாபெரும் மக்கள் பங்கேற்பு கல்வி இயக்கமாக யுனெஸ்கோ பாராட்டியது.',
      },
      {
        en: 'Structured into two levels: Classes 1 to 5 (Primary level volunteers) and Classes 6 to 8 (Upper primary level volunteers).',
        ta: 'இரண்டு நிலைகள்: 1 முதல் 5 வகுப்பு வரை (12-ஆம் வகுப்பு தேர்ச்சி பெற்ற தன்னார்வலர்கள்); 6 முதல் 8 வரை (பட்டதாரி தன்னார்வலர்கள்).',
      },
    ],
    tnpscTrap: {
      trapEn: 'What minimum qualification was mandated for primary-level volunteers in Illam Thedi Kalvi?',
      trapTa: 'இல்லம் தேடிக் கல்வி தொடக்க நிலை (1-5) தன்னார்வலர்களுக்கான குறைந்தபட்ச கல்வித் தகுதி என்ன?',
      explanationEn: 'TRAP: Minimum 12th standard pass for Classes 1–5 volunteers, and a Bachelor’s Degree for Classes 6–8 volunteers.',
      explanationTa: 'பொறி: 1 முதல் 5 வகுப்புக்கு 12-ஆம் வகுப்பு தேர்ச்சி; 6 முதல் 8 வகுப்புக்கு இளங்கலை பட்டம் பெற்றிருக்க வேண்டும்.',
    },
    pyqReference: 'TNPSC Group 1 Prelims 2022',
  },
];

export interface WelfareQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  syllabusUnit: string;
}

export const TN_WELFARE_QUIZ_QUESTIONS: WelfareQuizQuestion[] = [
  {
    id: 'wq-1',
    questionEn: 'Which scheme replaced the Moovalur Ramamirtham Ammaiyar Memorial Marriage Assistance Scheme in Tamil Nadu?',
    questionTa: 'தமிழகத்தில் மூவலூர் இராமாமிர்தம் அம்மையார் நினைவு திருமண உதவித் திட்டத்திற்கு பதிலாக கொண்டுவரப்பட்ட திட்டம் எது?',
    optionsEn: [
      'Tamil Pudhalvan Scheme',
      'Pudhumai Penn Scheme (Higher Education Assurance)',
      'Kalaignar Magalir Urimai Thogai',
      'Tholkappiyar Kalvi Urimai Thittam'
    ],
    optionsTa: [
      'தமிழ்ப் புதல்வன் திட்டம்',
      'புதுமைப் பெண் திட்டம் (உயர்கல்வி உறுதித் திட்டம்)',
      'கலைஞர் மகளிர் உரிமைத் தொகை',
      'தொல்காப்பியர் கல்வி உரிமைத் திட்டம்'
    ],
    correctIndex: 1,
    explanationEn: 'The Pudhumai Penn Scheme repurposed the marriage financial assistance into a direct monthly benefit of ₹1,000 to encourage girl students to complete higher education.',
    explanationTa: 'புதுமைப் பெண் திட்டம் பழைய திருமண உதவித் திட்டத்திற்கு பதிலாக கல்லூரி செல்லும் மாணவிகளுக்கு மாதம் ₹1,000 உயர்கல்வி உறுதித் தொகையாக மாற்றியமைக்கப்பட்டது.',
    syllabusUnit: 'Unit 9 - Welfare Schemes & Social Justice',
  },
  {
    id: 'wq-2',
    questionEn: 'Where was the Makkalai Thedi Maruthuvam doorstep healthcare scheme originally launched in August 2021?',
    questionTa: 'மக்களைத் தேடி மருத்துவம் திட்டம் ஆகஸ்ட் 2021-ல் முதன்முதலில் எந்த ஊரில் தொடங்கி வைக்கப்பட்டது?',
    optionsEn: [
      'Kattankulathur, Chengalpattu',
      'Samanapalli, Krishnagiri',
      'Thirukkuvalai, Nagapattinam',
      'Alanganallur, Madurai'
    ],
    optionsTa: [
      'காட்டாங்கொளத்தூர், செங்கல்பட்டு',
      'சமணப்பள்ளி, கிருஷ்ணகிரி',
      'திருக்குவளை, நாகப்பட்டினம்',
      'அலங்காநல்லூர், மதுரை'
    ],
    correctIndex: 1,
    explanationEn: 'Makkalai Thedi Maruthuvam was launched on August 5, 2021 at Samanapalli village, Shoolagiri Block in Krishnagiri District.',
    explanationTa: 'மக்களைத் தேடி மருத்துவம் திட்டம் 2021 ஆகஸ்ட் 5 அன்று கிருஷ்ணகிரி மாவட்டம் சூளகிரி வட்டாரத்தில் உள்ள சமணப்பள்ளி கிராமத்தில் தொடங்கப்பட்டது.',
    syllabusUnit: 'Unit 9 - Public Health Systems in TN',
  },
  {
    id: 'wq-3',
    questionEn: 'Under the "Innuyir Kaappom - Nammai Kaakkum 48" scheme, what is the maximum financial ceiling covered for emergency care during the first 48 hours?',
    questionTa: '"இன்னுயிர் காப்போம் - நம்மைக் காக்கும் 48" திட்டத்தின் கீழ் முதல் 48 மணி நேர சிகிச்சைக்கு அரசு ஏற்கும் அதிகபட்ச நிதி வரம்பு என்ன?',
    optionsEn: ['₹25,000', '₹50,000', '₹1,00,000', '₹5,00,000'],
    optionsTa: ['₹25,000', '₹50,000', '₹1,00,000', '₹5,00,000'],
    correctIndex: 2,
    explanationEn: 'The scheme covers 81 recognized emergency life support and surgical packages up to ₹1,00,000 for the first 48 hours following a road accident in Tamil Nadu.',
    explanationTa: 'தமிழக எல்லைக்குள் நிகழும் சாலை விபத்துக்களுக்கு முதல் 48 மணி நேரத்திற்கு ₹1,00,000 வரை 81 வகையான அவசர சிகிச்சைகளை அரசு முழுமையாக ஏற்கிறது.',
    syllabusUnit: 'Unit 9 - Health Infrastructure & Golden Hour',
  },
  {
    id: 'wq-4',
    questionEn: 'In which year did K. Kamarajar introduce the pioneering Free Mid-Day Meal Scheme in Tamil Nadu schools?',
    questionTa: 'தமிழக பள்ளிகளில் வரலாற்றுச் சிறப்புமிக்க இலவச மதிய உணவுத் திட்டத்தை பெருந்தலைவர் காமராஜர் எந்த ஆண்டு அறிமுகப்படுத்தினார்?',
    optionsEn: ['1947', '1956', '1967', '1982'],
    optionsTa: ['1947', '1956', '1967', '1982'],
    correctIndex: 1,
    explanationEn: 'Kamarajar officially launched the Free Mid-Day Meal scheme in 1956 at Ettayapuram. MGR later upgraded it into the Nutritious Meal Scheme on July 1, 1982.',
    explanationTa: 'காமராஜர் 1956-ல் எட்டையபுரத்தில் மதிய உணவுத் திட்டத்தை தொடங்கினார். பின்னர் எம்.ஜி.ஆர் 1982 ஜூலை 1-ல் இதை சத்துணவுத் திட்டமாக தரம் உயர்த்தினார்.',
    syllabusUnit: 'Unit 8 & 9 - Historical Evolution of Welfare in TN',
  },
];
