import { apiUrl } from './apiBase';
/**
 * ASPIRE1 — WEB PUSH NOTIFICATION CLIENT (STAGE 10)
 *
 * Implements clean, Zero-Anxiety Web Push Notification subscription:
 * - Checks ServiceWorker and PushManager support.
 * - Requests browser notification permission gracefully (no pop-up spam).
 * - Subscribes to push messages and synchronizes token with backend CloudDB.
 * - Strict Zero-Anxiety Contract: Purely educational anchors, zero streak-shaming.
 */

export interface PushNotificationStatus {
  isSupported: boolean;
  permission: NotificationPermission;
  isSubscribed: boolean;
  endpoint?: string;
}

class PushNotificationClient {
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window;
  }

  /**
   * Check Web Push availability and current candidate subscription status
   */
  public async getStatus(): Promise<PushNotificationStatus> {
    if (!this.isBrowser()) {
      return {
        isSupported: false,
        permission: 'denied',
        isSubscribed: false,
      };
    }

    const permission = Notification.permission;
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      return {
        isSupported: true,
        permission,
        isSubscribed: !!sub,
        endpoint: sub?.endpoint,
      };
    } catch {
      return {
        isSupported: true,
        permission,
        isSubscribed: false,
      };
    }
  }

  /**
   * Request permission and subscribe to daily study anchors
   */
  public async subscribeToStudyAnchors(userId?: string): Promise<{ success: boolean; error?: string }> {
    if (!this.isBrowser()) {
      return { success: false, error: 'Push notifications are not supported on this browser' };
    }

    try {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        return { success: false, error: 'Notification permission was not granted' };
      }

      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();

      if (!sub) {
        // Fetch VAPID public key from backend
        let publicKey = 'BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZ_WJJTUbTHYWP_VRJNQGP3h0C9InaoCqUkK280';
        try {
          const res = await fetch(apiUrl('/api/notifications/vapid-public-key'));
          if (res.ok) {
            const data = await res.json();
            if (data.publicKey) publicKey = data.publicKey;
          }
        } catch {}

        const convertedVapidKey = this.urlBase64ToUint8Array(publicKey);
        sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: convertedVapidKey as unknown as BufferSource,
        });
      }

      // Sync subscription with backend
      await fetch(apiUrl('/api/notifications/subscribe'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userId || 'active_aspirant',
          subscription: sub.toJSON(),
        }),
      });

      return { success: true };
    } catch (err: any) {
      console.warn('[PushClient] Subscription error:', err);
      return { success: false, error: err?.message || 'Could not subscribe to push notifications' };
    }
  }

  /**
   * Trigger local test anchor notification
   */
  public async triggerTestAnchor(title: string, body: string): Promise<boolean> {
    if (!this.isBrowser() || Notification.permission !== 'granted') return false;

    try {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(title, {
        body,
        icon: '/favicon.png',
        badge: '/favicon.png',
        data: { url: '/' },
      });
      return true;
    } catch (err) {
      console.warn('[PushClient] Local notification trigger error:', err);
      return false;
    }
  }

  private urlBase64ToUint8Array(base64String: string): Uint8Array {
    const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }
}

export const pushNotificationClient = new PushNotificationClient();
