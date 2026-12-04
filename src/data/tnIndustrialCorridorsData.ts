/**
 * Tamil Nadu Industrial Corridors, SIPCOT, TIDCO & Export Clusters Data
 * Units 3 & 9 (Geography of Tamil Nadu, Industrial Development & Economic Geography)
 *
 * Covers:
 * - Industrial Promotion Agencies: SIPCOT (1971), TIDCO (1965), TIIC (1949), TANSIDCO (1970), Guidance TN
 * - Major Corridors: CBIC (Chennai-Bengaluru), CKIC (Chennai-Kanniyakumari ADB funded), Defence Industrial Corridor (TNDIC)
 * - Industrial Specialization Clusters:
 *   - Auto Cluster (Detroit of Asia - Chennai, Oragadam, Sriperumbudur, Hosur)
 *   - Textile Triangle (Coimbatore, Tiruppur, Erode, Karur)
 *   - Leather & Tannery Belt (Ambur, Vaniyambadi, Ranipet)
 *   - Electric Vehicle (EV) Valley (Hosur-Krishnagiri-Dharmapuri)
 *   - Fireworks & Printing (Sivakasi - Virudhunagar)
 *   - Wind Energy Capital (Muppandal, Aralvaimozhi)
 * - Maritime Trade & 3 Major Ports: Chennai Port, Kamarajar Port (Ennore), V.O. Chidambaranar Port (Thoothukudi)
 */

export interface IndustrialCluster {
  id: string;
  nameEn: string;
  nameTa: string;
  clusterType: 'automobile' | 'textile' | 'leather' | 'ev_electronics' | 'specialized';
  geographicBeltEn: string;
  geographicBeltTa: string;
  globalTitleEn: string;
  globalTitleTa: string;
  keyCorporations: string[];
  economicSignificanceEn: string;
  economicSignificanceTa: string;
  exportShareStat: string;
  tnpscTrapTip: string;
}

export interface PromotionAgency {
  abbreviation: string;
  fullNameEn: string;
  fullNameTa: string;
  establishedYear: number;
  headquarters: string;
  roleEn: string;
  roleTa: string;
  notableProjects: string[];
}

export interface MajorSeaPort {
  nameEn: string;
  nameTa: string;
  establishedYear: string;
  portTypeEn: string;
  portTypeTa: string;
  keySpecialtyEn: string;
  keySpecialtyTa: string;
  connectivityCorridor: string;
}

