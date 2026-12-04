import { apiUrl } from './apiBase';
/**
 * Client-side Exam Watch & Notification Intelligence Service
 */
import {
  ExamSource,
  NotificationRecord,
  WhatChangedSummary,
  UserExamActionType,
} from '../types/examWatch';

const LOCAL_NOTIFS_KEY = 'aura_cached_notifications';
const LOCAL_SOURCES_KEY = 'aura_cached_sources';

export class ExamWatchClientService {
  /**
   * Fetch official verified sources with offline cache fallback
   */
  static async getVerifiedSources(): Promise<ExamSource[]> {
    try {
      const res = await fetch(apiUrl('/api/exam-watch/sources'));
      if (res.ok) {
        const data = await res.json();
        const sources = data.sources || [];
        localStorage.setItem(LOCAL_SOURCES_KEY, JSON.stringify(sources));
        return sources;
      }
    } catch (err) {
      console.warn('[ExamWatchClient] Offline or network error fetching sources, using local cache:', err);
    }

    // Local cache fallback
    try {
      const cached = localStorage.getItem(LOCAL_SOURCES_KEY);
      if (cached) return JSON.parse(cached);
    } catch {}

    return [];
  }

  /**
   * Fetch notifications with offline cache fallback
   */
  static async getNotifications(token?: string): Promise<NotificationRecord[]> {
    try {
      const headers: Record<string, string> = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch(apiUrl('/api/notifications'), { headers });
      if (res.ok) {
        const data = await res.json();
        const notifs = data.notifications || [];
        localStorage.setItem(LOCAL_NOTIFS_KEY, JSON.stringify(notifs));
        return notifs;
      }
    } catch (err) {
      console.warn('[ExamWatchClient] Offline or network error fetching notifications, using local cache:', err);
    }

    // Local cache fallback
    try {
      const cached = localStorage.getItem(LOCAL_NOTIFS_KEY);
      if (cached) return JSON.parse(cached);
    } catch {}

    return [];
  }

  /**
   * Mark notification as read
   */
  static async markAsRead(notifId: string, token?: string): Promise<boolean> {
    // Update local cache optimistically
    try {
      const cached = localStorage.getItem(LOCAL_NOTIFS_KEY);
      if (cached) {
        const list: NotificationRecord[] = JSON.parse(cached);
        const target = list.find((n) => n.id === notifId);
        if (target && !target.readAt) {
          target.readAt = new Date().toISOString();
          localStorage.setItem(LOCAL_NOTIFS_KEY, JSON.stringify(list));
        }
      }
    } catch {}

    try {
      const headers: Record<string, string> = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch(`/api/notifications/${notifId}/read`, {
        method: 'POST',
        headers,
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  /**
   * Mark notification action taken (stops nagging)
   */
  static async markActionTaken(notifId: string, token?: string): Promise<NotificationRecord | null> {
    const now = new Date().toISOString();

    // Update local cache optimistically
    try {
      const cached = localStorage.getItem(LOCAL_NOTIFS_KEY);
      if (cached) {
        const list: NotificationRecord[] = JSON.parse(cached);
        const target = list.find((n) => n.id === notifId);
        if (target) {
          target.actionTakenAt = now;
          if (!target.readAt) target.readAt = now;
          localStorage.setItem(LOCAL_NOTIFS_KEY, JSON.stringify(list));
        }
      }
    } catch {}

    try {
      const headers: Record<string, string> = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch(`/api/notifications/${notifId}/action`, {
        method: 'POST',
        headers,
      });
      if (res.ok) {
        const data = await res.json();
        return data.notification || null;
      }
    } catch {}

    return null;
  }

  /**
   * Fetch contextual "What Changed?" summary for Home card
   */
  static async getWhatChangedSummary(token?: string): Promise<WhatChangedSummary> {
    try {
      const headers: Record<string, string> = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch(apiUrl('/api/exam-watch/what-changed'), { headers });
      if (res.ok) {
        return await res.json();
      }
    } catch {}

    return {
      hasChanges: false,
      count: 0,
      headlineEn: 'All caught up',
      headlineTa: 'எல்லாம் புதுப்பிக்கப்பட்டுள்ளது',
      changes: [],
    };
  }

  /**
   * Check if current time is within user quiet hours (default: 22:00 to 07:00)
   */
  static isQuietHour(startHour: number = 22, endHour: number = 7): boolean {
    const currentHour = new Date().getHours();
    if (startHour > endHour) {
      // Overnight (e.g. 22:00 to 07:00)
      return currentHour >= startHour || currentHour < endHour;
    }
    return currentHour >= startHour && currentHour < endHour;
  }

  /**
   * Provider-agnostic notification dispatcher
   * (Falls back smoothly if OS notifications are denied or unsupported)
   */
  static dispatchDeviceNotification(title: string, options?: NotificationOptions): boolean {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return false;
    }

    if (Notification.permission === 'granted') {
      try {
        new Notification(title, {
          icon: '/favicon.ico',
          badge: '/favicon.ico',
          ...options,
        });
        return true;
      } catch (err) {
        console.warn('[ExamWatchClient] Device notification failed:', err);
      }
    }
    return false;
  }
}
