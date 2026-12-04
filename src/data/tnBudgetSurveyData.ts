/**
 * ASPIRE1 — TAMIL NADU STATE BUDGET & ECONOMIC SURVEY INTELLIGENCE (UNIT 9 & MAINS)
 *
 * Authored from official Tamil Nadu Budget Speeches, Medium Term Fiscal Policy
 * Statements (MTFPS), Economic Appraisals (Department of Evaluation and Applied Research),
 * and Finance Department Demands for Grants.
 *
 * Essential for:
 * - TNPSC Group 1, Group 2/2A Prelims (Unit 9: Development Administration in TN)
 * - Group 1 Mains Paper III (Tamil Nadu Economy & Socio-Economic Development)
 * - Group 2 Mains Paper II (Role of Welfare Schemes in State Progress)
 */

export interface FiscalMetric {
  id: string;
  indicatorEn: string;
  indicatorTa: string;
  valueEn: string;
  valueTa: string;
  category: 'MACRO' | 'REVENUE' | 'DEFICIT' | 'DEBT';
  trendEn: string;
  trendTa: string;
  examNoteEn: string;
  examNoteTa: string;
}

export interface DepartmentalOutlay {
  departmentCode: string;
  nameEn: string;
  nameTa: string;
  budgetOutlayCrores: number;
  sharePercentage: number;
  highlightSchemeEn: string;
  highlightSchemeTa: string;
  significanceEn: string;
  significanceTa: string;
}

export interface BudgetScheme {
  id: string;
  schemeNameEn: string;
  schemeNameTa: string;
  outlayCrores: number;
  departmentEn: string;
  departmentTa: string;
  beneficiariesCount: string;
  targetGroupEn: string;
  targetGroupTa: string;
  statutoryObjectiveEn: string;
  statutoryObjectiveTa: string;
  mainsAnswerKeywords: string[];
}

export interface BudgetQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  pyqReference: string;
}

