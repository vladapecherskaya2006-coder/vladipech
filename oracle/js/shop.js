/* Koi Oracle in the look of the store koioracle.com: moon strip, framed poster over the pond, stamps, rice-paper table, red block, footer. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const S = {
    ru: { k: 'Koi Oracle · Астрология · Таро · Ритуал', dragon: 'Как карп, который становится драконом', flow: 'Против течения', draw: 'Вытянуть карту', all: 'Все разделы',
      full: 'Полнолуние через', nw: 'Новолуние через', d: 'дн', h: 'ч', m: 'мин', tk: 'Сегодня', tt: 'Твой день одним взглядом',
      ck: 'Коллекция · Серия 01', ct: 'Двенадцать путей к себе', cp: 'Каждый раздел это марка нашей серии: начни с одной или собери их все.',
      wk: 'По желанию, а не по разделу', wt: 'Что тебе сейчас нужно?',
      w: [['静心', 'Покой', 'Медитации, дыхание, звуки для сна', 'med'], ['明心', 'Ясность', 'Карты Таро и вопрос, который не отпускает', 'tarot'], ['初心', 'Новое начало', 'Аффирмации и слова-намерения', 'aff'], ['知己', 'Понять себя', 'Натальная карта, дома и планеты', 'natal']],
      ak: 'Личный помощник', at: 'Спроси Мин Синь', ap: 'Расскажи, что у тебя на сердце. Мин Синь посмотрит в карты, звёзды и сны и подскажет следующий шаг.', ab: 'Начать разговор',
      shop: 'Магазин Koi Oracle', priv: 'Конфиденциальность', terms: 'Условия', imp: 'Импрессум' },
    uk: { k: 'Koi Oracle · Астрологія · Таро · Ритуал', dragon: 'Як короп, що стає драконом', flow: 'Проти течії', draw: 'Витягнути карту', all: 'Усі розділи',
      full: 'Повня через', nw: 'Молодик через', d: 'дн', h: 'год', m: 'хв', tk: 'Сьогодні', tt: 'Твій день одним поглядом',
      ck: 'Колекція · Серія 01', ct: 'Дванадцять шляхів до себе', cp: 'Кожен розділ це марка нашої серії: почни з однієї або збери їх усі.',
      wk: 'За бажанням, а не за розділом', wt: 'Що тобі зараз потрібно?',
      w: [['静心', 'Спокій', 'Медитації, дихання, звуки для сну', 'med'], ['明心', 'Ясність', 'Карти Таро й питання, що не відпускає', 'tarot'], ['初心', 'Новий початок', 'Афірмації та слова-наміри', 'aff'], ['知己', 'Зрозуміти себе', 'Натальна карта, доми й планети', 'natal']],
      ak: 'Особистий помічник', at: 'Запитай Мін Сінь', ap: 'Розкажи, що в тебе на серці. Мін Сінь погляне в карти, зорі та сни й підкаже наступний крок.', ab: 'Почати розмову',
      shop: 'Магазин Koi Oracle', priv: 'Конфіденційність', terms: 'Умови', imp: 'Імпресум' },
    de: { k: 'Koi Oracle · Astrologie · Tarot · Ritual', dragon: 'Wie der Koi, der zum Drachen wird', flow: 'Gegen den Strom', draw: 'Karte ziehen', all: 'Alle Bereiche',
      full: 'Vollmond in', nw: 'Neumond in', d: 'Tg.', h: 'Std', m: 'Min', tk: 'Heute', tt: 'Dein Tag auf einen Blick',
      ck: 'Die Kollektion · Serie 01', ct: 'Zwölf Wege zu dir', cp: 'Jeder Bereich ist eine Marke unserer Serie: Beginne mit einer oder sammle sie alle.',
      wk: 'Nach Wunsch statt nach Bereich', wt: 'Was brauchst du gerade?',
      w: [['静心', 'Ruhe', 'Meditationen, Atem, Klänge zum Einschlafen', 'med'], ['明心', 'Klarheit', 'Tarot und die Frage, die dich nicht loslässt', 'tarot'], ['初心', 'Neuanfang', 'Affirmationen und Worte der Absicht', 'aff'], ['知己', 'Dich selbst verstehen', 'Geburtshoroskop, Häuser und Planeten', 'natal']],
      ak: 'Deine Begleiterin', at: 'Frag Ming Xin', ap: 'Erzähl, was dir auf dem Herzen liegt. Ming Xin schaut in Karten, Sterne und Träume und zeigt dir den nächsten Schritt.', ab: 'Gespräch beginnen',
      shop: 'Koi Oracle Shop', priv: 'Datenschutz', terms: 'Nutzungsbedingungen', imp: 'Impressum' },
    en: { k: 'Koi Oracle · Astrology · Tarot · Ritual', dragon: 'Like the koi that becomes a dragon', flow: 'Against the stream', draw: 'Draw a card', all: 'All sections',
      full: 'Full moon in', nw: 'New moon in', d: 'd', h: 'h', m: 'min', tk: 'Today', tt: 'Your day at a glance',
      ck: 'The collection · Series 01', ct: 'Twelve ways to yourself', cp: 'Each section is a stamp in our series: start with one or collect them all.',
      wk: 'By wish, not by section', wt: 'What do you need right now?',
      w: [['静心', 'Calm', 'Meditations, breathing, sounds for sleep', 'med'], ['明心', 'Clarity', 'Tarot and the question that won’t let go', 'tarot'], ['初心', 'A new beginning', 'Affirmations and words of intention', 'aff'], ['知己', 'Knowing yourself', 'Natal chart, houses and planets', 'natal']],
      ak: 'Your personal guide', at: 'Ask Ming Xin', ap: 'Tell her what is on your heart. Ming Xin looks into cards, stars and dreams and shows you the next step.', ab: 'Start talking',
      shop: 'Koi Oracle shop', priv: 'Privacy', terms: 'Terms', imp: 'Imprint' },
    es: { k: 'Koi Oracle · Astrología · Tarot · Ritual', dragon: 'Como el koi que se convierte en dragón', flow: 'Contra la corriente', draw: 'Sacar una carta', all: 'Todas las secciones',
      full: 'Luna llena en', nw: 'Luna nueva en', d: 'd', h: 'h', m: 'min', tk: 'Hoy', tt: 'Tu día de un vistazo',
      ck: 'La colección · Serie 01', ct: 'Doce caminos hacia ti', cp: 'Cada sección es un sello de nuestra serie: empieza por uno o colecciónalos todos.',
      wk: 'Por deseo, no por sección', wt: '¿Qué necesitas ahora?',
      w: [['静心', 'Calma', 'Meditaciones, respiración, sonidos para dormir', 'med'], ['明心', 'Claridad', 'El tarot y esa pregunta que no te suelta', 'tarot'], ['初心', 'Un nuevo comienzo', 'Afirmaciones y palabras de intención', 'aff'], ['知己', 'Conocerte', 'Carta natal, casas y planetas', 'natal']],
      ak: 'Tu guía personal', at: 'Pregunta a Ming Xin', ap: 'Cuéntale lo que llevas en el corazón. Ming Xin mira en las cartas, las estrellas y los sueños y te muestra el siguiente paso.', ab: 'Empezar a hablar',
      shop: 'Tienda Koi Oracle', priv: 'Privacidad', terms: 'Condiciones', imp: 'Aviso legal' },
    it: { k: 'Koi Oracle · Astrologia · Tarocchi · Rituale', dragon: 'Come il koi che diventa drago', flow: 'Contro corrente', draw: 'Pesca una carta', all: 'Tutte le sezioni',
      full: 'Luna piena tra', nw: 'Luna nuova tra', d: 'g', h: 'h', m: 'min', tk: 'Oggi', tt: 'La tua giornata in uno sguardo',
      ck: 'La collezione · Serie 01', ct: 'Dodici vie verso di te', cp: 'Ogni sezione è un francobollo della nostra serie: inizia da uno o collezionali tutti.',
      wk: 'Per desiderio, non per sezione', wt: 'Di cosa hai bisogno adesso?',
      w: [['静心', 'Calma', 'Meditazioni, respiro, suoni per dormire', 'med'], ['明心', 'Chiarezza', 'I tarocchi e la domanda che non ti lascia', 'tarot'], ['初心', 'Un nuovo inizio', 'Affermazioni e parole d’intenzione', 'aff'], ['知己', 'Capire te stesso', 'Tema natale, case e pianeti', 'natal']],
      ak: 'La tua guida personale', at: 'Chiedi a Ming Xin', ap: 'Racconta cosa hai nel cuore. Ming Xin guarda nelle carte, nelle stelle e nei sogni e ti mostra il prossimo passo.', ab: 'Inizia a parlare',
      shop: 'Negozio Koi Oracle', priv: 'Privacy', terms: 'Condizioni', imp: 'Note legali' }
  };
  const T = l => S[l] || S.en;

  /* ---- posters inside the stamps: black or rice paper, double red frame, red sun, one object ---- */
  const R = '#b0281f', P = '#f1e9db', K = '#0e0d0c';
  const pol = (n, r, a0 = -90) => Array.from({ length: n }, (_, i) => { const a = (a0 + i * 360 / n) * Math.PI / 180; return [100 + r * Math.cos(a), 104 + r * Math.sin(a)]; });
  const pts = a => a.map(p => p.map(x => x.toFixed(1)).join(',')).join(' ');
  const ART = {
    chinese: (a, b) => `<g fill="${a}">${pol(12, 40).map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i ? 3.4 : 6}"/>`).join('')}</g><image href="img/kohaku.webp" x="-30" y="-11" width="60" height="23" transform="translate(100,104) rotate(-38)"/>`,
    natal: (a, b) => `<g fill="none" stroke="${a}" stroke-width="1.3"><circle cx="100" cy="104" r="42"/><circle cx="100" cy="104" r="31"/><circle cx="100" cy="104" r="11"/>${pol(12, 42).map(([x, y]) => `<path d="M${x.toFixed(1)},${y.toFixed(1)} L${(100 + (x - 100) * .738).toFixed(1)},${(104 + (y - 104) * .738).toFixed(1)}"/>`).join('')}<path d="M${pts([pol(12, 31)[1], pol(12, 31)[5], pol(12, 31)[8]]).replace(/ /g, ' L')}Z M${pts([pol(12, 31)[3], pol(12, 31)[10]]).replace(/ /g, ' L')}"/></g><g fill="${a}"><circle cx="122" cy="70" r="3.4"/><circle cx="66" cy="112" r="3"/><circle cx="128" cy="126" r="2.6"/></g>`,
    matrix: (a, b) => `<g fill="none" stroke="${a}" stroke-width="1.4"><polygon points="${pts(pol(4, 44))}"/><polygon points="${pts(pol(4, 44, -45))}"/><circle cx="100" cy="104" r="13"/></g><g fill="${b}" stroke="${a}" stroke-width="1.4">${pol(8, 44).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6"/>`).join('')}</g><text x="100" y="110" text-anchor="middle" font-size="17" fill="${a}" font-family="'Cormorant Garamond',serif" font-weight="500">22</text>`,
    tarot: (a, b) => [[-14, -20], [12, 16], [0, -2]].map(([r, x], i) => `<g transform="translate(${100 + x},106) rotate(${r})"><rect x="-23" y="-38" width="46" height="76" fill="${i === 2 ? P : K}" stroke="${R}" stroke-width="1.4"/><rect x="-19" y="-34" width="38" height="68" fill="none" stroke="${R}" stroke-width=".7"/>${i === 2 ? `<circle r="11" cy="-6" fill="${R}"/><path d="M-13,16 h26 M-9,21 h18" stroke="${K}" stroke-width="1"/>` : ''}</g>`).join(''),
    runes: (a, b) => [['ᚠ', 68, 116, -8], ['ᛟ', 100, 92, 4], ['ᚱ', 133, 118, 9]].map(([g, x, y, r]) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-15" y="-21" width="30" height="42" rx="9" fill="${P}" stroke="${K}" stroke-width="1"/><path d="${{ 'ᚠ': 'M-5,12 V-12 M-5,-3 L6,-12 M-5,4 L6,-5', 'ᛟ': 'M-8,12 L6,-3 L0,-12 L-6,-3 L8,12', 'ᚱ': 'M-5,12 V-12 L6,-6 L-5,0 L6,12' }[g]}" fill="none" stroke="${R}" stroke-width="2.4"/></g>`).join(''),
    oracle: (a, b) => `<g fill="${a}">${[1, 0, 1, 1, 0, 0].map((l, i) => { const y = 72 + i * 12; return l ? `<rect x="66" y="${y}" width="68" height="6"/>` : `<rect x="66" y="${y}" width="29" height="6"/><rect x="105" y="${y}" width="29" height="6"/>`; }).join('')}</g>`,
    dreams: (a, b) => `<path d="M118,68 a40,40 0 1 0 14,58 a32,32 0 1 1 -14,-58Z" fill="${a}"/><g fill="none" stroke="${a}" stroke-width="1.3"><path d="M108,132 h42 M116,139 h40 M112,146 h26"/></g><g fill="${a}"><circle cx="132" cy="84" r="2.2"/><circle cx="144" cy="102" r="1.6"/><circle cx="122" cy="100" r="1.4"/></g>`,
    ts: (a, b) => `<g fill="none" stroke="${a}" stroke-width="1.4"><path d="M100,146 V104 M100,104 C100,84 70,88 66,62 M100,104 C100,82 90,80 90,58 M100,104 C100,82 112,80 114,58 M100,104 C100,84 132,88 138,64"/></g><g fill="${a}"><circle cx="66" cy="60" r="4"/><circle cx="90" cy="56" r="4"/><circle cx="114" cy="56" r="4"/><circle cx="138" cy="62" r="4"/><circle cx="100" cy="148" r="5"/></g>`,
    med: (a, b) => `<g fill="none" stroke="${a}" stroke-width="1.5"><path d="M100,132 C84,116 84,92 100,74 C116,92 116,116 100,132Z"/><path d="M100,132 C76,130 66,112 68,92 C84,96 96,112 100,132 C104,112 116,96 132,92 C134,112 124,130 100,132Z"/><path d="M100,132 C74,140 58,128 54,114 M100,132 C126,140 142,128 146,114"/><ellipse cx="100" cy="142" rx="46" ry="6"/></g>`,
    aff: (a, b) => `<rect x="80" y="58" width="40" height="88" fill="${P}" stroke="${K}" stroke-width="1"/><text x="100" y="96" text-anchor="middle" font-size="28" font-weight="700" fill="${R}" font-family="'Noto Serif SC',serif">願</text><path d="M92,108 v26 M100,108 v30 M108,108 v22" stroke="${K}" stroke-width="1.2"/><circle cx="100" cy="56" r="4" fill="${K}"/>`,
    witch: (a, b) => `<g fill="${P}"><rect x="90" y="84" width="20" height="56"/></g><path d="M100,84 v-8" stroke="${a}" stroke-width="1.6"/><path d="M100,52 C110,64 108,76 100,77 C92,76 90,64 100,52Z" fill="#e9a33a"/><ellipse cx="100" cy="142" rx="30" ry="6" fill="${K}" stroke="${a}" stroke-width="1.2"/><g fill="none" stroke="${a}" stroke-width="1.3"><path d="M64,96 a14,14 0 1 0 0,20 a11,11 0 1 1 0,-20Z M136,96 a14,14 0 1 1 0,20 a11,11 0 1 0 0,-20Z"/></g>`,
    minerals: (a, b) => `<g stroke="${K}" stroke-width="1" stroke-linejoin="round"><path d="M100,56 L118,78 L114,140 L86,140 L82,78Z" fill="${P}"/><path d="M100,56 L104,82 L102,140 M82,78 L104,82 L118,78" fill="none"/><path d="M76,96 L88,108 L86,140 L64,140 L62,108Z" fill="#d9cdb8"/><path d="M128,90 L140,104 L136,140 L114,140 L116,102Z" fill="#c9bba4"/></g>`
  };
  /* a stamp picture: coloured field, sun, one object, hairline frame, character and number */
  const FIELD = { red: ['#b0281f', '#8c1b14', P], rice: ['#f4eddf', R, R], gold: ['#dba63f', R, '#5d120d'] };
  const INK = ['tarot', 'runes', 'aff', 'minerals'];
  function poster(id, ch, no, tone) {
    const [bg, sun, tx] = FIELD[tone] || FIELD.red;
    return `<svg viewBox="0 0 200 224" aria-hidden="true"><rect width="200" height="224" fill="${bg}"/><g fill="none" stroke="${tx}" stroke-width=".6" opacity=".28">${[66, 74, 82, 90, 98, 106].map(r => `<circle cx="100" cy="122" r="${r}"/>`).join('')}</g>
      <g transform="translate(-6,8.6) scale(1.06)"><circle cx="100" cy="104" r="56" fill="${sun}"/>${(ART[id] || (() => ''))(INK.includes(id) ? K : P, sun)}</g>
      <rect x="7" y="7" width="186" height="210" fill="none" stroke="${tx}" stroke-width="1.1"/>
      <text x="29" y="41" text-anchor="middle" font-size="25" font-weight="700" fill="${tx}" font-family="'Noto Serif SC','Songti SC',serif">${ch}</text>
      <text x="183" y="36" text-anchor="end" font-size="21" font-weight="500" fill="${tx}" font-family="Oswald,sans-serif">${no}</text>
      <text x="100" y="208" text-anchor="middle" font-size="9.5" letter-spacing="3" fill="${tx}" font-family="Oswald,sans-serif">KOI ORACLE</text></svg>`;
  }
  /* the picture on top of a section, which is itself one big stamp */
  const ORDER = Object.keys(ART);
  function mark() {
    const d = new Date(), t = [d.getDate(), d.getMonth() + 1].map(x => String(x).padStart(2, '0')).join('.');
    return `<svg class="xmark" viewBox="0 0 190 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="29" stroke-width="1.2"/>${[26, 38, 50, 62, 74].map(y => `<path d="M${y === 50 ? 95 : y === 38 || y === 62 ? 93 : 88},${y} q12,-8 24,0 t24,0 t24,0 t24,0"/>`).join('')}</g><path id="xmk" d="M50,50 m-33.5,0 a33.5,33.5 0 1 1 67,0 a33.5,33.5 0 1 1 -67,0" fill="none"/><text font-size="9.6" letter-spacing="1.9" fill="currentColor" font-family="Oswald,sans-serif"><textPath href="#xmk">KOI ORACLE · 锦鲤神谕 · KOI ORACLE ·</textPath></text><text x="50" y="49" text-anchor="middle" font-size="15" font-weight="500" fill="currentColor" font-family="Oswald,sans-serif">${t}</text><text x="50" y="63" text-anchor="middle" font-size="11" fill="currentColor" font-family="Oswald,sans-serif">${d.getFullYear()}</text></svg>`;
  }
  function banner(id, ch) {
    const i = ORDER.indexOf(id), has = !!ART[id];
    return `<div class="xart" aria-hidden="true"><span class="xch">${ch}</span>${has ? `<svg class="xpic" viewBox="40 44 120 120"><circle cx="100" cy="104" r="58" fill="#8c1b14"/>${ART[id](INK.includes(id) ? K : P, '#8c1b14')}</svg>` : ''}${has ? `<span class="xno">${String(i + 1).padStart(2, '0')}</span>` : ''}<span class="xnm">Koi Oracle</span></div>${mark()}`;
  }

  /* ---- moon ---- */
  function elong(t) { const d = new Date(t), c = Astro.chart({ y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), h: d.getUTCHours(), mi: d.getUTCMinutes(), lat: null, lon: 0 }); return Astro.norm(c.pos.moon.lon - c.pos.sun.lon); }
  let next = null;
  function nextMoon() {
    const now = Date.now(); if (next && next.t > now) return next;
    const e0 = elong(now), full = e0 < 180, H = 36e5, f = t => full ? elong(t) >= 180 : elong(t) < 180;
    let a = now, b = now; do { a = b; b += 12 * H; } while (!f(b) && b - now < 32 * 24 * H);
    for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (f(m)) b = m; else a = m; }
    return next = { t: b, full };
  }
  function left(s, ms) { const m = Math.max(1, Math.round(ms / 6e4)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return d ? `${d} ${s.d} ${h} ${s.h}` : h ? `${h} ${s.h} ${m % 60} ${s.m}` : `${m} ${s.m}`; }
  let A = null, bar = null;
  function strip() {
    if (!A || !window.Astro) return;
    try {
      const top = $('header.top'); if (!bar) { bar = document.createElement('button'); bar.className = 'moonbar'; bar.type = 'button'; bar.onclick = () => A.go('witch'); top.before(bar); }
      const s = T(A.lang), m = A.moonNow(), n = nextMoon();
      bar.innerHTML = `${A.moonSVG(m.elong, 15)}<span>${esc(A.C.moonPhases[m.phase === 4 && n.full ? 3 : m.phase === 0 && !n.full ? 7 : m.phase])} <u> · ${m.illum} %</u></span><i></i><b>${esc(n.full ? s.full : s.nw)} ${esc(left(s, n.t - Date.now()))}</b>`;
    } catch (e) { }
  }
  setInterval(strip, 6e4);

  /* ---- home ---- */
  const TONE = ['red', 'rice', 'gold', 'rice', 'gold', 'red', 'rice', 'red', 'gold', 'red', 'rice', 'gold'];
  function home(o) {
    const s = T(o.lang), secs = o.sections;
    return `<div class="hero shhero"><div class="shfr"><p class="shk">${esc(s.k)}</p><p class="shv l">${esc(s.dragon)}</p>
        <div class="shhan" aria-hidden="true"><b>锦鲤神谕</b><span>${esc(s.flow)}</span></div>
        <div class="shtx">${o.hello ? `<p class="hello">${esc(o.hello)}</p>` : ''}<h1>${esc(o.title)}</h1><p>${o.lead}</p>
        <div class="shbt"><button class="btn" data-go2="tarot">${esc(s.draw)}</button><button class="btn ghost" data-jump>${esc(s.all)}</button></div></div></div></div>
      <section class="shs pnd"><div class="shw"><p class="lab">${esc(s.tk)}</p><h2>${esc(s.tt)}</h2><div class="today">${o.today}</div></div></section>
      <section class="shs pnd" id="shStamps"><div class="shw"><div class="shh"><div><p class="lab">${esc(s.ck)}</p><h2>${esc(s.ct)}</h2></div><p>${esc(s.cp)}</p></div>
        <div class="stamps">${secs.map(([id, ch, nm, sub], i) => `<button class="stamp ${TONE[i % 12]}" data-go2="${id}"><span class="pf">${poster(id, ch, String(i + 1).padStart(2, '0'), TONE[i % 12])}<span class="cap"><b>${esc(nm)}</b><small>${esc(sub)}</small></span></span></button>`).join('')}</div></div></section>
      <section class="shs rice"><div class="shw"><p class="lab">${esc(s.wk)}</p><h2>${esc(s.wt)}</h2><div class="wish">${s.w.map(([h, t, d, v]) => `<button data-go2="${v}"><em>${h}</em><b>${esc(t)}</b><span>${esc(d)}</span></button>`).join('')}</div></div></section>
      <section class="shs pnd ask"><div class="shw"><span class="ghost" aria-hidden="true">明</span><p class="lab">${esc(s.ak)}</p><h2>${esc(s.at)}</h2><p>${esc(s.ap)}</p><button class="btn blkb" data-go2="chat">${esc(s.ab)}</button></div></section>
      <footer class="shs blk shft"><div class="shw"><div><b>Koi Oracle</b><p>${o.tagline}<br>${o.made}</p></div><nav><a href="https://www.koioracle.com/" target="_blank" rel="noopener">${esc(s.shop)}</a><a href="https://www.instagram.com/koioracle.shop/" target="_blank" rel="noopener">Instagram</a><a href="legal/privacy.html#${o.lang}" target="_blank" rel="noopener">${esc(s.priv)}</a><a href="legal/terms.html#${o.lang}" target="_blank" rel="noopener">${esc(s.terms)}</a><a href="legal/imprint.html#${o.lang}" target="_blank" rel="noopener">${esc(s.imp)}</a></nav></div></footer>`;
  }
  function bind(host) { const j = $('[data-jump]', host); if (j) j.onclick = () => { const e = $('#shStamps', host); if (e) e.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }; }
  window.KoiShop = { home, bind, banner };
  (window.KOI_EXT = window.KOI_EXT || []).push({ init(api) { A = api; strip(); } });
})();
