/**
 * Aspire1 Realm Asset & Media Service
 * Connects Google Flow (Veo / Imagen) video loops and pixel illustrations
 * with seamless retro SVG fallbacks for all 4 TNPSC Overworld Realms.
 */

export type RealmId = 'polity' | 'sangam' | 'aptitude' | 'geography';

export interface RealmMeta {
  id: RealmId;
  nameEn: string;
  nameTa: string;
  titleEn: string;
  titleTa: string;
  badge: string;
  icon: string;
  accentColor: string;
  glowColor: string;
  bgGradient: string;
  loreEn: string;
  loreTa: string;
  videoUrl: string;
  imageUrl: string;
  mapIslandUrl: string;
  badgeUrl: string;
}

export const REALM_CATALOG: Record<RealmId, RealmMeta> = {
  polity: {
    id: 'polity',
    nameEn: 'Citadel of Indian Polity',
    nameTa: 'இந்திய அரசியல் சாசனக் கோட்டை',
    titleEn: 'Unit 5: Constitution, Fundamental Rights & Governance',
    titleTa: 'அலகு 5: இந்திய அரசியலமைப்பு, அடிப்படை உரிமைகள் & நிர்வாகம்',
    badge: 'UNIT 5',
    icon: '🏛️',
    accentColor: '#FFC759',
    glowColor: 'rgba(255, 199, 89, 0.45)',
    bgGradient: 'linear-gradient(135deg, #10162A 0%, #1A2548 100%)',
    loreEn: 'Step into the Grand Assembly of 1949. The framers forged the supreme law to safeguard justice, liberty, and democratic rights.',
    loreTa: '1949-ன் வரலாற்றுச் சிறப்புமிக்க அரசியல் சாசன அவைக்குள் நுழையுங்கள். நீதி, சமத்துவம் மற்றும் உரிமைகளைப் பாதுகாக்கும் உச்சபட்ச சட்டம் இங்கே உருவானது.',
    videoUrl: '/assets/realms/polity/banner.mp4',
    imageUrl: '/assets/realms/polity/banner.png',
    mapIslandUrl: '/assets/realms/polity/map_island.png',
    badgeUrl: '/assets/badges/badge_polity.png',
  },
  sangam: {
    id: 'sangam',
    nameEn: 'Valley of Sangam Literature & Heritage',
    nameTa: 'சங்க இலக்கியம் & தொல்லியல் பள்ளத்தாக்கு',
    titleEn: 'Unit 8: History, Heritage & Socio-Political Movements',
    titleTa: 'அலகு 8: தமிழ்நாட்டின் வரலாறு, பண்பாடு & தொல்லியல்',
    badge: 'UNIT 8',
    icon: '📜',
    accentColor: '#3BCA6D',
    glowColor: 'rgba(59, 202, 109, 0.45)',
    bgGradient: 'linear-gradient(135deg, #0D201A 0%, #16362C 100%)',
    loreEn: 'Unearth Keezhadi terracotta artefacts, recite timeless couplets from the Thirukkural Vault, and walk through the ancient assemblies of Madurai.',
    loreTa: 'கீழடி தொல்லியல் புதையல்களைக் கண்டறியுங்கள், திருக்குறளின் உலகளாவிய வாழ்வியல் நீதிகளைப் பயிலுங்கள், சங்கப் புலவர்களின் அவையில் நடைபயிலுங்கள்.',
    videoUrl: '/assets/realms/sangam/banner.mp4',
    imageUrl: '/assets/realms/sangam/banner.png',
    mapIslandUrl: '/assets/realms/sangam/map_island.png',
    badgeUrl: '/assets/badges/badge_sangam.png',
  },
  aptitude: {
    id: 'aptitude',
    nameEn: 'Labyrinth of Aptitude & Reasoning',
    nameTa: 'கணித புதிர் & பகுத்தறிவு பிரமை',
    titleEn: 'Unit 10: Quantitative Aptitude & Mental Ability',
    titleTa: 'அலகு 10: திறனறிவும் மனக்கணக்கு நுண்ணறிவும்',
    badge: 'UNIT 10',
    icon: '🔢',
    accentColor: '#8FDCE7',
    glowColor: 'rgba(143, 220, 231, 0.45)',
    bgGradient: 'linear-gradient(135deg, #0C1E26 0%, #15323F 100%)',
    loreEn: 'Master mental arithmetic shortcuts, crack isometric logic matrixes, and defeat clockwork time-and-work equations in record speed.',
    loreTa: 'மனக்கணக்கு குறுக்குவழிகளில் தேர்ச்சி பெறுங்கள், தருக்க புதிர்களை நொடிகளில் விடுவியுங்கள், முழு 25/25 மதிப்பெண்களுக்கான சூத்திரங்களை வெல்லுங்கள்.',
    videoUrl: '/assets/realms/aptitude/banner.mp4',
    imageUrl: '/assets/realms/aptitude/banner.png',
    mapIslandUrl: '/assets/realms/aptitude/map_island.png',
    badgeUrl: '/assets/badges/badge_aptitude.png',
  },
  geography: {
    id: 'geography',
    nameEn: 'Highlands of Tamil Nadu Geography',
    nameTa: 'தமிழ்நாடு புவியியல் & இயற்கை சிகரங்கள்',
    titleEn: 'Unit 3: Geography of India & Tamil Nadu',
    titleTa: 'அலகு 3: இந்திய மற்றும் தமிழ்நாட்டுப் புவியியல்',
    badge: 'UNIT 3',
    icon: '🗺️',
    accentColor: '#A78BFA',
    glowColor: 'rgba(167, 139, 250, 0.45)',
    bgGradient: 'linear-gradient(135deg, #18122B 0%, #291F47 100%)',
    loreEn: 'Ascend the misty Western Ghats, navigate Cauvery river deltas, study monsoon winds, and catalog vital biospheres and mineral belts.',
    loreTa: 'மேற்குத் தொடர்ச்சி மலைச் சிகரங்கள், காவிரி பாசனப் படுகைகள், பருவக்காற்று சுழற்சிகள் மற்றும் தமிழ்நாட்டின் இயற்கை வளங்களைப் படம்பிடியுங்கள்.',
    videoUrl: '/assets/realms/geography/banner.mp4',
    imageUrl: '/assets/realms/geography/banner.png',
    mapIslandUrl: '/assets/realms/geography/map_island.png',
    badgeUrl: '/assets/badges/badge_geography.png',
  },
};

export class RealmAssetService {
  static getRealm(id: RealmId): RealmMeta {
    return REALM_CATALOG[id] || REALM_CATALOG.polity;
  }

  static getCatalog(): RealmMeta[] {
    return Object.values(REALM_CATALOG);
  }
}
