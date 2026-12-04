/**
 * Tamil Nadu Minerals, Geology & Renewable Energy Atlas Data
 * Units 3 & 9 (Geography of Tamil Nadu, Mineral Wealth & Energy Resources)
 *
 * Covers:
 * - Major Minerals:
 *   - Lignite: Neyveli (Cuddalore) - NLC India Limited (80%+ India reserves)
 *   - Magnesite: Chalk Hills (Salem - 70%+ of India)
 *   - Iron Ore: Kanjamalai & Godumalai (Salem)
 *   - Petroleum & Natural Gas: Cauvery Onshore Basin (Narimanam, Bhuvanagiri)
 *   - Heavy Mineral Beach Sands / Monazite: Manavalakurichi (Kanyakumari - IREL)
 *   - Bauxite: Shevaroy Hills (Yercaud) & Palani Hills
 *   - Limestone: Ariyalur ("Cement City"), Tirunelveli, Virudhunagar
 * - Energy Infrastructure:
 *   - Nuclear: Kudankulam Nuclear Power Plant (KKNPP - 2000 MW Russian VVER) & MAPS (Kalpakkam PFBR)
 *   - Wind Energy: Muppandal (Kanyakumari - 1,500 MW single site) & Aralvaimozhi (10,000+ MW state total)
 *   - Solar Energy: Kamuthi Mega Solar Park (Ramanathapuram - 648 MW)
 *   - Hydro Power: Kundah Hydro Project (Nilgiris), Pykara (oldest 1932)
 */

export interface MineralDeposit {
  id: string;
  mineralNameEn: string;
  mineralNameTa: string;
  category: 'fossil_fuel' | 'metallic' | 'non_metallic' | 'atomic_rare';
  majorLocationsEn: string;
  majorLocationsTa: string;
  operatingAgencies: string[];
  nationalShareStat: string;
  economicSignificanceEn: string;
  economicSignificanceTa: string;
  tnpscTrapFact: string;
}

export interface EnergyInstallation {
  id: string;
  nameEn: string;
  nameTa: string;
  energyType: 'nuclear' | 'wind' | 'solar' | 'hydro' | 'thermal';
  locationDistrictEn: string;
  locationDistrictTa: string;
  capacityMW: string;
  commissionedYear: string;
  specialSignificanceEn: string;
  specialSignificanceTa: string;
}

