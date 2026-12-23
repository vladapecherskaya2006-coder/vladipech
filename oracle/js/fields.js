/* Koi Oracle — free-typing date and time fields.
   Date: ДД.ММ.ГГГГ, time: ЧЧ:ММ (24 h). The person types digits freely ("13", "1330", "13.30", "9:5"),
   separators are added by themselves, deleting works normally, nothing ever turns 13 into 0 or 3. */
(function () {
  const pad = n => String(n).padStart(2, '0');

  /* ---------- formatting while typing ---------- */
  function fmtDate(raw) {
    const seg = ['', '', ''], max = [2, 2, 4]; let i = 0;
    for (const ch of String(raw)) {
      if (/\d/.test(ch)) {
        if (seg[i].length >= max[i]) { if (i === 2) break; i++; }
        seg[i] += ch;
        if (i === 0 && seg[0].length === 1 && +ch > 3) { seg[0] = '0' + ch; }
        if (i === 1 && seg[1].length === 1 && +ch > 1) { seg[1] = '0' + ch; }
      } else if (seg[i] && i < 2) {           // typed separator: "3." -> "03."
        if (seg[i].length === 1) seg[i] = '0' + seg[i];
        i++;
      }
    }
    let out = seg[0];
    if (seg[0].length === 2) out += '.' + seg[1];
    if (seg[1].length === 2) out += '.' + seg[2];
    return out;
  }
  function fmtTime(raw) {
    const seg = ['', '']; let i = 0;
    for (const ch of String(raw)) {
      if (/\d/.test(ch)) {
        if (seg[i].length >= 2) { if (i === 1) break; i++; }
        if (i === 0 && seg[0].length === 1 && +(seg[0] + ch) > 23) { seg[0] = '0' + seg[0]; i = 1; }
        seg[i] += ch;
        if (i === 0 && seg[0].length === 1 && +ch > 2) seg[0] = '0' + ch;
        if (i === 1 && seg[1].length === 1 && +ch > 5) seg[1] = '0' + ch;
      } else if (seg[i] && i === 0) {
        if (seg[0].length === 1) seg[0] = '0' + seg[0];
        i = 1;
      }
    }
    let out = seg[0];
    if (seg[0].length === 2) out += ':' + seg[1];
    return out;
  }

  /* ---------- parsing ---------- */
  function parseDate(str) {
    const s = String(str || '').trim().replace(/\D+$/, '');
    let m = s.match(/^(\d{1,2})\D+(\d{1,2})\D+(\d{4})$/) || s.replace(/\D/g, '').match(/^(\d{2})(\d{2})(\d{4})$/);
    if (!m) return null;
    const d = +m[1], mo = +m[2], y = +m[3];
    if (y < 1000 || y > 2100 || mo < 1 || mo > 12 || d < 1) return null;
    const dt = new Date(Date.UTC(2000, mo - 1, d)); dt.setUTCFullYear(y);
    return dt.getUTCDate() === d && dt.getUTCMonth() === mo - 1 ? { d, m: mo, y, iso: `${y}-${pad(mo)}-${pad(d)}` } : null;
  }
  function parseTime(str) {
    const s = String(str || '').trim().replace(/\D+$/, ''); if (!s) return null;
    let m = s.match(/^(\d{1,2})\D+(\d{1,2})$/) || s.match(/^(\d{1,2})$/) || s.match(/^(\d{2})(\d{2})$/) || s.match(/^(\d)(\d{2})$/);
    if (!m) return null;
    const h = +m[1], mi = m[2] != null ? +m[2] : 0;
    if (h > 23 || mi > 59) return null;
    return { h, mi, hhmm: `${pad(h)}:${pad(mi)}` };
  }

  /* ---------- binding ---------- */
  function bind(el, fmt, finalize) {
    el.setAttribute('inputmode', 'numeric'); el.setAttribute('autocomplete', el.getAttribute('autocomplete') || 'off');
    el.setAttribute('spellcheck', 'false');
    let deleting = false;
    el.addEventListener('beforeinput', e => { deleting = /^delete/.test(e.inputType || ''); });
    el.addEventListener('keydown', e => { if (e.key === 'Backspace' || e.key === 'Delete') deleting = true; });
    el.addEventListener('input', () => {
      const atEnd = el.selectionStart === el.value.length;
      if (deleting) { el.value = el.value.replace(/[^\d.:\s/-]/g, ''); deleting = false; }
      else if (atEnd) { const v = fmt(el.value); if (v !== el.value) el.value = v; }
      el.classList.remove('kf-bad');
      el.dispatchEvent(new CustomEvent('kf:change', { bubbles: true }));
    });
    el.addEventListener('blur', () => { const v = finalize(el.value); if (v != null && v !== el.value) { el.value = v; el.dispatchEvent(new CustomEvent('kf:change', { bubbles: true })); } });
    el.addEventListener('paste', () => setTimeout(() => { const v = finalize(el.value); if (v != null) el.value = v; el.dispatchEvent(new CustomEvent('kf:change', { bubbles: true })); }, 0));
    return el;
  }
  const date = el => bind(el, fmtDate, v => { const p = parseDate(v); return p ? `${pad(p.d)}.${pad(p.m)}.${p.y}` : null; });
  const time = el => bind(el, fmtTime, v => { const p = parseTime(v); return p ? p.hhmm : null; });
  const showDate = iso => { if (!iso) return ''; const [y, m, d] = iso.split('-'); return `${d}.${m}.${y}`; };

  const PH = {
    ru: { date: 'ДД.ММ.ГГГГ', time: 'ЧЧ:ММ', dHint: 'Например, 13.03.1995', tHint: '24 часа, например 13:30', errTime: 'Время — от 00:00 до 23:59, например 13:30.', errDate: 'Напиши дату полностью: день.месяц.год, например 13.03.1995.' },
    uk: { date: 'ДД.ММ.РРРР', time: 'ГГ:ХХ', dHint: 'Наприклад, 13.03.1995', tHint: '24 години, наприклад 13:30', errTime: 'Час — від 00:00 до 23:59, наприклад 13:30.', errDate: 'Напиши дату повністю: день.місяць.рік, наприклад 13.03.1995.' },
    de: { date: 'TT.MM.JJJJ', time: 'HH:MM', dHint: 'Zum Beispiel 13.03.1995', tHint: '24 Stunden, z. B. 13:30', errTime: 'Uhrzeit von 00:00 bis 23:59, z. B. 13:30.', errDate: 'Schreib das volle Datum: Tag.Monat.Jahr, z. B. 13.03.1995.' },
    es: { date: 'DD.MM.AAAA', time: 'HH:MM', dHint: 'Por ejemplo, 13.03.1995', tHint: '24 horas, p. ej. 13:30', errTime: 'Hora de 00:00 a 23:59, p. ej. 13:30.', errDate: 'Escribe la fecha completa: día.mes.año, p. ej. 13.03.1995.' }, it: { date: 'GG.MM.AAAA', time: 'OO:MM', dHint: 'Per esempio 13.03.1995', tHint: '24 ore, es. 13:30', errTime: 'Ora da 00:00 a 23:59, es. 13:30.', errDate: 'Scrivi la data completa: giorno.mese.anno, es. 13.03.1995.' }, en: { date: 'DD.MM.YYYY', time: 'HH:MM', dHint: 'For example 13.03.1995', tHint: '24-hour, e.g. 13:30', errTime: 'Time from 00:00 to 23:59, e.g. 13:30.', errDate: 'Write the full date: day.month.year, e.g. 13.03.1995.' }
  };
  const ph = l => PH[l] || PH.en;

  window.KoiFields = { date, time, parseDate, parseTime, fmtDate, fmtTime, showDate, ph };
})();
