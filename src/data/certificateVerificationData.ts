/**
 * ASPIRE1 — OFFICIAL TNPSC CERTIFICATE VERIFICATION (CV) & ON-SCREEN CV VAULT
 *
 * Statutory documentation rules, official Annexure forms, valid issuing authorities,
 * and fatal rejection traps for TNPSC Certificate Verification (CV) and Counseling.
 */

export interface CertificateVerificationItem {
  id: string;
  nameEn: string;
  nameTa: string;
  category: 'IDENTITY_AGE' | 'EDUCATIONAL' | 'RESERVATION_COMMUNITY' | 'SPECIAL_CATEGORY' | 'TECHNICAL_SERVICE';
  mandatoryFor: string;
  officialAnnexureNumber?: string;
  issuingAuthorityEn: string;
  issuingAuthorityTa: string;
  goldenRulesEn: string[];
  goldenRulesTa: string[];
  fatalRejectionTrapsEn: string[];
  fatalRejectionTrapsTa: string[];
  specimenNoticeEn: string;
  specimenNoticeTa: string;
}

export const TNPSC_CV_CHECKLIST_DATABASE: CertificateVerificationItem[] = [
  {
    id: 'cv-sslc-dob',
    nameEn: '1. SSLC / 10th Standard Mark Sheet (DOB & Tamil Proof)',
    nameTa: '1. பத்தாம் வகுப்பு மதிப்பெண் சான்றிதழ் (பிறந்த தேதி & தமிழ் மொழி ஆதாரம்)',
    category: 'IDENTITY_AGE',
    mandatoryFor: 'All candidates without exception (அனைவருக்கும் கட்டாயம்)',
    issuingAuthorityEn: 'Tamil Nadu State Board of School Examinations / CBSE / ICSE',
    issuingAuthorityTa: 'தமிழ்நாடு அரசு தேர்வுத் துறை இயக்ககம் / சி.பி.எஸ்.இ',
    goldenRulesEn: [
      'Must clearly show Date of Birth matching the application record.',
      'Must prove candidate studied Tamil as one of the languages in Class 10 (exempts from standalone language eligibility test).',
      'Name of candidate and father/mother initial must match the Community and Degree certificates.',
    ],
    goldenRulesTa: [
      'விண்ணப்பத்தில் குறிப்பிட்ட பிறந்த தேதியும் இதில் உள்ள தேதியும் சரியாக பொருந்த வேண்டும்.',
      'பத்தாம் வகுப்பில் தமிழை ஒரு மொழிப்பாடமாகப் படித்திருக்க வேண்டும்.',
      'பெயர் மற்றும் பெற்றோர் பெயர் முதலெழுத்து பிற சான்றிதழ்களுடன் முரண்படக்கூடாது.',
    ],
    fatalRejectionTrapsEn: [
      'Discrepancy in date of birth between SSLC mark sheet and Birth Certificate without an official Gazette notification.',
      'Submitting duplicate mark sheet without police Non-Traceable Certificate (NTC) and counter-signature of DGE.',
    ],
    fatalRejectionTrapsTa: [
      'அரசிதழ் (Gazette) அறிவிக்கை இல்லாமல் பிறந்த தேதியில் மாற்றம் இருத்தல்.',
      'மதிப்பெண் சான்றிதழ் காணாமல் போனால் காவல்துறை சான்றின்றி நகல் சமர்ப்பித்தல்.',
    ],
    specimenNoticeEn: 'Upload front and reverse sides showing Subject Code 001/01 (Tamil).',
    specimenNoticeTa: 'மதிப்பெண் தாளின் முன்புறம் மற்றும் பின்புறத்தை தெளிவாக பதிவேற்ற வேண்டும்.',
  },
  {
    id: 'cv-degree-provisional',
    nameEn: '2. Under Graduate (UG) Degree / Provisional Certificate',
    nameTa: '2. இளங்கலை பட்டச் சான்றிதழ் / தற்காலிக பட்டச் சான்றிதழ்',
    category: 'EDUCATIONAL',
    mandatoryFor: 'All Group 1, Group 2 / 2A and Graduate cadre posts in Group 4',
    issuingAuthorityEn: 'UGC-recognized University / Institution',
    issuingAuthorityTa: 'பல்கலைக்கழக மானியக் குழுவால் (UGC) அங்கீகரிக்கப்பட்ட பல்கலைக்கழகங்கள்',
    goldenRulesEn: [
      'CRITICAL: The date of passing the degree (date on Provisional / Convocation) must be ON OR BEFORE the date of TNPSC notification.',
      'Must follow the 10 + 2 + 3 or 10 + 3 + 3 (Diploma) statutory academic pattern as mandated by G.O. Ms. No. 107 P&AR.',
      'Consolidated Mark Sheet (CMS) is mandatory if individual semester sheets are not uploaded.',
    ],
    goldenRulesTa: [
      'முக்கிய விதி: தேர்ச்சி பெற்ற நாள் (Date of Passing) டி.என்.பி.எஸ்.சி அறிவிக்கை நாளுக்கு முன்னதாகவோ அல்லது அன்றைய தினமாகவோ இருத்தல் வேண்டும்.',
      '10 + 2 + 3 (பள்ளி + மேல்நிலை + பட்டம்) என்ற வரிசையில் படித்திருக்க வேண்டும்.',
      'அனைத்து பருவத்தேர்வு மதிப்பெண் சான்றிதழ் அல்லது ஒட்டுமொத்த மதிப்பெண் பட்டியல் அவசியம்.',
    ],
    fatalRejectionTrapsEn: [
      'Degrees obtained in Open University (Distance Mode) directly without passing Class 10 and Class 12 are INVALID (strictly rejected under Madras HC ruling).',
      'Degree results published after the notification date, even if exams were written earlier, will lead to instant disqualification.',
    ],
    fatalRejectionTrapsTa: [
      '10 மற்றும் 12-ஆம் வகுப்பு படிக்காமல் திறந்தவெளி பல்கலைக்கழகத்தில் நேரடியாகப் பெற்ற பட்டம் செல்லாது.',
      'அறிவிக்கைக்குப் பின் தேர்வு முடிவுகள் வெளியாகி இருந்தால் தகுதி நீக்கம் செய்யப்படுவர்.',
    ],
    specimenNoticeEn: 'Degrees with Grade Point Average (CGPA) must include the official conversion formula certificate issued by the University Registrar/Controller.',
    specimenNoticeTa: 'CGPA தரப்புள்ளி உள்ளவர்கள் பல்கலைக்கழகத்தின் சதவீத மாற்றல் சான்றிதழை இணைக்க வேண்டும்.',
  },
  {
    id: 'cv-pstm-annexure',
    nameEn: '3. PSTM Certificate (Tamil Medium Reservation - 20%)',
    nameTa: '3. தமிழ் வழியில் பயின்றதற்கான சான்றிதழ் (PSTM - 20% ஒதுக்கீடு)',
    category: 'RESERVATION_COMMUNITY',
    mandatoryFor: 'Candidates claiming 20% horizontal PSTM preference quota',
    officialAnnexureNumber: 'Annexure-I (School) & Annexure-II (College)',
    issuingAuthorityEn: 'Headmaster / Principal / University Registrar / Controller of Examinations',
    issuingAuthorityTa: 'பள்ளித் தலைமை ஆசிரியர் / கல்லூரி முதல்வர் / பல்கலைக்கழகப் பதிவாளர்',
    goldenRulesEn: [
      'Under Tamil Nadu Act 30 of 2020 & G.O. Ms. No. 82 P&AR, the candidate MUST HAVE STUDIED ENTIRELY IN TAMIL MEDIUM continuously from Class 1 to Degree.',
      'Separate certificates required for each school: Class 1 to 5, Class 6 to 10, Class 11-12, and College/University.',
      'Must be strictly in the official TNPSC prescribed format (Annexure-I / II) with institution seal and counter-signature of BEO/DEO for private schools.',
    ],
    goldenRulesTa: [
      'தமிழ்நாடு சட்டம் 30/2020-ன் படி, 1-ஆம் வகுப்பு முதல் பட்டப்படிப்பு வரை முழுமையாக தமிழ் வழியிலேயே படித்திருக்க வேண்டும்.',
      'ஒவ்வொரு பள்ளிக்கும் தனித்தனி சான்றிதழ் பெற வேண்டும் (1-5, 6-10, 11-12).',
      'கட்டாயம் அரசு பரிந்துரைத்த படிவம் Annexure-I மற்றும் Annexure-II-ல் மட்டுமே இருக்க வேண்டும்.',
    ],
    fatalRejectionTrapsEn: [
      'Writing exams in Tamil while having studied in English Medium will NOT qualify as PSTM.',
      'Studying Classes 1 to 3 in English Medium and transferring to Tamil medium from Class 4 onwards renders PSTM claim VOID.',
      'Certificate without the mandatory sentence: "The medium of instruction was Tamil".',
    ],
    fatalRejectionTrapsTa: [
      'ஆங்கில வழியில் படித்துவிட்டு தமிழில் தேர்வு எழுதியவர்களுக்கு PSTM செல்லாது.',
      'தொடக்கக் கல்வியில் ஏதேனும் ஒரு வகுப்பை ஆங்கில வழியில் படித்திருந்தாலும் PSTM ரத்தாகும்.',
    ],
    specimenNoticeEn: 'Ensure the certificate clearly states the academic years (e.g. 2005–2006 to 2014–2015).',
    specimenNoticeTa: 'சான்றிதழில் பயின்ற கல்வி ஆண்டுகள் தெளிவாகக் குறிப்பிடப்பட்டிருக்க வேண்டும்.',
  },
  {
    id: 'cv-community-certificate',
    nameEn: '4. Permanent Community Certificate (e-Certificate with QR/Barcode)',
    nameTa: '4. நிரந்தர சாதிச் சான்றிதழ் (QR குறியீடுடன் கூடிய மின்-சான்றிதழ்)',
    category: 'RESERVATION_COMMUNITY',
    mandatoryFor: 'BC, BC(M), MBC/DC, SC, SC(A), and ST candidates',
    issuingAuthorityEn: 'Tahsildar / Zonal Deputy Tahsildar (BC/MBC/SC); RDO / Sub-Collector (ST category only)',
    issuingAuthorityTa: 'வட்டாட்சியர் / மண்டல துணை வட்டாட்சியர் (BC/MBC/SC); வருவாய் கோட்டாட்சியர் (ST பிரிவு மட்டும்)',
    goldenRulesEn: [
      'Community certificates issued in the name of the candidate with Father’s name/caste.',
      'ST Community Certificate MUST be issued by Revenue Divisional Officer (RDO) / Sub-Collector only.',
      'Must have digital signature or valid serial number and date.',
    ],
    goldenRulesTa: [
      'தந்தையின் சாதி மற்றும் பெயரை அடிப்படையாகக் கொண்டு சான்றிதழ் வழங்கப்பட்டிருக்க வேண்டும்.',
      'பழங்குடியினர் (ST) சான்றிதழ் கோட்டாட்சியரால் (RDO) மட்டுமே வழங்கப்பட்டிருக்க வேண்டும்.',
      'மின்-சான்றிதழ் (e-Certificate) கியூஆர் கோடுடன் இருத்தல் நலம்.',
    ],
    fatalRejectionTrapsEn: [
      'Community certificate issued with Mother’s name without legal court decree or destitute certification.',
      'ST certificate issued by Tahsildar is strictly INVALID and results in rejection of communal category.',
    ],
    fatalRejectionTrapsTa: [
      'நீதிமன்ற ஆணை இன்றி தாயின் சாதிப் பெயரில் பெறப்பட்ட சான்றிதழ் செல்லாது.',
      'வட்டாட்சியரால் வழங்கப்பட்ட ST சான்றிதழ் செல்லாது (RDO மட்டுமே செல்லுபடியாகும்).',
    ],
    specimenNoticeEn: 'Married women must NOT submit community certificates issued with Husband’s name/caste.',
    specimenNoticeTa: 'திருமணமான பெண்கள் கணவரின் பெயரில் பெறப்பட்ட சாதிச் சான்றிதழை சமர்ப்பிக்கக் கூடாது.',
  },
  {
    id: 'cv-destitute-widow',
    nameEn: '5. Destitute Widow (DW) Certificate',
    nameTa: '5. ஆதரவற்ற விதவைச் சான்றிதழ்',
    category: 'SPECIAL_CATEGORY',
    mandatoryFor: 'Candidates claiming Destitute Widow age concession and reservation',
    officialAnnexureNumber: 'Annexure-III',
    issuingAuthorityEn: 'Revenue Divisional Officer (RDO) / Sub-Collector ONLY',
    issuingAuthorityTa: 'வருவாய் கோட்டாட்சியர் (RDO) / சார் ஆட்சியர் மட்டுமே',
    goldenRulesEn: [
      'Annual family income from all sources must NOT EXCEED ₹4,000 per month (₹48,000 per annum).',
      'MUST be issued by RDO / Sub-Collector / Assistant Collector having jurisdiction.',
      'Candidate must not have remarried at the time of Certificate Verification.',
    ],
    goldenRulesTa: [
      'அனைத்து வழிகளிலுமான குடும்ப ஆண்டு வருமானம் ₹48,000-க்கு மிகாமல் இருக்க வேண்டும்.',
      'கட்டாயம் வருவாய் கோட்டாட்சியரால் (RDO) மட்டுமே வழங்கப்பட்டிருக்க வேண்டும்.',
      'மறுமணம் செய்திருக்கக் கூடாது.',
    ],
    fatalRejectionTrapsEn: [
      'FATAL TRAP: Destitute Widow certificates issued by Tahsildar or Zonal Deputy Tahsildar are REJECTED IMMEDIATELY without enquiry.',
      'Submitting general death certificate of husband instead of statutory Destitute Widow certificate.',
    ],
    fatalRejectionTrapsTa: [
      'வட்டாட்சியர் வழங்கிய ஆதரவற்ற விதவைச் சான்றிதழ் உடனடியாக நிராகரிக்கப்படும் (RDO மட்டுமே செல்லுபடியாகும்).',
      'கணவரின் இறப்புச் சான்றிதழ் மட்டுமே போதுமானது அல்ல; ஆதரவற்ற விதவைச் சான்றிதழ் கட்டாயம்.',
    ],
    specimenNoticeEn: 'Strictly check that the authority is Revenue Divisional Officer and income is below ₹48,000.',
    specimenNoticeTa: 'சான்றிதழில் வருமானம் ₹48,000-க்குள் இருப்பதும் RDO கையொப்பமும் சரிபார்க்கப்பட வேண்டும்.',
  },
  {
    id: 'cv-typewriting-shorthand',
    nameEn: '6. Technical Qualification Certificates (Typewriting / Shorthand / COA)',
    nameTa: '6. தொழில்நுட்ப சான்றிதழ்கள் (தட்டச்சு / சுருக்கெழுத்து / கணினி பயிற்சி COA)',
    category: 'TECHNICAL_SERVICE',
    mandatoryFor: 'Typist & Steno-Typist Grade III posts in Group 4 / Secretariat',
    issuingAuthorityEn: 'Department of Technical Education (DOTE), Government of Tamil Nadu',
    issuingAuthorityTa: 'தொழில்நுட்பக் கல்வி இயக்ககம் (DOTE), தமிழ்நாடு அரசு',
    goldenRulesEn: [
      'English & Tamil Typewriting Higher / Lower grades as stipulated in notification.',
      'For preferential selection: Both English Higher & Tamil Higher grants top rank.',
      'Computer on Office Automation (COA) certificate by DOTE or authorized diploma must be completed within probation period if not held at entry.',
    ],
    goldenRulesTa: [
      'தமிழ் மற்றும் ஆங்கிலம் தட்டச்சு முதுநிலை / இளநிலை அரசு சான்றிதழ்.',
      'முன்னுரிமைக்கு: தமிழ் மற்றும் ஆங்கிலம் இரண்டிலும் முதுநிலை தேர்ச்சி பெற்றிருப்பது கூடுதல் பலன்.',
      'DOTE வழங்கும் அலுவலக கணினி தானியக்க (COA) சான்றிதழ்.',
    ],
    fatalRejectionTrapsEn: [
      'Private institute typing certificates without DOTE Government Board examination pass mark.',
      'Certificates where the examination result was declared after the date of notification.',
    ],
    fatalRejectionTrapsTa: [
      'அரசு தொழில்நுட்ப தேர்வு வாரியத்தால் அங்கீகரிக்கப்படாத தனியார் மைய சான்றிதழ்கள் செல்லாது.',
    ],
    specimenNoticeEn: 'Verify registration number on DOTE GTE certificate with Government gazette result.',
    specimenNoticeTa: 'தொழில்நுட்பக் கல்வி இயக்கக பதிவு எண் சரியாக இருப்பதை உறுதி செய்யவும்.',
  },
  {
    id: 'cv-noc-service',
    nameEn: '7. No Objection Certificate (NOC) for Employed Candidates',
    nameTa: '7. அரசுப் பணியில் உள்ளோருக்கான தடையில்லாச் சான்றிதழ் (NOC)',
    category: 'TECHNICAL_SERVICE',
    mandatoryFor: 'Candidates currently employed in Central / State Govt / Local Bodies / PSUs',
    officialAnnexureNumber: 'Annexure-V',
    issuingAuthorityEn: 'Appointing Authority / Head of Department (HOD)',
    issuingAuthorityTa: 'பணி நியமன அலுவலர் / துறைத் தலைவர்',
    goldenRulesEn: [
      'Candidate must have formally informed the employer before or at the time of applying to TNPSC.',
      'NOC must state that no disciplinary action or vigilance enquiry is pending.',
    ],
    goldenRulesTa: [
      'தேர்வுக்கு விண்ணப்பிக்கும் போதே சம்பந்தப்பட்ட துறைக்கு எழுத்துப்பூர்வ தகவல் தெரிவித்திருக்க வேண்டும்.',
      'ஒழுங்கு நடவடிக்கை ஏதும் நிலுவையில் இல்லை என சான்றளிக்கப்பட வேண்டும்.',
    ],
    fatalRejectionTrapsEn: [
      'Concealing existing government service in application leads to criminal action and debarment.',
    ],
    fatalRejectionTrapsTa: [
      'அரசுப் பணியில் இருப்பதை மறைத்து விண்ணப்பித்தால் தகுதி நீக்கம் மற்றும் தேர்வாணையத்தால் தடை (Debar) செய்யப்படும்.',
    ],
    specimenNoticeEn: 'Must be produced at the time of Certificate Verification without exception.',
    specimenNoticeTa: 'சான்றிதழ் சரிபார்ப்பின் போது அசல் NOC சமர்ப்பிக்கப்பட வேண்டும்.',
  },
];
