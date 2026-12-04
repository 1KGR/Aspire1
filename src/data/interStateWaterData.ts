/**
 * Inter-State River Water Disputes, Tribunals & CWMA Data
 * Units 3, 5 & 9 (Geography of TN, Indian Polity & Inter-State Relations, Development Admin)
 *
 * Covers:
 * - Cauvery Dispute: 1892 & 1924 agreements, CWDT 2007 award, SC 2018 judgment, CWMA & CWRC setup, Biligundlu gauge
 * - Mullaperiyar Dam: 1886 lease (999 years), Col. Pennycuick, SC 2006 & 2014 rulings, 142 ft vs 152 ft
 * - Palar, Siruvani, Neyyar & Parambikulam-Aliyar (PAP) agreements
 * - Constitutional provisions: Article 262, ISRWD Act 1956, Entry 17 (State) vs Entry 56 (Union)
 */

export interface RiverWaterDispute {
  id: string;
  riverNameEn: string;
  riverNameTa: string;
  riparianStatesEn: string;
  riparianStatesTa: string;
  historicOriginEn: string;
  historicOriginTa: string;
  keyAgreements: {
    year: string;
    titleEn: string;
    titleTa: string;
    detailsEn: string;
    detailsTa: string;
  }[];
  tribunalAndCourtMilestones: {
    year: string;
    bodyEn: string;
    bodyTa: string;
    verdictEn: string;
    verdictTa: string;
  }[];
  presentStatusEn: string;
  presentStatusTa: string;
  tnpscCoreFacts: {
    en: string;
    ta: string;
  }[];
  trapQuestion: {
    questionEn: string;
    questionTa: string;
    trapNoteEn: string;
    trapNoteTa: string;
  };
}

export interface ConstitutionalArticleRef {
  article: string;
  titleEn: string;
  titleTa: string;
  descriptionEn: string;
  descriptionTa: string;
  keyCaseLaw: string;
}

export const CONSTITUTIONAL_WATER_PROVISIONS: ConstitutionalArticleRef[] = [
  {
    article: 'Article 262(1)',
    titleEn: 'Adjudication of Water Disputes',
    titleTa: 'மாநிலங்களுக்கிடையேயான நதிநீர் சிக்கல்கள் தீர்ப்பு',
    descriptionEn: 'Parliament may by law provide for the adjudication of any dispute or complaint with respect to the use, distribution or control of the waters of, or in, any inter-State river or river valley.',
    descriptionTa: 'மாநிலங்களுக்கிடையேயான நதி அல்லது நதிப் பள்ளத்தாக்கு நீரின் பயன்பாடு, பகிர்வு அல்லது கட்டுப்பாடு குறித்த எந்தவொரு தாவாவையும் தீர்த்து வைக்க நாடாளுமன்றம் சட்டமியற்றலாம்.',
    keyCaseLaw: 'Inter-State River Water Disputes Act, 1956 (Act 33 of 1956)',
  },
  {
    article: 'Article 262(2)',
    titleEn: 'Exclusion of Supreme Court Jurisdiction',
    titleTa: 'உச்ச நீதிமன்றத்தின் அதிகார வரம்பை விலக்குதல்',
    descriptionEn: 'Parliament may by law provide that neither the Supreme Court nor any other court shall exercise jurisdiction in respect of any such dispute or complaint.',
    descriptionTa: 'நாடாளுமன்றம் சட்டமியற்றி, அத்தகைய நதிநீர் தாவாக்கள் தொடர்பாக உச்ச நீதிமன்றமோ அல்லது பிற நீதிமன்றமோ தலையிடுவதைத் தடை செய்யலாம்.',
    keyCaseLaw: 'Cauvery Water Disputes Tribunal (CWDT) Special Reference 1991',
  },
  {
    article: 'Entry 17 (List II - State List)',
    titleEn: 'Water, Irrigation & Canals (State Subject)',
    titleTa: 'நீர், பாசனம் & கால்வாய்கள் (மாநிலப் பட்டியல்)',
    descriptionEn: 'Water, that is to say, water supplies, irrigation and canals, drainage and embankments, water storage and water power subject to the provisions of Entry 56 of List I.',
    descriptionTa: 'மத்திய பட்டியலின் 56-வது பதிவுக்கு உட்பட்டு நீர் வழங்கல், பாசனம், கால்வாய்கள், வடிகால், நீர் சேமிப்பு மற்றும் நீர்மின் உற்பத்தி ஆகியவை மாநில எல்லைக்குட்பட்டவை.',
    keyCaseLaw: 'Subject to Entry 56 of Union List',
  },
  {
    article: 'Entry 56 (List I - Union List)',
    titleEn: 'Regulation & Development of Inter-State Rivers',
    titleTa: 'மாநிலங்களுக்கிடையேயான நதிகள் ஒழுங்குமுறை (மத்தியப் பட்டியல்)',
    descriptionEn: 'Regulation and development of inter-State rivers and river valleys to the extent to which such regulation and development under the control of the Union is declared by Parliament by law to be expedient in the public interest.',
    descriptionTa: 'நாடாளுமன்றம் பொதுநலன் கருதி சட்டமியற்றும் அளவிற்கு மாநிலங்களுக்கிடையேயான நதிகள் மற்றும் நதிப் பள்ளத்தாக்குகளின் ஒழுங்குமுறை மத்திய அரசின் கட்டுப்பாட்டில் வரும்.',
    keyCaseLaw: 'River Boards Act, 1956',
  },
];

