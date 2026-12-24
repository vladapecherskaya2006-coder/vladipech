import re
R='/home/claude/vladipech/oracle/'
def ed(fn,rs):
    s=open(R+fn).read()
    for a,b in rs:
        assert s.count(a)==1,(fn,s.count(a),a[:70]);s=s.replace(a,b)
    open(R+fn,'w').write(s)
s=open(R+'js/koifx.js').read()
i=s.index("  const pics = {}, pic = (n)");j=s.index("\n",i)
s=s[:i]+"""  /* pictures: fetched and decoded off the main thread, three at a time, then unpacked one per frame, so nothing freezes while they arrive */
  const pics = {}, queue = [], ready = []; let busy = 0;
  const ok = (i) => !!i.__ok;
  const bitmap = (u) => fetch(u).then((r) => { if (!r.ok) throw 0; return r.blob(); }).then((b) => createImageBitmap(b)).catch(() => new Promise((yes, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode().catch(() => { }) : Promise.resolve()).then(() => yes(i)); i.onerror = no; i.src = u; }));
  const feed = () => { while (busy < 3 && queue.length) { const h = queue.shift(); busy++; bitmap(U[h.__n]).then((b) => { ready.push([h, b]); if (mq.matches) still(); }, () => { h.__try = (h.__try || 0) + 1; if (h.__try < 3) setTimeout(() => { queue.push(h); feed(); }, 1500); }).then(() => { busy--; feed(); }); } };
  const pic = (n) => { let h = pics[n]; if (!h) { h = pics[n] = document.createElement('canvas'); h.width = h.height = 1; h.naturalWidth = h.naturalHeight = 0; h.__n = n; queue.push(h); feed(); } return h; };
  const unpack = () => { const r = ready.shift(); if (!r) return; const [h, b] = r, w = b.naturalWidth || b.width, H = b.naturalHeight || b.height; h.width = h.naturalWidth = w; h.height = h.naturalHeight = H; h.getContext('2d').drawImage(b, 0, 0); if (b.close) b.close(); h.__ok = true; };"""+s[j:]
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
# soft light from ready sprites instead of a new gradient every time
i=s.index("  const glow = (c, x, y, r, rgb, a)");j=s.index("\n",i)
s=s[:i]+"""  const lights = {};
  const light = (rgb) => { const o = document.createElement('canvas'); o.width = o.height = 128; const c = o.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(.45, `rgba(${rgb},.42)`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(0, 0, 128, 128); return lights[rgb] = o; };
  const glow = (c, x, y, r, rgb, a) => { if (r <= 0 || a <= 0) return; const q = c.globalAlpha; c.globalAlpha = q * Math.min(1, a); c.drawImage(lights[rgb] || light(rgb), x - r, y - r, r * 2, r * 2); c.globalAlpha = q; };"""+s[j:]
r("for (let y = hz; y < H; y += 2) {","for (let y = hz; y < H; y += Q) {")
r("0, sy * f, iw, 2.4 * f, dx - 9, y, W + 18, 2.7","0, sy * f, iw, (Q + .4) * f, dx - 9, y, W + 18, Q + .7")
r("if (!ok(img)) return; c.save(); c.translate(oxk, 0);","if (!ok(img)) return; const Q = big ? 3 : level > 1 ? 5 : 3; c.save(); c.translate(oxk, 0);")
# meditations are films now
i=s.index("  function Med(cv, root, api) {");j=s.index("  /* ---------- руны из магазина");s=s[:i]+s[j:]
i=s.index("  /* ---------- четыре медитации");k=s.index("  const MED = [");e=s.index("  ];\n",k)+5
mid=s[i:k];s=s[:i]+mid.replace("/* ---------- четыре медитации: у каждой своя сцена ---------- */","/* ---------- вспомогательное ---------- */")+s[e:]
r("med: Med, ","")
# loop
i=s.index("  let raf = 0, last = 0, t = 0, slow = 0, odd = 0");j=s.index("\n",i)
s=s[:i]+"""  let raf = 0, last = 0, t = 0, slow = 0, frame = 0, pond = null, sky = null, box = null, gap = 16, calm = 0;
  /* level 0: everything; 1..3: a weaker phone draws the small scenes less often and the water a little softer */
  let level = 0; try { level = Math.min(3, +localStorage.getItem('koi:fx28') || 0); } catch (e) { }"""+s[j:]
