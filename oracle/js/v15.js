/* Koi Oracle v15 — back button & title in the header, section heroes with a living seal, small polish */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const stack = [];
  let A = null, cur = 'home';
  const CJK = /[\u3400-\u9fff\uf900-\ufaff]+$/;

  function header() {
    const top = $('header.top'); if (!top || $('.xback', top)) return;
    const b = document.createElement('button');
    b.className = 'xback'; b.hidden = true; b.setAttribute('aria-label', (window.KOI_ARIA || [])[0] || 'Back');
    b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    b.onclick = back;
    const t = document.createElement('span'); t.className = 'xtitle';
    top.insertBefore(t, top.firstChild); top.insertBefore(b, top.firstChild);
  }
  function back() {
    if (window.KoiScene && document.body.classList.contains('medfull')) { const lb = $('#lBack'); if (lb) return lb.click(); }
    let to = 'home';
    while (stack.length) { const v = stack.pop(); if (v !== cur) { to = v; break; } }
    go(to, true);
  }
  function go(v, isBack) { if (window.__koi && window.__koi.go) { if (isBack) skipPush = true; (window.__koi.glide || window.__koi.go)(v); } }
  let skipPush = false;
  function paintHeader(v) {
    header();
    const b = $('.xback'), t = $('.xtitle'), br = $('header.top .brand');
    if (b) b.hidden = v === 'home';
    let title = '';
    try { title = v === 'profile' && window.KoiV13 && KoiV13.accTitle ? KoiV13.accTitle() : (A && A.U && A.U.sec && A.U.sec[v]) ? ((A.U.navShort || {})[v] || A.U.sec[v][0]) : ''; } catch (e) { }
    if (!title) { const h = $(`.view[data-v="${v}"] .xhero h2`) || $(`.view[data-v="${v}"] .sheet h2`); if (h) title = h.textContent.replace(/\s*·.*$/, ''); }
    if (t) t.textContent = v === 'home' ? '' : title;
    if (br) br.classList.toggle('xhide', v !== 'home' && !!title);
  }

  function decorate(root) {
    $$('.sheet > h2:not([data-x])', root).forEach(h => {
      if (h.closest('.mplay')) { h.dataset.x = 1; return; }
      const raw = h.textContent.trim(), m = raw.match(/^(.*?)\s*·\s*([\u3400-\u9fff\uf900-\ufaff]+)\s*$/);
      h.dataset.x = 1;
      if (!m) return;
      const hero = document.createElement('div'); hero.className = 'xhero';
      hero.innerHTML = window.KoiShop ? KoiShop.banner((h.closest('.view') || h).dataset.v, m[2]) : '';
      const nh = document.createElement('h2'); nh.dataset.x = 1; nh.textContent = m[1]; nh.style.setProperty('--w', Math.max(5, ...m[1].split(/[\s-]+/).map(w => w.length)));
      hero.appendChild(nh);
      h.replaceWith(hero);
      const lead = hero.nextElementSibling;
      if (lead && lead.classList.contains('lead')) hero.appendChild(lead);
      const orn = document.createElement('div'); orn.className = 'xorn'; orn.setAttribute('aria-hidden', 'true'); orn.innerHTML = '<span></span>';
      hero.after(orn);
    });
    $$('.mplay .lead:not([data-x])', root).forEach(l => { l.dataset.x = 1; l.onclick = e => { e.stopPropagation(); l.classList.toggle('open'); }; });
    $$('.mplay:not([data-x])', root.classList && root.classList.contains('mplay') ? root.parentNode : root).forEach(pl => {
      pl.dataset.x = 1; const btn = $('#mpPlay', pl); let tm = 0;
      const sync = () => { clearTimeout(tm); if (btn && btn.classList.contains('on')) tm = setTimeout(() => pl.classList.add('immersed'), 2600); else pl.classList.remove('immersed'); };
      if (btn) new MutationObserver(sync).observe(btn, { attributes: true, attributeFilter: ['class'] });
      pl.addEventListener('click', e => { if (e.target.closest('button,a,input,select,label')) return; pl.classList.toggle('immersed'); });
    });
  }

  function init() {
    header();
    const main = $('#main'); if (!main) return;
    decorate(main);
    new MutationObserver(muts => { for (const m of muts) for (const n of m.addedNodes) if (n.nodeType === 1) decorate(n.parentNode || n); }).observe(main, { childList: true, subtree: true });
    paintHeader(document.body.dataset.view || 'home');
  }

  (window.KOI_EXT = window.KOI_EXT || []).push({
    init(api) { A = api; },
    onShow(v, prev) {
      if (prev && prev !== v && !skipPush) stack.push(prev);
      skipPush = false; if (stack.length > 30) stack.shift();
      cur = v;
      if (v !== 'med' && window.KoiScene && document.body.classList.contains('medfull')) KoiScene.stop();
      requestAnimationFrame(() => { const main = $('#main'); if (main) decorate(main); paintHeader(v); });
    }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', () => paintHeader(document.body.dataset.view || 'home'));
})();
