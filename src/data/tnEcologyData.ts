/**
 * Aspire1 — Tamil Nadu Environmental Ecology, 18 Ramsar Sites & Wildlife Reserves
 * 
 * Statutory & Academic Alignment:
 * - TNPSC Preliminary & Mains: Unit 1 (General Science - Ecology & Biodiversity)
 * - Unit 3 (Geography of Tamil Nadu - Forests, Wildlife & Wetlands)
 * - Unit 9 (Development Administration in TN - Environmental Governance & Climate Change)
 * - TNSCERT Samacheer Kalvi 9th, 10th & 11th Geography & Biology
 * - TN Environment, Climate Change & Forests Department Policy Notes (2024-2026)
 */

export interface RamsarSite {
  id: string;
  nameEn: string;
  nameTa: string;
  districtEn: string;
  districtTa: string;
  declaredYear: number;
  areaHectares: number;
  keyFaunaEn: string;
  keyFaunaTa: string;
  ecologicalSignificanceEn: string;
  ecologicalSignificanceTa: string;
  examTrapEn: string;
  examTrapTa: string;
}

export interface TigerReserve {
  id: string;
  nameEn: string;
  nameTa: string;
  districtEn: string;
  districtTa: string;
  declaredYear: number;
  coreAreaSqKm: number;
  bufferAreaSqKm: number;
  keyFaunaEn: string;
  keyFaunaTa: string;
  specialStatusEn: string;
  specialStatusTa: string;
  examTipEn: string;
  examTipTa: string;
}

export interface EcoMission {
  id: string;
  nameEn: string;
  nameTa: string;
  launchYear: number;
  nodalAgencyEn: string;
  nodalAgencyTa: string;
  budgetOutlay: string;
  keyObjectivesEn: string[];
  keyObjectivesTa: string[];
  keystoneSpeciesEn: string;
  keystoneSpeciesTa: string;
}

export interface EcologyQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
}

export const TN_STATE_SYMBOLS = [
  {
    categoryEn: 'State Animal',
    categoryTa: 'மாநில விலங்கு',
    commonNameEn: 'Nilgiri Tahr',
    commonNameTa: 'வரையாடு',
    scientificName: 'Nilgiritragus hylocrius',
    status: 'Endangered (IUCN)',
    habitatEn: 'Montane grasslands & sholas above 1200m (Anamalai, Nilgiris)',
    habitatTa: 'சோலைப்புல்வெளி & மலைச்சரிவுகள் (ஆனைமலை, நீலகிரி)',
    govInitiativeEn: 'Project Nilgiri Tahr launched on Dec 28, 2022 (Outlay: ₹25.14 Cr) to radio-collar and census the population.',
    govInitiativeTa: 'டிசம்பர் 28, 2022-ல் தொடங்கப்பட்ட திட்ட வரையாடு (₹25.14 கோடி) - ரேடியோ காலரிங் & கணக்கெடுப்பு.',
  },
  {
    categoryEn: 'State Bird',
    categoryTa: 'மாநிலப் பறவை',
    commonNameEn: 'Emerald Dove',
    commonNameTa: 'மரகதப் புறா',
    scientificName: 'Chalcophaps indica',
    status: 'Least Concern (IUCN)',
    habitatEn: 'Dense moist deciduous & evergreen forests of Western Ghats',
    habitatTa: 'மேற்குத் தொடர்ச்சி மலையின் அடர்ந்த பசுமைமாறாக் காடுகள்',
    govInitiativeEn: 'Protected under Schedule I of Wildlife Protection Act (1972 amended 2022).',
    govInitiativeTa: 'வனவிலங்கு பாதுகாப்புச் சட்டம் 1972 (2022 திருத்தம்) அட்டவணை 1-ன் கீழ் பாதுகாக்கப்படுகிறது.',
  },
  {
    categoryEn: 'State Tree',
    categoryTa: 'மாநில மரம்',
    commonNameEn: 'Palmyra Palm',
    commonNameTa: 'பனை மரம்',
    scientificName: 'Borassus flabellifer',
    status: 'Cultural & Ecological Anchor',
    habitatEn: 'Drought-resistant, deep taproot prevents soil erosion across coastal & dry belts',
    habitatTa: 'வறட்சியைத் தாங்கும் ஆழமான வேர் அமைப்பு, மண் அரிப்பைத் தடுக்கும் இயற்கை அரண்',
    govInitiativeEn: 'TN Palm Tree Protection Order (permission required to fell palmyra trees) & Palmyra Development Mission.',
    govInitiativeTa: 'பனை மரங்களை வெட்ட மாவட்ட ஆட்சியர் அனுமதி கட்டாயம் மற்றும் பனை மேம்பாட்டு இயக்கம்.',
  },
  {
    categoryEn: 'State Flower',
    categoryTa: 'மாநில மலர்',
    commonNameEn: 'Gloriosa Lily (Flame Lily)',
    commonNameTa: 'செங்காந்தள் மலர் (காந்தள்)',
    scientificName: 'Gloriosa superba',
    status: 'Sangam Literature Landmark',
    habitatEn: 'Climbing vine found in deciduous forests, hedges, and scrub lands',
    habitatTa: 'குறிஞ்சி நில மலர், மருத்துவக் குணம் கொண்ட ஏறு கொடி வகை',
    govInitiativeEn: 'Used widely in pharmaceuticals (contains Colchicine alkaloid). Protected in natural habitats.',
    govInitiativeTa: 'கோல்சிசின் (Colchicine) மருத்துவ மூலக்கூறு உடையது, மருத்துவப் பயிர் மேம்பாடு.',
  },
  {
    categoryEn: 'State Butterfly',
    categoryTa: 'மாநில வண்ணத்துப்பூச்சி',
    commonNameEn: 'Tamil Yeoman',
    commonNameTa: 'தமிழ் மறவன்',
    scientificName: 'Cirrochroa thais',
    status: 'Endemic to Western Ghats',
    habitatEn: 'Evergreen and moist deciduous forest canopies of Western Ghats',
    habitatTa: 'மேற்குத் தொடர்ச்சி மலையின் பசுமைமாறா மரக்கூட்டங்கள்',
    govInitiativeEn: 'Declared as TN State Butterfly in 2019, making TN the 5th state in India to declare a state butterfly.',
    govInitiativeTa: '2019-ல் அறிவிக்கப்பட்டது; மாநில பட்டாம்பூச்சியை அறிவித்த இந்தியாவின் 5-வது மாநிலம் தமிழ்நாடு.',
  },
  {
    categoryEn: 'State Fruit',
    categoryTa: 'மாநில பழம்',
    commonNameEn: 'Jackfruit',
    commonNameTa: 'பலாப்பழம்',
    scientificName: 'Artocarpus heterophyllus',
    status: 'Mukkani of Ancient Tamilagam (Maa, Pala, Vaazhai)',
    habitatEn: 'Cuddalore (Panruti) hub for sweet jackfruit; Western Ghats rain zones',
    habitatTa: 'பண்ருட்டி பலா புகழ்பெற்றது; முக்கனிகளில் ஒன்று',
    govInitiativeEn: 'Promoted under Mission on Sustainable Dryland Agriculture & Food Processing Parks.',
    govInitiativeTa: 'உணவு பதப்படுத்துதல் பூங்காக்கள் மற்றும் பலா மதிப்புக்கூட்டு திட்டங்கள்.',
  },
];

