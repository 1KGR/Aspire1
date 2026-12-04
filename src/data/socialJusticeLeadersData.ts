/**
 * ASPIRE1 — TAMIL NADU SOCIAL JUSTICE & STALWART LEADERS CHRONOLOGY
 * 
 * Statutory repository of Tamil Nadu's 100-year affirmative action trajectory,
 * landmark communal G.O.s, constitutional amendments, and profiles of stalwart
 * freedom fighters & social reformers for TNPSC Unit 8 & Unit 9.
 */

export interface SocialJusticeMilestone {
  year: number;
  dateStr?: string;
  titleEn: string;
  titleTa: string;
  leaderOrMinistryEn: string;
  leaderOrMinistryTa: string;
  statutorySignificanceEn: string;
  statutorySignificanceTa: string;
  constitutionalAnchor: string;
  tnpscExaminerTrapEn: string;
  tnpscExaminerTrapTa: string;
}

export interface StalwartLeaderProfile {
  id: string;
  nameEn: string;
  nameTa: string;
  lifespan: string;
  honorificTitlesEn: string[];
  honorificTitlesTa: string[];
  journalsAndPublicationsEn: string[];
  journalsAndPublicationsTa: string[];
  pseudonymsEn: string[];
  pseudonymsTa: string[];
  historicMilestonesEn: string[];
  historicMilestonesTa: string[];
  statutoryReformsEn: string[];
  statutoryReformsTa: string[];
  tnpscExaminerTrapEn: string;
  tnpscExaminerTrapTa: string;
}

export interface SocialJusticeQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  options: {
    key: string;
    textEn: string;
    textTa: string;
  }[];
  correctAnswer: string;
  explanationEn: string;
  explanationTa: string;
  unitTopic: string;
}

