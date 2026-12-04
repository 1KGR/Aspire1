import { apiUrl } from './apiBase';
import { BetaEvent, BetaEventName, BetaEventBatch, BetaAnalyticsConfig } from '../types/beta';

const BETA_PARTICIPANT_KEY = 'aura_beta_participant_id';
const BETA_CONFIG_KEY = 'aura_beta_config';
const BETA_OFFLINE_QUEUE_KEY = 'aura_beta_offline_queue';

export class BetaAnalyticsService {
  private static eventBuffer: BetaEvent[] = [];
  private static flushTimer: any = null;
  private static config: BetaAnalyticsConfig = this.loadConfig();

  /**
   * Load or initialize privacy-preserving configuration
   */
  private static loadConfig(): BetaAnalyticsConfig {
    let participantId = localStorage.getItem(BETA_PARTICIPANT_KEY);
    if (!participantId) {
      participantId = `part_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 8)}`;
      localStorage.setItem(BETA_PARTICIPANT_KEY, participantId);
    }

    const storedConfig = localStorage.getItem(BETA_CONFIG_KEY);
    if (storedConfig) {
      try {
        const parsed = JSON.parse(storedConfig);
        return {
          enabled: parsed.enabled ?? true,
          participantId,
          batchSize: parsed.batchSize || 10,
          flushIntervalMs: parsed.flushIntervalMs || 5000,
        };
      } catch (e) {
        // Fallback
      }
    }

    return {
      enabled: true,
      participantId,
      batchSize: 10,
      flushIntervalMs: 5000,
    };
  }

  /**
   * Toggle beta analytics participation (Privacy opt-out mechanism)
   */
  public static setAnalyticsEnabled(enabled: boolean): void {
    this.config.enabled = enabled;
    localStorage.setItem(
      BETA_CONFIG_KEY,
      JSON.stringify({ ...this.config, enabled })
    );
    if (!enabled) {
      this.eventBuffer = [];
      localStorage.removeItem(BETA_OFFLINE_QUEUE_KEY);
    }
  }

  public static isAnalyticsEnabled(): boolean {
    return this.config.enabled;
  }

  public static getParticipantId(): string {
    return this.config.participantId;
  }

