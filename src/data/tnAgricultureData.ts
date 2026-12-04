/**
 * Aspire1 — Tamil Nadu Agriculture, Cropping Systems & Irrigation Canal Network
 * 
 * Statutory & Academic Alignment:
 * - TNPSC Preliminary & Mains: Unit 3 (Geography of Tamil Nadu - Agriculture, Irrigation & Water Resources)
 * - Unit 9 (Development Administration in TN - Agrarian Economy & Rural Development)
 * - TNSCERT Samacheer Kalvi 10th & 11th Geography & Economics
 * - TN Agriculture & Farmers Welfare Department Policy Notes (2024-2026)
 * - Water Resources Department (WRD) Dam & Canal Registries
 */

export interface AgroClimaticZone {
  id: string;
  nameEn: string;
  nameTa: string;
  districtsCoveredEn: string[];
  districtsCoveredTa: string[];
  annualRainfallMm: number;
  predominantSoilEn: string;
  predominantSoilTa: string;
  majorCropsEn: string[];
  majorCropsTa: string[];
  highYieldFactEn: string;
  highYieldFactTa: string;
}

export interface CroppingSeason {
  id: string;
  nameEn: string;
  nameTa: string;
  sowingHarvestMonthsEn: string;
  sowingHarvestMonthsTa: string;
  durationDays: string;
  primaryCropsEn: string;
  primaryCropsTa: string;
  geographicalBeltsEn: string;
  geographicalBeltsTa: string;
  examTrapEn: string;
  examTrapTa: string;
}

export interface IrrigationProject {
  id: string;
  nameEn: string;
  nameTa: string;
  riverEn: string;
  riverTa: string;
  districtLocationEn: string;
  districtLocationTa: string;
  commissionYear: string;
  commandAreaAcres: string;
  builderEngineerEn: string;
  builderEngineerTa: string;
  technicalHighlightsEn: string;
  technicalHighlightsTa: string;
  examProvenanceEn: string;
  examProvenanceTa: string;
}

export interface AgriQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
}

