/* AquaFlow service worker: cache-first for same-origin GETs so the PWA opens offline.
   FCM background messages: when Firebase is configured, replace/extend this with
   firebase-messaging-sw.js generated from your Firebase project (see README). */
const CACHE = 'aquaflow-v1';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(clients.claim()); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('/index.html')))
  );
});
self.addEventListener('push', (e) => {
  const data = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(data.title || 'AquaFlow', {
    body: data.body || 'You have a new update', icon: '/images/purifier-01.svg',
  }));
});
