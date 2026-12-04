/**
 * Aspire1 — Tamil Nadu Science, Technology, Spaceport & Industrial Infrastructure
 * 
 * Statutory & Academic Alignment:
 * - TNPSC Preliminary & Mains: Unit 2 (Current Events - Science & Technology Innovations)
 * - Unit 9 (Development Administration in TN - Industrial & Technological Geography)
 * - TNSCERT Samacheer Kalvi 10th & 11th Physics, Chemistry & Geography
 * - ISRO, TIDCO, and TN Guidance Bureau Official Portals
 */

export interface SpaceFacility {
  id: string;
  nameEn: string;
  nameTa: string;
  locationEn: string;
  locationTa: string;
  districtEn: string;
  districtTa: string;
  nodalAgencyEn: string;
  nodalAgencyTa: string;
  coreMandateEn: string;
  coreMandateTa: string;
  orbitalAdvantageEn: string;
  orbitalAdvantageTa: string;
  highYieldExamPointEn: string;
  highYieldExamPointTa: string;
}

export interface IndustrialCluster {
  id: string;
  nameEn: string;
  nameTa: string;
  nodesEn: string[];
  nodesTa: string[];
  nodalAgency: string;
  sectorFocusEn: string;
  sectorFocusTa: string;
  keyProjectsEn: string[];
  keyProjectsTa: string[];
  examSignificanceEn: string;
  examSignificanceTa: string;
}

export interface ScienceQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
}

