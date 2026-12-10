// In the Shade: offline cache. Bump VERSION whenever you upload new files.
const VERSION = 'in-the-shade-v1.3.1';
const FILES = ["./", "index.html", "three.min.js", "manifest.webmanifest", "icons/icon-1024.png", "icons/icon-32.png", "icons/icon-maskable-512.png", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "fonts/manrope-800.woff2", "fonts/fraunces-900.woff2", "fonts/dm-serif-display-400.woff2", "fonts/fraunces-700-italic.woff2", "fonts/manrope-600.woff2", "fonts/manrope-400.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })));
});
