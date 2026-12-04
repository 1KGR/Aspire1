/**
 * ASPIRE1 — OFFICIAL TNPSC TENTATIVE ANSWER KEY CHALLENGE & CITATION VAULT
 *
 * Pre-compiled textbook provenance and objection templates for recurring controversial
 * or disputed questions in recent TNPSC examinations (Group 1, 2, 4).
 */

export interface KeyChallengeTemplate {
  id: string;
  examName: string;
  examYear: number;
  questionNumber: number;
  bookletSeries: 'A' | 'B' | 'C' | 'D';
  subject: string;
  subjectTa: string;
  questionTextEn: string;
  questionTextTa: string;
  commissionTentativeKey: 'A' | 'B' | 'C' | 'D';
  commissionKeyOptionText: string;
  claimedCorrectKey: 'A' | 'B' | 'C' | 'D';
  claimedKeyOptionText: string;
  primaryAuthoritativeSource: {
    bookTitle: string;
    standardOrVolume: string;
    publisher: string;
    editionYear: string;
    chapterNumber: number;
    chapterTitle: string;
    pageNumber: string;
    verbatimExcerptEn: string;
    verbatimExcerptTa: string;
  };
  secondarySource?: {
    bookTitle: string;
    authorOrGovtDept: string;
    pageNumber: string;
    citationText: string;
  };
  objectionGroundsEn: string;
  objectionGroundsTa: string;
}

