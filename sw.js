// CBA MasterGuide Service Worker v15.6.5
// Official answer-key and transcription corrections; added material remains non-scoring reference only.
// Existing learning progress schema and stored records are not cleared or reset by this release.
const CACHE_NAME = 'cba-masterguide-v15-6-5-seven-years-audit-2026-12-12';
const ASSETS = ['./', './index.html', './manifest.json'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('cba-masterguide-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => { const req = event.request; if (req.method !== 'GET') return; event.respondWith(caches.match(req).then(cached => cached || fetch(req).then(response => { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(req, copy)); return response; }).catch(() => caches.match('./index.html')))); });
