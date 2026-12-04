/**
 * ASPIRE1 — TAMIL NADU 38 DISTRICTS & TNGIS GEOGRAPHIC PROFILES
 * 
 * Statutory repository of Tamil Nadu's 38 administrative districts,
 * Geographical Indications (GI Tags), Ramsar wetland sites, tiger reserves,
 * industrial clusters, river basins, and revenue divisions for TNPSC Unit 3 & 9.
 */

export type DistrictZone = 'NORTHERN' | 'WESTERN' | 'CENTRAL' | 'SOUTHERN' | 'CAUVERY_DELTA';

export interface DistrictProfile {
  id: string;
  nameEn: string;
  nameTa: string;
  zone: DistrictZone;
  formationYear: number;
  bifurcatedFromEn: string;
  bifurcatedFromTa: string;
  headquartersEn: string;
  headquartersTa: string;
  revenueDivisionsCount: number;
  taluksCount: number;
  areaSqKm: number;
  majorRiversEn: string[];
  majorRiversTa: string[];
  giTagsEn: string[];
  giTagsTa: string[];
  ramsarWetlandsEn: string[];
  ramsarWetlandsTa: string[];
  protectedAreasEn: string[];
  protectedAreasTa: string[];
  industrialClustersEn: string[];
  industrialClustersTa: string[];
  signatureCropsEn: string[];
  signatureCropsTa: string[];
  tnpscExamPointersEn: string[];
  tnpscExamPointersTa: string[];
}

export interface TnGisOverview {
  totalDistricts: number;
  totalGiTags: number;
  totalRamsarSites: number;
  totalTigerReserves: number;
  totalBiosphereReserves: number;
  newestDistricts: {
    number: number;
    nameEn: string;
    nameTa: string;
    parentDistrictEn: string;
    parentDistrictTa: string;
    bifurcationDate: string;
  }[];
}

export interface DistrictQuizQuestion {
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
  syllabusTopic: string;
}

export const TN_GIS_OVERVIEW: TnGisOverview = {
  totalDistricts: 38,
  totalGiTags: 60, // Tamil Nadu leads all Indian states in Geographical Indications
  totalRamsarSites: 16, // Tamil Nadu leads India with 16 designated Ramsar Wetlands
  totalTigerReserves: 5,
  totalBiosphereReserves: 3,
  newestDistricts: [
    {
      number: 38,
      nameEn: 'Mayiladuthurai',
      nameTa: 'மயிலாடுதுறை',
      parentDistrictEn: 'Nagapattinam',
      parentDistrictTa: 'நாகப்பட்டினம்',
      bifurcationDate: '24.03.2020 (Notified) / 28.12.2020 (Inaugurated)',
    },
    {
      number: 37,
      nameEn: 'Chengalpattu',
      nameTa: 'செங்கல்பட்டு',
      parentDistrictEn: 'Kanchipuram',
      parentDistrictTa: 'காஞ்சிபுரம்',
      bifurcationDate: '29.11.2019',
    },
    {
      number: 36,
      nameEn: 'Tenkasi',
      nameTa: 'தென்காசி',
      parentDistrictEn: 'Tirunelveli',
      parentDistrictTa: 'திருநெல்வேலி',
      bifurcationDate: '22.11.2019',
    },
    {
      number: 35,
      nameEn: 'Ranipet',
      nameTa: 'இராணிப்பேட்டை',
      parentDistrictEn: 'Vellore',
      parentDistrictTa: 'வேலூர்',
      bifurcationDate: '28.11.2019',
    },
    {
      number: 34,
      nameEn: 'Tirupattur',
      nameTa: 'திருப்பத்தூர்',
      parentDistrictEn: 'Vellore',
      parentDistrictTa: 'வேலூர்',
      bifurcationDate: '28.11.2019',
    },
    {
      number: 33,
      nameEn: 'Kallakurichi',
      nameTa: 'கள்ளக்குறிச்சி',
      parentDistrictEn: 'Viluppuram',
      parentDistrictTa: 'விழுப்புரம்',
      bifurcationDate: '26.11.2019',
    },
  ],
};