export const TN_PROMOTION_AGENCIES: PromotionAgency[] = [
  {
    abbreviation: 'TIIC',
    fullNameEn: 'Tamil Nadu Industrial Investment Corporation Limited',
    fullNameTa: 'தமிழ்நாடு தொழில் முதலீட்டுக் கழகம்',
    establishedYear: 1949,
    headquarters: 'Chennai',
    roleEn: 'First State Financial Corporation (SFC) established in independent India. Provides long-term term loans to MSMEs and industrial units.',
    roleTa: 'சுதந்திர இந்தியாவில் தொடங்கப்பட்ட முதல் மாநில நிதிக் கழகம். குறு, சிறு மற்றும் நடுத்தர தொழில் நிறுவனங்களுக்கு நீண்டகால கடன் வழங்குகிறது.',
    notableProjects: ['Pioneered industrial term loans in South India', 'Subsidized interest schemes for first-generation entrepreneurs'],
  },
  {
    abbreviation: 'TIDCO',
    fullNameEn: 'Tamil Nadu Industrial Development Corporation Limited',
    fullNameTa: 'தமிழ்நாடு தொழில் வளர்ச்சி நிறுவனம்',
    establishedYear: 1965,
    headquarters: 'Chennai',
    roleEn: 'Government agency that spearheads large-scale industrial projects in joint venture and public-private partnership (PPP) mode.',
    roleTa: 'பெரிய அளவிலான தொழிற்துறை திட்டங்களை கூட்டு நிறுவனங்கள் மற்றும் பொது-தனியார் கூட்டு (PPP) முறையில் வழிநடத்தும் முதன்மை அரசு நிறுவனம்.',
    notableProjects: ['TITAN Watches', 'TIDEL Park Taramani (2000)', 'Tamil Nadu Defence Industrial Corridor (TNDIC)', 'FinTech City Nandambakkam'],
  },
  {
    abbreviation: 'SIPCOT',
    fullNameEn: 'State Industries Promotion Corporation of Tamil Nadu Limited',
    fullNameTa: 'தமிழ்நாடு அரசு தொழில் முன்னேற்ற நிறுவனம்',
    establishedYear: 1971,
    headquarters: 'Chennai',
    roleEn: 'Develops fully developed industrial complexes, parks, and Special Economic Zones (SEZs) equipped with plug-and-play utilities.',
    roleTa: 'முழுமையாக கட்டமைக்கப்பட்ட தொழில் வளாகங்கள், பூங்காக்கள் மற்றும் சிறப்பு பொருளாதார மண்டலங்களை (SEZs) உருவாக்கி பராமரிக்கும் அரசு நிறுவனம்.',
    notableProjects: ['Sriperumbudur & Oragadam Hi-Tech Parks', 'Hosur Electronic Complex', 'Gangaikondan Park (Tirunelveli)', 'Ranipet & Bargur'],
  },
  {
    abbreviation: 'TANSIDCO',
    fullNameEn: 'Tamil Nadu Small Industries Development Corporation Limited',
    fullNameTa: 'தமிழ்நாடு சிறுதொழில் வளர்ச்சி நிறுவனம் (சிட்கோ)',
    establishedYear: 1970,
    headquarters: 'Chennai',
    roleEn: 'Fosters and accommodates small and micro enterprises by developing industrial estates and supplying scarce raw materials.',
    roleTa: 'குறு மற்றும் சிறு தொழில்களுக்கான தொழிற்பேட்டைகளை (Industrial Estates) உருவாக்கி, மூலப்பொருட்களை விநியோகிக்கும் நிறுவனம்.',
    notableProjects: ['Ambattur & Guindy Industrial Estates expansion', 'District-level SME clusters across 38 districts'],
  },
];

