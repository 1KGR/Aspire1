/**
 * Aspire1 — Tamil Nadu Statutory Commissions & Constitutional Watchdogs
 * 
 * Statutory & Academic Alignment:
 * - TNPSC Preliminary & Mains: Unit 5 (Indian Polity - Constitutional & Non-Constitutional Bodies)
 * - Unit 9 (Development Administration in TN - Political & Administrative Governance)
 * - TNSCERT Samacheer Kalvi 10th & 12th Political Science
 * - Official TN Government Acts, Manuals & Gazettes
 */

export interface StatutoryCommission {
  id: string;
  nameEn: string;
  nameTa: string;
  statutoryType: 'Constitutional' | 'Statutory' | 'Quasi-Judicial';
  legalSourceEn: string;
  legalSourceTa: string;
  headquartersEn: string;
  headquartersTa: string;
  compositionEn: string;
  compositionTa: string;
  appointmentCommitteeEn: string;
  appointmentCommitteeTa: string;
  removalAuthorityEn: string;
  removalAuthorityTa: string;
  keyFunctionsEn: string[];
  keyFunctionsTa: string[];
  highYieldTrapEn: string;
  highYieldTrapTa: string;
}

export interface CommissionQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
}

export const TN_STATUTORY_COMMISSIONS: StatutoryCommission[] = [
  {
    id: 'comm-shrc',
    nameEn: 'Tamil Nadu State Human Rights Commission (TNSHRC)',
    nameTa: 'தமிழ்நாடு மாநில மனித உரிமைகள் ஆணையம்',
    statutoryType: 'Statutory',
    legalSourceEn: 'Protection of Human Rights Act, 1993 (Section 21) — Constituted on April 17, 1997.',
    legalSourceTa: 'மனித உரிமைகள் பாதுகாப்புச் சட்டம், 1993 (பிரிவு 21) — ஏப்ரல் 17, 1997-ல் அமைக்கப்பட்டது.',
    headquartersEn: 'Greenways Road, R.A. Puram, Chennai',
    headquartersTa: 'கிரீன்வேஸ் சாலை, ஆர்.ஏ. புரம், சென்னை',
    compositionEn: 'Chairperson (former Chief Justice or Judge of High Court) + 2 Members (one serving/retired HC Judge or District Judge with 7 yrs exp + one human rights expert).',
    compositionTa: 'தலைவர் (உயர் நீதிமன்ற தலைமை நீதிபதி அல்லது நீதிபதியாக இருந்தவர்) + 2 உறுப்பினர்கள் (ஒரு நீதிபதி + மனித உரிமை அறிஞர்).',
    appointmentCommitteeEn: 'Governor appoints on recommendation of Committee: Chief Minister (Head), Speaker of Legislative Assembly, Minister in charge of Home, and Leader of the Opposition.',
    appointmentCommitteeTa: 'ஆளுநர் நியமனம் செய்கிறார்; பரிந்துரை குழு: முதல்வர் (தலைவர்), சபாநாயகர், உள்துறை அமைச்சர், எதிர்க்கட்சித் தலைவர்.',
    removalAuthorityEn: 'PRESIDENT OF INDIA ONLY (Not the Governor), after inquiry by the Supreme Court on grounds of proved misbehaviour or incapacity.',
    removalAuthorityTa: 'குடியரசுத் தலைவர் மட்டுமே நீக்க முடியும் (ஆளுநரால் முடியாது); உச்ச நீதிமன்ற விசாரணைக்குப் பின்னரே நீக்கம்.',
    keyFunctionsEn: [
      'Inquires into human rights violations committed by state public servants under State List (List II) and Concurrent List (List III).',
      'Cannot inquire into any matter after the expiry of ONE YEAR from the date of alleged human rights violation.',
      'Has civil court powers (summoning witnesses, discovery of documents, receiving affidavit evidence).',
      'Recommendations are advisory; state government must report action taken within one month.',
    ],
    keyFunctionsTa: [
      'மாநிலப் பட்டியல் மற்றும் பொதுப் பட்டியலில் உள்ள துறைகளில் அரசு ஊழியர்களால் மனித உரிமை மீறல்களை விசாரித்தல்.',
      'சம்பவம் நிகழ்ந்த ஓராண்டுக்குள் மட்டுமே புகாரை விசாரணைக்கு எடுத்துக்கொள்ள முடியும் (ஓராண்டு கால வரம்பு).',
      'சிவில் நீதிமன்ற அதிகாரங்கள் (சாட்சிகளை அழைத்தல், ஆவணங்களை கோருதல்).',
      'பரிந்துரைகள் ஆலோசனைக் குணம் கொண்டவை; அரசு 1 மாதத்திற்குள் எடுக்கப்பட்ட நடவடிக்கை அறிக்கையை சமர்ப்பிக்க வேண்டும்.',
    ],
    highYieldTrapEn: 'Frequent TNPSC Trap: Although appointed by the Governor, the Chairperson and Members can be removed ONLY BY THE PRESIDENT OF INDIA.',
    highYieldTrapTa: 'முக்கிய தேர்வு பொறி: ஆளுநரால் நியமிக்கப்பட்டாலும், தலைவரை நீக்கும் அதிகாரம் குடியரசுத் தலைவருக்கு மட்டுமே உண்டு.',
  },
  {
    id: 'comm-tnsic',
    nameEn: 'Tamil Nadu State Information Commission (TNSIC)',
    nameTa: 'தமிழ்நாடு மாநில தகவல் ஆணையம்',
    statutoryType: 'Statutory',
    legalSourceEn: 'Right to Information Act, 2005 (Section 15) — Constituted on October 7, 2005.',
    legalSourceTa: 'தகவல் அறியும் உரிமைச் சட்டம், 2005 (பிரிவு 15) — அக்டோபர் 7, 2005-ல் அமைக்கப்பட்டது.',
    headquartersEn: 'Panagal Maligai, Saidapet, Chennai',
    headquartersTa: 'பனகல் மாளிகை, சைதாப்பேட்டை, சென்னை',
    compositionEn: 'State Chief Information Commissioner (SCIC) and up to 10 State Information Commissioners (SICs).',
    compositionTa: 'மாநில தலைமை தகவல் ஆணையர் (SCIC) மற்றும் 10 உறுப்பினர்களுக்கு மிகாத தகவல் ஆணையர்கள்.',
    appointmentCommitteeEn: 'Governor appoints on recommendation of Committee: Chief Minister (Chairperson), Leader of the Opposition, and one Cabinet Minister nominated by the CM.',
    appointmentCommitteeTa: 'ஆளுநர் நியமனம்; தேர்வுக் குழு: முதலமைச்சர் (தலைவர்), எதிர்க்கட்சித் தலைவர், முதல்வர் பரிந்துரைக்கும் ஓர் அமைச்சர்.',
    removalAuthorityEn: 'Governor removes on grounds of proved misbehaviour after Supreme Court reference.',
    removalAuthorityTa: 'உச்ச நீதிமன்ற விசாரணைப் பரிந்துரையின் பேரில் ஆளுநரால் நீக்கப்படுவார்.',
    keyFunctionsEn: [
      'Entertains Second Appeals under Section 19(3) against decisions of First Appellate Authorities.',
      'Inquires into citizen complaints of non-acceptance of RTI applications, delays, or false information.',
      'Can impose a penalty of ₹250 per day up to a maximum of ₹25,000 on defaulting Public Information Officers (PIOs) under Section 20.',
      'Can recommend disciplinary action against guilty Public Information Officers under respective Service Rules.',
    ],
    keyFunctionsTa: [
      'முதல் மேல்முறையீட்டு அதிகாரி உத்தரவுக்கு எதிரான இரண்டாவது மேல்முறையீட்டை (Section 19(3)) விசாரித்தல்.',
      'தகவல் தர மறுக்கும் அல்லது தாமதப்படுத்தும் அதிகாரிகளுக்கு நாளொன்றுக்கு ₹250 வீதம் அதிகபட்சம் ₹25,000 அபராதம் (Section 20).',
      'அரசு அலுவலர்களுக்கு எதிராக ஒழுங்கு நடவடிக்கை எடுக்க பரிந்துரைக்கும் அதிகாரம்.',
      'சுயவிவர ஆவணங்களை தானாக முன்வந்து வெளியிடுதலை (Section 4(1)(b)) மேற்பார்வையிடுதல்.',
    ],
    highYieldTrapEn: 'RTI Act 2019 Amendment transferred power to fix tenure, salary, and service conditions from the state statute to the Central Government.',
    highYieldTrapTa: '2019 சட்டத் திருத்தம் மூலம் தகவல் ஆணையர்களின் பதவிக்காலம் மற்றும் ஊதியத்தை நிர்ணயிக்கும் அதிகாரம் மத்திய அரசிடம் ஒப்படைக்கப்பட்டது.',
  },
  {
    id: 'comm-tnsec',
    nameEn: 'Tamil Nadu State Election Commission (TNSEC)',
    nameTa: 'தமிழ்நாடு மாநில தேர்தல் ஆணையம்',
    statutoryType: 'Constitutional',
    legalSourceEn: 'Constitution of India Articles 243K (Panchayats) and 243ZA (Municipalities) — Constituted on July 15, 1994.',
    legalSourceTa: 'இந்திய அரசியலமைப்புச் சட்டம் விதிகள் 243K (ஊராட்சிகள்) & 243ZA (நகராட்சிகள்) — ஜூலை 15, 1994-ல் அமைக்கப்பட்டது.',
    headquartersEn: 'Koyambedu, Chennai',
    headquartersTa: 'கோயம்பேடு, சென்னை',
    compositionEn: 'Single-member constitutional commission: State Election Commissioner (SEC) appointed by the Governor.',
    compositionTa: 'ஒற்றை உறுப்பினர் அரசியலமைப்பு ஆணையம்: ஆளுநரால் நியமிக்கப்படும் மாநில தேர்தல் ஆணையர் (SEC).',
    appointmentCommitteeEn: 'Appointed directly by the Governor of Tamil Nadu under Article 243K(1).',
    appointmentCommitteeTa: 'அரசியலமைப்பு விதி 243K(1)-ன் கீழ் தமிழக ஆளுநரால் நேரடியாக நியமிக்கப்படுகிறார்.',
    removalAuthorityEn: 'Can be removed ONLY in like manner and on like grounds as a JUDGE OF A HIGH COURT (impeachment by Parliament, not by the Governor).',
    removalAuthorityTa: 'உயர் நீதிமன்ற நீதிபதியை நீக்கும் அதே வழிமுறையில் மட்டுமே நீக்க முடியும் (நாடாளுமன்ற தீர்மானம் மூலமே நீக்கம்).',
    keyFunctionsEn: [
      'Superintendence, direction, and control of the preparation of electoral rolls for local bodies.',
      'Conduct of elections to all 3-tier Rural Local Bodies (Village Panchayats, Panchayat Unions, District Panchayats).',
      'Conduct of elections to all Urban Local Bodies (Municipal Corporations, Municipalities, Town Panchayats).',
      'Absolute constitutional independence protected from executive interference or mid-term service condition degradation.',
    ],
    keyFunctionsTa: [
      'உள்ளாட்சி அமைப்புகளுக்கான வாக்காளர் பட்டியல் தயாரிப்பு மற்றும் மேற்பார்வை.',
      'மூன்றடுக்கு ஊரக உள்ளாட்சி (கிராம ஊராட்சி, ஊராட்சி ஒன்றியம், மாவட்ட ஊராட்சி) தேர்தல்களை நடத்துதல்.',
      'நகர்ப்புற உள்ளாட்சி (மாநகராட்சி, நகராட்சி, பேரூராட்சி) தேர்தல்களை நடத்துதல்.',
      'பதவிக் காலத்தில் தேர்தல் ஆணையரின் பணி நிபந்தனைகளை அவருக்கு பாதகமாக மாற்ற முடியாது.',
    ],
    highYieldTrapEn: 'CRITICAL TNPSC DISTINCTION: TNSEC conducts LOCAL BODY elections only. Tamil Nadu Legislative Assembly & Parliament elections are conducted by the ELECTION COMMISSION OF INDIA (Article 324), NOT TNSEC.',
    highYieldTrapTa: 'மிக முக்கிய வேறுபாடு: TNSEC உள்ளாட்சித் தேர்தல்களை மட்டுமே நடத்துகிறது! சட்டமன்றத் தேர்தலை இந்திய தலைமைத் தேர்தல் ஆணையம் (விதி 324) நடத்துகிறது.',
  },
  {
    id: 'comm-lokayukta',
    nameEn: 'Tamil Nadu Lokayukta (தமிழ்நாடு லோக்ஆயுக்தா)',
    nameTa: 'தமிழ்நாடு லோக்ஆயுக்தா',
    statutoryType: 'Statutory',
    legalSourceEn: 'Tamil Nadu Lokayukta Act, 2018 (Act 33 of 2018) — Established in April 2019.',
    legalSourceTa: 'தமிழ்நாடு லோக்ஆயுக்தா சட்டம், 2018 — ஏப்ரல் 2019-ல் நிறுவப்பட்டது.',
    headquartersEn: 'Sidco Corporate Office Building, Guindy, Chennai',
    headquartersTa: 'சிட்கோ தொழிற்பேட்டை, கிண்டி, சென்னை',
    compositionEn: 'Chairperson (High Court Judge or 25 yrs anti-corruption expertise) + 4 Members (2 Judicial + 2 Non-Judicial eminent persons).',
    compositionTa: 'தலைவர் (உயர் நீதிமன்ற நீதிபதி அல்லது 25 ஆண்டு ஊழல் தடுப்பு அனுபவம்) + 4 உறுப்பினர்கள் (2 நீதித்துறை + 2 பிற துறை வல்லுநர்கள்).',
    appointmentCommitteeEn: 'Selection Committee: Chief Minister (Presiding Officer), Speaker of Legislative Assembly, and Leader of Opposition.',
    appointmentCommitteeTa: 'தேர்வுக் குழு: முதலமைச்சர் (தலைவர்), சட்டப்பேரவைத் தலைவர் (சபாநாயகர்), எதிர்க்கட்சித் தலைவர்.',
    removalAuthorityEn: 'Governor removes only after Supreme Court inquiry initiated by a notice signed by not less than 45 MLAs.',
    removalAuthorityTa: 'குறைந்தது 45 சட்டமன்ற உறுப்பினர்கள் கையொப்பமிட்ட மனுவின் பேரில் உச்ச நீதிமன்ற விசாரணைக்கு பின் ஆளுநர் நீக்கம்.',
    keyFunctionsEn: [
      'Inquires into allegations of corruption against serving and former Ministers, Members of Legislative Assembly (MLAs).',
      'Inquires into public servants belonging to Groups A, B, C, and D of the State Government.',
      'Directs Directorate of Vigilance and Anti-Corruption (DVAC) or its own Inquiry Wing to conduct preliminary inquiries.',
      'Matters excluded: Grievances relating to public order, police transfers, or issues pending before a commission of inquiry.',
    ],
    keyFunctionsTa: [
      'அமைச்சர்கள் மற்றும் சட்டமன்ற உறுப்பினர்களுக்கு (MLAs) எதிரான ஊழல் புகார்களை விசாரித்தல்.',
      'மாநில அரசின் ஏ, பி, சி மற்றும் டி பிரிவு அரசு ஊழியர்கள் மீதான ஊழல் குற்றச்சாட்டுகளை விசாரிக்கும் அதிகாரம்.',
      'லஞ்ச ஒழிப்புத் துறை (DVAC) மூலம் முதற்கட்ட விசாரணைக்கு உத்தரவிடுதல்.',
      'காவல்துறை இடமாறுதல், சட்டம்-ஒழுங்கு விவகாரங்களை விசாரிக்க லோக்ஆயுக்தாவுக்கு வரம்பில்லை.',
    ],
    highYieldTrapEn: 'Unlike Lokpal at the Centre, the Prime Minister is under Lokpal with safeguards, but Tamil Nadu Lokayukta excludes Chief Minister from its ambit.',
    highYieldTrapTa: 'மத்திய லோக்பால் வரம்பில் பிரதமர் வரும் வேளையில், தமிழக லோக்ஆயுக்தா வரம்பில் முதலமைச்சர் இடம்பெறவில்லை.',
  },
  {
    id: 'comm-sfc',
    nameEn: 'Tamil Nadu State Finance Commission (SFC)',
    nameTa: 'தமிழ்நாடு மாநில நிதி ஆணையம்',
    statutoryType: 'Constitutional',
    legalSourceEn: 'Constitution of India Articles 243-I (Panchayats) & 243-Y (Municipalities) — 6th SFC constituted in 2020.',
    legalSourceTa: 'இந்திய அரசியலமைப்புச் சட்டம் விதிகள் 243-I & 243-Y — 6-வது நிதி ஆணையம் அமைக்கப்பட்டது.',
    headquartersEn: 'Fort St. George / Ezhilagam, Chennai',
    headquartersTa: 'புனித ஜார்ஜ் கோட்டை / எழிலகம், சென்னை',
    compositionEn: 'Chairman + Members appointed as per Tamil Nadu State Finance Commission Act.',
    compositionTa: 'தலைவர் மற்றும் உறுப்பினர்கள் (நிதியியல் மற்றும் உள்ளாட்சி நிர்வாக நிபுணர்கள்).',
    appointmentCommitteeEn: 'Constituted once every FIVE YEARS by the GOVERNOR OF TAMIL NADU under Article 243-I.',
    appointmentCommitteeTa: 'அரசியலமைப்பு விதி 243-I-ன் கீழ் ஆளுநரால் ஐந்தாண்டுகளுக்கு ஒருமுறை அமைக்கப்படுகிறது.',
    removalAuthorityEn: 'Appointed and dissolved at the pleasure of the Governor upon expiry of mandate.',
    removalAuthorityTa: 'ஆளுநரால் பணிக்காலம் நிர்ணயிக்கப்பட்டு முடிவுக்கு வருகிறது.',
    keyFunctionsEn: [
      'Reviews the financial position of Rural (Panchayats) and Urban (Municipalities & Corporations) local bodies.',
      'Recommends the principles governing the distribution of net proceeds of state taxes, duties, tolls, and fees between the State and Local Bodies.',
      'Recommends determination of taxes, tolls, and duties assigned to or appropriated by local bodies.',
      'Recommends Grants-in-Aid to local bodies from the Consolidated Fund of Tamil Nadu.',
    ],
    keyFunctionsTa: [
      'உள்ளாட்சி அமைப்புகளின் (ஊராட்சிகள் மற்றும் நகராட்சிகள்) நிதி நிலையை ஆய்வு செய்தல்.',
      'மாநில அரசின் வரி வருவாயில் உள்ளாட்சி அமைப்புகளுக்கு வழங்கப்பட வேண்டிய பகிர்வு விகிதத்தைப் பரிந்துரைத்தல்.',
      'தமிழ்நாடு தொகுப்பு நிதியத்திலிருந்து (Consolidated Fund) உள்ளாட்சி அமைப்புகளுக்கு வழங்கப்படும் மானியங்களை நிர்ணயித்தல்.',
      'உள்ளாட்சி அமைப்புகளின் நிதி நிலைமையை மேம்படுத்துவதற்கான வழிகாட்டுதல்கள்.',
    ],
    highYieldTrapEn: 'SFC is constituted every 5 years by the Governor under Art 243-I, while Union Finance Commission is constituted every 5 years by the President under Art 280.',
    highYieldTrapTa: 'மாநில நிதி ஆணையம் விதி 243-I-ன் கீழ் ஆளுநராலும், மத்திய நிதி ஆணையம் விதி 280-ன் கீழ் குடியரசுத் தலைவராலும் அமைக்கப்படுகிறது.',
  },
  {
    id: 'comm-tnbcc',
    nameEn: 'Tamil Nadu Backward Classes Commission (TNBCC)',
    nameTa: 'தமிழ்நாடு பிற்படுத்தப்பட்டோர் நல ஆணையம்',
    statutoryType: 'Statutory',
    legalSourceEn: 'Constituted under Article 16(4) read with statutory executive orders pursuant to Supreme Court Indra Sawhney directive (1993).',
    legalSourceTa: 'இந்திரா சஹானி வழக்கு தீர்ப்பு (1993) வழிகாட்டுதலின்படி அமைக்கப்பட்ட சட்டப்பூர்வ ஆணையம்.',
    headquartersEn: 'Tharamani, Chennai',
    headquartersTa: 'தரமணி, சென்னை',
    compositionEn: 'Chairperson (Retired High Court Judge) + Member Secretary + Members representing BC, MBC, and minority communities.',
    compositionTa: 'தலைவர் (ஓய்வுபெற்ற உயர் நீதிமன்ற நீதிபதி) + உறுப்பினர் செயலர் + சமூக பிரதிநிதிகள்.',
    appointmentCommitteeEn: 'Appointed by the Government of Tamil Nadu.',
    appointmentCommitteeTa: 'தமிழக அரசால் நியமிக்கப்படுகிறது.',
    removalAuthorityEn: 'Government of Tamil Nadu.',
    removalAuthorityTa: 'தமிழக அரசு.',
    keyFunctionsEn: [
      'Examines requests for inclusion of any class of citizens as a backward class in the state lists.',
      'Hears complaints of over-inclusion or under-inclusion of any backward class.',
      'Advises the State Government on welfare measures and creamy layer exclusion criteria (where applicable).',
      'Provides empirical justification and quantifiable data to safeguard Tamil Nadu’s 69% Reservation Act (Act 45 of 1994, 9th Schedule).',
    ],
    keyFunctionsTa: [
      'பிற்படுத்தப்பட்டோர் பட்டியலில் புதிய சாதிகளைச் சேர்த்தல் அல்லது நீக்குதல் தொடர்பான கோரிக்கைகளை ஆய்வு செய்தல்.',
      'சமூக நீதியை நிலைநாட்ட அரசுக்கு கொள்கை ஆலோசனைகளை வழங்குதல்.',
      'தமிழ்நாட்டின் 69% இடஒதுக்கீடு பாதுகாப்புச் சட்டத்திற்கு (1994-ன் சட்டம் 45) தேவையான களத் தரவுகளைத் திரட்டுதல்.',
      'பிற்படுத்தப்பட்டோர், மிகவும் பிற்படுத்தப்பட்டோர் நலத்திட்டங்களை ஆய்வு செய்தல்.',
    ],
    highYieldTrapEn: 'While National Commission for Backward Classes (NCBC) was given Constitutional status via 102nd Amendment (Article 338B), State Commissions remain statutory bodies.',
    highYieldTrapTa: 'தேசிய பிற்படுத்தப்பட்டோர் ஆணையத்திற்கு 102-வது திருத்தம் மூலம் அரசியலமைப்பு அந்தஸ்து (விதி 338B) தரப்பட்டது, ஆனால் மாநில ஆணையங்கள் சட்டப்பூர்வ அமைப்புகளே ஆகும்.',
  },
];