export const TN_INTERSTATE_WATER_DISPUTES: RiverWaterDispute[] = [
  {
    id: 'cauvery',
    riverNameEn: 'Cauvery River Water Dispute (காவிரி நதிநீர் தாவா)',
    riverNameTa: 'காவிரி நதிநீர் பகிர்வு & ஒழுங்குமுறை மேலாண்மை',
    riparianStatesEn: 'Tamil Nadu, Karnataka, Kerala, and Union Territory of Puducherry',
    riparianStatesTa: 'தமிழ்நாடு, கர்நாடகா, கேரளா மற்றும் புதுச்சேரி யூனியன் பிரதேசம்',
    historicOriginEn: 'Originates at Talakaveri (Kudagu/Kodagu district, Karnataka) and flows 800 km before draining into Bay of Bengal at Poompuhar, Tamil Nadu.',
    historicOriginTa: 'கர்நாடகாவின் குடகு மலையில் உள்ள தலைக்காவேரியில் உற்பத்தியாகி 800 கி.மீ பாய்ந்து தமிழகத்தின் பூம்புகாரில் வங்காள விரிகுடாவில் கலக்கிறது.',
    keyAgreements: [
      {
        year: '1892',
        titleEn: '1892 Madras-Mysore Agreement',
        titleTa: '1892 சென்னை - மைசூர் நதிநீர் ஒப்பந்தம்',
        detailsEn: 'Signed between Madras Presidency and Mysore State. Stipulated that Mysore cannot build any new irrigation reservoir without previous consent of Madras.',
        detailsTa: 'மைசூர் அரசு சென்னை மாகாணத்தின் முன் அனுமதியின்றி புதிய அணையோ பாசனத் திட்டங்களோ கட்டக்கூடாது என விதி வகுத்தது.',
      },
      {
        year: '1924',
        titleEn: '1924 Agreement for 50-Year Term',
        titleTa: '1924-ஆம் ஆண்டு 50 ஆண்டுகால காவிரி ஒப்பந்தம்',
        detailsEn: 'Permitted Mysore to build Krishnaraja Sagar (KRS) dam (44.8 TMC capacity) and Madras to build Mettur Dam (Stanley Reservoir, 93.4 TMC). Placed strict limits on upper riparian acreage.',
        detailsTa: 'மைசூர் கே.ஆர்.எஸ் அணையையும், சென்னை மாகாணம் மேட்டூர் அணையையும் கட்ட வழிவகுத்தது; மைசூரின் புதிய பாசனப் பரப்பளவிற்கு உச்சவரம்பு விதித்தது.',
      },
    ],
    tribunalAndCourtMilestones: [
      {
        year: '1990 (June 2)',
        bodyEn: 'Cauvery Water Disputes Tribunal (CWDT)',
        bodyTa: 'காவிரி நதிநீர் தீர்ப்பாயம் அமைப்பு',
        verdictEn: 'Constituted under ISRWD Act 1956, chaired by Justice Chittatosh Mookerjee, following Supreme Court direction in Tamil Nadu Cauvery Neerppasana Vilaiporulgal Vivasayigal Nala Urimai Padhugappu Sangam case.',
        verdictTa: 'உச்ச நீதிமன்ற உத்தரவின்படி நீதிபதி சிட்டதோஷ் முகர்ஜி தலைமையில் தீர்ப்பாயம் அமைக்கப்பட்டது.',
      },
      {
        year: '1991 (June 25)',
        bodyEn: 'CWDT Interim Order',
        bodyTa: 'தீர்ப்பாயத்தின் இடைக்கால ஆணை (1991)',
        verdictEn: 'Directed Karnataka to release 205 TMC annually to Tamil Nadu at Mettur Dam on weekly/monthly scheduled quotas. Karnataka issued an unconstitutional ordinance which SC struck down.',
        verdictTa: 'மேட்டூர் நீர்த்தேக்கத்திற்கு ஆண்டுதோறும் 205 டி.எம்.சி தண்ணீரை மாதந்தோறும் கர்நாடகா திறந்துவிட வேண்டும் என இடைக்கால உத்தரவு பிறப்பித்தது.',
      },
      {
        year: '2007 (Feb 5)',
        bodyEn: 'CWDT Final Award',
        bodyTa: 'காவிரி தீர்ப்பாயத்தின் இறுதித் தீர்ப்பு (2007)',
        verdictEn: 'Total yield assessed at 740 TMC: Allocated Tamil Nadu 419 TMC, Karnataka 270 TMC, Kerala 30 TMC, Puducherry 7 TMC, Environmental Flow 10 TMC, Inevitable sea run-off 4 TMC.',
        verdictTa: 'மொத்த நீர் 740 டி.எம்.சி: தமிழகத்திற்கு 419, கர்நாடகாவிற்கு 270, கேரளாவிற்கு 30, புதுச்சேரிக்கு 7, சுற்றுச்சூழல் ஓட்டத்திற்கு 10, கடலில் கலக்கும் தவிர்க்க முடியாத நீர் 4 டி.எம்.சி.',
      },
      {
        year: '2018 (Feb 16)',
        bodyEn: 'Supreme Court Landmark Judgment',
        bodyTa: 'உச்ச நீதிமன்ற வரலாற்றுத் தீர்ப்பு (2018)',
        verdictEn: 'Bench headed by CJI Dipak Misra reduced TN share by 14.75 TMC (allocated to Bengaluru drinking water). Final revised share: Tamil Nadu = 404.25 TMC, Karnataka = 284.75 TMC. Affirmed water is a national asset.',
        verdictTa: 'பெங்களூரு குடிநீருக்காக 14.75 டி.எம்.சி குறைத்து, தமிழகத்திற்கு 404.25 டி.எம்.சி என்றும், கர்நாடகாவிற்கு 284.75 டி.எம்.சி என்றும் உச்ச நீதிமன்றம் இறுதி செய்தது.',
      },
      {
        year: '2018 (June 1)',
        bodyEn: 'Cauvery Water Management Authority (CWMA)',
        bodyTa: 'காவிரி நீர் மேலாண்மை ஆணையம் (CWMA)',
        verdictEn: 'Constituted under Section 6A of ISRWD Act 1956, alongside Cauvery Water Regulation Committee (CWRC) to monitor Biligundlu gauge releases.',
        verdictTa: 'பிலிகுண்டுலு அளவீட்டு மையத்தில் நீர் வரத்தை கண்காணிக்க மத்திய அரசால் CWMA மற்றும் CWRC அமைப்புகள் உருவாக்கப்பட்டன.',
      },
    ],
    presentStatusEn: 'Karnataka mandated to deliver 177.25 TMC at Biligundlu inter-state border gauge station in a normal water year (June to May).',
    presentStatusTa: 'வழக்கமான மழை ஆண்டில் கர்நாடகா பிலிகுண்டுலு எல்லையில் 177.25 டி.எம்.சி தண்ணீரை தமிழகத்திற்கு வழங்க வேண்டும்.',
    tnpscCoreFacts: [
      {
        en: 'Biligundlu (Krishnagiri / Dharmapuri border) is the official Central Water Commission (CWC) inter-state measuring gauge site.',
        ta: 'பிலிகுண்டுலு மத்திய நீர் ஆணையத்தின் (CWC) அதிகாரப்பூர்வ மாநிலங்களுக்கு இடையேயான நீர் அளவீட்டு மையம் ஆகும்.',
      },
      {
        en: 'Hogenakkal Falls is located where Cauvery enters Tamil Nadu as an inter-state boundary river.',
        ta: 'ஒகேனக்கல் நீர்வீழ்ச்சி காவிரியானது தமிழக எல்லைக்குள் நுழையும் பகுதியில் அமைந்துள்ளது.',
      },
    ],
    trapQuestion: {
      questionEn: 'What is the annual water quantum Karnataka must ensure at Biligundlu in a normal year as per 2018 Supreme Court verdict?',
      questionTa: '2018 உச்ச நீதிமன்றத் தீர்ப்பின்படி வழக்கமான ஆண்டில் கர்நாடகா பிலிகுண்டுலுவில் தமிழகத்திற்கு உறுதி செய்ய வேண்டிய நீர் அளவு எவ்வளவு?',
      trapNoteEn: 'TRAP: It is 177.25 TMC at Biligundlu border (down from 192 TMC in 2007 award due to 14.75 TMC reduction). Total allocation within TN territory is 404.25 TMC.',
      trapNoteTa: 'பொறி: பிலிகுண்டுலு எல்லையில் வழங்க வேண்டியது 177.25 டி.எம்.சி (பழைய 192 டி.எம்.சியில் 14.75 கழித்து). தமிழக எல்லைக்குள் கிடைக்கும் மொத்த ஒதுக்கீடு 404.25 டி.எம்.சி.',
    },
  },
  {
    id: 'mullaperiyar',
    riverNameEn: 'Mullaperiyar Dam Dispute (முல்லைப் பெரியாறு அணை தாவா)',
    riverNameTa: 'முல்லைப் பெரியாறு அணை குத்தகை & நீர்மட்ட உரிமை',
    riparianStatesEn: 'Tamil Nadu and Kerala',
    riparianStatesTa: 'தமிழ்நாடு மற்றும் கேரளா',
    historicOriginEn: 'Constructed between 1887 and 1895 by British Royal Army engineer Col. John Pennycuick across Periyar river in Cardamom Hills, Travancore (now Idukki district, Kerala).',
    historicOriginTa: '1887 முதல் 1895 வரை ஆங்கிலேய பொறியாளர் கர்னல் ஜான் பென்னிகுவிக் அவர்களால் திருவிதாங்கூர் சமஸ்தான ஏலக்காய் மலைகளில் கட்டப்பட்டது.',
    keyAgreements: [
      {
        year: '1886 (Oct 29)',
        titleEn: '999-Year Lease Deed of 1886',
        titleTa: '1886 அக்டோபர் 29 குத்தகை ஒப்பந்தம் (999 ஆண்டுகள்)',
        detailsEn: 'Signed between Maharaja Rama Varma of Travancore and Secretary of State for India (represented by J.C. Hannington) for 999 years. Leased 8,000 acres of land and water to irrigate drought-hit Madurai and southern districts.',
        detailsTa: 'திருவிதாங்கூர் மகாராஜா ராம வர்மா மற்றும் பிரிட்டிஷ் அரசு இடையே 999 ஆண்டுகால குத்தகை ஒப்பந்தம் கையெழுத்தானது. தென் மாவட்டங்களின் வறட்சியைப் போக்க நீர் திருப்பப்பட்டது.',
      },
      {
        year: '1970',
        titleEn: '1970 Supplementary Agreement',
        titleTa: '1970 துணை ஒப்பந்தம்',
        detailsEn: 'Signed between Chief Ministers C.N. Annadurai/M. Karunanidhi and E.M.S. Namboodiripad/C. Achutha Menon. Renewed lease terms, raised rent per acre, and permitted TN electricity generation at Lower Camp.',
        detailsTa: 'குத்தகை வாடகை தொகையை உயர்த்தி, லோயர் கேம்ப் பகுதியில் தமிழ்நாடு மின் உற்பத்தி செய்யும் உரிமையைப் பெற்றது.',
      },
    ],
    tribunalAndCourtMilestones: [
      {
        year: '2006 (Feb 27)',
        bodyEn: 'Supreme Court 3-Judge Bench Ruling',
        bodyTa: 'உச்ச நீதிமன்ற 3 நீதிபதிகள் அமர்வு தீர்ப்பு (2006)',
        verdictEn: 'Permitted Tamil Nadu to raise water level from 136 ft to 142 ft, holding the dam structurally safe. Kerala immediately amended Kerala Irrigation and Water Conservation Act 2003 to fix water ceiling at 136 ft.',
        verdictTa: 'அணை பாதுகாப்பாக உள்ளதால் நீர்மட்டத்தை 136 அடியிலிருந்து 142 அடியாக உயர்த்த தமிழகத்திற்கு அனுமதி அளித்தது. கேரளா உடனே சட்டத்திருத்தம் கொண்டுவந்து 136 அடியாக முடக்கியது.',
      },
      {
        year: '2010',
        bodyEn: 'Empowered Committee on Mullaperiyar',
        bodyTa: 'முல்லைப்பெரியாறு உயர்மட்ட அதிகாரக் குழு (2010)',
        verdictEn: 'Headed by former CJI A.S. Anand; conducted extensive geotechnical tests, concluding the dam is fully earthquake-resistant and structurally sound.',
        verdictTa: 'முன்னாள் தலைமை நீதிபதி ஏ.எஸ்.ஆனந்த் தலைமையிலான குழு அணை நிலநடுக்கத்தைத் தாங்கும் வலிமையுடன் உள்ளதாக அறிக்கை அளித்தது.',
      },
      {
        year: '2014 (May 7)',
        bodyEn: 'Supreme Court Constitution Bench Judgment',
        bodyTa: 'உச்ச நீதிமன்ற 5 நீதிபதிகள் அரசியல் சாசன அமர்வு தீர்ப்பு (2014)',
        verdictEn: 'Bench headed by CJI R.M. Lodha unanimously struck down Kerala’s 2006 amendment as unconstitutional, violating separation of powers. Upheld TN right to store water at 142 ft and eventually 152 ft after strengthening.',
        verdictTa: 'கேரளாவின் சட்டத்திருத்தம் அரசியல் சாசனத்திற்கு எதிரானது என ரத்து செய்து, 142 அடி வரை நீர் தேக்க தமிழகத்திற்கு முழு உரிமை உண்டு என 5 நீதிபதிகள் அமர்வு தீர்ப்பளித்தது.',
      },
    ],
    presentStatusEn: 'Operated and maintained by Tamil Nadu Public Works Department (Water Resources Dept), under supervision of 3-Member Supervisory Committee.',
    presentStatusTa: 'அணையை தமிழக நீர்வளத்துறை பராமரித்து இயக்குகிறது; 3 நபர் மேற்பார்வைக் குழு கண்காணிப்பில் உள்ளது.',
    tnpscCoreFacts: [
      {
        en: 'Beneficiary districts in Tamil Nadu: 5 southern districts — Theni, Dindigul, Madurai, Sivaganga, and Ramanathapuram.',
        ta: 'பயனடையும் 5 தென் மாவட்டங்கள்: தேனி, திண்டுக்கல், மதுரை, சிவகங்கை மற்றும் ராமநாதபுரம்.',
      },
      {
        en: 'Col. John Pennycuick sold his family properties in England to complete the dam in 1895 after floods washed away initial work.',
        ta: 'வெள்ளத்தால் அணை உடைந்தபோது பிரிட்டிஷ் அரசு நிதி தர மறுத்ததால், இங்கிலாந்தில் தன் குடும்ப சொத்துக்களை விற்று அணையைக் கட்டியவர் கர்னல் பென்னிகுவிக்.',
      },
    ],
    trapQuestion: {
      questionEn: 'Which landmark judgment struck down the Kerala Irrigation and Water Conservation (Amendment) Act 2006 regarding Mullaperiyar?',
      questionTa: 'முல்லைப்பெரியாறு அணை நீர்மட்டத்தை முடக்கிய கேரள சட்டத்திருத்தத்தை ரத்து செய்த உச்ச நீதிமன்ற அரசியல் சாசன அமர்வு தீர்ப்பு எந்த ஆண்டு வெளியானது?',
      trapNoteEn: 'TRAP: It was delivered on May 7, 2014 by a 5-Judge Constitution Bench headed by Chief Justice R.M. Lodha (not the 2006 3-judge bench).',
      trapNoteTa: 'பொறி: 2014 மே 7 அன்று தலைமை நீதிபதி ஆர்.எம். லோதா தலைமையிலான 5 நீதிபதிகள் கொண்ட அரசியல் சாசன அமர்வு இத்தீர்ப்பை வழங்கியது.',
    },
  },
  {
    id: 'palar',
    riverNameEn: 'Palar River Inter-State Check Dam Dispute (பாலாறு தாவா)',
    riverNameTa: 'பாலாறு தடுப்பணை சர்ச்சை & குடிநீர் பாதுகாப்பு',
    riparianStatesEn: 'Karnataka, Andhra Pradesh, and Tamil Nadu',
    riparianStatesTa: 'கர்நாடகா, ஆந்திரப் பிரதேசம் மற்றும் தமிழ்நாடு',
    historicOriginEn: 'Originates at Nandi Hills (Chikkaballapura, Karnataka), flows through Andhra Pradesh (Kuppam mandal) for 33 km, and enters Tamil Nadu flowing 222 km into Bay of Bengal near Vayalur.',
    historicOriginTa: 'கர்நாடகாவின் நந்தி மலையில் உற்பத்தியாகி ஆந்திரா வழியாக 33 கி.மீ பாய்ந்து தமிழகத்தில் 222 கி.மீ ஓடி வயலூர் அருகே வங்காள விரிகுடாவில் கலக்கிறது.',
    keyAgreements: [
      {
        year: '1892',
        titleEn: '1892 Madras-Mysore Agreement (Schedule A Rivers)',
        titleTa: '1892 சென்னை - மைசூர் ஒப்பந்தம் (அட்டவணை A நதிகள்)',
        detailsEn: 'Categorized Palar as a Schedule A river. Clause II forbids upper states from building dams without consent of lower riparian state (Madras).',
        detailsTa: 'பாலாற்றை அட்டவணை A நதியாகப் பட்டியலிட்டு, கீழ் மாநிலத்தின் அனுமதியின்றி தடுப்பணைகள் கட்டத் தடை விதித்தது.',
      },
    ],
    tribunalAndCourtMilestones: [
      {
        year: '2006–Present',
        bodyEn: 'Supreme Court Original Suit No. 2 of 2006 (Article 131)',
        bodyTa: 'உச்ச நீதிமன்ற அசல் மனு எண் 2 (பிரிவு 131)',
        verdictEn: 'Tamil Nadu filed a suit under Article 131 restraining Andhra Pradesh from building check dams and increasing heights across Palar at Kuppam/Ganeshapuram.',
        verdictTa: 'ஆந்திர அரசு குப்பம் பகுதியில் பாலாற்றின் குறுக்கே தடுப்பணைகள் கட்டுவதைத் தடுத்து நிறுத்த பிரிவு 131-ன் கீழ் தமிழகம் வழக்கு தொடர்ந்துள்ளது.',
      },
    ],
    presentStatusEn: 'Palar serves as prime drinking water lifeline for Vellore, Ranipet, Tirupathur, and Kanchipuram districts.',
    presentStatusTa: 'வேலூர், ராணிப்பேட்டை, திருப்பத்தூர் மற்றும் காஞ்சிபுரம் மாவட்டங்களின் முதன்மை குடிநீர் ஆதாரமாக விளங்குகிறது.',
    tnpscCoreFacts: [
      {
        en: 'Disputes between States are filed under Article 131 (Original Jurisdiction of Supreme Court).',
        ta: 'மாநிலங்களுக்கு இடையேயான எல்லை மற்றும் நதிநீர் தாவாக்கள் அரசியலமைப்பு பிரிவு 131-ன் கீழ் உச்ச நீதிமன்றத்தில் தாக்கல் செய்யப்படுகின்றன.',
      },
    ],
    trapQuestion: {
      questionEn: 'Under which constitutional article did Tamil Nadu file an original suit against Andhra Pradesh regarding Palar check dams?',
      questionTa: 'பாலாற்றின் குறுக்கே ஆந்திரா தடுப்பணை கட்டுவதை எதிர்த்து தமிழ்நாடு எந்த அரசியல் சாசனப் பிரிவின் கீழ் உச்ச நீதிமன்றத்தில் அசல் வழக்கு தொடர்ந்தது?',
      trapNoteEn: 'TRAP: It is Article 131 (Original Jurisdiction of Supreme Court in Inter-State disputes), NOT Article 262 (River Water Disputes Tribunal).',
      trapNoteTa: 'பொறி: இது பிரிவு 131 (மாநிலங்களுக்கு இடையேயான வழக்குகளில் உச்ச நீதிமன்றத்தின் பிரத்யேக அசல் அதிகார வரம்பு); பிரிவு 262 தீர்ப்பாயம் அல்ல.',
    },
  },
];

