/* Koi Oracle — procedural tarot card art (SVG) */
(function () {
  const MAJ_CH = ['愚', '术', '秘', '母', '帝', '师', '爱', '车', '力', '隐', '轮', '义', '倒', '变', '和', '魔', '塔', '星', '月', '日', '醒', '世'];
  const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
  const COURT_CH = ['童', '骑', '后', '王'];
  const SUIT_CH = { wands: '竹', cups: '杯', swords: '剑', coins: '钱' };
  const RED = '#b3111b', GOLD = '#c8922e', INK = '#2a0c0c', CREAM = '#f7eddf';

  function suitIcon(s, x, y, k) {
    const g = (inner) => `<g transform="translate(${x},${y}) scale(${k})">${inner}</g>`;
    if (s === 'coins') return g(`<circle r="9" fill="${GOLD}" stroke="${INK}" stroke-width="1.2"/><rect x="-3" y="-3" width="6" height="6" fill="${CREAM}" stroke="${INK}" stroke-width="1"/>`);
    if (s === 'cups') return g(`<path d="M-10,-5 H10 Q9,8 0,8 Q-9,8 -10,-5Z" fill="${RED}" stroke="${INK}" stroke-width="1.1"/><rect x="-4" y="8" width="8" height="2.5" fill="${INK}"/>`);
    if (s === 'swords') return g(`<path d="M0,-12 L2.2,-8 L2.2,6 L-2.2,6 L-2.2,-8Z" fill="#d9d4cc" stroke="${INK}" stroke-width="1"/><rect x="-6" y="6" width="12" height="2.2" fill="${GOLD}" stroke="${INK}" stroke-width=".7"/><rect x="-1.3" y="8.2" width="2.6" height="5" fill="${RED}"/>`);
    return g(`<rect x="-2.4" y="-12" width="4.8" height="24" rx="2" fill="#5d7f3a" stroke="${INK}" stroke-width="1"/><path d="M-2.4,-4 H2.4 M-2.4,4 H2.4" stroke="${INK}" stroke-width="1"/><path d="M2.4,-8 Q9,-12 11,-6 Q6,-6 2.4,-6Z" fill="#7da34f"/>`);
  }
  function koi(x, y, s, rot, col) {
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" opacity=".9"><path d="M0,-16 C7,-12 8,0 4,10 L7,18 L0,14 L-7,18 L-4,10 C-8,0 -7,-12 0,-16Z" fill="${col}"/><circle cx="-2.5" cy="-10" r="1.1" fill="${INK}"/><circle cx="2.5" cy="-10" r="1.1" fill="${INK}"/></g>`;
  }
  /* card: {major:true,i} or {suit,rank} ; name: localized */
  function cardSVG(card, name) {
    const W = 140, H = 230;
    let center = '', top = '';
    if (card.major) {
      top = ROMAN[card.i];
      center = `<circle cx="70" cy="104" r="40" fill="${RED}"/><circle cx="70" cy="104" r="34" fill="none" stroke="${GOLD}" stroke-width="1.2"/>
        <text x="70" y="119" text-anchor="middle" font-size="42" fill="${CREAM}" font-family="'Noto Serif SC','Songti SC','SimSun',serif">${MAJ_CH[card.i]}</text>
        ${koi(36, 160, .8, 210, RED)}${koi(104, 160, .8, 150, GOLD)}`;
    } else if (card.rank >= 10) {
      top = SUIT_CH[card.suit];
      center = `<rect x="34" y="66" width="72" height="76" rx="6" fill="${RED}"/><text x="70" y="121" text-anchor="middle" font-size="44" fill="${CREAM}" font-family="'Noto Serif SC','Songti SC','SimSun',serif">${COURT_CH[card.rank - 10]}</text>
        ${suitIcon(card.suit, 70, 166, 1.3)}`;
    } else {
      top = SUIT_CH[card.suit];
      const n = card.rank + 1, pts = [];
      const cols = n <= 3 ? 1 : 2, rows = Math.ceil(n / cols);
      for (let k = 0; k < n; k++) {
        const c = cols === 1 ? 0 : (k % 2), r = cols === 1 ? k : Math.floor(k / 2);
        const odd = cols === 2 && n % 2 === 1 && k === n - 1;
        pts.push([cols === 1 || odd ? 70 : (c ? 92 : 48), 104 + (r - (rows - 1) / 2) * Math.min(26, 120 / rows)]);
      }
      center = pts.map(([x, y]) => suitIcon(card.suit, x, y, n === 1 ? 2.4 : 1.15)).join('');
    }
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="tcard">
      <rect width="${W}" height="${H}" rx="10" fill="${CREAM}"/>
      <rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="7" fill="none" stroke="${RED}" stroke-width="2"/>
      <rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="5" fill="none" stroke="${GOLD}" stroke-width=".8"/>
      <text x="70" y="34" text-anchor="middle" font-size="14" fill="${RED}" font-family="Cormorant Garamond,serif" letter-spacing="1">${top}</text>
      ${center}
      <text x="70" y="208" text-anchor="middle" font-size="${name.length > 18 ? 9.5 : 11}" fill="${INK}" font-family="Cormorant Garamond,serif">${name}</text>
    </svg>`;
  }
  /* ---- card backs: the user picks one (stored in koi:cardBack) ---- */
  const BACKS = ['name', 'pond', 'night', 'classic'];
  function curBack() { try { const v = JSON.parse(localStorage.getItem('koi:cardBack')); return BACKS.includes(v) ? v : 'name'; } catch (e) { return 'name'; } }
  const FRAME = (c, c2) => `<rect x="7" y="7" width="126" height="216" rx="7" fill="none" stroke="${c}" stroke-width="1.3"/><rect x="11" y="11" width="118" height="208" rx="5" fill="none" stroke="${c2 || c}" stroke-width=".5" opacity=".7"/>` +
    [[11, 11, 1, 1], [129, 11, -1, 1], [11, 219, 1, -1], [129, 219, -1, -1]].map(([x, y, a, b]) => `<path d="M${x},${y + 14 * b} Q${x},${y} ${x + 14 * a},${y} M${x + 4 * a},${y + 4 * b} l${5 * a},0 M${x + 4 * a},${y + 4 * b} l0,${5 * b}" fill="none" stroke="${c}" stroke-width="1"/>`).join('');
  const WAVES = (y0, col, op) => { let o = ''; for (let r = 0; r < 3; r++) for (let x = -10; x < 160; x += 20) { const cx = x + (r % 2) * 10, cy = y0 + r * 9; o += `<path d="M${cx - 10},${cy} a10,10 0 0 1 20,0" /><path d="M${cx - 6.5},${cy} a6.5,6.5 0 0 1 13,0" /><path d="M${cx - 3},${cy} a3,3 0 0 1 6,0" />`; } return `<g fill="none" stroke="${col}" stroke-width=".6" opacity="${op}" clip-path="url(#kbClip)">${o}</g>`; };
  const CLIP = `<clipPath id="kbClip"><rect x="11" y="11" width="118" height="208" rx="5"/></clipPath>`;
  const TXT = (y, size, col, txt, sp, w) => `<text x="70" y="${y}" text-anchor="middle" font-size="${size}" fill="${col}" letter-spacing="${sp || 0}" font-weight="${w || 700}" font-family="'Cormorant Garamond',Georgia,serif">${txt}</text>`;
  function yinKoi(cx, cy, r, c1, c2, eye) {
    // two koi chasing each other in a circle (yin-yang of fish)
    const f = (rot, col) => `<g transform="translate(${cx},${cy}) rotate(${rot})"><path d="M0,${-r} C${r * .62},${-r * .92} ${r * .95},${-r * .3} ${r * .55},${r * .18} C${r * .35},${r * .4} ${r * .1},${r * .32} ${-r * .05},${r * .05} C${r * .25},${-r * .2} ${r * .22},${-r * .62} 0,${-r}Z" fill="${col}"/><path d="M${-r * .05},${r * .05} L${-r * .32},${r * .02} L${-r * .12},${-r * .18}Z" fill="${col}"/><circle cx="${r * .28}" cy="${-r * .58}" r="${r * .06}" fill="${eye}"/></g>`;
    return f(0, c1) + f(180, c2);
  }
  function backSVG(style) {
    const st = BACKS.includes(style) ? style : curBack();
    const open = `<svg viewBox="0 0 140 230" xmlns="http://www.w3.org/2000/svg" class="tcard kb-${st}"><defs>${CLIP}`;
    if (st === 'classic') return `<svg viewBox="0 0 140 230" xmlns="http://www.w3.org/2000/svg" class="tcard kb-classic"><rect width="140" height="230" rx="10" fill="${RED}"/>
      <rect x="8" y="8" width="124" height="214" rx="7" fill="none" stroke="${GOLD}" stroke-width="1.4"/>
      <g opacity=".22" stroke="${CREAM}" fill="none" stroke-width=".8">${Array.from({ length: 9 }, (_, i) => `<circle cx="70" cy="115" r="${10 + i * 11}"/>`).join('')}</g>
      ${koi(56, 100, 1.4, 200, CREAM)}${koi(86, 132, 1.4, 20, GOLD)}
      <rect x="46" y="178" width="48" height="28" rx="3" fill="${CREAM}"/><text x="70" y="198" text-anchor="middle" font-size="17" fill="${RED}" font-family="'Noto Serif SC','Songti SC',serif">锦鲤</text></svg>`;
    if (st === 'name') return open + `<linearGradient id="kbN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8121c"/><stop offset="1" stop-color="#5c0a10"/></linearGradient>
      <linearGradient id="kbG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e1b3"/><stop offset=".5" stop-color="#d9a441"/><stop offset="1" stop-color="#a8741e"/></linearGradient></defs>
      <rect width="140" height="230" rx="10" fill="url(#kbN)"/>${WAVES(176, '#e9c47a', .35)}${WAVES(-2, '#e9c47a', .18)}${FRAME('url(#kbG)', '#e9c47a')}
      <circle cx="70" cy="92" r="38" fill="none" stroke="url(#kbG)" stroke-width="1.4"/><circle cx="70" cy="92" r="35" fill="#b3111b"/>
      <circle cx="70" cy="92" r="30" fill="none" stroke="#f7eddf" stroke-width="1.1"/>
      <clipPath id="kbLogo"><circle cx="70" cy="92" r="34"/></clipPath><g clip-path="url(#kbLogo)"><image href="img/kohaku.webp" x="-38" y="-14" width="76" height="28" transform="translate(71,84) rotate(-40) scale(.92)"/></g>
      <text x="70" y="116" text-anchor="middle" font-size="9" fill="#f7eddf" font-weight="700" font-family="'Noto Serif SC','Songti SC','PingFang SC',serif">锦鲤</text>
      ${TXT(150, 22, 'url(#kbG)', 'KOI', 3)}${TXT(165, 9.5, '#f3dcae', 'ORACLE', 4.2, 600)}
      <path d="M48,178 H64 M76,178 H92" stroke="#e9c47a" stroke-width=".6" opacity=".8"/><path d="M70,174 l4,4 -4,4 -4,-4z" fill="url(#kbG)"/></svg>`;
    if (st === 'pond') {
      const topo = Array.from({ length: 7 }, (_, i) => { const r = 14 + i * 15, w = 1 + (i % 3) * .08; return `<path d="M${70 - r * w},${118} C${70 - r * w},${118 - r * .9} ${70 + r * .7},${118 - r * 1.05} ${70 + r},${115 - r * .2} C${70 + r * 1.1},${118 + r * .6} ${70 + r * .2},${118 + r * 1.02} ${70 - r * .5},${118 + r * .9} C${70 - r * .95},${118 + r * .6} ${70 - r * w},${126} ${70 - r * w},${118}Z"/>`; }).join('');
      return open + `<radialGradient id="kbP" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#d3202b"/><stop offset=".6" stop-color="#a5111b"/><stop offset="1" stop-color="#6a0a11"/></radialGradient></defs>
      <rect width="140" height="230" rx="10" fill="url(#kbP)"/>
      <g fill="none" stroke="#ffd9c4" stroke-width=".55" opacity=".28" clip-path="url(#kbClip)">${topo}</g>
      <g fill="none" stroke="#fff3e6" opacity=".35"><circle cx="70" cy="118" r="20" stroke-width=".8"/><circle cx="70" cy="118" r="31" stroke-width=".5"/></g>
      <g clip-path="url(#kbClip)"><image href="img/kohaku_sh.webp" x="-46" y="-17" width="92" height="35" opacity=".35" transform="translate(76,74) rotate(206)"/><image href="img/kohaku.webp" x="-46" y="-17" width="92" height="35" transform="translate(72,70) rotate(200)"/>
      <image href="img/ogon_sh.webp" x="-42" y="-16" width="84" height="32" opacity=".35" transform="translate(70,168) rotate(26)"/><image href="img/ogon.webp" x="-42" y="-16" width="84" height="32" transform="translate(66,164) rotate(20)"/>
      <image href="img/sanke.webp" x="-30" y="-11" width="60" height="23" transform="translate(110,122) rotate(-78)"/></g>
      ${FRAME('#f3d7a6')}<rect x="38" y="205" width="64" height="12" rx="6" fill="rgba(40,4,8,.45)"/>${TXT(213.6, 7, '#f7eddf', 'KOI ORACLE', 2, 600)}</svg>`;
    }
    // night: black lacquer, gold moon, golden koi
    return open + `<linearGradient id="kbK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0f10"/><stop offset="1" stop-color="#0e0506"/></linearGradient>
      <radialGradient id="kbM" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff3d6"/><stop offset=".7" stop-color="#f0c766"/><stop offset="1" stop-color="#c8922e"/></radialGradient>
      <linearGradient id="kbG2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e1b3"/><stop offset="1" stop-color="#b7821f"/></linearGradient></defs>
      <rect width="140" height="230" rx="10" fill="url(#kbK)"/>${WAVES(170, '#c8922e', .4)}
      <g fill="#f3d7a6">${[[24, 30, .8], [112, 24, 1], [100, 58, .6], [30, 70, .7], [118, 96, .5], [20, 128, .6], [44, 46, .4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <circle cx="70" cy="74" r="30" fill="url(#kbM)"/><circle cx="70" cy="74" r="36" fill="none" stroke="#e9c47a" stroke-width=".5" opacity=".5"/>
      <g clip-path="url(#kbClip)"><image href="img/ogon.webp" x="-48" y="-18" width="96" height="36" transform="translate(70,128) rotate(-152)"/></g>
      <g fill="none" stroke="#e9c47a" stroke-width=".6" opacity=".55"><ellipse cx="70" cy="156" rx="36" ry="5"/><ellipse cx="70" cy="156" rx="22" ry="3"/></g>
      ${FRAME('url(#kbG2)', '#c8922e')}${TXT(195, 15, 'url(#kbG2)', 'Koi Oracle', .5)}${TXT(207, 6.5, '#c8922e', '锦 鲤 · 月', 3, 600)}</svg>`;
  }
  window.Cards = { cardSVG, backSVG, BACKS, curBack };
})();