export const TN_FISCAL_MACRO_METRICS: FiscalMetric[] = [
  {
    id: 'gsdp-size',
    indicatorEn: 'Gross State Domestic Product (GSDP)',
    indicatorTa: 'மொத்த மாநில உள்நாட்டு உற்பத்தி (GSDP)',
    valueEn: '₹31.55 Lakh Crore (Current Prices)',
    valueTa: '₹31.55 லட்சம் கோடி (நடப்பு விலையில்)',
    category: 'MACRO',
    trendEn: 'Tamil Nadu is the 2nd largest state economy in India, contributing ~8.8% to National GDP.',
    trendTa: 'இந்தியாவில் 2-வது மிகப்பெரிய மாநிலப் பொருளாதாரம், தேசிய உற்பத்தியில் ~8.8% பங்கு.',
    examNoteEn: 'Group 1 Mains: GSDP composition is Services (54%), Manufacturing/Industry (33%), Agriculture (13%). High industrialization density.',
    examNoteTa: 'முதன்மைத் தேர்வு: சேவைத் துறை (54%), உற்பத்தி/தொழில்துறை (33%), வேளாண்மை (13%). அதீத தொழில்துறை அடர்த்தி.',
  },
  {
    id: 'per-capita-income',
    indicatorEn: 'Per Capita Income (NSDP Per Capita)',
    indicatorTa: 'தனிநபர் வருமானம்',
    valueEn: '₹3,14,283 per annum',
    valueTa: 'ஆண்டுக்கு ₹3,14,283',
    category: 'MACRO',
    trendEn: '1.7x higher than the National Average (All-India Per Capita ~₹1.85 Lakh).',
    trendTa: 'அகில இந்திய சராசரியை விட 1.7 மடங்கு அதிகம் (தேசிய தனிநபர் வருமானம் ~₹1.85 லட்சம்).',
    examNoteEn: 'High per capita income accompanied by lowest Gini coefficient of inequality among major industrialized states.',
    examNoteTa: 'அதிக தனிநபர் வருமானத்துடன் குறைந்த வருமான ஏற்றத்தாழ்வு (Gini coefficient) கொண்ட மாநிலம்.',
  },
  {
    id: 'fiscal-deficit',
    indicatorEn: 'Fiscal Deficit as % of GSDP',
    indicatorTa: 'நிதிப் பற்றாக்குறை (GSDP சதவீதத்தில்)',
    valueEn: '3.44% of GSDP',
    valueTa: 'GSDP-ல் 3.44%',
    category: 'DEFICIT',
    trendEn: 'Compliant with the Tamil Nadu Fiscal Responsibility Act (FRBM) glide path target of under 3.5%.',
    trendTa: 'தமிழ்நாடு நிதிப் பொறுப்புடைமைச் சட்டம் (FRBM) வழிகாட்டு நெறிமுறையான 3.5%-க்குள் பராமரிப்பு.',
    examNoteEn: 'FRBM Act: Section 4 prescribes fiscal deficit cap of 3% plus 0.5% incentive for power sector reforms.',
    examNoteTa: 'FRBM சட்டம் பிரிவு 4: நிதிப் பற்றாக்குறை உச்சவரம்பு 3% + மின் துறை சீர்திருத்தங்களுக்கான 0.5% ஊக்கத்தொகை.',
  },
  {
    id: 'sotr-self-reliance',
    indicatorEn: "State's Own Tax Revenue (SOTR)",
    indicatorTa: 'மாநிலத்தின் சொந்த வரி வருவாய் (SOTR)',
    valueEn: '₹1,95,173 Crore (~70% of Total Revenue)',
    valueTa: '₹1,95,173 கோடி (மொத்த வருவாயில் ~70%)',
    category: 'REVENUE',
    trendEn: 'Highest fiscal self-reliance among major states; non-dependent on Union tax devolution.',
    trendTa: 'முக்கிய மாநிலங்களிலேயே அதிக நிதித் தற்சார்பு; ஒன்றிய வரிப் பகிர்வை மட்டும் சார்ந்திராத கட்டமைப்பு.',
    examNoteEn: 'Major SOTR pillars: Commercial Taxes (SGST & VAT on fuel: ₹1,43,000 Cr), State Excise (₹45,855 Cr), Stamp & Registration (₹23,370 Cr), Motor Vehicles (₹11,580 Cr).',
    examNoteTa: 'SOTR-ன் முக்கிய தூண்கள்: வணிக வரிகள் (SGST & பெட்ரோல் VAT: ₹1.43 லட்சம் கோடி), மதுவிலக்கு & ஆயத்தீர்வை, முத்திரைத்தாள் & வாகன வரி.',
  },
  {
    id: 'debt-gsdp-ratio',
    indicatorEn: 'Outstanding Debt to GSDP Ratio',
    indicatorTa: 'நிலுவைக் கடன் - GSDP விகிதம்',
    valueEn: '26.9% of GSDP',
    valueTa: 'GSDP-ல் 26.9%',
    category: 'DEBT',
    trendEn: 'Comfortably below the 15th Finance Commission limit of 28.5% for States.',
    trendTa: '15-வது நிதிக் குழு நிர்ணயித்த 28.5% உச்சவரம்புக்குள் பாதுகாப்பாக உள்ளது.',
    examNoteEn: 'Borrowings predominantly deployed for Capital Outlay (Infrastructure, Metro Rail Phase II, SIPCOT parks) rather than revenue expenditure.',
    examNoteTa: 'பெறப்படும் கடன்கள் மூலதனச் செலவினங்களுக்கே (உட்கட்டமைப்பு, மெட்ரோ ரயில், சிப்காட் பூங்காக்கள்) செலவிடப்படுகின்றன.',
  },
];

