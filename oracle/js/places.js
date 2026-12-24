/* Koi Oracle: search for the birth place. All cities (48 000), their spellings in other languages and 187 000 small places.
   Understands "Киев", "Kyiv", "Kiew", "Киев, Украина", "Kiew Ukraine", a country alone, "Muenchen" and one wrong letter. Data: GeoNames (CC BY 4.0). */
(function () {
  const norm = x => String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/ё/g, 'е').replace(/[’'`ʼ‘]/g, '').replace(/[-‐–.]/g, ' ').replace(/\s+/g, ' ').trim();
  const LANGS = ['ru', 'uk', 'de', 'en', 'es', 'it'];
  let main = null, small = null, pMain = null, pSmall = null, countries = null, CC = null;
  const get = u => fetch(u).then(r => { if (!r.ok) throw 0; return r.json(); });
  const load = () => pMain || (pMain = Promise.all([get('data/cities.json'), get('data/alt.json').catch(() => [])]).then(([d, a]) => {
    const n = d.c.map(c => c[0].split('|').map(norm)), m = d.c.map((c, i) => a[i] ? a[i].split('|') : null);
    main = { d, n, m, k: m.map(x => x && x.map(norm)) };
  }).catch(() => { pMain = null; }));
  const loadSmall = () => pSmall || (pSmall = get('data/small.json').then(d => { small = { d, n: d.c.map(c => c[0].split('|').map(norm)) }; }).catch(() => { pSmall = null; }));
  /* names of the countries in all six languages */
  const MORE = { US: ['usa', 'сша', 'america', 'америка', 'штаты', 'eeuu', 'ee uu', 'stati uniti'], GB: ['uk', 'england', 'англия', 'англія', 'inglaterra', 'inghilterra', 'grossbritannien', 'scotland', 'шотландия', 'wales', 'уэльс', 'великобритания', 'great britain'], NL: ['holland', 'голландия', 'голландія', 'holanda', 'olanda'], CZ: ['czech republic', 'чехия', 'чехія', 'tschechien', 'chequia', 'republica checa', 'repubblica ceca'], RU: ['россия', 'росія', 'рф'], BY: ['белоруссия', 'білорусь', 'weissrussland', 'bielorrusia', 'bielorussia'], MD: ['молдавия', 'moldavien', 'moldavia', 'молдова'], KG: ['киргизия', 'кыргызстан'], TR: ['турция', 'turkey', 'turkei'], AE: ['оаэ', 'uae', 'вае', 'emirates'], KR: ['корея', 'korea', 'южная корея'], CN: ['китай'], AT: ['oesterreich'], CH: ['schweiz', 'suisse'], GE: ['грузия', 'грузія'], MK: ['македония'], XK: ['косово', 'kosovo'] };
  const country = (cc, lang) => { try { return (CC = CC && CC.lang === lang ? CC : { lang, f: new Intl.DisplayNames([lang], { type: 'region' }) }).f.of(cc) || cc; } catch (e) { return cc; } };
  const table = () => {
    if (countries) return countries; countries = new Map();
    const all = new Set(); main.d.c.forEach(c => all.add(c[1])); if (small) small.d.c.forEach(c => all.add(c[1]));
    for (const l of LANGS) { let f; try { f = new Intl.DisplayNames([l], { type: 'region' }); } catch (e) { continue; } for (const cc of all) { try { const v = f.of(cc); if (v) countries.set(norm(v), cc); } catch (e) { } } }
    for (const cc in MORE) MORE[cc].forEach(n => countries.set(norm(n), cc));
    for (const cc of all) countries.set(cc.toLowerCase() + ',', cc);
    return countries;
  };
  const byName = (s, part) => { const t = table(); if (!s) return null; if (t.has(s)) return new Set([t.get(s)]); if (t.has(s + ',')) return new Set([t.get(s + ',')]); if (!part || s.length < 3) return null; const o = new Set(); for (const [k, cc] of t) if (k.startsWith(s) && !k.endsWith(',')) o.add(cc); return o.size ? o : null; };
  /* "kiew, ukraine" and "kiew ukraine" -> the city and the country (or the region) */
  function split(raw) {
    const t = String(raw).split(/[,;()]/).map(norm).filter(Boolean);
    if (!t.length) return { q: '' };
    if (t.length > 1) return { q: t[0], cc: byName(t[t.length - 1], true), rest: t.slice(1) };
    const w = t[0].split(' '); for (let k = 1; k < w.length; k++) { const cc = byName(w.slice(k).join(' '), false); if (cc) return { q: w.slice(0, k).join(' '), cc, whole: t[0] }; }
    return { q: t[0], only: byName(t[0], false) };
  }
  const CYR = /[а-яіїєґ]/i;
  function shown(names, lang, hit) {
    if (lang === 'uk' && names[2] && CYR.test(names[2])) return names[2];
    if (lang === 'ru' || lang === 'uk') return names.find(n => CYR.test(n)) || names[0];
    return hit && !CYR.test(hit) ? hit : names[0];
  }
  const near = (a, b) => { /* one wrong, missing or swapped letter */
    if (Math.abs(a.length - b.length) > 1 || a === b) return a === b; let i = 0; while (i < a.length && a[i] === b[i]) i++;
    let x = a.length - 1, y = b.length - 1; while (x >= i && y >= i && a[x] === b[y]) { x--; y--; }
    return (x - i + 1 <= 1 && y - i + 1 <= 1) || (x - i === 1 && y - i === 1 && a[i] === b[x] && a[x] === b[i]);
  };
  const score = (n, q) => n === q ? 0 : n.startsWith(q) ? (n[q.length] === ' ' ? 1 : 2) : n.includes(' ' + q) ? 3 : 9;
  function scan(q, cc, lang, fuzzy) {
    const res = [], take = (set, isSmall) => {
      const { d, n } = set;
      for (let i = 0; i < d.c.length; i++) {
        const c = d.c[i]; if (cc && !cc.has(c[1])) continue;
        let s = 9, hit = null; const names = n[i];
        if (!q) s = 2; else {
          for (const a of names) { const z = fuzzy ? (near(a, q) ? 4 : 9) : score(a, q); if (z < s) { s = z; } }
          if (s < 9) { const j = names.findIndex(a => (fuzzy ? near(a, q) : score(a, q) === s)); hit = c[0].split('|')[j]; }
          if (s > .5 && set.k && set.k[i]) for (let j = 0; j < set.k[i].length; j++) { const z = fuzzy ? (near(set.k[i][j], q) ? 5 : 9) : score(set.k[i][j], q); if (z < 3 && z + .5 < s) { s = z + .5; hit = set.m[i][j]; } }
        }
        if (s < 9) res.push([s + (isSmall ? 1.2 : 0), isSmall ? 1e6 + i : i, c, hit, isSmall]);
      }
    };
    take(main, false); if (small && q) take(small, true);
    /* well-known cities first: a full match wins only over smaller towns */
    const w = r => (r[0] < 1 ? 0 : r[0] < 2 ? 1 : r[0]) * 3 + Math.log10(r[1] + 10) * 2;
    return res.sort((a, b) => w(a) - w(b));
  }
  function search(raw, lang) {
    if (!main) return [];
    const p = split(raw); if (p.q.length < 2) return [];
    let r = scan(p.q, p.cc || null, lang);
    if (p.whole) { const full = scan(p.whole, null, lang); if (full.length) r = full.concat(r); }
    if (p.only) r = scan('', p.only, lang).slice(0, 9).concat(r.filter(x => x[0] < 1));
    /* a typing mistake in a big city: Кеив, Kjiw */
    else if (p.q.length >= 4 && !r.some(x => x[0] < 1) && r.length < 12) { const big = scan(p.q, p.cc || null, lang, true).filter(x => x[1] < 2500).slice(0, 3); r = r.length > 3 ? r.slice(0, 3).concat(big, r.slice(3)) : big.concat(r); }
    if (!r.length && /[aou]e/.test(p.q)) r = scan(p.q.replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u'), p.cc || null, lang);
    if (!r.length && p.q.length > 4) r = scan(p.q, p.cc || null, lang, true);
    if (!r.length && p.cc === null && p.rest) r = scan(p.q, null, lang);
    const out = [], seen = new Set();
    for (const [s, , c, hit, sm] of r) {
      const label = shown(c[0].split('|'), lang, s < 9 ? hit : null), key = label + c[1] + Math.round(c[2] * 4) + Math.round(c[3] * 4); if (seen.has(key)) continue; seen.add(key);
      const set = sm ? small.d : main.d, reg = sm ? '' : (set.r[c[6]] || '').split('|'), rg = reg ? (lang === 'ru' || lang === 'uk') && reg[1] ? reg[1] : reg[0] : '', land = country(c[1], lang);
      out.push({ label, cc: c[1], country: land, sub: [rg && !c[0].split('|').some(n => norm(n) === norm(rg)) && !reg.some(n => norm(n) === norm(c[0].split('|')[0])) ? rg : '', land].filter(Boolean).join(', '), lat: c[2], lon: c[3], tz: set.tz[c[4]], exact: s < 1.3 && s !== 1 });
      if (out.length >= 12) break;
    }
    return out;
  }
  /* what the person typed without tapping the list: take it when the name matches fully */
  const exact = (raw, lang) => { const r = search(raw, lang)[0]; return r && r.exact ? r : null; };
  const place = c => ({ name: c.label + ', ' + c.country, lat: c.lat, lon: c.lon, tz: c.tz });
  window.KoiPlaces = { load, loadSmall, search, exact, place, norm, get ready() { return !!main; }, get full() { return !!small; } };
})();
