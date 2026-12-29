/* Koi Oracle — Koi Premium (freemium limits + paywall + Google Play Billing).
   Limits switch on only where payment really works: inside the Google Play app (Digital Goods API),
   or for testing with ?premium=preview in the address. Everywhere else the app stays fully free. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem('koi:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('koi:' + k, JSON.stringify(v)); } catch (e) { } } };

  /* product ids — create exactly these in Play Console → Monetize */
  const SKU = { year: 'koi_premium_year', month: 'koi_premium_month', life: 'koi_premium_lifetime' };
  const PREMIUM_SKUS = [SKU.year, SKU.month, SKU.life];
  const FREE = { med: 3, breath: 2, chatPerDay: 3 };
  const LOCKED_VIEWS = ['matrix', 'dreams', 'ts'];
  const PLAY = 'https://play.google.com/billing';

  const preview = /[?&]premium=preview\b/.test(location.search);
  let dgs = null, enforce = preview, prices = {};

  const S = {
    ru: { title: 'Koi Premium', lead: 'Все медитации с голосом Селин, полные разборы и Мин Синь без ограничений.', feats: ['Все медитации, долгие медитации для сна и дыхательные практики', 'Матрица судьбы, сонник и практики трансерфинга', 'Мин Синь — без ограничения вопросов', 'Новые медитации и разборы каждый месяц'],
      year: 'Год', yearNote: '7 дней бесплатно, потом', month: 'Месяц', life: 'Навсегда', lifeNote: 'один платёж', best: 'Выгоднее всего', perYear: 'в год', perMonth: 'в месяц',
      cta: 'Попробовать 7 дней бесплатно', ctaBuy: 'Продолжить', restore: 'Восстановить покупки', later: 'Не сейчас',
      fine: 'Подписка продлевается автоматически. Отменить можно в Google Play в любой момент, не позднее чем за 24 часа до продления.', terms: 'Условия', privacy: 'Конфиденциальность',
      noPay: 'Оплата заработает в приложении из Google Play. Сейчас всё открыто бесплатно.', done: 'Koi Premium открыт. Спасибо!', fail: 'Покупка не завершилась. Деньги не списаны.', restored: 'Покупки восстановлены.', none: 'Покупок не найдено.',
      lockMed: 'Premium', chatLimit: 'Бесплатно — 3 вопроса Мин Синь в день. Завтра будут новые, или открой Koi Premium.', lockedLead: 'Этот раздел входит в Koi Premium.', open: 'Открыть Koi Premium', badge: 'Premium активен' },
    uk: { title: 'Koi Premium', lead: 'Усі медитації з голосом Селін (англійською), повні розбори та Мін Сінь без обмежень.', feats: ['Усі медитації та дихальні практики', 'Матриця долі, сонник і практики трансерфінгу', 'Мін Сінь — без обмеження питань', 'Нові медитації та розбори щомісяця'],
      year: 'Рік', yearNote: '7 днів безкоштовно, потім', month: 'Місяць', life: 'Назавжди', lifeNote: 'один платіж', best: 'Найвигідніше', perYear: 'на рік', perMonth: 'на місяць',
      cta: 'Спробувати 7 днів безкоштовно', ctaBuy: 'Продовжити', restore: 'Відновити покупки', later: 'Не зараз',
      fine: 'Підписка продовжується автоматично. Скасувати можна в Google Play будь-коли, не пізніше ніж за 24 години до продовження.', terms: 'Умови', privacy: 'Конфіденційність',
      noPay: 'Оплата запрацює в застосунку з Google Play. Зараз усе відкрито безкоштовно.', done: 'Koi Premium відкрито. Дякуємо!', fail: 'Покупка не завершилася. Гроші не списано.', restored: 'Покупки відновлено.', none: 'Покупок не знайдено.',
      lockMed: 'Premium', chatLimit: 'Безкоштовно — 3 питання Мін Сінь на день. Завтра будуть нові, або відкрий Koi Premium.', lockedLead: 'Цей розділ входить до Koi Premium.', open: 'Відкрити Koi Premium', badge: 'Premium активний' },
    de: { title: 'Koi Premium', lead: 'Alle Meditationen mit Celines Stimme (auf Englisch), ausführliche Deutungen und Ming Xin ohne Limit.', feats: ['Alle Meditationen und Atemübungen', 'Schicksalsmatrix, Traumdeutung und Transurfing-Übungen', 'Ming Xin ohne Fragenlimit', 'Jeden Monat neue Meditationen und Deutungen'],
      year: 'Jahr', yearNote: '7 Tage gratis, dann', month: 'Monat', life: 'Für immer', lifeNote: 'einmalige Zahlung', best: 'Am günstigsten', perYear: 'pro Jahr', perMonth: 'pro Monat',
      cta: '7 Tage gratis testen', ctaBuy: 'Weiter', restore: 'Käufe wiederherstellen', later: 'Nicht jetzt',
      fine: 'Das Abo verlängert sich automatisch. Du kannst es jederzeit in Google Play kündigen, spätestens 24 Stunden vor der Verlängerung.', terms: 'Bedingungen', privacy: 'Datenschutz',
      noPay: 'Die Zahlung funktioniert in der App aus Google Play. Im Moment ist alles kostenlos.', done: 'Koi Premium ist freigeschaltet. Danke!', fail: 'Der Kauf wurde nicht abgeschlossen. Es wurde nichts abgebucht.', restored: 'Käufe wiederhergestellt.', none: 'Keine Käufe gefunden.',
      lockMed: 'Premium', chatLimit: 'Gratis sind 3 Fragen an Ming Xin pro Tag. Morgen gibt es neue — oder schalte Koi Premium frei.', lockedLead: 'Dieser Bereich gehört zu Koi Premium.', open: 'Koi Premium öffnen', badge: 'Premium aktiv' },
    es: { title: 'Koi Premium', lead: 'Todas las meditaciones con la voz de Celine (en inglés), lecturas completas y Ming Xin sin límites.', feats: ['Todas las meditaciones y prácticas de respiración', 'Matriz del destino, libro de los sueños y prácticas de Transurfing', 'Preguntas ilimitadas a Ming Xin', 'Nuevas meditaciones y lecturas cada mes'],
      year: 'Año', yearNote: '7 días gratis, después', month: 'Mes', life: 'Para siempre', lifeNote: 'un solo pago', best: 'Mejor precio', perYear: 'al año', perMonth: 'al mes',
      cta: 'Probar 7 días gratis', ctaBuy: 'Continuar', restore: 'Restaurar compras', later: 'Ahora no',
      fine: 'La suscripción se renueva automáticamente. Cancela cuando quieras en Google Play, al menos 24 horas antes de la renovación.', terms: 'Términos', privacy: 'Privacidad',
      noPay: 'El pago funciona en la app de Google Play. Ahora mismo todo es gratis.', done: 'Koi Premium activado. ¡Gracias!', fail: 'La compra no se completó. No se ha cobrado nada.', restored: 'Compras restauradas.', none: 'No se encontraron compras.',
      lockMed: 'Premium', chatLimit: 'Gratis: 3 preguntas a Ming Xin al día. Mañana habrá más, o activa Koi Premium.', lockedLead: 'Esta sección es parte de Koi Premium.', open: 'Abrir Koi Premium', badge: 'Premium activo' }, it: { title: 'Koi Premium', lead: 'Tutte le meditazioni con la voce di Celine (in inglese), letture complete e Ming Xin senza limiti.', feats: ['Tutte le meditazioni e le pratiche di respirazione', 'Matrice del destino, libro dei sogni e pratiche di Transurfing', 'Domande illimitate a Ming Xin', 'Nuove meditazioni e letture ogni mese'],
      year: 'Anno', yearNote: '7 giorni gratis, poi', month: 'Mese', life: 'Per sempre', lifeNote: 'un solo pagamento', best: 'Miglior prezzo', perYear: 'all\'anno', perMonth: 'al mese',
      cta: 'Prova 7 giorni gratis', ctaBuy: 'Continua', restore: 'Ripristina acquisti', later: 'Non ora',
      fine: 'L\'abbonamento si rinnova automaticamente. Puoi disdire quando vuoi in Google Play, almeno 24 ore prima del rinnovo.', terms: 'Termini', privacy: 'Privacy',
      noPay: 'Il pagamento funziona nell\'app di Google Play. In questo momento è tutto gratis.', done: 'Koi Premium sbloccato. Grazie!', fail: 'L\'acquisto non è andato a buon fine. Nessun addebito.', restored: 'Acquisti ripristinati.', none: 'Nessun acquisto trovato.',
      lockMed: 'Premium', chatLimit: 'Gratis: 3 domande a Ming Xin al giorno. Domani altre nuove, oppure sblocca Koi Premium.', lockedLead: 'Questa sezione fa parte di Koi Premium.', open: 'Apri Koi Premium', badge: 'Premium attivo' }, en: { title: 'Koi Premium', lead: "Every meditation in Celine's voice, full readings and Ming Xin without limits.", feats: ['All meditations and breathing practices', 'Destiny matrix, dream book and Transurfing practices', 'Ming Xin with unlimited questions', 'New meditations and readings every month'],
      year: 'Year', yearNote: '7 days free, then', month: 'Month', life: 'Lifetime', lifeNote: 'one payment', best: 'Best value', perYear: 'per year', perMonth: 'per month',
      cta: 'Try 7 days free', ctaBuy: 'Continue', restore: 'Restore purchases', later: 'Not now',
      fine: 'The subscription renews automatically. Cancel any time in Google Play, at least 24 hours before renewal.', terms: 'Terms', privacy: 'Privacy',
      noPay: 'Payment works in the app from Google Play. Right now everything is free.', done: 'Koi Premium unlocked. Thank you!', fail: 'The purchase did not complete. Nothing was charged.', restored: 'Purchases restored.', none: 'No purchases found.',
      lockMed: 'Premium', chatLimit: 'Free: 3 questions to Ming Xin a day. New ones tomorrow — or unlock Koi Premium.', lockedLead: 'This section is part of Koi Premium.', open: 'Open Koi Premium', badge: 'Premium active' }
  };
  const lang = () => { const l = (document.documentElement.lang || 'en').slice(0, 2); return S[l] ? l : 'en'; };
  const T = () => S[lang()];
  const DEFAULT_PRICE = { [SKU.year]: '29,99 €', [SKU.month]: '4,99 €', [SKU.life]: '59,99 €' };
  const price = k => prices[k] || DEFAULT_PRICE[k];

  const isPremium = () => !!store.get('premium', null);
  const active = () => enforce && !isPremium();

  /* ---------- Google Play Billing (Digital Goods API, works inside the Play app) ---------- */
  async function initBilling() {
    if (!('getDigitalGoodsService' in window)) return;
    try {
      dgs = await window.getDigitalGoodsService(PLAY);
      if (!dgs) return;
      /* nothing is locked until the products really can be bought: during the test phase, before they exist in Play Console, all stays free */
      try { const list = await dgs.getDetails(PREMIUM_SKUS); enforce = preview || list.length > 0; list.forEach(d => { prices[d.itemId] = new Intl.NumberFormat(document.documentElement.lang || 'en', { style: 'currency', currency: d.price.currency }).format(d.price.value); }); } catch (e) { }
      await restore(true);
    } catch (e) { dgs = null; }
    refresh();
  }
  async function restore(silent) {
    if (!dgs) { if (!silent) toast(T().noPay); return; }
    try {
      const list = await dgs.listPurchases();
      const own = list.find(p => PREMIUM_SKUS.includes(p.itemId));
      if (own) store.set('premium', { sku: own.itemId, at: Date.now() }); else store.set('premium', null);
      if (!silent) toast(own ? T().restored : T().none);
      refresh();
    } catch (e) { if (!silent) toast(T().fail); }
  }
  async function buy(sku) {
    if (!dgs) { toast(T().noPay); return; }
    try {
      const req = new PaymentRequest([{ supportedMethods: PLAY, data: { sku } }], { total: { label: 'Koi Premium', amount: { currency: 'EUR', value: '0' } } });
      const res = await req.show();
      await res.complete('success');
      store.set('premium', { sku, at: Date.now(), token: res.details && res.details.purchaseToken });
      close(); toast(T().done); refresh();
    } catch (e) { toast(T().fail); }
  }

  /* ---------- paywall ---------- */
  let sel = SKU.year;
  function open() {
    const s = T(), l = lang();
    let el = $('#koiPay'); if (!el) { el = document.createElement('div'); el.id = 'koiPay'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el); }
    const plan = (k, name, note, per, best) => `<button class="kp-plan ${sel === k ? 'on' : ''}" data-sku="${k}">${best ? `<em>${esc(best)}</em>` : ''}<b>${esc(name)}</b><span>${note ? esc(note) + ' ' : ''}${esc(price(k))}${per ? ' ' + esc(per) : ''}</span></button>`;
    el.innerHTML = `<div class="kp-card"><button class="kp-x" data-close aria-label="${esc(s.later)}">×</button>
      <div class="kp-seal">鲤</div><h2>${esc(s.title)}</h2><p class="kp-lead">${esc(s.lead)}</p>
      <ul>${s.feats.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
      <div class="kp-plans">${plan(SKU.year, s.year, s.yearNote, s.perYear, s.best)}${plan(SKU.month, s.month, '', s.perMonth)}${plan(SKU.life, s.life, '', s.lifeNote)}</div>
      <button class="btn kp-cta" data-buy>${esc(sel === SKU.year ? s.cta : s.ctaBuy)}</button>
      <button class="link kp-restore" data-restore>${esc(s.restore)}</button>
      <p class="kp-fine">${esc(s.fine)} <a href="legal/terms.html#${l}" target="_blank" rel="noopener">${esc(s.terms)}</a> · <a href="legal/privacy.html#${l}" target="_blank" rel="noopener">${esc(s.privacy)}</a></p></div>`;
    el.hidden = false; el.classList.add('on');
    el.onclick = e => {
      const p = e.target.closest('[data-sku]'); if (p) { sel = p.dataset.sku; open(); return; }
      if (e.target.closest('[data-buy]')) return buy(sel);
      if (e.target.closest('[data-restore]')) return restore(false);
      if (e.target.closest('[data-close]') || e.target === el) close();
    };
  }
  function close() { const el = $('#koiPay'); if (el) { el.classList.remove('on'); el.hidden = true; } }
  function toast(m) { if (window.KoiV16 && KoiV16.toast) KoiV16.toast(m); }

  /* ---------- limits ---------- */
  const today = () => new Date().toISOString().slice(0, 10);
  function chatUsed() { const c = store.get('chatCount', null); return c && c.d === today() ? c.n : 0; }
  function markLocks() {
    if (!active()) { document.querySelectorAll('.kp-lock').forEach(n => n.remove()); return; }
    document.querySelectorAll('.view[data-v="med"] [data-mid]').forEach(b => { if (medLocked(b) && !b.querySelector('.kp-lock')) b.insertAdjacentHTML('beforeend', `<span class="kp-lock">🔒 ${esc(T().lockMed)}</span>`); });
    document.querySelectorAll('.view[data-v="med"] .medi').forEach(b => { if (+b.dataset.i >= FREE.breath && !b.querySelector('.kp-lock')) b.insertAdjacentHTML('beforeend', `<span class="kp-lock">🔒 ${esc(T().lockMed)}</span>`); });
  }
  function lockView(v) {
    if (!active() || !LOCKED_VIEWS.includes(v)) return;
    const host = document.querySelector(`.view[data-v="${v}"]`); if (!host) return;
    const s = T();
    host.innerHTML = `<div class="sheet kp-locked"><div class="kp-seal">鲤</div><h2>${esc(s.title)}</h2><p class="lead">${esc(s.lockedLead)}</p><ul>${s.feats.map(f => `<li>${esc(f)}</li>`).join('')}</ul><button class="btn" data-kpopen>${esc(s.open)}</button></div>`;
    host.querySelector('[data-kpopen]').onclick = open;
    host.dataset.kpLocked = '1';
  }
  document.addEventListener('click', e => {
    if (!active()) return;
    const m = e.target.closest('.view[data-v="med"] [data-mid]');
    if (m) { if (medLocked(m)) { e.preventDefault(); e.stopImmediatePropagation(); open(); } return; }
    const br = e.target.closest('.view[data-v="med"] .medi');
    if (br && +br.dataset.i >= FREE.breath) { e.preventDefault(); e.stopImmediatePropagation(); open(); return; }
    if (e.target.closest('#cSend')) { if (!chatGate()) { e.preventDefault(); e.stopImmediatePropagation(); } }
  }, true);
  document.addEventListener('keydown', e => {
    if (!active() || e.key !== 'Enter' || e.shiftKey || !e.target || e.target.id !== 'cIn') return;
    if (!chatGate()) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  /* long sleep meditations are Premium; of the rest, the first FREE.med in the full list are free */
  function medLocked(b) {
    if (b.dataset.long) return true;
    const ids = [...document.querySelectorAll('.view[data-v="med"] [data-mid]:not([data-long])')].map(x => x.dataset.mid);
    const free = store.get('medFree', null) || ids.slice(0, FREE.med);
    if (!store.get('medFree', null) && ids.length >= FREE.med) store.set('medFree', free);
    return !free.includes(b.dataset.mid);
  }
  function chatGate() {
    const inp = $('#cIn'); if (!inp || !inp.value.trim()) return true;
    const n = chatUsed();
    if (n >= FREE.chatPerDay) { toast(T().chatLimit); open(); return false; }
    store.set('chatCount', { d: today(), n: n + 1 }); return true;
  }

  let A = null;
  function refresh() {
    markLocks();
    if (A) document.querySelectorAll('.view[data-kp-locked="1"]').forEach(h => { if (!active()) { delete h.dataset.kpLocked; A.renderAll && A.renderAll(); } });
    const pb = document.getElementById('kpProfile');
    if (pb) pb.hidden = !enforce;
  }

  window.KoiPremium = { open, close, isPremium, active, restore, buy, SKU, FREE, get enforced() { return enforce; } };
  (window.KOI_EXT = window.KOI_EXT || []).push({
    init(api) { A = api; initBilling(); },
    onShow(v) { setTimeout(() => { lockView(v); markLocks(); if (v === 'profile' || v === 'settings') addProfileEntry(v); }, 80); }
  });
  function addProfileEntry(v) {
    if (!enforce) return;
    const sh = document.querySelector(`.view[data-v="${v}"] .sheet`); if (!sh || sh.querySelector('#kpProfile')) return;
    const s = T();
    const b = document.createElement('button'); b.id = 'kpProfile'; b.className = 'kp-entry';
    b.innerHTML = isPremium() ? `<span class="kp-seal sm">鲤</span><b>${esc(s.badge)}</b>` : `<span class="kp-seal sm">鲤</span><span><b>${esc(s.title)}</b><i>${esc(s.lead)}</i></span><span class="arr">→</span>`;
    b.onclick = () => isPremium() ? restore(false) : open();
    const h2 = sh.querySelector('h2'); if (h2) h2.insertAdjacentElement('afterend', b); else sh.prepend(b);
  }
})();
