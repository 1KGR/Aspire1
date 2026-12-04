/**
 * ASPIRE1 — UNIT 9 TAMIL NADU WELFARE SCHEMES & DEVELOPMENT ADMINISTRATION DIRECTORY
 *
 * Official repository of Government of Tamil Nadu flagship social welfare,
 * public health, education, and women empowerment schemes for TNPSC Prelims & Mains.
 */

export interface TnSchemeItem {
  id: string;
  nameEn: string;
  nameTa: string;
  sector: 'Women Empowerment' | 'Public Health' | 'Education & Youth' | 'Social Justice & Welfare' | 'Child Nutrition' | 'Industrial & Startup Development';
  sectorTa: 'மகளிர் உரிமை' | 'மக்கள் நல்வாழ்வு' | 'கல்வி & இளைஞர் நலம்' | 'சமூக நீதி & நலன்' | 'குழந்தைகள் ஊட்டச்சத்து' | 'தொழில் & புத்தாக்கம்';
  departmentEn: string;
  departmentTa: string;
  launchDate: string;
  launchPlace: string;
  budgetOutlay: string;
  beneficiariesCount: string;
  assistanceAmount: string;
  goReference?: string;
  keyObjectivesEn: string[];
  keyObjectivesTa: string[];
  eligibilityCriteriaEn: string[];
  eligibilityCriteriaTa: string[];
  examSignificanceEn: string;
  examSignificanceTa: string;
  probableMcqs: {
    questionTa: string;
    questionEn: string;
    options: string[];
    correctAnswer: string;
    explanationTa: string;
  }[];
}

