/**
 * ASPIRE1 — SAMACHEER KALVI (TNSCERT) SCHOOL TEXTBOOK TO TNPSC SYLLABUS MAPPING DATA
 * Classes 6 to 12 State Board Book Chapters mapped directly to TNPSC Syllabus Units.
 * Features extracted "Do You Know / தகவல் பேழை / உங்களுக்குத் தெரியுமா?" high-probability nuggets.
 */

export interface SamacheerChapter {
  id: string;
  std: 6 | 7 | 8 | 9 | 10 | 11 | 12;
  termOrVol: 'Term 1' | 'Term 2' | 'Term 3' | 'Volume 1' | 'Volume 2' | 'Full Book';
  subject: 'History' | 'Polity' | 'Geography' | 'Economics' | 'Science' | 'Ethics & Culture' | 'General Tamil';
  subjectTamil: string;
  chapterNumber: number;
  chapterTitleEnglish: string;
  chapterTitleTamil: string;
  tnpscUnit:
    | 'Unit 1: General Science'
    | 'Unit 3: Geography of India'
    | 'Unit 4: History & Culture of India'
    | 'Unit 5: Indian Polity'
    | 'Unit 6: Indian Economy'
    | 'Unit 7: Indian National Movement'
    | 'Unit 8: History, Culture & Heritage of TN'
    | 'Unit 9: Development Administration in TN'
    | 'General Tamil (பொதுத்தமிழ்)';
  priorityLevel: 'Must Read (5★)' | 'High Priority (4★)' | 'Important (3★)' | 'Supporting (2★)';
  pyqFrequencyYears: string[];
  doYouKnowPoints: {
    title: string;
    content: string;
  }[];
  keyRevisionPoints: string[];
}