r("const mq = matchMedia('(prefers-reduced-motion: reduce)'), it = []","const it = []")
s=s.replace("(function () {\n","(function () {\n  const mq = matchMedia('(prefers-reduced-motion: reduce)');\n",1)
r("api, fx: MAKE[cv.dataset.fx](cv, cv.parentElement, api) }); cv.__fx = api;","api, n: it.length, fx: MAKE[cv.dataset.fx](cv, cv.parentElement, api) }); cv.__fx = api; cv.classList.add('fxw');")
i=s.index("  const still = () =>");j=s.index("  /* the pond behind the page")
s=s[:i]+"""  const still = () => { while (ready.length) unpack(); tick(0); };
  const NEED = { wide: (o) => ['g' + String(o.cv.dataset.i).padStart(2, '0')], stamp: (o) => ['g' + String(o.cv.dataset.i).padStart(2, '0')], natal: () => ['g22', 'wheel'], ts: () => ['b28'], book: () => ['book'], star: () => ['cday'], runes: () => ['rune1', 'rune2', 'rune3'] };
  function tick(dt) {
    t += dt; frame++; const deep = document.body.classList.contains('medfull'), every = dt ? [2, 3, 4, 5][level] : 1;
    if (box && !deep) {
      if (sky && sky.o > .01 && (frame % every === 0 || !dt || !sky.once)) { sky.once = ok(pics.hm || pics.hd || {}); sky.c.setTransform(sky.d, 0, 0, sky.d, 0, 0); sky.fx.draw(sky.c, t, dt * every); }
      if (pond && (level < 3 || frame % 2 || !dt)) { pond.c.setTransform(pond.d, 0, 0, pond.d, 0, 0); pond.fx.draw(pond.c, t, level < 3 ? dt : dt * 2, [0, pond.H]); }
    }
    for (const o of it) {
      o.dt = (o.dt || 0) + dt; if (o.shown && dt && (frame + o.n) % every) continue;
      const r = o.cv.getBoundingClientRect(); if (r.width < 1 || r.bottom < -40 || r.top > innerHeight + 40 || r.right < 0 || r.left > innerWidth) continue;
      o.c.setTransform(o.d, 0, 0, o.d, 0, 0); o.fx.draw(o.c, t, o.dt, [0, o.H]); o.dt = 0;
      if (!o.shown) { const q = (NEED[o.cv.dataset.fx] || (() => []))(o); if (q.every((n) => pics[n] && ok(pics[n]))) { o.shown = 1; o.cv.classList.add('fxon'); } }
    }
  }
  const loop = (n) => {
    raf = requestAnimationFrame(loop); if (document.hidden) { last = n; return; }
    const g = n - last, dt = Math.min(.05, g / 1000 || 0); last = n; const s = performance.now(); if (ready.length) unpack(); tick(dt); slow = mix(slow, performance.now() - s, .05);
    /* too slow for two seconds: step down one level and remember it */
    if (g < 400 && !ready.length && !busy && n > 6000) { gap = mix(gap, g, .04); calm = gap > 25 ? calm + g : 0; if (calm > 2000 && level < 3) { level++; calm = 0; gap = 16; try { localStorage.setItem('koi:fx28', level); } catch (e) { } if (level > 1) refit(); } }
  };
  const go = () => { cancelAnimationFrame(raf); last = performance.now(); if (mq.matches) still(); else raf = requestAnimationFrame(loop); };
  const refit = () => { for (const o of [pond, sky]) if (o && o.d > 1.25) { o.d = 1.25; o.cv.width = Math.round(o.cv.offsetWidth * 1.25); o.cv.height = Math.round(o.cv.offsetHeight * 1.25); } };
"""+s[j:]
r("d = vw * vh > 1.2e6 ? 1.25 : Math.min(2, Math.max(1.5, devicePixelRatio || 1));\n    host.list","d = vw * vh > 1.2e6 || level > 1 ? 1.25 : level ? 1.5 : Math.min(2, Math.max(1.5, devicePixelRatio || 1));\n    host.list")
r("const sd = vw > 900 ? 1.25 : Math.min(2,","const sd = vw > 900 || level > 1 ? 1.25 : Math.min(level ? 1.5 : 2,")
r("get ms() { return slow; },","get ms() { return slow; }, get level() { return level; }, get first() { return (!sky || sky.o < .01 || sky.once) && (!pond || pond.fx.fish.every((f) => ok(pic(f.k + '_b')))); }, pic,")
r("const add_ = 0","") if "const add_ = 0" in s else None
open(R+'js/koifx.js','w').write(s)
