// CBA MasterGuide — Service Worker
// v14.6: cache version bump for cloud-sync reliability fixes.
// Cache-first with network refresh and offline fallback.
const CACHE_NAME = 'cba-masterguide-v14-6-cloud-sync-2026-12-06';
const PRECACHE_URLS = ['./','./index.html','./manifest.json'];
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS).catch(() => {})));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.open(CACHE_NAME).then(cache => cache.match(event.request).then(cached => {
    const network = fetch(event.request).then(response => {
      if (response && response.status === 200) cache.put(event.request,response.clone());
      return response;
    }).catch(() => cached);
    return cached || network;
  })));
});