export const TN_DISTRICT_PROFILES: DistrictProfile[] = [
  {
    id: 'mayiladuthurai',
    nameEn: 'Mayiladuthurai (38th District)',
    nameTa: 'மயிலாடுதுறை (38-வது மாவட்டம்)',
    zone: 'CAUVERY_DELTA',
    formationYear: 2020,
    bifurcatedFromEn: 'Bifurcated from Nagapattinam as the 38th district of Tamil Nadu',
    bifurcatedFromTa: 'நாகப்பட்டினம் மாவட்டத்திலிருந்து பிரிக்கப்பட்ட தமிழகத்தின் 38-வது மாவட்டம்',
    headquartersEn: 'Mayiladuthurai',
    headquartersTa: 'மயிலாடுதுறை',
    revenueDivisionsCount: 2, // Mayiladuthurai, Sirkazhi
    taluksCount: 4, // Mayiladuthurai, Sirkazhi, Tharangambadi, Kuthalam
    areaSqKm: 1172,
    majorRiversEn: ['Cauvery', 'Kollidam', 'Arasalar'],
    majorRiversTa: ['காவிரி', 'கொள்ளிடம்', 'அரசலாறு'],
    giTagsEn: ['Thirubuvanam Silk Saree (shared craft zone)'],
    giTagsTa: ['திருபுவனம் பட்டுச் சேலை (அருகமை உற்பத்தி மண்டலம்)'],
    ramsarWetlandsEn: [],
    ramsarWetlandsTa: [],
    protectedAreasEn: ['Poompuhar Coastal Heritage Corridor', 'Kazhuveli coastal eco-zone extension'],
    protectedAreasTa: ['பூம்புகார் கடற்கரை தொல்லியல் மண்டலம்'],
    industrialClustersEn: ['Agriculture-allied milling', 'Handloom weaving clusters', 'Fisheries & Marine cold storage'],
    industrialClustersTa: ['விவசாயம் சார்ந்த நெல் ஆலைகள்', 'கைத்தறி நெசவு', 'கடல்சார் மீன் பதப்படுத்துதல்'],
    signatureCropsEn: ['Paddy (Kuruvai & Samba)', 'Pulses (Blackgram, Greengram)', 'Coconut'],
    signatureCropsTa: ['நெல் (குறுவை, சம்பா)', 'பயறு வகைகள் (உளுந்து, பாசிப்பயறு)', 'தென்னை'],
    tnpscExamPointersEn: [
      'Tamil Nadu\'s 38th and newest district, formed in 2020 during the reorganization of Nagapattinam.',
      'Home to Danish Fort (Fort Dansborg) in Tharangambadi (Tranquebar), where Bartholomew Ziegenbalg set up India\'s first printing press in 1712.',
      'Poompuhar (Kaveripoompattinam), the ancient Chola port celebrated in Silappadikaram, is in Sirkazhi taluk.'
    ],
    tnpscExamPointersTa: [
      'தமிழகத்தின் 38-வது மற்றும் புதிய மாவட்டம்; 2020-ல் நாகப்பட்டினத்தைப் பிரித்து உருவாக்கப்பட்டது.',
      'சீகன் பால்க் 1712-ல் இந்தியாவின் முதல் அச்சுக்கூடத்தை நிறுவிய தரங்கம்பாடி (டேனிஷ் கோட்டை) இம்மாவட்டத்தில் உள்ளது.',
      'சிலப்பதிகாரம் பாடும் சோழர்களின் பண்டைய துறைமுகமான பூம்புகார் (காவேரிப்பூம்பட்டினம்) சீர்காழி வட்டத்தில் உள்ளது.'
    ]
  },
  {
    id: 'chengalpattu',
    nameEn: 'Chengalpattu (37th District)',
    nameTa: 'செங்கல்பட்டு (37-வது மாவட்டம்)',
    zone: 'NORTHERN',
    formationYear: 2019,
    bifurcatedFromEn: 'Bifurcated from Kanchipuram on 29.11.2019',
    bifurcatedFromTa: 'காஞ்சிபுரம் மாவட்டத்திலிருந்து 29.11.2019 அன்று பிரிக்கப்பட்டது',
    headquartersEn: 'Chengalpattu',
    headquartersTa: 'செங்கல்பட்டு',
    revenueDivisionsCount: 3, // Chengalpattu, Madurantakam, Tambaram
    taluksCount: 8, // Chengalpattu, Kancheepuram-border, Madurantakam, Cheyyur, Tiruporur, Tambaram, Pallavaram, Vandalur
    areaSqKm: 2945,
    majorRiversEn: ['Palar', 'Cheyyar'],
    majorRiversTa: ['பாலாறு', 'செய்யாறு'],
    giTagsEn: ['Mamallapuram Stone Sculptures (மாமல்லபுரம் கற்சிற்பங்கள்)'],
    giTagsTa: ['மாமல்லபுரம் கற்சிற்பங்கள்'],
    ramsarWetlandsEn: ['Karikili Bird Sanctuary (Ramsar Site #2022)', 'Vedanthangal Bird Sanctuary (Ramsar Site #2022)'],
    ramsarWetlandsTa: ['காரிகிளி பறவைகள் சரணாலயம் (ராம்சார் 2022)', 'வேடந்தாங்கல் பறவைகள் சரணாலயம் (ராம்சார் 2022)'],
    protectedAreasEn: ['Vedanthangal Bird Sanctuary (India\'s oldest water bird sanctuary 1798)', 'Arignar Anna Zoological Park (Vandalur Zoo - India\'s largest zoo)'],
    protectedAreasTa: ['வேடந்தாங்கல் பறவைகள் சரணாலயம் (இந்தியாவின் மிகப்பழமையான பறவைகள் சரணாலயம் 1798)', 'அறிஞர் அண்ணா உயிரியல் பூங்கா (வண்டலூர்)'],
    industrialClustersEn: ['Mahindra World City SEZ', 'MEPZ SEZ (Tambaram)', 'Automobile & Electronics manufacturing corridor'],
    industrialClustersTa: ['மகேந்திரா வேர்ல்டு சிட்டி SEZ', 'தாம்பரம் MEPZ சிறப்புப் பொருளாதார மண்டலம்', 'வாகன & எலக்ட்ரானிக்ஸ் தொழிற்பேட்டைகள்'],
    signatureCropsEn: ['Paddy', 'Groundnut', 'Sugarcane', 'Casuarina'],
    signatureCropsTa: ['நெல்', 'நிலக்கடலை', 'கரும்பு', 'சவுக்கு'],
    tnpscExamPointersEn: [
      'Houses TWO Ramsar Wetlands: Vedanthangal Bird Sanctuary and Karikili Bird Sanctuary.',
      'UNESCO World Heritage Site: Group of Monuments at Mahabalipuram (Shore Temple, Pancha Rathas, Arjuna\'s Penance).',
      'Arignar Anna Zoological Park in Vandalur is the first public zoo in India (established in 1855, shifted to Vandalur in 1985).'
    ],
    tnpscExamPointersTa: [
      'வேடந்தாங்கல் மற்றும் காரிகிளி ஆகிய இரண்டு சர்வதேச ராம்சார் சதுப்புநிலத் தளங்களைக் கொண்டுள்ளது.',
      'யுனெஸ்கோ உலக பாரம்பரிய சின்னமான மாமல்லபுரம் குடைவரைக் கோயில்கள் இம்மாவட்டத்தில் உள்ளன.',
      'வண்டலூர் அறிஞர் அண்ணா உயிரியல் பூங்கா இந்தியாவின் முதல் பொது உயிரியல் பூங்காவாகும் (1855-ல் தோற்றம்).'
    ]
  },
  {
    id: 'tenkasi',
    nameEn: 'Tenkasi (36th District)',
    nameTa: 'தென்காசி (36-வது மாவட்டம்)',
    zone: 'SOUTHERN',
    formationYear: 2019,
    bifurcatedFromEn: 'Bifurcated from Tirunelveli on 22.11.2019',
    bifurcatedFromTa: 'திருநெல்வேலி மாவட்டத்திலிருந்து 22.11.2019 அன்று பிரிக்கப்பட்டது',
    headquartersEn: 'Tenkasi',
    headquartersTa: 'தென்காசி',
    revenueDivisionsCount: 2, // Tenkasi, Sankarankovil
    taluksCount: 8, // Tenkasi, Sengottai, Kadayanallur, Sivagiri, Sankarankovil, Tiruvengadam, Alangulam, Veerakeralampudur
    areaSqKm: 2916,
    majorRiversEn: ['Chittar', 'Hariharanadhi', 'Karunaiyaru'],
    majorRiversTa: ['சிற்றாறு', 'ஹரிஹரநதி', 'கருணையaru'],
    giTagsEn: ['Veeravanallur Chedi Butta Saree (shared weaving corridor)'],
    giTagsTa: ['வீரவநல்லூர் செடி புட்டா சேலை'],
    ramsarWetlandsEn: [],
    ramsarWetlandsTa: [],
    protectedAreasEn: ['Courtallam Eco-zone', 'Western Ghats Biodiversity Reserve', 'Kalakkad Mundanthurai Buffer'],
    protectedAreasTa: ['குற்றாலம் சூழலியல் மண்டலம்', 'மேற்குத் தொடர்ச்சி மலை பல்லுயிர் வளம்'],
    industrialClustersEn: ['Wind energy farming (Shenkottai gap)', 'Handloom & Powerloom (Sankarankovil)', 'Agro-processing'],
    industrialClustersTa: ['செங்கோட்டை கணவாய் காற்றுாலை மின் உற்பத்தி', 'சங்கரன்கோவில் விசைத்தறி', 'வேளாண் பதப்படுத்துதல்'],
    signatureCropsEn: ['Paddy', 'Banana', 'Mango (Sengottai Neelam)', 'Spices (Cardamom, Pepper)'],
    signatureCropsTa: ['நெல்', 'வாழை', 'செங்கோட்டை மாம்பழம்', 'ஏலக்காய், மிளகு'],
    tnpscExamPointersEn: [
      'Known as the "Spa of South India" owing to Courtallam waterfalls enriched by herbal mineral waters.',
      'Shenkottai Gap in the Western Ghats serves as a major trade and transit conduit linking Tamil Nadu to Kollam/Kerala.',
      'Kasi Viswanathar Temple at Tenkasi was built by Pandya King Arikesari Parakrama Pandya in the 15th century.'
    ],
    tnpscExamPointersTa: [
      'மூலிகை நீர் வழியும் குற்றால அருவிகள் உள்ளதால் ‘தென்னிந்தியாவின் ஸ்பா’ (Spa of South India) என அழைக்கப்படுகிறது.',
      'செங்கோட்டை கணவாய் தமிழகத்தையும் கேரளாவின் கொல்லம் பகுதியையும் இணைக்கும் முக்கிய போக்குவரத்துப் பாதையாகும்.',
      'தென்காசி காசி விஸ்வநாதர் கோயில் 15-ஆம் நூற்றாண்டில் பராக்கிரம பாண்டிய மன்னரால் கட்டப்பட்டது.'
    ]
  },
  {
    id: 'ranipet',
    nameEn: 'Ranipet (35th District)',
    nameTa: 'இராணிப்பேட்டை (35-வது மாவட்டம்)',
    zone: 'NORTHERN',
    formationYear: 2019,
    bifurcatedFromEn: 'Bifurcated from Vellore on 28.11.2019',
    bifurcatedFromTa: 'வேலூர் மாவட்டத்திலிருந்து 28.11.2019 அன்று பிரிக்கப்பட்டது',
    headquartersEn: 'Ranipet',
    headquartersTa: 'இராணிப்பேட்டை',
    revenueDivisionsCount: 2, // Ranipet, Arakkonam
    taluksCount: 6, // Walajah, Arcot, Ranipet, Nemili, Arakkonam, Kalavai
    areaSqKm: 2234,
    majorRiversEn: ['Palar'],
    majorRiversTa: ['பாலாறு'],
    giTagsEn: ['Sholinghur Jaggery / Nattu Sakkarai (under consideration)'],
    giTagsTa: ['சோளிங்கர் நாட்டுச் சர்க்கரை'],
    ramsarWetlandsEn: [],
    ramsarWetlandsTa: [],
    protectedAreasEn: ['Palar River Basin Aquifer recharge zone', 'Sholinghur Hill Reserve'],
    protectedAreasTa: ['பாலாற்று நிலத்தடி நீர் மறுஊட்ட மண்டலம்', 'சோளிங்கர் வனப் பகுதி'],
    industrialClustersEn: ['SIPCOT Ranipet Leather Tannery Cluster (India\'s largest finished leather export hub)', 'BHEL Boiler Auxiliaries Plant', 'Arakkonam INS Rajali Naval Air Station'],
    industrialClustersTa: ['சிப்காட் தோல் பதனிடும் மற்றும் ஏற்றுமதி தொழிற்பேட்டை', 'BHEL பாய்லர் ஆக்ஸ்லியரி உற்பத்தி ஆலை', 'அரக்கோணம் INS ராஜாளி கடற்படை விமானத் தளம்'],
    signatureCropsEn: ['Paddy', 'Sugarcane', 'Groundnut', 'Banana'],
    signatureCropsTa: ['நெல்', 'கரும்பு', 'நிலக்கடலை', 'வாழை'],
    tnpscExamPointersEn: [
      'Ranipet is India\'s top exporter of finished leather products and footwear components.',
      'Arakkonam houses INS Rajali, the premier long-range maritime reconnaissance naval air station of the Indian Navy.',
      'Arcot, located in this district, was the historic capital of the Carnatic Nawabs during the 18th century Anglo-French Carnatic Wars.'
    ],
    tnpscExamPointersTa: [
      'இந்தியாவின் முன்னணி தோல் பதனிடுதல் மற்றும் காலணி ஏற்றுமதி தொழிற்பேட்டையான சிப்காட் ராணிப்பேட்டையில் உள்ளது.',
      'இந்தியக் கடற்படையின் மிக நீண்ட தொலைவு கண்காணிப்பு விமானத் தளமான INS ராஜாளி அரக்கோணத்தில் அமைந்துள்ளது.',
      '18-ஆம் நூற்றாண்டு கர்நாடகப் போர்களின் மையப்புள்ளியான கர்நாடக நவாப்களின் தலைநகரம் ஆற்காடு இம்மாவட்டத்தில் உள்ளது.'
    ]
  },
  {
    id: 'madurai',
    nameEn: 'Madurai (Cultural Capital of Tamil Nadu)',
    nameTa: 'மதுரை (தமிழகத்தின் பண்பாட்டுத் தலைநகர்)',
    zone: 'SOUTHERN',
    formationYear: 1801,
    bifurcatedFromEn: 'Original historic district; Dindigul was bifurcated in 1985 and Theni in 1996',
    bifurcatedFromTa: 'பண்டைய முதன்மை மாவட்டம்; 1985-ல் திண்டுக்கல்லும், 1996-ல் தேனியும் பிரிக்கப்பட்டன',
    headquartersEn: 'Madurai',
    headquartersTa: 'மதுரை',
    revenueDivisionsCount: 3, // Madurai, Melur, Thiruparankundram
    taluksCount: 11,
    areaSqKm: 3741,
    majorRiversEn: ['Vaigai'],
    majorRiversTa: ['வைகை'],
    giTagsEn: ['Madurai Malli (மல்லிகைப் பூ)', 'Madurai Sungudi Saree (சுங்குடிச் சேலை)', 'Sholavandan Betel Leaf (சோழவந்தான் வெற்றிலை)'],
    giTagsTa: ['மதுரை மல்லி', 'மதுரை சுங்குடிச் சேலை', 'சோழவந்தான் வெற்றிலை'],
    ramsarWetlandsEn: [],
    ramsarWetlandsTa: [],
    protectedAreasEn: ['Keezhadi Archaeological Cluster (ancient Sangam Vaigai Civilization on Madurai-Sivagangai border)'],
    protectedAreasTa: ['கீழடி தொல்லியல் களம் (பண்டைய வைகை நதிக்கரை நாகரிகம்)'],
    industrialClustersEn: ['Kappalur Industrial Estate', 'TVS Auto Component Manufacturing Hub', 'Handloom & Textile Clusters', 'Information Technology ELCOT Vadapalanji SEZ'],
    industrialClustersTa: ['கப்பலூர் தொழிற்பேட்டை', 'TVS வாகன உதிரிபாக ஆலைகள்', 'கைத்தறி & சுங்குடி ஜவுளி', 'வடபழஞ்சி எல்காட் ஐடி பூங்கா'],
    signatureCropsEn: ['Paddy', 'Jasmine (Madurai Malli)', 'Cotton', 'Millets', 'Pulses'],
    signatureCropsTa: ['நெல்', 'மல்லிகை', 'பருத்தி', 'சிறு தானியங்கள்', 'பயறு வகைகள்'],
    tnpscExamPointersEn: [
      'Known as Thoonga Nagaram (City That Never Sleeps), Malligai Maanagar, and Kadambavanam.',
      'Held the ancient Third Tamil Sangam (கடைச்சங்கம்) under the patronage of the Pandya kings.',
      'Site where Mahatma Gandhi made the historic decision to adopt the loincloth attire on 22 September 1921.'
    ],
    tnpscExamPointersTa: [
      'தூங்கா நகரம், மல்லிகை மாநகர், நான்மாடக்கூடல், கடம்பவனம் என பல பெயர்களால் அழைக்கப்படுகிறது.',
      'பாண்டிய மன்னர்களின் ஆதரவுடன் மூன்றாம் தமிழ்ச் சங்கம் நடைபெற்ற வரலாற்றுத் தளம்.',
      'மகாத்மா காந்தி 1921 செப்டம்பர் 22 அன்று தனது வேட்டி-சட்டை ஆடையைத் துறந்து அரை ஆடைக்கு மாறிய வரலாற்றுத் தளம்.'
    ]
  },
  {
    id: 'thanjavur',
    nameEn: 'Thanjavur (Rice Bowl of Tamil Nadu)',
    nameTa: 'தஞ்சாவூர் (தமிழகத்தின் நெற்களஞ்சியம்)',
    zone: 'CAUVERY_DELTA',
    formationYear: 1801,
    bifurcatedFromEn: 'Historic delta district; Pudukkottai split in 1974, Nagapattinam & Tiruvarur split in 1991 & 1997',
    bifurcatedFromTa: 'முதன்மை டெல்டா மாவட்டம்; புதுக்கோட்டை, நாகப்பட்டினம், திருவாரூர் ஆகியவை பிரிக்கப்பட்டன',
    headquartersEn: 'Thanjavur',
    headquartersTa: 'தஞ்சாவூர்',
    revenueDivisionsCount: 3, // Thanjavur, Kumbakonam, Pattukkottai
    taluksCount: 9,
    areaSqKm: 3411,
    majorRiversEn: ['Cauvery', 'Vennar', 'Vettar', 'Kallanai Canal'],
    majorRiversTa: ['காவிரி', 'வெண்ணாறு', 'வெட்டாறு', 'கல்லணைக் கால்வாய்'],
    giTagsEn: ['Thanjavur Doll (தஞ்சாவூர் தலையாட்டி பொம்மை)', 'Thanjavur Art Plate (கலைத்தட்டு)', 'Thanjavur Paintings (தஞ்சாவூர் ஓவியங்கள்)', 'Swamimalai Bronze Icons (சுவாமிமலை வெண்கலச் சிலைகள்)', 'Nachiarkoil Kuthuvilakku (நாச்சியார்கோவில் விளக்கு)', 'Thanjavur Pith Work (நெட்டி வேலைப்பாடு)'],
    giTagsTa: ['தஞ்சாவூர் தலையாட்டி பொம்மை', 'தஞ்சாவூர் கலைத்தட்டு', 'தஞ்சாவூர் ஓவியங்கள்', 'சுவாமிமலை வெண்கலச் சிலைகள்', 'நாச்சியார்கோவில் குத்துவிளக்கு', 'தஞ்சாவூர் நெட்டி வேலை'],
    ramsarWetlandsEn: [],
    ramsarWetlandsTa: [],
    protectedAreasEn: ['Kallanai (Grand Anicut) built by Karikala Chola (2nd century CE - world\'s oldest functional water diversion structure)'],
    protectedAreasTa: ['கரிகால் சோழன் கட்டிய கல்லணை (கி.பி. 2-ஆம் நூற்றாண்டு - உலகின் பழமையான நீர் பாசன அணை)'],
    industrialClustersEn: ['Tamil Nadu Rice Research Institute (TRRI, Aduthurai)', 'Indian Institute of Food Processing Technology (IIFPT)', 'Handicrafts & Bronze casting hubs'],
    industrialClustersTa: ['ஆடுதுறை தமிழ்நாடு நெல் ஆராய்ச்சி நிலையம் (TRRI)', 'இந்திய உணவு பதப்படுத்தும் தொழில்நுட்பக் கழகம் (IIFPT)', 'சுவாமிமலை சிற்ப ஆலைகள்'],
    signatureCropsEn: ['Paddy (Kuruvai, Samba, Thaladi)', 'Coconut', 'Sugarcane', 'Banana'],
    signatureCropsTa: ['நெல் (குறுவை, சம்பா, தாளடி)', 'தென்னை', 'கரும்பு', 'வாழை'],
    tnpscExamPointersEn: [
      'Brihadisvara Temple (Peruvudaiyar Kovil), built by Raja Raja Chola I in 1010 CE, is a UNESCO World Heritage Site.',
      'Highest concentration of registered GI Tags for handicrafts in a single district (6 GI tags).',
      'Kallanai (Grand Anicut) built by Karikalan across Cauvery is the oldest dam still in active agricultural operation.'
    ],
    tnpscExamPointersTa: [
      'கி.பி. 1010-ல் முதலாம் இராஜராஜ சோழனால் கட்டப்பட்ட பிரகதீஸ்வரர் ஆலயம் (பெரிய கோவில்) யுனெஸ்கோ உலக பாரம்பரிய சின்னமாகும்.',
      'தமிழகத்திலேயே அதிக கைவினைப் புவிசார் குறியீடுகளைக் (6 GI Tags) கொண்ட மாவட்டம்.',
      'கரிகாலன் கட்டிய கல்லணை இன்றளவும் விவசாயப் பயன்பாட்டில் உள்ள உலகின் மிகப்பழமையான அணையாகும்.'
    ]
  },
  {
    id: 'coimbatore',
    nameEn: 'Coimbatore (Manchester of South India)',
    nameTa: 'கோயம்புத்தூர் (தென்னிந்தியாவின் மான்செஸ்டர்)',
    zone: 'WESTERN',
    formationYear: 1804,
    bifurcatedFromEn: 'Historic Kongu district; Nilgiris split in 1868, Erode in 1979, and Tiruppur in 2009',
    bifurcatedFromTa: 'கொங்கு மண்டல மாவட்டம்; நீலகிரி, ஈரோடு, திருப்பூர் ஆகியவை பிரிக்கப்பட்டன',
    headquartersEn: 'Coimbatore',
    headquartersTa: 'கோயம்புத்தூர்',
    revenueDivisionsCount: 3, // Coimbatore North, Coimbatore South, Pollachi
    taluksCount: 11,
    areaSqKm: 4723,
    majorRiversEn: ['Noyyal', 'Bhavani', 'Aliyar', 'Amaravathi'],
    majorRiversTa: ['நொய்யல்', 'பவானி', 'ஆழியாறு', 'அமராவதி'],
    giTagsEn: ['Coimbatore Wet Grinder (கோயம்புத்தூர் வெட் கிரைண்டர்)', 'Kovai Kora Cotton Saree (கோவை கோரா காட்டன் சேலை)'],
    giTagsTa: ['கோயம்புத்தூர் வெட் கிரைண்டர்', 'கோவை கோரா காட்டன் சேலை'],
    ramsarWetlandsEn: [],
    ramsarWetlandsTa: [],
    protectedAreasEn: ['Anamalai Tiger Reserve (formerly Indira Gandhi Wildlife Sanctuary)', 'Topslip Eco-tourism Zone'],
    protectedAreasTa: ['ஆனைமலை புலிகள் காப்பகம்', 'டாப் ஸ்லிப் சூழலியல் சுற்றுலா மண்டலம்'],
    industrialClustersEn: ['Textile Spinning Mills & Machinery Hub', 'Pump & Motor Manufacturing (supplies 40% of India\'s motors)', 'Auto Components & Precision Engineering', 'TIDEL Park Coimbatore'],
    industrialClustersTa: ['ஜவுளி நூற்பாலைகள் மற்றும் இயந்திரங்கள்', 'மோட்டார் & பம்ப் தயாரிப்பு (இந்தியாவின் 40% மோட்டார்கள்)', 'வாகன உதிரிபாகங்கள்', 'டைடல் பார்க் கோயம்புத்தூர்'],
    signatureCropsEn: ['Cotton', 'Tea', 'Coconut (Pollachi)', 'Sugarcane', 'Vegetables'],
    signatureCropsTa: ['பருத்தி', 'தேயிலை', 'பொள்ளாச்சி தென்னை', 'கரும்பு', 'காய்கறிகள்'],
    tnpscExamPointersEn: [
      'Houses Tamil Nadu Agricultural University (TNAU, established in 1971), one of India\'s premier farm research universities.',
      'Palakkad Gap (பாலக்காட்டுக் கணவாய்) in the Western Ghats provides a 30 km wide pass to Kerala, moderating Coimbatore\'s climate.',
      'Supplies over 40% of India\'s agricultural motors and water pump sets, earning the title "Pump City".'
    ],
    tnpscExamPointersTa: [
      'இந்தியாவின் முதன்மை வேளாண் பல்கலைக்கழகமான தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம் (TNAU, 1971) இங்கு அமைந்துள்ளது.',
      'மேற்குத் தொடர்ச்சி மலையின் 30 கி.மீ அகலமுள்ள பாலக்காட்டுக் கணவாய் இம்மாவட்டத்தின் தட்பவெப்ப நிலையை சீராக்குகிறது.',
      'இந்தியாவின் 40% விவசாய மோட்டார்கள் மற்றும் பம்புகள் கோவையில் தயாரிக்கப்படுவதால் "பம்ப் சிட்டி" எனப்படுகிறது.'
    ]
  },
  {
    id: 'nilgiris',
    nameEn: 'The Nilgiris (Blue Mountains)',
    nameTa: 'நீலகிரி (நீலமலை மாவட்டம்)',
    zone: 'WESTERN',
    formationYear: 1868,
    bifurcatedFromEn: 'Carved out of Coimbatore district in 1868',
    bifurcatedFromTa: '1868-ல் கோயம்புத்தூர் மாவட்டத்திலிருந்து உருவாக்கப்பட்டது',
    headquartersEn: 'Udhagamandalam (Ooty)',
    headquartersTa: 'உதகமண்டலம் (ஊட்டி)',
    revenueDivisionsCount: 2, // Coonoor, Gudalur
    taluksCount: 6, // Udhagamandalam, Kundah, Coonoor, Kotagiri, Gudalur, Pandalur
    areaSqKm: 2545,
    majorRiversEn: ['Bhavani', 'Moyar', 'Pykara', 'Chaliyar headwaters'],
    majorRiversTa: ['பவானி', 'மோயாறு', 'பைகாரா'],
    giTagsEn: ['Nilgiri Tea (நீலகிரி தேயிலை)', 'Toda Embroidery (தோடர் எம்பிராய்டரி)'],
    giTagsTa: ['நீலகிரி தேயிலை', 'தோடர் எம்பிராய்டரி'],
    ramsarWetlandsEn: ['Longwood Shola Reserve Forest (Ramsar Site #2024 - Kotagiri)'],
    ramsarWetlandsTa: ['லாங்வுட் சோலை காப்புக்காடு (ராம்சார் தளம் 2024 - கோத்தகிரி)'],
    protectedAreasEn: [
      'Nilgiri Biosphere Reserve (India\'s FIRST Biosphere Reserve, established in 1986)',
      'Mudumalai National Park & Tiger Reserve (Oldest sanctuary in Tamil Nadu, 1940)',
      'Mukurthi National Park (Preserves the endangered Nilgiri Tahr)'
    ],
    protectedAreasTa: [
      'நீலகிரி உயிர்க்கோளக் காப்பகம் (இந்தியாவின் முதல் உயிர்க்கோளக் காப்பகம், 1986)',
      'முதுமலை புலிகள் காப்பகம் (தமிழகத்தின் மிகப்பழமையான சரணாலயம், 1940)',
      'முக்கூர்த்தி தேசியப் பூங்கா (வரையாடு வாழ்விடம்)'
    ],
    industrialClustersEn: ['Tea Processing Factories (INDCOSERVE cooperative tea factories)', 'Cordite Factory (Aruvankadu - Defense propellant production)', 'Pasteur Institute of India (Coonoor - Rabies vaccine)'],
    industrialClustersTa: ['இண்ட்கோசர்வ் கூட்டுறவு தேயிலை ஆலைகள்', 'அரவங்காடு கார்டைட் வெடிமருந்து ஆலை (பாதுகாப்புத் துறை)', 'குன்னூர் பாஸ்டர் நிறுவனம் (வெறிநாய் தடுப்பூசி)'],
    signatureCropsEn: ['Tea', 'Coffee', 'Potato', 'Carrot', 'Cabbage', 'Eucalyptus oil'],
    signatureCropsTa: ['தேயிலை', 'காபி', 'உருளைக்கிழங்கு', 'கேரட்', 'யூகலிப்டஸ் எண்ணெய்'],
    tnpscExamPointersEn: [
      'Nilgiri Mountain Railway (NMR, Toy Train) is a UNESCO World Heritage Site featuring the steepest rack-and-pinion track in Asia.',
      'Doddabetta (2,637 m) is the highest peak in Tamil Nadu and second highest in South India after Anamudi.',
      'Longwood Shola in Kotagiri was declared a Ramsar Wetland site in 2024, recognized as an integral water catchment for the Cauvery basin.'
    ],
    tnpscExamPointersTa: [
      'நீலகிரி மலை ரயில்வே (NMR) யுனெஸ்கோ உலக பாரம்பரிய சின்னமாகும்; ஆசியாவின் செங்குத்தான பல்சக்கர ரயில் பாதை இதுவே.',
      'தொட்டபெட்டா (2,637 மீ) தமிழகத்தின் மிக உயரமான சிகரமும், தென்னிந்தியாவின் இரண்டாவது உயரமான சிகரமுமாகும்.',
      'கோத்தகிரியில் உள்ள லாங்வுட் சோலை 2024-ல் சர்வதேச ராம்சார் சதுப்புநிலத் தளமாக அறிவிக்கப்பட்டது.'
    ]
  }
];

