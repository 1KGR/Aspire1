/**
 * ASPIRE1 — TAMIL NADU FREEDOM STRUGGLE & WOMEN PATRIOTS (UNIT 8) DATA
 *
 * Authored from TNSCERT Samacheer Kalvi 10th & 11th Standard History textbooks,
 * official Tamil Nadu Gazetteers, and Tamil Nadu Freedom Fighters Archives.
 *
 * Essential for:
 * - TNPSC Group 1, Group 2/2A, and Group 4 (Unit 8: Early uprisings against British rule,
 *   1806 Vellore Mutiny, Role of Tamil Nadu in freedom struggle, Women in freedom struggle).
 */

export type FreedomPeriod = 'EARLY_REVOLT_1755_1801' | 'VELLORE_MUTINY_1806' | 'SWADESHI_ERA_1905_1919' | 'GANDHIAN_ERA_1920_1947';

export interface FreedomFighterProfile {
  id: string;
  nameEn: string;
  nameTa: string;
  titleEn: string;
  titleTa: string;
  period: FreedomPeriod;
  placeOfBirth: string;
  associatedRegion: string;
  keyEventsEn: string[];
  keyEventsTa: string[];
  literaryWorksJournalsEn: string[];
  literaryWorksJournalsTa: string[];
  britishOppositionEntity: string;
  martyrdomYearPlaceEn: string;
  martyrdomYearPlaceTa: string;
  examTrapPointsEn: string[];
  examTrapPointsTa: string[];
  isWomanPatriot: boolean;
}

export interface FreedomBattleSite {
  id: string;
  siteNameEn: string;
  siteNameTa: string;
  year: number;
  district: string;
  leadersInvolvedEn: string;
  leadersInvolvedTa: string;
  historicalSignificanceEn: string;
  historicalSignificanceTa: string;
  britishCommanderEn: string;
}

export interface FreedomStruggleQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  pyqRef: string;
}

