/**
 * ASPIRE1 — OFFLINE DATA PACK & RURAL STORAGE VAULT SERVICE (STAGE 18)
 * 
 * Provides robust offline storage management for rural aspirants:
 * - Packs standard syllabus, Thirukkural, Samacheer mapping, Archaeology, and PYQs into local IndexedDB/localStorage.
 * - Live storage quota estimation via navigator.storage.estimate().
 * - Peer-to-peer JSON backup export/import (enables offline sharing via USB/Bluetooth in rural study circles).
 * - Offline simulation mode to verify offline app readiness.
 * - Full bilingual metadata (Tamil & English).
 */

import { TNPSC_THIRUKKURAL_VAULT } from '../data/thirukkuralData';
import { TN_ARCHAEOLOGICAL_SITES } from '../data/archaeologyData';
import { TN_FLAGSHIP_SCHEMES } from '../data/tnSchemesData';
import { SAMACHEER_CHAPTER_VAULT } from '../data/samacheerData';
import { DAILY_CURRENT_AFFAIRS_ITEMS, DAILY_CURRENT_AFFAIRS_MCQS } from '../data/currentAffairsData';
import { TNPSC_BOARD_MEMBERS, TNPSC_INTERVIEW_SCENARIOS } from '../data/interviewBoardData';

export interface OfflinePackMeta {
  id: string;
  code: string;
  titleEn: string;
  titleTa: string;
  category: 'UNIT_8' | 'UNIT_9' | 'SYLLABUS' | 'CURRENT_AFFAIRS' | 'INTERVIEW';
  descriptionEn: string;
  descriptionTa: string;
  itemCount: number;
  itemUnitEn: string;
  itemUnitTa: string;
  estimatedSizeBytes: number;
  version: string;
  checksum: string;
}

export interface InstalledPackRecord {
  packId: string;
  installedAt: string;
  sizeBytes: number;
  version: string;
  checksum: string;
}

export interface StorageQuotaInfo {
  usedBytes: number;
  totalBytes: number;
  percentUsed: number;
  isAvailable: boolean;
}

const STORAGE_PREFIX = 'aspire1_offline_pack_';
const INSTALLED_MANIFEST_KEY = 'aspire1_installed_packs_manifest';
const OFFLINE_SIMULATION_KEY = 'aspire1_offline_simulation_active';