export const TN_18_RAMSAR_SITES: RamsarSite[] = [
  {
    id: 'ramsar-point-calimere',
    nameEn: 'Point Calimere Wildlife and Bird Sanctuary',
    nameTa: 'கோடியக்கரை வனவிலங்கு மற்றும் பறவைகள் சரணாலயம்',
    districtEn: 'Nagapattinam',
    districtTa: 'நாகப்பட்டினம்',
    declaredYear: 2002,
    areaHectares: 38500,
    keyFaunaEn: 'Greater Flamingo, Blackbuck (கலைமான்), Spoon-billed Sandpiper',
    keyFaunaTa: 'பூநாரை (Greater Flamingo), வெளிமான்/கலைமான், கரண்டி மூக்கு உள்ளான்',
    ecologicalSignificanceEn: 'Tamil Nadu’s FIRST Ramsar site (designated in 2002). Coastal wetland mixing marine, brackish and freshwater.',
    ecologicalSignificanceTa: '2002-ல் அறிவிக்கப்பட்ட தமிழகத்தின் முதல் ராம்சார் தளம். உப்பங்கழி, சதுப்பு நிலம் மற்றும் கடலோர சுற்றுச்சூழல்.',
    examTrapEn: 'Only Ramsar site in TN designated before 2022. Famous for Blackbuck sanctuary alongside bird migration.',
    examTrapTa: '2022-க்கு முன் அறிவிக்கப்பட்ட ஒரே தமிழக ராம்சார் தளம். பறவைகளுடன் கலைமான்கள் வாழும் தனித்துவ தளம்.',
  },
  {
    id: 'ramsar-karikili',
    nameEn: 'Karikili Bird Sanctuary',
    nameTa: 'கரிக்கிலி பறவைகள் சரணாலயம்',
    districtEn: 'Chengalpattu',
    districtTa: 'செங்கல்பட்டு',
    declaredYear: 2022,
    areaHectares: 58.4,
    keyFaunaEn: 'Pintail, Garganey, Grey Pelican, Spot-billed Pelican',
    keyFaunaTa: 'ஊசிவால் வாத்து, சாம்பல் கூழைக்கடா, புள்ளிமூக்கு வாத்து',
    ecologicalSignificanceEn: 'Located 10 km from Vedanthangal; provides feeding and resting grounds for breeding waterbirds.',
    ecologicalSignificanceTa: 'வேடந்தாங்கலிலிருந்து 10 கி.மீ; பறவைகள் இனப்பெருக்கத்திற்கு உணவு தேடும் துணை ஈரநிலம்.',
    examTrapEn: 'Designated simultaneously with Pallikaranai and Pichavaram in July 2022.',
    examTrapTa: 'ஜூலை 2022-ல் பள்ளிக்கரணை, பிச்சாவரத்துடன் இணைந்து ராம்சார் அந்தஸ்து பெற்றது.',
  },
  {
    id: 'ramsar-pallikaranai',
    nameEn: 'Pallikaranai Marsh Reserve Forest',
    nameTa: 'பள்ளிக்கரணை சதுப்புநிலக் காப்பகம்',
    districtEn: 'Chennai',
    districtTa: 'சென்னை',
    declaredYear: 2022,
    areaHectares: 1247.5,
    keyFaunaEn: 'Glossy Ibis, Grey-headed Lapwing, Russell’s Viper, Indian Pond Heron',
    keyFaunaTa: 'அன்றில் பறவை (Glossy Ibis), கண்ணாடி விரியன், குளத்துக் கொக்கு',
    ecologicalSignificanceEn: 'The ONLY surviving freshwater and brackish marsh in the South Chennai urban ecosystem. Prevents city flooding.',
    ecologicalSignificanceTa: 'தென் சென்னையின் ஒரே எஞ்சிய நன்னீர்/உவர்நீர் சதுப்புநிலம். பெருநகர வெள்ளத்தடுப்பு இயற்கை வடிகால்.',
    examTrapEn: 'Serves as the natural sponge for drainage of Chennai southern suburbs into Okkiyam Madavu & Buckingham Canal.',
    examTrapTa: 'ஒக்கியம் மடுவு வழியாக பக்கிங்காம் கால்வாயுடன் இணையும் இயற்கை நீர்த்தேக்கம்.',
  },
  {
    id: 'ramsar-pichavaram',
    nameEn: 'Pichavaram Mangrove',
    nameTa: 'பிச்சாவரம் சதுப்புநிலக் காடுகள் (அலையாத்தி)',
    districtEn: 'Cuddalore',
    districtTa: 'கடலூர்',
    declaredYear: 2022,
    areaHectares: 1478.6,
    keyFaunaEn: 'Avicennia marina, Rhizophora, Olive Ridley Turtle, Mudskippers',
    keyFaunaTa: 'சுந்தரி/அலையாத்தி மரங்கள் (Avicennia & Rhizophora), ஆலிவ் ரிட்லி ஆமை, சேற்று உளுவை மீன்',
    ecologicalSignificanceEn: 'World’s SECOND largest mangrove ecosystem after Sundarbans. Separated from the Bay of Bengal by a sand bar.',
    ecologicalSignificanceTa: 'சுந்தரவனக் காடுகளுக்கு அடுத்தபடியாக உலகின் இரண்டாவது பெரிய அலையாத்திக் காடு (கொள்ளிடம் & வெள்ளாறு கழிமுகம்).',
    examTrapEn: 'Mangrove roots act as natural seawalls (bio-shields); shielded coastal villages during the 2004 Indian Ocean Tsunami.',
    examTrapTa: '2004 சுனாமி பேரலையின் போது கடலோர கிராமங்களை பேரழிவிலிருந்து காத்த இயற்கை கவசம் (Bio-shield).',
  },
  {
    id: 'ramsar-koonthankulam',
    nameEn: 'Koonthankulam Bird Sanctuary',
    nameTa: 'கூந்தன்குளம் பறவைகள் சரணாலயம்',
    districtEn: 'Tirunelveli',
    districtTa: 'திருநெல்வேலி',
    declaredYear: 2022,
    areaHectares: 72.04,
    keyFaunaEn: 'Bar-headed Goose, Painted Stork, Greater Flamingo, Pelican',
    keyFaunaTa: 'வரித்தலை வாத்து (Bar-headed Goose), செங்கால் நாரை, பூநாரை',
    ecologicalSignificanceEn: 'Largest breeding waterbird reserve in South India; globally celebrated model of community-managed bird conservation.',
    ecologicalSignificanceTa: 'தென்னிந்தியாவின் மிகப்பெரிய நீர்வாழ் பறவைகள் இனப்பெருக்க தளம்; கிராம மக்கள் பாதுகாக்கும் சமூகப் புகலிடம்.',
    examTrapEn: 'Bar-headed geese migrate here from Central Asia crossing the Himalayas at altitudes above 20,000 feet.',
    examTrapTa: 'இமயமலையைத் தாண்டி மத்திய ஆசியாவிலிருந்து 20,000 அடி உயரத்தில் பறந்து வரும் வரித்தலை வாத்துகள்.',
  },
  {
    id: 'ramsar-gulf-of-mannar',
    nameEn: 'Gulf of Mannar Marine Biosphere Reserve',
    nameTa: 'மன்னார் வளைகுடா கடல்சார் உயிர்க்கோளக் காப்பகம்',
    districtEn: 'Ramanathapuram & Thoothukudi',
    districtTa: 'ராமநாதபுரம் & தூத்துக்குடி',
    declaredYear: 2022,
    areaHectares: 52671.9,
    keyFaunaEn: 'Dugong (Sea Cow), Coral Reefs, Sea Cucumbers, Whale Sharks',
    keyFaunaTa: 'கடற்பசு (Dugong), பவளப்பாறைகள், கடல் வெள்ளரி, திமிங்கல சுறா',
    ecologicalSignificanceEn: 'First Marine Biosphere Reserve in South & South-East Asia. Chain of 21 islands harboring 4,223 flora and fauna species.',
    ecologicalSignificanceTa: 'தெற்காசியாவின் முதல் கடல்சார் உயிர்க்கோளக் காப்பகம்; 21 தீவுகளைக் கொண்ட பவளப்பாறை மண்டலம்.',
    examTrapEn: 'India’s FIRST Dugong Conservation Reserve was notified in Palk Bay (448 sq km) adjacent to Gulf of Mannar in 2022.',
    examTrapTa: 'இந்தியாவின் முதல் கடற்பசு (Dugong) பாதுகாப்பு காப்பகம் 2022-ல் பாக் வளைகுடாவில் (448 ச.கி.மீ) அறிவிக்கப்பட்டது.',
  },
  {
    id: 'ramsar-vembannur',
    nameEn: 'Vembannur Wetland Complex',
    nameTa: 'வேம்பனூர் ஈரநில வளாகம்',
    districtEn: 'Kanniyakumari',
    districtTa: 'கன்னியாகுமரி',
    declaredYear: 2022,
    areaHectares: 19.75,
    keyFaunaEn: 'Garganey, Grey Heron, Little Grebe, Cormorants',
    keyFaunaTa: 'நீலச்சிறகி வாத்து, சாம்பல் நாரை, முக்குளிப்பான், நீர்க்காகம்',
    ecologicalSignificanceEn: 'Southernmost inland wetland Ramsar site in mainland India. Man-made irrigation tank constructed during Travancore era.',
    ecologicalSignificanceTa: 'இந்திய நிலப்பரப்பின் தென்முனை உள்நாட்டு ராம்சார் தளம். திருவிதாங்கூர் ஆட்சிக்கால பாசன ஏரி.',
    examTrapEn: 'Smallest Ramsar site in Tamil Nadu by area (under 20 hectares).',
    examTrapTa: 'பரப்பளவில் தமிழகத்தின் மிகச்சிறிய ராம்சார் தளம் (20 ஹெக்டேருக்கும் குறைவு).',
  },
  {
    id: 'ramsar-vellode',
    nameEn: 'Vellode Bird Sanctuary',
    nameTa: 'வெள்ளோடு பறவைகள் சரணாலயம்',
    districtEn: 'Erode',
    districtTa: 'ஈரோடு',
    declaredYear: 2022,
    areaHectares: 77.19,
    keyFaunaEn: 'Yellow-wattled Lapwing, Northern Pintail, Spot-billed Pelican',
    keyFaunaTa: 'மஞ்சள் மூக்கு ஆள்காட்டி, ஊசிவால் வாத்து, கூழைக்கடா',
    ecologicalSignificanceEn: 'Engineered wetland tank fed by the Lower Bhavani Project (LBP) canal system in Erode district.',
    ecologicalSignificanceTa: 'கீழ்பவானி பாசனக் கால்வாய் (LBP) மூலம் நீர் பெறும் ஈரோடு மாவட்ட செயற்கை ஏரி.',
    examTrapEn: 'Also locally known as Periyakulam wetland, crucial water recharge hub for Kongu dry tracts.',
    examTrapTa: 'கொங்கு மண்டலத்தின் நிலத்தடி நீர் செறிவூட்டும் பெரியகுளம் ஈரநிலம்.',
  },
  {
    id: 'ramsar-vedanthangal',
    nameEn: 'Vedanthangal Bird Sanctuary',
    nameTa: 'வேடந்தாங்கல் பறவைகள் சரணாலயம்',
    districtEn: 'Chengalpattu',
    districtTa: 'செங்கல்பட்டு',
    declaredYear: 2022,
    areaHectares: 40.35,
    keyFaunaEn: 'Openbill Stork, Eurasian Spoonbill, Darter, Oriental Darter',
    keyFaunaTa: 'நத்தைக்குத்தி நாரை, கரண்டிவாயன், பாம்புத்தாரா (Darter)',
    ecologicalSignificanceEn: 'OLDEST waterbird sanctuary in India. Officially protected by local villagers and East India Co. since 1798.',
    ecologicalSignificanceTa: 'இந்தியாவின் மிகப்பழமையான பறவைகள் சரணாலயம் (1798-ல் ஆங்கிலேயர் & கிராமத்தாரால் பாதுகாக்கப்பட்டது).',
    examTrapEn: 'Bird droppings (guano) naturally fertilize surrounding agricultural fields; known as "guano lake" among agronomists.',
    examTrapTa: 'பறவை எச்சம் (Guano) சுற்றியுள்ள நெல் வயல்களுக்கு இயற்கை உரமளிக்கும் வரலாற்று பெருமை.',
  },
  {
    id: 'ramsar-udhayamarthandapuram',
    nameEn: 'Udhayamarthandapuram Bird Sanctuary',
    nameTa: 'உதயமார்த்தாண்டபுரம் பறவைகள் சரணாலயம்',
    districtEn: 'Tiruvarur',
    districtTa: 'திருவாரூர்',
    declaredYear: 2022,
    areaHectares: 43.77,
    keyFaunaEn: 'Purple Heron, Openbill Stork, Whistling Teals',
    keyFaunaTa: 'செந்நாரை (Purple Heron), நத்தைக்குத்தி நாரை, சீகார வாத்து',
    ecologicalSignificanceEn: 'Fed by the Mettur Dam canal system in the Cauvery Delta basin. Major feeding hub for migrating egrets and storks.',
    ecologicalSignificanceTa: 'மேட்டூர் அணை பாசனக் கால்வாய்கள் மூலம் நீர் பெறும் காவிரி டெல்டா ஈரநிலம்.',
    examTrapEn: 'Water storage dries up by April; bird nesting strictly peaks between November and February.',
    examTrapTa: 'நவம்பர் முதல் பிப்ரவரி வரை மட்டுமே பறவைகள் கூடு கட்டும் பருவகால ஈரநிலம்.',
  },
  {
    id: 'ramsar-chitrangudi',
    nameEn: 'Chitrangudi Bird Sanctuary',
    nameTa: 'சித்திரங்குடி பறவைகள் சரணாலயம்',
    districtEn: 'Ramanathapuram',
    districtTa: 'ராமநாதபுரம்',
    declaredYear: 2022,
    areaHectares: 260.47,
    keyFaunaEn: 'Spot-billed Pelican, Little Egret, Grey Heron',
    keyFaunaTa: 'புள்ளிமூக்கு கூழைக்கடா, சின்ன வெண்கொக்கு, சாம்பல் நாரை',
    ecologicalSignificanceEn: 'Known locally as "Chitrangudi Kanmoi". Community-protected sanctuary dominated by Babul (Acacia nilotica) trees.',
    ecologicalSignificanceTa: 'சித்திரங்குடி கண்மாய்; நாட்டு கருவேல மரங்களில் பறவைகள் கூடு கட்டும் வறண்ட மண்டல ஈரநிலம்.',
    examTrapEn: 'Forms a contiguous ecological complex with adjacent Kanjirankulam Bird Sanctuary in Ramanathapuram.',
    examTrapTa: 'அருகிலுள்ள காஞ்சிரங்குளம் சரணாலயத்துடன் இணைந்து ஒரே சுற்றுச்சூழல் வலையமைப்பை உருவாக்குகிறது.',
  },
  {
    id: 'ramsar-suchindram-theroor',
    nameEn: 'Suchindram Theroor Wetland Complex',
    nameTa: 'சுசீந்திரம் தேரூர் ஈரநில வளாகம்',
    districtEn: 'Kanniyakumari',
    districtTa: 'கன்னியாகுமரி',
    declaredYear: 2022,
    areaHectares: 94.23,
    keyFaunaEn: 'Spot-billed Pelican, Glossy Ibis, Brahminy Kite, Marsh Harrier',
    keyFaunaTa: 'கூழைக்கடா, செம்மூக்கு ஆள்காட்டி, செம்பருந்து, சதுப்புநில பூனை',
    ecologicalSignificanceEn: 'Important Bird Area (IBA) lying at the southernmost tip of the Central Asian Flyway (CAF).',
    ecologicalSignificanceTa: 'மத்திய ஆசிய வான்வழிப் பாதையின் (CAF) தென்கோடி முனையில் அமைந்துள்ள சர்வதேச பறவைகள் பகுதி.',
    examTrapEn: 'Includes dual waterbodies: Suchindram tank (temple precinct) and Theroor tank.',
    examTrapTa: 'சுசீந்திரம் பெரியகுளம் மற்றும் தேரூர் குளம் ஆகிய இரு நீர்நிலைகளை உள்ளடக்கியது.',
  },
  {
    id: 'ramsar-vaduvur',
    nameEn: 'Vaduvur Bird Sanctuary',
    nameTa: 'வடுவூர் பறவைகள் சரணாலயம்',
    districtEn: 'Tiruvarur',
    districtTa: 'திருவாரூர்',
    declaredYear: 2022,
    areaHectares: 128.1,
    keyFaunaEn: 'Eurasian Wigeon, Northern Pintail, Garganey, Common Teal',
    keyFaunaTa: 'ஐரோவாசிய காடை வாத்து, ஊசிவால் வாத்து, நீலச்சிறகி வாத்து',
    ecologicalSignificanceEn: 'Large human-made irrigation tank located in the fertile rice bowl of Tamil Nadu (Cauvery Delta).',
    ecologicalSignificanceTa: 'காவிரி டெல்டாவின் மையப்பகுதியில் அமைந்துள்ள மிகப்பெரிய மனிதனால் உருவாக்கப்பட்ட பாசன ஏரி.',
    examTrapEn: 'Hosts over 20,000 wintering migratory waterfowl every peak season.',
    examTrapTa: 'ஒவ்வொரு குளிர்காலத்திலும் 20,000-க்கும் மேற்பட்ட வலசை பறவைகள் குவியும் டெல்டா சரணாலயம்.',
  },
  {
    id: 'ramsar-kanjirankulam',
    nameEn: 'Kanjirankulam Bird Sanctuary',
    nameTa: 'காஞ்சிரங்குளம் பறவைகள் சரணாலயம்',
    districtEn: 'Ramanathapuram',
    districtTa: 'ராமநாதபுரம்',
    declaredYear: 2022,
    areaHectares: 104.21,
    keyFaunaEn: 'Painted Stork, White Ibis, Black-headed Ibis',
    keyFaunaTa: 'வண்ண நாரை, வெள்ளை அறிவாள் மூக்கன், கருந்தலை அறிவாள் மூக்கன்',
    ecologicalSignificanceEn: 'Significant breeding colony for storks and herons in the rain-shadow drought plains of southern Tamil Nadu.',
    ecologicalSignificanceTa: 'தென் தமிழகத்தின் மழைமறைவு வறண்ட பகுதிகளில் நாரைகள் இனப்பெருக்கம் செய்யும் முக்கிய தளம்.',
    examTrapEn: 'Sanctuary vegetation is dominated by Acacia nilotica plantations planted by forest department in 1989.',
    examTrapTa: 'வனத்துறையால் உருவாக்கப்பட்ட கருவேல மரத்தோப்புகளில் பறவைகள் கூடு கட்டுகின்றன.',
  },
  {
    id: 'ramsar-karaivetti',
    nameEn: 'Karaivetti Bird Sanctuary',
    nameTa: 'காரைவெட்டி பறவைகள் சரணாலயம்',
    districtEn: 'Ariyalur',
    districtTa: 'அரியலூர்',
    declaredYear: 2024,
    areaHectares: 453.7,
    keyFaunaEn: 'Bar-headed Goose, Cotton Teal, Common Pochard, Spot-billed Pelican',
    keyFaunaTa: 'வரித்தலை வாத்து, பருத்தி வாத்து, கூழைக்கடா, நத்தைக்குத்தி நாரை',
    ecologicalSignificanceEn: 'One of the largest inland freshwater tanks in Tamil Nadu, fed by Pullambadi canal from River Cauvery.',
    ecologicalSignificanceTa: 'புள்ளம்பாடி கால்வாய் மூலம் காவிரி நீர் பெறும் தமிழகத்தின் மிகப்பெரிய நன்னீர் ஏரிகளில் ஒன்று.',
    examTrapEn: 'Designated on World Wetlands Day 2024 along with Longwood Shola.',
    examTrapTa: '2024 உலக ஈரநில தினத்தன்று லாங்வுட் சோலையுடன் இணைந்து ராம்சார் அந்தஸ்து பெற்றது.',
  },
  {
    id: 'ramsar-longwood-shola',
    nameEn: 'Longwood Shola Reserve Forest',
    nameTa: 'லாங்வுட் சோலைக் காப்பகம்',
    districtEn: 'Nilgiris (Kotagiri)',
    districtTa: 'நீலகிரி (கோத்தகிரி)',
    declaredYear: 2024,
    areaHectares: 116.0,
    keyFaunaEn: 'Nilgiri Laughingthrush, Nilgiri Blue Robin, Black-and-orange Flycatcher',
    keyFaunaTa: 'நீலகிரி சிரிப்பான் (Laughingthrush), நீலகிரி சோலைக்கிளி, கருப்பு-ஆரஞ்சு ஈப்பிடிப்பான்',
    ecologicalSignificanceEn: 'Only urban montane evergreen Shola forest in Kotagiri; micro-climatic water source for Kotagiri township and downstream Bhavani basin.',
    ecologicalSignificanceTa: 'கோத்தகிரியின் ஒரே நகர்ப்புற மலை சோலைக் காடு; பவானி ஆற்றுக்கு நீர் வழங்கும் இயற்கை நீர் ஊற்று.',
    examTrapEn: 'First high-altitude Shola forest in Tamil Nadu to receive Ramsar designation.',
    examTrapTa: 'ராம்சார் அங்கீகாரம் பெற்ற தமிழகத்தின் முதலாவது உயர் மலைப்பகுதி சோலைக்காடு.',
  },
  {
    id: 'ramsar-nanjarayan',
    nameEn: 'Nanjarayan Tank Bird Sanctuary',
    nameTa: 'நஞ்சராயன் குளம் பறவைகள் சரணாலயம்',
    districtEn: 'Tiruppur',
    districtTa: 'திருப்பூர்',
    declaredYear: 2024,
    areaHectares: 125.8,
    keyFaunaEn: 'Bar-headed Goose, Ruddy Shelduck, Painted Stork, Coots',
    keyFaunaTa: 'வரித்தலை வாத்து, செந்நிற வாத்து (Ruddy Shelduck), வண்ண நாரை, நீர்க்கோழி',
    ecologicalSignificanceEn: 'Historic 800-year-old tank constructed by King Nanjarayan on the Noyyal River tributary in Sarkar Periyapalayam.',
    ecologicalSignificanceTa: 'நொய்யல் ஆற்றின் துணை ஓடையில் நஞ்சராய மன்னரால் கட்டப்பட்ட 800 ஆண்டுகள் பழமையான வரலாற்று ஏரி.',
    examTrapEn: 'Notified as TN’s 17th Bird Sanctuary in 2022 before receiving Ramsar status in August 2024.',
    examTrapTa: '2022-ல் தமிழகத்தின் 17-வது பறவைகள் சரணாலயமாக அறிவிக்கப்பட்டு, 2024 ஆகஸ்ட்டில் ராம்சார் தளம் ஆனது.',
  },
  {
    id: 'ramsar-kazhuveli',
    nameEn: 'Kazhuveli Bird Sanctuary',
    nameTa: 'கழுவெளி பறவைகள் சரணாலயம்',
    districtEn: 'Villupuram',
    districtTa: 'விழுப்புரம்',
    declaredYear: 2024,
    areaHectares: 5151.6,
    keyFaunaEn: 'Greater Flamingo, Grey Pelican, Black-tailed Godwit, Osprey',
    keyFaunaTa: 'பூநாரை, சாம்பல் கூழைக்கடா, கருவால் மூக்கன், விரால் பருந்து',
    ecologicalSignificanceEn: 'Second largest brackish water lake in South India after Pulicat Lake. Connected to Bay of Bengal via Uppukalli creek.',
    ecologicalSignificanceTa: 'பழவேற்காடு ஏரிக்கு அடுத்தபடியாக தென்னிந்தியாவின் இரண்டாவது பெரிய உவர்நீர் ஏரி (உப்புக்கழி கால்வாய் வழி கடலுடன் இணைப்பு).',
    examTrapEn: 'Became Tamil Nadu’s 18th Ramsar Site in August 2024, ensuring TN holds India’s HIGHEST tally of Ramsar sites (18).',
    examTrapTa: '2024 ஆகஸ்டில் ராம்சார் அந்தஸ்து பெற்று, 18 தளங்களுடன் இந்தியாவில் முதலிடம் வகிக்கிறது தமிழ்நாடு.',
  },
];

