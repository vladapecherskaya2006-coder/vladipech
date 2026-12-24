/* Koi Oracle — full-screen living meditation scenes.
   A WebGL sky/water/nebula layer + a 2D layer with koi, lanterns, petals, embers, ripples, mandala, constellations
   and a soft breathing halo. Same API as before: KoiScene.start(canvas, theme), KoiScene.stop(). */
(function () {
  const TAU = Math.PI * 2;
  /* theme -> [mode, c1 (deep), c2 (mid), c3 (light), overlay kinds] */
  const TH = {
    sleep:     [0, '#120a09', '#4a241c', '#fff3dc', ['koi', 'stars']],
    women:     [0, '#1a090c', '#6e2c36', '#ffdccf', ['petals', 'koi']],
    gratitude: [0, '#160907', '#5c2517', '#ffd38a', ['lanterns']],
    relax:     [2, '#1f0f0b', '#8a4a38', '#f6dfc4', ['koi', 'motes']],
    anxiety:   [2, '#1d1210', '#6e4a3c', '#f3e2cc', ['rain', 'motes']],
    energy:    [3, '#2a0703', '#c2410c', '#ffe0a0', ['embers']],
    abundance: [3, '#1e0d02', '#9a5a08', '#ffe08a', ['sparkles', 'goldkoi']],
    inner:     [3, '#0d0604', '#5a2a0c', '#ffcf8a', ['flame', 'embers']],
    roots:     [4, '#080503', '#3a210d', '#f2b45a', ['fireflies']],
    mantra:    [1, '#16060a', '#6e1a1a', '#ffd7a0', ['mandala', 'motes']],
    sound:     [1, '#160a09', '#5e2a22', '#f2d3ac', ['ripples', 'motes']],
    emotions:  [1, '#241512', '#8a5f4c', '#f5e6d2', ['rain', 'motes']],
    decision:  [1, '#150b0a', '#54291f', '#f6e3c0', ['constellation']],
    love:      [1, '#1c0708', '#7e2b30', '#ffd6c8', ['petals', 'motes']]
  };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);

  const FS = `precision mediump float;
uniform vec2 uR, uP; uniform float uT, uM, uB, uI; uniform vec3 uC1, uC2, uC3;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
float stars(vec2 uv,float t){vec2 g=uv*vec2(uR.x/uR.y,1.)*90.;vec2 id=floor(g);vec2 f=fract(g)-.5;float r=h(id);
 float s=step(.985,r)*smoothstep(.12,0.,length(f-vec2(h(id+3.)-.5,h(id+7.)-.5)*.5));return s*(.55+.45*sin(t*(1.+r*3.)+r*40.));}
vec3 sky(vec2 uv,float t){vec3 c=mix(uC2,uC1,smoothstep(.15,1.,uv.y));return c;}
vec3 aurora(vec2 p,vec2 uv,float t){vec3 acc=vec3(0.);for(int i=0;i<3;i++){float fi=float(i);
 float y=.78+fi*.055+.05*sin(p.x*1.3+t*.07+fi*2.1)+.04*(fbm(vec2(p.x*1.7+t*.03,fi*3.))-.5);
 float dy=uv.y-y;float band=exp(-abs(dy)*(dy>0.?9.:38.))*smoothstep(.35,.8,fbm(vec2(p.x*4.-t*.06,fi*7.+t*.02)));
 float curtain=pow(.5+.5*sin(p.x*26.+t*.35+fbm(vec2(p.x*3.,t*.05))*7.),2.);
 vec3 c=mix(vec3(1.,.66,.34),vec3(.86,.34,.24),fi*.45); acc+=c*band*(.25+.75*curtain)*(.42-fi*.1);}return acc;}
float shoot(vec2 p,float t,float a){float per=11.;float c=floor(t/per),l=fract(t/per)*per;if(l>1.1)return 0.;
 vec2 s0=vec2((.25+.7*h(vec2(c,1.)))*a,.72+.22*h(vec2(c,2.)));vec2 d=normalize(vec2(-1.,-.38));vec2 hd=s0+d*l*.55;
 vec2 pa=p-hd;float along=dot(pa,-d);float perp=length(pa+d*along);
 float tail=smoothstep(.22,0.,along)*step(0.,along)*smoothstep(.004,0.,perp);float head=smoothstep(.012,0.,length(pa));
 return (tail*.9+head)*smoothstep(1.1,.7,l)*smoothstep(0.,.08,l);}
float rays(vec2 p,vec2 c,float t){vec2 d=p-c;float an=atan(d.y,d.x);float r=length(d);
 float v=pow(n(vec2(an*14.,t*.08))*.65+n(vec2(an*31.+3.,-t*.06))*.35,3.);return v*exp(-r*1.4)*smoothstep(0.,.08,r);}
void main(){
 vec2 uv=gl_FragCoord.xy/uR; float a=uR.x/uR.y; uv+=uP*.012; vec2 p=vec2(uv.x*a,uv.y); float t=uT; vec3 col;
 float br=.92+.08*uB;
 if(uM<.5){ /* night water + moon */
  float hz=.40; vec2 mc=vec2(.5*a,.70); float md=length(p-mc);
  if(uv.y>hz){col=sky(uv,t);col+=stars(uv,t)*(1.-smoothstep(.0,.25,1.-uv.y))*0.+stars(uv,t)*.9;
   float glow=exp(-md*7.)*.22+exp(-md*16.)*.5; col+=uC3*glow*br;
   float disc=smoothstep(.062,.058,md); float cr=fbm((p-mc)*14.); col=mix(col,uC3*(.86+.14*cr),disc);
   float mist=fbm(vec2(p.x*2.+t*.02,uv.y*6.))*smoothstep(hz+.18,hz,uv.y); col+=uC3*mist*.12;
   col+=aurora(p,uv,t)*1.6*smoothstep(hz+.1,hz+.35,uv.y); col+=vec3(1.,.97,.9)*shoot(p,t,a); col+=uC3*smoothstep(.012,.0,abs(md-.09-.012*uB))*.18;
  } else {
   float d=(hz-uv.y); vec2 q=vec2(p.x,hz+d); float w=fbm(vec2(p.x*3.+t*.05,d*28.-t*.6));
   q.x+=(w-.5)*.06*(d*3.+.2); vec2 ruv=vec2(q.x/a,q.y); col=sky(ruv,t)*.55;
   float col2=exp(-abs(q.x-mc.x)*(9.+d*10.))*(1.-d*1.6); float gl=pow(n(vec2(p.x*60.,d*140.-t*3.)),6.)*2.4;
   col+=uC3*col2*(.35+gl)*br; col*=1.-d*.9; col+=uC2*.08*w; col+=aurora(vec2(q.x,q.y),vec2(ruv.x,hz+d*1.2+.35),t)*.35*(1.-d*2.);
  }
 } else if(uM<1.5){ /* nebula */
  vec2 q=p*1.4; vec2 w=vec2(fbm(q+t*.025),fbm(q+vec2(5.2,1.3)-t*.02)); float f=fbm(q+2.*w+vec2(0.,t*.03));
  col=mix(uC1,uC2,smoothstep(.25,.85,f)); col=mix(col,uC3,pow(smoothstep(.55,1.,f),2.)*.65*br);
  col+=stars(uv,t)*.8; col+=uC3*exp(-length(p-vec2(.5*a,.55))*3.)*.18*br; col+=vec3(1.)*shoot(p,t+4.,a)*.9;
  float dust=pow(fbm(q*3.-w*2.+t*.04),3.); col+=uC3*dust*.35;
 } else if(uM<2.5){ /* sea */
  float hz=.46; if(uv.y>hz){col=mix(uC3*.62,uC2,smoothstep(hz,hz+.3,uv.y));col=mix(col,uC1,smoothstep(.55,1.1,uv.y));
   float sun=exp(-length(p-vec2(.5*a,hz+.03))*6.); col+=uC3*sun*.28*br; col+=uC3*rays(p,vec2(.5*a,hz+.03),t)*.35*smoothstep(hz,hz+.05,uv.y); float cl=fbm(vec2(p.x*1.6+t*.01,uv.y*4.)); col=mix(col,uC3,smoothstep(.55,.85,cl)*.25*smoothstep(hz,1.,uv.y));
  } else { float d=hz-uv.y; float z=1./(d+.03); vec2 wp=vec2(p.x*z*.25,z*.9-t*.35);
   float wv=fbm(wp)+.5*fbm(wp*2.3+t*.1); col=mix(uC2,uC1,smoothstep(0.,.45,d)); col+=uC3*pow(wv,4.)*.6*(1.-d*1.5);
   col+=uC3*exp(-abs(p.x-.5*a)*6.)*(1.-d*2.)*.25*pow(n(vec2(p.x*80.,z*6.-t*2.)),4.)*3.; }
 } else if(uM<3.5){ /* sunrise / fire */
  vec2 sc=vec2(.5*a,.16); vec2 dv=p-sc; float r=length(dv); float an=atan(dv.y,dv.x);
  col=mix(uC2,uC1,smoothstep(.0,.95,uv.y)); float rays=pow(n(vec2(an*9.,t*.15))*.6+n(vec2(an*23.,-t*.1))*.4,2.);
  col+=uC3*rays*exp(-r*1.6)*.55*br; col+=uC3*pow(n(vec2(an*40.,t*.3)),8.)*exp(-r*1.1)*.5; col+=uC3*exp(-r*4.)*.6*br;
  float hz=fbm(vec2(p.x*2.-t*.02,uv.y*3.)); col=mix(col,uC2*.6,smoothstep(.5,.9,hz)*.3);
 } else { /* glowing roots */
  vec2 q=vec2(p.x*2.2,uv.y*1.6); float f=fbm(q+vec2(0.,-t*.04)); float v=1.-abs(fbm(q*1.7+f)*2.-1.); v=pow(v,9.);
  float rise=fract(uv.y*.6-t*.06); float pulse=smoothstep(.0,.08,rise)*smoothstep(.35,.08,rise);
  col=mix(uC1,uC2,smoothstep(1.,0.,uv.y)*.6); col+=uC3*v*(.35+pulse*.9)*(1.-uv.y*.6)*br; col+=uC3*exp(-length(p-vec2(.5*a,1.05))*2.)*.25;
 }
 float vg=smoothstep(1.25,.35,length((uv-.5)*vec2(a*.9,1.))); col*=mix(.55,1.,vg);
 col=min(col,vec3(1.)); col*=uI;
 col+= (h(gl_FragCoord.xy+t)-.5)*.02;
 gl_FragColor=vec4(col,1.);
}`;
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

  let PX = 0, PY = 0, TX = 0, TY = 0;
  const onPtr = e => { TX = (e.clientX / innerWidth - 0.5) * 2; TY = (e.clientY / innerHeight - 0.5) * 2; };
  const onTilt = e => { if (e.gamma == null) return; TX = Math.max(-1, Math.min(1, e.gamma / 25)); TY = Math.max(-1, Math.min(1, (e.beta - 45) / 25)); };
  let raf = 0, cv = null, ov = null, gl = null, prog = null, U = {}, ctx = null, theme = 'sleep', t0 = 0, W = 0, H = 0, ro = null, parts = {}, imgs = {};
  const SCALE = 0.55;
  function load(src) { if (imgs[src]) return imgs[src]; const i = new Image(); i.src = src; imgs[src] = i; return i; }
  function initGL() {
    try {
      gl = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false }); if (!gl) return false;
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
      prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
      gl.useProgram(prog);
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      ['uR', 'uP', 'uT', 'uM', 'uB', 'uI', 'uC1', 'uC2', 'uC3'].forEach(k => U[k] = gl.getUniformLocation(prog, k));
      return true;
    } catch (e) { gl = null; return false; }
  }
  function size() {
    if (!cv) return; const r = cv.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    cv.width = Math.round(W * SCALE); cv.height = Math.round(H * SCALE);
    const d = Math.min(2, window.devicePixelRatio || 1); ov.width = Math.round(W * d); ov.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    seed();
  }
  const R = Math.random;
  function seed() {
    const k = (TH[theme] || TH.sleep)[4]; parts = {};
    const n = (c, f) => Array.from({ length: c }, f);
    if (k.includes('koi')) parts.koi = n(3, (_, i) => ({ src: ['img/kohaku.webp', 'img/sanke.webp', 'img/ogon.webp'][i], ph: R() * TAU, sp: 0.13 + R() * 0.07, rx: 0.32 + R() * 0.2, ry: 0.06 + R() * 0.05, cy: 0.7 + i * 0.075, s: 0.75 + R() * 0.4, dir: i % 2 ? 1 : -1 }));
    if (k.includes('koi')) parts.lily = n(5, (_, i) => ({ x: [0.12, 0.86, 0.22, 0.74, 0.5][i], y: [0.62, 0.7, 0.86, 0.9, 0.78][i], s: 0.7 + R() * 0.6, r: R() * TAU, ph: R() * TAU, bloom: i === 1 || i === 2 }));
    parts.dust = n(46, () => ({ x: R(), y: R(), s: 0.4 + R() * 1.2, ph: R() * TAU, v: 0.002 + R() * 0.006, d: 0.3 + R() * 0.7 }));
    parts.rip = [];
    if (k.includes('goldkoi')) parts.koi = n(2, (_, i) => ({ src: 'img/ogon.webp', ph: R() * TAU, sp: 0.12 + R() * 0.06, rx: 0.34, ry: 0.06, cy: 0.72 + i * 0.12, s: 0.9 + R() * 0.3, dir: i ? 1 : -1 }));
    if (k.includes('lanterns')) parts.lan = n(16, () => ({ x: R(), y: 0.1 + R() * 1.0, v: 0.012 + R() * 0.02, s: 0.6 + R() * 0.8, ph: R() * TAU }));
    if (k.includes('petals')) parts.pet = n(26, () => ({ x: R(), y: R(), v: 0.02 + R() * 0.03, s: 4 + R() * 6, r: R() * TAU, vr: (R() - 0.5) * 1.2, ph: R() * TAU }));
    if (k.includes('embers')) parts.emb = n(70, () => ({ x: 0.3 + R() * 0.4, y: R(), v: 0.03 + R() * 0.08, s: 0.6 + R() * 1.8, ph: R() * TAU }));
    if (k.includes('sparkles')) parts.spk = n(60, () => ({ x: R(), y: R(), s: 0.6 + R() * 1.6, ph: R() * TAU, v: 0.005 + R() * 0.01 }));
    if (k.includes('fireflies')) parts.ff = n(34, () => ({ x: R(), y: 0.25 + R() * 0.7, ph: R() * TAU, sp: 0.2 + R() * 0.4 }));
    if (k.includes('motes')) parts.mote = n(24, () => ({ x: R(), y: R(), r: 6 + R() * 26, v: 0.004 + R() * 0.01, ph: R() * TAU }));
    if (k.includes('rain')) parts.rain = n(90, () => ({ x: R(), y: R(), v: 0.35 + R() * 0.4, l: 8 + R() * 16 }));
    if (k.includes('constellation')) { const pts = n(9, (_, i) => ({ x: 0.15 + R() * 0.7, y: 0.12 + R() * 0.42 })); parts.con = pts.sort((a, b) => a.x - b.x); }
  }
  const glow = (x, y, r, c) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
  function rgba(hx, a) { const [r, g, b] = hex(hx); return `rgba(${r * 255 | 0},${g * 255 | 0},${b * 255 | 0},${a})`; }
  function draw2D(t, br) {
    const th = TH[theme] || TH.sleep, c3 = th[3], k = th[4];
    ctx.clearRect(0, 0, W, H); const m = Math.min(W, H);
    if (parts.mote) parts.mote.forEach(p => { p.y -= p.v * 0.016; if (p.y < -0.1) p.y = 1.1; const x = (p.x + Math.sin(t * 0.1 + p.ph) * 0.03) * W, y = p.y * H; glow(x, y, p.r, rgba(c3, 0.07 + 0.05 * Math.sin(t * 0.5 + p.ph))); });
    if (k.includes('ripples')) { const cx = W / 2, cy = H * 0.36; for (let i = 0; i < 6; i++) { const ph = ((t * 0.12 + i / 6) % 1), r = Math.max(0.1, ph * m * 0.8); ctx.strokeStyle = rgba(c3, (1 - ph) * 0.6); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.92, 0, 0, TAU); ctx.stroke(); } glow(cx, cy, m * 0.12, rgba(c3, 0.25 + 0.1 * br)); }
    if (k.includes('mandala')) {
      const cx = W / 2, cy = H * 0.42, R0 = m * 0.34; ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha = 0.5;
      for (let ring = 0; ring < 3; ring++) { ctx.save(); ctx.rotate(t * (ring % 2 ? -0.04 : 0.03)); const rr = R0 * (0.45 + ring * 0.27), pet = 8 + ring * 4; ctx.strokeStyle = rgba(c3, 0.55 - ring * 0.12); ctx.lineWidth = 1.2;
        for (let i = 0; i < pet; i++) { ctx.rotate(TAU / pet); ctx.beginPath(); ctx.moveTo(0, rr * 0.55); ctx.quadraticCurveTo(rr * 0.22, rr * 0.8, 0, rr); ctx.quadraticCurveTo(-rr * 0.22, rr * 0.8, 0, rr * 0.55); ctx.stroke(); } ctx.beginPath(); ctx.arc(0, 0, rr, 0, TAU); ctx.stroke(); ctx.restore(); }
      ctx.restore(); ctx.globalAlpha = 1; glow(cx, cy, R0 * 0.35, rgba(c3, 0.3 + 0.15 * br));
    }
    if (parts.con) { const P = parts.con, prog = Math.min(1, t / 14); ctx.strokeStyle = rgba(c3, 0.45); ctx.lineWidth = 1;
      for (let i = 1; i < P.length; i++) { const f = Math.max(0, Math.min(1, prog * (P.length - 1) - (i - 1))); if (f <= 0) break; const a = P[i - 1], b = P[i]; ctx.beginPath(); ctx.moveTo(a.x * W, a.y * H); ctx.lineTo((a.x + (b.x - a.x) * f) * W, (a.y + (b.y - a.y) * f) * H); ctx.stroke(); }
      P.forEach((p, i) => { const tw = 0.6 + 0.4 * Math.sin(t * 1.5 + i); glow(p.x * W, p.y * H, 14, rgba(c3, 0.5 * tw)); ctx.fillStyle = rgba(c3, 0.95); ctx.beginPath(); ctx.arc(p.x * W, p.y * H, 1.8, 0, TAU); ctx.fill(); }); }
    if (parts.dust) parts.dust.forEach(p => { p.y -= p.v * 0.016; if (p.y < -0.02) { p.y = 1.02; p.x = R(); } const x = (p.x + Math.sin(t * 0.2 + p.ph) * 0.015) * W - PX * 14 * p.d, y = p.y * H - PY * 10 * p.d, a = 0.25 + 0.55 * Math.max(0, Math.sin(t * 0.9 + p.ph * 2));
      ctx.fillStyle = rgba(c3, a * 0.8); ctx.beginPath(); ctx.arc(x, y, p.s, 0, TAU); ctx.fill(); if (p.s > 1.1) glow(x, y, p.s * 6, rgba(c3, a * 0.12)); });
    if (parts.rip) { parts.rip = parts.rip.filter(r => t - r.t0 < 4); parts.rip.forEach(r => { const q = (t - r.t0) / 4, rr = m * 0.02 + q * m * 0.16; ctx.strokeStyle = rgba(c3, (1 - q) * 0.35); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(r.x, r.y, rr, rr * 0.38, 0, 0, TAU); ctx.stroke(); if (q < 0.6) { ctx.strokeStyle = rgba(c3, (0.6 - q) * 0.3); ctx.beginPath(); ctx.ellipse(r.x, r.y, rr * 0.6, rr * 0.23, 0, 0, TAU); ctx.stroke(); } }); }
    if (parts.koi) parts.koi.forEach((f, i) => { if (!f.nr) f.nr = t + 1.5 + i * 2.3 + R() * 3; if (t > f.nr) { const a = t * f.sp * f.dir + f.ph; parts.rip.push({ x: W * (0.5 + Math.cos(a) * f.rx), y: H * (f.cy + Math.sin(a * 2) * f.ry * 0.5), t0: t }); f.nr = t + 4 + R() * 5; } });
    if (parts.koi) parts.koi.forEach(f => { const im = load(f.src); if (!im.complete || !im.naturalWidth) return;
      /* living koi: swims along its path head-first, body and tail undulate like the pond fish */
      const a = t * f.sp * f.dir + f.ph, x = W * (0.5 + Math.cos(a) * f.rx), y = H * (f.cy + Math.sin(a * 2) * f.ry * 0.5);
      const dx = -Math.sin(a) * f.rx * f.dir * W, dy = Math.cos(a * 2) * f.ry * H * f.dir, ang = Math.atan2(dy, dx);
      const w = m * 0.34 * f.s, h2 = w * im.naturalHeight / im.naturalWidth, iw = im.naturalWidth, ih = im.naturalHeight;
      const N = 26, amp = h2 * 0.2, om = 3.2 + f.sp * 18, ph = t * om + f.ph * 3;
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.PI + Math.sin(ph) * 0.05);
      ctx.globalAlpha = 0.18; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(-w * 0.06, h2 * 0.32, w * 0.38, h2 * 0.18, 0, 0, TAU); ctx.fill();
      ctx.globalAlpha = 0.86;
      for (let i = 0; i < N; i++) {
        const u0 = i / N, u = (i + 0.5) / N, off = amp * Math.pow(u, 1.7) * Math.sin(ph - u * TAU * 0.95) - amp * 0.12 * Math.sin(ph);
        ctx.drawImage(im, u0 * iw, 0, iw / N + 1, ih, -w / 2 + u0 * w, -h2 / 2 + off, w / N + 0.8, h2);
      }
      ctx.restore(); ctx.globalAlpha = 1; });
    if (parts.lily) parts.lily.forEach(L => { const x = L.x * W - PX * 6, y = L.y * H + Math.sin(t * 0.5 + L.ph) * 2 - PY * 4, s = m * 0.05 * L.s; ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.42); ctx.rotate(L.r + Math.sin(t * 0.2 + L.ph) * 0.08);
      const g = ctx.createRadialGradient(0, 0, s * 0.1, 0, 0, s); g.addColorStop(0, 'rgba(70,120,80,0.85)'); g.addColorStop(1, 'rgba(18,48,34,0.85)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, s, 0.25, TAU - 0.05); ctx.closePath(); ctx.fill(); ctx.restore();
      if (L.bloom) { const pulse = 0.75 + 0.25 * Math.sin(t * 0.6 + L.ph); glow(x, y - s * 0.25, s * 1.6, `rgba(255,190,215,${0.22 * pulse})`); ctx.save(); ctx.translate(x, y - s * 0.2); for (let j = 0; j < 7; j++) { ctx.save(); ctx.rotate(-1.2 + j * 0.4); ctx.fillStyle = `rgba(255,${200 + j * 6},${220 + j * 3},0.92)`; ctx.beginPath(); ctx.ellipse(0, -s * 0.32, s * 0.13, s * 0.36, 0, 0, TAU); ctx.fill(); ctx.restore(); } ctx.fillStyle = 'rgba(255,220,120,0.95)'; ctx.beginPath(); ctx.arc(0, -s * 0.05, s * 0.09, 0, TAU); ctx.fill(); ctx.restore(); } });
    if (parts.lan) parts.lan.forEach(p => { p.y -= p.v * 0.016; if (p.y < -0.1) { p.y = 1.05; p.x = R(); }
      const x = (p.x + Math.sin(t * 0.3 + p.ph) * 0.02) * W, y = p.y * H, s = p.s * (0.6 + p.y * 0.6) * m / 400, fl = 0.85 + 0.15 * Math.sin(t * 7 + p.ph);
      glow(x, y, 34 * s, `rgba(255,170,80,${0.35 * fl})`); ctx.fillStyle = `rgba(255,${190 + 30 * fl | 0},120,0.95)`; ctx.beginPath(); ctx.ellipse(x, y, 7 * s, 10 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(120,40,10,0.7)'; ctx.fillRect(x - 4 * s, y + 9 * s, 8 * s, 2 * s); });
    if (parts.pet) parts.pet.forEach(p => { p.y += p.v * 0.016; p.r += p.vr * 0.016; if (p.y > 1.05) { p.y = -0.05; p.x = R(); }
      const x = (p.x + Math.sin(t * 0.6 + p.ph) * 0.04) * W, y = p.y * H; ctx.save(); ctx.translate(x, y); ctx.rotate(p.r); ctx.scale(1, Math.abs(Math.sin(t + p.ph)) * 0.6 + 0.4);
      const g = ctx.createLinearGradient(-p.s, 0, p.s, 0); g.addColorStop(0, rgba(c3, 0.9)); g.addColorStop(1, 'rgba(255,150,180,0.75)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, TAU); ctx.fill(); ctx.restore(); });
    if (parts.emb) parts.emb.forEach(p => { p.y -= p.v * 0.016; if (p.y < -0.05) { p.y = 1.02; p.x = 0.3 + R() * 0.4; }
      const x = (p.x + Math.sin(t * 1.3 + p.ph) * 0.03 * (1 - p.y)) * W, y = p.y * H, a = Math.min(1, p.y * 1.5) * (0.6 + 0.4 * Math.sin(t * 9 + p.ph));
      glow(x, y, p.s * 5, `rgba(255,150,60,${0.35 * a})`); ctx.fillStyle = `rgba(255,230,170,${a})`; ctx.beginPath(); ctx.arc(x, y, p.s * 0.8, 0, TAU); ctx.fill(); });
    if (parts.spk) parts.spk.forEach(p => { p.y += p.v * 0.016; if (p.y > 1.02) p.y = -0.02; const x = p.x * W, y = p.y * H, a = Math.max(0, Math.sin(t * 2 + p.ph)); if (a < 0.05) return;
      ctx.strokeStyle = rgba(c3, a); ctx.lineWidth = 1; const s = p.s * 4 * a; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.moveTo(x, y - s); ctx.lineTo(x, y + s); ctx.stroke(); glow(x, y, s * 2.4, rgba(c3, 0.35 * a)); });
    if (parts.ff) parts.ff.forEach(p => { const x = (p.x + Math.sin(t * p.sp + p.ph) * 0.05) * W, y = (p.y + Math.cos(t * p.sp * 0.7 + p.ph) * 0.04) * H, a = Math.max(0, Math.sin(t * 1.4 + p.ph * 3));
      glow(x, y, 16, `rgba(255,214,120,${0.45 * a})`); ctx.fillStyle = `rgba(255,240,180,${a})`; ctx.beginPath(); ctx.arc(x, y, 1.6, 0, TAU); ctx.fill(); });
    if (parts.rain) { ctx.strokeStyle = rgba(c3, 0.22); ctx.lineWidth = 1; ctx.beginPath(); parts.rain.forEach(p => { p.y += p.v * 0.016; if (p.y > 1.02) { p.y = -0.03; p.x = R(); } const x = p.x * W, y = p.y * H; ctx.moveTo(x, y); ctx.lineTo(x - 1.5, y + p.l); }); ctx.stroke(); }
    if (k.includes('flame')) { const cx = W / 2, cy = H * 0.3, s = m / 460, fl = Math.sin(t * 9) * 0.06 + Math.sin(t * 13.7) * 0.04;
      glow(cx, cy - 20 * s, 150 * s, `rgba(255,170,70,${0.22 + 0.06 * br})`);
      ctx.fillStyle = '#f3e3c8'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(cx - 18 * s, cy + 18 * s, 36 * s, 110 * s, 6 * s) : ctx.rect(cx - 18 * s, cy + 18 * s, 36 * s, 110 * s); ctx.fill();
      ctx.save(); ctx.translate(cx, cy + 14 * s); ctx.scale(1 + fl, 1 - fl * 0.5);
      const g = ctx.createRadialGradient(0, -16 * s, 2, 0, -14 * s, 40 * s); g.addColorStop(0, 'rgba(255,255,235,1)'); g.addColorStop(0.35, 'rgba(255,210,110,0.95)'); g.addColorStop(1, 'rgba(255,110,30,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -62 * s); ctx.bezierCurveTo(18 * s, -30 * s, 16 * s, -2 * s, 0, 0); ctx.bezierCurveTo(-16 * s, -2 * s, -18 * s, -30 * s, 0, -62 * s); ctx.fill(); ctx.restore(); }
    /* breathing halo: 4 s in, 6 s out */
    const cyc = (t % 10), b = cyc < 4 ? Math.sin((cyc / 4) * Math.PI / 2) : Math.cos(((cyc - 4) / 6) * Math.PI / 2);
    const hy = k.includes('mandala') ? H * 0.42 : H * 0.36, hr = m * (0.14 + 0.06 * b);
    ctx.strokeStyle = rgba(c3, 0.16 + 0.14 * b); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(W / 2, hy, hr, 0, TAU); ctx.stroke();
    ctx.strokeStyle = rgba(c3, 0.07 + 0.06 * b); ctx.beginPath(); ctx.arc(W / 2, hy, hr * 1.35, 0, TAU); ctx.stroke();
    return b;
  }
  function fallback(t) { const th = TH[theme] || TH.sleep; const g2 = cv.getContext('2d'); const gr = g2.createLinearGradient(0, 0, 0, cv.height); gr.addColorStop(0, th[1]); gr.addColorStop(1, th[2]); g2.fillStyle = gr; g2.fillRect(0, 0, cv.width, cv.height); }
  let glOK = false, last = 0;
  function frame(now) {
    if (!cv || !cv.isConnected) return stop();
    const t = Math.max(0, (now - t0) / 1000); raf = requestAnimationFrame(frame);
    if (now - last < 30) return; last = now;
    PX += (TX - PX) * 0.04; PY += (TY - PY) * 0.04; const intro = Math.min(1, t / 3.2), ie = intro * intro * (3 - 2 * intro);
    if (ov) { ov.style.opacity = ie; ov.style.transform = `scale(${1.06 - 0.06 * ie}) translate(${-PX * 6}px,${-PY * 5}px)`; }
    const b = draw2D(t, 0);
    const th = TH[theme] || TH.sleep;
    if (glOK) { gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.uR, cv.width, cv.height); gl.uniform1f(U.uT, t); gl.uniform1f(U.uM, th[0]); gl.uniform1f(U.uB, b); gl.uniform1f(U.uI, ie); gl.uniform2f(U.uP, PX, PY);
      gl.uniform3fv(U.uC1, hex(th[1])); gl.uniform3fv(U.uC2, hex(th[2])); gl.uniform3fv(U.uC3, hex(th[3])); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    else fallback(t);
  }
  /* the four main themes have their own 3D worlds (js/med3d.js), drawn by the common loop in koifx.js */
  const WORLD = { sleep: 0, anxiety: 1, abundance: 2, love: 3 };
  function start(canvas, th) {
    stop();
    if (th in WORLD && window.KoiFX) { document.body.classList.add('medfull'); canvas.dataset.fx = 'med'; canvas.dataset.start = WORLD[th]; requestAnimationFrame(() => KoiFX.scan()); return; } theme = TH[th] ? th : 'sleep'; cv = canvas;
    ov = document.createElement('canvas'); ov.className = 'mscene2'; cv.after(ov); ctx = ov.getContext('2d');
    glOK = initGL(); size(); t0 = performance.now(); last = 0;
    ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(cv); else addEventListener('resize', size);
    document.body.classList.add('medfull'); addEventListener('pointermove', onPtr, { passive: true }); addEventListener('deviceorientation', onTilt, { passive: true }); cv.style.transform = 'scale(1.08)'; cv.style.transition = 'transform 6s cubic-bezier(.2,.7,.2,1)'; requestAnimationFrame(() => { if (cv) cv.style.transform = 'scale(1.02)'; });
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    cancelAnimationFrame(raf); raf = 0; if (ro) { ro.disconnect(); ro = null; } removeEventListener('resize', size); removeEventListener('pointermove', onPtr); removeEventListener('deviceorientation', onTilt);
    if (ov && ov.parentNode) ov.remove(); ov = null; ctx = null;
    if (gl) { const ext = gl.getExtension('WEBGL_lose_context'); if (ext) ext.loseContext(); gl = null; }
    cv = null; document.body.classList.remove('medfull');
  }
  window.KoiScene = { start, stop, themes: Object.keys(TH) };
})();
