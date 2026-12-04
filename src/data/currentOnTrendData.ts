/**
 * ASPIRE1 — CURRENT ON TREND ENGINE (8 SUBJECT SECTIONS)
 * Covers: Polity, GS, GT, Current Affairs, Important News, Aptitude, Maths, Chemistry
 * Tagged by: PYQ_BASED, EXPECTED, REPEATED, DATE_YEAR_CA with date & year filters.
 */

export type TrendSectionId =
  | 'POLITY'
  | 'GS'
  | 'GT'
  | 'CURRENT_AFFAIRS'
  | 'IMP_NEWS'
  | 'APTITUDE'
  | 'MATHS'
  | 'CHEMISTRY';

export type TrendTagType = 'PYQ_BASED' | 'EXPECTED' | 'REPEATED' | 'DATE_YEAR_CA';

export interface TrendSectionMeta {
  id: TrendSectionId;
  icon: string;
  labelEn: string;
  labelTa: string;
  accentColor: string;
  descEn: string;
  descTa: string;
}

export interface TrendItem {
  id: string;
  section: TrendSectionId;
  tag: TrendTagType;
  year: '2027 Forecast' | '2026' | '2025' | '2024 & Earlier';
  dateLabel: string;
  repeatCount?: number;
  titleEn: string;
  titleTa: string;
  summaryEn: string;
  summaryTa: string;
  questionEn: string;
  questionTa: string;
  answerEn: string;
  answerTa: string;
  practiceSubject: string;
}

export const TREND_SECTIONS: TrendSectionMeta[] = [
  {
    id: 'POLITY',
    icon: '⚖️',
    labelEn: 'Polity',
    labelTa: 'அரசியலமைப்பு',
    accentColor: '#E09F3E',
    descEn: 'Constitutional Articles, Amendments, Writs & Federal Updates',
    descTa: 'அரசியலமைப்பு சரத்துகள், திருத்தங்கள் & நீதிப்பேராணைகள்',
  },
  {
    id: 'GS',
    icon: '🌍',
    labelEn: 'General Studies (GS)',
    labelTa: 'பொது அறிவு (GS)',
    accentColor: '#2EC4B6',
    descEn: 'History, Geography, Economy & Indian National Movement',
    descTa: 'வரலாறு, புவியியல், பொருளாதாரம் & இந்திய தேசிய இயக்கம்',
  },
  {
    id: 'GT',
    icon: '📜',
    labelEn: 'General Tamil (GT)',
    labelTa: 'பொதுத்தமிழ் (GT)',
    accentColor: '#C77DFF',
    descEn: 'Ilakkanam, Thirukkural, Sangam Literature & Tamil Scholars',
    descTa: 'இலக்கணம், திருக்குறள், சங்க இலக்கியம் & தமிழ் அறிஞர்கள்',
  },
  {
    id: 'CURRENT_AFFAIRS',
    icon: '🗞️',
    labelEn: 'Current Affairs',
    labelTa: 'நடப்பு நிகழ்வுகள்',
    accentColor: '#34C77B',
    descEn: 'Date & Year-indexed TN Governance, National Policies & Indices',
    descTa: 'தேதி & ஆண்டு வாரியான தமிழ்நாடு & தேசிய நடப்பு நிகழ்வுகள்',
  },
  {
    id: 'IMP_NEWS',
    icon: '📢',
    labelEn: 'Important News & G.O.s',
    labelTa: 'முக்கிய செய்திகள் & அரசாணைகள்',
    accentColor: '#E05A47',
    descEn: 'TN Budget Highlights, ISRO Missions, Awards & Summits by Date',
    descTa: 'தமிழ்நாடு பட்ஜெட், இஸ்ரோ திட்டங்கள், விருதுகள் & மாநாடுகள்',
  },
  {
    id: 'APTITUDE',
    icon: '🧠',
    labelEn: 'Aptitude',
    labelTa: 'திறனறிவு',
    accentColor: '#5BA4F5',
    descEn: 'Percentage, Ratio, Time & Work, SI/CI & Logical Reasoning',
    descTa: 'விழுக்காடு, விகிதம், காலமும் வேலையும் & தர்க்க அறிவு',
  },
  {
    id: 'MATHS',
    icon: '📐',
    labelEn: 'Maths',
    labelTa: 'கணிதம்',
    accentColor: '#F4B956',
    descEn: 'HCF & LCM, Mensuration (2D/3D), AP/GP & Number Series',
    descTa: 'மீ.பொ.வ & மீ.சி.ம, அளவியல், கூட்டு/பெருக்குத் தொடர்',
  },
  {
    id: 'CHEMISTRY',
    icon: '🧪',
    labelEn: 'Chemistry',
    labelTa: 'வேதியியல்',
    accentColor: '#2EC4B6',
    descEn: 'Acids, Bases & Salts, Periodic Trends, Polymers & Fertilizers',
    descTa: 'அமிலம், காரம், உப்பு, தனிம வரிசை அட்டவணை & உரங்கள்',
  },
];