export const SOCIAL_JUSTICE_CHRONOLOGY: SocialJusticeMilestone[] = [
  {
    year: 1916,
    dateStr: '20.11.1916',
    titleEn: 'Founding of South Indian Liberal Federation (SILF / Justice Party)',
    titleTa: 'தென்னிந்திய நலவுரிமைச் சங்கம் (நீதிக்கட்சி) தோற்றம்',
    leaderOrMinistryEn: 'Dr. C. Natesa Mudaliar, Sir P. Theagaraya Chetty, Dr. T.M. Nair',
    leaderOrMinistryTa: 'டாக்டர் சி. நடேசனார், சர் பி. தியாகராய செட்டியார், டாக்டர் டி.எம். நாயர்',
    statutorySignificanceEn: 'Formed at Victoria Public Hall, Chennai. Published Non-Brahmin Manifesto demanding equitable communal representation in public administration and education.',
    statutorySignificanceTa: 'சென்னை விக்டோரியா மண்டபத்தில் தோற்றுவிக்கப்பட்டது. அரசுப் பணிகள் மற்றும் கல்வியில் பார்ப்பனரல்லாதோருக்கு உரிய இடஒதுக்கீடு கோரி "பிராமணரல்லாதார் அறிக்கை" வெளியிடப்பட்டது.',
    constitutionalAnchor: 'Birthplace of affirmative action discourse in Indian subcontinent',
    tnpscExaminerTrapEn: 'Examiners trap candidates on party journals: "Justice" (English), "Dravidan" (Tamil, edited by Bhaktavatsalam), and "Andhra Prakasika" (Telugu).',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: நீதிக்கட்சியின் மூன்று மொழி நாளிதழ்கள்: "ஜஸ்டிஸ்" (ஆங்கிலம்), "திராவிடன்" (தமிழ்), "ஆந்திர பிரகாசிகா" (தெலுங்கு).'
  },
  {
    year: 1920,
    dateStr: '17.12.1920',
    titleEn: 'First Justice Party Ministry formed under Montagu-Chelmsford Reforms',
    titleTa: 'மாண்டேகு-செம்ஸ்போர்டு சீர்திருத்தத்தின் கீழ் முதல் நீதிக்கட்சி அமைச்சரவை',
    leaderOrMinistryEn: 'A. Subbarayalu Reddiar (First Premier/Chief Minister of Madras Presidency)',
    leaderOrMinistryTa: 'ஏ. சுப்பராயலு ரெட்டியார் (சென்னை மாகாணத்தின் முதல் முதலமைச்சர்)',
    statutorySignificanceEn: 'Justice Party won 63 out of 98 elected seats in the Madras Legislative Council. Introduced the historic Mid-day Meal Scheme in Thousand Lights Corporation School in 1920 under Sir P. Theagaraya Chetty.',
    statutorySignificanceTa: 'சென்னை மாகாண சட்டமன்றத் தேர்தலில் 98-ல் 63 இடங்களில் வெற்றி. சர் பி. தியாகராயர் பெருமுயற்சியால் 1920-ல் சென்னை ஆயிரம் விளக்கு மாநகராட்சிப் பள்ளியில் முதல் மதிய உணவுத் திட்டம் தொடங்கியது.',
    constitutionalAnchor: 'Government of India Act 1919 (Dyarchy in Provinces)',
    tnpscExaminerTrapEn: 'The first Premier was A. Subbarayalu Reddiar, NOT Panagal Raja. Panagal Raja took over in 1921 after Reddiar stepped down due to illness.',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: முதல் முதலமைச்சர் சுப்பராயலு ரெட்டியார்; பனகல் அரசர் அல்ல. ரெட்டியார் உடல்நலக் குறைவால் விலகிய பின்பே 1921-ல் பனகல் அரசர் பொறுப்பேற்றார்.'
  },
  {
    year: 1921,
    dateStr: '16.09.1921',
    titleEn: 'First Communal G.O. (G.O. Ms. No. 613 Public Department)',
    titleTa: 'முதலாவது வகுப்புவாரி இடஒதுக்கீடு அரசாணை (அரசாணை எண் 613)',
    leaderOrMinistryEn: 'Panagal Raja Ministry & Legal Advisor S. Muthiah Mudaliar',
    leaderOrMinistryTa: 'பனகல் அரசர் அமைச்சரவை & சட்ட உறுப்பினர் எஸ். முத்தையா முதலியார்',
    statutorySignificanceEn: 'Passed on 16 September 1921, mandating all departments to reflect communal proportions in recruitment, establishing the foundation of quota administration in India.',
    statutorySignificanceTa: '1921 செப்டம்பர் 16 அன்று பிறப்பிக்கப்பட்டது. அரசுப் பணிகளில் அனைத்து சமூகங்களுக்கும் சரிசமமான வகுப்புவாரி பிரதிநிதித்துவம் வழங்க வழிவகை செய்தது.',
    constitutionalAnchor: 'Historical precursor to Article 15(4) and Article 16(4)',
    tnpscExaminerTrapEn: 'G.O. 613 (1921) introduced the principle of reservation; G.O. 729 (15.08.1922) made it mandatory across all state appointments.',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: அரசாணை 613 இடஒதுக்கீட்டுக் கொள்கையை அறிமுகப்படுத்தியது; அரசாணை 729 (1922) அனைத்து நியமனங்களிலும் அதை கட்டாயமாக்கியது.'
  },
  {
    year: 1926,
    dateStr: '1926',
    titleEn: 'Enactment of the Hindu Religious Endowments Act',
    titleTa: 'இந்து சமய அறநிலையச் சட்டம் இயற்றப்படுதல்',
    leaderOrMinistryEn: 'Panagal Raja Ministry (Justice Party)',
    leaderOrMinistryTa: 'பனகல் அரசர் அமைச்சரவை (நீதிக்கட்சி)',
    statutorySignificanceEn: 'Established government regulatory control over temple properties and funds, curbing the financial monopoly of hereditary temple trustees and opening temple wealth for civic causes.',
    statutorySignificanceTa: 'கோயில் சொத்துக்கள் மற்றும் வருவாய்களை ஒழுங்குபடுத்தி, பரம்பரை அறங்காவலர்களின் முறைகேடுகளைத் தடுத்து, கோயில் நிதியை மக்கள் பயன்பாட்டிற்கு கொண்டு வந்தது.',
    constitutionalAnchor: 'Article 25 & 26 (State regulation of secular activities associated with religious practice)',
    tnpscExaminerTrapEn: 'The Hindu Religious Endowments Act was enacted in 1926 under the Panagal Ministry, not during post-independence rule.',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: இந்து சமய அறநிலையச் சட்டம் சுதந்திரத்திற்கு முன்பே 1926-ல் பனகல் அரசர் அமைச்சரவையால் நிறைவேற்றப்பட்டது.'
  },
  {
    year: 1928,
    dateStr: '1928',
    titleEn: 'Statutory Implementation of the Communal Reservation Proportion',
    titleTa: 'வகுப்புவாரி பிரதிநிதித்துவ விகிதாச்சாரம் சட்டப்பூர்வ அமலாக்கம்',
    leaderOrMinistryEn: 'S. Muthiah Mudaliar (Minister for Education & Excise in Dr. P. Subbarayan Independent Ministry)',
    leaderOrMinistryTa: 'எஸ். முத்தையா முதலியார் (டாக்டர் சுப்பராயன் அமைச்சரவையில் கல்வி மற்றும் கலால் அமைச்சர்)',
    statutorySignificanceEn: 'Formalized the famous 12-unit communal roster: Non-Brahmin Hindus 5/12, Brahmins 2/12, Muslims 2/12, Anglo-Indians/Christians 2/12, Scheduled Castes 1/12.',
    statutorySignificanceTa: '12 சுழற்சிகள் கொண்ட வகுப்புவாரி விகிதம் அமலானது: பிராமணரல்லாதார் 5/12, பிராமணர் 2/12, முஸ்லிம்கள் 2/12, ஆங்கிலோ-இந்தியர்/கிறித்தவர் 2/12, தாழ்த்தப்பட்டோர் 1/12.',
    constitutionalAnchor: 'Communal Representation Roster Model',
    tnpscExaminerTrapEn: 'S. Muthiah Mudaliar who implemented this was a minister in Dr. Subbarayan\'s ministry (1926–1930), backed by Justice Party.',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: இதை நடைமுறைப்படுத்திய எஸ். முத்தையா முதலியார் நீதிக்கட்சியின் ஆதரவு பெற்ற டாக்டர் சுப்பராயன் அமைச்சரவையில் அமைச்சராக இருந்தார்.'
  },
  {
    year: 1947,
    dateStr: '09.10.1947',
    titleEn: 'Madras Devadasis (Prevention of Dedication) Act, 1947',
    titleTa: 'சென்னை தேவதாசி முறை ஒழிப்புச் சட்டம், 1947',
    leaderOrMinistryEn: 'Dr. Muthulakshmi Reddy (Pioneer) & Omandur Ramasamy Reddiar Ministry',
    leaderOrMinistryTa: 'டாக்டர் முத்துலட்சுமி ரெட்டி (முயற்சி) & ஓமந்தூர் ராமசாமி ரெட்டியார் அமைச்சரவை',
    statutorySignificanceEn: 'Abolished the exploitative Devadasi dedication system in temples and bestowed married property rights upon women from that background.',
    statutorySignificanceTa: 'கோயில்களில் பெண்களை தேவதாசிகளாக நேர்ந்துவிடும் கொடிய வழக்கத்தை சட்டப்பூர்வமாக ஒழித்து, பெண்களுக்கு திருமண உரிமை மற்றும் சொத்துரிமை வழங்கியது.',
    constitutionalAnchor: 'Article 23 (Prohibition of traffic in human beings)',
    tnpscExaminerTrapEn: 'Dr. Muthulakshmi introduced the Bill in the Madras Legislative Council in 1930, but it was finally enacted into law in October 1947 under Premier Omandur Ramasamy Reddiar.',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: 1930-ல் முத்துலட்சுமி ரெட்டி மசோதாவை அறிமுகப்படுத்தினார்; ஆனால் 17 ஆண்டுகள் கழித்து 1947 அக்டோபரில் ஓமந்தூரார் ஆட்சியில்தான் சட்டமானது.'
  },
  {
    year: 1951,
    dateStr: '18.06.1951',
    titleEn: 'State of Madras vs Champakam Dorairajan & First Constitutional Amendment',
    titleTa: 'செண்பகம் துரைராஜன் வழக்கு & முதலாவது அரசியலமைப்புச் சட்டத் திருத்தம்',
    leaderOrMinistryEn: 'Thanthai Periyar (Agitation) & Jawaharlal Nehru / Dr. B.R. Ambedkar',
    leaderOrMinistryTa: 'தந்தை பெரியார் (களப் போராட்டம்) & ஜவஹர்லால் நேரு / டாக்டர் அம்பேத்கர்',
    statutorySignificanceEn: 'Supreme Court struck down Madras Communal G.O. citing Article 29(2). Periyar launched massive statewide protests. Parliament enacted the First Constitutional Amendment 1951 inserting Article 15(4).',
    statutorySignificanceTa: 'உச்ச நீதிமன்றம் வகுப்புவாரி அரசாணையை ரத்து செய்தது. பெரியார் தமிழ்நாடு தழுவிய பெரும் போராட்டத்தை முன்னெடுத்தார். நாடாளுமன்றம் பிரிவு 15(4)-ஐ இணைத்து முதல் சட்டத்திருத்தம் கொண்டுவந்தது.',
    constitutionalAnchor: 'Article 15(4) of the Constitution of India',
    tnpscExaminerTrapEn: 'Article 15(4) was specifically inserted into the Indian Constitution due to the agitation in Tamil Nadu against the Champakam Dorairajan verdict.',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: தமிழகத்தின் செண்பகம் துரைராஜன் வழக்கின் எதிரொலியாகவே இந்திய அரசியலமைப்பில் பிரிவு 15(4) முதலாவது சட்டத்திருத்தமாக இணைக்கப்பட்டது.'
  },
  {
    year: 1989,
    dateStr: '28.03.1989',
    titleEn: 'Bifurcation of BC Quota: 20% Reservation for Most Backward Classes (MBC & DNC)',
    titleTa: 'மிகவும் பிற்படுத்தப்பட்டோருக்கு (MBC & DNC) 20% தனி இடஒதுக்கீடு',
    leaderOrMinistryEn: 'M. Karunanidhi Ministry (Following Vanniyar Agitation)',
    leaderOrMinistryTa: 'மு. கருணாநிதி அமைச்சரவை (வன்னியர் சங்கப் போராட்டத்திற்குப் பின்)',
    statutorySignificanceEn: 'Bifurcated the 50% Backward Class quota into 30% for Backward Classes and 20% for Most Backward Classes (MBC) and Denotified Communities (DNC). Also provided 1% separate quota for ST.',
    statutorySignificanceTa: '50% பிற்படுத்தப்பட்டோர் ஒதுக்கீட்டைப் பிரித்து, MBC & DNC பிரிவினருக்கு 20%, பிற்படுத்தப்பட்டோருக்கு 30% எனப் பிரித்தது. பழங்குடியினருக்கு (ST) தனி 1% வழங்கப்பட்டு மொத்தம் 69% ஆனது.',
    constitutionalAnchor: 'Article 15(4) and Article 16(4)',
    tnpscExaminerTrapEn: 'In 1989, STs were separated from SCs and given 1% exclusive quota, bringing the total reservation in Tamil Nadu to exactly 69%.',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: 1989-ல் தான் SC பிரிவிலிருந்து ST பிரிக்கப்பட்டு தனி 1% வழங்கப்பட்டது. இதன் மூலமே தமிழகத்தின் மொத்த இடஒதுக்கீடு 69% ஆக உயர்ந்தது.'
  },
  {
    year: 1994,
    dateStr: '19.07.1994',
    titleEn: 'Tamil Nadu Act 45 of 1994 placed in Ninth Schedule (76th Constitutional Amendment)',
    titleTa: 'தமிழ்நாடு சட்டம் 45/1994 ஒன்பதாவது அட்டவணையில் சேர்ப்பு (76-வது சட்டத்திருத்தம்)',
    leaderOrMinistryEn: 'J. Jayalalithaa Ministry & P.V. Narasimha Rao Union Government',
    leaderOrMinistryTa: 'ஜெ. ஜெயலலிதா அமைச்சரவை & பி.வி. நரசிம்ம ராவ் மத்திய அரசு',
    statutorySignificanceEn: 'Protected Tamil Nadu\'s 69% reservation from the 50% cap laid down by the Supreme Court in the landmark Indra Sawhney case (1992) by placing Act 45/1994 in Ninth Schedule under Article 31B.',
    statutorySignificanceTa: 'இந்திரா சஹானி வழக்கின் 50% உச்சவரம்பிலிருந்து தமிழகத்தின் 69% இடஒதுக்கீட்டைப் பாதுகாக்க, அரசியலமைப்புப் பிரிவு 31B-ன் கீழ் 9-வது அட்டவணையில் சேர்க்கப்பட்டு பாதுகாப்பு வழங்கப்பட்டது.',
    constitutionalAnchor: '76th Constitutional Amendment Act, 1994 & Article 31B',
    tnpscExaminerTrapEn: 'The 76th Constitutional Amendment Act 1994 specifically protected Tamil Nadu Act 45 of 1994 in the Ninth Schedule.',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: 76-வது அரசியலமைப்பு சட்டத்திருத்தம் 1994 மட்டுமே தமிழகத்தின் 69% இடஒதுக்கீட்டுச் சட்டத்தை ஒன்பதாவது அட்டவணையில் இணைத்தது.'
  }
];