export const TN_MINERAL_DEPOSITS: MineralDeposit[] = [
  {
    id: 'lignite-neyveli',
    mineralNameEn: 'Lignite (Brown Coal / பழுப்பு நிலக்கரி)',
    mineralNameTa: 'பழுப்பு நிலக்கரி (நெய்வேலி)',
    category: 'fossil_fuel',
    majorLocationsEn: 'Neyveli, Jayamkondam, Mannargudi, Ramanathapuram (Cuddalore, Ariyalur, Tiruvarur districts)',
    majorLocationsTa: 'நெய்வேலி, ஜெயங்கொண்டம், மன்னார்குடி, ராமநாதபுரம்',
    operatingAgencies: ['NLC India Limited (Navratna PSU founded 1956)'],
    nationalShareStat: '80%+ of India\'s Lignite Reserves',
    economicSignificanceEn: 'Neyveli holds the largest proven lignite deposits in South Asia, powering three major pit-head thermal stations producing over 3,000 MW electricity for southern grid.',
    economicSignificanceTa: 'தெற்காசியாவின் மிகப்பெரிய பழுப்பு நிலக்கரி படுகை; நெய்வேலியில் உள்ள மூன்று அனல்மின் நிலையங்கள் மூலம் 3,000 மெகாவாட் மின்சாரம் உற்பத்தியாகிறது.',
    tnpscTrapFact: 'Neyveli Lignite Corporation (NLCIL) was founded in 1956 by the pioneering vision of Jambulingam Mudaliar and the Government of Madras/India.',
  },
  {
    id: 'magnesite-salem',
    mineralNameEn: 'Magnesite (மேக்னசைட் - Chalk Hills)',
    mineralNameTa: 'மேக்னசைட் (சேலம் சாக்பீஸ் மலைகள்)',
    category: 'non_metallic',
    majorLocationsEn: 'Chalk Hills (Salem), Coimbatore, Karur, Tirunelveli',
    majorLocationsTa: 'சாக்பீஸ் குன்றுகள் (சேலம்), கோயம்புத்தூர், கரூர்',
    operatingAgencies: ['Tamil Nadu Magnesite Limited (TANMAG)', 'Burn Standard Company Limited'],
    nationalShareStat: '70%+ of India\'s Magnesite Reserves',
    economicSignificanceEn: 'Salem is hailed as the "Magnesite City" of India. Used extensively in manufacturing refractory bricks, steel furnace linings, and chemical fertilizers.',
    economicSignificanceTa: 'சேலம் இந்தியாவின் "மேக்னசைட் நகரம்" எனப்படுகிறது. உருக்கு ஆலை உலைகளுக்கான வெப்பந்தாங்கும் செங்கற்கள் செய்ய பயன்படுகிறது.',
    tnpscTrapFact: 'Salem Magnesite occurs as cryptocrystalline veins in ultrabasic dunite rocks; Salem Steel Plant was located here partly due to nearby magnesite and iron ore resources.',
  },
  {
    id: 'iron-ore-salem',
    mineralNameEn: 'Iron Ore (Magnetite / காந்த இரும்புத்தாது)',
    mineralNameTa: 'காந்த இரும்புத்தாது (கஞ்சமலை & கொடுமலை)',
    category: 'metallic',
    majorLocationsEn: 'Kanjamalai (Salem), Godumalai, Tiruvannamalai, Dharmapuri',
    majorLocationsTa: 'கஞ்சமலை (சேலம்), கொடுமலை, திருவண்ணாமலை, தருமபுரி',
    operatingAgencies: ['SAIL Salem Steel Plant', 'Tamil Nadu Minerals Limited (TAMIN)'],
    nationalShareStat: 'Low-grade Magnetite (35–40% Fe)',
    economicSignificanceEn: 'Rich in magnetic iron ore; historically used by ancient Tamil smiths to forge high-grade Wootz crucible steel exported to the Roman Empire and Damascus.',
    economicSignificanceTa: 'பண்டைய தமிழகத்தில் புகழ்பெற்ற உரூட்ஸ் (Wootz) இரும்பு மற்றும் ரோமானிய வாள் செய்ய கஞ்சமலை இரும்புத்தாது பயன்படுத்தப்பட்டது.',
    tnpscTrapFact: 'Iron ore in Tamil Nadu is predominantly Magnetite (Fe3O4), unlike the Hematite (Fe2O3) found in Odisha and Jharkhand.',
  },
  {
    id: 'beach-sands-monazite',
    mineralNameEn: 'Heavy Mineral Beach Sands (Ilmenite, Rutile, Monazite / அரிய மணல்)',
    mineralNameTa: 'கனரக கடற்கரை மணல் & மோனசைட் (மணவாளக்குறிச்சி)',
    category: 'atomic_rare',
    majorLocationsEn: 'Manavalakurichi (Kanyakumari), Thoothukudi, Tirunelveli coast',
    majorLocationsTa: 'மணவாளக்குறிச்சி (கன்னியாகுமரி), தூத்துக்குடி, திருநெல்வேலி கடற்கரை',
    operatingAgencies: ['Indian Rare Earths Limited (IREL - Dept of Atomic Energy)'],
    nationalShareStat: 'Critical Atomic Minerals & Thorium Source',
    economicSignificanceEn: 'Monazite is the primary source of Thorium (Th-232), the cornerstone of India’s Three-Stage Nuclear Power Programme envisioned by Dr. Homi Bhabha.',
    economicSignificanceTa: 'இந்தியாவின் மூன்று கட்ட அணுசக்தி திட்டத்திற்கு தேவையான தோரியம் (Thorium) கனிமத்தை வழங்கும் முதன்மை மோனசைட் மணல் படிவு.',
    tnpscTrapFact: 'Private beach sand mining for atomic minerals (monazite/ilmenite) was strictly banned by the Central Government, reserving it exclusively for state PSU IREL.',
  },
  {
    id: 'petroleum-cauvery',
    mineralNameEn: 'Petroleum & Natural Gas (Cauvery Onshore/Offshore Basin)',
    mineralNameTa: 'பெட்ரோலியம் & இயற்கை எரிவாயு (காவிரி வடிநிலம்)',
    category: 'fossil_fuel',
    majorLocationsEn: 'Narimanam, Bhuvanagiri, Kovilkalappal, Memathur (Nagapattinam, Tiruvarur, Cuddalore)',
    majorLocationsTa: 'நரிமணம், புவனகிரி, கோவில் களப்பால், மேமாத்தூர்',
    operatingAgencies: ['Oil and Natural Gas Corporation (ONGC)'],
    nationalShareStat: 'Category-I Producing Basin in India',
    economicSignificanceEn: 'Produces crude oil and natural gas channeled to CPCL refinery at Nagapattinam and gas-based power stations in the Cauvery delta.',
    economicSignificanceTa: 'கச்சா எண்ணெய் மற்றும் இயற்கை எரிவாயு பிரித்தெடுக்கப்பட்டு நாகப்பட்டினம் CPCL சுத்திகரிப்பு ஆலைக்கு அனுப்பப்படுகிறது.',
    tnpscTrapFact: 'Under the TN Protected Agricultural Zone Development Act, 2020, new exploration licenses for hydrocarbon/methane projects are prohibited in the core Cauvery Delta.',
  },
];

