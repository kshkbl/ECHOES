// Offline support: keep the app files and fonts on the phone after the first visit.
const CACHE = 'echoes-v2';
const FILES = ['./', 'index.html', 'quotes.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const font = url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !font) return;
  // App files: try the network so updates show up, fall back to the saved copy offline.
  // Fonts: use the saved copy first.
  const fromNet = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; });
  e.respondWith(font
    ? caches.match(e.request).then(hit => hit || fromNet)
    : fromNet.catch(() => caches.match(e.request).then(hit => hit || caches.match('index.html'))));
});
