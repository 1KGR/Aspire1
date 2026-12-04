/**
 * ASPIRE1 — DAILY BILINGUAL CURRENT AFFAIRS & TNeGA GAZETTE CAPSULE (STAGE 17)
 * 
 * Specifically calibrated for TNPSC Group 1, Group 2, Group 4 & VAO:
 * - 5 Core Categories: TN Governance, Environment & Climate, Economy, Science/ISRO, Culture & Awards.
 * - Examiner Trap Alerts: Highlighting standard TNPSC question trickery.
 * - Official State Citations (DIPR Tamil Nadu, PIB Chennai, The Hindu, Dinamani).
 * - Daily 5-Question Speed Drill with Option E and instant answer rationales.
 */

export type CurrentAffairsCategory =
  | 'TN_GOVERNANCE'
  | 'ENVIRONMENT'
  | 'ECONOMY'
  | 'SCIENCE_TECH'
  | 'AWARDS_CULTURE';

export interface CurrentAffairsItem {
  id: string;
  category: CurrentAffairsCategory;
  categoryNameEn: string;
  categoryNameTa: string;
  titleEn: string;
  titleTa: string;
  date: string;
  sourceCitation: string;
  syllabusTag: string;
  summaryEn: string;
  summaryTa: string;
  corePointsEn: string[];
  corePointsTa: string[];
  examinerTrapEn: string;
  examinerTrapTa: string;
  isImportantPrelims: boolean;
  isImportantMains: boolean;
}

export interface CurrentAffairsMcq {
  id: string;
  affairsId: string;
  questionEn: string;
  questionTa: string;
  optionsEn: {
    A: string;
    B: string;
    C: string;
    D: string;
    E: string;
  };
  optionsTa: {
    A: string;
    B: string;
    C: string;
    D: string;
    E: string;
  };
  correctOption: 'A' | 'B' | 'C' | 'D' | 'E';
  explanationEn: string;
  explanationTa: string;
  citation: string;
}

