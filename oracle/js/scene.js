/* Alpine char pond — interactive scene
   bg canvas: red water + topographic contour lines + light
   fg canvas: fish (spine physics), shadows, ripples           */
(function () {
  // ---------- small helpers ----------
  function mulberry(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function makeNoise(rand) {
    const P = new Uint8Array(512), G = [];
    for (let i = 0; i < 256; i++) { P[i] = i; const a = rand() * Math.PI * 2; G.push([Math.cos(a), Math.sin(a)]); }
    for (let i = 255; i > 0; i--) { const j = (rand() * (i + 1)) | 0; [P[i], P[j]] = [P[j], P[i]]; }
    for (let i = 0; i < 256; i++) P[i + 256] = P[i];
    const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
    return function (x, y) {
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const X = xi & 255, Y = yi & 255;
      const g = (h, dx, dy) => { const v = G[P[h] ]; return v[0] * dx + v[1] * dy; };
      const aa = P[X + P[Y]], ab = P[X + P[Y + 1]], ba = P[X + 1 + P[Y]], bb = P[X + 1 + P[Y + 1]];
      const u = fade(xf), v = fade(yf);
      const x1 = g(aa, xf, yf) + u * (g(ba, xf - 1, yf) - g(aa, xf, yf));
      const x2 = g(ab, xf, yf - 1) + u * (g(bb, xf - 1, yf - 1) - g(ab, xf, yf - 1));
      return x1 + v * (x2 - x1);
    };
  }
  const TAU = Math.PI * 2;
  const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };

  // ---------- palette ----------
  const PAL = {
    redCore: '#b3111b', redEdge: '#5a050a',
    topo: 'rgba(255,226,214,', back: '#22383a', back2: '#35544f',
    side: '#e9dcc4', belly: '#ee6a2c', fin: 'rgba(240,96,44,0.78)', finEdge: 'rgba(255,246,236,0.9)',
    spot: 'rgba(250,240,222,0.85)'
  };

  function createScene(bg, fg, opts) {
    opts = opts || {};
    const seed = opts.seed || 7;
    const rand = mulberry(seed);
    const noise = makeNoise(mulberry(seed * 13 + 1));
    const bctx = bg.getContext('2d'), fctx = fg.getContext('2d');
    let W = 100, H = 100, S = 1, unit = 1; // logical size, pixel scale, size unit
    let topo = null;
    const fish = [], ripples = [];
    const pointer = { x: 0, y: 0, px: 0, py: 0, active: false, speed: 0, lastRipple: 0 };
    let time = 0;
    let debug = 0; // 0..1 debug overlay alpha
    const lights = [0, 1, 2].map(i => ({ ph: rand() * TAU, r: 0.35 + rand() * 0.25, sp: 0.05 + rand() * 0.05 }));

    // ---------- fish ----------
    function makeFish(i, n) {
      const L = unit * (0.75 + rand() * 0.55) * (opts.fishScale || 1);
      const N = 16;
      const f = {
        L, N, seg: L / N, pts: [], ang: rand() * TAU, speed: 0, base: 0.32 + rand() * 0.18,
        burst: 0, phase: rand() * TAU, wander: rand() * TAU, depth: 0.55 + rand() * 0.45,
        id: i, spots: [], spr: (opts.sprites && opts.sprites.length) ? opts.sprites[i % opts.sprites.length] : null
      };
      const x = W * (0.12 + rand() * 0.76), y = H * (0.12 + rand() * 0.76);
      for (let k = 0; k < N; k++) f.pts.push({ x: x - Math.cos(f.ang) * f.seg * k, y: y - Math.sin(f.ang) * f.seg * k });
      for (let s = 0; s < 22; s++) f.spots.push({ t: 0.12 + rand() * 0.72, o: (rand() * 2 - 1), r: 0.010 + rand() * 0.013, orange: rand() < 0.28 });
      return f;
    }

    function resize(w, h, pixelScale) {
      W = w; H = h; S = pixelScale || 1;
      [bg, fg].forEach(c => { c.width = Math.round(W * S); c.height = Math.round(H * S); });
      unit = Math.max(150, Math.min(W, H) * (opts.unitFactor || 0.26));
      buildTopo();
      const n = opts.fishCount || 7;
      if (fish.length === 0) for (let i = 0; i < n; i++) fish.push(makeFish(i, n));
      else fish.forEach(f => f.pts.forEach(p => { p.x = Math.min(Math.max(p.x, 0), W); p.y = Math.min(Math.max(p.y, 0), H); }));
    }

    // ---------- topographic contour map (marching squares) ----------
    function buildTopo() {
      const m = 60;
      const tw = Math.round((W + m * 2) * S), th = Math.round((H + m * 2) * S);
      topo = document.createElement('canvas'); topo.width = tw; topo.height = th;
      const c = topo.getContext('2d');
      const step = Math.max(5, Math.round(7 * S));
      const cols = Math.ceil(tw / step) + 1, rows = Math.ceil(th / step) + 1;
      const sc = 1 / (Math.min(W, H) * S * 0.42);
      const F = new Float32Array(cols * rows);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = i * step * sc, y = j * step * sc;
        let v = noise(x, y) * 1.0 + noise(x * 2.1 + 5, y * 2.1 + 3) * 0.45 + noise(x * 4.3 + 9, y * 4.3 + 1) * 0.18;
        F[j * cols + i] = v;
      }
      const levels = 26;
      for (let L = 0; L < levels; L++) {
        const iso = -0.9 + L * (1.8 / levels);
        const major = L % 5 === 0;
        c.strokeStyle = PAL.topo + (major ? 0.20 : 0.095) + ')';
        c.lineWidth = (major ? 1.6 : 1) * S;
        c.beginPath();
        for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
          const a = F[j * cols + i], b = F[j * cols + i + 1], d = F[(j + 1) * cols + i], e = F[(j + 1) * cols + i + 1];
          let idx = (a > iso ? 8 : 0) | (b > iso ? 4 : 0) | (e > iso ? 2 : 0) | (d > iso ? 1 : 0);
          if (idx === 0 || idx === 15) continue;
          const x0 = i * step, y0 = j * step;
          const top = [x0 + step * (iso - a) / (b - a), y0];
          const right = [x0 + step, y0 + step * (iso - b) / (e - b)];
          const bottom = [x0 + step * (iso - d) / (e - d), y0 + step];
          const left = [x0, y0 + step * (iso - a) / (d - a)];
          const seg = (p, q) => { c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); };
          switch (idx) {
            case 1: case 14: seg(left, bottom); break;
            case 2: case 13: seg(bottom, right); break;
            case 3: case 12: seg(left, right); break;
            case 4: case 11: seg(top, right); break;
            case 5: seg(left, top); seg(bottom, right); break;
            case 6: case 9: seg(top, bottom); break;
            case 7: case 8: seg(left, top); break;
            case 10: seg(top, right); seg(left, bottom); break;
          }
        }
        c.stroke();
      }
      topo._m = m;
    }

    // ---------- input ----------
    function pointerMove(x, y) {
      if (!pointer.active) { pointer.px = x; pointer.py = y; }
      pointer.active = true; pointer.x = x; pointer.y = y;
    }
    function pointerLeave() { pointer.active = false; }
    function pointerDown(x, y) {
      pointerMove(x, y);
      ripples.push({ x, y, r: 0, life: 0, max: 1.9, big: true });
      ripples.push({ x, y, r: 0, life: -0.18, max: 1.9, big: true });
      fish.forEach(f => {
        const h = f.pts[0], dx = h.x - x, dy = h.y - y, d = Math.hypot(dx, dy);
        if (d < unit * 3.2) { f.burst = 1; f.flee = Math.atan2(dy, dx); f.fleeT = 1.1; }
      });
    }

    // ---------- simulation ----------
    function step(dt) {
      time += dt;
      // pointer speed + small trail ripples
      const pd = Math.hypot(pointer.x - pointer.px, pointer.y - pointer.py);
      pointer.speed = pointer.speed * 0.85 + (pd / Math.max(dt, 1e-3)) * 0.15;
      if (pointer.active && pd > 0) {
        pointer.lastRipple += pd;
        if (pointer.lastRipple > unit * 0.55) { pointer.lastRipple = 0; ripples.push({ x: pointer.x, y: pointer.y, r: 0, life: 0, max: 1.1, big: false }); }
      }
      pointer.px = pointer.x; pointer.py = pointer.y;
      // fish lose interest in a cursor that just sits still, so they spread over the whole pond again
      pointer.still = pd > 0.5 ? 0 : (pointer.still || 0) + dt;
      const curious = pointer.still < 1.5 ? 1 : Math.max(0, 1 - (pointer.still - 1.5) / 1.5);

      for (const f of fish) {
        const h = f.pts[0];
        let desired = f.ang;
        // wander
        f.wander += (noise(time * 0.15 + f.id * 10, f.id) * 2.2) * dt;
        desired = f.wander;
        let turn = 1.3;
        // edges
        const m = unit * 0.9;
        let ex = 0, ey = 0;
        if (h.x < m) ex = 1; else if (h.x > W - m) ex = -1;
        if (h.y < m) ey = 1; else if (h.y > H - m) ey = -1;
        if (ex || ey) { desired = Math.atan2(ey, ex); turn = 2.2; f.wander = f.ang + angDiff(f.ang, desired) * 0.5; }
        // separation
        for (const o of fish) if (o !== f) {
          const dx = h.x - o.pts[0].x, dy = h.y - o.pts[0].y, d = Math.hypot(dx, dy);
          if (d < unit * 0.7) { desired = f.ang + angDiff(f.ang, Math.atan2(dy, dx)) * 0.6; turn = 1.8; }
        }
        // pointer curiosity
        let attract = 0;
        if (f.bored > 0) f.bored -= dt;
        if (pointer.active && curious > 0 && !(f.bored > 0) && !(f.fleeT > 0)) {
          const dx = pointer.x - h.x, dy = pointer.y - h.y, d = Math.hypot(dx, dy);
          if (d < unit * 3.4) {
            const orbit = unit * 0.45 + f.id % 3 * unit * 0.18;
            let a = Math.atan2(dy, dx);
            if (d < orbit) a += Math.PI * 0.5 * (f.id % 2 ? 1 : -1);
            desired = a; turn = 2.0 * curious; attract = (1 - d / (unit * 3.4)) * curious;
            f.cur = (f.cur || 0) + dt; if (f.cur > 4 + f.id % 3) { f.cur = 0; f.bored = 5 + f.id % 4; f.wander = f.ang + Math.PI * (0.6 + 0.2 * (f.id % 3)); }
          }
        }
        // flee
        if (f.fleeT > 0) { f.fleeT -= dt; desired = f.flee; turn = 5.0; }
        // undulation
        const spd = f.speed;
        f.phase += dt * (3.2 + spd / unit * 7);
        const wig = Math.sin(f.phase) * (0.32 + f.burst * 0.5) * dt * (2.0 + spd / unit * 3);
        const dA = angDiff(f.ang, desired);
        f.ang += Math.max(-turn * dt, Math.min(turn * dt, dA)) + wig;
        f.burst = Math.max(0, f.burst - dt * 0.9);
        const target = unit * (f.base + attract * 0.35 + f.burst * 2.6);
        f.speed += (target - f.speed) * Math.min(1, dt * 2.5);
        h.x += Math.cos(f.ang) * f.speed * dt;
        h.y += Math.sin(f.ang) * f.speed * dt;
        // follow-the-leader spine with stiffness
        for (let k = 1; k < f.N; k++) {
          const a = f.pts[k - 1], b = f.pts[k];
          let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
          // limit bend
          if (k > 1) {
            const p = f.pts[k - 2];
            const prevA = Math.atan2(a.y - p.y, a.x - p.x);
            let curA = Math.atan2(dy, dx);
            const maxBend = 0.15;
            const db = angDiff(prevA, curA);
            if (Math.abs(db) > maxBend) { curA = prevA + Math.sign(db) * maxBend; dx = Math.cos(curA) * d; dy = Math.sin(curA) * d; }
          }
          b.x = a.x + dx / d * f.seg; b.y = a.y + dy / d * f.seg;
        }
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]; r.life += dt;
        if (r.life > r.max) ripples.splice(i, 1);
      }
    }

    // ---------- rendering ----------
    function widthAt(t) {
      // top-down char silhouette: rounded snout, widest ~0.22, slim peduncle
      const tt = 0.035 + t * 0.965;
      return Math.pow(Math.sin(Math.PI * Math.pow(tt, 0.58)), 0.85) * (1 - 0.5 * t) * 0.13;
    }
    function outline(f, scaleW) {
      const P = f.pts, n = P.length, left = [], right = [];
      for (let k = 0; k < n; k++) {
        const a = P[Math.max(0, k - 1)], b = P[Math.min(n - 1, k + 1)];
        const ang = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2;
        const w = widthAt(k / (n - 1)) * f.L * scaleW;
        left.push([P[k].x + Math.cos(ang) * w, P[k].y + Math.sin(ang) * w]);
        right.push([P[k].x - Math.cos(ang) * w, P[k].y - Math.sin(ang) * w]);
      }
      return { left, right };
    }
    function pathFrom(ctx, o, f) {
      const { left, right } = o, n = left.length;
      const h0 = f.pts[0], h1 = f.pts[1];
      const ha = Math.atan2(h0.y - h1.y, h0.x - h1.x);
      const nose = [h0.x + Math.cos(ha) * f.seg * 0.55, h0.y + Math.sin(ha) * f.seg * 0.55];
      ctx.beginPath();
      ctx.moveTo(nose[0], nose[1]);
      ctx.quadraticCurveTo(left[0][0] + Math.cos(ha) * f.seg * 0.4, left[0][1] + Math.sin(ha) * f.seg * 0.4, left[0][0], left[0][1]);
      for (let k = 1; k < n; k++) { const mx = (left[k - 1][0] + left[k][0]) / 2, my = (left[k - 1][1] + left[k][1]) / 2; ctx.quadraticCurveTo(left[k - 1][0], left[k - 1][1], mx, my); }
      ctx.lineTo(left[n - 1][0], left[n - 1][1]);
      ctx.lineTo(right[n - 1][0], right[n - 1][1]);
      for (let k = n - 2; k >= 0; k--) { const mx = (right[k + 1][0] + right[k][0]) / 2, my = (right[k + 1][1] + right[k][1]) / 2; ctx.quadraticCurveTo(right[k + 1][0], right[k + 1][1], mx, my); }
      ctx.lineTo(right[0][0], right[0][1]);
      ctx.quadraticCurveTo(right[0][0] + Math.cos(ha) * f.seg * 0.4, right[0][1] + Math.sin(ha) * f.seg * 0.4, nose[0], nose[1]);
      ctx.closePath();
    }
    function segAngle(f, k) { const a = f.pts[Math.max(0, k - 1)], b = f.pts[Math.min(f.N - 1, k + 1)]; return Math.atan2(a.y - b.y, a.x - b.x); }

    function drawFins(ctx, f, shadow) {
      const beat = Math.sin(f.phase * 1.0);
      // pectoral fins
      const k = 3, p = f.pts[k], a = segAngle(f, k);
      const w = widthAt(k / (f.N - 1)) * f.L;
      for (const side of [1, -1]) {
        const flap = 0.55 + Math.sin(f.phase * 0.9 + (side > 0 ? 0 : 1.4)) * 0.25;
        const bx = p.x + Math.cos(a + side * Math.PI / 2) * w * 0.8, by = p.y + Math.sin(a + side * Math.PI / 2) * w * 0.8;
        const fa = a + Math.PI + side * (0.95 + flap * 0.5) * -1;
        const len = f.L * 0.21;
        ctx.save(); ctx.translate(bx, by); ctx.rotate(fa + Math.PI);
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(len * 0.55, side * len * 0.38, len, side * len * 0.12);
        ctx.quadraticCurveTo(len * 0.45, -side * len * 0.02, 0, 0);
        if (!shadow) { ctx.fillStyle = PAL.fin; ctx.fill(); ctx.strokeStyle = PAL.finEdge; ctx.lineWidth = 1.2; ctx.stroke(); } else ctx.fill();
        ctx.restore();
      }
      // pelvic small fins
      {
        const k2 = 8, p2 = f.pts[k2], a2 = segAngle(f, k2), w2 = widthAt(k2 / (f.N - 1)) * f.L;
        for (const side of [1, -1]) {
          const bx = p2.x + Math.cos(a2 + side * Math.PI / 2) * w2 * 0.7, by = p2.y + Math.sin(a2 + side * Math.PI / 2) * w2 * 0.7;
          ctx.save(); ctx.translate(bx, by); ctx.rotate(a2 + Math.PI - side * 0.7);
          const len = f.L * 0.08;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.5, side * len * 0.4, len, side * len * 0.15); ctx.quadraticCurveTo(len * 0.5, 0, 0, 0);
          if (!shadow) { ctx.fillStyle = PAL.fin; ctx.fill(); ctx.strokeStyle = PAL.finEdge; ctx.lineWidth = 1; ctx.stroke(); } else ctx.fill();
          ctx.restore();
        }
      }
      // tail (slightly forked)
      const t = f.pts[f.N - 1], ta = segAngle(f, f.N - 1) + Math.PI + beat * 0.35;
      const tl = f.L * 0.24;
      ctx.save(); ctx.translate(t.x, t.y); ctx.rotate(ta);
      ctx.beginPath();
      ctx.moveTo(-f.seg * 0.4, -f.L * 0.012);
      ctx.quadraticCurveTo(tl * 0.45, -tl * 0.18, tl, -tl * 0.42);
      ctx.quadraticCurveTo(tl * 0.72, -tl * 0.08, tl * 0.78, 0);
      ctx.quadraticCurveTo(tl * 0.72, tl * 0.08, tl, tl * 0.42);
      ctx.quadraticCurveTo(tl * 0.45, tl * 0.18, -f.seg * 0.4, f.L * 0.012);
      ctx.closePath();
      if (!shadow) {
        const g = ctx.createLinearGradient(0, 0, tl, 0);
        g.addColorStop(0, 'rgba(60,70,64,0.95)'); g.addColorStop(0.5, PAL.fin); g.addColorStop(1, 'rgba(245,120,70,0.55)');
        ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(255,240,228,0.55)'; ctx.lineWidth = 1; ctx.stroke();
      } else ctx.fill();
      ctx.restore();
      // dorsal fin as thin ridge
      if (!shadow) {
        ctx.beginPath();
        for (let k3 = 5; k3 <= 8; k3++) { const q = f.pts[k3]; k3 === 5 ? ctx.moveTo(q.x, q.y) : ctx.lineTo(q.x, q.y); }
        ctx.strokeStyle = 'rgba(20,32,30,0.9)'; ctx.lineWidth = f.L * 0.018; ctx.lineCap = 'round'; ctx.stroke();
      }
    }

    function drawFish(ctx, f) {
      const o = outline(f, 1);
      // shadow on the lake floor
      const off = unit * 0.16 * f.depth;
      ctx.save();
      ctx.translate(off * 0.8, off);
      ctx.filter = `blur(${Math.round(unit * 0.035 * S)}px)`;
      ctx.fillStyle = 'rgba(52,0,4,0.38)';
      pathFrom(ctx, o, f); ctx.fill(); drawFins(ctx, f, true);
      ctx.restore();
      ctx.filter = 'none';
      // fins under body
      drawFins(ctx, f, false);
      // body sides (cream → orange belly edge)
      pathFrom(ctx, o, f);
      ctx.fillStyle = PAL.side; ctx.fill();
      ctx.save(); ctx.clip();
      // orange flank glow
      ctx.lineJoin = 'round';
      const oo = outline(f, 1.0);
      ctx.strokeStyle = PAL.belly; ctx.lineWidth = f.L * 0.05; ctx.globalAlpha = 0.85;
      pathFrom(ctx, oo, f); ctx.stroke();
      ctx.globalAlpha = 1;
      // dark back
      const ob = outline(f, 0.58);
      pathFrom(ctx, ob, f);
      ctx.fillStyle = PAL.back; ctx.fill();
      // back gradient sheen along spine
      ctx.beginPath(); f.pts.forEach((p, k) => k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
      ctx.strokeStyle = 'rgba(70,104,96,0.55)'; ctx.lineWidth = f.L * 0.03; ctx.lineCap = 'round'; ctx.stroke();
      // spots
      for (const s of f.spots) {
        const fk = s.t * (f.N - 1), k = Math.floor(fk), r = fk - k;
        const a = f.pts[k], b = f.pts[Math.min(f.N - 1, k + 1)];
        const x = a.x + (b.x - a.x) * r, y = a.y + (b.y - a.y) * r;
        const ang = segAngle(f, k) + Math.PI / 2, w = widthAt(s.t) * f.L * 0.85 * s.o;
        ctx.beginPath(); ctx.arc(x + Math.cos(ang) * w, y + Math.sin(ang) * w, s.r * f.L, 0, TAU);
        ctx.fillStyle = s.orange ? 'rgba(255,128,60,0.9)' : PAL.spot; ctx.fill();
      }
      // head darker cap
      const h = f.pts[0], ha = segAngle(f, 0);
      const hg = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, f.L * 0.16);
      hg.addColorStop(0, 'rgba(18,30,30,0.55)'); hg.addColorStop(1, 'rgba(18,30,30,0)');
      ctx.fillStyle = hg; ctx.fillRect(h.x - f.L * 0.2, h.y - f.L * 0.2, f.L * 0.4, f.L * 0.4);
      ctx.restore();
      // eyes
      const e = f.pts[1], ea = segAngle(f, 1), ew = widthAt(1 / (f.N - 1)) * f.L * 0.82;
      for (const side of [1, -1]) {
        const x = e.x + Math.cos(ea + side * Math.PI / 2) * ew, y = e.y + Math.sin(ea + side * Math.PI / 2) * ew;
        ctx.beginPath(); ctx.arc(x, y, f.L * 0.016, 0, TAU); ctx.fillStyle = '#0d1414'; ctx.fill();
        ctx.beginPath(); ctx.arc(x + f.L * 0.004, y - f.L * 0.004, f.L * 0.005, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fill();
      }
      // wet highlight
      ctx.save(); pathFrom(ctx, o, f); ctx.clip();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = f.L * 0.012;
      ctx.beginPath();
      for (let k = 1; k < f.N - 3; k++) { const p = f.pts[k], a = segAngle(f, k) + Math.PI / 2, w = widthAt(k / (f.N - 1)) * f.L * 0.45; k === 1 ? ctx.moveTo(p.x + Math.cos(a) * w, p.y + Math.sin(a) * w) : ctx.lineTo(p.x + Math.cos(a) * w, p.y + Math.sin(a) * w); }
      ctx.stroke(); ctx.restore();
    }


    // ---------- photoreal sprite fish: image sliced along the spine ----------
    function spinePoint(f, t) {
      const fk = t * (f.N - 1), k = Math.min(f.N - 2, Math.floor(fk)), r = fk - k;
      const a = f.pts[k], b = f.pts[k + 1];
      return { x: a.x + (b.x - a.x) * r, y: a.y + (b.y - a.y) * r, ang: Math.atan2(b.y - a.y, b.x - a.x) };
    }
    function drawStrips(ctx, f, img, ox, oy) {
      const M = 34, sw = img.width, sh = img.height;
      const k = f.L / sw;                      // sprite px -> world
      for (let i = 0; i < M; i++) {
        const u0 = i / M, u1 = (i + 1) / M;
        const p = spinePoint(f, (u0 + u1) / 2);
        const sx = u0 * sw, sW = (u1 - u0) * sw;
        ctx.save();
        ctx.translate(p.x + ox, p.y + oy); ctx.rotate(p.ang);
        ctx.drawImage(img, sx, 0, Math.min(sW + 2, sw - sx), sh, -sW * k / 2, -sh * k / 2, (sW + 2) * k, sh * k);
        ctx.restore();
      }
    }
    function drawSpriteFish(ctx, f) {
      const off = unit * 0.17 * f.depth;
      ctx.globalAlpha = 0.55;
      drawStrips(ctx, f, f.spr.shadow, off * 0.8, off);
      ctx.globalAlpha = 1;
      drawStrips(ctx, f, f.spr.img, 0, 0);
    }

    function drawDebug(ctx, f) {
      ctx.save(); ctx.globalAlpha = debug;
      ctx.strokeStyle = 'rgba(120,220,255,0.95)'; ctx.fillStyle = 'rgba(120,220,255,0.95)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); f.pts.forEach((p, k) => k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke();
      f.pts.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 3.2, 0, TAU); ctx.fill(); });
      const h = f.pts[0];
      ctx.strokeStyle = 'rgba(255,255,255,0.95)';
      ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(h.x + Math.cos(f.ang) * f.speed * 0.9, h.y + Math.sin(f.ang) * f.speed * 0.9); ctx.stroke();
      ctx.beginPath(); ctx.setLineDash([4, 5]); ctx.arc(h.x, h.y, f.L * 0.5, 0, TAU); ctx.strokeStyle = 'rgba(120,220,255,0.5)'; ctx.stroke(); ctx.setLineDash([]);
      ctx.font = `600 ${Math.round(unit * 0.075)}px Jost, sans-serif`; ctx.fillStyle = 'rgba(255,255,255,0.95)';
      ctx.fillText(`fish_${f.id}  v=${(f.speed / unit * 100).toFixed(0)}  spine:${f.N}`, h.x + 14, h.y - 14);
      ctx.restore();
    }

    function render() {
      // background
      bctx.setTransform(S, 0, 0, S, 0, 0);
      const g = bctx.createRadialGradient(W * 0.5, H * 0.45, 0, W * 0.5, H * 0.5, Math.hypot(W, H) * 0.62);
      g.addColorStop(0, PAL.redCore); g.addColorStop(0.55, '#a50f18'); g.addColorStop(1, PAL.redEdge);
      bctx.fillStyle = g; bctx.fillRect(0, 0, W, H);
      // drifting light pools
      bctx.globalCompositeOperation = 'screen';
      lights.forEach((l, i) => {
        const x = W * (0.5 + Math.cos(time * l.sp + l.ph) * 0.35), y = H * (0.5 + Math.sin(time * l.sp * 1.3 + l.ph) * 0.3);
        const rr = Math.max(W, H) * l.r;
        const lg = bctx.createRadialGradient(x, y, 0, x, y, rr);
        lg.addColorStop(0, 'rgba(255,90,60,0.16)'); lg.addColorStop(1, 'rgba(255,90,60,0)');
        bctx.fillStyle = lg; bctx.fillRect(0, 0, W, H);
      });
      bctx.globalCompositeOperation = 'source-over';
      // topo with parallax
      if (topo) {
        const m = topo._m;
        const px = pointer.active ? (pointer.x / W - 0.5) * -18 : 0, py = pointer.active ? (pointer.y / H - 0.5) * -18 : 0;
        topoOff.x += (px - topoOff.x) * 0.05; topoOff.y += (py - topoOff.y) * 0.05;
        bctx.setTransform(1, 0, 0, 1, 0, 0);
        bctx.drawImage(topo, Math.round((-m + topoOff.x + Math.sin(time * 0.05) * 6) * S), Math.round((-m + topoOff.y) * S));
      }
      // vignette
      bctx.setTransform(S, 0, 0, S, 0, 0);
      const v = bctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.hypot(W, H) * 0.6);
      v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(30,0,2,0.45)');
      bctx.fillStyle = v; bctx.fillRect(0, 0, W, H);

      // foreground
      fctx.setTransform(1, 0, 0, 1, 0, 0);
      fctx.clearRect(0, 0, fg.width, fg.height);
      fctx.setTransform(S, 0, 0, S, 0, 0);
      const sorted = fish.slice().sort((a, b) => b.depth - a.depth);
      for (const f of sorted) (f.spr ? drawSpriteFish : drawFish)(fctx, f);
      if (debug > 0.01) for (const f of fish) drawDebug(fctx, f);
      // ripples on the surface
      for (const r of ripples) {
        if (r.life < 0) continue;
        const k = r.life / r.max;
        const R = unit * (r.big ? 1.6 : 0.55) * Math.pow(k, 0.6);
        const a = (1 - k) * (r.big ? 0.55 : 0.32);
        fctx.lineWidth = (r.big ? 2.2 : 1.4) * (1 - k * 0.5);
        fctx.strokeStyle = `rgba(255,236,226,${a})`;
        fctx.beginPath(); fctx.arc(r.x, r.y, R, 0, TAU); fctx.stroke();
        fctx.strokeStyle = `rgba(255,236,226,${a * 0.5})`;
        fctx.beginPath(); fctx.arc(r.x, r.y, R * 0.72, 0, TAU); fctx.stroke();
      }
    }
    const topoOff = { x: 0, y: 0 };

    return {
      resize, step, render, pointerMove, pointerDown, pointerLeave,
      setDebug(v) { debug = v; }, get fish() { return fish; }, get unit() { return unit; }
    };
  }
  window.createScene = createScene;
})();