export const STALWART_LEADERS: StalwartLeaderProfile[] = [
  {
    id: 'periyar',
    nameEn: 'Thanthai Periyar (E.V. Ramasamy)',
    nameTa: 'தந்தை பெரியார் (ஈ.வெ. ராமசாமி)',
    lifespan: '1879–1973 (Born: Erode, 17 Sept 1879)',
    honorificTitlesEn: ['Vaikom Veerar (Hero of Vaikom 1924)', 'Thanthai Periyar (Conferred by Tamil Nadu Women Conference 1938)', 'Socrates of South Asia (UNESCO 1970)'],
    honorificTitlesTa: ['வைக்கம் வீரர் (1924)', 'தந்தை பெரியார் (1938 தமிழ்நாட்டு பெண்கள் மாநாடு)', 'தெற்காசியாவின் சாக்ரட்டீஸ் (யுனெஸ்கோ 1970)'],
    journalsAndPublicationsEn: ['Kudi Arasu (குடி அரசு - 1925)', 'Revolt (ஆங்கில வார இதழ் - 1928)', 'Puratchi (புரட்சி - 1933)', 'Pagutharivu (பகுத்தறிவு - 1934)', 'Viduthalai (விடுதலை - 1935)'],
    journalsAndPublicationsTa: ['குடி அரசு (1925)', 'ரிவோல்ட் (1928 - ஆங்கில இதழ்)', 'புரட்சி (1933)', 'பகுத்தறிவு (1934)', 'விடுதலை (1935)'],
    pseudonymsEn: ['Chitra Puthiran (சித்திரபுத்திரன்)'],
    pseudonymsTa: ['சித்திரபுத்திரன்'],
    historicMilestonesEn: [
      'Led the Vaikom Temple Entry Satyagraha in 1924 fighting for untouchables\' right to walk on temple streets.',
      'Resigned from Congress at the 1925 Kanchipuram Session when his communal representation resolution was rejected.',
      'Founded the Self-Respect Movement (சுயமரியாதை இயக்கம்) in 1925 advocating rationalism, gender equality, and casteless society.',
      'Held the historic First Self-Respect Conference at Chengalpattu in February 1929 presided over by W.P.A. Soundarapandian.'
    ],
    historicMilestonesTa: [
      '1924-ல் வைக்கம் கோயில் வீதிகளில் தீண்டத்தகாதோர் நடக்க உரிமை கோரி போராடி சிறை சென்று "வைக்கம் வீரர்" ஆனார்.',
      '1925 காஞ்சிபுரம் காங்கிரஸ் மாநாட்டில் வகுப்புவாரி உரிமை தீர்மானம் நிராகரிக்கப்பட்டதால் காங்கிரஸிலிருந்து விலகினார்.',
      '1925-ல் சுயமரியாதை இயக்கத்தைத் தொடங்கி பகுத்தறிவு, பெண் விடுதலை மற்றும் சாதி ஒழிப்பிற்காகப் போராடினார்.',
      '1929 பிப்ரவரியில் செங்கல்பட்டில் முதலாவது சுயமரியாதை மாநாட்டை டபிள்யூ.பி.ஏ. சௌந்தரபாண்டியன் தலைமையில் நடத்தினார்.'
    ],
    statutoryReformsEn: [
      'Pioneered the abolition of caste titles and championed equal property inheritance rights for daughters.',
      'Reformed the Tamil script in 1935 (implemented by Tamil Nadu Government under MGR in 1978 for Periyar Centenary).',
      'Spearheaded protests against Hindi imposition in 1937–39 and 1952.'
    ],
    statutoryReformsTa: [
      'பெண்களுக்கு சொத்துரிமை, விதவை மறுமணம் மற்றும் சாதிப் பட்டங்களைத் துறக்கும் புரட்சியை உருவாக்கினார்.',
      '1935-ல் தமிழ் எழுத்துச் சீர்திருத்தத்தை அறிமுகப்படுத்தினார் (1978-ல் எம்.ஜி.ஆர் அரசால் அதிகாரப்பூர்வமாக நடைமுறைப்படுத்தப்பட்டது).',
      '1937-39-ல் ராஜாஜி இந்தியை கட்டாயமாக்கிய போது தீவிர இந்தி எதிர்ப்புப் போராட்டத்தை வழிநடத்தினார்.'
    ],
    tnpscExaminerTrapEn: 'The title "Periyar" was conferred upon him in November 1938 at the Madras Women\'s Conference presided over by Neelambigai Ammaiyar (Dr. Dharmambal playing key role).',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: "பெரியார்" என்ற பட்டம் 1938 நவம்பரில் சென்னையில் நடைபெற்ற தமிழ்நாட்டு பெண்கள் மாநாட்டில் வழங்கப்பட்டது (நீலாம்பிகை அம்மையார், டாக்டர் தருமாம்பாள் முன்னிலையில்).'
  },
  {
    id: 'anna',
    nameEn: 'Perarignar Anna (C.N. Annadurai)',
    nameTa: 'பேரறிஞர் அண்ணா (சி.என். அண்ணாதுரை)',
    lifespan: '1909–1969 (Born: Kanchipuram, 15 Sept 1909)',
    honorificTitlesEn: ['Perarignar Anna (Great Scholar Anna)', 'South Indian Churchill', 'Brain of the Dravidian Movement'],
    honorificTitlesTa: ['பேரறிஞர் அண்ணா', 'தென்னாட்டு பெர்னார்ட் ஷா', 'திராவிட இயக்கத்தின் மூளை'],
    journalsAndPublicationsEn: ['Dravida Nadu (திராவிட நாடு - 1942)', 'Malai Mani (மாலை மணி - 1949)', 'Nam Nadu (நம் நாடு - 1953)', 'Kanchi (காஞ்சி - 1963)', 'Homeland (English weekly - 1957)'],
    journalsAndPublicationsTa: ['திராவிட நாடு (1942)', 'மாலை மணி (1949)', 'நம் நாடு (1953)', 'காஞ்சி (1963)', 'ஹோம்லேண்ட் (ஆங்கில வார இதழ் 1957)'],
    pseudonymsEn: ['Bharathan', 'Otran', 'Sowmiyan'],
    pseudonymsTa: ['பரதன்', 'ஒற்றன்', 'சௌமியன்'],
    historicMilestonesEn: [
      'Moved the historic Salem Resolution in 1944 renaming the Justice Party as Dravidar Kazhagam (DK).',
      'Founded the Dravida Munnetra Kazhagam (DMK) on 17 September 1949 at Robinson Park, Royapuram, Chennai.',
      'Elected Chief Minister of Madras State in 1967, forming the first non-Congress majority state government in post-independence India.'
    ],
    historicMilestonesTa: [
      '1944 சேலம் மாநாட்டில் நீதிக்கட்சியை "திராவிடர் கழகம்" என பெயர் மாற்றும் வரலாற்றுத் தீர்மானத்தைக் கொண்டுவந்தார்.',
      '1949 செப்டம்பர் 17 அன்று சென்னை ராயபுரம் ராபின்சன் பூங்காவில் "திராவிட முன்னேற்றக் கழகத்தை" (DMK) தொடங்கினார்.',
      '1967-ல் மதராஸ் மாநிலத்தின் முதலமைச்சராகப் பொறுப்பேற்று இந்தியாவில் தனிப் பெரும்பான்மை பெற்ற முதல் காங்கிரஸ் அல்லாத அரசை அமைத்தார்.'
    ],
    statutoryReformsEn: [
      'Officially renamed "Madras State" as "Tamil Nadu" (தமிழ்நாடு) on 16 April 1967 (came into legal force on 14 January 1969).',
      'Legalized Self-Respect Marriages (Suyamariyathai Thirumanam) without religious ceremonies via Hindu Marriage (Madras Amendment) Act 1967.',
      'Enacted the landmark Two-Language Policy (Tamil & English) in 1968, completely rejecting the Three-Language Formula.'
    ],
    statutoryReformsTa: [
      'மதராஸ் மாகாணத்திற்கு "தமிழ்நாடு" என சட்டப்பூர்வமாக பெயர் சூட்டினார் (1967 தீர்மானம், 1969 ஜனவரி 14 நடைமுறை).',
      'புரோகிதர், சடங்குகள் அற்ற "சுயமரியாதைத் திருமணங்களை" சட்டப்படி செல்லுபடியாக்கும் சட்டத்தை (1967) இயற்றினார்.',
      'மும்மொழித் திட்டத்தை முற்றிலுமாக நிராகரித்து "தமிழ் மற்றும் ஆங்கிலம்" மட்டுமே பயிற்றுவிக்கப்படும் "இருமொழிக் கொள்கையை" (1968) சட்டமாக்கினார்.'
    ],
    tnpscExaminerTrapEn: 'Anna introduced the 1-Rupee-for-1-Padi-Rice Scheme (படி அரிசி திட்டம்). He also hosted the Second World Tamil Conference in Chennai in January 1968.',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: அண்ணா "ரூபாய்க்கு ஒரு படி அரிசி" திட்டத்தை அறிமுகப்படுத்தினார்; 1968 ஜனவரியில் சென்னையில் 2-வது உலகத் தமிழ் மாநாட்டை நடத்தினார்.'
  },
  {
    id: 'kamarajar',
    nameEn: 'Perunthalaivar Kamarajar (K. Kamaraj)',
    nameTa: 'பெருந்தலைவர் காமராஜர்',
    lifespan: '1903–1975 (Born: Virudhunagar, 15 July 1903)',
    honorificTitlesEn: ['Kingmaker (Indian politics)', 'Kalvikkan Thiranthavar (Opener of Eyes of Education)', 'Karma Veerar', 'Black Gandhi'],
    honorificTitlesTa: ['கிங்மேக்கர் (அரசியல் சிற்பி)', 'கல்விக்கண் திறந்த காமராஜர்', 'கர்மவீரர்', 'கருப்பு காந்தி'],
    journalsAndPublicationsEn: [],
    journalsAndPublicationsTa: [],
    pseudonymsEn: [],
    pseudonymsTa: [],
    historicMilestonesEn: [
      'Served as Chief Minister of Tamil Nadu for 9 continuous years (1954 to 1963) ushering in the Golden Era of Development.',
      'Formulated the famous "K-Plan" (Kamaraj Plan) in 1963, resigning CM post to dedicate full-time to party grassroots work.',
      'Elected President of the Indian National Congress in 1963; played kingmaker in appointing Lal Bahadur Shastri (1964) and Indira Gandhi (1966) as Prime Ministers.'
    ],
    historicMilestonesTa: [
      '1954 முதல் 1963 வரை தொடர்ந்து 9 ஆண்டுகள் முதலமைச்சராகப் பணியாற்றி தமிழகத்தின் பொற்கால வளர்ச்சியை உருவாக்கினார்.',
      '1963-ல் மூத்த தலைவர்கள் பதவியைத் துறந்து கட்சிப் பணிக்குத் திரும்ப வேண்டும் என்ற வரலாற்றுப் புகழ்மிக்க "கே-திட்டத்தை" (K-Plan) வகுத்தார்.',
      'அகில இந்திய காங்கிரஸ் தலைவராகத் தேர்ந்தெடுக்கப்பட்டு லால் பகதூர் சாஸ்திரி (1964) மற்றும் இந்திரா காந்தியை (1966) பிரதமராக்கிய "கிங்மேக்கர்".'
    ],
    statutoryReformsEn: [
      'Pioneered free universal primary education and opened a school within 3 km of every village.',
      'Expanded the Mid-day Meal Scheme across all government elementary schools in 1956 to eliminate hunger-driven dropouts.',
      'Constructed massive dams & irrigation projects: Bhavanisagar, Amaravathi, Vaigai, Parambikulam Aliyar, Sathanur, Krishnagiri.'
    ],
    statutoryReformsTa: [
      'இலவச தொடக்கக் கல்வியைக் கட்டாயமாக்கி, 3 கி.மீ சுற்றளவுக்கு ஒரு தொடக்கப் பள்ளியைத் தொடங்கினார்.',
      'ஏழை எளிய மாணவர்கள் பசியின்றிப் படிக்க 1956-ல் தமிழகம் முழுவதும் அரசுப் பள்ளிகளில் "இலவச மதிய உணவுத் திட்டத்தை" விரிவாக்கினார்.',
      'பவானிசாகர், அமராவதி, வைகை, பரம்பிக்குளம் ஆழியாறு, சாத்தனூர், கிருஷ்ணகிரி உள்ளிட்ட பிரம்மாண்ட அணைகளைக் கட்டினார்.'
    ],
    tnpscExaminerTrapEn: 'Awarded Bharat Ratna posthumously in 1976. His birth anniversary on July 15 is officially celebrated across Tamil Nadu as "Educational Development Day" (கல்வி வளர்ச்சி நாள்).',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: 1976-ல் பாரத ரத்னா வழங்கப்பட்டது. இவரது பிறந்தநாளான ஜூலை 15 தமிழக அரசால் "கல்வி வளர்ச்சி நாள்" எனக் கொண்டாடப்படுகிறது.'
  },
  {
    id: 'rettaimalai-srinivasan',
    nameEn: 'Rao Sahib Rettaimalai Srinivasan',
    nameTa: 'ராவ் சாகிப் இரட்டைமலை சீனிவாசன்',
    lifespan: '1859–1945 (Born: Kozhiyalam, Kanchipuram)',
    honorificTitlesEn: ['Rao Sahib (1926)', 'Rao Bahadur (1930)', 'Divan Bahadur (1936)', 'Thiravidamani'],
    honorificTitlesTa: ['ராவ் சாகிப் (1926)', 'ராவ் பகதூர் (1930)', 'திவான் பகதூர் (1936)', 'திராவிட மணி'],
    journalsAndPublicationsEn: ['Paraiyan (பறையன் - monthly/weekly journal founded in 1893)'],
    journalsAndPublicationsTa: ['பறையன் (1893-ல் தொடங்கப்பட்ட மாத / வார இதழ்)'],
    pseudonymsEn: [],
    pseudonymsTa: [],
    historicMilestonesEn: [
      'Founded the Paraiyar Mahajana Sabha in 1891 (later renamed Adi Dravida Mahajana Sabha).',
      'Attended the First and Second Round Table Conferences (1930 & 1931) in London alongside Dr. B.R. Ambedkar fighting for depressed classes rights.',
      'Signatory to the historic Poona Pact of 1932 alongside Dr. Ambedkar and Mahatma Gandhi.'
    ],
    historicMilestonesTa: [
      '1891-ல் பறையர் மகாஜன சபையைத் தொடங்கினார் (பின்னாளில் "ஆதி திராவிட மகாஜன சபை" எனப் பெயர் மாற்றம் பெற்றது).',
      '1930 மற்றும் 1931 லண்டன் வட்டமேஜை மாநாடுகளில் டாக்டர் அம்பேத்கருடன் இணைந்து ஒடுக்கப்பட்ட மக்களின் உரிமைகளுக்காகப் பங்கேற்றார்.',
      '1932-ல் காந்திஜி மற்றும் அம்பேத்கருடன் இணைந்து வரலாற்றுச் சிறப்புமிக்க "பூனா ஒப்பந்தத்தில்" கையெழுத்திட்டார்.'
    ],
    statutoryReformsEn: [
      'Nominated member of Madras Legislative Council from 1923 to 1939.',
      'Authored his autobiography "Jeeviya Saritha Surukkam" (ஜீவிய சரித சுருக்கம் - 1939), one of the earliest Dalit autobiographies in India.'
    ],
    statutoryReformsTa: [
      '1923 முதல் 1939 வரை சென்னை மாகாண சட்டமன்ற மேலவை உறுப்பினராகப் பணியாற்றினார்.',
      '1939-ல் தனது சுயசரிதையான "ஜீவிய சரித சுருக்கம்" என்ற நூலை எழுதினார் (இந்தியாவின் முன்னோடி தலித் சுயசரிதை).'
    ],
    tnpscExaminerTrapEn: 'Rettaimalai Srinivasan was a close relative and brother-in-law of Pandit Iyothee Thass. Both represented complementary streams of the early Dalit empowerment movement.',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: பண்டித அயோத்திதாசரின் மைத்துனர் (மனைவியின் சகோதரர்) ஆவார். இருவரும் ஆதி திராவிடர் எழுச்சி இயக்கத்தின் இரட்டைத் தூண்கள்.'
  },
  {
    id: 'muthulakshmi-reddy',
    nameEn: 'Dr. Muthulakshmi Reddy',
    nameTa: 'டாக்டர் முத்துலட்சுமி ரெட்டி',
    lifespan: '1886–1968 (Born: Pudukkottai)',
    honorificTitlesEn: ['First Woman Medical Graduate in India (Madras Medical College 1912)', 'First Woman Member and Vice-President of Madras Legislative Council (1926)', 'Padma Bhushan (1956)'],
    honorificTitlesTa: ['இந்தியாவின் முதல் பெண் மருத்துவப் பட்டதாரி (1912)', 'சென்னை சட்டமன்ற மேலவையின் முதல் பெண் உறுப்பினர் & துணைத் தலைவர் (1926)', 'பத்ம பூஷண் (1956)'],
    journalsAndPublicationsEn: ['Stree Dharma (Official journal of Women\'s Indian Association - WIA)'],
    journalsAndPublicationsTa: ['ஸ்திரீ தர்மம் (அகில இந்திய மாதர் சங்கத்தின் அதிகாரப்பூர்வ இதழ்)'],
    pseudonymsEn: [],
    pseudonymsTa: [],
    historicMilestonesEn: [
      'Nominated as the first woman member of the Madras Legislative Council in 1926 and unanimously elected its Deputy President.',
      'Resigned her legislative council seat in 1930 as a protest against the arrest of Mahatma Gandhi during the Salt Satyagraha.',
      'Established the Avvai Illam in 1930 at Santhome (shifted to Adyar in 1936) to rehabilitate orphaned girls and destitutes.'
    ],
    historicMilestonesTa: [
      '1926-ல் சென்னை சட்டமன்ற மேலவைக்கு நியமிக்கப்பட்ட முதல் இந்தியப் பெண்; ஒருமனதாக அதன் துணைத் தலைவராகத் தேர்ந்தெடுக்கப்பட்டார்.',
      '1930 உப்புச் சத்தியாகிரகத்தில் மகாத்மா காந்தி கைது செய்யப்பட்டதைக் கண்டித்து தனது சட்டமன்றப் பதவியை ராஜினாமா செய்தார்.',
      'ஆதரவற்ற மற்றும் ஒடுக்கப்பட்ட சிறுமிகளைப் பாதுகாக்க 1930-ல் "அவ்வை இல்லம்" இல்லத்தை நிறுவினார் (1936-ல் அடையாறுக்கு மாற்றப்பட்டது).'
    ],
    statutoryReformsEn: [
      'Relentlessly campaigned for the Abolition of Devadasi System, introducing the bill in 1930 which culminated in the 1947 Act.',
      'Championed raising the age of marriage for girls (Harbilas Sarda Act 1929).',
      'Founded the world-renowned Cancer Institute (WIA) at Adyar, Chennai in 1954.'
    ],
    statutoryReformsTa: [
      'தேவதாசி முறை ஒழிப்பு மசோதாவை 1930-ல் கொண்டுவந்து 1947-ல் அது சட்டமாக உருவாக அடித்தளமிட்டார்.',
      'பெண்களின் திருமண வயதை உயர்த்தும் சார்தா சட்டம் (1929) உருவாக தீவிரமாகப் பாடுபட்டார்.',
      '1954-ல் சென்னை அடையாறில் உலகப் புகழ்மிக்க "அடையாறு புற்றுநோய் ஆராய்ச்சி நிறுவனத்தை" (Cancer Institute) நிறுவினார்.'
    ],
    tnpscExaminerTrapEn: 'Tamil Nadu Government named its flagship maternity assistance scheme after her: "Dr. Muthulakshmi Reddy Maternity Benefit Scheme" providing ₹18,000 assistance to pregnant mothers.',
    tnpscExaminerTrapTa: 'தேர்வுப் பொறி: தமிழக அரசின் ஏழை கர்ப்பிணி தாய்மார்களுக்கான ₹18,000 மகப்பேறு நிதி உதவித் திட்டம் இவரது பெயரிலேயே (டாக்டர் முத்துலட்சுமி ரெட்டி மகப்பேறு உதவித் திட்டம்) செயல்படுத்தப்படுகிறது.'
  }
];

