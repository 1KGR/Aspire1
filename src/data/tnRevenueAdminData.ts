/**
 * Tamil Nadu Revenue Administration, Board Standing Orders (BSO),
 * Jamabandi & Village Accounts Data
 *
 * Essential for TNPSC Group 1 (Deputy Collector), Group 2 (Sub-Registrar/Revenue Inspector),
 * Group 4 & VAO (Village Administrative Officer - Village Accounts 1-24, Jamabandi, Patta, Poramboke)
 */

export interface RevenueHierarchyLevel {
  id: string;
  rankOrder: number;
  cadreEn: string;
  cadreTa: string;
  jurisdictionEn: string;
  jurisdictionTa: string;
  recruitmentMethodEn: string;
  recruitmentMethodTa: string;
  statutoryPowers: {
    en: string;
    ta: string;
  }[];
  keyResponsibilities: {
    en: string;
    ta: string;
  }[];
  examImportanceNote: string;
}

export interface BoardStandingOrder {
  bsoNumber: string;
  subjectEn: string;
  subjectTa: string;
  summaryEn: string;
  summaryTa: string;
  statutoryActReference: string;
  tnpscTrapTip: string;
}

export interface VillageAccountItem {
  accountNo: string;
  nameEn: string;
  nameTa: string;
  frequencyEn: string;
  frequencyTa: string;
  purposeEn: string;
  purposeTa: string;
  maintenanceAuthority: string;
}

