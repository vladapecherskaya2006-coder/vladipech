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
  function backSVG() {
    return `<svg viewBox="0 0 140 230" xmlns="http://www.w3.org/2000/svg" class="tcard"><rect width="140" height="230" rx="10" fill="${RED}"/>
      <rect x="8" y="8" width="124" height="214" rx="7" fill="none" stroke="${GOLD}" stroke-width="1.4"/>
      <g opacity=".22" stroke="${CREAM}" fill="none" stroke-width=".8">${Array.from({ length: 9 }, (_, i) => `<circle cx="70" cy="115" r="${10 + i * 11}"/>`).join('')}</g>
      ${koi(56, 100, 1.4, 200, CREAM)}${koi(86, 132, 1.4, 20, GOLD)}
      <rect x="46" y="178" width="48" height="28" rx="3" fill="${CREAM}"/><text x="70" y="198" text-anchor="middle" font-size="17" fill="${RED}" font-family="'Noto Serif SC','Songti SC',serif">锦鲤</text></svg>`;
  }
  window.Cards = { cardSVG, backSVG };
})();
