/**
 * Aspire1 — Ancient Tamil Epigraphy, Inscriptions & Scientific Carbon Dating Vault
 * 
 * Statutory & Academic Alignment:
 * - TNPSC Preliminary & Mains: Unit 8 (History, Culture, Heritage and Socio-Political Movements in TN)
 * - TNSCERT Samacheer Kalvi 9th, 10th & 11th History & Advanced Tamil
 * - Tamil Nadu State Department of Archaeology (TNSDA) Excavation Reports (2019-2026)
 * - Epigraphia Indica & Archaeological Survey of India (ASI) Records
 */

export interface EpigraphyRecord {
  id: string;
  nameEn: string;
  nameTa: string;
  locationEn: string;
  locationTa: string;
  districtEn: string;
  districtTa: string;
  periodEn: string;
  periodTa: string;
  scriptType: 'Tamil-Brahmi' | 'Vatteluttu' | 'Tamil Script' | 'Grantha';
  rulerDynastyEn: string;
  rulerDynastyTa: string;
  historicalSignificanceEn: string;
  historicalSignificanceTa: string;
  highYieldExamFactEn: string;
  highYieldExamFactTa: string;
}

export interface CopperPlateCharter {
  id: string;
  nameEn: string;
  nameTa: string;
  dynastyEn: string;
  dynastyTa: string;
  kingEn: string;
  kingTa: string;
  periodEn: string;
  periodTa: string;
  languageEn: string;
  languageTa: string;
  primaryContentsEn: string;
  primaryContentsTa: string;
  examProvenanceEn: string;
  examProvenanceTa: string;
}

export interface CarbonDatingSite {
  id: string;
  siteNameEn: string;
  siteNameTa: string;
  districtEn: string;
  districtTa: string;
  riverBasinEn: string;
  riverBasinTa: string;
  calibratedBCE: string;
  ageYears: number;
  testingLaboratory: string;
  keyArtifactsEn: string;
  keyArtifactsTa: string;
  scientificBreakthroughEn: string;
  scientificBreakthroughTa: string;
}

export interface EpigraphyQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
}

