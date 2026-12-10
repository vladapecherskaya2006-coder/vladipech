/* Koi Oracle — Chinese Four Pillars (BaZi) from solar terms. Needs Astro. */
(function (root) {
  const A = typeof module !== 'undefined' ? require('./astro.js') : root.Astro;
  const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  const PINYIN_S = ['Jiǎ', 'Yǐ', 'Bǐng', 'Dīng', 'Wù', 'Jǐ', 'Gēng', 'Xīn', 'Rén', 'Guǐ'];
  const PINYIN_B = ['Zǐ', 'Chǒu', 'Yín', 'Mǎo', 'Chén', 'Sì', 'Wǔ', 'Wèi', 'Shēn', 'Yǒu', 'Xū', 'Hài'];
  const ANIMALS = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];
  const ELEMENTS = ['wood', 'fire', 'earth', 'metal', 'water'];
  const stemEl = s => ELEMENTS[Math.floor(s / 2)];
  const BR_EL = ['water', 'earth', 'wood', 'wood', 'earth', 'fire', 'fire', 'earth', 'metal', 'metal', 'earth', 'water'];

  /* input: local civil date/time + utc instant {y,m,d,h,mi} */
  function bazi(local, utc) {
    const jdUT = A.julianDay(utc.y, utc.m, utc.d, utc.h + utc.mi / 60);
    const T = (jdUT + A.deltaT(utc.y) / 86400 - 2451545) / 36525;
    const sun = A.sunLon(T);
    // year: changes at Li Chun (sun 315°). Between Jan 1 and Li Chun -> previous year
    let y = local.y;
    const beforeLichun = (local.m <= 2) && (sun < 315 && sun >= 270);
    if (beforeLichun) y -= 1;
    const yS = ((y - 4) % 10 + 10) % 10, yB = ((y - 4) % 12 + 12) % 12;
    // month from solar term
    const mOff = Math.floor(A.norm(sun - 315) / 30);            // 0 = Yin month
    const mB = (mOff + 2) % 12;
    const mS = ((yS % 5) * 2 + 2 + mOff) % 10;
    // day: JDN of local civil date (day index 0 = 甲子)
    const jdn = Math.floor(A.julianDay(local.y, local.m, local.d, 12) + 0.5);
    let dIdx = ((jdn + 49) % 60 + 60) % 60;
    const lateZi = local.h >= 23; if (lateZi) dIdx = (dIdx + 1) % 60; // day begins at 23:00 (Zi hour)
    const dS = dIdx % 10, dB = dIdx % 12;
    // hour
    let hB = null, hS = null;
    if (local.h != null && !local.noTime) {
      hB = Math.floor((local.h + 1) / 2) % 12;
      hS = ((dS % 5) * 2 + hB) % 10;
    }
    const pillars = [
      { key: 'year', s: yS, b: yB }, { key: 'month', s: mS, b: mB }, { key: 'day', s: dS, b: dB }
    ];
    if (hB !== null) pillars.push({ key: 'hour', s: hS, b: hB });
    const count = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
    for (const p of pillars) {
      p.stem = STEMS[p.s]; p.branch = BRANCHES[p.b]; p.stemPy = PINYIN_S[p.s]; p.branchPy = PINYIN_B[p.b];
      p.stemEl = stemEl(p.s); p.branchEl = BR_EL[p.b]; p.yang = p.s % 2 === 0; p.animal = ANIMALS[p.b];
      count[p.stemEl]++; count[p.branchEl]++;
    }
    return {
      animal: ANIMALS[yB], yearElement: stemEl(yS), yearYang: yS % 2 === 0,
      dayMaster: dS, dayMasterEl: stemEl(dS), dayMasterYang: dS % 2 === 0,
      pillars, count, chineseYear: y
    };
  }
  const api = { bazi, STEMS, BRANCHES, ANIMALS, ELEMENTS };
  if (typeof module !== 'undefined') module.exports = api; else root.BaZi = api;
})(typeof window !== 'undefined' ? window : globalThis);