export const AVAILABLE_OFFLINE_PACKS: OfflinePackMeta[] = [
  {
    id: 'pack_unit8_thirukkural',
    code: 'U8-KURAL-1330',
    titleEn: 'Unit 8: Thirukkural Master Vault (1,330 Kurals)',
    titleTa: 'அலகு 8: திருக்குறள் முழுமைக் கருவூலம் (1,330 குறள்கள்)',
    category: 'UNIT_8',
    descriptionEn: 'Full 133 Adhigarams, 3 Paals, bilingual translations, Mu. Karunanidhi & Solomon Pappaiah commentaries, and audio meters.',
    descriptionTa: '133 அதிகாரங்கள், 3 பால்கள், மு. கருணாநிதி & சாலமன் பாப்பையா உரைகள் மற்றும் ஓதுதல் குறிப்புகள்.',
    itemCount: 1330,
    itemUnitEn: 'Couplets',
    itemUnitTa: 'குறள்கள்',
    estimatedSizeBytes: 420000,
    version: '2024.10',
    checksum: 'sha256-kural-1330-vault-v1',
  },
  {
    id: 'pack_unit8_archaeology',
    code: 'U8-ARCH-SITES',
    titleEn: 'Unit 8: Archaeological Heritage & Epigraphy',
    titleTa: 'அலகு 8: தமிழகத் தொல்லியல் அகழாய்வுகள் & கல்வெட்டியல்',
    category: 'UNIT_8',
    descriptionEn: 'Keeladi, Kodumanal, Mayiladumparai, Adichanallur, Porunai, Sivagalai reports, Sangam literature links, and radiocarbon dates.',
    descriptionTa: 'கீழடி, கொடுமணல், மயிலாடும்பாறை, ஆதிச்சநல்லூர், பொருநை அகழாய்வு அறிக்கைகள் மற்றும் காலக்கணிப்புகள்.',
    itemCount: 6,
    itemUnitEn: 'Major Excavation Sites',
    itemUnitTa: 'முக்கிய அகழாய்வுக் களங்கள்',
    estimatedSizeBytes: 185000,
    version: '2024.10',
    checksum: 'sha256-arch-heritage-v1',
  },
  {
    id: 'pack_unit9_schemes',
    code: 'U9-GOV-SCHEMES',
    titleEn: 'Unit 9: Tamil Nadu Governance & Welfare Schemes Directory',
    titleTa: 'அலகு 9: தமிழ்நாடு அரசு வளர்ச்சி நிர்வாகம் & மக்கள் நலத்திட்டங்கள்',
    category: 'UNIT_9',
    descriptionEn: 'Kalaignar Magalir Urimai, Pudhumai Penn, Illam Thedi Kalvi, Naan Mudhalvan, Makkalai Thedi Maruthuvam, beneficiary matrices.',
    descriptionTa: 'மகளிர் உரிமைத்தொகை, புதுமைப்பெண், இல்லம் தேடிக் கல்வி, நான் முதல்வன் உள்ளிட்ட அனைத்து மக்கள் நலத்திட்டங்கள்.',
    itemCount: 8,
    itemUnitEn: 'Flagship Schemes',
    itemUnitTa: 'முதன்மைத் திட்டங்கள்',
    estimatedSizeBytes: 210000,
    version: '2024.10',
    checksum: 'sha256-tn-schemes-dir-v1',
  },
  {
    id: 'pack_samacheer_mapping',
    code: 'SAMACHEER-6-12',
    titleEn: 'Samacheer Kalvi 6-12 Master Syllabus Mapping',
    titleTa: 'சமச்சீர் கல்வி 6-12 பாடநூல்-தேர்வு பாடத்திட்ட இணைப்பு',
    category: 'SYLLABUS',
    descriptionEn: 'Grade 6-12 textbook chapters, page citations, high-yield exam weightages, and Tamil Nadu Text Book Society concordance.',
    descriptionTa: '6 முதல் 12 ஆம் வகுப்பு பாடப்புத்தகங்களின் அதிகாரங்கள், பக்கக் குறிப்புகள் மற்றும் முதன்மை வினாப் பகுதிகள்.',
    itemCount: 48,
    itemUnitEn: 'Textbook Chapters',
    itemUnitTa: 'பாடப் பிரிவுகள்',
    estimatedSizeBytes: 250000,
    version: '2024.10',
    checksum: 'sha256-samacheer-mapping-v1',
  },
  {
    id: 'pack_daily_current_affairs',
    code: 'TNEGA-CA-CAPSULES',
    titleEn: 'TNeGA Daily Gazette Capsules & Speed Drills',
    titleTa: 'டிஎன்இஜிஏ தினசரி அரசு வர்த்தமானி & விரைவு வினாப் பயிற்சி',
    category: 'CURRENT_AFFAIRS',
    descriptionEn: 'Tamil Nadu administrative decisions, ISRO/Science launches, environmental policy capsules, and official 5-question speed drills.',
    descriptionTa: 'தமிழக அரசு நிருவாக முடிவுகள், அறிவியல் தொழில்நுட்ப நிகழ்வுகள் மற்றும் மாதிரி வினாப் பயிற்சி.',
    itemCount: 15,
    itemUnitEn: 'Gazette Capsules',
    itemUnitTa: 'செய்திச் சுருக்கங்கள்',
    estimatedSizeBytes: 160000,
    version: '2024.10',
    checksum: 'sha256-tnega-gazette-capsules-v1',
  },
  {
    id: 'pack_oral_interview_dilemmas',
    code: 'ORAL-INTERVIEW-VAULT',
    titleEn: 'TNPSC Oral Interview Board Dilemmas & Rubric',
    titleTa: 'டிஎன்பிஎஸ்சி நேர்முகத் தேர்வு வழக்காடல்கள் & மதிப்பெண் நெறிமுறை',
    category: 'INTERVIEW',
    descriptionEn: 'Real field administrative crises, caste tension management, natural disaster relief, 4-axis rubric, and panellist voice audio scripts.',
    descriptionTa: 'கள நிருவாக நெருக்கடிகள், பேரிடர் மேலாண்மை, சாதி மோதல் தடுப்பு மற்றும் வழிகாட்டு நெறிமுறைகள்.',
    itemCount: 4,
    itemUnitEn: 'Administrative Scenarios',
    itemUnitTa: 'கள நிருவாக நிகழ்வுகள்',
    estimatedSizeBytes: 140000,
    version: '2024.10',
    checksum: 'sha256-interview-dilemma-vault-v1',
  },
];