export const TN_5_TIGER_RESERVES: TigerReserve[] = [
  {
    id: 'tr-kmtr',
    nameEn: 'Kalakkad Mundanthurai Tiger Reserve (KMTR)',
    nameTa: 'களக்காடு முண்டந்துறை புலிகள் காப்பகம்',
    districtEn: 'Tirunelveli & Tenkasi',
    districtTa: 'திருநெல்வேலி & தென்காசி',
    declaredYear: 1988,
    coreAreaSqKm: 895.0,
    bufferAreaSqKm: 706.54,
    keyFaunaEn: 'Bengal Tiger, Lion-tailed Macaque, Nilgiri Tahr, King Cobra',
    keyFaunaTa: 'வங்கப் புலி, சோலை மந்தி (சிங்கவால் குரங்கு), வரையாடு, ராஜநாகம்',
    specialStatusEn: 'Famous as the "River Sanctuary of Tamil Nadu" — birthplace of perennial River Thamirabarani and 13 other rivers.',
    specialStatusTa: 'தமிழகத்தின் "நதிகள் சரணாலயம்" எனப் போற்றப்படுகிறது; வற்றாத தாமிரபரணி ஆறு உற்பத்தியாகும் இடம்.',
    examTipEn: 'First Tiger Reserve created in Tamil Nadu (1988). Lying in Agasthyamalai Biosphere Reserve.',
    examTipTa: 'தமிழகத்தில் உருவாக்கப்பட்ட முதல் புலிகள் காப்பகம் (1988). அகத்தியமலை உயிர்க்கோளக் காப்பகத்தின் பகுதி.',
  },
  {
    id: 'tr-mudumalai',
    nameEn: 'Mudumalai Tiger Reserve',
    nameTa: 'முதுமலை புலிகள் காப்பகம்',
    districtEn: 'Nilgiris',
    districtTa: 'நீலகிரி',
    declaredYear: 2007,
    coreAreaSqKm: 321.0,
    bufferAreaSqKm: 367.59,
    keyFaunaEn: 'Asian Elephant, Royal Bengal Tiger, Indian Leopard, Gaur, Vultures',
    keyFaunaTa: 'ஆசிய யானை, வங்கப் புலி, சிறுத்தை, காட்டெருமை, பாறு கழுகுகள் (Vultures)',
    specialStatusEn: 'Part of India’s FIRST Biosphere Reserve (Nilgiri Biosphere, 1986). Tri-junction of TN, Kerala (Wayanad), and Karnataka (Bandipur).',
    specialStatusTa: 'இந்தியாவின் முதல் உயிர்க்கோளக் காப்பகமான நீலகிரியின் பகுதி (1986); தமிழ்நாடு, கேரளா, கர்நாடகா முச்சந்தி.',
    examTipEn: 'Theppakadu Elephant Camp within Mudumalai is the oldest elephant camp in Asia (established in 1927). Featured in Oscar-winning "The Elephant Whisperers".',
    examTipTa: 'ஆசியாவின் பழமையான தெப்பக்காடு யானைகள் முகாம் (1927). ஆஸ்கர் விருது வென்ற "தி எலிஃபென்ட் விஸ்பரர்ஸ்" படம் இங்கு எடுக்கப்பட்டது.',
  },
  {
    id: 'tr-anamalai',
    nameEn: 'Anamalai Tiger Reserve (ATR)',
    nameTa: 'ஆனைமலை புலிகள் காப்பகம்',
    districtEn: 'Coimbatore & Tiruppur',
    districtTa: 'கோயம்புத்தூர் & திருப்பூர்',
    declaredYear: 2007,
    coreAreaSqKm: 958.59,
    bufferAreaSqKm: 521.28,
    keyFaunaEn: 'Bengal Tiger, Asian Elephant, Nilgiri Langur, Malabar Gliding Frog',
    keyFaunaTa: 'வங்கப் புலி, ஆசிய யானை, நீலகிரி குரங்கு, மலபார் பறக்கும் தவளை',
    specialStatusEn: 'Formerly Indira Gandhi Wildlife Sanctuary. Top Slip is the primary ecotourism gateway. Contiguous with Parambikulam (Kerala).',
    specialStatusTa: 'முன்பு இந்திரா காந்தி வனவிலங்கு சரணாலயம் என அழைக்கப்பட்டது; டாப்சிலிப் முதன்மை சுற்றுலா தளம்.',
    examTipEn: 'Kozhikamuthi Elephant Camp in Anamalai preserves indigenous elephant conservation knowledge of Malasar tribes.',
    examTipTa: 'மலசர் பழங்குடியினரின் பாரம்பரிய யானை பராமரிப்பு அறிவு பொதிந்த கோழிகமுத்தி யானைகள் முகாம்.',
  },
  {
    id: 'tr-sathyamangalam',
    nameEn: 'Sathyamangalam Tiger Reserve (STR)',
    nameTa: 'சத்தியமங்கலம் புலிகள் காப்பகம்',
    districtEn: 'Erode',
    districtTa: 'ஈரோடு',
    declaredYear: 2013,
    coreAreaSqKm: 793.49,
    bufferAreaSqKm: 614.35,
    keyFaunaEn: 'Tiger, Leopard, Elephant, Striped Hyena, Blackbuck',
    keyFaunaTa: 'புலி, சிறுத்தை, யானை, வரிக் கழுதைப்புலி, கலைமான்',
    specialStatusEn: 'WINNER of the Prestigious International TX2 Award in 2022 for doubling its wild tiger population to 80+ since 2010.',
    specialStatusTa: '2010 முதல் புலிகள் எண்ணிக்கையை இருமடங்காக்கியதற்காக சர்வதேச புகழ்பெற்ற TX2 விருதை 2022-ல் வென்றது.',
    examTipEn: 'Critical wildlife corridor linking the Western Ghats (Nilgiris) with the Eastern Ghats (Biligiriranga Hills).',
    examTipTa: 'மேற்குத் தொடர்ச்சி மலையையும் கிழக்குத் தொடர்ச்சி மலையையும் இணைக்கும் மிக முக்கிய வனவிலங்கு வழித்தடம்.',
  },
  {
    id: 'tr-smtr',
    nameEn: 'Srivilliputhur-Megamalai Tiger Reserve (SMTR)',
    nameTa: 'ஸ்ரீவில்லிபுத்தூர் - மேகமலை புலிகள் காப்பகம்',
    districtEn: 'Virudhunagar & Theni',
    districtTa: 'விருதுநகர் & தேனி',
    declaredYear: 2021,
    coreAreaSqKm: 641.86,
    bufferAreaSqKm: 374.7,
    keyFaunaEn: 'Grizzled Giant Squirrel, Bengal Tiger, Slender Loris, Nilgiri Tahr',
    keyFaunaTa: 'சாம்பல் நிற அணில் (Grizzled Giant Squirrel), புலி, தேவாங்கு (Slender Loris), வரையாடு',
    specialStatusEn: 'Tamil Nadu’s 5th and India’s 51st Tiger Reserve. Formed by amalgamating Grizzled Squirrel Sanctuary and Megamalai Sanctuary.',
    specialStatusTa: 'தமிழகத்தின் 5-வது மற்றும் இந்தியாவின் 51-வது புலிகள் காப்பகம்; சாம்பல் அணில் & மேகமலை சரணாலயங்களை இணைத்து உருவாக்கப்பட்டது.',
    examTipEn: 'Protects the catchment area of River Vaigai, ensuring perennial water security for Madurai, Theni, and Ramanathapuram.',
    examTipTa: 'வைகை நதியின் நீர்ப்பிடிப்புப் பகுதியைப் பாதுகாக்கும் இயற்கை அரண்; மதுரை, தேனி மக்களின் குடிநீர் ஆதாரம்.',
  },
];

