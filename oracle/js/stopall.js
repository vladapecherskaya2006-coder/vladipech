/* Koi Oracle — one "stop sound" button in the header.
   Shows itself whenever anything is sounding (narration, meditation audio, read-aloud, pond soundscape, frequencies)
   and silences all of it with one tap, from any section. */
(function () {
  const media = new Set();
  const stoppers = [];
  let ttsActive = 0;

  /* track every <audio>/new Audio() that starts playing */
  try {
    const P = HTMLMediaElement.prototype, orig = P.play;
    P.play = function () { if (!this.muted) media.add(this); return orig.apply(this, arguments); };
  } catch (e) { }
  /* track Claude voice (tts capability) */
  function wrapTts(t) {
    if (!t || t.__koiWrapped) return t;
    const sp = t.speak && t.speak.bind(t), st = t.stop && t.stop.bind(t);
    if (sp) t.speak = function () { ttsActive++; const p = sp.apply(null, arguments); const done = () => { ttsActive = Math.max(0, ttsActive - 1); }; if (p && p.then) p.then(done, done); else done(); return p; };
    if (st) t.stop = function () { ttsActive = 0; return st.apply(null, arguments); };
    t.__koiWrapped = true; return t;
  }
  function hookClaude() {
    const c = window.claude; if (!c || typeof c.use !== 'function' || c.use.__koi) return;
    const u = c.use.bind(c);
    const w = function (name) { const r = u.apply(null, arguments); return name === 'tts' && r && r.then ? r.then(wrapTts) : r; };
    w.__koi = true; try { c.use = w; } catch (e) { }
  }
  hookClaude(); document.addEventListener('DOMContentLoaded', hookClaude);

  function playing() {
    for (const m of media) if (!m.paused && !m.ended) return true;
    try { if (window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)) return true; } catch (e) { }
    if (ttsActive > 0) return true;
    try { if (window.KoiSound && KoiSound.playing) return true; } catch (e) { }
    try { if (window.KoiFreq && KoiFreq.playing) return true; } catch (e) { }
    return false;
  }
  function stopAll() {
    stoppers.forEach(f => { try { f(); } catch (e) { } });
    for (const m of media) { try { m.pause(); } catch (e) { } }
    try { speechSynthesis.cancel(); } catch (e) { }
    try { window.KoiSound && KoiSound.stop(0.3); } catch (e) { }
    try { window.KoiFreq && KoiFreq.stop(0.3); } catch (e) { }
    ttsActive = 0;
    paint();
  }

  const LBL = { ru: 'Остановить звук', uk: 'Зупинити звук', de: 'Ton stoppen', es: 'Parar el sonido', it: 'Ferma il suono', en: 'Stop sound' };
  let btn = null;
  function ensureBtn() {
    if (btn && btn.isConnected) return btn;
    const top = document.querySelector('header.top'); if (!top) return null;
    btn = document.createElement('button'); btn.className = 'xstop'; btn.hidden = true; btn.type = 'button';
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><rect x="15" y="9" width="6" height="6" rx="1.2" fill="currentColor"/></svg><span></span>';
    btn.onclick = stopAll;
    const anchor = top.querySelector('.sp'); top.insertBefore(btn, anchor ? anchor.nextSibling : null);
    return btn;
  }
  function paint() {
    const b = ensureBtn(); if (!b) return;
    const l = (document.documentElement.lang || 'en').slice(0, 2), t = LBL[l] || LBL.en;
    b.setAttribute('aria-label', t); b.title = t; b.querySelector('span').textContent = t;
    b.hidden = !playing();
  }
  setInterval(paint, 500);
  document.addEventListener('DOMContentLoaded', paint);

  window.KoiStop = { all: stopAll, register: f => stoppers.push(f), playing };
})();
