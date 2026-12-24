const V = 'koi-oracle-v28';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/fonts.css',
  'css/reg.css',
  'css/stop.css',
  'css/style.css',
  'css/v13.css',
  'css/v15.css',
  'css/v16.css',
  'js/affaudio.js',
  'js/ai-remote.js',
  'js/app.js',
  'js/app2.js',
  'js/astro.js',
  'js/bazi.js',
  'js/cards.js',
  'js/cities.js',
  'js/config.js',
  'js/content2_en.js',
  'js/content2_ru.js',
  'js/content_en.js',
  'js/content_ru.js',
  'js/fields.js',
  'js/i18n2.js',
  'js/i18n_de.js',
  'js/i18n_en.js',
  'js/i18n_ru.js',
  'js/i18n_uk.js',
  'js/lang_es.js',
  'js/lang_it.js',
  'js/lang_de.js',
  'js/lang_uk.js',
  'js/matrix_en.js',
  'js/matrix_ru.js',
  'js/med2_en.js',
  'js/med2_ru.js',
  'js/med_en.js',
  'js/med_ru.js',
  'js/medaudio.js',
  'js/medfx.js',
  'js/mingxin.js',
  'js/natal_en.js',
  'js/natal_ru.js',
  'js/premium.js',
  'js/read_en.js',
  'js/read_ru.js',
  'js/reg.js',
  'js/report_en.js',
  'js/report_ru.js',
  'js/scene.js',
  'js/sound.js',
  'js/stopall.js',
  'js/ts_en.js',
  'js/ts_ru.js',
  'js/ui13.js',
  'js/v13.js',
  'js/v15.js',
  'js/v16.js',
  'js/welcome.js',
  'fonts/cormorant-garamond-cyrillic-500-italic.woff2',
  'fonts/cormorant-garamond-cyrillic-500-normal.woff2',
  'fonts/cormorant-garamond-cyrillic-600-italic.woff2',
  'fonts/cormorant-garamond-cyrillic-600-normal.woff2',
  'fonts/cormorant-garamond-cyrillic-700-italic.woff2',
  'fonts/cormorant-garamond-cyrillic-700-normal.woff2',
  'fonts/cormorant-garamond-latin-500-italic.woff2',
  'fonts/cormorant-garamond-latin-500-normal.woff2',
  'fonts/cormorant-garamond-latin-600-italic.woff2',
  'fonts/cormorant-garamond-latin-600-normal.woff2',
  'fonts/cormorant-garamond-latin-700-italic.woff2',
  'fonts/cormorant-garamond-latin-700-normal.woff2',
  'fonts/noto-serif-sc-koi-600.woff2',
  'fonts/noto-serif-sc-koi-700.woff2',
  'icons/apple-touch-icon.png',
  'icons/favicon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/og.jpg',
  'img/creatures.webp',
  'img/kohaku.webp',
  'img/kohaku_sh.webp',
  'img/mail-hero.jpg',
  'img/mail-eclipse.jpg',
  'img/ogon.webp',
  'img/ogon_sh.webp',
  'img/sanke.webp',
  'img/sanke_sh.webp',
  'legal/imprint.html',
  'legal/legal.css',
  'legal/legal.js',
  'legal/privacy.html',
  'legal/terms.html',
  'css/glass.css',
  'css/shop.css', 'css/stamp.css',
  'js/shop.js',
  'fonts/jost-cyrillic-400-normal.woff2',
  'fonts/jost-cyrillic-500-normal.woff2',
  'fonts/jost-cyrillic-600-normal.woff2',
  'fonts/jost-latin-400-normal.woff2',
  'fonts/jost-latin-500-normal.woff2',
  'fonts/jost-latin-600-normal.woff2',
  'fonts/jost-latin-ext-400-normal.woff2',
  'fonts/jost-latin-ext-500-normal.woff2',
  'fonts/jost-latin-ext-600-normal.woff2',
  'fonts/cormorant-garamond-cyrillic-300-italic.woff2',
  'fonts/cormorant-garamond-cyrillic-300-normal.woff2',
  'fonts/cormorant-garamond-cyrillic-400-normal.woff2',
  'fonts/cormorant-garamond-latin-300-italic.woff2',
  'fonts/cormorant-garamond-latin-300-normal.woff2',
  'fonts/cormorant-garamond-latin-400-normal.woff2',
  'fonts/noto-serif-sc-shop-0.woff2',
  'fonts/noto-serif-sc-shop-1.woff2',
  'fonts/noto-serif-sc-shop-2.woff2',
  'fonts/noto-serif-sc-shop-3.woff2',
  'fonts/noto-serif-sc-shop-4.woff2',
  'fonts/noto-serif-sc-shop-5.woff2',
  'fonts/noto-serif-sc-shop-6.woff2',
  'fonts/noto-serif-sc-shop-7.woff2',
  'fonts/oswald-cyrillic-400-normal.woff2',
  'fonts/oswald-cyrillic-500-normal.woff2',
  'fonts/oswald-latin-400-normal.woff2',
  'fonts/oswald-latin-500-normal.woff2',
  'fonts/oswald-latin-ext-400-normal.woff2',
  'fonts/oswald-latin-ext-500-normal.woff2'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter(k => k !== V);
    await Promise.all(old.map(k => caches.delete(k)));
    await self.clients.claim();
    /* pages of versions up to v21 could not refresh themselves: reload them once, so nobody stays on an old version */
    if (old.some(k => +(/^koi-oracle-v(\d+)/.exec(k) || [])[1] < 22)) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => { }); /* not awaited: the page load itself waits for this worker */
  })());
});
/* pages, scripts and styles: network first (always the newest version), cache when offline or slow.
   pictures, fonts and sound: cache first. */
const keep = (req, res) => { if (res.ok && new URL(req.url).origin === location.origin && res.status === 200) { const cp = res.clone(); caches.open(V).then(c => c.put(req, cp)); } return res; };
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), hit = () => caches.match(r, { ignoreSearch: true });
  if (u.origin === location.origin && (r.mode === 'navigate' || /\.(js|css|html)$/.test(u.pathname))) {
    e.respondWith((async () => {
      const net = fetch(r.mode === 'navigate' ? r : new Request(r, { cache: 'no-cache' })).then(x => keep(r, x));
      net.catch(() => { });
      const c = await hit();
      if (!c) return net.catch(() => caches.match('./index.html'));
      return Promise.race([net.then(x => x.ok ? x : c), new Promise(ok => setTimeout(ok, 3500, c))]).catch(() => c);
    })());
    return;
  }
  e.respondWith(hit().then(c => c || fetch(r).then(x => keep(r, x)).catch(() => caches.match('./index.html'))));
});
