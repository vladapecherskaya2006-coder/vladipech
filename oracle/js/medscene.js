/* Koi Oracle — animated meditation scenes (canvas, symbolic silhouettes) */
(function () {
  let raf = 0, cv = null, ctx = null, theme = 'sleep', t0 = 0, W = 0, H = 0, DPR = 1, stars = [], parts = [];
  const TAU = Math.PI * 2, R = Math.random;
  const PAL = {
    sleep: ['#0d0a1f', '#1d1440', '#f6ecde'], women: ['#120716', '#3a1230', '#ffe9c8'], roots: ['#0e0b08', '#2a1a0e', '#e7b86a'],
    energy: ['#3a0a06', '#c2410c', '#ffd27a'], sound: ['#12081a', '#2b1238', '#f3d7ff'], gratitude: ['#0b0c22', '#2a1840', '#ffcc7a'],
    anxiety: ['#0c1218', '#1d2b36', '#cfe3ee'], relax: ['#061a24', '#0f3a4a', '#d6f3f5'], mantra: ['#1a0610', '#4a0f1e', '#ffd9a8'],
    emotions: ['#16202c', '#55657a', '#f2f4f8'], inner: ['#0b0706', '#2a150c', '#ffcf8a'], decision: ['#140d1e', '#3b2a4a', '#f2dcc0'],
    abundance: ['#1a0d03', '#4a2a06', '#ffd56a'], love: ['#24060f', '#6a1430', '#ffc2d1']
  };
  function size() {
    if (!cv) return; DPR = Math.min(2, window.devicePixelRatio || 1);
    const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    stars = Array.from({ length: 60 }, () => ({ x: R() * W, y: R() * H * 0.6, r: R() * 1.2 + 0.2, p: R() * TAU }));
    parts = Array.from({ length: 40 }, () => ({ x: R() * W, y: R() * H, v: 0.2 + R() * 0.6, p: R() * TAU, s: R() }));
  }
  const bg = (a, b) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  const starsDraw = (t, c) => { stars.forEach(s => { ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 1.3 + s.p); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill(); }); ctx.globalAlpha = 1; };
  const glow = (x, y, r, c, a = 1) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; };
  const moon = (x, y, r, c) => { glow(x, y, r * 3.2, 'rgba(255,240,220,0.35)'); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
  function tree(x, base, h, c) {
    ctx.fillStyle = c; ctx.fillRect(x - h * 0.03, base - h * 0.55, h * 0.06, h * 0.55);
    [[0, 0.62, 0.26], [-0.12, 0.5, 0.2], [0.12, 0.48, 0.2], [0, 0.78, 0.18]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * h, base - dy * h, r * h, 0, TAU); ctx.fill(); });
  }
  function woman(x, y, s, t, ph, c) { // symbolic silhouette with long hair and dress, arms swaying
    ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineCap = 'round';
    const sw = Math.sin(t * 0.9 + ph);
    ctx.beginPath(); ctx.arc(x, y - 46 * s, 7 * s, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 7 * s, y - 48 * s); ctx.quadraticCurveTo(x - 10 * s, y - 30 * s, x - 6 * s, y - 22 * s); ctx.lineTo(x + 6 * s, y - 22 * s); ctx.quadraticCurveTo(x + 10 * s, y - 30 * s, x + 7 * s, y - 48 * s); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 5 * s, y - 38 * s); ctx.lineTo(x + 5 * s, y - 38 * s); ctx.lineTo(x + 15 * s + sw * 2 * s, y); ctx.lineTo(x - 15 * s - sw * 2 * s, y); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 2.6 * s;
    [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(x + d * 4 * s, y - 36 * s); ctx.quadraticCurveTo(x + d * 14 * s, y - 44 * s - sw * 6 * s, x + d * 18 * s, y - 58 * s - sw * 8 * s); ctx.stroke(); });
  }
  function fire(x, y, s, t) {
    glow(x, y - 10 * s, 70 * s, 'rgba(255,160,60,0.55)');
    for (let i = 0; i < 3; i++) { const f = Math.sin(t * 7 + i * 2) * 3 * s; ctx.fillStyle = ['#ff7a1a', '#ffb347', '#fff1b0'][i]; ctx.beginPath(); ctx.moveTo(x - (14 - i * 4) * s, y); ctx.quadraticCurveTo(x + f, y - (40 - i * 9) * s, x + (14 - i * 4) * s, y); ctx.fill(); }
  }
  const D = {
    sleep(t, P) { bg(P[0], P[1]); starsDraw(t, P[2]); moon(W * 0.72, H * 0.22, 18, P[2]);
      ctx.fillStyle = 'rgba(10,6,30,0.85)'; ctx.fillRect(0, H * 0.62, W, H);
      for (let i = 0; i < 6; i++) { ctx.globalAlpha = 0.5 - i * 0.07; ctx.fillStyle = P[2]; ctx.fillRect(W * 0.72 - 20 + Math.sin(t + i) * 6, H * 0.66 + i * 9, 40 - i * 4, 2); } ctx.globalAlpha = 1;
      for (let k = 0; k < 2; k++) { const a = t * 0.25 + k * Math.PI, x = W * 0.5 + Math.cos(a) * W * 0.28, y = H * 0.82 + Math.sin(a) * H * 0.07; ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI / 2); ctx.fillStyle = k ? '#ffd27a' : '#e8452c'; ctx.beginPath(); ctx.ellipse(0, 0, 14, 5, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(-22, -5 + Math.sin(t * 6) * 2); ctx.lineTo(-22, 5 + Math.sin(t * 6) * 2); ctx.fill(); ctx.restore(); } },
    women(t, P) { bg(P[0], P[1]); starsDraw(t, P[2]); moon(W * 0.5, H * 0.24, 26, P[2]);
      [0.04, 0.13, 0.87, 0.96].forEach((x, i) => tree(x * W, H * 0.8, H * (0.75 + (i % 2) * 0.12), '#07030b'));
      [0.22, 0.78].forEach((x, i) => tree(x * W, H * 0.8, H * 0.5, '#0d0612'));
      const gg = ctx.createLinearGradient(0, H * 0.76, 0, H); gg.addColorStop(0, '#3a1636'); gg.addColorStop(1, '#1a0a1c'); ctx.fillStyle = gg; ctx.fillRect(0, H * 0.78, W, H);
      const cx = W * 0.5, cy = H * 0.93; glow(cx, cy - 20, W * 0.45, 'rgba(255,150,70,0.25)'); fire(cx, cy, 0.8, t);
      [-2.1, -1.05, 1.05, 2.1].forEach((o, i) => woman(cx + o * W * 0.105, cy + 2, 0.95, t, i * 1.3, '#050208'));
      parts.slice(0, 18).forEach(p => { p.y -= p.v * 0.8; if (p.y < H * 0.35) { p.y = cy - 10; p.x = cx + (R() - 0.5) * 30; } ctx.globalAlpha = 0.85; ctx.fillStyle = '#ffb347'; ctx.fillRect(p.x + Math.sin(t * 2 + p.p) * 6, p.y, 1.6, 1.6); }); ctx.globalAlpha = 1; },
    roots(t, P) { bg(P[0], '#140c06'); const g = H * 0.55; ctx.fillStyle = '#1e140a'; ctx.fillRect(0, g, W, H);
      ctx.strokeStyle = 'rgba(231,184,106,0.35)'; ctx.lineWidth = 1.5; const rts = 9;
      for (let i = 0; i < rts; i++) { const a = (i / (rts - 1) - 0.5) * 2.4; ctx.beginPath(); ctx.moveTo(W / 2, g); ctx.bezierCurveTo(W / 2 + a * 40, g + 30, W / 2 + a * 110, g + 60, W / 2 + a * 150, H); ctx.stroke();
        const u = (t * 0.25 + i * 0.13) % 1, x = W / 2 + a * 150 * (1 - u) * 1 * (1 - u * 0) , y = H - (H - g) * u; glow(W / 2 + (x - W / 2) * (1 - u) , y, 10, 'rgba(255,210,120,0.9)'); }
      tree(W / 2, g, H * 0.6, '#08050200'); ctx.fillStyle = '#0a0603'; ctx.fillRect(W / 2 - 6, g - H * 0.35, 12, H * 0.35); [[0, 0.48, 0.2], [-0.13, 0.38, 0.16], [0.13, 0.38, 0.16], [0, 0.6, 0.14]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(W / 2 + dx * H, g - dy * H, r * H, 0, TAU); ctx.fill(); });
      glow(W / 2, g - H * 0.45, H * 0.35, 'rgba(231,184,106,0.18)'); },
    energy(t, P) { bg('#2a0705', '#7a2208'); const cx = W / 2, cy = H * 0.72;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.08); for (let i = 0; i < 24; i++) { ctx.rotate(TAU / 24); ctx.fillStyle = 'rgba(255,210,122,0.12)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, -14); ctx.lineTo(W, 14); ctx.fill(); } ctx.restore();
      glow(cx, cy, 120 + Math.sin(t) * 8, 'rgba(255,200,90,0.7)'); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(cx, cy, 36 + Math.sin(t * 1.2) * 2, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2a0705'; ctx.fillRect(0, H * 0.8, W, H); },
    sound(t, P) { bg(P[0], P[1]); const cx = W / 2, cy = H * 0.82;
      for (let i = 0; i < 7; i++) { const r = ((t * 30 + i * 40) % 280); ctx.strokeStyle = `rgba(243,215,255,${Math.max(0, 0.5 - r / 560)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy - 10, r, r * 0.45, 0, Math.PI, TAU); ctx.stroke(); }
      ctx.fillStyle = '#c9a26b'; ctx.beginPath(); ctx.ellipse(cx, cy - 10, 48, 10, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(cx - 48, cy - 10); ctx.quadraticCurveTo(cx, cy + 40, cx + 48, cy - 10); ctx.fill(); glow(cx, cy - 10, 70, 'rgba(255,220,160,0.25)'); },
    gratitude(t, P) { bg(P[0], P[1]); starsDraw(t, '#fff'); ctx.fillStyle = 'rgba(8,8,26,0.9)'; ctx.fillRect(0, H * 0.78, W, H);
      parts.slice(0, 14).forEach((p, i) => { p.y -= p.v * 0.35; if (p.y < -20) { p.y = H * 0.8; p.x = R() * W; } const x = p.x + Math.sin(t * 0.6 + p.p) * 10, s = 0.7 + p.s * 0.6; glow(x, p.y, 26 * s, 'rgba(255,190,90,0.45)'); ctx.fillStyle = '#ffcc7a'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - 6 * s, p.y - 8 * s, 12 * s, 16 * s, 4 * s) : ctx.rect(x - 6 * s, p.y - 8 * s, 12 * s, 16 * s); ctx.fill(); ctx.globalAlpha = 0.25; ctx.fillRect(x - 5 * s, H * 0.8 + (H * 0.8 - p.y) * 0.1, 10 * s, 3); ctx.globalAlpha = 1; }); },
    anxiety(t, P) { bg(P[0], P[1]); ctx.fillStyle = '#0a1015'; ctx.fillRect(0, H * 0.7, W, H);
      ctx.strokeStyle = 'rgba(207,227,238,0.35)'; ctx.lineWidth = 1; parts.forEach(p => { p.y += p.v * 5; if (p.y > H * 0.7) { p.y = -10; p.x = R() * W; } ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 2, p.y + 10); ctx.stroke(); });
      for (let i = 0; i < 5; i++) { const r = ((t * 14 + i * 22) % 60), x = ((i * 97) % W), y = H * 0.78 + (i % 3) * 14; ctx.strokeStyle = `rgba(207,227,238,${0.5 - r / 120})`; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.3, 0, 0, TAU); ctx.stroke(); } },
    relax(t, P) { bg(P[0], P[1]); for (let k = 0; k < 4; k++) { ctx.fillStyle = `rgba(214,243,245,${0.08 + k * 0.05})`; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 8) ctx.lineTo(x, H * (0.55 + k * 0.1) + Math.sin(x / 60 + t * (0.5 + k * 0.15) + k) * 8 * (1 + Math.sin(t * 0.4) * 0.5)); ctx.lineTo(W, H); ctx.fill(); } glow(W * 0.5, H * 0.3, 60, 'rgba(255,255,255,0.15)'); },
    mantra(t, P) { bg(P[0], P[1]); const cx = W / 2, cy = H * 0.62, br = (Math.sin(t * TAU / 8) + 1) / 2;
      for (let i = 0; i < 3; i++) { ctx.strokeStyle = `rgba(255,217,168,${0.35 - i * 0.1})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy - 20, 40 + br * 40 + i * 18, 0, TAU); ctx.stroke(); }
      for (let i = 0; i < 8; i++) { ctx.save(); ctx.translate(cx, cy + 20); ctx.rotate((i - 3.5) * 0.3); ctx.fillStyle = i % 2 ? '#f2a9b8' : '#ffd9e0'; ctx.beginPath(); ctx.ellipse(0, -26, 10, 28, 0, 0, TAU); ctx.fill(); ctx.restore(); }
      glow(cx, cy - 20, 50 + br * 30, 'rgba(255,230,190,0.35)'); },
    emotions(t, P) { bg('#5d7a99', '#1c2836'); parts.slice(0, 7).forEach((p, i) => { p.x += p.v * 0.4; if (p.x > W + 80) p.x = -80; const y = 30 + (i * 37) % (H * 0.6); ctx.fillStyle = `rgba(242,244,248,${0.25 + p.s * 0.4})`; [0, 22, 44, 14, 30].forEach((dx, j) => { ctx.beginPath(); ctx.arc(p.x + dx, y + (j > 2 ? -12 : 0), 18 + (j % 2) * 6, 0, TAU); ctx.fill(); }); }); },
    inner(t, P) { bg(P[0], P[1]); starsDraw(t, '#ffe7c0'); const cx = W * 0.58, cy = H * 0.85; fire(cx, cy, 1, t);
      ctx.fillStyle = '#050302'; ctx.beginPath(); ctx.arc(cx - 70, cy - 46, 10, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(cx - 90, cy); ctx.quadraticCurveTo(cx - 70, cy - 60, cx - 50, cy); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 70, cy - 46, 10, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(cx + 50, cy); ctx.quadraticCurveTo(cx + 70, cy - 60, cx + 90, cy); ctx.fill(); ctx.fillRect(0, cy, W, H); },
    decision(t, P) { bg(P[0], P[1]); starsDraw(t, P[2]); ctx.fillStyle = '#2a1e38'; ctx.beginPath(); ctx.moveTo(0, H * 0.6); [[0.15, 0.35], [0.3, 0.55], [0.45, 0.3], [0.62, 0.5], [0.8, 0.28], [1, 0.52]].forEach(([x, y]) => ctx.lineTo(x * W, y * H)); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
      ctx.fillStyle = '#120b19'; ctx.fillRect(0, H * 0.7, W, H); ctx.strokeStyle = '#f2dcc0'; ctx.lineWidth = 3; [-1, 1].forEach(d => { ctx.globalAlpha = 0.55 + 0.25 * Math.sin(t + d); ctx.beginPath(); ctx.moveTo(W / 2, H); ctx.quadraticCurveTo(W / 2 + d * 20, H * 0.82, W / 2 + d * W * 0.3, H * 0.66); ctx.stroke(); }); ctx.globalAlpha = 1; },
    abundance(t, P) { bg(P[0], P[1]); parts.forEach(p => { p.y += p.v * 1.4; if (p.y > H) { p.y = -5; p.x = W / 2 + (R() - 0.5) * W * 0.5; } const x = p.x + Math.sin(t + p.p) * 8; glow(x, p.y, 6, 'rgba(255,213,106,0.9)'); }); glow(W / 2, H * 0.9, 120, 'rgba(255,200,80,0.35)'); },
    love(t, P) { bg(P[0], P[1]); const cx = W / 2, cy = H * 0.55, s = 1 + Math.sin(t * 1.6) * 0.06; glow(cx, cy, 120 * s, 'rgba(255,150,180,0.45)');
      ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.fillStyle = '#ffb6c8'; ctx.beginPath(); ctx.moveTo(0, 22); ctx.bezierCurveTo(-46, -8, -22, -46, 0, -20); ctx.bezierCurveTo(22, -46, 46, -8, 0, 22); ctx.fill(); ctx.restore();
      parts.slice(0, 16).forEach(p => { p.y += p.v * 0.6; if (p.y > H) { p.y = -8; p.x = R() * W; } ctx.fillStyle = 'rgba(255,194,209,0.7)'; ctx.beginPath(); ctx.ellipse(p.x + Math.sin(t + p.p) * 12, p.y, 4, 2.4, t + p.p, 0, TAU); ctx.fill(); }); }
  };
  function frame(now) { if (!cv || !cv.isConnected) return stop(); const t = Math.max(0, (now - t0) / 1000), P = PAL[theme] || PAL.sleep; (D[theme] || D.sleep)(t, P); raf = requestAnimationFrame(frame); }
  function start(canvas, th) { stop(); cv = canvas; ctx = cv.getContext('2d'); theme = th; size(); t0 = performance.now(); raf = requestAnimationFrame(frame); window.addEventListener('resize', size); }
  function stop() { cancelAnimationFrame(raf); raf = 0; window.removeEventListener('resize', size); }
  window.KoiScene = { start, stop };
})();
