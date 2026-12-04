/**
 * ASPIRE1 — SAMACHEER KALVI "உங்களுக்குத் தெரியுமா?" (BOX-FACTS) RAPID-FIRE VAULT
 *
 * Official extraction of textbook information boxes ("Do You Know / தகவல் பேழை /
 * உங்களுக்குத் தெரியுமா?") from Classes 6 to 12 TNSCERT Samacheer Kalvi textbooks.
 * 25-30% of TNPSC General Studies questions are derived verbatim from these boxes.
 */

export interface BoxFactItem {
  id: string;
  std: 6 | 7 | 8 | 9 | 10 | 11 | 12;
  subject: 'History' | 'Polity' | 'Geography' | 'Economics' | 'Science' | 'Ethics & Culture';
  subjectTa: string;
  termOrVol: string;
  chapterTitleEn: string;
  chapterTitleTa: string;
  titleEn: string;
  titleTa: string;
  contentEn: string;
  contentTa: string;
  examinerTrapEn: string;
  examinerTrapTa: string;
  pyqFrequency: string;
  tags: string[];
}

export const SAMACHEER_BOX_FACTS_VAULT: BoxFactItem[] = [
  // ==========================================
  // POLITY (அரசியலமைப்பு & நிர்வாகம்)
  // ==========================================
  {
    id: 'box-pol-1',
    std: 10,
    subject: 'Polity',
    subjectTa: 'இந்திய அரசியலமைப்பு',
    termOrVol: 'Full Book',
    chapterTitleEn: 'Indian Constitution',
    chapterTitleTa: 'இந்திய அரசியலமைப்பு',
    titleEn: 'Calligrapher of Indian Constitution',
    titleTa: 'இந்திய அரசியலமைப்பின் கையெழுத்துப் பிரதிஞர்',
    contentEn: 'The original Constitution was handwritten by Prem Behari Narain Raizada in an italic style with beautiful calligraphy. It was published in Dehradun and photolithographed by the Survey of India.',
    contentTa: 'அசல் இந்திய அரசியலமைப்பு சட்டம் பிரேம் பிகாரி நரேன் ரைசாதா என்பவரால் இத்தாலிய பாணியில் அழகிய கையெழுத்தில் (Calligraphy) எழுதப்பட்டது. இது டேராடூனில் வெளியிடப்பட்டு, இந்திய வரைபட ஆய்வு நிறுவனத்தால் அச்சிடப்பட்டது.',
    examinerTrapEn: 'TNPSC Trap: Often confused with Dr. B.R. Ambedkar (Father/Drafting Chairman) or Nandalal Bose (Artist who decorated the pages). Prem Behari was the calligrapher.',
    examinerTrapTa: 'தேர்வாணையர் பொறி: அரசியலமைப்பின் வரைவுக்குழு தலைவர் டாக்டர் அம்பேத்கர், பக்கங்களை அலங்கரித்தவர் நந்தலால் போஸ்; ஆனால் கைப்பட முழுமையாக எழுதியவர் பிரேம் பிகாரி நரேன் ரைசாதா ஆவார்.',
    pyqFrequency: '2022 Group 2, 2024 Group 4',
    tags: ['Constitution', 'Assembly', 'Polity', 'Important Fact'],
  },
  {
    id: 'box-pol-2',
    std: 10,
    subject: 'Polity',
    subjectTa: 'இந்திய அரசியலமைப்பு',
    termOrVol: 'Full Book',
    chapterTitleEn: 'Indian Constitution',
    chapterTitleTa: 'இந்திய அரசியலமைப்பு',
    titleEn: 'Preamble Identity Card & Horoscope',
    titleTa: 'முகப்புரை: அரசியலமைப்பின் அடையாள அட்டை',
    contentEn: 'N.A. Palkhivala, an eminent jurist, called the Preamble as the "Identity Card of the Constitution". K.M. Munshi called it the "Horoscope of our Sovereign Democratic Republic".',
    contentTa: 'பிரபல நீதி நிபுணர் என்.ஏ. பல்கிவாலா முகப்புரையை "அரசியலமைப்பின் அடையாள அட்டை" (Identity Card) என்று குறிப்பிட்டார். கே.எம். முன்ஷி இதனை "இறையாண்மை கொண்ட ஜனநாயக குடியரசின் ஜாதகம்" என்றார்.',
    examinerTrapEn: 'TNPSC Trap: Question tests matching who said what about Preamble (Palkhivala = Identity card; Thakurdas Bhargava = Soul; K.M. Munshi = Horoscope).',
    examinerTrapTa: 'தேர்வாணையர் பொறி: முகப்புரையின் வாசகங்களை யார் கூறியது என பொருத்துக பகுதியில் கேட்கப்படுகிறது. பல்கிவாலா = அடையாள அட்டை, முன்ஷி = ஜாதகம்.',
    pyqFrequency: '2023 Group 2A, 2021 Group 1',
    tags: ['Preamble', 'Polity', 'Quotes', 'Constitutional Law'],
  },
  {
    id: 'box-pol-3',
    std: 11,
    subject: 'Polity',
    subjectTa: 'அரசியல் அறிவியல்',
    termOrVol: 'Volume 2',
    chapterTitleEn: 'Local Governments in Tamil Nadu',
    chapterTitleTa: 'தமிழ்நாட்டில் உள்ளாட்சி அமைப்புகள்',
    titleEn: 'First Municipal Corporation in India (Madras 1688)',
    titleTa: 'இந்தியாவின் மிகப்பழமையான மாநகராட்சி (சென்னை 1688)',
    contentEn: 'The Municipal Corporation of Madras was established on 29 September 1688 by a Royal Charter issued by King James II. It is the oldest municipal corporation in India and the Commonwealth outside the UK.',
    contentTa: 'சென்னை மாநகராட்சி 1688 செப்டம்பர் 29 அன்று இரண்டாம் ஜேம்ஸ் மன்னரால் வழங்கப்பட்ட அரச சாசனத்தின்படி உருவாக்கப்பட்டது. இதுவே இந்தியாவின் மற்றும் பிரித்தானியப் பொதுநலவாய நாடுகளின் மிகப்பழமையான மாநகராட்சியாகும்.',
    examinerTrapEn: 'TNPSC Trap: Often tests Year 1688 vs Walajahpet (First Municipality in TN 1866). Corporation = Madras 1688; First Municipality = Walajahpet.',
    examinerTrapTa: 'தேர்வாணையர் பொறி: முதல் மாநகராட்சி சென்னை (1688); ஆனால் தமிழ்நாட்டின் முதல் நகராட்சி ராணிப்பேட்டை மாவட்டத்தின் வாலாஜாபேட்டை (1866). இரண்டையும் குழப்பக்கூடாது.',
    pyqFrequency: '2019 Group 4, 2022 Group 2, 2024 Group 4',
    tags: ['Local Government', 'Unit 9', 'Tamil Nadu Administration'],
  },
  {
    id: 'box-pol-4',
    std: 10,
    subject: 'Polity',
    subjectTa: 'இந்திய அரசியலமைப்பு',
    termOrVol: 'Full Book',
    chapterTitleEn: 'State Government',
    chapterTitleTa: 'மாநில அரசு',
    titleEn: 'Rajamannar Committee on Centre-State Relations (1969)',
    titleTa: 'ராஜமன்னார் குழு (மத்திய - மாநில உறவுகள் 1969)',
    contentEn: 'In 1969, the Tamil Nadu Government appointed a 3-member committee under the chairmanship of Dr. P.V. Rajamannar to examine Centre-State relations. Members were Dr. A. Lakshmanaswami Mudaliar and Justice P. Chandra Reddy.',
    contentTa: '1969-ல் தமிழ்நாடு அரசு மத்திய-மாநில அரசுகளின் உறவுகள் குறித்து ஆராய டாக்டர் பி.வி. ராஜமன்னார் தலைமையில் மூன்று பேர் கொண்ட குழுவை அமைத்தது. உறுப்பினர்கள்: டாக்டர் ஏ. லட்சுமணசுவாமி முதலியார் மற்றும் நீதிபதி பி. சந்திர ரெட்டி.',
    examinerTrapEn: 'TNPSC Trap: Asks for the members of Rajamannar Committee or the year (1969). Also tests that it recommended abolishing Article 356 and IAS/IPS all-India services.',
    examinerTrapTa: 'தேர்வாணையர் பொறி: ராஜமன்னார் குழுவின் மூன்று உறுப்பினர்கள் யார் என்ற கேள்வி மற்றும் சரத்து 356-ஐ நீக்கப் பரிந்துரைத்தது இக்குழுவே.',
    pyqFrequency: '2021 Group 1, 2022 Group 2, 2024 Group 1',
    tags: ['Centre-State', 'Unit 9', 'Polity', 'Committees'],
  },

  // ==========================================
  // HISTORY & TAMIL CULTURE (வரலாறு & பண்பாடு)
  // ==========================================
  {
    id: 'box-his-1',
    std: 6,
    subject: 'History',
    subjectTa: 'வரலாறு',
    termOrVol: 'Term 1',
    chapterTitleEn: 'Indus Civilisation',
    chapterTitleTa: 'சிந்து வெளி நாகரிகம்',
    titleEn: 'ASI & Alexander Cunningham (1861)',
    titleTa: 'இந்தியத் தொல்லியல் துறை (ASI 1861)',
    contentEn: 'The Archaeological Survey of India (ASI) was started in 1861 with Alexander Cunningham as Surveyor. Its headquarters is located in New Delhi.',
    contentTa: 'இந்தியத் தொல்லியல் துறை (ASI) 1861 ஆம் ஆண்டு அலெக்சாண்டர் கன்னிங்காம் என்ற நில அளவையாளர் உதவியுடன் நிறுவப்பட்டது. இதன் தலைமையகம் புது தில்லியில் அமைந்துள்ளது.',
    examinerTrapEn: 'TNPSC Trap: First Director-General / Surveyor was Alexander Cunningham, known as "Father of Indian Archaeology". In 1924, Sir John Marshall discovered Harappa/Mohenjodaro.',
    examinerTrapTa: 'தேர்வாணையர் பொறி: இந்திய தொல்லியலின் தந்தை அலெக்சாண்டர் கன்னிங்காம் (1861). சிந்துவெளி நாகரிக உலக அறிவிப்பைச் செய்தவர் சர் ஜான் மார்ஷல் (1924).',
    pyqFrequency: '2022 Group 4, 2024 Group 4',
    tags: ['Archaeology', 'Unit 8', 'History', 'Indus Valley'],
  },
  {
    id: 'box-his-2',
    std: 9,
    subject: 'History',
    subjectTa: 'சமூக அறிவியல்',
    termOrVol: 'Full Book',
    chapterTitleEn: 'Early Tamil Society and Culture',
    chapterTitleTa: 'தொடக்ககாலத் தமிழ் சமூகமும் பண்பாடும்',
    titleEn: 'Keezhadi Archaeological Excavation Chronology',
    titleTa: 'கீழடி தொல்லியல் அகழாய்வு காலக்கணிப்பு',
    contentEn: 'Radiocarbon carbon-14 dating from Beta Analytic, USA of samples from Keezhadi (near Madurai) established the date of Sangam civilization to 6th Century BCE (580 BCE), pushing Tamil literacy back 3 centuries earlier than previously believed.',
    contentTa: 'அமெரிக்காவின் பீட்டா அனாலிட்டிக் ஆய்வகத்தின் கார்பன்-14 கணிப்பின்படி, சிவகங்கை மாவட்டம் கீழடி அகழாய்வுப் பொருட்கள் கி.மு. 6-ஆம் நூற்றாண்டைச் (கி.மு. 580) சேர்ந்தவை என உறுதியானது. இது சங்ககால எழுத்தறிவை 300 ஆண்டுகள் முன்னதாகக் கொண்டு செல்கிறது.',
    examinerTrapEn: 'TNPSC Trap: Location is Sivagangai District (Thiruppuvanam taluk), but sits 12km from Madurai along the Vaigai river basin. Carbon date is 580 BCE.',
    examinerTrapTa: 'தேர்வாணையர் பொறி: கீழடி அமைந்துள்ள மாவட்டம் சிவகங்கை, ஆறு வைகை, அமெரிக்க ஆய்வகம் பீட்டா அனாலிட்டிக், கணிக்கப்பட்ட காலம் கி.மு. 580.',
    pyqFrequency: '2022 Group 2, 2024 Group 4, 2024 Group 1',
    tags: ['Unit 8', 'Keezhadi', 'Archaeology', 'Sangam Age'],
  },
  {
    id: 'box-his-3',
    std: 11,
    subject: 'History',
    subjectTa: 'வரலாறு',
    termOrVol: 'Volume 1',
    chapterTitleEn: 'The Cholas',
    chapterTitleTa: 'சோழர்கள்',
    titleEn: 'Uttiramerur Inscriptions & Kudavolai System',
    titleTa: 'உத்திரமேரூர் கல்வெட்டு & குடவோலை முறை',
    contentEn: 'The Parantaka Chola I inscriptions at Uttiramerur (Kanchipuram dt) dated 919 and 921 CE describe the village administration (Sabha), qualifications, and disqualifications of members elected through the Kudavolai (pot-ticket) system.',
    contentTa: 'காஞ்சிபுரம் மாவட்டம் உத்திரமேரூரில் உள்ள முதலாம் பராந்தக சோழனின் (கி.பி. 919 மற்றும் 921) கல்வெட்டுகள் கிராம சபை நிர்வாகம் மற்றும் குடவோலை முறை மூலம் வாரிய உறுப்பினர்களைத் தேர்ந்தெடுக்கும் விதிகள், தகுதிகள், தகுதியீனங்களை விரிவாக விளக்குகின்றன.',
    examinerTrapEn: 'TNPSC Trap: Inscriptions belong to Parantaka Chola I (not Raja Raja I). Qualifications included age 35 to 70, owning tax-paying land, living in own house, knowledge of Vedas.',
    examinerTrapTa: 'தேர்வாணையர் பொறி: இக்கல்வெட்டு முதலாம் பராந்தக சோழனுடையது (ராஜராஜ சோழன் அல்ல). வயது வரம்பு 35 முதல் 70 வரை, சொந்த நிலம் மற்றும் மனை இருக்க வேண்டும்.',
    pyqFrequency: '2019 Group 4, 2022 Group 2, 2023 Group 3',
    tags: ['Unit 8', 'Cholas', 'Local Administration', 'Inscriptions'],
  },
  {
    id: 'box-his-4',
    std: 10,
    subject: 'History',
    subjectTa: 'சமூக அறிவியல்',
    termOrVol: 'Volume 2',
    chapterTitleEn: 'Anti-Colonial Movements and the Birth of Nationalism',
    chapterTitleTa: 'காலனியத்துக்கு எதிரான இயக்கங்களும் தேசியத்தின் தோற்றமும்',
    titleEn: 'Keezhvenmani Massacre (1968) & Agricultural Labor Rights',
    titleTa: 'கீழ்வெண்மணி துயரம் (1968)',
    contentEn: 'On 25 December 1968, 44 Dalit agricultural laborers including women and children were burned alive in a hut in Keezhvenmani village (Nagapattinam dt) for demanding a wage increase of half a measure of paddy.',
    contentTa: '1968 டிசம்பர் 25 அன்று நாகப்பட்டினம் மாவட்டம் கீழ்வெண்மணியில் அரைப்படி நெல் கூலி உயர்வு கேட்டதற்காக பெண்கள், குழந்தைகள் உட்பட 44 தலித் விவசாயத் தொழிலாளர்கள் ஒரு குடிசையில் வைத்து உயிரோடு எரிக்கப்பட்டனர்.',
    examinerTrapEn: 'TNPSC Trap: Associated with Agricultural wage struggle in Thanjavur delta led by Left/Communist movements. Year 1968, Nagapattinam.',
    examinerTrapTa: 'தேர்வாணையர் பொறி: ஆண்டு 1968 டிசம்பர் 25, கூலி உயர்வுப் போராட்டம் (அரைப்படி நெல்), மாவட்டம் நாகப்பட்டினம்.',
    pyqFrequency: '2022 Group 1, 2024 Group 2',
    tags: ['Unit 8', 'Social Justice', 'Peasant Movements', 'TN History'],
  },

  // ==========================================
  // GEOGRAPHY & ENVIRONMENT (புவியியல் & சூழலியல்)
  // ==========================================
  {
    id: 'box-geo-1',
    std: 10,
    subject: 'Geography',
    subjectTa: 'புவியியல்',
    termOrVol: 'Volume 1',
    chapterTitleEn: 'India - Location, Relief and Drainage',
    chapterTitleTa: 'இந்தியா - அமைவிடம் மற்றும் நிலத்தோற்றம்',
    titleEn: 'Indian Standard Time (IST) 82°30\' E Longitude',
    titleTa: 'இந்திய திட்ட நேரம் (IST) 82°30\' கிழக்கு தீர்க்கரேகை',
    contentEn: 'The local time of the central meridian of India 82°30\' E longitude passing through Mirzapur (near Prayagraj, UP) is taken as the standard time for the whole country. IST is 5 hours and 30 minutes ahead of GMT.',
    contentTa: 'இந்தியாவின் நடு தீர்க்கரேகையான 82°30\' கிழக்கு தீர்க்கரேகை உத்தரப் பிரதேசத்தின் மிர்சாபூர் (அலகாபாத் அருகே) வழியே செல்கிறது. இது கிரீன்விச் சராசரி நேரத்தை விட 5 மணி 30 நிமிடங்கள் முன்னதாக உள்ளது.',
    examinerTrapEn: 'TNPSC Trap: The difference in local time between Arunachal Pradesh (east) and Gujarat (west) is approximately 2 hours (1 hour 57 minutes 12 seconds).',
    examinerTrapTa: 'தேர்வாணையர் பொறி: அருணாச்சலப் பிரதேசம் மற்றும் குஜராத் இடையேயான சூரிய உதய நேர வேறுபாடு சுமார் 2 மணி நேரம் (29 தீர்க்கரேகை வேறுபாடு).',
    pyqFrequency: '2021 Group 1, 2024 Group 4',
    tags: ['Geography', 'Location', 'Standard Time', 'Unit 3'],
  },
  {
    id: 'box-geo-2',
    std: 10,
    subject: 'Geography',
    subjectTa: 'புவியியல்',
    termOrVol: 'Volume 2',
    chapterTitleEn: 'Physical Geography of Tamil Nadu',
    chapterTitleTa: 'தமிழ்நாடு - இயற்கை அமைவுகள்',
    titleEn: 'Pamban Rail Bridge & Gulf of Mannar Biosphere',
    titleTa: 'பாம்பன் பாலம் & மன்னார் வளைகுடா உயிர்க்கோளக் காப்பகம்',
    contentEn: 'The Gulf of Mannar Marine National Park was the first marine biosphere reserve in South and Southeast Asia, established in 1989, running from Rameswaram to Tuticorin over 105 km with 21 islands.',
    contentTa: 'மன்னார் வளைகுடா கடல்சார் தேசியப் பூங்கா 1989-ல் நிறுவப்பட்ட தெற்காசியாவின் முதல் கடல்சார் உயிர்க்கோளக் காப்பகமாகும். இது ராமேஸ்வரம் முதல் தூத்துக்குடி வரை 21 தீவுகளுடன் 105 கி.மீ நீளத்திற்குப் பரவியுள்ளது.',
    examinerTrapEn: 'TNPSC Trap: First Marine Biosphere Reserve in India = Gulf of Mannar (1989). First Biosphere Reserve in India overall = Nilgiri (1986).',
    examinerTrapTa: 'தேர்வாணையர் பொறி: இந்தியாவின் முதல் உயிர்க்கோள காப்பகம் நீலகிரி (1986); இந்தியாவின் முதல் கடல்சார் (Marine) உயிர்க்கோள காப்பகம் மன்னார் வளைகுடா (1989).',
    pyqFrequency: '2022 Group 2, 2023 Group 3B',
    tags: ['Geography', 'Unit 3', 'Biosphere', 'Tamil Nadu'],
  },

  // ==========================================
  // ECONOMICS (பொருளாதாரம்)
  // ==========================================
  {
    id: 'box-eco-1',
    std: 11,
    subject: 'Economics',
    subjectTa: 'பொருளாதாரம்',
    termOrVol: 'Full Book',
    chapterTitleEn: 'Tamil Nadu Economy',
    chapterTitleTa: 'தமிழ்நாட்டுப் பொருளாதாரம்',
    titleEn: 'Tamil Nadu Economic Nicknames of Industrial Hubs',
    titleTa: 'தமிழ்நாட்டின் தொழிலகப் புனைப்பெயர்கள்',
    contentEn: 'Tiruppur: "Knitwear Capital / Dollar City"; Karur: "Textile Capital of TN"; Namakkal: "Poultry Town / Transport City"; Sivakasi: "Kutti Japan / Fireworks Capital" (named by Jawaharlal Nehru); Vaniyambadi: "Leather Hub".',
    contentTa: 'திருப்பூர்: பின்னலாடை நகரம் / டாலர் சிட்டி; கரூர்: தமிழ்நாட்டின் நெசவுத் தலைநகரம்; நாமக்கல்: முட்டை நகரம் / போக்குவரத்து நகரம்; சிவகாசி: குட்டி ஜப்பான் (நேரு சூட்டிய பெயர்) / பட்டாசு நகரம்; வாணியம்பாடி: தோல் பதனிடும் நகரம்.',
    examinerTrapEn: 'TNPSC Trap: "Kutti Japan" for Sivakasi was coined by Jawaharlal Nehru due to its industrious workforce, NOT Indira Gandhi.',
    examinerTrapTa: 'தேர்வாணையர் பொறி: சிவகாசியை "குட்டி ஜப்பான்" என்று அழைத்தவர் ஜவஹர்லால் நேரு ஆவார்.',
    pyqFrequency: '2024 Group 4, 2022 Group 2, 2019 Group 4',
    tags: ['Unit 9', 'Economics', 'Industries', 'Tamil Nadu Economy'],
  },
  {
    id: 'box-eco-2',
    std: 11,
    subject: 'Economics',
    subjectTa: 'பொருளாதாரம்',
    termOrVol: 'Full Book',
    chapterTitleEn: 'Indian Economy Before and After Independence',
    chapterTitleTa: 'இந்தியப் பொருளாதாரம்',
    titleEn: 'Amartya Sen HDI Dimensions (1990)',
    titleTa: 'மனித வள மேம்பாட்டுக் குறியீடு (HDI 1990)',
    contentEn: 'The Human Development Index (HDI) was developed in 1990 by Pakistani economist Mahbub ul Haq and Indian Nobel Laureate Amartya Sen. It measures Life Expectancy, Education (Mean & Expected years of schooling), and Gross National Income (GNI per capita).',
    contentTa: 'மனித வள மேம்பாட்டுக் குறியீடு (HDI) 1990 ஆம் ஆண்டு பாகிஸ்தான் பொருளாதார நிபுணர் மஹபூப்-உல்-ஹக் மற்றும் நோபல் பரிசு பெற்ற இந்தியப் பொருளாதார நிபுணர் அமர்த்தியா சென் ஆகியோரால் உருவாக்கப்பட்டது. இது வாழ்நாள் எதிர்பார்ப்பு, கல்வி, தனிநபர் வருமானம் ஆகியவற்றைக் கணக்கிடுகிறது.',
    examinerTrapEn: 'TNPSC Trap: Three pillars are Health (Life expectancy at birth), Education (years of schooling), Standard of living (GNI per capita PPP). Tests which is NOT included.',
    examinerTrapTa: 'தேர்வாணையர் பொறி: HDI-யின் மூன்று கூறுகள்: ஆயுட்காலம், கல்வி, தனிநபர் வருமானம். இதில் சேராதது எது என கேட்கப்படுகிறது.',
    pyqFrequency: '2021 Group 1, 2022 Group 2',
    tags: ['Economics', 'Unit 9', 'HDI', 'Development Indicators'],
  },

  // ==========================================
  // GENERAL SCIENCE (பொது அறிவியல்)
  // ==========================================
  {
    id: 'box-sci-1',
    std: 9,
    subject: 'Science',
    subjectTa: 'அறிவியல்',
    termOrVol: 'Full Book',
    chapterTitleEn: 'Acids, Bases and Salts',
    chapterTitleTa: 'அமிலங்கள், காரங்கள் மற்றும் உப்புகள்',
    titleEn: 'King of Chemicals (Sulphuric Acid H2SO4)',
    titleTa: 'வேதிப்பொருட்களின் அரசன் (கந்தக அமிலம்)',
    contentEn: 'Sulphuric acid (H2SO4) is called the "King of Chemicals" because it is used in the preparation of numerous other compounds. The industrial strength of a country can be judged by the quantity of sulphuric acid it consumes.',
    contentTa: 'கந்தக அமிலம் (H2SO4) "வேதிப்பொருட்களின் அரசன்" என்று அழைக்கப்படுகிறது. ஏனெனில் இது பல சேர்மங்களைத் தயாரிப்பதில் பயன்படுகிறது. ஒரு நாட்டின் தொழில் வளர்ச்சியை அது பயன்படுத்தும் கந்தக அமிலத்தின் அளவைக் கொண்டு மதிப்பிடலாம்.',
    examinerTrapEn: 'TNPSC Trap: King of Chemicals = Sulphuric Acid (H2SO4). Aqua Regia (இராஜதிராவகம்) = 3:1 mixture of HCl and HNO3 used to dissolve Gold and Platinum.',
    examinerTrapTa: 'தேர்வாணையர் பொறி: வேதிப்பொருட்களின் அரசன் கந்தக அமிலம்; தங்கத்தைக் கரைக்கும் இராஜதிராவகம் என்பது 3 பங்கு HCl மற்றும் 1 பங்கு HNO3 கலவை.',
    pyqFrequency: '2024 Group 4, 2022 Group 4',
    tags: ['General Science', 'Chemistry', 'Unit 1'],
  },
  {
    id: 'box-sci-2',
    std: 10,
    subject: 'Science',
    subjectTa: 'அறிவியல்',
    termOrVol: 'Full Book',
    chapterTitleEn: 'Genetics',
    chapterTitleTa: 'மரபியல்',
    titleEn: 'First DNA Fingerprinting in India (Dr. Lalji Singh)',
    titleTa: 'இந்திய மரபணு கைரேகை தொழில்நுட்பத்தின் தந்தை',
    contentEn: 'Dr. Lalji Singh was an Indian scientist who is hailed as the "Father of DNA Fingerprint Analysis in India". He developed indigenous probe Bkm-derived DNA probes at CCMB Hyderabad.',
    contentTa: 'டாக்டர் லால்ஜி சிங் இந்தியாவில் டி.என்.ஏ கைரேகை தொழில்நுட்பத்தை உருவாக்கிய முன்னோடி ஆவார். இவர் "இந்திய டி.என்.ஏ கைரேகை தொழில்நுட்பத்தின் தந்தை" என்று அழைக்கப்படுகிறார் (CCMB ஹைதராபாத்).',
    examinerTrapEn: 'TNPSC Trap: World DNA fingerprinting discoverer = Sir Alec Jeffreys (1984). Indian DNA fingerprinting pioneer = Dr. Lalji Singh.',
    examinerTrapTa: 'தேர்வாணையர் பொறி: உலகளவில் டி.என்.ஏ கைரேகை தொழில்நுட்பத்தைக் கண்டறிந்தவர் அலெக் ஜெப்ரி; இந்தியாவில் டாக்டர் லால்ஜி சிங்.',
    pyqFrequency: '2021 Group 1, 2023 Group 2A',
    tags: ['General Science', 'Biology', 'Genetics', 'Unit 1'],
  },
];
