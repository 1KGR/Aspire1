/**
 * ASPIRE1 — SAMACHEER KALVI 6TH TO 12TH BOOK-BACK QUESTIONS & EVALUATION VAULT
 * 
 * Verbatim repository of official Tamil Nadu State Council of Educational Research
 * and Training (TNSCERT) textbook end-of-chapter exercises (பாடநூல் மதிப்பீட்டு வினாக்கள்).
 * Primary question bank source accounting for 35–45 direct questions in TNPSC exams.
 */

export type BookBackStandard = '6' | '7' | '8' | '9' | '10' | '11' | '12';

export type BookBackSubject =
  | 'GENERAL_TAMIL'
  | 'SCIENCE'
  | 'HISTORY_INM'
  | 'POLITY_CIVICS'
  | 'GEOGRAPHY'
  | 'ECONOMICS';

export interface BookBackQuestion {
  id: string;
  standard: BookBackStandard;
  termOrVol: 'Term 1' | 'Term 2' | 'Term 3' | 'Volume 1' | 'Volume 2' | 'Full Year';
  subject: BookBackSubject;
  subjectTa: string;
  chapterNumber: number;
  chapterTitleEn: string;
  chapterTitleTa: string;
  questionType: 'MCQ' | 'FILL_BLANKS' | 'MATCH' | 'ASSERTION_REASON';
  questionEn: string;
  questionTa: string;
  options: {
    key: string;
    textEn: string;
    textTa: string;
  }[];
  correctAnswerKey: string; // 'A' | 'B' | 'C' | 'D'
  officialTextbookExplanationEn: string;
  officialTextbookExplanationTa: string;
  textbookPageNumber: number;
  tnpscRepeatedIn?: string[]; // e.g. ["Group 4 2024 Q.72", "Group 2 2022 Q.31"]
  trapAlertEn?: string;
  trapAlertTa?: string;
}