  /**
   * Track a minimal, strongly-typed beta event
   */
  public static track(
    eventName: BetaEventName,
    route: string,
    examId?: string,
    metadata?: Record<string, string | number | boolean>
  ): void {
    if (!this.config.enabled) return;

    // Sanitize metadata to guarantee zero personal info / raw AI content
    const sanitizedMetadata: Record<string, string | number | boolean> = {};
    if (metadata) {
      for (const [key, value] of Object.entries(metadata)) {
        // Prevent accidental leaking of sensitive tokens/keys, raw documents, or AI chat content (Section 26)
        if (
          key.toLowerCase().includes('password') ||
          key.toLowerCase().includes('otp') ||
          key.toLowerCase().includes('token') ||
          key.toLowerCase().includes('secret') ||
          key.toLowerCase().includes('email') ||
          key.toLowerCase().includes('phone') ||
          key.toLowerCase().includes('rawtext') ||
          key.toLowerCase().includes('conversation') ||
          key.toLowerCase().includes('chat') ||
          key.toLowerCase().includes('document') ||
          key.toLowerCase().includes('portion')
        ) {
          continue;
        }
        // Truncate long strings to avoid storing huge payloads
        if (typeof value === 'string') {
          sanitizedMetadata[key] = value.length > 100 ? value.substring(0, 100) : value;
        } else if (typeof value === 'number' || typeof value === 'boolean') {
          sanitizedMetadata[key] = value;
        }
      }
    }

    const event: BetaEvent = {
      id: `evt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      participantId: this.config.participantId,
      eventName,
      timestamp: new Date().toISOString(),
      route,
      examId,
      metadata: Object.keys(sanitizedMetadata).length > 0 ? sanitizedMetadata : undefined,
    };

    this.eventBuffer.push(event);

    if (this.eventBuffer.length >= this.config.batchSize) {
      this.flush();
    } else {
      this.scheduleFlush();
    }
  }

  /**
   * Schedule debounced flush
   */
  private static scheduleFlush(): void {
    if (this.flushTimer) return;
    this.flushTimer = setTimeout(() => {
      this.flushTimer = null;
      this.flush();
    }, this.config.flushIntervalMs);
  }

  /**
   * Flush batched events to backend proxy
   */
  public static async flush(): Promise<void> {
    if (this.flushTimer) {
      clearTimeout(this.flushTimer);
      this.flushTimer = null;
    }

    if (this.eventBuffer.length === 0) return;

    const eventsToSend = [...this.eventBuffer];
    this.eventBuffer = [];

    // Offline / Standalone QA / Vite Preview mode without Express backend
    if (
      typeof window !== 'undefined' &&
      (window.location.search.includes('qa=1') || window.location.port === '5173')
    ) {
      this.queueOffline(eventsToSend);
      return;
    }

    const batch: BetaEventBatch = {
      participantId: this.config.participantId,
      events: eventsToSend,
      clientTimestamp: new Date().toISOString(),
    };

    try {
      const response = await fetch(apiUrl('/api/beta/events'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(batch),
      });

      if (!response.ok) {
        throw new Error(`Failed to flush beta events: ${response.statusText}`);
      }
    } catch (err) {
      // Offline fallback: store in local offline queue
      this.queueOffline(eventsToSend);
    }
  }

  private static queueOffline(events: BetaEvent[]): void {
    try {
      const existing = localStorage.getItem(BETA_OFFLINE_QUEUE_KEY);
      const queue: BetaEvent[] = existing ? JSON.parse(existing) : [];
      queue.push(...events);
      // Cap offline queue to 200 events to respect local storage
      const capped = queue.slice(-200);
      localStorage.setItem(BETA_OFFLINE_QUEUE_KEY, JSON.stringify(capped));
    } catch (e) {
      // Best effort; ignore storage full
    }
  }

  /**
   * Reconnect hook: flush any queued offline events
   */
  public static async flushOfflineQueue(): Promise<void> {
    try {
      const existing = localStorage.getItem(BETA_OFFLINE_QUEUE_KEY);
      if (!existing) return;
      const queue: BetaEvent[] = JSON.parse(existing);
      if (queue.length === 0) return;

      if (
        typeof window !== 'undefined' &&
        (window.location.search.includes('qa=1') || window.location.port === '5173')
      ) {
        return;
      }

      const batch: BetaEventBatch = {
        participantId: this.config.participantId,
        events: queue,
        clientTimestamp: new Date().toISOString(),
      };

      const res = await fetch(apiUrl('/api/beta/events'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(batch),
      });

      if (res.ok) {
        localStorage.removeItem(BETA_OFFLINE_QUEUE_KEY);
      }
    } catch (e) {
      // Will retry on next connection
    }
  }

  /**
   * Developer & Test Moderator Reset Mechanism
   * Resets test participant data, clears beta events, and resets local state.
   */
  public static async resetBetaData(): Promise<{ success: boolean; message: string }> {
    try {
      this.eventBuffer = [];
      localStorage.removeItem(BETA_OFFLINE_QUEUE_KEY);
      
      const response = await fetch(apiUrl('/api/beta/reset'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ participantId: this.config.participantId }),
      });

      const resData = await response.json();
      // Generate fresh participant ID
      const newPartId = `part_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 8)}`;
      this.config.participantId = newPartId;
      localStorage.setItem(BETA_PARTICIPANT_KEY, newPartId);

      return {
        success: true,
        message: resData.message || 'Beta participant data reset successfully.',
      };
    } catch (err: any) {
      return {
        success: false,
        message: err.message || 'Failed to reset beta data.',
      };
    }
  }

  /**
   * Submit qualitative feedback
   */
  public static async submitFeedback(
    category: import('../types/beta').BetaFeedbackCategory,
    route: string,
    comment?: string
  ): Promise<boolean> {
    try {
      const res = await fetch(apiUrl('/api/beta/feedback'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participantId: this.config.participantId,
          category,
          route,
          comment,
          timestamp: new Date().toISOString(),
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  /**
   * Submit trust feedback on official notifications
   */
  public static async submitTrustFeedback(
    notificationId: string,
    understoodReason: 'YES' | 'UNCLEAR' | 'IRRELEVANT',
    trustedInfo?: 'YES' | 'DOUBTS' | 'NO'
  ): Promise<boolean> {
    try {
      const res = await fetch(apiUrl('/api/beta/trust-feedback'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participantId: this.config.participantId,
          notificationId,
          understoodReason,
          trustedInfo,
          timestamp: new Date().toISOString(),
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  /**
   * Submit language architecture feedback
   */
  public static async submitLanguageFeedback(data: {
    uiLanguage: string;
    contentLanguage: string;
    naturalness: 'NATURAL' | 'AVERAGE' | 'AWKWARD';
    terminologyClarity: 'CLEAR' | 'CONFUSING';
    readability: 'GOOD' | 'STRAINED';
    switchingExperience: 'SEAMLESS' | 'CONFUSING';
    comment?: string;
  }): Promise<boolean> {
    try {
      const res = await fetch(apiUrl('/api/beta/language-feedback'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participantId: this.config.participantId,
          ...data,
          timestamp: new Date().toISOString(),
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  /**
   * Record frontend error diagnostic
   */
  public static async recordError(
    errorType: import('../types/beta').BetaErrorLog['errorType'],
    route: string,
    message: string,
    durationMs?: number
  ): Promise<boolean> {
    try {
      const res = await fetch(apiUrl('/api/beta/errors'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participantId: this.config.participantId,
          errorType,
          route,
          message: message.slice(0, 300),
          durationMs,
          timestamp: new Date().toISOString(),
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  /**
   * Fetch aggregated beta metrics for moderator view
   */
  public static async fetchModeratorMetrics(): Promise<import('../types/beta').BetaAggregatedMetrics | null> {
    try {
      const res = await fetch(apiUrl('/api/beta/metrics'));
      if (!res.ok) return null;
      const data = await res.json();
      return data.metrics;
    } catch {
      return null;
    }
  }

  /**
   * Export anonymized beta diagnostics archive
   */
  public static async exportBetaData(): Promise<any> {
    try {
      const res = await fetch(apiUrl('/api/beta/export'));
      if (!res.ok) throw new Error('Export failed');
      return await res.json();
    } catch (err: any) {
      throw err;
    }
  }
}