export const TN_FLAGSHIP_SCHEMES: TnSchemeItem[] = [
  {
    id: 'kmut',
    nameEn: 'Kalaignar Magalir Urimai Thogai (KMUT)',
    nameTa: 'கலைஞர் மகளிர் உரிமைத் திட்டம்',
    sector: 'Women Empowerment',
    sectorTa: 'மகளிர் உரிமை',
    departmentEn: 'Special Programme Implementation & Revenue Dept',
    departmentTa: 'சிறப்புத் திட்ட செயலாக்கத் துறை & வருவாய்த் துறை',
    launchDate: 'September 15, 2023 (Arignar Anna Birth Anniversary)',
    launchPlace: 'Kancheepuram (காஞ்சிபுரம்)',
    budgetOutlay: '₹12,000 Crore annually',
    beneficiariesCount: '1.16 Crore Women Heads of Families',
    assistanceAmount: '₹1,000 per month (Direct Benefit Transfer - DBT)',
    keyObjectivesEn: [
      'Recognizing unpaid household labor and care economy of women',
      'Economic empowerment and nutritional security of female family heads',
      'Universal basic income trajectory within sustainable fiscal parameters',
    ],
    keyObjectivesTa: [
      'பெண்களின் ஊதியமில்லா உழைப்பை அங்கீகரித்தல்',
      'குடும்பத் தலைவிகளின் பொருளாதார சுதந்திரம் மற்றும் ஊட்டச்சத்து பாதுகாப்பை உறுதி செய்தல்',
      'வறுமை ஒழிப்பிற்கான நேரடி பணப் பரிமாற்ற உத்தி',
    ],
    eligibilityCriteriaEn: [
      'Family annual income below ₹2.5 Lakh',
      'Family landholding below 5 acres wetland or 10 acres dryland',
      'Annual electricity consumption below 3,600 units',
    ],
    eligibilityCriteriaTa: [
      'குடும்பத்தின் ஆண்டு வருமானம் ₹2.5 லட்சத்திற்குள் இருத்தல் வேண்டும்',
      '5 ஏக்கருக்குக் குறைவான நன்செய் அல்லது 10 ஏக்கருக்குக் குறைவான புன்செய் நிலம்',
      'ஆண்டு மின் நுகர்வு 3,600 யூனிட்டுகளுக்குள் இருத்தல் வேண்டும்',
    ],
    examSignificanceEn: 'Landmark feminist public policy intervention modeled after gender-responsive budgeting. High probability in Group 1/2 Mains GS Paper.',
    examSignificanceTa: 'பாலின சமத்துவ அடிப்படையிலான பொருளாதாரத் திட்டம். குரூப் 1/2 முதன்மைத் தேர்வில் சமூகப் பொருளாதார வினாக்களில் முதன்மையானது.',
    probableMcqs: [
      {
        questionTa: 'கலைஞர் மகளிர் உரிமைத் திட்டம் எந்த வரலாற்றுத் தலைவரின் பிறந்தநாளில் தொடங்கப்பட்டது?',
        questionEn: 'On whose birth anniversary was the Kalaignar Magalir Urimai Thogai scheme launched?',
        options: ['பேரறிஞர் அண்ணா', 'பெரியார் ஈ.வெ.ரா', 'மு. கருணாநிதி', 'காமராசர்'],
        correctAnswer: 'பேரறிஞர் அண்ணா',
        explanationTa: 'காஞ்சிபுரத்தில் பேரறிஞர் அண்ணா அவர்களின் பிறந்தநாளான 2023 செப்டம்பர் 15 அன்று தொடங்கப்பட்டது.',
      },
    ],
  },
  {
    id: 'pudhumai-penn',
    nameEn: 'Pudhumai Penn Scheme (Moovalur Ramamirtham Ammaiyar Higher Education)',
    nameTa: 'புதுமைப் பெண் திட்டம் (மூவலூர் இராமாமிர்தம் அம்மையார்)',
    sector: 'Education & Youth',
    sectorTa: 'கல்வி & இளைஞர் நலம்',
    departmentEn: 'Social Welfare and Women Empowerment Dept',
    departmentTa: 'சமூக நலம் மற்றும் மகளிர் உரிமைத் துறை',
    launchDate: 'September 5, 2022 (Teachers Day)',
    launchPlace: 'Chennai (Royapuram)',
    budgetOutlay: '₹698 Crore',
    beneficiariesCount: 'Over 4.8 Lakh College Girls',
    assistanceAmount: '₹1,000 per month till degree completion',
    keyObjectivesEn: [
      'Prevent child marriages and enhance Gross Enrollment Ratio (GER) of girls',
      'Support undergraduate degrees, diplomas, and ITI courses',
      'Address the gender gap in STEM and higher education',
    ],
    keyObjectivesTa: [
      'குழந்தைத் திருமணங்களைத் தடுத்து பெண் கல்வியை ஊக்குவித்தல்',
      'அரசுப் பள்ளி மாணவிகளின் உயர்கல்வி சேர்க்கை விகிதத்தை (GER) உயர்த்துதல்',
      'இளங்கலை, பட்டயப் படிப்பு மற்றும் தொழிற்பயிற்சி வரை தொடர் நிதியுதவி',
    ],
    eligibilityCriteriaEn: [
      'Girls who studied from Classes 6 to 12 in Tamil Nadu Government Schools',
      'Enrolled in recognized Higher Education Institutions',
    ],
    eligibilityCriteriaTa: [
      '6 முதல் 12-ஆம் வகுப்பு வரை தமிழ்நாடு அரசுப் பள்ளிகளில் படித்த மாணவிகள்',
      'அங்கீகரிக்கப்பட்ட கல்லூரிகள் அல்லது உயர்கல்வி நிறுவனங்களில் பயில்பவர்கள்',
    ],
    examSignificanceEn: 'Pivotal social welfare policy replacing the earlier marriage assistance scheme with a higher education entitlement. Led to 27% increase in girl college enrollment in its first year.',
    examSignificanceTa: 'திருமண உதவித் திட்டத்தை மாற்றியமைத்து பெண் கல்விக்கான உரிமையாக மாற்றப்பட்ட வரலாற்றுச் சிறப்புமிக்க திட்டம்.',
    probableMcqs: [
      {
        questionTa: 'புதுமைப் பெண் திட்டத்தின் கீழ் பயன்பெற மாணவிகள் எந்த வகுப்புகள் வரை அரசுப் பள்ளியில் படித்திருக்க வேண்டும்?',
        questionEn: 'To be eligible for Pudhumai Penn, girls must have studied in government schools during which grades?',
        options: ['6 முதல் 12 வரை', '1 முதல் 12 வரை', '9 முதல் 12 வரை', '11 மற்றும் 12'],
        correctAnswer: '6 முதல் 12 வரை',
        explanationTa: 'அரசுப் பள்ளிகளில் 6 முதல் 12-ஆம் வகுப்பு வரை பயின்ற மாணவிகளுக்கு மாதம் ₹1,000 உயர்கல்வி உதவித்தொகை வழங்கப்படுகிறது.',
      },
    ],
  },
  {
    id: 'tamil-pudhalvan',
    nameEn: 'Tamil Pudhalvan Scheme (தமிழ்ப் புதல்வன் திட்டம்)',
    nameTa: 'தமிழ்ப் புதல்வன் திட்டம்',
    sector: 'Education & Youth',
    sectorTa: 'கல்வி & இளைஞர் நலம்',
    departmentEn: 'Social Welfare and Women Empowerment Dept & Higher Education',
    departmentTa: 'சமூக நலம் & உயர்கல்வித் துறை',
    launchDate: 'August 9, 2024',
    launchPlace: 'Coimbatore (கோயம்புத்தூர்)',
    budgetOutlay: '₹360 Crore annually',
    beneficiariesCount: 'Over 3.2 Lakh College Boys',
    assistanceAmount: '₹1,000 per month directly to bank account',
    keyObjectivesEn: [
      'Gender parity in higher education financial incentives',
      'Encouraging boy students from underprivileged government schools to enter college',
      'Subsidizing textbooks, laptop maintenance, and commute costs',
    ],
    keyObjectivesTa: [
      'உயர்கல்வி உதவித்தொகையில் பாலின சமநிலையை உறுதி செய்தல்',
      'அரசுப் பள்ளியில் படித்த ஏழை மாணவர்களின் உயர்கல்வி இடைநிற்றலைத் தடுத்தல்',
      'புத்தகங்கள், கற்றல் உபகரணங்கள் வாங்குவதற்கான மாதாந்திர ஆதரவு',
    ],
    eligibilityCriteriaEn: [
      'Boys who studied from Classes 6 to 12 in Tamil Nadu Government Schools',
      'Pursuing degree, diploma, or technical education in accredited institutions',
    ],
    eligibilityCriteriaTa: [
      '6 முதல் 12-ஆம் வகுப்பு வரை அரசுப் பள்ளிகளில் தமிழ் வழியில்/ஆங்கில வழியில் பயின்ற மாணவர்கள்',
    ],
    examSignificanceEn: 'Companion scheme to Pudhumai Penn, ensuring comprehensive coverage for both genders originating from government schools.',
    examSignificanceTa: 'புதுமைப் பெண் திட்டத்தின் நீட்சியாக அரசுப் பள்ளி மாணவர்களுக்காக உருவாக்கப்பட்ட சாதனைத் திட்டம்.',
    probableMcqs: [
      {
        questionTa: 'தமிழ்ப் புதல்வன் திட்டம் எந்த நகரில் முதலமைச்சரால் தொடங்கப்பட்டது?',
        questionEn: 'In which city was the Tamil Pudhalvan Scheme officially launched?',
        options: ['கோயம்புத்தூர்', 'சென்னை', 'மதுரை', 'திருச்சிராப்பள்ளி'],
        correctAnswer: 'கோயம்புத்தூர்',
        explanationTa: '2024 ஆகஸ்ட் 9 அன்று கோயம்புத்தூரில் தமிழ்நாடு முதலமைச்சரால் தொடங்கப்பட்டது.',
      },
    ],
  },
  {
    id: 'cm-breakfast',
    nameEn: 'Chief Minister\'s Breakfast Scheme (முதலமைச்சரின் காலை உணவுத் திட்டம்)',
    nameTa: 'முதலமைச்சரின் காலை உணவுத் திட்டம்',
    sector: 'Child Nutrition',
    sectorTa: 'குழந்தைகள் ஊட்டச்சத்து',
    departmentEn: 'Social Welfare & Nutritious Meal Programme Dept',
    departmentTa: 'சமூக நலம் மற்றும் சத்துணவுத் திட்டத் துறை',
    launchDate: 'September 15, 2022 (Phase 1 at Madurai)',
    launchPlace: 'Madurai (Phase 1) & Tirukkuvalai (Statewide Extension)',
    budgetOutlay: '₹500 Crore annually',
    beneficiariesCount: '17 Lakh Children across 31,008 Schools',
    assistanceAmount: 'Nutritious hot cooked breakfast on all school working days',
    keyObjectivesEn: [
      'Eradicating morning hunger and childhood malnutrition',
      'Improving school attendance, classroom attentiveness, and learning outcomes',
      'Relieving working mothers from morning cooking burden',
    ],
    keyObjectivesTa: [
      'குழந்தைகளின் காலைப் பசியைப் போக்கி ஊட்டச்சத்துக் குறைபாட்டை நீக்குதல்',
      'பள்ளி வருகை விகிதத்தை உயர்த்துதல் மற்றும் வகுப்பறை கற்றல் கவனத்தை அதிகரித்தல்',
      'உழைக்கும் தாய்மார்களின் காலை நேரச் சுமையைக் குறைத்தல்',
    ],
    eligibilityCriteriaEn: [
      'All children studying in Classes 1 to 5 in Government Primary Schools',
      'Extended to Government-aided primary schools in rural and hilly regions',
    ],
    eligibilityCriteriaTa: [
      'அரசுத் தொடக்கப் பள்ளிகளில் 1 முதல் 5-ஆம் வகுப்பு வரை பயிலும் அனைத்துக் குழந்தைகள்',
    ],
    examSignificanceEn: 'Pioneering nutrition intervention praised by Canada, international economists, and adopted as benchmark for national welfare. Follows legacy of Justice Party (1920) and Kamarajar (1956).',
    examSignificanceTa: 'நீதிக்கட்சி (1920) மற்றும் காமராசரின் மதிய உணவுத் திட்டத்தின் (1956) வரலாற்றுத் தொடர்ச்சியாக உலகப் புகழ்பெற்ற காலை உணவுத் திட்டம்.',
    probableMcqs: [
      {
        questionTa: 'முதலமைச்சரின் காலை உணவுத் திட்டம் முதன்முதலில் எந்த நகரில் தொடங்கப்பட்டது?',
        questionEn: 'In which city was the Chief Minister\'s Breakfast Scheme first inaugurated?',
        options: ['மதுரை', 'சென்னை', 'தஞ்சாவூர்', 'திருநெல்வேலி'],
        correctAnswer: 'மதுரை',
        explanationTa: '2022 செப்டம்பர் 15 அன்று மதுரையில் உள்ள ஆதிமூலம் மாநகராட்சி தொடக்கப் பள்ளியில் தொடங்கப்பட்டது.',
      },
    ],
  },
  {
    id: 'naan-mudhalvan',
    nameEn: 'Naan Mudhalvan Scheme (நான் முதல்வன்)',
    nameTa: 'நான் முதல்வன் திட்டம்',
    sector: 'Education & Youth',
    sectorTa: 'கல்வி & இளைஞர் நலம்',
    departmentEn: 'Tamil Nadu Skill Development Corporation (TNSDC)',
    departmentTa: 'தமிழ்நாடு திறன் மேம்பாட்டுக் கழகம் (TNSDC)',
    launchDate: 'March 1, 2022',
    launchPlace: 'Chennai (Kalaivanar Arangam)',
    budgetOutlay: '₹200 Crore',
    beneficiariesCount: '10 Lakh College Students annually',
    assistanceAmount: 'Free industry-certified courses, AI/Cloud skills & UPSC/TNPSC mentorship',
    keyObjectivesEn: [
      'Bridging university curriculum with Industry 4.0 demands',
      'Empowering engineering, arts, and polytechnic graduates with coding & foreign languages',
      'Scholarship of ₹7,500/month for civil service aspirants clearing Prelims',
    ],
    keyObjectivesTa: [
      'மாணவர்களின் தொழில்நுட்பத் திறன் மற்றும் வேலைவாய்ப்புத் திறனை மேம்படுத்துதல்',
      'தொழில்துறை 4.0 தேவைகளுக்கு ஏற்ப பொறியியல் மற்றும் கலைக்கல்லூரி மாணவர்களைத் தயார்படுத்துதல்',
      'யு.பி.எஸ்.சி/டி.என்.பி.எஸ்.சி முதன்மைத் தேர்வுக்குத் தேர்வானோருக்கு மாதந்தோறும் ஊக்கத்தொகை',
    ],
    eligibilityCriteriaEn: [
      'Students enrolled in Engineering, Arts, Science, Polytechnic, and ITI colleges in Tamil Nadu',
    ],
    eligibilityCriteriaTa: [
      'தமிழ்நாட்டில் உள்ள பொறியியல், கலை, அறிவியல் மற்றும் தொழிற்பயிற்சிக் கல்லூரி மாணவர்கள்',
    ],
    examSignificanceEn: 'Flagship human capital transformation initiative directly aligned with Tamil Nadu\'s vision of a One Trillion Dollar Economy by 2030.',
    examSignificanceTa: 'தமிழ்நாட்டின் 1 டிரில்லியன் டாலர் பொருளாதார இலக்கை அடைவதற்கான முதன்மை மனிதவள மேம்பாட்டுத் திட்டம்.',
    probableMcqs: [
      {
        questionTa: 'நான் முதல்வன் திட்டத்தை செயல்படுத்தும் முதன்மை அரசு முகமை எது?',
        questionEn: 'Which state agency is the primary implementer of Naan Mudhalvan?',
        options: ['தமிழ்நாடு திறன் மேம்பாட்டுக் கழகம் (TNSDC)', 'டிட்கோ (TIDCO)', 'சிப்காட் (SIPCOT)', 'டான்சி (TANSI)'],
        correctAnswer: 'தமிழ்நாடு திறன் மேம்பாட்டுக் கழகம் (TNSDC)',
        explanationTa: 'தமிழ்நாடு திறன் மேம்பாட்டுக் கழகம் (Tamil Nadu Skill Development Corporation) இத்திட்டத்தை முன்னின்று நடத்துகிறது.',
      },
    ],
  },
  {
    id: 'makkalai-thedi-maruthuvam',
    nameEn: 'Makkalai Thedi Maruthuvam (மக்களைத் தேடி மருத்துவம்)',
    nameTa: 'மக்களைத் தேடி மருத்துவம்',
    sector: 'Public Health',
    sectorTa: 'மக்கள் நல்வாழ்வு',
    departmentEn: 'Health and Family Welfare Department',
    departmentTa: 'மக்கள் நல்வாழ்வு மற்றும் குடும்ப நலத்துறை',
    launchDate: 'August 5, 2021',
    launchPlace: 'Samanapalli village, Krishnagiri district',
    budgetOutlay: '₹258 Crore',
    beneficiariesCount: 'Over 1.05 Crore citizens screened & treated',
    assistanceAmount: 'Free doorstep delivery of hypertension/diabetes drugs & palliative care',
    keyObjectivesEn: [
      'Combating non-communicable diseases (NCDs) through proactive doorstep screening',
      'Providing continuous medical care for bedridden patients and senior citizens',
      'Reducing out-of-pocket healthcare expenses for rural and economically weak families',
    ],
    keyObjectivesTa: [
      'தொற்றா நோய்களான நீரிழிவு மற்றும் உயர் ரத்த அழுத்தத்தை வீடு தேடி பரிசோதித்தல்',
      'முதியவர்கள் மற்றும் படுத்த படுக்கையாய் உள்ள நோயாளிகளுக்கு வீட்டிற்கே மருந்துப் பெட்டகம்',
      'கிராமப்புற மக்களின் மருத்துவச் செலவைக் குறைத்தல்',
    ],
    eligibilityCriteriaEn: [
      'Patients with hypertension, diabetes mellitus, chronic kidney disease (home dialysis), and palliative care needs',
    ],
    eligibilityCriteriaTa: [
      '45 வயதிற்கு மேற்பட்ட பொதுமக்கள், நீரிழிவு/ரத்த அழுத்தம் உள்ள நோயாளிகள்',
    ],
    examSignificanceEn: 'Won the United Nations Interagency Task Force (UNIATF) Award for excellence in non-communicable disease control and universal health coverage.',
    examSignificanceTa: 'ஐக்கிய நாடுகள் அவையின் (UN Award) சர்வதேச அங்கீகாரம் பெற்ற முதன்மை மக்கள் நலத் திட்டம்.',
    probableMcqs: [
      {
        questionTa: 'மக்களைத் தேடி மருத்துவம் திட்டம் எந்த மாவட்டத்தில் முதன்முதலில் தொடங்கப்பட்டது?',
        questionEn: 'In which district was Makkalai Thedi Maruthuvam originally launched?',
        options: ['கிருஷ்ணகிரி (சமணப்பள்ளி)', 'தருமபுரி', 'சேலம்', 'திருவண்ணாமலை'],
        correctAnswer: 'கிருஷ்ணகிரி (சமணப்பள்ளி)',
        explanationTa: '2021 ஆகஸ்ட் 5 அன்று கிருஷ்ணகிரி மாவட்டம் சமணப்பள்ளி கிராமத்தில் தொடங்கப்பட்டது.',
      },
    ],
  },
  {
    id: 'innuyir-kaappom-48',
    nameEn: 'Innuyir Kaappom — Nammai Kaakkum 48 (இன்னுயிர் காப்போம்)',
    nameTa: 'இன்னுயிர் காப்போம் — நம்மை காக்கும் 48',
    sector: 'Public Health',
    sectorTa: 'மக்கள் நல்வாழ்வு',
    departmentEn: 'Health and Family Welfare Department',
    departmentTa: 'மக்கள் நல்வாழ்வு மற்றும் குடும்ப நலத்துறை',
    launchDate: 'December 18, 2021',
    launchPlace: 'Chengalpattu (Melmaruvathur)',
    budgetOutlay: '₹50 Crore earmarked in Chief Minister Comprehensive Health Insurance',
    beneficiariesCount: 'Over 2.5 Lakh accident victims saved in Golden Hour',
    assistanceAmount: 'Free emergency medical treatment up to ₹1 Lakh in first 48 hours',
    keyObjectivesEn: [
      'Immediate medical stabilization of road accident victims within the critical golden hour',
      'Cashless treatment across 680+ empaneled government and private hospitals',
      'Universal coverage irrespective of domicile or nationality (includes other states & foreign tourists)',
    ],
    keyObjectivesTa: [
      'விபத்து நடந்த முதல் 48 மணி நேரத்தில் (Golden Hour) அவசர உயிர்காக்கும் சிகிச்சை',
      'அரசு மற்றும் தனியார் மருத்துவமனைகளில் ₹1 லட்சம் வரையிலான இலவச சிகிச்சை',
      'தமிழ்நாடு, வெளிமாநிலம் அல்லது வெளிநாட்டினர் என எவருக்கும் பாகுபாடின்றி சிகிச்சை',
    ],
    eligibilityCriteriaEn: [
      'Any road accident victim within the territorial jurisdiction of Tamil Nadu',
    ],
    eligibilityCriteriaTa: [
      'தமிழ்நாடு எல்லைக்குள் சாலை விபத்துக்குள்ளாகும் எவரும்',
    ],
    examSignificanceEn: 'Global gold standard for emergency trauma care and road safety governance, drastically reducing road accident fatality in Tamil Nadu.',
    examSignificanceTa: 'சாலைப் பாதுகாப்பு மற்றும் அவசர விபத்து மேலாண்மையில் இந்தியாவிற்கே முன்மாதிரியான திட்டம்.',
    probableMcqs: [
      {
        questionTa: 'இன்னுயிர் காப்போம் திட்டத்தில் முதல் 48 மணி நேரத்திற்கு வழங்கப்படும் இலவச சிகிச்சை வரம்பு என்ன?',
        questionEn: 'What is the maximum financial cap for free emergency treatment under Innuyir Kaappom in the first 48 hours?',
        options: ['₹1,00,000', '₹50,000', '₹2,00,000', '₹5,00,000'],
        correctAnswer: '₹1,00,000',
        explanationTa: 'விபத்து நடந்த முதல் 48 மணி நேர அவசர சிகிச்சைக்கு ₹1 லட்சம் வரை அரசு முழுமையாக ஏற்கிறது.',
      },
    ],
  },
  {
    id: 'illam-thedi-kalvi',
    nameEn: 'Illam Thedi Kalvi (இல்லம் தேடிக் கல்வி)',
    nameTa: 'இல்லம் தேடிக் கல்வி',
    sector: 'Education & Youth',
    sectorTa: 'கல்வி & இளைஞர் நலம்',
    departmentEn: 'School Education Department',
    departmentTa: 'பள்ளிக் கல்வித் துறை',
    launchDate: 'October 27, 2021',
    launchPlace: 'Mudaliarkuppam, Villupuram District',
    budgetOutlay: '₹200 Crore',
    beneficiariesCount: '34 Lakh Primary and Middle School Children',
    assistanceAmount: 'Volunteer-driven evening remedial education at habitation level',
    keyObjectivesEn: [
      'Overcoming learning loss and foundational deficits caused by COVID-19 school closures',
      'Community ownership of education through 2 lakh registered female volunteers',
      'Activity-based playway pedagogy conducted 1.5 hours daily post school hours',
    ],
    keyObjectivesTa: [
      'கொரோனா பெருந்தொற்றினால் ஏற்பட்ட கற்றல் இடைவெளியைச் சரிசெய்தல்',
      'கிராமக் குடியிருப்புகளிலேயே தன்னார்வலர்கள் மூலம் மாலை நேரக் கல்வி',
      'விளையாட்டு வழிக் கற்றல் முறையில் அடிப்படை எழுத்தறிவு மற்றும் கணித அறிவை மீட்டெடுத்தல்',
    ],
    eligibilityCriteriaEn: [
      'Students from Classes 1 to 8 studying in Government and Government-aided schools',
    ],
    eligibilityCriteriaTa: [
      '1 முதல் 8-ஆம் வகுப்பு வரை அரசு மற்றும் அரசு உதவிபெறும் பள்ளிகளில் பயிலும் மாணவர்கள்',
    ],
    examSignificanceEn: 'Recognized as the world\'s largest volunteer-driven post-pandemic education recovery initiative, praised by UNESCO.',
    examSignificanceTa: 'யுனெஸ்கோ உள்ளிட்ட சர்வதேச அமைப்புகளின் பாராட்டைப் பெற்ற உலகின் மிகப்பெரிய தன்னார்வலர் கல்வித் திட்டம்.',
    probableMcqs: [
      {
        questionTa: 'இல்லம் தேடிக் கல்வி திட்டம் எந்த கிராமத்தில் முன்னோடித் திட்டமாகத் தொடங்கப்பட்டது?',
        questionEn: 'In which village was the Illam Thedi Kalvi initiative launched as a pilot?',
        options: ['முதலியார்குப்பம் (விழுப்புரம்)', 'கீழடி (சிவகங்கை)', 'அமிர்தி (வேலூர்)', 'சமணப்பள்ளி (கிருஷ்ணகிரி)'],
        correctAnswer: 'முதலியார்குப்பம் (விழுப்புரம்)',
        explanationTa: 'விழுப்புரம் மாவட்டம் முதலியார்குப்பம் கிராமத்தில் 2021 அக்டோபர் 27 அன்று தொடங்கப்பட்டது.',
      },
    ],
  },
  {
    id: 'ennum-ezhuthum',
    nameEn: 'Ennum Ezhuthum Mission (எண்ணும் எழுத்தும் இயக்கம்)',
    nameTa: 'எண்ணும் எழுத்தும் இயக்கம்',
    sector: 'Education & Youth',
    sectorTa: 'கல்வி & இளைஞர் நலம்',
    departmentEn: 'School Education Department',
    departmentTa: 'பள்ளிக் கல்வித் துறை',
    launchDate: 'June 13, 2022',
    launchPlace: 'Tiruvallur District (Puzhal)',
    budgetOutlay: '₹110 Crore',
    beneficiariesCount: 'All children studying in Classes 1 to 3 across Tamil Nadu',
    assistanceAmount: 'Tiered learning modules: Arumbu (அரும்பு), Mottu (மொட்டு), Malar (மலர்)',
    keyObjectivesEn: [
      'Ensuring every child in Tamil Nadu aged up to 8 years achieves foundational literacy and numeracy by 2025',
      'Scientific pedagogical tracking of comprehension levels rather than rote memorization',
      'Teacher handbook and student workbooks with QR-coded multimedia assets',
    ],
    keyObjectivesTa: [
      '2025-க்குள் 8 வயதுக்குட்பட்ட அனைத்துக் குழந்தைகளும் அடிப்படை எழுத்தறிவு மற்றும் கணித அறிவைப் பெறுதல்',
      'அரும்பு, மொட்டு, மலர் என மூன்று நிலைகளில் மாணவர்களின் கற்றல் திறனை மதிப்பீடு செய்தல்',
    ],
    eligibilityCriteriaEn: [
      'All primary school students studying in Classes 1 to 3 (extended to Classes 4 & 5)',
    ],
    eligibilityCriteriaTa: [
      '1 முதல் 3-ஆம் வகுப்பு வரை பயிலும் தொடக்கப் பள்ளி மாணவர்கள்',
    ],
    examSignificanceEn: 'Directly aligns with the National Education Policy (NEP) NIPUN Bharat mission and United Nations SDG 4 (Quality Education).',
    examSignificanceTa: 'ஐக்கிய நாடுகளின் நீடித்த வளர்ச்சி இலக்கு 4 (SDG 4) அடிப்படை எழுத்தறிவு இலக்கை நோக்கிய தமிழ்நாடு அரசு முயற்சி.',
    probableMcqs: [
      {
        questionTa: 'எண்ணும் எழுத்தும் இயக்கத்தின் கீழ் மாணவர்கள் எந்த மூன்று நிலைகளாகப் பிரிக்கப்படுகிறார்கள்?',
        questionEn: 'Under Ennum Ezhuthum, students are classified into which three learning levels?',
        options: ['அரும்பு, மொட்டு, மலர்', 'தொடக்க, நடுநிலை, உயர்நிலை', 'முதல், இரண்டாம், மூன்றாம் நிலை', 'கற்றல், பயிற்சி, தேர்ச்சி'],
        correctAnswer: 'அரும்பு, மொட்டு, மலர்',
        explanationTa: 'மாணவர்களின் கற்றல் திறனுக்கேற்ப அரும்பு (Arumbu), மொட்டு (Mottu), மலர் (Malar) என வகைப்படுத்தப்படுகின்றனர்.',
      },
    ],
  },
  {
    id: 'cmchis',
    nameEn: 'Chief Minister\'s Comprehensive Health Insurance Scheme (CMCHIS)',
    nameTa: 'முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டம்',
    sector: 'Public Health',
    sectorTa: 'மக்கள் நல்வாழ்வு',
    departmentEn: 'Health and Family Welfare Department',
    departmentTa: 'மக்கள் நல்வாழ்வு மற்றும் குடும்ப நலத்துறை',
    launchDate: 'January 11, 2012 (Revamped with ₹5 Lakh coverage)',
    launchPlace: 'Statewide Tamil Nadu',
    budgetOutlay: '₹1,500 Crore annually',
    beneficiariesCount: '1.44 Crore Families in Tamil Nadu',
    assistanceAmount: 'Cashless medical insurance up to ₹5,00,000 per family per year',
    keyObjectivesEn: [
      'Comprehensive tertiary healthcare and specialized surgeries for low-income families',
      'Coverage across 1,090 surgical procedures and 1,600+ empaneled hospitals',
      'Includes organ transplants, oncology treatment, and diagnostic PET scans',
    ],
    keyObjectivesTa: [
      'ஏழை, எளிய குடும்பங்களுக்கு ஆண்டுக்கு ₹5 லட்சம் வரையிலான கட்டணமில்லா உயர் மருத்துவச் சிகிச்சை',
      'அங்கீகரிக்கப்பட்ட அரசு மற்றும் தனியார் மருத்துவமனைகளில் அறுவை சிகிச்சைகள் மற்றும் சிறப்பு மருத்துவ சேவைகள்',
    ],
    eligibilityCriteriaEn: [
      'Family annual income below ₹1.2 Lakh (with exemptions for specific vulnerable categories)',
      'Holders of valid smart family ration cards in Tamil Nadu',
    ],
    eligibilityCriteriaTa: [
      'குடும்ப ஆண்டு வருமானம் ₹1,20,000-க்குள் இருத்தல் வேண்டும் (ஸ்மார்ட் ரேஷன் கார்டு வைத்திருப்பவர்கள்)',
    ],
    examSignificanceEn: 'First state universal health coverage model in India, later integrated with national Ayushman Bharat PM-JAY.',
    examSignificanceTa: 'இந்தியாவிலேயே முதன்முதலில் தொடங்கப்பட்ட மாநில மருத்துவக் காப்பீட்டுத் திட்டம். ஆயுஷ்மான் பாரத் திட்டத்தின் முன்னோடி.',
    probableMcqs: [
      {
        questionTa: 'முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டத்தில் ஒரு குடும்பத்திற்கு வழங்கப்படும் அதிகபட்ச ஆண்டு காப்பீட்டுத் தொகை எவ்வளவு?',
        questionEn: 'What is the maximum annual insurance coverage per family under CMCHIS?',
        options: ['₹5,00,000', '₹2,00,000', '₹10,00,000', '₹1,00,000'],
        correctAnswer: '₹5,00,000',
        explanationTa: 'ஒரு குடும்பத்திற்கு ஒரு ஆண்டிற்கு ₹5 லட்சம் வரை கட்டணமில்லா மருத்துவச் சிகிச்சை வழங்கப்படுகிறது.',
      },
    ],
  },
];