export const TN_EPIGRAPHY_RECORDS: EpigraphyRecord[] = [
  {
    id: 'epi-uttiramerur',
    nameEn: 'Uttiramerur Temple Inscription',
    nameTa: 'உத்திரமேரூர் கல்வெட்டு',
    locationEn: 'Vaikunda Perumal Temple, Uttiramerur',
    locationTa: 'வைகுண்டப் பெருமாள் கோவில், உத்திரமேரூர்',
    districtEn: 'Kanchipuram',
    districtTa: 'காஞ்சிபுரம்',
    periodEn: '10th Century CE (919 & 921 CE)',
    periodTa: 'கி.பி. 10-ஆம் நூற்றாண்டு (கி.பி. 919 & 921)',
    scriptType: 'Tamil Script',
    rulerDynastyEn: 'Parantaka Chola I (Chola Dynasty)',
    rulerDynastyTa: 'முதலாம் பராந்தக சோழன் (சோழப் பேரரசு)',
    historicalSignificanceEn: 'World-renowned constitutional inscription detailing the ancient democratic local self-governance system: Kudavolai (குடவோலை முறை).',
    historicalSignificanceTa: 'கிராம சுயாட்சி நிர்வாகம் மற்றும் தேர்தல் நடைமுறையை (குடவோலை முறை) விளக்கும் உலகப்புகழ் பெற்ற வரலாற்று ஆவணம்.',
    highYieldExamFactEn: 'Mandated strict qualifications (35-70 yrs, owning 1/4 veli tax-paying land, house on own site, Vedic learning) and disqualifications (failing to submit accounts, murder, theft, bribery). Mentioned Variyams: Eri Variyam (Lakes), Thotta Variyam (Gardens), Panchavara Variyam.',
    highYieldExamFactTa: 'வேட்பாளர் தகுதிகள் (35-70 வயது, கால் வேலி நிலம், சொந்த மனை, வேத அறிவு) மற்றும் தகுதியிழப்புகள் (கணக்கு காட்டாதவர், கையூட்டு பெற்றவர்). ஏரி வாரியம், தோட்ட வாரியம் உள்ளிட்ட நிர்வாகக் குழுக்கள்.',
  },
  {
    id: 'epi-mangulam',
    nameEn: 'Mangulam Rock Inscription',
    nameTa: 'மாங்குளம் கல்வெட்டு',
    locationEn: 'Meenakshipuram / Ovamalai, Mangulam',
    locationTa: 'மீனாட்சிபுரம் / ஓவாமலை, மாங்குளம்',
    districtEn: 'Madurai',
    districtTa: 'மதுரை',
    periodEn: '2nd Century BCE (Sangam Age)',
    periodTa: 'கி.மு. 2-ஆம் நூற்றாண்டு (சங்க காலம்)',
    scriptType: 'Tamil-Brahmi',
    rulerDynastyEn: 'Pandya King Nedunchezhiyan',
    rulerDynastyTa: 'பாண்டிய மன்னன் நெடுஞ்செழியன்',
    historicalSignificanceEn: 'OLDEST deciphered Tamil-Brahmi inscription in Tamil Nadu, mentioning the Early Pandya King Nedunchezhiyan.',
    historicalSignificanceTa: 'தமிழகத்தில் இதுவரை கண்டறியப்பட்டதில் மிகப்பழமையான தமிழ்-பிராமி கல்வெட்டு; பாண்டியன் நெடுஞ்செழியனைக் குறிப்பிடுகிறது.',
    highYieldExamFactEn: 'Records the gift of rock-cut beds (கற்படுக்கைகள்) to Jain monk Nanta-siri-kuvan by Kadalan Vazhuthi, an officer of Pandya King Nedunchezhiyan. Deciphered by epigraphist Iravatham Mahadevan.',
    highYieldExamFactTa: 'பாண்டியன் நெடுஞ்செழியனின் படைத்தளபதி கடலன் வழுதி, சமணத் துறவி நந்தசிறி குவனுக்கு கற்படுக்கை தானமாக அளித்ததை பதிவு செய்கிறது (ஐராவதம் மகாதேவன் ஆய்வு).',
  },
  {
    id: 'epi-pugalur',
    nameEn: 'Pugalur (Arunattarmalai) Inscription',
    nameTa: 'புகழூர் (அறுநாட்டார்மலை) கல்வெட்டு',
    locationEn: 'Arunattarmalai, Velayuthampalayam',
    locationTa: 'அறுநாட்டார்மலை, வேலாயுதம்பாளையம்',
    districtEn: 'Karur',
    districtTa: 'கரூர்',
    periodEn: '1st - 2nd Century CE',
    periodTa: 'கி.பி. 1 - 2-ஆம் நூற்றாண்டு',
    scriptType: 'Tamil-Brahmi',
    rulerDynastyEn: 'Chera Dynasty (Irumporai Lineage)',
    rulerDynastyTa: 'சேரப் பேரரசு (இரும்பொறை மரபு)',
    historicalSignificanceEn: 'Directly validates Sangam literature by naming THREE successive generations of Chera kings ruling from Karur (Vanji).',
    historicalSignificanceTa: 'சங்க இலக்கியப் பதிவுகளை உறுதிப்படுத்தும் வகையில் கரூர் வஞ்சியை ஆண்ட சேர மன்னர்களின் மூன்று தலைமுறைகளை வரிசைப்படுத்துகிறது.',
    highYieldExamFactEn: 'Names Ko Athan Cheral Irumporai, his son Perunkadungo, and grandson Ilamkadungo. Proves that Karur was an imperial capital of the Sangam Cheras.',
    highYieldExamFactTa: 'கோ ஆதன் சேரல் இரும்பொறை, மகன் பெருங்கடுங்கோ, பேரன் இளங்கடுங்கோ ஆகிய மூவரையும் குறிப்பிடுகிறது.',
  },
  {
    id: 'epi-kudumiyanmalai',
    nameEn: 'Kudumiyanmalai Musical Rock Inscription',
    nameTa: 'குடுமியான்மலை இசைக்கல்வெட்டு',
    locationEn: 'Sikhagiriswarar Temple, Kudumiyanmalai',
    locationTa: 'சிகாகிரீஸ்வரர் கோவில், குடுமியான்மலை',
    districtEn: 'Pudukkottai',
    districtTa: 'புதுக்கோட்டை',
    periodEn: '7th Century CE (Pallava Period)',
    periodTa: 'கி.பி. 7-ஆம் நூற்றாண்டு (பல்லவர் காலம்)',
    scriptType: 'Grantha',
    rulerDynastyEn: 'Mahendravarman I (Pallava King)',
    rulerDynastyTa: 'முதலாம் மகேந்திரவர்ம பல்லவன்',
    historicalSignificanceEn: 'The ONLY surviving comprehensive ancient epigraphical treatise on Carnatic classical musical notations (Swaras) in India.',
    historicalSignificanceTa: 'இந்தியாவிலேயே பண்டைய மரபுசார் இசை ஸ்வரக் குறிப்புகளைக் கொண்ட ஒரே வரலாற்றுப் பாறைக் கல்வெட்டு.',
    highYieldExamFactEn: 'Inscribes musical notations across 7 classical ragas (Madhyamagrama, Shadjagrama, etc.) composed by royal disciple Rudracharya. King bore the title "Sankirnajati" (சங்கீரணஜாதி).',
    highYieldExamFactTa: 'ருத்ராச்சாரியார் என்ற இசை ஆசிரியரின் வழிகாட்டலில் 7 கிராம ராகங்களுக்கான ஸ்வரங்கள் செதுக்கப்பட்டுள்ளன; மன்னனின் பட்டம் "சங்கீரணஜாதி".',
  },
  {
    id: 'epi-thirumukkoodal',
    nameEn: 'Thirumukkoodal Hospital Inscription',
    nameTa: 'திருமுக்கூடல் மருத்துவமனை கல்வெட்டு',
    locationEn: 'Appan Venkatesa Perumal Temple',
    locationTa: 'அப்பன் வெங்கடேசப் பெருமாள் கோவில்',
    districtEn: 'Chengalpattu (near Kanchipuram)',
    districtTa: 'செங்கல்பட்டு (காஞ்சிபுரம் அருகே)',
    periodEn: '11th Century CE (1067 CE)',
    periodTa: 'கி.பி. 11-ஆம் நூற்றாண்டு (கி.பி. 1067)',
    scriptType: 'Tamil Script',
    rulerDynastyEn: 'Virarajendra Chola (Chola Dynasty)',
    rulerDynastyTa: 'வீரராஜேந்திர சோழன் (சோழப் பேரரசு)',
    historicalSignificanceEn: 'Historic proof of a fully state-funded public general hospital ("Veeracholan Aathura Salai" - ஆதுர சாலை) in medieval Tamil Nadu.',
    historicalSignificanceTa: 'இடைக்கால சோழர் காலத்தில் அரசே முழுமையாக நிதி வழங்கி நடத்திய பொது மருத்துவமனை ("வீரசோழன் ஆதுர சாலை") குறித்த அரிய வரலாற்று ஆவணம்.',
    highYieldExamFactEn: 'Hospital had 15 patient beds, 1 chief physician (Kalyanadathan), 1 surgeon, 2 male nurses, 2 female nurses, 1 barber, and 1 washerman. Listed 20 herbal medicines kept in stock including Haritaki, Pippali, and Ghee remedies.',
    highYieldExamFactTa: '15 படுக்கைகள், தலைமை மருத்துவர், அறுவை சிகிச்சை நிபுணர், 4 செவிலியர்கள் மற்றும் கடுக்காய், திப்பிலி உள்ளிட்ட 20 வகை மூலிகை மருந்துகளின் இருப்புப் பட்டியல்.',
  },
  {
    id: 'epi-pulimankombai',
    nameEn: 'Pulimankombai Hero Stone (நடுகல்)',
    nameTa: 'புலிமான்கோம்பை நடுகல்',
    locationEn: 'Pulimankombai, Vaigai River Valley',
    locationTa: 'புலிமான்கோம்பை, வைகை ஆற்றுப்படுகை',
    districtEn: 'Theni',
    districtTa: 'தேனி',
    periodEn: '3rd Century BCE',
    periodTa: 'கி.மு. 3-ஆம் நூற்றாண்டு',
    scriptType: 'Tamil-Brahmi',
    rulerDynastyEn: 'Sangam Era (Chieftaincy / Clan)',
    rulerDynastyTa: 'சங்க காலம் (வேளிர் / குலக்குழு)',
    historicalSignificanceEn: 'Earliest known Tamil-Brahmi inscribed hero stone (Veerakkal / Nadukal) discovered in India, dating to 3rd Century BCE.',
    historicalSignificanceTa: 'இந்தியாவிலேயே கண்டறியப்பட்ட எழுத்துப் பொறிப்புடன் கூடிய மிகப்பழமையான நடுகல் (கி.மு. 3-ஆம் நூற்றாண்டு).',
    highYieldExamFactEn: 'Inscribed: "கல் பேடு தீயன் அந்தவன் கூடல் ஊர் ஆகோள்" (Hero Stone commemorating Theeyan Andhavan who fell defending cattle during a raid at Koodal). Proves Sangam "Aakol" (cattle raid) tradition.',
    highYieldExamFactTa: '"கூடல் ஊர் ஆகோள் பூசலில் வீரமரணம் அடைந்த தீயன் அந்தவன் நடுகல்"; தொல்காப்பியம் கூறும் ஆகோள் (நிரை கவர்தல்/மீட்டல்) போரியல் மரபிற்கு நேரடி சான்று.',
  },
];