export const TN_FLAGSHIP_ECO_MISSIONS: EcoMission[] = [
  {
    id: 'mission-green-tn',
    nameEn: 'Tamil Nadu Green Climate Company (TNGCC)',
    nameTa: 'தமிழ்நாடு பசுமைக் காலநிலை நிறுவனம்',
    launchYear: 2021,
    nodalAgencyEn: 'Environment, Climate Change & Forests Department, GoTN',
    nodalAgencyTa: 'சுற்றுச்சூழல், காலநிலை மாற்றம் மற்றும் வனத்துறை',
    budgetOutlay: 'Special Purpose Vehicle (SPV) managing ₹1,000+ Cr Missions',
    keyObjectivesEn: [
      'First dedicated climate Special Purpose Vehicle (SPV) established by any Indian state.',
      'Governs three umbrella missions: Green Tamil Nadu Mission, TN Climate Change Mission, and TN Wetlands Mission.',
      'Setting up District Climate Change Missions headed by District Collectors.',
    ],
    keyObjectivesTa: [
      'இந்தியாவில் எந்த ஒரு மாநிலத்தாலும் தொடங்கப்பட்ட முதல் பிரத்யேக காலநிலை சிறப்பு நோக்க வாகனம் (SPV).',
      'பசுமைத் தமிழ்நாடு இயக்கம், தமிழ்நாடு காலநிலை மாற்ற இயக்கம், தமிழ்நாடு ஈரநிலங்கள் இயக்கம் ஆகியவற்றை வழிநடத்துகிறது.',
      'மாவட்ட ஆட்சியர்கள் தலைமையில் மாவட்ட காலநிலை மாற்ற இயக்கங்கள்.',
    ],
    keystoneSpeciesEn: 'Native species plantation (Neem, Pungai, Palmyra)',
    keystoneSpeciesTa: 'பாரம்பரிய மரக்கன்றுகள் நடுதல் (வேம்பு, புங்கை, பனை)',
  },
  {
    id: 'mission-project-nilgiri-tahr',
    nameEn: 'Project Nilgiri Tahr (திட்டம் வரையாடு)',
    nameTa: 'திட்டம் வரையாடு (Project Nilgiri Tahr)',
    launchYear: 2022,
    nodalAgencyEn: 'Advanced Institute for Wildlife Conservation (AIWC), Vandalur',
    nodalAgencyTa: 'மேம்பட்ட வனவிலங்கு பாதுகாப்பு நிறுவனம் (AIWC), வண்டலூர்',
    budgetOutlay: '₹25.14 Crore',
    keyObjectivesEn: [
      'Synchronized population estimation and radio-telemetry collar studies across Western Ghats habitat.',
      'Restoration of high-altitude montane shola-grasslands fragmented by invasive wattle and pine.',
      'Annual "Nilgiri Tahr Day" observed on October 7 (birth anniversary of Dr. E.R.C. Davidar, pioneer tahr researcher).',
    ],
    keyObjectivesTa: [
      'ஒருங்கிணைந்த கணக்கெடுப்பு மற்றும் ரேடியோ காலர் மூலம் சோலைப்புல்வெளிகளில் வரையாடுகளின் நடமாட்ட ஆய்வு.',
      'வாட்டில், பைன் போன்ற ஆக்கிரமிப்பு மரங்களை அகற்றி பாரம்பரிய சோலைப்புல்வெளிகளை மீட்டெடுத்தல்.',
      'அக்டோபர் 7-ஆம் தேதியை "வரையாடு தினமாக" அனுசரித்தல் (முன்னோடி ஆராய்ச்சியாளர் இ.ஆர்.சி. டேவிதார் பிறந்தநாள்).',
    ],
    keystoneSpeciesEn: 'Nilgiri Tahr (Nilgiritragus hylocrius)',
    keystoneSpeciesTa: 'வரையாடு (தமிழ்நாட்டின் மாநில விலங்கு)',
  },
  {
    id: 'mission-dugong-reserve',
    nameEn: 'Palk Bay Dugong Conservation Reserve',
    nameTa: 'பாக் வளைகுடா கடற்பசு பாதுகாப்பு காப்பகம்',
    launchYear: 2022,
    nodalAgencyEn: 'Tamil Nadu Forest Department & Wildlife Institute of India (WII)',
    nodalAgencyTa: 'தமிழ்நாடு வனத்துறை & இந்திய வனவிலங்கு நிறுவனம் (WII)',
    budgetOutlay: '₹5 Crore preliminary allocation',
    keyObjectivesEn: [
      'India’s FIRST dedicated Marine Dugong Reserve across 448 sq km in Palk Bay (Thanjavur & Pudukkottai coastal waters).',
      'Protection of extensive seagrass meadows (Halodule, Cymodocea) which are the exclusive vegetarian diet of Dugongs.',
      'Financial compensation for traditional fishermen who rescue and safely release entangled Dugongs from fishing nets.',
    ],
    keyObjectivesTa: [
      'பாக் வளைகுடாவில் தஞ்சாவூர், புதுக்கோட்டை கடலோரப் பகுதியில் 448 ச.கி.மீ பரப்பளவில் இந்தியாவின் முதல் கடற்பசு காப்பகம்.',
      'கடற்பசுக்களின் பிரத்யேக உணவான கடல்புல் படுக்கைகளை (Seagrass beds) பாதுகாத்தல்.',
      'வலைகளில் சிக்கும் கடற்பசுக்களைப் பத்திரமாக விடுவிக்கும் மீனவர்களுக்கு அரசு ஊக்கத்தொகை வழங்குதல்.',
    ],
    keystoneSpeciesEn: 'Dugong dugon (Sea Cow - Vulnerable IUCN)',
    keystoneSpeciesTa: 'கடற்பசு (Dugong dugon)',
  },
  {
    id: 'mission-wetlands-mission',
    nameEn: 'Tamil Nadu Wetlands Mission (ஈரநிலங்கள் இயக்கம்)',
    nameTa: 'தமிழ்நாடு ஈரநிலங்கள் இயக்கம்',
    launchYear: 2021,
    nodalAgencyEn: 'State Wetland Authority of Tamil Nadu (SWATN)',
    nodalAgencyTa: 'தமிழ்நாடு மாநில ஈரநில ஆணையம்',
    budgetOutlay: '₹115.15 Crore over 5 years',
    keyObjectivesEn: [
      'Ecological restoration of 100 priority wetlands across urban, peri-urban, and rural agro-ecosystems.',
      'Pioneering the international designation of 18 Ramsar sites, catapulting Tamil Nadu to rank #1 in India.',
      'Establishing comprehensive digitised wetland atlases and youth wetland champions ("Wetland Mitras").',
    ],
    keyObjectivesTa: [
      '100 முக்கிய ஈரநிலங்களை மீட்டெடுத்துப் பாதுகாக்கும் 5 ஆண்டுத் திட்டம்.',
      '18 ராம்சார் தளங்களைப் பெற்று இந்திய அளவில் தமிழ்நாட்டை முதலிடத்திற்கு உயர்த்திய வரலாற்று சாதனை.',
      'ஈரநில வரைபடம் மற்றும் "ஈரநில நண்பர்கள்" (Wetland Mitras) இளைஞர் அமைப்பு உருவாக்கம்.',
    ],
    keystoneSpeciesEn: 'Migratory waterfowl & Wetland biodiversity',
    keystoneSpeciesTa: 'வலசைப் பறவைகள் & ஈரநில பல்லுயிர் வளம்',
  },
];