export const TN_REVENUE_HIERARCHY: RevenueHierarchyLevel[] = [
  {
    id: 'collector',
    rankOrder: 1,
    cadreEn: 'District Collector & District Magistrate (மாவட்ட ஆட்சியர் & மாவட்ட நடுவர்)',
    cadreTa: 'மாவட்ட ஆட்சியர், மாவட்ட குற்றவியல் நடுவர் & மாவட்ட தேர்தல் அலுவலர்',
    jurisdictionEn: 'Entire Revenue District (மாவட்டம் முழுவதும்)',
    jurisdictionTa: 'வருவாய் மாவட்டம் முழுவதும்',
    recruitmentMethodEn: 'IAS Direct Recruit (UPSC Civil Services) & Conferred IAS from TN Deputy Collectors (SPS quota)',
    recruitmentMethodTa: 'UPSC நேரடி ஐ.ஏ.எஸ் & தமிழக துணை ஆட்சியர்களில் இருந்து பதவி உயர்வு (SPS)',
    statutoryPowers: [
      {
        en: 'District Magistrate under Section 20 of Code of Criminal Procedure (CrPC) / BNSS.',
        ta: 'குற்றவியல் நடைமுறைச் சட்டம் (CrPC) பிரிவு 20-ன் கீழ் மாவட்ட குற்றவியல் நடுவர் அதிகாரம்.',
      },
      {
        en: 'Inspector of Panchayats under the Tamil Nadu Panchayats Act, 1994 (power to dissolve/supersede panchayats).',
        ta: 'தமிழ்நாடு ஊராட்சிகள் சட்டம் 1994-ன் கீழ் பஞ்சாயத்துக்களின் ஆய்வாளர் (பஞ்சாயத்துகளை கலைக்கும் அதிகாரம்).',
      },
      {
        en: 'District Election Officer (DEO) under the Representation of the People Act, 1951.',
        ta: 'மக்கள் பிரதிநிதித்துவச் சட்டம் 1951-ன் கீழ் மாவட்ட தேர்தல் அலுவலர்.',
      },
      {
        en: 'Head of District Disaster Management Authority (DDMA) under Disaster Management Act, 2005.',
        ta: 'பேரிடர் மேலாண்மைச் சட்டம் 2005-ன் கீழ் மாவட்ட பேரிடர் மேலாண்மை ஆணையத்தின் தலைவர்.',
      },
    ],
    keyResponsibilities: [
      {
        en: 'Overall head of revenue collection, law and order, land administration, and welfare coordination.',
        ta: 'வருவாய் வசூல், சட்டம் ஒழுங்கு, நில நிர்வாகம் மற்றும் நலத்திட்ட ஒருங்கிணைப்பின் முதன்மைத் தலைவர்.',
      },
      {
        en: 'Conducts annual Jamabandi settlement inspections in selected taluks.',
        ta: 'தேர்வு செய்யப்பட்ட வட்டங்களில் ஆண்டு ஜமாபந்தி கணக்குத் தணிக்கையை நேரில் நடத்துதல்.',
      },
    ],
    examImportanceNote: 'Frequently asked: Collector acts as "Inspector of Panchayats" under TN Panchayats Act 1994.',
  },
  {
    id: 'dro',
    rankOrder: 2,
    cadreEn: 'District Revenue Officer / District Additional Magistrate (மாவட்ட வருவாய் அலுவலர் - DRO)',
    cadreTa: 'மாவட்ட வருவாய் அலுவலர் & கூடுதல் மாவட்ட நடுவர்',
    jurisdictionEn: 'District Headquarters & Appellate Revenue Jurisdiction',
    jurisdictionTa: 'மாவட்ட தலைமை மற்றும் மேல்முறையீட்டு வருவாய் எல்லை',
    recruitmentMethodEn: 'Promotion from Deputy Collector cadre (Tamil Nadu Civil Service Group 1)',
    recruitmentMethodTa: 'துணை ஆட்சியர் பணியிடத்தில் இருந்து பதவி உயர்வு (TNPSC Group 1)',
    statutoryPowers: [
      {
        en: 'Additional District Magistrate (ADM) exercising concurrent executive magistracy powers.',
        ta: 'கூடுதல் மாவட்ட குற்றவியல் நடுவர் அதிகாரங்களை செயல்படுத்துதல்.',
      },
      {
        en: 'Second Appellate Authority against RDO orders on Patta Transfer and Land Record Corrections under TN Patta Pass Book Act, 1983.',
        ta: 'பட்டா மாறுதல் மேல்முறையீட்டு வழக்குகளில் மாவட்ட அளவிலான இறுதி தீர்ப்பாய அதிகாரம்.',
      },
      {
        en: 'Land Acquisition Competent Authority (CALA) for National Highways, Railways, and SIPCOT estates.',
        ta: 'தேசிய நெடுஞ்சாலைகள், ரயில்வே மற்றும் சிப்காட் நில எடுப்புக்கான மாவட்ட சிறப்பு அலுவலர்.',
      },
    ],
    keyResponsibilities: [
      {
        en: 'Supervises all Tahsildars and RDOs in routine revenue accounts, civil supplies (PDS), and public grievances.',
        ta: 'பொது விநியோகத் திட்டம் (PDS), பட்டா மாறுதல் மற்றும் மக்கள் குறைதீர்ப்பு மனுக்களை ஆய்வு செய்தல்.',
      },
    ],
    examImportanceNote: 'DRO is the revisionary authority for patta disputes under Section 13 of TN Patta Pass Book Act.',
  },
  {
    id: 'rdo',
    rankOrder: 3,
    cadreEn: 'Revenue Divisional Officer / Sub-Collector (சார் ஆட்சியர் / வருவாய் கோட்டாட்சியர் - RDO)',
    cadreTa: 'சார் ஆட்சியர் (IAS) / வருவாய் கோட்டாட்சியர் (TNPSC Group 1)',
    jurisdictionEn: 'Revenue Division (வருவாய் கோட்டம் - typically 2 to 4 Taluks)',
    jurisdictionTa: 'வருவாய் கோட்டம் (2 முதல் 4 வட்டங்கள் அடங்கியது)',
    recruitmentMethodEn: 'Junior IAS probationers (Sub-Collector) or Direct TNPSC Group 1 Deputy Collectors (RDO)',
    recruitmentMethodTa: 'நேரடி ஐ.ஏ.எஸ் பயிற்சியாளர்கள் (சார் ஆட்சியர்) அல்லது TNPSC குரூப் 1 துணை ஆட்சியர்கள் (RDO)',
    statutoryPowers: [
      {
        en: 'Sub-Divisional Magistrate (SDM) under CrPC: Issues prohibitory orders under Section 144 CrPC during public disturbances.',
        ta: 'பிரிவு 144 CrPC தடை உத்தரவு பிறப்பிக்கும் கோட்ட குற்றவியல் நடுவர் அதிகாரம்.',
      },
      {
        en: 'Conducts mandatory inquests into dowry deaths and deaths in police/prison custody under Section 176 CrPC.',
        ta: 'காவல் மரணம் மற்றும் வரதட்சணை மரணங்கள் குறித்து பிரிவு 176 CrPC-ன் கீழ் நடுவர் விசாரணை நடத்துதல்.',
      },
      {
        en: 'First Appellate Authority against Tahsildar patta transfer rejection under Section 12 of TN Patta Pass Book Act, 1983.',
        ta: 'வட்டாட்சியர் பட்டா மாறுதல் நிராகரிப்பை எதிர்த்து முதல் மேல்முறையீடு விசாரிக்கும் அதிகாரம்.',
      },
      {
        en: 'Authority to issue Scheduled Tribe (ST) Community Certificates in Tamil Nadu.',
        ta: 'தமிழகத்தில் பழங்குடியினர் (ST) சாதிச் சான்றிதழ் வழங்கும் ஒரே அதிகாரப்பூர்வ அதிகாரி.',
      },
    ],
    keyResponsibilities: [
      {
        en: 'Dispute resolution in agrarian tenancies (TN Cultivating Tenants Protection Act) and eviction of encroachments on water bodies.',
        ta: 'நீர்ப்பிடிப்பு ஆக்கிரமிப்பு அகற்றம் மற்றும் விவசாய குத்தகைதாரர் பாதுகாப்பு சட்ட வழக்குகளைத் தீர்த்தல்.',
      },
    ],
    examImportanceNote: 'Crucial: ST certificates can ONLY be issued by RDO/Sub-Collector, NOT Tahsildar!',
  },
  {
    id: 'tahsildar',
    rankOrder: 4,
    cadreEn: 'Tahsildar (வட்டாட்சியர் - Taluk Executive Magistrate)',
    cadreTa: 'வட்டாட்சியர் & வட்ட குற்றவியல் நடுவர்',
    jurisdictionEn: 'Taluk (வருவாய் வட்டம் - 3 to 6 Firkas, 50–100 Villages)',
    jurisdictionTa: 'வருவாய் வட்டம் (வட்டம்)',
    recruitmentMethodEn: 'Promotion from Deputy Tahsildar / Revenue Inspector (TNPSC Group 2 recruited)',
    recruitmentMethodTa: 'துணை வட்டாட்சியர் பதவியில் இருந்து பதவி உயர்வு (TNPSC குரூப் 2 மூலமான பாதை)',
    statutoryPowers: [
      {
        en: 'Taluk Executive Magistrate under CrPC with powers under Sections 107 (peace bonds) and 133 (public nuisance).',
        ta: 'பிரிவு 107 மற்றும் 133 CrPC-ன் கீழ் பொது அமைதி காக்கும் பிணையப் பத்திரம் பெறும் அதிகாரம்.',
      },
      {
        en: 'Original Competent Authority for Patta Transfer (Tamil Nilam portal) under TN Patta Pass Book Act, 1983.',
        ta: 'தமிழ் நிலம் இணைய வழியில் பட்டா மாறுதல் வழங்கும் முதல்நிலை அதிகாரப்பூர்வ அதிகாரி.',
      },
      {
        en: 'Issues SC, BC, MBC, Nativity, Income, Destitute Widow, and Legal Heir Certificates.',
        ta: 'SC, BC, MBC சாதிச் சான்றிதழ்கள், வாரிசுச் சான்றிதழ் மற்றும் இருப்பிடச் சான்றிதழ் வழங்கும் அதிகாரி.',
      },
    ],
    keyResponsibilities: [
      {
        en: 'Disaster first-responder in taluks, custodian of Taluk Treasury and Taluk land registers (A-Register, Adangal).',
        ta: 'வட்ட கருவூலத்தின் பொறுப்பாளர், "அ" பதிவேடு மற்றும் நில ஆவணங்களின் வட்ட தலைமை காப்பாளர்.',
      },
    ],
    examImportanceNote: 'Tahsildar issues SC/OBC certificates; but ST certificate is strictly reserved for RDO.',
  },
  {
    id: 'ri',
    rankOrder: 5,
    cadreEn: 'Revenue Inspector (வருவாய் ஆய்வாளர் - Firka Level)',
    cadreTa: 'வருவாய் ஆய்வாளர் (பிர்கா)',
    jurisdictionEn: 'Firka (உள்வட்டம் / பிர்கா - typically 10 to 20 Villages)',
    jurisdictionTa: 'பிர்கா (10 முதல் 20 வருவாய் கிராமங்கள்)',
    recruitmentMethodEn: 'Direct TNPSC Group 2 / 2A Recruitment & Seniority promotion from Junior Assistant / Typist',
    recruitmentMethodTa: 'நேரடி TNPSC குரூப் 2 தேர்வு & இளநிலை உதவியாளர் பதவி உயர்வு',
    statutoryPowers: [
      {
        en: 'Field enquiry officer for all certificate applications (caste, income, nativity, legal heir).',
        ta: 'அனைத்து சான்றிதழ் மனுக்களுக்கும் கள ஆய்வு மேற்கொண்டு வட்டாட்சியருக்கு பரிந்துரைக்கும் அதிகாரி.',
      },
      {
        en: 'Supervises VAOs in collecting land revenue, cess, and verifying crop damages during natural calamities.',
        ta: 'பயிர் சேத கணக்கெடுப்பு மற்றும் கிராம நிர்வாக அலுவலர்களின் பணிகளை மேற்பார்வையிடுதல்.',
      },
    ],
    keyResponsibilities: [
      {
        en: 'Inspects village accounts during Azmoish (crop inspection) and validates Adangal entries.',
        ta: 'அஸ்மோயிஷ் (பயிர் ஆய்வு) மேற்கொண்டு கிராம அடங்கல் பதிவுகளை உறுதி செய்தல்.',
      },
    ],
    examImportanceNote: 'Firka Revenue Inspector is the bridge between Village level and Taluk level.',
  },
  {
    id: 'vao',
    rankOrder: 6,
    cadreEn: 'Village Administrative Officer (கிராம நிர்வாக அலுவலர் - VAO)',
    cadreTa: 'கிராம நிர்வாக அலுவலர் (VAO)',
    jurisdictionEn: 'Revenue Village (வருவாய் கிராமம்)',
    jurisdictionTa: 'வருவாய் கிராமம்',
    recruitmentMethodEn: 'Direct TNPSC Group 4 Examination (Competitive written exam)',
    recruitmentMethodTa: 'TNPSC குரூப் 4 நேரடி எழுத்துத் தேர்வு (பத்தாம் வகுப்பு தகுதி)',
    statutoryPowers: [
      {
        en: 'Ex-officio Registrar of Births and Deaths for the revenue village under the Registration of Births and Deaths Act, 1969.',
        ta: 'பிறப்பு இறப்பு பதிவு சட்டம் 1969-ன் கீழ் கிராம அளவிலான பிறப்பு & இறப்பு பதிவாளர்.',
      },
      {
        en: 'Reports un-natural deaths, murders, thefts, and serious crimes immediately to local police station.',
        ta: 'கிராமத்தில் நிகழும் தற்கொலை, கொலை, தீ விபத்து உள்ளிட்ட குற்றங்களை காவல் நிலையத்திற்கு உடனே தெரிவித்தல்.',
      },
      {
        en: 'Maintains Village Accounts 1 through 24, including Adangal (Crop register) and Chitta.',
        ta: 'அடங்கல், சிட்டா உட்பட கிராமக் கணக்குகள் 1 முதல் 24 வரை பராமரிக்கும் முழுப் பொறுப்பாளர்.',
      },
    ],
    keyResponsibilities: [
      {
        en: '23 Statutory duties defined under G.O. Ms. No. 581 Revenue Department dated 03.04.1987.',
        ta: 'அரசாணை எண் 581 (வருவாய்த்துறை) நாள் 03.04.1987-ன் படி வரையறுக்கப்பட்ட 23 சட்டப்பூர்வ கடமைகள்.',
      },
      {
        en: 'Preparation and presentation of village accounts during annual Jamabandi audits in May/June.',
        ta: 'மே/ஜூன் மாதங்களில் நடைபெறும் வருடாந்திர ஜமாபந்தி கணக்குத் தணிக்கைக்கு ஆவணங்களைத் தயார் செய்தல்.',
      },
    ],
    examImportanceNote: 'VAO post created replacing hereditary Karnam/Munsif by Tamil Nadu Ordinance 1980 (abolished hereditary village offices).',
  },
];

