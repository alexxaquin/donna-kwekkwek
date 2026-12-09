const CACHE_NAME = 'donsquickkwek-v1';
const ASSETS = ['/donna-kwekkwek/', '/donna-kwekkwek/index.html', '/donna-kwekkwek/manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('firebasedatabase.app')) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
