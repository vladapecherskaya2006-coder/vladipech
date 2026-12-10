/* Koi Oracle — astronomy engine (tropical, geocentric).
   Planets: JPL Keplerian elements (Standish, valid 1800–2050), precessed to date.
   Moon: Meeus ch.47 main terms. Houses: Placidus (Equal above 66° latitude). */
(function (root) {
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const norm = a => ((a % 360) + 360) % 360;
  const sin = d => Math.sin(d * D2R), cos = d => Math.cos(d * D2R), tan = d => Math.tan(d * D2R);
  const asin = x => Math.asin(Math.max(-1, Math.min(1, x))) * R2D;
  const atan2 = (y, x) => Math.atan2(y, x) * R2D;

  // Julian Day from UTC components
  function julianDay(y, m, d, hUT) {
    if (m <= 2) { y -= 1; m += 12; }
    const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + hUT / 24 + B - 1524.5;
  }
  // ΔT (TT-UT) seconds, Espenak–Meeus polynomial approximations
  function deltaT(year) {
    const y = year;
    if (y < 1900) { const t = y - 1860; return 7.62 + 0.5737 * t - 0.251754 * t * t + 0.01680668 * t ** 3 - 0.0004473624 * t ** 4 + t ** 5 / 233174; }
    if (y < 1920) { const t = y - 1900; return -2.79 + 1.494119 * t - 0.0598939 * t * t + 0.0061966 * t ** 3 - 0.000197 * t ** 4; }
    if (y < 1941) { const t = y - 1920; return 21.20 + 0.84493 * t - 0.076100 * t * t + 0.0020936 * t ** 3; }
    if (y < 1961) { const t = y - 1950; return 29.07 + 0.407 * t - t * t / 233 + t ** 3 / 2547; }
    if (y < 1986) { const t = y - 1975; return 45.45 + 1.067 * t - t * t / 260 - t ** 3 / 718; }
    if (y < 2005) { const t = y - 2000; return 63.86 + 0.3345 * t - 0.060374 * t * t + 0.0017275 * t ** 3 + 0.000651814 * t ** 4 + 0.00002373599 * t ** 5; }
    if (y < 2050) { const t = y - 2000; return 62.92 + 0.32217 * t + 0.005589 * t * t; }
    const u = (y - 1820) / 100; return -20 + 32 * u * u - 0.5628 * (2150 - y);
  }

  // [a, e, I, L, varpi, Omega] and rates per Julian century (J2000 ecliptic)
  const EL = {
    mercury: [[0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593], [0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081]],
    venus:   [[0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255], [0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418]],
    earth:   [[1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0.0], [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0.0]],
    mars:    [[1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891], [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343]],
    jupiter: [[5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909], [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106]],
    saturn:  [[9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448], [-0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794]],
    uranus:  [[19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503], [-0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589]],
    neptune: [[30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574], [0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664]],
    pluto:   [[39.48211675, 0.24882730, 17.14001206, 238.92903833, 224.06891629, 110.30393684], [-0.00031596, 0.00005170, 0.00004818, 145.20780515, -0.04062942, -0.01183482]]
  };
  function helio(name, T) {
    const [b, r] = EL[name];
    const a = b[0] + r[0] * T, e = b[1] + r[1] * T, I = b[2] + r[2] * T, L = b[3] + r[3] * T, vp = b[4] + r[4] * T, Om = b[5] + r[5] * T;
    const w = vp - Om; let M = norm(L - vp); if (M > 180) M -= 360;
    let E = M + R2D * e * sin(M);
    for (let i = 0; i < 12; i++) { const dE = (M - (E - R2D * e * sin(E))) / (1 - e * cos(E)); E += dE; if (Math.abs(dE) < 1e-9) break; }
    const xp = a * (cos(E) - e), yp = a * Math.sqrt(1 - e * e) * sin(E);
    const cw = cos(w), sw = sin(w), cO = cos(Om), sO = sin(Om), cI = cos(I), sI = sin(I);
    return [
      (cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp,
      (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp,
      (sw * sI) * xp + (cw * sI) * yp
    ];
  }
  // geocentric ecliptic longitude (J2000 frame) of a planet, with light-time
  function geoLon(name, T) {
    const E = helio('earth', T);
    let P = helio(name, T), dist = 0;
    for (let k = 0; k < 2; k++) {
      dist = Math.hypot(P[0] - E[0], P[1] - E[1], P[2] - E[2]);
      P = helio(name, T - dist * 0.0057755183 / 36525);
    }
    return { lon: norm(atan2(P[1] - E[1], P[0] - E[0])), lat: asin((P[2] - E[2]) / Math.hypot(P[0] - E[0], P[1] - E[1], P[2] - E[2])) };
  }
  const precess = T => 1.396971 * T + 0.0003086 * T * T; // general precession in longitude since J2000 (deg)
  function nutationLon(T) {
    const Om = 125.04452 - 1934.136261 * T, L = 280.4665 + 36000.7698 * T, Lp = 218.3165 + 481267.8813 * T;
    return (-17.20 * sin(Om) - 1.32 * sin(2 * L) - 0.23 * sin(2 * Lp) + 0.21 * sin(2 * Om)) / 3600;
  }
  function sunLon(T) {
    const E = helio('earth', T);
    return norm(atan2(-E[1], -E[0]) + precess(T) + nutationLon(T) - 20.4898 / 3600 / Math.hypot(E[0], E[1]));
  }
  const MOON_TERMS = [
    [0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],
    [2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],
    [0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],
    [4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],
    [2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],
    [1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],
    [2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],
    [0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520]
  ];
  function moonLon(T) {
    const Lp = norm(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
    const D = norm(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
    const M = norm(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
    const Mp = norm(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
    const F = norm(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T);
    const Ecc = 1 - 0.002516 * T - 0.0000074 * T * T;
    const A1 = 119.75 + 131.849 * T;
    let s = 0;
    for (const [d, m, mp, f, c] of MOON_TERMS) {
      let v = c * sin(d * D + m * M + mp * Mp + f * F);
      if (Math.abs(m) === 1) v *= Ecc; else if (Math.abs(m) === 2) v *= Ecc * Ecc;
      s += v;
    }
    s += 3958 * sin(A1) + 1962 * sin(Lp - F);
    return norm(Lp + s / 1e6 + nutationLon(T));
  }
  const meanNode = T => norm(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T);
  const obliquity = T => 23.4392911 - 0.0130042 * T;
  function gmst(jdUT) { const d = jdUT - 2451545.0, T = d / 36525; return norm(280.46061837 + 360.98564736629 * d + 0.000387933 * T * T); }

  function houses(jdUT, T, lat, lon) {
    const eps = obliquity(T), ramc = norm(gmst(jdUT) + lon + nutationLon(T) * cos(eps));
    const mc = norm(atan2(sin(ramc), cos(ramc) * cos(eps)));
    let asc = norm(atan2(cos(ramc), -(sin(ramc) * cos(eps) + tan(lat) * sin(eps))));
    const cusps = new Array(12);
    cusps[0] = asc; cusps[9] = mc;
    let system = 'placidus';
    const lonFromRA = ra => norm(atan2(sin(ra), cos(ra) * cos(eps)));
    function plac(f, above) {
      let ra = above ? ramc + f * 90 : ramc + 180 - f * 90, l = lonFromRA(ra);
      for (let i = 0; i < 30; i++) {
        const dec = asin(sin(eps) * sin(l)), x = tan(lat) * tan(dec);
        if (Math.abs(x) >= 1) return null;
        const ad = asin(x);
        ra = above ? ramc + f * (90 + ad) : ramc + 180 - f * (90 - ad);
        const nl = lonFromRA(ra); if (Math.abs(((nl - l + 540) % 360) - 180) < 1e-7) { l = nl; break; } l = nl;
      }
      return l;
    }
    if (Math.abs(lat) < 66) {
      const c11 = plac(1 / 3, true), c12 = plac(2 / 3, true), c2 = plac(2 / 3, false), c3 = plac(1 / 3, false);
      if ([c11, c12, c2, c3].some(v => v === null)) system = 'equal';
      else { cusps[10] = c11; cusps[11] = c12; cusps[1] = c2; cusps[2] = c3; }
    } else system = 'equal';
    if (system === 'equal') for (let i = 0; i < 12; i++) cusps[i] = norm(asc + 30 * i);
    else for (const [a, b] of [[3, 9], [4, 10], [5, 11], [6, 0], [7, 1], [8, 2]]) cusps[a] = norm(cusps[b] + 180);
    cusps[3] = norm(mc + 180);
    return { asc, mc, cusps, system, ramc };
  }
  function houseOf(lon, cusps) {
    for (let i = 0; i < 12; i++) {
      const a = cusps[i], b = cusps[(i + 1) % 12], span = norm(b - a), off = norm(lon - a);
      if (off < span) return i + 1;
    }
    return 1;
  }
  const PLANETS = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'node'];
  const ASPECTS = [['conjunction', 0, 8], ['sextile', 60, 4], ['square', 90, 6], ['trine', 120, 6], ['opposition', 180, 8]];

  /* chart({utc: Date-like {y,m,d,h,mi}, lat, lon}) */
  function chart(o) {
    const hUT = o.h + o.mi / 60;
    const jdUT = julianDay(o.y, o.m, o.d, hUT);
    const jdTT = jdUT + deltaT(o.y + (o.m - 0.5) / 12) / 86400;
    const T = (jdTT - 2451545.0) / 36525;
    const pos = {};
    const dT = 1 / 36525; // one day, for retrograde check
    const lonOf = (p, t) => {
      if (p === 'sun') return sunLon(t);
      if (p === 'moon') return moonLon(t);
      if (p === 'node') return norm(meanNode(t) + nutationLon(t));
      return norm(geoLon(p, t).lon + precess(t) + nutationLon(t));
    };
    for (const p of PLANETS) {
      const l = lonOf(p, T), l2 = lonOf(p, T + dT);
      const speed = ((l2 - l + 540) % 360) - 180;
      pos[p] = { lon: l, sign: Math.floor(l / 30), deg: l % 30, retro: p !== 'node' && speed < 0, speed };
    }
    const h = o.lat != null ? houses(jdUT, T, o.lat, o.lon) : null;
    if (h) for (const p of PLANETS) pos[p].house = houseOf(pos[p].lon, h.cusps);
    const aspects = [];
    const pts = PLANETS.filter(p => p !== 'node');
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const d = Math.abs(((pos[pts[i]].lon - pos[pts[j]].lon + 540) % 360) - 180);
      for (const [name, ang, orb] of ASPECTS) {
        const o2 = Math.abs(d - ang);
        if (o2 <= orb) { aspects.push({ a: pts[i], b: pts[j], type: name, orb: o2 }); break; }
      }
    }
    aspects.sort((x, y) => x.orb - y.orb);
    return { jdUT, T, pos, houses: h, aspects };
  }

  const api = { julianDay, deltaT, sunLon, moonLon, geoLon, precess, nutationLon, houses, chart, norm, PLANETS, obliquity, gmst };
  if (typeof module !== 'undefined') module.exports = api; else root.Astro = api;
})(typeof window !== 'undefined' ? window : globalThis);
