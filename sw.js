const CACHE_NAME = 'quick-speech-v2';
const ASSETS = [
  './',
  './index.html',
  './auto.html',
  './bary.html',
  './barvy.html',
  './cas.html',
  './crypto.html',
  './dane_a_dyska.html',
  './data.html',
  './doprava.html',
  './drogy.html',
  './finance.html',
  './foto.html',
  './gaming.html',
  './gastro.html',
  './gym.html',
  './hotel.html',
  './i-tech.html',
  './kempovani.html',
  './komunita.html',
  './letiste.html',
  './nakupovani.html',
  './nouzove_situace.html',
  './policie.html',
  './rande.html',
  './zivel.html',
  './manifest.json',
  './icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
