/**
 * ASPIRE1 — TAMIL NADU ARCHAEOLOGICAL DISCOVERIES & EXCAVATIONS DATA (UNIT 8)
 * Official data from the Tamil Nadu State Department of Archaeology (TNDA)
 * Covers Keeladi, Porunai (Adichanallur, Sivagalai, Korkai), Mayiladumparai, Kodumanal, and Chola Palace sites.
 */

export interface ArchaeologicalSite {
  id: string;
  nameEnglish: string;
  nameTamil: string;
  district: string;
  districtTamil: string;
  riverBasin: string;
  excavationPhases: string;
  scientificDate: string;
  datingMethod: string;
  testingLaboratory: string;
  keyArtifacts: string[];
  sangamLiteratureLinks: string;
  tnpscExamRelevance: string;
  curatedMcq: {
    questionEnglish: string;
    questionTamil: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const TN_ARCHAEOLOGICAL_SITES: ArchaeologicalSite[] = [
  {
    id: 'site-keeladi',
    nameEnglish: 'Keeladi & Cluster (Konthagai, Agaram, Manalur)',
    nameTamil: 'கீழடி கொத்து (கொந்தகை, அகரம், மணலூர்)',
    district: 'Sivagangai',
    districtTamil: 'சிவகங்கை',
    riverBasin: 'Vaigai River Basin (வைகை நதிப் படுகை)',
    excavationPhases: 'Phases I to X (2014-Present)',
    scientificDate: '580 BCE (6th Century BCE)',
    datingMethod: 'Accelerator Mass Spectrometry (AMS) Carbon-14',
    testingLaboratory: 'Beta Analytic, Miami, Florida, USA',
    keyArtifacts: [
      'Tamil-Brahmi inscribed potsherds (Names: ஆதன், குவிரன்-ஆதன், திசன்)',
      'Intricate brick structures and covered drainage channels',
      'Ring wells (உறை கிணறுகள்) and terracotta pipes',
      'Weaving tools (spindle whorls, bone needles) proving textile industry',
      'Ivory dice (தந்தத்தாலான தாயக்கட்டைகள்), carnelian and agate beads',
    ],
    sangamLiteratureLinks:
      'Corroborates urban descriptions of Madurai and Vaigai in Sangam anthologies like Paripaadal (பரிபாடல்) and Maduraikkanchi (மதுரைக்காஞ்சி).',
    tnpscExamRelevance:
      'Proves that literacy was widespread in Tamil society by the 6th century BCE, pushing back Sangam era urbanization contemporary to the Gangetic valley.',
    curatedMcq: {
      questionEnglish:
        'According to the Accelerator Mass Spectrometry (AMS) carbon dating conducted at Beta Analytic, USA, the cultural deposits at Keeladi date back to which century?',
      questionTamil:
        'பீட்டா அனலிடிக் ஆய்வகத்தில் மேற்கொள்ளப்பட்ட கார்பன்-14 காலக்கணிப்பின்படி, கீழடி பண்பாட்டு அடுக்குகள் எந்த நூற்றாண்டைச் சேர்ந்தவை என உறுதி செய்யப்பட்டுள்ளது?',
      options: [
        '3rd Century BCE (கி.மு. 3-ஆம் நூற்றாண்டு)',
        '6th Century BCE - 580 BCE (கி.மு. 6-ஆம் நூற்றாண்டு - கி.மு. 580)',
        '1st Century CE (கி.பி. 1-ஆம் நூற்றாண்டு)',
        '10th Century BCE (கி.மு. 10-ஆம் நூற்றாண்டு)',
      ],
      correctIndex: 1,
      explanation:
        'Carbon samples from Trench YB4 at a depth of 353 cm yielded a calibrated date of 580 BCE, establishing that the second urbanization in Tamil Nadu occurred in the 6th century BCE.',
    },
  },
  {
    id: 'site-mayiladumparai',
    nameEnglish: 'Mayiladumparai',
    nameTamil: 'மயிலாடும்பாறை',
    district: 'Krishnagiri',
    districtTamil: 'கிருஷ்ணகிரி',
    riverBasin: 'South Pennar Basin (தென்பெண்ணை நதிப் படுகை)',
    excavationPhases: 'Excavated by TNDA (2021-2022)',
    scientificDate: '2172 BCE (4,200 Years Before Present)',
    datingMethod: 'AMS Carbon-14 on organic charcoal with iron slag',
    testingLaboratory: 'Beta Analytic, Miami, USA',
    keyArtifacts: [
      'Iron implements buried in Microlithic and Iron Age transition layers',
      'Rock art depicting bulls and human figures in rock shelters',
      'Black and Red ware pottery associated with megalithic stone circles',
      'Furnace remnants proving indigenous iron smelting technology',
    ],
    sangamLiteratureLinks:
      'Attests to early metallurgy and valor weapons celebrated in Purananuru (வேல், வாள், இரும்பு ஆயுதங்கள்).',
    tnpscExamRelevance:
      'Established that iron was introduced in Tamil Nadu as early as 2172 BCE, making it the oldest dated iron-producing site in India (predating the previously held 1300 BCE timeline).',
    curatedMcq: {
      questionEnglish:
        'The archaeological excavation at Mayiladumparai in Krishnagiri district is celebrated for which groundbreaking discovery in Indian history?',
      questionTamil:
        'கிருஷ்ணகிரி மாவட்டம் மயிலாடும்பாறை அகழாய்வு இந்திய வரலாற்றில் எந்த முக்கிய கண்டுபிடிப்புக்காகப் புகழ்பெற்றது?',
      options: [
        'Earliest Roman coins in South India (தென்னிந்தியாவின் பழமையான ரோமானிய நாணயங்கள்)',
        'Pushing back the introduction of Iron to 2172 BCE (இரும்பின் பயன்பாட்டை கி.மு. 2172 வரை பின்னோக்கி நகர்த்தியது)',
        'First bronze chariot of Cholas (சோழர்களின் முதல் வெண்கலத் தேர்)',
        'Submerged port structure (மூழ்கிய துறைமுகக் கட்டமைப்பு)',
      ],
      correctIndex: 1,
      explanation:
        'Mayiladumparai findings confirmed that iron was used in Tamil Nadu 4,200 years ago (2172 BCE), proving that the Iron Age in South India commenced far earlier than previously recorded.',
    },
  },
  {
    id: 'site-porunai-sivagalai',
    nameEnglish: 'Porunai Basin — Sivagalai & Adichanallur',
    nameTamil: 'பொருநை படுகை — சிவகளை & ஆதிச்சநல்லூர்',
    district: 'Thoothukudi',
    districtTamil: 'தூத்துக்குடி',
    riverBasin: 'Thamirabarani / Porunai River (பொருநை ஆறு)',
    excavationPhases: 'Continuous excavations by ASI & TNDA',
    scientificDate: '1155 BCE (3,200 Years Ago)',
    datingMethod: 'AMS Dating on husked paddy found inside burial urn',
    testingLaboratory: 'Beta Analytic, USA',
    keyArtifacts: [
      'Intact burial urns (முதுமக்கள் தாழி) containing human skeletons',
      'Paddy grains and husks preserved inside urns, carbon-dated to 1155 BCE',
      'Gold diadems (நெற்றிப் பட்டங்கள்) discovered at Adichanallur',
      'Bronze artefacts depicting roosters, stags, and domestic animals',
      'Onsite open-air museum constructed at Adichanallur',
    ],
    sangamLiteratureLinks:
      'Corroborates ancient ports of Korkai mentioned in Sangam literature and classical Greco-Roman accounts (Periplus of the Erythraean Sea, Ptolemy).',
    tnpscExamRelevance:
      'Proves that a sophisticated agrarian civilization with wet-rice cultivation and metallurgy flourished along the Porunai (Thamirabarani) river 3,200 years ago.',
    curatedMcq: {
      questionEnglish:
        'Rice husks extracted from a burial urn at Sivagalai in the Porunai river valley yielded which historic radiocarbon date?',
      questionTamil:
        'பொருநை ஆற்றுப் படுகையில் உள்ள சிவகளை முதுமக்கள் தாழியில் இருந்து எடுக்கப்பட்ட நெல் மணிகள் எந்த வரலாற்று கார்பன் காலத்தைக் காட்டின?',
      options: [
        '500 BCE (கி.மு. 500)',
        '1155 BCE (கி.மு. 1155 - 3200 ஆண்டுகளுக்கு முன்)',
        '200 CE (கி.பி. 200)',
        '1500 BCE (கி.மு. 1500)',
      ],
      correctIndex: 1,
      explanation:
        'The carbon sample of rice husks from Sivagalai was tested at Beta Analytic and yielded a date of 1155 BCE, establishing that the Porunai civilization was active 3,200 years ago.',
    },
  },
  {
    id: 'site-kodumanal',
    nameEnglish: 'Kodumanal',
    nameTamil: 'கொடுமணல்',
    district: 'Erode',
    districtTamil: 'ஈரோடு',
    riverBasin: 'Noyyal River Basin (நொய்யல் நதிப் படுகை)',
    excavationPhases: 'Excavated by Tamil University & TNDA',
    scientificDate: '5th Century BCE to 1st Century CE',
    datingMethod: 'Stratigraphic & Radiocarbon dating',
    testingLaboratory: 'Physical Research Laboratory (PRL), Ahmedabad',
    keyArtifacts: [
      'Gem-cutting and quartz bead-making workshops',
      'Iron and steel (Wootz steel - உருக்கு இரும்பு) smelting crucibles',
      'Over 500 Tamil-Brahmi inscribed potsherds',
      'Megalithic cist burials and urns with carnelian beads',
    ],
    sangamLiteratureLinks:
      'Mentioned in Pathitrupathu (பதிற்றுப்பத்து 67, 74) as "கொடுமணம்" celebrated for precious jewels and crafts.',
    tnpscExamRelevance:
      'Highlights Tamil Nadu as a major global exporter of quartz, semi-precious beryl stones, and high-carbon Wootz steel to the Roman Empire.',
    curatedMcq: {
      questionEnglish:
        'Which Sangam literature anthology specifically mentions "Kodumanam" as an industrial and precious gem-cutting manufacturing center?',
      questionTamil:
        'எந்த சங்க இலக்கிய நூல் "கொடுமணம்" என்ற இடத்தை விலைமதிப்பற்ற மணிகள் தயாரிக்கும் தொழிற்கூடமாக குறிப்பிடுகிறது?',
      options: [
        'Ahananuru (அகநானூறு)',
        'Pathitrupathu (பதிற்றுப்பத்து)',
        'Purananuru (புறநானூறு)',
        'Kurunthogai (குறுந்தொகை)',
      ],
      correctIndex: 1,
      explanation:
        'Pathitrupathu (பதிற்றுப்பத்து) praises "கொடுமணம் பட்ட நெடுமொழிப் பன்மணி", confirming Kodumanal\'s identity as an international trade and gem manufacturing hub.',
    },
  },
  {
    id: 'site-gangaikonda',
    nameEnglish: 'Gangaikondacholapuram & Maligaimedu',
    nameTamil: 'கங்கைகொண்டசோழபுரம் & மாளிகைமேடு',
    district: 'Ariyalur',
    districtTamil: 'அரியலூர்',
    riverBasin: 'Kollidam / Vellar Basin (கொள்ளிடம் படுகை)',
    excavationPhases: 'Phases I to III by TNDA',
    scientificDate: '11th Century CE (Chola Empire Era)',
    datingMethod: 'Historical epigraphy & ceramic cross-dating',
    testingLaboratory: 'State Epigraphy Branch, Chennai',
    keyArtifacts: [
      'Palace brick wall foundations and roof tiles of Rajendra Chola I',
      'Imported Chinese Celadon and porcelain potsherds (Song Dynasty)',
      'Copper plates and iron nails used in imperial structural architecture',
      'Stone sculptures of royal emblems and guardian deities',
    ],
    sangamLiteratureLinks:
      'Celebrated in Chola Prasastis, Muvar Ula by Ottakoothar, and Kalingathuparani by Jayamkondar.',
    tnpscExamRelevance:
      'Demonstrates the maritime prowess, administrative centralization, and transatlantic trade links of the Imperial Cholas with Southeast Asia and China.',
    curatedMcq: {
      questionEnglish:
        'The discovery of Chinese Celadon and porcelain ware at Maligaimedu near Gangaikondacholapuram proves trade relations between the Imperial Cholas and which Chinese dynasty?',
      questionTamil:
        'கங்கைகொண்டசோழபுரம் மாளிகைமேட்டில் கண்டெடுக்கப்பட்ட சீன செலடான் பீங்கான் ஓடுகள் சோழர்களுக்கும் எந்த சீன வம்சத்திற்கும் இடையிலான வர்த்தக உறவை நிரூபிக்கின்றன?',
      options: [
        'Ming Dynasty (மிங் வம்சம்)',
        'Song Dynasty (சாங் வம்சம்)',
        'Han Dynasty (ஹான் வம்சம்)',
        'Tang Dynasty (டாங் வம்சம்)',
      ],
      correctIndex: 1,
      explanation:
        'The Celadon glazed pottery excavated at Maligaimedu belongs to the Northern and Southern Song Dynasties (10th to 12th century CE), proving intense maritime diplomacy under Rajendra Chola I.',
    },
  },
];