export const TN_ENERGY_INSTALLATIONS: EnergyInstallation[] = [
  {
    id: 'kudankulam-nuclear',
    nameEn: 'Kudankulam Nuclear Power Plant (KKNPP)',
    nameTa: 'கூடங்குளம் அணுமின் நிலையம் (KKNPP)',
    energyType: 'nuclear',
    locationDistrictEn: 'Radhapuram Taluk, Tirunelveli District',
    locationDistrictTa: 'ராதாபுரம் வட்டம், திருநெல்வேலி மாவட்டம்',
    capacityMW: '2,000 MW Operational (Units 1 & 2) + 4,000 MW under construction (Units 3–6)',
    commissionedYear: '2013 (Unit 1) & 2016 (Unit 2)',
    specialSignificanceEn: 'Largest capacity nuclear power generation station in India, constructed in collaboration with Atomstroyexport (Russia) using VVER-1000 water-water reactors.',
    specialSignificanceTa: 'இந்தியாவின் மிகப்பெரிய அணுமின் நிலையம்; ரஷ்ய தொழில்நுட்பத்துடன் கட்டப்பட்ட VVER-1000 வகை நீர் குளிர்விப்பு உலைகள்.',
  },
  {
    id: 'kalpakkam-maps',
    nameEn: 'Madras Atomic Power Station (MAPS) & PFBR',
    nameTa: 'கல்பாக்கம் அணுமின் நிலையம் & அதிவேக ஈனுலை (PFBR)',
    energyType: 'nuclear',
    locationDistrictEn: 'Kalpakkam, Chengalpattu District',
    locationDistrictTa: 'கல்பாக்கம், செங்கல்பட்டு மாவட்டம்',
    capacityMW: '440 MW (MAPS PHWR) + 500 MW (Prototype Fast Breeder Reactor PFBR)',
    commissionedYear: '1984 (MAPS Unit 1)',
    specialSignificanceEn: 'First fully indigenously designed nuclear power station in India. Houses the 500 MW Prototype Fast Breeder Reactor (PFBR) marking Stage II of India’s nuclear program.',
    specialSignificanceTa: 'முழுக்க முழுக்க இந்தியப் பொறியாளர்களால் வடிவமைக்கப்பட்ட முதல் சுதேசி அணுமின் நிலையம்; 500 மெகாவாட் அதிவேக ஈனுலை (PFBR) இங்கு அமைந்துள்ளது.',
  },
  {
    id: 'muppandal-wind',
    nameEn: 'Muppandal Wind Farm (முப்பந்தல் காற்றாலைப் பண்ணை)',
    nameTa: 'முப்பந்தல் காற்றாலைப் பண்ணை வளாகம்',
    energyType: 'wind',
    locationDistrictEn: 'Aralvaimozhi Pass, Kanyakumari District',
    locationDistrictTa: 'ஆரல்வாய்மொழி கணவாய், கன்னியாகுமரி மாவட்டம்',
    capacityMW: '1,500+ MW at Single Mountain Pass',
    commissionedYear: '1986 onwards',
    specialSignificanceEn: 'One of the world’s largest operational onshore wind turbine complexes, leveraging intense funneling winds blowing through the Aralvaimozhi Western Ghats gap.',
    specialSignificanceTa: 'ஆரல்வாய்மொழி கணவாயின் இயற்கை காற்று அழுத்தத்தைப் பயன்படுத்தி மின்சாரம் தயாரிக்கும் உலகின் மிகப்பெரிய காற்றாலை வளாகங்களில் ஒன்று.',
  },
  {
    id: 'kamuthi-solar',
    nameEn: 'Kamuthi Solar Power Project (கமுதி சூரிய மின் பூங்கா)',
    nameTa: 'கமுதி சூரிய மின் பூங்கா (ராமநாதபுரம்)',
    energyType: 'solar',
    locationDistrictEn: 'Kamuthi, Ramanathapuram District',
    locationDistrictTa: 'கமுதி, ராமநாதபுரம் மாவட்டம்',
    capacityMW: '648 MW Single-Location Solar Plant',
    commissionedYear: 'September 2016',
    specialSignificanceEn: 'Spread over 2,500 acres; was the world\'s largest single-location solar power project at the time of commissioning, built by Adani Green Energy.',
    specialSignificanceTa: '2,500 ஏக்கர் பரப்பளவில் அமைக்கப்பட்ட உலகின் மிகப்பெரிய ஒற்றை சூரிய மின் உற்பத்தி நிலையங்களில் ஒன்றாக தொடங்கப்பட்டது.',
  },
  {
    id: 'pykara-hydro',
    nameEn: 'Pykara & Kundah Hydro-Electric Power Complex',
    nameTa: 'பைகாரா & குந்தா நீர்மின் திட்ட வளாகம்',
    energyType: 'hydro',
    locationDistrictEn: 'Nilgiris District',
    locationDistrictTa: 'நீலகிரி மாவட்டம்',
    capacityMW: 'Pykara Ultimate (150 MW) + Kundah System (585 MW)',
    commissionedYear: '1932 (Pykara - Oldest Hydro project in TN)',
    specialSignificanceEn: 'Pykara is the oldest hydro-electric plant in Tamil Nadu (initiated by Sir C.P. Ramaswami Iyer / British PWD in 1932); Kundah built with Canadian Colombo Plan aid.',
    specialSignificanceTa: 'தமிழகத்தின் மிகப்பழமையான நீர்மின் திட்டம் பைகாரா (1932); குந்தா திட்டம் கனடா நாட்டின் கொழும்பு திட்ட நிதி உதவியுடன் கட்டப்பட்டது.',
  },
];

