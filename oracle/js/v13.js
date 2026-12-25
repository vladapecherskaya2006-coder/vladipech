/* Koi Oracle v13 — profile, avatars, settings, home widgets, Cosmic Wrapped 2026, Fire Goat 2027 */
(function () {
  const K = window.KOI13;
  let A = null; // app API (set by init)
  const EXT = window.KOI_EXT = window.KOI_EXT || [];
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = (k, d) => { try { const v = localStorage.getItem('koi:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem('koi:' + k, JSON.stringify(v)); } catch (e) { } };
  const lang = () => (A ? A.lang : (document.documentElement.lang || 'en')).slice(0, 2);
  const T = () => K[lang()] || K.en;
  const user = () => get('user', null);

  /* ---------- small helpers ---------- */
  function toast(msg) {
    let t = $('#v13toast'); if (!t) { t = document.createElement('div'); t.id = 'v13toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200);
  }
  function modal(html, cls = '') {
    const m = document.createElement('div'); m.className = 'v13m ' + cls;
    m.innerHTML = `<div class="v13box">${html}</div>`;
    document.body.appendChild(m);
    requestAnimationFrame(() => m.classList.add('on'));
    const shut = () => { m.classList.remove('on'); setTimeout(() => m.remove(), 250); };
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-x]')) shut(); });
    return { el: m, shut };
  }
  const red9 = n => { while (n > 9 && n !== 11 && n !== 22 && n !== 33) n = String(n).split('').reduce((a, b) => a + +b, 0); return n; };
  const red9s = n => { while (n > 9) n = String(n).split('').reduce((a, b) => a + +b, 0); return n; };
  const red22 = n => { while (n > 22) n = String(n).split('').reduce((a, b) => a + +b, 0); return n; };
  const digits = s => String(s).replace(/\D/g, '').split('').reduce((a, b) => a + +b, 0);
  const stars = n => '★'.repeat(n) + '<i>' + '★'.repeat(5 - n) + '</i>';
  function locale() {
    const r = get('region', 'auto'), l = lang() === 'uk' ? 'uk' : lang();
    return r && r !== 'auto' && r !== 'OTHER' ? l + '-' + r : l;
  }
  function fmtDate(d, opts) { try { return new Intl.DateTimeFormat(locale(), opts).format(d); } catch (e) { return d.toDateString(); } }

  /* ---------- avatars ---------- */
  function spritePos(i) { return `${(i % 4) * 100 / 3}% ${Math.floor(i / 4) * 100 / 3}%`; }
  function creatureHTML(i, cls = '') {
    return `<span class="v13av ${cls}" data-g="${K.avGlyph[i]}"><span class="v13spr" style="background-image:url('${K.sprite}');background-position:${spritePos(i)}"></span></span>`;
  }
  function animalOf() {
    if (!A || !A.birth) return null;
    try { const c = A.birthCalc(); return BaZi.bazi(c.local, c.utc).animal; } catch (e) { return null; }
  }
  function avatarIdx() { const a = get('avatar', null); if (a && a.t === 'c') return a.i; const an = animalOf(); return an ? K.animalIdx[an] : 15; }
  function avatarHTML(cls = '') {
    const a = get('avatar', null);
    if (a && a.t === 'p' && a.d) return `<span class="v13av ${cls}"><img src="${a.d}" alt=""></span>`;
    return creatureHTML(avatarIdx(), cls);
  }
  function paintAvatar(pb, u) {
    if (!u || !get('avatar', null)) { pb.textContent = '鲤'; pb.classList.remove('hasav'); return; }
    pb.innerHTML = avatarHTML('mini'); pb.classList.add('hasav');
  }
  function pickAvatar(done) {
    const s = T(), cur = get('avatar', null);
    const m = modal(`<button class="v13x" data-x aria-label="${(window.KOI_ARIA || [])[4] || 'Close'}">×</button><h3>${esc(s.chooseAvatar)}</h3>
      <div class="v13row"><label class="btn ghost v13up">📷 ${esc(s.uploadPhoto)}<input type="file" accept="image/*" hidden></label>${cur && cur.t === 'p' ? `<button class="btn ghost" data-rm>${esc(s.removePhoto)}</button>` : ''}</div>
      <div class="v13grid">${K.avGlyph.map((g, i) => `<button class="v13pick ${cur && cur.t === 'c' && cur.i === i ? 'sel' : ''}" data-i="${i}">${creatureHTML(i)}<small>${esc(s.avNames[i])}</small></button>`).join('')}</div>`, 'wide');
    const finish = v => { set('avatar', v); m.shut(); done && done(); window.dispatchEvent(new Event('koi:user')); };
    $$('.v13pick', m.el).forEach(b => b.onclick = () => finish({ t: 'c', i: +b.dataset.i }));
    const rm = $('[data-rm]', m.el); if (rm) rm.onclick = () => finish(null);
    $('input[type=file]', m.el).onchange = e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const img = new Image(), url = URL.createObjectURL(f);
      img.onload = () => {
        const S = 320, c = document.createElement('canvas'); c.width = c.height = S;
        const k = Math.max(S / img.width, S / img.height), w = img.width * k, h = img.height * k;
        c.getContext('2d').drawImage(img, (S - w) / 2, (S - h) / 2, w, h);
        URL.revokeObjectURL(url);
        finish({ t: 'p', d: c.toDataURL('image/jpeg', 0.86) });
      };
      img.src = url;
    };
  }

  /* ---------- signs ---------- */
  function signs() {
    if (!A || !A.birth) return null;
    try {
      const c = A.birthCalc(), u = c.utc;
      const ch = Astro.chart({ y: u.y, m: u.m, d: u.d, h: u.h, mi: u.mi, lat: null, lon: 0 });
      const an = BaZi.bazi(c.local, c.utc).animal;
      const el = Astro.norm(ch.pos.moon.lon - ch.pos.sun.lon);
      return { sun: ch.pos.sun.sign, moon: c.noTime ? null : ch.pos.moon.sign, moonEl: el, animal: an, path: red9(digits(A.birth.date)), d: c.local.d, m: c.local.m };
    } catch (e) { return null; }
  }

  /* ---------- recent ---------- */
  function track(v) {
    if (['home', 'profile', 'settings'].includes(v)) return;
    const r = get('recent', []).filter(x => x !== v); r.unshift(v); set('recent', r.slice(0, 6));
  }

  /* ---------- share & rate ---------- */
  async function shareApp() {
    const s = T(), data = { title: 'Koi Oracle', text: s.shareText, url: K.appUrl };
    try { if (navigator.share) { await navigator.share(data); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(K.appUrl); toast(s.copied); } catch (e) { prompt('', K.appUrl); }
  }
  function rateApp() {
    const s = T(), prev = get('rating', 0);
    const m = modal(`<button class="v13x" data-x aria-label="${(window.KOI_ARIA || [])[4] || 'Close'}">×</button><div class="v13seal">锦鲤</div><h3>${esc(s.rateTitle)}</h3>
      <div class="v13stars">${[1, 2, 3, 4, 5].map(n => `<button data-n="${n}" class="${n <= prev ? 'on' : ''}" aria-label="${n}">★</button>`).join('')}</div><div class="v13rate"></div>`);
    const box = $('.v13rate', m.el);
    $$('.v13stars button', m.el).forEach(b => b.onclick = () => {
      const n = +b.dataset.n; set('rating', n);
      $$('.v13stars button', m.el).forEach(x => x.classList.toggle('on', +x.dataset.n <= n));
      if (n >= 4) {
        box.innerHTML = `<p>${esc(s.rateHi)}</p><div class="v13row"><button class="btn" data-sh>${esc(s.share)}</button><a class="btn ghost" href="${K.insta}" target="_blank" rel="noopener">Instagram</a></div>`;
        $('[data-sh]', box).onclick = shareApp;
      } else {
        box.innerHTML = `<p>${esc(s.rateLo)}</p><textarea rows="3"></textarea><button class="btn" data-send>${esc(s.rateSend)}</button>`;
        $('[data-send]', box).onclick = () => { location.href = K.feedback + '&body=' + encodeURIComponent(`${n}/5\n\n` + $('textarea', box).value); m.shut(); };
      }
    });
  }
  const ACC = {
    ru: { yr: 'Твой год', t: 'Аккаунт', name: 'Имя', date: 'Дата рождения', time: 'Время рождения', city: 'Город рождения', mail: 'Почта', edit: 'Изменить данные', none: 'не указано', gift: 'Подписка и подарок', free: 'Бесплатный план', freeS: 'Что откроет Premium', code: 'Код −10\u00a0% в магазине', con: 'Связаться с нами', c1: 'Вопросы о приложении', c2: 'Заказы и магазин', year: 'год', del: 'Удалить аккаунт', soon: 'Все разделы сейчас бесплатны' },
    uk: { yr: 'Твій рік', t: 'Акаунт', name: 'Ім’я', date: 'Дата народження', time: 'Час народження', city: 'Місто народження', mail: 'Пошта', edit: 'Змінити дані', none: 'не вказано', gift: 'Підписка й подарунок', free: 'Безкоштовний план', freeS: 'Що відкриє Premium', code: 'Код −10\u00a0% у магазині', con: 'Зв’язатися з нами', c1: 'Питання про застосунок', c2: 'Замовлення й магазин', year: 'рік', del: 'Видалити акаунт', soon: 'Усі розділи зараз безкоштовні' },
    de: { yr: 'Dein Jahr', t: 'Konto', name: 'Name', date: 'Geburtsdatum', time: 'Geburtszeit', city: 'Geburtsort', mail: 'E-Mail', edit: 'Daten ändern', none: 'nicht angegeben', gift: 'Abo und Geschenk', free: 'Kostenloser Plan', freeS: 'Was Premium öffnet', code: '−10\u00a0% im Shop', con: 'Kontakt', c1: 'Fragen zur App', c2: 'Bestellungen und Shop', year: 'Jahr', del: 'Konto löschen', soon: 'Zurzeit sind alle Bereiche kostenlos' },
    en: { yr: 'Your year', t: 'Account', name: 'Name', date: 'Date of birth', time: 'Time of birth', city: 'Place of birth', mail: 'E-mail', edit: 'Edit my details', none: 'not given', gift: 'Subscription and gift', free: 'Free plan', freeS: 'What Premium opens', code: '−10% shop code', con: 'Contact us', c1: 'Questions about the app', c2: 'Orders and shop', year: 'year', del: 'Delete account', soon: 'All sections are free right now' },
    es: { yr: 'Tu año', t: 'Cuenta', name: 'Nombre', date: 'Fecha de nacimiento', time: 'Hora de nacimiento', city: 'Lugar de nacimiento', mail: 'Correo', edit: 'Cambiar mis datos', none: 'sin indicar', gift: 'Suscripción y regalo', free: 'Plan gratuito', freeS: 'Qué incluye Premium', code: 'Código −10\u00a0% en la tienda', con: 'Contacto', c1: 'Preguntas sobre la app', c2: 'Pedidos y tienda', year: 'año', del: 'Eliminar la cuenta', soon: 'Ahora todas las secciones son gratis' },
    it: { yr: 'Il tuo anno', t: 'Account', name: 'Nome', date: 'Data di nascita', time: 'Ora di nascita', city: 'Luogo di nascita', mail: 'E-mail', edit: 'Modifica i dati', none: 'non indicato', gift: 'Abbonamento e regalo', free: 'Piano gratuito', freeS: 'Cosa apre Premium', code: 'Codice −10% nel negozio', con: 'Contatti', c1: 'Domande sull’app', c2: 'Ordini e negozio', year: 'anno', del: 'Elimina l’account', soon: 'Ora tutte le sezioni sono gratuite' }
  };
  const AC = () => ACC[lang()] || ACC.en;
  const CHEV = '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const IC = {
    ig: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.6" cy="7.4" r=".6" fill="currentColor"/></svg>',
    mail: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/></svg>',
    share: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/></svg>',
    star: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 4l2.4 5 5.6.8-4 3.9.9 5.5L12 16.6 7.1 19.2l.9-5.5-4-3.9 5.6-.8z"/></svg>'
  };
  const conRow = (tag, ic, a, b) => `<${tag}><span class="cic">${IC[ic]}</span><span><small>${esc(a)}</small><b>${esc(b)}</b></span>${CHEV}</${tag.split(' ')[0]}>`;
  const socialRows = s => conRow('a class="crow" href="https://www.instagram.com/koioracle.shop/" target="_blank" rel="noopener"', 'ig', 'Instagram', '@koioracle.shop')
    + conRow('a class="crow" href="mailto:koioracle774@gmail.com"', 'mail', AC().c1, 'koioracle774@gmail.com')
    + conRow('a class="crow" href="mailto:service@koioracle.com"', 'mail', AC().c2, 'service@koioracle.com')
    + conRow('button class="crow" type="button" data-share', 'share', 'Koi Oracle', s.share)
    + conRow('button class="crow" type="button" data-rate', 'star', get('rating', 0) ? '★'.repeat(get('rating', 0)) : 'Koi Oracle', s.rate);
  function bindSocial(host) {
    $$('[data-share]', host).forEach(b => b.onclick = shareApp);
    $$('[data-rate]', host).forEach(b => b.onclick = rateApp);
  }

  /* ---------- profile view ---------- */
  function renderProfile() {
    const host = $('[data-v=profile]'), s = T(), u = user();
    if (!u) { host.innerHTML = ''; if (window.KoiOnb) KoiOnb.open(0); return; }
    const sg = signs(), Lx = A.L;
    const a = AC(), b = A.birth, dm = x => x ? x.split('-').reverse().join('.') : '';
    const bd = (b && b.date) || u.birthDate, bt = b ? b.time : u.birthTime, bp = b && b.place ? b.place.name : u.birthPlace ? u.birthPlace.name : '';
    let animal = sg ? sg.animal : null; if (animal == null && u.birthDate && window.KoiOnb) { try { const [y, m, d] = u.birthDate.split('-').map(Number); animal = KoiOnb.signNames(KoiOnb.signsOf(y, m, d), lang()).animal; } catch (e) { } } else if (animal != null) animal = Lx.animals[animal][0];
    let sun = sg ? Lx.signs[sg.sun][0] : ''; if (!sun && u.birthDate && window.KoiOnb) { try { const [y, m, d] = u.birthDate.split('-').map(Number); sun = KoiOnb.signNames(KoiOnb.signsOf(y, m, d), lang()).sign; } catch (e) { } }
    const line = (k, v) => `<div class="drow"><span>${esc(k)}</span><b>${esc(v || a.none)}</b></div>`;
    const tiles = sg ? [[s.sun, sun], [s.moon, sg.moon != null ? Lx.signs[sg.moon][0] : '?'], [s.lifePath, sg.path]] : null;
    const prem = window.KoiPremium;
    host.innerHTML = `<div class="sheet v13p acc28">
      <div class="ahead"><button class="v13avbtn" data-av aria-label="${esc(s.chooseAvatar)}">${get('avatar', null) ? avatarHTML('big') : '<span class="aseal">鲤</span>'}</button><div><h2 data-x="1">${esc(u.first ? (u.first + (u.last ? ' ' + u.last : '')) : u.name)}</h2><p>${esc([sun, animal].filter(Boolean).join(', '))}</p></div></div>
      <div class="dlist">${line(a.name, u.first || u.name)}${line(a.date, dm(bd))}${line(a.time, bt)}${line(a.city, bp)}${line(a.mail, u.email)}</div>
      <button class="btn ghost aedit" data-edit>${esc(a.edit)}</button>
      <form class="v13edit" hidden><label>${esc(a.name)}<input name="n" autocomplete="given-name" value="${esc(u.first || u.name)}"></label><label>${esc(a.mail)}<input name="e" type="email" autocomplete="email" value="${esc(u.email || '')}"></label>
        <div class="v13row"><button class="btn sm" type="submit">${esc(s.save)}</button><button class="btn ghost sm" type="button" data-cx>${esc(s.cancel)}</button></div></form><div id="abirth" hidden></div>
      ${tiles ? `<div class="tri28">${tiles.map(([k, v]) => `<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}</div>` : ''}
      <h3>${esc(s.language)}</h3><div class="chips alang">${[['ru', 'Русский'], ['en', 'English'], ['de', 'Deutsch'], ['uk', 'Українська'], ['es', 'Español'], ['it', 'Italiano']].map(([v, n]) => `<button type="button" data-al="${v}" class="${lang() === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      <h3>${esc(a.gift)}</h3>
      <button class="crow plain" type="button" data-plan><span><b>${esc(prem && prem.isPremium() ? 'Koi Premium' : a.free)}</b><small>${esc(prem && prem.enforced ? a.freeS : a.soon)}</small></span>${prem && prem.enforced ? CHEV : ''}</button>
      <button class="crow plain" type="button" data-code><span><small>${esc(a.code)}</small></span><b class="acode">KOIORACLE10</b></button>
      <h3>${esc(a.yr)}</h3>
      <button class="crow plain" type="button" data-wrapped><span><b>${esc(s.wrappedCta)}</b><small>${esc(s.wrappedSub)}</small></span>${CHEV}</button>
      <button class="crow plain" type="button" data-y27><span><b>${esc(s.y2027Cta)}</b><small>${esc(s.y2027Sub)}</small></span>${CHEV}</button>
      <button class="crow plain" type="button" data-go3="settings"><span><b>${esc(s.settings)}</b><small>${esc(s.widgets)}</small></span>${CHEV}</button>
      <h3>${esc(a.con)}</h3><div class="clist">${socialRows(s)}</div>
      <div class="v13legal">${['privacy', 'terms', 'imprint'].map((f, i) => `<a href="legal/${f}.html#${lang()}" target="_blank" rel="noopener">${esc((s.legal || [])[i] || f)}</a>`).join('')}</div>
      <div class="aout"><button class="link" data-out>${esc(s.logout)}</button><button class="link danger" data-del>${esc(a.del)}</button></div>
    </div>`;
    $$('[data-al]', host).forEach(x => x.onclick = () => { const sel = $('#lang'); sel.value = x.dataset.al; sel.dispatchEvent(new Event('change')); });
    $('[data-plan]', host).onclick = () => { if (prem && prem.enforced && !prem.isPremium()) prem.open(); };
    $('[data-code]', host).onclick = async () => { try { await navigator.clipboard.writeText('KOIORACLE10'); toast(s.copied); } catch (e) { } };
    const del = $('[data-del]', host); let armed = false;
    del.onclick = () => { if (!armed) { armed = true; del.textContent = s.confirmReset; return; } const keep = get('lang', null); Object.keys(localStorage).filter(k => k.startsWith('koi:')).forEach(k => localStorage.removeItem(k)); if (keep) set('lang', keep); location.reload(); };
    if (window.KoiOnb && KoiOnb.bindGift) KoiOnb.bindGift(host);
    $('[data-av]', host).onclick = () => pickAvatar(renderProfile);
    const form = $('.v13edit', host);
$('[data-edit]', host).onclick = () => { form.hidden = !form.hidden; $('.dlist', host).hidden = !form.hidden; const h = $('#abirth', host); h.hidden = form.hidden; if (!form.hidden && !h.firstChild) A.birthForm(h, () => { const w = get('user', {}), z = A.birth; set('user', { ...w, birthDate: z.date, birthTime: z.time, birthPlace: z.place }); A.renderAll(); }); };
    $('[data-cx]', host).onclick = () => { form.hidden = true; $('#abirth', host).hidden = true; $('.dlist', host).hidden = false; };
    form.onsubmit = e => { e.preventDefault(); const n = form.n.value.trim(), em = form.e.value.trim().toLowerCase(); if (n) set('user', { ...u, name: n, first: n }); window.dispatchEvent(new Event('koi:user')); if (em && em !== (u.email || '').toLowerCase() && window.KoiOnb && KoiOnb.changeEmail) KoiOnb.changeEmail(em, renderProfile); else renderProfile(); };
    $$('[data-go3]', host).forEach(b => b.onclick = () => A.go(b.dataset.go3));
    $('[data-wrapped]', host).onclick = openWrapped;
    $('[data-y27]', host).onclick = goY2027;
    $('[data-out]', host).onclick = () => { try { if (u && u.email) localStorage.setItem('koi:acct:' + u.email.toLowerCase(), JSON.stringify({ user: u, birth: get('birth', null) })); } catch (e) { } localStorage.removeItem('koi:user'); window.dispatchEvent(new Event('koi:user')); A.go('home'); if (window.KoiOnb) KoiOnb.open(0); };
    bindSocial(host);
  }

  /* ---------- settings view ---------- */
  function order() { const o = get('widgets', null); return Array.isArray(o) ? o.filter(x => K.widgetIds.includes(x)) : K.widgetDefault.slice(); }
  function renderSettings() {
    const host = $('[data-v=settings]'), s = T(), ord = order();
    const all = ord.concat(K.widgetIds.filter(x => !ord.includes(x)));
    const reg = get('region', 'auto');
    let regName = c => { if (c === 'auto') return s.regionAuto; if (c === 'OTHER') return s.regionOther; try { return new Intl.DisplayNames([lang()], { type: 'region' }).of(c); } catch (e) { return c; } };
    host.innerHTML = `<div class="sheet v13s"><button class="link v13back" data-go3="profile">← ${esc(s.profile)}</button><h2>${esc(s.settings)}</h2>
      <div class="v13set"><label>${esc(s.language)}<select data-lang>${[['en', 'English'], ['de', 'Deutsch'], ['ru', 'Русский'], ['uk', 'Українська'], ['es', 'Español'], ['it', 'Italiano']].map(([v, n]) => `<option value="${v}" ${lang() === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label>${esc(s.region)}<select data-reg>${K.regions.map(c => `<option value="${c}" ${reg === c ? 'selected' : ''}>${esc(regName(c))}</option>`).join('')}</select></label></div>
      <h3>${esc(s.widgets)}</h3><p class="lead">${esc(s.widgetsLead)}</p>
      <div class="v13wl">${all.map(id => { const on = ord.includes(id), i = ord.indexOf(id); return `<div class="v13w ${on ? 'on' : ''}">
        <label class="v13sw"><input type="checkbox" data-w="${id}" ${on ? 'checked' : ''}><span></span></label><b>${esc(s.wNames[id])}</b>
        <button data-up="${id}" ${!on || i === 0 ? 'disabled' : ''} aria-label="${esc(s.up)}">↑</button><button data-dn="${id}" ${!on || i === ord.length - 1 ? 'disabled' : ''} aria-label="${esc(s.down)}">↓</button></div>`; }).join('')}</div>
      <h3>${esc(s.community)}</h3><div class="v13list">${socialRows(s)}</div>
      <h3>${esc(s.about)}</h3><p>${esc(s.aboutText)}</p><p class="note">${esc(s.version)} ${K.version} · ${esc(s.privacy)}</p>
      <div class="v13legal">${['privacy', 'terms', 'imprint'].map((f, i) => `<a href="legal/${f}.html#${lang()}" target="_blank" rel="noopener">${esc((s.legal || [])[i] || f)}</a>`).join('')}</div>
      <div class="v13foot"><button class="link danger" data-reset>${esc(s.resetAll)}</button></div></div>`;
    $('[data-lang]', host).onchange = e => { const sel = $('#lang'); sel.value = e.target.value; sel.dispatchEvent(new Event('change')); };
    $('[data-reg]', host).onchange = e => { set('region', e.target.value); A.renderAll(); };
    const save = o => { set('widgets', o); renderSettings(); };
    $$('[data-w]', host).forEach(c => c.onchange = () => { const o = order().filter(x => x !== c.dataset.w); if (c.checked) o.push(c.dataset.w); save(o); });
    $$('[data-up]', host).forEach(b => b.onclick = () => { const o = order(), i = o.indexOf(b.dataset.up); if (i > 0) { [o[i - 1], o[i]] = [o[i], o[i - 1]]; save(o); } });
    $$('[data-dn]', host).forEach(b => b.onclick = () => { const o = order(), i = o.indexOf(b.dataset.dn); if (i >= 0 && i < o.length - 1) { [o[i + 1], o[i]] = [o[i], o[i + 1]]; save(o); } });
    $$('[data-go3]', host).forEach(b => b.onclick = () => A.go(b.dataset.go3));
    let armed = false;
    $('[data-reset]', host).onclick = e => {
      if (!armed) { armed = true; e.target.textContent = s.confirmReset + ' ✓'; return; }
      const keep = get('lang', null); Object.keys(localStorage).filter(k => k.startsWith('koi:')).forEach(k => localStorage.removeItem(k)); if (keep) set('lang', keep); location.reload();
    };
    bindSocial(host);
  }

  /* ---------- moon helpers ---------- */
  function elongAt(date) {
    const ch = Astro.chart({ y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate(), h: 12, mi: 0, lat: null, lon: 0 });
    return Astro.norm(ch.pos.moon.lon - ch.pos.sun.lon);
  }
  function moonCal() {
    const t0 = new Date(); t0.setUTCHours(12, 0, 0, 0);
    const days = [], els = [];
    for (let i = 0; i < 31; i++) { const d = new Date(t0.getTime() + i * 864e5); els.push(elongAt(d)); days.push(d); }
    let full = null, nw = null;
    for (let i = 1; i < 31; i++) {
      if (full == null && els[i - 1] < 180 && els[i] >= 180) full = Math.abs(els[i - 1] - 180) < Math.abs(els[i] - 180) ? i - 1 : i;
      if (nw == null && els[i] < els[i - 1]) nw = (360 - els[i - 1]) < els[i] ? i - 1 : i;
    }
    return { days: days.slice(0, 7), els: els.slice(0, 7), full: full != null ? days[full] : null, nw: nw != null ? days[nw] : null };
  }

  /* ---------- home widgets ---------- */
  function widget(id) {
    const s = T();
    if (id === 'wrapped') return `<button class="tcard v13wd wr" data-v13="wrapped"><div class="v13y">2026</div><div><small>${({ es: 'RESUMEN CÓSMICO', it: 'RIEPILOGO COSMICO', de: 'KOSMISCHER RÜCKBLICK', uk: 'КОСМІЧНІ ПІДСУМКИ', ru: 'КОСМИЧЕСКИЕ ИТОГИ' })[lang()] || 'COSMIC WRAPPED'}</small><b>${esc(s.wrappedCta)}</b><span>${esc(s.wrappedSub)}</span></div></button>`;
    if (id === 'y2027') {
      const an = animalOf(), i = an ? K.animalIdx[an] : 7;
      return `<button class="tcard v13wd" data-v13="y2027">${creatureHTML(an ? i : 7, 'w')}<div><small>${esc(s.goatTitle)}</small><b>${an ? esc(A.L.animals[an][0]) + ' · ' + esc(s.goat[i][0]) : esc(s.y2027Cta)}</b><span>${an ? `<em class="v13st">${stars(K.goatStars[i])}</em>` : esc(s.y2027Sub)}</span></div></button>`;
    }
    if (id === 'mooncal') {
      let mc; try { mc = moonCal(); } catch (e) { return ''; }
      const wd = d => fmtDate(d, { weekday: 'short' }).replace('.', '');
      const dm = d => d ? fmtDate(d, { day: 'numeric', month: 'short' }) : '—';
      return `<button class="tcard v13wd mc" data-go2="witch"><div class="v13mc"><small>${esc(s.moonCal)}</small>
        <div class="v13mcd">${mc.days.map((d, i) => `<span class="${i === 0 ? 'td' : ''}">${A.moonSVG(mc.els[i], 26)}<i>${i === 0 ? esc(s.today) : esc(wd(d))}</i></span>`).join('')}</div>
        <div class="v13mcn"><span>○ ${esc(s.nextFull)} · <b>${esc(dm(mc.full))}</b></span><span>● ${esc(s.nextNew)} · <b>${esc(dm(mc.nw))}</b></span></div></div></button>`;
    }
    if (id === 'num') {
      const d = new Date(), today = digits(`${d.getFullYear()}${d.getMonth() + 1}${d.getDate()}`);
      const sg = signs(), n = sg ? red9s(sg.d + sg.m + today) : red9s(today);
      return `<button class="tcard v13wd" data-go2="matrix"><div class="ic">${n}</div><div><small>${esc(s.numDay)}</small><b>${esc(s.numLead[n])}</b>${sg ? '' : `<span>${esc(s.numNeed)}</span>`}</div></button>`;
    }
    return '';
  }
  function bindHome(host) {
    $$('[data-v13=wrapped]', host).forEach(b => b.onclick = openWrapped);
    $$('[data-v13=y2027]', host).forEach(b => b.onclick = goY2027);
  }
  function goY2027() {
    A.go('chinese');
    setTimeout(() => { const el = $('#y2027'), main = $('#main'); if (el && main) main.scrollTo({ top: el.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop - 70, behavior: 'smooth' }); }, 120);
  }

  /* ---------- Fire Goat 2027 ---------- */
  function goatBlock(el, animal) {
    if (!el) return;
    const s = T(), mine = animal ? K.animalIdx[animal] : null;
    let cur = mine != null ? mine : 7;
    const yearsOf = i => { const out = []; for (let y = 1948; y <= 2023; y++) if (((y - 4) % 12 + 12) % 12 === i) out.push(y); return out.filter(y => y >= 1950); };
    const card = i => { const g = s.goat[i]; return `<div class="gcard2">${creatureHTML(i, 'g')}<div class="gtx"><small>${i === mine ? esc(s.goatYours) : esc(A.L.animals[K.animals[i]][0])}</small>
      <h4>${esc(A.L.animals[K.animals[i]][0])} · ${esc(g[0])}</h4><div class="v13st big">${stars(K.goatStars[i])}</div></div>
      <p>${esc(g[1])}</p><dl><dt>${esc(s.wk)}</dt><dd>${esc(g[2])}</dd><dt>${esc(s.lv)}</dt><dd>${esc(g[3])}</dd><dt>${esc(s.tip)}</dt><dd>${esc(g[4])}</dd></dl></div>`; };
    el.innerHTML = `<div class="goat27"><div class="g27h"><span class="g27han">${s.goatHan}</span><div><h3>${esc(s.goatTitle)}</h3><small>${esc(s.goatFrom)}</small></div></div>
      <p class="lead">${esc(s.goatLead)}</p><div class="g27card">${card(cur)}</div>
      <h4 class="g27sub">${esc(s.goatAll)}</h4><div class="g27grid">${K.animals.map((a, i) => `<button data-g27="${i}" class="${i === cur ? 'sel' : ''} ${i === mine ? 'mine' : ''}">${creatureHTML(i, 's')}<b>${esc(A.L.animals[a][0])}</b><span class="v13st">${stars(K.goatStars[i])}</span></button>`).join('')}</div>
      <details class="g27yrs"><summary>${esc(s.goatYears)}</summary><div>${K.animals.map((a, i) => `<p><b>${K.avGlyph[i]} ${esc(A.L.animals[a][0])}</b> ${yearsOf(i).join(' · ')}</p>`).join('')}<p class="note">${esc(s.goatNote)}</p></div></details></div>`;
    $$('[data-g27]', el).forEach(b => b.onclick = () => {
      cur = +b.dataset.g27; $('.g27card', el).innerHTML = card(cur);
      $$('[data-g27]', el).forEach(x => x.classList.toggle('sel', +x.dataset.g27 === cur));
      const c = $('.g27card', el), main = $('#main'); if (c && main) main.scrollTo({ top: c.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop - 80, behavior: 'smooth' });
    });
  }

  /* ---------- Cosmic Wrapped 2026 ---------- */
  function wrappedData() {
    const s = T(), sg = signs(); if (!sg) return null;
    const u = user() || { name: '' };
    const arc = red22(sg.d + sg.m + 10), major = A.L.tarot.major[arc === 22 ? 0 : arc];
    const r = A.rng(A.hashStr((u.name || '') + A.birth.date + '2026')), ci = Math.floor(r() * A.DECK.length), card = A.DECK[ci];
    const word = s.words[A.hashStr(A.birth.date + 'w27') % s.words.length];
    const phase = Math.floor((sg.moonEl + 22.5) / 45) % 8;
    const ai = K.animalIdx[sg.animal];
    return { name: u.name, arc, arcName: major[0], arcMean: major[1], moonEl: sg.moonEl, phaseName: A.C.moonPhases[phase], animal: A.L.animals[sg.animal][0], ai, horse: s.horse[ai], rel: K.horseRel[ai], cardName: A.cardName(card), cardMean: A.cardMeaning(card, false), word, gs: K.goatStars[ai], gtag: s.goat[ai][0] };
  }
  const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', '0'];
  function openWrapped(opts) {
    const s = T(), w = s.w, D = wrappedData();
    if (!D) {
      const m = modal(`<button class="v13x" data-x aria-label="${(window.KOI_ARIA || [])[4] || 'Close'}">×</button><div class="v13seal">锦鲤</div><h3>${esc(a.yr)}</h3><p>${esc(w.needBirth)}</p><button class="btn" data-b>${esc(w.addBirth)}</button>`);
      $('[data-b]', m.el).onclick = () => { m.shut(); A.go('natal'); };
      return;
    }
    const relCls = D.rel > 0 ? 'ally' : D.rel < 0 ? 'tense' : 'neu';
    const slides = [
      `<div class="ws-intro"><svg class="wring" viewBox="0 0 200 200"><circle cx="100" cy="100" r="86" pathLength="100"/></svg><div class="wseal">锦鲤</div>
        <p class="wk">${esc(D.name)}</p><h1><span>${esc(w.intro)}</span><em>${esc(w.introYear)}</em></h1><p class="ws">${esc(w.introSub)}</p></div>`,
      `<p class="wk">${esc(w.arcK)}</p><div class="warc"><span>${ROMAN[D.arc]}</span></div><h2>${esc(w.arcT.replace('{name}', D.arcName))}</h2><p class="ws">${esc(D.arcMean)}</p>`,
      `<p class="wk">${esc(w.moonK)}</p><div class="wmoon">${A.moonSVG(D.moonEl, 170)}</div><h2>${esc(w.moonT.replace('{phase}', D.phaseName))}</h2><p class="ws">${esc(w.moonS)}</p>`,
      `<p class="wk">${esc(w.horseK)} · 丙午</p>${creatureHTML(D.ai, 'wbig')}<h2>${esc(w.horseT.replace('{animal}', D.animal))}</h2><p class="ws ${relCls}">${esc(D.horse)}</p>`,
      `<p class="wk">${esc(w.cardK)}</p><div class="wcard"><span class="wch">牌</span><b>${esc(D.cardName)}</b><i>2026</i></div><p class="ws">${esc(D.cardMean)}</p><p class="ws dim">${esc(w.cardS)}</p>`,
      `<p class="wk">${esc(w.wordK)}</p><div class="wword">${esc(D.word)}</div><p class="ws">${esc(w.wordS)}</p>`,
      `<p class="wk">${esc(w.goatK)} · 丁未</p>${creatureHTML(7, 'wbig')}<h2>${esc(w.goatT)}</h2><p class="ws">${esc(D.animal)} · ${esc(D.gtag)}</p><div class="v13st big">${stars(D.gs)}</div><button class="btn wbtn" data-y27>${esc(w.goat2027Btn)}</button>`,
      `<p class="wk">${esc(w.endK)}</p><h2>${esc(w.endT)}</h2><ul class="wsum">
        <li><small>${esc(w.arcK)}</small><b>${ROMAN[D.arc]} · ${esc(D.arcName)}</b></li><li><small>${esc(w.moonK)}</small><b>${esc(D.phaseName)}</b></li>
        <li><small>${esc(w.horseK)}</small><b>${esc(D.animal)}</b></li><li><small>${esc(w.cardK)}</small><b>${esc(D.cardName)}</b></li>
        <li><small>${esc(w.wordK)}</small><b>${esc(D.word)}</b></li><li><small>${esc(w.goatT)}</small><b class="v13st">${stars(D.gs)}</b></li></ul>
        <p class="ws dim">${esc(w.endS)}</p><div class="wbtns"><button class="btn wbtn" data-shimg>${esc(w.shareBtn)}</button><button class="btn ghost wbtn2" data-again>${esc(w.again)}</button></div>`
    ];
    const ov = document.createElement('div'); ov.className = 'wrapov';
    ov.innerHTML = `<div class="wkoi"><img class="a" src="img/kohaku.webp" alt=""><img class="b" src="img/ogon.webp" alt=""></div><div class="wrip"></div><div class="wrip b2"></div><div class="wbars">${slides.map(() => '<i><b></b></i>').join('')}</div><button class="wx" aria-label="${(window.KOI_ARIA || [])[4] || 'Close'}">×</button>
      ${slides.map((h, i) => `<section class="wsl s${i}">${h}</section>`).join('')}<div class="wbrand">Koi Oracle · @vladipech.ai</div>`;
    document.body.appendChild(ov); document.body.classList.add('wrap-open');
    let i = -1, timer = null; const DUR = (opts && opts.dur) || 6000;
    const show = n => {
      i = Math.max(0, Math.min(slides.length - 1, n));
      $$('.wsl', ov).forEach((x, k) => x.classList.toggle('on', k === i));
      $$('.wbars i', ov).forEach((x, k) => { x.className = k < i ? 'done' : k === i ? 'run' : ''; x.firstChild.style.animationDuration = DUR + 'ms'; });
      clearTimeout(timer); if (i < slides.length - 1 && !(opts && opts.manual)) timer = setTimeout(() => show(i + 1), DUR);
    };
    const close = () => { clearTimeout(timer); ov.classList.add('out'); document.body.classList.remove('wrap-open'); setTimeout(() => ov.remove(), 350); };
    ov.addEventListener('click', e => {
      if (e.target.closest('.wx')) return close();
      if (e.target.closest('[data-y27]')) { close(); return goY2027(); }
      if (e.target.closest('[data-shimg]')) return shareWrapped(D);
      if (e.target.closest('[data-again]')) return show(0);
      if (e.target.closest('button,a')) return;
      (e.clientX < innerWidth * 0.3) ? show(i - 1) : show(i + 1);
    });
    ov._show = show; window.__wrap = { show, close };
    requestAnimationFrame(() => { ov.classList.add('in'); show(0); });
  }
  async function shareWrapped(D) {
    const s = T(), w = s.w, W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    const bg = g.createRadialGradient(W / 2, H * 0.32, 60, W / 2, H * 0.4, H * 0.8); bg.addColorStop(0, '#a8141e'); bg.addColorStop(0.5, '#4a0a0e'); bg.addColorStop(1, '#140506');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(243,215,166,.35)'; g.lineWidth = 3; g.beginPath(); g.arc(W / 2, 330, 150, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#f7eddf'; g.fillRect(W / 2 - 62, 268, 124, 124); g.strokeStyle = '#b3111b'; g.lineWidth = 6; g.strokeRect(W / 2 - 56, 274, 112, 112);
    g.fillStyle = '#b3111b'; g.font = '700 44px "Noto Serif SC", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('锦鲤', W / 2, 332);
    g.fillStyle = '#f3c58a'; g.font = '700 30px Jost, sans-serif'; g.fillText(({ es: 'MI RESUMEN CÓSMICO 2026', it: 'IL MIO 2026 COSMICO', de: 'MEIN KOSMISCHES 2026', uk: 'МОЇ КОСМІЧНІ ПІДСУМКИ 2026', ru: 'МОИ КОСМИЧЕСКИЕ ИТОГИ 2026' })[lang()] || 'COSMIC 2026 WRAPPED', W / 2, 560);
    g.fillStyle = '#f7eddf'; g.font = '600 92px "Cormorant Garamond", Georgia, serif'; g.fillText(D.name || 'Koi Oracle', W / 2, 660);
    const rows = [[w.arcK, `${ROMAN[D.arc]} · ${D.arcName}`], [w.moonK, D.phaseName], [w.horseK, D.animal], [w.cardK, D.cardName], [w.wordK, D.word], [w.goatT, '★'.repeat(D.gs) + '☆'.repeat(5 - D.gs)]];
    rows.forEach(([k, v], j) => {
      const y = 800 + j * 155;
      g.fillStyle = 'rgba(247,237,223,.08)'; g.beginPath(); (g.roundRect ? g.roundRect(120, y - 62, W - 240, 128, 26) : g.rect(120, y - 62, W - 240, 128)); g.fill();
      g.fillStyle = 'rgba(243,197,138,.9)'; g.font = '700 24px Jost, sans-serif'; g.fillText(String(k).toUpperCase(), W / 2, y - 22);
      g.fillStyle = '#f7eddf'; g.font = '600 50px "Cormorant Garamond", Georgia, serif'; g.fillText(v, W / 2, y + 26);
    });
    g.fillStyle = 'rgba(247,237,223,.8)'; g.font = '500 30px Jost, sans-serif'; g.fillText('Koi Oracle · @vladipech.ai', W / 2, H - 120);
    const blob = await new Promise(r => c.toBlob(r, 'image/png'));
    const file = new File([blob], 'koi-wrapped-2026.png', { type: 'image/png' });
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Koi Oracle', text: s.shareText + ' ' + K.appUrl }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'koi-wrapped-2026.png'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  EXT.push({ init(api) { A = api; }, views: { profile: renderProfile, settings: renderSettings }, onShow(v) { track(v); if (v === 'profile' || v === 'settings') { const r = v === 'profile' ? renderProfile : renderSettings; r(); } } });
  window.addEventListener('koi:user', () => { if (A && A.view === 'profile') renderProfile(); });
  window.KoiV13 = { accTitle: () => AC().t, order, widget, bindHome, paintAvatar, goatBlock, openWrapped, goY2027, wrappedData };
})();