export const TN_INDUSTRIAL_CLUSTERS: IndustrialCluster[] = [
  {
    id: 'detroit-asia',
    nameEn: 'Automobile & Auto-Components Cluster (Detroit of Asia / ஆசியாவின் டெட்ராய்ட்)',
    nameTa: 'வாகன உற்பத்தி & உதிரிபாகங்கள் மையம் (ஆசியாவின் டெட்ராய்ட்)',
    clusterType: 'automobile',
    geographicBeltEn: 'Chennai-Kanchipuram-Chengalpattu-Tiruvallur-Hosur Belt',
    geographicBeltTa: 'சென்னை-காஞ்சிபுரம்-செங்கல்பட்டு-திருவள்ளூர்-ஓசூர் பெருவழி',
    globalTitleEn: 'Detroit of Asia & Electric Mobility Hub',
    globalTitleTa: 'ஆசியாவின் டெட்ராய்ட் & மின்சார வாகன மையம்',
    keyCorporations: ['Hyundai', 'Renault-Nissan', 'BMW', 'Royal Enfield', 'Daimler India Commercial Vehicles', 'Ashok Leyland', 'TVS Motor'],
    economicSignificanceEn: 'Accounts for ~35% of India\'s auto-component production and over 28% of total vehicle exports from India.',
    economicSignificanceTa: 'இந்தியாவின் மொத்த வாகன உதிரிபாக உற்பத்தியில் 35% மற்றும் வாகன ஏற்றுமதியில் 28%-க்கும் அதிகமான பங்களிப்பை வழங்குகிறது.',
    exportShareStat: '35% India Auto Components Share',
    tnpscTrapTip: 'Chennai earned the moniker "Detroit of Asia" due to its complete ecosystem: assembly plants, component tiers, testing tracks (NATRAX/GNCAP), and Chennai/Ennore ports for Ro-Ro export.',
  },
  {
    id: 'textile-triangle',
    nameEn: 'Textile & Apparel Valley (Tiruppur, Coimbatore, Erode, Karur)',
    nameTa: 'ஜவுளி மற்றும் ஆடை உற்பத்தி பெருவழி (திருப்பூர், கோவை, ஈரோடு, கரூர்)',
    clusterType: 'textile',
    geographicBeltEn: 'Kongu Region (Coimbatore, Tiruppur, Erode, Karur, Salem)',
    geographicBeltTa: 'கொங்கு மண்டலம் (கோயம்புத்தூர், திருப்பூர், ஈரோடு, கரூர், சேலம்)',
    globalTitleEn: 'Manchester of South India & Knitwear Capital of India',
    globalTitleTa: 'தென்னிந்தியாவின் மான்செஸ்டர் & பின்னலாடை தலைநகரம்',
    keyCorporations: ['Tiruppur Exporters Association (TEA)', 'Coimbatore Cotton Spinners', 'Karur Home Textiles', 'Bhavani Jamakkalam Handlooms'],
    economicSignificanceEn: 'Tiruppur alone generates over ₹35,000 Crore in annual knitwear exports, accounting for ~55% of India\'s total knitwear exports. Coimbatore hosts world-renowned spinning mills.',
    economicSignificanceTa: 'திருப்பூர் மட்டுமே ஆண்டுக்கு ₹35,000 கோடிக்கும் மேல் பின்னலாடைகளை ஏற்றுமதி செய்து இந்தியாவின் 55% பின்னலாடை தேவையை நிறைவு செய்கிறது.',
    exportShareStat: '55% of India Knitwear Exports',
    tnpscTrapTip: 'Coimbatore is called "Manchester of South India"; Tiruppur is "Knitwear Capital"; Karur is "Textile Capital (Home Textiles)"; Erode is "Loom City / Turmeric City".',
  },
  {
    id: 'leather-belt',
    nameEn: 'Leather, Footwear & Tanning Cluster (Ambur, Ranipet, Vaniyambadi)',
    nameTa: 'தோல் பதனிடுதல் & காலணி உற்பத்தி மண்டலம் (ஆம்பூர், ராணிப்பேட்டை, வாணியம்பாடி)',
    clusterType: 'leather',
    geographicBeltEn: 'Palar River Basin (Ranipet, Tirupathur, Vellore, Dindigul)',
    geographicBeltTa: 'பாலாற்று வடிநிலம் (ராணிப்பேட்டை, திருப்பத்தூர், வேலூர், திண்டுக்கல்)',
    globalTitleEn: 'Leather Capital of India & Global Footwear Exporters',
    globalTitleTa: 'இந்தியாவின் தோல் பொருள் தலைநகரம்',
    keyCorporations: ['Farida Group', 'Tata International Leather', 'KH Footwear', 'Central Leather Research Institute (CLRI) technical support'],
    economicSignificanceEn: 'Tamil Nadu accounts for over 38% of India\'s total leather exports and nearly 60% of all leather tanning capacity in India.',
    economicSignificanceTa: 'இந்தியாவின் மொத்த தோல் பொருட்கள் ஏற்றுமதியில் 38% மற்றும் தோல் பதனிடும் திறனில் 60% தமிழகத்தின் வசம் உள்ளது.',
    exportShareStat: '38% of India Leather Exports',
    tnpscTrapTip: 'Central Leather Research Institute (CLRI), the world\'s largest leather research body, is headquartered in Adyar, Chennai.',
  },
  {
    id: 'ev-valley',
    nameEn: 'Electric Vehicle (EV) & Advanced Electronics Corridor (Hosur-Krishnagiri)',
    nameTa: 'மின்சார வாகனங்கள் & நவீன மின்னணு மையம் (ஓசூர்-கிருஷ்ணகிரி பெருவழி)',
    clusterType: 'ev_electronics',
    geographicBeltEn: 'Hosur-Krishnagiri-Dharmapuri Corridor',
    geographicBeltTa: 'ஓசூர்-கிருஷ்ணகிரி-தருமபுரி தொழிற்பெருவழி',
    globalTitleEn: 'EV Capital of India & Mega Electronics Manufacturing',
    globalTitleTa: 'இந்தியாவின் மின்சார வாகனத் தலைநகரம்',
    keyCorporations: ['Ola Electric Futurefactory', 'Ather Energy', 'TVS Motor EV', 'Simple Energy', 'Tata Electronics (iPhone casing plant)', 'Delta Electronics'],
    economicSignificanceEn: 'Over 65% of all electric two-wheelers sold in India are manufactured in the Hosur-Krishnagiri belt.',
    economicSignificanceTa: 'இந்தியாவில் விற்பனையாகும் மின்சார இருசக்கர வாகனங்களில் 65%-க்கும் அதிகமானவை ஓசூர்-கிருஷ்ணகிரி மண்டலத்திலேயே உற்பத்தி செய்யப்படுகின்றன.',
    exportShareStat: '65% India EV 2-Wheeler Output',
    tnpscTrapTip: 'Tamil Nadu Electric Vehicle Policy 2023 offers 100% road tax exemption, green auto subsidies, and capital subsidies for EV charging infrastructure.',
  },
  {
    id: 'sivakasi-cluster',
    nameEn: 'Fireworks, Safety Matches & Printing Capital (Sivakasi)',
    nameTa: 'பட்டாசு, தீப்பெட்டி & அச்சுத் தொழில் தலைநகரம் (சிவகாசி)',
    clusterType: 'specialized',
    geographicBeltEn: 'Virudhunagar District (Sivakasi, Sattur)',
    geographicBeltTa: 'விருதுநகர் மாவட்டம் (சிவகாசி, சாத்தூர்)',
    globalTitleEn: 'Kutti Japan (குட்டி ஜப்பான் - Named by Jawaharlal Nehru)',
    globalTitleTa: 'குட்டி ஜப்பான் (ஜவஹர்லால் நேரு சூட்டிய பெயர்)',
    keyCorporations: ['Standard Fireworks', 'Coronation Fireworks', 'Sri Kaliswari Fireworks', 'All India Printing Consortium'],
    economicSignificanceEn: 'Produces 90% of India\'s fireworks, 80% of safety matches, and over 60% of India\'s offset printing and diary/calendar publication output.',
    economicSignificanceTa: 'இந்தியாவின் 90% பட்டாசு உற்பத்தி, 80% தீப்பெட்டி உற்பத்தி மற்றும் 60% ஆப்செட் அச்சுத் தொழில் இங்கு நடைபெறுகிறது.',
    exportShareStat: '90% India Fireworks & 60% Offset Printing',
    tnpscTrapTip: 'Pandit Jawaharlal Nehru famously called Sivakasi "Kutti Japan" (Little Japan) admiring its industrious entrepreneurship and self-made printing/manufacturing economy.',
  },
];

