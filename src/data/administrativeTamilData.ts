/**
 * ASPIRE1 — OFFICIAL ADMINISTRATIVE TAMIL GLOSSARY & GENERAL TAMIL 100/100 RULES
 *
 * Official repository of:
 * 1. Tamil Nadu Government Official Administrative Terms (ஆட்சிச்சொல் அகராதி)
 * 2. High-Yield General Tamil Grammar Trap Rules (வல்லினம் மிகும்/மிகா இடங்கள், மரபுச் சொற்கள், சந்திப்பிழை)
 * Tested frequently in TNPSC Group 1, Group 2/2A, and Group 4 General Tamil.
 */

export interface AdministrativeTermItem {
  id: string;
  englishTerm: string;
  tamilTerm: string;
  departmentCategory: 'General Administration' | 'Finance & Revenue' | 'Judiciary & Law' | 'Personnel & Service Rules' | 'Secretariat';
  exampleUsageEn: string;
  exampleUsageTa: string;
  pyqFrequency: string;
}

export interface GrammarRuleItem {
  id: string;
  ruleCategory: 'வல்லினம் மிகும் இடங்கள்' | 'வல்லினம் மிகா இடங்கள்' | 'மரபுச் சொற்கள்' | 'ஒருமை - பன்மை மரபு' | 'பிரித்தெழுதுக / சேர்த்தெழுதுக';
  ruleTitleTa: string;
  ruleTitleEn: string;
  ruleExplanationTa: string;
  ruleExplanationEn: string;
  correctExamples: string[];
  incorrectTrapExamples: string[];
  examinerTrapTipTa: string;
}

export const ADMINISTRATIVE_TERMS_VAULT: AdministrativeTermItem[] = [
  {
    id: 'adm-1',
    englishTerm: 'Gazette',
    tamilTerm: 'அரசிதழ்',
    departmentCategory: 'General Administration',
    exampleUsageEn: 'Official Notification published in the Tamil Nadu Government Gazette.',
    exampleUsageTa: 'தமிழ்நாடு அரசு அரசிதழில் வெளியிடப்பட்ட அதிகாரப்பூர்வ அறிவிக்கை.',
    pyqFrequency: '2024 Group 4, 2022 Group 2',
  },
  {
    id: 'adm-2',
    englishTerm: 'Notification',
    tamilTerm: 'அறிவிக்கை',
    departmentCategory: 'General Administration',
    exampleUsageEn: 'The Commission issued an official notification for Group 2 recruitment.',
    exampleUsageTa: 'தேர்வாணையம் குரூப் 2 பணிக்கான அதிகாரப்பூர்வ அறிவிக்கையை வெளியிட்டது.',
    pyqFrequency: '2023 Group 2A, 2019 Group 4',
  },
  {
    id: 'adm-3',
    englishTerm: 'Quorum',
    tamilTerm: 'குறைந்தபட்ச உறுப்பினரளவு (அல்லது) குறைவெண்',
    departmentCategory: 'General Administration',
    exampleUsageEn: 'The Legislative Assembly requires a quorum of one-tenth of total membership.',
    exampleUsageTa: 'சட்டப்பேரவை நடவடிக்கைகளை நடத்த மொத்த உறுப்பினர்களில் பத்தில் ஒரு பங்கு குறைவெண் தேவைப்படுகிறது.',
    pyqFrequency: '2021 Group 1, 2024 Group 4',
  },
  {
    id: 'adm-4',
    englishTerm: 'Probation',
    tamilTerm: 'தகுதிகாண் பருவம்',
    departmentCategory: 'Personnel & Service Rules',
    exampleUsageEn: 'Every direct recruit shall be on probation for a period of two years within a continuous period of three years.',
    exampleUsageTa: 'நேரடி நியமனம் பெறும் ஒவ்வொரு பணியாளரும் மூன்று ஆண்டுக் காலத்திற்குள் இரண்டு ஆண்டுகள் தகுதிகாண் பருவத்தை முடிக்க வேண்டும்.',
    pyqFrequency: '2022 Group 2, 2024 Group 1',
  },
  {
    id: 'adm-5',
    englishTerm: 'Substantive Post',
    tamilTerm: 'நிலைத்த பதவி',
    departmentCategory: 'Personnel & Service Rules',
    exampleUsageEn: 'An officer confirmed in a post holds a substantive post in government service.',
    exampleUsageTa: 'பணியில் வரன்முறைப்படுத்தப்பட்ட அலுவலர் அரசுப் பணியில் ஒரு நிலைத்த பதவியை வகிக்கிறார்.',
    pyqFrequency: '2022 Group 4',
  },
  {
    id: 'adm-6',
    englishTerm: 'Lien',
    tamilTerm: 'பற்றுரிமை',
    departmentCategory: 'Personnel & Service Rules',
    exampleUsageEn: 'A government servant retains lien on their permanent post when sent on foreign service.',
    exampleUsageTa: 'அரசு ஊழியர் அயற்பணியில் செல்லும் போது தமது நிரந்தரப் பதவியின் மீதான பற்றுரிமையைத் தக்க வைத்துக் கொள்கிறார்.',
    pyqFrequency: '2023 Group 3',
  },
  {
    id: 'adm-7',
    englishTerm: 'Deputation',
    tamilTerm: 'அயற்பணி / அயற்பணி நியமனம்',
    departmentCategory: 'Personnel & Service Rules',
    exampleUsageEn: 'The officer was posted on deputation to the election department.',
    exampleUsageTa: 'அந்த அலுவலர் தேர்தல் துறைக்கு அயற்பணியில் நியமிக்கப்பட்டார்.',
    pyqFrequency: '2024 Group 4',
  },
  {
    id: 'adm-8',
    englishTerm: 'Affidavit',
    tamilTerm: 'உறுதிமொழி ஆவணம் / ஆணை உறுதி ஆவணம்',
    departmentCategory: 'Judiciary & Law',
    exampleUsageEn: 'Candidates must submit a sworn affidavit during certificate verification.',
    exampleUsageTa: 'சான்றிதழ் சரிபார்ப்பின் போது விண்ணப்பதாரர்கள் உறுதிமொழி ஆவணத்தைச் சமர்ப்பிக்க வேண்டும்.',
    pyqFrequency: '2019 Group 4, 2022 Group 2',
  },
  {
    id: 'adm-9',
    englishTerm: 'Ordinance',
    tamilTerm: 'அவசரச் சட்டம்',
    departmentCategory: 'Judiciary & Law',
    exampleUsageEn: 'The Governor promulgated an ordinance under Article 213 of the Constitution.',
    exampleUsageTa: 'அரசியலமைப்புச் சரத்து 213-ன் கீழ் ஆளுநர் அவசரச் சட்டத்தைப் பிறப்பித்தார்.',
    pyqFrequency: '2021 Group 1, 2024 Group 4',
  },
  {
    id: 'adm-10',
    englishTerm: 'Resolution',
    tamilTerm: 'தீர்மானம்',
    departmentCategory: 'Secretariat',
    exampleUsageEn: 'The cabinet passed a unanimous resolution to allocate budget funds.',
    exampleUsageTa: 'நிதி ஒதுக்கீடு செய்ய அமைச்சரவை ஒருமனதாகத் தீர்மானம் நிறைவேற்றியது.',
    pyqFrequency: '2022 Group 2',
  },
  {
    id: 'adm-11',
    englishTerm: 'Adjournment',
    tamilTerm: 'ஒத்திவைப்பு',
    departmentCategory: 'Secretariat',
    exampleUsageEn: 'The Speaker ordered the adjournment of the house sine die.',
    exampleUsageTa: 'சபாநாயகர் அவையை தேதி குறிப்பிடாமல் ஒத்திவைக்க உத்தரவிட்டார்.',
    pyqFrequency: '2021 Group 1',
  },
  {
    id: 'adm-12',
    englishTerm: 'Injunction',
    tamilTerm: 'இடைக்காலத் தடையாணை',
    departmentCategory: 'Judiciary & Law',
    exampleUsageEn: 'The High Court issued an interim injunction restraining the action.',
    exampleUsageTa: 'உயர்நீதிமன்றம் அந்த நடவடிக்கைக்கு இடைக்காலத் தடையாணை பிறப்பித்தது.',
    pyqFrequency: '2023 Group 2A',
  },
];