export const DISTRICT_QUIZ_QUESTIONS: DistrictQuizQuestion[] = [
  {
    id: 'dist-q1',
    questionEn: 'Which is the 38th and newest administrative district of Tamil Nadu formed in 2020 by bifurcating Nagapattinam district?',
    questionTa: 'நாகப்பட்டினம் மாவட்டத்தைப் பிரித்து 2020-ல் உருவாக்கப்பட்ட தமிழகத்தின் 38-வது மற்றும் புதிய வருவாய் மாவட்டம் எது?',
    options: [
      { key: 'A', textEn: 'Tenkasi', textTa: 'தென்காசி' },
      { key: 'B', textEn: 'Chengalpattu', textTa: 'செங்கல்பட்டு' },
      { key: 'C', textEn: 'Mayiladuthurai', textTa: 'மயிலாடுதுறை' },
      { key: 'D', textEn: 'Kallakurichi', textTa: 'கள்ளக்குறிச்சி' }
    ],
    correctAnswer: 'C',
    explanationEn: 'Mayiladuthurai was officially carved out of Nagapattinam as the 38th district of Tamil Nadu, inaugurated on December 28, 2020.',
    explanationTa: 'மயிலாடுதுறை நாகப்பட்டினத்திலிருந்து பிரிக்கப்பட்டு தமிழகத்தின் 38-வது மாவட்டமாக 2020 டிசம்பர் 28 அன்று முறைப்படி தொடங்கி வைக்கப்பட்டது.',
    syllabusTopic: 'Administrative Geography & District Organization'
  },
  {
    id: 'dist-q2',
    questionEn: 'Which district in Tamil Nadu holds the highest number of registered Geographical Indications (GI Tags) for traditional handicrafts in India?',
    questionTa: 'பாரம்பரிய கைவினைப் பொருட்களுக்கான புவிசார் குறியீடுகளை (GI Tags) இந்தியாவில் ஒரு மாவட்டத்தில் அதிக எண்ணிக்கையில் பெற்றுள்ள தமிழக மாவட்டம் எது?',
    options: [
      { key: 'A', textEn: 'Madurai', textTa: 'மதுரை' },
      { key: 'B', textEn: 'Thanjavur', textTa: 'தஞ்சாவூர்' },
      { key: 'C', textEn: 'Kanchipuram', textTa: 'காஞ்சிபுரம்' },
      { key: 'D', textEn: 'Salem', textTa: 'சேலம்' }
    ],
    correctAnswer: 'B',
    explanationEn: 'Thanjavur holds 6 registered GI tags (Doll, Art Plate, Paintings, Bronze Icons at Swamimalai, Nachiarkoil Lamp, Pith work), the highest concentration in India.',
    explanationTa: 'தஞ்சாவூர் தலையாட்டி பொம்மை, கலைத்தட்டு, ஓவியங்கள், சுவாமிமலை வெண்கலச் சிலைகள், நாச்சியார்கோவில் விளக்கு, நெட்டி வேலைப்பாடு என 6 புவிசார் குறியீடுகளைப் பெற்று முதலிடத்தில் உள்ளது.',
    syllabusTopic: 'Geographical Indications & Cultural Heritage'
  },
  {
    id: 'dist-q3',
    questionEn: 'Where was India\'s first Biosphere Reserve established in 1986, which spans Tamil Nadu, Kerala, and Karnataka?',
    questionTa: '1986-ல் தமிழகம், கேரளா, கர்நாடகா ஆகிய மாநிலங்களை உள்ளடக்கி உருவாக்கப்பட்ட இந்தியாவின் முதலாவது உயிர்க்கோளக் காப்பகம் (Biosphere Reserve) எது?',
    options: [
      { key: 'A', textEn: 'Gulf of Mannar Biosphere Reserve', textTa: 'மன்னார் வளைகுடா உயிர்க்கோளக் காப்பகம்' },
      { key: 'B', textEn: 'Agasthyamalai Biosphere Reserve', textTa: 'அகத்தியர் மலை உயிர்க்கோளக் காப்பகம்' },
      { key: 'C', textEn: 'Nilgiri Biosphere Reserve', textTa: 'நீலகிரி உயிர்க்கோளக் காப்பகம்' },
      { key: 'D', textEn: 'Sundarbans Biosphere Reserve', textTa: 'சுந்தரவன உயிர்க்கோளக் காப்பகம்' }
    ],
    correctAnswer: 'C',
    explanationEn: 'The Nilgiri Biosphere Reserve was designated as India\'s very first Biosphere Reserve in 1986 by UNESCO Man and Biosphere (MAB) programme.',
    explanationTa: '1986-ல் யுனெஸ்கோவின் மனிதனும் உயிர்க்கோளமும் (MAB) திட்டத்தின் கீழ் உருவாக்கப்பட்ட இந்தியாவின் முதல் உயிர்க்கோளக் காப்பகம் நீலகிரி ஆகும்.',
    syllabusTopic: 'Wildlife, Forest & Environment'
  },
  {
    id: 'dist-q4',
    questionEn: 'In which district of Tamil Nadu is the historic Danish Fort (Fort Dansborg) situated, where Ziegenbalg founded India\'s first printing press?',
    questionTa: 'சீகன் பால்க் இந்தியாவின் முதல் அச்சுக்கூடத்தை நிறுவிய வரலாற்றுச் சிறப்புமிக்க டேனிஷ் கோட்டை (Fort Dansborg) தமிழகத்தின் எந்த மாவட்டத்தில் உள்ளது?',
    options: [
      { key: 'A', textEn: 'Nagapattinam', textTa: 'நாகப்பட்டினம்' },
      { key: 'B', textEn: 'Mayiladuthurai (Tharangambadi)', textTa: 'மயிலாடுதுறை (தரங்கம்பாடி)' },
      { key: 'C', textEn: 'Cuddalore', textTa: 'கடலூர்' },
      { key: 'D', textEn: 'Ramanathapuram', textTa: 'இராமநாதபுரம்' }
    ],
    correctAnswer: 'B',
    explanationEn: 'Fort Dansborg is located at Tharangambadi (Tranquebar), which is now part of the newly formed Mayiladuthurai district.',
    explanationTa: 'டேனிஷ் கோட்டை தரங்கம்பாடியில் அமைந்துள்ளது. இது தற்போது புதிய மயிலாடுதுறை மாவட்டத்தின் நிர்வாக எல்லைக்குள் உள்ளது.',
    syllabusTopic: 'History of Tamil Nadu & European Settlements'
  },
  {
    id: 'dist-q5',
    questionEn: 'How many designated Ramsar Wetland Sites does Tamil Nadu possess as of 2024, placing it at the #1 rank in India?',
    questionTa: '2024 நிலவரப்படி, இந்தியாவிலேயே முதலிடம் வகிக்கும் வகையில் தமிழகத்தில் உள்ள சர்வதேச ராம்சார் சதுப்புநிலத் தலங்களின் எண்ணிக்கை எத்தனை?',
    options: [
      { key: 'A', textEn: '10', textTa: '10' },
      { key: 'B', textEn: '14', textTa: '14' },
      { key: 'C', textEn: '16', textTa: '16' },
      { key: 'D', textEn: '21', textTa: '21' }
    ],
    correctAnswer: 'C',
    explanationEn: 'Tamil Nadu has 16 Ramsar sites (including Longwood Shola and Karaivetti added in 2024), making it the state with the highest number of Ramsar sites in India (followed by UP with 10).',
    explanationTa: '2024-ல் சேர்க்கப்பட்ட லாங்வுட் சோலை மற்றும் காரைவெட்டி உட்பட தமிழகம் 16 ராம்சார் சதுப்புநிலத் தலங்களுடன் இந்தியாவில் முதலிடத்தில் உள்ளது.',
    syllabusTopic: 'Ecology, Wetlands & Ramsar Sites'
  }
];
