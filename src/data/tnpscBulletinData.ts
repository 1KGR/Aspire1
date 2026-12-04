/**
 * ASPIRE1 — TNPSC OFFICIAL PRESS RELEASE & GAZETTE BULLETIN DATASET
 * 
 * Statutory repository of Commission press releases (செய்தி வெளியீடுகள்),
 * Government Gazette extraordinary notifications (அரசிதழ் சிறப்பு வெளியீடுகள்),
 * and official debunking of WhatsApp/social media rumors.
 */

export interface TnpscBulletinItem {
  id: string;
  bulletinType: 'PRESS_RELEASE' | 'GAZETTE_EXTRAORDINARY' | 'ANNUAL_PLANNER' | 'CORRIGENDUM_ADDENDUM' | 'INSTRUCTION_MEMORANDUM';
  referenceNumber: string;
  issueDate: string; // YYYY-MM-DD
  issuingAuthorityEn: string;
  issuingAuthorityTa: string;
  targetExams: string[];
  titleEn: string;
  titleTa: string;
  summaryEn: string;
  summaryTa: string;
  statutoryImpactEn: string;
  statutoryImpactTa: string;
  coreClausesEn: string[];
  coreClausesTa: string[];
  officialCitation: string;
  isHighAlert: boolean;
  gazetteOrderNo?: string;
}

export interface MythVsFactItem {
  id: string;
  mythEn: string;
  mythTa: string;
  factEn: string;
  factTa: string;
  officialSourceEn: string;
  officialSourceTa: string;
  severity: 'DISQUALIFICATION_RISK' | 'MARK_PENALTY' | 'CRITICAL_MISCONCEPTION';
  category: 'OMR_RULES' | 'RESERVATION_PSTM' | 'ELIGIBILITY_AGE' | 'ANSWER_KEY' | 'INTERVIEW_CV';
}

