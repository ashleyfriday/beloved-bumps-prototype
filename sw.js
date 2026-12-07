/* Offline support: always try the network first so people get the newest version;
   fall back to the saved copy only when offline. */
const CACHE = 'bb-v25';
const ASSETS = [
  './', 'index.html', 'manifest.webmanifest',
  'js/core.js', 'js/journey.js', 'js/booking.js', 'js/listing.js', 'js/afterbirth.js', 'js/tour.js', 'js/coffee.js',
  'vendor/tailwind.js', 'vendor/fa/all.min.css', 'vendor/fonts/fonts.css',
  'vendor/fonts/work-sans-400.woff2', 'vendor/fonts/work-sans-500.woff2', 'vendor/fonts/work-sans-600.woff2',
  'vendor/webfonts/fa-solid-900.woff2', 'vendor/webfonts/fa-brands-400.woff2',
  'img/week-a.jpg', 'img/week-b.jpg', 'img/week-c.jpg', 'img/week-d.jpg', 'img/coffee.jpg', 'img/tour.jpg',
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
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || caches.match('index.html')))
  );
});