export const TN_MAJOR_SEAPORTS: MajorSeaPort[] = [
  {
    nameEn: 'Chennai Port (சென்னை துறைமுகம்)',
    nameTa: 'சென்னை பெருந்துறைமுகம்',
    establishedYear: '1881',
    portTypeEn: 'Artificial Harbour, All-Weather Major Port',
    portTypeTa: 'செயற்கை துறைமுகம், அனைத்து காலநிலை பெருந்துறைமுகம்',
    keySpecialtyEn: 'Third oldest major port in India; premier hub for automobile Ro-Ro vessels and container shipping on Coromandel Coast.',
    keySpecialtyTa: 'இந்தியாவின் மூன்றாவது பழமையான பெருந்துறைமுகம்; சோழமண்டல கடற்கரையின் முதன்மை வாகன Ro-Ro மற்றும் கொள்கலன் துறைமுகம்.',
    connectivityCorridor: 'Chennai-Bengaluru Industrial Corridor (CBIC)',
  },
  {
    nameEn: 'Kamarajar Port Limited, Ennore (காமராஜர் துறைமுகம், எண்ணூர்)',
    nameTa: 'காமராஜர் பெருந்துறைமுகம் (எண்ணூர்)',
    establishedYear: '2001',
    portTypeEn: 'First Corporatized Major Port in India (Public Limited Company)',
    portTypeTa: 'இந்தியாவில் நிறுவனமயமாக்கப்பட்ட (Corporatized) முதல் பெருந்துறைமுகம்',
    keySpecialtyEn: 'Dedicated bulk cargo (thermal coal for TANGEDCO power stations, LNG, minerals, chemicals, and car export terminal).',
    keySpecialtyTa: 'நிலக்கரி இறக்குமதி, திரவ இயற்கை எரிவாயு (LNG), ரசாயனம் மற்றும் கார் ஏற்றுமதிக்கான அதிநவீன துறைமுகம்.',
    connectivityCorridor: 'Chennai-Northern Industrial Hub & Thermal Belt',
  },
  {
    nameEn: 'V.O. Chidambaranar Port, Thoothukudi (வ.உ.சிதம்பரனார் துறைமுகம், தூத்துக்குடி)',
    nameTa: 'வ.உ.சிதம்பரனார் பெருந்துறைமுகம் (தூத்துக்குடி)',
    establishedYear: '1974',
    portTypeEn: 'Artificial Deep-Water Harbour on Gulf of Mannar',
    portTypeTa: 'மன்னார் வளைகுடாவில் அமைந்த ஆழ்கடல் பெருந்துறைமுகம்',
    keySpecialtyEn: 'Southern maritime gateway of Tamil Nadu; strategic proximity to east-west international sea route; major fertilizer, timber, coal, and green hydrogen hub.',
    keySpecialtyTa: 'தென் தமிழகத்தின் கடல்வழி வாசல்; சர்வதேச கப்பல் வழித்தடத்திற்கு மிக அருகில் அமைந்துள்ள பசுமை ஹைட்ரஜன் & உரம் ஏற்றுமதி துறைமுகம்.',
    connectivityCorridor: 'Chennai-Kanniyakumari Industrial Corridor (CKIC)',
  },
];

