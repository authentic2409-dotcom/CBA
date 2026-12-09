// CBA MasterGuide Service Worker v15.6.2
// Strategy Guide enhancement only. Learning history, localStorage, IndexedDB, pastMaster,
// and Supabase records are not cleared or reset by this release.
const CACHE_NAME = 'cba-masterguide-v15-6-2-seven-years-progress-2026-12-09';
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
      if (response && response.status === 200) cache.put(event.request, response.clone());
      return response;
    }).catch(() => cached);
    return cached || network;
  })));
});