export const TN_COMMISSIONS_QUIZ: CommissionQuizQuestion[] = [
  {
    id: 'comm-q1',
    questionEn: 'Who is empowered to remove the Chairperson or a Member of the Tamil Nadu State Human Rights Commission (TNSHRC)?',
    questionTa: 'தமிழ்நாடு மாநில மனித உரிமைகள் ஆணையத்தின் (TNSHRC) தலைவரை அல்லது உறுப்பினரை நீக்கும் அதிகாரம் படைத்தவர் யார்?',
    optionsEn: ['Governor of Tamil Nadu', 'President of India', 'Chief Minister of Tamil Nadu', 'Chief Justice of Madras High Court'],
    optionsTa: ['தமிழக ஆளுநர்', 'இந்தியக் குடியரசுத் தலைவர்', 'தமிழக முதலமைச்சர்', 'சென்னை உயர் நீதிமன்ற தலைமை நீதிபதி'],
    correctIndex: 1,
    explanationEn: 'Under Section 23 of the Protection of Human Rights Act 1993, although the Governor appoints the Chairperson, removal can ONLY be executed by the PRESIDENT OF INDIA after an inquiry by the Supreme Court.',
    explanationTa: 'ஆளுநரால் நியமிக்கப்பட்டாலும், மனித உரிமைகள் பாதுகாப்புச் சட்டம் பிரிவு 23-ன் படி உச்ச நீதிமன்ற விசாரணைக்குப் பின் குடியரசுத் தலைவரால் மட்டுமே நீக்கப்பட முடியும்.',
  },
  {
    id: 'comm-q2',
    questionEn: 'Under which Article of the Constitution of India is the Tamil Nadu State Election Commission (TNSEC) vested with the superintendence of Panchayat elections?',
    questionTa: 'இந்திய அரசியலமைப்பின் எந்த விதியின் கீழ் தமிழ்நாடு மாநில தேர்தல் ஆணையம் ஊராட்சித் தேர்தல்களை நடத்தும் அதிகாரம் பெறுகிறது?',
    optionsEn: ['Article 324', 'Article 243-K', 'Article 243-I', 'Article 280'],
    optionsTa: ['விதி 324', 'விதி 243-K', 'விதி 243-I', 'விதி 280'],
    correctIndex: 1,
    explanationEn: 'Article 243-K governs elections to Panchayats, while Article 243-ZA governs Municipal elections. Article 324 applies to the Election Commission of India for Parliamentary and State Assembly elections.',
    explanationTa: 'விதி 243-K ஊராட்சிகளுக்கும், விதி 243-ZA நகராட்சிகளுக்கும் பொருந்தும். விதி 324 இந்திய தேர்தல் ஆணையத்திற்கு (சட்டமன்றம்/நாடாளுமன்றம்) உரியது.',
  },
  {
    id: 'comm-q3',
    questionEn: 'What is the maximum financial penalty that the Tamil Nadu State Information Commission can impose on an errant Public Information Officer (PIO) under Section 20 of the RTI Act?',
    questionTa: 'தகவல் அறியும் உரிமைச் சட்டம் பிரிவு 20-ன் கீழ் தகவல் தராத அதிகாரிக்கு மாநில தகவல் ஆணையம் விதிக்கக்கூடிய அதிகபட்ச அபராதம் எவ்வளவு?',
    optionsEn: ['₹5,000', '₹10,000', '₹25,000 (at ₹250/day)', '₹50,000'],
    optionsTa: ['₹5,000', '₹10,000', '₹25,000 (நாளொன்றுக்கு ₹250 வீதம்)', '₹50,000'],
    correctIndex: 2,
    explanationEn: 'Under Section 20(1) of RTI Act 2005, a penalty of ₹250 per day up to a maximum of ₹25,000 can be levied on a Public Information Officer for unreasonable delay or refusal.',
    explanationTa: 'பிரிவு 20(1)-ன் படி நாளொன்றுக்கு ₹250 வீதம் அதிகபட்சமாக ₹25,000 வரை அபராதம் விதிக்க தகவல் ஆணையத்திற்கு அதிகாரம் உண்டு.',
  },
  {
    id: 'comm-q4',
    questionEn: 'Which constitutional body is constituted once every five years by the Governor of Tamil Nadu under Article 243-I to review local body finances?',
    questionTa: 'உள்ளாட்சி அமைப்புகளின் நிதி நிலையை ஆய்வு செய்ய விதி 243-I-ன் கீழ் ஆளுநரால் ஐந்தாண்டுகளுக்கு ஒருமுறை அமைக்கப்படும் அரசியலமைப்பு அமைப்பு எது?',
    optionsEn: ['Union Finance Commission', 'State Finance Commission (SFC)', 'Public Accounts Committee (PAC)', 'Tamil Nadu Planning Commission'],
    optionsTa: ['மத்திய நிதி ஆணையம்', 'மாநில நிதி ஆணையம் (SFC)', 'பொதுக் கணக்குக் குழு (PAC)', 'மாநில திட்டக் குழு'],
    correctIndex: 1,
    explanationEn: 'Under Article 243-I (and 243-Y for urban bodies), the Governor constitutes the State Finance Commission every 5 years to recommend state tax devolution to local bodies.',
    explanationTa: 'விதி 243-I-ன் கீழ் ஆளுநரால் 5 ஆண்டுகளுக்கு ஒருமுறை மாநில நிதி ஆணையம் (State Finance Commission) அமைக்கப்படுகிறது.',
  },
  {
    id: 'comm-q5',
    questionEn: 'How can the State Election Commissioner of Tamil Nadu be removed from office?',
    questionTa: 'தமிழ்நாடு மாநில தேர்தல் ஆணையர் எவ்வாறு தனது பதவியிலிருந்து நீக்கப்படலாம்?',
    optionsEn: [
      'By the Chief Minister on cabinet advice',
      'By the Governor at any time at his pleasure',
      'In like manner and on like grounds as a Judge of a High Court',
      'By resolution of the State Legislative Assembly with 50% majority'
    ],
    optionsTa: [
      'அமைச்சரவை ஆலோசனையின் பேரில் முதலமைச்சரால்',
      'ஆளுநர் விரும்பும் எந்த நேரத்திலும் ஆளுநரால்',
      'உயர் நீதிமன்ற நீதிபதியை நீக்கும் அதே வழிமுறையில் மற்றும் காரணங்களுக்காக (நாடாளுமன்ற தீர்மானம்)',
      'சட்டப்பேரவையின் 50% பெரும்பான்மை தீர்மானம் மூலம்'
    ],
    correctIndex: 2,
    explanationEn: 'Article 243K(2) explicitly provides that the State Election Commissioner shall not be removed from his office except in like manner and on like grounds as a Judge of a High Court.',
    explanationTa: 'விதி 243K(2)-ன் படி உயர் நீதிமன்ற நீதிபதியை நீக்கும் அதே கடினமான நாடாளுமன்ற பதவிநீக்கத் தீர்மானத்தின் மூலமே மாநில தேர்தல் ஆணையரை நீக்க முடியும்.',
  },
];