export interface IndustrialQuizQuestion {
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

export const TN_INDUSTRIAL_QUIZ: IndustrialQuizQuestion[] = [
  {
    id: 'ind-1',
    questionEn: 'Which is the FIRST State Financial Corporation (SFC) established in independent India?',
    questionTa: 'சுதந்திர இந்தியாவில் தொடங்கப்பட்ட முதல் மாநில நிதிக் கழகம் (SFC) எது?',
    optionsEn: ['SIPCOT (1971)', 'TIDCO (1965)', 'TIIC (1949)', 'TANSIDCO (1970)'],
    optionsTa: ['சிப்காட் (1971)', 'டிட்கோ (1965)', 'TIIC (1949)', 'சிட்கோ (1970)'],
    correctIndex: 2,
    explanationEn: 'The Tamil Nadu Industrial Investment Corporation Limited (TIIC) was established in 1949, making it the very first State Financial Corporation in independent India.',
    explanationTa: 'தமிழ்நாடு தொழில் முதலீட்டுக் கழகம் (TIIC) 1949-ல் தொடங்கப்பட்டது. இது சுதந்திர இந்தியாவின் முதல் மாநில நிதிக் கழகம் ஆகும்.',
    syllabusUnit: 'Unit 9 - Industrial Development Agencies in TN',
  },
  {
    id: 'ind-2',
    questionEn: 'Which Tamil Nadu town was affectionately named "Kutti Japan" (Little Japan) by Pandit Jawaharlal Nehru?',
    questionTa: 'பண்டித ஜவஹர்லால் நேருவால் "குட்டி ஜப்பான்" என்று அன்போடு அழைக்கப்பட்ட தமிழக நகரம் எது?',
    optionsEn: ['Tiruppur', 'Sivakasi', 'Karur', 'Hosur'],
    optionsTa: ['திருப்பூர்', 'சிவகாசி', 'கரூர்', 'ஓசூர்'],
    correctIndex: 1,
    explanationEn: 'Pandit Nehru named Sivakasi "Kutti Japan" observing its hard-working, entrepreneurial culture dominating fireworks, matches, and printing industries.',
    explanationTa: 'சிவகாசியின் கடின உழைப்பு மற்றும் அச்சு, பட்டாசு, தீப்பெட்டி உற்பத்தியில் தன்னிறைவு பெற்ற தொழில்கண்ட நேரு இந்நகரத்தை "குட்டி ஜப்பான்" என்று அழைத்தார்.',
    syllabusUnit: 'Unit 3 & 9 - Geography & Industrial Clusters',
  },
  {
    id: 'ind-3',
    questionEn: 'Which of the following ports is the FIRST and only corporatized major port under the Central Government in India?',
    questionTa: 'இந்தியாவில் நிறுவனமயமாக்கப்பட்ட (Corporatized) முதல் மற்றும் ஒரே மத்திய அரசு பெருந்துறைமுகம் எது?',
    optionsEn: ['Chennai Port', 'Kamarajar Port (Ennore)', 'V.O. Chidambaranar Port (Thoothukudi)', 'Cuddalore Port'],
    optionsTa: ['சென்னை துறைமுகம்', 'காமராஜர் துறைமுகம் (எண்ணூர்)', 'வ.உ.சிதம்பரனார் துறைமுகம் (தூத்துக்குடி)', 'கடலூர் துறைமுகம்'],
    correctIndex: 1,
    explanationEn: 'Kamarajar Port Limited (Ennore), incorporated under the Companies Act 1956, is the only corporatized major port among India’s 12 major public ports.',
    explanationTa: 'எண்ணூரில் உள்ள காமராஜர் துறைமுகம் நிறுவனங்கள் சட்டத்தின் கீழ் பதிவு செய்யப்பட்ட இந்தியாவின் முதல் மற்றும் ஒரே பெருந்துறைமுகம் ஆகும்.',
    syllabusUnit: 'Unit 3 - Maritime Infrastructure & Major Ports',
  },
  {
    id: 'ind-4',
    questionEn: 'Which international financial institution is funding the flagship Chennai-Kanniyakumari Industrial Corridor (CKIC)?',
    questionTa: 'சென்னை - கன்னியாகுமரி தொழிற்பெருவழிச் சாலைத் திட்டத்திற்கு (CKIC) நிதி உதவி வழங்கும் சர்வதேச வங்கி எது?',
    optionsEn: ['World Bank', 'Asian Development Bank (ADB)', 'International Monetary Fund (IMF)', 'New Development Bank (NDB)'],
    optionsTa: ['உலக வங்கி', 'ஆசிய வளர்ச்சி வங்கி (ADB)', 'சர்வதேச நாணய நிதியம் (IMF)', 'புதிய வளர்ச்சி வங்கி (NDB)'],
    correctIndex: 1,
    explanationEn: 'The Asian Development Bank (ADB) is the lead multilateral funding partner for the Chennai-Kanniyakumari Industrial Corridor (CKIC).',
    explanationTa: 'சென்னை-கன்னியாகுமரி தொழிற்பெருவழி திட்டத்திற்கு ஆசிய வளர்ச்சி வங்கி (ADB) முதன்மை நிதி உதவி அளித்து வருகிறது.',
    syllabusUnit: 'Unit 9 - Economic Corridors & Development Admin',
  },
];