export const TN_COPPER_PLATES: CopperPlateCharter[] = [
  {
    id: 'cp-velvikkudi',
    nameEn: 'Velvikkudi Copper Plates',
    nameTa: 'வேள்விக்குடி செப்பேடுகள்',
    dynastyEn: 'Pandya Dynasty',
    dynastyTa: 'பாண்டியப் பேரரசு',
    kingEn: 'Nedunjadayan (Jatila Parantaka Varaguna I)',
    kingTa: 'நெடுஞ்சடையன் (முதலாம் வரகுணன்)',
    periodEn: '8th Century CE (770 CE)',
    periodTa: 'கி.பி. 8-ஆம் நூற்றாண்டு (கி.பி. 770)',
    languageEn: 'Bilingual: Sanskrit (Grantha) & Tamil (Vatteluttu)',
    languageTa: 'இருமொழி: சமஸ்கிருதம் (கிரந்தம்) & தமிழ் (வட்டெழுத்து)',
    primaryContentsEn: 'Records the regrant of village Velvikkudi to Narkorran, descendant of Korkai-kizhan. Originally donated by Sangam King Palyagasalai Mudukudumi Peruvazhuthi, expropriated by Kalabhras, and restored by Pandya king.',
    primaryContentsTa: 'சங்க கால பல்யாகசாலை முதுகுடுமிப் பெருவழுதியால் வழங்கப்பட்டு, களப்பிரர் ஆட்சியில் பறிக்கப்பட்ட நிலத்தை, மீண்டும் உரிமையாளர் வாரிசான நற்கொற்றனுக்கு மீட்டுக் கொடுத்த வரலாற்று ஆவணம்.',
    examProvenanceEn: 'Crucial historical document proving the Kalabhra interregnum (களப்பிரர் காலம்) and establishing the genealogy of First Pandya Empire from Kadungon.',
    examProvenanceTa: 'களப்பிரர் கால வரலாற்று இருளை அகற்றிய முதன்மைச் சான்று மற்றும் கடுங்கோன் முதல் நெடுஞ்சடையன் வரையிலான பாண்டிய வம்சாவளி பட்டியல்.',
  },
  {
    id: 'cp-sinnamanur',
    nameEn: 'Larger Sinnamanur Copper Plates',
    nameTa: 'பெரிய சின்னமனூர் செப்பேடுகள்',
    dynastyEn: 'Pandya Dynasty',
    dynastyTa: 'பாண்டியப் பேரரசு',
    kingEn: 'Rajasimha II',
    kingTa: 'இரண்டாம் ராஜசிம்ம பாண்டியன்',
    periodEn: '10th Century CE (920 CE)',
    periodTa: 'கி.பி. 10-ஆம் நூற்றாண்டு (கி.பி. 920)',
    languageEn: 'Sanskrit and Tamil',
    languageTa: 'சமஸ்கிருதம் மற்றும் தமிழ்',
    primaryContentsEn: 'Explicitly mentions translating the Mahabharata into Tamil and establishing the Madurai Tamil Sangam ("மாபாரதம் தமிழ்ப்படுத்தும் மதுராபுரிச் சங்கம் வைத்தும்").',
    primaryContentsTa: '"மாபாரதம் தமிழ்ப்படுத்தும் மதுராபுரிச் சங்கம் வைத்தும்" என்று மதுரையில் தமிழ் சங்கம் அமைத்து மகாபாரதத்தைத் தமிழாக்கம் செய்ததை நேரடியாகப் பதிவு செய்யும் செப்பேடு.',
    examProvenanceEn: 'Most frequently cited inscription in TNPSC exams proving the historic existence of the Madurai Tamil Sangam.',
    examProvenanceTa: 'டிஎன்பிஎஸ்சி தேர்வுகளில் சங்கம் மருவிய காலம் மற்றும் தமிழ் சங்க இருப்பை மெய்ப்பிக்க அடிக்கடி கேட்கப்படும் மேற்கோள்.',
  },
  {
    id: 'cp-thiruvalangadu',
    nameEn: 'Thiruvalangadu Copper Plates',
    nameTa: 'திருவாலங்காடு செப்பேடுகள்',
    dynastyEn: 'Chola Dynasty',
    dynastyTa: 'சோழப் பேரரசு',
    kingEn: 'Rajendra Chola I',
    kingTa: 'முதலாம் ராஜேந்திர சோழன்',
    periodEn: '11th Century CE (1018 CE)',
    periodTa: 'கி.பி. 11-ஆம் நூற்றாண்டு (கி.பி. 1018)',
    languageEn: 'Sanskrit and Tamil (Tamil script)',
    languageTa: 'சமஸ்கிருதம் மற்றும் தமிழ்',
    primaryContentsEn: 'Total 31 massive copper plates bound by a heavy bronze seal. Details naval conquests of Kadaram (Malaysia), Sri Lanka (Ilam), and Gangetic expedition.',
    primaryContentsTa: '31 செப்பேடுகளைக் கொண்ட சோழர் காலப் பெருஞ்செப்பேடு; கடாரம் வென்றமை, ஈழப் படையெடுப்பு, கங்கைகொண்ட சோழபுரம் உருவாக்கம் ஆகியவற்றை விளக்குகிறது.',
    examProvenanceEn: 'Largest copper plate charter discovered in Tamil Nadu; provides detailed operational accounts of the Chola Navy (கப்பற்படை).',
    examProvenanceTa: 'தமிழகத்தில் கண்டறியப்பட்ட மிகப்பெரிய செப்பேட்டுத் தொகுதி; சோழர்களின் கடற்படை வலிமைக்கு முதன்மை சான்று.',
  },
];