export const SAMACHEER_CHAPTER_VAULT: SamacheerChapter[] = [
  // ==========================================
  // CLASS 6
  // ==========================================
  {
    id: 'sam-6-soc-t1-his1',
    std: 6,
    termOrVol: 'Term 1',
    subject: 'History',
    subjectTamil: 'வரலாறு',
    chapterNumber: 3,
    chapterTitleEnglish: 'Indus Civilisation',
    chapterTitleTamil: 'சிந்து வெளி நாகரிகம்',
    tnpscUnit: 'Unit 4: History & Culture of India',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 4', '2022 Group 2', '2021 Group 1', '2019 Group 4'],
    doYouKnowPoints: [
      {
        title: 'First Discoverer of Harappa (1826)',
        content: 'Charles Masson was the first British traveler to visit the ruined city of Harappa in 1826 and described brick mounds in his work.',
      },
      {
        title: 'Sir John Marshall (1924)',
        content: 'In 1924, Director-General of ASI Sir John Marshall announced the discovery of the Indus Valley Civilisation to the world, noting it was older than the Vedic civilisation.',
      },
      {
        title: 'The Great Bath of Mohenjodaro',
        content: 'Lined with baked bricks and coated with natural bitumen (நிலக்கீல்) to prevent water leakage. Earliest water tank constructed in antiquity.',
      },
    ],
    keyRevisionPoints: [
      'Archaeological Survey of India (ASI) was established in 1861 by Alexander Cunningham (first surveyor). Headquarters in New Delhi.',
      'Lothal was a prominent port city with a tidal dockyard situated on the Sabarmati river in Gujarat.',
      'Bronze dancing girl figurine discovered at Mohenjodaro using lost-wax casting technique.',
      'Indus people used standardised cubical chert weights in binary ratio (1, 2, 4, 8, 16, 32).',
    ],
  },
  {
    id: 'sam-6-soc-t3-his1',
    std: 6,
    termOrVol: 'Term 3',
    subject: 'History',
    subjectTamil: 'வரலாறு',
    chapterNumber: 1,
    chapterTitleEnglish: 'Society and Culture in Ancient Tamizhagam: The Sangam Age',
    chapterTitleTamil: 'பண்டைய தமிழகத்தில் சமூகமும் பண்பாடும்: சங்க காலம்',
    tnpscUnit: 'Unit 8: History, Culture & Heritage of TN',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2023 Group 2', '2022 Group 4', '2021 Group 1'],
    doYouKnowPoints: [
      {
        title: 'The Three Tamil Sangams (முச்சங்கம்)',
        content: 'Mudhal Sangam at Tenmadurai (submerged), Idai Sangam at Kapadapuram (submerged), and Kadai Sangam at modern Madurai under Pandyan patronage.',
      },
      {
        title: 'Muvendhar & Their Emblems',
        content: 'Cheras (Bow and Arrow / வில் அம்பு), Cholas (Tiger / புலி), Pandyas (Two Carp Fishes / இரட்டை மீன்).',
      },
      {
        title: 'Keezhadi Archaeological Excavations',
        content: 'Carbon-14 dating of charcoal samples from Keezhadi sent to Beta Analytic (Florida) dates the Sangam urban settlement to 6th century BCE (580 BCE).',
      },
    ],
    keyRevisionPoints: [
      'Seven Great Philanthropists (கடை ஏழு வள்ளல்கள்): Pegan, Pari, Nedumudi Kari, Aai, Athiyaman, Nalli, and Ori.',
      'Famous port towns: Muziris and Tondi (Cheras), Puhar / Kaveripoompattinam (Cholas), Korkai (Pandyas - famous for pearl fishery).',
      'Pattina Paalai by Kadiyalur Uruthirankannanar provides rich details of maritime trade at Puhar port.',
    ],
  },

  // ==========================================
  // CLASS 7
  // ==========================================
  {
    id: 'sam-7-soc-t1-his3',
    std: 7,
    termOrVol: 'Term 1',
    subject: 'History',
    subjectTamil: 'வரலாறு',
    chapterNumber: 3,
    chapterTitleEnglish: 'The Later Cholas and Pandyas',
    chapterTitleTamil: 'பிற்காலச் சோழர்களும் பாண்டியர்களும்',
    tnpscUnit: 'Unit 8: History, Culture & Heritage of TN',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 4', '2023 Group 2A', '2022 Group 2', '2020 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Uttiramerur Inscriptions (Parantaka I - 921 CE)',
        content: 'Found on Vaikunda Perumal temple walls in Kanchipuram district; details the Kudavolai (குடவோலை) secret ballot election system for Village Sabhas.',
      },
      {
        title: 'Brihadisvara Temple (Thanjavur Big Temple - 1010 CE)',
        content: 'Built by Rajaraja I; features an 80-tonne monolithic granite Vimana capstone without binding mortar. Celebrated 1000th anniversary in 2010.',
      },
      {
        title: 'Rajendra I — Gangaikonda Cholan',
        content: 'Marched to Ganges, defeated Mahipala of Pala dynasty, founded Gangaikonda Cholapuram, and dug the massive irrigation tank Cholagangam.',
      },
    ],
    keyRevisionPoints: [
      'Vijayalaya Chola revived Chola power in 850 CE by capturing Thanjavur from Mutharaiyars.',
      'Chola agrarian revenue: Kaniurimai (land ownership), Kadamai (land tax), and Vetti (unpaid civic labor).',
      'Merchant guilds: Manigramam (inland trade) and Ainnurruvar / Disai-Aayirattu-Ainnurruvar (overseas maritime trade).',
    ],
  },
  {
    id: 'sam-7-soc-t1-pol1',
    std: 7,
    termOrVol: 'Term 1',
    subject: 'Polity',
    subjectTamil: 'குடிமையியல்',
    chapterNumber: 1,
    chapterTitleEnglish: 'Equality',
    chapterTitleTamil: 'சமத்துவம்',
    tnpscUnit: 'Unit 5: Indian Polity',
    priorityLevel: 'High Priority (4★)',
    pyqFrequencyYears: ['2023 Group 4', '2022 Group 4', '2021 Group 2'],
    doYouKnowPoints: [
      {
        title: 'Article 14 to 18 — Right to Equality',
        content: 'Art 14 (Equality before law), Art 15 (Prohibition of discrimination), Art 16 (Equal opportunity in public employment), Art 17 (Abolition of untouchability), Art 18 (Abolition of titles).',
      },
      {
        title: 'Universal Adult Suffrage in India',
        content: 'Article 326 guarantees voting rights to all citizens aged 18 and above without discrimination. Lowered from 21 to 18 by the 61st Amendment (1988).',
      },
    ],
    keyRevisionPoints: [
      'Rule of Law (சட்டத்தின் ஆட்சி) concept was formulated by British jurist A.V. Dicey.',
      'Civil equality, political equality, and socio-economic equality are pillars of Indian democracy.',
    ],
  },

  // ==========================================
  // CLASS 8
  // ==========================================
  {
    id: 'sam-8-soc-ch4',
    std: 8,
    termOrVol: 'Full Book',
    subject: 'History',
    subjectTamil: 'வரலாறு',
    chapterNumber: 4,
    chapterTitleEnglish: 'People\'s Revolt (1857 & South Indian Rebellion)',
    chapterTitleTamil: 'மக்களின் புரட்சி (தென்னிந்தியப் புரட்சி & 1857)',
    tnpscUnit: 'Unit 7: Indian National Movement',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2022 Group 2', '2022 Group 4', '2019 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Palayakkarar System Origin',
        content: 'Instituted in 1529 by Viswanatha Nayakar (Ruler of Madurai) with the assistance of his minister Ariyanatha Mudaliar. Madurai kingdom divided into 72 Palayams.',
      },
      {
        title: 'Puli Thevar — First Anti-British Rebel (1755)',
        content: 'Puli Thevar of Nerkattumseval defeated British commander Alexander Heron in 1755, becoming the first indigenous ruler to resist the British in South India.',
      },
      {
        title: 'Vellore Mutiny (July 10, 1806)',
        content: 'First major military revolt against the East India Company. Triggered by Agnew turban regulation and shaving orders by Commander-in-Chief Sir John Cradock.',
      },
    ],
    keyRevisionPoints: [
      'Veerapandiya Kattabomman refused to pay tax kist to Collector Colin Jackson; hanged at Kayathar on October 16, 1799.',
      'Dheeran Chinnamalai fought British at Cauvery, Odanilai, and Arachalur; hanged at Sankagiri fort on July 31, 1805.',
      'Maruthu Brothers (Chinna Maruthu & Periya Maruthu) issued the Tiruchirappalli Proclamation of Independence in June 1801 on Srirangam temple walls.',
    ],
  },
  {
    id: 'sam-8-soc-pol3',
    std: 8,
    termOrVol: 'Full Book',
    subject: 'Polity',
    subjectTamil: 'குடிமையியல்',
    chapterNumber: 3,
    chapterTitleEnglish: 'The Judiciary',
    chapterTitleTamil: 'நீதித்துறை',
    tnpscUnit: 'Unit 5: Indian Polity',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 4', '2023 Group 2', '2021 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Madras High Court (1862)',
        content: 'Established under the High Courts Act of 1861 alongside Calcutta and Bombay. Sir T. Muthuswami Iyer was the first Indian judge of the Madras High Court (1877).',
      },
      {
        title: 'Lok Adalat (People\'s Court)',
        content: 'Statutory status granted under Legal Services Authorities Act, 1987. First Lok Adalat held in 1982 at Junagadh, Gujarat. No court fee and no appeal lies against its award.',
      },
    ],
    keyRevisionPoints: [
      'Single integrated judicial system borrowed from the Government of India Act, 1935.',
      'Supreme Court established on January 28, 1950 succeeding Federal Court of India (Articles 124 to 147).',
      'Public Interest Litigation (PIL) pioneered by Justice P.N. Bhagwati and Justice V.R. Krishna Iyer.',
    ],
  },

  // ==========================================
  // CLASS 9
  // ==========================================
  {
    id: 'sam-9-soc-ch3',
    std: 9,
    termOrVol: 'Full Book',
    subject: 'History',
    subjectTamil: 'வரலாறு',
    chapterNumber: 3,
    chapterTitleEnglish: 'Early Tamil Society and Culture',
    chapterTitleTamil: 'தொடக்ககாலத் தமிழ் சமூகமும் பண்பாடும்',
    tnpscUnit: 'Unit 8: History, Culture & Heritage of TN',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2024 Group 4', '2022 Group 2', '2021 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Tamil-Brahmi Inscriptions (தமிழி)',
        content: 'Earliest script found on rock beds of Jain monks at Mangulam, Arittapatti, Pugalur, and Kongarpuliyankulam dating back to 3rd century BCE.',
      },
      {
        title: 'Pattanam & Arikamedu Maritime Links',
        content: 'Arikamedu (near Puducherry) was an Indo-Roman trading station where Roman amphorae jars, rouletted ware, and Arretine pottery were discovered by Sir Mortimer Wheeler.',
      },
      {
        title: 'Porunai Civilization (Adichanallur)',
        content: 'Excavations along the Thamirabarani (Porunai) river yielded burial urns and iron implements dated to 1155 BCE, confirming 3,200-year-old metallurgical antiquity.',
      },
    ],
    keyRevisionPoints: [
      'Epigraphy: Mangulam inscription mentions Pandyan king Nedunchezhiyan.',
      'Sangam literature comprises Pathinenmelkanakku (Ettuthogai & Pathupattu) and Pathinenkeezhkanakku.',
      'Roman coins found in large hoards at Coimbatore (Pollachi), Karur, and Madurai indicate extensive bullion inflow.',
    ],
  },
  {
    id: 'sam-9-soc-pol2',
    std: 9,
    termOrVol: 'Full Book',
    subject: 'Polity',
    subjectTamil: 'குடிமையியல்',
    chapterNumber: 2,
    chapterTitleEnglish: 'Election, Political Parties and Pressure Groups',
    chapterTitleTamil: 'தேர்தல், அரசியல் கட்சிகள் மற்றும் அழுத்தக் குழுக்கள்',
    tnpscUnit: 'Unit 5: Indian Polity',
    priorityLevel: 'High Priority (4★)',
    pyqFrequencyYears: ['2024 Group 4', '2023 Group 2', '2022 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Election Commission of India (Article 324)',
        content: 'Formed on January 25, 1950 (celebrated annually as National Voters\' Day). Consists of Chief Election Commissioner and two Election Commissioners.',
      },
      {
        title: 'NOTA & VVPAT Introduction',
        content: 'India was the 14th country to introduce NOTA (None of the Above) in 2014. VVPAT (Voter Verifiable Paper Audit Trail) first used in Noksen constituency, Nagaland in 2013.',
      },
    ],
    keyRevisionPoints: [
      'Conditions for National Party: 6% valid votes in 4 states + 4 Lok Sabha seats, or 2% LS seats (11 seats) from 3 states, or recognized as State party in 4 states.',
      'State Election Commission (Article 243K & 243ZA) conducts local body elections for Panchayats and Municipalities.',
    ],
  },

  // ==========================================
  // CLASS 10 (THE CORE FOUNDATION)
  // ==========================================
  {
    id: 'sam-10-soc-v1-pol1',
    std: 10,
    termOrVol: 'Volume 1',
    subject: 'Polity',
    subjectTamil: 'குடிமையியல்',
    chapterNumber: 1,
    chapterTitleEnglish: 'Indian Constitution',
    chapterTitleTamil: 'இந்திய அரசியலமைப்பு',
    tnpscUnit: 'Unit 5: Indian Polity',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 4', '2023 Group 2', '2022 Group 1', '2020 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Calligraphy of the Constitution',
        content: 'The original Indian Constitution was handwritten by Prem Behari Narain Raizada in an elegant flowing italic style. It was published in Dehradun and photolithographed by the Survey of India.',
      },
      {
        title: 'Preamble 42nd Amendment (1976)',
        content: 'The Preamble was amended only once by the 42nd Constitutional Amendment Act, 1976, which added three new words: Socialist, Secular, and Integrity.',
      },
      {
        title: 'Article 32 — Heart and Soul',
        content: 'Dr. B.R. Ambedkar termed Article 32 (Right to Constitutional Remedies) as the "Heart and Soul of the Constitution". Allows SC to issue 5 types of writs.',
      },
    ],
    keyRevisionPoints: [
      'Constituent Assembly first met on December 9, 1946; Dr. Sachchidananda Sinha was elected temporary President, later succeeded by Dr. Rajendra Prasad.',
      'Constitution took 2 years, 11 months, and 18 days to complete and was adopted on November 26, 1949 (National Constitution Day).',
      'Right to Property (Article 31) was deleted from Fundamental Rights by the 44th Amendment Act, 1978 and placed as a Legal Right under Article 300A.',
      'Directive Principles of State Policy (Part IV, Arts 36-51) were borrowed from the Irish Constitution (which borrowed from the Spanish Constitution).',
    ],
  },
  {
    id: 'sam-10-soc-v1-pol2',
    std: 10,
    termOrVol: 'Volume 1',
    subject: 'Polity',
    subjectTamil: 'குடிமையியல்',
    chapterNumber: 2,
    chapterTitleEnglish: 'Central Government',
    chapterTitleTamil: 'மத்திய அரசு',
    tnpscUnit: 'Unit 5: Indian Polity',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2023 Group 2', '2022 Group 4', '2021 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Parliamentary Sessions (கூட்டத்தொடர்கள்)',
        content: '1. Budget Session (Feb–May), 2. Monsoon Session (July–Sept), 3. Winter Session (Nov–Dec). Maximum gap between two sessions cannot exceed 6 months (Article 85).',
      },
      {
        title: 'Attorney General of India (Article 76)',
        content: 'Highest law officer in India. Has the right of audience in all courts and the right to speak and participate in Parliament proceedings without the right to vote.',
      },
    ],
    keyRevisionPoints: [
      'President elected by an electoral college consisting of elected members of both houses of Parliament and legislative assemblies of states (Article 54).',
      'Money Bill (Article 110) can be introduced only in Lok Sabha with prior recommendation of the President. Rajya Sabha has only 14 days to recommend changes.',
      'Supreme Court has original (Art 131), appellate (Arts 132-134), and advisory (Art 143) jurisdiction.',
    ],
  },
  {
    id: 'sam-10-soc-v1-pol3',
    std: 10,
    termOrVol: 'Volume 1',
    subject: 'Polity',
    subjectTamil: 'குடிமையியல்',
    chapterNumber: 3,
    chapterTitleEnglish: 'State Government',
    chapterTitleTamil: 'மாநில அரசு',
    tnpscUnit: 'Unit 5: Indian Polity',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2023 Group 2A', '2022 Group 4'],
    doYouKnowPoints: [
      {
        title: 'Governor\'s Pardoning Power (Article 161)',
        content: 'Governor can grant pardons, reprieves, respites or remissions of punishment, but CANNOT pardon a death sentence (exclusive to President under Article 72).',
      },
      {
        title: 'Tamil Nadu Legislative Council Abolition (1986)',
        content: 'Tamil Nadu had a bicameral legislature until the Legislative Council was abolished by the Tamil Nadu Legislative Council (Abolition) Act, 1986 with effect from Nov 1, 1986.',
      },
    ],
    keyRevisionPoints: [
      'Governor appointed by President under Article 155 for 5-year tenure during pleasure of President.',
      'Chief Minister appointed by Governor under Article 164. Total ministers including CM cannot exceed 15% of assembly strength (91st Amendment, 2003).',
      'High Court writ jurisdiction under Article 226 is broader than Supreme Court under Article 32 because HC can issue writs for legal rights as well.',
    ],
  },
  {
    id: 'sam-10-soc-v1-ch5',
    std: 10,
    termOrVol: 'Volume 1',
    subject: 'History',
    subjectTamil: 'வரலாறு',
    chapterNumber: 5,
    chapterTitleEnglish: 'Social and Religious Reform Movements in the 19th Century',
    chapterTitleTamil: '19-ஆம் நூற்றாண்டில் சமூக, சமய சீர்திருத்த இயக்கங்கள்',
    tnpscUnit: 'Unit 7: Indian National Movement',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2023 Group 2', '2022 Group 4', '2021 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Brahmo Samaj & Sati Abolition (1829)',
        content: 'Raja Ram Mohan Roy championed the abolition of Sati. Governor-General William Bentinck passed the Sati Abolition Act in 1829 (Regulation XVII).',
      },
      {
        title: 'Prarthana Samaj & Jyotirao Phule (1873)',
        content: 'Jyotirao Phule established Satyashodhak Samaj (1873) in Maharashtra and authored Gulamgiri (Slavery) dedicating it to the American anti-slavery movement.',
      },
      {
        title: 'Ramalinga Adigal (Vallalar) & Samarasa Suddha Sanmarga Sangam',
        content: 'Formed in 1865 at Vadalur. Founded the Sathya Gnana Sabhai in 1872 with the eternal flame (அகண்ட தீபம்) and free kitchen (சத்திய தருமச்சாலை) that operates till today.',
      },
    ],
    keyRevisionPoints: [
      'Swami Dayananda Saraswati founded Arya Samaj (1875) with the slogan "Go Back to the Vedas" and authored Satyarth Prakash.',
      'Ramakrishna Mission founded by Swami Vivekananda in 1897 at Belur near Kolkata; speech at Chicago Parliament of Religions in 1893.',
      'Theosophical Society founded in New York (1875); headquarters shifted to Adyar, Chennai in 1886. Annie Besant joined in 1893.',
      'Pandithar Iyothee Thassar founded Dravida Mahajana Sabha in 1891 and launched weekly Oru Paisa Tamilan in 1907.',
    ],
  },
  {
    id: 'sam-10-soc-v2-ch9',
    std: 10,
    termOrVol: 'Volume 2',
    subject: 'History',
    subjectTamil: 'வரலாறு',
    chapterNumber: 9,
    chapterTitleEnglish: 'Freedom Struggle in Tamil Nadu',
    chapterTitleTamil: 'தமிழ்நாட்டில் விடுதலைப் போராட்டம்',
    tnpscUnit: 'Unit 8: History, Culture & Heritage of TN',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2024 Group 4', '2022 Group 2', '2019 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Madras Native Association (MNA - 1852)',
        content: 'Founded by Gazulu Lakshminarasu and Srinivasanar. Protested against the Torture Commission, leading to the enactment of the Torture Commission Act.',
      },
      {
        title: 'Madras Mahajana Sabha (MMS - May 16, 1884)',
        content: 'Founded by M. Veeraraghavachariar, G. Subramaniam, and P. Anandacharlu. First president was P. Rangaiah Naidu. Later merged demands with the Indian National Congress.',
      },
      {
        title: 'V.O. Chidambaranar & Swadeshi Steam Navigation Company (1906)',
        content: 'Registered with two ships: S.S. Gallia and S.S. Lawoe sailing between Tuticorin and Colombo, defying British India Steam Navigation Company monopoly.',
      },
    ],
    keyRevisionPoints: [
      'Tirupur Kumaran (OKSR Kumarasamy) died holding the national flag during the Civil Disobedience Movement on Jan 11, 1932 (கொடிகாத்த குமரன்).',
      'Vedaranyam Salt Satyagraha: Led by C. Rajagopalachari from Tiruchirappalli (April 13, 1930) to Vedaranyam (April 28, 1930).',
      'Ashe Murder at Maniyachi: Robert Ashe (Tirunelveli Collector) shot dead by Vanchinathan on June 17, 1911 under Bharatha Matha Association.',
      'Subramania Bharati worked as sub-editor in Swadesamitran and edited the weekly India.',
    ],
  },
  {
    id: 'sam-10-soc-v2-ch10',
    std: 10,
    termOrVol: 'Volume 2',
    subject: 'History',
    subjectTamil: 'வரலாறு',
    chapterNumber: 10,
    chapterTitleEnglish: 'Social Transformation in Tamil Nadu',
    chapterTitleTamil: 'தமிழ்நாட்டில் சமூக மாற்றங்கள்',
    tnpscUnit: 'Unit 8: History, Culture & Heritage of TN',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2023 Group 2', '2022 Group 2', '2022 Group 4'],
    doYouKnowPoints: [
      {
        title: 'Dravidian Linguistics & F.W. Ellis (1816)',
        content: 'F.W. Ellis (Madras Collector) formulated the theory that South Indian languages form a separate family. Dr. Robert Caldwell consolidated this in 1856 with "A Comparative Grammar of the Dravidian or South-Indian Family of Languages".',
      },
      {
        title: 'Justice Party (South Indian Liberal Federation - 1916)',
        content: 'Founded by Dr. C. Natesa Mudaliar, Sir P. Theagaraya Chetty, and Dr. T.M. Nair on November 20, 1916 in Victoria Public Hall, Chennai.',
      },
      {
        title: 'Periyar E.V.R. & Kudi Arasu (1925)',
        content: 'Launched Self-Respect Movement (சுயமரியாதை இயக்கம்) in 1925 after Vaikom Satyagraha (1924) and Cheranmadevi Gurukulam controversy. Published Kudi Arasu weekly.',
      },
    ],
    keyRevisionPoints: [
      'C.W. Damodaranar and U.V. Swaminatha Iyer (Thamizht Thaatha) spent decades rediscovering and printing classical Sangam palm-leaf manuscripts.',
      'Justice Party Ministry enacted: Mid-day Meal Scheme in Madras Corporation (1920), Staff Selection Board (1924 - precursor to TNPSC), Andhra University (1926), Annamalai University (1929), Hindu Religious Endowments Act (1926).',
      'Dr. Muthulakshmi Reddi spearheaded the abolition of Devadasi system (Madras Devadasi Act, 1947) and established Avvai Illam and Adyar Cancer Institute.',
    ],
  },
  {
    id: 'sam-10-geo-ch6',
    std: 10,
    termOrVol: 'Volume 2',
    subject: 'Geography',
    subjectTamil: 'புவியியல்',
    chapterNumber: 6,
    chapterTitleEnglish: 'Physical Geography of Tamil Nadu',
    chapterTitleTamil: 'தமிழ்நாடு - இயற்கை அமைப்புகள்',
    tnpscUnit: 'Unit 3: Geography of India',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 4', '2022 Group 2', '2021 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Highest Peaks in Tamil Nadu',
        content: 'Doddabetta (2,637 m) in Nilgiris is the highest peak in Tamil Nadu. Anamudi (2,695 m) in Kerala is the highest peak in the Western Ghats / South India.',
      },
      {
        title: 'Cauvery River Course in Tamil Nadu',
        content: 'Enters Tamil Nadu at Hogenakkal Falls in Dharmapuri district. Divides into Coleroon (Kollidam) and Cauvery at Upper Anicut (Mukkombu) forming Srirangam island.',
      },
      {
        title: 'Kallanai (Grand Anicut)',
        content: 'Constructed by Karikala Chola in 2nd century CE across river Cauvery; world\'s oldest functioning water diversion structure still in active agricultural use.',
      },
    ],
    keyRevisionPoints: [
      'Western Ghats passes in TN: Palghat gap, Shencottah gap, Aralvaimozhi gap, Achankoil gap.',
      'Eastern Ghats are discontinuous: Javadhu hills, Yelagiri hills, Kalrayan hills, Shevaroys, Kolli hills, and Pachaimalai.',
      'Tamil Nadu receives majority of its rainfall from Northeast Monsoon (October to December - ~48%).',
    ],
  },
  {
    id: 'sam-10-geo-ch7',
    std: 10,
    termOrVol: 'Volume 2',
    subject: 'Geography',
    subjectTamil: 'புவியியல்',
    chapterNumber: 7,
    chapterTitleEnglish: 'Human Geography of Tamil Nadu',
    chapterTitleTamil: 'தமிழ்நாடு - மானுடப் புவியியல்',
    tnpscUnit: 'Unit 9: Development Administration in TN',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 4', '2022 Group 2', '2021 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Industrial Clusters of Tamil Nadu',
        content: 'Chennai: "Detroit of Asia". Coimbatore: "Manchester of South India" & "Pump City". Tirupur: "Knitting City" (dollar earner). Sivakasi: "Little Japan" (fireworks & printing).',
      },
      {
        title: 'Urbanization Rate in Tamil Nadu',
        content: 'As per 2011 census, Tamil Nadu has 48.45% urban population, making it the most urbanized large state in India.',
      },
    ],
    keyRevisionPoints: [
      'Tamil Nadu has 3 major ports: Chennai, Ennore (Kamarajar), and Thoothukudi (V.O. Chidambaranar).',
      'Special Economic Zones (SEZs): TIDEL Park (Chennai), ELCOT IT Parks across Coimbatore, Madurai, Tiruchirappalli, Salem, Tirunelveli, and Hosur.',
      'Renewable Energy: Muppandal wind farm in Kanyakumari district has one of the largest operational onshore wind turbine capacities in the world.',
    ],
  },

  // ==========================================
  // CLASS 11 & 12 (ADVANCED STANDARDS)
  // ==========================================
  {
    id: 'sam-11-ethics-ch3',
    std: 11,
    termOrVol: 'Full Book',
    subject: 'Ethics & Culture',
    subjectTamil: 'அறவியலும் இந்தியப் பண்பாடும்',
    chapterNumber: 3,
    chapterTitleEnglish: 'Life Values of Tamil Literature',
    chapterTitleTamil: 'தமிழ் இலக்கியங்கள் உணர்த்தும் வாழ்வியல் நெறிகள்',
    tnpscUnit: 'Unit 8: History, Culture & Heritage of TN',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2023 Group 2A', '2022 Group 2', '2022 Group 4'],
    doYouKnowPoints: [
      {
        title: 'Virunthombal (விருந்தோம்பல்) in Sangam Literature',
        content: 'Porunaratruppadai records that hosts walked seven steps (காலின் ஏழடி பின்சென்று) alongside departing guests, symbolizing enduring hospitality.',
      },
      {
        title: 'Aram / Senkol (செங்கோன்மை)',
        content: 'Purananuru (Verse 35 by Vellaikudi Naganar) asserts that the king\'s spear does not bring victory, but his righteous sceptre (செங்கோல்) alone sustains the nation.',
      },
    ],
    keyRevisionPoints: [
      'Tolkappiyam classifies life into Akam (internal ethical emotion) and Puram (external civic duty, valour, statecraft).',
      'Pathinenkeezhkanakku texts primarily preach Aram (moral duty); Thirukkural, Naladiyar, Nanmanikkadikai.',
      'Silappathikaram outlines three universal truths: Arasanai Aram Kootruraikkum, Pathinikku Vaanor Thozhuvom, Oozhvinai Vanthu Oottum.',
    ],
  },
  {
    id: 'sam-11-pol-ch13',
    std: 11,
    termOrVol: 'Volume 2',
    subject: 'Polity',
    subjectTamil: 'அரசியல் அறிவியல்',
    chapterNumber: 13,
    chapterTitleEnglish: 'Social Justice',
    chapterTitleTamil: 'சமூக நீதி',
    tnpscUnit: 'Unit 8: History, Culture & Heritage of TN',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2023 Group 2', '2022 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Communal G.O. (1921 & 1922)',
        content: 'Issued by the Justice Party ministry led by the Raja of Panagal. Formally instituted proportional public employment quotas for Non-Brahmins, Brahmins, Muslims, Anglo-Indians, and Depressed Classes.',
      },
      {
        title: 'First Constitutional Amendment (1951)',
        content: 'Champakam Dorairajan case struck down communal G.O. Periyar led statewide agitations leading Prime Minister Jawaharlal Nehru to introduce Article 15(4) via the First Amendment.',
      },
      {
        title: 'Mandal Commission (1979)',
        content: 'Appointed under B.P. Mandal by Morarji Desai government under Article 340. Recommended 27% quota for OBCs; implemented by V.P. Singh government in 1990.',
      },
    ],
    keyRevisionPoints: [
      'John Rawls Theory of Justice: Formulated the "Veil of Ignorance" and Difference Principle ensuring maximum benefit to least advantaged.',
      'Sattanathan Commission (1969): First BC Commission appointed by Tamil Nadu Govt under M. Karunanidhi; recommended internal reservation.',
      'Ambasankar Commission (1982): Conducted extensive door-to-door survey on backward classes in Tamil Nadu.',
    ],
  },
  {
    id: 'sam-11-eco-ch11',
    std: 11,
    termOrVol: 'Full Book',
    subject: 'Economics',
    subjectTamil: 'பொருளியல்',
    chapterNumber: 11,
    chapterTitleEnglish: 'Tamil Nadu Economy',
    chapterTitleTamil: 'தமிழ்நாட்டுப் பொருளாதாரம்',
    tnpscUnit: 'Unit 9: Development Administration in TN',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2023 Group 2', '2022 Group 4'],
    doYouKnowPoints: [
      {
        title: 'NITI Aayog Health Index & SDG Ranking',
        content: 'Tamil Nadu consistently ranks among the top 3 states in NITI Aayog Health Index and Sustainable Development Goals (SDG) composite index.',
      },
      {
        title: 'Maternal Mortality Ratio (MMR) & IMR',
        content: 'Tamil Nadu achieved the UN SDG target of MMR below 70 well ahead of 2030 (TN MMR stands at ~54 per 1,00,000 live births vs National average ~97).',
      },
      {
        title: 'Gross Enrollment Ratio (GER) in Higher Education',
        content: 'Tamil Nadu GER stands at 51.4%, nearly double the national average of ~27.3%, rivaling developed European nations.',
      },
    ],
    keyRevisionPoints: [
      'Public Distribution System (PDS): Tamil Nadu operates a Universal PDS (அனைவருக்குமான பொது விநியோகத் திட்டம்) where rice is provided free of cost to all cardholders without APL/BPL categorization.',
      'State Gross Domestic Product (GSDP): Services sector contributes ~54%, Industrial sector ~33%, and Agriculture sector ~13%.',
    ],
  },
  {
    id: 'sam-12-pol-ch1',
    std: 12,
    termOrVol: 'Volume 1',
    subject: 'Polity',
    subjectTamil: 'அரசியல் அறிவியல்',
    chapterNumber: 1,
    chapterTitleEnglish: 'Constitution of India',
    chapterTitleTamil: 'இந்திய அரசியலமைப்பு',
    tnpscUnit: 'Unit 5: Indian Polity',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2023 Group 2', '2021 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Basic Structure Doctrine (1973)',
        content: 'Kesavananda Bharati v. State of Kerala (13-judge bench, 7-6 verdict): Supreme Court ruled Parliament can amend any part of the Constitution under Article 368, but CANNOT alter its "Basic Structure".',
      },
      {
        title: 'Constitutional Amendments Under Article 368',
        content: 'Types: 1. Simple majority, 2. Special majority (two-thirds present & voting + absolute majority), 3. Special majority + ratification by 50% of state legislatures (federal provisions).',
      },
    ],
    keyRevisionPoints: [
      'Federal features: Dual polity, written constitution, supremacy of constitution, rigid constitution, independent judiciary, bicameralism.',
      'Unitary / Quasi-Federal features: Strong Centre, single constitution, single citizenship, integrated judiciary, All India Services (IAS, IPS, IFS under Art 312), emergency provisions.',
    ],
  },
  {
    id: 'sam-12-pol-ch5',
    std: 12,
    termOrVol: 'Volume 1',
    subject: 'Polity',
    subjectTamil: 'அரசியல் அறிவியல்',
    chapterNumber: 5,
    chapterTitleEnglish: 'Federalism in India & Centre-State Relations',
    chapterTitleTamil: 'இந்தியாவில் கூட்டாட்சி & மத்திய-மாநில உறவுகள்',
    tnpscUnit: 'Unit 5: Indian Polity',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2023 Group 2', '2022 Group 1'],
    doYouKnowPoints: [
      {
        title: 'Rajamannar Committee (1969)',
        content: 'First committee on Centre-State relations appointed by a state government (Tamil Nadu Govt under M. Karunanidhi). Recommended deletion of Articles 356 & 357, inter-state council creation, and planning commission reconstitution.',
      },
      {
        title: 'Sarkaria Commission (1983) & Punchhi Commission (2007)',
        content: 'Sarkaria Commission recommended Article 356 be used only as a measure of last resort and Inter-State Council be established under Article 263 (formed in 1990).',
      },
    ],
    keyRevisionPoints: [
      'Seventh Schedule Lists: Union List (100 subjects), State List (61 subjects), Concurrent List (52 subjects). Residuary powers vest with Parliament (Article 248).',
      'Finance Commission (Article 280): Appointed every 5 years by President to recommend vertical and horizontal devolution of central taxes to states.',
      'S.R. Bommai v. Union of India (1994): Landmark judgment checking arbitrary imposition of President\'s Rule under Article 356.',
    ],
  },
  {
    id: 'sam-12-his-ch4',
    std: 12,
    termOrVol: 'Full Book',
    subject: 'History',
    subjectTamil: 'வரலாறு',
    chapterNumber: 4,
    chapterTitleEnglish: 'Advent of Gandhi and Mass Mobilisation',
    chapterTitleTamil: 'காந்தியடிகள் வருகையும் மக்கள் இயக்கமும்',
    tnpscUnit: 'Unit 7: Indian National Movement',
    priorityLevel: 'Must Read (5★)',
    pyqFrequencyYears: ['2024 Group 1', '2023 Group 2', '2022 Group 4'],
    doYouKnowPoints: [
      {
        title: 'Champaran Satyagraha (1917)',
        content: 'First civil disobedience movement led by Gandhi in Bihar against the oppressive Tinkathia system (compulsory 3/20th indigo cultivation). Invited by Raj Kumar Shukla.',
      },
      {
        title: 'Jallianwala Bagh Massacre (April 13, 1919 - Baisakhi Day)',
        content: 'General Reginald Dyer opened fire on peaceful gathering protesting Rowlatt Act and arrest of Dr. Saifuddin Kitchlew and Dr. Satyapal. Rabindranath Tagore renounced his Knighthood.',
      },
    ],
    keyRevisionPoints: [
      'Non-Cooperation Movement (1920-1922): Suspended by Gandhi after the Chauri Chaura incident on February 5, 1922 where 22 policemen were burnt alive.',
      'Swaraj Party founded on January 1, 1923 by C.R. Das and Motilal Nehru to contest elections and wreck the councils from within.',
      'Poona Pact (September 24, 1932): Signed between Dr. B.R. Ambedkar and M.C. Rajah with Madan Mohan Malaviya (on behalf of Gandhi) replacing separate electorates with reserved seats.',
    ],
  },
];