export const DAILY_CURRENT_AFFAIRS_ITEMS: CurrentAffairsItem[] = [
  {
    id: 'ca-1-breakfast-expansion',
    category: 'TN_GOVERNANCE',
    categoryNameEn: 'Tamil Nadu Governance & Schemes',
    categoryNameTa: 'தமிழ்நாடு ஆளுமை & மாநில திட்டங்கள்',
    titleEn: "Expansion of Chief Minister's Breakfast Scheme to Government-Aided Schools & TNeGA App Tracking",
    titleTa: 'முதலமைச்சரின் காலை உணவுத் திட்டம் அரசு உதவிபெறும் பள்ளிகளுக்கும் விரிவாக்கம்',
    date: '18 October 2026',
    sourceCitation: 'DIPR Tamil Nadu Press Release No. 518 / Social Welfare Dept G.O. (Ms) No. 42',
    syllabusTag: 'Unit 2: Current Events & Unit 9: Development Administration in TN',
    summaryEn:
      "The Government of Tamil Nadu has extended the pioneering Chief Minister's Breakfast Scheme (முதலமைச்சரின் காலை உணவுத் திட்டம்) to all primary school children (Classes 1 to 5) studying in government-aided schools across rural and urban local bodies.",
    summaryTa:
      'தமிழ்நாடு அரசு தனது முன்னோடித் திட்டமான "முதலமைச்சரின் காலை உணவுத் திட்டத்தை" ஊரகம் மற்றும் நகர்ப்புறங்களில் உள்ள அனைத்து அரசு உதவிபெறும் தொடக்கப் பள்ளிகளுக்கும் (1 முதல் 5 ஆம் வகுப்பு வரை) முழுமையாக விரிவுபடுத்தியுள்ளது.',
    corePointsEn: [
      'Originally launched on 15 September 2022 (birth anniversary of Perarignar Anna) in Madurai for government primary schools.',
      'Now covers over 21 lakh primary students across 34,000+ schools, eliminating classroom hunger and boosting attendance.',
      'TNeGA has built a dedicated mobile application with geo-tagged morning photo uploads to verify meal hygiene and hot delivery by 8:15 AM.',
      'Nutritional benchmark: Each child receives 100g of cooked local food with 50g of vegetables/pulses daily.',
    ],
    corePointsTa: [
      'இத்திட்டம் முதன்முதலில் 2022 செப்டம்பர் 15 அன்று பேரறிஞர் அண்ணா பிறந்தநாளில் மதுரையில் தொடங்கப்பட்டது.',
      'தற்போது 34,000-க்கும் மேற்பட்ட பள்ளிகளில் 21 லட்சத்திற்கும் அதிகமான தொடக்கப்பள்ளி மாணவ-மாணவியருக்கு வழங்கப்படுகிறது.',
      'TNeGA உருவாக்கிய பிரத்யேக செயலி மூலம் காலை 8:15 மணிக்குள் சூடான உணவு வழங்கப்படுவதை புவிசார் புகைப்படங்கள் மூலம் உறுதி செய்கிறது.',
      'ஊட்டச்சத்து விதிமுறை: ஒரு குழந்தைக்கு தினசரி 100 கிராம் சமைத்த உணவு மற்றும் 50 கிராம் காய்கறி/பருப்பு வழங்கப்படுகிறது.',
    ],
    examinerTrapEn:
      'TNPSC Trap: Do not confuse the launch year of Mid-Day Meal Scheme (Kamarajar - 1956), Nutritious Noon Meal Scheme (MGR - 1982), and Breakfast Scheme (2022). Also, breakfast scheme applies to Classes 1-5 only, NOT up to Class 10.',
    examinerTrapTa:
      'தேர்வாணையர் பொறி: காமராஜர் மதிய உணவு (1956), எம்.ஜி.ஆர் சத்துணவு (1982) மற்றும் காலை உணவுத் திட்டம் (2022) ஆகிய ஆண்டுகளைக் குழப்பக் கூடாது. மேலும் இது 1-5 ஆம் வகுப்பு மாணவர்களுக்கு மட்டுமே பொருந்தும்.',
    isImportantPrelims: true,
    isImportantMains: true,
  },
  {
    id: 'ca-2-ramsar-wetlands',
    category: 'ENVIRONMENT',
    categoryNameEn: 'Environment & Biodiversity',
    categoryNameTa: 'சுற்றுச்சூழல் & பல்லுயிர் பாதுகாப்பு',
    titleEn: 'Tamil Nadu Leads India with 16 Ramsar Wetland Sites: Nanjarayan Tank and Kazhuveli Additions',
    titleTa: '16 ராம்சார் ஈரநிலங்களுடன் இந்தியாவில் தமிழ்நாடு முதலிடம்: நஞ்சராயன் குளம் & கழுவேலி சேர்க்கை',
    date: '17 October 2026',
    sourceCitation: 'Ministry of Environment, Forest and Climate Change (MoEFCC) / TN Forest Department',
    syllabusTag: 'Unit 1: General Science (Ecology) & Unit 3: Geography of TN',
    summaryEn:
      'Tamil Nadu has solidified its position as the state with the highest number of Ramsar sites in India, standing at 16 designated wetlands of international importance, following the additions of Nanjarayan Bird Sanctuary (Tiruppur) and Kazhuveli Bird Sanctuary (Villupuram).',
    summaryTa:
      'திருப்பூர் நஞ்சராயன் பறவைகள் சரணாலயம் மற்றும் விழுப்புரம் கழுவேலி பறவைகள் சரணாலயம் ஆகியவை ராம்சார் பட்டியலில் சேர்க்கப்பட்டதைத் தொடர்ந்து, இந்தியாவில் அதிகபட்சமாக 16 ராம்சார் தளங்களைக் கொண்டு தமிழ்நாடு முதலிடத்தில் நீடிக்கிறது.',
    corePointsEn: [
      'India currently has 85 Ramsar Sites under the 1971 Ramsar Convention on Wetlands (signed in Ramsar, Iran).',
      'Tamil Nadu ranks #1 in India with 16 sites, followed by Uttar Pradesh (10 sites).',
      'Nanjarayan Tank (Tiruppur): A historic biodiversity haven built during the Chola era on the Noyyal river basin.',
      'Kazhuveli (Villupuram): One of the largest brackish water wetlands in South India, second only to Pulicat Lake on the Coromandel coast.',
    ],
    corePointsTa: [
      '1971 ராம்சார் ஈரநில உடன்படிக்கையின் கீழ் இந்தியாவில் தற்போது மொத்தம் 85 ராம்சார் தளங்கள் உள்ளன.',
      'தமிழ்நாடு 16 தளங்களுடன் நாட்டிலேயே முதலிடத்திலும், உத்தரப் பிரதேசம் 10 தளங்களுடன் இரண்டாமிடத்திலும் உள்ளன.',
      'நஞ்சராயன் குளம் (திருப்பூர்): நொய்யல் ஆற்றுப்படுகையில் சோழர் காலத்தில் வெட்டப்பட்ட வரலாற்று சிறப்புமிக்க ஈரநிலம்.',
      'கழுவேலி (விழுப்புரம்): தென்னிந்தியாவின் இரண்டாவது பெரிய உவர்நீர் ஈரநிலம் (பழவேற்காடு ஏரிக்கு அடுத்தபடியாக).',
    ],
    examinerTrapEn:
      'TNPSC Trap: Point Calimere was the FIRST Ramsar site in Tamil Nadu (declared in 2002). All remaining 15 sites were notified between 2022 and 2024. Point Calimere is located in Nagapattinam district.',
    examinerTrapTa:
      'தேர்வாணையர் பொறி: தமிழ்நாட்டின் முதல் ராம்சார் தளம் கோடியக்கரை (பாயிண்ட் கலிமர் - 2002). மற்ற 15 தளங்கள் 2022 முதல் 2024-க்குள் அறிவிக்கப்பட்டவை.',
    isImportantPrelims: true,
    isImportantMains: true,
  },
  {
    id: 'ca-3-kulasekarapattinam-isro',
    category: 'SCIENCE_TECH',
    categoryNameEn: 'Science & ISRO Space Technology',
    categoryNameTa: 'அறிவியல் & இஸ்ரோ விண்வெளி தொழில்நுட்பம்',
    titleEn: 'ISRO Second Spaceport at Kulasekarapattinam (Thoothukudi): Strategic Trajectory Advantages',
    titleTa: 'குலசேகரப்பட்டினத்தில் இஸ்ரோவின் 2-வது ராக்கெட் ஏவுதளம்: புவியியல் முக்கியத்துவம்',
    date: '16 October 2026',
    sourceCitation: 'ISRO Space Commission Official Dossier / Department of Space',
    syllabusTag: 'Unit 1: Scientific Knowledge & Science and Technology in India',
    summaryEn:
      'The construction of India’s second commercial satellite spaceport at Kulasekarapattinam in Thoothukudi district of Tamil Nadu is advancing rapidly. The site is exclusively dedicated to Small Satellite Launch Vehicles (SSLV) developed for private and commercial payloads.',
    summaryTa:
      'தமிழ்நாட்டின் தூத்துக்குடி மாவட்டம் குலசேகரப்பட்டினத்தில் இஸ்ரோவின் இரண்டாவது ராக்கெட் ஏவுதளப் பணிகள் விரைந்து நடைபெற்று வருகின்றன. இது சிறிய ரக செயற்கைக்கோள் ஏவுவாகனங்களுக்காக (SSLV) பிரத்யேகமாக வடிவமைக்கப்படுகிறது.',
    corePointsEn: [
      'Direct Southward Trajectory: Rockets launched from Sriharikota must dogleg around Sri Lanka to reach polar orbits, consuming 15-20% extra fuel. Kulasekarapattinam allows direct southward flight without dogleg maneuver.',
      'Proximity to Equator: Located at 8.4° N, providing greater Earth rotational boost for low inclination launches.',
      'Close to ISRO Propulsion Complex (IPRC) at Mahendragiri (Tirunelveli district), minimizing transport costs of cryogenic and solid engines.',
      'Space Industrial Park: Guidance Tamil Nadu is establishing a 2,000-acre Space Park to attract global aerospace manufacturing.',
    ],
    corePointsTa: [
      'நேரடி தெற்குப் பாதை: ஸ்ரீஹரிகோட்டாவிலிருந்து ஏவப்படும் ராக்கெட்டுகள் இலங்கை மீது பறப்பதைத் தவிர்க்க வளைந்து (Dogleg maneuver) செல்ல வேண்டும், இதனால் அதிக எரிபொருள் செலவாகும். குலசேகரப்பட்டினத்திலிருந்து நேராக தெற்கு நோக்கி செலுத்தலாம்.',
      'நிலநடுக்கோட்டுக்கு அருகில்: 8.4° வடக்கு அட்சரேகையில் அமைந்திருப்பதால் பூமியின் சுழற்சி வேகத்தைப் பயன்படுத்தி அதிக எடையை சுமக்க முடியும்.',
      'மகேந்திரகிரி இஸ்ரோ உந்துவிசை வளாகம் (IPRC) அருகிலேயே இருப்பதால் இயந்திரங்களை கொண்டு செல்வது எளிது.',
      'தூத்துக்குடியில் 2,000 ஏக்கரில் விண்வெளி தொழில் பூங்காவை (Space Park) தமிழ்நாடு அரசு அமைக்கிறது.',
    ],
    examinerTrapEn:
      'TNPSC Trap: Kulasekarapattinam is in Thoothukudi district (NOT Tirunelveli). Mahendragiri propulsion complex is in Tirunelveli district. Sriharikota (Satish Dhawan Space Centre) is in Tirupati district of Andhra Pradesh.',
    examinerTrapTa:
      'தேர்வாணையர் பொறி: குலசேகரப்பட்டினம் தூத்துக்குடி மாவட்டத்தில் உள்ளது (நெல்லை அல்ல). ஆனால் மகேந்திரகிரி இஸ்ரோ வளாகம் நெல்லை மாவட்டத்தில் உள்ளது.',
    isImportantPrelims: true,
    isImportantMains: true,
  },
  {
    id: 'ca-4-fintech-city-chennai',
    category: 'ECONOMY',
    categoryNameEn: 'Economy & Industrial Growth',
    categoryNameTa: 'பொருளாதாரம் & தொழில் வளர்ச்சி',
    titleEn: 'Tamil Nadu FinTech City & Tower at Nandambakkam: Roadmap to ₹1 Trillion USD Economy',
    titleTa: 'நந்தம்பாக்கத்தில் தமிழ்நாடு நிதிநுட்ப நகரம் (FinTech City): $1 டிரில்லியன் பொருளாதார இலக்கு',
    date: '15 October 2026',
    sourceCitation: 'TIDCO (Tamil Nadu Industrial Development Corporation) / Guidance Tamil Nadu',
    syllabusTag: 'Unit 6: Indian Economy & Unit 9: Socio-Economic Growth in TN',
    summaryEn:
      'TIDCO has inaugurated Phase-1 of the FinTech Tower inside the 56-acre FinTech City at Nandambakkam, Chennai. The hub is designed to house international banking, financial services, insurtech, and blockchain enterprises to propel Tamil Nadu towards its $1 Trillion GDP target by 2030.',
    summaryTa:
      'சென்னை நந்தம்பாக்கத்தில் 56 ஏக்கரில் அமையவுள்ள நிதிநுட்ப நகரத்தில் (FinTech City) முதல் கட்டமாக "FinTech Tower"-ஐ TIDCO திறந்துள்ளது. 2030-க்குள் 1 டிரில்லியன் அமெரிக்க டாலர் பொருளாதார இலக்கை அடைய இது வழிவகுக்கும்.',
    corePointsEn: [
      'Developed by TIDCO with an investment of ₹1,000+ Crore, generating over 90,000 direct and indirect high-skilled jobs.',
      'Tamil Nadu FinTech Policy 2021 provides special capital subsidies and regulatory sandbox facilities for financial innovators.',
      'Chennai currently ranks among the top 3 SaaS (Software as a Service) capitals globally; the FinTech City bridges SaaS with banking infrastructure.',
      'State Economy status: Tamil Nadu is the second-largest state economy in India contributing ~8.8% to the National GDP.',
    ],
    corePointsTa: [
      'TIDCO மூலம் ₹1,000 கோடி முதலீட்டில் உருவாக்கப்பட்டு 90,000-க்கும் மேற்பட்ட தகவல் தொழில்நுட்ப வேலைவாய்ப்புகளை உருவாக்கும்.',
      'தமிழ்நாடு நிதிநுட்ப கொள்கை 2021 மூலம் நிதி நிறுவனங்களுக்கு சிறப்பு மானியங்களும் ரெகுலேட்டரி சாண்ட்பாக்ஸ் வசதிகளும் வழங்கப்படுகின்றன.',
      'உலகளாவிய SaaS மென்பொருள் தயாரிப்பில் சென்னை முன்னணி இடத்தில் உள்ளது.',
      'தமிழ்நாடு இந்தியாவின் 2-வது பெரிய பொருளாதார மாநிலமாக விளங்கி நாட்டின் மொத்த உள்நாட்டு உற்பத்தியில் (GDP) சுமார் 8.8% பங்களிக்கிறது.',
    ],
    examinerTrapEn:
      'TNPSC Trap: FinTech City is developed by TIDCO (Tamil Nadu Industrial Development Corporation), NOT SIPCOT or ELCOT. SIPCOT develops general industrial estates; ELCOT develops IT Parks.',
    examinerTrapTa:
      'தேர்வாணையர் பொறி: நிதிநுட்ப நகரத்தை உருவாக்கியது TIDCO நிறுவனம் ஆகும். SIPCOT அல்லது ELCOT அல்ல என்பதை நினைவில் கொள்ளவும்.',
    isImportantPrelims: true,
    isImportantMains: true,
  },
  {
    id: 'ca-5-semmozhi-keezhadi-museum',
    category: 'AWARDS_CULTURE',
    categoryNameEn: 'Culture, Heritage & Awards',
    categoryNameTa: 'பண்பாடு, பாரம்பரியம் & விருதுகள்',
    titleEn: 'Semmozhi Tamil Classical Honours & Keezhadi Museum Phase-2 Archaeological Repository',
    titleTa: 'செம்மொழித் தமிழ் விருதுகள் & கீழடி அருங்காட்சியகம் இரண்டாம் கட்ட விரிவாக்கம்',
    date: '14 October 2026',
    sourceCitation: 'Central Institute of Classical Tamil (CICT) / State Archaeological Dept',
    syllabusTag: 'Unit 8: History, Culture, Heritage and Socio-Political Movements in TN',
    summaryEn:
      'The Central Institute of Classical Tamil (செம்மொழித் தமிழாய்வு மத்திய நிறுவனம்) has conferred the Kalaignar M. Karunanidhi Classical Tamil Award, alongside the opening of Phase-2 of the world-class Keezhadi Site Museum in Sivagangai district showcasing Chettinad architecture.',
    summaryTa:
      'செம்மொழித் தமிழாய்வு மத்திய நிறுவனம் கலைஞர் மு. கருணாநிதி செம்மொழித் தமிழ் விருதை வழங்கியுள்ளது. மேலும் சிவகங்கை மாவட்டம் கீழடியில் செட்டிநாடு பாரம்பரிய பாணியில் அமைக்கப்பட்ட அருங்காட்சியகத்தின் இரண்டாம் கட்ட அரங்கம் திறக்கப்பட்டுள்ளது.',
    corePointsEn: [
      'Tamil was notified as the FIRST Classical Language (செம்மொழி) of India on 12 October 2004.',
      'The Kalaignar M. Karunanidhi Classical Tamil Award carries a cash prize of ₹10 Lakh and a citation.',
      'Keezhadi Site Museum houses over 5,600 artifacts excavated by the Tamil Nadu State Department of Archaeology across 8 phases.',
      'Carbon dating of charcoal samples from Keezhadi at Beta Analytic Lab (USA) dates the urban settlement back to 6th century BCE (580 BCE).',
    ],
    corePointsTa: [
      'இந்தியா முழுவதிலும் முதன்முதலாக 2004 அக்டோபர் 12 அன்று "செம்மொழி" அந்தஸ்து பெற்ற முதல் மொழி தமிழ் ஆகும்.',
      'கலைஞர் மு. கருணாநிதி செம்மொழித் தமிழ் விருது ₹10 லட்சம் ரொக்கப் பரிசு மற்றும் பாராட்டுச் சான்றிதழை உள்ளடக்கியது.',
      'கீழடி அருங்காட்சியகத்தில் தமிழ்நாடு தொல்லியல் துறை 8 கட்டங்களாக அகழாய்வு செய்த 5,600-க்கும் மேற்பட்ட தொல்பொருட்கள் காட்சிப்படுத்தப்பட்டுள்ளன.',
      'அமெரிக்காவின் பீட்டா அனாலிடிக் ஆய்வகத்தில் கீழடி கரிமப் பொருட்கள் கிமு 6-ஆம் நூற்றாண்டைச் (கிமு 580) சேர்ந்தவை என நிரூபிக்கப்பட்டுள்ளது.',
    ],
    examinerTrapEn:
      'TNPSC Trap: India currently recognizes 11 Classical Languages (Tamil, Sanskrit, Telugu, Kannada, Malayalam, Odia, Marathi, Bengali, Assamese, Pali, Prakrit). Tamil was the FIRST in 2004.',
    examinerTrapTa:
      'தேர்வாணையர் பொறி: இந்தியாவில் தற்போது 11 செம்மொழிகள் அங்கீகரிக்கப்பட்டுள்ளன. இதில் 2004-ல் முதன்முதலாக அறிவிக்கப்பட்டது தமிழ் மொழி.',
    isImportantPrelims: true,
    isImportantMains: true,
  },
];

