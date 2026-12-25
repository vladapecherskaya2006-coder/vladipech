/* Koi Oracle: living scenes. One engine for the whole app: the pond with swimming koi under the cards, the landscape,
   the little animations on the stamps, the section pictures and the meditations. Built from design/koi.src.js. */
(function () {
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const U = {"l01": "img/d/l01.jpg", "l02": "img/d/l02.jpg", "l03": "img/d/l03.jpg", "l04": "img/d/l04.jpg", "l05": "img/d/l05.jpg", "l07": "img/d/l07.jpg", "l09": "img/d/l09.jpg", "l10": "img/d/l10.jpg", "l11": "img/d/l11.jpg", "l12": "img/d/l12.jpg", "r_fehu": "img/r/fehu.webp", "r_uruz": "img/r/uruz.webp", "r_thurisaz": "img/r/thurisaz.webp", "r_raidho": "img/r/raidho.webp", "r_ingwaz": "img/r/ingwaz.webp", "r_algiz": "img/r/algiz.webp", "r_othala": "img/r/othala.webp", "r_wunjo": "img/r/wunjo.webp", "bag": "img/d/bag.webp", "cday": "img/d/cday.jpg", "b28": "img/d/b28.jpg", "hm": "img/d/hm.jpg", "hd": "img/d/hd.jpg", "pine": "img/d/pine.webp", "wheel": "img/d/wheel.webp", "cardd": "img/d/cardd.webp", "cardl": "img/d/cardl.webp", "lantern": "img/d/lantern.webp", "kohaku_b": "img/d/kohaku_b.webp", "sanke_b": "img/d/sanke_b.webp", "ogon_b": "img/d/ogon_b.webp", "shiro_b": "img/d/shiro_b.webp", "beni_b": "img/d/beni_b.webp", "plat_b": "img/d/plat_b.webp", "coin": "img/d/coin.webp", "book": "img/d/book.webp", "buddha": "img/d/buddha.webp", "dome": "img/d/dome.webp", "ocard1": "img/d/ocard1.webp", "ocard2": "img/d/ocard2.webp", "ocard3": "img/d/ocard3.webp", "g22": "img/d/g22.jpg", "g01": "img/d/g01.jpg", "g02": "img/d/g02.jpg", "g03": "img/d/g03.jpg", "g04": "img/d/g04.jpg", "g05": "img/d/g05.jpg", "g06": "img/d/g06.jpg", "g07": "img/d/g07.jpg", "g08": "img/d/g08.jpg", "g09": "img/d/g09.jpg", "g10": "img/d/g10.jpg", "g11": "img/d/g11.jpg", "g12": "img/d/g12.jpg"}, TAU = Math.PI * 2, S = Math.sin, C = Math.cos, cl = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, k) => a + (b - a) * k, ez = (k) => k * k * (3 - 2 * k);
  /* pictures: fetched and decoded off the main thread, three at a time, then unpacked one per frame, so nothing freezes while they arrive */
  const pics = {}, queue = [], ready = []; let busy = 0;
  const ok = (i) => !!i.__ok;
  const bitmap = (u) => fetch(u).then((r) => { if (!r.ok) throw 0; return r.blob(); }).then((b) => createImageBitmap(b)).catch(() => new Promise((yes, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode().catch(() => { }) : Promise.resolve()).then(() => yes(i)); i.onerror = no; i.src = u; }));
  const feed = () => { while (busy < 3 && queue.length) { const h = queue.shift(); busy++; bitmap(U[h.__n]).then((b) => { ready.push([h, b]); if (mq.matches) still(); }, () => { h.__try = (h.__try || 0) + 1; if (h.__try < 3) setTimeout(() => { queue.push(h); feed(); }, 1500); }).then(() => { busy--; feed(); }); } };
  const pic = (n) => { let h = pics[n]; if (!h) { h = pics[n] = document.createElement('canvas'); h.width = h.height = 1; h.naturalWidth = h.naturalHeight = 0; h.__n = n; queue.push(h); feed(); } return h; };
  /* the first screen comes first */
  setTimeout(() => (innerWidth > 640 ? ['hd', 'pine', 'kohaku_b', 'sanke_b', 'ogon_b', 'shiro_b', 'beni_b', 'plat_b'] : ['hm', 'pine', 'kohaku_b', 'ogon_b', 'shiro_b', 'beni_b', 'sanke_b']).forEach(pic));
  /* later, when nothing else waits, the section pictures, so that they stand ready when a section opens */
  setTimeout(() => ['b28'].concat(Object.keys(LAND).map(land)).forEach((n, i) => setTimeout(() => pic(n), i * 220)), 5200);
  const unpack = () => { const r = ready.shift(); if (!r) return; const [h, b] = r, w = b.naturalWidth || b.width, H = b.naturalHeight || b.height; h.width = h.naturalWidth = w; h.height = h.naturalHeight = H; h.getContext('2d').drawImage(b, 0, 0); if (b.close) b.close(); h.__ok = true; };
  const rnd = (s) => { let a = s * 9301 + 49297; return () => (a = (a * 9301 + 49297) % 233280) / 233280; };
  const PAP = '#dcc7a0', PALE = '#efdcb4', RED = '#9a2c22', INK = '#1f1613', GOLD = '#c79a55';
  const lights = {};
  const light = (rgb) => { const o = document.createElement('canvas'); o.width = o.height = 128; const c = o.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(.45, `rgba(${rgb},.42)`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(0, 0, 128, 128); return lights[rgb] = o; };
  const glow = (c, x, y, r, rgb, a) => { if (r <= 0 || a <= 0) return; const q = c.globalAlpha; c.globalAlpha = q * Math.min(1, a); c.drawImage(lights[rgb] || light(rgb), x - r, y - r, r * 2, r * 2); c.globalAlpha = q; };
  const spark = (c, x, y, r, a, rgb) => { if (a <= .02) return; c.save(); c.translate(x, y); c.globalAlpha = a; c.fillStyle = `rgb(${rgb || '255,240,205'})`; c.beginPath(); for (let i = 0; i < 8; i++) { const q = i * TAU / 8, l = i % 2 ? r * .16 : r; c.lineTo(C(q) * l, S(q) * l); } c.fill(); c.restore(); };

  /* ---------- живой карп: тело гнётся волной, плавники гребут, хвост струится ---------- */
  const N = 34, SP = 1.12, texc = {}, FW = { kohaku: 137, sanke: 135, ogon: 140, beni: 140, shiro: 137, plat: 140 };
  const VEIL = { kohaku: ['255,248,238', '244,226,214'], sanke: ['250,244,236', '226,206,196'], ogon: ['255,214,104', '255,240,196'], beni: ['240,112,72', '255,220,196'], shiro: ['248,246,242', '206,200,198'], plat: ['255,250,238', '246,234,212'] };
  function tex(n, L) { const i = pic(n); if (!ok(i)) return null; const w = Math.min(i.naturalWidth, Math.ceil(L * 2.2 / 40) * 40), k = n + w; if (texc[k]) return texc[k]; const c = document.createElement('canvas'); c.width = w; c.height = Math.round(i.naturalHeight * w / i.naturalWidth); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, c.width, c.height); return texc[k] = c; }
  /* f: {ph фаза волны, amp сила взмаха, turn поворот -1..1, fin расправленность плавников} */
  function spine(L, p, f, ox, oy) {
    const q = []; for (let j = 0; j <= N; j++) { const a = p[Math.max(0, j - 1)], b = p[Math.min(N, j + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = j / N, m = S(f.ph - u * 5.6) * L * f.amp * (.16 - .3 * u + 1.25 * u * u); q.push([p[j][0] - (b[1] - a[1]) / d * m + ox, p[j][1] + (b[0] - a[0]) / d * m + oy]); }
    return q;
  }
  const nrm = (q, j) => { const a = q[Math.max(0, j - 1)], b = q[Math.min(N, j + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  function strip(c, t, q, L, sy, sh) { const w = t.width, H = L * sh / 790, B = Math.round(N * .845 / SP), du = SP / N * w; for (let j = B - 1; j >= 0; j--) { c.save(); c.translate(q[j][0], q[j][1]); c.rotate(Math.atan2(q[j + 1][1] - q[j][1], q[j + 1][0] - q[j][0])); const s = Math.hypot(q[j + 1][0] - q[j][0], q[j + 1][1] - q[j][1]), e = 1.16; c.drawImage(t, j * du, sy, Math.min(du * e, w - j * du), sh * w / 790, 0, -H / 2, s * e, H); c.restore(); } }
  function tail(c, n, L, q, f) {
    const [A, B] = VEIL[n], j0 = Math.round(N * .77 / SP), M = N - j0, op = .62 + .38 * S(f.ph - 4.4), side = [[], []], mid = [];
    for (let i = 0; i <= M; i++) { const u = i / M, k = nrm(q, j0 + i), fan = L * (.018 + Math.pow(u, 1.25) * .105 * (.6 + .4 * op)), cur = S(f.ph - 6.1 - u * 1.6) * L * .03 * u; const P = q[j0 + i]; side[0].push([P[0] + k[0] * (fan + cur), P[1] + k[1] * (fan + cur)]); side[1].push([P[0] - k[0] * (fan * (.72 + .28 * (1 - op)) - cur), P[1] - k[1] * (fan * (.72 + .28 * (1 - op)) - cur)]); mid.push([P[0] + k[0] * cur, P[1] + k[1] * cur]); }
    const fork = mid[Math.round(M * .68)], a = q[j0], b = q[N], g = c.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, `rgba(${A},.96)`); g.addColorStop(.45, `rgba(${B},.72)`); g.addColorStop(1, `rgba(${B},.3)`);
    for (const e of side) { const m = e.length - 1; c.beginPath(); c.moveTo(a[0], a[1]); for (let i = 1; i <= m; i++) c.lineTo(e[i][0], e[i][1]); const x = mix(e[m][0], fork[0], .35) + (b[0] - fork[0]) * .16, y = mix(e[m][1], fork[1], .35) + (b[1] - fork[1]) * .16; c.quadraticCurveTo(x, y, fork[0], fork[1]); c.closePath(); c.fillStyle = g; c.fill(); if (L > 60) { c.strokeStyle = `rgba(${A},.5)`; c.lineWidth = L * .0035; for (const v of [.35, .62, .86]) { c.beginPath(); c.moveTo(a[0], a[1]); for (let i = 1; i <= m * (.62 + v * .34); i++) c.lineTo(mix(mid[i][0], e[i][0], v), mix(mid[i][1], e[i][1], v)); c.stroke(); } } }
  }
  function fins(c, n, t, L, q, f) {
    const w = t.width / 790, one = (u, half, size, sd, ang) => { const j = Math.round(N * u / SP), k = nrm(q, j), P = q[j]; c.save(); c.translate(P[0] + k[0] * half * L * sd, P[1] + k[1] * half * L * sd); c.rotate(k[2]); c.scale(1, -sd); c.rotate(ang); const H = L * size, W = H * FW[n] / 96 * .78; c.drawImage(t, 3 * w, 202 * w, FW[n] * .78 * w, 88 * w, -W * .1, -H, W, H); c.restore(); };
    for (const sd of [1, -1]) { const flap = S(f.ph * .5 + (sd > 0 ? 0 : .9)), brake = Math.max(0, f.turn * sd); one(.262, .078, .148, sd, .88 + flap * .26 - f.fin * .5 - brake * .45); one(.535, .062, .076, sd, 1.12 + flap * .14); }
  }
  function body(c, n, L, p, f, al) { const t = tex(n + '_b', L); if (!t) return; const q = spine(L, p, f, 0, 0), g = c.globalAlpha; c.globalAlpha = g * al; fins(c, n, t, L, q, f); tail(c, n, L, q, f); strip(c, t, q, L, 0, 200); c.globalAlpha = g; }
  function shade(c, n, L, p, f, d, al) {
    const q = spine(L, p, f, L * .05 * d, L * .12 * d), g = c.globalAlpha, B = Math.round(N * .8 / SP), wd = (u) => Math.pow(S(Math.min(1, u * 1.0 + .012) * Math.PI), .62) * (1 - u * .62) * .118; c.fillStyle = '#1c0906';
    for (const [e, o] of [[1.24, .17], [1, .24], [.76, .26]]) { c.globalAlpha = g * al * o * 1.7; c.beginPath(); const lo = []; for (let j = 0; j <= B; j++) { const u = j / B, k = nrm(q, j), w = L * (wd(u) * e + (e - 1) * .02 + .004); c.lineTo(q[j][0] + k[0] * w, q[j][1] + k[1] * w); lo.push([q[j][0] - k[0] * w, q[j][1] - k[1] * w]); } for (const v of [q[B + 4], q[N - 1]]) c.lineTo(v[0], v[1]); for (let i = lo.length - 1; i >= 0; i--) c.lineTo(lo[i][0], lo[i][1]); c.closePath(); c.fill(); }
    c.globalAlpha = g;
  }
  /* карп по готовой линии: x,y головы, угол, изгиб */
  function koi(c, n, L, x, y, a, ph, bend, sh, amp) { const p = [[x, y]], s = L * SP / N; let q = a + Math.PI; for (let j = 1; j <= N; j++) { q += (bend || 0) / N; p.push([p[j - 1][0] + C(q) * s, p[j - 1][1] + S(q) * s]); } const f = { ph, amp: amp || .1, turn: 0, fin: .4 + .3 * S(ph * .23) }; if (sh !== 0) shade(c, n, L, p, f, .8, sh || .5); body(c, n, L, p, f, 1); }

  /* ---------- пруд: рыбки плывут под карточками, широкими дугами ---------- */
  function Pond(cv, root) {
    const W = innerWidth, H = innerHeight, list = root.list, R = rnd(7); let top = root.top(), edge = top;
    let dry = [], card = [], pts = [], t = 0, rings = [], food = [], lay = null, deep = null;
    const inr = (r, x, y, m) => x > r[0] - m && x < r[2] + m && y > r[1] - m && y < r[3] + m;
    const map = () => {
      const o = cv.getBoundingClientRect(), k = o.width / W || 1, box = (e) => { const r = e.getBoundingClientRect(); return [(r.left - o.left) / k, (r.top - o.top) / k, (r.right - o.left) / k, (r.bottom - o.top) / k]; };
      top = root.top(); const on = (r) => r[3] > -60 && r[1] < H + 60 && r[2] - r[0] > 4; card = root.cards().map(box).filter(on); dry = root.dry().map(box).filter(on);
      pts = []; for (let y = top + 34; y < H - 40; y += 30) for (let x = -56; x <= W + 56; x += 38) { const X = x + (R() - .5) * 26, Y = y + (R() - .5) * 20; if (card.some((r) => inr(r, X, Y, 6)) || dry.some((r) => inr(r, X, Y, 14))) continue; let e = 60; for (const r of card) e = Math.min(e, Math.hypot(X - cl(X, r[0], r[2]), Y - cl(Y, r[1], r[3]))); pts.push([X, Y, X < 0 || X > W ? -.7 : e / 60]); }
    };
    map();
    const seg = (L) => L * SP / N;
    const fish = list.map(([k, L, y0, y1, v], i) => { const c = pts.filter((p) => p[1] > y0 && p[1] < y1 && p[2] > 0), s = c[Math.floor(((i * .381 + .12) % 1) * c.length)] || [W / 2, (y0 + y1) / 2], a = (R() < .5 ? 0 : Math.PI) + (R() - .5) * 1.1; return { k, L, z: [y0, y1], v: v * 1.25, a, w: 0, s: v, ph: R() * 9, amp: .06, turn: 0, fin: .4, dive: 0, thrust: 1, th: R() * 6, was: [], skip: 0, p: Array.from({ length: N + 1 }, (_, j) => [s[0] - C(a) * j * seg(L), s[1] - S(a) * j * seg(L)]) }; });
    const pick = (f) => {
      const h = f.p[0], pal = fish.find((o) => o !== f && o.to && Math.hypot(o.p[0][0] - h[0], o.p[0][1] - h[1]) < 210 && C(o.a - f.a) > .3 && R() < .4); let best = null, b = -1e9;
      for (const p of pts) { if (p[1] < f.z[0] || p[1] > f.z[1] || f.was.includes(p)) continue; const d = Math.hypot(p[0] - h[0], p[1] - h[1]); if (d < f.L * 1.3 || d > f.L * 4.2) continue; let e = Math.atan2(p[1] - h[1], p[0] - h[0]) - f.a; e = Math.abs(Math.atan2(S(e), C(e))); if (e > 1.35) continue; const q = p[2] * 1.1 - e * .9 + R() * 1.5 - (fish.some((o) => o !== f && o.to && Math.hypot(o.to[0] - p[0], o.to[1] - p[1]) < 60) ? .9 : 0) + (pal ? 1.4 - Math.hypot(pal.to[0] - p[0], pal.to[1] - p[1]) / 90 : 0); if (q > b) { b = q; best = p; } }
      if (!best) { const m = [W / 2 + (R() - .5) * W * .6, cl(h[1] + (R() - .5) * 220, f.z[0], f.z[1])]; best = m; }
      f.to = best; f.was.push(best); if (f.was.length > 6) f.was.shift(); f.m = 16;
    };
    const ring = (x, y, s) => rings.push({ x, y, s: s || 1, t: 0 });
    const step = (dt) => {
      t += dt;
      for (const f of fish) {
        const h = f.p[0]; f.m -= dt; f.th -= dt; f.skip -= dt; if (!f.to) pick(f);
        let go = f.to, sp = f.v, R0 = f.L * .78;
        const near = f.skip > 0 ? null : food.filter((o) => Math.hypot(o.x - h[0], o.y - h[1]) < 320 && o.y > f.z[0] - 160 && o.y < f.z[1] + 160).sort((a, b) => Math.hypot(a.x - h[0], a.y - h[1]) - Math.hypot(b.x - h[0], b.y - h[1]))[0];
        if (near) { go = [near.x, near.y]; R0 = f.L * .5; const d = Math.hypot(go[0] - h[0], go[1] - h[1]); sp = f.v * (d > 80 ? 2.1 : 1.3); f.thrust = 1; if (d < 13) { near.eaten = 1; ring(near.x, near.y, .6); f.to = null; f.skip = 1.2; continue; } let e = Math.atan2(go[1] - h[1], go[0] - h[0]) - f.a; e = Math.abs(Math.atan2(S(e), C(e))); if (e > 1.3 && d < f.L * .9) { f.skip = 2.5; } }
        else {
          /* взмахи и скольжение: толчок хвостом, потом плавно катится */
          if (f.th < 0) { f.gl = !f.gl; f.th = f.gl ? 1.1 + R() * 2 : 1.6 + R() * 2.8; } f.thrust = f.gl ? 0 : 1; sp *= f.gl ? .62 : 1.18;
          const d = Math.hypot(go[0] - h[0], go[1] - h[1]); let e = Math.atan2(go[1] - h[1], go[0] - h[0]) - f.a; e = Math.abs(Math.atan2(S(e), C(e))); if (d < f.L * .55 || f.m < 0 || (e > 1.5 && d < f.L * 2)) pick(f);
        }
        let dx = go[0] - h[0], dy = go[1] - h[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
        const look = f.L * .8, lx = h[0] + C(f.a) * look, ly = h[1] + S(f.a) * look;
        for (const r of dry) { const nx = cl(lx, r[0], r[2]), ny = cl(ly, r[1], r[3]); let ax = lx - nx, ay = ly - ny, e = Math.hypot(ax, ay); if (e < .01) { ay = h[1] < (r[1] + r[3]) / 2 ? -1 : 1; ax = 0; e = 1; dy += ay * 1.3; } else if (e < 40) { dx += ax / e * (1 - e / 40); dy += ay / e * (1 - e / 40); } }
        for (const o of fish) if (o !== f) for (const j of [0, 12, 24]) { const ax = lx - o.p[j][0], ay = ly - o.p[j][1], e = Math.hypot(ax, ay), r = f.L * .42; if (e < r && e > .1) { dx += ax / e * .7 * (1 - e / r); dy += ay / e * .7 * (1 - e / r); } }
        if (ly < top + f.L * .5) dy += 1.9; if (h[1] > f.z[1] + 70) dy -= .8; if (h[1] < f.z[0] - 40) dy += .8;
        let e = Math.atan2(dy, dx) - f.a; e = Math.atan2(S(e), C(e)); const wm = Math.max(f.s, f.v * .5) / R0;
        f.s += (sp - f.s) * Math.min(1, dt * (sp > f.s ? 1.7 : .7)); f.w += (cl(e * .95, -wm, wm) - f.w) * Math.min(1, dt * 1.9); f.a += f.w * dt;
        h[0] += C(f.a) * f.s * dt; h[1] += S(f.a) * f.s * dt; const th = cl(f.s / f.v, .3, 2);
        f.ph += dt * (f.thrust ? 3.4 + 3.2 * th : 2.1); f.amp = mix(f.amp, f.thrust ? .075 + .03 * th : .04, Math.min(1, dt * 1.6)); f.turn = mix(f.turn, cl(f.w * 1.6, -1, 1), Math.min(1, dt * 3)); f.fin = mix(f.fin, f.thrust ? .15 : .95, Math.min(1, dt * 1.7));
        const j = Math.round(N * .4), mx = f.p[j][0], my = f.p[j][1]; f.dive = mix(f.dive, dry.some((r) => inr(r, h[0], h[1], 10) || inr(r, mx, my, 6) || inr(r, f.p[N - 6][0], f.p[N - 6][1], 2)) ? 1 : 0, Math.min(1, dt * 2.6));
        const s = seg(f.L); for (let i = 1; i <= N; i++) { const p = f.p[i - 1], q = f.p[i], ax = q[0] - p[0], ay = q[1] - p[1], m = Math.hypot(ax, ay) || 1; q[0] = p[0] + ax / m * s; q[1] = p[1] + ay / m * s; }
      }
      rings.forEach((r) => { r.t += dt; }); rings = rings.filter((r) => r.t < 2.6); food.forEach((o) => { o.t += dt; }); food = food.filter((o) => !o.eaten && o.t < 14);
    };
    for (let i = 0; i < 360; i++) step(1 / 24);
    return {
      fish, map, get dry() { return dry; }, get card() { return card; }, step,
      get top() { return top; }, set top(v) { top = v; }, tap(x, y) { if (y < top + 6 || card.some((r) => inr(r, x, y, 0))) return; ring(x, y, 1); for (let i = 0; i < 4; i++) food.push({ x: cl(x + (R() - .5) * 54, 8, W - 8), y: Math.max(top + 24, y + (R() - .5) * 40), t: -i * .12 }); },
      draw(c, _t, dt, vis) {
        step(dt); edge = Math.abs(top - edge) < 1.5 ? top : mix(edge, top, Math.min(1, dt * 6)); c.clearRect(0, vis[0] - 80, W, vis[1] - vis[0] + 160);
        for (const o of food) if (o.t > 0) { c.fillStyle = 'rgba(60,26,14,.35)'; c.beginPath(); c.arc(o.x + 1.5, o.y + 3, 2.6, 0, TAU); c.fill(); c.fillStyle = '#e0ab5b'; c.beginPath(); c.arc(o.x, o.y, 2.5, 0, TAU); c.fill(); }
        const on = fish.filter((f) => f.p[0][1] > vis[0] - 190 && f.p[0][1] < vis[1] + 190);
        for (const f of on) if (ok(pic(f.k + '_b'))) shade(c, f.k, f.L, f.p, f, 1, .55 * (1 - f.dive * .8));
        for (const f of on) {
          if (f.dive < .03) { body(c, f.k, f.L, f.p, f, 1); continue; }
          /* рыбка ушла глубже: рисуем её целиком в стороне и кладём прозрачной */
          const D = f.L * 2.7, d = 1.5, x0 = f.p[0][0] - D / 2, y0 = f.p[0][1] - D / 2, o = deep || (deep = document.createElement('canvas')), z = Math.ceil(D * d); if (o.width < z) o.width = o.height = z; const x = o.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, o.width, o.height); x.setTransform(d, 0, 0, d, -x0 * d, -y0 * d); body(x, f.k, f.L, f.p, f, 1); c.globalAlpha = 1 - f.dive * .8; c.drawImage(o, 0, 0, z, z, x0, y0, z / d, z / d); c.globalAlpha = 1;
        }
        /* поверхность воды: тонкие блики проходят поверх рыбок */
        c.lineCap = 'round'; for (let y = Math.max(top + 14, Math.floor(vis[0] / 38) * 38); y < vis[1]; y += 38) { const i = y / 38, l = W * (.16 + .1 * S(i * 2.7)), x = W * (.5 + .55 * S(i * 1.9 + t * .045)), a = .1 + .08 * S(t * .6 + i * 1.3); if (dry.some((r) => y > r[1] - 10 && y < r[3] + 10 && x + l > r[0] - 10 && x - l < r[2] + 10)) continue; c.beginPath(); c.moveTo(x - l, y + S(t * .7 + i) * 3); c.bezierCurveTo(x - l * .4, y - 5 + S(t * .9 + i) * 3, x + l * .3, y + 6 + S(t * .8 + i * 2) * 3, x + l, y + S(t * .6 + i * 3) * 3); c.strokeStyle = `rgba(255,226,180,${a})`; c.lineWidth = 1.5; c.stroke(); }
        for (const r of rings) for (let i = 0; i < 3; i++) { const g = (r.t * 30 - i * 10) * r.s; if (g > 0) { c.beginPath(); c.ellipse(r.x, r.y, g, g * .74, 0, 0, TAU); c.strokeStyle = `rgba(240,212,160,${Math.max(0, .55 - r.t * .22)})`; c.lineWidth = 1.1; c.stroke(); } }
        { const g = c.createLinearGradient(0, edge, 0, edge + 26); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalCompositeOperation = 'destination-out'; c.fillStyle = g; c.fillRect(0, -4, W, edge + 30); c.globalCompositeOperation = 'source-over'; }
      }
    };
  }

  /* ---------- журавль с машущими крыльями ---------- */
  /* a crane in flight, heading right. f: its own running clock (never jumps). The arm lifts first, the hand follows, the body rises on the downstroke;
     every few strokes the beat fades into a glide and swells again */
  function crane(c, x, y, s, f, col) {
    const q = S(f * .13) + S(f * .071 + 1.7) * .6, u = cl((q + 1) / .9, 0, 1), A = .1 + .9 * u * u * (3 - 2 * u), g = c.globalAlpha, ink = col || INK;
    const arm = .24 + A * (.16 + .74 * S(f)), hand = arm - .1 + A * .62 * S(f - 1.05) - .16 * (1 - A);
    const wing = (k, al) => {
      /* k: 1 the near wing, spread towards us, -1 the far one */
      const D = k > 0 ? [-.3, .52] : [.16, -.5], X = k > 0 ? 3 : 5, Y = k > 0 ? 0 : -1.6, at = (a, l) => [C(a) * D[0] * l, C(a) * D[1] * l - S(a) * l], w = at(arm, 14), h = at(hand, 21), W = [X + w[0], Y + w[1]], T = [W[0] + h[0] - 7, W[1] + h[1]];
      c.globalAlpha = g * al; c.beginPath(); c.moveTo(X + 5, Y); c.quadraticCurveTo(mix(X + 5, W[0], .5) + 2.4, mix(Y, W[1], .55) - .8, W[0] + 3, W[1]); c.quadraticCurveTo(mix(W[0], T[0], .5) + 2.6, mix(W[1], T[1], .52) - .6, T[0], T[1]);
      c.quadraticCurveTo(mix(W[0], T[0], .6) - 4.4, mix(W[1], T[1], .55) + 1.8, W[0] - 7, W[1] + 2.4); c.quadraticCurveTo(mix(X, W[0], .5) - 8.4, mix(Y, W[1], .45) + 2.2, X - 9, Y + 1.4); c.closePath(); c.fill();
    };
    c.save(); c.translate(x, y - A * 1.7 * C(f) * s); c.scale(s, s); c.rotate(-.07 - A * .02 * C(f)); c.fillStyle = ink; c.strokeStyle = ink; c.lineCap = 'round';
    wing(-1, .72); c.globalAlpha = g;
    c.lineWidth = .9; c.beginPath(); c.moveTo(-10, .8); c.lineTo(-25, 2.4 + .5 * S(f * .5)); c.moveTo(-10, 1.5); c.lineTo(-24, 3.4 + .5 * S(f * .5)); c.stroke();
    c.beginPath(); c.moveTo(-14, .4); c.quadraticCurveTo(-6, -3.6, 4, -2.5); c.quadraticCurveTo(12, -1.6, 17, -2.2); c.quadraticCurveTo(22, -3.2, 25, -4.5); c.quadraticCurveTo(27.4, -5.4, 28.4, -4.3); c.lineTo(33.5, -3.2); c.lineTo(28, -2.9); c.quadraticCurveTo(24, -1.8, 18, -.5); c.quadraticCurveTo(10, 2.8, 1, 2.8); c.quadraticCurveTo(-7, 3, -14, .4); c.fill();
    if (s > .5) { c.fillStyle = RED; c.beginPath(); c.arc(26.6, -5, .9, 0, TAU); c.fill(); c.fillStyle = ink; }
    wing(1, 1); c.restore();
  }
  function sway(c, i, x, y, w, h, t, k) { const n = 36; for (let j = 0; j < n; j++) { const u = 1 - j / n, d = (S(t * .8) * .7 + S(t * 1.37 + 1) * .3 + S(t * 2.6 + u * 5) * .12) * k * Math.pow(u, 1.6); c.drawImage(i, 0, j * i.naturalHeight / n, i.naturalWidth, i.naturalHeight / n, x + d, y + j * h / n, w, h / n + .6); } }

  /* ---------- the landscape of the home page ----------
     Built from layers, so that the graphics chip moves them: the picture is painted once, the water is one small shader,
     mist, light and pines are moved by the browser itself. Birds, petals and the sun track are drawn on the pond's own canvas, which is redrawn anyway.
     Without a graphics chip the whole landscape is one still picture and only that canvas lives */
  let chip = null; const soft = () => { if (chip === null) { chip = 0; try { const g = document.createElement('canvas').getContext('webgl', { failIfMajorPerformanceCaveat: true }); if (g) { const e = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); chip = /swiftshader|llvmpipe|software|basic render/i.test(n) ? 0 : 1; const l = g.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); } } catch (e) { } } return !chip || level > 1; };
  function Water(im, W, H, hz, zk, den) {
    const cv = document.createElement('canvas'), h = H - hz; cv.width = Math.round(W * zk * den); cv.height = Math.round(h * zk * den);
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, failIfMajorPerformanceCaveat: true, powerPreference: 'low-power' }); if (!gl) return null;
    const mk = (k, src) => { const o = gl.createShader(k); gl.shaderSource(o, src); gl.compileShader(o); return o; }, P = gl.createProgram();
    gl.attachShader(P, mk(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(P, mk(gl.FRAGMENT_SHADER, 'precision highp float;varying vec2 v;uniform sampler2D m;uniform float t;uniform vec4 d;void main(){float u=v.y,y=d.z+u*d.y,a=.5+u*3.4;float dx=sin(y*.16/(1.+u)+t*1.25)*a+sin(y*.055-t*.8)*a*1.5;float sy=y+sin(y*.23/(1.+u*1.5)+t*1.6)*(.5+u*2.2);vec2 q=vec2((v.x*d.x+9.-dx)/(d.x+18.),clamp((sy-d.z)/d.y,.002,.992));float f=clamp((d.w-y)/(d.w*.18),0.,1.);gl_FragColor=vec4(texture2D(m,q).rgb,1.)*f;}'));
    gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null; gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    const f = im.naturalWidth / W, cut = document.createElement('canvas'); cut.width = im.naturalWidth; cut.height = Math.floor(im.naturalHeight - hz * f); cut.getContext('2d').drawImage(im, 0, -hz * f);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, x] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, cut); gl.uniform4f(gl.getUniformLocation(P, 'd'), W, h, hz, H); const T = gl.getUniformLocation(P, 't'); let dead = 0;
    cv.addEventListener('webglcontextlost', () => { dead = 1; cv.style.display = 'none'; });
    return { cv, draw(t) { if (dead) return; gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(T, t % 3600); gl.drawArrays(gl.TRIANGLES, 0, 3); }, stop() { const e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); } };
  }
  function Scene(host) {
    const vw = host.offsetWidth, big = vw > 640, W = big ? 1440 : 390, H = big ? 773 : 780, zk = big ? Math.max(vw / 1440, .66) : vw / 390, oxk = big ? (vw - 1440 * zk) * .62 : 0, k = big ? 1 / 1.5 : .5, hz = 560 * k, img = pic(big ? 'hd' : 'hm'), pn = pic('pine'), R = rnd(3), K = big ? 1.15 : 1, dpr = Math.max(1, devicePixelRatio || 1);
    const sun = big ? [1130, 250, 190] : [360, 250, 140], pag = big ? 1760 : 590, mist = [[.2, hz - 165 * k * K, .5, 26, '236,214,170', .34, 7], [.75, hz - 104 * k * K, .46, 24, '226,196,150', .32, -5], [.35, hz - 52 * k * K, .42, 18, '214,160,118', .26, 9], [.85, hz - 24 * k * K, .36, 14, '214,160,118', .2, -8]];
    host.textContent = ''; const box = document.createElement('div'); box.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;transform:translate(${oxk}px,0) scale(${zk})`; host.appendChild(box);
    const el = (tag, x, y, w, h, css) => { const e = document.createElement(tag); e.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${css || ''}`; box.appendChild(e); return e; };
    const lay = (x, y, w, h, d, css) => { const e = el('canvas', x, y, w, h, css); e.width = Math.round(w * zk * d); e.height = Math.round(h * zk * d); const c = e.getContext('2d'); c.setTransform(e.width / w, 0, 0, e.height / h, -x * e.width / w, -y * e.height / h); return { e, c }; };
    const run = (e, fr, ms, o) => { if (!mq.matches && e.animate) e.animate(fr, Object.assign({ duration: ms, iterations: Infinity, easing: 'linear' }, o)); };
    const wave = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n * TAU));
    const halo = (x, y, r, rgb, a) => el('div', x - r, y - r, r * 2, r * 2, `background:radial-gradient(closest-side,rgba(${rgb},${a}),rgba(${rgb},${a * .42}) 45%,rgba(${rgb},0));will-change:transform,opacity`);
    let built = 0, sea = null; const weak = soft(), birds = [], petals = [];
    const gl = Array.from({ length: big ? 26 : 16 }, (_, i) => [i, R(), R(), R()]);
    /* the flock: a loose wedge, everyone with a beat of their own */
    const wedge = big ? [[0, 0, .98], [-66, 27, .82], [-58, -25, .76], [-128, 50, .7], [-122, -44, .64]] : [[0, 0, .54], [-37, 15, .46], [-33, -14, .42], [-70, 28, .38]], FY = big ? 104 : 124, FV = big ? 44 : 23, FW = W + (big ? 420 : 210);
    function build() {
      built = 1; const f = img.naturalWidth / W, den = Math.min(dpr, big ? 1.5 : 2), b = lay(0, 0, W, H, den);
      b.c.imageSmoothingQuality = 'high'; b.c.drawImage(img, 0, 0, W, H * 1); { const g = b.c.createLinearGradient(0, H * .82, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); b.c.globalCompositeOperation = 'destination-out'; b.c.fillStyle = g; b.c.fillRect(0, H * .82, W, H * .18 + 1); }
      if (!weak) try { sea = Water(img, W, H, hz, zk, Math.min(dpr, big ? 1.25 : 2)); } catch (e) { sea = null; }
      if (sea) { sea.cv.style.cssText = `position:absolute;left:0;top:${hz}px;width:${W}px;height:${H - hz}px`; box.appendChild(sea.cv); }
      const bake = (x, y, rx, ry, rgb, a) => { b.c.globalCompositeOperation = 'source-atop'; b.c.save(); b.c.translate(x, y); b.c.scale(1, ry / rx); glow(b.c, 0, 0, rx, rgb, a); b.c.restore(); b.c.globalCompositeOperation = 'source-over'; };
      if (weak) bake(sun[0] * k, sun[1] * k, sun[2] * k * 1.95, sun[2] * k * 1.95, '255,232,176', .24); else run(halo(sun[0] * k, sun[1] * k, sun[2] * k * 1.95, '255,232,176', .3), [{ opacity: .5, transform: 'scale(.94)' }, { opacity: 1, transform: 'scale(1.03)' }], 6300, { direction: 'alternate', easing: 'ease-in-out' });
      for (const [x, y, r, h, rgb, a, v] of mist) { if (weak) { bake(x * W, y, r * W, h, rgb, a); continue; } const w = r * W, e = el('div', -w, y - h, w * 2, h * 2, `background:radial-gradient(closest-side,rgba(${rgb},${a}),rgba(${rgb},${a * .42}) 45%,rgba(${rgb},0));will-change:transform`), L = W + 2 * w, ms = L / Math.abs(v) * 1000, A = `translate3d(0,0,0)`, B = `translate3d(${L}px,0,0)`; if (mq.matches) e.style.transform = `translate3d(${x * W + w}px,0,0)`; run(e, v > 0 ? [{ transform: A }, { transform: B }] : [{ transform: B }, { transform: A }], ms, { delay: -ms * (v > 0 ? (x * W + w) / L : 1 - (x * W + w) / L) }); }
      if (!weak) run(halo(pag * k, hz - 60 * k * K, 46 * k * K, '255,190,96', .3), wave(24, (q) => ({ opacity: .74 + .16 * S(q * 3) + .1 * S(q * 7 + 1) })), 7000);
      const P = big ? [[200, 586, 1.6, 0], [390, 580, 1.15, 2]] : [[120, 582, 1.15, 0], [238, 580, .8, 2]]; if (big) P.push([1980, 582, 1.1, 4]);
      for (const [x, y, z, p] of P) { const w = 180 * z * k, h = 235 * z * k; if (weak) { b.c.drawImage(pn, x * k - w / 2, y * k - 230 * z * k, w, h); continue; } const o = lay(x * k - w / 2, y * k - 230 * z * k, w, h, den, 'transform-origin:50% 100%;will-change:transform'); if (ok(pn)) { o.c.imageSmoothingQuality = 'high'; o.c.drawImage(pn, x * k - w / 2, y * k - 230 * z * k, w, h); } const a = 5.2 * z * k / h * 57.3; run(o.e, wave(72, (q) => ({ transform: `skewX(${(a * (.7 * S(q * 3 + p) + .3 * S(q * 5 + 1 + p))).toFixed(3)}deg)` })), 24000); }
      { const q = big ? [[-50, 230, -70, 420, -8, 560, 26, 640, 30, 60], .667] : [[-30, 120, -44, 210, -4, 290, 22, 330, 26, 46], .5], m = q[0], z = q[1], y0 = 560 * z, o = weak ? b : lay(0, y0 - 80 * z, m[7] * z + 4, 150 * z, den), c = o.c; c.beginPath(); c.moveTo(0, y0 + m[0] * z); c.quadraticCurveTo(m[1] * z, y0 + m[2] * z, m[3] * z, y0 + m[4] * z); c.quadraticCurveTo(m[5] * z, y0 + m[6] * z, m[7] * z, y0 + m[8] * z); c.strokeStyle = GOLD; c.lineWidth = 1.1; c.stroke(); c.lineTo(0, y0 + m[9] * z); c.closePath(); c.fillStyle = INK; c.fill(); }
      for (const [x, y, z] of wedge) birds.push({ x, y, z, w: 80 * z, f: R() * 6, v: 5 + R() * .9 + (1 - z) * 1.6, p: R() * TAU });
      for (let i = 0; i < (big ? 14 : 8); i++) petals.push({ s: 2.2 + R() * 2.4, x: R() * W, y: R() * hz * 1.6, v: 9 + R() * 9, p: R() * 9, q: R() * 9, e2: hz + 24 + R() * (H - hz) * .55, o: 0 });
    }
    return {
      get once() { return built; }, stop() { if (sea) sea.stop(); },
      draw(t) { if (!built) { if (!ok(img) || !ok(pn)) return; build(); } if (sea) sea.draw(t); },
      /* what flies and glitters: on the pond's canvas, over the landscape */
      over(c, t, dt, shift, al) {
        if (!built || al < .01) return; c.save(); c.globalAlpha = al; c.translate(oxk, -shift); c.scale(zk, zk); c.lineCap = 'round';
        for (const [i, a, b, d] of gl) { const u = i / gl.length, y = hz + 7 + Math.pow(u, 1.2) * 150 * k * 2 * (big ? .8 : 1), l = sun[2] * k * (1.05 - u * .6) * (.5 + .5 * (.5 + .5 * S(t * (.5 + a * .5) + b * 7))), x = sun[0] * k + S(t * (.6 + b * .4) + i) * (4 + u * 16) + (d - .5) * sun[2] * k * .8; c.beginPath(); c.moveTo(x - l, y); c.quadraticCurveTo(x - l / 2, y - 2 * S(t * 1.4 + i), x, y); c.quadraticCurveTo(x + l / 2, y + 2 * S(t * 1.4 + i), x + l, y); c.strokeStyle = `rgba(246,210,150,${(.5 - u * .38) * (.5 + .5 * S(t * 1.1 + d * 9))})`; c.lineWidth = 1.5 - u * .7; c.stroke(); }
        /* they enter behind the left edge and leave behind the right one, on a long shallow rise */
        const X = (t * FV + W * .3) % FW - (big ? 60 : 36), up = (x) => FY - x * .02 + S(x * .006 + 1) * (big ? 12 : 6);
        for (const b of birds) { b.f += dt * b.v; const x = X + b.x + S(t * .23 + b.p) * 7 * b.z, y = up(X + b.x) + b.y + S(t * .31 + b.p * 2) * 5 * b.z; if (x > -b.w && x < W + b.w) crane(c, x, y, b.z, b.f, INK); }
        for (const p of petals) {
          if (p.o > 0) { p.o += dt; if (p.o > 5) { p.o = 0; p.y = -10; p.x = R() * W * 1.1; } } else { p.y += p.v * dt; p.x += (S(t * .9 + p.p) * 9 - 5) * dt; p.q += dt * .8; if (p.y > p.e2) p.o = .01; }
          const fl = Math.min(1, p.o * 1.5); c.save(); c.translate(p.x + S(t + p.p) * 1.5, p.y); c.rotate(p.q); c.scale(1, mix(.55 + .4 * S(t * 1.3 + p.p), .6, fl)); c.globalAlpha = al * .9 * cl(1 - p.o / 5, 0, 1); c.fillStyle = p.y < hz - 50 ? '#b8473a' : '#e9b99a'; c.beginPath(); c.moveTo(-p.s * 1.5, 0); c.quadraticCurveTo(0, -p.s * 1.5, p.s * 1.5, 0); c.quadraticCurveTo(0, p.s * 1.3, -p.s * 1.5, 0); c.fill(); c.restore();
          if (p.o > 0 && p.o < 2) { c.beginPath(); c.ellipse(p.x, p.y, 1 + p.o * 8, 1 + p.o * 4.4, 0, 0, TAU); c.strokeStyle = `rgba(240,205,150,${.4 - p.o * .2})`; c.lineWidth = .9; c.stroke(); }
        }
        c.restore();
      }
    };
  }

  /* ---------- маленькие сцены марок (координаты 480 на 600) ---------- */
  const petal = (c, a, L, w, f, x, y) => { c.save(); c.translate(x, y); c.rotate(a * Math.PI / 180); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-w, -L * .35, -w * .8, -L * .75, 0, -L); c.bezierCurveTo(w * .8, -L * .75, w, -L * .35, 0, 0); c.fillStyle = f; c.fill(); c.strokeStyle = '#741d18'; c.lineWidth = 2.2; c.stroke(); c.restore(); };
  function lotus(c, x, y, s, op, tint) { const T = tint || ['#d9b487', '#e3c698', '#efdcb4', '#f3e2bd']; c.save(); c.translate(x, y); c.scale(s, s); for (const [a, L, w, f] of [[-72, 170, 44, 0], [72, 170, 44, 0], [-46, 200, 50, 1], [46, 200, 50, 1], [-22, 215, 52, 2], [22, 215, 52, 2], [0, 205, 48, 3]]) petal(c, a * op, L * (.94 + .06 * op), w * (.86 + .14 * op), T[f], 0, 0); c.restore(); }
  const drift = (c, im, y, h, t, a) => { const wd = im.naturalWidth > im.naturalHeight, f = im.naturalHeight / 600, w = im.naturalWidth / f, x = wd ? -(w - 480) / 2 : 0; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.drawImage(im, 0, y * f, w * f, h * f, x + S(t * .7) * a - a, y + S(t * 1.1) * 1.5, w + a * 2, h + 3); c.restore(); };
  const shine = (() => { const o = document.createElement('canvas'); return (c, im, w, h, u) => { if (u < 0 || u > 1) return; o.width = 200; o.height = Math.round(200 * h / w); const x = o.getContext('2d'); x.drawImage(im, 0, 0, o.width, o.height); x.globalCompositeOperation = 'source-in'; const p = mix(-80, 280, u), g = x.createLinearGradient(p, 0, p + 70, 40); g.addColorStop(0, 'rgba(255,236,180,0)'); g.addColorStop(.5, 'rgba(255,240,195,.75)'); g.addColorStop(1, 'rgba(255,236,180,0)'); x.fillStyle = g; x.fillRect(0, 0, 200, o.height); c.drawImage(o, -w / 2, -h / 2, w, h); }; })();
  /* a soft shadow is dear to paint, so each thing is painted with its shadow once and then only moved */
  const baked = {};
  function put(c, key, w, h, blur, oy, col, paint) { const m = blur + oy + 4, z = 1.7; let o = baked[key]; if (!o) { o = baked[key] = document.createElement('canvas'); o.width = Math.ceil((w + 2 * m) * z); o.height = Math.ceil((h + 2 * m) * z); const x = o.getContext('2d'); x.imageSmoothingQuality = 'high'; x.scale(z, z); x.translate(m + w / 2, m + h / 2); x.shadowColor = col; x.shadowBlur = blur * z; x.shadowOffsetY = oy * z; paint(x); } c.drawImage(o, -w / 2 - m, -h / 2 - m, w + 2 * m, h + 2 * m); }
  function stone(c, n, x, y, w, a, t, i) { const im = pic(n); if (!ok(im)) return; const h = w * im.naturalHeight / im.naturalWidth, b = S(t * .9 + i * 2.1); c.save(); c.translate(x, y + b * w * .025); c.rotate(a + b * .035); put(c, 's' + n + w, w, h, 22, 16, 'rgba(30,10,6,.55)', (x) => x.drawImage(im, -w / 2, -h / 2, w, h)); const q = (t * .22 + i * .33) % 1.0; shine(c, im, w, h, q * 3.2); c.restore(); }
  const sg = [[[146, 418, 176, 'r_thurisaz', -.16], [342, 426, 170, 'r_raidho', .2], [242, 258, 214, 'r_ingwaz', .04]]];
  const pathPts = (() => { const q = [[210, 600, 250, 540, 180, 510, 240, 470], [240, 470, 300, 430, 230, 400, 262, 360], [262, 360, 280, 330, 250, 310, 262, 285]], o = []; for (const b of q) for (let i = 0; i <= 14; i++) { const u = i / 14, v = 1 - u; o.push([v * v * v * b[0] + 3 * v * v * u * b[2] + 3 * v * u * u * b[4] + u * u * u * b[6], v * v * v * b[1] + 3 * v * v * u * b[3] + 3 * v * u * u * b[5] + u * u * u * b[7]]); } return o; })();
  const HEX = [[1, 0, 1, 1, 0, 0], [1, 1, 1, 0, 0, 0], [0, 1, 0, 0, 1, 0], [1, 1, 0, 0, 1, 1]];
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const hang = (c, i, x, y, w, h, t, k) => { const n = 60; for (let j = 0; j < n; j++) { const u = j / n, d = (S(t * .8 - u * 1.2) * .7 + S(t * 1.37 + 1 - u * 2) * .3) * k * u * u; c.drawImage(i, 0, j * i.naturalHeight / n, i.naturalWidth, i.naturalHeight / n, x + d, y + j * h / n, w, h / n + .7); } };
  const ST = {
    1(c, t, g, wd) { const L = pic('lantern'); glow(c, 240, 402, 96, '255,206,120', .42 + .1 * S(t * 1.6) + .05 * S(t * 4.3)); for (const x of [137, 343, 240]) glow(c, x, x === 240 ? 246 : 398, x === 240 ? 74 : 50, '255,206,120', .22 + .07 * S(t * 1.3 + x)); if (ok(L)) for (const [x, y, p] of [[60, 316, 0], [420, 316, 1.4]]) { c.save(); c.translate(x, y); c.rotate(S(t * 1.1 + p) * .09); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -8); c.lineTo(0, 16); c.stroke(); glow(c, 0, 46, 50, '255,150,70', .5 + .1 * S(t * 2.1 + p)); const f = L.naturalWidth / 180; c.drawImage(L, 0, 114 * f, 180 * f, 372 * f, -21, 14, 42, 87); c.restore(); } const X = wd ? (t * 24) % 1700 - 620 : (t * 22) % 700 - 110; for (const [x, y, s, p] of [[0, 0, 1, 0], [-46, 24, .74, 1.2]]) crane(c, X + x, 92 + y - X * .04 + S(t * .6 + p) * 5, s, t * 5.2 + p * 3); for (let i = 0; i < 7; i++) { const u = (t * .05 + i / 7) % 1, x = (i * 97 + 40) % 480 + S(t * .7 + i) * 22 - u * 50, y = u * 560; c.save(); c.translate(x, y); c.rotate(t * .8 + i); c.scale(1, .4 + .5 * Math.abs(S(t + i))); c.globalAlpha = S(u * Math.PI) * .9; c.fillStyle = i % 2 ? '#e9b99a' : '#f0d0b0'; c.beginPath(); c.ellipse(0, 0, 6.5, 4, 0, 0, TAU); c.fill(); c.restore(); } },
    2(c, t) { const w = pic('wheel'); if (ok(w)) { c.save(); c.translate(240, 235); c.rotate(t * .13); c.drawImage(w, -150, -150, 300, 300); c.restore(); } for (const [r, v, s] of [[126, .5, 6], [73, -.8, 5]]) { const x = 240 + C(t * v) * r, y = 235 + S(t * v) * r; glow(c, x, y, s * 4, '255,214,130', .5); c.fillStyle = '#f6d48c'; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); } },
    3(c, t) { const P = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [240 + 140 * C(i * TAU / 8 - Math.PI / 2), 280 + 140 * S(i * TAU / 8 - Math.PI / 2)]), u = t * .7 % 8, i = Math.floor(u), k = u - i, a = P[i], b = P[(i + 1) % 8]; P.forEach((p, j) => { const d = Math.min((u - j + 8) % 8, 2) / 2; glow(c, p[0], p[1], 62, '255,205,120', .7 * (1 - d)); }); c.strokeStyle = 'rgba(255,214,140,.9)'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(mix(a[0], b[0], Math.max(0, k - .35)), mix(a[1], b[1], Math.max(0, k - .35))); c.lineTo(mix(a[0], b[0], k), mix(a[1], b[1], k)); c.stroke(); for (let i = 0; i < 2; i++) { const v = (t * .22 + i / 2) % 1; c.beginPath(); c.arc(240, 280, 50 + v * 60, 0, TAU); c.strokeStyle = `rgba(243,205,140,${.5 * (1 - v)})`; c.lineWidth = 2; c.stroke(); } glow(c, 240, 280, 58, '255,190,120', .22 + .1 * S(t * 1.1)); },
    4(c, t) { const D = pic('cardd'), L = pic('cardl'), o = 1 + S(t * .8) * .09; if (!ok(D) || !ok(L)) return; const card = (im, x, y, r, sx) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(sx || 1, 1); put(c, im === D ? 'cD' : 'cL', 160, 266, 16, 9, 'rgba(30,8,4,.4)', (z) => z.drawImage(im, -80, -133, 160, 266)); c.restore(); }; card(D, 240 - 75 * o, 330, -.297 * o); card(D, 240 + 75 * o, 330, .297 * o); const u = t % 7, f = u > 5 ? ez((u - 5) / 2) * TAU : 0, x = C(f), up = Math.abs(S(f / 2)) * 26; card(x > 0 ? L : D, 240, 330 - 6 * S(t * .8) - up, 0, Math.max(.03, Math.abs(x))); },
    5(c, t) { sg[0].forEach(([x, y, w, n, a], i) => stone(c, n, x, y, w, a, t, i)); },
    6(c, t) { const u = t % 5.2, n = Math.floor(t / 5.2) % 4, h = HEX[n]; for (let i = 0; i < 6; i++) { const k = ez(cl(u * 1.5 - (5 - i) * .32, 0, 1)) * ez(cl((5.2 - u) * 2.2, 0, 1)); if (k <= 0) continue; const y = 92 + i * 27, w = 126 * k; c.globalAlpha = k; c.fillStyle = INK; if (h[i]) c.fillRect(240 - w / 2, y, w, 14); else { c.fillRect(240 - w / 2, y, w * .42, 14); c.fillRect(240 + w * .08, y, w * .42, 14); } } c.globalAlpha = 1; const q = t / 5.2, a = Math.floor(q), e = ez(cl((q - a) * 3.2 - 2.2, 0, 1)), L = [0, 1, 2].map((i) => { let s = ((i - a - e) % 3 + 3) % 3; if (s > 1.5) s -= 3; return [i + 1, s]; }).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])); for (const [i, s] of L) { const im = pic('ocard' + i); if (!ok(im)) continue; const f = 1 - Math.min(1, Math.abs(s)), w = 178 + f * 26, H = w * 371 / 300; c.save(); c.translate(240 + S(s * Math.PI / 2) * 124, 432 + Math.abs(s) * 18 - f * (6 + 5 * S(t * .9))); c.rotate(s * .2 + S(t * .6 + i) * .012); c.save(); c.scale(w / 204, w / 204); put(c, 'o' + i, 214, 204 * 371 / 300 + 10, 20, 12, 'rgba(30,8,4,.5)', (z) => { const h = 204 * 371 / 300; z.fillStyle = PALE; rr(z, -107, -h / 2 - 5, 214, h + 10, 15); z.fill(); z.shadowColor = 'transparent'; z.drawImage(im, -102, -h / 2, 204, h); }); c.restore(); if (f > .9) { const z = (t * .26) % 1; shine(c, im, w, H, z * 2.6 - .5); } c.restore(); } },
    7(c, t, g, wd) { drift(c, g, 430, 170, t, 12); glow(c, 262, 200, 210, '255,232,180', .1 + .05 * S(t * .8)); for (const [x, y, r, p] of [[340, 150, 9, 0], [400, 110, 8, 2], [392, 226, 10, 4], [330, 250, 7, 1], [90, 80, 8, 3], [60, 190, 7, 5], [430, 310, 8, 2.6], [120, 330, 6, 4.4]]) spark(c, x, y, r * (1 + .3 * S(t * 2 + p)), .25 + .75 * Math.abs(S(t * .9 + p))); const X = wd ? (t * 30) % 1600 - 560 : (t * 34) % 640 - 80; crane(c, X, 372 - X * .16 * (wd ? .3 : 1) + S(t) * 6, 1.25, t * 5.2, PALE); },
    8(c, t) { const b = pic('book'); c.save(); c.translate(240 + S(t * .25) * 60, 372); c.scale(1, .16); glow(c, 0, 0, 260, '232,208,164', .5); c.restore(); glow(c, 330, 130, 130, '255,120,80', .16 + .1 * S(t * .9)); if (!ok(b)) return; const y = 382 + S(t * .8) * 7, w = 214, h = w * 654 / 420; c.save(); c.translate(236, 556); c.scale(1, .13); glow(c, 0, 0, 170, '12,5,3', .75); c.restore(); glow(c, 236, y - 30, 250, '255,206,120', .34 + .08 * S(t * 1.1)); c.save(); c.translate(236, y); c.rotate(-.1 + S(t * .6) * .022); c.fillStyle = '#6c1420'; rr(c, -w / 2 + 8, -h / 2 + 7, w + 4, h + 3, 6); c.fill(); c.fillStyle = '#e9d8b4'; for (let i = 0; i < 4; i++) c.fillRect(-w / 2 + 6 - i, -h / 2 + 5 - i, w + 2, h + 1); put(c, 'bk', w, h, 24, 14, 'rgba(20,6,4,.55)', (z) => z.drawImage(b, -w / 2, -h / 2, w, h)); shine(c, b, w, h, (t * .17 % 1) * 2.4 - .5); c.strokeStyle = '#7a3b22'; c.lineWidth = 7; c.lineCap = 'butt'; c.beginPath(); c.moveTo(34, h / 2 + 3); c.quadraticCurveTo(38 + S(t * 1.3) * 5, h / 2 + 20, 32 + S(t * 1.3 - .7) * 9, h / 2 + 40); c.stroke(); c.restore(); for (let i = 0; i < 16; i++) { const u = (t * .11 + i / 16) % 1, v = i * 2.4, x = mix(190 + (i * 53 % 110), 330, ez(u)) + S(t * .9 + v) * 16 * (1 - u), Y = mix(y - 130, 130, u); spark(c, x, Y, 4 + (i % 3) * 3, S(u * Math.PI) * .95, '255,214,130'); } },
    9(c, t, g) { drift(c, g, 410, 190, t, 11); glow(c, 240, 250, 230, '255,236,190', .14 + .1 * S(t * .9)); lotus(c, 240, 410, 1, .74 + .26 * S(t * .9)); for (let i = 0; i < 3; i++) { const u = (t * .25 + i / 3) % 1; c.beginPath(); c.ellipse(240, 418, 60 + u * 190, 6 + u * 17, 0, 0, TAU); c.strokeStyle = `rgba(243,214,160,${.55 * (1 - u)})`; c.lineWidth = 2.4; c.stroke(); } },
    10(c, t) { const L = pic('lantern'); if (!ok(L)) return; c.save(); c.translate(290, 0); c.rotate(S(t * 1.05) * .07 + S(t * .43) * .03); glow(c, 0, 240, 190, '255,150,70', .34 + .1 * S(t * 2.3) + .04 * S(t * 6.1)); c.drawImage(L, -90, 0, 180, 490); c.globalCompositeOperation = 'screen'; glow(c, 0, 240, 96, '255,170,80', .4 + .12 * S(t * 2.3) + .06 * S(t * 6.1)); c.restore(); },
    11(c, t) { const b = pic('buddha'); if (!ok(b)) return; const n = S(t * 7.3) * .4 + S(t * 11.7) * .3 + S(t * 3.1) * .3; c.save(); c.translate(240, 512); c.scale(1, .16); glow(c, 0, 0, 230, '10,4,3', .8); c.restore(); const w = 392, h = w * 501 / 720, x0 = 44, y0 = 522 - h; const fx = x0 + w * .272, fy = y0 + h * .285; c.globalCompositeOperation = 'multiply'; glow(c, fx, fy - 40, 150 + n * 10, '255,176,96', .5); c.globalCompositeOperation = 'source-over'; const F = (W, H, f) => { const x = n * 5; c.beginPath(); c.moveTo(fx + x, fy - H); c.bezierCurveTo(fx + W * 1.1, fy - H * .5, fx + W, fy + 4, fx, fy + 6); c.bezierCurveTo(fx - W, fy + 4, fx - W * 1.1, fy - H * .5, fx + x, fy - H); c.fillStyle = f; c.fill(); }; const H = 62 * (1 + n * .08); F(17, H, '#d9822f'); F(12, H * .72, '#f2b94e'); F(6, H * .45, '#fff0c4'); c.drawImage(b, x0, y0, w, h); c.globalCompositeOperation = 'screen'; glow(c, fx, fy + 4, 74 + n * 8, '255,150,60', .55 + n * .1); c.globalCompositeOperation = 'source-over'; const sx = x0 + w * .782, sy = y0 + h * .66; glow(c, sx, sy, 9, '255,120,50', .9); for (let k = 0; k < 2; k++) { for (let i = 0; i < 110; i++) { const u = i / 110, e = (u * 3 - t * .34) , X = sx + S(e * 2.6 + k * 1.4) * (3 + u * 44) + S(t * .5 + u * 4) * 16 * u + k * 5 * u, Y = sy - u * (sy - 34); c.fillStyle = `rgba(98,64,50,${.075 * (1 - u) * (k ? .7 : 1)})`; c.beginPath(); c.arc(X, Y, 3 + u * 17, 0, TAU); c.fill(); } } },
    12(c, t) { const d = pic('dome'), b = .5 + .5 * S(t * .8); glow(c, 240, 280, 260, '255,150,110', .22 + .12 * b); if (!ok(d)) return; const w = 306, h = w * 675 / 420, x = 87, y = 64; c.save(); c.translate(240, 552); c.scale(1, .12); glow(c, 0, 0, 190, '0,0,0', .8); c.restore(); c.drawImage(d, x, y, w, h); c.globalCompositeOperation = 'screen'; [[.455, .262], [.18, .37], [.34, .425], [.37, .49], [.36, .585], [.58, .555], [.76, .59], [.47, .7], [.64, .785], [.6, .35]].forEach(([a, e], i) => glow(c, x + w * a, y + h * e, 26, '255,206,120', .25 + .75 * Math.pow(.5 + .5 * S(t * (1 + i % 3 * .25) + i * 1.9), 2))); c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 5; i++) { const u = (t * .07 + i / 5) % 1, X = 240 + S(i * 2.3 + t * .5) * 66, Y = mix(230, 402, u); c.save(); c.translate(X, Y); c.rotate(t * .7 + i); c.scale(1, .4 + .5 * Math.abs(S(t + i))); c.globalAlpha = S(u * Math.PI) * .9; c.fillStyle = '#f3b7a4'; c.beginPath(); c.ellipse(0, 0, 6, 4, 0, 0, TAU); c.fill(); c.restore(); } const q = (t * .12) % 1; if (q < .3) { const k = q / .3; c.save(); c.beginPath(); rr(c, 110, 130, 258, 340, 110); c.clip(); const X = mix(60, 420, k), g = c.createLinearGradient(X - 30, 0, X + 30, 14); g.addColorStop(0, 'rgba(255,250,235,0)'); g.addColorStop(.5, `rgba(255,250,235,${.2 * S(k * Math.PI)})`); g.addColorStop(1, 'rgba(255,250,235,0)'); c.fillStyle = g; c.fillRect(100, 100, 290, 380); c.restore(); } }
  };
  /* the section banner: a wide picture (1400 by 600) drawn for it, whole and uncropped; the scene of the stamp plays in its middle */
  /* the picture on top of a section: a landscape of the same family as the home page and the boat. The picture itself stands still;
     only the light breathes, mist drifts, water glimmers, cranes pass by day and stars twinkle by night */
  const LAND = { 1: { s: [520, 220, 104], m: 440, b: 1 }, 2: { m: 440, n: 1 }, 3: { s: [700, 330, 150], w: [420, 700, 190] }, 4: { s: [860, 250, 140], m: 470, b: 1 }, 5: { s: [960, 200, 84], m: 380, b: 1 }, 7: { s: [700, 220, 118], w: [420, 700, 150], n: 1 }, 9: { s: [640, 250, 112], w: [430, 640, 190], b: 1 }, 10: { s: [700, 400, 128], m: 480, b: 1 }, 11: { s: [500, 220, 130], m: 440, n: 1 }, 12: { s: [420, 210, 92], m: 480, b: 1 } };
  const land = (i) => 'l' + String(i).padStart(2, '0');
  function Land(cv) {
    const i = +cv.dataset.i, o = LAND[i] || {}, g = pic(land(i)), W = cv.offsetWidth, H = cv.offsetHeight, k = Math.max(W / 1400, H / 640), R = rnd(i + 5), X0 = (W - 1400 * k) / 2, L = -X0 / k, V = W / k, still = document.createElement('canvas'); let done = 0;
    const st = o.n ? Array.from({ length: 16 }, () => [L + R() * V, 24 + R() * 260, 3 + R() * 4, R() * 9]) : [], gl = Array.from({ length: 13 }, () => [R(), R(), R()]);
    return { draw(c, t) {
      if (!ok(g)) return; if (!done) { done = 1; still.width = cv.width; still.height = cv.height; const x = still.getContext('2d'), d = cv.width / W; x.imageSmoothingQuality = 'high'; x.setTransform(d * k, 0, 0, d * k, X0 * d, (H - 640 * k) * .6 * d); x.drawImage(g, 0, 0, 1400, 640); }
      c.drawImage(still, 0, 0, W, H); c.save(); c.translate(X0, (H - 640 * k) * .6); c.scale(k, k);
      if (o.s) glow(c, o.s[0], o.s[1], o.s[2] * (2.3 + .16 * S(t * .5)), '255,232,176', .13 + .07 * S(t * .5));
      for (const [x, y, r, p] of st) spark(c, x, y, r, .15 + .75 * Math.pow(Math.abs(S(t * .45 + p)), 3));
      if (o.m) for (const [y, r, v, p, a] of [[0, 330, 11, 0, .3], [26, 260, -8, 900, .24], [-34, 220, 15, 1500, .2]]) { const Q = V + 2 * r, x = L - r + (((t * v + p) % Q) + Q) % Q; c.save(); c.translate(x, o.m + y); c.scale(1, .085); glow(c, 0, 0, r, o.n ? '214,140,104' : '246,228,190', a); c.restore(); }
      if (o.w) { c.lineCap = 'round'; const [y0, x0, hw] = o.w; gl.forEach(([a, b, d], n) => { const u = n / gl.length, l = hw * (1 - .5 * u) * (.35 + .4 * (.5 + .5 * S(t * (.5 + a * .4) + b * 7))), x = x0 + S(t * (.4 + b * .3) + n) * (5 + 14 * u); c.beginPath(); c.moveTo(x - l, y0 + 10 + u * 130); c.lineTo(x + l, y0 + 10 + u * 130); c.strokeStyle = `rgba(250,224,172,${(.5 - .34 * u) * (.5 + .5 * S(t * .8 + d * 9))})`; c.lineWidth = 2.4 - u; c.stroke(); }); }
      if (o.b) { const X = L - 60 + (t * 30 + i * 260) % (V + 330); for (const [x, y, s, p] of [[0, 0, 1.15, 0], [-72, 26, .92, 2.1], [-66, -26, .82, 4]]) crane(c, X + x, 108 + y + S(t * .35 + p) * 5 - (X - L) * .02, s, t * 5.2 + p); }
      c.restore();
    } };
  }
  function Stamp(cv) { const i = +cv.dataset.i, g = pic('g' + String(i).padStart(2, '0')), w = cv.offsetWidth, h = cv.offsetHeight; let hov = 0; cv.parentElement.addEventListener('pointerenter', () => { hov = 1; }); return { draw(c, t) { if (!ok(g)) return; c.save(); c.scale(w / 480, h / 600); c.drawImage(g, 0, 0, 480, 600); ST[i](c, t + i * 1.7, g); c.restore(); } }; }

  /* ---------- натал: живое небо ---------- */
  function Natal(cv) { const g = pic('g22'), W = cv.offsetWidth, H = cv.offsetHeight, R = rnd(11), st = Array.from({ length: 34 }, () => [R() * 780, R() * 300, 2 + R() * 5, R() * 9]); return { draw(c, t) { if (!ok(g)) return; c.save(); c.scale(W / 780, H / 420); c.drawImage(g, 0, 0); for (const [x, y, r, p] of st) if (Math.hypot(x - 390, y - 180) > 168 && y < 330) spark(c, x, y, r, .15 + .75 * Math.pow(Math.abs(S(t * .7 + p)), 3)); c.save(); c.beginPath(); c.rect(0, 0, 780, 352); c.clip(); const w = pic('wheel'); c.save(); c.translate(390, 180); if (ok(w)) { c.rotate(t * .07); c.drawImage(w, -150, -150, 300, 300); } c.restore(); for (const [a, b, v, s, col, p] of [[186, 158, .16, 9, '#e8c27a', 0], [228, 150, -.1, 6, '#d98a6a', 2], [272, 140, .07, 11, '#efdcb4', 4]]) { c.beginPath(); c.ellipse(390, 180, a, b, 0, 0, TAU); c.strokeStyle = 'rgba(199,154,85,.28)'; c.lineWidth = 1.3; c.stroke(); const x = 390 + C(t * v + p) * a, y = 180 + S(t * v + p) * b; glow(c, x, y, s * 3.4, '255,214,140', .4); c.fillStyle = col; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); } c.restore(); c.drawImage(g, 0, 326, 780, 94, 0, 326, 780, 94); const u = t % 9; if (u < 1.1) { const k = u / 1.1, x = 90 + k * 230, y = 34 + k * 84; const q = c.createLinearGradient(x - 70, y - 26, x, y); q.addColorStop(0, 'rgba(255,240,205,0)'); q.addColorStop(1, `rgba(255,240,205,${S(k * Math.PI)})`); c.strokeStyle = q; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 70, y - 26); c.lineTo(x, y); c.stroke(); } const X = (t * 26 + 120) % 980 - 100; for (const [a, b, s, p] of [[0, 96, 1.05, 0], [-62, 132, .8, 1.4]]) crane(c, X + a, b + S(t * .7 + p) * 6, s, t * 5.2 + p * 3, PALE); c.restore(); } }; }

  /* ---------- вспомогательное ---------- */
  const fillG = (c, W, H, s) => { const g = c.createLinearGradient(0, 0, 0, H); s.forEach(([o, q]) => g.addColorStop(o, q)); c.fillStyle = g; c.fillRect(0, 0, W, H); };

  /* ---------- печать Мин Синь: тихое дыхание ---------- */
  function Seal(cv) { const W = cv.offsetWidth, H = cv.offsetHeight; return { draw(c, t) { c.clearRect(0, 0, W, H); for (let i = 0; i < 3; i++) { const u = (t * .2 + i / 3) % 1; c.beginPath(); c.arc(W / 2, H / 2, 28 + u * (W / 2 - 30), 0, TAU); c.strokeStyle = `rgba(154,44,34,${.5 * (1 - u)})`; c.lineWidth = 1.3; c.stroke(); } } }; }

    function Ts(cv) { const g = pic('b28'), W = cv.offsetWidth, H = cv.offsetHeight, Y = (n, x, t) => { const u = x / 780, sp = Math.pow(Math.max(0, u - .12) / .88, 1.25); return 330 + (n - 3) * 34 * sp * (1 + .1 * S(t * .3 + n)) + S(u * 5.2 + n * .7 - t * .35) * (5 + 15 * sp) - sp * 26; }; let pick = 3, to = 1, k = 1, slot = -1; return { draw(c, t, dt) { if (!ok(g)) return; const z = Math.max(W / 780, H / 420); c.save(); c.translate((W - 780 * z) / 2, (H - 420 * z) * .25); c.scale(z, z); c.drawImage(g, 0, 0, 780, 420);
      k = Math.min(1, k + dt / 5); const sl = Math.floor(t / 11); if (sl !== slot && k >= 1) { slot = sl; pick = to; to = [2, 4, 1, 3, 5][sl % 5]; k = 0; } const q = pick + (to - pick) * ez(k), yy = (x) => { const a = Math.floor(q), f = q - a; return mix(Y(a, x, t), Y(a + 1, x, t), f); };
      c.lineCap = 'round'; for (let n = 0; n < 7; n++) { c.beginPath(); for (let x = -8; x <= 790; x += 10) c.lineTo(x, Y(n, x, t)); c.strokeStyle = `rgba(233,190,118,${.34 + .08 * S(t * .7 + n)})`; c.lineWidth = 1.6; c.stroke(); }
      const gr = c.createLinearGradient(0, 0, 780, 0); gr.addColorStop(0, 'rgba(255,214,130,.5)'); gr.addColorStop(.5, 'rgba(255,232,175,1)'); gr.addColorStop(1, 'rgba(255,214,130,.75)'); for (const [w, a] of [[13, .16], [6, .3], [2.8, 1]]) { c.beginPath(); for (let x = -8; x <= 790; x += 8) c.lineTo(x, yy(x)); c.globalAlpha = a; c.strokeStyle = gr; c.lineWidth = w; c.stroke(); } c.globalAlpha = 1;
      for (let i = 0; i < 9; i++) { const x = ((t * 46 + i * 92) % 830) - 20; spark(c, x, yy(x), 6 + i % 3 * 2, .4 + .6 * Math.abs(S(t * 1.6 + i)), '255,238,190'); }
      const bx = 372 + S(t * .22) * 34, by = yy(bx), an = Math.atan2(yy(bx + 14) - yy(bx - 14), 28) + S(t * 1.1) * .025, sw = S(t * .9) * 3; glow(c, bx, by - 34, 110, '255,226,160', .3); c.save(); c.translate(bx, by + 3); c.rotate(an); c.scale(1.35, 1.35); c.fillStyle = '#7d241b'; c.strokeStyle = '#e8c27a'; c.lineWidth = 1.6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(4, -92); c.quadraticCurveTo(46 + sw, -78, 44 + sw, -20); c.quadraticCurveTo(22, -14, 4, -15); c.closePath(); c.fill(); c.stroke(); for (const v of [.28, .5, .72]) { c.beginPath(); c.moveTo(4, mix(-92, -15, v)); c.quadraticCurveTo(26, mix(-92, -15, v) + 1, mix(28, 45, v) + sw, mix(-84, -20, v)); c.stroke(); } c.fillStyle = '#a63a2c'; c.beginPath(); c.moveTo(-3, -74); c.quadraticCurveTo(-30 + sw * .6, -60, -32 + sw * .6, -18); c.quadraticCurveTo(-16, -13, -3, -14); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(1, -98); c.lineTo(1, -8); c.stroke(); c.fillStyle = INK; c.beginPath(); c.moveTo(-54, -14); c.quadraticCurveTo(-34, -6, 0, -7); c.quadraticCurveTo(36, -6, 60, -20); c.quadraticCurveTo(50, 10, 20, 11); c.lineTo(-22, 11); c.quadraticCurveTo(-46, 8, -54, -14); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 1.4; c.stroke(); c.restore();
      crane(c, (t * 26) % 1000 - 90, 86 + S(t * .5) * 8, 1, t * 5.2); crane(c, (t * 26) % 1000 - 150, 118 + S(t * .5 + 1) * 8, .75, t * 5.6 + 2); c.restore(); } }; }
  /* блокнот из магазина на бордовом: парит, светится лотос */
  function Book(cv) { const b = pic('book'), W = cv.offsetWidth, H = cv.offsetHeight; return { draw(c, t) { c.clearRect(0, 0, W, H); const x = W / 2, y = H / 2 + S(t * .8) * 3, h = H * .8, w = h * 420 / 654; glow(c, x, y, Math.min(W, H) * .5, '255,196,110', .42 + .08 * S(t * 1.1)); if (!ok(b)) return; c.save(); c.translate(x, y); c.rotate(-.07 + S(t * .6) * .018); c.fillStyle = '#e9d8b4'; for (let i = 0; i < 4; i++) c.fillRect(-w / 2 + 4 - i, -h / 2 + 4 - i, w + 1, h); put(c, 'pb' + Math.round(w), w, h, 18, 9, 'rgba(16,4,2,.6)', (z) => z.drawImage(b, -w / 2, -h / 2, w, h)); shine(c, b, w, h, (t * .16 % 1) * 2.6 - .6); c.restore(); for (let i = 0; i < 9; i++) { const u = (t * .12 + i / 9) % 1; spark(c, x + S(i * 2.4) * w * .75, mix(H * .8, H * .06, u), 2.5 + i % 3 * 1.4, S(u * Math.PI) * .9, '255,222,150'); } } }; }
  function star8(c, x, y, r, a, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); for (const [k, R, f] of [[0, r * .62, '#dba95c'], [1, r, '#f6dfa8']]) { c.beginPath(); for (let i = 0; i < 8; i++) { const q = i * TAU / 8 + (k ? 0 : TAU / 8) - Math.PI / 2, l = i % 2 ? r * .2 : R; c.lineTo(C(q) * l, S(q) * l); } c.closePath(); c.globalAlpha = a; c.fillStyle = f; c.fill(); } c.restore(); }
  function Star(cv) { const g = pic('cday'), W = cv.offsetWidth, H = cv.offsetHeight, P = [[92, 120, 15], [388, 112, 17], [58, 262, 13], [420, 268, 14], [142, 372, 13], [338, 366, 15], [242, 58, 12]]; return { draw(c, t) { if (!ok(g)) return; c.save(); c.scale(W / 480, H / 760); c.drawImage(g, 0, 0, 480, 760); const b = .5 + .5 * S(t * .8); glow(c, 240, 226, 210 + b * 26, '255,214,140', .5); star8(c, 240, 226, 104 + b * 5, 1, S(t * .22) * .05); P.forEach(([x, y, r], i) => { const a = .45 + .55 * Math.abs(S(t * (.6 + i * .07) + i * 1.7)); glow(c, x, y, r * 2.6, '255,220,150', .35 * a); star8(c, x, y, r * (1 + .12 * a), a, 0); }); for (let i = 0; i < 9; i++) { const l = 78 - i * 6 + S(t * .9 + i) * 9, y = 506 + i * 13, x = 240 + S(t * .7 + i * 1.3) * (3 + i); c.strokeStyle = `rgba(248,214,150,${.62 - i * .055})`; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - l, y); c.lineTo(x + l, y); c.stroke(); } c.save(); c.beginPath(); c.rect(0, 492, 480, 268); c.clip(); for (const [n, L, v, y, p, d] of [['kohaku', 176, 30, 552, 260, 1]]) { const R = 480 + L * 2.6, s = (t * v + p) % R - L * 1.3, x = d > 0 ? s : 480 - s, f = (z) => y + S(z * .011 + p) * 12, A = Math.atan2(f(x + d * 8) - f(x - d * 8), 16 * d); koi(c, n, L, x, f(x), A, t * 4.6 + p, -d * C(x * .011 + p) * .2, .6, .1); } c.restore(); c.restore(); } }; }
  function Wait(cv) { const W = cv.offsetWidth, H = cv.offsetHeight; return { draw(c, t) { c.clearRect(0, 0, W, H); const x = W / 2, y = H / 2; for (let i = 0; i < 4; i++) { const u = (t * .16 + i / 4) % 1; c.beginPath(); c.ellipse(x, y, 20 + u * W * .46, (20 + u * W * .46) * .62, 0, 0, TAU); c.strokeStyle = `rgba(243,214,160,${.55 * (1 - u) * Math.min(1, u * 6)})`; c.lineWidth = 1.6; c.stroke(); } const L = 150, Q = W + L * 2.6, X = (t * 62 + Q * .62) % Q - L * 1.1, f = (z) => y + S(z * .012) * 20; koi(c, 'kohaku', L, X, f(X), Math.atan2(f(X + 8) - f(X - 8), 16), t * 6, -C(X * .012) * .3, .5, .1); } }; }
  const MAKE = { wide: Land, book: Book, star: Star, wait: Wait, ts: Ts, pond: Pond, stamp: Stamp, natal: Natal, seal: Seal };

  /* ---------- one loop for the whole app ---------- */
  const it = [], noop = {};
  let raf = 0, last = 0, pace = .016, t = 0, slow = 0, frame = 0, pond = null, sky = null, box = null, gap = 16, calm = 0;
  /* level 0: everything; 1..3: a weaker phone draws the small scenes less often and the water a little softer */
  let level = 0; try { level = Math.min(3, +localStorage.getItem('koi:fx33') - 1 || 0); if (level < 0) level = 0; } catch (e) { }
  const seen = (cv) => cv.isConnected && cv.offsetWidth > 0;
  function add(cv) {
    const W = cv.offsetWidth, H = cv.offsetHeight, d = Math.min(W * H > 5e5 ? 1.5 : 2, Math.max(1.5, devicePixelRatio || 1)); if (!W || !H || !MAKE[cv.dataset.fx]) return;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); const api = { tick: () => tick(0) }; it.push({ cv, W, H, d, c: cv.getContext('2d'), api, n: it.length, fx: MAKE[cv.dataset.fx](cv, cv.parentElement, api) }); cv.__fx = api; const o = it[it.length - 1], q = (NEED[cv.dataset.fx] || (() => []))(o); if (q.every((n) => pics[n] && ok(pics[n]))) { o.shown = 1; o.c.setTransform(d, 0, 0, d, 0, 0); o.fx.draw(o.c, t, 0, [0, H]); cv.style.transition = 'none'; cv.classList.add('fxw', 'fxon'); } else cv.classList.add('fxw');
  }
  function scan() {
    for (let i = it.length - 1; i >= 0; i--) { const o = it[i]; if (!o.cv.isConnected || (seen(o.cv) && (Math.abs(o.cv.offsetWidth - o.W) > 1 || Math.abs(o.cv.offsetHeight - o.H) > 1))) { if (o.fx.stop) o.fx.stop(); it.splice(i, 1); o.cv.__fx = null; } }
    for (const cv of document.querySelectorAll('canvas[data-fx]')) if (!cv.__fx && seen(cv)) add(cv);
    if (mq.matches) still();
  }
  const still = () => { while (ready.length) unpack(); tick(0); };
  const NEED = { wide: (o) => [land(o.cv.dataset.i)], stamp: (o) => ['g' + String(o.cv.dataset.i).padStart(2, '0')], natal: () => ['g22', 'wheel'], ts: () => ['b28'], book: () => ['book'], star: () => ['cday'] };
  function tick(dt) {
    t += dt; frame++; const deep = document.body.classList.contains('medfull'), every = dt ? [2, 2, 3, 4][level] : 1;
    if (box && !deep) {
      if (sky && sky.v !== 'hidden') { sky.fx.draw(t, dt); sky.once = sky.fx.once; }
      if (pond && (level < 2 || frame % 2 || !dt)) { pond.c.setTransform(pond.d, 0, 0, pond.d, 0, 0); const q = level < 2 ? dt : dt * 2; pond.fx.draw(pond.c, t, q, [0, pond.H]); if (sky) { sky.a = dt ? mix(sky.a === undefined ? sky.o : sky.a, sky.o, Math.min(1, q * 9)) : sky.o; sky.fx.over(pond.c, t, q, sky.y || 0, sky.a); } }
    }
    for (const o of it) {
      o.dt = (o.dt || 0) + dt; if (o.shown && dt && (frame + o.n) % every) continue;
      const r = o.cv.getBoundingClientRect(); if (r.width < 1 || r.bottom < -40 || r.top > innerHeight + 40 || r.right < 0 || r.left > innerWidth) continue;
      o.c.setTransform(o.d, 0, 0, o.d, 0, 0); o.fx.draw(o.c, t, o.dt, [0, o.H]); o.dt = 0;
      if (!o.shown) { const q = (NEED[o.cv.dataset.fx] || (() => []))(o); if (q.every((n) => pics[n] && ok(pics[n]))) { o.shown = 1; o.cv.classList.add('fxon'); } }
    }
  }
  let boot = document.getElementById('boot'), lazy = 0; if (boot && boot.style.display === 'none') boot = null;
  const loop = (n) => {
    raf = requestAnimationFrame(loop); if (document.hidden) { last = n; return; }
    const g = n - last; last = n; pace = mix(pace, Math.min(.07, Math.max(0, g / 1000) || 0), .3); const dt = pace; const s = performance.now(); if (ready.length) unpack();
    /* the loading screen is up: nobody sees the pond yet, so it is painted only until its first picture stands, then waits */
    if (boot) { if (!boot.isConnected) boot = null; else { if (!window.KoiFX.first && !ready.length && n - lazy > 260) { lazy = n; tick(.016); } return; } }
    tick(dt); slow = mix(slow, performance.now() - s, .05);
    /* too slow for two seconds: step down one level and remember it */
    if (g < 400 && !ready.length && !busy && n > 6000) { gap = mix(gap, g, .04); calm = gap > 25 ? calm + g : 0; if (calm > 2000 && level < 3) { level++; calm = 0; gap = 16; try { localStorage.setItem('koi:fx33', level); } catch (e) { } refit(); if (level === 2 && sky) { sky.fx.stop(); sky.fx = Scene(sky.cv); } } }
  };
  const go = () => { cancelAnimationFrame(raf); last = performance.now(); if (mq.matches) still(); else raf = requestAnimationFrame(loop); };
  const refit = () => { const o = pond, d = level > 2 ? .85 : level > 1 ? 1 : 1.25; if (o && o.d > d) { o.d = d; o.cv.width = Math.round(o.cv.offsetWidth * d); o.cv.height = Math.round(o.cv.offsetHeight * d); } };
  /* the pond behind the page: host = { pond, sky, top(), cards(), dry(), scroll() } */
  function water(host) {
    box = host; const vw = innerWidth, vh = innerHeight, big = vw > 640, d = level > 2 ? .85 : soft() ? 1 : vw * vh > 1.2e6 || level ? 1.25 : Math.min(2, Math.max(1.5, devicePixelRatio || 1));
    host.list = big ? [['kohaku', 196, 30], ['sanke', 176, 27], ['ogon', 150, 35], ['shiro', 164, 28], ['beni', 124, 37], ['plat', 118, 34], ['kohaku', 150, 30], ['ogon', 120, 33]] : [['kohaku', 134, 27], ['ogon', 106, 32], ['shiro', 114, 26], ['beni', 84, 34], ['sanke', 118, 25]];
    host.list = host.list.map(([k, L, v]) => [k, L, 0, vh + 30, v]);
    const p = host.pond; p.width = Math.round(vw * d); p.height = Math.round(vh * d); pond = { cv: p, c: p.getContext('2d'), W: vw, H: vh, d, fx: Pond(p, host) };
    const s = host.sky; s.style.height = (big ? 773 * Math.max(vw / 1440, .66) : 780 * vw / 390) + 'px'; const k0 = big + '/' + vw; if (!sky || sky.key !== k0) { if (sky) sky.fx.stop(); sky = { cv: s, key: k0, o: sky ? sky.o : 1, fx: Scene(s) }; }
    if (mq.matches) still();
  }
  addEventListener('pointerdown', (e) => { if (!pond || !e.target.closest || e.target.closest('button,a,input,label,select,textarea,header,nav,.sheet,.rwrap,.modal,.v13m,.lines,#koiPay')) return; pond.fx.tap(e.clientX, e.clientY); });
  mq.addEventListener('change', go);
  window.KoiFX = { scan, water, go, words: ['', ''], map() { if (pond) pond.fx.map(); }, tap(x, y) { if (pond) pond.fx.tap(x, y); }, top(v) { if (pond) pond.fx.top = v; }, sky(o, y) { if (!sky) return; sky.o = o; if (o > .01 && y !== undefined) sky.y = y; clearTimeout(sky.h); const set = (v) => { if (sky.v !== v) { sky.v = v; sky.cv.style.visibility = v; } }; if (o > .01) set(''); else if (sky.v === undefined) set('hidden'); else sky.h = setTimeout(() => set('hidden'), 560); }, get items() { return it; }, get fish() { return pond && pond.fx.fish; }, get ms() { return slow; }, get level() { return level; }, get first() { return (!sky || sky.o < .01 || sky.once) && (!pond || pond.fx.fish.every((f) => ok(pic(f.k + '_b')))); }, pic, tick };
})();
