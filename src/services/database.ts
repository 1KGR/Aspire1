/**
 * Aspire1 Persistent Relational Database (IndexedDB with In-Memory fallback)
 * Provides reliable, zero-leak browser persistence for serious aspirants.
 */

// Intentionally retained as 'AuraPrepDB' to ensure 100% data safety and prevent data loss for existing users
const DB_NAME = 'AuraPrepDB';
const DB_VERSION = 1;

export const STORES = {
  USER_PROFILES: 'user_profiles',
  EXAM_TARGETS: 'exam_targets',
  USER_PREFERENCES: 'user_preferences',
  DAILY_PLANS: 'daily_plans',
  DAILY_PLAN_TASKS: 'daily_plan_tasks',
  LEARNING_PROGRESS: 'learning_progress',
  MISTAKES: 'mistakes',
  QUICK_CARDS: 'quick_cards',
  QUESTION_ATTEMPTS: 'question_attempts',
  MOCK_ATTEMPTS: 'mock_attempts',
  ACADEMY_DOCUMENTS: 'academy_documents',
  AI_CACHE: 'ai_cache',
  EXAM_SOURCES: 'exam_sources',
  SYNC_QUEUE: 'sync_queue',
} as const;

export type StoreName = typeof STORES[keyof typeof STORES];

class AuraDatabase {
  private dbPromise: Promise<IDBDatabase | null> | null = null;
  private memoryFallback: Map<string, Map<string, any>> = new Map();

  constructor() {
    // Initialize memory fallback stores
    Object.values(STORES).forEach(store => {
      this.memoryFallback.set(store, new Map());
    });
  }

  private getDB(): Promise<IDBDatabase | null> {
    if (typeof window === 'undefined' || !window.indexedDB) {
      return Promise.resolve(null);
    }

    if (!this.dbPromise) {
      this.dbPromise = new Promise((resolve) => {
        try {
          const request = window.indexedDB.open(DB_NAME, DB_VERSION);

          request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
            const db = (event.target as IDBOpenDBRequest).result;

            if (!db.objectStoreNames.contains(STORES.USER_PROFILES)) {
              db.createObjectStore(STORES.USER_PROFILES, { keyPath: 'id' });
            }
            if (!db.objectStoreNames.contains(STORES.EXAM_TARGETS)) {
              const s = db.createObjectStore(STORES.EXAM_TARGETS, { keyPath: 'id' });
              s.createIndex('userId', 'userId', { unique: false });
            }
            if (!db.objectStoreNames.contains(STORES.USER_PREFERENCES)) {
              db.createObjectStore(STORES.USER_PREFERENCES, { keyPath: 'userId' });
            }
            if (!db.objectStoreNames.contains(STORES.DAILY_PLANS)) {
              const s = db.createObjectStore(STORES.DAILY_PLANS, { keyPath: 'id' });
              s.createIndex('userId', 'userId', { unique: false });
              s.createIndex('userId_date', ['userId', 'date'], { unique: false });
            }
            if (!db.objectStoreNames.contains(STORES.DAILY_PLAN_TASKS)) {
              const s = db.createObjectStore(STORES.DAILY_PLAN_TASKS, { keyPath: 'id' });
              s.createIndex('userId', 'userId', { unique: false });
            }
            if (!db.objectStoreNames.contains(STORES.LEARNING_PROGRESS)) {
              const s = db.createObjectStore(STORES.LEARNING_PROGRESS, { keyPath: 'id' });
              s.createIndex('userId', 'userId', { unique: false });
            }
            if (!db.objectStoreNames.contains(STORES.MISTAKES)) {
              const s = db.createObjectStore(STORES.MISTAKES, { keyPath: 'id' });
              s.createIndex('userId', 'userId', { unique: false });
            }
            if (!db.objectStoreNames.contains(STORES.QUICK_CARDS)) {
              const s = db.createObjectStore(STORES.QUICK_CARDS, { keyPath: 'id' });
              s.createIndex('userId', 'userId', { unique: false });
            }
            if (!db.objectStoreNames.contains(STORES.QUESTION_ATTEMPTS)) {
              const s = db.createObjectStore(STORES.QUESTION_ATTEMPTS, { keyPath: 'id' });
              s.createIndex('userId', 'userId', { unique: false });
            }
            if (!db.objectStoreNames.contains(STORES.MOCK_ATTEMPTS)) {
              const s = db.createObjectStore(STORES.MOCK_ATTEMPTS, { keyPath: 'id' });
              s.createIndex('userId', 'userId', { unique: false });
            }
            if (!db.objectStoreNames.contains(STORES.ACADEMY_DOCUMENTS)) {
              const s = db.createObjectStore(STORES.ACADEMY_DOCUMENTS, { keyPath: 'fileId' });
              s.createIndex('userId', 'userId', { unique: false });
            }
            if (!db.objectStoreNames.contains(STORES.AI_CACHE)) {
              db.createObjectStore(STORES.AI_CACHE, { keyPath: 'cacheKey' });
            }
            if (!db.objectStoreNames.contains(STORES.EXAM_SOURCES)) {
              const s = db.createObjectStore(STORES.EXAM_SOURCES, { keyPath: 'id' });
              s.createIndex('examId', 'examId', { unique: false });
            }
            if (!db.objectStoreNames.contains(STORES.SYNC_QUEUE)) {
              const s = db.createObjectStore(STORES.SYNC_QUEUE, { keyPath: 'id' });
              s.createIndex('userId', 'userId', { unique: false });
            }
          };

          request.onsuccess = () => resolve(request.result);
          request.onerror = () => {
            console.warn('[AuraDB] IndexedDB error, activating in-memory store');
            resolve(null);
          };
        } catch (e) {
          console.warn('[AuraDB] IndexedDB initialization failed:', e);
          resolve(null);
        }
      });
    }

