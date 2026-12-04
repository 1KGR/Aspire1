/**
 * Aspire1 — Tamil Nadu Folk Arts, Traditional Martial Crafts & Intangible Cultural Heritage
 * 
 * Statutory & Academic Alignment:
 * - TNPSC Preliminary & Mains: Unit 8 (History, Culture, Heritage and Socio-Political Movements in TN)
 * - TNSCERT Samacheer Kalvi 9th, 10th & 11th General Tamil, Advanced Tamil & History
 * - Tamil Nadu Folk Arts Development Board (தமிழ்நாடு நாட்டுப்புறக் கலைஞர்கள் நல வாரியம்)
 * - Sangam Literature (Kalithogai, Tolkappiyam Ainthinai, Pathupattu)
 */

export interface FolkArtForm {
  id: string;
  nameEn: string;
  nameTa: string;
  category: 'Martial Sport' | 'Dance Form' | 'Musical Narrative' | 'Theatre & Puppetry';
  primaryInstrumentsEn: string;
  primaryInstrumentsTa: string;
  originRegionEn: string;
  originRegionTa: string;
  culturalSpiritualContextEn: string;
  culturalSpiritualContextTa: string;
  statutoryRecognitionEn: string;
  statutoryRecognitionTa: string;
  highYieldExamFactEn: string;
  highYieldExamFactTa: string;
}

export interface SangamThinaiLandscape {
  thinaiEn: string;
  thinaiTa: string;
  landscapeEn: string;
  landscapeTa: string;
  presidingDeityEn: string;
  presidingDeityTa: string;
  indigenousPeopleEn: string;
  indigenousPeopleTa: string;
  primaryOccupationEn: string;
  primaryOccupationTa: string;
  characteristicFlowerEn: string;
  characteristicFlowerTa: string;
  melodicYazhEn: string;
  melodicYazhTa: string;
}

export interface FolkCultureQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
}

