/* UE Campus Hub service worker: caches the app so it opens offline once installed.
   Only runs when the app is hosted over https (for example on GitHub Pages). */
const CACHE = 'uecampushub-v5';
const FILES = ['./', 'index.html', 'css/app.css', 'icon.svg', 'manifest.webmanifest',
  'js/data.js', 'js/store.js', 'js/ui.js', 'js/app.js',
  'js/modules/today.js', 'js/modules/notifications.js', 'js/modules/whoToAsk.js', 'js/modules/requests.js',
  'js/modules/documents.js', 'js/modules/studentId.js', 'js/modules/maps.js', 'js/modules/exams.js', 'js/modules/fees.js', 'js/modules/settings.js', 'js/modules/login.js'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