export const TN_7_AGRO_CLIMATIC_ZONES: AgroClimaticZone[] = [
  {
    id: 'zone-cauvery-delta',
    nameEn: 'Cauvery Delta Zone (Granary of South India)',
    nameTa: 'காவிரி டெல்டா மண்டலம் (தென்னிந்தியாவின் நெற்களஞ்சியம்)',
    districtsCoveredEn: ['Thanjavur', 'Tiruvarur', 'Nagapattinam', 'Mayiladuthurai', 'Parts of Cuddalore & Pudukkottai'],
    districtsCoveredTa: ['தஞ்சாவூர்', 'திருவாரூர்', 'நாகப்பட்டினம்', 'மயிலாடுதுறை', 'கடலூர் & புதுக்கோட்டையின் பகுதிகள்'],
    annualRainfallMm: 1050,
    predominantSoilEn: 'Deep alluvial soil (வண்டல் மண்) deposited by River Cauvery and its distributaries.',
    predominantSoilTa: 'காவிரி மற்றும் அதன் கிளை நதிகளால் படியவைக்கப்பட்ட ஆழமான வளமான வண்டல் மண்.',
    majorCropsEn: ['Paddy (Rice)', 'Pulses (Blackgram, Greengram as rice-fallow crops)', 'Banana', 'Sugarcane', 'Coconut'],
    majorCropsTa: ['நெல்', 'பருப்பு வகைகள் (உளுந்து, பாசிப்பயறு - நெல் தரிசு பயிர்கள்)', 'வாழை', 'கரும்பு', 'தென்னை'],
    highYieldFactEn: 'Rice fallow pulses (உளுந்து/பயறு) utilize residual moisture without additional irrigation, enriching soil nitrogen naturally.',
    highYieldFactTa: 'நெல் அறுவடைக்கு முன் எஞ்சிய ஈரப்பதத்தில் விதைக்கப்படும் உளுந்து மற்றும் பயறு, வளிமண்டல தழைச்சத்தை மண்ணில் நிலைநிறுத்துகிறது.',
  },
  {
    id: 'zone-north-eastern',
    nameEn: 'North Eastern Zone',
    nameTa: 'வடகிழக்கு மண்டலம்',
    districtsCoveredEn: ['Kanchipuram', 'Tiruvallur', 'Chengalpattu', 'Vellore', 'Ranipet', 'Tirupathur', 'Tiruvannamalai', 'Villupuram', 'Kallakurichi'],
    districtsCoveredTa: ['காஞ்சிபுரம்', 'திருவள்ளூர்', 'செங்கல்பட்டு', 'வேலூர்', 'ராணிப்பேட்டை', 'திருப்பத்தூர்', 'திருவண்ணாமலை', 'விழுப்புரம்', 'கள்ளக்குறிச்சி'],
    annualRainfallMm: 1105,
    predominantSoilEn: 'Red sandy loam, clayey, and coastal alluvial along the Coromandel coast.',
    predominantSoilTa: 'செம்மண், களிமண் மற்றும் கடலோர வண்டல் மண்.',
    majorCropsEn: ['Paddy', 'Groundnut', 'Sugarcane', 'Ragi', 'Watermelon'],
    majorCropsTa: ['நெல்', 'நிலக்கடலை', 'கரும்பு', 'கேழ்வரகு', 'தர்பூசணி'],
    highYieldFactEn: 'Receives the HIGHEST rainfall from the Northeast Monsoon (October to December), making tank irrigation (ஏரிப் பாசனம்) predominant.',
    highYieldFactTa: 'வடகிழக்கு பருவமழையால் அதிக மழையைப் பெறும் மண்டலம்; தமிழகத்தில் ஏரிப்பாசனம் அதிகம் உள்ள பகுதி.',
  },
  {
    id: 'zone-western',
    nameEn: 'Western Zone (Kongu Agro-Belt)',
    nameTa: 'மேற்கு மண்டலம் (கொங்கு மண்டலம்)',
    districtsCoveredEn: ['Coimbatore', 'Tiruppur', 'Erode', 'Karur (part)', 'Dindigul (part)'],
    districtsCoveredTa: ['கோயம்புத்தூர்', 'திருப்பூர்', 'ஈரோடு', 'கரூர்', 'திண்டுக்கல்'],
    annualRainfallMm: 715,
    predominantSoilEn: 'Red loam and black cotton soil (கரிசல் மண்).',
    predominantSoilTa: 'செம்பொறை மண் மற்றும் பருத்தி விளையும் கரிசல் மண்.',
    majorCropsEn: ['Cotton', 'Sugarcane', 'Turmeric (Erode GI)', 'Maize', 'Coconut', 'Poultry & Dairying'],
    majorCropsTa: ['பருத்தி', 'கரும்பு', 'மஞ்சள் (ஈரோடு புவிசார் குறியீடு)', 'மக்காச்சோளம்', 'தென்னை', 'கால்நடை வளர்ப்பு'],
    highYieldFactEn: 'Hub for precision micro-irrigation (Drip & Sprinkler) and largest producer of Turmeric, Coconut, and Maize in Tamil Nadu.',
    highYieldFactTa: 'சொட்டுநீர்ப் பாசனத்தில் முதன்மை மண்டலம்; மஞ்சள் மற்றும் மக்காச்சோள உற்பத்தியில் முதலிடம்.',
  },
  {
    id: 'zone-north-western',
    nameEn: 'North Western Zone',
    nameTa: 'வடமேற்கு மண்டலம்',
    districtsCoveredEn: ['Dharmapuri', 'Krishnagiri', 'Salem', 'Namakkal'],
    districtsCoveredTa: ['தருமபுரி', 'கிருஷ்ணகிரி', 'சேலம்', 'நாமக்கல்'],
    annualRainfallMm: 875,
    predominantSoilEn: 'Non-calcareous red soils and gravelly sandy soils.',
    predominantSoilTa: 'சுண்ணாம்பற்ற செம்மண் மற்றும் சரளை மண்.',
    majorCropsEn: ['Millets (Samai, Ragi, Kambu)', 'Mango (Krishnagiri Hub)', 'Tapioca (சேலம் ஜவ்வரிசி)', 'Tomato', 'Egg/Poultry'],
    majorCropsTa: ['சிறுதானியங்கள் (சாமை, கேழ்வரகு, கம்பு)', 'மாம்பழம் (கிருஷ்ணகிரி)', 'மரவள்ளிக்கிழங்கு (சேலம் ஜவ்வரிசி)', 'தக்காளி', 'முட்டை உற்பத்தி'],
    highYieldFactEn: 'Krishnagiri and Dharmapuri form the "Mango Capital of Tamil Nadu"; Salem is the national hub for Tapioca Sago (Sago Salem GI Tag).',
    highYieldFactTa: 'கிருஷ்ணகிரி மாம்பழ உற்பத்தியிலும், சேலம் மரவள்ளிக்கிழங்கு ஜவ்வரிசி உற்பத்தியிலும் (புவிசார் குறியீடு) சர்வதேச தரம் பெற்றவை.',
  },
  {
    id: 'zone-southern',
    nameEn: 'Southern Zone (Rain-Shadow Plains)',
    nameTa: 'தென் மண்டலம் (மழைமறைவு வறண்ட சமவெளி)',
    districtsCoveredEn: ['Madurai', 'Sivagangai', 'Ramanathapuram', 'Virudhunagar', 'Thoothukudi', 'Tirunelveli', 'Tenkasi'],
    districtsCoveredTa: ['மதுரை', 'சிவகங்கை', 'ராமநாதபுரம்', 'விருதுநகர்', 'தூத்துக்குடி', 'திருநெல்வேலி', 'தென்காசி'],
    annualRainfallMm: 850,
    predominantSoilEn: 'Deep black soils, coastal saline soils, and red sandy soils.',
    predominantSoilTa: 'ஆழமான கரிசல் மண், உவர் மண் மற்றும் செம்மண்.',
    majorCropsEn: ['Cotton', 'Chillies (Ramanathapuram Mundu Chilli GI)', 'Pulses', 'Millets', 'Salt Pans', 'Palmyra'],
    majorCropsTa: ['பருத்தி', 'மிளகாய் (ராமநாதபுரம் முண்டு மிளகாய் GI)', 'பயறு வகைகள்', 'சிறு தானியங்கள்', 'உப்பு உற்பத்தி', 'பனை'],
    highYieldFactEn: 'Ramanathapuram Mundu Chilli (குண்டு மிளகாய்) is drought-tolerant and holds a GI Tag. Irrigated by Kanmois (கண்மாய்கள்) and Vaigai/Gundar canals.',
    highYieldFactTa: 'ராமநாதபுரம் குண்டு மிளகாய் வறட்சியைத் தாங்கும் பயிர் (GI Tag); கண்மாய் பாசனத்தை அதிகம் நம்பியுள்ள மண்டலம்.',
  },
  {
    id: 'zone-high-rainfall',
    nameEn: 'High Rainfall Zone',
    nameTa: 'அதிமழை மண்டலம்',
    districtsCoveredEn: ['Kanniyakumari District'],
    districtsCoveredTa: ['கன்னியாகுமரி மாவட்டம்'],
    annualRainfallMm: 1465,
    predominantSoilEn: 'Deep red loam and lateritic soil (செம்பொறை மண்).',
    predominantSoilTa: 'செம்பொறை மண் மற்றும் வளமான செம்மண்.',
    majorCropsEn: ['Rubber (ரப்பர்)', 'Paddy', 'Banana (Matti Banana GI)', 'Cloves (Marunthuvazhmalai Cloves GI)', 'Tapioca'],
    majorCropsTa: ['இயற்கை ரப்பர்', 'நெல்', 'மட்டி வாழை (GI Tag)', 'கன்னியாகுமரி கிராம்பு (GI Tag)', 'மரவள்ளிக்கிழங்கு'],
    highYieldFactEn: 'ONLY district in Tamil Nadu that benefits equally from BOTH South-West Monsoon (June-Sept) and North-East Monsoon (Oct-Dec).',
    highYieldFactTa: 'தென்மேற்கு மற்றும் வடகிழக்கு ஆகிய இரு பருவமழைகளாலும் சமமான மழைப்பொழிவைப் பெறும் தமிழகத்தின் ஒரே மாவட்டம்.',
  },
  {
    id: 'zone-hilly',
    nameEn: 'Hilly and High Altitude Zone',
    nameTa: 'மலை மற்றும் உயர் குன்று மண்டலம்',
    districtsCoveredEn: ['The Nilgiris', 'Kodaikanal (Dindigul)', 'Yercaud (Shevaroys)', 'Kolli Hills (Namakkal)'],
    districtsCoveredTa: ['நீலகிரி', 'கொடைக்கானல்', 'ஏற்காடு (சேர்வராயன்)', 'கொல்லிமலை'],
    annualRainfallMm: 1800,
    predominantSoilEn: 'Laterite and humic forest soil rich in organic matter.',
    predominantSoilTa: 'மட்கிய இலைதழை உரங்கள் நிறைந்த வன செம்பொறை மண்.',
    majorCropsEn: ['Tea (Nilgiri Orthodox Tea GI)', 'Coffee', 'Potato', 'Carrot', 'Cardamom', 'Pepper'],
    majorCropsTa: ['தேயிலை (நீலகிரி ஆர்த்தடாக்ஸ் டீ GI)', 'காப்பி', 'உருளைக்கிழங்கு', 'கேரட்', 'ஏலக்காய்', 'மிளகு'],
    highYieldFactEn: 'Highest elevation agriculture in South India; terrace farming (படிமட்ட விவசாயம்) prevents steep hill soil erosion.',
    highYieldFactTa: 'படிமட்ட விவசாய முறை மூலம் மண் அரிப்பு தடுக்கப்பட்டு பயிரிடப்படுகிறது.',
  },
];