export const TN_CARBON_DATING_SITES: CarbonDatingSite[] = [
  {
    id: 'site-mayiladumparai',
    siteNameEn: 'Mayiladumparai Excavation',
    siteNameTa: 'மயிலாடும்பாறை அகழாய்வு',
    districtEn: 'Krishnagiri',
    districtTa: 'கிருஷ்ணகிரி',
    riverBasinEn: 'South Pennar River Basin',
    riverBasinTa: 'தென்பெண்ணை ஆற்றுப்படுகை',
    calibratedBCE: '2172 BCE',
    ageYears: 4200,
    testingLaboratory: 'Beta Analytic, Florida, USA (Accelerator Mass Spectrometry - AMS)',
    keyArtifactsEn: 'Iron implements, microlithic stone tools, Black and Red Ware pottery, burial urns.',
    keyArtifactsTa: 'இரும்புப் பொருட்கள், நுண்கற்கால கருவிகள், கருப்பு-சிவப்பு மண்பாண்டங்கள், ஈமத்தாழிகள்.',
    scientificBreakthroughEn: 'PROVED IRON TECHNOLOGY IN TAMIL NADU WAS PRACTICED 4,200 YEARS AGO (2172 BCE) — pushing back the beginning of Iron Age in India by centuries.',
    scientificBreakthroughTa: 'இந்தியாவில் 4,200 ஆண்டுகளுக்கு முன்பே (கி.மு. 2172) தமிழ்நாட்டில் இரும்பு பயன்பாட்டில் இருந்ததை அறிவியல் ரீதியாக நிரூபித்த உலகளாவிய சாதனை.',
  },
  {
    id: 'site-sivagalai',
    siteNameEn: 'Sivagalai Excavation',
    siteNameTa: 'சிவகளை அகழாய்வு',
    districtEn: 'Thoothukudi',
    districtTa: 'தூத்துக்குடி',
    riverBasinEn: 'Porunai (Thamirabarani) River Basin',
    riverBasinTa: 'பொருநை (தாமிரபரணி) ஆற்றுப்படுகை',
    calibratedBCE: '1155 BCE',
    ageYears: 3200,
    testingLaboratory: 'Beta Analytic, Florida, USA (AMS C-14 dating of charred paddy husk)',
    keyArtifactsEn: 'Paddy husks inside burial urns, graffiti potsherds, carnelian beads, copper rods.',
    keyArtifactsTa: 'ஈமத்தாழிக்குள் இருந்த நெல் மணிகள், குறியீடுகள் கொண்ட மண்பாண்ட ஓடுகள், சூதுபவள மணிகள்.',
    scientificBreakthroughEn: 'Charred paddy husk inside a burial urn dated to 1155 BCE, scientifically establishing that rice cultivation and civilization thrived on the banks of Porunai 3,200 years ago.',
    scientificBreakthroughTa: 'ஈமத்தாழியில் கிடைத்த நெல் உமி கி.மு. 1155-ஐச் சேர்ந்தது என உறுதி செய்யப்பட்டு, 3,200 ஆண்டுகளுக்கு முன்பே தாமிரபரணி படுகையில் நெல் நாகரிகம் செழித்திருந்தது நிரூபிக்கப்பட்டது.',
  },
  {
    id: 'site-keezhadi',
    siteNameEn: 'Keezhadi Archaeological Site',
    siteNameTa: 'கீழடி தொல்லியல் களம்',
    districtEn: 'Sivagangai',
    districtTa: 'சிவகங்கை',
    riverBasinEn: 'Vaigai River Basin',
    riverBasinTa: 'வைகை ஆற்றுப்படுகை',
    calibratedBCE: '580 BCE (6th Century BCE)',
    ageYears: 2600,
    testingLaboratory: 'Beta Analytic, Florida, USA (AMS dating of charcoal samples from Layer 4 & 5)',
    keyArtifactsEn: 'Brick structures, ring wells (உறை கிணறு), drainage systems, weaving tools, dice, Tamil-Brahmi inscribed potsherds.',
    keyArtifactsTa: 'செங்கல் கட்டுமானங்கள், உறை கிணறுகள், வடிகால் அமைப்பு, நெசவு தக்களி, பகடைக்காய்கள், தமிழ்-பிராமி கீறல்கள்.',
    scientificBreakthroughEn: 'Disproved the myth that urbanization in South India started later than Northern India. Proved high literacy rate and second urbanisation contemporary to Gangetic civilization.',
    scientificBreakthroughTa: 'சங்க காலத் தமிழர்கள் கி.மு. 6-ஆம் நூற்றாண்டிலேயே செங்கல் வீடுகள் கட்டி நகர நாகரிகத்துடன் வாழ்ந்தனர் மற்றும் பரவலான எழுத்தறிவு பெற்றிருந்தனர் என்பதை உறுதிப்படுத்தியது.',
  },
  {
    id: 'site-kodumanal',
    siteNameEn: 'Kodumanal Excavation',
    siteNameTa: 'கொடுமணல் அகழாய்வு',
    districtEn: 'Erode',
    districtTa: 'ஈரோடு',
    riverBasinEn: 'Noyyal River Basin',
    riverBasinTa: 'நொய்யல் ஆற்றுப்படுகை',
    calibratedBCE: '4th Century BCE to 2nd Century CE',
    ageYears: 2400,
    testingLaboratory: 'Physical Research Laboratory (PRL), Ahmedabad & Beta Analytic',
    keyArtifactsEn: 'Bead manufacturing kilns, quartz, carnelian, jasper, high-carbon wootz steel crucibles, Roman coins.',
    keyArtifactsTa: 'மணிகள் தயாரிக்கும் உலைகள், குவார்ட்ஸ், சூதுபவளம், உயர்தர எஃகு உருக்குக் கலன்கள், ரோமானிய நாணயங்கள்.',
    scientificBreakthroughEn: 'Identified as "Kodumanam" mentioned in Pathitrupathu (பதிற்றுப்பத்து). Major international industrial export trade hub for semi-precious beads and wootz steel to Rome and Egypt.',
    scientificBreakthroughTa: 'பதிற்றுப்பத்து குறிப்பிடும் "கொடுமணம்" என்ற தொழிற்பட்டினம்; ரோம், எகிப்து வரை உயர்தர எஃகு மற்றும் ரத்தின மணிகளை ஏற்றுமதி செய்த சங்க காலத் தொழிற்கூடம்.',
  },
];