export const TN_FOLK_ART_FORMS: FolkArtForm[] = [
  {
    id: 'art-silambam',
    nameEn: 'Silambam (சிலம்பம் - Traditional Bamboo Staff Martial Art)',
    nameTa: 'சிலம்பம் (பாரம்பரிய தற்காப்புக் கலை)',
    category: 'Martial Sport',
    primaryInstrumentsEn: 'Silambamboo (3/4 inch seasoned bamboo staff), Surul Vaal (flexible sword), Maan Kombu (deer horn), Kattu Varisai',
    primaryInstrumentsTa: 'சிலம்பப் பிரம்பு, சுருள்வாள், மான் கொம்பு, வாள்வீச்சு, சுவடு முறை',
    originRegionEn: 'Pan-Tamil Nadu; rooted in Western Ghats Kurinji and Palai tracts',
    originRegionTa: 'தமிழகம் முழுவதும்; குறிஞ்சி மற்றும் பாலை நில வேடர்களின் தற்காப்புக் கலை',
    culturalSpiritualContextEn: 'Ancient Tamil martial defense craft documented in Silappathikaram and Sangam war literature. Developed by sage Agastya in traditional lore.',
    culturalSpiritualContextTa: 'சிலப்பதிகாரத்தில் "சிலம்பம் ஆடல்" குறிப்பிடப்படுகிறது; சித்தர்களால் செழுமைப்படுத்தப்பட்ட வீரக்கலை.',
    statutoryRecognitionEn: 'Officially recognized as a State Sport by the Government of Tamil Nadu with 3% sports quota reservation in professional colleges and government recruitment.',
    statutoryRecognitionTa: 'தமிழக அரசால் அதிகாரப்பூர்வ மாநில விளையாட்டாக அங்கீகரிக்கப்பட்டு, உயர்கல்வி மற்றும் அரசுப் பணிகளில் 3% விளையாட்டு இடஒதுக்கீடு வழங்கப்பட்டுள்ளது.',
    highYieldExamFactEn: 'Includes distinct combat branches: Nagam-16, Kallapathu, Kuravanchi, and Thulukkaanam. Kings Veerapandiya Kattabomman and Marudu Brothers used Silambam fighters against British troops.',
    highYieldExamFactTa: 'நாகம்-16, கள்ளப்பத்து உள்ளிட்ட பிரிவுகள் உண்டு; கட்டபொம்மன் மற்றும் மருது சகோதரர்கள் ஆங்கிலேயருக்கு எதிரான போரில் சிலம்பப் படையைப் பயன்படுத்தினர்.',
  },
  {
    id: 'art-jallikattu',
    nameEn: 'Jallikattu / Eru Thazhuvuthal (ஏறு தழுவுதல்)',
    nameTa: 'ஜல்லிக்கட்டு / ஏறு தழுவுதல் (மஞ்சுவிரட்டு)',
    category: 'Martial Sport',
    primaryInstrumentsEn: 'Native Stud Bulls (Kangeyam, Pulikulam, Umblachery), Tharai, Thappu, Kombu horns',
    primaryInstrumentsTa: 'நாட்டு இன காளைகள் (காங்கேயம், புstruct, புstruct, உம்பளச்சேரி, ஆலம்பாடி), தாரை, தப்பட்டை',
    originRegionEn: 'Madurai (Alanganallur, Palamedu, Avaniyapuram), Pudukkottai, Sivagangai, Tiruchirappalli',
    originRegionTa: 'மதுரை (அலங்காநல்லூர், பாலமேடு, அவனியாபுரம்), புதுக்கோட்டை, சிவகங்கை, திருச்சி',
    culturalSpiritualContextEn: 'Sangam Mullai thinai tradition where young warriors embraced ferocious bulls to prove valor and win brides. Celebrated during Pongal (Mattu Pongal).',
    culturalSpiritualContextTa: 'முல்லை நில ஆயர் குல இளைஞர்களின் வீர விளையாட்டு; "கொல்லேற்றுக் கோடஞ்சுவானை மறுமையும் புல்லாளே ஆய மகள்" (கலித்தொகை).',
    statutoryRecognitionEn: 'Protected under Prevention of Cruelty to Animals (Tamil Nadu Amendment) Act, 2017; CONSTITUTIONALLY UPHELD by the Supreme Court of India 5-Judge Constitution Bench in May 2023.',
    statutoryRecognitionTa: '2017 தமிழ்நாடு சட்டத் திருத்தம் மூலம் முறைப்படுத்தப்பட்டு, மே 2023-ல் உச்ச நீதிமன்றத்தின் 5 நீதிபதிகள் கொண்ட அரசியல் சாசன அமர்வால் உறுதி செய்யப்பட்டது.',
    highYieldExamFactEn: 'Ancient seal depicting bull-taming found in Indus Valley Civilization (Mohenjo-daro Seal 420) and megalithic rock paintings at Karikkiyur (Nilgiris) and Kalluthu Mettupatti (Madurai) validate its 4,000-year continuity.',
    highYieldExamFactTa: 'சிந்துவெளி முத்திரையிலும், நீலகிரி கரிக்கையூர் மற்றும் மதுரை கல்லுத்து மேட்டுப்பட்டி பாறை ஓவியங்களிலும் ஏறு தழுவுதல் காட்சிகள் உள்ளன.',
  },
  {
    id: 'art-karagattam',
    nameEn: 'Karagattam (கரகாட்டம் - Sacred Balancing Pot Dance)',
    nameTa: 'கரகாட்டம் (மழை வழிபாட்டு நடனம்)',
    category: 'Dance Form',
    primaryInstrumentsEn: 'Nadaswaram, Thavil, Urumi, Pambai, decorated brass pot filled with unhusked rice and neem leaves',
    primaryInstrumentsTa: 'நாதஸ்வரம், தவில், உருமி, பம்பை, நெல் நிரப்பப்பட்ட பித்தளைக் கரகம், கிளி பொம்மை',
    originRegionEn: 'Cauvery Delta, Madurai, Thanjavur, and Ramanathapuram',
    originRegionTa: 'காவிரி டெல்டா, தஞ்சாவூர், மதுரை, ராமநாதபுரம்',
    culturalSpiritualContextEn: 'Dedicated to Goddess Mariamman (rain and fertility deity). Performed during summer temple festivals to invoke rain and ward off pestilence.',
    culturalSpiritualContextTa: 'மாரி அம்மன் வழிபாட்டில் மழை வேண்டி நிகழ்த்தப்படும் பக்தி மற்றும் மரபுசார் கலை வடிவம்.',
    statutoryRecognitionEn: 'Categorized under "Aatta Karagam" (entertainment/acrobatic) and "Sakthi Karagam" (strictly religious temple ritual).',
    statutoryRecognitionTa: '"ஆட்டக் கரகம்" (பொழுதுபோக்கு/சர்க்கஸ் அசைவுகள்) மற்றும் "சக்திக் கரகம்" (கோவில் சடங்கு முறை) என இரு வகைப்படும்.',
    highYieldExamFactEn: 'Dancers maintain complex rhythmic footwork and acrobatic backbends without letting the heavy brass pot slip from their head. Mentioned in Silappathikaram as "Kudakoothu" (குடக்கூத்து) danced by Lord Krishna.',
    highYieldExamFactTa: 'சிலப்பதிகாரத்தில் மாதவி ஆடிய பதினொரு வகை ஆடல்களில் "குடக்கூத்து" என்று கரகாட்டம் குறிப்பிடப்படுகிறது.',
  },
  {
    id: 'art-villupattu',
    nameEn: 'Villupattu (வில்லுப்பாட்டு - Bow Song Musical Narration)',
    nameTa: 'வில்லுப்பாட்டு (வில்லிசை கதைப்பாடல்)',
    category: 'Musical Narrative',
    primaryInstrumentsEn: 'Villu (huge strung bow with hanging bronze bells), Veesukol (striking sticks), Kudam (clay pot), Urumi, Thalam',
    primaryInstrumentsTa: 'வில் (வெண்கல மணிகள் கட்டப்பட்ட பெரிய வில்), வீசுக்கோல், மண்பானை (குடம்), உருமி, தாளம்',
    originRegionEn: 'Tirunelveli, Tenkasi, Thoothukudi, and Kanniyakumari',
    originRegionTa: 'திருநெல்வேலி, தென்காசி, தூத்துக்குடி மற்றும் கன்னியாகுமரி',
    culturalSpiritualContextEn: 'Folk bardic storytelling singing heroic ballads of folk deities (Sudalamadan, Isakkiamman, Muthupattan) and patriotic freedom fighters.',
    culturalSpiritualContextTa: 'சுடலைமாடன், இசக்கியம்மன், முத்துப்பட்டன் கதைகள் மற்றும் விடுதலைப் போராட்ட வீரர்களின் வீர வரலாற்றை வில்லடித்துப் பாடுதல்.',
    statutoryRecognitionEn: 'Celebrated national folk form; popularized by legendary exponents Thovalai Sundaram Pillai, Subbu Arumugam, and Chinnappa Bharati.',
    statutoryRecognitionTa: 'தோவாளை சுந்தரம் பிள்ளை, சுப்பு ஆறுமுகம் போன்ற கலைஞர்களால் உலகளவில் கொண்டு செல்லப்பட்டது.',
    highYieldExamFactEn: 'The lead singer strikes the main bowstring while the co-artist rhythmically strikes the clay pot (Kudam) producing a deep resonant bass; dynamic call-and-response humor and social commentary.',
    highYieldExamFactTa: 'முதன்மைப் பாடகர் வில்லை அடிக்க, துணைக் கலைஞர் மண்பானையை தாளத்திற்கு ஏற்ப தட்டி பாடும் "புலவர்-துணைவர்" உரையாடல் முறை.',
  },
  {
    id: 'art-therukoothu',
    nameEn: 'Therukoothu (தெருக்கூத்து - Open-Air Folk Street Theatre)',
    nameTa: 'தெருக்கூத்து (பாரம்பரிய வீதி நாடகம்)',
    category: 'Theatre & Puppetry',
    primaryInstrumentsEn: 'Harmonium, Mukhaveenai, Mridangam / Dholak, Kattai (massive carved wooden shoulder ornaments and headgear)',
    primaryInstrumentsTa: 'முகவீணை, ஆர்மோனியம், டோலக், மரத்தாலான கிரீடம், புஜக்கீர்த்தி (கட்டைக்கூத்து)',
    originRegionEn: 'Northern Tamil Nadu (Kanchipuram, Tiruvannamalai, Vellore, Cuddalore, Villupuram)',
    originRegionTa: 'வட தமிழகம் (காஞ்சிபுரம், திருவண்ணாமலை, வேலூர், கடலூர், விழுப்புரம்)',
    culturalSpiritualContextEn: 'Performed in village open-air squares all night during Draupadi Amman temple festivals, staging episodes from the Mahabharata.',
    culturalSpiritualContextTa: 'திரௌபதி அம்மன் கோவில் திருவிழாக்களில் இரவு முழுவதும் விடிய விடிய மகாபாரதக் கதைகளை நாடகமாக நிகழ்த்தும் கலை.',
    statutoryRecognitionEn: 'Purisai School of Kattaikkuthu (founded by Duraisamy Kannappa Thambiran) internationally acclaimed and supported by Sangeet Natak Akademi.',
    statutoryRecognitionTa: 'புரிசை கண்ணப்ப தம்பிரான் பரம்பரை கட்டைக்கூத்து கலை உலகளவில் புகழ்பெற்றது; சங்கீத நாடக அகாடமி விருது பெற்றது.',
    highYieldExamFactEn: 'Distinguished by stylized high-pitch singing, powerful foot-stamping pirouettes, and ritual character possession (e.g., Duryodhana Vadham episode followed by symbolic cremation).',
    highYieldExamFactTa: 'துரியோதனன் படுகை, கர்ண மோட்சம் போன்ற நாடகங்கள்; அதிகாலை வரை விடிய விடிய நடைபெறும் கிராமிய வாழ்வியல் கலை.',
  },
  {
    id: 'art-tholpavai',
    nameEn: 'Tholpavai Koothu (தோல்பாவைக் கூத்து - Shadow Leather Puppetry)',
    nameTa: 'தோல்பாவைக் கூத்து (நிழலாட்டக் கலை)',
    category: 'Theatre & Puppetry',
    primaryInstrumentsEn: 'Translucent goat-skin flat puppets, white cloth screen, coconut-shell oil lamps, Chenda, Kuzhal',
    primaryInstrumentsTa: 'பக்குவப்படுத்தப்பட்ட ஆட்டுத்தோல் பொம்மைகள், வெள்ளை திரைச்சீலை, விளக்கொளி, செண்டை, குழல்',
    originRegionEn: 'Madurai, Theni, Kanyakumari, and Virudhunagar',
    originRegionTa: 'மதுரை, தேனி, கன்னியாகுமரி, விருதுநகர்',
    culturalSpiritualContextEn: 'Ancient shadow puppetry staging Ramayana (Kamba Ramayanam) and local folk legends. Performed during village temple festivals.',
    culturalSpiritualContextTa: 'கம்பராமாயணக் கதைகள் மற்றும் நாட்டுப்புறக் கதைகளை நிழல் அசைவுகள் மூலம் விளக்கும் பண்டைய கலை.',
    statutoryRecognitionEn: 'Preserved by traditional Mandikarar / Rao community; recognized as endangered intangible cultural heritage by Ministry of Culture.',
    statutoryRecognitionTa: 'மராட்டிய மரபு சார்ந்த மண்டியக்காரர் சமூகத்தால் தலைமுறை தலைமுறையாகப் பாதுகாக்கப்பட்டு வருகிறது.',
    highYieldExamFactEn: 'Tolkappiyam mentions "Pavaikoothu" and Thiruvalluvar explicitly cites puppetry in Kural 1020: "நாணகத் தில்லார் இயக்கம் மரப்பாவை நாணால் உயிர்மருட்டி யற்று".',
    highYieldExamFactTa: 'திருக்குறளில் (குறள் 1020) "நாணால் உயிர்மருட்டி யற்று" என மரப்பாவை/தோல்பாவை கூத்து உவமையாகக் கையாளப்பட்டுள்ளது.',
  },
];

