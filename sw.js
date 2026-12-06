// Fabriqué par outils/installable.js — ne pas modifier à la main.
// La version change dès qu'un fichier du jeu change : l'iPad prend alors la nouvelle version
// à la prochaine ouverture avec internet, et garde l'ancienne tant qu'il n'en a pas.
const CACHE = 'fleches-77b527e5ad7f';
const FICHIERS = ["./","index.html","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k.startsWith('fleches-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// D'abord la copie gardée sur l'appareil : le jeu s'ouvre aussitôt, même sans réseau.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => caches.match('index.html')))
  );
});