export const TN_DEPARTMENTAL_OUTLAYS: DepartmentalOutlay[] = [
  {
    departmentCode: 'SCH_EDU',
    nameEn: 'School Education Department',
    nameTa: 'பள்ளிக் கல்வித்துறை',
    budgetOutlayCrores: 44042,
    sharePercentage: 14.8,
    highlightSchemeEn: "Chief Minister's Breakfast Scheme & Perasiriyar Anbazhagan School Development",
    highlightSchemeTa: 'முதலமைச்சரின் காலை உணவுத் திட்டம் & பேராசிரியர் அன்பழகன் பள்ளி மேம்பாட்டுத் திட்டம்',
    significanceEn: 'Single highest departmental allocation in the Tamil Nadu Budget. Drives Gross Enrollment Ratio (GER).',
    significanceTa: 'தமிழக நிதிநிலை அறிக்கையிலேயே மிக அதிக நிதி ஒதுக்கீடு பெறும் துறை. சேர்க்கை விகிதத்தை உயர்த்துகிறது.',
  },
  {
    departmentCode: 'AGRI_FARM',
    nameEn: 'Agriculture & Farmers Welfare (Separate Agri Budget)',
    nameTa: 'வேளாண்மை மற்றும் உழவர் நலத்துறை (வேளாண் தனி நிதிநிலை அறிக்கை)',
    budgetOutlayCrores: 42282,
    sharePercentage: 14.2,
    highlightSchemeEn: 'Kalaignarin All Village Integrated Agriculture Development Programme & Free Power to Farmers',
    highlightSchemeTa: 'கலைஞரின் அனைத்து கிராம ஒருங்கிணைந்த வேளாண் வளர்ச்சித் திட்டம் & விவசாயிகளுக்கு இலவச மின்சாரம்',
    significanceEn: 'Since 2021, Tamil Nadu is one of only two states in India to present an exclusive Agriculture Budget.',
    significanceTa: '2021 முதல் இந்தியாவில் வேளாண்மைக்கென தனி பட்ஜெட் தாக்கல் செய்யும் இரு மாநிலங்களில் தமிழகம் ஒன்று.',
  },
  {
    departmentCode: 'RURAL_DEV',
    nameEn: 'Rural Development and Panchayat Raj',
    nameTa: 'ஊரக வளர்ச்சி மற்றும் ஊராட்சித் துறை',
    budgetOutlayCrores: 27922,
    sharePercentage: 9.4,
    highlightSchemeEn: 'Kalaignar Kanavu Illam (Rural Housing) & MGNREGS State Share',
    highlightSchemeTa: 'கலைஞரின் கனவு இல்லம் திட்டம் & மகாத்மா காந்தி தேசிய ஊரக வேலை உறுதித் திட்டம்',
    significanceEn: 'Replaces all thatched huts in rural Tamil Nadu with pucca concrete houses by 2030.',
    significanceTa: '2030-க்குள் கிராமப்புறங்களில் உள்ள குடிசைகள் அனைத்தையும் கான்கிரீட் வீடுகளாக மாற்றுவதை இலக்காகக் கொண்டது.',
  },
  {
    departmentCode: 'HEALTH_FW',
    nameEn: 'Health and Family Welfare Department',
    nameTa: 'மக்கள் நல்வாழ்வு மற்றும் குடும்ப நலத்துறை',
    budgetOutlayCrores: 20198,
    sharePercentage: 6.8,
    highlightSchemeEn: 'Makkalai Thedi Maruthuvam & Innuyir Kaappom - Nammai Kaakkum 48',
    highlightSchemeTa: 'மக்களைத் தேடி மருத்துவம் & இன்னுயிர் காப்போம் - நம்மை காக்கும் 48',
    significanceEn: 'State infant mortality rate (IMR: 13/1000) and maternal mortality ratio (MMR: 54/lakh) are close to Scandinavian standards.',
    significanceTa: 'சிசு மரண விகிதம் (13) மற்றும் தாய்மார்கள் மரண விகிதம் (54) ஆகியவற்றில் ஐரோப்பிய நாடுகளுக்கு நிகரான சாதனை.',
  },
  {
    departmentCode: 'HIGHWAYS',
    nameEn: 'Highways and Minor Ports Department',
    nameTa: 'நெடுஞ்சாலைகள் மற்றும் சிறு துறைமுகங்கள் துறை',
    budgetOutlayCrores: 20052,
    sharePercentage: 6.7,
    highlightSchemeEn: 'Chief Minister Road Development Programme (CMRDP) & Chennai Peripheral Ring Road',
    highlightSchemeTa: 'முதலமைச்சரின் சாலை மேம்பாட்டுத் திட்டம் & சென்னை புறவழி சுற்றுச்சாலை',
    significanceEn: 'Highest surfaced road density in India (over 180 km per 100 sq km of area).',
    significanceTa: 'இந்தியாவிலேயே தார்சாலை அடர்த்தி மிக அதிகமாக உள்ள மாநிலம் (100 ச.கி.மீ பரப்பளவிற்கு 180 கி.மீ சாலைகள்).',
  },
  {
    departmentCode: 'SOC_WEL',
    nameEn: 'Social Welfare & Women Empowerment',
    nameTa: 'சமூக நலம் மற்றும் மகளிர் உரிமைத் துறை',
    budgetOutlayCrores: 15440,
    sharePercentage: 5.2,
    highlightSchemeEn: 'Kalaignar Magalir Urimai Thogai (Universal Basic Income: ₹1,000/month)',
    highlightSchemeTa: 'கலைஞர் மகளிர் உரிமைத் தொகை திட்டம் (மாதம் ₹1,000 உரிமைத் தொகை)',
    significanceEn: 'World-recognized Universal Basic Income social protection programme benefiting 1.15+ crore women.',
    significanceTa: '1.15 கோடிக்கும் அதிகமான குடும்பத் தலைவிகளுக்கு மாதம் ₹1,000 வழங்கும் உலகின் மிகப்பெரிய சமூகப் பாதுகாப்பு திட்டம்.',
  },
];