export const CURRENT_ON_TREND_ITEMS: TrendItem[] = [
  // 1. POLITY
  {
    id: 'pol-1',
    section: 'POLITY',
    tag: 'REPEATED',
    year: '2024 & Earlier',
    dateLabel: '2019, 2021, 2022, 2024 (4x)',
    repeatCount: 4,
    titleEn: 'Article 32 vs Article 226 Writ Jurisdiction',
    titleTa: 'சரத்து 32 vs சரத்து 226 நீதிப்பேராணை அதிகாரம்',
    summaryEn: 'High Court (Art 226) has wider writ subject scope (FR + Legal Rights), while Supreme Court (Art 32) is restricted to Fundamental Rights.',
    summaryTa: 'உயர்நீதிமன்றம் (Art 226) அடிப்படை உரிமை & சாதாரண சட்ட உரிமைகள் இரண்டிற்கும் பேராணை வழங்கலாம்.',
    questionEn: 'Which court has wider writ jurisdiction regarding subject matter: Supreme Court or High Court?',
    questionTa: 'நீதிப்பேராணை வழங்குவதில் பொருள் வரம்பில் அதிக அதிகாரம் கொண்ட நீதிமன்றம் எது?',
    answerEn: 'High Court under Article 226 (covers both Fundamental Rights & Legal Rights).',
    answerTa: 'உயர்நீதிமன்றம் (சரத்து 226 — அடிப்படை & சட்ட உரிமைகள் இரண்டிற்கும்).',
    practiceSubject: 'Indian Polity',
  },
  {
    id: 'pol-2',
    section: 'POLITY',
    tag: 'EXPECTED',
    year: '2027 Forecast',
    dateLabel: 'Jan 2027 Group 4 Target',
    titleEn: '106th Constitutional Amendment (Nari Shakti Vandan Adhiniyam)',
    titleTa: '106-வது அரசியலமைப்புத் திருத்தம் (மகளிர் இடஒதுக்கீடு)',
    summaryEn: '33% reservation for women in Lok Sabha and State Legislative Assemblies (Articles 330A, 332A).',
    summaryTa: 'மக்களவை & மாநில சட்டப்பேரவைகளில் மகளிருக்கு 33% இடஒதுக்கீடு (சரத்துகள் 330A, 332A).',
    questionEn: 'Which Constitutional Amendment Act introduced 33% reservation for women in Lok Sabha and State Assemblies?',
    questionTa: 'மக்களவை மற்றும் மாநில சட்டப்பேரவைகளில் மகளிருக்கு 33% இடஒதுக்கீடு வழங்கும் திருத்தச் சட்டம் எது?',
    answerEn: '106th Constitutional Amendment Act, 2023.',
    answerTa: '106-வது அரசியலமைப்புத் திருத்தச் சட்டம், 2023.',
    practiceSubject: 'Indian Polity',
  },
  {
    id: 'pol-3',
    section: 'POLITY',
    tag: 'PYQ_BASED',
    year: '2025',
    dateLabel: 'Group 2 Prelims 2025',
    titleEn: '73rd & 74th Amendments — 11th & 12th Schedules',
    titleTa: '73 & 74-வது திருத்தங்கள் — 11 & 12-வது அட்டவணைகள்',
    summaryEn: '29 subjects under 11th Schedule (Panchayats, Art 243G) and 18 subjects under 12th Schedule (Municipalities, Art 243W).',
    summaryTa: '11-வது அட்டவணை: 29 துறைகள் (பஞ்சாயத்து); 12-வது அட்டவணை: 18 துறைகள் (நகராட்சி).',
    questionEn: 'How many functional items are listed in the 11th Schedule of the Indian Constitution?',
    questionTa: 'இந்திய அரசியலமைப்பின் 11-வது அட்டவணையில் உள்ள துறைகளின் எண்ணிக்கை என்ன?',
    answerEn: '29 functional items (Panchayati Raj Institutions).',
    answerTa: '29 துறைகள் (பஞ்சாயத்து ராஜ் அமைப்புகள்).',
    practiceSubject: 'Indian Polity',
  },

  // 2. GENERAL STUDIES (GS)
  {
    id: 'gs-1',
    section: 'GS',
    tag: 'REPEATED',
    year: '2024 & Earlier',
    dateLabel: '2018, 2022, 2024 (3x)',
    repeatCount: 3,
    titleEn: 'Indus Valley Civilisation — Lothal, Keezhadi & Kalibangan',
    titleTa: 'சிந்து வெளி நாகரிகம் — லோத்தல், கீழடி & காலிபங்கன்',
    summaryEn: 'Lothal (dockyard in Gujarat), Kalibangan (ploughed field in Rajasthan), Keezhadi (Vaigai river Sangam urbanism).',
    summaryTa: 'லோத்தல் (கப்பல் கட்டும் தளம்), காலிபங்கன் (உழுத நிலம்), கீழடி (வைகை ஆற்றங்கரை நகர நாகரிகம்).',
    questionEn: 'Which Indus Valley site is famous for its tidal dockyard?',
    questionTa: 'கப்பல் கட்டும் தளத்திற்குப் பெயர் பெற்ற சிந்து வெளி நகரம் எது?',
    answerEn: 'Lothal (situated on the Bhogava river, Gujarat).',
    answerTa: 'லோத்தல் (குஜராத், போகவ நதிக்கரை).',
    practiceSubject: 'History & Culture',
  },
  {
    id: 'gs-2',
    section: 'GS',
    tag: 'PYQ_BASED',
    year: '2025',
    dateLabel: 'Group 4 PYQ 2025',
    titleEn: 'Tamil Nadu River Basins & Mettur / Bhavani Sagar Dams',
    titleTa: 'தமிழ்நாடு ஆற்றுப் படுகைகள் & மேட்டூர் / பவானிசாகர் அணைகள்',
    summaryEn: 'Cauvery enters TN at Hogenakkal; Mettur Dam (Stanley Reservoir) built in 1934; Bhavani Sagar is an earthen dam.',
    summaryTa: 'காவிரி ஒகேனக்கல் வழியாக தமிழ்நாட்டில் நுழைகிறது; மேட்டூர் அணை (ஸ்டான்லி நீர்த்தேக்கம்) 1934-ல் கட்டப்பட்டது.',
    questionEn: 'What is the other official name of the Mettur Dam in Salem district?',
    questionTa: 'சேலம் மாவட்டத்தில் உள்ள மேட்டூர் அணையின் மற்றொரு பெயர் என்ன?',
    answerEn: 'Stanley Reservoir (opened in 1934).',
    answerTa: 'ஸ்டான்லி நீர்த்தேக்கம் (1934).',
    practiceSubject: 'Geography',
  },
  {
    id: 'gs-3',
    section: 'GS',
    tag: 'EXPECTED',
    year: '2027 Forecast',
    dateLabel: 'Jan 2027 Forecast',
    titleEn: '16th Finance Commission & GST Compensation Trends',
    titleTa: '16-வது நிதி ஆணையம் & ஜிஎஸ்டி வரிப் பகிர்வு',
    summaryEn: '16th Finance Commission chaired by Dr. Arvind Panagariya (constituted Dec 2023) covers award period 2026–2031.',
    summaryTa: 'டாக்டர் அரவிந்த் பனகாரியா தலைமையிலான 16-வது நிதி ஆணையம் (2026–2031 காலகட்டம்).',
    questionEn: 'Who is the Chairman of the 16th Finance Commission of India?',
    questionTa: 'இந்தியாவின் 16-வது நிதி ஆணையத்தின் தலைவர் யார்?',
    answerEn: 'Dr. Arvind Panagariya.',
    answerTa: 'டாக்டர் அரவிந்த் பனகாரியா.',
    practiceSubject: 'Indian Economy',
  },

  // 3. GENERAL TAMIL (GT)
  {
    id: 'gt-1',
    section: 'GT',
    tag: 'REPEATED',
    year: '2024 & Earlier',
    dateLabel: '2019, 2022, 2024 (5x)',
    repeatCount: 5,
    titleEn: 'திருக்குறள் — அகர முதல & இடுக்கண் அழியாமை (Unit 8 + GT)',
    titleTa: 'திருக்குறள் — அதிகாரம் 1, 63 & அணி இலக்கணம்',
    summaryEn: 'எடுத்துக்காட்டு உவமையணி, பிறிது மொழிதலணி & வள்ளுவரின் அறநெறி குறள்கள் — 100% கட்டாய வினாக்கள்.',
    summaryTa: 'திருக்குறள் அணி இலக்கணம் மற்றும் பொருட்பால் குறள்கள் குரூப் 4 & குரூப் 2-ல் தொடர்ந்து 5 முறை கேட்கப்பட்டுள்ளன.',
    questionEn: '"உடுக்கை இழந்தவன் கைபோல ஆங்கே" — இக்குறளில் பயின்று வரும் அணி எது?',
    questionTa: '"உடுக்கை இழந்தவன் கைபோல ஆங்கே இடுக்கண் களைவதாம் நட்பு" — இதில் பயின்று வரும் அணி எது?',
    answerEn: 'உவமையணி ("போல" என்ற உவம உருபு வெளிப்படையாக வந்துள்ளது).',
    answerTa: 'உவமையணி ("போல" என்ற உவம உருபு வெளிப்படையாக வந்துள்ளது).',
    practiceSubject: 'General Tamil',
  },
  {
    id: 'gt-2',
    section: 'GT',
    tag: 'PYQ_BASED',
    year: '2025',
    dateLabel: 'Group 4 Tamil 2025',
    titleEn: 'பகுபத உறுப்பிலக்கணம் & ஓரெழுத்து ஒருமொழி (42)',
    titleTa: 'பகுபத உறுப்பிலக்கணம் & ஓரெழுத்து ஒருமொழி (நன்னூல் 42)',
    summaryEn: 'நன்னூல் கூறும் ஓரெழுத்து ஒருமொழிகள் 42 (உயிர் 6, மகம்/மகர 6, தகர 5, நகர 5, பகர 5, மகர 6, யகர 1, வகர 4, குறில் 2).',
    summaryTa: 'பவணந்தி முனிவர் நன்னூலில் 42 ஓரெழுத்து ஒருமொழிகளைக் குறிப்பிட்டுள்ளார் (நெடில் 40, குறில் 2: நோ, து).',
    questionEn: 'நன்னூல் குறிப்பிடும் ஓரெழுத்து ஒருமொழிகளில் உள்ள குறில் எழுத்துகள் எவை?',
    questionTa: 'நன்னூல் குறிப்பிடும் 42 ஓரெழுத்து ஒருமொழிகளில் உள்ள இரு குறில் எழுத்துகள் எவை?',
    answerEn: 'நொ (துன்பப்படு), து (உண்) ஆகிய 2 குறில் எழுத்துகள்.',
    answerTa: 'நொ, து ஆகிய இரண்டு குறில் எழுத்துகள்.',
    practiceSubject: 'General Tamil',
  },
  {
    id: 'gt-3',
    section: 'GT',
    tag: 'EXPECTED',
    year: '2027 Forecast',
    dateLabel: 'Jan 2027 Expected',
    titleEn: 'சங்க இலக்கியம் — எட்டுத்தொகை & பத்துப்பாட்டு அடைமொழிகள்',
    titleTa: 'எட்டுத்தொகை & பத்துப்பாட்டு நூல்களின் அடைமொழிகள்',
    summaryEn: 'நற்றினை (நல்), குறுந்தொகை (நல்ல), ஐங்குறுநூறு (ஒத்த), பதிற்றுப்பத்து (இரும்புக்கடலை), பரிபாடல் (ஓங்கு).',
    summaryTa: 'புறநானூறு (தமிழர் வரலாற்றுக் களஞ்சியம்), அகநானூறு (நெடுந்தொகை), திருமுருகாற்றுப்படை (புலவராற்றுப்படை).',
    questionEn: '"நெடுந்தொகை" என அழைக்கப்படும் எட்டுத்தொகை நூல் எது?',
    questionTa: '"நெடுந்தொகை" என அழைக்கப்படும் சங்க இலக்கிய நூல் எது?',
    answerEn: 'அகநானூறு (400 பாடல்கள், 13–31 அடி எல்லை).',
    answerTa: 'அகநானூறு.',
    practiceSubject: 'General Tamil',
  },

  // 4. CURRENT AFFAIRS (DATE & YEAR)
  {
    id: 'ca-1',
    section: 'CURRENT_AFFAIRS',
    tag: 'DATE_YEAR_CA',
    year: '2026',
    dateLabel: '18 Nov 2026',
    titleEn: 'Tamil Nadu AI Mission & TNeGA Smart Governance Portal',
    titleTa: 'தமிழ்நாடு செயற்கை நுண்ணறிவு இயக்கம் & TNeGA இணையதளம்',
    summaryEn: 'Tamil Nadu rolled out regional Tamil NLP & e-Sevai citizen automation across all 38 districts in late 2026.',
    summaryTa: 'தமிழ்நாடு அரசு அனைத்து 38 மாவட்டங்களிலும் தமிழ் மொழிசார் மின்னாளுமை சேவைகளை விரிவுபடுத்தியது.',
    questionEn: 'Which state agency spearheads Tamil Nadu’s e-Sevai and AI governance rollout?',
    questionTa: 'தமிழ்நாட்டின் இ-சேவை மற்றும் மின்னாளுமை திட்டங்களைச் செயல்படுத்தும் முகமை எது?',
    answerEn: 'TNeGA (Tamil Nadu e-Governance Agency).',
    answerTa: 'TNeGA (தமிழ்நாடு மின்னாளுமை முகமை).',
    practiceSubject: 'Current Affairs',
  },
  {
    id: 'ca-2',
    section: 'CURRENT_AFFAIRS',
    tag: 'DATE_YEAR_CA',
    year: '2026',
    dateLabel: '15 Sep 2026',
    titleEn: 'Kalaignar Magalir Urimai Thittam Expansion (1.16 Cr Beneficiaries)',
    titleTa: 'கலைஞர் மகளிர் உரிமைத் திட்டம் விரிவாக்கம் (1.16 கோடி பயனாளிகள்)',
    summaryEn: 'Launched 15 Sep 2023 (Kancheepuram); expanded coverage & ₹12,000 Cr+ annual DBT allocation tracked in 2025–2026.',
    summaryTa: 'செப் 15, 2023-ல் காஞ்சிபுரத்தில் தொடங்கப்பட்டு, 2025–26-ல் 1.16 கோடி மகளிருக்கு ₹1,000 நேரடி வங்கிப் பரிமாற்றம்.',
    questionEn: 'In which district was Kalaignar Magalir Urimai Thittam officially launched on 15 September 2023?',
    questionTa: 'செப்டம்பர் 15, 2023 அன்று கலைஞர் மகளிர் உரிமைத் திட்டம் எந்த மாவட்டத்தில் தொடங்கப்பட்டது?',
    answerEn: 'Kancheepuram District (Birth anniversary of Perarignar Anna).',
    answerTa: 'காஞ்சிபுரம் மாவட்டம் (பேரறிஞர் அண்ணா பிறந்தநாள்).',
    practiceSubject: 'Current Affairs',
  },
  {
    id: 'ca-3',
    section: 'CURRENT_AFFAIRS',
    tag: 'DATE_YEAR_CA',
    year: '2025',
    dateLabel: 'Aug 2025',
    titleEn: 'Pudhumai Penn & Tamil Pudhalvan Schemes — ₹1,000 Monthly Aid',
    titleTa: 'புதுமைப் பெண் & தமிழ்ப் புதல்வன் திட்டங்கள் — மாதந்தோறும் ₹1,000',
    summaryEn: 'Government & govt-aided school students (Classes 6–12) pursuing higher education receive ₹1,000/month.',
    summaryTa: '6 முதல் 12-ம் வகுப்பு வரை அரசு/அரசு உதவி பெறும் பள்ளிகளில் படித்த மாணவ, மாணவிகளுக்கு உயர்கல்வியில் மாதம் ₹1,000.',
    questionEn: 'Which scheme extends ₹1,000 monthly higher-education assistance specifically to boys from government schools?',
    questionTa: 'அரசுப் பள்ளிகளில் படித்த மாணவர்களுக்கு உயர்கல்வியில் மாதம் ₹1,000 வழங்கும் திட்டம் எது?',
    answerEn: 'Tamil Pudhalvan Scheme (தமிழ்ப் புதல்வன் திட்டம்).',
    answerTa: 'தமிழ்ப் புதல்வன் திட்டம்.',
    practiceSubject: 'Current Affairs',
  },

  // 5. IMPORTANT NEWS & G.O.s
  {
    id: 'news-1',
    section: 'IMP_NEWS',
    tag: 'DATE_YEAR_CA',
    year: '2026',
    dateLabel: 'Oct 2026',
    titleEn: 'ISRO Gaganyaan Uncrewed Orbital Flight & Kulasekarapattinam Spaceport',
    titleTa: 'இஸ்ரோ ககன்யான் & குலசேகரப்பட்டினம் விண்வெளி தளம் (தூத்துக்குடி)',
    summaryEn: 'Kulasekarapattinam SSLV Launch Complex in Thoothukudi, Tamil Nadu is India’s second spaceport after Sriharikota.',
    summaryTa: 'தூத்துக்குடி மாவட்டம் குலசேகரப்பட்டினத்தில் இந்தியாவின் 2-வது ராக்கெட் ஏவுதளம் அமைக்கப்பட்டு வருகிறது.',
    questionEn: 'In which district of Tamil Nadu is ISRO’s second spaceport located?',
    questionTa: 'தமிழ்நாட்டின் எந்த மாவட்டத்தில் இஸ்ரோவின் இரண்டாவது விண்வெளி ஏவுதளம் அமைகிறது?',
    answerEn: 'Thoothukudi District (Kulasekarapattinam).',
    answerTa: 'தூத்துக்குடி மாவட்டம் (குலசேகரப்பட்டினம்).',
    practiceSubject: 'Current Affairs',
  },
  {
    id: 'news-2',
    section: 'IMP_NEWS',
    tag: 'EXPECTED',
    year: '2027 Forecast',
    dateLabel: '2026–2027 Budget',
    titleEn: 'Keezhadi Museum & Porunai Archaeological Park (Tirunelveli)',
    titleTa: 'கீழடி அருங்காட்சியகம் & பொருநை தொல்லியல் பூங்கா (திருநெல்வேலி)',
    summaryEn: 'Porunai (Thamirabarani) civilisation dated to ~3,200 years ago via AMS radiocarbon dating at Sivagalai.',
    summaryTa: 'சிவகளை அகழாய்வில் கிடைத்த நெல்மணிகள் 3,200 ஆண்டுகள் பழமையானவை என கார்பன்-14 ஆய்வில் உறுதி.',
    questionEn: 'Along which river basin is the Porunai Archaeological Museum being established?',
    questionTa: 'பொருநை தொல்லியல் அருங்காட்சியகம் எந்த ஆற்றங்கரை நாகரிகத்தை அடிப்படையாகக் கொண்டது?',
    answerEn: 'Thamirabarani (Porunai) River Basin, Tirunelveli.',
    answerTa: 'தாமிரபரணி (பொருநை) ஆற்றங்கரை, திருநெல்வேலி.',
    practiceSubject: 'History & Culture',
  },

  // 6. APTITUDE
  {
    id: 'apt-1',
    section: 'APTITUDE',
    tag: 'REPEATED',
    year: '2024 & Earlier',
    dateLabel: '2020, 2022, 2024 (6x)',
    repeatCount: 6,
    titleEn: 'Compound Interest vs Simple Interest 2-Year Difference Shortcut',
    titleTa: 'கூட்டு வட்டி மற்றும் தனி வட்டி 2 ஆண்டு வித்தியாசம்',
    summaryEn: 'For 2 years: CI − SI = P × (R / 100)². Repeated in almost every TNPSC Group 2 & Group 4 paper.',
    summaryTa: '2 ஆண்டுகளுக்கான வித்தியாசம்: CI − SI = P × (R / 100)². குரூப் 4 & குரூப் 2-ல் 6 முறை கேட்கப்பட்டது.',
    questionEn: 'Find the difference between CI and SI on ₹5,000 at 10% p.a. for 2 years.',
    questionTa: '₹5,000 அசலுக்கு 10% வட்டி வீதத்தில் 2 ஆண்டுகளில் கிடைக்கும் கூட்டு வட்டிக்கும் தனி வட்டிக்கும் உள்ள வித்தியாசம்?',
    answerEn: '₹50 (5000 × 10/100 × 10/100 = 50).',
    answerTa: '₹50 (5000 × (10/100)² = ₹50).',
    practiceSubject: 'Aptitude',
  },
  {
    id: 'apt-2',
    section: 'APTITUDE',
    tag: 'PYQ_BASED',
    year: '2025',
    dateLabel: 'Group 4 2025',
    titleEn: 'Time & Work — Efficiency Ratio & Alternate Days',
    titleTa: 'காலமும் வேலையும் — திறன் விகிதம் & மாற்று நாட்கள்',
    summaryEn: 'If A is twice as efficient as B, ratio of time taken is 1:2. Total work = LCM of individual days.',
    summaryTa: 'A, B-ஐ விட இரு மடங்கு திறன் மிக்கவர் எனில், கால விகிதம் 1:2 ஆகும்.',
    questionEn: 'A can finish a work in 12 days and B in 24 days. In how many days will both finish it together?',
    questionTa: 'A ஒரு வேலையை 12 நாட்களிலும் B 24 நாட்களிலும் முடிப்பார்கள் எனில், இருவரும் சேர்ந்து எத்தனை நாட்களில் முடிப்பார்கள்?',
    answerEn: '8 days ((12 × 24) / (12 + 24) = 288 / 36 = 8).',
    answerTa: '8 நாட்கள்.',
    practiceSubject: 'Aptitude',
  },

  // 7. MATHS
  {
    id: 'math-1',
    section: 'MATHS',
    tag: 'REPEATED',
    year: '2024 & Earlier',
    dateLabel: '2019, 2022, 2024 (5x)',
    repeatCount: 5,
    titleEn: 'HCF × LCM = Product of Two Numbers & Fraction HCF/LCM',
    titleTa: 'மீ.பொ.வ × மீ.சி.ம = இரு எண்களின் பெருக்கற்பலன்',
    summaryEn: 'HCF of fractions = HCF(numerators) / LCM(denominators); LCM of fractions = LCM(numerators) / HCF(denominators).',
    summaryTa: 'பின்னங்களின் மீ.பொ.வ = தொகுதிகளின் மீ.பொ.வ / பகுதிகளின் மீ.சி.ம.',
    questionEn: 'The HCF and LCM of two numbers are 12 and 72. If one number is 24, find the other.',
    questionTa: 'இரு எண்களின் மீ.பொ.வ 12 மற்றும் மீ.சி.ம 72. ஒரு எண் 24 எனில் மற்றொரு எண் என்ன?',
    answerEn: '36 ((12 × 72) / 24 = 36).',
    answerTa: '36.',
    practiceSubject: 'Aptitude',
  },
  {
    id: 'math-2',
    section: 'MATHS',
    tag: 'EXPECTED',
    year: '2027 Forecast',
    dateLabel: '10th Samacheer Mensuration',
    titleEn: 'Cylinder, Cone & Sphere Volume Ratios (Same Radius & Height)',
    titleTa: 'உருளை, கூம்பு & கோளம் — கன அளவு விகிதம்',
    summaryEn: 'For equal radius r and height h = 2r: Sphere : Cylinder : Cone = 2 : 3 : 1 (or Cone : Hemisphere : Cylinder = 1 : 2 : 3).',
    summaryTa: 'சம ஆரம் மற்றும் சம உயரம் கொண்ட கூம்பு : அரைக்கோளம் : உருளை கன அளவு விகிதம் = 1 : 2 : 3.',
    questionEn: 'What is the ratio of volumes of a cone, a hemisphere, and a cylinder of equal base radius and height?',
    questionTa: 'சம ஆரம் மற்றும் உயரம் கொண்ட கூம்பு, அரைக்கோளம், உருளை ஆகியவற்றின் கன அளவுகளின் விகிதம் என்ன?',
    answerEn: '1 : 2 : 3.',
    answerTa: '1 : 2 : 3.',
    practiceSubject: 'Aptitude',
  },

  // 8. CHEMISTRY
  {
    id: 'chem-1',
    section: 'CHEMISTRY',
    tag: 'REPEATED',
    year: '2024 & Earlier',
    dateLabel: '2018, 2021, 2023 (4x)',
    repeatCount: 4,
    titleEn: 'Common Acids, pH Scale & Everyday Salts (Baking Soda / Plaster of Paris)',
    titleTa: 'அன்றாட அமிலங்கள், pH அளவு & முக்கிய உப்புகள்',
    summaryEn: 'Vinegar (Acetic acid), Tamarind (Tartaric), Ant sting (Formic), Baking Soda (NaHCO₃), Plaster of Paris (CaSO₄·½H₂O).',
    summaryTa: 'வினிகர் (அசிட்டிக் அமிலம்), புளி (டார்டாரிக்), எறும்பு கடி (பார்மிக்), சமையல் சோடா (NaHCO₃).',
    questionEn: 'Which acid is present in ant stings and nettle leaves?',
    questionTa: 'எறும்பு கொடுக்கு மற்றும் நெட்டில் இலைகளில் உள்ள அமிலம் எது?',
    answerEn: 'Formic acid (Methanoic acid, HCOOH).',
    answerTa: 'பார்மிக் அமிலம் (மெத்தனாயிக் அமிலம்).',
    practiceSubject: 'General Science',
  },
  {
    id: 'chem-2',
    section: 'CHEMISTRY',
    tag: 'EXPECTED',
    year: '2027 Forecast',
    dateLabel: '10th Samacheer Science',
    titleEn: 'NPK Fertilizers, Alloys (Brass, Bronze) & Polymer Monomers',
    titleTa: 'NPK உரங்கள், உலோகக் கலவைகள் (பித்தளை, வெண்கலம்) & பலபடிகள்',
    summaryEn: 'Brass = Cu + Zn; Bronze = Cu + Sn; Stainless Steel = Fe + Cr + Ni + C; Natural Rubber monomer = Isoprene.',
    summaryTa: 'பித்தளை = தாமிரம் + துத்தநாகம்; வெண்கலம் = தாமிரம் + வெள்ளீயம்; இயற்கை ரப்பர் = ஐசோபிரீன்.',
    questionEn: 'What are the constituent metals of Bronze?',
    questionTa: 'வெண்கலம் (Bronze) எந்த உலோகங்களின் கலவையாகும்?',
    answerEn: 'Copper (Cu) and Tin (Sn).',
    answerTa: 'தாமிரம் (Cu) மற்றும் வெள்ளீயம் (Sn).',
    practiceSubject: 'General Science',
  },
];