export const TN_FREEDOM_FIGHTERS: FreedomFighterProfile[] = [
  {
    id: 'puli-thevar',
    nameEn: 'Puli Thevar',
    nameTa: 'பூலித்தேவர்',
    titleEn: 'The Pioneer of Armed Anti-British Resistance (Nerkattumseval)',
    titleTa: 'ஆங்கிலேயருக்கு எதிரான முதல் ஆயுதப் புரட்சியாளர்',
    period: 'EARLY_REVOLT_1755_1801',
    placeOfBirth: 'Nerkattumseval (Tirunelveli District)',
    associatedRegion: 'Palayakkarar of Western Palayam',
    keyEventsEn: [
      'In 1755, successfully routed the joint forces of Col. Alexander Heron and Mahfuz Khan at Kalakkad.',
      'Formed a confederacy of Western Palayakkarars against the British East India Company and Nawab of Arcot.',
      'Fought with great valor against Yusuf Khan (Khan Sahib / Maruthanayagam) who laid siege to Nerkattumseval in 1761.',
      'Recaptured Nerkattumseval in 1764 after the execution of Yusuf Khan, before Captain Campbell recaptured it in 1767.',
    ],
    keyEventsTa: [
      '1755-ல் கர்னல் ஹெரான் மற்றும் மாபூஸ்கான் படைகளை களக்காடு போரில் விரட்டியடித்தார்.',
      'ஆங்கில கிழக்கிந்திய கம்பெனிக்கு எதிராக மேற்கு பாளையக்காரர்களின் கூட்டமைப்பை உருவாக்கினார்.',
      '1761-ல் நெற்கட்டும்செவலை முற்றுகையிட்ட யூசுப்கானுக்கு (கான் சாகிப்) எதிராக தீரத்துடன் போரிட்டார்.',
      '1764-ல் யூசுப்கான் மறைவுக்குப் பின் மீண்டும் நெற்கட்டும்செவலைக் கைப்பற்றி 1767 வரை ஆட்சி செய்தார்.',
    ],
    literaryWorksJournalsEn: ['None (Warrior Chieftain)'],
    literaryWorksJournalsTa: ['போர் தளபதி மரபு'],
    britishOppositionEntity: 'British East India Company & Nawab of Arcot',
    martyrdomYearPlaceEn: 'Circa 1767, Escaped / Disappeared at Sankaran Kovil',
    martyrdomYearPlaceTa: 'சுமார் 1767, சங்கரன்கோவில் பகுதியில் தலைமறைவு',
    examTrapPointsEn: [
      'Examiner Trap: Puli Thevar was the FIRST Indian ruler to defeat the British East India Company army (Battle of Kalakkad, 1755).',
      'The Dutch, Hyder Ali, and the French could NOT assist Puli Thevar due to ongoing Carnatic & Mysore wars.',
    ],
    examTrapPointsTa: [
      'தேர்வாணையப் பொறி: ஆங்கிலேயரை போர்க்களத்தில் தோற்கடித்த முதல் இந்திய மன்னர் பூலித்தேவரே (களக்காடு போர், 1755).',
      'ஹைதர் அலி மற்றும் பிரெஞ்சுப் படைகள் தங்கள் சொந்தப் போர்களினால் பூலித்தேவருக்கு உதவ இயலவில்லை.',
    ],
    isWomanPatriot: false,
  },
  {
    id: 'velu-nachiyar',
    nameEn: 'Rani Velu Nachiyar',
    nameTa: 'வீரமங்கை வேலு நாச்சியார்',
    titleEn: 'Veeramangai — First Queen in India to Wage War and Defeat the British',
    titleTa: 'ஆங்கிலேயரை போரில் வென்ற முதல் இந்திய அரசி (வீரமங்கை)',
    period: 'EARLY_REVOLT_1755_1801',
    placeOfBirth: 'Ramanathapuram (Sethupathi Dynasty)',
    associatedRegion: 'Queen of Sivagangai (1780–1790)',
    keyEventsEn: [
      'Following the murder of her husband Muthu Vaduganathar by British forces at Kalaiyar Kovil (1772), escaped to Virupachi near Dindigul under the protection of Gopala Nayakar.',
      'Formed military alliance with Hyder Ali of Mysore, who provided 5,000 cavalry and 5,000 infantry after she conversed with him in fluent Urdu.',
      'Formed "Udaiyal" women army unit commanded by Kuyili. Kuyili became the first human suicide bomber in Indian history by setting herself ablaze and jumping into the British ammunition dump.',
      'Recaptured Sivagangai fort in 1780, crowned herself queen with the support of Marudu Brothers.',
    ],
    keyEventsTa: [
      '1772-ல் காளையார் கோவில் போரில் கணவர் முத்து வடுகநாதர் கொல்லப்பட்ட பின், திண்டுக்கல் விருப்பாச்சி கோபால நாயக்கரிடம் அடைக்கலம் புகுந்தார்.',
      'மைசூர் ஹைதர் அலியுடன் உருது மொழியில் உரையாடி 5,000 குதிரைப்படை & 5,000 காலாட்படை உதவிகளைப் பெற்றார்.',
      'குயிலி தலைமையில் "உடையாள்" என்ற பெண்கள் படையை உருவாக்கினார். குயிலி தன் மீது தீ வைத்துக் கொண்டு பிரிட்டிஷ் ஆயுதக் கிடங்கில் குதித்து முதல் தற்கொலைப்படை வீராங்கனையானார்.',
      '1780-ல் சிவகங்கை கோட்டையை மீண்டும் மீட்டு அரசியாக முடிசூட்டிக் கொண்டார்.',
    ],
    literaryWorksJournalsEn: ['Proficient in Tamil, Telugu, Malayalam, French, Urdu, and English'],
    literaryWorksJournalsTa: ['தமிழ், தெலுங்கு, மலையாளம், பிரெஞ்சு, உருது மற்றும் ஆங்கிலத்தில் புலமை'],
    britishOppositionEntity: 'Lt. Col. Bon Jour & Nawab of Arcot',
    martyrdomYearPlaceEn: '1796, Sivagangai',
    martyrdomYearPlaceTa: '1796, சிவகங்கை',
    examTrapPointsEn: [
      'Velu Nachiyar fought and defeated the British 77 years BEFORE Rani of Jhansi (1857)!',
      'Kuyili was the commander of the Udaiyal suicide squad; Udaiyal was a shepherd girl executed by the British for refusing to betray Velu Nachiyar.',
    ],
    examTrapPointsTa: [
      'ஜான்சி ராணிக்கு (1857) 77 ஆண்டுகளுக்கு முன்பே பிரிட்டிஷாரை போரில் வென்றவர் வேலு நாச்சியார்!',
      'குயிலி "உடையாள்" படைக்கு தளபதி; உடையாள் என்பவள் வேலு நாச்சியாரைக் காட்டிக் கொடுக்க மறுத்து பிரிட்டிஷாரால் கொல்லப்பட்ட ஆடு மேய்க்கும் பெண்.',
    ],
    isWomanPatriot: true,
  },
  {
    id: 'veerapandiya-kattabomman',
    nameEn: 'Veerapandiya Kattabomman',
    nameTa: 'வீரபாண்டிய கட்டபொம்மன்',
    titleEn: 'Legendary Rebel Palayakkarar of Panchalankurichi',
    titleTa: 'பாஞ்சாலங்குறிச்சி மாவீரர்',
    period: 'EARLY_REVOLT_1755_1801',
    placeOfBirth: 'Panchalankurichi (Thoothukudi District)',
    associatedRegion: 'Eastern Palayam Chieftain',
    keyEventsEn: [
      'Refused to pay tax (kist) to the British. Met Collector Colin Jackson at Ramanathapuram Palace on 19 Sept 1798; escaped confrontation where Deputy Collector Clarke was killed.',
      'Formed South Indian Rebellion Confederation with Marudu Pandiyar and Gopala Nayakar of Virupachi.',
      'Major Bannerman besieged Panchalankurichi on 5 Sept 1799. Kattabomman escaped to the forests of Pudukkottai.',
      'Betrayed by Raja of Pudukkottai (Vijaya Raghunatha Tondaiman), captured, and hanged at Kayathar on 16 October 1799 in front of all fellow Palayakkarars.',
    ],
    keyEventsTa: [
      'ஆங்கிலேயருக்கு வரி (கிஸ்தி) செலுத்த மறுத்தார். 1798 செப்டம்பர் 19-ல் ராமநாதபுரத்தில் கலெக்டர் காலின் ஜாக்சனை சந்தித்து தப்பினார்; அங்கே கிளார்க் கொல்லப்பட்டார்.',
      'மருது சகோதரர்கள் மற்றும் விருப்பாச்சி கோபால நாயக்கருடன் இணைந்து தென்னிந்திய கூட்டமைப்பை உருவாக்கினார்.',
      'மேஜர் பானர்மேன் 1799 செப்டம்பர் 5-ல் பாஞ்சாலங்குறிச்சி கோட்டையைத் தாக்கினார். கட்டபொம்மன் புதுக்கோட்டை காடுகளுக்கு தப்பினார்.',
      'புதுக்கோட்டை மன்னன் விஜயரகுநாத தொண்டைமானால் காட்டிக் கொடுக்கப்பட்டு, 1799 அக்டோபர் 16-ல் கயத்தாற்றில் தூக்கிலிடப்பட்டார்.',
    ],
    literaryWorksJournalsEn: ['Sundaralingam (his commander who blew up British arms dump)'],
    literaryWorksJournalsTa: ['சுந்தரலிங்கம் (ஆயுதக் கிடங்கை தகர்த்த இவரது படைத்தளபதி)'],
    britishOppositionEntity: 'Major Bannerman & Colin Jackson',
    martyrdomYearPlaceEn: '16 October 1799, Hanged at Kayathar Tamarind Tree',
    martyrdomYearPlaceTa: '16 அக்டோபர் 1799, கயத்தாறு புளியமரத்தில் தூக்கு',
    examTrapPointsEn: [
      'Collector Jackson was suspended and replaced by S.R. Lushington after Kattabomman represented to Edward Clive.',
      'Kattabomman was hanged at Kayathar, whereas his minister Sivasubramaniam was executed earlier at Nagalapuram on 13 Sept 1799.',
    ],
    examTrapPointsTa: [
      'எட்வர்ட் கிளைவிடம் முறையிட்டதால் கலெக்டர் ஜாக்சன் பணிநீக்கம் செய்யப்பட்டு எஸ்.ஆர். லூஷிங்டன் புதிய ஆட்சியரானார்.',
      'கட்டபொம்மன் கயத்தாறிலும், அவரது அமைச்சர் சிவசுப்பிரமணியனார் நாகலாபுரத்திலும் (13 செப்டம்பர் 1799) தூக்கிலிடப்பட்டனர்.',
    ],
    isWomanPatriot: false,
  },
  {
    id: 'marudu-brothers',
    nameEn: 'Marudu Brothers (Periya Marudu & Chinna Marudu)',
    nameTa: 'மருது சகோதரர்கள் (பெரிய மருது & சின்ன மருது)',
    titleEn: 'Lions of Sivagangai & Authors of Tiruchirappalli Proclamation (1801)',
    titleTa: 'சிவகங்கை சிங்கங்கள் & திருச்சி பிரகடன நாயகர்கள் (1801)',
    period: 'EARLY_REVOLT_1755_1801',
    placeOfBirth: 'Narikkudi near Ramnad / Sivagangai',
    associatedRegion: 'Ministers & De-facto Rulers of Sivagangai',
    keyEventsEn: [
      'Assisted Velu Nachiyar in recapturing Sivagangai in 1780. Periya Marudu (Vellai Marudu) was ruler and Chinna Marudu was minister.',
      'On 12 June 1801, issued the historic "Tiruchirappalli Proclamation of Independence", calling all Indians across religion to unite and expel the British. Pasted on the walls of Nawab’s Palace in Tiruchirappalli and Srirangam Temple.',
      'Allied with Dheeran Chinnamalai, Kerala Varma, and Gopala Nayakar in the Great South Indian Rebellion (1800–1801).',
      'Defeated by Col. Agnew and Col. Innes. Hanged at Tiruppathur Fort on 24 October 1801 along with their sons and commanders.',
    ],
    keyEventsTa: [
      '1780-ல் வேலு நாச்சியார் சிவகங்கையை மீட்க உதவினர். பெரிய மருது மன்னராகவும் சின்ன மருது முதலமைச்சராகவும் செயல்பட்டனர்.',
      '1801 ஜூன் 12-ல் வரலாற்று சிறப்புமிக்க "திருச்சிராப்பள்ளி சுதந்திரப் பிரகடனம்" வெளியிட்டனர். இது திருச்சி நவாப் அரண்மனை மற்றும் ஸ்ரீரங்கம் கோயில் சுவர்களில் ஒட்டப்பட்டது.',
      'தீரன் சின்னமலை, கேரள வர்மா மற்றும் கோபால நாயக்கருடன் இணைந்து தென்னிந்திய கூட்டமைப்பை வழிநடத்தினர்.',
      'கர்னல் அக்னியூ மற்றும் கர்னல் இன்னிஸ் படைகளால் தோற்கடிக்கப்பட்டு, 1801 அக்டோபர் 24-ல் திருப்பத்தூர் கோட்டையில் தூக்கிலிடப்பட்டனர்.',
    ],
    literaryWorksJournalsEn: ['Tiruchirappalli Proclamation (1801) — First written call for Indian Independence'],
    literaryWorksJournalsTa: ['திருச்சிராப்பள்ளி சுதந்திரப் பிரகடனம் (1801) — விடுதலைக்கான முதல் எழுத்துப்பூர்வ அறைகூவல்'],
    britishOppositionEntity: 'Col. Agnew, Col. Innes, and Col. Macaulay',
    martyrdomYearPlaceEn: '24 October 1801, Hanged at Tiruppathur Fort',
    martyrdomYearPlaceTa: '24 அக்டோபர் 1801, திருப்பத்தூர் கோட்டையில் தூக்கு',
    examTrapPointsEn: [
      'The Tiruchirappalli Proclamation was the FIRST pan-Indian call for armed independence against the British, 56 years before 1857.',
      'Following their execution, 73 rebels including Chinna Marudu’s son Doraisamy were deported to Penang (Prince of Wales Island).',
      'The Karnataka Treaty was signed on 31 July 1801, directly annexing Tamil Nadu into British direct rule.',
    ],
    examTrapPointsTa: [
      '1857-க்கு 56 ஆண்டுகளுக்கு முன்பே அனைத்து இந்தியர்களையும் ஒன்றிணைத்த முதல் விடுதலை அழைப்பு திருச்சி பிரகடனமே.',
      'மருது சகோதரர்கள் மறைவுக்குப் பின் துரைசாமி உட்பட 73 விடுதலைப் போராட்ட வீரர்கள் பினாங்கு தீவிற்கு நாடு கடத்தப்பட்டனர்.',
      '31 ஜூலை 1801-ல் கர்நாடக உடன்படிக்கை மூலம் தமிழகம் முழுவதையும் ஆங்கிலேயர் தங்கள் நேரடி கட்டுப்பாட்டில் கொண்டுவந்தனர்.',
    ],
    isWomanPatriot: false,
  },
  {
    id: 'dheeran-chinnamalai',
    nameEn: 'Dheeran Chinnamalai',
    nameTa: 'தீரன் சின்னமலை (தீர்த்தகிரி)',
    titleEn: 'The Guerilla Commander of Kongu Region (Sankagiri)',
    titleTa: 'கொங்கு நாட்டின் கொரில்லா போர் மாவீரர் (சங்ககிரி)',
    period: 'EARLY_REVOLT_1755_1801',
    placeOfBirth: 'Melapalayam, Kangeyam (Kongu Region)',
    associatedRegion: 'Palayakkarar of Kongu Nadu',
    keyEventsEn: [
      'Originally named Theerthagiri. Defied Tipu Sultan’s Diwan Mohammed Ali at Sivanmalai and took taxes, earning the name "Chinnamalai". Later allied with Tipu Sultan against the British.',
      'Fought the British at Cauvery (1801), Odanilai (1802), and Arachalur (1804) using guerilla tactics, defeating British forces each time.',
      'Built a fort at Odanilai and launched surprise attacks without modern cannons.',
      'Betrayed by his cook Nallappan, captured by the British, and hanged along with his brothers at Sankagiri Fort on 31 July 1805.',
    ],
    keyEventsTa: [
      'இயற்பெயர் தீர்த்தகிரி. திப்பு சுல்தானின் திவான் முகமது அலியை சிவன்மலைக்கும் சென்னிமலைக்கும் இடையே வழிமறித்து வரிப்பணத்தை பறித்து ஏழைகளுக்கு கொடுத்து "சின்னமலை" என்று அழைக்கப்பட்டார்.',
      'காவேரி (1801), ஓடாநிலை (1802), மற்றும் அரச்சலூர் (1804) போர்களில் கொரில்லா முறையில் ஆங்கிலேயரை தோற்கடித்தார்.',
      'ஓடாநிலையில் கோட்டை கட்டி ஆங்கிலேயருக்கு அடங்காமல் ஆட்சி செய்தார்.',
      'சமையற்காரன் நல்லப்பன் என்பவனால் காட்டிக் கொடுக்கப்பட்டு, 1805 ஜூலை 31-ல் சகோதரர்களுடன் சங்ககிரி கோட்டையில் தூக்கிலிடப்பட்டார்.',
    ],
    literaryWorksJournalsEn: ['Guerilla War Tactician'],
    literaryWorksJournalsTa: ['கொரில்லா போர் உத்தி'],
    britishOppositionEntity: 'British East India Company',
    martyrdomYearPlaceEn: '31 July 1805, Sankagiri Fort',
    martyrdomYearPlaceTa: '31 ஜூலை 1805, சங்ககிரி கோட்டை உச்சி',
    examTrapPointsEn: [
      'Battles fought by Chinnamalai: 1801 Cauvery, 1802 Odanilai, 1804 Arachalur (All three were won by Chinnamalai!).',
      'Execution date: 31 July 1805 (celebrated as State Martyrdom Day in TN).',
    ],
    examTrapPointsTa: [
      'சின்னமலை வென்ற போர்கள்: 1801 காவிரி போர், 1802 ஓடாநிலை போர், 1804 அரச்சலூர் போர் (மூன்றிலும் சின்னமலை வெற்றி பெற்றார்!).',
      'தூக்கிலிடப்பட்ட நாள்: 31 ஜூலை 1805.',
    ],
    isWomanPatriot: false,
  },
  {
    id: 'vellore-mutiny-1806',
    nameEn: 'Vellore Mutiny (10 July 1806)',
    nameTa: 'வேலூர் புரட்சி (10 ஜூலை 1806)',
    titleEn: 'The Real First War of Indian Independence (Precursor to 1857)',
    titleTa: 'இந்திய முதல் விடுதலைப் போர் (1857-க்கு வழிகாட்டி)',
    period: 'VELLORE_MUTINY_1806',
    placeOfBirth: 'Vellore Fort',
    associatedRegion: '1st and 23rd Regiments of Madras Native Infantry',
    keyEventsEn: [
      'Commander-in-Chief Sir John Cradock introduced new military turban (Agnew’s turban), prohibited caste marks, ear-rings, and mandated clean shaves.',
      'Sons of Tipu Sultan (Fateh Hyder) interned in Vellore Fort inspired sepoy uprising.',
      'At 2:00 AM on 10 July 1806, sepoys of the 1st and 23rd Regiments under Subedar Sheik Adam and Jamadar Sheik Hussain attacked European quarters. Col. Fancourt was the first officer killed.',
      'Col. Gillespie rushed from Arcot with 19th Dragoons, blew open the fort gates, and brutally crushed the uprising, killing over 800 Indian soldiers.',
    ],
    keyEventsTa: [
      'சர் ஜான் கிராடாக் புதிய தலைப்பாகையை (அக்னியூ டர்பன்) அறிமுகப்படுத்தி, சமயக் குறிகள், கடுக்கண், மற்றும் தாடியைத் தடை செய்தார்.',
      'வேலூர் கோட்டையில் சிறைவைக்கப்பட்டிருந்த திப்பு சுல்தானின் மகன் பதே ஹைதர் புரட்சியாளர்களுக்கு ஆதரவளித்தார்.',
      '1806 ஜூலை 10 அதிகாலை 2 மணிக்கு, 1 மற்றும் 23-ஆம் ரெஜிமென்ட் வீரர்கள் கர்னல் பான்கோர்ட்டைக் கொன்று புரட்சியைத் தொடங்கினர்.',
      'ஆற்காட்டிலிருந்து கர்னல் கில்லஸ்பி 19-வது குதிரைப்படையுடன் வந்து பீரங்கிகளால் கோட்டைக் கதவுகளைத் தகர்த்து 800-க்கும் மேற்பட்ட வீரர்களைப் படுகொலை செய்தார்.',
    ],
    literaryWorksJournalsEn: ['V.D. Savarkar designated Vellore Mutiny as the true prelude to 1857'],
    literaryWorksJournalsTa: ['வி.டி. சாவர்க்கர் வேலூர் புரட்சியை 1857-ன் முன்னோடி என விவரித்தார்'],
    britishOppositionEntity: 'Governor Lord William Bentinck, Sir John Cradock, Col. Gillespie',
    martyrdomYearPlaceEn: '10 July 1806, Vellore Fort',
    martyrdomYearPlaceTa: '10 ஜூலை 1806, வேலூர் கோட்டை',
    examTrapPointsEn: [
      'First British officer killed: Col. Fancourt (Commander of the garrison), followed by Lt. Col. Armstrong.',
      'Consequences: Governor William Bentinck and Sir John Cradock were recalled to England; Tipu’s sons transferred to Calcutta.',
      'Mustafa Beg was the sepoy who gave prior warning of the mutiny to the British.',
    ],
    examTrapPointsTa: [
      'முதலில் கொல்லப்பட்ட ஆங்கிலேய அதிகாரி கர்னல் பான்கோர்ட்; அடுத்து லெப்டினன்ட் கர்னல் ஆம்ஸ்ட்ராங்.',
      'விளைவு: கவர்னர் வில்லியம் பெண்டிங்க் மற்றும் கிராடாக் லண்டனுக்கு திருப்பி அழைக்கப்பட்டனர்; திப்பு குடும்பத்தினர் கல்கத்தாவிற்கு மாற்றப்பட்டனர்.',
      'புரட்சிக்கு முன்னரே ஆங்கிலேயருக்கு தகவல் கொடுத்த சிப்பாய் முஸ்தபா பேக்.',
    ],
    isWomanPatriot: false,
  },
  {
    id: 'voc-chidambaranar',
    nameEn: 'V.O. Chidambaranar (Kappalottiya Thamizhan)',
    nameTa: 'வ.உ. சிதம்பரனார் (கப்பலோட்டிய தமிழன்)',
    titleEn: 'Kappalottiya Thamizhan & Father of Swadeshi Shipping',
    titleTa: 'கப்பலோட்டிய தமிழன் & செக்கிழுத்த செம்மல்',
    period: 'SWADESHI_ERA_1905_1919',
    placeOfBirth: 'Ottapidaram (Thoothukudi District)',
    associatedRegion: 'Thoothukudi & Tirunelveli',
    keyEventsEn: [
      'In 1906, established the "Swadeshi Steam Navigation Company" with capital of ₹10 Lakhs, purchasing two ships: S.S. Galia and S.S. Lawoe to run between Tuticorin and Colombo.',
      'Organized the Coral Mill Strike in Thoothukudi in March 1908 alongside Subramania Siva, achieving reduced work hours and higher wages.',
      'Celebrated the release of Bipin Chandra Pal as "Swarajya Day" in Tirunelveli (1908), defying British ban.',
      'Arrested for sedition and awarded double life imprisonment (40 years). Subjected to rigorous hard labor, pulling the oil press (chekku) in Coimbatore central jail.',
    ],
    keyEventsTa: [
      '1906-ல் ₹10 லட்சம் மூலதனத்துடன் "சுதேசி நீராவி கப்பல் கம்பெனி" தொடங்கி எஸ்.எஸ். காலியா & எஸ்.எஸ். லாவோ என்ற இரு கப்பல்களை தூத்துக்குடி-கொழும்பு இடையே இயக்கினார்.',
      '1908 மார்ச்சில் சுப்பிரமணிய சிவாவுடன் இணைந்து தூத்துக்குடி கோரல் மில் தொழிலாளர் வேலைநிறுத்தத்தை முன்னெடுத்து வெற்றி கண்டார்.',
      'பிபின் சந்திர பால் விடுதலையை "சுயராஜ்ய நாளாக" நெல்லையில் கொண்டாடியதற்காக கைது செய்யப்பட்டார்.',
      'தேசத்துரோக குற்றச்சாட்டில் இரட்டை ஆயுள் தண்டனை (40 ஆண்டுகள்) விதிக்கப்பட்டு கோவை சிறையில் செக்கிழுக்க வைக்கப்பட்டார்.',
    ],
    literaryWorksJournalsEn: ['Meyyaram', 'Meyyarivu', 'Autobiography in verse', 'Commentary on Thirukkural'],
    literaryWorksJournalsTa: ['மெய்யறம்', 'மெய்யறிவு', 'கவிதை வடிவிலான சுயசரிதை', 'திருக்குறள் உரை'],
    britishOppositionEntity: 'Collector Robert William d’Escourt Ashe & Judge Pinhey',
    martyrdomYearPlaceEn: '1872–1936, Thoothukudi',
    martyrdomYearPlaceTa: '1872–1936, தூத்துக்குடி',
    examTrapPointsEn: [
      'Names of the two Swadeshi ships: S.S. Galia and S.S. Lawoe (frequently tested in Group 2 & 4!).',
      'Judge Pinhey convicted VOC to double life imprisonment; British ship company was British India Steam Navigation Company (BISNC).',
    ],
    examTrapPointsTa: [
      'சுதேசி கப்பல்களின் பெயர்கள்: எஸ்.எஸ். காலியா மற்றும் எஸ்.எஸ். லாவோ (அடிக்கடி கேட்கப்படும் வினா!).',
      'இரட்டை ஆயுள் தண்டனை விதித்த நீதிபதி பின்ஹே; எதிர்த்து நின்ற பிரிட்டிஷ் நிறுவனம் BISNC.',
    ],
    isWomanPatriot: false,
  },
  {
    id: 'subramania-bharati',
    nameEn: 'Mahakavi Subramania Bharati',
    nameTa: 'மகாகவி சுப்பிரமணிய பாரதியார்',
    titleEn: 'The National Bard of Indian Renaissance & Women Empowerment',
    titleTa: 'மகாகவி & விடுதலைப் பாவலர்',
    period: 'SWADESHI_ERA_1905_1919',
    placeOfBirth: 'Ettayapuram (Thoothukudi District)',
    associatedRegion: 'Chennai, Ettayapuram, and Pondicherry (Exile)',
    keyEventsEn: [
      'Sub-editor of *Swadesamitran* in 1904 under G. Subramania Iyer.',
      'Attended the 1907 Surat Congress session, supporting the Extremist wing led by Bal Gangadhar Tilak.',
      'Fled to French-ruled Pondicherry in 1908 to escape British arrest warrants; published *India* in red ink from Pondicherry.',
      'Met Sister Nivedita in 1905, whom he hailed as his spiritual teacher (Gnana Guru) and who inspired his lifelong devotion to women’s liberation.',
    ],
    keyEventsTa: [
      '1904-ல் ஜி. சுப்பிரமணிய அய்யரின் *சுதேசமித்திரன்* நாளிதழின் உதவி ஆசிரியரானார்.',
      '1907 சூரத் காங்கிரஸ் மாநாட்டில் திலகரின் தீவிரவாத அணியை ஆதரித்தார்.',
      '1908-ல் கைது நடவடிக்கையிலிருந்து தப்ப பிரெஞ்சு பாண்டிச்சேரிக்கு சென்று அங்கிருந்து *இந்தியா* இதழை சிவப்புத் தாளில் வெளியிட்டார்.',
      '1905-ல் சகோதரி நிவேதிதாவை சந்தித்து அவரைத் தனது "ஞானகுருவாக" ஏற்று பெண்கள் விடுதலைக்கான பாடல்களை இயற்றினார்.',
    ],
    literaryWorksJournalsEn: ['India (Weekly in red ink)', 'Vijaya', 'Suryodhayam', 'Karmayogi', 'Bala Bharatam (English)', 'Panchali Sabatham'],
    literaryWorksJournalsTa: ['இந்தியா (சிவப்புத் தாள் வார இதழ்)', 'விஜயா', 'சூரியோதயம்', 'கர்மயோகி', 'பால பாரதம் (ஆங்கிலம்)', 'பாஞ்சாலி சபதம்'],
    britishOppositionEntity: 'British Sedition Act & Madras Government Censorship',
    martyrdomYearPlaceEn: '11 September 1921, Triplicane, Chennai',
    martyrdomYearPlaceTa: '11 செப்டம்பர் 1921, திருவல்லிக்கேணி, சென்னை',
    examTrapPointsEn: [
      'Examiner Trap: *India* was the FIRST newspaper in Tamil Nadu to introduce political cartoons and caricatures!',
      'Bharati met Sister Nivedita in Calcutta (1905); she was the disciple of Swami Vivekananda.',
    ],
    examTrapPointsTa: [
      'தேர்வாணையப் பொறி: தமிழ்நாட்டிலேயே முதல்முதலில் அரசியல் கேலிச்சித்திரங்களை (கார்ட்டூன்) அறிமுகப்படுத்திய இதழ் *இந்தியா*!',
      'பாரதி தனது ஞானகுருவாக ஏற்ற சகோதரி நிவேதிதாவை கல்கத்தாவில் 1905-ல் சந்தித்தார்.',
    ],
    isWomanPatriot: false,
  },
  {
    id: 'vanchinathan',
    nameEn: 'Vanchinathan (Sankaran)',
    nameTa: 'வாஞ்சிநாதன்',
    titleEn: 'Hero of Maniyachi & Bharata Mata Association Martyr',
    titleTa: 'மணியாச்சி மாவீரர் & பாரத மாதா சங்கம்',
    period: 'SWADESHI_ERA_1905_1919',
    placeOfBirth: 'Shenkottai (Tenkasi / Travancore State)',
    associatedRegion: 'Shenkottai & Maniyachi Junction',
    keyEventsEn: [
      'Member of the secret revolutionary society "Bharata Mata Association" founded by Nilakanta Brahmachari in 1910.',
      'Trained in revolver marksmanship by V.V.S. Iyer at "Dharma Ashram" in Pondicherry.',
      'On 17 June 1911, shot and assassinated Robert William d’Escourt Ashe (District Collector of Tirunelveli who suppressed VOC and Coral Mill Strike) at Maniyachi railway junction.',
      'Immediately shot himself through the mouth on the platform to avoid capture by British police.',
    ],
    keyEventsTa: [
      '1910-ல் நீலகண்ட பிரம்மச்சாரியால் தொடங்கப்பட்ட "பாரத மாதா சங்கம்" என்ற ரகசிய புரட்சி அமைப்பின் உறுப்பினர்.',
      'பாண்டிச்சேரி "தர்ம ஆசிரமத்தில்" வி.வி.எஸ். அய்யரிடம் துப்பாக்கி சுடும் பயிற்சி பெற்றார்.',
      '17 ஜூன் 1911 அன்று மணியாச்சி ரயில் சந்திப்பில், வ.உ.சி.யை கொடுமைப்படுத்திய நெல்லை கலெக்டர் ஆஷை சுட்டுக் கொன்றார்.',
      'ஆங்கிலேயரிடம் பிடிபடாமல் இருக்க அதே மேடையில் தன் வாயில் துப்பாக்கியால் சுட்டு வீரமரணமடைந்தார்.',
    ],
    literaryWorksJournalsEn: ['Letter found in his pocket proclaiming action in defense of Sanatana Dharma and motherland'],
    literaryWorksJournalsTa: ['அவரது சட்டைப்பையில் இருந்த வீரப் பிரகடனக் கடிதம்'],
    britishOppositionEntity: 'Collector Robert William d’Escourt Ashe',
    martyrdomYearPlaceEn: '17 June 1911, Maniyachi Railway Station (now Vanchi Maniyachi)',
    martyrdomYearPlaceTa: '17 ஜூன் 1911, மணியாச்சி ரயில் நிலையம் (வாஞ்சி மணியாச்சி)',
    examTrapPointsEn: [
      'Maniyachi station was renamed "Vanchi Maniyachi" in his honor.',
      'Ashe was shot in a first-class compartment while traveling to Kodaikanal with his wife Mary Lillian Darracott.',
    ],
    examTrapPointsTa: [
      'மணியாச்சி ரயில் நிலையம் அவரது நினைவாக "வாஞ்சி மணியாச்சி" எனப் பெயர் மாற்றப்பட்டது.',
      'ஆஷ் தனது மனைவியுடன் கொடைக்கானலுக்கு முதல் வகுப்பு பெட்டியில் சென்றபோது சுடப்பட்டார்.',
    ],
    isWomanPatriot: false,
  },
  {
    id: 'tiruppur-kumaran',
    nameEn: 'Tiruppur Kumaran (OKSR Kumarasamy)',
    nameTa: 'திருப்பூர் குமரன் (கொடி காத்த குமரன்)',
    titleEn: 'Kodi Kaatha Kumaran — Flag Defender Martyr of Desabandhu Youth Association',
    titleTa: 'கொடி காத்த குமரன் & தேசபந்து இளைஞர் மன்றம்',
    period: 'GANDHIAN_ERA_1920_1947',
    placeOfBirth: 'Chennimalai (Erode District)',
    associatedRegion: 'Tiruppur',
    keyEventsEn: [
      'Founded the "Desabandhu Youth Association" (தேசபந்து இளைஞர் மன்றம்) in Tiruppur to organize patriotic youth.',
      'On 11 January 1932, led a peaceful protest march in Tiruppur carrying the banned Indian National Flag during Civil Disobedience movement.',
      'Brutally lathi-charged by British reserve police; suffered multiple skull fractures.',
      'Refused to let the National Tri-color fall to the ground even while collapsing unconscious; held the flag tightly to his chest until death on 12 January 1932.',
    ],
    keyEventsTa: [
      'திருப்பூரில் தேசபக்தி இளைஞர்களை ஒன்றிணைக்க "தேசபந்து இளைஞர் மன்றத்தை" நிறுவினார்.',
      '11 ஜனவரி 1932-ல் சட்டமறுப்பு இயக்கத்தின் போது திருப்பூரில் தேசியக் கொடியை ஏந்தி அமைதி ஊர்வலம் நடத்தினார்.',
      'காவல்துறையின் கொடூர தடியடியில் மண்டை உடைந்து ரத்தம் வழிந்தபோதும் தேசியக் கொடியை கீழே விடாமல் நெஞ்சில் ஏந்தி நின்றார்.',
      '12 ஜனவரி 1932 அன்று மருத்துவமனையில் உயிர் துறந்தபோதும் கொடியை உயர்த்திப் பிடித்திருந்ததால் "கொடி காத்த குமரன்" எனப் போற்றப்படுகிறார்.',
    ],
    literaryWorksJournalsEn: ['Desabandhu Youth Association'],
    literaryWorksJournalsTa: ['தேசபந்து இளைஞர் மன்றம்'],
    britishOppositionEntity: 'British Police under Civil Disobedience bans',
    martyrdomYearPlaceEn: '12 January 1932, Tiruppur',
    martyrdomYearPlaceTa: '12 ஜனவரி 1932, திருப்பூர்',
    examTrapPointsEn: [
      'Real name: O.K.S.R. Kumarasamy Mudaliar.',
      'A commemorative stamp was released on his centenary in 2004.',
    ],
    examTrapPointsTa: [
      'இயற்பெயர்: ஓ.கே.எஸ்.ஆர். குமாரசாமி முதலியார்.',
      '2004-ல் இவரது நூற்றாண்டு விழாவை முன்னிட்டு அஞ்சல் தலை வெளியிடப்பட்டது.',
    ],
    isWomanPatriot: false,
  },
  {
    id: 'rukmini-lakshmipathi',
    nameEn: 'Rukmini Lakshmipathi',
    nameTa: 'ருக்மணி லட்சுமிபதி',
    titleEn: 'First Woman in India to be Jailed for Salt Satyagraha & First Female Minister in Madras',
    titleTa: 'உப்பு சத்தியாகிரகத்தில் சிறை சென்ற முதல் பெண் & முதல் பெண் அமைச்சர்',
    period: 'GANDHIAN_ERA_1920_1947',
    placeOfBirth: 'Madras (Chennai)',
    associatedRegion: 'Vedaranyam & Madras Presidency',
    keyEventsEn: [
      'Active leader in the 1930 Vedaranyam Salt Satyagraha led by Rajaji. Arrested and sentenced to one year imprisonment, becoming the first woman in India to serve prison time for the Salt Satyagraha.',
      'Elected to the Madras Legislative Assembly in 1937.',
      'Served as Deputy Speaker of Madras Legislative Assembly (1937–1946).',
      'Became Minister of Public Health in T. Prakasam’s cabinet in 1946 — the FIRST female minister in the Madras Presidency!',
    ],
    keyEventsTa: [
      '1930-ல் ராஜாஜி தலைமையிலான வேதாரண்யம் உப்பு சத்தியாகிரகத்தில் பங்கேற்று ஓராண்டு சிறை தண்டனை பெற்றார்; இந்தியாவில் உப்பு சத்தியாகிரகத்திற்காக சிறை சென்ற முதல் பெண்மணி இவரே.',
      '1937-ல் மெட்ராஸ் சட்டப்பேரவைக்கு தேர்ந்தெடுக்கப்பட்டார்.',
      '1937–1946 வரை சட்டப்பேரவையின் துணை சபாநாயகராகப் பணியாற்றினார்.',
      '1946-ல் டி. பிரகாசம் அமைச்சரவையில் பொது சுகாதாரத் துறை அமைச்சரானார் — சென்னை மாகாணத்தின் முதல் பெண் அமைச்சர்!',
    ],
    literaryWorksJournalsEn: ['Youth League of Madras'],
    literaryWorksJournalsTa: ['மெட்ராஸ் இளைஞர் இயக்கம்'],
    britishOppositionEntity: 'British Madras Police under Salt Act',
    martyrdomYearPlaceEn: '1892–1951, Chennai',
    martyrdomYearPlaceTa: '1892–1951, சென்னை',
    examTrapPointsEn: [
      'Examiner Trap: First woman jailed for Salt Satyagraha in India is Rukmini Lakshmipathi, NOT Sarojini Naidu!',
      'First woman minister of Madras Presidency: Rukmini Lakshmipathi (1946, Health Department).',
    ],
    examTrapPointsTa: [
      'தேர்வாணையப் பொறி: உப்பு சத்தியாகிரகத்தில் சிறை சென்ற முதல் இந்தியப் பெண் ருக்மணி லட்சுமிபதி (சரோஜினி நாயுடு அல்ல!).',
      'சென்னை மாகாணத்தின் முதல் பெண் அமைச்சர்: ருக்மணி லட்சுமிபதி (1946, சுகாதாரத்துறை).',
    ],
    isWomanPatriot: true,
  },
  {
    id: 'anjalai-ammal',
    nameEn: 'Anjalai Ammal',
    nameTa: 'அஞ்சலை அம்மாள்',
    titleEn: "South India's Jhansi Rani (Hailed by Mahatma Gandhi)",
    titleTa: 'தென்னாட்டின் ஜான்சி ராணி (காந்தியடிகளால் புகழப்பட்டவர்)',
    period: 'GANDHIAN_ERA_1920_1947',
    placeOfBirth: 'Mudhanai near Cuddalore',
    associatedRegion: 'Cuddalore & South Arcot',
    keyEventsEn: [
      'Joined Non-Cooperation Movement in 1921. Participated in the famous Neil Statue Satyagraha in Madras (1927).',
      'Sentenced to rigorous imprisonment while pregnant during Civil Disobedience (1931); gave birth to a baby boy in Vellore Jail whom she named "Ammakannu" (Jail Veeran).',
      'When Mahatma Gandhi visited Cuddalore, British police banned him from meeting her; she disguised herself in a purdah in a horse cart and met Gandhi.',
      'Gandhi was so impressed by her courage that he hailed her as "South India’s Jhansi Rani" and took her daughter Leelavathi to Wardha Ashram for education.',
    ],
    keyEventsTa: [
      '1921-ல் ஒத்துழையாமை இயக்கத்தில் இணைந்தார். 1927-ல் சென்னையில் நீல் சிலை சத்தியாகிரகத்தில் பங்கேற்றார்.',
      '1931-ல் கர்ப்பிணியாக இருந்தபோதும் சட்டமறுப்பு போராட்டத்தில் ஈடுபட்டு வேலூர் சிறையில் ஆண் குழந்தையைப் பெற்றெடுத்தார் ("ஜெயில் வீரன்").',
      'காந்தி கடலூர் வந்தபோது இவரை சந்திக்க பிரிட்டிஷ் காவல்துறை தடை விதித்தது; இவர் குதிரை வண்டியில் பர்தா அணிந்து வந்து காந்தியை சந்தித்தார்.',
      'இவரது வீரத்தைக் கண்டு வியந்த காந்தியடிகள் இவரை "தென்னாட்டின் ஜான்சி ராணி" எனப் பாராட்டி, இவரது மகள் லீலாவதியை வார்தா ஆசிரமத்திற்கு அழைத்துச் சென்று படிக்க வைத்தார்.',
    ],
    literaryWorksJournalsEn: ['Neil Statue Satyagraha organizer'],
    literaryWorksJournalsTa: ['நீல் சிலை சத்தியாகிரக போராளி'],
    britishOppositionEntity: 'British South Arcot Administration',
    martyrdomYearPlaceEn: '1890–1961, Cuddalore',
    martyrdomYearPlaceTa: '1890–1961, கடலூர்',
    examTrapPointsEn: [
      'Who hailed Anjalai Ammal as South India’s Jhansi Rani? Mahatma Gandhi.',
      'She was elected to Madras Legislative Assembly twice (1937 and 1946).',
    ],
    examTrapPointsTa: [
      'அஞ்சலை அம்மாளை "தென்னாட்டின் ஜான்சி ராணி" என அழைத்தவர் மகாத்மா காந்தி.',
      '1937 மற்றும் 1946 ஆகிய இருமுறை சென்னை மாகாண சட்டமன்ற உறுப்பினராகத் தேர்ந்தெடுக்கப்பட்டார்.',
    ],
    isWomanPatriot: true,
  },
  {
    id: 'thillaiyadi-valliammai',
    nameEn: 'Thillaiyadi Valliammai',
    nameTa: 'தில்லையாடி வள்ளியம்மை',
    titleEn: 'The Teenage Martyr who Inspired Gandhi’s Satyagraha in South Africa',
    titleTa: 'காந்தியடிகளை அகிம்சை வீரராக்கிய இளம் தியாகி',
    period: 'SWADESHI_ERA_1905_1919',
    placeOfBirth: 'Johannesburg, South Africa (Ancestral village: Thillaiyadi near Mayiladuthurai)',
    associatedRegion: 'South Africa & Tamil Diaspora',
    keyEventsEn: [
      'Daughter of R. Munusamy Mudaliar and Mangalam from Thillaiyadi (carved out in modern Mayiladuthurai district).',
      'At age 15, joined Mahatma Gandhi’s Passive Resistance movement in South Africa opposing the 1913 Immigrant Regulation Act and the £3 annual poll tax on Indian families.',
      'Arrested for crossing Transvaal border without permit and sentenced to 3 months hard labor in Maritzburg jail.',
      'Contracted fatal viral fever in jail; refused to pay fine or apologize to win release. Released in terminal condition and died on 22 February 1914, just 16 years old.',
    ],
    keyEventsTa: [
      'மயிலாடுதுறை அருகே உள்ள தில்லையாடியைச் சேர்ந்த முனுசாமி முதலியார் - மங்கலம் தம்பதியரின் மகள்.',
      '15 வயதில் தென்னாப்பிரிக்காவில் இந்தியர்களின் திருமணங்களை செல்லாது என அறிவித்த சட்டம் மற்றும் £3 வரி விதிப்பை எதிர்த்து காந்தியின் போராட்டத்தில் குதித்தார்.',
      'டிரான்ஸ்வால் எல்லையைக் கடந்ததற்காக கைது செய்யப்பட்டு மாரිට்ஸ்பர்க் சிறையில் 3 மாத கடுமையான சிறைத் தண்டனை பெற்றார்.',
      'சிறையில் கடுமையான காய்ச்சல் வந்தபோதும் மன்னிப்புக் கேட்க மறுத்து, விடுதலையான சில நாட்களில் 22 பிப்ரவரி 1914 அன்று தனது 16-வது வயதில் வீரமரணமடைந்தார்.',
    ],
    literaryWorksJournalsEn: ['Indian Opinion South Africa'],
    literaryWorksJournalsTa: ['இந்தியன் ஒப்பீனியன் இதழ்'],
    britishOppositionEntity: 'South African Colonial Government under General Smuts',
    martyrdomYearPlaceEn: '22 February 1914, Johannesburg (Aged 16)',
    martyrdomYearPlaceTa: '22 பிப்ரவரி 1914, ஜோகன்னஸ்பர்க் (வயது 16)',
    examTrapPointsEn: [
      'Mahatma Gandhi wrote in *Satyagraha in South Africa*: "My faith in Satyagraha deepened only after witnessing the supreme sacrifice of Valliammai."',
      'Tamil Nadu Government built a memorial hall and library for her at Thillaiyadi in Mayiladuthurai.',
    ],
    examTrapPointsTa: [
      'காந்தியடிகள் தனது நூலில் "வள்ளியம்மையின் தியாகத்தைக் கண்ட பிறகே எனது சத்தியாகிரகத்தின் மீதான நம்பிக்கை பன்மடங்கு உயர்ந்தது" எனக் குறிப்பிட்டுள்ளார்.',
      'தமிழக அரசு தில்லையாடியில் இவருக்கு மணிமண்டபம் மற்றும் நூலகம் அமைத்துள்ளது.',
    ],
    isWomanPatriot: true,
  },
  {
    id: 'ambujathammal',
    nameEn: 'Ambujathammal',
    nameTa: 'அம்புஜத்தம்மாள்',
    titleEn: 'Founding Mother of Srinivasa Gandhi Nilayam & Adopted Daughter of Gandhi',
    titleTa: 'சீனிவாச காந்தி நிலையத்தின் நிறுவனர் & காந்தியின் வளர்ப்பு மகள்',
    period: 'GANDHIAN_ERA_1920_1947',
    placeOfBirth: 'Madras (Chennai)',
    associatedRegion: 'Chennai',
    keyEventsEn: [
      'Daughter of prominent Madras advocate S. Srinivasa Iyengar. Inspired by Gandhi to adopt simple khadi and donate all her gold ornaments to the freedom fund.',
      'Founded the "Women’s Swadeshi League" (மகளிர் சுதேசி சங்கம்) in 1930 to boycott foreign cloth and picketing liquor shops.',
      'Established the "Srinivasa Gandhi Nilayam" in 1948 in Chennai, providing free vocational training and library for underprivileged women.',
      'Awarded Padma Bhushan in 1964 for distinguished public and social service.',
    ],
    keyEventsTa: [
      'பிரபல வழக்கறிஞர் எஸ். சீனிவாச ஐயங்காரின் மகள். காந்தியின் உரைகளால் ஈர்க்கப்பட்டு கதர் அணிந்து தனது தங்க நகைகள் அனைத்தையும் விடுதலை நிதிக்கு வழங்கினார்.',
      '1930-ல் அந்நியத் துணிகள் புறக்கணிப்பு மற்றும் கள்ளுக்கடை மறியலுக்காக "மகளிர் சுதேசி சங்கத்தை" நிறுவினார்.',
      '1948-ல் ஏழைப் பெண்களுக்கு தொழிற்பயிற்சி வழங்க சென்னையில் "சீனிவாச காந்தி நிலையத்தை" நிறுவினார்.',
      '1964-ல் இவருக்கு பத்ம பூஷண் விருது வழங்கப்பட்டது.',
    ],
    literaryWorksJournalsEn: ['Naan Kanda Bharatham (Tamil autobiography)', 'Gandhi Reminiscences'],
    literaryWorksJournalsTa: ['நான் கண்ட பாரதம் (சுயசரிதை நூல்)', 'காந்தி நினைவுகள்'],
    britishOppositionEntity: 'British Colonial Police',
    martyrdomYearPlaceEn: '1899–1993, Chennai',
    martyrdomYearPlaceTa: '1899–1993, சென்னை',
    examTrapPointsEn: [
      'Autobiography title: *Naan Kanda Bharatham* (I Saw India).',
      'Mahatma Gandhi affectionately referred to her as his "adopted daughter".',
    ],
    examTrapPointsTa: [
      'சுயசரிதை நூல்: *நான் கண்ட பாரதம்*.',
      'காந்தியடிகள் இவரை பாசத்தோடு தனது "வளர்ப்பு மகள்" என்று அழைத்தார்.',
    ],
    isWomanPatriot: true,
  },
];

