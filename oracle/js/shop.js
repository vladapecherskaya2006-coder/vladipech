/* Koi Oracle: the home page (landscape, today, three rows of stamps, shop, Ming Xin), the living pictures on top of the sections and the shop cards. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const S = {
    ru: { lead: 'Один вопрос, одна карта и минута тишины у\u00a0пруда.', draw: 'Вытянуть карту дня', see: 'Посмотреть карту дня',
      g: [['Узнать себя', 'По дате рождения'], ['Спросить совета', 'Когда есть вопрос'], ['Каждый день', 'Для покоя, снов и маленьких ритуалов']],
      c: { chinese: 'Животное и стихия', natal: 'Карта неба', matrix: 'Числа судьбы', tarot: 'Расклады', runes: 'Футарк', oracle: 'Книга перемен', dreams: 'Толкование', ts: 'По Зеланду', med: 'Слушать', aff: 'Намерения', witch: 'Ритуалы', minerals: 'Сила камней' },
      from: 'Из магазина Koi Oracle', runes: ['Руны из агата', '25 настоящих камней в\u00a0мешочке'], book: ['Дневник намерений', 'Запиши свой слайд от руки. 120\u00a0страниц'], look: 'Посмотреть', soon: 'Магазин скоро откроется',
      mx: 'Мин Синь рядом', mxp: 'ИИ-помощница. Посмотрит карты и\u00a0звёзды вместе с\u00a0тобой.', talk: 'Поговорить', shop: 'Магазин', priv: 'Конфиденциальность', terms: 'Условия', imp: 'Импрессум', ai: 'Мин Синь это ИИ, она может ошибаться', nav: 'Гороскоп', zh: 'Китайский гороскоп' },
    uk: { lead: 'Одне питання, одна карта й хвилина тиші біля\u00a0ставка.', draw: 'Витягнути карту дня', see: 'Подивитися карту дня',
      g: [['Пізнати себе', 'За датою народження'], ['Запитати поради', 'Коли є питання'], ['Щодня', 'Для спокою, снів і маленьких ритуалів']],
      c: { chinese: 'Тварина і стихія', natal: 'Карта неба', matrix: 'Числа долі', tarot: 'Розклади', runes: 'Футарк', oracle: 'Книга змін', dreams: 'Тлумачення', ts: 'За Зеландом', med: 'Слухати', aff: 'Наміри', witch: 'Ритуали', minerals: 'Сила каменів' },
      from: 'З магазину Koi Oracle', runes: ['Руни з агату', '25 справжніх каменів у\u00a0мішечку'], book: ['Щоденник намірів', 'Запиши свій слайд від руки. 120\u00a0сторінок'], look: 'Подивитися', soon: 'Магазин скоро відкриється',
      mx: 'Мін Сінь поруч', mxp: 'ШІ-помічниця. Погляне на карти й\u00a0зорі разом із\u00a0тобою.', talk: 'Поговорити', shop: 'Магазин', priv: 'Конфіденційність', terms: 'Умови', imp: 'Імпресум', ai: 'Мін Сінь це ШІ, вона може помилятися', nav: 'Гороскоп', zh: 'Китайський гороскоп' },
    de: { lead: 'Eine Frage, eine Karte und eine Minute Stille am\u00a0Teich.', draw: 'Tageskarte ziehen', see: 'Tageskarte ansehen',
      g: [['Dich selbst kennenlernen', 'Nach deinem Geburtsdatum'], ['Um Rat fragen', 'Wenn dich etwas beschäftigt'], ['Jeden Tag', 'Für Ruhe, Träume und kleine Rituale']],
      c: { chinese: 'Tier und Element', natal: 'Himmelskarte', matrix: 'Zahlen', tarot: 'Legungen', runes: 'Futhark', oracle: 'I\u00a0Ging', dreams: 'Deutung', ts: 'Nach Zeland', med: 'Hören', aff: 'Absichten', witch: 'Rituale', minerals: 'Steinkraft' },
      from: 'Aus dem Koi Oracle Shop', runes: ['Runen aus Achat', '25 echte Steine im\u00a0Beutel'], book: ['Tagebuch der Absichten', 'Schreib dein Zielbild von Hand auf. 120\u00a0Seiten'], look: 'Ansehen', soon: 'Der Shop öffnet bald',
      mx: 'Ming Xin ist da', mxp: 'Deine KI-Begleiterin. Sie schaut mit dir in Karten und\u00a0Sterne.', talk: 'Reden', shop: 'Shop', priv: 'Datenschutz', terms: 'Nutzungsbedingungen', imp: 'Impressum', ai: 'Ming Xin ist eine KI und kann sich irren', nav: 'Horoskop', zh: 'Chinesisches Horoskop' },
    en: { lead: 'One question, one card and a minute of quiet by the\u00a0pond.', draw: 'Draw your card of the day', see: 'See your card of the day',
      g: [['Know yourself', 'By your date of birth'], ['Ask for advice', 'When you have a question'], ['Every day', 'For calm, dreams and small rituals']],
      c: { chinese: 'Animal and element', natal: 'Sky map', matrix: 'Destiny numbers', tarot: 'Spreads', runes: 'Futhark', oracle: 'I\u00a0Ching', dreams: 'Meanings', ts: 'After Zeland', med: 'Listen', aff: 'Intentions', witch: 'Rituals', minerals: 'Stone power' },
      from: 'From the Koi Oracle shop', runes: ['Agate runes', '25 real stones in a\u00a0pouch'], book: ['Journal of intentions', 'Write your slide by hand. 120\u00a0pages'], look: 'Take a look', soon: 'The shop opens soon',
      mx: 'Ming Xin is here', mxp: 'Your AI guide. She looks into cards and\u00a0stars with\u00a0you.', talk: 'Talk', shop: 'Shop', priv: 'Privacy', terms: 'Terms', imp: 'Imprint', ai: 'Ming Xin is an AI and can be wrong', nav: 'Horoscope', zh: 'Chinese horoscope' },
    es: { lead: 'Una pregunta, una carta y un minuto de silencio junto al\u00a0estanque.', draw: 'Sacar la carta del día', see: 'Ver la carta del día',
      g: [['Conocerte', 'Por tu fecha de nacimiento'], ['Pedir consejo', 'Cuando tienes una pregunta'], ['Cada día', 'Para la calma, los sueños y los pequeños rituales']],
      c: { chinese: 'Animal y elemento', natal: 'Mapa del cielo', matrix: 'Números', tarot: 'Tiradas', runes: 'Futhark', oracle: 'I\u00a0Ching', dreams: 'Significados', ts: 'Según Zeland', med: 'Escuchar', aff: 'Intenciones', witch: 'Rituales', minerals: 'Su fuerza' },
      from: 'De la tienda Koi Oracle', runes: ['Runas de ágata', '25 piedras auténticas en una\u00a0bolsita'], book: ['Diario de intenciones', 'Escribe tu imagen a mano. 120\u00a0páginas'], look: 'Ver', soon: 'La tienda abre pronto',
      mx: 'Ming Xin está contigo', mxp: 'Tu guía de IA. Mira contigo las cartas y las\u00a0estrellas.', talk: 'Hablar', shop: 'Tienda', priv: 'Privacidad', terms: 'Condiciones', imp: 'Aviso legal', ai: 'Ming Xin es una IA y puede equivocarse', nav: 'Horóscopo', zh: 'Horóscopo chino' },
    it: { lead: 'Una domanda, una carta e un minuto di silenzio accanto allo\u00a0stagno.', draw: 'Estrai la carta del giorno', see: 'Guarda la carta del giorno',
      g: [['Conoscere te stesso', 'Dalla tua data di nascita'], ['Chiedere consiglio', 'Quando hai una domanda'], ['Ogni giorno', 'Per la calma, i sogni e i piccoli rituali']],
      c: { chinese: 'Animale ed elemento', natal: 'Mappa del cielo', matrix: 'Numeri', tarot: 'Stese', runes: 'Futhark', oracle: 'I\u00a0Ching', dreams: 'Significati', ts: 'Secondo Zeland', med: 'Ascoltare', aff: 'Intenzioni', witch: 'Rituali', minerals: 'La loro forza' },
      from: 'Dal negozio Koi Oracle', runes: ['Rune in agata', '25 pietre vere nel\u00a0sacchetto'], book: ['Diario delle intenzioni', 'Scrivi la tua immagine a mano. 120\u00a0pagine'], look: 'Guarda', soon: 'Il negozio apre presto',
      mx: 'Ming Xin è qui', mxp: 'La tua guida IA. Guarda con te le carte e le\u00a0stelle.', talk: 'Parla', shop: 'Negozio', priv: 'Privacy', terms: 'Condizioni', imp: 'Note legali', ai: 'Ming Xin è un’IA e può sbagliare', nav: 'Oroscopo', zh: 'Oroscopo cinese' }
  };
  const T = l => S[l] || S.en;
  /* the Chinese horoscope is called so everywhere; the short word stands under the tab */
  (function () { const U = window.UI2 || {}; for (const l in S) if (U[l] && U[l].sec) { U[l].sec.chinese[0] = S[l].zh; U[l].navShort = { chinese: S[l].nav }; } })();
  const ORDER = ['chinese', 'natal', 'matrix', 'tarot', 'runes', 'oracle', 'dreams', 'ts', 'med', 'aff', 'witch', 'minerals'];
  const fx = (k, a = '') => `<canvas data-fx="${k}" ${a} aria-hidden="true"></canvas>`;

  /* ---- shop: products open as soon as the shop is open (KOI_SHOP.open in reg.js) ---- */
  const LINK = { runes: 'products/runen-set-achat', book: 'products/rotes-wellness-tagebuch-120-seiten-goldenes-mandala-und-lotus772' };
  const PATH = { ru: 'ru/', uk: 'uk/', en: 'en/', es: 'en/', it: 'en/', de: '' };
  const shop = () => (window.KoiOnb && KoiOnb.shop) || { url: 'https://www.koioracle.com/', open: false };
  const href = (k, l) => { const s = shop(); return s.open && LINK[k] ? s.url + (PATH[l] || '') + LINK[k] : s.url; };
  const PRICE = { runes: '29,90\u00a0€', book: '17,90\u00a0€' };
  function promo(k, l) {
    const s = T(l), open = shop().open, [t, p] = s[k];
    const pic = k === 'book' ? `<span class="pbook">${fx('book')}</span>` : '<img src="img/d/bag.webp" alt="" loading="lazy">';
    return `<a class="promo ${k}" href="${href(k, l)}" target="_blank" rel="noopener">${pic}<span><small>${esc(s.from)}</small><b>${esc(t)}</b><i>${esc(p)}, ${PRICE[k]}</i><u>${esc(open ? s.look : s.soon)}</u></span></a>`;
  }

  /* ---- the picture on top of a section ---- */
  function banner(id) {
    const i = ORDER.indexOf(id) + 1; if (!i) return '';
    if (id === 'med') return `<div class="xart med">${KoiScene.top()}</div>`;
    const k = { natal: 'natal', ts: 'ts', runes: 'runes' }[id];
    return `<div class="xart ${id}">${k ? fx(k) : fx('wide', `data-i="${i}"`)}</div>`;
  }

  /* ---- home ---- */
  function home(o) {
    const s = T(o.lang), nm = Object.fromEntries(o.sections.map(x => [x[0], x[2]]));
    const stamp = id => `<button class="stamp" data-perch data-go2="${id}"><span class="pic">${fx('stamp', `data-i="${ORDER.indexOf(id) + 1}"`)}</span><b>${esc(nm[id])}</b>${id === 'chinese' ? `<small class="wide">${esc(s.c[id])}</small>` : `<small>${esc(s.c[id])}</small>`}</button>`;
    const row = ([t, p], a, b) => `<section class="hs"><div class="hh" data-dry><h2>${esc(t)}</h2><p>${esc(p)}</p></div><div class="stamps">${ORDER.slice(a, b).map(stamp).join('')}</div></section>`;
    return `<div class="home28"><div class="hero28"><div data-dry>${o.hello || ''}<h1>Koi Oracle</h1><p class="hl">${esc(s.lead)}</p><button class="btn paper" data-go2="tarot">${esc(o.drawn ? s.see : s.draw)}</button></div></div>
      <section class="card28 today" data-perch>${o.today}</section>
      ${moment(o.lang)}
      <div class="two28">${row(s.g[0], 0, 3)}${row(s.g[1], 3, 6)}</div>${row(s.g[2], 6, 12)}
      <div class="pair28"><a class="card28 rshop" data-perch href="${href('runes', o.lang)}" target="_blank" rel="noopener"><span class="rp"><img src="img/d/rune3.webp" alt=""><img src="img/d/rune1.webp" alt=""></span><span><small>${esc(s.from)}</small><b>${esc(s.runes[0])}</b><i>${esc(s.runes[1])}</i></span></a>
      <section class="card28 mxc" data-perch><img src="img/d/lotus.webp" alt=""><div><span class="cn">明</span><h2>${esc(s.mx)}</h2><p>${esc(s.mxp)}</p><button class="btn" data-go2="chat">${esc(s.talk)}</button></div></section></div>
      <footer class="ft28" data-dry><nav><a href="${shop().url}" target="_blank" rel="noopener">${esc(s.shop)}</a><a href="https://www.instagram.com/koioracle.shop/" target="_blank" rel="noopener">Instagram</a><a href="legal/privacy.html#${o.lang}" target="_blank" rel="noopener">${esc(s.priv)}</a><a href="legal/terms.html#${o.lang}" target="_blank" rel="noopener">${esc(s.terms)}</a><a href="legal/imprint.html#${o.lang}" target="_blank" rel="noopener">${esc(s.imp)}</a></nav></footer></div>`;
  }

  /* the greeting knows the time of day and the Chinese double hour */
  const HI = {
    ru: { h: ['Доброй ночи', 'Доброе утро', 'Добрый день', 'Добрый вечер'], z: 'Сейчас час {a}', a: ['Крысы', 'Быка', 'Тигра', 'Кролика', 'Дракона', 'Змеи', 'Лошади', 'Козы', 'Обезьяны', 'Петуха', 'Собаки', 'Свиньи'], m: ['Перед сном', 'Начать день', 'Минута тишины', 'Отпустить день'], min: 'мин', b: 'Слушать' },
    uk: { h: ['Доброї ночі', 'Доброго ранку', 'Добрий день', 'Добрий вечір'], z: 'Зараз година {a}', a: ['Щура', 'Бика', 'Тигра', 'Кролика', 'Дракона', 'Змії', 'Коня', 'Кози', 'Мавпи', 'Півня', 'Собаки', 'Свині'], m: ['Перед сном', 'Почати день', 'Хвилина тиші', 'Відпустити день'], min: 'хв', b: 'Слухати' },
    de: { h: ['Gute Nacht', 'Guten Morgen', 'Guten Tag', 'Guten Abend'], z: 'Es ist die Stunde {a}', a: ['der Ratte', 'des Büffels', 'des Tigers', 'des Hasen', 'des Drachen', 'der Schlange', 'des Pferdes', 'der Ziege', 'des Affen', 'des Hahns', 'des Hundes', 'des Schweins'], m: ['Vor dem Schlafen', 'In den Tag starten', 'Eine Minute Stille', 'Den Tag loslassen'], min: 'Min', b: 'Anhören' },
    en: { h: ['Good night', 'Good morning', 'Good afternoon', 'Good evening'], z: 'It is the hour of the {a}', a: ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'], m: ['Before sleep', 'Start the day', 'A minute of quiet', 'Let the day go'], min: 'min', b: 'Listen' },
    es: { h: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Buenas noches'], z: 'Es la hora {a}', a: ['de la Rata', 'del Buey', 'del Tigre', 'del Conejo', 'del Dragón', 'de la Serpiente', 'del Caballo', 'de la Cabra', 'del Mono', 'del Gallo', 'del Perro', 'del Cerdo'], m: ['Antes de dormir', 'Empezar el día', 'Un minuto de silencio', 'Soltar el día'], min: 'min', b: 'Escuchar' },
    it: { h: ['Buonanotte', 'Buongiorno', 'Buon pomeriggio', 'Buonasera'], z: 'È l’ora {a}', a: ['del Topo', 'del Bue', 'della Tigre', 'del Coniglio', 'del Drago', 'del Serpente', 'del Cavallo', 'della Capra', 'della Scimmia', 'del Gallo', 'del Cane', 'del Maiale'], m: ['Prima di dormire', 'Iniziare la giornata', 'Un minuto di silenzio', 'Lasciare andare la giornata'], min: 'min', b: 'Ascolta' }
  };
  const CN = '子丑寅卯辰巳午未申酉戌亥';
  const part = h => (h < 5 || h >= 22 ? 0 : h < 12 ? 1 : h < 18 ? 2 : 3);
  function hello(l, name) { const s = HI[l] || HI.en, h = new Date().getHours(), z = Math.floor((h + 1) / 2) % 12; return `<p class="hello">${esc(s.h[part(h)])}${name ? ', ' + esc(name) : ''}</p><p class="zh"><i>${CN[z]}</i>${esc(s.z.replace('{a}', s.a[z]))}</p>`; }
  /* one meditation that fits this time of day */
  const FIT = [['old0', 'old7', 'old6'], ['old4', 'energy_sun', 'gratitude_lanterns'], ['relax_wave', 'old1', 'sound_bath', 'emotions_clouds'], ['relax_wave', 'gratitude_lanterns', 'mantra_soham', 'old3']];
  function moment(l) {
    const s = HI[l] || HI.en, d = new Date(), p = part(d.getHours()), all = window.KoiMeds ? KoiMeds.list() : [], id = FIT[p][d.getDate() % FIT[p].length], m = all.find(x => x.id === id); if (!m) return '';
    return `<button class="card28 mom28" data-perch data-mom="${id}"><span class="mp"><img src="${KoiScene.wide(m.scene, m.id)}" alt="" decoding="async"></span><span class="mt"><small>${esc(s.m[p])} · ${KoiMeds.min(m)} ${esc(s.min)}</small><b>${esc(m.t)}</b></span><span class="mg" aria-hidden="true">▶</span></button>`;
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-mom]'); if (b) KoiMeds.open(b.dataset.mom); });

  let A = null;
  (window.KOI_EXT = window.KOI_EXT || []).push({
    init(api) { A = api; },
    onShow(v) {
      if (v === 'ts' || v === 'runes') setTimeout(() => { const sh = $(`.view[data-v="${v}"] .sheet`); if (!sh || sh.querySelector('.promo')) return; const k = v === 'ts' ? 'book' : 'runes'; const n = sh.querySelector(':scope > .v16disc'); const d = document.createElement('div'); d.innerHTML = promo(k, A.lang); n ? n.before(d.firstChild) : sh.appendChild(d.firstChild); }, 120);
    }
  });
  window.KoiShop = { home, hello, banner, promo, bind() { }, texts: T };
})();
