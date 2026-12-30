// Bei jeder neuen Version die Nummer erhöhen
const CACHE = 'shadow-grid-v2';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg', './icon-180.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(a => new Request(a, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('shadow-grid-') && k !== CACHE).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

// Mit Internet immer die neueste Version laden, ohne Internet die gespeicherte
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