export const TN_FREEDOM_BATTLE_SITES: FreedomBattleSite[] = [
  {
    id: 'kalakkad-1755',
    siteNameEn: 'Battle of Kalakkad (1755)',
    siteNameTa: 'களக்காடு போர் (1755)',
    year: 1755,
    district: 'Tirunelveli',
    leadersInvolvedEn: 'Puli Thevar vs Alexander Heron & Mahfuz Khan',
    leadersInvolvedTa: 'பூலித்தேவர் vs கர்னல் அலெக்சாண்டர் ஹெரான் & மாபூஸ்கான்',
    historicalSignificanceEn: 'First decisive defeat of British forces on Indian soil by an armed Indian chieftain.',
    historicalSignificanceTa: 'இந்திய மண்ணில் பிரிட்டிஷ் கிழக்கிந்திய கம்பெனிப் படைகள் அடைந்த முதல் வரலாற்றுத் தோல்வி.',
    britishCommanderEn: 'Col. Alexander Heron',
  },
  {
    id: 'kalaiyar-kovil-1772',
    siteNameEn: 'Siege of Kalaiyar Kovil (1772)',
    siteNameTa: 'காளையார் கோவில் போர் (1772)',
    year: 1772,
    district: 'Sivagangai',
    leadersInvolvedEn: 'Muthu Vaduganathar & Velu Nachiyar vs Joseph Smith & Bon Jour',
    leadersInvolvedTa: 'முத்து வடுகநாதர் & வேலு நாச்சியார் vs ஜோசப் ஸ்மித் & பான் ஜோர்',
    historicalSignificanceEn: 'King Muthu Vaduganathar fell in battle; Velu Nachiyar escaped and swore vengeance, recapturing Sivagangai in 1780.',
    historicalSignificanceTa: 'மன்னர் முத்துவடுகநாதர் வீரமரணமடைந்தார்; தப்பிய வேலு நாச்சியார் 1780-ல் கோட்டையை மீட்டெடுத்தார்.',
    britishCommanderEn: 'Lt. Col. Bon Jour',
  },
  {
    id: 'kayathar-1799',
    siteNameEn: 'Kayathar Execution Ground (1799)',
    siteNameTa: 'கயத்தாறு தூக்குமேடை (1799)',
    year: 1799,
    district: 'Thoothukudi',
    leadersInvolvedEn: 'Veerapandiya Kattabomman vs Major Bannerman',
    leadersInvolvedTa: 'வீரபாண்டிய கட்டபொம்மன் vs மேஜர் பானர்மேன்',
    historicalSignificanceEn: 'Public hanging of Kattabomman on an old tamarind tree in front of all Western and Eastern Palayakkarars.',
    historicalSignificanceTa: 'பாளையக்காரர்கள் முன்னிலையில் பழைய புளியமரத்தில் கட்டபொம்மன் தூக்கிலிடப்பட்ட தியாக பூமி.',
    britishCommanderEn: 'Major John Bannerman',
  },
  {
    id: 'tiruchirappalli-1801',
    siteNameEn: 'Tiruchirappalli Proclamation (1801)',
    siteNameTa: 'திருச்சிராப்பள்ளி சுதந்திரப் பிரகடனம் (1801)',
    year: 1801,
    district: 'Tiruchirappalli',
    leadersInvolvedEn: 'Marudu Brothers',
    leadersInvolvedTa: 'மருது சகோதரர்கள்',
    historicalSignificanceEn: 'First pan-Indian call for armed independence pasted on Nawab’s Palace and Srirangam Temple walls.',
    historicalSignificanceTa: 'நவாப் அரண்மனை மற்றும் ஸ்ரீரங்கம் கோயில் சுவர்களில் ஒட்டப்பட்ட முதல் தேசிய விடுதலை அறைக்கூவல்.',
    britishCommanderEn: 'Col. Agnew',
  },
  {
    id: 'vellore-fort-1806',
    siteNameEn: 'Vellore Fort Uprising (1806)',
    siteNameTa: 'வேலூர் கோட்டை புரட்சி (1806)',
    year: 1806,
    district: 'Vellore',
    leadersInvolvedEn: 'Sepoys of 1st & 23rd Regiments vs Col. Gillespie',
    leadersInvolvedTa: '1 & 23-ஆம் ரெஜிமென்ட் வீரர்கள் vs கர்னல் கில்லஸ்பி',
    historicalSignificanceEn: 'First sepoy mutiny in British Indian military history, predating Meerut by 51 years.',
    historicalSignificanceTa: '1857 மீரட் புரட்சிக்கு 51 ஆண்டுகளுக்கு முன்பே நிகழ்ந்த முதல் ராணுவ புரட்சி.',
    britishCommanderEn: 'Col. Rollo Gillespie',
  },
  {
    id: 'vedaranyam-1930',
    siteNameEn: 'Vedaranyam Salt Satyagraha March (1930)',
    siteNameTa: 'வேதாரண்யம் உப்பு சத்தியாகிரகம் (1930)',
    year: 1930,
    district: 'Nagapattinam',
    leadersInvolvedEn: 'C. Rajagopalachari, Rukmini Lakshmipathi, Sardar Vedarathinam',
    leadersInvolvedTa: 'சி. ராஜகோபாலாச்சாரி, ருக்மணி லட்சுமிபதி, சர்தார் வேதாரத்தினம்',
    historicalSignificanceEn: '100 marchers walked from Tiruchirappalli to Vedaranyam singing Namakkal Kavignar’s song "Kathi-yindri Ratham-indri".',
    historicalSignificanceTa: 'திருச்சியிலிருந்து வேதாரண்யத்திற்கு "கத்தியின்றி ரத்தமின்றி" பாடலைப் பாடி 100 தொண்டர்கள் நடைபயணம்.',
    britishCommanderEn: 'Collector J.A. Thorne',
  },
];