export const TN_SPACE_AND_RESEARCH_FACILITIES: SpaceFacility[] = [
  {
    id: 'fac-kulasekarapattinam',
    nameEn: 'Kulasekarapattinam Spaceport (India’s 2nd Spaceport)',
    nameTa: 'குலசேகரப்பட்டினம் விண்வெளி ஏவுதளம்',
    locationEn: 'Kulasekarapattinam Coast (2,233 acres)',
    locationTa: 'குலசேகரப்பட்டினம் கடற்கரை (2,233 ஏக்கர்)',
    districtEn: 'Thoothukudi',
    districtTa: 'தூத்துக்குடி',
    nodalAgencyEn: 'Indian Space Research Organisation (ISRO)',
    nodalAgencyTa: 'இந்திய விண்வெளி ஆராய்ச்சி நிறுவனம் (இஸ்ரோ)',
    coreMandateEn: 'Dedicated commercial spaceport for Small Satellite Launch Vehicles (SSLVs) placing payloads up to 500 kg into Low Earth Orbit (LEO) and Polar orbits.',
    coreMandateTa: 'சிறிய ரக செயற்கைக்கோள் ஏவுவாகனங்களுக்கான (SSLV) பிரத்யேக வணிக விண்வெளி ஏவுதளம் (500 கிலோ எடையுள்ள செயற்கைக்கோள்கள்).',
    orbitalAdvantageEn: 'Direct Southward Trajectory: Launches from Sriharikota must perform a curved "dogleg maneuver" east then south to avoid flying over Sri Lanka, burning massive fuel. Kulasekarapattinam provides an open ocean path straight south to the South Pole with ZERO dogleg maneuver, saving up to 30% payload capacity.',
    orbitalAdvantageTa: 'நேரடி தெற்குப் பாதை (Direct Southward Launch): ஸ்ரீஹரிகோட்டாவிலிருந்து ஏவப்படும் ராக்கெட்டுகள் இலங்கை மீது பறப்பதைத் தவிர்க்க "டாக்லெக்" (Dogleg) வளைவுப் பாதையில் செல்ல வேண்டும். ஆனால் குலசேகரப்பட்டினத்திலிருந்து நேராக தென் துருவம் நோக்கி ஏவ முடியும்; எரிபொருள் மிச்சமாகும்.',
    highYieldExamPointEn: 'Foundation stone laid in February 2024. Along with the spaceport, a 2,000-acre Space Industrial Park is being developed by TIDCO for private space start-ups (NewSpace India).',
    highYieldExamPointTa: '2024 பிப்ரவரியில் அடிக்கல் நாட்டப்பட்டது; இத்துடன் டிட்கோ (TIDCO) சார்பில் 2,000 ஏக்கரில் விண்வெளி தொழில் பூங்கா அமைக்கப்படுகிறது.',
  },
  {
    id: 'fac-iprc-mahendragiri',
    nameEn: 'ISRO Propulsion Complex (IPRC Mahendragiri)',
    nameTa: 'இஸ்ரோ உந்தும வளாகம் (IPRC மகேந்திரகிரி)',
    locationEn: 'Mahendragiri Foothills',
    locationTa: 'மகேந்திரகிரி மலை அடிவாரம்',
    districtEn: 'Tirunelveli',
    districtTa: 'திருநெல்வேலி',
    nodalAgencyEn: 'ISRO / Department of Space',
    nodalAgencyTa: 'இஸ்ரோ / விண்வெளித் துறை',
    coreMandateEn: 'Testing, assembly, and qualification of liquid engines, cryogenic stages, and semi-cryogenic engines for ISRO launch vehicles (PSLV, GSLV, LVM3).',
    coreMandateTa: 'இஸ்ரோவின் திரவ உந்து என்ஜின்கள், கிரையோஜெனிக் மற்றும் செமி-கிரையோஜெனிக் என்ஜின்களின் சோதனை மற்றும் ஒருங்கிணைப்பு மையம்.',
    orbitalAdvantageEn: 'Natural acoustic and thermal isolation provided by the surrounding Western Ghats ridges allows continuous high-thrust rocket engine test firings.',
    orbitalAdvantageTa: 'மகேந்திரகிரி மலை அரண் ராக்கெட் என்ஜின் சோதனையின் போது ஏற்படும் அதீத ஒலி மற்றும் வெப்பத்தை உள்வாங்கிக் கொள்கிறது.',
    highYieldExamPointEn: 'Conducted the critical human-rated qualification tests of the Vikas Engine and C25 Cryogenic Engine for the historic Gaganyaan crewed mission, as well as Chandrayaan-3 and Aditya-L1 propulsion stages.',
    highYieldExamPointTa: 'ககன்யான் மனித விண்வெளித் திட்டத்திற்கான விகாஸ் என்ஜின் மற்றும் சி-25 கிரையோஜெனிக் என்ஜின் தகுதிச் சோதனைகள் இங்குதான் வெற்றிகரமாக நடத்தப்பட்டன.',
  },
  {
    id: 'fac-vainu-bappu',
    nameEn: 'Vainu Bappu Observatory (Kavalur Observatory)',
    nameTa: 'வைணு பாப்பு வானாய்வகம் (காவலூர்)',
    locationEn: 'Jawadi Hills, Kavalur',
    locationTa: 'ஜவ்வாது மலை, காவலூர்',
    districtEn: 'Tirupathur',
    districtTa: 'திருப்பத்தூர்',
    nodalAgencyEn: 'Indian Institute of Astrophysics (IIA), Bengaluru',
    nodalAgencyTa: 'இந்திய வானியற்பியல் நிறுவனம் (IIA)',
    coreMandateEn: 'Optical and infrared astronomical observation of stellar atmospheres, nebulae, galaxies, and outer planetary systems.',
    coreMandateTa: 'விண்மீன்கள், விண்மீன் திரள்கள் மற்றும் கோள்களை ஆராயும் முதன்மை ஆப்டிகல் வானியல் ஆய்வு மையம்.',
    orbitalAdvantageEn: 'High altitude in the Jawadi Hills away from city light pollution with clear tropical night skies and low atmospheric turbulence.',
    orbitalAdvantageTa: 'ஜவ்வாது மலையின் உயரமான அமைவிடம், ஒளி மாசுபாடு இல்லாத தெளிவான இரவு வானம்.',
    highYieldExamPointEn: 'Houses the 2.34-metre Vainu Bappu Telescope (VBT), which was the largest optical telescope in Asia when commissioned. Famous for discovering the atmosphere of Jupiter’s moon Ganymede in 1972 and rings of Uranus in 1977.',
    highYieldExamPointTa: '2.34 மீட்டர் விட்டம் கொண்ட வைணு பாப்பு தொலைநோக்கி (VBT); 1972-ல் வியாழனின் நிலவான கனிமீடில் வளிமண்டலம் இருப்பதையும், 1977-ல் யுரேனஸ் வளையங்களையும் கண்டறிந்த பெருமைக்குரியது.',
  },
  {
    id: 'fac-ino-theni',
    nameEn: 'India-based Neutrino Observatory (INO Project)',
    nameTa: 'இந்திய நியூட்ரினோ ஆய்வகம் (INO திட்டம்)',
    locationEn: 'Bodi West Hills, Pottipuram',
    locationTa: 'போடி மேற்கு மலை, பொட்டிப்புரம்',
    districtEn: 'Theni',
    districtTa: 'தேனி',
    nodalAgencyEn: 'Department of Atomic Energy (DAE) & DST',
    nodalAgencyTa: 'அணுசக்தித் துறை (DAE) & அறிவியல் தொழில்நுட்பத் துறை',
    coreMandateEn: 'Fundamental particle physics research studying atmospheric neutrinos produced by cosmic rays hitting the Earth’s upper atmosphere.',
    coreMandateTa: 'விண்வெளிக் கதிர்களால் உருவாகும் வளிமண்டல நியூட்ரினோ துகள்களை ஆராயும் அடிப்படை துகள் இயற்பியல் ஆய்வுக்கூடம்.',
    orbitalAdvantageEn: 'Requires an underground cavern with 1,200 metres of rock overburden (mountain peak) to filter out cosmic ray background noise, allowing only ghost-like neutrinos to penetrate.',
    orbitalAdvantageTa: '1,200 மீட்டர் அடர்ந்த பாறை அடுக்குகள் விண்வெளிக் கதிர் பின்னணி இரைச்சலைத் தடுத்து, நியூட்ரினோக்களை மட்டும் ஊடுருவ அனுமதிக்கிறது.',
    highYieldExamPointEn: 'Houses a proposed 50,000-tonne Iron Calorimeter (ICAL) magnetized detector to solve the neutrino mass hierarchy and matter-antimatter asymmetry.',
    highYieldExamPointTa: '50,000 டன் எடையுள்ள இரும்பு கலோரிமீட்டர் (ICAL) காந்த உணர்கருவி மூலம் நியூட்ரினோ துகள்களின் நிறையை ஆராய திட்டமிடப்பட்டுள்ளது.',
  },
];