export const TN_FLAGSHIP_BUDGET_SCHEMES: BudgetScheme[] = [
  {
    id: 'kmgt-scheme',
    schemeNameEn: 'Kalaignar Magalir Urimai Thogai (KMUT)',
    schemeNameTa: 'கலைஞர் மகளிர் உரிமைத் திட்டம்',
    outlayCrores: 13720,
    departmentEn: 'Special Programme Implementation & Revenue Department',
    departmentTa: 'சிறப்புத் திட்ட செயலாக்கத் துறை & வருவாய்த் துறை',
    beneficiariesCount: '1.15 Crore Women Household Heads',
    targetGroupEn: 'Women heads of families with annual income < ₹2.5 Lakh, land < 5 acres wet / 10 acres dry, power < 3600 units/yr.',
    targetGroupTa: 'ஆண்டு வருமானம் ₹2.5 லட்சத்திற்குள், நன்செய் நிலம் 5 ஏக்கர் / புன்செய் 10 ஏக்கருக்குள், மின் நுகர்வு ஆண்டுக்கு 3600 யூனிட்டுக்குள் உள்ள குடும்பத் தலைவிகள்.',
    statutoryObjectiveEn: 'Recognize the unpaid household labor of women, boost rural consumption, and provide financial autonomy.',
    statutoryObjectiveTa: 'பெண்களின் ஊதியமில்லா உழைப்பை அங்கீகரித்தல், ஊரக நுகர்வை அதிகரித்தல் மற்றும் நிதித் தற்சார்பை உருவாக்குதல்.',
    mainsAnswerKeywords: ['Unpaid Care Economy', 'Universal Basic Income', 'Female Labor Force Participation', 'Dignity of Labor', 'Women Financial Inclusion'],
  },
  {
    id: 'breakfast-scheme',
    schemeNameEn: "Chief Minister's Breakfast Scheme",
    schemeNameTa: 'முதலமைச்சரின் காலை உணவுத் திட்டம்',
    outlayCrores: 600,
    departmentEn: 'Social Welfare & Nutritious Meal Programme',
    departmentTa: 'சமூக நலம் மற்றும் சத்துணவுத் திட்டத் துறை',
    beneficiariesCount: '17.5 Lakh Primary School Children',
    targetGroupEn: 'Students studying in Classes 1 to 5 in all Government Primary and Middle Schools across Tamil Nadu.',
    targetGroupTa: 'தமிழ்நாட்டின் அனைத்து அரசு தொடக்க மற்றும் நடுநிலைப் பள்ளிகளில் 1 முதல் 5-ஆம் வகுப்பு வரை பயிலும் மாணவர்கள்.',
    statutoryObjectiveEn: 'Eliminate morning hunger and childhood malnutrition, improve cognitive attention, and boost attendance by over 10%.',
    statutoryObjectiveTa: 'காலை பசி மற்றும் ஊட்டச்சத்துக் குறைபாட்டைப் போக்குதல், கவனக்குவிப்பை மேம்படுத்துதல் மற்றும் பள்ளி வருகையை 10% அதிகரித்தல்.',
    mainsAnswerKeywords: ['Nutritional Security', 'School Attendance', 'Cognitive Growth', 'Pioneering Welfare', 'Mid-Day Meal Evolution'],
  },
  {
    id: 'pudhumai-penn',
    schemeNameEn: 'Pudhumai Penn Scheme (Moovalur Ramamirtham Ammaiyar Higher Education Assurance)',
    schemeNameTa: 'புதுமைப் பெண் திட்டம் (மூவலூர் ராமாமிர்தம் அம்மையார் உயர்கல்வி உறுதித் திட்டம்)',
    outlayCrores: 370,
    departmentEn: 'Social Welfare and Women Empowerment',
    departmentTa: 'சமூக நலம் மற்றும் மகளிர் உரிமைத் துறை',
    beneficiariesCount: '4.8 Lakh Girl Students Annually',
    targetGroupEn: 'Girls who studied in Government Schools from 6th to 12th standard and enrolled in UG, Diploma, or ITI courses.',
    targetGroupTa: '6 முதல் 12-ஆம் வகுப்பு வரை அரசுப் பள்ளிகளில் படித்து உயர்கல்வி, டிப்ளமோ அல்லது ஐடிஐ பயிலும் மாணவிகள்.',
    statutoryObjectiveEn: 'Monthly ₹1,000 credit into bank accounts to eliminate girl student dropout rates and eradicate child marriage.',
    statutoryObjectiveTa: 'மாணவிகளின் இடைநிற்றலைத் தடுத்து குழந்தை திருமணத்தை ஒழிக்க மாதம் ₹1,000 வங்கிக் கணக்கில் வரவு வைத்தல்.',
    mainsAnswerKeywords: ['Female Higher Education GER', 'Child Marriage Prevention', 'Direct Benefit Transfer (DBT)', 'Gender Parity Index'],
  },
  {
    id: 'tamil-pudhalvan',
    schemeNameEn: 'Tamil Pudhalvan Scheme',
    schemeNameTa: 'தமிழ்ப் புதல்வன் திட்டம்',
    outlayCrores: 360,
    departmentEn: 'Social Welfare and Higher Education',
    departmentTa: 'சமூக நலம் மற்றும் உயர்கல்வித் துறை',
    beneficiariesCount: '3.2 Lakh Boy Students Annually',
    targetGroupEn: 'Boys from Government Schools (6th to 12th Std) entering collegiate education (Degree, Polytechnic, ITI).',
    targetGroupTa: '6 முதல் 12-ஆம் வகுப்பு வரை அரசுப் பள்ளிகளில் படித்து கல்லூரிகளில் சேரும் மாணவர்களுக்கு மாதம் ₹1,000.',
    statutoryObjectiveEn: 'Enable economically disadvantaged boys to purchase textbooks, study material, and overcome college entry barriers.',
    statutoryObjectiveTa: 'ஏழை மாணவர்கள் பாடப்புத்தகங்கள் வாங்கவும், உயர்கல்வியில் சேரவும் மாதம் ₹1,000 வழங்கி இடைநிற்றலைத் தடுத்தல்.',
    mainsAnswerKeywords: ['Male GER in Higher Education', 'Educational Equity', 'Skilling Pipeline', 'Inclusive Growth'],
  },
  {
    id: 'makkalai-thedi-maruthuvam',
    schemeNameEn: 'Makkalai Thedi Maruthuvam (MTM)',
    schemeNameTa: 'மக்களைத் தேடி மருத்துவம் திட்டம்',
    outlayCrores: 250,
    departmentEn: 'Health and Family Welfare Department',
    departmentTa: 'மக்கள் நல்வாழ்வு மற்றும் குடும்ப நலத்துறை',
    beneficiariesCount: '1.5 Crore Cumulative Beneficiaries',
    targetGroupEn: 'Citizens aged 45+ suffering from Hypertension, Diabetes, Palliative Care, and Chronic Kidney Disease.',
    targetGroupTa: '45 வயதுக்கு மேற்பட்ட உயர் ரத்த அழுத்தம், நீரிழிவு, இயலாமை மற்றும் சிறுநீரக நோயாளிகள்.',
    statutoryObjectiveEn: 'Deliver monthly medicines and screening directly to doorstep via Women Health Volunteers (WHVs), cutting out-of-pocket health costs.',
    statutoryObjectiveTa: 'மருத்துவப் பணியாளர்கள் மூலம் வீட்டிற்கே சென்று மருந்து வழங்குதல் மற்றும் பரிசோதனை செய்து மருத்துவச் செலவைக் குறைத்தல்.',
    mainsAnswerKeywords: ['Non-Communicable Diseases (NCDs)', 'Preventive Healthcare', 'Doorstep Governance', 'Out-of-Pocket Expenditure (OOPE) Reduction'],
  },
];

