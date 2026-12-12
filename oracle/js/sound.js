/* Koi Oracle — generated sleep soundscapes (Web Audio, no files, works offline) */
(function () {
  let ctx = null, master = null, cur = null;
  function ensure() {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.45; const soft = ctx.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 2600; soft.Q.value = 0.5; master.connect(soft).connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const SR = () => ctx.sampleRate;
  function buf(sec, fill) { const n = Math.floor(SR() * sec), b = ctx.createBuffer(2, n, SR()); for (let c = 0; c < 2; c++) fill(b.getChannelData(c), n, c); return b; }
  function brownFill(d, n) { let l = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; l = (l + 0.02 * w) / 1.02; d[i] = l * 3.5; } }
  function loopSrc(b) { const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; return s; }
  function crossfadeLoop(d, n, fadeN) { for (let i = 0; i < fadeN; i++) { const k = i / fadeN; d[i] = d[i] * k + d[n - fadeN + i] * (1 - k); } }
  const BUILD = {
    brown(out) { const s = loopSrc(buf(8, brownFill)), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; s.connect(lp).connect(out); s.start(); return [s]; },
    rain(out) {
      const b = buf(9, (d, n) => {
        let l = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; l = 0.6 * l + 0.4 * w; d[i] = l * 0.22; }
        for (let k = 0; k < 900; k++) { const p = Math.floor(Math.random() * (n - 2000)), f = 1500 + Math.random() * 4500, a = 0.05 + Math.random() * 0.12, len = 300 + Math.random() * 900;
          for (let j = 0; j < len; j++) d[p + j] += Math.sin(2 * Math.PI * f * j / SR()) * a * Math.exp(-j / (len / 5)); }
        crossfadeLoop(d, n, 4000);
      });
      const s = loopSrc(b), hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 300; lp.type = 'lowpass'; lp.frequency.value = 7000;
      const r = loopSrc(buf(8, brownFill)), rl = ctx.createBiquadFilter(), rg = ctx.createGain(); rl.type = 'lowpass'; rl.frequency.value = 300; rg.gain.value = 0.35;
      s.connect(hp).connect(lp).connect(out); r.connect(rl).connect(rg).connect(out); s.start(); r.start(); return [s, r];
    },
    ocean(out) {
      const s = loopSrc(buf(10, brownFill)), lp = ctx.createBiquadFilter(), g = ctx.createGain(); lp.type = 'lowpass'; lp.frequency.value = 900; g.gain.value = 0.5;
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.09; lg.gain.value = 0.45; lfo.connect(lg).connect(g.gain);
      const lfo2 = ctx.createOscillator(), lg2 = ctx.createGain(); lfo2.frequency.value = 0.09; lg2.gain.value = 500; lfo2.connect(lg2).connect(lp.frequency);
      const w = loopSrc(buf(7, (d, n) => { for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * 0.08; })), hp = ctx.createBiquadFilter(), wg = ctx.createGain(); hp.type = 'highpass'; hp.frequency.value = 2000; wg.gain.value = 0.25;
      const lfo3 = ctx.createGain(); lg.connect(wg.gain);
      s.connect(lp).connect(g).connect(out); w.connect(hp).connect(wg).connect(out); s.start(); w.start(); lfo.start(); lfo2.start(); return [s, w, lfo, lfo2];
    },
    stream(out) {
      const b = buf(9, (d, n) => {
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * 0.18;
        for (let k = 0; k < 260; k++) { const p = Math.floor(Math.random() * (n - 6000)), f0 = 300 + Math.random() * 700, len = 1500 + Math.random() * 3000, a = 0.05 + Math.random() * 0.08;
          let ph = 0; for (let j = 0; j < len; j++) { const f = f0 * (1 + 1.5 * j / len); ph += 2 * Math.PI * f / SR(); d[p + j] += Math.sin(ph) * a * Math.sin(Math.PI * j / len); } }
        crossfadeLoop(d, n, 4000);
      });
      const s = loopSrc(b), bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 0.6;
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.21; lg.gain.value = 350; lfo.connect(lg).connect(bp.frequency);
      s.connect(bp).connect(out); s.start(); lfo.start(); return [s, lfo];
    },
    night(out) {
      const base = loopSrc(buf(8, brownFill)), lp = ctx.createBiquadFilter(), bg = ctx.createGain(); lp.type = 'lowpass'; lp.frequency.value = 400; bg.gain.value = 0.5;
      const b = buf(12, (d, n, c) => {
        for (let t = 0.2 + c * 0.13; t < 11.5; t += 0.9 + Math.random() * 0.8) { const f = 4300 + Math.random() * 300 + c * 80, start = Math.floor(t * SR());
          for (let pulse = 0; pulse < 3; pulse++) { const ps = start + Math.floor(pulse * 0.055 * SR()), len = Math.floor(0.03 * SR());
            for (let j = 0; j < len && ps + j < n; j++) d[ps + j] += Math.sin(2 * Math.PI * f * j / SR()) * 0.05 * Math.sin(Math.PI * j / len); } }
      });
      const cr = loopSrc(b); base.connect(lp).connect(bg).connect(out); cr.connect(out); base.start(); cr.start(); return [base, cr];
    },
    drone(out) {
      const g = ctx.createGain(); g.gain.value = 0.12; const nodes = [];
      [[108, 0], [108.4, 0], [216, 0.5], [324.3, 0.35], [432, 0.15]].forEach(([f, a], i) => { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = f; og.gain.value = i < 2 ? 0.5 : a; o.connect(og).connect(g); o.start(); nodes.push(o); });
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.05; lg.gain.value = 0.04; lfo.connect(lg).connect(g.gain); lfo.start(); nodes.push(lfo);
      g.connect(out); return nodes;
    },
    music(out) {
      // slow generative ambient pad: Cmaj9 – Am9 – Fmaj9 – G6/9, soft pentatonic chimes
      const g = ctx.createGain(); g.gain.value = 0.55; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1600; lp.connect(g); g.connect(out);
      const dl = ctx.createDelay(1.5), fb = ctx.createGain(), wet = ctx.createGain(); dl.delayTime.value = 0.42; fb.gain.value = 0.42; wet.gain.value = 0.35; dl.connect(fb).connect(dl); dl.connect(wet).connect(g);
      const CH = [[130.81, 196, 246.94, 293.66, 329.63], [110, 164.81, 196, 246.94, 261.63], [87.31, 130.81, 164.81, 220, 261.63], [98, 146.83, 196, 220, 293.66]];
      const PENT = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
      let k = 0, alive = true; const live = [];
      const chord = () => {
        if (!alive) return; const t = ctx.currentTime, notes = CH[k++ % CH.length];
        notes.forEach((f, i) => { [0, 3].forEach(det => { const o = ctx.createOscillator(), og = ctx.createGain(); o.type = i === 0 ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = det ? 6 : -6; og.gain.setValueAtTime(0, t); og.gain.linearRampToValueAtTime((i === 0 ? 0.09 : 0.035), t + 3.5); og.gain.setValueAtTime(i === 0 ? 0.09 : 0.035, t + 8); og.gain.linearRampToValueAtTime(0, t + 12.5); o.connect(og).connect(lp); og.connect(dl); o.start(t); o.stop(t + 13); live.push(o); }); });
        while (live.length > 40) live.shift();
      };
      const chime = () => { if (!alive) return; const t = ctx.currentTime, f = PENT[Math.floor(Math.random() * PENT.length)], o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = f; og.gain.setValueAtTime(0, t); og.gain.linearRampToValueAtTime(0.035, t + 0.02); og.gain.exponentialRampToValueAtTime(0.0001, t + 4); o.connect(og).connect(lp); og.connect(dl); o.start(t); o.stop(t + 4.2); };
      chord(); const iv = setInterval(chord, 9000); const iv2 = setInterval(() => { if (Math.random() < 0.6) chime(); }, 2600);
      return [{ stop: () => { alive = false; clearInterval(iv); clearInterval(iv2); live.forEach(o => { try { o.stop(); } catch (e) { } }); } }];
    },
    bowls(out) {
      const g = ctx.createGain(); g.gain.value = 0.5; g.connect(out);
      const strike = () => { const base = [196, 220, 246.9, 293.7][Math.floor(Math.random() * 4)], t = ctx.currentTime;
        [[1, 0.5], [2.71, 0.22], [5.15, 0.1], [1.004, 0.3]].forEach(([m, a]) => { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = base * m; og.gain.setValueAtTime(0, t); og.gain.linearRampToValueAtTime(a * 0.25, t + 0.02); og.gain.exponentialRampToValueAtTime(0.0001, t + 12); o.connect(og).connect(g); o.start(t); o.stop(t + 12.5); }); };
      strike(); const iv = setInterval(strike, 9000 + Math.random() * 3000);
      const s = loopSrc(buf(8, brownFill)), lp = ctx.createBiquadFilter(), sg = ctx.createGain(); lp.type = 'lowpass'; lp.frequency.value = 250; sg.gain.value = 0.25; s.connect(lp).connect(sg).connect(out); s.start();
      return [s, { stop: () => clearInterval(iv) }];
    }
  };
  function play(type, vol = 0.8) {
    ensure(); stop(0.8);
    if (!type || !BUILD[type]) return;
    const out = ctx.createGain(); out.gain.value = 0; out.connect(master);
    const nodes = BUILD[type](out);
    out.gain.setTargetAtTime(1, ctx.currentTime, 1.2);
    cur = { type, out, nodes };
    setVolume(vol);
  }
  function stop(fade = 2) {
    if (!cur) return; const c = cur; cur = null;
    try { c.out.gain.setTargetAtTime(0, ctx.currentTime, fade / 3); } catch (e) { }
    setTimeout(() => { c.nodes.forEach(n => { try { n.stop(); } catch (e) { } }); try { c.out.disconnect(); } catch (e) { } }, fade * 1000 + 300);
  }
  function setVolume(v) { if (master) master.gain.setTargetAtTime(v * 0.55, ctx.currentTime, 0.1); }
  function fadeOut(sec) { if (!master || !cur) return; master.gain.setTargetAtTime(0, ctx.currentTime, sec / 4); setTimeout(() => { stop(0.2); master.gain.value = 0.45; }, sec * 1000); }
  window.KoiSound = { play, stop, setVolume, fadeOut, get playing() { return cur ? cur.type : null; }, unlock: ensure };
})();
/* frequencies: solfeggio tones and binaural beats */
(function () {
  const S = window.KoiSound;
  let ctx = null, cur = null;
  function ensure() { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  function stopF(fade = 1.5) {
    if (!cur) return; const c = cur; cur = null;
    try { c.g.gain.setTargetAtTime(0, ctx.currentTime, fade / 3); } catch (e) { }
    setTimeout(() => { c.nodes.forEach(n => { try { n.stop(); } catch (e) { } }); try { c.g.disconnect(); } catch (e) { } }, fade * 1000 + 300);
  }
  function brownBed(g, level) {
    const n = Math.floor(ctx.sampleRate * 6), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let l = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; l = (l + 0.02 * w) / 1.02; d[i] = l * 3.5; }
    const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400; const sg = ctx.createGain(); sg.gain.value = level;
    s.connect(lp).connect(sg).connect(g); s.start(); return s;
  }
  function playFreq(item, vol = 0.5) {
    ensure(); stopF(0.6); if (S && S.playing) S.stop(1);
    const g = ctx.createGain(); g.gain.value = 0; g.connect(ctx.destination); const nodes = [];
    if (item.type === 'solf') {
      const o = ctx.createOscillator(); o.frequency.value = item.f; const og = ctx.createGain(); og.gain.value = 0.22; o.connect(og).connect(g); o.start(); nodes.push(o);
      const o2 = ctx.createOscillator(); o2.frequency.value = item.f / 2; const og2 = ctx.createGain(); og2.gain.value = 0.08; o2.connect(og2).connect(g); o2.start(); nodes.push(o2);
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.12; lg.gain.value = 0.06; lfo.connect(lg).connect(og.gain); lfo.start(); nodes.push(lfo);
      nodes.push(brownBed(g, 0.18));
    } else {
      const merger = ctx.createChannelMerger(2), carrier = item.c || 200;
      const L = ctx.createOscillator(), R = ctx.createOscillator(); L.frequency.value = carrier; R.frequency.value = carrier + item.beat;
      const lg = ctx.createGain(), rg = ctx.createGain(); lg.gain.value = rg.gain.value = 0.25;
      L.connect(lg).connect(merger, 0, 0); R.connect(rg).connect(merger, 0, 1); merger.connect(g); L.start(); R.start(); nodes.push(L, R);
      nodes.push(brownBed(g, 0.25));
    }
    g.gain.setTargetAtTime(vol, ctx.currentTime, 1.5);
    cur = { id: item.id, g, nodes };
  }
  function setVol(v) { if (cur) cur.g.gain.setTargetAtTime(v, ctx.currentTime, 0.1); }
  window.KoiFreq = { play: playFreq, stop: stopF, setVolume: setVol, get playing() { return cur ? cur.id : null; } };
  // stop frequencies whenever an ambient sound starts
  if (S) { const p = S.play; S.play = function (t, v) { stopF(0.6); return p(t, v); }; }
})();
