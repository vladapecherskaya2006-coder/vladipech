/* Koi Oracle — app */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem('koi:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('koi:' + k, JSON.stringify(v)); } catch (e) { } }
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- language ---------- */
  const navLang = (navigator.language || 'en').slice(0, 2);
  let lang = store.get('lang', ({ ru: 'ru', uk: 'uk', de: 'de', es: 'es', it: 'it' })[navLang] || 'en'); if (!['ru', 'uk', 'en', 'de', 'es', 'it'].includes(lang)) lang = 'en';
  let L = I18N[lang] || I18N.en, C, U;
  /* the big text packs of the other languages are loaded only when somebody uses that language */
  const PACK = { de: 'lang_de', uk: 'lang_uk', es: 'lang_es', it: 'lang_it' }, packs = {};
  const pack = l => !PACK[l] ? Promise.resolve() : packs[l] || (packs[l] = new Promise((yes, no) => { const s = document.createElement('script'); s.src = `js/${PACK[l]}.js`; s.onload = yes; s.onerror = () => { delete packs[l]; no(); }; document.head.appendChild(s); }));
  let wish = 0;
  function setLang(l) { const n = ++wish; if (!PACK[l] || CONTENT[l]) return useLang(l); return pack(l).then(() => { if (n === wish) useLang(l); }, () => { $('#lang').value = lang; }); }
  const t = k => L.ui[k];
  const ARIA = { ru: ['Назад', 'Аккаунт', 'Язык', 'Карта', 'Закрыть'], uk: ['Назад', 'Акаунт', 'Мова', 'Карта', 'Закрити'], en: ['Back', 'Account', 'Language', 'Card', 'Close'], de: ['Zurück', 'Konto', 'Sprache', 'Karte', 'Schließen'], es: ['Atrás', 'Cuenta', 'Idioma', 'Carta', 'Cerrar'], it: ['Indietro', 'Account', 'Lingua', 'Carta', 'Chiudi'] };
  const aria = () => { const a = window.KOI_ARIA = ARIA[lang] || ARIA.en; [['.xback', 0], ['#profBtn', 1], ['#lang', 2]].forEach(([q, i]) => { const e = $(q); if (e) e.setAttribute('aria-label', a[i]); }); };
  function useLang(l) {
    lang = l; L = I18N[l]; store.set('lang', l); document.documentElement.lang = l === 'uk' ? 'uk' : l;
    C = Object.assign({}, CONTENT[l] || CONTENT.en);
    U = UI2[l];
    C.chat = Object.assign({}, (CONTENT[l] || CONTENT.en).chat, U.chat || {});
    if (U.moonPhases) { C.moonPhases = U.moonPhases; C.moonAdvice = U.moonAdvice; }
    $('#lang').value = l;
    $('#installBtn').textContent = t('install'); aria();
    buildNav();
    renderAll();
    go(view);
  }

  /* ---------- pond ---------- */
  /* the water lies behind every page; the landscape stands above it on the home page and at the sign-in and drifts away while scrolling */
  const skyEl = $('#sky'), mainEl = $('#main'), regOpen = () => document.body.classList.contains('onb-open');
  const vis = e => e.offsetWidth > 0;
  const skyOn = () => regOpen() || view === 'home';
  const skyShift = () => { const k = innerWidth > 640 ? 0 : innerWidth / 390; return regOpen() ? ($('#reg .rwrap.low') ? 0 : 60 * k) : 60 * k + mainEl.scrollTop * .55; };
  function paintSky() {
    const o = !skyOn() ? 0 : regOpen() ? 1 : Math.max(0, 1 - mainEl.scrollTop / (innerHeight * .62));
    skyEl.style.opacity = o.toFixed(3); if (skyOn()) skyEl.style.transform = `translate3d(0,${-skyShift().toFixed(1)}px,0)`; KoiFX.sky(o, skyShift());
  }
  const water = {
    pond: $('#water'), sky: skyEl,
    top() { if (!skyOn()) return 56; const hz = innerWidth > 640 ? 384 * Math.max(innerWidth / 1440, .66) : 290 * innerWidth / 390; return Math.max(regOpen() ? 0 : 56, hz - skyShift()); },
    cards: () => (regOpen() ? $$('#reg .rwrap') : $$('.view.on .sheet, .view.on [data-perch], .oracle-ui:not([hidden]) .lines')).filter(vis),
    dry: () => regOpen() ? [] : $$('.view.on [data-dry], .view.on .otop').filter(vis)
  };
  let mapT = 0, mapL = 0; const remap = () => { const n = Date.now(); clearTimeout(mapT); if (n - mapL > 160) { mapL = n; KoiFX.map(); } else mapT = setTimeout(remap, 170); };
  const refit = () => { paintSky(); KoiFX.scan(); remap(); };
  let rf = 0; const later = () => { if (!rf) rf = requestAnimationFrame(() => { rf = 0; refit(); }); };
  mainEl.addEventListener('scroll', () => { if (view === 'home') paintSky(); remap(); }, { passive: true });
  function startWater() {
    paintSky(); KoiFX.water(water); KoiFX.go(); refit();
    let rt, w0 = innerWidth, h0 = innerHeight; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (innerWidth === w0 && Math.abs(innerHeight - h0) < 130) return refit(); w0 = innerWidth; h0 = innerHeight; KoiFX.water(water); refit(); }, 180); });
    new MutationObserver(ms => { if (ms.some(m => m.type === 'childList' || !/^(CANVAS|VIDEO|IMG|INPUT)$/.test(m.target.tagName))) later(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  }
  addEventListener('pointerdown', e => {
    if (view !== 'oracle' || !e.target.closest || e.target.closest('.sheet,nav,header,.oracle-ui button,input,select,button,textarea,.modal,.v13m,#reg')) return;
    castLine();
  });

  /* ---------- navigation ---------- */
  let view = 'home';
  const IDS = SECTIONS.map(s => s[0]).concat(['profile', 'settings', 'me', 'divine', 'path']);
  // one <section> per id
  IDS.forEach(id => { if (!document.querySelector(`.view[data-v="${id}"]`)) { const s = document.createElement('section'); s.className = 'view'; s.dataset.v = id; $('#main').appendChild(s); } });
  function buildNav() {
    const btn = ([id, ch]) => `<button data-go="${id}" class="${id === view ? 'on' : ''}" aria-label="${esc(U.sec[id][1])}"><span class="ch">${ch}</span><span class="lb">${esc((U.navShort || {})[id] || U.sec[id][0])}</span></button>`;
    $('nav.tabs .wrap').innerHTML = SECTIONS.map(btn).join('');
    $('#rail').innerHTML = U.groups.map((g, gi) => `<div class="rg"><small>${esc(g)}</small>${SECTIONS.filter(s => s[2] === gi).map(([id, ch]) =>
      `<button data-go="${id}" class="${id === view ? 'on' : ''}"><span class="ch">${ch}</span><span><b>${esc(U.sec[id][0])}</b><i>${esc(U.sec[id][1])}</i></span></button>`).join('')}</div>`).join('');
    $$('[data-go]').forEach(b => b.onclick = () => glide(b.dataset.go));
  }
  function go(v) {
    if (!IDS.includes(v)) v = 'home';
    const prev = view; view = v;
    if (prev !== v) { skyEl.classList.add('fd'); clearTimeout(skyEl.__t); skyEl.__t = setTimeout(() => skyEl.classList.remove('fd'), 520); }
    $$('.view').forEach(s => s.classList.toggle('on', s.dataset.v === v));
    $$('[data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === v));
    const nb = $(`nav.tabs [data-go="${v}"]`); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    $('#oracleUI').hidden = v !== 'oracle';
    if (prev !== v) { $('#main').scrollTop = 0; $('header.top').classList.remove('solid'); }
    document.body.dataset.view = v;
    if (dirty.has(v)) renderView(v);
    EXT.forEach(x => x.onShow && x.onShow(v, prev));
    if (location.hash !== '#' + v) history.replaceState(null, '', v === 'home' ? location.pathname + location.search : '#' + v);
  }
  /* from one section to another: the old page melts into the new one, the pond behind them goes on living and is never bared */
  let melt = null;
  function glide(v) {
    if (v === view || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden) return go(v);
    const h = document.documentElement; h.classList.add('vt'); const m = melt = document.startViewTransition(() => { go(v); refit(); });
    const end = () => { if (melt === m) { melt = null; h.classList.remove('vt'); } }; m.ready.catch(() => { }); m.finished.then(end, end);
  }
  const EXT = window.KOI_EXT || [];
  $('#main').addEventListener('scroll', () => $('header.top').classList.toggle('solid', $('#main').scrollTop > 60), { passive: true });

  /* ---------- birth data ---------- */
  let birth = store.get('birth', null); // {date:'YYYY-MM-DD', time:'HH:MM'|null, place:{name,lat,lon,tz}}
  function tzOffsetMin(tz, ms) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    const p = Object.fromEntries(f.formatToParts(new Date(ms)).filter(x => x.type !== 'literal').map(x => [x.type, +x.value]));
    return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second) - ms) / 60000);
  }
  function toUTC(y, m, d, h, mi, tz) {
    const local = Date.UTC(y, m - 1, d, h, mi);
    let ms = local;
    for (let i = 0; i < 4; i++) { const n = local - tzOffsetMin(tz, ms) * 60000; if (n === ms) break; ms = n; }
    const D = new Date(ms);
    return { y: D.getUTCFullYear(), m: D.getUTCMonth() + 1, d: D.getUTCDate(), h: D.getUTCHours(), mi: D.getUTCMinutes() };
  }
  function birthCalc() {
    const [y, m, d] = birth.date.split('-').map(Number);
    const noTime = !birth.time;
    const [h, mi] = noTime ? [12, 0] : birth.time.split(':').map(Number);
    const utc = toUTC(y, m, d, h, mi, birth.place.tz);
    return { local: { y, m, d, h, mi, noTime }, utc, noTime };
  }
  function cityLabel(c) { return c[0].split('|')[0] + ', ' + c[1]; }
  function birthSummary() {
    const p = birth.place;
    return `<div class="summary"><span>${esc(birth.date.split('-').reverse().join('.'))}${birth.time ? ', ' + esc(birth.time) : ''}, ${esc(p.name)}</span> <button class="link" data-act="edit">${t('edit')}</button></div>`;
  }
  /* ---------- full city database (lazy) ---------- */
  const GEO = { ready: false, p: null };
  function normCity(x) { return String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ё/g, 'е').replace(/[’'`ʼ]/g, '').replace(/[-‐]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function loadGeo() {
    if (GEO.p) return GEO.p;
    GEO.p = KoiPlaces.load().then(() => { if (!KoiPlaces.ready) throw 0; GEO.ready = true; }).catch(() => { GEO.p = null; });
    return GEO.p;
  }
  /* js/places.js knows all spellings and "city, country"; until it is loaded the short built-in list answers */
  function searchCities(q) { return window.KoiPlaces && KoiPlaces.ready ? KoiPlaces.search(q, lang) : searchCities0(normCity(String(q).split(',')[0])); }
  function searchCities0(q) {
    const out = [], seen = new Set(), ru = lang === 'ru' || lang === 'uk';
    const push = (label, cc, sub, lat, lon, tz) => { const key = label + cc + Math.round(lat * 10) + Math.round(lon * 10); if (seen.has(key)) return; seen.add(key); out.push({ label, cc, sub, lat, lon, tz }); };
    CITIES.filter(c => c[0].split('|').map(normCity).some(n => n.startsWith(q) || n.includes(' ' + q))).slice(0, 8).forEach(c => push(c[0].split('|')[ru && c[0].split('|')[2] ? 2 : 0], c[1], c[1], c[2], c[3], c[4]));
    return out;
  }
  function koiSpin(sz) {
    const fish = (col, rot) => `<g transform="rotate(${rot} 50 50)"><path d="M50 14c9 0 15 6 15 13s-6 12-15 14c-3 1-5 4-5 7l-6 6 2-9c-5-3-7-8-6-13 1-10 7-18 15-18z" fill="${col}"/><circle cx="58" cy="22" r="1.6" fill="#160607"/></g>`;
    return `<span class="koispin" style="width:${sz}px;height:${sz}px"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="rgba(179,17,27,.18)" stroke-width="2"/>${fish('#8e2a20', 0)}${fish('#e8a33a', 180)}</svg></span>`;
  }
  window.koiSpin = koiSpin;

  function birthForm(host, done) {
    const b = birth || {};
    const myTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    const [by, bm, bd] = b.date ? b.date.split('-').map(Number) : [null, null, null];
    const [bh, bmi] = b.time ? b.time.split(':').map(Number) : [null, null];
    const opt = (v, label, sel) => `<option value="${v}" ${sel ? 'selected' : ''}>${label}</option>`;
    const pad = n => String(n).padStart(2, '0');
    host.innerHTML = `<div class="card"><h3 style="margin-top:0">${t('birthTitle')}</h3>
      <div class="row kfrow"><div class="field"><label for="fDate">${t('date')}</label>
        <input id="fDate" class="kf" type="text" inputmode="numeric" autocomplete="bday" maxlength="10" placeholder="${esc(KoiFields.ph(lang).date)}" value="${bd ? pad(bd) + '.' + pad(bm) + '.' + by : ''}">
        <div class="dhint">${esc(KoiFields.ph(lang).dHint)}</div></div>
      <div class="field"><label for="fTime">${t('time')}</label>
        <input id="fTime" class="kf" type="text" inputmode="numeric" maxlength="5" placeholder="${esc(KoiFields.ph(lang).time)}" value="${bh != null ? pad(bh) + ':' + pad(bmi || 0) : ''}">
        <div class="dhint">${esc(KoiFields.ph(lang).tHint)}</div></div></div>
      <label class="check"><input type="checkbox" id="fNoTime" ${b.date && !b.time ? 'checked' : ''}> ${t('unknownTime')}</label>
      <div class="field"><label>${t('place')}</label><input id="fCity" autocomplete="off" placeholder="${t('placeHint')}" value="${b.place && !b.place.manual ? esc(b.place.name) : ''}"><div class="sugg" hidden></div></div>
      <label class="check"><input type="checkbox" id="fManual" ${b.place && b.place.manual ? 'checked' : ''}> ${t('manual')}</label>
      <div id="fMan" ${b.place && b.place.manual ? '' : 'hidden'}><div class="row">
        <div class="field"><label>${t('coords')}</label><input id="fLat" inputmode="decimal" placeholder="47.80" value="${b.place && b.place.manual ? b.place.lat : ''}"></div>
        <div class="field"><label>&nbsp;</label><input id="fLon" inputmode="decimal" placeholder="13.04" value="${b.place && b.place.manual ? b.place.lon : ''}"></div></div>
        <div class="field"><label>${t('tz')}</label><select id="fTz"><option>${esc((b.place && b.place.tz) || myTz)}</option></select></div></div>
      <div class="err" id="fErr"></div>
      <button class="btn" id="fGo">${t('calc')}</button></div>`;
    let picked = b.place && !b.place.manual ? b.place : null;
    const city = $('#fCity', host), sug = $('.sugg', host), noT = $('#fNoTime', host), tEl = KoiFields.time($('#fTime', host)), dEl = KoiFields.date($('#fDate', host));
    const parseDate = str => { const p = KoiFields.parseDate(str); return p ? { d: p.d, mo: p.m, y: p.y } : null; };
    const setNoTime = () => { tEl.disabled = noT.checked; if (noT.checked) tEl.value = ''; tEl.classList.remove('kf-bad'); };
    noT.onchange = setNoTime; setNoTime();
    let tzFilled = false;
    const fillTz = () => { if (tzFilled) return; tzFilled = true; const cur = $('#fTz', host).value; const zones = Intl.supportedValuesOf ? Intl.supportedValuesOf('timeZone') : ['UTC']; $('#fTz', host).innerHTML = zones.map(z => `<option ${z === cur ? 'selected' : ''}>${z}</option>`).join(''); };
    $('#fTz', host).onfocus = fillTz; $('#fTz', host).onpointerdown = fillTz;
    $('#fManual', host).onchange = e => { $('#fMan', host).hidden = !e.target.checked; city.disabled = e.target.checked; if (e.target.checked) fillTz(); };
    city.disabled = $('#fManual', host).checked;
    let last = [];
    const showCities = () => {
      picked = null;
      const q = city.value.trim();
      if (normCity(q).length < 2) { sug.hidden = true; return; }
      const res = searchCities(q);
      if (GEO.ready && !KoiPlaces.full && !res.some(c => c.exact)) KoiPlaces.loadSmall().then(() => { if (city.value.trim() === q && !picked) showCities(); });
      last = res;
      if (!res.length && (!GEO.ready || !KoiPlaces.full)) { sug.innerHTML = `<div class="sload">${koiSpin(28)} <span>${esc(U.loadingCities || '…')}</span></div>`; sug.hidden = false; }
      else { sug.innerHTML = res.map((c, i) => `<div data-k="${i}">${esc(c.label)} <small>${esc(c.sub)}</small></div>`).join('') || `<div class="sload"><small>${esc(U.noCity || '')}</small></div>`; sug.hidden = false; }
    };
    city.oninput = () => { showCities(); if (!GEO.ready) loadGeo().then(() => { if (document.activeElement === city || city.value) showCities(); }); };
    city.onfocus = () => loadGeo();
    sug.onclick = e => {
      const d = e.target.closest('[data-k]'); if (!d) return;
      const c = last[+d.dataset.k];
      picked = { name: c.label + ', ' + (c.country || c.cc), lat: c.lat, lon: c.lon, tz: c.tz };
      city.value = picked.name; sug.hidden = true;
    };
    $('#fGo', host).onclick = () => {
      const err = $('#fErr', host);
      const pd = parseDate(dEl.value);
      if (!pd) { err.textContent = KoiFields.ph(lang).errDate; dEl.classList.add('kf-bad'); dEl.focus(); return; }
      const pt = KoiFields.parseTime(tEl.value);
      if (!noT.checked && tEl.value.trim() && !pt) { err.textContent = KoiFields.ph(lang).errTime; tEl.classList.add('kf-bad'); tEl.focus(); return; }
      const date = `${String(pd.y).padStart(4, '0')}-${pad(pd.mo)}-${pad(pd.d)}`;
      const time = !noT.checked && pt ? pt.hhmm : null;
      let place = picked;
      if (!place && GEO.ready && !$('#fManual', host).checked) { const x = KoiPlaces.exact(city.value, lang); if (x) { place = KoiPlaces.place(x); city.value = place.name; sug.hidden = true; } }
      if ($('#fManual', host).checked) {
        const lat = parseFloat($('#fLat', host).value.replace(',', '.')), lon = parseFloat($('#fLon', host).value.replace(',', '.'));
        if (!isFinite(lat) || !isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) { err.textContent = t('needPlace'); return; }
        place = { name: `${lat.toFixed(2)}, ${lon.toFixed(2)}`, lat, lon, tz: $('#fTz', host).value, manual: true };
      }
      if (!place) { err.textContent = t('needPlace'); return; }
      birth = { date, time, place };
      store.set('birth', birth);
      done();
    };
  }

  /* ---------- Chinese ---------- */
  const ANIMAL_CH = { rat: '鼠', ox: '牛', tiger: '虎', rabbit: '兔', dragon: '龙', snake: '蛇', horse: '马', goat: '羊', monkey: '猴', rooster: '鸡', dog: '狗', pig: '猪' };
  const EL_CH = { wood: '木', fire: '火', earth: '土', metal: '金', water: '水' };
  const elTag = el => `<span class="tag" style="background:var(--${el})">${EL_CH[el]} ${L.elements[el][0]}</span>`;
  function renderChinese() {
    const host = $('[data-v=chinese]');
    host.innerHTML = `<div class="sheet"><h2>${esc(U.sec.chinese[0])} · 命</h2><p class="lead">${t('homeCards')[0]}</p><div id="cBody"></div></div>`;
    const body = $('#cBody', host);
    if (!birth) { birthForm(body, renderAll); return; }
    const c = birthCalc();
    const r = BaZi.bazi(c.local, c.utc);
    const an = L.animals[r.animal];
    const yy = r.yearYang ? t('yang') : t('yin');
    const dmEl = r.dayMasterEl;
    const ord = ['wood', 'fire', 'earth', 'metal', 'water'];
    const max = Math.max(...ord.map(e => r.count[e]));
    const strongest = ord.filter(e => r.count[e] === max), weakest = ord.filter(e => r.count[e] === Math.min(...ord.map(x => r.count[x])));
    const pils = r.pillars.map(p => `<div class="pil ${p.key === 'day' ? 'dm' : ''}"><small>${t('pillars')[p.key]}</small>
      <div class="c" style="color:var(--${p.stemEl})">${p.stem}</div><div class="c" style="color:var(--${p.branchEl})">${p.branch}</div>
      <div class="py">${p.stemPy} ${p.branchPy}</div><div class="py">${L.elements[p.stemEl][0]} · ${L.animals[p.animal][0]}</div></div>`).join('');
    body.innerHTML = birthSummary() + `
      <div class="card big"><div class="bigch">${ANIMAL_CH[r.animal]}</div><div>
        <small class="note">${t('yearOf')} ${r.chineseYear}</small><h4>${an[0]}</h4>
        ${elTag(r.yearElement)}<span class="tag" style="background:#444">${yy}</span></div></div>
      <div class="card"><p style="margin:0;line-height:1.5">${an[1]}</p></div>
      <h3>${t('dayMaster')}</h3>
      <div class="card big"><div class="bigch" style="background:var(--${dmEl})">${BaZi.STEMS[r.dayMaster]}</div><p style="margin:0;line-height:1.5">${L.stems[r.dayMaster]}</p></div>
      <h3>${t('pillarsTitle')}</h3>
      <div class="pillars ${r.pillars.length === 3 ? 'p3' : ''}">${pils}</div>
      ${c.noTime ? `<p class="note">${t('noTimeNote')}</p>` : ''}
      <h3>${t('balance')}</h3>
      <div class="card bars">${ord.map(e => `<div class="b"><span>${EL_CH[e]} ${L.elements[e][0]}</span><i style="width:${8 + r.count[e] * 34}px;background:var(--${e})"></i> ${r.count[e]}</div>`).join('')}</div>
      <div class="card"><p style="margin:0 0 6px"><b>${t('strongest')}:</b> ${strongest.map(e => L.elements[e][0] + ' — ' + L.elements[e][1]).join('; ')}</p>
      <p style="margin:0"><b>${t('weakest')}:</b> ${weakest.map(e => L.elements[e][0] + ' — ' + L.elements[e][1]).join('; ')}</p></div>
      <div id="y2027"></div>${askBoxHTML('cAsk', C.cnAskTitle || '', C.askPh || '', C.cnHint)}<p class="note">${t('disclaimer')}</p>`;
    bindEdit(body);
    if (window.KoiV13) KoiV13.goatBlock($('#y2027', body), r.animal);
    bindAsk(body, 'cAsk', q => {
      const tp = detectTopic(q);
      return `${tp ? '**' + C.qMap[tp].title + '**\n\n' : ''}**${t('dayMaster')}: ${BaZi.STEMS[r.dayMaster]} — ${L.elements[dmEl][0]}.** ${L.stems[r.dayMaster]}\n\n**${t('strongest')}:** ${strongest.map(e => L.elements[e][0] + ' — ' + L.elements[e][1]).join('; ')}\n**${t('weakest')}:** ${weakest.map(e => L.elements[e][0] + ' — ' + L.elements[e][1]).join('; ')}\n\n${an[1]}\n\n${C.qClose || ''}`;
    }, () => `Section: Chinese astrology / BaZi. Year animal ${r.animal} (${r.yearElement}), Day Master ${BaZi.STEMS[r.dayMaster]} (${r.dayMasterEl}, ${r.dayMasterYang ? 'yang' : 'yin'}), pillars ${r.pillars.map(p => p.key + ':' + p.stem + p.branch).join(' ')}, element counts ${JSON.stringify(r.count)}.`);
  }
  function bindEdit(body) { const b = $('[data-act=edit]', body); if (b) b.onclick = () => { birthForm(body, renderAll); }; }

  /* ---------- Natal ---------- */
  const PG = { sun: '☉', moon: '☽', mercury: '☿', venus: '♀', mars: '♂', jupiter: '♃', saturn: '♄', uranus: '♅', neptune: '♆', pluto: '♇', node: '☊' };
  const SG = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'].map(g => g + '︎');
  const g = s => s + '︎';
  const fmtDeg = d => `${Math.floor(d)}°${String(Math.floor((d % 1) * 60)).padStart(2, '0')}′`;
  const ASP_COL = { conjunction: '#a9783a', sextile: '#2f5f8a', square: '#8e2a20', trine: '#4f8a3c', opposition: '#8e2a20' };
  function wheelSVG(ch) {
    const S = 420, C = S / 2, R1 = 200, R2 = 168, R3 = 120, R4 = 88;
    const asc = ch.houses ? ch.houses.asc : 0;
    const ang = lon => (180 + (lon - asc)) * Math.PI / 180; // ASC at left, counter-clockwise
    const P = (lon, r) => [C + r * Math.cos(ang(lon)), C - r * Math.sin(ang(lon))];
    let s = `<svg class="wheel" viewBox="0 0 ${S} ${S}" xmlns="http://www.w3.org/2000/svg" font-family="'Segoe UI Symbol','Apple Symbols','Noto Sans Symbols',serif">`;
    s += `<circle cx="${C}" cy="${C}" r="${R1}" fill="#8e2a20"/><circle cx="${C}" cy="${C}" r="${R2}" fill="#ead9b8"/><circle cx="${C}" cy="${C}" r="${R4}" fill="#e6d3ae" stroke="rgba(34,16,16,.15)"/>`;
    for (let i = 0; i < 12; i++) {
      const [x1, y1] = P(i * 30, R1), [x2, y2] = P(i * 30, R2);
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#f7eddf" stroke-width="1"/>`;
      const [tx, ty] = P(i * 30 + 15, (R1 + R2) / 2);
      s += `<text x="${tx}" y="${ty + 7}" text-anchor="middle" font-size="19" fill="#f7eddf">${SG[i]}</text>`;
    }
    for (let d = 0; d < 360; d += 5) { const [a, b] = P(d, R2), [c2, e] = P(d, R2 - (d % 30 === 0 ? 10 : 5)); s += `<line x1="${a}" y1="${b}" x2="${c2}" y2="${e}" stroke="rgba(34,16,16,.35)"/>`; }
    if (ch.houses) {
      ch.houses.cusps.forEach((cu, i) => {
        const [x1, y1] = P(cu, R2), [x2, y2] = P(cu, R4), main = i % 3 === 0;
        s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${main ? '#2a1c17' : 'rgba(34,16,16,.3)'}" stroke-width="${main ? 1.6 : 1}"/>`;
        const nx = ch.houses.cusps[(i + 1) % 12], mid = cu + (((nx - cu) + 360) % 360) / 2;
        const [hx, hy] = P(mid, R4 + 10); s += `<text x="${hx}" y="${hy + 4}" text-anchor="middle" font-size="10" fill="#7a5a52" font-family="Jost,sans-serif">${i + 1}</text>`;
      });
      const [ax, ay] = P(asc, R1 + 2); s += `<text x="${ax - 4}" y="${ay - 6}" text-anchor="end" font-size="12" fill="#f7eddf" font-family="Jost,sans-serif" font-weight="700">AC</text>`;
    }
    // aspects
    for (const a of ch.aspects) {
      if (a.type === 'conjunction') continue;
      const [x1, y1] = P(ch.pos[a.a].lon, R4 - 2), [x2, y2] = P(ch.pos[a.b].lon, R4 - 2);
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ASP_COL[a.type]}" stroke-width="${a.orb < 2 ? 1.6 : 1}" opacity=".75"/>`;
    }
    // planets with spacing
    const list = Object.entries(ch.pos).map(([k, p]) => ({ k, lon: p.lon, d: p.lon })).sort((a, b) => a.lon - b.lon);
    for (let it = 0; it < 30; it++) for (let i = 0; i < list.length; i++) {
      const a = list[i], b = list[(i + 1) % list.length];
      let diff = ((b.d - a.d) + 360) % 360; if (list.length > 1 && diff < 8) { const push = (8 - diff) / 2; a.d -= push; b.d += push; }
    }
    for (const p of list) {
      const [x, y] = P(p.d, (R2 + R3) / 2 - 4), [x1, y1] = P(p.lon, R2), [x2, y2] = P(p.lon, R2 - 8);
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8e2a20" stroke-width="1.5"/>`;
      s += `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="19" fill="#2a1c17">${g(PG[p.k])}</text>`;
    }
    return s + '</svg>';
  }
  function renderNatal() {
    const host = $('[data-v=natal]');
    host.innerHTML = `<div class="sheet"><h2>${t('natalTitle')} · 星</h2><p class="lead">${t('homeCards')[1]}</p>${U.contentNote ? `<p class="cnote">${esc(U.contentNote)}</p>` : ''}<div id="nBody"></div></div>`;
    const body = $('#nBody', host);
    if (!birth) { birthForm(body, renderAll); return; }
    const c = birthCalc();
    const ch = Astro.chart({ ...c.utc, lat: c.noTime ? null : birth.place.lat, lon: birth.place.lon });
    const sg = i => L.signs[i][0];
    const big3 = [['sun', ch.pos.sun], ['moon', ch.pos.moon]];
    let three = `<div class="three"><div class="card"><small>${L.planets.sun[0]}</small><b>${g(SG[ch.pos.sun.sign])} ${sg(ch.pos.sun.sign)}</b></div>
      <div class="card"><small>${L.planets.moon[0]}</small><b>${g(SG[ch.pos.moon.sign])} ${sg(ch.pos.moon.sign)}</b></div>`;
    if (ch.houses) { const as = Math.floor(ch.houses.asc / 30); three += `<div class="card"><small>${t('ascendant')}</small><b>${SG[as]} ${sg(as)}</b></div>`; }
    three += '</div>';
    const plan = Astro.PLANETS.map(k => {
      const p = ch.pos[k];
      const hs = p.house ? ` · ${p.house}${lang === 'de' ? '. ' : ' '}${t('houseWord')}` : '';
      return `<div class="card pl"><div class="g">${g(PG[k])}</div><div><h5>${L.planets[k][0]} — ${sg(p.sign)} ${fmtDeg(p.deg)}${hs}${p.retro ? ' · ℞ ' + t('retro') : ''}</h5>
        <p><b>${t('focus')}</b> ${L.planets[k][1]}</p><p><b>${t('style')}</b> ${L.signs[p.sign][1]}</p>${p.house ? `<p><b>${t('area')}</b> ${L.houses[p.house - 1]}</p>` : ''}</div></div>`;
    }).join('');
    const asp = ch.aspects.slice(0, 8).map(a => `<div class="card pl"><div class="g" style="font-size:18px">${g(PG[a.a])}${g(PG[a.b])}</div><div><h5>${L.planets[a.a][0]} ${L.aspects[a.type][0]} ${L.planets[a.b][0]} <span class="note">${t('orb')} ${a.orb.toFixed(1)}°</span></h5><p>${L.aspects[a.type][1]}</p></div></div>`).join('');
    let houseInfo = '';
    if (ch.houses) {
      const as = Math.floor(ch.houses.asc / 30), mc = Math.floor(ch.houses.mc / 30);
      houseInfo = `<p class="note">${t('ascendant')}: ${sg(as)} ${fmtDeg(ch.houses.asc % 30)} · ${t('mc')}: ${sg(mc)} ${fmtDeg(ch.houses.mc % 30)} · ${ch.houses.system === 'placidus' ? t('housesNote') : t('equalNote')}</p>`;
    }
    body.innerHTML = birthSummary() + `<h3 style="margin-top:12px">${t('bigThree')}</h3>${three}${wheelSVG(ch)}${houseInfo}
      ${c.noTime ? `<p class="note">${t('noTimeNote')}</p>` : ''}${c.local.y < 1800 || c.local.y > 2050 ? `<p class="cnote">${esc(U.precNote)}</p>` : ''}
      ${natalReport(ch)}
      <h3>${t('planetsTitle')}</h3>${plan}<h3>${t('aspectsTitle')}</h3>${asp}${natalDeep(ch, c.noTime)}<p class="note">${t('disclaimer')}</p>`;
    bindAsk(body, 'nAsk', q => natalAnswer(q, ch), q => 'Section: natal chart. ' + natalContext(ch));
    bindEdit(body);
  }

  /* ---------- natal: personal consultation-style reading ---------- */
  const fill = (tpl, o) => tpl.replace(/\{(\w+)\}/g, (m, k) => o[k] != null ? o[k] : m);
  function saturnReturns(ch) {
    if (!birth) return [];
    const [y, m, d] = birth.date.split('-').map(Number), natal = ch.pos.saturn.lon, out = [], MS = C.monthsShort || CONTENT.en.monthsShort;
    for (const base of [27, 56]) {
      let best = null, bestD = 999;
      for (let mo = 0; mo <= 60; mo++) {
        const dt = new Date(Date.UTC(y + base, m - 1 + mo, 15)); const tl = Astro.chart({ y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: 15, h: 12, mi: 0, lat: null, lon: 0 }).pos.saturn.lon;
        const dd = Math.abs(((tl - natal + 540) % 360) - 180); if (dd < bestD) { bestD = dd; best = dt; }
      }
      if (best && bestD < 4) out.push(MS[best.getUTCMonth()] + ' ' + best.getUTCFullYear());
    }
    return out;
  }
  function natalReport(ch) {
    const X = C, R = X.rep; if (!R) return '';
    const lc = t2 => t2 && lang !== 'de' && !Astro.PLANETS.some(k => t2.startsWith(L.planets[k][0])) ? t2.charAt(0).toLowerCase() + t2.slice(1) : t2;
    const pn = k => L.planets[k][0], sg = i => L.signs[i][0], sgi = i => (X.signsIn ? X.signsIn[i] : sg(i)), H = !!ch.houses;
    const inH = n => Astro.PLANETS.filter(k => k !== 'node' && ch.pos[k].house === n);
    const hs = k => ch.pos[k].house ? ` (${ch.pos[k].house}${lang === 'de' ? '. ' : ' '}${t('houseWord')})` : '';
    const cuspSign = n => Math.floor(ch.houses.cusps[n - 1] / 30);
    const para = (title, body, open) => `<details class="card prac repch" ${open ? 'open' : ''}><summary><h5>${esc(title)}</h5></summary><div class="reptext">${mdx(body)}</div></details>`;
    let out = `<div class="report"><h3>${esc(R.title)}</h3><p class="note">${esc(R.lead)}</p>${!H ? `<p class="cnote">${esc(R.noTime)}</p>` : ''}`;
    // 1. who
    const S = ch.pos.sun, Mo = ch.pos.moon;
    let who = fill(R.who, { sun: sgi(S.sign), sunHow: X.signHow[S.sign], sunGift: X.signGift[S.sign], sunHouse: S.house ? X.pih.sun[S.house - 1] : '',
      moon: sgi(Mo.sign), moonHow: X.signHow[Mo.sign], moonGift: X.signGift[Mo.sign], moonHouse: Mo.house ? X.pih.moon[Mo.house - 1] : '',
      asc: H ? fill(R.asc, { asc: sgi(Math.floor(ch.houses.asc / 30)), ascHow: X.signHow[Math.floor(ch.houses.asc / 30)] }) : '' });
    out += para(R.ch.who, who, true);
    // 2. money
    const V = ch.pos.venus, J = ch.pos.jupiter;
    let money = '';
    if (H) {
      const s2 = cuspSign(2), r2 = RULER[s2], rh = ch.pos[r2].house;
      money += fill(R.moneyA, { s2: sg(s2), how2: X.signHow[s2], gift2: X.signGift[s2], risk2: X.signRisk[s2] }) + '\n\n';
      money += fill(R.moneyRuler, { ruler: pn(r2), rh, channel: X.moneyChannel[rh - 1] }) + '\n\n';
      const in2 = inH(2); if (in2.length) money += fill(R.moneyIn, { list: in2.map(pn).join(', '), texts: lc(in2.map(k => X.pih[k][1]).join(' ')) }) + '\n\n';
      money += fill(R.moneyVenus, { vs: sgi(V.sign), vh: hs('venus'), vhow: X.signHow[V.sign] }) + ' ';
      money += fill(R.moneyJup, { jh: J.house, jtext: lc(X.pih.jupiter[J.house - 1]) }) + '\n\n';
      money += '**' + R.moneySteps + '**\n' + [...X.moneySteps[rh - 1], ...X.moneySteps[J.house - 1].slice(0, 1)].map(x => '• ' + x).join('\n');
      const jp = transitPeriods('jupiter', [2, 10], ch); if (jp.length) money += '\n\n' + fill(X.qWhen, { h: '2, 10' }) + '\n' + jp.map(x => '• ' + x).join('\n');
    } else money += fill(R.moneyNoTime, { vs: sgi(V.sign), js: sgi(J.sign), vhow: X.signHow[V.sign], jhow: X.signHow[J.sign] });
    out += para(R.ch.money, money);
    // 3. career
    let car = '';
    const Sa = ch.pos.saturn, N = ch.pos.node;
    if (H) {
      const mc = Math.floor(ch.houses.mc / 30), r10 = RULER[cuspSign(10)], rh = ch.pos[r10].house;
      car += fill(R.careerA, { mc: sgi(mc), howMc: X.signHow[mc] }) + '\n\n';
      const in10 = inH(10); if (in10.length) car += fill(R.careerIn, { list: in10.map(pn).join(', '), texts: lc(in10.map(k => X.pih[k][9]).join(' ')) }) + '\n\n';
      car += fill(R.careerRuler, { ruler: pn(r10), rh, area: X.housesDeep[rh - 1][0] }) + '\n\n';
    }
    car += fill(R.careerSat, { ss: sgi(Sa.sign), sh: hs('saturn'), show: X.signHow[Sa.sign] }) + (Sa.house ? ' ' + X.pih.saturn[Sa.house - 1] : '') + '\n\n';
    car += fill(R.careerNode, { ns: sgi(N.sign), nh: hs('node'), nhow: X.signHow[N.sign] }) + '\n\n';
    const sr = saturnReturns(ch); if (sr.length) car += fill(R.satReturn, { date: sr[0], date2: sr[1] || '—' });
    if (H) { const jp = transitPeriods('jupiter', [10], ch); if (jp.length) car += '\n\n' + fill(X.qWhen, { h: '10' }) + '\n' + jp.map(x => '• ' + x).join('\n'); }
    out += para(R.ch.career, car);
    // 4. love
    let love = '';
    const Ma = ch.pos.mars;
    if (H) {
      const s5 = cuspSign(5), s7 = cuspSign(7), r7 = RULER[s7], rh = ch.pos[r7].house;
      love += fill(R.loveA, { s5: sg(s5), how5: X.signHow[s5], s7: sg(s7), how7: X.signHow[s7] }) + '\n\n';
      love += fill(R.loveMeet, { ruler: pn(r7), rh, meet: X.meetPlace[rh - 1] }) + '\n\n';
      const in7 = inH(7); if (in7.length) love += fill(R.loveIn, { list: in7.map(pn).join(', '), texts: lc(in7.map(k => X.pih[k][6]).join(' ')) }) + '\n\n';
    }
    love += fill(R.loveVenus, { vs: sgi(V.sign), vhow: X.signHow[V.sign], vtext: V.house ? X.pih.venus[V.house - 1] : '', ms: sgi(Ma.sign), mhow: X.signHow[Ma.sign] }) + '\n\n';
    const lp = transitPeriods('jupiter', [5, 7], ch);
    love += lp.length ? R.loveWhen + '\n' + lp.map(x => '• ' + x).join('\n') : R.loveWhenNone;
    out += para(R.ch.love, love);
    // 5. growth
    const main = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'];
    const strong = main.filter(k => ['dom', 'exa'].includes(dignity(k, ch.pos[k].sign))), weak = main.filter(k => ['det', 'fal'].includes(dignity(k, ch.pos[k].sign)));
    let gr = strong.length ? fill(R.strong, { list: strong.map(k => pn(k) + ' ' + sgi(ch.pos[k].sign) + ' — ' + lc(X.planetsDeep[k][1])).join('; ') }) + '\n\n' : '';
    gr += weak.length ? fill(R.weak, { list: weak.map(k => pn(k) + ' ' + sgi(ch.pos[k].sign)).join(', ') }) + '\n' + weak.map(k => '• ' + pn(k) + ': ' + X.planetsDeep[k][3][0]).join('\n') : R.none;
    out += para(R.ch.growth, gr);
    // 5b. exact key years
    if (X.tr) { const hs2 = transitHits(ch); out += para(X.tr.title, X.tr.lead + '\n\n' + (hs2.length ? hs2.map(h => hitLine(h, ch)).join('\n\n') : X.tr.none), true); }
    // 6. timeline
    if (H) {
      const tl = (pl, from, months) => { const res = []; const now = new Date(); let cur = null; const MS = X.monthsShort;
        for (let m = 0; m <= months; m += 1) { const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + m, 15)); const h = houseOf(Astro.chart({ y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: 15, h: 12, mi: 0, lat: null, lon: 0 }).pos[pl].lon, ch.houses.cusps);
          if (!cur || cur.h !== h) { if (cur) res.push(cur); cur = { h, from: d, to: d }; } else cur.to = d; }
        res.push(cur); return res.map(r => fill(R.tlHouse, { period: (r.from.getTime() === r.to.getTime() ? '' : MS[r.from.getUTCMonth()] + ' ' + r.from.getUTCFullYear() + ' – ') + MS[r.to.getUTCMonth()] + ' ' + r.to.getUTCFullYear(), n: r.h, title: X.houseTitleShort[r.h - 1] })); };
      out += para(R.ch.timeline, R.tlJup + '\n' + tl('jupiter', 0, 36).map(x => '• ' + x).join('\n') + '\n\n' + R.tlSat + '\n' + tl('saturn', 0, 36).map(x => '• ' + x).join('\n') + '\n\n' + R.close);
    }
    return out + '</div>';
  }


  /* ---------- exact transit periods (Saturn/Jupiter over personal points) ---------- */
  function transitHits(ch) {
    if (ch._tr) return ch._tr;
    const T = { sun: ch.pos.sun.lon, moon: ch.pos.moon.lon, mercury: ch.pos.mercury.lon, venus: ch.pos.venus.lon, mars: ch.pos.mars.lon };
    if (ch.houses) { T.asc = ch.houses.asc; T.mc = ch.houses.mc; }
    const SPEC = { saturn: [[0, 2.5], [90, 2.5], [180, 2.5], [270, 2.5]], jupiter: [[0, 3], [120, 3], [240, 3]] };
    const now = new Date(), y0 = now.getUTCFullYear() - 4, y1 = now.getUTCFullYear() + 8, act = {}, done = [];
    for (let y = y0; y <= y1; y++) for (let m = 0; m < 12; m++) for (const dd of [1, 16]) {
      const d = new Date(Date.UTC(y, m, dd)), P = Astro.chart({ y, m: m + 1, d: dd, h: 12, mi: 0, lat: null, lon: 0 }).pos;
      for (const tp in SPEC) for (const tg in T) for (const [asp, orb] of SPEC[tp]) {
        const sep = Math.abs(((P[tp].lon - T[tg] - asp) % 360 + 540) % 360 - 180), key = tp + '|' + tg + '|' + asp;
        if (sep <= orb) { const a = act[key]; if (a && d - a.to < 200 * 864e5) a.to = d; else { if (a) done.push(a); act[key] = { tp, tg, asp: asp === 270 ? 90 : asp === 240 ? 120 : asp, from: d, to: d }; } }
      }
    }
    Object.values(act).forEach(a => done.push(a));
    return ch._tr = done.sort((a, b) => a.from - b.from);
  }
  function hitLine(h, ch) {
    const R = C.tr, MS = C.monthsShort || CONTENT.en.monthsShort, now = new Date();
    const f = d => MS[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
    const period = (h.from.getUTCFullYear() === h.to.getUTCFullYear() && h.from.getUTCMonth() === h.to.getUTCMonth()) ? f(h.from) : f(h.from) + ' – ' + f(h.to);
    const mark = h.to < now ? R.past : h.from <= now ? R.now : '';
    const hn = h.tg === 'asc' || h.tg === 'mc' ? 0 : ch.pos[h.tg].house;
    const eff = R.eff[(h.tp === 'saturn' ? 'sat' : 'jup') + h.asp];
    return fill(R.line, { period, mark, tp: R.tp[h.tp], target: R.target[h.tg], house: hn ? ` (${hn}${lang === 'de' ? '. ' : ' '}${t('houseWord')})` : '', asp: R.asp[h.asp], eff, theme: R.theme[h.tg], todo: R.todo[h.tp] });
  }

  /* ---------- natal: deep reading ---------- */
  const RULER = ['mars', 'venus', 'mercury', 'moon', 'sun', 'mercury', 'venus', 'pluto', 'jupiter', 'saturn', 'uranus', 'neptune'];
  const DIGN = { // [domicile[], exaltation, detriment[], fall]
    sun: [[4], 0, [10], 6], moon: [[3], 1, [9], 7], mercury: [[2, 5], 5, [8, 11], 11], venus: [[1, 6], 11, [7, 0], 5], mars: [[0, 7], 9, [6, 1], 3],
    jupiter: [[8, 11], 3, [2, 5], 9], saturn: [[9, 10], 6, [3, 4], 0], uranus: [[10], -1, [4], -1], neptune: [[11], -1, [5], -1], pluto: [[7], -1, [1], -1]
  };
  function dignity(k, sign) {
    const d = DIGN[k]; if (!d) return 'neu';
    if (d[0].includes(sign)) return 'dom'; if (d[1] === sign) return 'exa'; if (d[2].includes(sign)) return 'det'; if (d[3] === sign) return 'fal'; return 'neu';
  }
  function natalDeep(ch, noTime) {
    const X = C, sg = i => L.signs[i][0], pn = k => L.planets[k][0];
    const EL = ['fire', 'earth', 'air', 'water'];
    const main = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
    // how to read
    let s = `<details class="card howto" open><summary><h5>${esc(X.howTitle)}</h5></summary><div class="how4">${X.natalHow.map(h => `<div><b>${esc(h[0])}</b><span>${esc(h[1])}</span></div>`).join('')}</div></details>`;
    // accents: elements + busiest house
    const cnt = { fire: 0, earth: 0, air: 0, water: 0 }; main.forEach(k => cnt[EL[ch.pos[k].sign % 4]]++);
    const mx = Math.max(...Object.values(cnt)), mn = Math.min(...Object.values(cnt));
    const many = EL.filter(e => cnt[e] === mx), few = EL.filter(e => cnt[e] === mn && cnt[e] <= 1);
    s += `<h3>${esc(X.accentTitle)}</h3><div class="card"><h5>${esc(X.elementsTitle)}</h5><div class="elbars">${EL.map(e => `<div><span>${esc(X.elementsInfo[e][0])}</span><i style="width:${10 + cnt[e] * 26}px" class="el-${e}"></i><b>${cnt[e]}</b></div>`).join('')}</div>
      ${many.map(e => `<p>${esc(X.elMany.replace('{el}', X.elementsInfo[e][0]).replace('{d}', X.elementsInfo[e][1]))}</p>`).join('')}${few.map(e => `<p>${esc(X.elFew.replace('{el}', (lang === 'de' ? X.elementsInfo[e][0] : X.elementsInfo[e][0].toLowerCase())).replace('{d}', X.elementsInfo[e][1]))}</p>`).join('')}`;
    if (ch.houses) {
      const hc = Array(13).fill(0); main.forEach(k => hc[ch.pos[k].house]++);
      const top = hc.indexOf(Math.max(...hc));
      s += `<p><b>${esc(X.accentHouse.replace('{n}', top).replace('{t}', X.housesDeep[top - 1][0]))}</b></p>`;
    }
    s += '</div>';
    // planet strength
    s += `<h3>${esc(X.strengthTitle)}</h3><p class="note">${esc(X.strengthIntro)}</p>`;
    s += [...main, 'node'].map(k => {
      const p = ch.pos[k], dg = dignity(k, p.sign), weak = dg === 'det' || dg === 'fal', D = X.planetsDeep[k];
      return `<details class="card prac pstr ${weak ? 'weak' : dg === 'dom' || dg === 'exa' ? 'strong' : ''}" ${weak ? 'open' : ''}><summary><h5><span class="pg">${g(PG[k])}</span> ${esc(pn(k))} — ${esc(sg(p.sign))}${p.house ? ' · ' + p.house + (lang === 'de' ? '. ' : ' ') + t('houseWord') : ''}</h5>
        <small><span class="dg dg-${dg}">${esc(X.dignity[dg])}</span>${p.retro ? ' · ℞ ' + t('retro') : ''}</small></summary>
        ${X.pih ? `<div class="you2"><b>${esc(X.youTitle)}:</b> ${esc(X.planetSignTpl.replace('{poss}', (X.poss || {})[k] || '').replace('{planet}', pn(k)).replace('{how}', X.signHow[p.sign]))}${p.house && X.pih[k] ? ' ' + esc(X.pih[k][p.house - 1]) : ''}</div>` : ''}
        ${X.tr && X.signRisk ? `<p><b>${esc(X.tr.hard)}:</b> ${esc(X.signRisk[p.sign])}</p>` : ''}${X.tr && X.tr.target[k] ? (() => { const hh = transitHits(ch).filter(h => h.tg === k && h.to >= new Date()).slice(0, 3); return hh.length ? `<div class="you2"><b>${esc(X.tr.cardTitle)}:</b><br>${hh.map(h => mdx(hitLine(h, ch))).join('<br><br>')}</div>` : ''; })() : ''}
        <p><b>${esc(X.rulesLabel)}:</b> ${esc(D[0])}</p>${weak ? `<p><b>${esc(X.weakLabel)}:</b> ${esc(D[2])}</p>` : `<p><b>${esc(X.strongLabel)}:</b> ${esc(D[1])}</p><p class="note"><b>${esc(X.weakLabel)}:</b> ${esc(D[2])}</p>`}
        <p><b>${esc(X.boostLabel)}:</b></p><ul>${D[3].map(x => `<li>${esc(x)}</li>`).join('')}</ul>${p.retro && k !== 'node' ? `<p class="note">${esc(X.retroNote)}</p>` : ''}</details>`;
    }).join('');
    // houses
    s += `<h3>${esc(X.housesTitle)}</h3>`;
    if (!ch.houses) { s += `<p class="note">${t('noTimeNote')}</p>` + askBoxHTML('nAsk', X.askTitle, X.askPh); return s; }
    s += ch.houses.cusps.map((cu, i) => {
      const n = i + 1, sign = Math.floor(cu / 30), H = X.housesDeep[i], ruler = RULER[sign], rp = ch.pos[ruler];
      const inside = main.concat('node').filter(k => ch.pos[k].house === n);
      return `<details class="card prac hcard" ${i === 0 ? 'open' : ''}><summary><h5><span class="hn">${n}</span> ${esc(H[0])}</h5><small>${esc(X.cuspSign)}: ${SG[sign]} ${esc(sg(sign))}${inside.length ? ' · ' + inside.map(k => g(PG[k])).join(' ') : ''}</small></summary>
        <p>${esc(H[1])}</p>
        ${X.cuspTpl ? `<div class="you2"><b>${SG[sign]} ${esc(sg(sign))} — ${esc(lang === 'de' ? X.youTitle : X.youTitle.toLowerCase())}:</b> ${esc(X.cuspTpl.replace('{area}', X.houseArea[i]).replace('{how}', X.signHow[sign]).replace('{gift}', X.signGift[sign]).replace('{risk}', X.signRisk[sign]))}</div>` : `<p><b>${SG[sign]} ${esc(sg(sign))}:</b> ${esc(L.signs[sign][1])}</p>`}
        ${inside.length ? `<p><b>${esc(X.planetsIn)}:</b></p><ul>${inside.map(k => `<li><b>${g(PG[k])} ${esc(pn(k))}</b> — ${esc(X.pih && X.pih[k] ? X.pih[k][i] : L.planets[k][1])}</li>`).join('')}</ul>` : `<p class="note">${esc(X.emptyHouse.replace('{ruler}', pn(ruler)))}</p>`}
        <p class="note"><b>${esc(X.houseRuler)}:</b> ${g(PG[ruler])} ${esc(pn(ruler))} — ${esc(sg(rp.sign))}${rp.house ? ', ' + rp.house + (lang === 'de' ? '. ' : ' ') + t('houseWord') : ''}</p>
        <p class="ask">${esc(H[2])}</p></details>`;
    }).join('');
    return s + askBoxHTML('nAsk', X.askTitle, X.askPh);
  }

  /* ---------- ask-a-question (offline engine + AI when available) ---------- */
  const mdx = s2 => esc(s2).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  function askBoxHTML(id, title, ph, hint) {
    if (!C.askBtn) return '';
    return `<div class="card askbox" id="${id}"><h5>明 ${esc(title)}</h5><p class="note">${esc(hint || C.askHint)}</p>
      <div class="askrow"><textarea rows="2" placeholder="${esc(ph)}"></textarea><button class="btn">${esc(C.askBtn)}</button></div><div class="askout"></div></div>`;
  }
  function bindAsk(root, id, offline, ctx) {
    const box = $('#' + id, root); if (!box) return;
    const ta = $('textarea', box), out = $('.askout', box), btn = $('button', box);
    const run = async () => {
      const q = ta.value.trim(); if (!q) { ta.focus(); return; }
      btn.disabled = true;
      const card = document.createElement('div'); card.className = 'askans';
      card.innerHTML = `<p class="aq">«${esc(q)}»</p><div class="aa">${koiSpin(36)}</div>`;
      out.prepend(card); const aa = $('.aa', card);
      let text = null;
      if (window.KoiAI && KoiAI.available()) {
        text = await KoiAI.ask(`${ctx(q)}\nThe user asks about their own data shown above: "${q}". Answer as a professional consultant would in a paid session: specific to THEIR placements/points (name them), explain what each means for them and why, give practical steps and, if asked "when", give concrete periods with the astrological reason. 250–450 words.`, t2 => { aa.innerHTML = mdx(t2); });
      }
      if (!text) text = offline(q);
      aa.innerHTML = mdx(text); btn.disabled = false; ta.value = '';
    };
    btn.onclick = run;
    ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); run(); } };
  }
  function detectTopic(q) {
    const low = q.toLowerCase(), T = C.qTopics || {};
    for (const k of ['love', 'money', 'career', 'health', 'home', 'travel', 'purpose']) if ((T[k] || []).some(w => low.includes(w))) return k;
    return null;
  }
  function houseOf(lon, cusps) { for (let i = 0; i < 12; i++) { const a = cusps[i], b = cusps[(i + 1) % 12], d = Astro.norm(lon - a), w = Astro.norm(b - a); if (d < w) return i + 1; } return 1; }
  function transitPeriods(planet, houses, ch) {
    const out = [], now = new Date(), sunSign = ch.pos.sun.sign;
    let cur = null;
    for (let m = 0; m <= 36; m++) {
      const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + m, 15));
      const tl = Astro.chart({ y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: 15, h: 12, mi: 0, lat: null, lon: 0 }).pos[planet].lon;
      const h = ch.houses ? houseOf(tl, ch.houses.cusps) : ((Math.floor(tl / 30) - sunSign + 12) % 12) + 1;
      const hit = houses.includes(h);
      if (hit && !cur) cur = { from: d, to: d, h }; else if (hit) cur.to = d; else if (cur) { out.push(cur); cur = null; }
    }
    if (cur) out.push(cur);
    const MS = C.monthsShort || CONTENT.en.monthsShort, f = d => MS[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
    return out.map(r => (r.from.getTime() === r.to.getTime() ? f(r.from) : f(r.from) + ' – ' + f(r.to)) + ` (${r.h}${lang === 'de' ? '. ' : ' '}${t('houseWord')})`);
  }
  function natalContext(ch) {
    const sgE = i => I18N.en.signs[i][0];
    return `Natal planets: ${Astro.PLANETS.map(k => `${k} ${sgE(ch.pos[k].sign)} ${Math.floor(ch.pos[k].deg)}°${ch.pos[k].house ? ' house ' + ch.pos[k].house : ''}${ch.pos[k].retro ? ' R' : ''}`).join('; ')}. ${ch.houses ? 'House cusps: ' + ch.houses.cusps.map((c2, i) => (i + 1) + ':' + sgE(Math.floor(c2 / 30))).join(', ') + '. Asc ' + sgE(Math.floor(ch.houses.asc / 30)) + ', MC ' + sgE(Math.floor(ch.houses.mc / 30)) + '.' : 'Birth time unknown (no houses).'} Aspects: ${ch.aspects.slice(0, 10).map(a => a.a + ' ' + a.type + ' ' + a.b).join(', ')}.`;
  }
  function natalAnswer(q, ch) {
    const X = C, tp = detectTopic(q); if (!tp) return X.qGeneric;
    const M = X.qMap[tp], pn = k => L.planets[k][0], sg = i => L.signs[i][0];
    let s2 = X.qIntro.replace('{t}', M.title).replace('{h}', M.houses.join(', ')).replace('{p}', M.planets.map(pn).join(', ')) + '\n\n';
    if (ch.houses) M.houses.forEach(n => {
      const sign = Math.floor(ch.houses.cusps[n - 1] / 30);
      s2 += X.qHouse.replace('{n}', n).replace('{title}', X.housesDeep[n - 1][0]).replace('{sign}', sg(sign)).replace('{cusp}', X.cuspTpl.replace('{area}', X.houseArea[n - 1]).replace('{how}', X.signHow[sign]).replace('{gift}', X.signGift[sign]).replace('{risk}', X.signRisk[sign])) + '\n';
      const inside = Astro.PLANETS.filter(k => k !== 'node' && ch.pos[k].house === n);
      if (inside.length) inside.forEach(k => { s2 += '• ' + X.qPlanetIn.replace('{planet}', pn(k)).replace('{n}', n).replace('{text}', X.pih[k][n - 1]) + '\n'; });
      else { const r = RULER[sign], rh = ch.pos[r].house; s2 += X.qEmpty.replace('{ruler}', pn(r)).replace('{rh}', rh).replace('{rarea}', X.housesDeep[rh - 1][0]) + '\n'; }
      s2 += '\n';
    });
    M.planets.forEach(k => { const p = ch.pos[k], dg = dignity(k, p.sign);
      s2 += X.qPlanet.replace('{planet}', pn(k)).replace('{sign}', X.signsIn ? X.signsIn[p.sign] : sg(p.sign)).replace('{dg}', X.dignity[dg]).replace('{how}', X.signHow[p.sign] + (p.house && X.pih[k] ? '. ' + X.pih[k][p.house - 1] : '') + (dg === 'det' || dg === 'fal' ? ' ' + X.boostLabel + ': ' + X.planetsDeep[k][3].slice(0, 2).join(' ') : '')) + '\n'; });
    const jp = transitPeriods('jupiter', M.houses, ch), sat = transitPeriods('saturn', M.houses, ch);
    s2 += '\n' + (jp.length ? X.qWhen.replace('{h}', M.houses.join(', ')) + '\n' + jp.map(x => '• ' + x).join('\n') : X.qWhenNone);
    if (sat.length) s2 += '\n' + X.qSaturn.replace('{list}', sat.join('; '));
    return s2 + '\n\n' + X.qClose;
  }

  /* the chart in two or three lines for one theme (Ming Xin uses it) */
  function natalWhen(tp) {
    if (!birth) return ''; const c = birthCalc(), X = C, M = X.qMap[tp]; if (!M) return '';
    const ch = Astro.chart({ ...c.utc, lat: c.noTime ? null : birth.place.lat, lon: birth.place.lon }), n = { love: 7, money: 2, career: 10, travel: 9 }[tp] || M.houses[0]; let o = '';
    if (ch.houses) { const sign = Math.floor(ch.houses.cusps[n - 1] / 30); o = X.qHouse.replace('{n}', n).replace('{title}', X.housesDeep[n - 1][0]).replace('{sign}', L.signs[sign][0]).replace('{cusp}', X.cuspTpl.replace('{area}', X.houseArea[n - 1]).replace('{how}', X.signHow[sign]).replace('{gift}', X.signGift[sign]).replace('{risk}', X.signRisk[sign])) + '\n'; }
    const jp = transitPeriods('jupiter', M.houses, ch); return (o + (jp.length ? X.qWhen.replace('{h}', M.houses.join(', ')) + '\n' + jp.map(x => '• ' + x).join('\n') : X.qWhenNone)).trim();
  }

  /* ---------- Tarot ---------- */
  const SUITS = ['wands', 'cups', 'swords', 'coins'];
  const DECK = [...Array.from({ length: 22 }, (_, i) => ({ major: true, i })), ...SUITS.flatMap(suit => Array.from({ length: 14 }, (_, rank) => ({ suit, rank })))];
  const cardName = c => c.major ? L.tarot.major[c.i][0] : L.tarot.nameFmt.replace('{rank}', L.tarot.ranks[c.rank]).replace('{suit}', L.tarot.suits[c.suit]);
  const cardMeaning = (c, rev) => c.major ? L.tarot.major[c.i][rev ? 2 : 1] : L.tarot.minor[c.suit][c.rank][rev ? 1 : 0];
  function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let x = Math.imul(s ^ (s >>> 15), 1 | s); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  function hashStr(s) { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function drawCards(n, seed) {
    const r = seed != null ? rng(seed) : Math.random, pool = [...DECK.keys()], out = [];
    for (let k = 0; k < n; k++) { const j = Math.floor(r() * pool.length); out.push({ idx: pool.splice(j, 1)[0], rev: r() < 0.3 }); }
    return out;
  }
  let tSpread = 'day', tQ = '', tarotDraw = null, opened = new Set(), clar = [], dailyFor = null, picking = null;
  const PK = {
    ru: { pick: n => `Выбери ${n} ${n === 1 ? 'карту' : n < 5 ? 'карты' : 'карт'} — тяни ту, что зовёт`, got: (k, n) => `выбрано ${k} из ${n}`, shuf: 'Перемешать', auto: 'Выбрать за меня', back: 'Рубашка карт', names: { name: 'Koi Oracle', pond: 'Пруд', night: 'Луна', classic: 'Классика' } },
    uk: { pick: n => `Обери ${n} ${n === 1 ? 'карту' : n < 5 ? 'карти' : 'карт'} — тягни ту, що кличе`, got: (k, n) => `обрано ${k} з ${n}`, shuf: 'Перемішати', auto: 'Обрати за мене', back: 'Сорочка карт', names: { name: 'Koi Oracle', pond: 'Ставок', night: 'Місяць', classic: 'Класика' } },
    de: { pick: n => `Wähle ${n} ${n === 1 ? 'Karte' : 'Karten'} — zieh die, die dich ruft`, got: (k, n) => `${k} von ${n} gewählt`, shuf: 'Mischen', auto: 'Für mich wählen', back: 'Kartenrücken', names: { name: 'Koi Oracle', pond: 'Teich', night: 'Mond', classic: 'Klassisch' } },
    es: { pick: n => `Elige ${n} ${n === 1 ? 'carta' : 'cartas'}: saca la que te llame`, got: (k, n) => `${k} de ${n}`, shuf: 'Barajar', auto: 'Elegir por mí', back: 'Reverso de las cartas', names: { name: 'Koi Oracle', pond: 'Estanque', night: 'Luna', classic: 'Clásico' } },
    it: { pick: n => `Scegli ${n} ${n === 1 ? 'carta' : 'carte'}: pesca quella che ti chiama`, got: (k, n) => `${k} di ${n}`, shuf: 'Mescola', auto: 'Scegli per me', back: 'Dorso delle carte', names: { name: 'Koi Oracle', pond: 'Stagno', night: 'Luna', classic: 'Classico' } },
    en: { pick: n => `Choose ${n} ${n === 1 ? 'card' : 'cards'} — draw the one that calls you`, got: (k, n) => `${k} of ${n} chosen`, shuf: 'Shuffle', auto: 'Choose for me', back: 'Card back', names: { name: 'Koi Oracle', pond: 'Pond', night: 'Moon', classic: 'Classic' } }
  };
  const newPick = n => ({ n, pool: drawCards(22), chosen: [] });
  function dailyDraw() {
    const today = new Date().toISOString().slice(0, 10);
    let salt = store.get('salt', null); if (!salt) { salt = Math.floor(Math.random() * 1e9); store.set('salt', salt); }
    return drawCards(1, hashStr(today + salt));
  }
  function drawExcluding(n, used) {
    const pool = [...DECK.keys()].filter(i => !used.has(i)), out = [];
    for (let k = 0; k < n && pool.length; k++) out.push({ idx: pool.splice(Math.floor(Math.random() * pool.length), 1)[0], rev: Math.random() < 0.3 });
    return out;
  }
  const MAJ_EL = ['air', 'air', 'water', 'earth', 'fire', 'earth', 'air', 'water', 'fire', 'earth', 'fire', 'air', 'water', 'water', 'fire', 'earth', 'fire', 'air', 'water', 'fire', 'fire', 'earth'];
  const SUIT_EL = { wands: 'fire', cups: 'water', swords: 'air', coins: 'earth' };
  const SIGN_EL = ['fire', 'earth', 'air', 'water'];
  function sunElement() { try { if (!birth) return null; const c = birthCalc(); return SIGN_EL[Astro.chart({ ...c.utc, lat: null, lon: 0 }).pos.sun.sign % 4]; } catch (e) { return null; } }
  function dayReading(d) {
    const c = DECK[d.idx], X = C, AL = X.areaL;
    if (!AL) return '';
    let w, l, n, q;
    if (c.major) [w, l, n, q] = X.majorsToday[c.i];
    else { const R = X.rankToday[c.rank], S = X.suitArea[c.suit]; w = `${R[0]} — ${S[0]}.`; l = `${R[1]}: ${S[1]}.`; n = `${R[2]} — ${S[2]}.`; q = R[3]; }
    const el = c.major ? MAJ_EL[c.i] : SUIT_EL[c.suit], se = sunElement();
    const you = se ? (el === se ? X.elemYou.same.replace('{e}', X.elNames[el]) : X.elemYou.diff.replace('{e}', X.elNames[el]).replace('{s}', X.elNames[se])) : '';
    return `<div class="areas"><div><b>${esc(AL.work)}</b><span>${esc(w)}</span></div><div><b>${esc(AL.love)}</b><span>${esc(l)}</span></div><div><b>${esc(AL.inner)}</b><span>${esc(n)}</span></div></div>
      ${you ? `<p class="you"><b>${esc(AL.forYou)}:</b> ${esc(you)}</p>` : ''}<p class="qday"><b>${esc(AL.q)}:</b> ${esc(q)}</p>`;
  }
  function cardDeep(d, pos, full) {
    const c = DECK[d.idx], X = C;
    let logic, advice = '';
    if (c.major) { logic = X.majorsDeep[c.i][0]; advice = X.majorsDeep[c.i][1]; }
    else { const S = X.suitsDeep[c.suit]; logic = `${S[0]} (${S[1]}) — ${S[2]}. ${X.ranksDeep[c.rank]}`; }
    return `<div class="card tread ${c.major ? 'maj' : 's-' + c.suit}"><small class="pos">${pos ? esc(pos) : ''}</small><h5>${esc(cardName(c))}${d.rev ? ` <span class="rv">↺ ${t('reversed')}</span>` : ''}</h5>
      <p><b>${esc(X.meaning)}:</b> ${esc(cardMeaning(c, d.rev))}</p><p><b>${esc(X.logic)}:</b> ${esc(logic)}${d.rev ? ' ' + esc(X.revNote) : ''}</p>
      ${pos ? `<p class="note">${esc(X.inPos.replace('{p}', pos))}: ${esc(X.posHint[pos] || '')}</p>` : ''}${full ? dayReading(d) : ''}${advice ? `<p class="ask"><b>${esc(X.adviceL)}:</b> ${esc(advice)}</p>` : ''}</div>`;
  }
  function tarotSummary(all) {
    const X = C, maj = all.filter(d => DECK[d.idx].major).length, rev = all.filter(d => d.rev).length;
    const sc = {}; all.forEach(d => { const c = DECK[d.idx]; if (!c.major) sc[c.suit] = (sc[c.suit] || 0) + 1; });
    const top = Object.entries(sc).sort((a, b) => b[1] - a[1])[0];
    let s = `<p>${esc(X.sumMajors.replace('{n}', maj).replace('{t}', maj >= Math.ceil(all.length / 2) ? X.majMany : X.majFew))}</p>`;
    if (top && top[1] >= 2) s += `<p>${esc(X.sumSuit.replace('{s}', X.suitsDeep[top[0]][0]).replace('{d}', X.suitsDeep[top[0]][2]))}</p>`;
    s += `<p>${esc(X.sumRev.replace('{n}', rev).replace('{t}', rev >= Math.ceil(all.length / 2) ? X.revMany : X.revFew))}</p>`;
    return s;
  }
  function renderTarot() {
    const host = $('[data-v=tarot]'), X = C;
    const sp = X.spreads.find(s => s[0] === tSpread) || X.spreads[0], labels = sp[2];
    const today = new Date().toISOString().slice(0, 10);
    if (tSpread === 'day' && dailyFor !== today) { dailyFor = today; tarotDraw = null; picking = null; opened = new Set(); clar = []; }
    if (tSpread === 'day' && !tarotDraw && !picking) { const dp = store.get('dayPick', null); if (dp && dp.date === today && dp.d) tarotDraw = [dp.d]; else picking = newPick(1); }
    const P = PK[lang] || PK.en, curB = Cards.curBack();
    const pickHTML = () => { const ch = new Set(picking.chosen.map(c => c.pi)), N = picking.pool.length;
      return `<div class="pickwrap"><div class="pslots n${picking.n}">${Array.from({ length: picking.n }, (_, i) => `<div class="pslot ${picking.chosen[i] ? 'full' : ''}">${picking.chosen[i] ? Cards.backSVG() : '<i></i>'}<small>${esc(labels[i] || '')}</small></div>`).join('')}</div>
        <p class="phint">${esc(P.pick(picking.n))} <span>${esc(P.got(picking.chosen.length, picking.n))}</span></p>
        <div class="fan">${picking.pool.map((d, i) => `<button type="button" class="fc ${ch.has(i) ? 'gone' : ''}" data-pk="${i}" style="--a:${(-32 + i * 64 / (N - 1)).toFixed(2)}deg" aria-label="${(window.KOI_ARIA || [])[3] || 'Card'} ${i + 1}">${Cards.backSVG()}</button>`).join('')}</div>
        <p class="pbtns"><button class="link" id="pShuf">↻ ${esc(P.shuf)}</button><button class="link" id="pAuto">${esc(P.auto)}</button></p></div>`; };
    const backHTML = `<div class="backpick"><small>${esc(P.back)}</small><div>${Cards.BACKS.map(b => `<button type="button" data-back="${b}" class="${curB === b ? 'on' : ''}" title="${esc(P.names[b])}">${Cards.backSVG(b)}<span>${esc(P.names[b])}</span></button>`).join('')}</div></div>`;
    const n = tarotDraw ? tarotDraw.length : 0;
    const flip = (d, i, cls) => { const c = DECK[d.idx]; return `<div class="flip ${cls} ${opened.has(i) ? 'open' : ''}" data-i="${i}"><div class="in"><div class="bk">${Cards.backSVG()}</div><div class="f ${d.rev ? 'rev' : ''}">${Cards.cardSVG(c, cardName(c))}</div></div><small class="fl">${esc(labels[i] || '')}</small></div>`; };
    const allOpen = tarotDraw && opened.size >= n;
    const used = new Set([...(tarotDraw || []), ...clar.flatMap(x => x.cards)].map(d => d.idx));
    host.innerHTML = `<div class="sheet"><h2>${t('tarotTitle')} · 牌</h2><p class="lead">${t('tarotLead')}</p>${U.contentNote ? `<p class="cnote">${esc(U.contentNote)}</p>` : ''}
      <div class="chips">${X.spreads.map(s => `<button data-sp="${s[0]}" class="${tSpread === s[0] ? 'on' : ''}">${esc(s[1])}</button>`).join('')}</div>${backHTML}
      ${tSpread !== 'day' ? `<div class="qrow"><label class="ql">${esc(X.askQ)}</label><input class="search" id="tQ" placeholder="${esc(X.askPh)}" value="${esc(tQ)}"><button class="btn" id="tDraw">${esc(tarotDraw ? t('again') : X.drawBtn)}</button></div>` : ''}
      ${picking ? pickHTML() : ''}
      ${tarotDraw ? `${tQ && tSpread !== 'day' ? `<p class="yq"><b>${esc(X.yourQ)}:</b> «${esc(tQ)}»</p>` : ''}
      <div class="deck n${n}">${tarotDraw.map((d, i) => flip(d, i, n === 1 ? 'one' : '')).join('')}</div>
      <p class="note" style="text-align:center">${!allOpen ? t('tapReveal') + (n > 1 ? ` · <button class="link" id="tAll">${esc(X.openAll)}</button>` : '') : ''}</p>
      <div class="reading">${tarotDraw.map((d, i) => opened.has(i) ? cardDeep(d, labels[i], n <= 3) : '').join('')}</div>
      ${allOpen && n > 1 ? `<div class="card sum"><h5>${esc(X.summary)}</h5>${tarotSummary([...tarotDraw, ...clar.flatMap(x => x.cards)])}</div>` : ''}
      ${clar.map(x => `<h3>${esc(X.clarLabel)}${x.q ? ': «' + esc(x.q) + '»' : ''}</h3><div class="deck small">${x.cards.map(d => { const c = DECK[d.idx]; return `<div class="mini ${d.rev ? 'rev' : ''}">${Cards.cardSVG(c, cardName(c))}</div>`; }).join('')}</div>${x.cards.map(d => cardDeep(d, X.clarLabel)).join('')}`).join('')}
      ${allOpen ? `<div class="card clar"><h5>${esc(X.clarify)}</h5><input class="search" id="tCq" placeholder="${esc(X.clarifyPh)}"><div class="affbtns">${[1, 2, 3].map(k => `<button class="btn ghost" data-add="${k}">${esc(X['add' + k])}</button>`).join('')}</div>
        <button class="link" id="tGuide">明 ${esc(X.askGuide)} →</button></div>` : ''}` : ''}
      <p class="note">${t('disclaimer')}</p></div>`;
    $$('[data-sp]', host).forEach(b => b.onclick = () => { tSpread = b.dataset.sp; tarotDraw = null; picking = null; opened = new Set(); clar = []; renderTarot(); });
    $$('[data-back]', host).forEach(b => b.onclick = () => { store.set('cardBack', b.dataset.back); renderTarot(); });
    const finishPick = () => { tarotDraw = picking.chosen.map(c => ({ idx: c.idx, rev: c.rev })); if (tSpread === 'day') store.set('dayPick', { date: today, d: tarotDraw[0] }); picking = null; opened = new Set(); clar = []; renderTarot();
      setTimeout(() => { const dk = $('.deck', host); dk && dk.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60); };
    $$('.fc', host).forEach(b => b.onclick = () => { if (!picking || picking.chosen.length >= picking.n) return; const pi = +b.dataset.pk; if (picking.chosen.some(c => c.pi === pi)) return;
      picking.chosen.push({ ...picking.pool[pi], pi }); b.classList.add('gone');
      const done = picking.chosen.length >= picking.n; setTimeout(() => done ? finishPick() : renderTarot(), done ? 650 : 280); });
    const ps = $('#pShuf', host); if (ps) ps.onclick = () => { picking = newPick(picking.n); renderTarot(); };
    const pa = $('#pAuto', host); if (pa) pa.onclick = () => { const left = picking.pool.map((d, i) => ({ ...d, pi: i })).filter(d => !picking.chosen.some(c => c.pi === d.pi)); while (picking.chosen.length < picking.n && left.length) picking.chosen.push(left.splice(Math.floor(Math.random() * left.length), 1)[0]); finishPick(); };
    const qi = $('#tQ', host); if (qi) qi.oninput = e => tQ = e.target.value;
    const dr = $('#tDraw', host); if (dr) dr.onclick = () => { tarotDraw = null; picking = newPick(labels.length); opened = new Set(); clar = []; renderTarot(); setTimeout(() => { const f = $('.pickwrap', host); f && f.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60); };
    $$('.flip', host).forEach(f => f.onclick = () => { const i = +f.dataset.i; if (opened.has(i)) return; opened.add(i); f.classList.add('open'); setTimeout(renderTarot, 750); });
    const ta = $('#tAll', host); if (ta) ta.onclick = () => { tarotDraw.forEach((_, i) => opened.add(i)); $$('.flip', host).forEach(f => f.classList.add('open')); setTimeout(renderTarot, 750); };
    $$('[data-add]', host).forEach(b => b.onclick = () => { clar.push({ q: ($('#tCq', host).value || '').trim(), cards: drawExcluding(+b.dataset.add, used) }); renderTarot(); setTimeout(() => { const h = $$('.reading ~ h3', host).pop(); h && h.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); });
    const tg = $('#tGuide', host); if (tg) tg.onclick = () => {
      const lines = tarotDraw.map((d, i) => `${labels[i]}: ${cardName(DECK[d.idx])}${d.rev ? ' (' + t('reversed') + ')' : ''}`).concat(clar.flatMap(x => x.cards.map(d => `${X.clarLabel}${x.q ? ' «' + x.q + '»' : ''}: ${cardName(DECK[d.idx])}${d.rev ? ' (' + t('reversed') + ')' : ''}`)));
      store.set('chatPrefill', { topic: 'tarot', text: `${tQ ? X.yourQ + ': ' + tQ + '\n' : ''}${sp[1]}:\n${lines.join('\n')}` }); go('chat');
    };
  }

  /* ---------- I Ching oracle ---------- */
  const TRI_KEY = [7, 1, 2, 4, 0, 6, 5, 3]; // Qian Zhen Kan Gen Kun Xun Li Dui (bits bottom→top)
  const KW = [[1, 25, 6, 33, 12, 44, 13, 10], [34, 51, 40, 62, 16, 32, 55, 54], [5, 3, 29, 39, 8, 48, 63, 60], [26, 27, 4, 52, 23, 18, 22, 41],
    [11, 24, 7, 15, 2, 46, 36, 19], [9, 42, 59, 53, 20, 57, 37, 61], [14, 21, 64, 56, 35, 50, 30, 38], [43, 17, 47, 31, 45, 28, 49, 58]];
  const triIdx = bits => TRI_KEY.indexOf(bits[0] + bits[1] * 2 + bits[2] * 4);
  const hexNum = yang => KW[triIdx(yang.slice(3, 6))][triIdx(yang.slice(0, 3))];
  let lines = [], lastCoins = null;
  function castLine() {
    if (lines.length >= 6) return;
    const coins = [0, 0, 0].map(() => Math.random() < 0.5 ? 3 : 2);
    const v = coins.reduce((a, b) => a + b, 0);
    lines.push(v); lastCoins = coins;
    renderOracleUI();
    if (lines.length === 6) setTimeout(renderOracle, 900);
  }
  const lnHTML = (yang, mv) => `<div class="ln ${mv ? 'mv' : ''}">${yang ? '<i></i>' : '<i></i><i></i>'}</div>`;
  function renderOracleUI() {
    const ui = $('#oracleUI');
    const ls = Array.from({ length: 6 }, (_, i) => i < lines.length ? lnHTML(lines[i] % 2 === 1, lines[i] === 6 || lines[i] === 9) : '<div class="ln empty"><i></i></div>').join('');
    ui.innerHTML = (lines.length < 6 ? `<div class="coins">${lastCoins ? lastCoins.map(c => `<div class="coin ${c === 3 ? 'y' : ''}"></div>`).join('') : ''}</div>` : '') +
      `<div class="lines">${ls}</div>` + (lines.length < 6 ? `<button type="button" class="hint ocast">${t('cast')} · ${t('lineOf')} ${lines.length + 1} ${t('of')} 6</button>` : '');
    const cb = ui.querySelector('.ocast'); if (cb) cb.onclick = () => { const r = cb.getBoundingClientRect(); KoiFX.tap(r.left + r.width / 2, r.top - 120); castLine(); };
  }
  function renderOracle() {
    const host = $('[data-v=oracle]');
    const q = store.get('q', '');
    if (lines.length < 6) {
      host.innerHTML = `<div class="otop"><h2>${t('oracleTitle')}</h2><p>${t('oracleLead')}</p><input id="oQ" placeholder="${t('question')}" value="${esc(q)}"></div>`;
      $('#oQ').oninput = e => store.set('q', e.target.value);
      renderOracleUI(); return;
    }
    $('#oracleUI').innerHTML = '';
    const yang = lines.map(v => v % 2 ? 1 : 0), moving = lines.map(v => v === 6 || v === 9);
    const n1 = hexNum(yang), changed = yang.map((y, i) => moving[i] ? 1 - y : y), n2 = moving.some(Boolean) ? hexNum(changed) : null;
    const fig = (ys, mv) => `<div class="hexfig">${ys.map((y, i) => lnHTML(y, mv && mv[i])).join('')}</div>`;
    const X = C, IL = X.ichL, TG = X.trigrams;
    const tri = ys => { const lo = triIdx(ys.slice(0, 3)), up = triIdx(ys.slice(3, 6)); return { lo: TG[lo], up: TG[up] }; };
    const block = (n, ys, mv, label, main) => {
      const D = X.hexDeep ? X.hexDeep[n - 1] : null, T = tri(ys);
      return `<div class="card hexcard"><div class="hexrow">${fig(ys, mv)}<div style="flex:1;min-width:180px"><small class="note">${label}</small>
        <div class="hexnum">${n} · ${esc(L.hex[n - 1][0])}</div><p class="hexq">${esc(L.hex[n - 1][1])}</p></div></div>
        ${IL ? `<div class="trig"><div><span class="tg">${T.up[1]}</span><b>${esc(IL.upper)}: ${esc(T.up[0])}</b><small>${esc(T.up[2])}</small></div><div><span class="tg">${T.lo[1]}</span><b>${esc(IL.lower)}: ${esc(T.lo[0])}</b><small>${esc(T.lo[2])}</small></div></div>
        <p class="note">${esc(IL.logicIntro)} ${esc(T.up[0])} + ${esc(T.lo[0])}.</p>` : ''}
        ${D ? `<p><b>${esc(IL.meaning)}:</b> ${esc(D[0])}</p>${main ? `<div class="areas"><div><b>${esc(IL.work)}</b><span>${esc(D[2])}</span></div><div><b>${esc(IL.love)}</b><span>${esc(D[3])}</span></div></div>` : ''}<p class="ask"><b>${esc(IL.advice)}:</b> ${esc(D[1])}</p>` : ''}</div>`;
    };
    const mvList = moving.map((m, i) => m ? i + 1 : null).filter(Boolean);
    host.innerHTML = `<div class="sheet"><h2>${t('oracleTitle')} · 易</h2>${U.contentNote ? `<p class="cnote">${esc(U.contentNote)}</p>` : ''}
      ${q ? `<p class="yq"><b>${esc(IL ? IL.yourQ : t('question'))}:</b> «${esc(q)}»</p>` : ''}
      ${block(n1, yang, moving, t('primary'), true)}
      ${mvList.length ? `<div class="card"><h5>${esc(IL ? IL.lines : t('moving'))}: ${mvList.join(', ')}</h5>${IL ? `<ul>${mvList.map(k => `<li>${esc(X.linePos[k - 1])}</li>`).join('')}</ul>` : ''}</div>` : `<p class="note">${t('noMoving')}</p>`}
      ${n2 ? `<h3>${esc(IL ? IL.future : t('becoming'))}</h3>${block(n2, changed, null, t('becoming'), false)}` : ''}
      <div style="text-align:center"><button class="btn" id="oReset">${t('reset')}</button></div><p class="note">${t('disclaimer')}</p></div>`;
    $('#oReset').onclick = () => { lines = []; lastCoins = null; renderOracle(); $('#main').scrollTop = 0; };
  }

  /* ---------- Home ---------- */
  function moonNow() {
    const d = new Date(), ch = Astro.chart({ y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), h: d.getUTCHours(), mi: d.getUTCMinutes(), lat: null, lon: 0 });
    const el = Astro.norm(ch.pos.moon.lon - ch.pos.sun.lon);
    return { phase: Math.floor((el + 22.5) / 45) % 8, sign: ch.pos.moon.sign, illum: Math.round((1 - Math.cos(el * Math.PI / 180)) * 50), elong: el };
  }
  function moonSVG(el, size = 40) {
    const k = Math.cos(el * Math.PI / 180), waxing = el < 180, r = 18, rx = Math.abs(k) * r;
    const lit = waxing ? 1 : 0;
    return `<svg viewBox="0 0 40 40" width="${size}" height="${size}"><circle cx="20" cy="20" r="18" fill="#3a1a1a"/>` +
      `<path d="M20 2 A18 18 0 0 ${lit} 20 38 A${rx} 18 0 0 ${k > 0 ? (waxing ? 0 : 1) : (waxing ? 1 : 0)} 20 2Z" fill="#f7eddf"/></svg>`;
  }
  function renderHome() {
    const host = $('[data-v=home]');
    const m = moonNow();
    const today = new Date().toISOString().slice(0, 10);
    const dpk = store.get('dayPick', null), dd = dpk && dpk.date === today && dpk.d ? dpk.d : null, dc = dd ? DECK[dd.idx] : null;
    const NP = ({ es: ['Saca tu carta', 'Elígela de la baraja: tu carta del día te espera.'], it: ['Pesca la tua carta', 'Sceglila dal mazzo: la tua carta del giorno ti aspetta.'], ru: ['Вытяни свою карту', 'Выбери её сам(а) из колоды — карта дня ждёт тебя.'], uk: ['Витягни свою карту', 'Обери її сам(а) з колоди — карта дня чекає на тебе.'], de: ['Zieh deine Karte', 'Wähle sie selbst aus dem Deck — deine Tageskarte wartet.'] })[lang] || ['Draw your card', 'Pick it yourself from the deck — your card of the day is waiting.'];
    const r = rng(hashStr('rune' + today + store.get('salt', 1)));
    const ri = Math.floor(r() * 24);
    const cats = Object.keys(C.affirmations), cat = cats[Math.floor(r() * cats.length)];
    const aff = C.affirmations[cat][Math.floor(r() * C.affirmations[cat].length)];
    const user = window.KoiOnb ? KoiOnb.user() : null;
    const today_ = (() => {
        const W = {
          moon: `<button class="tcard" data-go2="witch">${moonSVG(m.elong)}<div><small>${U.moonNow}</small><b>${C.moonPhases[m.phase]}</b><span>${U.moonSigns ? U.moonSigns[m.sign] : lang === 'de' ? C.signsIn[m.sign] : U.moonIn + ' ' + L.signs[m.sign][0]} · ${m.illum}%</span><span>${C.moonAdvice[m.phase]}</span></div></button>`,
          card: `<button class="tcard" data-go2="tarot"><div class="ic">牌</div><div><small>${U.cardToday}</small><b>${dc ? esc(cardName(dc)) + (dd.rev ? ' ↺' : '') : esc(NP[0])}</b><span>${dc ? esc(cardMeaning(dc, dd.rev)).slice(0, 110) + '…' : esc(NP[1])}</span></div></button>`,
          rune: `<button class="tcard" data-go2="runes"><div class="ic rune">${RUNE_GLYPHS[ri]}</div><div><small>${U.runeToday}</small><b>${esc(C.runes[ri][0])} — ${esc(C.runes[ri][1])}</b><span>${esc(C.runes[ri][4])}</span></div></button>`,
          aff: `<button class="tcard" data-go2="aff"><div class="ic">愿</div><div><small>${U.affToday}</small><b class="q">«${esc(aff)}»</b></div></button>`
        };
        const order = window.KoiV13 ? KoiV13.order() : ['moon', 'card', 'rune', 'aff'];
        return order.map(id => W[id] || (window.KoiV13 ? KoiV13.widget(id) : '')).join('');
    })();
    host.innerHTML = KoiShop.home({ lang, drawn: !!dc, hello: KoiShop.hello(lang, user && user.name), title: t('homeTitle'), lead: t('homeLead'), today: today_,
      sections: SECTIONS.filter(x => x[2] > 0).map(([id, ch]) => [id, ch, U.sec[id][0], U.sec[id][1]]), tagline: t('tagline'),
      made: t('madeBy').replace('@vladipech.ai', '<a href="https://www.instagram.com/vladipech.ai/" target="_blank" rel="noopener">@vladipech.ai</a>') });
    KoiShop.bind(host);
    $$('[data-go2]', host).forEach(b => b.onclick = () => glide(b.dataset.go2));
    if (window.KoiV13) KoiV13.bindHome(host);
  }
  const RUNE_GLYPHS = ['ᚠ','ᚢ','ᚦ','ᚨ','ᚱ','ᚲ','ᚷ','ᚹ','ᚺ','ᚾ','ᛁ','ᛃ','ᛇ','ᛈ','ᛉ','ᛊ','ᛏ','ᛒ','ᛖ','ᛗ','ᛚ','ᛜ','ᛞ','ᛟ'];

  const API = {
    $, $$, esc, store, go, get lang() { return lang; }, get L() { return L; }, get C() { return C; }, get U() { return U; }, t,
    get birth() { return birth; }, birthCalc, birthForm, birthSummary, bindEdit, renderAll: () => renderAll(),
    DECK, cardName, cardMeaning, drawCards, rng, hashStr, hexNum, askBoxHTML, bindAsk, detectTopic, natalWhen, moonNow, moonSVG, RUNE_GLYPHS, get view() { return view; }
  };
  const RENDER = { home: renderHome, chinese: renderChinese, natal: renderNatal, tarot: renderTarot, oracle: renderOracle };
  const dirty = new Set();
  function renderView(v) {
    dirty.delete(v);
    if (RENDER[v]) return RENDER[v]();
    for (const x of EXT) { x.init && x.init(API); if (x.views && x.views[v]) return x.views[v](); }
  }
  function renderAll() { EXT.forEach(x => x.init && x.init(API)); IDS.forEach(id => dirty.add(id)); renderView(view); }

  /* ---------- install ---------- */
  let deferred = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('#installBtn').hidden = false; });
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (ios && !standalone && /github\.io$/.test(location.hostname)) $('#installBtn').hidden = false;
  $('#installBtn').onclick = async () => {
    if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; $('#installBtn').hidden = true; }
    else { $('#modalText').textContent = t('installHint'); $('#modal').classList.add('on'); }
  };
  $('#modalOk').onclick = () => $('#modal').classList.remove('on');
  if ('serviceWorker' in navigator && /github\.io$/.test(location.hostname)) {
    /* a fresh version replaces an old cached one right after opening (never while the person is typing) */
    const had = !!navigator.serviceWorker.controller; let once = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!had || once || performance.now() > 20000) return;
      if ([...document.querySelectorAll('input:not([type=checkbox]),textarea')].some(i => i.value) || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return;
      once = true; location.reload();
    });
    /* the offline copy is saved later, when the first screens are already calm */
    const reg = () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { });
    had ? setTimeout(reg, 1500) : setTimeout(reg, 12000);
  }

  $('#lang').onchange = e => setLang(e.target.value);
  view = location.hash.slice(1) || 'home';
  const first = pack(lang).catch(() => { lang = 'en'; }).then(() => { useLang(lang); startWater(); begin(); });
  function begin() {
  const pb = $('#profBtn');
  const paintProf = () => { const u = window.KoiOnb && KoiOnb.user(); if (!pb) return; if (window.KoiV13) return KoiV13.paintAvatar(pb, u); pb.textContent = u ? (u.name || '?')[0].toUpperCase() : '☺'; };
  if (pb) pb.onclick = () => (KoiOnb.user() ? glide('profile') : KoiOnb.open(0));
  addEventListener('koi:user', () => { paintProf(); dirty.add('home'); if (view === 'home') renderView('home'); });
  paintProf();
  if (window.KoiOnb && !KoiOnb.user() && !/[?&]noonb/.test(location.search)) KoiOnb.open(0);
  const boot = $('#boot'); if (boot) { const age = () => Date.now() - (window.__splashT0 || 0); let gone = 0; const hide = () => { if (gone) return; gone = 1; boot.classList.add('out'); setTimeout(() => boot.remove(), 800); }; if (boot.style.display === 'none') boot.remove(); else { /* the first screen opens only when its pictures are ready */ const look = () => { if ((age() > 3000 && KoiFX.first) || age() > 6000) hide(); else setTimeout(look, 90); }; look(); boot.onclick = hide; } }
  }
  window.__koi = { ready: first, go, glide, castLine, get lines() { return lines; }, normCity, loadGeo, searchCities, get geoReady() { return GEO.ready; }, setLang, get lang() { return lang; },
    setBirth(b) { birth = b; store.set('birth', b); renderAll(); } };
})();