export const TN_BUDGET_EXAM_QUIZ: BudgetQuizQuestion[] = [
  {
    id: 'bq-1',
    questionEn: 'Which sector contributes the highest share to the Gross State Domestic Product (GSDP) of Tamil Nadu?',
    questionTa: 'தமிழ்நாட்டின் மொத்த மாநில உள்நாட்டு உற்பத்தியில் (GSDP) மிக அதிக பங்களிப்பை வழங்கும் துறை எது?',
    optionsEn: ['Agriculture & Allied Sector (13%)', 'Manufacturing & Industry (33%)', 'Services Sector (54%)', 'Mining & Quarrying (5%)'],
    optionsTa: ['வேளாண்மை & சார்ந்த துறைகள் (13%)', 'உற்பத்தி & தொழில்துறை (33%)', 'சேவைத் துறை (54%)', 'சுரங்கம் & குவாரி (5%)'],
    correctIndex: 2,
    explanationEn: 'The Services Sector is the largest contributor to Tamil Nadu GSDP at approximately 54%, followed by Industries/Manufacturing at 33%, and Agriculture at 13%.',
    explanationTa: 'தமிழக GSDP-ல் சேவைத் துறை சுமார் 54% பங்களிப்புடன் முதலிடத்திலும், தொழில்துறை 33% உடன் இரண்டாமிடத்திலும், வேளாண்மை 13% உடன் மூன்றாமிடத்திலும் உள்ளன.',
    pyqReference: 'TNPSC Group 1 Prelims 2022 & Group 2 Prelims 2022',
  },
  {
    id: 'bq-2',
    questionEn: 'Under the Tamil Nadu Fiscal Responsibility Act (FRBM), what is the statutory ceiling on Fiscal Deficit as a percentage of GSDP?',
    questionTa: 'தமிழ்நாடு நிதிப் பொறுப்புடைமைச் சட்டத்தின்படி (FRBM), நிதிப் பற்றாக்குறையின் சட்டப்பூர்வ உச்சவரம்பு GSDP-ல் எத்தனை சதவீதம்?',
    optionsEn: ['2.0% of GSDP', '3.0% of GSDP (with 0.5% power reform leeway)', '4.5% of GSDP', '5.0% of GSDP'],
    optionsTa: ['GSDP-ல் 2.0%', 'GSDP-ல் 3.0% (மின் துறை சீர்திருத்தங்களுக்கு 0.5% கூடுதல் தளர்வு)', 'GSDP-ல் 4.5%', 'GSDP-ல் 5.0%'],
    correctIndex: 1,
    explanationEn: 'The statutory fiscal deficit target is 3.0% of GSDP, with an additional 0.5% borrowing window linked to power distribution sector performance under Union guidelines.',
    explanationTa: 'சட்டப்பூர்வ இலக்கு 3.0% ஆகும். மின் பகிர்மான சீர்திருத்தங்களுக்காக ஒன்றிய அரசின் வழிகாட்டுதலின்படி 0.5% கூடுதல் கடன் தளர்வு அனுமதிக்கப்படுகிறது.',
    pyqReference: 'TNPSC Group 1 Mains 2021 Paper III & Group 2 Prelims 2024',
  },
  {
    id: 'bq-3',
    questionEn: 'Which department consistently receives the single largest budgetary allocation in the Tamil Nadu State Budget?',
    questionTa: 'தமிழ்நாடு மாநில நிதிநிலை அறிக்கையில் தொடர்ந்து தனிப்பெரும் அதிக நிதி ஒதுக்கீட்டைப் பெறும் துறை எது?',
    optionsEn: ['Home Department (Police)', 'School Education Department (₹44,000+ Cr)', 'Health and Family Welfare', 'Public Works Department'],
    optionsTa: ['உள்துறை (காவல்துறை)', 'பள்ளிக் கல்வித்துறை (₹44,000+ கோடி)', 'மக்கள் நல்வாழ்வுத்துறை', 'பொதுப்பணித்துறை'],
    correctIndex: 1,
    explanationEn: 'School Education Department receives the highest single allocation (~₹44,042 Crore, accounting for nearly 15% of the total budget outlay), reflecting Tamil Nadu human capital investment priority.',
    explanationTa: 'பள்ளிக் கல்வித்துறை சுமார் ₹44,042 கோடி நிதி ஒதுக்கீட்டுடன் (மொத்த பட்ஜெட்டில் சுமார் 15%) முதலிடத்தில் உள்ளது. இது மனிதவள மேம்பாட்டிற்கு அரசு அளிக்கும் முக்கியத்துவத்தைக் காட்டுகிறது.',
    pyqReference: 'TNPSC Group 2/2A Prelims 2022 & Group 4 2024',
  },
  {
    id: 'bq-4',
    questionEn: 'In which year did the Government of Tamil Nadu present its very first exclusive, separate Agriculture Budget in the Legislative Assembly?',
    questionTa: 'தமிழ்நாடு அரசு சட்டப்பேரவையில் வேளாண்மைக்கென பிரத்யேக தனி நிதிநிலை அறிக்கையை முதன்முதலில் தாக்கல் செய்த ஆண்டு எது?',
    optionsEn: ['2016', '2019', '2021', '2023'],
    optionsTa: ['2016', '2019', '2021', '2023'],
    correctIndex: 2,
    explanationEn: 'Tamil Nadu presented its first separate Agriculture Budget in August 2021, becoming one of only two states in India (along with Karnataka) to do so.',
    explanationTa: 'ஆகஸ்ட் 2021-ல் தமிழ்நாடு தனது முதல் வேளாண் தனி பட்ஜெட்டைத் தாக்கல் செய்தது. கர்நாடகாவுக்குப் பின் இத்தகைய தனி பட்ஜெட் தாக்கல் செய்த பெருமை தமிழகத்திற்கு உண்டு.',
    pyqReference: 'TNPSC Group 1 Prelims 2022 Unit 9 & AO Exam 2023',
  },
];