export const DAILY_CURRENT_AFFAIRS_MCQS: CurrentAffairsMcq[] = [
  {
    id: 'mcq-ca-1',
    affairsId: 'ca-1-breakfast-expansion',
    questionEn:
      'Under the Chief Minister’s Breakfast Scheme in Tamil Nadu, which classes of school children are currently eligible across government and government-aided schools?',
    questionTa:
      'தமிழ்நாடு முதலமைச்சரின் காலை உணவுத் திட்டத்தின் கீழ் தற்போது அரசு மற்றும் அரசு உதவிபெறும் பள்ளிகளில் எந்த வகுப்பு மாணவர்கள் பயனடைகின்றனர்?',
    optionsEn: {
      A: 'Classes 1 to 5 only',
      B: 'Classes 1 to 8',
      C: 'Classes 1 to 10',
      D: 'Pre-KG to Class 3 only',
      E: 'Answer not known',
    },
    optionsTa: {
      A: '1 முதல் 5 ஆம் வகுப்பு வரை மட்டுமே',
      B: '1 முதல் 8 ஆம் வகுப்பு வரை',
      C: '1 முதல் 10 ஆம் வகுப்பு வரை',
      D: 'முன்-பருவப் பள்ளி முதல் 3 ஆம் வகுப்பு வரை',
      E: 'விடை தெரியவில்லை',
    },
    correctOption: 'A',
    explanationEn:
      'The Chief Minister’s Breakfast Scheme covers primary school students from Classes 1 to 5 only. It was first launched in Madurai in 2022 and has now been expanded to government-aided primary schools.',
    explanationTa:
      'முதலமைச்சரின் காலை உணவுத் திட்டம் 1 முதல் 5 ஆம் வகுப்பு வரை பயிலும் தொடக்கப்பள்ளி மாணவ-மாணவியருக்கு மட்டுமே பொருந்தும். இது 2022-ல் மதுரையில் தொடங்கப்பட்டு விரிவுபடுத்தப்பட்டுள்ளது.',
    citation: 'DIPR Tamil Nadu G.O. (Ms) No. 42 / Social Welfare Dept',
  },
  {
    id: 'mcq-ca-2',
    affairsId: 'ca-2-ramsar-wetlands',
    questionEn:
      'As of 2026, which Indian State has the highest number of Ramsar Wetland sites of international importance?',
    questionTa:
      '2026-ஆம் ஆண்டு நிலவரப்படி, இந்தியாவில் சர்வதேச முக்கியத்துவம் வாய்ந்த அதிக எண்ணிக்கையிலான ராம்சார் ஈரநிலங்களைக் கொண்டுள்ள மாநிலம் எது?',
    optionsEn: {
      A: 'Uttar Pradesh (10 sites)',
      B: 'Tamil Nadu (16 sites)',
      C: 'Kerala (8 sites)',
      D: 'Gujarat (9 sites)',
      E: 'Answer not known',
    },
    optionsTa: {
      A: 'உத்தரப் பிரதேசம் (10 தளங்கள்)',
      B: 'தமிழ்நாடு (16 தளங்கள்)',
      C: 'கேரளா (8 தளங்கள்)',
      D: 'குஜராத் (9 தளங்கள்)',
      E: 'விடை தெரியவில்லை',
    },
    correctOption: 'B',
    explanationEn:
      'Tamil Nadu holds the highest number of Ramsar sites in India with 16 sites (including Nanjarayan Tank and Kazhuveli), followed by Uttar Pradesh with 10 sites.',
    explanationTa:
      'நஞ்சராயன் குளம் மற்றும் கழுவேலி சேர்க்கப்பட்டதைத் தொடர்ந்து, தமிழ்நாடு 16 ராம்சார் தளங்களுடன் நாட்டிலேயே முதலிடத்தில் உள்ளது. உத்தரப் பிரதேசம் 10 தளங்களுடன் இரண்டாமிடத்தில் உள்ளது.',
    citation: 'MoEFCC Ramsar Convention Directory 2026',
  },
  {
    id: 'mcq-ca-3',
    affairsId: 'ca-3-kulasekarapattinam-isro',
    questionEn:
      'What is the primary scientific and fuel-efficiency advantage of launching SSLVs from Kulasekarapattinam compared to Sriharikota?',
    questionTa:
      'ஸ்ரீஹரிகோட்டாவோடு ஒப்பிடும்போது குலசேகரப்பட்டினத்திலிருந்து சிறிய ரக செயற்கைக்கோள்களை (SSLV) ஏவுவதன் முதன்மை அறிவியல் சாதகம் என்ன?',
    optionsEn: {
      A: 'It avoids the dogleg maneuver around Sri Lanka for polar launches, saving fuel and payload capacity',
      B: 'It allows westward launches against the Earth rotation',
      C: 'It uses zero solid rocket fuel boosters',
      D: 'It is built entirely underwater',
      E: 'Answer not known',
    },
    optionsTa: {
      A: 'துருவப் பாதையில் ஏவும் போது இலங்கை மீது பறப்பதைத் தவிர்க்க வளைந்து செல்லும் (Dogleg) பாதை தேவையில்லை, இதனால் எரிபொருள் மிச்சமாகும்',
      B: 'பூமியின் சுழற்சிக்கு எதிராக மேற்கு நோக்கி ஏவ முடியும்',
      C: 'திட எரிபொருள் உந்துசக்தி முற்றிலும் தேவைப்படாது',
      D: 'முழுக்க முழுக்க கடலுக்கு அடியில் கட்டப்பட்டுள்ளது',
      E: 'விடை தெரியவில்லை',
    },
    correctOption: 'A',
    explanationEn:
      'Rockets launched from Sriharikota must fly eastward and curve around Sri Lanka (dogleg maneuver) to avoid flying over foreign airspace. Kulasekarapattinam allows a direct southward flight path into polar orbit without fuel-wasting turns.',
    explanationTa:
      'ஸ்ரீஹரிகோட்டாவிலிருந்து புறப்படும் ராக்கெட்டுகள் இலங்கை வான்வெளியைத் தவிர்க்க வளைந்து (Dogleg) செல்ல வேண்டும். ஆனால் குலசேகரப்பட்டினத்திலிருந்து நேரடியாக தெற்கு நோக்கி துருவப் பாதையில் செலுத்த முடியும்.',
    citation: 'ISRO Spaceport Strategic Blueprint / Dept of Space',
  },
  {
    id: 'mcq-ca-4',
    affairsId: 'ca-4-fintech-city-chennai',
    questionEn:
      'Which Tamil Nadu State public enterprise is responsible for developing the 56-acre FinTech City at Nandambakkam, Chennai?',
    questionTa:
      'சென்னை நந்தம்பாக்கத்தில் 56 ஏக்கரில் நிதிநுட்ப நகரத்தை (FinTech City) உருவாக்கி நிர்வகிக்கும் தமிழ்நாடு அரசு நிறுவனம் எது?',
    optionsEn: {
      A: 'SIPCOT (State Industries Promotion Corporation of Tamil Nadu)',
      B: 'TIDCO (Tamil Nadu Industrial Development Corporation)',
      C: 'ELCOT (Electronics Corporation of Tamil Nadu)',
      D: 'TANSIDCO (Tamil Nadu Small Industries Development Corporation)',
      E: 'Answer not known',
    },
    optionsTa: {
      A: 'சிப்காட் (SIPCOT)',
      B: 'டிட்கோ (TIDCO)',
      C: 'எல்காட் (ELCOT)',
      D: 'டான்சிட்கோ (TANSIDCO)',
      E: 'விடை தெரியவில்லை',
    },
    correctOption: 'B',
    explanationEn:
      'TIDCO (Tamil Nadu Industrial Development Corporation) is the nodal agency for developing FinTech City at Nandambakkam. SIPCOT focuses on industrial complexes, while ELCOT focuses on IT parks.',
    explanationTa:
      'நந்தம்பாக்கம் நிதிநுட்ப நகரத்தை உருவாக்கிய முதன்மை அரசு முகமை TIDCO (தமிழ்நாடு தொழில் வளர்ச்சி நிறுவனம்) ஆகும். சிப்காட் பொதுத் தொழில் பூங்காக்களையும், எல்காட் ஐடி பூங்காக்களையும் உருவாக்குகின்றன.',
    citation: 'TIDCO FinTech City Masterplan 2026',
  },
  {
    id: 'mcq-ca-5',
    affairsId: 'ca-5-semmozhi-keezhadi-museum',
    questionEn:
      'On which date was Tamil officially notified as the first Classical Language (செம்மொழி) of India?',
    questionTa:
      'இந்தியா முழுவதிலும் தமிழ் முதன்முதலாக எந்தத் தேதியில் அதிகாரப்பூர்வமாக "செம்மொழி" என அறிவிக்கப்பட்டது?',
    optionsEn: {
      A: '12 October 2004',
      B: '15 September 2006',
      C: '26 January 1950',
      D: '1 November 1956',
      E: 'Answer not known',
    },
    optionsTa: {
      A: '12 அக்டோபர் 2004',
      B: '15 செப்டம்பர் 2006',
      C: '26 ஜனவரி 1950',
      D: '1 நவம்பர் 1956',
      E: 'விடை தெரியவில்லை',
    },
    correctOption: 'A',
    explanationEn:
      'Tamil was notified as the first Classical Language of India on 12 October 2004. As of 2026, 11 languages have been recognized with classical status in India.',
    explanationTa:
      'இந்தியாவில் முதல் செம்மொழியாக தமிழ் 2004 அக்டோபர் 12 அன்று அறிவிக்கப்பட்டது. தற்போது இந்தியாவில் மொத்தம் 11 செம்மொழிகள் உள்ளன.',
    citation: 'Government of India Gazette Notification / CICT Chennai',
  },
];