export const TN_VILLAGE_ACCOUNTS: VillageAccountItem[] = [
  {
    accountNo: 'Account No. 1',
    nameEn: 'Monthly Cultivation Register (Adangal / அடங்கல்)',
    nameTa: 'மாதாந்திர சாகுபடி கணக்கு (அடங்கல்)',
    frequencyEn: 'Monthly (மாதந்தோறும்)',
    frequencyTa: 'மாதந்தோறும் பயிர் சாகுபடி அடிப்படையில்',
    purposeEn: 'Records field-by-field crop details, survey numbers, water sources, tenant names, and yield expectations.',
    purposeTa: 'ஒவ்வொரு புல எண்ணிலும் பயிரிடப்பட்ட பயிர், பாசன ஆதாரம், பரப்பு மற்றும் குத்தகைதாரர் விபரங்கள்.',
    maintenanceAuthority: 'VAO (Inspected by RI during Azmoish)',
  },
  {
    accountNo: 'Account No. 2',
    nameEn: 'Irrigation & Second Crop Statement (இரண்டாம் பயிர் & பாசனக் கணக்கு)',
    nameTa: 'தீர்வை இல்லாத & இரண்டாம் பயிர் சாகுபடி விவரம்',
    frequencyEn: 'Fasli Annual (பசலி ஆண்டு)',
    frequencyTa: 'பசலி ஆண்டு தோறும்',
    purposeEn: 'Documents use of government water bodies for second crops or non-agricultural water usage.',
    purposeTa: 'அரசு நீர்நிலைகளில் இருந்து இரண்டாம் பயிருக்கு நீர் பாய்ச்சிய விபரம் மற்றும் தண்ணீர் தீர்வை கணக்கீடு.',
    maintenanceAuthority: 'VAO & Firka RI',
  },
  {
    accountNo: 'Account No. 3',
    nameEn: 'Changes in Land Holdings & Patta Transfer Register',
    nameTa: 'பட்டா மாறுதல் பதிவு புத்தகம்',
    frequencyEn: 'Continuous (தொடர் பதிவு)',
    frequencyTa: 'பட்டா மாற்ற உத்தரவு வரும் போதெல்லாம்',
    purposeEn: 'Logs changes in ownership due to sale deeds, inheritance, gift deeds, and sub-divisions.',
    purposeTa: 'கிரயம், பாகப்பிரிவினை, வாரிசுரிமை மூலம் ஏற்படும் நில உரிமை மாற்றங்களைப் பதிவு செய்தல்.',
    maintenanceAuthority: 'VAO (Cross-checked with Taluk Tamil Nilam database)',
  },
  {
    accountNo: 'Account No. 10(1)',
    nameEn: 'Chitta (சிட்டா - Individual Landholding Ledger)',
    nameTa: 'சிட்டா (தனிநபர் பட்டா நில உரிமையாளர் கணக்கு)',
    frequencyEn: 'Permanent ledger updated periodically',
    frequencyTa: 'நிலையான பதிவேடு (நில உரிமை மாறும்போது திருத்தப்படும்)',
    purposeEn: 'Consolidated list of all survey numbers and extents owned by a single individual/family in that village.',
    purposeTa: 'ஒரு பட்டாதாரருக்கு அந்த கிராமத்தில் உள்ள அனைத்து நிலங்களின் புல எண்கள் மற்றும் தீர்வைத் தொகை.',
    maintenanceAuthority: 'VAO',
  },
  {
    accountNo: 'Account No. 20',
    nameEn: 'Birth and Death Register (பிறப்பு & இறப்பு பதிவேடு)',
    nameTa: 'கிராம பிறப்பு மற்றும் இறப்பு பதிவேடு',
    frequencyEn: 'Continuous within 21 days statutory limit',
    frequencyTa: 'நிகழ்ந்த 21 நாட்களுக்குள் பதிவு செய்யப்பட வேண்டும்',
    purposeEn: 'Statutory registration of all births and deaths occurring within the revenue village boundary.',
    purposeTa: 'கிராம எல்லைக்குள் நிகழும் அனைத்து பிறப்பு மற்றும் இறப்புகளை பதிவு செய்து சான்றிதழ் அனுப்புதல்.',
    maintenanceAuthority: 'VAO as Ex-officio Local Registrar',
  },
  {
    accountNo: 'Account No. 24',
    nameEn: 'Rain Gauge Register (மழைமானி பதிவு)',
    nameTa: 'மழை அளவு பதிவேடு',
    frequencyEn: 'Daily at 8:30 AM during rain events',
    frequencyTa: 'தினமும் காலை 8:30 மணிக்கு பதிவு செய்தல்',
    purposeEn: 'Records daily rainfall depth in millimeters from the authorized village rain gauge station.',
    purposeTa: 'அரசு மழைமானி உள்ள கிராமங்களில் தினமும் பதிவாகும் மழையின் அளவை மில்லிமீட்டரில் பதிவு செய்தல்.',
    maintenanceAuthority: 'VAO (Reported immediately to Taluk & Collectorate)',
  },
];

