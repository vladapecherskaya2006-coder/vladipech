/* Koi Oracle — extended sections: chat, matrix, runes, dreams, transurfing, meditation, affirmations, witch, minerals */
(function () {
  const EXT = window.KOI_EXT = window.KOI_EXT || [];
  let A; // app API
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const host = id => document.querySelector(`.view[data-v="${id}"]`);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const SPEECH = { ru: 'ru-RU', es: 'es-ES', it: 'it-IT', en: 'en-US', de: 'de-DE', uk: 'uk-UA' };
  const sheet = (id, ch, inner) => `<div class="sheet"><h2>${esc(A.U.sec[id][0])} · ${ch}</h2><p class="lead">${esc(A.U.sec[id][1])}</p>${A.U.contentNote && id !== 'chat' ? `<p class="cnote">${esc(A.U.contentNote)}</p>` : ''}${inner}</div>`;
  const srcBlock = idxs => `<details class="src"><summary>${esc(A.U.sourcesTitle)}</summary><ul>${idxs.map(i => `<li>${esc(A.C.srcList[i])}</li>`).join('')}</ul></details>`;
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const red = n => { while (n > 22) n = String(n).split('').reduce((a, b) => a + +b, 0); return n; };
  const dsum = n => String(n).split('').reduce((a, b) => a + +b, 0);
  // Destiny Matrix follows the Marseille order: 8 = Justice, 11 = Strength (RWS swaps them)
  const MARS = n => n === 8 ? 11 : n === 11 ? 8 : n % 22;
  const arcName = n => A.L.tarot.major[MARS(n)][0];
  function speak(text) {
    /* Celine's recorded voice only: no synthetic/device voice anywhere in the app */
    return;
  }


  /* ================= MATRIX ================= */
  function matrixCalc(y, m, d) {
    const a = red(d), b = m, c = red(dsum(y)), dd = red(a + b + c), e = red(a + b + c + dd);
    const f = red(a + b), g = red(b + c), h = red(c + dd), i = red(dd + a);
    const sky = red(b + dd), earth = red(a + c), personal = red(sky + earth);
    const male = red(f + h), female = red(g + i), social = red(male + female), spirit = red(personal + social);
    return { A: a, B: b, C: c, D: dd, E: e, F: f, G: g, H: h, I: i, sky, earth, personal, male, female, social, spirit };
  }
  function matrixSVG(M) {
    const S = 320, c = S / 2, R = 120, r2 = 85;
    const pts = { A: [c - R, c], B: [c, c - R], C: [c + R, c], D: [c, c + R], F: [c - r2, c - r2], G: [c + r2, c - r2], H: [c + r2, c + r2], I: [c - r2, c + r2], E: [c, c] };
    let s = `<svg class="mx" viewBox="0 0 ${S} ${S}" xmlns="http://www.w3.org/2000/svg">`;
    s += `<polygon points="${['A', 'B', 'C', 'D'].map(k => pts[k].join(',')).join(' ')}" fill="none" stroke="#8e2a20" stroke-width="1.5"/>`;
    s += `<polygon points="${['F', 'G', 'H', 'I'].map(k => pts[k].join(',')).join(' ')}" fill="none" stroke="#a9783a" stroke-width="1.2"/>`;
    s += `<line x1="${pts.A[0]}" y1="${c}" x2="${pts.C[0]}" y2="${c}" stroke="rgba(34,16,16,.15)"/><line x1="${c}" y1="${pts.B[1]}" x2="${c}" y2="${pts.D[1]}" stroke="rgba(34,16,16,.15)"/>`;
    for (const k of Object.keys(pts)) {
      const [x, y] = pts[k], big = k === 'E', main = 'ABCD'.includes(k);
      s += `<circle cx="${x}" cy="${y}" r="${big ? 26 : main ? 21 : 17}" fill="${big ? '#8e2a20' : main ? '#ead9b8' : '#ead9b8'}" stroke="${main || big ? '#8e2a20' : '#a9783a'}" stroke-width="2"/>`;
      s += `<text x="${x}" y="${y + (big ? 8 : 6)}" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="${big ? 22 : main ? 18 : 15}" font-weight="600" fill="${big ? '#f7eddf' : '#2a1c17'}">${M[k]}</text>`;
    }
    const lab = { A: [c - R, c + 38], B: [c, c - R - 28], C: [c + R, c + 38], D: [c, c + R + 38] };
    for (const k in lab) s += `<text x="${lab[k][0]}" y="${lab[k][1]}" text-anchor="middle" font-family="Jost,sans-serif" font-size="10" fill="#7a5a52">${k}</text>`;
    return s + '</svg>';
  }
  function renderMatrix() {
    const h = host('matrix'), C = A.C, U = A.U;
    h.innerHTML = sheet('matrix', '数', `<p class="note">${esc(C.matrixIntro)}</p><div id="mxBody"></div>${srcBlock([2])}`);
    const body = $('#mxBody', h);
    if (!A.birth) { const w = document.createElement('div'); body.appendChild(w); A.birthForm(w, A.renderAll); return; }
    const [y, m, d] = A.birth.date.split('-').map(Number);
    const M = matrixCalc(y, m, d);
    const kw = n => C.arcanaKw ? C.arcanaKw[n] : '';
    const work = n => C.arcanaWork ? C.arcanaWork[n] : '';
    const head = (n, title) => `<div class="mxn">${n}</div><div class="mxb"><h5>${esc(title)}</h5><p class="arc">${esc(arcName(n))}${kw(n) ? ' · ' + esc(kw(n)) : ''}</p>`;
    const row = k => { const n = M[k], ar = C.arcana[n], p = C.matrixPos[k];
      return `<details class="card mxrow prac" ${k === 'E' ? 'open' : ''}><summary>${head(n, p[0])}</div></summary><p class="note">${esc(p[1])}</p>
        <p><b>${esc(U.plus)}:</b> ${esc(ar[0])}</p><p><b>${esc(U.minus)}:</b> ${esc(ar[1])}</p><p class="ask"><b>${esc(C.whatToDo || '')}:</b> ${esc(work(n))}</p></details>`; };
    const chan = (k, label, field) => { const n = M[k], ar = C.arcana[n];
      return `<div class="card mxrow">${head(n, label)}<p>${esc(ar[field])}</p><p class="ask"><b>${esc(C.fromArcana || '')}:</b> ${esc(work(n))}</p></div></div>`; };
    const prow = k => { const n = M[k], p = C.matrixPos[k];
      return `<details class="card mxrow prac"><summary>${head(n, p[0])}</div></summary><p class="note">${esc(p[1])}</p><p>${esc(C.arcana[n][0])}</p><p class="ask"><b>${esc(C.whatToDo || '')}:</b> ${esc(work(n))}</p></details>`; };
    body.innerHTML = A.birthSummary() + matrixSVG(M) + matrixPersonal(M, y, m, d) + matrixReport(M, y, m, d) +
      (C.matrixHow ? `<details class="card howto" open><summary><h5>${esc(C.mxHowTitle)}</h5></summary><div class="how4">${C.matrixHow.map(h => `<div><b>${esc(h[0])}</b><span>${esc(h[1])}</span></div>`).join('')}</div></details>` : '') +
      A.askBoxHTML('mxAsk', C.mxAskTitle || '', C.mxAskPh || '', C.mxHint);
    A.bindAsk(body, 'mxAsk', q => matrixAnswer(q, M), () => `Section: Destiny Matrix (Ladini). Points: ${Object.entries(M).map(([k, v]) => k + '=' + v + ' (' + I18N.en.tarot.major[MARS(v)][0] + ')').join(', ')}. A=personality(day), B=gifts(month), C=material/money(year), D=karmic tail, E=comfort zone, sky/earth lines, personal/social/spiritual purpose, H=corner of the finance zone.`);
    A.bindEdit(body);
  }


  function matrixPersonal(M, y, mo, d) {
    const T = (window.MXT && (MXT[A.lang] || MXT.en)), C = A.C; if (!T) return '';
    const L = T.L, md2 = t2 => esc(t2).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
    const fill = (tpl, o) => tpl.replace(/\{(\w+)\}/g, (m, k) => o[k] != null ? o[k] : m);
    const KEYS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'sky', 'earth', 'personal', 'social', 'spirit', 'male', 'female'];
    const facet = k => { const n = M[k], a = T.arc[n]; return a[T.pos[k][1]] || a.p; };
    const kw = n => C.arcanaKw ? C.arcanaKw[n] : '';
    const hard = k => { const n = M[k]; return k === 'C' || k === 'earth' ? T.arc[n].mb : C.arcana[n][1]; };
    let out = `<div class="report"><h3>${esc(L.title)}</h3><p class="note">${esc(L.lead)}</p>`;
    // repeated arcana
    const cnt = {}; KEYS.forEach(k => { (cnt[M[k]] = cnt[M[k]] || []).push(k); });
    const reps = Object.entries(cnt).filter(([n, ks]) => ks.length > 1).sort((a, b) => b[1].length - a[1].length);
    let rt = '';
    if (!reps.length) rt = L.noRep;
    reps.forEach(([n, ks]) => {
      n = +n;
      const xx = T.arc[n].x.replace(/^(Двойн\S*|A double|Double)\s[^—:]*[—:]\s*/, '').replace(/^./, c => c.toUpperCase());
      rt += fill(L.repLine, { n, nm: arcName(n), cnt: L.times ? L.times(ks.length) : ks.length, list: ks.map(k => T.pos[k][0]).join(', ') }) + '\n' + xx + '\n\n' + L.repEnd + '\n' +
        ks.map(k => '• **' + T.pos[k][0] + '** — ' + facet(k)).join('\n') + '\n\n';
    });
    out += `<details class="card prac repch" open><summary><h5>${esc(L.rep)}</h5></summary><div class="reptext"><p class="note">${esc(L.repLead)}</p>${md2(rt.trim())}</div></details>`;
    // every position
    out += KEYS.map(k => { const n = M[k];
      return `<details class="card prac repch mxpos"><summary><h5><span class="mxn sm">${n}</span> ${esc(T.pos[k][0])} — ${esc(arcName(n))}</h5></summary><div class="reptext">
        <p class="note">${esc(T.posLead[k])}${kw(n) ? ' · <i>' + esc(kw(n)) + '</i>' : ''}</p><p>${esc(facet(k))}</p>
        <p><b>${esc(L.minus)}:</b> ${esc(hard(k))}</p><p class="ask"><b>${esc(L.todo)}:</b> ${esc(C.arcanaWork[n])}</p></div></details>`; }).join('');
    // life periods in years
    const AGES = [['A', 0], ['F', 10], ['B', 20], ['G', 30], ['C', 40], ['H', 50], ['D', 60], ['I', 70]];
    const now = new Date(); let age = now.getFullYear() - y; if (now.getMonth() + 1 < mo || (now.getMonth() + 1 === mo && now.getDate() < d)) age--;
    const lt = AGES.map(([k, a]) => { const n = M[k];
      return fill(L.lifeLine, { y0: y + a, y1: y + a + 10, a0: a, a1: a + 10, n, nm: arcName(n), kw: kw(n), txt: T.arc[n].g }) + (age >= a && age < a + 10 ? '  **' + L.lifeNow + '**' : ''); }).join('\n\n');
    out += `<details class="card prac repch"><summary><h5>${esc(L.life)}</h5></summary><div class="reptext"><p class="note">${esc(L.lifeLead)}</p>${md2(lt)}</div></details>`;
    return out + '</div>';
  }
  function matrixReport(M, y, mo, d) {
    const C = A.C, R = C.mrep, U = A.U; if (!R) return '';
    const fill = (tpl, o) => tpl.replace(/\{(\w+)\}/g, (m, k) => o[k] != null ? o[k] : m);
    const o = {}; for (const k in M) { o[k] = M[k]; o[k + '_n'] = arcName(M[k]); const ar = C.arcana[M[k]], lc = t2 => t2 && A.lang !== 'de' ? t2.charAt(0).toLowerCase() + t2.slice(1) : t2, strip = t2 => t2.replace(/^[^:]{2,30}:\s*/, ''); o[k + '_plus'] = lc(strip(ar[0])).replace(/\.$/, ''); o[k + '_Plus'] = strip(ar[0]).replace(/^./, c => c.toUpperCase()).replace(/\.$/, ''); o[k + '_minus'] = lc(ar[1]); o[k + '_money'] = lc(ar[2]); o[k + '_love'] = ar[3]; o[k + '_work'] = C.arcanaWork[M[k]]; }
    const md2 = t2 => esc(t2).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
    const para = (title, body, open) => `<details class="card prac repch" ${open ? 'open' : ''}><summary><h5>${esc(title)}</h5></summary><div class="reptext">${md2(body)}</div></details>`;
    let out = `<div class="report"><h3>${esc(R.title)}</h3><p class="note">${esc(R.lead)}</p>`;
    out += para(R.ch.core, fill(R.core, o), true);
    out += para(R.ch.money, fill(R.money, o) + '\n\n**' + R.moneySteps + '**\n' + [C.arcanaWork[M.C], C.arcanaWork[M.H], C.arcanaWork[M.E]].map(x => '• ' + x).join('\n'));
    out += para(R.ch.love, fill(R.love, o));
    out += para(R.ch.purpose, fill(R.purpose, o));
    out += para(R.ch.karma, fill(R.karma, o));
    // age map (Ladini): A 0, F 10, B 20, G 30, C 40, H 50, D 60, I 70
    const AGES = [['A', 0], ['F', 10], ['B', 20], ['G', 30], ['C', 40], ['H', 50], ['D', 60], ['I', 70]];
    const now = new Date(); let age = now.getFullYear() - y; if (now.getMonth() + 1 < mo || (now.getMonth() + 1 === mo && now.getDate() < d)) age--;
    let idx = Math.min(7, Math.max(0, Math.floor(age / 10)));
    const [ck, cf] = AGES[idx], nx = AGES[idx + 1], stripA = t2 => t2.replace(/^[^:]{2,30}:\s*/, '').replace(/^./, c => A.lang === 'de' ? c : c.toLowerCase()).replace(/\.$/, '');
    let nowTxt = fill(R.nowLead, { age: C.yearsWord ? C.yearsWord(Math.max(0, age)) : age }) + '\n\n' + fill(R.nowCur, { n: M[ck], nm: arcName(M[ck]), from: cf, to: cf + 10, plus: stripA(C.arcana[M[ck]][0]), work: C.arcanaWork[M[ck]] });
    if (nx) nowTxt += '\n\n' + fill(R.nowNext, { from: nx[1], n: M[nx[0]], nm: arcName(M[nx[0]]), plus: stripA(C.arcana[M[nx[0]]][0]) });
    nowTxt += '\n\n' + fill(R.ages, { list: AGES.map(([k, a]) => a + ' — ' + M[k] + ' (' + arcName(M[k]) + ')').join('; ') }) + '\n\n' + R.close;
    out += para(R.ch.now, nowTxt);
    return out + '</div>';
  }
  function matrixAnswer(q, M) {
    const C = A.C, U = A.U, tp = A.detectTopic(q); if (!tp) return C.qGeneric;
    const pts = C.mxQMap[tp], title = C.qMap[tp].title;
    let s2 = C.mxQIntro.replace('{t}', title) + '\n\n';
    pts.forEach(k => {
      const n = M[k], ar = C.arcana[n], pos = C.matrixPos[k] || [k === 'H' ? 'H' : k, ''];
      const field = tp === 'money' || tp === 'career' ? ar[2] : tp === 'love' ? ar[3] : ar[0];
      s2 += `**${pos[0]} — ${n} · ${arcName(n)}** (${C.arcanaKw[n]})\n${pos[1] ? pos[1] + '\n' : ''}${field}\n${U.minus}: ${ar[1]}\n${C.whatToDo}: ${C.arcanaWork[n]}\n\n`;
    });
    return s2 + C.qClose;
  }

  /* ================= RUNES ================= */
  /* the agate stones of the Koi Oracle set, one picture per rune */
  const STONE = 'fehu uruz thurisaz ansuz raidho kenaz gebo wunjo hagalaz nauthiz isa jera eihwaz perthro algiz sowilo tiwaz berkano ehwaz mannaz laguz ingwaz dagaz othala'.split(' ');
  const stonePic = i => `<img src="img/r/${i < 0 ? 'back' : STONE[i]}.webp" alt="" width="115" height="115">`;
  const NOREV = new Set([6, 8, 9, 10, 11, 12, 15, 21, 22]);
  let runeDraw = null, runeMode = 'three';
  function castRunes(n) {
    const pool = [...Array(24).keys()], out = [];
    for (let k = 0; k < n; k++) { const i = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]; out.push({ i, rev: !NOREV.has(i) && Math.random() < 0.35 }); }
    return out;
  }
  function runeText(r, posLabel) {
    const R = A.C.runes[r.i];
    return { glyph: A.RUNE_GLYPHS[r.i], name: R[0], key: R[1], text: r.rev && R[3] ? R[3] : R[2], rev: r.rev, advice: R[4], pos: posLabel };
  }
  function renderRunes() {
    const h = host('runes'), C = A.C, U = A.U;
    const spreads = C.runeSpreads;
    const labels = { one: [spreads.one], three: spreads.three.split(': ')[1].split(' · '), five: spreads.five.split(': ')[1].split(' · ') };
    const n = { one: 1, three: 3, five: 5 }[runeMode];
    const tiles = runeDraw ? runeDraw.map((r, k) => { const x = runeText(r, labels[runeMode][k]); return `<div class="rtile ${r.rev ? 'rev' : ''}" style="animation-delay:${k * 0.18}s"><span>${stonePic(r.i)}</span><small>${esc(x.name)}</small></div>`; }).join('') :
      Array.from({ length: n }, () => `<div class="rtile back"><span>${stonePic(-1)}</span></div>`).join('');
    const reading = runeDraw ? runeDraw.map((r, k) => { const x = runeText(r, labels[runeMode][k]);
      const RD = (C.runeDeep || CONTENT.en.runeDeep)[r.i], RL = C.runeDeepL || CONTENT.en.runeDeepL;
      return `<div class="card rread"><h5>${runeMode !== 'one' ? `<small class="pos">${esc(x.pos)}</small>` : ''}<span class="rstone ${x.rev ? 'rev' : ''}">${stonePic(r.i)}</span>${esc(x.name)} <i class="rg">${x.glyph}</i> <span class="note">· ${esc(x.key)}${x.rev ? ' · ' + esc(U.reversed) : ''}${NOREV.has(r.i) ? ' · ' + esc(U.noRev) : ''}</span></h5>
        <p>${esc(x.text)}</p>${RD ? `<p class="note"><b>${esc(RL.ctx)}:</b> ${esc(RD[0])}</p><div class="areas"><div><b>${esc(RL.work)}</b><span>${esc(RD[1])}</span></div><div><b>${esc(RL.love)}</b><span>${esc(RD[2])}</span></div><div><b>${esc(RL.inner)}</b><span>${esc(RD[3])}</span></div></div>` : ''}
        <p class="ask"><b>${esc(U.advice)}:</b> ${esc(x.advice)}</p></div>`; }).join('') : '';
    h.innerHTML = sheet('runes', '符', `<div class="seg">${['one', 'three', 'five'].map(k => `<button data-m="${k}" class="${runeMode === k ? 'on' : ''}">${esc(spreads[k].split(':')[0])}</button>`).join('')}</div>
      <div class="rbag">${tiles}</div><div style="text-align:center"><button class="btn" id="rCast">${esc(runeDraw ? U.again : U.cast)}</button></div>
      <div class="reading">${reading}</div><p class="note">${esc(C.runeSource)}</p>${srcBlock([3])}`);
    $$('.seg button', h).forEach(b => b.onclick = () => { runeMode = b.dataset.m; runeDraw = null; renderRunes(); });
    $('#rCast', h).onclick = () => { runeDraw = castRunes(n); renderRunes(); };
  }

  /* ================= DREAMS ================= */
  const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300\u0301\u0303]/g, '').normalize('NFC').replace(/ё/g, 'е'); /* á→a, ñ→n for Spanish/Italian; й, ї, ä stay */
  /* word lists: each reader uses their own list, so short words don't clash (German "war" is not English "war");
     Russian and English share theirs, and Ukrainian readers may also write in Russian (ы, э, ё, ъ give it away) */
  const wordLangs = text => (A.lang === 'ru' || A.lang === 'en' ? ['ru', 'en'] : A.lang === 'uk' && /[ыэёъ]/i.test(text || '') ? ['uk', 'ru'] : [CONTENT[A.lang] ? A.lang : 'en']).map(k => CONTENT[k]);
  function tokens(text) { return fold(A.lang === 'uk' ? String(text).replace(/['’ʼ]/g, '') : text).split(/[^a-zа-яіїєґäöüß'-]+/i).flatMap(w => /'/.test(w) && (A.lang === 'it') ? w.split("'") : [w]).filter(Boolean); }
  function matchStems(text, stems) {
    text = String(text).replace(/[’‘ʼ]/g, "'"); const low = ' ' + fold(text) + ' ', toks = tokens(text);
    let first = Infinity;
    for (let st of stems) {
      st = fold(st);
      if (st.includes(' ')) { const p = low.indexOf(' ' + st); if (p >= 0) first = Math.min(first, p); continue; }
      const exact = st.startsWith('='); if (exact) st = st.slice(1);
      const k = toks.findIndex(w => exact ? w === st : w.startsWith(st));
      if (k >= 0) first = Math.min(first, k * 10);
    }
    return first;
  }
  function interpretDream(text, recurring) {
    const C = A.C;
    const langs = wordLangs(text);
    const found = C.dreams.map((d, i) => ({ d, at: Math.min(...langs.map(L => L.dreams[i] ? matchStems(text, L.dreams[i][0]) : Infinity)) })).filter(x => x.at < Infinity).sort((a, b) => a.at - b.at).slice(0, 7).map(x => x.d);
    const emos = Object.keys(C.dreamEmotions).filter(k => langs.some(L => L.dreamEmotions[k] && matchStems(text, L.dreamEmotions[k][0]) < Infinity)).map(k => C.dreamEmotions[k][1]);
    return { found, emos, recurring };
  }
  /* how the picture changes the meaning: “it bit you”, “it was calm” */
  const dreamWay = d => { const C = A.C, i = C.dreams.indexOf(d); return (C.dreamWays && C.dreamWays[i]) || ''; };
  function dreamHTML(res) {
    const U = A.U, C = A.C;
    if (!res.found.length && !res.emos.length) return `<div class="card">${esc(C.dreamNoMatch)}</div>`;
    let s = '';
    if (res.found.length) s += `<div class="card sum"><h5>${esc(U.overall)}</h5><p>${esc(U.dreamSum.replace('{list}', res.found.map(d => A.lang === 'de' ? d[1] : d[1].toLowerCase()).join(', ')))}</p></div>`;
    if (res.emos.length) s += `<div class="card"><h5>${esc(U.feelKey)}</h5>${res.emos.map(e => `<p>${esc(e)}</p>`).join('')}</div>`;
    if (res.found.length) s += `<h3>${esc(U.symbols)}</h3>` + res.found.map(d => `<div class="card dsym"><h5>${esc(d[1])}</h5><p>${esc(d[2])}</p>${dreamWay(d) ? `<p><b>${esc(U.dreamHow)}:</b> ${esc(dreamWay(d))}</p>` : ''}<p><b>${esc(U.logic)}:</b> ${esc(d[3])}</p><p class="ask"><b>${esc(U.askYou)}:</b> ${esc(d[4])}</p></div>`).join('');
    s += `<div class="card act"><h5>${esc(U.action)}</h5>${res.recurring ? `<p><b>${esc(U.recurring)}.</b></p>` : ''}<p>${esc(U.dreamAction)}</p></div>`;
    return s;
  }
  function dreamText(res) {
    const U = A.U, C = A.C;
    if (!res.found.length && !res.emos.length) return C.dreamNoMatch;
    let s = res.found.length ? U.dreamSum.replace('{list}', res.found.map(d => A.lang === 'de' ? d[1] : d[1].toLowerCase()).join(', ')) + '\n\n' : '';
    res.emos.forEach(e => s += '**' + U.feelKey + '.** ' + e + '\n\n');
    res.found.forEach(d => s += `**${d[1]}.** ${d[2]}\n${dreamWay(d) ? U.dreamHow + ': ' + dreamWay(d) + '\n' : ''}${U.logic}: ${d[3]}\n${U.askYou}: ${d[4]}\n\n`);
    return s + '**' + U.action + '.** ' + U.dreamAction;
  }
  let lastDream = null;
  function renderDreams() {
    const h = host('dreams'), C = A.C, U = A.U;
    const hist = A.store.get('dreams', []);
    h.innerHTML = sheet('dreams', '梦', `<p class="note">${esc(C.dreamIntro)}</p>
      <textarea id="dText" rows="6" placeholder="${esc(U.dreamPh)}">${esc(lastDream ? lastDream.text : '')}</textarea>
      <label class="check"><input type="checkbox" id="dRec" ${lastDream && lastDream.rec ? 'checked' : ''}> ${esc(U.recurring)}</label>
      <button class="btn" id="dGo">${esc(U.interpret)}</button>
      <div id="dOut">${lastDream ? dreamHTML(interpretDream(lastDream.text, lastDream.rec)) : ''}</div>
      <details class="src"><summary>${esc(U.principles)}</summary><ol>${C.dreamPrinciples.map(p => `<li>${esc(p)}</li>`).join('')}</ol></details>
      ${hist.length ? `<h3>${esc(U.history)}</h3>${hist.slice(0, 12).map((x, i) => `<button class="hist" data-i="${i}"><small>${esc(x.date)}</small> ${esc(x.text.slice(0, 80))}${x.text.length > 80 ? '…' : ''}</button>`).join('')}` : ''}
      ${srcBlock([1])}`);
    $('#dGo', h).onclick = () => {
      const text = $('#dText', h).value.trim(); if (!text) return;
      lastDream = { text, rec: $('#dRec', h).checked, date: new Date().toISOString().slice(0, 10) };
      const hs = A.store.get('dreams', []); if (!hs.length || hs[0].text !== text) { hs.unshift(lastDream); A.store.set('dreams', hs.slice(0, 30)); }
      renderDreams(); setTimeout(() => { const o = $('#dOut', h); o && o.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
    };
    $$('.hist', h).forEach(b => b.onclick = () => { lastDream = hist[+b.dataset.i]; renderDreams(); });
  }

  /* ================= TRANSURFING ================= */
  function tsCard(p, open) {
    const U = A.U;
    return `<details class="card prac" ${open ? 'open' : ''}><summary><h5>${esc(p[0])}</h5><small>${esc(p[1])}</small></summary><p>${esc(p[2])}</p>
      <p><b>${esc(U.steps)}:</b></p><ol>${p[3].map(s => `<li>${esc(s)}</li>`).join('')}</ol><p class="note"><b>${esc(U.when)}:</b> ${esc(p[4])}</p></details>`;
  }
  function tsDeepCard(p, i) {
    const T = A.C.tsL || CONTENT.en.tsL;
    return `<details class="card prac tsd" ${i === 0 ? 'open' : ''}><summary><h5><span class="tsn">${i + 1}</span> ${esc(p.t)}</h5><small>${esc(p.src)}</small></summary>
      <div class="tsb"><h6>${esc(T.what)}</h6><p>${esc(p.what)}</p><h6>${esc(T.why)}</h6><p>${esc(p.why)}</p><h6>${esc(T.how)}</h6><p>${esc(p.how)}</p>
      <h6>${esc(T.steps)}</h6><ol>${p.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      <h6>${esc(T.err)}</h6><ul>${p.err.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="tsex"><b>${esc(T.ex)}:</b> ${esc(p.ex)}</div></div></details>`;
  }
  /* Transurfing chapters grouped and ordered by the book's stages (Ступени I–V), every label with the stage title */
  function tsByStage(deep) {
    const base = CONTENT.en.tsDeep; /* the stage is read from the English list: the chapters stand in the same order in every language */
    const TX = {"ru": [["Пространство вариантов", "Шелест утренних звёзд", "Вперёд в прошлое", "Управление реальностью", "Яблоки падают в небо"], "Ступень", "Ступени"], "uk": [["Простір варіантів", "Шелест ранкових зірок", "Вперед у минуле", "Керування реальністю", "Яблука падають у небо"], "Ступінь", "Ступені"], "de": [["Der Variantenraum", "Das Rascheln der Morgensterne", "Vorwärts in die Vergangenheit", "Die Steuerung der Realität", "Äpfel fallen in den Himmel"], "Stufe", "Stufen"], "es": [["El espacio de las variantes", "El susurro de las estrellas del alba", "Adelante, al pasado", "El gobierno de la realidad", "Las manzanas caen al cielo"], "Etapa", "Etapas"], "it": [["Lo spazio delle varianti", "Il fruscio delle stelle del mattino", "Avanti nel passato", "Il governo della realtà", "Le mele cadono in cielo"], "Fase", "Fasi"], "en": [["The Space of Variations", "The Rustle of Morning Stars", "Forward to the Past", "Ruling Reality", "Apples Fall to the Sky"], "Step", "Steps"]}, [NAMES, W1, WN] = TX[A.lang] || TX.en;
    const OTHER = ({ ru: 'Тафти и практики всех ступеней', uk: 'Тафті й практики всіх ступенів', de: 'Tufti und Übungen aller Stufen', es: 'Tufti y prácticas de todas las etapas', it: 'Tufti e pratiche di tutte le fasi' })[A.lang] || 'Tufti and practices across all steps';
    const R = { I: 1, II: 2, III: 3, IV: 4, V: 5 }, RN = ['', 'I', 'II', 'III', 'IV', 'V'];
    const items = deep.map((p, i) => {
      const m = ((base && base[i]) || p).src.match(/^(?:Ступен[ьи]|Steps?)\s+(IV|V|III|II|I)(?:\s*[–-]\s*(IV|V|III|II|I))?/);
      let a = m ? R[m[1]] : 9, b = m && m[2] ? R[m[2]] : a;
      if (a === 1 && b === 5) a = b = 9; // "I–V" = across the whole series → own group
      const extra = (p.src.split(';')[1] || '').trim();
      let label = p.src.replace(/;\s*/g, ' · ');
      if (a < 9) {
        const nums = []; for (let k = a; k <= b; k++) nums.push(k);
        label = (a === b ? `${W1} ${RN[a]}` : `${WN} ${RN[a]}–${RN[b]}`) + '. ' + nums.map(k => NAMES[k - 1]).join(' · ') + (extra ? ' · ' + extra : '');
      }
      return { p: { ...p, src: label }, a, b, i };
    }).sort((x, y) => x.a - y.a || x.b - y.b || x.i - y.i);
    let out = '', cur = 0, n = 0;
    items.forEach(it => {
      if (it.a !== cur) { cur = it.a; out += `<div class="tsstage"><span>${cur < 9 ? RN[cur] : '∞'}</span><div><small>${cur < 9 ? W1 + ' ' + RN[cur] : ''}</small><b>${esc(cur < 9 ? NAMES[cur - 1] : OTHER)}</b></div></div>`; }
      out += tsDeepCard(it.p, n++);
    });
    return out;
  }
  function renderTs() {
    const h = host('ts'), C = A.C;
    const deep = C.tsDeep || CONTENT.en.tsDeep;
    h.innerHTML = sheet('ts', '道', `<p class="note">${esc(C.tsIntro)}</p>${deep ? tsByStage(deep) : C.ts.map((p, i) => tsCard(p, i === 0)).join('')}${srcBlock([0])}`);
  }

  /* ================= MEDITATION ================= */
  let med = null; // running breathing practice
  function stopMed() {
    if (!med) return;
    cancelAnimationFrame(med.raf); clearTimeout(med.to);
    try { speechSynthesis.cancel(); } catch (e) { }
    if (med.sound) KoiSound.stop(1.5);
    med = null;
  }
  /* --- narration: Claude voice when available, else device voice --- */
  const Voice = {
    tts: null, checked: false, ready: null,
    init() {
      if (this.ready) return this.ready;
      this.ready = new Promise(res => {
        let done = false; const fin = () => { if (!done) { done = true; res(this.tts); } };
        fin();
        setTimeout(fin, 5000);
      });
      try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => { }; } catch (e) { }
      return this.ready;
    },
    best() {
      try {
        const code = SPEECH[A.lang].slice(0, 2), vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith(code));
        const score = v => (/premium|enhanced|neural|natural/i.test(v.name) ? 10 : 0) + (/google/i.test(v.name) ? 6 : 0) + (/milena|katya|anna|svetlana|dariya|polina|samantha|ava|allison|anna|petra|marlene|lesya/i.test(v.name) ? 3 : 0) + (v.localService ? 0 : 1);
        return vs.sort((a, b) => score(b) - score(a))[0] || null;
      } catch (e) { return null; }
    },
    browser(text) {
      return new Promise(res => {
        let done = false; const fin = () => { if (!done) { done = true; res(); } };
        if (!('speechSynthesis' in window)) return setTimeout(fin, 1500 + text.length * 70);
        try { const u = new SpeechSynthesisUtterance(text); u.lang = SPEECH[A.lang]; u.rate = 0.78; u.pitch = 0.95; u.volume = 0.9; const v = this.best(); if (v) u.voice = v; u.onend = fin; u.onerror = fin; speechSynthesis.speak(u); } catch (e) { fin(); }
        setTimeout(fin, 3000 + text.length * 140);
      });
    },
    file(url) {
      return new Promise(res => { try { const a = new Audio(url); this.audio = a; a.volume = 1; a.onended = res; a.onerror = res; a.play().catch(res); } catch (e) { res(); } });
    },
    speak(text, url) {
      if (url) return this.file(url);
      /* no synthetic voice: show the step silently for a reading pause */
      return new Promise(r => setTimeout(r, 1500 + String(text || '').length * 70));
    },
    stop() { try { this.tts && this.tts.stop(); } catch (e) { } try { speechSynthesis.cancel(); } catch (e) { } try { this.audio && this.audio.pause(); } catch (e) { } }
  };
  let medTab = 'listen', medKind = 'all', listening = null, sleepTimer = null;
  const LL = () => A.C.listenL || CONTENT.en.listenL;
  const approxMin = m => Math.max(1, Math.round((m.steps.reduce((a, s) => a + s[1] + s[0].length * 0.075, 0)) / 60));
  function setSleepTimer(min) {
    clearTimeout(sleepTimer); sleepTimer = null; A.store.set('sleepMin', min);
    if (min > 0) sleepTimer = setTimeout(() => { stopListen(); medStop(); KoiSound.fadeOut(20); if (window.KoiFreq) KoiFreq.stop(20); renderMedIfOpen(); }, min * 60000);
  }
  function stopListen() { if (listening) { listening.cancel = true; listening = null; } Voice.stop(); }
  function renderMedIfOpen() { if (A.view === 'med') renderMed(); }
  if (window.KoiStop) KoiStop.register(() => { stopListen(); medStop(); stopMed(); clearTimeout(sleepTimer); sleepTimer = null; try { const b = document.getElementById('mpPlay'); if (b) { b.classList.remove('on'); const sp = b.querySelector('span'); if (sp) sp.textContent = '▶'; } } catch (e) { } });
  const wait = (ms, tok) => new Promise(r => { const t0 = Date.now(); const iv = setInterval(() => { if (tok.cancel || Date.now() - t0 >= ms) { clearInterval(iv); r(); } }, 200); });
  async function runListen(idx, from, item) {
    const m = item || (A.C.listen || CONTENT.en.listen)[idx]; stopListen();
    const tok = { idx, step: from || 0, cancel: false }; listening = tok;
    const bg = A.store.get('medBg', null) ?? m.sound;
    if (bg && KoiSound.playing !== bg) KoiSound.play(bg, A.store.get('medVol', 0.5));
    await Voice.init();
    const audio = null;
    for (let k = tok.step; k < m.steps.length; k++) {
      if (tok.cancel) return; tok.step = k; paintStep(m, k);
      await Voice.speak(m.steps[k][0], audio ? audio[k] : null);
      if (tok.cancel) return;
      await wait(m.steps[k][1] * 1000, tok);
    }
    if (tok.cancel) return;
    listening = null; paintStep(m, m.steps.length);
    if (!sleepTimer) KoiSound.fadeOut(40);
  }
  function paintStep(m, k) {
    const st = $('#lStep'), bar = $('#lBar'), btn = $('#lPlay');
    if (st) { st.textContent = k < m.steps.length ? m.steps[k][0] : '✦'; st.classList.remove('in'); void st.offsetWidth; st.classList.add('in'); }
    if (bar) bar.style.width = Math.round(100 * Math.min(k, m.steps.length) / m.steps.length) + '%';
    if (btn) { const on = !!listening; btn.classList.toggle('on', on); btn.querySelector('span').textContent = on ? '❚❚' : '▶'; }
  }
  function soundControls() {
    const L2 = LL(), C = A.C, curBg = A.store.get('medBg', null), vol = A.store.get('medVol', 0.7), tm = A.store.get('sleepMin', 0);
    const SL = C.soundsList || CONTENT.en.soundsList;
    return `<div class="ctrl"><label>${esc(L2.soundBg)}<select id="lBg"><option value="">${esc(L2.none)}</option>${SL.map(([k, n]) => `<option value="${k}" ${curBg === k ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
      <label>${esc(L2.vol)}<input type="range" id="lVol" min="0" max="1" step="0.05" value="${vol}"></label>
      <label>${esc(L2.timer)}<select id="lTm">${[0, 15, 30, 60, 90].map(v => `<option value="${v}" ${tm === v ? 'selected' : ''}>${v ? v + ' ' + esc(L2.min) : esc(L2.off)}</option>`).join('')}</select></label></div>`;
  }
  function bindSoundControls(h, onBg) {
    const bg = $('#lBg', h), vol = $('#lVol', h), tm = $('#lTm', h);
    if (bg) bg.onchange = () => { const v = bg.value || null; A.store.set('medBg', v === null ? '' : v); if (onBg) onBg(v); };
    if (vol) vol.oninput = () => { A.store.set('medVol', +vol.value); KoiSound.setVolume(+vol.value); if (window.KoiFreq) KoiFreq.setVolume(Math.min(0.6, +vol.value)); };
    if (tm) tm.onchange = () => setSleepTimer(+tm.value);
  }

  /* ---------- meditation library (themes, full narrated tracks) ---------- */
  const ML = () => A.C.medL || CONTENT.en.medL;
  function medLib() {
    const C = A.C, E = CONTENT.en, base = C.listen || E.listen, catOf = C.medCatOf || E.medCatOf, dl = C.medDescLong || E.medDescLong || {}, nw = C.medNew || E.medNew || [];
    return base.map((m, i) => ({ id: 'old' + i, cat: catOf[i], t: m.t, desc: dl[i] || m.desc, steps: m.steps, sound: m.sound, scene: catOf[i] }))
      .concat(nw.map(m => Object.assign({}, m, { scene: m.scene || m.cat })))
      .filter(m => !m.long || medFile(m.id)).sort((a, b) => (b.long ? 1 : 0) - (a.long ? 1 : 0));
  }
  const medFile = id => { if (window.__medBlocked) return null; const F = window.MED_FILES || {}; return (F[A.lang === 'ru' ? 'ru' : 'en'] || {})[id] || null; };
  const fmt = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const medMin = m => { const f = medFile(m.id); return f ? Math.max(1, Math.round(f.dur / 60)) : approxMin(m); };
  let medCat = 'all', medAudio = null, medNowId = null;
  function medStop() { if (medAudio) { try { medAudio.pause(); } catch (e) { } } medNowId = null; }
  function medCards() {
    const L2 = LL(), cats = A.C.medCats || CONTENT.en.medCats, list = medLib();
    const used = new Set(list.map(m => m.cat));
    return `<p class="note">${esc(L2.listenHint)}</p><div class="chips mcats">${cats.filter(([k]) => k === 'all' || used.has(k)).map(([k, n]) => `<button data-mc="${k}" class="${medCat === k ? 'on' : ''}">${esc(n)}</button>`).join('')}</div>
      <div class="lgrid">${list.filter(m => medCat === 'all' || m.cat === medCat).map(m => { const cn = (cats.find(c => c[0] === m.cat) || [0, m.cat])[1], on = medNowId === m.id && medAudio && !medAudio.paused;
        return `<button class="lcard k-${m.cat} ${on ? 'playing' : ''}" data-mid="${m.id}"${m.long ? ' data-long="1"' : ''}><span class="lk">${esc(cn)} · ${medMin(m)} ${esc(L2.min)}</span><b>${esc(m.t)}</b><span class="ld">${esc(m.desc)}</span><span class="lp" style="background-image:url(${KoiScene.thumb(m.scene, m.id)})"><i>${on ? '❚❚' : '▶'}</i></span></button>`; }).join('')}</div>`;
  }
  window.KoiMeds = { list: () => (A ? medLib() : []), min: m => medMin(m), open(id) { medTab = 'listen'; A.go('med'); const b = $(`.view[data-v="med"] [data-mid="${id}"]`); if (b) b.click(); } };
  function openMedItem(id) {
    const m = medLib().find(x => x.id === id); if (!m) return;
    const L2 = LL(), M2 = ML(), h = host('med'), f = medFile(id), cats = A.C.medCats || CONTENT.en.medCats, cn = (cats.find(c => c[0] === m.cat) || [0, m.cat])[1];
    stopListen();
    const dlName = 'Koi Oracle - ' + m.t.replace(/[^\p{L}\p{N} .,-]/gu, '') + '.mp3';
    h.innerHTML = `<div class="sheet lplay mplay"><button class="link" id="lBack">← ${esc(M2.back)}</button>
      <p class="lk">${esc(cn)} · ${medMin(m)} ${esc(M2.min)}</p><h2>${esc(m.t)}</h2><p class="lead">${esc(m.desc)}</p>
      <div class="mpctl"><button id="mpPlay" class="mpbtn" aria-label="${esc(M2.listen)}"><span>▶</span></button>
        <div class="mpbar"><input type="range" id="mpSeek" min="0" max="1000" value="0"><div class="mptime"><span id="mpCur">0:00</span><span id="mpDur">${f ? fmt(f.dur) : '~' + medMin(m) + ' ' + esc(M2.min)}</span></div></div></div>
      ${f ? `<div class="mpdl"><a class="btn ghost" href="${f.url}" download="${esc(dlName)}" target="_blank" rel="noopener">⬇ ${esc(M2.download)}</a><span class="note">${esc(M2.offline)}</span></div><p class="note mpvoice">${esc(M2.voiceBy)}</p>` : `<p class="note">${esc(M2.noAudio)}</p><div class="mstep" id="lStep"></div>${soundControls()}`}
      <canvas class="mscene" id="mScene"></canvas></div>`;
    if (window.KoiScene) KoiScene.start($('#mScene', h), m.scene, m.id);
    $('#lBack', h).onclick = () => { if (window.KoiScene) KoiScene.stop(); renderMed(); };
    const btn = $('#mpPlay', h), seek = $('#mpSeek', h), cur = $('#mpCur', h), dur = $('#mpDur', h);
    const paint = () => { const on = f ? (medNowId === id && medAudio && !medAudio.paused) : !!(listening && listening.item === m); btn.classList.toggle('on', on); btn.querySelector('span').textContent = on ? '❚❚' : '▶'; };
    if (f) {
      if (!medAudio) { medAudio = new Audio(); medAudio.preload = 'metadata'; }
      if (medNowId !== id) { medAudio.pause(); medAudio.src = f.url; medAudio.__retried = false; medNowId = id; }
      medAudio.ontimeupdate = () => { const d = medAudio.duration || f.dur; if (!seek.matches(':active')) seek.value = Math.round(1000 * medAudio.currentTime / d); cur.textContent = fmt(medAudio.currentTime); };
      medAudio.onloadedmetadata = () => { dur.textContent = fmt(medAudio.duration); };
      medAudio.onplay = medAudio.onpause = paint; medAudio.onended = () => { paint(); };
      medAudio.onerror = () => { if (medAudio.src && medNowId === id && !medAudio.__retried) { medAudio.__retried = true; const t = medAudio.currentTime; medAudio.src = f.url + (f.url.includes('?') ? '&' : '?') + 'r=1'; medAudio.currentTime = t; medAudio.play().catch(() => { }); } };
      seek.oninput = () => { const d = medAudio.duration || f.dur; medAudio.currentTime = d * seek.value / 1000; };
      btn.onclick = () => { KoiSound.stop && KoiSound.stop(1); if (window.KoiFreq) KoiFreq.stop(1); if (medAudio.paused) medAudio.play().catch(() => { }); else medAudio.pause(); };
      medAudio.ontimeupdate();
    } else {
      seek.disabled = true;
      bindSoundControls(h, v => { if (listening) { v ? KoiSound.play(v, A.store.get('medVol', 0.7)) : KoiSound.stop(1); } });
      btn.onclick = () => { KoiSound.unlock(); if (listening && listening.item === m) { stopListen(); KoiSound.stop(1.5); paint(); return; } medStop(); runListen(-1, 0, m); listening.item = m; paint(); };
    }
    paint();
  }
  function renderMed() {
    const h = host('med'), C = A.C, U = A.U, L2 = LL();
    stopMed(); Voice.init();
    if (medTab !== 'freq' && window.KoiFreq && KoiFreq.playing && medTab === 'listen') { /* keep playing */ }
    const list = C.listen || CONTENT.en.listen, kinds = [...new Set(list.map(m => m.kind))];
    const FL = C.freqL || CONTENT.en.freqL, FQ = C.freqs || CONTENT.en.freqs;
    const tabs = `<div class="seg seg4">${[['listen', L2.title], ['sounds', L2.sounds], ['freq', FL.tab], ['practice', L2.practice]].map(([k, n]) => `<button data-t="${k}" class="${medTab === k ? 'on' : ''}">${esc(n)}</button>`).join('')}</div>`;
    let body = '';
    if (medTab === 'listen') {
      body = medCards();
    } else if (medTab === 'sounds') {
      const SL = C.soundsList || CONTENT.en.soundsList, cur = KoiSound.playing;
      const ICON = { music: '乐', rain: '雨', ocean: '海', stream: '溪', night: '夜', bowls: '钟', brown: '静', drone: '音' };
      body = `<div class="sgrid">${SL.map(([k, n]) => `<button class="stile ${cur === k ? 'on' : ''}" data-s="${k}"><span class="si">${ICON[k]}</span><span>${esc(n)}</span></button>`).join('')}</div>${soundControls().replace(/<label>[^<]*<select id="lBg">[\s\S]*?<\/select><\/label>/, '')}`;
    } else if (medTab === 'freq') {
      const cur = window.KoiFreq ? KoiFreq.playing : null;
      const tile = f => `<button class="stile ftile ${cur === f.id ? 'on' : ''}" data-f="${f.id}"><span class="si">${f.type === 'solf' ? f.f : f.beat}</span><b>${esc(f.t)}</b><span class="fd">${esc(f.d)}</span></button>`;
      body = `<p class="note">${esc(FL.note)}</p><h3>${esc(FL.solf)}</h3><div class="sgrid">${FQ.filter(f => f.type === 'solf').map(tile).join('')}</div>
        <h3>${esc(FL.bin)} <span class="hp">🎧 ${esc(FL.headphones)}</span></h3><div class="sgrid">${FQ.filter(f => f.type === 'bin').map(tile).join('')}</div>${soundControls().replace(/<label>[^<]*<select id="lBg">[\s\S]*?<\/select><\/label>/, '')}`;
    } else {
      const snd = A.store.get('medSound', true), voice = A.store.get('medVoice', false);
      body = `<div class="medlist">${C.meditations.map((m, i) => `<button class="card medi" data-i="${i}"><span class="mm">${medFile('br' + i) ? Math.round(medFile('br' + i).dur / 60) : m[1]}<small>${esc(U.min)}</small></span><span><h5>${esc(m[0])}</h5><span class="note">${esc(m[3])}</span></span></button>`).join('')}</div>
`;
    }
    const now = medNowId && medAudio && !medAudio.paused ? medLib().find(x => x.id === medNowId) : listening ? (listening.item || (C.listen || CONTENT.en.listen)[listening.idx]) : null;
    h.innerHTML = sheet('med', '静', `${tabs}${now ? `<button class="nowbar" id="lNow"><span>♪ ${esc(L2.now)}:</span> <b>${esc(now.t)}</b> <i>■</i></button>` : ''}${body}${srcBlock([0, 1])}`);
    $$('.seg button', h).forEach(b => b.onclick = () => { medTab = b.dataset.t; renderMed(); });
    $$('[data-k]', h).forEach(b => b.onclick = () => { medKind = b.dataset.k; renderMed(); });
    $$('[data-mc]', h).forEach(b => b.onclick = () => { medCat = b.dataset.mc; renderMed(); });
    $$('[data-mid]', h).forEach(b => b.onclick = () => openMedItem(b.dataset.mid));
    $$('[data-s]', h).forEach(b => b.onclick = () => { const k = b.dataset.s; if (KoiSound.playing === k) KoiSound.stop(1.5); else KoiSound.play(k, A.store.get('medVol', 0.7)); setTimeout(renderMed, 50); });
    $$('[data-f]', h).forEach(b => b.onclick = () => { const f = FQ.find(x => x.id === b.dataset.f); if (KoiFreq.playing === f.id) KoiFreq.stop(1); else { stopListen(); KoiFreq.play(f, Math.min(0.6, A.store.get('medVol', 0.5))); } setTimeout(renderMed, 50); });
    const nb = $('#lNow', h); if (nb) nb.onclick = () => { stopListen(); medStop(); KoiSound.stop(1.5); renderMed(); };
    bindSoundControls(h);
    const mv = $('#mVoice', h); if (mv) mv.onchange = e => A.store.set('medVoice', e.target.checked);
    const ms = $('#mSound', h); if (ms) ms.onchange = e => A.store.set('medSound', e.target.checked);
    $$('.medi', h).forEach(b => b.onclick = () => openMed(+b.dataset.i));
  }
  function openListen(i) {
    const m = (A.C.listen || CONTENT.en.listen)[i], L2 = LL(), h = host('med');
    const active = listening && listening.idx === i;
    h.innerHTML = `<div class="sheet lplay"><button class="link" id="lBack">← ${esc(A.U.sec.med[0])}</button>
      <p class="lk">${esc(L2.kinds[m.kind] || m.kind)} · ${approxMin(m)} ${esc(L2.min)}</p><h2>${esc(m.t)}</h2><p class="lead">${esc(m.desc)}</p>
      <div class="lorb ${active ? 'on' : ''}"><div class="ring"></div><button id="lPlay" class="${active ? 'on' : ''}" aria-label="${esc(L2.play)}"><span>${active ? '❚❚' : '▶'}</span></button></div>
      <div class="lprog"><i id="lBar" style="width:${active ? Math.round(100 * listening.step / m.steps.length) : 0}%"></i></div>
      <div class="mstep" id="lStep">${esc(active ? m.steps[listening.step][0] : L2.listenHint)}</div>
      ${soundControls()}<div id="lVoiceBox"></div></div>`;
    Voice.init().then(t => { const box = $('#lVoiceBox', h); if (!box) return;
      if (t) { const cv = A.store.get('ttsVoice', 'airy'); box.innerHTML = `<div class="ctrl"><label>${esc(L2.voice)}<select id="lVoice">${[['airy', 'Airy'], ['buttery', 'Buttery'], ['glassy', 'Glassy'], ['rounded', 'Rounded']].map(([k, n]) => `<option value="${k}" ${cv === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>`;
        $('#lVoice', h).onchange = e => { A.store.set('ttsVoice', e.target.value); try { t.speak(L2.listenHint.split('.')[0], { voice: e.target.value, rate: 0.8, language: A.lang }); } catch (er) { } }; }
      else box.innerHTML = `<p class="note" style="text-align:center">${esc(L2.voiceNote)}</p>`; });
    if (!A.store.get('medBg', null) && A.store.get('medBg', null) !== '') { const s = $('#lBg', h); if (s) s.value = m.sound; }
    $('#lBack', h).onclick = () => renderMed();
    bindSoundControls(h, v => { if (listening) { v ? KoiSound.play(v, A.store.get('medVol', 0.7)) : KoiSound.stop(1); } });
    $('#lPlay', h).onclick = () => {
      KoiSound.unlock();
      if (listening && listening.idx === i) { const from = listening.step; stopListen(); listening = null; h.querySelector('.lorb').classList.remove('on'); paintStep(m, from); $('#lPlay').dataset.from = from; return; }
      h.querySelector('.lorb').classList.add('on');
      const from = +($('#lPlay').dataset.from || 0);
      const bgSel = $('#lBg', h); if (bgSel) A.store.set('medBg', bgSel.value);
      runListen(i, from); paintStep(m, from);
    };
  }
  function openMed(i) {
    const m = A.C.meditations[i], U = A.U, M2 = ML(), h = host('med'), f = medFile('br' + i);
    stopMed(); stopListen(); medStop();
    const dlName = 'Koi Oracle - ' + m[0].replace(/[^\p{L}\p{N} .,-]/gu, '') + '.mp3';
    h.innerHTML = `<div class="sheet medplay"><button class="link" id="mBack">← ${esc(A.U.sec.med[0])}</button><h2>${esc(m[0])}</h2><p class="lead">${esc(m[3])}</p>
      <div class="breath"><div class="orb" id="mOrb"></div><div class="bl" id="mPhase">${esc(U.start)}</div></div>
      <div class="mstep" id="mStep">${esc(m[4][0])}</div><div class="mtime" id="mTime">${f ? fmt(f.dur) : m[1] + ':00'}</div>
      <div style="text-align:center"><button class="btn" id="mGo">${esc(U.start)}</button></div>
      ${f ? `<div class="mpdl" style="justify-content:center;margin-top:14px"><a class="btn ghost" href="${f.url}" download="${esc(dlName)}" target="_blank" rel="noopener">⬇ ${esc(M2.download)}</a></div><p class="note mpvoice" style="text-align:center">${esc(M2.voiceBy)}</p>` : ''}</div>`;
    const orb = $('#mOrb', h), ph = $('#mPhase', h), st = $('#mStep', h), tm = $('#mTime', h), go = $('#mGo', h);
    const steps = m[4], [bi, bh, bo, bh2] = f && f.pat ? f.pat : m[2], cyc = bi + bh + bo + bh2;
    let lastStep = -1;
    const draw = (el, total, bs, end) => {
      const k = el < bs ? 0 : el >= end ? steps.length - 1 : Math.min(steps.length - 2, 1 + Math.floor((el - bs) / Math.max(1, end - bs) * (steps.length - 2)));
      if (k !== lastStep) { lastStep = k; st.textContent = steps[k]; st.classList.remove('in'); void st.offsetWidth; st.classList.add('in'); }
      let sc = 0.7, lab = '…';
      if (el >= bs && el < end) { const c = (el - bs) % cyc;
        if (c < bi) { sc = 0.55 + 0.45 * (c / bi); lab = U.inhale; }
        else if (c < bi + bh) { sc = 1; lab = U.hold; }
        else if (c < bi + bh + bo) { sc = 1 - 0.45 * ((c - bi - bh) / bo); lab = U.exhale; }
        else { sc = 0.55; lab = U.hold; } }
      orb.style.transform = `scale(${sc.toFixed(3)})`; ph.textContent = lab;
      tm.textContent = fmt(total - el);
    };
    $('#mBack', h).onclick = () => { stopMed(); if (medAudio && medNowId === 'br' + i) medStop(); renderMed(); };
    if (f) {
      if (!medAudio) { medAudio = new Audio(); medAudio.preload = 'metadata'; }
      if (medNowId !== 'br' + i) { medAudio.pause(); medAudio.src = f.url; medAudio.__retried = false; medNowId = 'br' + i; }
      const loop = () => { if (!medAudio || medNowId !== 'br' + i || !orb.isConnected) return; draw(medAudio.currentTime, medAudio.duration || f.dur, f.bs, f.end); if (!medAudio.paused) med = { raf: requestAnimationFrame(loop) }; };
      medAudio.onplay = () => { go.textContent = U.stop; loop(); };
      medAudio.onpause = () => { go.textContent = U.start; };
      medAudio.onended = () => { go.textContent = U.start; ph.textContent = '✓'; st.textContent = U.done; };
      medAudio.onerror = () => { if (medNowId === 'br' + i && !medAudio.__retried) { medAudio.__retried = true; medAudio.src = medAudio.src.split('?')[0] + '?r=1'; medAudio.play().catch(() => { }); } };
      go.onclick = () => { KoiSound.stop && KoiSound.stop(1); if (window.KoiFreq) KoiFreq.stop(1); if (medAudio.paused) medAudio.play().catch(() => { }); else medAudio.pause(); };
      if (!medAudio.paused) { go.textContent = U.stop; loop(); }
      return;
    }
    go.onclick = () => {
      if (med) { stopMed(); go.textContent = U.start; return; }
      go.textContent = U.stop;
      const total = m[1] * 60, t0 = performance.now(); med = {};
      const tick = () => { if (!med) return; const el = (performance.now() - t0) / 1000;
        if (el >= total) { ph.textContent = '✓'; st.textContent = U.done; stopMed(); go.textContent = U.start; return; }
        draw(el, total, 0, total); med.raf = requestAnimationFrame(tick); };
      tick();
    };
  }

  /* ================= AFFIRMATIONS ================= */
  let affAudio = null, affStopT = null;
  function sayAff(text) {
    const AA = (window.AFF_AUDIO || {})[A.lang], clip = AA && AA.clips[text];
    if (!clip) return;
    try { speechSynthesis.cancel(); } catch (e) { } try { if (typeof Voice !== 'undefined') Voice.stop(); } catch (e) { }
    if (!affAudio) { affAudio = new Audio(); affAudio.preload = 'auto'; if (window.KoiStop) KoiStop.register(() => { clearTimeout(affStopT); try { affAudio.pause(); } catch (e) { } }); }
    if (affAudio.getAttribute('src') !== AA.url) affAudio.src = AA.url;
    clearTimeout(affStopT); affAudio.pause();
    const go = () => { affAudio.currentTime = Math.max(0, clip[0] - 0.15); affAudio.play().then(() => { affStopT = setTimeout(() => affAudio.pause(), (clip[1] - clip[0] + 0.45) * 1000); }).catch(() => { }); };
    if (affAudio.readyState >= 1) go(); else { affAudio.addEventListener('loadedmetadata', go, { once: true }); affAudio.load(); }
  }
  let affCat = null, affIdx = 0;
  function renderAff() {
    const h = host('aff'), C = A.C, U = A.U;
    const cats = Object.keys(C.affirmations); if (!affCat) affCat = cats[0];
    const favs = A.store.get('affFav', []), counts = A.store.get('affCnt', {});
    const list = affCat === 'fav' ? favs : C.affirmations[affCat];
    if (affIdx >= list.length) affIdx = 0;
    const cur = list[affIdx];
    h.innerHTML = sheet('aff', '愿', `<p class="note">${esc(C.affIntro)}</p>
      <div class="chips">${cats.map(k => `<button data-c="${k}" class="${affCat === k ? 'on' : ''}">${esc(C.affCats[k])}</button>`).join('')}<button data-c="fav" class="${affCat === 'fav' ? 'on' : ''}">★ ${esc(U.favs)}</button></div>
      ${cur ? `<div class="affcard"><div class="seal2">愿</div><p>${esc(cur)}</p><small>${esc(U.repeat)}: ${counts[cur] || 0}</small></div>
      <div class="affbtns"><button class="btn ghost" id="aRep">× ${esc(U.repeat)}</button>${((window.AFF_AUDIO || {})[A.lang] || {clips:{}}).clips[cur] ? `<button class="btn ghost" id="aSay">${esc(U.readAloud)}</button>` : ''}<button class="btn ghost" id="aFav">${favs.includes(cur) ? '★' : '☆'} ${esc(U.fav)}</button><button class="btn" id="aNext">${esc(U.next)} →</button></div>` : `<div class="card">☆</div>`}
      ${srcBlock([1])}`);
    $$('.chips button', h).forEach(b => b.onclick = () => { affCat = b.dataset.c; affIdx = 0; renderAff(); });
    if (!cur) return;
    $('#aNext', h).onclick = () => { affIdx = (affIdx + 1) % list.length; renderAff(); };
    { const sb = $('#aSay', h); if (sb) sb.onclick = () => sayAff(cur); }
    $('#aRep', h).onclick = () => { counts[cur] = (counts[cur] || 0) + 1; A.store.set('affCnt', counts); renderAff(); };
    $('#aFav', h).onclick = () => { const i = favs.indexOf(cur); i >= 0 ? favs.splice(i, 1) : favs.push(cur); A.store.set('affFav', favs); renderAff(); };
  }

  /* ================= WITCH ================= */
  let witchCat = 'all';
  const GROUP_ORDER = ['new', 'wax', 'full', 'wane'];
  const PH_GROUP = [[0], [1, 2, 3], [4], [5, 6, 7]];
  const lunation = t => Math.floor(((t || Date.now()) / 864e5 + 2440587.5 - 2451550.1) / 29.530588853);
  /* rituals of one of the eight phases: four of its own, plus a share of the older ones; the order moves on with every new cycle */
  function ritualsFor(ph, cat, t) {
    const own = A.C.witch.filter(w => w[6][0] === String(ph)), gi = PH_GROUP.findIndex(x => x.includes(ph)), g = GROUP_ORDER[gi], n = PH_GROUP[gi].length, at = PH_GROUP[gi].indexOf(ph);
    const old = A.C.witch.filter(w => w[6].includes(g)).filter((w, i) => i % n === at), any = A.C.witch.filter(w => w[6].includes('any'));
    const turn = (x, k) => x.length ? x.slice(k % x.length).concat(x.slice(0, k % x.length)) : x, L = lunation(t);
    return turn(own, L).concat(turn(old, L), any).filter(w => !cat || cat === 'all' || w[0] === cat);
  }
  function nextPhaseChange() {
    // step forward in 2-hour increments until the next of the eight phases begins
    const key = Math.floor(Date.now() / 3600e3);
    if (nextPhaseChange.c && nextPhaseChange.c.key === key) return nextPhaseChange.c.r;
    const elong = d => { const jd = d.getTime() / 864e5 + 2440587.5, T = (jd - 2451545) / 36525; return Astro.norm(Astro.moonLon(T) - Astro.sunLon(T)); };
    const g0 = Math.floor((elong(new Date()) + 22.5) / 45) % 8;
    let r = null;
    for (let h = 2; h < 24 * 16; h += 2) {
      const d = new Date(Date.now() + h * 3600e3), g = Math.floor((elong(d) + 22.5) / 45) % 8;
      if (g !== g0) { r = { date: d, group: g }; break; }
    }
    nextPhaseChange.c = { key, r };
    return r;
  }
  function ritualCard(w, open) {
    const C = A.C, U = A.U;
    return `<details class="card prac" ${open ? 'open' : ''}><summary><h5>${esc(w[1])}</h5><small>${esc(C.witchCats[w[0]])} · ${esc(w[2])}</small></summary>
      <p><b>${esc(U.need)}:</b> ${w[3].map(esc).join(', ')}</p><p><b>${esc(U.steps)}:</b></p><ol>${w[4].map(s => `<li>${esc(s)}</li>`).join('')}</ol><p class="note"><b>${esc(U.note)}:</b> ${esc(w[5])}</p></details>`;
  }
  function renderWitch() {
    const h = host('witch'), C = A.C, U = A.U, m = A.moonNow(), g = m.phase;
    const now = ritualsFor(g, witchCat);
    const nx = nextPhaseChange();
    const fmt = d => d.toLocaleDateString({ ru: 'ru-RU', es: 'es-ES', it: 'it-IT', en: 'en-GB', de: 'de-DE', uk: 'uk-UA' }[A.lang], { day: 'numeric', month: 'long' });
    h.innerHTML = sheet('witch', '巫', `<div class="card moonb">${A.moonSVG ? A.moonSVG(m.elong, 54) : ''}<div><small>${esc(U.moonNow)}</small><h5>${esc(C.moonPhases[m.phase])} · ${esc(U.moonSigns ? U.moonSigns[m.sign] : A.lang === 'de' ? A.C.signsIn[m.sign] : U.moonIn + ' ' + A.L.signs[m.sign][0])} · ${m.illum}%</h5><p>${esc(C.moonAdvice[m.phase])}</p>${nx ? `<p class="nx">${esc(U.nextPhase)}: ${esc(C.moonPhases[nx.group])} · ${esc(fmt(nx.date))}</p>` : ''}</div></div>
      <p class="note">${esc(C.witchIntro)}</p>
      <div class="chips"><button data-c="all" class="${witchCat === 'all' ? 'on' : ''}">${esc(U.all)}</button>${Object.keys(C.witchCats).map(k => `<button data-c="${k}" class="${witchCat === k ? 'on' : ''}">${esc(C.witchCats[k])}</button>`).join('')}</div>
      <h3 class="nowh"><span class="dot"></span>${esc(U.nowFits)}: ${esc(C.moonPhases[g])}</h3>
      ${now.map((w, i) => ritualCard(w, i === 0)).join('')}
      ${nx ? `<div class="card nextr"><small>${esc(U.newFrom.replace('{d}', fmt(nx.date)))}</small><h5>${esc(C.moonPhases[nx.group])}</h5><p>${ritualsFor(nx.group, witchCat, +nx.date).slice(0, 4).map(w => esc(w[1])).join(' · ')}</p></div>` : ''}
      <details class="src other"><summary>${esc(U.otherPhases)}</summary>${[1, 2, 3, 4, 5, 6, 7].map(i => (g + i) % 8).map(x => `<h4>${esc(C.moonPhases[x])}</h4>${ritualsFor(x, witchCat).filter(w => !w[6].includes('any')).map(w => ritualCard(w)).join('')}`).join('')}</details>`);
    $$('.chips button', h).forEach(b => b.onclick = () => { witchCat = b.dataset.c; renderWitch(); });
  }

  /* ================= MINERALS ================= */
  const MCOL = [['#f6c1cc', '#e89aab'], ['#9b6bc4', '#5e2f8a'], ['#f4f7fa', '#c9d6df'], ['#f3c64b', '#d99a1c'], ['#b8822a', '#5a3510'], ['#2b2b2b', '#0d0d0d'], ['#6fa36a', '#2f6a3a'], ['#3fae6a', '#13703b'], ['#eef1f7', '#a9c0dc'], ['#6c7a86', '#2e5d8a'], ['#2f9d5e', '#0d5a32'], ['#d8b24a', '#8a6a1c'], ['#7cc28f', '#3b8a52'], ['#7d7f84', '#2f3134'], ['#e8743b', '#a8321a'], ['#2443a8', '#0e1f66'], ['#56c1c4', '#2a8a96'], ['#2a2a2e', '#000'], ['#f0a93a', '#b05e10'], ['#ead9b8', '#e0d3c0'], ['#9c1c2a', '#55070f'], ['#9a7cd6', '#3aa47a'], ['#fafafa', '#e4ddd2'], ['#1f9a5a', '#0b5c34']];
  let minQ = '';
  function renderMinerals() {
    const h = host('minerals'), C = A.C, U = A.U;
    h.innerHTML = sheet('minerals', '石', `<p class="note">${esc(C.minIntro)}</p><input class="search" id="mQ" placeholder="${esc(U.search)}" value="${esc(minQ)}"><div class="mgrid" id="mGrid"></div>${srcBlock([4])}`);
    const draw = () => {
      const q = minQ.toLowerCase();
      $('#mGrid', h).innerHTML = C.minerals.map((m, i) => ({ m, i })).filter(({ m }) => !q || (m[0] + ' ' + m[5] + ' ' + m[6] + ' ' + m[3]).toLowerCase().includes(q)).map(({ m, i }) =>
        `<details class="card mcard"><summary><span class="gem" style="background:radial-gradient(circle at 35% 30%,#fff8 0,#fff0 35%),linear-gradient(135deg,${MCOL[i][0]},${MCOL[i][1]})"></span><span><h5>${esc(m[0])}</h5><small>${esc(m[6])}</small></span></summary>
        <table><tr><td>${esc(U.formula)}</td><td>${esc(m[1])}</td></tr><tr><td>${esc(U.mohs)}</td><td>${esc(m[2])}</td></tr><tr><td>${esc(U.color)}</td><td>${esc(m[3])}</td></tr><tr><td>${esc(U.origin)}</td><td>${esc(m[4])}</td></tr></table>
        ${(() => { const D = (C.minDeep || CONTENT.en.minDeep)[i], ML = C.minL || CONTENT.en.minL; return D ? `<p><b>${esc(ML.purpose)}:</b> ${esc(D[0])}</p><p><b>${esc(ML.brings)}:</b> ${esc(D[2])}</p><p><b>${esc(ML.combo)}:</b></p><div class="combo">${D[1].map(n => `<span>${esc(n)}</span>`).join('')}</div><p><b>${esc(ML.how)}:</b> ${esc(D[3])}</p><p class="note"><b>${esc(ML.zodiac)}:</b> ${esc(D[4])}</p>` : ''; })()}
        <p class="note"><b>${esc(U.lore)}:</b> ${esc(m[5])}</p><p class="note"><b>${esc(U.care)}:</b> ${esc(m[7])}</p></details>`).join('');
    };
    draw();
    $('#mQ', h).oninput = e => { minQ = e.target.value; draw(); };
    $('#mGrid', h).addEventListener('click', e => { const sp = e.target.closest('.combo span'); if (!sp) return; e.preventDefault(); minQ = sp.textContent; $('#mQ', h).value = minQ; draw(); const f = $('#mGrid details', h); if (f) f.open = true; });
  }

  /* ================= CHAT: Ming Xin ================= */
  let ai = null, aiChecked = false, chatTopic = 'general', pendingImgs = [], busy = false;
  const chatLog = () => A.store.get('chat', []);
  const saveLog = l => A.store.set('chat', l.slice(-60));
  function checkAI() {
    if (aiChecked) return; aiChecked = true;
    try {
      if (window.claude && typeof window.claude.use === 'function') {
        window.claude.use('sample').then(s => { ai = s || (window.KoiRemoteAI && KoiRemoteAI.available() ? KoiRemoteAI.ai : null); updateStatus(); }).catch(() => { ai = window.KoiRemoteAI && KoiRemoteAI.available() ? KoiRemoteAI.ai : null; updateStatus(); });
      } else if (window.KoiRemoteAI && KoiRemoteAI.available()) { ai = KoiRemoteAI.ai; }
    } catch (e) { ai = null; }
  }
  window.KoiAI = {
    available: () => { checkAI(); return !!ai; },
    async ask(task, onText) {
      checkAI(); if (!ai) return null;
      try { const r = await ai([{ role: 'user', content: sysPrompt() + '\n\n---\n' + task }], { cache: false, onText: ({ text }) => onText && onText(text) }); return r.text; }
      catch (e) { if (e && e.code === 'not_granted') ai = null; return (e && e.text) || null; }
    }
  };
  const CHT = {"ru": ["Твоя проводница", "Мин Синь это ИИ, она может ошибаться", "Пока отвечаю по знаниям приложения, без живого ИИ"], "uk": ["Твоя провідниця", "Мін Сінь це ШІ, вона може помилятися", "Поки відповідаю зі знань застосунку, без живого ШІ"], "de": ["Deine Begleiterin", "Ming Xin ist eine KI und kann sich irren", "Zurzeit antworte ich aus dem Wissen der App, ohne Live-KI"], "en": ["Your guide", "Ming Xin is an AI and can be wrong", "For now I answer from the app’s own knowledge, without live AI"], "es": ["Tu guía", "Ming Xin es una IA y puede equivocarse", "Por ahora respondo con lo que sabe la app, sin IA en vivo"], "it": ["La tua guida", "Ming Xin è un’IA e può sbagliare", "Per ora rispondo con le conoscenze dell’app, senza IA dal vivo"]};
  const cht = () => CHT[A.lang] || CHT.en;
  function updateStatus() { const n = $('#offNote'); if (n) n.textContent = cht()[ai ? 1 : 2]; }
  function profileText() {
    if (!A.birth) return 'Birth data: not given.';
    try {
      const c = A.birthCalc(), b = BaZi.bazi(c.local, c.utc);
      const ch = Astro.chart({ ...c.utc, lat: c.noTime ? null : A.birth.place.lat, lon: A.birth.place.lon });
      const sg = i => I18N.en.signs[i][0];
      const [y, m, d] = A.birth.date.split('-').map(Number), M = matrixCalc(y, m, d);
      return `Birth: ${A.birth.date} ${A.birth.time || '(time unknown)'} in ${A.birth.place.name}. Sun ${sg(ch.pos.sun.sign)}, Moon ${sg(ch.pos.moon.sign)}${ch.houses ? ', Ascendant ' + sg(Math.floor(ch.houses.asc / 30)) : ''}. ` +
        `Planets: ${Astro.PLANETS.map(k => k + ' ' + sg(ch.pos[k].sign) + (ch.pos[k].house ? ' H' + ch.pos[k].house : '') + (ch.pos[k].retro ? ' R' : '')).join(', ')}. ` +
        `BaZi: year animal ${b.animal} (${b.yearElement}), Day Master ${BaZi.STEMS[b.dayMaster]} (${b.dayMasterEl}, ${b.dayMasterYang ? 'yang' : 'yin'}), pillars ${b.pillars.map(p => p.stem + p.branch).join(' ')}, elements ${JSON.stringify(b.count)}. ` +
        `Destiny Matrix (Ladini): personality ${M.A}, gifts ${M.B}, material ${M.C}, karmic tail ${M.D}, comfort zone ${M.E}, personal purpose ${M.personal}, social ${M.social}, spiritual ${M.spirit}.`;
    } catch (e) { return 'Birth data present but could not compute.'; }
  }
  function sysPrompt() {
    const m = A.moonNow(), langName = { ru: 'Russian', es: 'Spanish', it: 'Italian', en: 'English', de: 'German', uk: 'Ukrainian' }[A.lang];
    return `You are Ming Xin (明心, "clear heart"), the personal guide inside the Koi Oracle app by @vladipech.ai — a calm Chinese-inspired koi-pond world. You are warm, wise, precise and grounded.
Knowledge you draw on: Chinese astrology and BaZi (Four Pillars, Day Master, five elements); Western astrology (tropical, Placidus); the Destiny Matrix by Natalia Ladini (22 arcana energies); Rider-Waite-Smith tarot; Elder Futhark runes (rune poems); I Ching (King Wen); dream interpretation following John Kehoe's "Mind Power" chapter on dreams (the dream is always about the dreamer, symbols are not literal, the feeling is the key, recurring dreams carry a message until understood, set an intention before sleep); Vadim Zeland's Reality Transurfing (importance, pendulums, slides, outer intention, coordination of intention, frailing, mirror of the world, Tufti's braid); meditation and breathing; affirmations in Kehoe's style (present tense, positive); gentle folk intention rituals (never anything that targets another person's will); minerals (state real geology — formula, Mohs hardness — and label energy properties as tradition).
How you answer: in ${langName}. Be concrete, not generic: name the symbols you use and explain the logic of each interpretation (why this card/rune/symbol means this for THIS question). 120–250 words unless the user asks for more. Use short paragraphs, light **bold**, no headings. End with one gentle next step or one clarifying question.
When the user wants a reading, ALWAYS call the tool (draw_tarot, cast_runes, cast_iching) — never invent a draw. For dreams, call dream_symbols with the dream text to ground the reading, then go deeper than the dictionary. If a photo is attached, describe what you see and interpret it within the chosen topic (palms, spreads, crystals, signs); if unsure what a stone is, say so.
Boundaries: present esoteric content as tools for reflection, not facts. No medical, legal or investment certainty — suggest a professional for health, legal or money decisions. Never predict death, illness or disaster. If the user mentions self-harm, suicide or acute crisis: stop the reading, respond with care, and point to help (Austria: Telefonseelsorge 142; Spain: 024; Italy: Telefono Amico 02 2327 2327; emergency 112; or local services).
User profile: ${profileText()}
Moon now: ${I18N.en.signs[m.sign][0]}, phase ${CONTENT.en.moonPhases[m.phase]} (${m.illum}% lit). Today: ${new Date().toISOString().slice(0, 10)}.
Chosen topic: ${CONTENT.en.chat.topics[chatTopic]}.`;
  }
  function toolsFor() {
    return [
      { name: 'draw_tarot', description: 'Draw real random tarot cards from the 78-card deck. Returns card names, upright/reversed and the app\'s meaning.', inputSchema: { type: 'object', properties: { count: { type: 'integer', minimum: 1, maximum: 5 } }, required: ['count'] },
        execute: ({ count }) => A.drawCards(Math.max(1, Math.min(5, count || 1))).map(d => { const c = A.DECK[d.idx]; return { card: A.cardName(c), reversed: d.rev, meaning: A.cardMeaning(c, d.rev) }; }) },
      { name: 'cast_runes', description: 'Cast real random Elder Futhark runes. Returns rune, keyword, reversed flag, meaning and advice.', inputSchema: { type: 'object', properties: { count: { type: 'integer', minimum: 1, maximum: 5 } }, required: ['count'] },
        execute: ({ count }) => castRunes(Math.max(1, Math.min(5, count || 1))).map(r => { const x = runeText(r); return { rune: x.glyph + ' ' + x.name, keyword: x.key, reversed: x.rev, meaning: x.text, advice: x.advice }; }) },
      { name: 'cast_iching', description: 'Cast an I Ching hexagram with the three-coin method. Returns primary hexagram, changing lines and the resulting hexagram.', inputSchema: { type: 'object', properties: {} },
        execute: () => { const r = ichingCast(); return { primary: r.n1 + ' ' + A.L.hex[r.n1 - 1][0], text: A.L.hex[r.n1 - 1][1], changing_lines: r.mv, becomes: r.n2 ? r.n2 + ' ' + A.L.hex[r.n2 - 1][0] : null, becomes_text: r.n2 ? A.L.hex[r.n2 - 1][1] : null }; } },
      { name: 'dream_symbols', description: 'Look up the dream symbols and emotions found in a dream text in the app\'s Kehoe-based dream dictionary.', inputSchema: { type: 'object', properties: { text: { type: 'string' } }, required: ['text'] },
        execute: ({ text }) => { const r = interpretDream(text || '', false); return { symbols: r.found.map(d => ({ symbol: d[1], meaning: d[2], logic: d[3], ask_yourself: d[4] })), emotions: r.emos }; } }
    ];
  }
  function ichingCast() {
    const lines = Array.from({ length: 6 }, () => [0, 0, 0].map(() => Math.random() < 0.5 ? 3 : 2).reduce((a, b) => a + b, 0));
    const yang = lines.map(v => v % 2), mv = lines.map((v, i) => (v === 6 || v === 9) ? i + 1 : 0).filter(Boolean);
    const n1 = A.hexNum(yang), ch = yang.map((y, i) => (lines[i] === 6 || lines[i] === 9) ? 1 - y : y);
    return { n1, mv, n2: mv.length ? A.hexNum(ch) : null };
  }
  /* offline answer engine */
  function offlineReply(text, hadImg) {
    const C = A.C, CH = C.chat, U = A.U, low = text.toLowerCase();
    if ((window.KoiCrisis && KoiCrisis(text)) || Object.values(CONTENT).some(L => L.chat.crisisWords.some(w => low.includes(w)))) return CH.crisis || CONTENT.en.chat.crisis;
    let topic = chatTopic;
    if (topic === 'general' && !hadImg && window.KoiTalk) { const talk = KoiTalk(text, A); if (talk) return talk; }
    if (topic === 'general' && /(^|[^а-яё])(сон|сна|сне|снится|снил)|присни|сонник|dream|traum|träum|наснил|соння|уві сні|soñ|sueño|sogn/.test(low)) topic = 'dream';
    if (!hadImg && window.KoiMind && ['general', 'love', 'money', 'tarot', 'runes'].includes(topic)) {
      const K = window.KOI13 && (KOI13[A.lang] || KOI13.en);
      const H = {
        ritualsFor, runeText, castRunes, next: nextPhaseChange, when: tp => { try { return A.natalWhen(tp); } catch (e) { return ''; } },
        fmt: d => d.toLocaleDateString({ ru: 'ru-RU', es: 'es-ES', it: 'it-IT', en: 'en-GB', de: 'de-DE', uk: 'uk-UA' }[A.lang], { day: 'numeric', month: 'long' }),
        year: () => { if (!A.birth || !K || !K.goat) return ''; const c = A.birthCalc(), an = BaZi.bazi(c.local, c.utc).animal, g = K.goat[KOI13.animalIdx[an]]; return g ? `${K.goatTitle}. ${A.L.animals[an][0]}: ${g[0]}. ${g[1]}\n${K.wk}: ${g[2]}\n${K.lv}: ${g[3]}\n${K.tip}: ${g[4]}` : ''; }
      };
      const said = KoiMind(topic === 'general' ? text : text + ' ' + { love: 'love', money: 'money', tarot: 'tarot', runes: 'runes' }[topic], A, H); if (said) return said;
    }
    if (topic === 'general') {
      if (/и[- ]?цзин|і[- ]?цзін|книг[аіу] (перемен|змін)|i[- ]?ging|i[- ]?ching/.test(low)) topic = 'iching';
      else if (/асценд|восходящ|натал|зодиа|зодіа|гороскоп|мо[яйюеё] |мій |моя |обо мне|про (меня|мене)|aszend|horosk|sternzei|über mich|ascend|rising|zodiac|my (sign|chart)|about me|signo|horósc|segno|orosc|su di me|sobre mí/.test(low) && !wordLangs(text).some(L => Object.values(L.chat.feelWords).some(v => v[0].some(w => low.includes(w))))) topic = 'chart';
      else if (wordLangs(text).some(L => Object.values(L.chat.feelWords).some(v => v[0].some(w => low.includes(w))))) topic = 'feel';
    }
    let out = hadImg ? (CH.photoOffline || CONTENT.en.chat.photoOffline) + '\n\n' : '';
    const fmtCards = (arr, labels) => arr.map((d, i) => { const c = A.DECK[d.idx]; return `**${labels ? labels[i] + ' — ' : ''}${A.cardName(c)}${d.rev ? ' (' + U.reversed + ')' : ''}.** ${A.cardMeaning(c, d.rev)}`; }).join('\n\n');
    const m = A.moonNow();
    switch (topic) {
      case 'dream': return out + (text.length < 12 ? C.dreamIntro : dreamText(interpretDream(text, /снова|опять|повтор|знов|again|recurr|wieder|otra vez|de nuevo|repit|ancora|di nuovo|ripet|ricorrent/.test(low))));
      case 'tarot': return out + fmtCards(A.drawCards(3), A.L.ui.positions) + '\n\n' + (CH.askNext || '');
      case 'runes': { const rs = castRunes(3), lab = C.runeSpreads.three.split(': ')[1].split(' · ');
        return out + rs.map((r, i) => { const x = runeText(r); return `**${lab[i]} — ${x.glyph} ${x.name}${x.rev ? ' (' + U.reversed + ')' : ''}.** ${x.text}\n${U.advice}: ${x.advice}`; }).join('\n\n'); }
      case 'iching': { const r = ichingCast(); return out + `**${r.n1} · ${A.L.hex[r.n1 - 1][0]}.** ${A.L.hex[r.n1 - 1][1]}` + (r.n2 ? `\n\n${A.L.ui.moving}: ${r.mv.join(', ')}\n**${A.L.ui.becoming}: ${r.n2} · ${A.L.hex[r.n2 - 1][0]}.** ${A.L.hex[r.n2 - 1][1]}` : '\n\n' + A.L.ui.noMoving); }
      case 'money': { const w = pick(ritualsFor(m.phase, 'money')); return out + CH.money.replace('{aff}', pick(C.affirmations.money)).replace('{ritual}', w[1]).replace('{moon}', C.moonPhases[m.phase] + ': ' + C.moonAdvice[m.phase]); }
      case 'love': { const w = pick(ritualsFor(m.phase, 'love')); return out + CH.love.replace('{aff}', pick(C.affirmations.love)).replace('{ritual}', w[1]); }
      case 'feel': { const fw = CH.feelWords || CONTENT.en.chat.feelWords; const hk = Object.keys(fw).find(k => wordLangs(text).some(L => L.chat.feelWords[k][0].some(w => low.includes(w)))) || 'anxiety'; const hit = fw[hk];
        return out + hit[1] + '\n\n«' + pick(C.affirmations.calm) + '»'; }
      case 'chart': {
        if (!A.birth) return out + A.U.birthNeeded;
        const c = A.birthCalc(), b = BaZi.bazi(c.local, c.utc), ch = Astro.chart({ ...c.utc, lat: c.noTime ? null : A.birth.place.lat, lon: A.birth.place.lon });
        const [y, mo, d] = A.birth.date.split('-').map(Number), M = matrixCalc(y, mo, d), sg = i => A.L.signs[i][0];
        return out + `**${A.L.planets.sun[0]}: ${sg(ch.pos.sun.sign)}** — ${A.L.signs[ch.pos.sun.sign][1]}\n**${A.L.planets.moon[0]}: ${sg(ch.pos.moon.sign)}** — ${A.L.signs[ch.pos.moon.sign][1]}` +
          (ch.houses ? `\n**${A.L.ui.ascendant}: ${sg(Math.floor(ch.houses.asc / 30))}** — ${A.L.signs[Math.floor(ch.houses.asc / 30)][1]}` : '') +
          `\n\n**${A.L.animals[b.animal][0]} · ${A.L.elements[b.yearElement][0]}.** ${A.L.animals[b.animal][1]}\n**${A.L.ui.dayMaster}: ${BaZi.STEMS[b.dayMaster]}.** ${A.L.stems[b.dayMaster]}` +
          `\n\n**${C.matrixPos.E[0]}: ${M.E} — ${arcName(M.E)}.** ${C.arcana[M.E][0]}\n**${C.matrixPos.personal[0]}: ${M.personal} — ${arcName(M.personal)}.** ${C.arcana[M.personal][0]}`;
      }
      case 'ts': { const keys = [['важн', 'важлив', 'import', 'wicht'], ['маятн', 'pendul', 'pendel'], ['слайд', 'slide', 'zieldia'], ['цел', 'ціль', 'мета', 'мету', 'goal', 'ziel'], ['неудач', 'невдач', 'fail', 'плох', 'scheiter'], ['фрейл', 'frail', 'freiling', 'люд', 'people'], ['зеркал', 'дзеркал', 'mirror', 'spiegel'], ['намерен', 'намір', 'intent', 'absicht'], ['сил', 'energ', 'устал', 'втом', 'tired', 'müde'], ['кос', 'braid', 'zopf', 'тафт', 'tufti'], ['автопилот', 'автопілот', 'autopilot', 'осознан', 'усвідом', 'aware', 'bewusst'], ['достоин', 'заслугов', 'deserve', 'verdien', 'позволя', 'дозвол', 'allow', 'erlaub']];
        let k = keys.findIndex(ks => ks.some(w => low.includes(w))); if (k < 0) k = Math.floor(Math.random() * C.ts.length);
        const p = C.ts[k]; return out + `**${p[0]}** (${p[1]})\n${p[2]}\n\n${p[3].map((s, i) => (i + 1) + ') ' + s).join('\n')}\n\n${U.when}: ${p[4]}`; }
      default: { if (window.KoiMindCard) return out + KoiMindCard(A); const d = A.drawCards(1)[0], c = A.DECK[d.idx];
        return out + (CH.general || CONTENT.en.chat.general) + `\n\n**${A.cardName(c)}${d.rev ? ' (' + U.reversed + ')' : ''}.** ${A.cardMeaning(c, d.rev)}\n\n«${pick(C.affirmations.self)}»\n\n${CH.askNext || ''}`; }
    }
  }
  function bubble(msg) {
    return `<div class="msg ${msg.role}">${msg.role === 'assistant' ? '<span class="av">明</span>' : ''}<div class="bb">${msg.imgs ? msg.imgs.map(u => `<img src="${esc(u)}" alt="">`).join('') : ''}${msg.img && !msg.imgs ? '<span class="note">🖼</span> ' : ''}${md(msg.text)}${msg.role === 'assistant' && msg.log && window.KoiReport ? KoiReport.button() : ''}</div></div>`;
  }
  function renderChat() {
    checkAI();
    const h = host('chat'), CH = A.C.chat, U = A.U;
    const log = chatLog();
    h.innerHTML = `<div class="sheet chat"><div class="chead"><div class="cav">明</div><div><h2>${esc(CH.name)}</h2><span class="cst">${esc(cht()[0])}</span></div><div class="sp"></div><button class="link" id="cClear">${esc(CH.clear || 'New')}</button></div>
      <div class="msgs" id="cMsgs">${bubble({ role: 'assistant', text: ai ? CH.welcome : CH.welcome.replace(/[^.!?\n]*(фото|photo|foto)[^.!?]*[.!?]/gi, '').trim() })}${log.map(m => bubble({ ...m, log: 1 })).join('')}</div>
      <div class="chips topics">${Object.entries(CH.topics).map(([k, v]) => `<button data-tp="${k}" class="${chatTopic === k ? 'on' : ''}">${esc(v)}</button>`).join('')}</div>
      <div class="prev" id="cPrev"></div>
      <div class="composer"><label class="cbtn" title="${esc(U.photo)}" ${ai ? '' : 'hidden'}><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13" r="3.4"/></svg><input type="file" id="cFile" accept="image/*" multiple hidden></label>
      <textarea id="cIn" rows="1" placeholder="${esc(CH.placeholder)}"></textarea><button class="cbtn send" id="cSend" aria-label="${esc(U.send)}"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><p class="note" id="offNote">${esc(cht()[ai ? 1 : 2])}</p></div>`;
    const msgs = $('#cMsgs', h), inp = $('#cIn', h);
    const scroll = () => { msgs.scrollTop = msgs.scrollHeight; };
    if (log.length) setTimeout(scroll, 30);
    $$('.topics button', h).forEach(b => b.onclick = () => { chatTopic = b.dataset.tp; $$('.topics button', h).forEach(x => x.classList.toggle('on', x === b)); inp.focus(); });
    $('#cClear', h).onclick = () => { saveLog([]); pendingImgs = []; renderChat(); };
    inp.oninput = () => { inp.style.height = 'auto'; inp.style.height = Math.min(140, inp.scrollHeight) + 'px'; };
    inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); send(); } };
    $('#cFile', h).onchange = async e => {
      for (const f of [...e.target.files].slice(0, 3)) pendingImgs.push(await shrink(f));
      e.target.value = ''; drawPrev();
    };
    const drawPrev = () => { const p = $('#cPrev', h); p.innerHTML = pendingImgs.map((x, i) => `<span><img src="${x.url}" alt=""><button data-i="${i}">×</button></span>`).join(''); $$('button', p).forEach(b => b.onclick = () => { pendingImgs.splice(+b.dataset.i, 1); drawPrev(); }); };
    drawPrev();
    $('#cSend', h).onclick = send;
    async function send() {
      const text = inp.value.trim(); if ((!text && !pendingImgs.length) || busy) return;
      busy = true; inp.value = ''; inp.style.height = 'auto';
      const imgs = pendingImgs; pendingImgs = []; drawPrev();
      const log = chatLog();
      const um = { role: 'user', text: text || '🖼', img: imgs.length > 0 };
      log.push(um); saveLog(log);
      msgs.insertAdjacentHTML('beforeend', bubble({ ...um, imgs: imgs.map(x => x.url) }));
      msgs.insertAdjacentHTML('beforeend', `<div class="msg assistant typing"><span class="av">明</span><div class="bb">${window.koiSpin ? koiSpin(26) : ''} ${esc(A.C.chat.thinking || '')}</div></div>`);
      scroll();
      const tb = msgs.lastElementChild.querySelector('.bb');
      let reply = '';
      if (ai) {
        try {
          const hist = log.slice(-16).map(x => ({ role: x.role, content: x.text + (x.img ? ' [photo attached]' : '') }));
          while (hist.length && hist[0].role !== 'user') hist.shift();
          const fixed = []; for (const m of hist) { if (fixed.length && fixed[fixed.length - 1].role === m.role) fixed[fixed.length - 1].content += '\n\n' + m.content; else fixed.push({ ...m }); }
          fixed[0].content = sysPrompt() + '\n\n---\nUser message:\n' + fixed[0].content;
          const opts = { cache: false, tools: toolsFor(), onText: ({ text }) => { tb.innerHTML = md(text); scroll(); } };
          if (imgs.length) { try { const lim = await ai.limits(); if (lim && lim.images) opts.images = imgs.map(x => x.blob); } catch (e) { } }
          const r = await ai(fixed, opts);
          reply = r.text;
        } catch (e) {
          if (e && e.code === 'not_granted') { ai = null; updateStatus(); }
          reply = (e && e.text) || offlineReply(text, imgs.length > 0);
        }
      } else {
        await new Promise(r => setTimeout(r, 700 + Math.random() * 600));
        reply = offlineReply(text, imgs.length > 0);
      }
      msgs.lastElementChild.classList.remove('typing'); tb.innerHTML = md(reply) + (window.KoiReport ? KoiReport.button() : '');
      const l2 = chatLog(); l2.push({ role: 'assistant', text: reply }); saveLog(l2);
      busy = false; const mt = tb.closest('.msg'); msgs.scrollTop = Math.max(0, mt.offsetTop - 8); /* the answer is read from its beginning */
    }
  }
  function shrink(file) {
    return new Promise(res => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, 1024 / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(b => res({ blob: b, url: c.toDataURL('image/jpeg', 0.6) }), 'image/jpeg', 0.85);
      };
      img.onerror = () => res({ blob: file, url: '' });
      img.src = url;
    });
  }

  EXT.push({
    init(api) { A = api; },
    views: { chat: () => renderChat(), matrix: () => renderMatrix(), runes: () => renderRunes(), dreams: () => renderDreams(), ts: () => renderTs(), med: () => renderMed(), aff: () => renderAff(), witch: () => renderWitch(), minerals: () => renderMinerals() },
    onShow(v, prev) {
      if (!A) return;
      if (prev === 'med' && v !== 'med') { stopMed(); renderMed(); }
      if (v === 'chat') {
        const pf = A.store.get('chatPrefill', null);
        if (pf) { A.store.set('chatPrefill', null); chatTopic = pf.topic || chatTopic; renderChat(); const i = $('#cIn'); if (i) { i.value = pf.text; i.dispatchEvent(new Event('input')); i.focus(); } }
        const m = $('#cMsgs'); if (m && chatLog().length) m.scrollTop = m.scrollHeight;
      }
    }
  });
  window.KoiExtTest = { matrixCalc, interpretDream: (t) => interpretDream(t, false), offlineReply: (t) => offlineReply(t, false), setTopic: t => chatTopic = t };
})();
