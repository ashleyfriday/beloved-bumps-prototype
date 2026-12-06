/* Offline support: precache the app shell, then serve from cache and refresh in the background. */
const CACHE = 'bb-v13';
const ASSETS = [
  './', 'index.html', 'manifest.webmanifest',
  'js/core.js', 'js/journey.js', 'js/booking.js', 'js/listing.js', 'js/afterbirth.js',
  'vendor/tailwind.js', 'vendor/fa/all.min.css', 'vendor/fonts/fonts.css',
  'vendor/fonts/work-sans-400.woff2', 'vendor/fonts/work-sans-500.woff2', 'vendor/fonts/work-sans-600.woff2',
  'vendor/webfonts/fa-solid-900.woff2', 'vendor/webfonts/fa-brands-400.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => cached);
    return cached || fresh;
  }));
});