export const TN_INDUSTRIAL_AND_CLEAN_ENERGY: IndustrialCluster[] = [
  {
    id: 'cluster-tndic',
    nameEn: 'Tamil Nadu Defence Industrial Corridor (TNDIC)',
    nameTa: 'தமிழ்நாடு பாதுகாப்பு தொழில் பெருவழித்தடம்',
    nodesEn: ['Chennai', 'Coimbatore', 'Hosur', 'Salem', 'Tiruchirappalli'],
    nodesTa: ['சென்னை', 'கோயம்புத்தூர்', 'ஓசூர்', 'சேலம்', 'திருச்சிராப்பள்ளி'],
    nodalAgency: 'TIDCO (Tamil Nadu Industrial Development Corporation)',
    sectorFocusEn: 'Aerospace structures, combat vehicles (HVF Avadi), drones, optical fire-control systems, precision engineering.',
    sectorFocusTa: 'விண்வெளி உதிரிபாகங்கள், போர் டாங்கிகள் (ஆவடி கனரக வாகனத் தொழிற்சாலை), ட்ரோன்கள், துல்லியப் பொறியியல்.',
    keyProjectsEn: [
      'Heavy Vehicles Factory (HVF Avadi) manufacturing Arjun MBT and T-90 Bhishma tanks.',
      'Ordnance Factory Tiruchirappalli (OFT) producing sniper rifles and heavy weapons.',
      'Tamil Nadu Unmanned Aerial Vehicles Corporation (TNUAVC) for indigenous drone tech.',
    ],
    keyProjectsTa: [
      'அர்ஜுன் மற்றும் டி-90 பீஷ்மா பீரங்கிகளைத் தயாரிக்கும் ஆவடி கனரக வாகனத் தொழிற்சாலை (HVF).',
      'திருச்சி துப்பாக்கித் தொழிற்சாலை (OFT).',
      'தமிழ்நாடு ஆளில்லா வான்வழி வாகனக் கழகம் (TNUAVC - ட்ரோன் தொழில்நுட்பம்).',
    ],
    examSignificanceEn: 'One of only TWO Defence Industrial Corridors in India (the other is in Uttar Pradesh).',
    examSignificanceTa: 'இந்தியாவில் அறிவிக்கப்பட்ட இரண்டே இரண்டு பாதுகாப்புத் தொழில் பெருவழித்தடங்களில் ஒன்று (மற்றொன்று உத்தரப் பிரதேசம்).',
  },
  {
    id: 'cluster-muppandal-wind',
    nameEn: 'Muppandal Onshore Wind Energy Farm',
    nameTa: 'முப்பந்தல் காற்றாலைப் பண்ணை',
    nodesEn: ['Muppandal', 'Aralvaimozhi Pass', 'Kayathar', 'Udumalaipettai'],
    nodesTa: ['முப்பந்தல்', 'ஆரல்வாய்மொழி கணவாய்', 'கயத்தாறு', 'உடுமலைப்பேட்டை'],
    nodalAgency: 'TANGEDCO & Ministry of New and Renewable Energy (MNRE)',
    sectorFocusEn: 'Onshore Wind Energy Generation utilizing high-velocity seasonal monsoon winds channeled through mountain gaps.',
    sectorFocusTa: 'மேற்குத் தொடர்ச்சி மலை கணவாய்கள் வழியே வீசும் தென்மேற்கு மற்றும் வடகிழக்கு பருவக்காற்றை மின்சாரமாக மாற்றுதல்.',
    keyProjectsEn: [
      'Total capacity exceeds 1,500 MW, making it one of the LARGEST operational onshore wind farms in the world.',
      'Aralvaimozhi gap acts as a natural funnel accelerating wind speeds throughout the southwest monsoon.',
      'Tamil Nadu generates over 10,000 MW of wind power, ranking #1 in India.',
    ],
    keyProjectsTa: [
      '1,500 மெகாவாட்டிற்கும் அதிகமான மின் உற்பத்தியுடன் உலகின் மிகப்பெரிய நிலப்பரப்பு காற்றாலைப் பண்ணைகளில் ஒன்று.',
      'ஆரல்வாய்மொழி கணவாய் காற்றை ஒருமுகப்படுத்தி வேகத்தை அதிகரிக்கும் இயற்கை அமைப்பாக விளங்குகிறது.',
      'தமிழ்நாடு 10,000 மெகாவாட்டிற்கும் அதிகமான காற்றாலை மின் உற்பத்தியுடன் இந்தியாவில் முதலிடம் வகிக்கிறது.',
    ],
    examSignificanceEn: 'Anchor of Tamil Nadu’s green energy leadership, contributing significantly to the state’s 50%+ renewable energy capacity share.',
    examSignificanceTa: 'தமிழகத்தின் 50%-க்கும் அதிகமான புதுப்பிக்கத்தக்க ஆற்றல் உற்பத்திக்கு முதுகெலும்பாக விளங்குகிறது.',
  },
  {
    id: 'cluster-semiconductor-ev',
    nameEn: 'Advanced Electronics, Semiconductor & EV Corridor',
    nameTa: 'மின்னணுவியல், குறைக்கடத்தி & மின்வாகன (EV) பெருவழி',
    nodesEn: ['Sriperumbudur', 'Oragadam', 'Hosur', 'Coimbatore'],
    nodesTa: ['ஸ்ரீபெரும்புதூர்', 'ஒரகடம்', 'ஓசூர்', 'கோயம்புத்தூர்'],
    nodalAgency: 'Guidance Tamil Nadu & TIDCO',
    sectorFocusEn: 'Semiconductor assembly and test (OSAT), smartphone exports (iPhone assembly), electric two-wheelers and battery gigafactories.',
    sectorFocusTa: 'குறைக்கடத்தி அசெம்பிளி (OSAT), ஸ்மார்ட்போன் ஏற்றுமதி, மின்சார வாகனங்கள் மற்றும் பேட்டரி ஜிகா தொழிற்சாலைகள்.',
    keyProjectsEn: [
      'Tamil Nadu accounts for over 30% of India’s total electronics exports (leading all states in FY24).',
      'Hosur EV cluster: Ola Electric, Ather Energy, Simple Energy (known as the EV Capital of India).',
      'Tata Electronics ₹12,000+ Cr precision electronics manufacturing in Hosur.',
    ],
    keyProjectsTa: [
      'இந்தியாவின் மொத்த மின்னணு ஏற்றுமதியில் 30%-க்கும் மேல் பங்களித்து தமிழ்நாடு முதலிடம் வகிக்கிறது.',
      'ஓசூர் மின்வாகன மையம்: ஓலா எலக்ட்ரிக், ஏதர் என இந்தியாவின் "மின்வாகனத் தலைநகரமாக" திகழ்கிறது.',
      'ஓசூரில் டாடா எலக்ட்ரானிக்ஸ் மிகப்பெரிய துல்லிய மின்னணு உற்பத்தி ஆலை.',
    ],
    examSignificanceEn: 'Key driver of Tamil Nadu’s mission to achieve a $1 Trillion economy by 2030.',
    examSignificanceTa: '2030-க்குள் 1 டிரில்லியன் டாலர் பொருளாதார இலக்கை அடைவதற்கான முதன்மை உந்துசக்தி.',
  },
];