export const TN_EPIGRAPHY_QUIZ: EpigraphyQuizQuestion[] = [
  {
    id: 'epi-q1',
    questionEn: 'Which inscription of Parantaka Chola I provides detailed operational evidence of the "Kudavolai" local body election system?',
    questionTa: 'குடவோலை தேர்தல் முறை குறித்த விரிவான விதிமுறைகளை வழங்கும் முதலாம் பராந்தக சோழனின் கல்வெட்டு எது?',
    optionsEn: ['Thirumukkoodal Inscription', 'Uttiramerur Inscription', 'Kudumiyanmalai Inscription', 'Pugalur Inscription'],
    optionsTa: ['திருமுக்கூடல்கல்வெட்டு', 'உத்திரமேரூர் கல்வெட்டு', 'குடுமியான்மலை கல்வெட்டு', 'புகழூர் கல்வெட்டு'],
    correctIndex: 1,
    explanationEn: 'The Uttiramerur Inscription (919 and 921 CE) in Kanchipuram district lays down democratic qualifications, disqualifications, and the Kudavolai secret ballot system for electing ward members.',
    explanationTa: 'காஞ்சிபுரம் மாவட்ட உத்திரமேரூர் வைகுண்டப் பெருமாள் கோவில் கல்வெட்டுகள் (கி.பி. 919 & 921) குடவோலை தேர்தல் முறையை மிக விரிவாக விளக்குகின்றன.',
  },
  {
    id: 'epi-q2',
    questionEn: 'According to AMS Carbon Dating at Mayiladumparai (Krishnagiri), iron technology in Tamil Nadu dates back to which year?',
    questionTa: 'மயிலாடும்பாறை (கிருஷ்ணகிரி) AMS காலக்கணிப்பின்படி தமிழ்நாட்டில் இரும்பு பயன்பாடு எந்த ஆண்டைச் சேர்ந்தது என நிரூபிக்கப்பட்டுள்ளது?',
    optionsEn: ['1000 BCE', '1500 BCE', '2172 BCE (4,200 years ago)', '580 BCE'],
    optionsTa: ['கி.மு. 1000', 'கி.மு. 1500', 'கி.மு. 2172 (4,200 ஆண்டுகளுக்கு முன்)', 'கி.மு. 580'],
    correctIndex: 2,
    explanationEn: 'AMS Radiocarbon dating of charcoal samples from Mayiladumparai conducted by Beta Analytic, USA, confirmed that iron was used in Tamil Nadu as early as 2172 BCE (4,200 years ago).',
    explanationTa: 'அமெரிக்காவின் பீட்டா அனலிடிக் ஆய்வகம் மூலம் மயிலாடும்பாறை மாதிரிகளை ஆய்வு செய்ததில், தமிழகத்தில் கி.மு. 2172-லேயே இரும்பு பயன்பாடு இருந்தது உறுதி செய்யப்பட்டது.',
  },
  {
    id: 'epi-q3',
    questionEn: 'Which Pandya copper plate charter explicitly contains the line "மாபாரதம் தமிழ்ப்படுத்தும் மதுராபுரிச் சங்கம் வைத்தும்"?',
    questionTa: '"மாபாரதம் தமிழ்ப்படுத்தும் மதுராபுரிச் சங்கம் வைத்தும்" என்ற புகழ்பெற்ற வரி இடம்பெற்றுள்ள பாண்டியர் செப்பேடு எது?',
    optionsEn: ['Velvikkudi Copper Plates', 'Larger Sinnamanur Copper Plates', 'Thalavaipuram Copper Plates', 'Sivakasi Copper Plates'],
    optionsTa: ['வேள்விக்குடி செப்பேடுகள்', 'பெரிய சின்னமனூர் செப்பேடுகள்', 'தளவாய்புரம் செப்பேடுகள்', 'சிவகாசி செப்பேடுகள்'],
    correctIndex: 1,
    explanationEn: 'The Larger Sinnamanur Copper Plates of Pandya King Rajasimha II (10th Century CE) contain this famous verse confirming the translation of Mahabharata and the establishment of the Madurai Tamil Sangam.',
    explanationTa: 'இரண்டாம் ராஜசிம்ம பாண்டியனின் பெரிய சின்னமனூர் செப்பேடு (கி.பி. 10-ஆம் நூற்றாண்டு) மதுரையில் தமிழ் சங்கம் அமைக்கப்பட்டு மகாபாரதம் தமிழாக்கம் செய்யப்பட்டதை பதிவு செய்கிறது.',
  },
  {
    id: 'epi-q4',
    questionEn: 'Which medieval inscription discovered in Chengalpattu records a 15-bed general hospital ("Veeracholan Aathura Salai") with a list of 20 Ayurvedic medicines?',
    questionTa: 'செங்கல்பட்டில் 15 படுக்கைகள் கொண்ட "வீரசோழன் ஆதுர சாலை" மருத்துவமனை மற்றும் 20 மூலிகை மருந்துகள் குறித்து விவரிக்கும் கல்வெட்டு எது?',
    optionsEn: ['Kudumiyanmalai Inscription', 'Thirumukkoodal Inscription (1067 CE)', 'Thanjavur Big Temple Inscription', 'Gangaikonda Cholapuram Inscription'],
    optionsTa: ['குடுமியான்மலை கல்வெட்டு', 'திருமுக்கூடல்கல்வெட்டு (கி.பி. 1067)', 'தஞ்சை பெரிய கோவில் கல்வெட்டு', 'கங்கைகொண்ட சோழபுரம் கல்வெட்டு'],
    correctIndex: 1,
    explanationEn: 'The Thirumukkoodal Inscription (1067 CE) of Virarajendra Chola details the functioning of a free hospital, doctors, nurses, and named medications kept in storage.',
    explanationTa: 'வீரராஜேந்திர சோழனின் திருமுக்கூடல்கல்வெட்டு (கி.பி. 1067) அப்பன் வெங்கடேசப் பெருமாள் கோவிலில் இயங்கிய ஆதுர சாலை மருத்துவமனை மற்றும் மருந்துப் பட்டியலை விவரிக்கிறது.',
  },
  {
    id: 'epi-q5',
    questionEn: 'Where was the earliest known inscribed Tamil-Brahmi hero stone (நடுகல்) dating to 3rd Century BCE discovered in Tamil Nadu?',
    questionTa: 'கி.மு. 3-ஆம் நூற்றாண்டைச் சேர்ந்த மிகப்பழமையான தமிழ்-பிராமி நடுகல் தமிழகத்தில் எங்கு கண்டறியப்பட்டது?',
    optionsEn: ['Chengam, Tiruvannamalai', 'Pulimankombai, Theni', 'Adichanallur, Thoothukudi', 'Pudukkottai'],
    optionsTa: ['செங்கம், திருவண்ணாமலை', 'புலிமான்கோம்பை, தேனி', 'ஆதிச்சநல்லூர், தூத்துக்குடி', 'புதுக்கோட்டை'],
    correctIndex: 1,
    explanationEn: 'The Pulimankombai hero stone in Theni district, dating to the 3rd Century BCE, commemorates Theeyan Andhavan who fell in a cattle raid (ஆகோள் பூசல்).',
    explanationTa: 'தேனி மாவட்டம் புலிமான்கோம்பையில் வைகை படுகையில் கண்டறியப்பட்ட நடுகல் கி.மு. 3-ஆம் நூற்றாண்டைச் சேர்ந்தது; ஆகோள் போரில் உயிரிழந்த வீரனுக்கு எடுக்கப்பட்டது.',
  },
];