export const TN_CROPPING_SEASONS: CroppingSeason[] = [
  {
    id: 'season-kuruvai',
    nameEn: 'Kuruvai (குறுவை பருவம்)',
    nameTa: 'குறுவை பருவம்',
    sowingHarvestMonthsEn: 'Sowing: June - July | Harvest: September - October',
    sowingHarvestMonthsTa: 'விதைப்பு: ஜூன் - ஜூலை | அறுவடை: செப்டம்பர் - அக்டோபர்',
    durationDays: '105 - 120 Days (Short Duration)',
    primaryCropsEn: 'Paddy (Short-duration HYV: ADT 36, ADT 43, TPS 5), Millets',
    primaryCropsTa: 'குறுகிய கால நெல் ரகங்கள் (ADT 36, ADT 43, TPS 5)',
    geographicalBeltsEn: 'Cauvery Delta (Thanjavur, Tiruvarur, Mayiladuthurai) dependent on Mettur Dam water release.',
    geographicalBeltsTa: 'காவிரி டெல்டா மாவட்டங்கள் (மேட்டூர் அணை நீர் திறப்பைச் சார்ந்தது).',
    examTrapEn: 'Traditional date of Mettur Dam opening for Kuruvai is JUNE 12. If Mettur water is delayed, farmers rely on filter points/borewells.',
    examTrapTa: 'குறுவை சாகுபடிக்காக மேட்டூர் அணை திறக்கப்படும் பாரம்பரிய நாள் ஜூன் 12.',
  },
  {
    id: 'season-samba',
    nameEn: 'Samba (சம்பா பருவம்)',
    nameTa: 'சம்பா பருவம்',
    sowingHarvestMonthsEn: 'Sowing: August - September | Harvest: January - February (Pongal)',
    sowingHarvestMonthsTa: 'விதைப்பு: ஆகஸ்ட் - செப்டம்பர் | அறுவடை: ஜனவரி - பிப்ரவரி (பொங்கல்)',
    durationDays: '130 - 150 Days (Long Duration)',
    primaryCropsEn: 'Paddy (Long-duration: CR 1009, BPT 5204, Ponni), Sugarcane, Cotton',
    primaryCropsTa: 'நீண்ட கால நெல் ரகங்கள் (பொன்னி, CR 1009, ஆந்திரா பொன்னி), கரும்பு',
    geographicalBeltsEn: 'Entire Tamil Nadu; accounts for over 65% of the total rice production in the state.',
    geographicalBeltsTa: 'தமிழகம் முழுவதும்; மாநிலத்தின் 65%-க்கும் அதிகமான நெல் உற்பத்தியை வழங்கும் முதன்மைப் பருவம்.',
    examTrapEn: 'Main cropping season of Tamil Nadu supported by the Northeast Monsoon rains.',
    examTrapTa: 'வடகிழக்கு பருவமழையை முழுமையாகப் பயன்படுத்தி சாகுபடி செய்யப்படும் முதன்மைப் பருவம்.',
  },
  {
    id: 'season-thaladi',
    nameEn: 'Thaladi / Pishanam (தாளடி / பிசானம்)',
    nameTa: 'தாளடி / பிசானம் பருவம்',
    sowingHarvestMonthsEn: 'Sowing: September - October | Harvest: February - March',
    sowingHarvestMonthsTa: 'விதைப்பு: செப்டம்பர் - அக்டோபர் | அறுவடை: பிப்ரவரி - மார்ச்',
    durationDays: '130 - 135 Days (Medium Duration)',
    primaryCropsEn: 'Second paddy crop in double-crop wetlands (CO 43, ADT 38)',
    primaryCropsTa: 'இருபோக நன்செய் நிலங்களில் இரண்டாவது நெல் பயிர் (CO 43, ADT 38)',
    geographicalBeltsEn: 'Cauvery Delta (called Thaladi) and Tirunelveli/Tenkasi/Kanyakumari (called Pishanam).',
    geographicalBeltsTa: 'காவிரி டெல்டாவில் "தாளடி" எனவும், திருநெல்வேலி/தென்காசி/குமரியில் "பிசானம்" எனவும் அழைக்கப்படுகிறது.',
    examTrapEn: 'Thaladi is planted immediately after harvesting Kuruvai on the same field using the existing stubble nutrition.',
    examTrapTa: 'குறுவை அறுவடை செய்யப்பட்ட அதே வயலில் உடனே பயிரிடப்படும் இரண்டாவது போகப் பயிர்.',
  },
  {
    id: 'season-navarai',
    nameEn: 'Navarai / Kodai (நவரை / கோடை பருவம்)',
    nameTa: 'நவரை / கோடை பருவம்',
    sowingHarvestMonthsEn: 'Sowing: December - January | Harvest: April - May',
    sowingHarvestMonthsTa: 'விதைப்பு: டிசம்பர் - ஜனவரி | அறுவடை: ஏப்ரல் - மே',
    durationDays: '100 - 115 Days',
    primaryCropsEn: 'Pulses, Oilseeds (Groundnut, Sesame), Vegetables, Short-duration Paddy under wells',
    primaryCropsTa: 'பருப்பு வகைகள், எண்ணெய் வித்துக்கள் (நிலக்கடலை, எள்), காய்கறிகள்',
    geographicalBeltsEn: 'Well-irrigated command areas of Northern and Western Tamil Nadu.',
    geographicalBeltsTa: 'கிணற்றுப் பாசன வசதி கொண்ட வட மற்றும் மேற்கு மாவட்டங்கள்.',
    examTrapEn: 'Summer crop with high solar radiation; produces high oil content in groundnut and sesame.',
    examTrapTa: 'அதிக சூரிய வெளிச்சம் கொண்ட கோடைப் பருவம்; எண்ணெய் வித்துக்கள் சாகுபடிக்கு உகந்தது.',
  },
];