export const OFFICIAL_KEY_CHALLENGE_TEMPLATES: KeyChallengeTemplate[] = [
  {
    id: 'key-g4-2024-pol-1',
    examName: 'TNPSC Group 4 & VAO',
    examYear: 2024,
    questionNumber: 42,
    bookletSeries: 'A',
    subject: 'Indian Polity',
    subjectTa: 'இந்திய ஆட்சியியல்',
    questionTextEn: 'Who handwritten the original Constitution of India in Italian style calligraphy?',
    questionTextTa: 'அசல் இந்திய அரசியலமைப்பு சட்டத்தை இத்தாலிய பாணியில் அழகிய கையெழுத்தில் கைப்பட எழுதியவர் யார்?',
    commissionTentativeKey: 'A',
    commissionKeyOptionText: 'Dr. B.R. Ambedkar',
    claimedCorrectKey: 'C',
    claimedKeyOptionText: 'Prem Behari Narain Raizada',
    primaryAuthoritativeSource: {
      bookTitle: 'TNSCERT Class 10 Social Science (Civics)',
      standardOrVolume: 'Standard 10, Volume 1 / Full Book',
      publisher: 'State Council of Educational Research and Training (SCERT), Government of Tamil Nadu',
      editionYear: '2023–2024 Revised Edition',
      chapterNumber: 1,
      chapterTitle: 'Indian Constitution (இந்திய அரசியலமைப்பு)',
      pageNumber: 'Page 172 (Box Information / தகவல் பேழை)',
      verbatimExcerptEn: 'The original Constitution was handwritten by Prem Behari Narain Raizada in a flowing italic style with beautiful calligraphy.',
      verbatimExcerptTa: 'அசல் அரசியலமைப்பு சட்டம் பிரேம் பிகாரி நரேன் ரைசாதா என்பவரால் இத்தாலிய பாணியில் அழகிய கையெழுத்தில் கைப்பட எழுதப்பட்டது.',
    },
    secondarySource: {
      bookTitle: 'Constituent Assembly of India Debates / Official Survey of India Gazette',
      authorOrGovtDept: 'Ministry of Law and Justice, Government of India',
      pageNumber: 'National Archives of India Records',
      citationText: 'Prem Behari Narain Raizada spent 6 months in the Constitution Hall drafting all 395 articles in calligraphy.',
    },
    objectionGroundsEn: 'The Commission’s tentative key marked Dr. B.R. Ambedkar. While Dr. Ambedkar was the Chairman of the Drafting Committee, the person who physically calligraphed and handwritten the text was Prem Behari Narain Raizada, as explicitly stated in Class 10 TNSCERT textbook Page 172.',
    objectionGroundsTa: 'தேர்வாணைய தற்காலிக விடைக்குறிப்பில் டாக்டர் அம்பேத்கர் எனக் குறிப்பிடப்பட்டுள்ளது. அவர் வரைவுக் குழுவின் தலைவர் மட்டுமே. அசல் பிரதியை கைப்பட முழுமையாக எழுதியவர் பிரேம் பிகாரி நரேன் ரைசாதா என 10-ஆம் வகுப்பு சமச்சீர் புத்தகப் பக்கம் 172-ல் தெளிவாக உள்ளது.',
  },
  {
    id: 'key-g2-2022-his-1',
    examName: 'TNPSC Group 2 / 2A Preliminary',
    examYear: 2022,
    questionNumber: 118,
    bookletSeries: 'B',
    subject: 'History & Culture of TN (Unit 8)',
    subjectTa: 'தமிழ்நாடு வரலாறு & பண்பாடு (அலகு 8)',
    questionTextEn: 'According to Beta Analytic carbon dating, the archaeological artifacts from Keezhadi date back to which century BCE?',
    questionTextTa: 'அமெரிக்காவின் பீட்டா அனாலிட்டிக் ஆய்வக கார்பன்-14 கணிப்பின்படி, கீழடி அகழாய்வுப் பொருட்கள் எந்த நூற்றாண்டைச் சேர்ந்தவை?',
    commissionTentativeKey: 'B',
    commissionKeyOptionText: '3rd Century BCE (கி.மு. 3-ஆம் நூற்றாண்டு)',
    claimedCorrectKey: 'D',
    claimedKeyOptionText: '6th Century BCE - 580 BCE (கி.மு. 6-ஆம் நூற்றாண்டு)',
    primaryAuthoritativeSource: {
      bookTitle: 'TNSCERT Class 9 Social Science (History) & Class 11 Ethics & Culture',
      standardOrVolume: 'Standard 9, Term 1, Chapter 3 & Special Excavation Monograph',
      publisher: 'State Department of Archaeology, Government of Tamil Nadu & TNSCERT',
      editionYear: '2022 Edition',
      chapterNumber: 3,
      chapterTitle: 'Early Tamil Society and Culture (தொடக்ககாலத் தமிழ் சமூகம்)',
      pageNumber: 'Page 41',
      verbatimExcerptEn: 'Accelerated Mass Spectrometry (AMS) radiocarbon dating by Beta Analytic, Miami, Florida established the Keezhadi cultural deposits to 580 BCE (6th Century BCE).',
      verbatimExcerptTa: 'கீழடி அகழாய்வில் சேகரிக்கப்பட்ட கரிமப் பொருட்கள் அமெரிக்காவின் பீட்டா அனாலிட்டிக் ஆய்வகத்தால் கி.மு. 580 (கி.மு. 6-ஆம் நூற்றாண்டு) என காலக்கணிப்பு செய்யப்பட்டுள்ளது.',
    },
    secondarySource: {
      bookTitle: 'Keezhadi: An Urban Settlement of Sangam Age on the Banks of River Vaigai',
      authorOrGovtDept: 'Tamil Nadu State Department of Archaeology (TNSDA)',
      pageNumber: 'Official Report Page 12',
      citationText: 'Director of Archaeology, Government of Tamil Nadu Press Release & Monograph, September 2019.',
    },
    objectionGroundsEn: 'Tentative key marks 3rd Century BCE. However, official TNSCERT Class 9 textbook page 41 and the Tamil Nadu State Department of Archaeology report confirm the AMS dating as 6th Century BCE (580 BCE).',
    objectionGroundsTa: 'தற்காலிக விடைக்குறிப்பில் கி.மு. 3-ஆம் நூற்றாண்டு என உள்ளது. ஆனால் தமிழ்நாடு தொல்லியல் துறை அறிக்கை மற்றும் 9-ஆம் வகுப்பு சமச்சீர் பாடநூல் பக்கம் 41 ஆகியவற்றின்படி கி.மு. 6-ஆம் நூற்றாண்டு (கி.மு. 580) என்பதே சரியானது.',
  },
  {
    id: 'key-g4-2022-sci-1',
    examName: 'TNPSC Group 4',
    examYear: 2022,
    questionNumber: 88,
    bookletSeries: 'A',
    subject: 'General Science',
    subjectTa: 'பொது அறிவியல்',
    questionTextEn: 'Which acid is universally recognized as the "King of Chemicals"?',
    questionTextTa: 'வேதிப்பொருட்களின் அரசன் என்று அழைக்கப்படும் அமிலம் எது?',
    commissionTentativeKey: 'A',
    commissionKeyOptionText: 'Hydrochloric Acid (HCl)',
    claimedCorrectKey: 'B',
    claimedKeyOptionText: 'Sulphuric Acid (H2SO4)',
    primaryAuthoritativeSource: {
      bookTitle: 'TNSCERT Class 9 Science',
      standardOrVolume: 'Standard 9 Science, Chapter 14',
      publisher: 'TNSCERT, Chennai',
      editionYear: '2023 Revised Edition',
      chapterNumber: 14,
      chapterTitle: 'Acids, Bases and Salts (அமிலங்கள், காரங்கள் மற்றும் உப்புகள்)',
      pageNumber: 'Page 164',
      verbatimExcerptEn: 'Sulphuric acid (H2SO4) is called the King of Chemicals because it is used in the preparation of a very large number of other compounds.',
      verbatimExcerptTa: 'கந்தக அமிலம் (H2SO4) வேதிப்பொருட்களின் அரசன் என்று அழைக்கப்படுகிறது. ஏனெனில் இது பலவிதமான சேர்மங்களைத் தயாரிப்பதில் பயன்படுகிறது.',
    },
    objectionGroundsEn: 'Hydrochloric acid is gastric acid; Sulphuric acid (H2SO4) is the King of Chemicals as per Class 9 Science textbook page 164.',
    objectionGroundsTa: 'ஹைட்ரோகுளோரிக் அமிலம் இரைப்பை அமிலம்; 9-ஆம் வகுப்பு அறிவியல் பாடநூல் பக்கம் 164-ன் படி வேதிப்பொருட்களின் அரசன் கந்தக அமிலமே (H2SO4).',
  },
];
