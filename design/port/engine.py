import re,json
s=open('/home/claude/fig/koi.src.js').read()
names='cday.jpg b28.jpg hm.jpg hd.jpg pine.webp wheel.webp cardd.webp cardl.webp lantern.webp rune1.webp rune2.webp rune3.webp kohaku_b.webp sanke_b.webp ogon_b.webp shiro_b.webp beni_b.webp plat_b.webp coin.webp book.webp buddha.webp dome.webp ocard1.webp ocard2.webp ocard3.webp g22.jpg'.split()+[f'g{i:02d}.jpg' for i in range(1,13)]
def r(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:80]
    s=s.replace(a,b) if n==0 else s.replace(a,b,n)
r('/*URL*/{}',json.dumps({k.split('.')[0]:'img/d/'+k for k in names}))
r('/* Koi Oracle: живые сцены. Один движок на все экраны. */','/* Koi Oracle: living scenes. One engine for the whole app: the pond with swimming koi under the cards, the landscape,\n   the little animations on the stamps, the section pictures and the meditations. Built from design/koi.src.js. */')
# ---- pond: lives on one fixed canvas behind the page
i=s.index("    const W = cv.offsetWidth, H = cv.offsetHeight, top = +cv.dataset.top || 0, list = JSON.parse(cv.dataset.fish), R = rnd(7);")
j=s.index("\n",i)
s=s[:i]+"    const W = innerWidth, H = innerHeight, list = root.list, R = rnd(7); let top = root.top();"+s[j:]
r("card = [...root.querySelectorAll('[data-perch]')].map(box); dry = [...root.querySelectorAll('[data-dry]')].filter((e) => !e.closest('[data-perch]')).map(box);","top = root.top(); const on = (r) => r[3] > -60 && r[1] < H + 60 && r[2] - r[0] > 4; card = root.cards().map(box).filter(on); dry = root.dry().map(box).filter(on);")
a=s.index("      /* мягкая тень карточек на воде");b=s.index("    };\n    map();",a)
s=s[:a]+s[b:]
r("        if (lay && lay.width && vis[1] - vis[0] > 1) { const y = Math.floor(vis[0]), h = Math.ceil(vis[1] - vis[0]); c.drawImage(lay, 0, y, W, h, 0, y, W, h); }\n","")
r("if (top || cv.dataset.fade) {","{")
r("c.fillRect(0, top - 60, W, 86)","c.fillRect(0, -4, W, top + 30)")
r("y < H - 100; y += 30","y < H - 40; y += 30")
r("tap(x, y) { if (y < top + 6","get top() { return top; }, set top(v) { top = v; }, tap(x, y) { if (y < top + 6")
# ---- landscape in its own coordinates, so that it fits every screen width
r("const W = cv.offsetWidth, H = cv.offsetHeight, big = W > 700, k = big ? 1 / 1.5 : .5","const vw = cv.offsetWidth, big = vw > 640, W = big ? 1440 : 390, H = big ? 773 : 780, zk = big ? Math.max(vw / 1440, .66) : vw / 390, oxk = big ? (vw - 1440 * zk) * .62 : 0, k = big ? 1 / 1.5 : .5")
r("        if (!ok(img)) return; const iw = img.naturalWidth, ih = img.naturalHeight, f = iw / W, br = .5 + .5 * S(t * .5);","        if (!ok(img)) return; c.save(); c.translate(oxk, 0); c.scale(zk, zk); const iw = img.naturalWidth, f = iw / W, br = .5 + .5 * S(t * .5);")
# close scene draw: find end of its draw
i=s.index("for (const p of pet) { if (p.o > 0)");j=s.index("\n",i);print(repr(s[j-160:j+40]))
s=s[:j]+"\n        c.restore();"+s[j:]
# ---- breathing words in the language of the app
r("c.fillText(u < 4 ? 'Вдох' : 'Выдох', x, y)","c.fillText((window.KoiFX.words || ['', ''])[u < 4 ? 0 : 1], x, y)")
r('`500 ${tall ? 31 : 17}px "Cormorant Garamond", serif`','`600 ${tall ? 31 : 17}px "Cormorant Garamond", serif`')
# ---- wide pictures for the sections that only had a stamp
i=s.index("  function Stamp(cv)");
s=s[:i]+"""  /* the same scene as on the stamp, wide: the sides continue the picture as in a mirror */
  const CROP = { 1: 118, 3: 92, 4: 128, 6: 62, 7: 22, 10: 78, 11: 176, 12: 118 };
  const edge = (g, x, n) => { const o = document.createElement('canvas'); o.width = 1; o.height = n; const c = o.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(g, x, 0, 5, 600, 0, 0, 1, n); return o; };
  function Wide(cv) { let side = null; const i = +cv.dataset.i, sn = [1, 7, 11].includes(i) ? 200 : 16, g = pic('g' + String(i).padStart(2, '0')), W = cv.offsetWidth, H = cv.offsetHeight, k = Math.max(H / 400, W / 1430), y0 = CROP[i] || 90; return { draw(c, t) { if (!ok(g)) return; c.save(); c.translate(W / 2 - 240 * k, 0); c.scale(k, k); c.translate(0, -y0); { const z = W / k; if (!side) side = [edge(g, i === 1 || i === 10 ? 474 : 1, sn), edge(g, i === 4 ? 476 : 474, sn)]; if (i === 10) { c.save(); c.scale(-1, 1); c.drawImage(g, 0, 0, 480.6, 600); c.restore(); } else c.drawImage(side[0], 0, 0, 1, sn, 240 - z / 2, 0, z / 2 - 239, 600); c.drawImage(side[1], 0, 0, 1, sn, 479, 0, z / 2 - 239, 600); } c.drawImage(g, 0, 0, 480, 600); ST[i](c, t + i * 1.7, g); c.restore(); } }; }
"""+s[i:]
r("MAKE = { book: Book,","MAKE = { wide: Wide, book: Book,")
# ---- manager
i=s.index("  window.KoiFX = {")
s=s[:i]+r'''
  /* ---------- one loop for the whole app ---------- */
  const mq = matchMedia('(prefers-reduced-motion: reduce)'), it = [], noop = {};
  let raf = 0, last = 0, t = 0, slow = 0, odd = 0, pond = null, sky = null, box = null;
  const seen = (cv) => cv.isConnected && cv.offsetWidth > 0;
  function add(cv) {
    const W = cv.offsetWidth, H = cv.offsetHeight, d = Math.min(W * H > 5e5 ? 1.5 : 2, Math.max(1.5, devicePixelRatio || 1)); if (!W || !H || !MAKE[cv.dataset.fx]) return;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); const api = { tick: () => tick(0) }; it.push({ cv, W, H, d, c: cv.getContext('2d'), api, fx: MAKE[cv.dataset.fx](cv, cv.parentElement, api) }); cv.__fx = api;
  }
  function scan() {
    for (let i = it.length - 1; i >= 0; i--) { const o = it[i]; if (!o.cv.isConnected || (seen(o.cv) && (Math.abs(o.cv.offsetWidth - o.W) > 1 || Math.abs(o.cv.offsetHeight - o.H) > 1))) { if (o.fx.stop) o.fx.stop(); it.splice(i, 1); o.cv.__fx = null; } }
    for (const cv of document.querySelectorAll('canvas[data-fx]')) if (!cv.__fx && seen(cv)) add(cv);
    if (mq.matches) still();
  }
  const still = () => { tick(0); for (const n in pics) { const i = pics[n]; if (!ok(i) && !i.__w) { i.__w = 1; i.addEventListener('load', () => mq.matches && tick(0), { once: true }); } } };
  function tick(dt) {
    t += dt; const deep = document.body.classList.contains('medfull');
    if (box && !deep) {
      if (sky && sky.o > .01) { sky.c.setTransform(sky.d, 0, 0, sky.d, 0, 0); sky.fx.draw(sky.c, t, dt); }
      if (pond) { pond.c.setTransform(pond.d, 0, 0, pond.d, 0, 0); pond.fx.draw(pond.c, t, dt, [0, pond.H]); }
    }
    for (const o of it) { const r = o.cv.getBoundingClientRect(); if (r.width < 1 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue; o.c.setTransform(o.d, 0, 0, o.d, 0, 0); o.fx.draw(o.c, t, dt, [0, o.H]); }
  }
  const loop = (n) => { raf = requestAnimationFrame(loop); if (document.hidden || (slow > 11 && (odd ^= 1))) return; const dt = Math.min(.05, (n - last) / 1000 || 0); last = n; const s = performance.now(); tick(dt); slow = mix(slow, performance.now() - s, .05); };
  const go = () => { cancelAnimationFrame(raf); last = performance.now(); if (mq.matches) still(); else raf = requestAnimationFrame(loop); };
  /* the pond behind the page: host = { pond, sky, top(), cards(), dry(), scroll() } */
  function water(host) {
    box = host; const vw = innerWidth, vh = innerHeight, big = vw > 640, d = vw * vh > 1.2e6 ? 1.25 : Math.min(2, Math.max(1.5, devicePixelRatio || 1));
    host.list = big ? [['kohaku', 196, 30], ['sanke', 176, 27], ['ogon', 150, 35], ['shiro', 164, 28], ['beni', 124, 37], ['plat', 118, 34], ['kohaku', 150, 30], ['ogon', 120, 33]] : [['kohaku', 134, 27], ['ogon', 106, 32], ['shiro', 114, 26], ['beni', 84, 34], ['sanke', 118, 25]];
    host.list = host.list.map(([k, L, v]) => [k, L, 0, vh + 30, v]);
    const p = host.pond; p.width = Math.round(vw * d); p.height = Math.round(vh * d); pond = { cv: p, c: p.getContext('2d'), W: vw, H: vh, d, fx: Pond(p, host) };
    const s = host.sky; s.style.height = (big ? 773 * Math.max(vw / 1440, .66) : 780 * vw / 390) + 'px'; const sd = vw > 900 ? 1.25 : Math.min(2, Math.max(1.5, devicePixelRatio || 1)); s.width = Math.round(vw * sd); s.height = Math.round(s.offsetHeight * sd); sky = { cv: s, c: s.getContext('2d'), d: sd, o: sky ? sky.o : 1, fx: Scene(s) };
    if (mq.matches) still();
  }
  addEventListener('pointerdown', (e) => { if (!pond || !e.target.closest || e.target.closest('button,a,input,label,select,textarea,header,nav,.sheet,.rwrap,.modal,.v13m,.lines,#koiPay')) return; pond.fx.tap(e.clientX, e.clientY); });
  mq.addEventListener('change', go);
  window.KoiFX = { scan, water, go, words: ['', ''], map() { if (pond) pond.fx.map(); }, tap(x, y) { if (pond) pond.fx.tap(x, y); }, top(v) { if (pond) pond.fx.top = v; }, sky(o) { if (sky) sky.o = o; }, get items() { return it; }, get fish() { return pond && pond.fx.fish; }, get ms() { return slow; }, tick };
})();
'''
open('/home/claude/vladipech/oracle/js/koifx.js','w').write(s)