    return this.dbPromise;
  }

  async set<T>(storeName: StoreName, value: T): Promise<void> {
    const db = await this.getDB();
    if (!db) {
      const id = (value as any).id || (value as any).userId || (value as any).fileId || (value as any).cacheKey;
      if (id) {
        this.memoryFallback.get(storeName)?.set(id, value);
      }
      return;
    }

    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.put(value);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async get<T>(storeName: StoreName, key: IDBValidKey): Promise<T | null> {
    const db = await this.getDB();
    if (!db) {
      return (this.memoryFallback.get(storeName)?.get(String(key)) as T) || null;
    }

    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async getAll<T>(storeName: StoreName): Promise<T[]> {
    const db = await this.getDB();
    if (!db) {
      return Array.from(this.memoryFallback.get(storeName)?.values() || []);
    }

    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async queryByIndex<T>(storeName: StoreName, indexName: string, value: IDBValidKey): Promise<T[]> {
    const db = await this.getDB();
    if (!db) {
      const list = Array.from(this.memoryFallback.get(storeName)?.values() || []);
      return list.filter((item: any) => item[indexName] === value);
    }

    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const index = store.index(indexName);
      const req = index.getAll(value);
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async delete(storeName: StoreName, key: IDBValidKey): Promise<void> {
    const db = await this.getDB();
    if (!db) {
      this.memoryFallback.get(storeName)?.delete(String(key));
      return;
    }

    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async clearStore(storeName: StoreName): Promise<void> {
    const db = await this.getDB();
    if (!db) {
      this.memoryFallback.get(storeName)?.clear();
      return;
    }

    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.clear();
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  /**
   * Cascading user deletion for GDPR / Privacy compliance
   */
  async purgeAllUserData(userId: string): Promise<void> {
    const storesToPurge: StoreName[] = [
      STORES.USER_PROFILES,
      STORES.EXAM_TARGETS,
      STORES.USER_PREFERENCES,
      STORES.DAILY_PLANS,
      STORES.DAILY_PLAN_TASKS,
      STORES.LEARNING_PROGRESS,
      STORES.MISTAKES,
      STORES.QUICK_CARDS,
      STORES.QUESTION_ATTEMPTS,
      STORES.MOCK_ATTEMPTS,
      STORES.ACADEMY_DOCUMENTS,
    ];

    for (const store of storesToPurge) {
      try {
        const items = await this.getAll<any>(store);
        for (const item of items) {
          if (item.userId === userId || item.id === userId) {
            const key = item.id || item.userId || item.fileId;
            if (key) await this.delete(store, key);
          }
        }
      } catch (e) {
        console.error(`[AuraDB] Failed to purge user data in store ${store}:`, e);
      }
    }
  }
}

export const auraDB = new AuraDatabase();
// Brand alias for Aspire1
export const aspireDB = auraDB;