export const SOCIAL_JUSTICE_QUIZ: SocialJusticeQuizQuestion[] = [
  {
    id: 'sj-q1',
    questionEn: 'Which landmark Government Order (G.O.) issued in 1921 under the Justice Party ministry is regarded as the historic foundation of communal reservation in Tamil Nadu?',
    questionTa: '1921-ல் நீதிக்கட்சி ஆட்சியில் பிறப்பிக்கப்பட்ட எந்த வரலாற்றுச் சிறப்புமிக்க அரசாணை தமிழகத்தில் வகுப்புவாரி இடஒதுக்கீட்டின் அடித்தளமாக கருதப்படுகிறது?',
    options: [
      { key: 'A', textEn: 'G.O. Ms. No. 613 Public Department', textTa: 'அரசாணை எண் 613 பொதுத்துறை' },
      { key: 'B', textEn: 'G.O. Ms. No. 133 HRM Department', textTa: 'அரசாணை எண் 133 மனிதவள மேலாண்மைத் துறை' },
      { key: 'C', textEn: 'G.O. Ms. No. 82 P&AR Department', textTa: 'அரசாணை எண் 82 ப&நிசீ துறை' },
      { key: 'D', textEn: 'G.O. Ms. No. 45 Law Department', textTa: 'அரசாணை எண் 45 சட்டத்துறை' }
    ],
    correctAnswer: 'A',
    explanationEn: 'G.O. Ms. No. 613 was issued on 16 September 1921 by the Panagal Raja Ministry, mandating proportional communal representation across all public departments.',
    explanationTa: 'அரசாணை எண் 613 பனகல் அரசர் அமைச்சரவையால் 1921 செப்டம்பர் 16 அன்று பிறப்பிக்கப்பட்டு அனைத்துத் துறைகளிலும் வகுப்புவாரி பிரதிநிதித்துவத்தை கட்டாயமாக்கியது.',
    unitTopic: 'Unit 9: Social Justice & Reservation Trajectory'
  },
  {
    id: 'sj-q2',
    questionEn: 'Under which Prime Minister and through which Constitutional Amendment Act was Article 15(4) inserted into the Indian Constitution following the Champakam Dorairajan case verdict?',
    questionTa: 'செண்பகம் துரைராஜன் வழக்கின் தீர்ப்பைத் தொடர்ந்து, எந்தப் பிரதமரின் கீழ், எந்த அரசியலமைப்புத் திருத்தச் சட்டத்தின் மூலம் பிரிவு 15(4) இந்திய அரசியலமைப்பில் சேர்க்கப்பட்டது?',
    options: [
      { key: 'A', textEn: 'Jawaharlal Nehru — 1st Amendment Act, 1951', textTa: 'ஜவஹர்லால் நேரு — 1-வது சட்டத்திருத்தம், 1951' },
      { key: 'B', textEn: 'Indira Gandhi — 42nd Amendment Act, 1976', textTa: 'இந்திரா காந்தி — 42-வது சட்டத்திருத்தம், 1976' },
      { key: 'C', textEn: 'P.V. Narasimha Rao — 76th Amendment Act, 1994', textTa: 'பி.வி. நரசிம்ம ராவ் — 76-வது சட்டத்திருத்தம், 1994' },
      { key: 'D', textEn: 'Morarji Desai — 44th Amendment Act, 1978', textTa: 'மொரார்ஜி தேசாய் — 44-வது சட்டத்திருத்தம், 1978' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Following Periyar\'s mass agitations against the invalidation of the Communal G.O., Prime Minister Nehru introduced the First Constitutional Amendment in 1951, inserting Article 15(4).',
    explanationTa: 'பெரியாரின் போராட்டத்தின் எதிரொலியாக பிரதமர் நேரு 1951-ல் முதலாவது அரசியலமைப்புச் சட்டத் திருத்தத்தைக் கொண்டுவந்து பிரிவு 15(4)-ஐ அரசியலமைப்பில் இணைத்தார்.',
    unitTopic: 'Unit 8: Political History of Tamil Nadu'
  },
  {
    id: 'sj-q3',
    questionEn: 'Which Constitutional Amendment Act placed Tamil Nadu Act 45 of 1994 (enforcing 69% reservation) into the Ninth Schedule under Article 31B?',
    questionTa: 'தமிழகத்தின் 69% இடஒதுக்கீட்டுச் சட்டமான சட்டம் 45/1994-ஐ அரசியலமைப்பின் 9-வது அட்டவணையில் பிரிவு 31B-ன் கீழ் சேர்த்த சட்டத்திருத்தம் எது?',
    options: [
      { key: 'A', textEn: '52nd Amendment Act', textTa: '52-வது சட்டத்திருத்தம்' },
      { key: 'B', textEn: '76th Amendment Act, 1994', textTa: '76-வது சட்டத்திருத்தம், 1994' },
      { key: 'C', textEn: '86th Amendment Act', textTa: '86-வது சட்டத்திருத்தம்' },
      { key: 'D', textEn: '103rd Amendment Act', textTa: '103-வது சட்டத்திருத்தம்' }
    ],
    correctAnswer: 'B',
    explanationEn: 'The 76th Constitutional Amendment Act, 1994 inserted Tamil Nadu Reservation Act 45 of 1994 as Entry 257A in the Ninth Schedule, insulating it under Article 31B.',
    explanationTa: '76-வது அரசியலமைப்பு சட்டத்திருத்தம் 1994-ல் நிறைவேற்றப்பட்டு, தமிழகத்தின் 69% இடஒதுக்கீட்டுச் சட்டத்தை 9-வது அட்டவணையில் 257A பதிவாக இணைத்து பாதுகாப்பு அளித்தது.',
    unitTopic: 'Unit 9: Welfare Schemes & Constitutional Safeguards'
  },
  {
    id: 'sj-q4',
    questionEn: 'In which year and at which historic conference did Arignar Anna move the resolution renaming the South Indian Liberal Federation (Justice Party) as Dravidar Kazhagam?',
    questionTa: 'நீதிக்கட்சியை "திராவிடர் கழகம்" என பெயர் மாற்றம் செய்யும் தீர்மானத்தை பேரறிஞர் அண்ணா எந்த ஆண்டு, எந்த மாநாட்டில் முன்மொழிந்தார்?',
    options: [
      { key: 'A', textEn: '1929 Chengalpattu Conference', textTa: '1929 செங்கல்பட்டு மாநாடு' },
      { key: 'B', textEn: '1938 Madras Women Conference', textTa: '1938 சென்னை பெண்கள் மாநாடு' },
      { key: 'C', textEn: '1944 Salem Conference', textTa: '1944 சேலம் மாநாடு' },
      { key: 'D', textEn: '1949 Royapuram Robinson Park', textTa: '1949 ராயபுரம் ராபின்சன் பூங்கா' }
    ],
    correctAnswer: 'C',
    explanationEn: 'At the historic Salem Conference on 27 August 1944, Anna moved the resolution renaming the Justice Party as Dravidar Kazhagam (DK).',
    explanationTa: '1944 ஆகஸ்ட் 27 அன்று நடைபெற்ற வரலாற்றுச் சிறப்புமிக்க சேலம் மாநாட்டில் அண்ணா இத்தீர்மானத்தை முன்மொழிந்து நிறைவேற்றினார்.',
    unitTopic: 'Unit 8: Self Respect Movement & Dravidian Politics'
  },
  {
    id: 'sj-q5',
    questionEn: 'Which journal was founded in 1893 by Rao Sahib Rettaimalai Srinivasan to voice the social and civil rights of the depressed classes in Madras Presidency?',
    questionTa: 'சென்னை மாகாணத்தில் ஒடுக்கப்பட்ட மக்களின் சமூக மற்றும் குடிமை உரிமைகளுக்காக 1893-ல் ராவ் சாகிப் இரட்டைமலை சீனிவாசனால் தொடங்கப்பட்ட இதழ் எது?',
    options: [
      { key: 'A', textEn: 'Oru Paisa Tamizhan', textTa: 'ஒரு பைசா தமிழன்' },
      { key: 'B', textEn: 'Paraiyan', textTa: 'பறையன்' },
      { key: 'C', textEn: 'Dravidan', textTa: 'திராவிடன்' },
      { key: 'D', textEn: 'Kudi Arasu', textTa: 'குடி அரசு' }
    ],
    correctAnswer: 'B',
    explanationEn: 'Rettaimalai Srinivasan established the historic monthly/weekly journal "Paraiyan" in October 1893. (Iyothee Thass founded "Oru Paisa Tamizhan" in 1907).',
    explanationTa: 'இரட்டைமலை சீனிவாசன் 1893 அக்டோபரில் "பறையன்" இதழைத் தொடங்கினார். (அயோத்திதாசர் 1907-ல் "ஒரு பைசா தமிழன்" இதழைத் தொடங்கினார்).',
    unitTopic: 'Unit 8: Leaders of Tamil Nadu'
  }
];