export const TN_IRRIGATION_PROJECTS: IrrigationProject[] = [
  {
    id: 'irr-grand-anicut',
    nameEn: 'Grand Anicut (Kallanai - கல்லணை)',
    nameTa: 'கல்லணை (Grand Anicut)',
    riverEn: 'River Cauvery',
    riverTa: 'காவிரி ஆறு',
    districtLocationEn: 'Thanjavur (near Tiruchirappalli border)',
    districtLocationTa: 'தஞ்சாவூர் (திருச்சி எல்லை அருகே)',
    commissionYear: '2nd Century CE (Sangam Era)',
    commandAreaAcres: '10,00,000+ Acres',
    builderEngineerEn: 'Karikala Chola (கரிகால் பெருவளத்தான்) / Modernized by Sir Arthur Cotton in 1839',
    builderEngineerTa: 'கரிகால் சோழன் / 1839-ல் சர் ஆர்தர் காட்டன் நவீனப்படுத்தினார்',
    technicalHighlightsEn: 'World’s OLDEST functional water diversion dam. Divides River Cauvery into four streams: Cauvery (காவிரி), Vennar (வெண்ணாறு), Kollidam / Coleroon (கொள்ளிடம்), and Grand Anicut Canal (கல்லணைக் கால்வாய்).',
    technicalHighlightsTa: 'உலகின் மிகப் பழமையான பயன்பாட்டில் உள்ள தடுப்பணை. காவிரியை நான்கு கிளைகளாகப் பிரிக்கிறது: காவிரி, வெண்ணாறு, கொள்ளிடம் மற்றும் கல்லணைக் கால்வாய்.',
    examProvenanceEn: 'Sir Arthur Cotton was so inspired by Karikala Chola’s unhewn stone foundation in sand that he named it the "Grand Anicut" and replicated the design for the Godavari barrage (Dowleswaram).',
    examProvenanceTa: 'சர் ஆர்தர் காட்டன் இதன் மணல் அடித்தளக் கட்டுமான நுட்பத்தை வியந்து இதற்கு "Grand Anicut" எனப் பெயரிட்டு, கோதாவரி தடுப்பணையை இதே நுட்பத்தில் கட்டினார்.',
  },
  {
    id: 'irr-mettur-dam',
    nameEn: 'Mettur Dam (Stanley Reservoir)',
    nameTa: 'மேட்டூர் அணை (ஸ்டான்லி நீர்த்தேக்கம்)',
    riverEn: 'River Cauvery',
    riverTa: 'காவிரி ஆறு',
    districtLocationEn: 'Salem District',
    districtLocationTa: 'சேலம் மாவட்டம்',
    commissionYear: '1934 (Commenced in 1925)',
    commandAreaAcres: '16,00,000+ Acres across 12 Delta districts',
    builderEngineerEn: 'Sir George Townshend Boag & Col. W.M. Ellis (Governor Sir George Stanley)',
    builderEngineerTa: 'கர்னல் எல்லிஸ் & சர் ஜார்ஜ் டவுன்செண்ட் போக் (ஆளுநர் ஜார்ஜ் ஸ்டான்லி)',
    technicalHighlightsEn: 'Largest dam in Tamil Nadu with full reservoir level (FRL) of 120 feet and storage capacity of 93.47 TMC. Supplies irrigation water to Cauvery Delta and generates hydro power.',
    technicalHighlightsTa: '120 அடி முழு கொள்ளளவு மற்றும் 93.47 TMC நீர் கொள்ளளவு கொண்ட தமிழகத்தின் மிகப்பெரிய அணை. 12 டெல்டா மாவட்டங்களின் பாசன ஆதாரம்.',
    examProvenanceEn: 'Built to regulate flow into the Cauvery Delta following the historic 1924 Cauvery Water Agreement between Madras Presidency and Kingdom of Mysore.',
    examProvenanceTa: '1924 சென்னை மாகாணம் - மைசூர் சமஸ்தான காவிரி நீர் ஒப்பந்தத்தின்படி பாசனத்தை முறைப்படுத்த 1934-ல் கட்டி முடிக்கப்பட்டது.',
  },
  {
    id: 'irr-mullaperiyar',
    nameEn: 'Mullaperiyar Dam',
    nameTa: 'முல்லைப் பெரியாறு அணை',
    riverEn: 'Periyar & Mullayar Rivers',
    riverTa: 'பெரியாறு & முல்லையாறு',
    districtLocationEn: 'Located in Idukki (Kerala) — Operated by Government of Tamil Nadu',
    districtLocationTa: 'இடுக்கி (கேரளா) - தமிழ்நாடு அரசால் பராமரிக்கப்பட்டு இயக்கப்படுகிறது',
    commissionYear: '1895',
    commandAreaAcres: '2,23,000 Acres across 5 Southern Districts',
    builderEngineerEn: 'Col. John Pennycuick (ராயல் இன்ஜினியர்ஸ்)',
    builderEngineerTa: 'கர்னல் ஜான் பென்னிகுவிக் (தனது சொந்த சொத்துக்களை விற்று அணையைக் கட்டியவர்)',
    technicalHighlightsEn: 'Gravity dam constructed of limestone and surkhi (lime-brick powder mortar). Waters flowing west into the Arabian Sea were diverted eastwards through a 1.6 km tunnel into River Vaigai basin.',
    technicalHighlightsTa: 'சுண்ணாம்பு மற்றும் சுர்க்கி கலவையால் கட்டப்பட்ட ஈர்ப்பு அணை; அரபிக்கடலில் வீணாகக் கலந்த மேற்கு நோக்கிய நீரை 1.6 கி.மீ சுரங்கப்பாதை மூலம் கிழக்கு நோக்கி வைகை வடிநிலத்திற்குத் திருப்பியது.',
    examProvenanceEn: 'Transformed the parched drought-prone southern districts (Theni, Dindigul, Madurai, Sivagangai, Ramanathapuram) into a fertile agrarian belt. Built under a 999-year lease signed in 1886.',
    examProvenanceTa: 'தேனி, திண்டுக்கல், மதுரை, சிவகங்கை, ராமநாதபுரம் ஆகிய 5 மாவட்டங்களின் வாழ்வாதாரம்; 1886-ல் போடப்பட்ட 999 ஆண்டு குத்தகை ஒப்பந்தத்தின் கீழ் இயங்குகிறது.',
  },
  {
    id: 'irr-pap',
    nameEn: 'Parambikulam-Aliyar Project (PAP)',
    nameTa: 'பரம்பிக்குளம் - ஆழியாறு திட்டம் (PAP)',
    riverEn: 'Inter-basin transfer of 7 rivers (Anamalai hills: Sholayar, Parambikulam, Aliyar, Palar)',
    riverTa: 'ஆனைமலை 7 ஆறுகளின் நீர் இணைப்பு (சோலையாறு, பரம்பிக்குளம், ஆழியாறு, பாலாறு)',
    districtLocationEn: 'Coimbatore & Tiruppur Districts (and Palakkad, Kerala)',
    districtLocationTa: 'கோயம்புத்தூர் & திருப்பூர் (மற்றும் பாலக்காடு, கேரளா)',
    commissionYear: '1962 (Inaugurated by Prime Minister Nehru & CM Kamarajar)',
    commandAreaAcres: '4,25,000 Acres in drought-prone Kongu belt',
    builderEngineerEn: 'Pioneered by K. Kamarajar, C. Subramaniam & V.K. Ramasamy',
    builderEngineerTa: 'பெருந்தலைவர் காமராஜர் & சி. சுப்பிரமணியம் ஆகியோரால் முன்னெடுக்கப்பட்டது',
    technicalHighlightsEn: 'Ingenious engineering multi-river trans-basin diversion linking Western Ghats rivers through a series of 8 dams, 4 powerhouses, and 53 km of tunnels.',
    technicalHighlightsTa: '8 அணைகள், 4 நீர்மின் நிலையங்கள் மற்றும் 53 கி.மீ சுரங்கப்பாதைகள் மூலம் மேற்கு நோக்கிப் பாயும் நதிகளை கிழக்கு நோக்கித் திருப்பி கொங்கு வறட்சி நிலங்களுக்கு பாசனம் அளிக்கும் சாதனை.',
    examProvenanceEn: 'Benchmark model of inter-state water sharing cooperative federalism between Tamil Nadu and Kerala signed in 1958.',
    examProvenanceTa: 'மாநிலங்களுக்கு இடையேயான கூட்டுறவு கூட்டாட்சி மற்றும் நதிநீர் பகிர்வுக்கு மிகச்சிறந்த வரலாற்று மாதிரி.',
  },
];