export const GRAMMAR_TRAP_RULES_VAULT: GrammarRuleItem[] = [
  {
    id: 'grm-1',
    ruleCategory: 'வல்லினம் மிகும் இடங்கள்',
    ruleTitleTa: 'அந்த, இந்த, எந்த சுட்டு & வினாப் பெயர்களின் பின் வல்லினம் மிகும்',
    ruleTitleEn: 'Hard Consonants geminate after demonstrative words (அந்த, இந்த, எந்த)',
    ruleExplanationTa: '‘அந்த’, ‘இந்த’ எனும் சுட்டுப்பெயர்களின் பின்னரும், ‘எந்த’ எனும் வினாப்பெயரின் பின்னரும் வரும் க, ச, த, ப ஆகிய வல்லின எழுத்துகள் மிகும்.',
    ruleExplanationEn: 'Consonants (k, c, t, p) must be doubled following demonstrative markers (antha, intha, entha).',
    correctExamples: ['அந்தப் பையன்', 'இந்தக் காலம்', 'எந்தத் துறை'],
    incorrectTrapExamples: ['அந்த பையன் (தவறு)', 'இந்த காலம் (தவறு)', 'எந்த துறை (தவறு)'],
    examinerTrapTipTa: 'தேர்வாணையர் பொறி: ‘அந்த காலம்’ என க் இல்லாமல் தந்து பிழை திருத்தக் கேட்பார்கள். கட்டாயம் ‘க்’ மிக வேண்டும்.',
  },
  {
    id: 'grm-2',
    ruleCategory: 'வல்லினம் மிகும் இடங்கள்',
    ruleTitleTa: 'இரண்டாம் வேற்றுமை உருபு ‘ஐ’ வெளிப்படும் இடங்களில் வல்லினம் மிகும்',
    ruleTitleEn: 'Hard Consonants geminate after Second Case Accusative marker ‘ஐ’',
    ruleExplanationTa: 'இரண்டாம் வேற்றுமை உருபாகிய ‘ஐ’ வெளிப்படையாக வரும் தொடர்களில் வல்லினம் மிகும்.',
    ruleExplanationEn: 'When the accusative case marker "ஐ" appears explicitly, k, c, t, p must be doubled.',
    correctExamples: ['பாடத்தைப் படி', 'வீட்டைக் கட்டு', 'மரத்தை வெட்டினான்'],
    incorrectTrapExamples: ['பாடம் படி (உருபு மறைந்து வந்தால் மிகாது)', 'வீட்டை கட்டு (தவறு)', 'மரத்தை வெட்டினான் (சரி)'],
    examinerTrapTipTa: 'தேர்வாணையர் பொறி: ‘பாடத்தை படி’ எனப் புள்ளி எழுத்து இல்லாமல் வந்தால் அது சந்திப்பிழை. ‘பாடத்தைப் படி’ என்பதே சரி.',
  },
  {
    id: 'grm-3',
    ruleCategory: 'வல்லினம் மிகா இடங்கள்',
    ruleTitleTa: 'அத்தனை, இத்தனை, எத்தனை ஆகியவற்றின் பின் வல்லினம் மிகாது',
    ruleTitleEn: 'Hard consonants DO NOT geminate after athanai, ithanai, ethanai',
    ruleExplanationTa: '‘அத்தனை’, ‘இத்தனை’, ‘எத்தனை’ ஆகிய சொற்களுக்குப் பின் வரும் வல்லினம் மிகாது. ஆனால் ‘எத்துணை’ என்ற சொல்லுக்குப் பின் மிகும்.',
    ruleExplanationEn: 'Following quantitative words (athanai, ithanai, ethanai), hard consonants do NOT double.',
    correctExamples: ['அத்தனை புத்தகங்கள்', 'இத்தனை பழங்கள்', 'எத்தனை தோழர்கள்'],
    incorrectTrapExamples: ['அத்தனைப் புத்தகங்கள் (தவறு)', 'எத்தனைப் பழங்கள் (தவறு)'],
    examinerTrapTipTa: 'தேர்வாணையர் பொறி: அத்தனைப் புத்தகங்கள் எனப் புள்ளி வைத்து தருவார்கள், அது தவறு. ஆனால் ‘எத்துணைப் பெரியது’ என வரும் போது மிகும்!',
  },
  {
    id: 'grm-4',
    ruleCategory: 'ஒருமை - பன்மை மரபு',
    ruleTitleTa: 'அன்று vs அல்ல வேறுபாடு (Singular vs Plural Negation)',
    ruleTitleEn: 'Difference between அன்று (Singular) and அல்ல (Plural)',
    ruleExplanationTa: 'ஒருமைப் பொருளுக்கு ‘அன்று’ என்பதும், பன்மைப் பொருளுக்கு ‘அல்ல’ என்பதும் வர வேண்டும்.',
    ruleExplanationEn: 'Use ‘அன்று’ for singular subjects and ‘அல்ல’ for plural subjects.',
    correctExamples: ['அது புத்தகம் அன்று (ஒருமை)', 'அவை புத்தகங்கள் அல்ல (பன்மை)', 'அவன் என் தம்பி அல்லன் (உயர்திணை ஒருமை)'],
    incorrectTrapExamples: ['அது புத்தகம் அல்ல (தவறு)', 'அவை புத்தகங்கள் அன்று (தவறு)'],
    examinerTrapTipTa: 'தேர்வாணையர் பொறி: ‘அது என் பேனா அல்ல’ என்று வினாத்தாளில் கொடுப்பார்கள். அஃறிணை ஒருமைக்கு ‘அன்று’ என்பதே சரியானது.',
  },
  {
    id: 'grm-5',
    ruleCategory: 'மரபுச் சொற்கள்',
    ruleTitleTa: 'விலங்குகள் & பறவைகளின் ஒலி மரபு (Animal Sounds)',
    ruleTitleEn: 'Traditional Tamil Animal Sounds',
    ruleExplanationTa: 'தமிழ் மரபின்படி ஒவ்வொரு விலங்குக்கும் பறவைக்கும் உரிய ஒலி மரபுச் சொற்களை மட்டுமே பயன்படுத்த வேண்டும்.',
    ruleExplanationEn: 'Prescribed classical Tamil animal onomatopoeic and sound verbs.',
    correctExamples: ['ஆந்தை அலறும்', 'காகம் கரையும்', 'குதிரை கனைக்கும்', 'மயில் அகவும்', 'சிங்கம் முழங்கும் / கெர்ச்சிக்கும்', 'நரி ஊளையிடும்'],
    incorrectTrapExamples: ['ஆந்தை கத்தும் (தவறு)', 'குதிரை கத்தும் (தவறு)', 'மயில் கூவும் (தவறு)'],
    examinerTrapTipTa: 'தேர்வாணையர் பொறி: ‘குதிரை கத்தும்’ அல்லது ‘மயில் கூவும்’ எனக் கொடுத்து பிழையான தொடரைக் கண்டறியச் சொல்வார்கள்.',
  },
];