export const SANGAM_AINTHINAI_MATRIX: SangamThinaiLandscape[] = [
  {
    thinaiEn: 'Kurinji (குறிஞ்சி)',
    thinaiTa: 'குறிஞ்சி',
    landscapeEn: 'Mountain and mountainous slopes (மலையும் மலை சார்ந்த நிலமும்)',
    landscapeTa: 'மலையும் மலை சார்ந்த இடமும்',
    presidingDeityEn: 'Murugan (Cheyon - முருகு / சேயோன்)',
    presidingDeityTa: 'சேயோன் (முருகன்)',
    indigenousPeopleEn: 'Kuravar, Kanavar, Vetuvars',
    indigenousPeopleTa: 'குறவர், குறத்தியர், கானவர்',
    primaryOccupationEn: 'Honey collection, digging edible tubers, terrace hunting',
    primaryOccupationTa: 'தேன் எடுத்தல், கிழங்கு அகழ்தல், வேட்டையாடுதல்',
    characteristicFlowerEn: 'Kurinji (Strobilanthes kunthiana - blooms once in 12 years)',
    characteristicFlowerTa: 'குறிஞ்சி மலர் (12 ஆண்டுகளுக்கு ஒருமுறை பூப்பது)',
    melodicYazhEn: 'Kurinji Yazh (குறிஞ்சி யாழ்)',
    melodicYazhTa: 'குறிஞ்சி யாழ்',
  },
  {
    thinaiEn: 'Mullai (முல்லை)',
    thinaiTa: 'முல்லை',
    landscapeEn: 'Forest and pastoral shrublands (காடும் காடு சார்ந்த நிலமும்)',
    landscapeTa: 'காடும் காடு சார்ந்த இடமும்',
    presidingDeityEn: 'Mayon (Thirumal / Krishna - மாயோன்)',
    presidingDeityTa: 'மாயோன் (திருமால்)',
    indigenousPeopleEn: 'Ayar, Idaiyar, Koowar',
    indigenousPeopleTa: 'ஆயர், ஆய்ச்சியர், இடையர்',
    primaryOccupationEn: 'Cattle rearing, dairy farming, shifting millets farming',
    primaryOccupationTa: 'கால்நடை மேய்த்தல், பால் பண்ணை, வரகு/சாமை விதைப்பு',
    characteristicFlowerEn: 'Mullai (Jasmine - முல்லை)',
    characteristicFlowerTa: 'முல்லை மலர்',
    melodicYazhEn: 'Mullai Yazh (முல்லை யாழ்)',
    melodicYazhTa: 'முல்லை யாழ்',
  },
  {
    thinaiEn: 'Marutham (மருதம்)',
    thinaiTa: 'மருதம்',
    landscapeEn: 'Fertile river agricultural plains (வயலும் வயல் சார்ந்த நிலமும்)',
    landscapeTa: 'வயலும் வயல் சார்ந்த இடமும்',
    presidingDeityEn: 'Vendhan (Indran / Rain god - இந்திரன் / வேந்தன்)',
    presidingDeityTa: 'வேந்தன் (இந்திரன்)',
    indigenousPeopleEn: 'Uzhavar, Uzhatiyar, Kadaiyar',
    indigenousPeopleTa: 'உழவர், உழத்தியர், மள்ளர்',
    primaryOccupationEn: 'Wetland paddy agriculture, irrigation canal management',
    primaryOccupationTa: 'நன்செய் நெல் சாகுபடி, பாசன உழவு',
    characteristicFlowerEn: 'Marutham flower, Lotus, Kuvalai',
    characteristicFlowerTa: 'மருதம், தாமரை, செங்கழுநீர்',
    melodicYazhEn: 'Marutha Yazh (மருத யாழ்)',
    melodicYazhTa: 'மருத யாழ்',
  },
  {
    thinaiEn: 'Neithal (நெய்தல்)',
    thinaiTa: 'நெய்தல்',
    landscapeEn: 'Coastal seashore and marine littoral (கடலும் கடல் சார்ந்த நிலமும்)',
    landscapeTa: 'கடலும் கடல் சார்ந்த இடமும்',
    presidingDeityEn: 'Varunan (Ocean God - வருணன்)',
    presidingDeityTa: 'வருணன் (கடற்கடவுள்)',
    indigenousPeopleEn: 'Parathavar, Nulaiyar, Alavar',
    indigenousPeopleTa: 'பரதவர், பரத்தியர், நுளையர்',
    primaryOccupationEn: 'Deep-sea fishing, pearl diving (முத்துக்குளித்தல்), salt panning',
    primaryOccupationTa: 'மீன்பிடித்தல், உப்பு விளைவித்தல், முத்துக்குளித்தல்',
    characteristicFlowerEn: 'Neithal (Water lily), Thazhai (screwpine)',
    characteristicFlowerTa: 'நெய்தல் மலர், தாழம்பூ',
    melodicYazhEn: 'Vilari Yazh (விளரி யாழ்)',
    melodicYazhTa: 'விளரி யாழ்',
  },
  {
    thinaiEn: 'Palai (பாலை)',
    thinaiTa: 'பாலை',
    landscapeEn: 'Arid parched wilderness during summer (மணலும் மணல் சார்ந்த வறண்ட நிலம்)',
    landscapeTa: 'சுரமும் சுரம் சார்ந்த இடமும் (வறண்ட நிலம்)',
    presidingDeityEn: 'Kotravai (Goddess of War and Victory - கொற்றவை)',
    presidingDeityTa: 'கொற்றவை (வெற்றித் தெய்வம்)',
    indigenousPeopleEn: 'Eyinar, Eyitriyar, Maravar',
    indigenousPeopleTa: 'எயினர், எயிற்றியர், மறவர்',
    primaryOccupationEn: 'Highway interception, wayfaring defense, martial raids',
    primaryOccupationTa: 'ஆநிரை கவர்தல், வழிப்பறி, காவல்',
    characteristicFlowerEn: 'Kuraampoo, Paalai flower',
    characteristicFlowerTa: 'குரா மலர், மரா மலர்',
    melodicYazhEn: 'Palai Yazh (பாலை யாழ்)',
    melodicYazhTa: 'பாலை யாழ்',
  },
];

