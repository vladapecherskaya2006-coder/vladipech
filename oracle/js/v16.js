/* Koi Oracle v16 — its own face.
   Five-seal navigation (Pond · You · Divination · Path · Ming Xin), hub screens of hanging scrolls,
   and a home page built from Chinese objects: paper talismans, a thread of moons, red envelopes, a calligraphy line. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let A = null;

  const S = {
    ru: { signs: 'Знаки дня', day: 'День', moon: 'Луна', full: 'Полнолуние', nw: 'Новолуние', today: 'Сегодня', env: 'Красные конверты', open: 'Открыть',
      wr: ['Твой 2026', 'год в звёздах · 8 слайдов'], y27: ['2027', 'Год Огненной Козы — что он тебе несёт'], ask: 'Спроси Мин Синь', askSub: 'Твоя личная проводница: карты, знаки, сны',
      hubs: { me: 'Всё, что написано о тебе: восточный знак и Четыре столпа, натальная карта, матрица судьбы.', divine: 'Задай вопрос — и вытяни ответ: карты, руны, монеты И Цзин.', path: 'Практики на каждый день: тишина, слово, ритуал, камень, сон.' },
      profile: 'Мой профиль', noUser: 'Создай профиль — и пруд настроится на тебя', make: 'Создать', tap: 'Нажми, чтобы открыть' },
    es: { signs: 'Signos del día', day: 'Día', moon: 'Luna', full: 'Luna llena', nw: 'Luna nueva', today: 'Hoy', env: 'Sobres rojos', open: 'Abrir',
      wr: ['Tu 2026', 'el año en las estrellas · 8 pantallas'], y27: ['2027', 'Año de la Cabra de Fuego: lo que te trae'], ask: 'Pregunta a Ming Xin', askSub: 'Tu guía personal: cartas, signos, sueños',
      hubs: { me: 'Todo lo que está escrito sobre ti: tu signo oriental y los Cuatro Pilares, la carta natal y la matriz del destino.', divine: 'Haz una pregunta y saca una respuesta: cartas, runas, monedas del I Ching.', path: 'Prácticas para cada día: silencio, palabras, ritual, piedra, sueño.' },
      profile: 'Mi perfil', noUser: 'Crea un perfil y el estanque se sintonizará contigo', make: 'Crear', tap: 'Toca para abrir' }, it: { signs: 'Segni del giorno', day: 'Giorno', moon: 'Luna', full: 'Luna piena', nw: 'Luna nuova', today: 'Oggi', env: 'Buste rosse', open: 'Apri',
      wr: ['Il tuo 2026', 'l\'anno nelle stelle · 8 schermate'], y27: ['2027', 'Anno della Capra di Fuoco: cosa ti porta'], ask: 'Chiedi a Ming Xin', askSub: 'La tua guida personale: carte, segni, sogni',
      hubs: { me: 'Tutto ciò che è scritto di te: il tuo segno orientale e i Quattro Pilastri, il tema natale, la matrice del destino.', divine: 'Fai una domanda ed estrai una risposta: carte, rune, monete dell\'I Ching.', path: 'Pratiche per ogni giorno: silenzio, parole, rituale, pietra, sonno.' },
      profile: 'Il mio profilo', noUser: 'Crea un profilo e lo stagno si sintonizzerà con te', make: 'Crea', tap: 'Tocca per aprire' }, en: { signs: 'Signs of the day', day: 'Day', moon: 'Moon', full: 'Full moon', nw: 'New moon', today: 'Today', env: 'Red envelopes', open: 'Open',
      wr: ['Your 2026', 'the year in the stars · 8 slides'], y27: ['2027', 'Year of the Fire Goat — what it brings you'], ask: 'Ask Ming Xin', askSub: 'Your personal guide: cards, signs, dreams',
      hubs: { me: 'Everything written about you: your Eastern sign and Four Pillars, natal chart, destiny matrix.', divine: 'Ask a question — and draw an answer: cards, runes, I Ching coins.', path: 'Practices for every day: silence, words, ritual, stone, sleep.' },
      profile: 'My profile', noUser: 'Create a profile and the pond tunes to you', make: 'Create', tap: 'Tap to open' },
    de: { signs: 'Zeichen des Tages', day: 'Tag', moon: 'Mond', full: 'Vollmond', nw: 'Neumond', today: 'Heute', env: 'Rote Umschläge', open: 'Öffnen',
      wr: ['Dein 2026', 'das Jahr in den Sternen · 8 Folien'], y27: ['2027', 'Jahr der Feuerziege — was es dir bringt'], ask: 'Frag Ming Xin', askSub: 'Deine persönliche Begleiterin: Karten, Zeichen, Träume',
      hubs: { me: 'Alles, was über dich geschrieben steht: östliches Zeichen und Vier Säulen, Radix, Schicksalsmatrix.', divine: 'Stell eine Frage — und zieh eine Antwort: Karten, Runen, I-Ging-Münzen.', path: 'Übungen für jeden Tag: Stille, Worte, Ritual, Stein, Schlaf.' },
      profile: 'Mein Profil', noUser: 'Leg ein Profil an, und der Teich stimmt sich auf dich ein', make: 'Anlegen', tap: 'Tippen zum Öffnen' },
    uk: { signs: 'Знаки дня', day: 'День', moon: 'Місяць', full: 'Повня', nw: 'Молодик', today: 'Сьогодні', env: 'Червоні конверти', open: 'Відкрити',
      wr: ['Твій 2026', 'рік у зірках · 8 слайдів'], y27: ['2027', 'Рік Вогняної Кози — що він тобі несе'], ask: 'Запитай Мін Сінь', askSub: 'Твоя особиста провідниця: карти, знаки, сни',
      hubs: { me: 'Усе, що написано про тебе: східний знак і Чотири стовпи, натальна карта, матриця долі.', divine: 'Постав питання — і витягни відповідь: карти, руни, монети І Цзин.', path: 'Практики на кожен день: тиша, слово, ритуал, камінь, сон.' },
      profile: 'Мій профіль', noUser: 'Створи профіль — і ставок налаштується на тебе', make: 'Створити', tap: 'Натисни, щоб відкрити' }
  };
  const T = () => S[(A && A.lang) || 'en'] || S.en;

  /* navigation groups */
  const HUBS = { me: 1, divine: 2, path: 3 };
  const HUB_CH = { me: '命', divine: '卦', path: '道' };
  const TINT = { chinese: 'fire', natal: 'water', matrix: 'earth', tarot: 'fire', runes: 'metal', oracle: 'wood', dreams: 'water', ts: 'wood', med: 'water', aff: 'fire', witch: 'earth', minerals: 'metal' };
  function groupOf(v) {
    if (v === 'home' || v === 'chat') return v;
    if (v === 'profile' || v === 'settings') return 'me';
    if (HUBS[v]) return v;
    const s = (window.SECTIONS || []).find(x => x[0] === v);
    return s ? ['home', 'me', 'divine', 'path'][s[2]] : 'home';
  }
  function navItems(U) {
    return [['home', '池', U.sec.home[0]], ['me', HUB_CH.me, U.groups[1]], ['divine', HUB_CH.divine, U.groups[2]], ['path', HUB_CH.path, U.groups[3]], ['chat', '明', U.sec.chat[0]]];
  }
  function navHTML(U, cur) {
    const g = groupOf(cur);
    return navItems(U).map(([id, ch, lb]) => `<button data-go="${id}" data-grp="${id}" class="${id === g ? 'on' : ''}" aria-label="${esc(lb)}"><span class="ch">${ch}</span><span class="lb">${esc(lb)}</span></button>`).join('');
  }
  function markNav(v) {
    const g = groupOf(v);
    $$('nav.tabs [data-grp]').forEach(b => {
      const on = b.dataset.grp === g;
      if (on && !b.classList.contains('on')) { b.classList.remove('stamp'); void b.offsetWidth; b.classList.add('stamp'); }
      b.classList.toggle('on', on);
    });
  }

  /* ---------- hubs: hanging scrolls ---------- */
  function renderHub(v) {
    const host = $(`.view[data-v="${v}"]`); if (!host || !A) return;
    const U = A.U, s = T(), gi = HUBS[v];
    const items = (window.SECTIONS || []).filter(x => x[2] === gi);
    const u = window.KoiOnb ? KoiOnb.user() : null;
    let top = '';
    if (v === 'me') {
      top = u ? `<button class="v16me" data-go3="profile"><span class="av" id="v16av"></span><span><small>${esc(s.profile)}</small><b>${esc(u.first || u.name || '')}</b><i>${esc(u.email || '')}</i></span><span class="arr">→</span></button>`
        : `<button class="v16me" data-mk><span class="av">☺</span><span><small>${esc(s.profile)}</small><b>${esc(s.noUser)}</b></span><span class="arr">${esc(s.make)} →</span></button>`;
    }
    host.innerHTML = `<div class="sheet v16hub" data-hub="${v}"><h2>${esc(U.groups[gi])} · ${HUB_CH[v]}</h2><p class="lead">${esc(s.hubs[v])}</p>${top}
      <div class="scrolls">${items.map(([id, ch], i) => `<button class="scr" data-go3="${id}" style="--tint:var(--${TINT[id] || 'red'});--d:${i * 70}ms"><i class="rod"></i><span class="pap"><b class="hz">${ch}</b><strong>${esc(U.sec[id][0])}</strong><em>${esc(U.sec[id][1])}</em></span><i class="rod"></i></button>`).join('')}</div></div>`;
    const av = $('#v16av', host); if (av && window.KoiV13 && KoiV13.paintAvatar) { try { KoiV13.paintAvatar(av, u); } catch (e) { av.textContent = (u.first || '?')[0]; } }
    const mk = $('[data-mk]', host); if (mk) mk.onclick = () => KoiOnb.open(0);
    $$('[data-go3]', host).forEach(b => b.onclick = () => {
      if (b.classList.contains('scr')) { b.classList.add('open'); setTimeout(() => A.go(b.dataset.go3), 260); } else A.go(b.dataset.go3);
    });
  }

  /* ---------- home ---------- */
  function elongAt(date) {
    const ch = Astro.chart({ y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate(), h: 12, mi: 0, lat: null, lon: 0 });
    return Astro.norm(ch.pos.moon.lon - ch.pos.sun.lon);
  }
  function moonWeek() {
    const t0 = new Date(); t0.setUTCHours(12, 0, 0, 0);
    const days = [], els = [];
    for (let i = 0; i < 31; i++) { const d = new Date(t0.getTime() + i * 864e5); days.push(d); els.push(elongAt(d)); }
    let full = null, nw = null;
    for (let i = 1; i < 31; i++) {
      if (full == null && els[i - 1] < 180 && els[i] >= 180) full = days[i];
      if (nw == null && els[i] < els[i - 1]) nw = days[i];
    }
    return { days: days.slice(0, 7), els: els.slice(0, 7), full, nw };
  }
  function dayPillar() {
    try {
      const n = new Date();
      const b = BaZi.bazi({ y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate(), h: 12, mi: 0 }, { y: n.getUTCFullYear(), m: n.getUTCMonth() + 1, d: n.getUTCDate(), h: 12, mi: 0 });
      return b.pillars.find(p => p.key === 'day');
    } catch (e) { return null; }
  }
  function loc() { return ({ ru: 'ru-RU', uk: 'uk-UA', de: 'de-AT', es: 'es-ES', it: 'it-IT', en: 'en-GB' })[A.lang] || 'en-GB'; }
  function fdate(d, o) { try { return new Intl.DateTimeFormat(loc(), o).format(d); } catch (e) { return d.toDateString(); } }

  const G = {
    ru: { morning: 'Доброе утро', day: 'Добрый день', evening: 'Добрый вечер', night: 'Доброй ночи', openSpread: 'Открыть расклад', sections: 'Разделы', today: 'На сегодня', week: 'Луна на неделю', arrow: 'Открыть' },
    es: { morning: 'Buenos días', day: 'Buenas tardes', evening: 'Buenas noches', night: 'Buenas noches', openSpread: 'Abrir una tirada', sections: 'Secciones', today: 'Para hoy', week: 'La Luna esta semana', arrow: 'Abrir' }, it: { morning: 'Buongiorno', day: 'Buon pomeriggio', evening: 'Buonasera', night: 'Buonanotte', openSpread: 'Apri una stesa', sections: 'Sezioni', today: 'Per oggi', week: 'La Luna questa settimana', arrow: 'Apri' }, en: { morning: 'Good morning', day: 'Good afternoon', evening: 'Good evening', night: 'Good night', openSpread: 'Open a spread', sections: 'Sections', today: 'For today', week: 'Moon this week', arrow: 'Open' },
    de: { morning: 'Guten Morgen', day: 'Guten Tag', evening: 'Guten Abend', night: 'Gute Nacht', openSpread: 'Legung öffnen', sections: 'Bereiche', today: 'Für heute', week: 'Mond diese Woche', arrow: 'Öffnen' },
    uk: { morning: 'Доброго ранку', day: 'Добрий день', evening: 'Добрий вечір', night: 'Доброї ночі', openSpread: 'Відкрити розклад', sections: 'Розділи', today: 'На сьогодні', week: 'Місяць на тиждень', arrow: 'Відкрити' }
  };
  const ICO = {
    play: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
    arr: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" fill="currentColor"/></svg>'
  };
  function home(host, x) {
    const U = A.U, L = A.L, C = A.C, s = T(), g = G[A.lang] || G.en;
    const order = window.KoiV13 ? KoiV13.order() : ['moon', 'card', 'rune', 'aff'];
    const has = id => order.includes(id);
    const dp = dayPillar(), now = new Date(), h = now.getHours();
    const greet = h < 5 ? g.night : h < 12 ? g.morning : h < 18 ? g.day : h < 23 ? g.evening : g.night;
    const name = x.user ? (x.user.first || x.user.name || '') : '';
    const row = (go, thumb, title, sub, cls = '') => `<button class="g-item ${cls}" ${go}><span class="g-th">${thumb}</span><span class="g-tx"><b>${title}</b><i>${sub}</i></span><span class="g-play">${ICO.play}</span></button>`;

    let rec = '';
    if (has('card') && x && x.dc) rec = `<button class="glass g-rec" data-go2="tarot"><span class="g-top"><span>${ICO.star} ${esc(U.cardToday)}</span>${ICO.arr}</span>
      <b class="g-big">${esc(A.cardName(x.dc))}${x.dd.rev ? ' ↺' : ''}</b><span class="g-mean">${esc(A.cardMeaning(x.dc, x.dd.rev).split(/[,.;]/).slice(0, 2).join(','))}</span>
      <span class="g-pill">${ICO.play} ${esc(g.openSpread)}</span></button>`;

    const cats = (window.SECTIONS || []).filter(z => z[0] !== 'home').map(([id, ch]) => `<button class="g-cat" data-go2="${id}"><span class="g-ic">${ch}</span><span class="g-cl">${esc(U.sec[id][0])}</span></button>`).join('');

    let moon = '';
    if (has('moon') || has('mooncal')) {
      let mw = null; try { mw = moonWeek(); } catch (e) { }
      const wd = d => fdate(d, { weekday: 'short' }).replace('.', '');
      const dm = d => d ? fdate(d, { day: 'numeric', month: 'short' }) : '—';
      moon = `<button class="glass g-moon" data-go2="witch"><span class="g-top"><span>${esc(U.moonNow)}</span>${ICO.arr}</span>
        <span class="g-mrow"><span class="g-mbig">${A.moonSVG(x.m.elong, 52)}</span><span class="g-tx"><b>${esc(C.moonPhases[x.m.phase])}</b><i>${esc(U.moonSigns ? U.moonSigns[x.m.sign] : A.lang === 'de' ? C.signsIn[x.m.sign] : U.moonIn + ' ' + L.signs[x.m.sign][0])} · ${x.m.illum}%</i></span></span>
        ${mw ? `<span class="g-week">${mw.days.map((d, i) => `<span class="${i === 0 ? 'td' : ''}">${A.moonSVG(mw.els[i], 22)}<i>${i === 0 ? esc(s.today) : esc(wd(d))}</i></span>`).join('')}</span>
        <span class="g-mnx"><span>${esc(s.full)} · <b>${esc(dm(mw.full))}</b></span><span>${esc(s.nw)} · <b>${esc(dm(mw.nw))}</b></span></span>` : ''}</button>`;
    }

    const items = [];
    if (has('rune')) items.push(row('data-go2="runes"', `<span class="rn">${A.RUNE_GLYPHS[x.ri]}</span>`, `${esc(U.runeToday)} · ${esc(C.runes[x.ri][0])}`, esc(C.runes[x.ri][1])));
    if (has('aff')) items.push(row('data-go2="aff"', '愿', esc(U.affToday), `«${esc(x.aff)}»`, 'aff'));
    if (dp) items.push(row('data-go2="chinese"', `${dp.stem}${dp.branch}`, `${esc(s.day)} · ${esc(L.elements[dp.stemEl][0])}, ${esc(L.animals[dp.animal][0])}`, esc(U.sec.chinese[1])));
    if (has('wrapped')) items.push(row('data-env="wrapped"', '2026', esc(s.wr[0]), esc(s.wr[1])));
    if (has('y2027')) items.push(row('data-env="y2027"', '2027', esc(s.y27[0]), esc(s.y27[1])));

    host.innerHTML = `<div class="hero g-h">
        <p class="g-date">${esc(fdate(now, { weekday: 'long', day: 'numeric', month: 'long' }))}</p>
        <h1>${esc(greet)}${name ? `,<br>${esc(name)}` : ''}</h1>
        <p class="g-sub">${esc(A.t('homeTitle'))}</p></div>
      <div class="g-wrap">
        ${rec}
        <div class="glass g-cats"><p class="g-lbl">${esc(g.sections)}</p><div class="g-scroll">${cats}</div></div>
        ${moon}
        ${items.length ? `<div class="glass g-list"><p class="g-lbl">${esc(g.today)}</p>${items.join('')}</div>` : ''}
        <button class="glass g-chat" data-go2="chat"><span class="g-th">明</span><span class="g-tx"><b>${esc(s.ask)}</b><i>${esc(s.askSub)}</i></span><span class="g-arr">${ICO.arr}</span></button>
        <p class="foot">${A.t('tagline')}<br>${A.t('madeBy').replace('@vladipech.ai', '<a href="https://www.instagram.com/vladipech.ai/" target="_blank" rel="noopener">@vladipech.ai</a>')}</p>
      </div>`;
    $$('[data-env]', host).forEach(b => b.onclick = () => { if (!window.KoiV13) return; if (b.dataset.env === 'wrapped') KoiV13.openWrapped(); else KoiV13.goY2027(); });
  }

  /* ---------- toast ---------- */
  function toast(msg) {
    let t = $('#v16toast'); if (!t) { t = document.createElement('div'); t.id = 'v16toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600);
  }

  /* short "for reflection" note in sections that give readings without one */
  const DISC = { ru: 'Для размышления и вдохновения. Не заменяет совет врача, психолога или юриста.', uk: 'Для роздумів і натхнення. Не замінює поради лікаря, психолога чи юриста.',
    de: 'Zur Reflexion und Inspiration. Ersetzt keinen ärztlichen, psychologischen oder rechtlichen Rat.', es: 'Para la reflexión y la inspiración. No sustituye el consejo médico, psicológico ni legal.', it: 'Per riflessione e ispirazione. Non sostituisce il parere di un medico, uno psicologo o un legale.', en: 'For reflection and inspiration. Not a substitute for medical, psychological or legal advice.' };
  function addDisclaimer(v) {
    if (!['runes', 'matrix', 'dreams', 'witch', 'ts'].includes(v)) return;
    setTimeout(() => {
      const sh = document.querySelector(`.view[data-v="${v}"] .sheet`); if (!sh) return;
      let n = sh.querySelector(':scope > .v16disc'); if (!n) { n = document.createElement('p'); n.className = 'note v16disc'; sh.appendChild(n); }
      n.textContent = DISC[(A && A.lang) || 'en'] || DISC.en;
    }, 60);
  }

  window.KoiV16 = { navHTML, markNav, groupOf, home, renderHub, toast, HUBS };
  (window.KOI_EXT = window.KOI_EXT || []).push({
    init(api) { A = api; },
    onShow(v) { if (HUBS[v]) renderHub(v); addDisclaimer(v); }
  });
  addEventListener('koi:user', () => { if (A && HUBS[A.view]) renderHub(A.view); });
})();
