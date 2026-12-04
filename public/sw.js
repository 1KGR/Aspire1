/**
 * ASPIRE1 — OFFLINE-FIRST SERVICE WORKER (STAGE 9)
 * 
 * Provides robust offline capability for serious exam aspirants:
 * - Pre-caches application shell, branding, and typography.
 * - Cache-first strategy for standard syllabus books (SMART_LIBRARY_BOOKS) and offline PYQs.
 * - Stale-while-revalidate for script bundles and stylesheets.
 * - Network-first with offline cache fallback for user study state & sync endpoints.
 * - Offline queue support for study activity and mistake logging.
 */

const STATIC_CACHE_NAME = 'aspire1-static-v2';
const DATA_CACHE_NAME = 'aspire1-data-v2';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.png',
  '/logo.png',
];

// Install: Pre-cache core shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('[SW] Pre-caching non-fatal asset error:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate: Purge old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== STATIC_CACHE_NAME && key !== DATA_CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: Strategic routing
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Skip non-GET requests (handled by client offline sync outbox)
  if (event.request.method !== 'GET') {
    return;
  }

  // Skip SSE stream connections
  if (url.pathname.includes('/stream')) {
    return;
  }

  // Strategy 1: Google Fonts & Static CDN assets (Stale-While-Revalidate)
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(
      caches.open(STATIC_CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(event.request);
        const fetchPromise = fetch(event.request).then((networkRes) => {
          if (networkRes.status === 200) {
            cache.put(event.request, networkRes.clone());
          }
          return networkRes;
        }).catch(() => cached);
        return cached || fetchPromise;
      })
    );
    return;
  }

  // Strategy 2: Syllabus Books, PYQs & Library Endpoints (Cache-First with Background Update)
  if (url.pathname.startsWith('/api/library/') || url.pathname.startsWith('/api/practice/pyqs') || url.pathname.startsWith('/api/exams')) {
    event.respondWith(
      caches.open(DATA_CACHE_NAME).then(async (cache) => {
        const cachedResponse = await cache.match(event.request);
        const fetchPromise = fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse.status === 200) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          })
          .catch(() => cachedResponse);

        return cachedResponse || fetchPromise;
      })
    );
    return;
  }

  // Strategy 3: Dynamic API Requests (Network-First with Offline Cache Fallback)
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(event.request)
        .then(async (networkResponse) => {
          if (networkResponse.status === 200) {
            const cache = await caches.open(DATA_CACHE_NAME);
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        })
        .catch(async () => {
          const cached = await caches.match(event.request);
          if (cached) {
            return cached;
          }
          // Return structured offline JSON response
          return new Response(
            JSON.stringify({
              offline: true,
              message: 'Offline mode active. Using local device state.',
              cachedAt: new Date().toISOString(),
            }),
            {
              headers: { 'Content-Type': 'application/json' },
              status: 200,
            }
          );
        })
    );
    return;
  }

  // Strategy 4: App Shell & Static Scripts/CSS (Stale-While-Revalidate)
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse.status === 200 && event.request.url.startsWith('http')) {
          caches.open(STATIC_CACHE_NAME).then((cache) => {
            cache.put(event.request, networkResponse.clone());
          });
        }
        return networkResponse;
      }).catch(() => {
        // Fallback to cached index.html for navigation requests
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
        return cachedResponse;
      });

      return cachedResponse || fetchPromise;
    })
  );
});

// ========================================================
// STAGE 10: ZERO-ANXIETY WEB PUSH NOTIFICATIONS
// ========================================================

// 1. Push Event: Background Study Anchor & Mistake Review Reminders
self.addEventListener('push', (event) => {
  let payload = {
    title: 'Aspire1 — Daily Preparation Anchor',
    body: 'Your 3 core syllabus goals for today are scheduled. Ready when you are.',
    icon: '/favicon.png',
    badge: '/favicon.png',
    data: { url: '/' },
  };

  if (event.data) {
    try {
      payload = { ...payload, ...event.data.json() };
    } catch {
      payload.body = event.data.text();
    }
  }

  const options = {
    body: payload.body,
    icon: payload.icon || '/favicon.png',
    badge: payload.badge || '/favicon.png',
    data: payload.data || { url: '/' },
    vibrate: [100, 50, 100],
    actions: [
      { action: 'open_app', title: 'Open Daily Plan' },
      { action: 'dismiss', title: 'Dismiss' },
    ],
  };

  event.waitUntil(self.registration.showNotification(payload.title, options));
});

// 2. Notification Click Handler
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.includes(targetUrl) && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