export interface InterStateQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  syllabusUnit: string;
}

export const TN_INTERSTATE_WATER_QUIZ: InterStateQuizQuestion[] = [
  {
    id: 'isw-1',
    questionEn: 'Under which Article of the Constitution can Parliament enact laws for the adjudication of inter-state river water disputes?',
    questionTa: 'மாநிலங்களுக்கிடையேயான நதிநீர் தாவாக்களைத் தீர்ப்பதற்கு நாடாளுமன்றம் எந்த அரசியல் சாசனப் பிரிவின் கீழ் சட்டமியற்ற முடியும்?',
    optionsEn: ['Article 262', 'Article 263', 'Article 280', 'Article 300'],
    optionsTa: ['பிரிவு 262', 'பிரிவு 263', 'பிரிவு 280', 'பிரிவு 300'],
    correctIndex: 0,
    explanationEn: 'Article 262 empowers Parliament to adjudicate disputes relating to waters of inter-state rivers and river valleys and exclude the jurisdiction of courts.',
    explanationTa: 'அரசியலமைப்பு பிரிவு 262 மாநிலங்களுக்கு இடையேயான நதிநீர் சிக்கல்களைத் தீர்ப்பதற்கு தீர்ப்பாயம் அமைக்கவும் சட்டமியற்றவும் நாடாளுமன்றத்திற்கு அதிகாரம் அளிக்கிறது.',
    syllabusUnit: 'Unit 5 - Inter-State Relations & Article 262',
  },
  {
    id: 'isw-2',
    questionEn: 'Where is the official inter-state water measuring gauge station located between Karnataka and Tamil Nadu for Cauvery monitoring?',
    questionTa: 'கர்நாடகாவிலிருந்து தமிழகத்திற்கு வரும் காவிரி நதிநீரை அதிகாரப்பூர்வமாக அளவிடும் மத்திய நீர் ஆணையத்தின் அளவீட்டு மையம் எங்குள்ளது?',
    optionsEn: ['Mettur', 'Biligundlu', 'Shivanasamudra', 'Kabini'],
    optionsTa: ['மேட்டூர்', 'பிலிகுண்டுலு', 'சிவசமுத்திரம்', 'கபினி'],
    correctIndex: 1,
    explanationEn: 'Biligundlu on the Krishnagiri/Dharmapuri border is the official CWC gauge station where water releases are recorded for CWMA compliance.',
    explanationTa: 'தருமபுரி/கிருஷ்ணகிரி எல்லையில் அமைந்துள்ள பிலிகுண்டுலுவில் மத்திய நீர் ஆணையம் நீர் வரத்தை கணக்கிடுகிறது.',
    syllabusUnit: 'Unit 3 & 9 - Geography & River Water Agreements',
  },
  {
    id: 'isw-3',
    questionEn: 'What is the full storage level permitted by the Supreme Court Constitution Bench in 2014 for Mullaperiyar Dam?',
    questionTa: '2014-ஆம் ஆண்டு உச்ச நீதிமன்ற அரசியல் சாசன அமர்வு முல்லைப்பெரியாறு அணையில் நீர் தேக்க அனுமதித்த தற்போதைய நீர்மட்டம் என்ன?',
    optionsEn: ['136 feet', '142 feet', '152 feet', '160 feet'],
    optionsTa: ['136 அடி', '142 அடி', '152 அடி', '160 அடி'],
    correctIndex: 1,
    explanationEn: 'The Supreme Court permitted raising the water level to 142 feet, with provisions to restore it to the full design level of 152 feet after remaining strengthening works.',
    explanationTa: 'உச்ச நீதிமன்றம் அணையின் நீர்மட்டத்தை 142 அடி வரை உயர்த்த அனுமதித்தது; மேலும் பலப்படுத்தும் பணிகள் முடிந்த பின் 152 அடி வரை உயர்த்தலாம் என தீர்ப்பளித்தது.',
    syllabusUnit: 'Unit 9 - Water Resources & Interstate Issues',
  },
  {
    id: 'isw-4',
    questionEn: 'In the 2018 Supreme Court Cauvery judgment, by how much was Tamil Nadu’s water allocation reduced compared to the 2007 CWDT award?',
    questionTa: '2018 உச்ச நீதிமன்ற தீர்ப்பில், 2007 தீர்ப்பாய இறுதித் தீர்ப்போடு ஒப்பிடும்போது தமிழகத்தின் காவிரி நீர் ஒதுக்கீடு எவ்வளவு டி.எம்.சி குறைக்கப்பட்டது?',
    optionsEn: ['10.5 TMC', '14.75 TMC', '20.0 TMC', '25.25 TMC'],
    optionsTa: ['10.5 டி.எம்.சி', '14.75 டி.எம்.சி', '20.0 டி.எம்.சி', '25.25 டி.எம்.சி'],
    correctIndex: 1,
    explanationEn: 'The Supreme Court reduced Tamil Nadu’s allocation by 14.75 TMC (from 419 TMC to 404.25 TMC) citing Bengaluru city’s drinking water requirements.',
    explanationTa: 'பெங்களூரு மாநகர குடிநீர் தேவையைக் காரணம் காட்டி தமிழகத்திற்கான நீர் பங்கீட்டில் 14.75 டி.எம்.சி குறைக்கப்பட்டது (419-ல் இருந்து 404.25 டி.எம்.சி ஆக).',
    syllabusUnit: 'Unit 5 & 9 - Judiciary & Water Disputes',
  },
];