export interface MineralQuizQuestion {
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

export const TN_MINERAL_QUIZ: MineralQuizQuestion[] = [
  {
    id: 'mq-1',
    questionEn: 'Which district in Tamil Nadu accounts for more than 70% of India’s Magnesite reserves in its famous Chalk Hills?',
    questionTa: 'பிரசித்தி பெற்ற சாக்பீஸ் குன்றுகளில் இந்தியாவின் 70%-க்கும் அதிகமான மேக்னசைட் கனிமத்தை கொண்டுள்ள தமிழக மாவட்டம் எது?',
    optionsEn: ['Coimbatore', 'Salem', 'Tirunelveli', 'Dindigul'],
    optionsTa: ['கோயம்புத்தூர்', 'சேலம்', 'திருநெல்வேலி', 'திண்டுக்கல்'],
    correctIndex: 1,
    explanationEn: 'Salem is known as the "Magnesite City" of India due to the rich magnesite deposits in the Chalk Hills, processed by TANMAG.',
    explanationTa: 'சேலத்தில் உள்ள சாக்பீஸ் குன்றுகளில் இந்தியாவின் 70% மேக்னசைட் கனிம இருப்பு உள்ளது; இதனால் சேலம் மேக்னசைட் நகரம் எனப்படுகிறது.',
    syllabusUnit: 'Unit 3 - Mineral Resources of Tamil Nadu',
  },
  {
    id: 'mq-2',
    questionEn: 'The atomic mineral "Monazite", rich in Thorium, is abundantly extracted from beach sands at which coastal location in Tamil Nadu?',
    questionTa: 'தோரியம் நிறைந்த அணுசக்தி கனிமமான "மோனசைட்" தமிழகத்தில் எந்த கடலோரப் பகுதியில் உள்ள மணலில் இருந்து வெட்டி எடுக்கப்படுகிறது?',
    optionsEn: ['Ennore', 'Manavalakurichi (Kanyakumari)', 'Cuddalore Port', 'Vedaranyam'],
    optionsTa: ['எண்ணூர்', 'மணவாளக்குறிச்சி (கன்னியாகுமரி)', 'கடலூர் துறைமுகம்', 'வேதாரண்யம்'],
    correctIndex: 1,
    explanationEn: 'Manavalakurichi in Kanyakumari district hosts the major mining and processing facility of Indian Rare Earths Limited (IREL) for ilmenite, rutile, and thorium-bearing monazite.',
    explanationTa: 'கன்னியாகுமரி மாவட்டம் மணவாளக்குறிச்சியில் இந்திய அரிய மணல் நிறுவனம் (IREL) மோனசைட் மற்றும் இல்மனைட் கனிமங்களை பிரித்தெடுக்கிறது.',
    syllabusUnit: 'Unit 3 & 9 - Heavy Minerals & Atomic Energy',
  },
  {
    id: 'mq-3',
    questionEn: 'What type of nuclear reactor technology is employed in the Kudankulam Nuclear Power Plant (KKNPP)?',
    questionTa: 'கூடங்குளம் அணுமின் நிலையத்தில் (KKNPP) பயன்படுத்தப்படும் அணு உலை தொழில்நுட்ப வகை எது?',
    optionsEn: [
      'Pressurized Heavy Water Reactor (PHWR)',
      'VVER-1000 Light Water Pressurized Reactor (Russian)',
      'Boiling Water Reactor (BWR)',
      'Fast Breeder Reactor (FBR)'
    ],
    optionsTa: [
      'அழுத்த நீர் கனநீர் உலை (PHWR)',
      'VVER-1000 இலகு நீர் அழுத்த உலை (ரஷ்யா)',
      'கொதிநீர் உலை (BWR)',
      'அதிவேக ஈனுலை (FBR)'
    ],
    correctIndex: 1,
    explanationEn: 'Kudankulam uses Russian-designed VVER-1000 pressurized water reactors (PWR) with light water as coolant and moderator and enriched uranium fuel.',
    explanationTa: 'கூடங்குளத்தில் ரஷ்ய தொழில்நுட்பத்தால் கட்டமைக்கப்பட்ட VVER-1000 வகை இலகுநீர் அழுத்த உலைகள் பயன்படுத்தப்படுகின்றன.',
    syllabusUnit: 'Unit 9 - Energy Infrastructure in TN',
  },
  {
    id: 'mq-4',
    questionEn: 'Which is the OLDEST hydro-electric power project commissioned in Tamil Nadu in 1932?',
    questionTa: '1932-ஆம் ஆண்டு தொடங்கப்பட்ட தமிழகத்தின் மிகப் பழமையான நீர்மின் திட்டம் எது?',
    optionsEn: ['Mettur Hydro Plant', 'Pykara Hydro Plant (Nilgiris)', 'Kundah Hydro Plant', 'Periyar Power Station'],
    optionsTa: ['மேட்டூர் நீர்மின் நிலையம்', 'பைகாரா நீர்மின் திட்டம் (நீலகிரி)', 'குந்தா நீர்மின் திட்டம்', 'பெரியாறு மின் நிலையம்'],
    correctIndex: 1,
    explanationEn: 'Pykara Hydro-Electric Project in the Nilgiris was commissioned in 1932 during the British era, making it the oldest hydro-electric station in Tamil Nadu.',
    explanationTa: 'நீலகிரி மாவட்டத்தில் உள்ள பைகாரா நீர்மின் திட்டம் 1932-ல் தொடங்கப்பட்ட தமிழகத்தின் முதல் மற்றும் பழமையான நீர்மின் திட்டமாகும்.',
    syllabusUnit: 'Unit 3 - Power & Energy Resources of TN',
  },
];