export const TN_FOLK_CULTURE_QUIZ: FolkCultureQuizQuestion[] = [
  {
    id: 'folk-q1',
    questionEn: 'In which Sangam literary work is the bull-embracing sport "Eru Thazhuvuthal" vividly praised with the verse "கொல்லேற்றுக் கோடஞ்சுவானை மறுமையும் புல்லாளே ஆய மகள்"?',
    questionTa: '"கொல்லேற்றுக் கோடஞ்சுவானை மறுமையும் புல்லாளே ஆய மகள்" என்று ஏறு தழுவுதல் வீரத்தை வர்ணிக்கும் சங்க இலக்கிய நூல் எது?',
    optionsEn: ['Akananuru', 'Kalithogai (Mullaikali)', 'Purananuru', 'Kurunthogai'],
    optionsTa: ['அகநானூறு', 'கலித்தொகை (முல்லைக்கலி)', 'புறநானூறு', 'குறுந்தொகை'],
    correctIndex: 1,
    explanationEn: 'Kalithogai, specifically the Mullaikali section, describes the bravery of Ayar youths taming wild bulls and winning the hands of shepherd maidens.',
    explanationTa: 'கலித்தொகையின் முல்லைக்கலி பகுதியில் ஏறு தழுவுதல் நிகழ்வு, காளைகளின் சீற்றம் மற்றும் வீரர்களின் துணிச்சல் மிக நுணுக்கமாக விவரிக்கப்பட்டுள்ளது.',
  },
  {
    id: 'folk-q2',
    questionEn: 'What percentage of sports quota reservation did the Government of Tamil Nadu grant for practitioners of the traditional martial art "Silambam" in higher education and government recruitment?',
    questionTa: 'பாரம்பரிய தற்காப்புக் கலையான சிலம்பத்திற்கு உயர்கல்வி மற்றும் அரசுப் பணிகளில் தமிழக அரசு வழங்கியுள்ள விளையாட்டு இடஒதுக்கீடு எத்தனை சதவீதம்?',
    optionsEn: ['1%', '2%', '3%', '5%'],
    optionsTa: ['1%', '2%', '3%', '5%'],
    correctIndex: 2,
    explanationEn: 'The Government of Tamil Nadu recognized Silambam as an official state sport and included it under the 3% sports quota for admissions to professional courses and public service recruitment.',
    explanationTa: 'தமிழக அரசு சிலம்பத்தை மாநில விளையாட்டாக அங்கீகரித்து, தொழில்முறை படிப்புகள் மற்றும் அரசுப் பணியிடங்களில் 3% விளையாட்டு இடஒதுக்கீட்டை வழங்கியுள்ளது.',
  },
  {
    id: 'folk-q3',
    questionEn: 'In Tolkappiyam and Sangam literature, who is the presiding deity of the agricultural "Marutham" thinai landscape?',
    questionTa: 'தொல்காப்பிய நெறிப்படி வயலும் வயல் சார்ந்த "மருதம்" நிலத்திற்குரிய முதன்மைக் கடவுள் யார்?',
    optionsEn: ['Murugan (Cheyon)', 'Mayon (Thirumal)', 'Vendhan (Indran)', 'Varunan'],
    optionsTa: ['சேயோன் (முருகன்)', 'மாயோன் (திருமால்)', 'வேந்தன் (இந்திரன்)', 'வருணன்'],
    correctIndex: 2,
    explanationEn: 'Tolkappiyam states: "மாயோன் மேய காடுறை உலகமும், சேயோன் மேய மைவரை உலகமும், வேந்தன் மேய தீம்புனல் உலகமும், வருணன் மேய பெருமணல் உலகமும்". Vendhan (Indran) governs the fertile Marutham agricultural plains.',
    explanationTa: 'தொல்காப்பியம் அகத்திணையியலின்படி, "வேந்தன் மேய தீம்புனல் உலகமும்" - நன்செய் மருத நிலத்திற்குரிய தெய்வம் வேந்தன் (இந்திரன்) ஆவார்.',
  },
  {
    id: 'folk-q4',
    questionEn: 'Which famous couplet of Thiruvalluvar in Thirukkural explicitly references puppet theatre (மரப்பாவை / பாவைக்கூத்து) to illustrate shamelessness?',
    questionTa: 'நாணமில்லாத மனிதனின் இயக்கத்தை மரப்பாவை (கூத்து) ஆடுவதோடு ஒப்பிட்டுக் கூறும் திருக்குறள் எது?',
    optionsEn: ['Kural 1020: "நாணகத் தில்லார் இயக்கம் மரப்பாவை நாணால் உயிர்மருட்டி யற்று"', 'Kural 391: "கற்க கசடறக் கற்பவை"', 'Kural 1031: "சுழன்றும்ஏர்ப் பின்னது உலகம்"', 'Kural 510: "தேரான் தெளிவும்"'],
    optionsTa: ['குறள் 1020: "நாணகத் தில்லார் இயக்கம் மரப்பாவை நாணால் உயிர்மருட்டி யற்று"', 'குறள் 391: "கற்க கசடற"', 'குறள் 1031: "சுழன்றும்ஏர்ப் பின்னது"', 'குறள் 510: "தேரான் தெளிவும்"'],
    correctIndex: 0,
    explanationEn: 'In Kural 1020, Thiruvalluvar states that a person lacking internal moral shame moving in society is just like a lifeless wooden puppet pulled by strings to mimic a living human.',
    explanationTa: 'குறள் 1020-ல் "நாணகத் தில்லார் இயக்கம் மரப்பாவை நாணால் உயிர்மருட்டி யற்று" என்று மரப்பாவை கூத்தினை வள்ளுவர் அழகான உவமையாகக் காட்டியுள்ளார்.',
  },
  {
    id: 'folk-q5',
    questionEn: 'Which traditional narrative folk musical art form utilizes a large strung bow adorned with bronze bells struck with sticks while accompanying a clay pot (Kudam)?',
    questionTa: 'வெண்கல மணிகள் கட்டப்பட்ட பெரிய வில்லில் கோலால் அடித்து, மண்பானை தாளத்துடன் கதைப்பாடல் பாடும் தென்தமிழக பாரம்பரிய கலை எது?',
    optionsEn: ['Villupattu', 'Karagattam', 'Therukoothu', 'Oyilattam'],
    optionsTa: ['வில்லுப்பாட்டு', 'கரகாட்டம்', 'தெருக்கூத்து', 'ஒயிலாட்டம்'],
    correctIndex: 0,
    explanationEn: 'Villupattu (Bow Song) is the unique musical narrative storytelling form of Southern Tamil Nadu (Tirunelveli, Kanyakumari) where the Villu (bow) and Kudam (pot) provide the acoustic melody.',
    explanationTa: 'வில்லுப்பாட்டு என்பது வில்லை வீசுக்கோலால் அடித்து, மண்பானையைத் தட்டி இசை எழுப்பும் தென்தமிழகத்தின் தனித்துவமான கதைசொல்லல் நாட்டுப்புறக் கலை.',
  },
];
