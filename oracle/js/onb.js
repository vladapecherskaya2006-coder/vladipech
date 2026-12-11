/* Koi Oracle — onboarding & profile (local only) */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = (k, d) => { try { const v = localStorage.getItem('koi:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem('koi:' + k, JSON.stringify(v)); } catch (e) { } };
  const lang = () => (document.documentElement.lang || 'en').slice(0, 2);
  const O = () => (UI2[lang()] || UI2.en).onb;
  let slide = 0, el = null;
  function langSel() { return `<select class="olang" aria-label="language">${[['en', 'EN'], ['ru', 'RU'], ['de', 'DE'], ['uk', 'UK']].map(([v, n]) => `<option value="${v}" ${lang() === v ? 'selected' : ''}>${n}</option>`).join('')}</select>`; }
  function render() {
    const o = O(), S = o.slides;
    if (slide < S.length) {
      const [ch, t, d] = S[slide];
      el.innerHTML = `<div class="otopbar">${langSel()}<button class="oskip">${esc(o.skip)}</button></div>
        <div class="oslide"><div class="obig">${ch}</div><h1>${esc(t)}</h1><p>${esc(d)}</p></div>
        <div class="odots">${S.map((_, i) => `<i data-s="${i}" class="${i === slide ? 'on' : ''}"></i>`).join('')}<i class="${slide >= S.length ? 'on' : ''}"></i></div>
        <button class="btn obtn">${esc(slide === S.length - 1 ? o.start : o.next)} →</button>`;
      $('.obtn', el).onclick = () => { slide++; render(); };
      $('.oskip', el).onclick = () => { slide = S.length; render(); };
      $$('.odots [data-s]', el).forEach(d => d.onclick = () => { slide = +d.dataset.s; render(); });
    } else {
      const u = get('user', {}) || {};
      el.innerHTML = `<div class="otopbar">${langSel()}</div>
        <form class="oform" novalidate><div class="obig sm">锦鲤</div><h1>${esc(o.formTitle)}</h1><p>${esc(o.formLead)}</p>
        <label>${esc(o.name)}<input id="oName" autocomplete="given-name" placeholder="${esc(o.namePh)}" value="${esc(u.name || '')}"></label>
        <label>${esc(o.email)}<input id="oMail" type="email" inputmode="email" autocomplete="email" placeholder="${esc(o.emailPh)}" value="${esc(u.email || '')}"></label>
        <label class="ocheck"><input type="checkbox" id="oOk" ${u.email ? 'checked' : ''}> <span>${esc(o.consent)}</span></label>
        <div class="oerr" id="oErr"></div><button class="btn obtn" type="submit">${esc(o.enter)}</button><p class="opriv">${esc(o.privacy)}</p></form>`;
      $('.oform', el).onsubmit = e => {
        e.preventDefault();
        const name = $('#oName', el).value.trim(), mail = $('#oMail', el).value.trim(), ok = $('#oOk', el).checked, err = $('#oErr', el);
        if (!name) { err.textContent = o.errName; return $('#oName', el).focus(); }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { err.textContent = o.errEmail; return $('#oMail', el).focus(); }
        if (!ok) { err.textContent = o.errConsent; return; }
        set('user', { name, email: mail, created: new Date().toISOString() });
        close(); window.dispatchEvent(new Event('koi:user'));
      };
    }
    $('.olang', el).onchange = e => { const s = $('#lang'); if (s) { s.value = e.target.value; s.dispatchEvent(new Event('change')); } render(); };
  }
  let sx = null, sy = null;
  function bindSwipe() {
    el.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; }, { passive: true });
    el.addEventListener('pointerup', e => {
      if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) < 45 || Math.abs(dy) > Math.abs(dx)) return;
      const n = O().slides.length;
      if (dx < 0 && slide < n) { slide++; render(); } else if (dx > 0 && slide > 0) { slide--; render(); }
    });
    el.addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
    el.addEventListener('touchend', e => {
      if (sx == null) return; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
      if (Math.abs(dx) < 45 || Math.abs(dy) > Math.abs(dx)) return;
      const n = O().slides.length;
      if (dx < 0 && slide < n) { slide++; render(); } else if (dx > 0 && slide > 0) { slide--; render(); }
    }, { passive: true });
  }
  function open(startAt) { slide = startAt || 0; if (!el) { el = document.createElement('div'); el.id = 'onb'; document.body.appendChild(el); bindSwipe(); } el.hidden = false; document.body.classList.add('onb-open'); render(); }
  function close() { if (el) el.hidden = true; document.body.classList.remove('onb-open'); }
  function profile() {
    const o = O(), u = get('user', null); if (!u) return open(0);
    const m = document.createElement('div'); m.className = 'pmodal';
    m.innerHTML = `<div class="pcard"><div class="pav">${esc((u.name || '?')[0].toUpperCase())}</div><h3>${esc(o.profile)}</h3>
      <label>${esc(o.name)}<input id="pName" value="${esc(u.name)}"></label><label>${esc(o.email)}<input id="pMail" type="email" value="${esc(u.email)}"></label>
      <div class="pbtns"><button class="btn" id="pSave">${esc(o.edit)}</button><button class="btn ghost" id="pClose">${esc(o.close)}</button></div>
      <button class="link" id="pOut">${esc(o.logout)}</button> · <button class="link" id="pReset">${esc(o.resetAll)}</button><p class="opriv">${esc(o.privacy)}</p></div>`;
    document.body.appendChild(m);
    const shut = () => m.remove();
    $('#pClose', m).onclick = shut; m.onclick = e => { if (e.target === m) shut(); };
    $('#pSave', m).onclick = () => { const name = $('#pName', m).value.trim(), email = $('#pMail', m).value.trim(); if (name) set('user', { ...u, name, email }); shut(); window.dispatchEvent(new Event('koi:user')); };
    $('#pOut', m).onclick = () => { localStorage.removeItem('koi:user'); shut(); window.dispatchEvent(new Event('koi:user')); open(0); };
    let armed = false;
    $('#pReset', m).onclick = e => {
      if (!armed) { armed = true; e.target.textContent = o.confirmReset + ' ✓'; e.target.classList.add('danger'); return; }
      const keep = get('lang', null); Object.keys(localStorage).filter(k => k.startsWith('koi:')).forEach(k => localStorage.removeItem(k)); if (keep) set('lang', keep); shut(); location.reload();
    };
  }
  window.KoiOnb = { open, close, profile, user: () => get('user', null) };
})();