export const TNPSC_BULLETIN_ITEMS: TnpscBulletinItem[] = [
  {
    id: 'pr-compulsory-tamil-2021',
    bulletinType: 'GAZETTE_EXTRAORDINARY',
    referenceNumber: 'Gazette Extraordinary No. 574 / G.O. Ms. No. 133 HRM Dept',
    issueDate: '2021-12-01',
    issuingAuthorityEn: 'Human Resources Management (HRM) Department, Govt of Tamil Nadu',
    issuingAuthorityTa: 'மனித வள மேலாண்மைத் துறை, தமிழ்நாடு அரசு',
    targetExams: ['Group 1', 'Group 2/2A', 'Group 4', 'Combined Technical Services'],
    titleEn: 'Introduction of Compulsory Tamil Language Eligibility Test across All Competitive Exams',
    titleTa: 'அனைத்துப் போட்டித் தேர்வுகளிலும் கட்டாயத் தமிழ் மொழி தகுதித் தேர்வு அறிமுகம்',
    summaryEn: 'Mandates a compulsory Tamil language qualification paper across all TNPSC direct recruitment exams pursuant to amendment of Section 21 of Tamil Nadu Government Servants (Conditions of Service) Act, 2016.',
    summaryTa: 'தமிழ்நாடு அரசுப் பணியாளர்கள் (பணி நிபந்தனைகள்) சட்டம் 2016 பிரிவு 21-ன் படி, அனைத்து நேரடி நியமனப் போட்டித் தேர்வுகளிலும் கட்டாயத் தமிழ் மொழி தகுதித் தாள் கட்டாயமாக்கப்பட்டது.',
    statutoryImpactEn: 'Candidates must score minimum 40% (60 marks out of 150) in Part-A General Tamil. Failure to score 40% results in non-evaluation of Part-B General Studies.',
    statutoryImpactTa: 'பகுதி-அ பொதுத் தமிழ் தாளில் குறைந்தபட்சம் 40% (150-க்கு 60 மதிப்பெண்கள்) பெற வேண்டும். 40% பெறாவிடில் பகுதி-ஆ பொது அறிவு விடைத்தாள் மதிப்பீடு செய்யப்படாது.',
    coreClausesEn: [
      'SSLC standard Tamil eligibility paper is mandatory for single-stage exams (Group 4)',
      'For two-stage exams (Group 1, Group 2/2A), compulsory qualifying Tamil test conducted in Mains exam',
      'Exemption granted strictly for differently abled candidates with benchmark disability as certified by District Medical Board'
    ],
    coreClausesTa: [
      'ஒரே நிலை தேர்வுகளுக்கு (குரூப் 4) பத்தாம் வகுப்பு தரத்திலான பொதுத் தமிழ் பகுதி கட்டாயம்',
      'இரண்டு நிலை தேர்வுகளில் (குரூப் 1, 2/2A) முதன்மைத் தேர்வில் (Mains) தகுதித் தாளாக நடத்தப்படும்',
      'மாவட்ட மருத்துவக் குழு சான்றளித்த மாற்றுத்திறனாளி விண்ணப்பதாரர்களுக்கு மட்டுமே உரிய விலக்கு'
    ],
    officialCitation: 'G.O. Ms. No. 133, Human Resources Management (M) Department, dated 01.12.2021; Tamil Nadu Act No. 30 of 2020.',
    isHighAlert: true,
    gazetteOrderNo: 'G.O. Ms. No. 133 HRM'
  },
  {
    id: 'pr-pstm-continuous-rule',
    bulletinType: 'GAZETTE_EXTRAORDINARY',
    referenceNumber: 'Gazette Notification No. 188 / G.O. Ms. No. 82 P&AR Dept',
    issueDate: '2021-08-16',
    issuingAuthorityEn: 'Personnel and Administrative Reforms Department (P&AR), Govt of TN',
    issuingAuthorityTa: 'பணியாளர் மற்றும் நிருவாகச் சீர்திருத்தத் துறை, தமிழ்நாடு அரசு',
    targetExams: ['Group 1', 'Group 2/2A', 'Group 4', 'VAO', 'Motor Vehicle Inspector'],
    titleEn: 'Strict Continuous Schooling Requirement for 20% PSTM Horizontal Reservation',
    titleTa: '20% தமிழ் வழிக் கல்வி (PSTM) ஒதுக்கீட்டிற்கு 1-ஆம் வகுப்பு முதல் தொடர் படிப்பு கட்டாயம்',
    summaryEn: 'Amends Section 2(d) of Tamil Nadu Appointment on preferential basis in the services under the State of Persons Studied in Tamil Medium Act, 2010 (Act 30 of 2020).',
    summaryTa: 'தமிழ் வழியில் கல்வி பயின்றவர்களுக்கு அரசுப் பணிகளில் முன்னுரிமை அளிக்கும் சட்டம் 2010-ல் (சட்டம் 30/2020) செய்யப்பட்ட வரலாற்றுச் சிறப்புமிக்க திருத்தம்.',
    statutoryImpactEn: 'A candidate is eligible for 20% PSTM horizontal reservation ONLY if the entire educational trajectory from 1st standard up to the prescribed qualification was pursued in Tamil medium.',
    statutoryImpactTa: 'ஒன்றாம் வகுப்பு முதல் நிர்ணயிக்கப்பட்ட தகுதி (பத்தாம் வகுப்பு, 12-ஆம் வகுப்பு, அல்லது இளங்கலை பட்டம்) வரை முழுமையாக தமிழ் வழியில் படித்தவருக்கு மட்டுமே 20% ஒதுக்கீடு.',
    coreClausesEn: [
      'Studying in English medium in school and obtaining degree in Tamil medium DISQUALIFIES candidate from PSTM',
      'Prescribed Annexure-I (School) and Annexure-II (College) certificates issued by Head of Institution are mandatory',
      'False declarations in OTR subject to debarment under Commission rule 15(g)'
    ],
    coreClausesTa: [
      'பள்ளியில் ஆங்கில வழியிலும் கல்லூரியில் தமிழ் வழியிலும் படித்தால் PSTM ஒதுக்கீடு முழுமையாக ரத்தாகும்',
      'அரசாணை வகுத்த படிவம்-1 (பள்ளி) மற்றும் படிவம்-2 (கல்லூரி) முறைப்படி பெறப்பட வேண்டும்',
      'தவறான தகவல் அளிப்போர் மீது தேர்வாணைய விதி 15(g)-ன் கீழ் 3 ஆண்டுகள் தேர்வு எழுத தடை விதிக்கப்படும்'
    ],
    officialCitation: 'Tamil Nadu Act No. 30 of 2020 & G.O. Ms. No. 82, Personnel and Administrative Reforms (S) Department, dated 16.08.2021.',
    isHighAlert: true,
    gazetteOrderNo: 'G.O. Ms. No. 82 P&AR'
  },
  {
    id: 'pr-age-concession-two-years',
    bulletinType: 'GAZETTE_EXTRAORDINARY',
    referenceNumber: 'G.O. Ms. No. 91 Human Resources Management Dept',
    issueDate: '2021-09-13',
    issuingAuthorityEn: 'Human Resources Management Department, Govt of Tamil Nadu',
    issuingAuthorityTa: 'மனித வள மேலாண்மைத் துறை, தமிழ்நாடு அரசு',
    targetExams: ['Group 1', 'Group 2/2A', 'Group 4', 'All Direct Recruitment Exams'],
    titleEn: 'Two Years Maximum Age Limit Relaxation across All Direct Recruitment Exams',
    titleTa: 'அனைத்து நேரடி நியமனத் தேர்வுகளிலும் உச்ச வயது வரம்பு 2 ஆண்டுகள் கூடுதல் தளர்வு',
    summaryEn: 'Granted a blanket 2-year upper age limit relaxation to all categories of aspirants across all direct recruitments to compensate for pandemic recruitment delays.',
    summaryTa: 'தொற்றுநோய் காரணமாக ஏற்பட்ட தேர்வு தாமதத்தை ஈடுசெய்ய அனைத்து வகை விண்ணப்பதாரர்களுக்கும் உச்ச வயது வரம்பில் 2 ஆண்டுகள் கூடுதல் தளர்வு வழங்கி உத்தரவு.',
    statutoryImpactEn: 'General Category upper age raised from 30 to 32; BC/MBC/BCM raised from 32 to 34 (and for non-degree posts from 32 to 34); SC/ST/SCA raised from 35 to 37. For posts where no upper age limit applies for BC/MBC/SC/ST with degree, the concession benefits OC candidates.',
    statutoryImpactTa: 'பொதுப் பிரிவினருக்கு (OC) வயது 30-லிருந்து 32 ஆகவும், BC/MBC பிரிவினருக்கு 32-லிருந்து 34 ஆகவும், SC/ST பிரிவினருக்கு 35-லிருந்து 37 ஆகவும் உயர்த்தப்பட்டது.',
    coreClausesEn: [
      'Applicable to all exams notified by TNPSC, TRB, MRB, and TNUSRB',
      'Reflected in all notification eligibility matrices as statutory amendment to Rule 12 of TN State & Subordinate Services Rules',
      'Destitute Widows and Ex-Servicemen get proportionate age relaxation benefits'
    ],
    coreClausesTa: [
      'TNPSC, ஆசிரியர் தேர்வு வாரியம் (TRB), மருத்துவப் பணியாளர் வாரியம் (MRB), சீருடைப் பணியாளர் வாரியம் (TNUSRB) அனைத்திற்கும் பொருந்தும்',
      'தமிழ்நாடு மாநில மற்றும் சார்நிலைப் பணிகள் விதிகள் விதி 12-ல் சட்டத்திருத்தமாக இணைக்கப்பட்டது',
      'ஆதரவற்ற விதவைகள் மற்றும் முன்னாள் ராணுவத்தினருக்கு உரிய கூடுதல் வயதுச் சலுகைகள் தொடரும்'
    ],
    officialCitation: 'G.O. Ms. No. 91, Human Resources Management (S) Department, dated 13.09.2021.',
    isHighAlert: false,
    gazetteOrderNo: 'G.O. Ms. No. 91 HRM'
  },
  {
    id: 'pr-omr-counting-buffer-time',
    bulletinType: 'PRESS_RELEASE',
    referenceNumber: 'செய்தி வெளியீடு எண்: 22/2023 / Press Release No. 22/2023',
    issueDate: '2023-04-18',
    issuingAuthorityEn: 'Controller of Examinations, TNPSC, Chennai-03',
    issuingAuthorityTa: 'தேர்வுக் கட்டுப்பாட்டு அலுவலர், தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம், சென்னை-03',
    targetExams: ['Group 1', 'Group 2/2A', 'Group 4', 'All Objective OMR Exams'],
    titleEn: 'Allocation of 15 Minutes Additional Time (1:00 PM to 1:15 PM) for OMR Column IV Counting',
    titleTa: 'OMR பகுதி IV எண்ணிக்கை மற்றும் இடது கை கட்டைவிரல் ரேகைக்கு கூடுதல் 15 நிமிடங்கள் ஒதுக்கீடு',
    summaryEn: 'TNPSC officially granted 15 minutes dedicated time after the examination bell (1:00 PM to 1:15 PM) exclusively for candidates to count shaded circles and affix Left Thumbprint in Box 3.',
    summaryTa: 'தேர்வு முடிந்த பிறகு பிற்பகல் 1:00 மணி முதல் 1:15 மணி வரை 15 நிமிடங்கள் கூடுதல் நேரம் வழங்கப்பட்டு, A, B, C, D, E வட்டங்களின் எண்ணிக்கை மற்றும் கைரேகை பதிவு செய்ய அனுமதிக்கப்பட்டது.',
    statutoryImpactEn: 'Candidates must not solve questions between 1:00 PM and 1:15 PM; invigilators supervise tally calculation. Discrepancies between tally and bubbles deduct 2 marks.',
    statutoryImpactTa: '1:00 மணி முதல் 1:15 மணி வரை வினாக்களுக்கு விடையளிக்கக் கூடாது; எண்ணிக்கை மற்றும் கட்டைவிரல் ரேகை மட்டுமே இடப்பட வேண்டும். எண்ணிக்கையில் முரண்பாடு இருப்பின் 2 மதிப்பெண் கழிக்கப்படும்.',
    coreClausesEn: [
      'Side 2 Column IV counts of A, B, C, D, and E must match total 200 questions',
      'Option E count must accurately reflect unattempted questions',
      'Left Thumbprint must be affixed in Box 3 in the presence of Room Invigilator'
    ],
    coreClausesTa: [
      'பகுதி-IV-ல் உள்ள A, B, C, D, E வட்டங்களின் கூடுதல் கூட்டுத்தொகை சரியாக 200 என வர வேண்டும்',
      'விடை தெரியாத வினாக்களுக்கு குறிக்கப்பட்ட E வட்டங்களின் எண்ணிக்கை துல்லியமாக இருக்க வேண்டும்',
      'அறை கண்காணிப்பாளர் முன்னிலையில் கட்டம் 3-ல் இடது கை கட்டைவிரல் ரேகையைப் பதிக்க வேண்டும்'
    ],
    officialCitation: 'TNPSC Press Release No. 22/2023 & Section 17 of Instructions to Candidates.',
    isHighAlert: true
  },
  {
    id: 'pr-online-key-challenge-7days',
    bulletinType: 'PRESS_RELEASE',
    referenceNumber: 'செய்தி வெளியீடு எண்: 45/2023 / Press Release No. 45/2023',
    issueDate: '2023-07-29',
    issuingAuthorityEn: 'Controller of Examinations, TNPSC',
    issuingAuthorityTa: 'தேர்வுக் கட்டுப்பாட்டு அலுவலர், தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம்',
    targetExams: ['Group 1', 'Group 2', 'Group 4', 'All Prelims / Objective Exams'],
    titleEn: 'Strict 7-Day Window for Online Tentative Key Objections via Candidate Dashboard',
    titleTa: 'விடைக்குறிப்பு ஆட்சேபனைகளை இணைய வழியில் பதிவு செய்ய 7 நாட்கள் மட்டுமே கால அவகாசம்',
    summaryEn: 'Reiterates that tentative answer key challenges are entertained ONLY through the designated online window within 7 days from key publication with textbook page evidence.',
    summaryTa: 'தேர்வாணைய இணையதளத்தில் தற்காலிக விடைக்குறிப்பு வெளியிடப்பட்ட 7 நாட்களுக்குள் ஆன்லைன் வாயிலாக மட்டுமே ஆதாரத்துடன் ஆட்சேபனை தெரிவிக்க முடியும்.',
    statutoryImpactEn: 'Objections submitted via Post, Email, or Hand Delivery are REJECTED summarily without consideration. Expert committee decision on final key is absolute and binding.',
    statutoryImpactTa: 'அஞ்சல், மின்னஞ்சல் அல்லது நேரடியாக அளிக்கப்படும் மனுக்கள் பரிசீலனையின்றி நிராகரிக்கப்படும். வல்லுநர் குழுவின் இறுதி விடைக்குறிப்பே இறுதியானது.',
    coreClausesEn: [
      'Only standard TNSCERT / NCERT / Government Gazettes accepted as legitimate authority',
      'Guides and private coaching materials have zero evidentiary value',
      'Final answer keys are finalized by Expert Committee prior to evaluation'
    ],
    coreClausesTa: [
      'தமிழ்நாடு பாடநூல் கழக (TNSCERT) நூல்கள் மற்றும் அரசு அரசிதழ்கள் மட்டுமே ஆதாரமாக ஏற்கப்படும்',
      'தனியார் பயிற்சி மைய கையேடுகள் மற்றும் வழிகாட்டிகள் ஆதாரமாக ஏற்கப்படாது',
      'மதிப்பீட்டிற்கு முன்னதாகவே பாட வல்லுநர் குழுவால் இறுதி விடைக்குறிப்பு இறுதி செய்யப்படும்'
    ],
    officialCitation: 'TNPSC Instructions to Candidates Clause 19(b) & Press Release No. 45/2023.',
    isHighAlert: false
  },
  {
    id: 'pr-group4-vacancy-addendum',
    bulletinType: 'CORRIGENDUM_ADDENDUM',
    referenceNumber: 'Addendum Notification No. 01A/2024 / கூடுதல் அறிவிக்கை',
    issueDate: '2024-06-15',
    issuingAuthorityEn: 'Secretary, Tamil Nadu Public Service Commission',
    issuingAuthorityTa: 'செயலாளர், தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம்',
    targetExams: ['Group 4', 'VAO', 'Junior Assistant', 'Bill Collector', 'Typist'],
    titleEn: 'Group 4 Combined Civil Services IV Vacancy Addendum & Revised Department Distribution',
    titleTa: 'குரூப் 4 ஒருங்கிணைந்த குடிமைப் பணிகள் IV காலிப்பணியிட கூடுதல் அறிவிக்கை & ஒதுக்கீடு',
    summaryEn: 'Notified additional vacancies across Revenue, Rural Development, Commercial Taxes, and Judiciary departments, taking total vacancies beyond initial estimate.',
    summaryTa: 'வருவாய்த்துறை, ஊரக வளர்ச்சித்துறை, வணிகவரித்துறை மற்றும் நீதித்துறையில் கூடுதல் காலிப்பணியிடங்கள் சேர்க்கப்பட்டு அறிவிக்கை வெளியிடப்பட்டது.',
    statutoryImpactEn: 'Expanded communal roster turns for MBC/DC, BC, SC, and DW candidates, resulting in revised cutoff projections across counseling phases.',
    statutoryImpactTa: 'காலிப்பணியிடங்கள் அதிகரித்ததால் கலந்தாய்வு நிலைகளில் அனைத்து சமூகப் பிரிவினருக்குமான கட்-ஆப் மதிப்பெண்கள் சாதகமாக அமைந்தன.',
    coreClausesEn: [
      'Additional VAO vacancies incorporated in Salem, Thanjavur, and Tirunelveli revenue districts',
      'Typist and Steno-Typist posts updated with specific technical qualification requirements',
      'Certificate verification shortlist expanded in the ratio of 1:3 for counseling'
    ],
    coreClausesTa: [
      'சேலம், தஞ்சாவூர், திருநெல்வேலி வருவாய் மாவட்டங்களில் கூடுதல் கிராம நிர்வாக அலுவலர் இடங்கள்',
      'தட்டச்சர் மற்றும் சுருக்கெழுத்தர் பதவிகளுக்கு தொழில்நுட்பத் தகுதி சான்றுகள் கட்டாயம்',
      'சான்றிதழ் சரிபார்ப்பிற்கு 1:3 என்ற விகிதத்தில் விண்ணப்பதாரர்கள் அழைக்கப்படுவர்'
    ],
    officialCitation: 'TNPSC Addendum Notification No. 01A/2024, dated 15.06.2024.',
    isHighAlert: true
  }
];

