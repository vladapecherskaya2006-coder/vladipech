const V = 'koi-oracle-v14';
const FILES = [
  './',
  'css/style.css',
  'css/v13.css',
  'css/reg.css',
  'icons/apple-touch-icon.png',
  'icons/favicon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/og.jpg',
  'index.html',
  'js/app.js',
  'js/app2.js',
  'js/astro.js',
  'js/bazi.js',
  'js/cards.js',
  'js/cities.js',
  'js/content2_en.js',
  'js/content2_ru.js',
  'js/content_en.js',
  'js/content_ru.js',
  'js/i18n2.js',
  'js/i18n_de.js',
  'js/i18n_en.js',
  'js/i18n_ru.js',
  'js/i18n_uk.js',
  'js/matrix_en.js',
  'js/matrix_ru.js',
  'js/med2_en.js',
  'js/med2_ru.js',
  'js/med_en.js',
  'js/med_ru.js',
  'js/medaudio.js',
  'js/medscene.js',
  'js/natal_en.js',
  'js/natal_ru.js',
  'js/reg.js',
  'js/read_en.js',
  'js/read_ru.js',
  'js/report_en.js',
  'js/report_ru.js',
  'js/scene.js',
  'js/sound.js',
  'js/ts_en.js',
  'js/ts_ru.js',
  'js/ui13.js',
  'js/v13.js',
  'js/welcome.js',
  'manifest.webmanifest'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if ((res.ok || res.type === 'opaque') && (new URL(e.request.url).origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname))) { const cp = res.clone(); caches.open(V).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