export const TN_AGRI_QUIZ: AgriQuizQuestion[] = [
  {
    id: 'agri-q1',
    questionEn: 'Which ancient monarch engineered the Grand Anicut (Kallanai) on River Cauvery in the 2nd Century CE, which remains the oldest operational dam in the world?',
    questionTa: '2-ஆம் நூற்றாண்டில் காவிரி ஆற்றில் உலகின் மிகப்பழமையான பயன்பாட்டில் உள்ள கல்லணையை கட்டிய சங்க கால மன்னன் யார்?',
    optionsEn: ['Raja Raja Chola I', 'Karikala Chola', 'Nedunjeliyan', 'Cheran Senguttuvan'],
    optionsTa: ['முதலாம் ராஜராஜ சோழன்', 'கரிகால் சோழன்', 'நெடுஞ்செழியன்', 'சேரன் செங்குட்டுவன்'],
    correctIndex: 1,
    explanationEn: 'Karikala Chola constructed the Grand Anicut (Kallanai) in the 2nd Century CE using unhewn stones across the flowing Cauvery sand bed. Sir Arthur Cotton later modernized it in the 19th Century.',
    explanationTa: 'கரிகால் சோழன் 2-ஆம் நூற்றாண்டில் பாயும் காவிரி ஆற்று மணலில் பாறைகளை அடுக்கி கல்லணையைக் கட்டினார்; பின்னர் சர் ஆர்தர் காட்டன் இதனை நவீனப்படுத்தினார்.',
  },
  {
    id: 'agri-q2',
    questionEn: 'Which district in Tamil Nadu is the ONLY one to benefit equally from both the South-West Monsoon and the North-East Monsoon?',
    questionTa: 'தென்மேற்கு பருவமழை மற்றும் வடகிழக்கு பருவமழை ஆகிய இரண்டினாலும் சமமான பலனைப் பெறும் தமிழகத்தின் ஒரே மாவட்டம் எது?',
    optionsEn: ['The Nilgiris', 'Kanniyakumari', 'Thanjavur', 'Coimbatore'],
    optionsTa: ['நீலகிரி', 'கன்னியாகுமரி', 'தஞ்சாவூர்', 'கோயம்புத்தூர்'],
    correctIndex: 1,
    explanationEn: 'Kanniyakumari district (High Rainfall Zone) receives substantial rainfall from both the Southwest Monsoon (June-September) and the Northeast Monsoon (October-December), recording over 1,465 mm annually.',
    explanationTa: 'கன்னியாகுமரி மாவட்டம் இரு பருவமழைகளாலும் சமமான மழைப்பொழிவைப் பெற்று ஆண்டுக்கு 1,465 மி.மீ-க்கும் மேல் மழையைப் பெறுகிறது.',
  },
  {
    id: 'agri-q3',
    questionEn: 'What is the traditional official date on which the sluice gates of the Mettur Dam are opened annually for the Kuruvai paddy season?',
    questionTa: 'குறுவை நெல் சாகுபடிக்காக ஆண்டுதோறும் மேட்டூர் அணை பாரம்பரியமாக திறக்கப்படும் அதிகாரப்பூர்வ நாள் எது?',
    optionsEn: ['May 1', 'June 12', 'July 15', 'August 15'],
    optionsTa: ['மே 1', 'ஜூன் 12', 'ஜூலை 15', 'ஆகஸ்ட் 15'],
    correctIndex: 1,
    explanationEn: 'June 12 is the customary date for opening the Mettur Dam for Kuruvai cultivation across the 12 Cauvery delta districts, timed with the arrival of Cauvery inflows from the southwest monsoon.',
    explanationTa: 'காவிரி டெல்டாவின் 12 மாவட்டங்களில் குறுவை சாகுபடிக்காக மேட்டூர் அணை திறக்கப்படும் பாரம்பரிய நாள் ஜூன் 12 ஆகும்.',
  },
  {
    id: 'agri-q4',
    questionEn: 'Who was the British Royal Engineers officer who sold his family properties in England to complete the construction of the Mullaperiyar Dam in 1895?',
    questionTa: '1895-ல் நிதிப்பற்றாக்குறை ஏற்பட்டபோது தனது இங்கிலாந்து பூர்வீக சொத்துக்களை விற்று முல்லைப் பெரியாறு அணையைக் கட்டி முடித்த பிரிட்டிஷ் பொறியாளர் யார்?',
    optionsEn: ['Sir Arthur Cotton', 'Col. John Pennycuick', 'Col. W.M. Ellis', 'Major H.M. Durand'],
    optionsTa: ['சர் ஆர்தர் காட்டன்', 'கர்னல் ஜான் பென்னிகுவிக்', 'கர்னல் டபிள்யூ.எம். எல்லிஸ்', 'மேஜர் டுரான்ட்'],
    correctIndex: 1,
    explanationEn: 'Col. John Pennycuick sold his family estate in England to complete the Mullaperiyar Dam when the British administration stopped funding following a massive flood in 1895. He is revered across Theni and Madurai districts.',
    explanationTa: 'கர்னல் ஜான் பென்னிகுவிக் கடுமையான வெள்ளத்தால் அரசு நிதி நிறுத்தப்பட்டபோது, தனது சொந்த சொத்துக்களை விற்று முல்லைப் பெரியாறு அணையைக் கட்டினார்; தென் மாவட்ட மக்களால் இன்றும் போற்றப்படுகிறார்.',
  },
  {
    id: 'agri-q5',
    questionEn: 'Which cropping season accounts for over 65% of the total rice production in Tamil Nadu and is harvested during the Pongal festival?',
    questionTa: 'தமிழகத்தின் மொத்த நெல் உற்பத்தியில் 65%-க்கும் மேல் பங்களிப்பதும், பொங்கல் பண்டிகையின் போது அறுவடை செய்யப்படுவதுமான முதன்மைப் பருவம் எது?',
    optionsEn: ['Kuruvai', 'Samba', 'Navarai', 'Sornavari'],
    optionsTa: ['குறுவை', 'சம்பா', 'நவரை', 'சொர்ணவாரி'],
    correctIndex: 1,
    explanationEn: 'Samba (August/September to January/February) is the primary long-duration cropping season supported by the Northeast Monsoon, contributing more than 65% of Tamil Nadu’s annual rice output.',
    explanationTa: 'சம்பா பருவம் (ஆகஸ்ட்-ஜனவரி) வடகிழக்கு பருவமழையைப் பயன்படுத்தி தமிழகத்தின் 65%-க்கும் அதிகமான நெல் உற்பத்தியை வழங்குகிறது; தை பொங்கல் திருநாளில் அறுவடை செய்யப்படுகிறது.',
  },
];