export const TN_SCIENCE_QUIZ: ScienceQuizQuestion[] = [
  {
    id: 'sci-q1',
    questionEn: 'Why was Kulasekarapattinam in Thoothukudi district chosen as India’s second spaceport for Small Satellite Launch Vehicles (SSLVs)?',
    questionTa: 'சிறிய ரக செயற்கைக்கோள் ஏவுவாகனங்களுக்கான (SSLV) இந்தியாவின் 2-வது ஏவுதளமாக தூத்துக்குடி குலசேகரப்பட்டினம் தேர்ந்தெடுக்கப்பட்டதன் முக்கிய காரணம் என்ன?',
    optionsEn: [
      'Proximity to coal thermal power plants',
      'Direct southward trajectory saving fuel with zero dogleg maneuver around Sri Lanka',
      'Presence of dense equatorial rainforests',
      'Lowest gravity point on the Indian sub-continent'
    ],
    optionsTa: [
      'அனல்மின் நிலையங்களுக்கு அருகில் உள்ளமை',
      'இலங்கையை சுற்றி வளைக்காமல் (Dogleg இன்றி) நேராக தெற்கு நோக்கி ஏவும் வசதியால் எரிபொருள் மிச்சமாவது',
      'அடர்ந்த மழைக்காடுகள் இருத்தல்',
      'இந்தியாவின் மிகக் குறைந்த புவியீர்ப்பு விசை கொண்ட பகுதி'
    ],
    correctIndex: 1,
    explanationEn: 'Launches from Sriharikota must dogleg east then south to avoid Sri Lankan airspace, wasting precious fuel. Kulasekarapattinam allows a direct southward trajectory over open international waters straight to polar orbit, saving significant rocket fuel and payload.',
    explanationTa: 'ஸ்ரீஹரிகோட்டாவில் இருந்து ஏவப்படும் ராக்கெட்டுகள் இலங்கை மீது பறக்காமல் இருக்க "டாக்லெக்" முறையில் வளைந்து செல்ல வேண்டும். குலசேகரப்பட்டினத்தில் இருந்து நேராக தெற்கு நோக்கி ஏவ முடியும் என்பதால் எரிபொருளும் சுமக்கும் திறனும் மிச்சமாகும்.',
  },
  {
    id: 'sci-q2',
    questionEn: 'Where is the ISRO Propulsion Complex (IPRC) located where liquid and cryogenic engines for Gaganyaan and LVM3 are tested?',
    questionTa: 'ககன்யான் மற்றும் LVM3 ராக்கெட்டுகளுக்கான திரவ மற்றும் கிரையோஜெனிக் என்ஜின்கள் சோதிக்கப்படும் இஸ்ரோ உந்தும வளாகம் (IPRC) எங்குள்ளது?',
    optionsEn: ['Sriharikota', 'Mahendragiri (Tirunelveli)', 'Avadi (Chennai)', 'Kavalur'],
    optionsTa: ['ஸ்ரீஹரிகோட்டா', 'மகேந்திரகிரி (திருநெல்வேலி)', 'ஆவடி (சென்னை)', 'காவலூர்'],
    correctIndex: 1,
    explanationEn: 'The ISRO Propulsion Complex (IPRC) is located at Mahendragiri in Tirunelveli district, situated in the foothills of the Western Ghats.',
    explanationTa: 'இஸ்ரோவின் உந்தும வளாகம் (IPRC) திருநெல்வேலி மாவட்டத்திலுள்ள மகேந்திரகிரியில் மேற்குத் தொடர்ச்சி மலையடிவாரத்தில் அமைந்துள்ளது.',
  },
  {
    id: 'sci-q3',
    questionEn: 'Which of the following is NOT one of the five nodes of the Tamil Nadu Defence Industrial Corridor (TNDIC)?',
    questionTa: 'பின்வருவனவற்றுள் தமிழ்நாடு பாதுகாப்பு தொழில் பெருவழித்தடத்தின் (TNDIC) ஐந்து மையங்களில் இடம்பெறாத நகரம் எது?',
    optionsEn: ['Hosur', 'Tiruchirappalli', 'Madurai', 'Salem'],
    optionsTa: ['ஓசூர்', 'திருச்சிராப்பள்ளி', 'மதுரை', 'சேலம்'],
    correctIndex: 2,
    explanationEn: 'The five designated nodes of the Tamil Nadu Defence Industrial Corridor (TNDIC) are Chennai, Coimbatore, Hosur, Salem, and Tiruchirappalli. Madurai is not one of the five nodes.',
    explanationTa: 'பாதுகாப்பு தொழில் பெருவழித்தடத்தின் ஐந்து மையங்கள்: சென்னை, கோயம்புத்தூர், ஓசூர், சேலம் மற்றும் திருச்சிராப்பள்ளி. மதுரை இதில் இடம்பெறவில்லை.',
  },
  {
    id: 'sci-q4',
    questionEn: 'What major astronomical discovery was made at the Vainu Bappu Observatory in Kavalur (Jawadi Hills) in 1972?',
    questionTa: '1972-ல் ஜவ்வாது மலையிலுள்ள காவலூர் வைணு பாப்பு வானாய்வகத்தில் செய்யப்பட்ட முக்கிய வானியல் கண்டுபிடிப்பு எது?',
    optionsEn: [
      'Atmosphere of Jupiter’s moon Ganymede',
      'Black hole at the centre of the Milky Way',
      'Water ice on the Moon’s south pole',
      'Pluto’s fifth moon'
    ],
    optionsTa: [
      'வியாழனின் நிலவான கனிமீடில் வளிமண்டலம் இருப்பதை கண்டறிந்தது',
      'பால்வீதியின் மையத்தில் உள்ள கருந்துளை',
      'நிலவின் தென் துருவத்தில் பனிநீர்',
      'புளூட்டோவின் ஐந்தாவது நிலவு'
    ],
    correctIndex: 0,
    explanationEn: 'In 1972, astronomers at the Kavalur Observatory discovered a thin atmosphere around Ganymede, the largest satellite of Jupiter. Later in 1977, the rings of Uranus were also observed here.',
    explanationTa: '1972-ல் வியாழன் கோளின் மிகப்பெரிய துணைக்கோளான கனிமீடில் (Ganymede) வளிமண்டலம் இருப்பதை காவலூர் வானாய்வகம் கண்டுபிடித்தது (1977-ல் யுரேனஸ் வளையங்களும் ஆராயப்பட்டன).',
  },
  {
    id: 'sci-q5',
    questionEn: 'Which state in India currently ranks FIRST in both wind energy generation and total electronics exports?',
    questionTa: 'இந்தியாவில் காற்றாலை மின் உற்பத்தி மற்றும் மின்னணுவியல் ஏற்றுமதி இரண்டிலும் முதலிடம் வகிக்கும் மாநிலம் எது?',
    optionsEn: ['Gujarat', 'Maharashtra', 'Karnataka', 'Tamil Nadu'],
    optionsTa: ['குஜராத்', 'மகாராஷ்டிரா', 'கர்நாடகா', 'தமிழ்நாடு'],
    correctIndex: 3,
    explanationEn: 'Tamil Nadu ranks #1 in India in onshore wind power (over 10,000 MW capacity) and #1 in electronics exports, contributing more than 30% of India’s total electronics exports.',
    explanationTa: '10,000 மெகாவாட்டிற்கும் அதிகமான காற்றாலை மின் உற்பத்தி மற்றும் இந்தியாவின் 30%-க்கும் அதிகமான மின்னணு ஏற்றுமதியுடன் தமிழ்நாடு முதலிடத்தில் உள்ளது.',
  },
];
