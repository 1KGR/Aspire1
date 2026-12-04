import { apiUrl } from './apiBase';
import { auraDB, STORES } from './database';
import { SyncStatus, SyncQueueItem, SyncPullResult } from '../types';

type SyncStatusListener = (status: SyncStatus) => void;

export class SyncService {
  private static status: SyncStatus = 'LOCAL_ONLY';
  private static listeners: Set<SyncStatusListener> = new Set();
  private static isFlushing = false;
  private static lastSyncedAt: string | null = null;
  private static initialized = false;

  public static init(): void {
    if (this.initialized) return;
    this.initialized = true;

    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        console.log('[SyncService] Network restored, triggering sync flush');
        this.flush();
      });

      window.addEventListener('offline', () => {
        console.log('[SyncService] Network lost, switching to LOCAL_ONLY');
        this.setStatus('LOCAL_ONLY');
      });
    }
  }

  public static getStatus(): SyncStatus {
    return this.status;
  }

  public static subscribe(listener: SyncStatusListener): () => void {
    this.listeners.add(listener);
    listener(this.status);
    return () => this.listeners.delete(listener);
  }

  private static setStatus(newStatus: SyncStatus): void {
    this.status = newStatus;
    for (const listener of this.listeners) {
      listener(newStatus);
    }
  }

  /* =========================================================
     QUEUE MANAGEMENT
     ========================================================= */
  public static async enqueue(
    userId: string,
    entityType: SyncQueueItem['entityType'],
    operation: SyncQueueItem['operation'],
    payload: any
  ): Promise<void> {
    const item: SyncQueueItem = {
      id: `sync_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      userId,
      entityType,
      operation,
      payload,
      timestamp: new Date().toISOString(),
      retryCount: 0,
    };

    try {
      await auraDB.set(STORES.SYNC_QUEUE, item);
    } catch {
      // Memory fallback if DB error
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      this.setStatus('PENDING_SYNC');
    } else {
      this.setStatus('PENDING_SYNC');
      this.flush();
    }
  }

  /* =========================================================
     FLUSH / PUSH TO CLOUD
     ========================================================= */
  public static async flush(): Promise<boolean> {
    if (this.isFlushing) return false;
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      this.setStatus('PENDING_SYNC');
      return false;
    }

    const token = typeof localStorage !== 'undefined' ? localStorage.getItem('aura_auth_token') : null;
    if (!token) {
      this.setStatus('LOCAL_ONLY');
      return false;
    }

    this.isFlushing = true;
    this.setStatus('SYNCING');

    try {
      const queueItems = await auraDB.getAll<SyncQueueItem>(STORES.SYNC_QUEUE);
      if (queueItems.length === 0) {
        // Nothing to push, pull latest updates from cloud
        await this.pull();
        this.setStatus('SYNCED');
        this.isFlushing = false;
        return true;
      }

      // Send to server /api/sync/push
      const res = await fetch(apiUrl('/api/sync/push'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          lastSyncedAt: this.lastSyncedAt,
          items: queueItems,
        }),
      });

      if (!res.ok) {
        throw new Error(`Sync failed with HTTP ${res.status}`);
      }

      // Clear synced queue items from local IndexedDB
      for (const item of queueItems) {
        await auraDB.delete(STORES.SYNC_QUEUE, item.id);
      }

      this.lastSyncedAt = new Date().toISOString();
      await this.pull();
      this.setStatus('SYNCED');
      this.isFlushing = false;
      return true;
    } catch (err) {
      console.warn('[SyncService] Flush error:', err);
      this.setStatus('SYNC_FAILED');
      this.isFlushing = false;
      return false;
    }
  }

  /* =========================================================
     PULL & CONFLICT RESOLUTION
     ========================================================= */
  public static async pull(): Promise<SyncPullResult | null> {
    const token = typeof localStorage !== 'undefined' ? localStorage.getItem('aura_auth_token') : null;
    if (!token) return null;

    try {
      const res = await fetch(apiUrl('/api/sync/pull'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ lastSyncedAt: this.lastSyncedAt }),
      });

      if (!res.ok) return null;

      const { data }: { data: SyncPullResult } = await res.json();
      if (!data) return null;

      // 1. Conflict resolution: User preferences (latest timestamp wins)
      if (data.preferences) {
        const localPref = await auraDB.get<any>(STORES.USER_PREFERENCES, data.preferences.userId);
        if (!localPref || new Date(data.preferences.updatedAt || 0) >= new Date(localPref.updatedAt || 0)) {
          await auraDB.set(STORES.USER_PREFERENCES, data.preferences);
        }
      }

      // 2. Conflict resolution: Learning progress (monotonic progression hierarchy)
      if (data.progress && Array.isArray(data.progress)) {
        const hierarchy: Record<string, number> = {
          mastered: 4,
          completed: 3,
          in_progress: 2,
          not_started: 1,
        };
        for (const remote of data.progress) {
          const key = remote.topicId || remote.id;
          const local = await auraDB.get<any>(STORES.LEARNING_PROGRESS, key);
          if (!local) {
            await auraDB.set(STORES.LEARNING_PROGRESS, remote);
          } else {
            const localRank = hierarchy[local.status] || 0;
            const remoteRank = hierarchy[remote.status] || 0;
            if (remoteRank >= localRank) {
              await auraDB.set(STORES.LEARNING_PROGRESS, { ...local, ...remote });
            }
          }
        }
      }

      // 3. Conflict resolution: Mistakes, attempts, mock attempts, cards (additive union)
      if (data.mistakes && Array.isArray(data.mistakes)) {
        for (const m of data.mistakes) {
          await auraDB.set(STORES.MISTAKES, m);
        }
      }

      if (data.attempts && Array.isArray(data.attempts)) {
        for (const a of data.attempts) {
          await auraDB.set(STORES.QUESTION_ATTEMPTS, a);
        }
      }

      if (data.mockAttempts && Array.isArray(data.mockAttempts)) {
        for (const ma of data.mockAttempts) {
          await auraDB.set(STORES.MOCK_ATTEMPTS, ma);
        }
      }

      if (data.cards && Array.isArray(data.cards)) {
        for (const c of data.cards) {
          await auraDB.set(STORES.QUICK_CARDS, c);
        }
      }

      if (data.dailyPlans && Array.isArray(data.dailyPlans)) {
        for (const p of data.dailyPlans) {
          await auraDB.set(STORES.DAILY_PLANS, p);
        }
      }

      return data;
    } catch (err) {
      console.warn('[SyncService] Pull error:', err);
      return null;
    }
  }
}