export const SAMACHEER_BOOK_BACK_QUESTIONS: BookBackQuestion[] = [
  // 1. TAMIL - 10th Std
  {
    id: 'bb-tam-10-ch1',
    standard: '10',
    termOrVol: 'Full Year',
    subject: 'GENERAL_TAMIL',
    subjectTa: 'பொதுத்தமிழ்',
    chapterNumber: 1,
    chapterTitleEn: 'Unit 1: Language - Annai Mozhiye (அன்னை மொழியே)',
    chapterTitleTa: 'இயல் 1: மொழி - அன்னை மொழியே & தமிழ்ச்சொல் வளம்',
    questionType: 'MCQ',
    questionEn: 'Into how many volumes has Pavalareru Perunchithiranar’s masterpiece "Kani Chaaru" been published?',
    questionTa: 'பாவலரேறு பெருஞ்சித்திரனாரின் "கனிச்சாறு" பாடல் தொகுப்பு எத்தனை தொகுதிகளாக வெளிவந்துள்ளது?',
    options: [
      { key: 'A', textEn: '8 Volumes', textTa: 'எட்டுத் தொகுதிகள் (8)' },
      { key: 'B', textEn: '6 Volumes', textTa: 'ஆறு தொகுதிகள் (6)' },
      { key: 'C', textEn: '10 Volumes', textTa: 'பத்துத் தொகுதிகள் (10)' },
      { key: 'D', textEn: '12 Volumes', textTa: 'பன்னிரண்டு தொகுதிகள் (12)' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: 'As per 10th Standard Tamil textbook Unit 1 page 3, Perunchithiranar’s poems from "Kani Chaaru" are compiled into 8 volumes, embodying Tamil nationalist consciousness.',
    officialTextbookExplanationTa: 'பத்தாம் வகுப்பு தமிழ் பாடநூல் இயல் 1, பக்கம் 3-ல் குறிப்பின்படி, பெருஞ்சித்திரனாரின் கணிச்சாறு (தொகுதி 1) எட்டுத் தொகுதிகளாக வெளிவந்துள்ளது.',
    textbookPageNumber: 3,
    tnpscRepeatedIn: ['TNPSC Group 4 2024 Q.1', 'TNPSC Group 4 2022 Q.4'],
    trapAlertEn: 'Candidates often confuse the number of volumes of Kani Chaaru (8) with the number of his magazines (Thenmozhi, Tamilchittu - 2).',
    trapAlertTa: 'கணிச்சாறு தொகுதிகளின் எண்ணிக்கையையும் (8), அவர் நடத்திய இதழ்களின் எண்ணிக்கையையும் (தேன்மொழி, தமிழ்ச்சிட்டு) குழப்பிக் கொள்வர்.',
  },
  // 2. TAMIL - 9th Std
  {
    id: 'bb-tam-09-ch1',
    standard: '9',
    termOrVol: 'Full Year',
    subject: 'GENERAL_TAMIL',
    subjectTa: 'பொதுத்தமிழ்',
    chapterNumber: 1,
    chapterTitleEn: 'Unit 1: Dravidian Family of Languages (திராவிட மொழிக்குடும்பம்)',
    chapterTitleTa: 'இயல் 1: திராவிட மொழிக்குடும்பம்',
    questionType: 'MCQ',
    questionEn: 'Who published "A Comparative Grammar of the Dravidian or South-Indian Family of Languages" in the year 1856?',
    questionTa: '1856-ஆம் ஆண்டு "திராவிட மொழிகளின் ஒப்பிலக்கணம்" என்ற ஆய்வு நூலை வெளியிட்டவர் யார்?',
    options: [
      { key: 'A', textEn: 'Robert Caldwell', textTa: 'இராபர்ட் கால்டுவெல்' },
      { key: 'B', textEn: 'G.U. Pope', textTa: 'ஜி.யு. போப்' },
      { key: 'C', textEn: 'Francis Whyte Ellis', textTa: 'பிரான்சிஸ் ஒயிட் எல்லிஸ்' },
      { key: 'D', textEn: 'Veeramamunivar', textTa: 'வீரமாமுனிவர்' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: 'Robert Caldwell proved in 1856 that Dravidian languages form an independent language family distinct from Sanskrit and Indo-Aryan.',
    officialTextbookExplanationTa: '1856-ல் இராபர்ட் கால்டுவெல் திராவிட மொழிகள் ஆரிய மொழிக் குடும்பத்திலிருந்து வேறுபட்டவை என்றும், அவை தமக்குள் ஒரு தனி மொழிக் குடும்பத்தை உருவாக்குகின்றன என்றும் ஒப்பிலக்கணம் மூலம் நிறுவினார்.',
    textbookPageNumber: 4,
    tnpscRepeatedIn: ['TNPSC Group 4 2019 Q.12', 'TNPSC Group 2 2022 Q.7', 'TNPSC Group 4 2024 Q.15'],
    trapAlertEn: 'Ellis was the first to coin the concept of South Indian Family (1816), but the seminal Comparative Grammar was authored by Caldwell in 1856.',
    trapAlertTa: 'தென்னிந்திய மொழிகள் என முதலில் குறிப்பிட்டவர் எல்லிஸ் (1816); ஆனால் ஒப்பிலக்கண ஆய்வு நூலை எழுதியவர் கால்டுவெல் (1856).',
  },
  // 3. HISTORY - 6th Std
  {
    id: 'bb-hist-06-t1-ivc',
    standard: '6',
    termOrVol: 'Term 1',
    subject: 'HISTORY_INM',
    subjectTa: 'வரலாறு & இந்திய தேசிய இயக்கம்',
    chapterNumber: 3,
    chapterTitleEn: 'Indus Valley Civilisation (சிந்து வெளி நாகரிகம்)',
    chapterTitleTa: 'சிந்து வெளி நாகரிகம்',
    questionType: 'MCQ',
    questionEn: 'Which metal and animal were completely unknown to the people of the Indus Valley Civilisation?',
    questionTa: 'சிந்து வெளி மக்கள் பயன்பாட்டில் அறிந்திராத உலோகம் மற்றும் விலங்கு எது?',
    options: [
      { key: 'A', textEn: 'Iron and Horse', textTa: 'இரும்பு மற்றும் குதிரை' },
      { key: 'B', textEn: 'Copper and Bull', textTa: 'செம்பு மற்றும் காளை' },
      { key: 'C', textEn: 'Bronze and Elephant', textTa: 'வெண்கலம் மற்றும் யானை' },
      { key: 'D', textEn: 'Gold and Camel', textTa: 'தங்கம் மற்றும் ஒட்டகம்' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: 'Textbook 6th Std Term 1 page 141 explicitly states: "Indus Valley people did not know the use of Iron and Horse. They were the pioneers of Bronze Age culture."',
    officialTextbookExplanationTa: '6-ஆம் வகுப்பு பருவம் 1, பக்கம் 141-ல்: "சிந்துவெளி மக்கள் இரும்பின் பயனை அறியவில்லை; அதேபோல் குதிரையையும் அவர்கள் அறிந்திருக்கவில்லை."',
    textbookPageNumber: 141,
    tnpscRepeatedIn: ['TNPSC Group 4 2018 Q.105', 'TNPSC Group 2 2022 Q.88', 'TNPSC Group 1 2021 Q.34'],
    trapAlertEn: 'Do not confuse with Bull (Zebu / காளை), which was heavily revered in Harappa. Horse was absent.',
    trapAlertTa: 'காளை (திமிலுடைய காளை - Zebu) சிந்துவெளியில் மிக முக்கிய விலங்கு; ஆனால் குதிரை அறியப்படவில்லை.',
  },
  // 4. HISTORY - 10th Std
  {
    id: 'bb-hist-10-ch5',
    standard: '10',
    termOrVol: 'Volume 1',
    subject: 'HISTORY_INM',
    subjectTa: 'வரலாறு & இந்திய தேசிய இயக்கம்',
    chapterNumber: 5,
    chapterTitleEn: 'Social and Religious Reform Movements in the 19th Century',
    chapterTitleTa: '19-ஆம் நூற்றாண்டில் சமூக சமய சீர்திருத்த இயக்கங்கள்',
    questionType: 'MCQ',
    questionEn: 'Who founded the "Samarasa Suddha Sanmarga Sathiya Sangam" in 1865 in Tamil Nadu?',
    questionTa: '1865-ஆம் ஆண்டு தமிழ்நாட்டில் "சமரச சுத்த சன்மார்க்க சத்திய சங்கத்தை" நிறுவியவர் யார்?',
    options: [
      { key: 'A', textEn: 'Ramalinga Adigal (Vallalar)', textTa: 'இராமலிங்க அடிகளார் (வள்ளலார்)' },
      { key: 'B', textEn: 'Ayothidhasar Pandithar', textTa: 'அயோத்திதாசப் பண்டிதர்' },
      { key: 'C', textEn: 'Maraimalai Adigal', textTa: 'மறைமலையடிகள்' },
      { key: 'D', textEn: 'Vaikunda Swamigal', textTa: 'வைகுண்ட சுவாமிகள்' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: 'Ramalinga Adigal established Samarasa Veda Sanmarga Sangam in 1865 (later renamed Samarasa Suddha Sanmarga Sathiya Sangam) and opened Sathya Dharma Sala at Vadalur in 1867.',
    officialTextbookExplanationTa: 'வள்ளலார் 1865-ல் சமரச வேத சன்மார்க்க சங்கத்தை அமைத்தார் (பின்னாளில் சமரச சுத்த சன்மார்க்க சத்திய சங்கம் எனப் பெயர் மாற்றப்பட்டது). 1867-ல் வடலூரில் சத்திய தரும சாலையைத் தொடங்கினார்.',
    textbookPageNumber: 72,
    tnpscRepeatedIn: ['TNPSC Group 4 2022 Q.112', 'TNPSC Group 1 2022 Q.145'],
    trapAlertEn: 'Dharma Salai was started in 1867 with the eternal kitchen fire; Sanmarga Sangam was founded earlier in 1865.',
    trapAlertTa: 'சத்திய தரும சாலை வடலூரில் அணையாத அடுப்புடன் 1867-ல் தொடங்கப்பட்டது; சங்கம் 1865-லேயே தொடங்கப்பட்டது.',
  },
  // 5. POLITY - 10th Std
  {
    id: 'bb-pol-10-ch1',
    standard: '10',
    termOrVol: 'Volume 1',
    subject: 'POLITY_CIVICS',
    subjectTa: 'இந்திய அரசியலமைப்பு',
    chapterNumber: 1,
    chapterTitleEn: 'Indian Constitution (இந்திய அரசியலமைப்பு)',
    chapterTitleTa: 'இந்திய அரசியலமைப்பு',
    questionType: 'MCQ',
    questionEn: 'Which writ is issued by the High Court or Supreme Court to quash an order issued by an inferior court or tribunal that exceeded its jurisdiction?',
    questionTa: 'தனது அதிகார வரம்பை மீறி செயல்பட்ட கீழ் நீதிமன்றத்தின் உத்தரவை இரத்து செய்ய உயர் நீதிமன்றம் அல்லது உச்ச நீதிமன்றத்தால் பிறப்பிக்கப்படும் நீதிப்பேராணை எது?',
    options: [
      { key: 'A', textEn: 'Certiorari (ஆவணக் கேட்புப் பேராணை)', textTa: 'ஆவணக் கேட்புப் பேராணை (Certiorari)' },
      { key: 'B', textEn: 'Prohibition (தகுதி முறை வினவும் பேராணை)', textTa: 'தடை உறுத்தும் நீதிப்பேராணை (Prohibition)' },
      { key: 'C', textEn: 'Mandamus (கட்டளையிடும் பேராணை)', textTa: 'செயலுறுத்தும் நீதிப்பேராணை (Mandamus)' },
      { key: 'D', textEn: 'Quo-Warranto (தகுதிமுறை வினவும் நீதிப்பேராணை)', textTa: 'தகுதிமுறை வினவும் நீதிப்பேராணை (Quo-Warranto)' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: '10th Std Civics Unit 1 Book-Back: Certiorari quashes an order already passed in excess of jurisdiction. Prohibition prevents a subordinate court from acting beyond jurisdiction before the order is finalized.',
    officialTextbookExplanationTa: 'பத்தாம் வகுப்பு குடிமையியல் அலகு 1: ஏற்கனவே வரம்புமீறி பிறப்பிக்கப்பட்ட உத்தரவை ரத்து செய்ய ஆவணக் கேட்புப் பேராணை (Certiorari) பயன்படுகிறது. விசாரணை முடிவதற்குள் தடுக்க Prohibition பயன்படுகிறது.',
    textbookPageNumber: 173,
    tnpscRepeatedIn: ['TNPSC Group 1 2024 Prelims Q.58', 'TNPSC Group 2 2022 Q.44', 'TNPSC Group 4 2019 Q.130'],
    trapAlertEn: 'Prohibition stops a pending proceeding; Certiorari quashes an already concluded illegal order.',
    trapAlertTa: 'விசாரணை நடைபெற்றுக் கொண்டிருக்கும்போது தடுப்பது Prohibition; உத்தரவு பிறப்பிக்கப்பட்ட பிறகு அதை ரத்து செய்வது Certiorari.',
  },
  // 6. POLITY - 12th Std
  {
    id: 'bb-pol-12-ch3',
    standard: '12',
    termOrVol: 'Volume 1',
    subject: 'POLITY_CIVICS',
    subjectTa: 'இந்திய அரசியலமைப்பு',
    chapterNumber: 3,
    chapterTitleEn: 'Indian Judiciary (இந்திய நீதித்துறை)',
    chapterTitleTa: 'இந்திய நீதித்துறை',
    questionType: 'MCQ',
    questionEn: 'Under which Article of the Constitution can the Supreme Court review its own judgments or orders?',
    questionTa: 'இந்திய அரசியலமைப்பின் எந்த விதியின் கீழ் உச்ச நீதிமன்றம் தனது சொந்த தீர்ப்புகள் அல்லது உத்தரவுகளை மறுஆய்வு (Review) செய்ய முடியும்?',
    options: [
      { key: 'A', textEn: 'Article 137', textTa: 'சரத்து 137' },
      { key: 'B', textEn: 'Article 143', textTa: 'சரத்து 143' },
      { key: 'C', textEn: 'Article 136', textTa: 'சரத்து 136' },
      { key: 'D', textEn: 'Article 141', textTa: 'சரத்து 141' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: 'Article 137 gives the Supreme Court the statutory power to review any judgment pronounced or order made by it.',
    officialTextbookExplanationTa: '12-ஆம் வகுப்பு அரசியலறிவியல் அலகு 3, பக்கம் 82: சரத்து 137 உச்ச நீதிமன்றத்திற்கு தனது முந்தைய தீர்ப்புகளை மறுஆய்வு செய்யும் அதிகாரத்தை வழங்குகிறது.',
    textbookPageNumber: 82,
    tnpscRepeatedIn: ['TNPSC Group 1 2022 Prelims Q.77', 'TNPSC Group 2 2018 Q.91'],
    trapAlertEn: 'Article 143 is Advisory Jurisdiction of Supreme Court to the President; Article 137 is Judicial Review of own judgments.',
    trapAlertTa: 'சரத்து 143 என்பது குடியரசுத் தலைவருக்கான ஆலோசனை அதிகாரம்; சரத்து 137 என்பது தன் தீர்ப்பையே மறுபரிசீலனை செய்யும் அதிகாரம்.',
  },
  // 7. SCIENCE - 10th Std (Optics)
  {
    id: 'bb-sci-10-optics',
    standard: '10',
    termOrVol: 'Full Year',
    subject: 'SCIENCE',
    subjectTa: 'பொது அறிவியல்',
    chapterNumber: 2,
    chapterTitleEn: 'Optics (ஒளியியல்)',
    chapterTitleTa: 'ஒளியியல்',
    questionType: 'MCQ',
    questionEn: 'If a focal length of a lens is -0.5 m, what is the power of the lens and what type of lens is it?',
    questionTa: 'ஒரு லென்சின் குவியத் தொலைவு -0.5 மீ எனில், அதன் லென்ஸ் திறன் மற்றும் அந்த லென்சின் வகை யாது?',
    options: [
      { key: 'A', textEn: '-2 D, Concave lens', textTa: '-2 D, குழி லென்ஸ் (Concave lens)' },
      { key: 'B', textEn: '+2 D, Convex lens', textTa: '+2 D, குவி லென்ஸ் (Convex lens)' },
      { key: 'C', textEn: '-0.5 D, Cylindrical lens', textTa: '-0.5 D, உருளை லென்ஸ்' },
      { key: 'D', textEn: '+0.5 D, Bifocal lens', textTa: '+0.5 D, இரு குவிய லென்ஸ்' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: 'Power P = 1 / f in meters = 1 / (-0.5) = -2 Dioptre (D). Negative power and focal length denote a Concave lens used for Myopia (Short-sightedness).',
    officialTextbookExplanationTa: 'லென்சின் திறன் P = 1 / f (மீட்டரில்) = 1 / (-0.5) = -2 D. எதிர்மறை குறி குழி லென்சைக் குறிக்கும் (கிட்டப்பார்வை குறைபாட்டை சரிசெய்ய பயன்படுகிறது).',
    textbookPageNumber: 24,
    tnpscRepeatedIn: ['TNPSC Group 4 2022 Q.56', 'TNPSC Group 2 2022 Q.39'],
    trapAlertEn: 'Always convert focal length to meters before calculating power P = 1/f. Convex lens has positive power, Concave has negative.',
    trapAlertTa: 'குவியத் தொலைவு சென்டிமீட்டரில் இருந்தால் மீட்டராக மாற்ற வேண்டும். குவி லென்சுக்கு நேர்மறை (+), குழி லென்சுக்கு எதிர்மறை (-).',
  },
  // 8. SCIENCE - 9th Std (Periodic Classification)
  {
    id: 'bb-sci-09-periodic',
    standard: '9',
    termOrVol: 'Full Year',
    subject: 'SCIENCE',
    subjectTa: 'பொது அறிவியல்',
    chapterNumber: 12,
    chapterTitleEn: 'Periodic Classification of Elements (தனிமங்களின் ஆவர்த்தன வகைப்பாடு)',
    chapterTitleTa: 'தனிமங்களின் ஆவர்த்தன வகைப்பாடு',
    questionType: 'MCQ',
    questionEn: 'According to Modern Periodic Law, the physical and chemical properties of elements are periodic functions of their:',
    questionTa: 'நவீன ஆவர்த்தன விதியின்படி, தனிமங்களின் இயற்பியல் மற்றும் வேதியியல் பண்புகள் அவற்றின் எதன் ஆவர்த்தன செயல்பாடாகும்?',
    options: [
      { key: 'A', textEn: 'Atomic Numbers', textTa: 'அணு எண்கள் (Atomic Numbers)' },
      { key: 'B', textEn: 'Atomic Masses', textTa: 'அணு நிறைகள் (Atomic Masses)' },
      { key: 'C', textEn: 'Neutron Numbers', textTa: 'நியூட்ரான் எண்கள்' },
      { key: 'D', textEn: 'Mass Defect', textTa: 'நிறைக் குறைபாடு' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: 'Mendeleev based his periodic table on Atomic Mass, whereas Henry Moseley established Modern Periodic Law based on Atomic Number (Z) in 1913.',
    officialTextbookExplanationTa: 'மெண்டலீவ் அணு நிறையை அடிப்படையாகக் கொண்டார்; ஆனால் 1913-ல் ஹென்றி மோஸ்லே நவீன ஆவர்த்தன விதியை அணு எண்ணை (Z) அடிப்படையாகக் கொண்டு வகுத்தார்.',
    textbookPageNumber: 146,
    tnpscRepeatedIn: ['TNPSC Group 4 2019 Q.48', 'TNPSC Group 2 2018 Q.62'],
    trapAlertEn: 'Mendeleev = Atomic Mass; Modern (Moseley) = Atomic Number. Do not mix up the two!',
    trapAlertTa: 'மெண்டலீவ் = அணு நிறை; நவீன ஆவர்த்தன விதி (மோஸ்லே) = அணு எண். இந்த வேறுபாட்டை கவனத்தில் கொள்ளவும்.',
  },
  // 9. GEOGRAPHY - 10th Std (Agriculture)
  {
    id: 'bb-geo-10-agri',
    standard: '10',
    termOrVol: 'Volume 1',
    subject: 'GEOGRAPHY',
    subjectTa: 'இந்தியா & தமிழ்நாடு புவியியல்',
    chapterNumber: 3,
    chapterTitleEn: 'India - Agriculture and Soil (இந்தியா - வேளாண்மை மற்றும் மண்)',
    chapterTitleTa: 'இந்தியா - வேளாண்மை மற்றும் மண் வகைகள்',
    questionType: 'MCQ',
    questionEn: 'Which soil is formed by the weathering of basaltic rocks of the Deccan Lava Plateau and possesses high moisture-retention capacity?',
    questionTa: 'தக்காண லாவா பீடபூமியின் பசால்ட் பாறைகள் சிதைவடைவதால் உருவாகும், அதிக ஈரப்பதம் தக்கவைக்கும் திறன் கொண்ட மண் எது?',
    options: [
      { key: 'A', textEn: 'Black Soil (Regur)', textTa: 'கரிசல் மண் / பருத்தி மண் (Black Soil / Regur)' },
      { key: 'B', textEn: 'Alluvial Soil', textTa: 'வண்டல் மண் (Alluvial Soil)' },
      { key: 'C', textEn: 'Laterite Soil', textTa: 'சரளை மண் (Laterite Soil)' },
      { key: 'D', textEn: 'Red Soil', textTa: 'செம்மண் (Red Soil)' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: '10th Std Geography Unit 3 page 110: Black soil is also called Regur soil or Black Cotton soil. Formed from basaltic volcanic rock, it turns sticky when wet and retains moisture for long durations.',
    officialTextbookExplanationTa: '10-ஆம் வகுப்பு புவியியல் அலகு 3, பக்கம் 110: கரிசல் மண் "ரேகுர் மண்" அல்லது "பருத்தி மண்" என்றும் அழைக்கப்படுகிறது. பசால்ட் பாறை சிதைவால் தோன்றி அதிக ஈரப்பதம் தக்கவைக்கும் தன்மை கொண்டது.',
    textbookPageNumber: 110,
    tnpscRepeatedIn: ['TNPSC Group 4 2024 Q.82', 'TNPSC Group 2 2022 Q.91', 'TNPSC Group 1 2021 Q.66'],
    trapAlertEn: 'Red soil gets its color from iron oxides but has low moisture retention; Black soil has high clay content and high moisture retention.',
    trapAlertTa: 'செம்மண் இரும்பு ஆக்சைடுகளால் சிவப்பாக இருந்தாலும் ஈரப்பதத்தை தக்கவைக்காது; கரிசல் மண்ணே களிமண் துகள்களால் ஈரத்தை நீண்ட நேரம் தக்கவைக்கும்.',
  },
  // 10. ECONOMICS - 10th Std (PDS)
  {
    id: 'bb-eco-10-food-security',
    standard: '10',
    termOrVol: 'Volume 1',
    subject: 'ECONOMICS',
    subjectTa: 'இந்தியப் பொருளாதாரம் & தமிழ்நாடு',
    chapterNumber: 3,
    chapterTitleEn: 'Food Security and Nutrition (உணவுப் பாதுகாப்பு மற்றும் ஊட்டச்சத்து)',
    chapterTitleTa: 'உணவுப் பாதுகாப்பு மற்றும் ஊட்டச்சத்து',
    questionType: 'MCQ',
    questionEn: 'Which state in India operates a "Universal Public Distribution System" (Universal PDS) supplying food grains to all ration cardholders without APL/BPL categorization?',
    questionTa: 'வறுமைக்கோட்டிற்கு கீழ் (BPL) / மேல் (APL) என்ற பாகுபாடின்றி அனைத்து குடும்ப அட்டைதாரர்களுக்கும் உணவு தானியங்களை வழங்கும் "அனைவருக்குமான பொது விநியோகத் திட்டம்" (Universal PDS) உள்ள இந்திய மாநிலம் எது?',
    options: [
      { key: 'A', textEn: 'Tamil Nadu', textTa: 'தமிழ்நாடு (Tamil Nadu)' },
      { key: 'B', textEn: 'Kerala', textTa: 'கேரளா' },
      { key: 'C', textEn: 'Punjab', textTa: 'பஞ்சாப்' },
      { key: 'D', textEn: 'Karnataka', textTa: 'கர்நாடகா' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: '10th Std Economics Unit 3: While most Indian states follow Targeted PDS (TPDS) based on income categorization, Tamil Nadu uniquely operates Universal PDS covering all households.',
    officialTextbookExplanationTa: '10-ஆம் வகுப்பு பொருளியல் அலகு 3: மற்ற இந்திய மாநிலங்கள் இலக்குசார் பொது விநியோக முறையை (TPDS) பின்பற்றும்போது, தமிழ்நாடு மட்டுமே அனைவருக்குமான பொது விநியோக முறையை (Universal PDS) தொடர்ந்து செயல்படுத்துகிறது.',
    textbookPageNumber: 245,
    tnpscRepeatedIn: ['TNPSC Group 1 2022 Prelims Q.130', 'TNPSC Group 4 2022 Q.160', 'TNPSC Group 2 2018 Q.145'],
    trapAlertEn: 'National Food Security Act (NFSA 2013) uses Targeted PDS, but Tamil Nadu officially retained Universal PDS with zero-cost rice.',
    trapAlertTa: 'மத்திய அரசின் உணவுப் பாதுகாப்புச் சட்டம் 2013 இலக்குசார் (Targeted) முறையைப் பரிந்துரைத்தாலும், தமிழகம் அனைவருக்குமான பொது விநியோக முறையையே பாதுகாத்து வருகிறது.',
  },
  // 11. TAMIL - 12th Std (Literature)
  {
    id: 'bb-tam-12-ch1',
    standard: '12',
    termOrVol: 'Full Year',
    subject: 'GENERAL_TAMIL',
    subjectTa: 'பொதுத்தமிழ்',
    chapterNumber: 1,
    chapterTitleEn: 'Unit 1: Ilangamizhe (இளந்தமிழே - சிற்பி பாலசுப்பிரமணியம்)',
    chapterTitleTa: 'இயல் 1: இளந்தமிழே - சிற்பி பாலசுப்பிரமணியம்',
    questionType: 'MCQ',
    questionEn: 'For which poetry collection was modern Tamil poet Sirpi Balasubramaniam awarded the Sahitya Akademi Award in 2002?',
    questionTa: 'கவிஞர் சிற்பி பாலசுப்பிரமணியம் எந்த கவிதை நூலுக்காக 2002-ஆம் ஆண்டு சாகித்திய அகாதெமி விருது பெற்றார்?',
    options: [
      { key: 'A', textEn: 'Oru Giraamathu Nadhi (ஒரு கிராமத்து நதி)', textTa: 'ஒரு கிராமத்து நதி' },
      { key: 'B', textEn: 'Nilavu Poo (நிலவுப் பூ)', textTa: 'நிலவுப் பூ' },
      { key: 'C', textEn: 'Sooriyanizhal (சூரிய நிழல்)', textTa: 'சூரிய நிழல்' },
      { key: 'D', textEn: 'Sarithiram Ketkudhu (சரித்திரம் கேட்கிறது)', textTa: 'சரித்திரம் கேட்கிறது' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: '12th Std Tamil Unit 1 page 5: Sirpi Balasubramaniam won the Sahitya Akademi Award for his poetry collection "Oru Giraamathu Nadhi" (2002) and another for his translation work.',
    officialTextbookExplanationTa: '12-ஆம் வகுப்பு தமிழ் இயல் 1, பக்கம் 5: சிற்பி பாலசுப்பிரமணியம் "ஒரு கிராமத்து நதி" என்னும் கவிதை நூலிற்காக 2002-ல் சாகித்திய அகாதெமி விருது பெற்றார். மொழிபெயர்ப்பிற்காகவும் மற்றொரு முறை பெற்றுள்ளார்.',
    textbookPageNumber: 5,
    tnpscRepeatedIn: ['TNPSC Group 4 2024 Q.25', 'TNPSC Group 2 2022 Q.12'],
    trapAlertEn: 'Sirpi won twice: once for "Oru Giraamathu Nadhi" (Original Poetry) and once for translating Agnisakshi (Translation).',
    trapAlertTa: 'சிற்பி இரண்டு முறை சாகித்திய அகாதெமி பெற்றவர்: நேரடி கவிதைக்கு "ஒரு கிராமத்து நதி"; மொழிபெயர்ப்பிற்கு "அக்னிசாட்சி".',
  },
  // 12. SCIENCE - 8th Std (Microorganisms)
  {
    id: 'bb-sci-08-micro',
    standard: '8',
    termOrVol: 'Term 1',
    subject: 'SCIENCE',
    subjectTa: 'பொது அறிவியல்',
    chapterNumber: 6,
    chapterTitleEn: 'Microorganisms (நுண்ணுயிரிகள்)',
    chapterTitleTa: 'நுண்ணுயிரிகள்',
    questionType: 'MCQ',
    questionEn: 'Who discovered the world’s first antibiotic "Penicillin" from the fungus Penicillium notatum in 1928?',
    questionTa: '1928-ஆம் ஆண்டு பெனிசிலியம் நோட்டேட்டம் என்ற பூஞ்சையிலிருந்து உலகின் முதல் நுண்ணுயிர் எதிர்ப்பொருளான (Antibiotic) "பெனிசிலினை" கண்டுபிடித்தவர் யார்?',
    options: [
      { key: 'A', textEn: 'Sir Alexander Fleming', textTa: 'சர் அலெக்சாண்டர் பிளெமிங்' },
      { key: 'B', textEn: 'Edward Jenner', textTa: 'எட்வர்ட் ஜென்னர்' },
      { key: 'C', textEn: 'Louis Pasteur', textTa: 'லூயி பாஸ்டியர்' },
      { key: 'D', textEn: 'Robert Koch', textTa: 'ராபர்ட் கோச்' },
    ],
    correctAnswerKey: 'A',
    officialTextbookExplanationEn: '8th Std Science Term 1 Unit 6 page 68: Sir Alexander Fleming discovered penicillin in 1928. Edward Jenner discovered smallpox vaccine; Louis Pasteur developed rabies vaccine and pasteurization.',
    officialTextbookExplanationTa: '8-ஆம் வகுப்பு அறிவியல் பருவம் 1, அலகு 6, பக்கம் 68: அலெக்சாண்டர் பிளெமிங் 1928-ல் பெனிசிலினை கண்டுபிடித்தார். எட்வர்ட் ஜென்னர் பெரியம்மை தடுப்பூசியையும், லூயி பாஸ்டியர் வெறிநாய்க்கடி தடுப்பூசியையும் கண்டறிந்தனர்.',
    textbookPageNumber: 68,
    tnpscRepeatedIn: ['TNPSC Group 4 2019 Q.32', 'TNPSC Group 4 2022 Q.41'],
    trapAlertEn: 'Jenner = Vaccine (Smallpox); Fleming = Antibiotic (Penicillin); Pasteur = Rabies & Pasteurization.',
    trapAlertTa: 'ஜென்னர் = பெரியம்மை தடுப்பூசி; பிளெமிங் = பெனிசிலின் நுண்ணுயிர் எதிர்ப்பொருள்; பாஸ்டியர் = பாஸ்டுரைசேஷன் & வெறிநாய்க்கடி.',
  },
];
