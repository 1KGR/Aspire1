import { TopicCircle } from '../types/studyCircle';

/**
 * Canonical Topic Circles attached directly to Knowledge Graph topics.
 * Zero fake member counts, zero fake active numbers.
 */
export const INITIAL_TOPIC_CIRCLES: TopicCircle[] = [
  {
    id: 'circle-polity-fundamental-rights',
    topicId: 'topic_polity_fundamental_rights',
    subjectId: 'subject_indian_polity',
    examId: 'tnpsc_group2',
    nameEn: 'Indian Polity: Fundamental Rights & Writs',
    nameTa: 'இந்திய ஆட்சியியல்: அடிப்படை உரிமைகள் & பேராணைகள்',
    subjectNameEn: 'Indian Polity & Governance',
    subjectNameTa: 'இந்திய ஆட்சியியல் & அரசியலமைப்பு',
    badge: 'HIGH YIELD',
    accent: '#B52B32',
    activeNowCount: 0,
    topicFocusEn: 'Articles 12-35, Writs & Judicial Review',
    topicFocusTa: 'சரத்துகள் 12-35, பேராணைகள் & நீதிப்புனராய்வு',
    descriptionEn: 'Focused co-learning on fundamental rights distinctions, Article 32 vs 226 scope, and landmark cases.',
    descriptionTa: 'அடிப்படை உரிமைகள் வேறுபாடுகள் மற்றும் முக்கிய தீர்ப்புகளுக்கான கற்றல் வட்டம்.',
  },
  {
    id: 'circle-polity-preamble',
    topicId: 'topic_polity_preamble',
    subjectId: 'subject_indian_polity',
    examId: 'tnpsc_group2',
    nameEn: 'Indian Polity: Preamble & Salient Features',
    nameTa: 'இந்திய ஆட்சியியல்: முகவுரை மற்றும் முக்கிய கூறுகள்',
    subjectNameEn: 'Indian Polity & Governance',
    subjectNameTa: 'இந்திய ஆட்சியியல் & அரசியலமைப்பு',
    badge: 'FOUNDATION',
    accent: '#D6A84F',
    activeNowCount: 0,
    topicFocusEn: 'Objective Resolution, Key Terms & 42nd Amendment',
    topicFocusTa: 'குறிக்கோள் தீர்மானம், முக்கிய சொற்கள் & 42வது திருத்தம்',
    descriptionEn: 'Origins, philosophy, and legal status of the Preamble with Kesavananda Bharati case.',
    descriptionTa: 'முகவுரையின் தோற்றம், தத்துவம் மற்றும் சட்ட அந்தஸ்து.',
  },
  {
    id: 'circle-unit8-thirukkural',
    topicId: 'topic_unit8_thirukkural',
    subjectId: 'subject_unit8_tamil_society',
    examId: 'tnpsc_group2',
    nameEn: 'Unit 8: Thirukkural as Secular Literature',
    nameTa: 'அலகு 8: மதச்சார்பற்ற இலக்கியமாக திருக்குறள்',
    subjectNameEn: 'History & Culture of Tamil Nadu',
    subjectNameTa: 'தமிழ்நாட்டின் வரலாறு & மரபு',
    badge: 'CORE 40Q',
    accent: '#4EBA73',
    activeNowCount: 0,
    topicFocusEn: 'Secular Values, Socio-Economic Relevance & Paal Structure',
    topicFocusTa: 'மதச்சார்பற்ற விழுமியங்கள், சமூக-பொருளாதார தொடர்பு',
    descriptionEn: 'Couplet themes, Athikaram divisions, and daily practical relevance.',
    descriptionTa: 'அதிகாரப் பிரிவுகள் மற்றும் அன்றாட வாழ்வோடு தொடர்புத்தன்மை.',
  },
  {
    id: 'circle-aptitude-time-work',
    topicId: 'topic_aptitude_time_work',
    subjectId: 'subject_aptitude',
    examId: 'tnpsc_group2',
    nameEn: 'Aptitude: Time, Work & Pipes',
    nameTa: 'திறனறிவு: காலமும் வேலையும் & குழாய்கள்',
    subjectNameEn: 'Aptitude & Mental Ability',
    subjectNameTa: 'திறனறிவும் மனக்கணக்கு நுண்ணறிவும்',
    badge: '25 MARKS',
    accent: '#5E72E4',
    activeNowCount: 0,
    topicFocusEn: 'Efficiency Ratios, Alternate Days & Negative Work',
    topicFocusTa: 'திறன் விகிதங்கள், மாற்று நாட்கள் & எதிர் வேலை',
    descriptionEn: 'LCM method shortcuts for standard and tricky time-and-work problems.',
    descriptionTa: 'மீச்சிறு பொது மடங்கு முறையிலான வேகத் தீர்வுகள்.',
  },
];

// Backward compatibility alias
export const INITIAL_STUDY_CIRCLES = INITIAL_TOPIC_CIRCLES;