export const TNPSC_MYTH_VS_FACTS: MythVsFactItem[] = [
  {
    id: 'myth-pen-color',
    mythEn: 'You can use dark blue ballpoint pen or 2B pencil if your black pen runs out of ink.',
    mythTa: 'கருப்பு மை பேனா தீர்ந்துவிட்டால், அடர் நீல நிற பால்பாயிண்ட் பேனா அல்லது 2B பென்சிலைப் பயன்படுத்தலாம்.',
    factEn: 'STRICTLY PROHIBITED. TNPSC Rule 17 mandates that ONLY Black Ballpoint Pen is permitted. Shading with blue pen, gel pen, or pencil incurs a mandatory penalty of 5 MARKS or outright invalidation.',
    factTa: 'முற்றிலும் தவறு! TNPSC விதி 17-ன் படி கருப்பு நிற பால்பாயிண்ட் பேனாவை மட்டுமே பயன்படுத்த வேண்டும். நீல மை அல்லது பென்சிலில் குறித்தால் 5 மதிப்பெண்கள் அபராதமாகக் கழிக்கப்படும் அல்லது விடைத்தாள் செல்லாததாக்கப்படும்.',
    officialSourceEn: 'TNPSC Instructions to Candidates, Clause 17(b)(i)',
    officialSourceTa: 'தேர்வாணைய அறிவுரைகள், விதி 17(b)(i)',
    severity: 'MARK_PENALTY',
    category: 'OMR_RULES'
  },
  {
    id: 'myth-pstm-intermittent',
    mythEn: 'If a candidate studied 1st to 10th standard in English medium but completed 11th, 12th, and College in Tamil medium, they can claim 20% PSTM quota.',
    mythTa: '1 முதல் 10 வரை ஆங்கில வழியிலும், 11, 12 மற்றும் கல்லூரியை தமிழ் வழியிலும் படித்தால் 20% PSTM ஒதுக்கீட்டைப் பெறலாம்.',
    factEn: 'TOTAL FALSEHOOD. Under TN Act 30 of 2020 & G.O. Ms. No. 82 P&AR, the candidate MUST have studied in Tamil medium CONTINUOUSLY from 1st Standard up to the prescribed qualification. Studying even one year in English forfeits PSTM entirely.',
    factTa: 'முற்றிலும் பொய்! தமிழ்நாடு சட்டம் 30/2020 மற்றும் அரசாணை 82-ன் படி, 1-ஆம் வகுப்பு முதல் நிர்ணயிக்கப்பட்ட தகுதி வரை ஒரு வகுப்புக் கூட விடுபடாமல் தமிழிலேயே படித்திருக்க வேண்டும். இடையில் ஆங்கில வழியில் படித்தால் PSTM ஒதுக்கீடு முழுமையாக ரத்தாகும்.',
    officialSourceEn: 'Tamil Nadu Act No. 30 of 2020 & G.O. Ms. No. 82 P&AR',
    officialSourceTa: 'தமிழ்நாடு சட்டம் எண் 30/2020 & அரசாணை எண் 82 P&AR',
    severity: 'DISQUALIFICATION_RISK',
    category: 'RESERVATION_PSTM'
  },
  {
    id: 'myth-st-tahsildar',
    mythEn: 'A Scheduled Tribe (ST) certificate issued by the Taluk Tahsildar with digital signature is valid for TNPSC Certificate Verification.',
    mythTa: 'வட்ட வட்டாட்சியர் டிஜிட்டல் கையொப்பமிட்டு வழங்கிய பழங்குடியினர் (ST) சான்றிதழ் TNPSC சரிபார்ப்பிற்கு போதுமானது.',
    factEn: 'FATAL TRAP. As held by the Supreme Court in Kumari Madhuri Patil (1994), Tahsildars have ZERO jurisdiction to issue ST certificates. Only Revenue Divisional Officer (RDO) / Sub-Collector can issue it. An ST certificate signed by a Tahsildar is rejected outright and treated as General Category.',
    factTa: 'ஆபத்தான தவறு! குமாரி மாதுரி பாட்டீல் (1994) உச்ச நீதிமன்றத் தீர்ப்பின்படி, ST சான்றிதழை வட்டாட்சியர் வழங்க சட்டப்படி அதிகாரமில்லை. RDO அல்லது சார் ஆட்சியர் மட்டுமே வழங்க முடியும். வட்டாட்சியர் சான்று சமர்ப்பித்தால் ST தகுதி ரத்தாகி பொதுப் பிரிவாக மாற்றப்படும்.',
    officialSourceEn: 'Supreme Court Ruling (Kumari Madhuri Patil vs Addl Commissioner 1994)',
    officialSourceTa: 'உச்ச நீதிமன்றத் தீர்ப்பு (மாதுரி பாட்டீல் வழக்கு 1994)',
    severity: 'DISQUALIFICATION_RISK',
    category: 'INTERVIEW_CV'
  },
  {
    id: 'myth-option-e-unattempted',
    mythEn: 'Leaving unknown questions unshaded is harmless because there is no negative marking in TNPSC Prelims.',
    mythTa: 'TNPSC முதல்நிலைத் தேர்வில் நெகட்டிவ் மார்க் இல்லாததால், விடை தெரியாத கேள்விகளுக்கு வட்டம் இடாமல் காலியாக விடலாம்.',
    factEn: 'DANGEROUS MISTAKE. For every unattempted question where Option \'E\' is not shaded, TNPSC imposes a mandatory penalty deduction of 2 MARKS under Section 17(c). Leaving just 5 questions blank results in a loss of 10 marks!',
    factTa: 'மிகப் பெரிய தவறு! விடை தெரியாத கேள்விகளுக்கு ‘E’ வட்டத்தைக் குறிக்காமல் காலியாக விட்டால், தேர்வாணைய விதி 17(c)-ன் படி ஒவ்வொரு வினாவிற்கும் 2 மதிப்பெண்கள் அபராதமாகக் கழிக்கப்படும்! 5 கேள்விகளை விட்டால் 10 மதிப்பெண்கள் பறிபோகும்!',
    officialSourceEn: 'TNPSC Instructions to Candidates Clause 17(c)',
    officialSourceTa: 'தேர்வாணைய விண்ணப்பதாரர் அறிவுரைகள் விதி 17(c)',
    severity: 'MARK_PENALTY',
    category: 'OMR_RULES'
  },
  {
    id: 'myth-destitute-widow-vao',
    mythEn: 'A Destitute Widow Certificate issued by a Village Administrative Officer (VAO) or Tahsildar is valid for claiming reservation benefits.',
    mythTa: 'கிராம நிர்வாக அலுவலர் (VAO) அல்லது வட்டாட்சியர் அளித்த ஆதரவற்ற விதவைச் சான்றிதழ் இடஒதுக்கீடு பெற போதுமானது.',
    factEn: 'REJECTED AT CV. In Tamil Nadu, only the Revenue Divisional Officer (RDO) / Sub-Collector possesses statutory authority to issue a Destitute Widow Certificate. Annual income must not exceed ₹48,000.',
    factTa: 'சான்றிதழ் சரிபார்ப்பில் நிராகரிக்கப்படும்! தமிழகத்தில் ஆதரவற்ற விதவைச் சான்றிதழை வருவாய் கோட்டாட்சியர் (RDO) மட்டுமே வழங்க முடியும். ஆண்டு வருமானம் ₹48,000-க்கு மிகாமல் இருக்க வேண்டும்.',
    officialSourceEn: 'G.O. Ms. No. 395 P&AR Department & TNPSC Rule 12(d)',
    officialSourceTa: 'அரசாணை எண் 395 P&AR துறை & TNPSC விதி 12(d)',
    severity: 'DISQUALIFICATION_RISK',
    category: 'ELIGIBILITY_AGE'
  },
  {
    id: 'myth-answer-key-post',
    mythEn: 'Answer key challenges can be sent directly by registered post with book xerox copies to the TNPSC Controller of Examinations.',
    mythTa: 'விடைக்குறிப்பு ஆட்சேபனைகளை புத்தக ஜெராக்ஸ் ஆதாரங்களுடன் தேர்வுக் கட்டுப்பாட்டு அலுவலருக்கு பதிவுத் தபாலில் அனுப்பலாம்.',
    factEn: 'SUMMARY REJECTION. TNPSC explicitly notifies that representations by post, email, or in person are discarded without review. Objections MUST be lodged strictly through the candidate\'s online portal login within 7 days.',
    factTa: 'பரிசீலனையின்றி நிராகரிக்கப்படும்! அஞ்சல், மின்னஞ்சல் அல்லது நேரடியாக அளிக்கப்படும் கடிதங்கள் குப்பையில் போடப்படும். 7 நாட்களுக்குள் ஆன்லைன் போர்ட்டல் மூலம் மட்டுமே சமர்ப்பிக்க வேண்டும்.',
    officialSourceEn: 'TNPSC Examination Press Release & Clause 19',
    officialSourceTa: 'தேர்வாணைய செய்தி வெளியீடு & விதி 19',
    severity: 'CRITICAL_MISCONCEPTION',
    category: 'ANSWER_KEY'
  }
];