export const TN_ECOLOGY_QUIZ: EcologyQuizQuestion[] = [
  {
    id: 'eco-q1',
    questionEn: 'Which state in India currently possesses the HIGHEST number of Ramsar Wetland Sites?',
    questionTa: 'இந்தியாவில் அதிக எண்ணிக்கையிலான ராம்சார் ஈரநில தளங்களைக் கொண்டுள்ள மாநிலம் எது?',
    optionsEn: ['Uttar Pradesh (10)', 'Tamil Nadu (18)', 'Kerala (3)', 'West Bengal (2)'],
    optionsTa: ['உத்தரப் பிரதேசம் (10)', 'தமிழ்நாடு (18)', 'கேரளா (3)', 'மேற்கு வங்கம் (2)'],
    correctIndex: 1,
    explanationEn: 'Tamil Nadu leads India with 18 Ramsar Sites, followed by Uttar Pradesh with 10 sites. Tamil Nadu added Nanjarayan Tank and Kazhuveli Bird Sanctuary in August 2024.',
    explanationTa: 'தமிழ்நாடு 18 ராம்சார் தளங்களுடன் இந்தியாவில் முதலிடத்தில் உள்ளது (இரண்டாம் இடம்: உ.பி - 10). 2024 ஆகஸ்டில் நஞ்சராயன் குளம் மற்றும் கழுவெளி சேர்க்கப்பட்டன.',
  },
  {
    id: 'eco-q2',
    questionEn: 'Which tiger reserve in Tamil Nadu won the prestigious International TX2 Award in 2022 for doubling wild tiger numbers?',
    questionTa: '2010 முதல் புலிகள் எண்ணிக்கையை இருமடங்காக்கியதற்காக 2022-ல் சர்வதேச TX2 விருதை வென்ற தமிழக புலிகள் காப்பகம் எது?',
    optionsEn: ['Mudumalai Tiger Reserve', 'Kalakkad Mundanthurai (KMTR)', 'Sathyamangalam Tiger Reserve', 'Anamalai Tiger Reserve'],
    optionsTa: ['முதுமலை புலிகள் காப்பகம்', 'களக்காடு முண்டந்துறை (KMTR)', 'சத்தியமங்கலம் புலிகள் காப்பகம்', 'ஆனைமலை புலிகள் காப்பகம்'],
    correctIndex: 2,
    explanationEn: 'Sathyamangalam Tiger Reserve (Erode district) was conferred the TX2 Award in 2022 by WWF and Global Tiger Forum for increasing its tiger population from 25 to over 80.',
    explanationTa: 'சத்தியமங்கலம் புலிகள் காப்பகம் (ஈரோடு) தனது புலிகளின் எண்ணிக்கையை 25-லிருந்து 80-க்கு மேல் உயர்த்தியதற்காக சர்வதேச TX2 விருதைப் பெற்றது.',
  },
  {
    id: 'eco-q3',
    questionEn: 'Where was India’s FIRST dedicated Dugong (Sea Cow) Conservation Reserve notified in 2022?',
    questionTa: '2022-ல் இந்தியாவின் முதல் கடற்பசு (Dugong) பாதுகாப்பு காப்பகம் எங்கு அறிவிக்கப்பட்டது?',
    optionsEn: ['Gulf of Kutch, Gujarat', 'Palk Bay (Thanjavur & Pudukkottai)', 'Chilika Lake, Odisha', 'Sundarbans, West Bengal'],
    optionsTa: ['கட்ச் வளைகுடா, குஜராத்', 'பாக் வளைகுடா (தஞ்சாவூர் & புதுக்கோட்டை)', 'சிலிகா ஏரி, ஒடிசா', 'சுந்தரவனம், மேற்கு வங்கம்'],
    correctIndex: 1,
    explanationEn: 'The Government of Tamil Nadu notified India’s first Dugong Conservation Reserve covering 448 sq km in Palk Bay along the coastal waters of Thanjavur and Pudukkottai districts.',
    explanationTa: 'தமிழ்நாடு அரசு தஞ்சாவூர் மற்றும் புதுக்கோட்டை கடலோரப் பகுதியில் 448 ச.கி.மீ பரப்பளவில் இந்தியாவின் முதல் கடற்பசு காப்பகத்தை அறிவித்தது.',
  },
  {
    id: 'eco-q4',
    questionEn: 'October 7 is celebrated annually in Tamil Nadu as "Nilgiri Tahr Day" in honor of whose birth anniversary?',
    questionTa: 'யாருடைய பிறந்தநாளை முன்னிட்டு அக்டோபர் 7-ஆம் தேதி ஆண்டுதோறும் "வரையாடு தினமாக" கொண்டாடப்படுகிறது?',
    optionsEn: ['Salim Ali', 'E.R.C. Davidar', 'M.S. Swaminathan', 'Kavaloor Vainu Bappu'],
    optionsTa: ['சலீம் அலி', 'இ.ஆர்.சி. டேவிதார்', 'எம்.எஸ். சுவாமிநாதன்', 'வைணு பாப்பு'],
    correctIndex: 1,
    explanationEn: 'October 7 is celebrated as Nilgiri Tahr Day commemorating Dr. E.R.C. Davidar, who conducted the first comprehensive scientific survey on the Nilgiri Tahr in 1975.',
    explanationTa: '1975-ல் வரையாடுகள் குறித்து முதன்முதலில் அறிவியல் பூர்வ கணக்கெடுப்பு நடத்திய இ.ஆர்.சி. டேவிதார் அவர்களின் பிறந்தநாளான அக்டோபர் 7 வரையாடு தினமாக அனுசரிக்கப்படுகிறது.',
  },
  {
    id: 'eco-q5',
    questionEn: 'Which Shola forest in Tamil Nadu became the FIRST high-altitude montane forest in the state to be declared a Ramsar site in 2024?',
    questionTa: '2024-ல் ராம்சார் தகுதியைப் பெற்ற தமிழ்நாட்டின் முதலாவது உயர் மலை சோலைக் காடு எது?',
    optionsEn: ['Kodaikanal Shola', 'Longwood Shola (Kotagiri, Nilgiris)', 'Coonoor Shola', 'Top Slip Shola'],
    optionsTa: ['கொடைக்கானல் சோலை', 'லாங்வுட் சோலை (கோத்தகிரி, நீலகிரி)', 'குன்னூர் சோலை', 'டாப்சிலிப் சோலை'],
    correctIndex: 1,
    explanationEn: 'Longwood Shola in Kotagiri (The Nilgiris) covers 116 hectares and is a crucial water source for Kotagiri township and the Bhavani river basin. Designated in January 2024.',
    explanationTa: 'கோத்தகிரியிலுள்ள லாங்வுட் சோலை (116 ஹெக்டேர்) பவானி ஆற்றுக்கு நீராதாரமாக விளங்கும் சோலைக்காடு; 2024 ஜனவரியில் ராம்சார் தகுதி பெற்றது.',
  },
];