export const TN_BOARD_STANDING_ORDERS: BoardStandingOrder[] = [
  {
    bsoNumber: 'BSO / RSO 15',
    subjectEn: 'Assignment of Government Waste Lands (Darkhast / தர்காஸ்து)',
    subjectTa: 'அரசு தரிசு நிலங்களை விவசாயத்திற்காக தாரைவார்த்தல் (தர்காஸ்து)',
    summaryEn: 'Governs conditions under which assessed waste lands can be assigned to landless agricultural laborers, ex-servicemen, and SC/ST farmers.',
    summaryTa: 'நிலமற்ற ஏழை விவசாயிகள், முன்னாள் ராணுவத்தினர் மற்றும் ஆதிதிராவிடர்களுக்கு அரசு நிலம் வழங்கும் விதிகள்.',
    statutoryActReference: 'Board Standing Orders Vol. I, Section 15',
    tnpscTrapTip: 'Assigned land (Panchami/Depressed class land) cannot be sold to non-SC/ST communities; violation leads to resumption.',
  },
  {
    bsoNumber: 'BSO / RSO 21',
    subjectEn: 'House-site Pattas (நத்தம் பட்டா) & Grama Natham',
    subjectTa: 'வீட்டுமனை பட்டா வழங்குதல் & கிராம நத்தம் பயன்பாடு',
    summaryEn: 'Rules for granting free house-site pattas to homeless families and recognition of Grama Natham residential settlements.',
    summaryTa: 'வீடற்ற ஏழைகளுக்கு இலவச வீட்டுமனை பட்டா வழங்குதல் மற்றும் கிராம நத்தம் குடியிருப்பு உரிமை.',
    statutoryActReference: 'G.O. Ms. No. 854 Revenue Dept & RSO 21',
    tnpscTrapTip: 'Grama Natham does not belong to Government; it is residential land vested for public settlement.',
  },
  {
    bsoNumber: 'BSO / RSO 27',
    subjectEn: 'Encroachments on Government Land (ஆக்கிரமிப்பு அகற்றம்)',
    subjectTa: 'அரசு நில ஆக்கிரமிப்புகளைக் கண்டறிந்து அகற்றுதல்',
    summaryEn: 'Prescribes mandatory notices under Section 7 (Show-cause notice) and Section 6 (Eviction notice) before demolishing encroachments on Poramboke lands.',
    summaryTa: 'புறம்போக்கு நில ஆக்கிரமிப்புகளுக்கு பிரிவு 7 (விளக்கம் கேட்கும் நோட்டீஸ்) மற்றும் பிரிவு 6 (வெளியேற்ற உத்தரவு) கட்டாயம்.',
    statutoryActReference: 'Tamil Nadu Land Encroachment Act, 1905 (Act III of 1905)',
    tnpscTrapTip: 'Section 7 notice is MANDATORY before issuing Section 6 eviction order; failure violates principles of natural justice.',
  },
  {
    bsoNumber: 'BSO / RSO 31',
    subjectEn: 'Jamabandi (ஜமாபந்தி - Annual Revenue Settlement)',
    subjectTa: 'வருடாந்திர ஜமாபந்தி கணக்குத் தணிக்கை',
    summaryEn: 'Annual statutory audit of all village accounts conducted in May/June by Collector/DRO/RDO to settle the government land revenue demand for the Fasli year (July 1 to June 30).',
    summaryTa: 'பசலி ஆண்டு கணக்குகளை (ஜூலை 1 முதல் ஜூன் 30) தணிக்கை செய்து அரசு வருவாயை இறுதி செய்யும் மாபெரும் வருடாந்திர நிகழ்வு.',
    statutoryActReference: 'Board of Revenue Settlement Manual & RSO 31',
    tnpscTrapTip: 'Fasli Year in Tamil Nadu runs from July 1 to June 30. (e.g., Fasli 1434 corresponds to 2024–2025).',
  },
];