class OfflinePackService {
  /**
   * Retrieves live browser storage estimate
   */
  public async getStorageQuota(): Promise<StorageQuotaInfo> {
    if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.estimate) {
      try {
        const estimate = await navigator.storage.estimate();
        const used = estimate.usage || 0;
        const total = estimate.quota || 1024 * 1024 * 500; // default 500MB if quota undisclosed
        const percent = Math.min(100, Math.round((used / total) * 100));
        return {
          usedBytes: used,
          totalBytes: total,
          percentUsed: percent,
          isAvailable: true,
        };
      } catch (err) {
        console.warn('[OfflinePackService] Error estimating storage:', err);
      }
    }

    // Fallback: estimate from localStorage keys
    let localUsed = 0;
    if (typeof localStorage !== 'undefined') {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k) {
          localUsed += (localStorage.getItem(k) || '').length * 2; // UTF-16
        }
      }
    }
    const defaultTotal = 10 * 1024 * 1024; // 10MB approx localStorage limit
    return {
      usedBytes: localUsed,
      totalBytes: defaultTotal,
      percentUsed: Math.min(100, Math.round((localUsed / defaultTotal) * 100)),
      isAvailable: false,
    };
  }

  /**
   * Get all installed packs manifest
   */
  public getInstalledPacks(): Record<string, InstalledPackRecord> {
    if (typeof localStorage === 'undefined') return {};
    try {
      const raw = localStorage.getItem(INSTALLED_MANIFEST_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  /**
   * Check if a specific pack is installed
   */
  public isPackInstalled(packId: string): boolean {
    const manifest = this.getInstalledPacks();
    return Boolean(manifest[packId]);
  }

  /**
   * Install or update an offline pack by writing payload to storage
   */
  public async installPack(packId: string): Promise<boolean> {
    const meta = AVAILABLE_OFFLINE_PACKS.find(p => p.id === packId);
    if (!meta) return false;

    let payload: any = null;
    switch (packId) {
      case 'pack_unit8_thirukkural':
        payload = { kurals: TNPSC_THIRUKKURAL_VAULT };
        break;
      case 'pack_unit8_archaeology':
        payload = { sites: TN_ARCHAEOLOGICAL_SITES };
        break;
      case 'pack_unit9_schemes':
        payload = { schemes: TN_FLAGSHIP_SCHEMES };
        break;
      case 'pack_samacheer_mapping':
        payload = { mapping: SAMACHEER_CHAPTER_VAULT };
        break;
      case 'pack_daily_current_affairs':
        payload = { affairs: DAILY_CURRENT_AFFAIRS_ITEMS, drill: DAILY_CURRENT_AFFAIRS_MCQS };
        break;
      case 'pack_oral_interview_dilemmas':
        payload = { panellists: TNPSC_BOARD_MEMBERS, dilemmas: TNPSC_INTERVIEW_SCENARIOS };
        break;
      default:
        return false;
    }

    try {
      const json = JSON.stringify(payload);
      const storageKey = `${STORAGE_PREFIX}${packId}`;
      localStorage.setItem(storageKey, json);

      // Update manifest
      const manifest = this.getInstalledPacks();
      manifest[packId] = {
        packId,
        installedAt: new Date().toISOString(),
        sizeBytes: json.length * 2, // approx byte size
        version: meta.version,
        checksum: meta.checksum,
      };
      localStorage.setItem(INSTALLED_MANIFEST_KEY, JSON.stringify(manifest));

      return true;
    } catch (err) {
      console.error('[OfflinePackService] Failed to install pack:', err);
      return false;
    }
  }

  /**
   * Install all available packs in one batch
   */
  public async installAllPacks(onProgress?: (completed: number, total: number, currentPackTitle: string) => void): Promise<boolean> {
    const total = AVAILABLE_OFFLINE_PACKS.length;
    for (let i = 0; i < total; i++) {
      const pack = AVAILABLE_OFFLINE_PACKS[i];
      if (onProgress) {
        onProgress(i, total, pack.titleEn);
      }
      await this.installPack(pack.id);
    }
    if (onProgress) {
      onProgress(total, total, 'Complete');
    }
    return true;
  }

  /**
   * Uninstall an offline pack to free storage
   */
  public uninstallPack(packId: string): boolean {
    try {
      const storageKey = `${STORAGE_PREFIX}${packId}`;
      localStorage.removeItem(storageKey);

      const manifest = this.getInstalledPacks();
      delete manifest[packId];
      localStorage.setItem(INSTALLED_MANIFEST_KEY, JSON.stringify(manifest));
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Retrieves cached pack payload if present
   */
  public getPackData<T = any>(packId: string): T | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const storageKey = `${STORAGE_PREFIX}${packId}`;
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  /**
   * Export all installed offline packs as a downloadable JSON string
   * Perfect for rural peer-to-peer distribution (e.g. sharing on WhatsApp or pendrive)
   */
  public exportOfflineBackup(): string {
    const manifest = this.getInstalledPacks();
    const backup: Record<string, any> = {
      app: 'Aspire1',
      version: '2024.10',
      exportedAt: new Date().toISOString(),
      manifest,
      packs: {},
    };

    Object.keys(manifest).forEach(packId => {
      const storageKey = `${STORAGE_PREFIX}${packId}`;
      const data = localStorage.getItem(storageKey);
      if (data) {
        backup.packs[packId] = JSON.parse(data);
      }
    });

    return JSON.stringify(backup, null, 2);
  }

  /**
   * Import offline backup from JSON string
   */
  public importOfflineBackup(jsonString: string): boolean {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.app !== 'Aspire1' || !parsed.packs) {
        throw new Error('Invalid Aspire1 backup file.');
      }

      const currentManifest = this.getInstalledPacks();
      Object.keys(parsed.packs).forEach(packId => {
        const payloadStr = JSON.stringify(parsed.packs[packId]);
        localStorage.setItem(`${STORAGE_PREFIX}${packId}`, payloadStr);
        currentManifest[packId] = parsed.manifest?.[packId] || {
          packId,
          installedAt: new Date().toISOString(),
          sizeBytes: payloadStr.length * 2,
          version: '2024.10',
          checksum: 'imported-backup',
        };
      });

      localStorage.setItem(INSTALLED_MANIFEST_KEY, JSON.stringify(currentManifest));
      return true;
    } catch (err) {
      console.error('[OfflinePackService] Import failed:', err);
      return false;
    }
  }

  /**
   * Offline simulation mode toggle
   */
  public isOfflineSimulated(): boolean {
    if (typeof localStorage === 'undefined') return false;
    return localStorage.getItem(OFFLINE_SIMULATION_KEY) === 'true';
  }

  public toggleOfflineSimulation(simulate?: boolean): boolean {
    const nextVal = simulate !== undefined ? simulate : !this.isOfflineSimulated();
    localStorage.setItem(OFFLINE_SIMULATION_KEY, String(nextVal));
    return nextVal;
  }
}

export const offlinePackService = new OfflinePackService();