export const TN_FREEDOM_QUIZ: FreedomStruggleQuizQuestion[] = [
  {
    id: 'fq-1',
    questionEn: 'Who among the following was the commander of the "Udaiyal" women army unit under Rani Velu Nachiyar and became India’s first human suicide bomber?',
    questionTa: 'வீரமங்கை வேலு நாச்சியாரின் "உடையாள்" பெண்கள் படைப் பிரிவின் தளபதியாக இருந்து, தனது உடலில் தீ வைத்துக் கொண்டு பிரிட்டிஷ் ஆயுதக் கிடங்கை தகர்த்த முதல் தற்கொலைப்படை வீராங்கனை யார்?',
    optionsEn: ['Thillaiyadi Valliammai', 'Kuyili', 'Anjalai Ammal', 'Rukmini Lakshmipathi'],
    optionsTa: ['தில்லையாடி வள்ளியம்மை', 'குயிலி', 'அஞ்சலை அம்மாள்', 'ருக்மணி லட்சுமிபதி'],
    correctIndex: 1,
    explanationEn: 'Kuyili was the commander of the Udaiyal women’s regiment. In 1780, she coated herself with ghee and oil, set herself ablaze, and jumped into the British arsenal at Sivagangai.',
    explanationTa: 'குயிலி வேலு நாச்சியாரின் உடையாள் பெண்கள் படைக்கு தளபதியாக இருந்தார். 1780-ல் தன் உடலில் தீ வைத்துக் கொண்டு சிவகங்கைக் கோட்டையில் இருந்த பிரிட்டிஷ் ஆயுதக் கிடங்கில் குதித்து அதனை அழித்தார்.',
    pyqRef: 'TNPSC Group 1 Prelims 2021 & Group 2 2022 Unit 8',
  },
  {
    id: 'fq-2',
    questionEn: 'Where was the historic Tiruchirappalli Proclamation of Independence (1801) issued by the Marudu Brothers displayed?',
    questionTa: 'மருது சகோதரர்களால் 1801-ல் வெளியிடப்பட்ட வரலாற்றுப் புகழ்பெற்ற "திருச்சிராப்பள்ளி பிரகடனம்" எங்கு ஒட்டப்பட்டது?',
    optionsEn: [
      'Madurai Meenakshi Temple and Thirumalai Nayakar Mahal',
      'Walls of Nawab Palace in Tiruchirappalli and Srirangam Ranganathaswamy Temple',
      'Fort St. George and Tanjore Big Temple',
      'Kayathar Tamarind Tree and Panchalankurichi Fort',
    ],
    optionsTa: [
      'மதுரை மீனாட்சி அம்மன் கோயில் மற்றும் திருமலை நாயக்கர் மகால்',
      'திருச்சி நவாப் அரண்மனை சுவர்கள் மற்றும் ஸ்ரீரங்கம் ரங்கநாதசுவாமி கோயில் சுவர்கள்',
      'புனித ஜார்ஜ் கோட்டை மற்றும் தஞ்சைப் பெரிய கோயில்',
      'கயத்தாறு புளியமரம் மற்றும் பாஞ்சாலங்குறிச்சி கோட்டை',
    ],
    correctIndex: 1,
    explanationEn: 'Chinna Marudu pasted copies of the Tiruchirappalli Proclamation of 1801 on the main entrance of the Nawab’s Palace inside the Tiruchirappalli Fort and on the walls of the Srirangam Temple.',
    explanationTa: 'சின்ன மருது 1801-ல் வெளியிட்ட திருச்சிராப்பள்ளி பிரகடனம் திருச்சி கோட்டையிலுள்ள நவாப் அரண்மனை வாசலிலும், ஸ்ரீரங்கம் கோயிலின் வெளிச் சுவர்களிலும் ஒட்டப்பட்டது.',
    pyqRef: 'TNPSC Group 1 Prelims 2022 & Group 4 2019 Unit 8',
  },
  {
    id: 'fq-3',
    questionEn: 'Who was the first woman in India to be imprisoned for participating in the Salt Satyagraha Movement (1930)?',
    questionTa: '1930-ல் உப்பு சத்தியாகிரகப் போராட்டத்தில் பங்கேற்றதற்காக இந்தியாவில் சிறைத் தண்டனை பெற்ற முதல் பெண்மணி யார்?',
    optionsEn: ['Sarojini Naidu', 'Rukmini Lakshmipathi', 'Kasturba Gandhi', 'Ambujathammal'],
    optionsTa: ['சரோஜினி நாயுடு', 'ருக்மணி லட்சுமிபதி', 'கஸ்தூரிபா காந்தி', 'அம்புஜத்தம்மாள்'],
    correctIndex: 1,
    explanationEn: 'Rukmini Lakshmipathi participated in the Vedaranyam Salt Satyagraha led by Rajaji in 1930 and was sentenced to one year imprisonment, making her the first woman in India jailed for Salt Satyagraha.',
    explanationTa: '1930-ல் ராஜாஜி தலைமையில் நடந்த வேதாரண்யம் உப்பு சத்தியாகிரகத்தில் பங்கேற்று ஓராண்டு சிறை தண்டனை பெற்ற ருக்மணி லட்சுமிபதி, இந்தியாவில் உப்பு சத்தியாகிரகத்திற்காக சிறை சென்ற முதல் பெண்மணி ஆவார்.',
    pyqRef: 'TNPSC Group 2/2A Prelims 2022 & Group 1 2024 Unit 8',
  },
  {
    id: 'fq-4',
    questionEn: 'Which British Collector of Tirunelveli was assassinated at Maniyachi railway junction on 17 June 1911 by Vanchinathan?',
    questionTa: '17 ஜூன் 1911 அன்று மணியாச்சி ரயில் சந்திப்பில் வாஞ்சிநாதனால் சுட்டுக் கொல்லப்பட்ட திருநெல்வேலி மாவட்ட ஆட்சியர் யார்?',
    optionsEn: ['Major Bannerman', 'Collector Colin Jackson', 'Collector Robert William d’Escourt Ashe', 'Collector J.A. Thorne'],
    optionsTa: ['மேஜர் பானர்மேன்', 'கலெக்டர் காலின் ஜாக்சன்', 'கலெக்டர் ராபர்ட் வில்லியம் ஆஷ்', 'கலெக்டர் ஜே.ஏ. தோர்ன்'],
    correctIndex: 2,
    explanationEn: 'Robert William d’Escourt Ashe was the Collector of Tirunelveli responsible for suppressing VOC’s Swadeshi shipping venture and brutally firing on protesters. He was assassinated by Vanchinathan of the Bharata Mata Association.',
    explanationTa: 'வ.உ.சி.யின் சுதேசி கப்பல் நிறுவனத்தை முடக்கியதும், நெல்லை கலவரத்தில் துப்பாக்கிச் சூடு நடத்தியதுமான ஆட்சியர் ராபர்ட் வில்லியம் ஆஷ் 17 ஜூன் 1911-ல் வாஞ்சிநாதனால் மணியாச்சியில் சுட்டுக் கொல்லப்பட்டார்.',
    pyqRef: 'TNPSC Group 4 2022 & Group 2 2018 Unit 8',
  },
];
