/* "Report this answer": Google Play asks for a way to flag an answer of Ming Xin without leaving the app.
   Nothing leaves the device until the person taps "Send"; then this one question and answer go to our mailbox. */
(function () {
  const TO = 'service@koioracle.com';
  const T = {
    ru: ['Пожаловаться на ответ', 'Отправить этот вопрос и ответ команде Koi Oracle?', 'Отправить', 'Отмена', 'Спасибо, мы посмотрим.', 'Не отправилось. Напиши нам: '],
    uk: ['Поскаржитися на відповідь', 'Надіслати це питання й відповідь команді Koi Oracle?', 'Надіслати', 'Скасувати', 'Дякуємо, ми подивимося.', 'Не надіслалося. Напиши нам: '],
    en: ['Report this answer', 'Send this question and answer to the Koi Oracle team?', 'Send', 'Cancel', 'Thank you, we will look at it.', 'It was not sent. Write to us: '],
    de: ['Antwort melden', 'Diese Frage und Antwort an das Koi-Oracle-Team senden?', 'Senden', 'Abbrechen', 'Danke, wir sehen uns das an.', 'Nicht gesendet. Schreib uns: '],
    es: ['Denunciar esta respuesta', '¿Enviar esta pregunta y respuesta al equipo de Koi Oracle?', 'Enviar', 'Cancelar', 'Gracias, lo revisaremos.', 'No se ha enviado. Escríbenos: '],
    it: ['Segnala questa risposta', 'Inviare questa domanda e la risposta al team di Koi Oracle?', 'Invia', 'Annulla', 'Grazie, la esamineremo.', 'Non inviata. Scrivici: ']
  };
  const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lang = () => { const l = (document.documentElement.lang || 'en').slice(0, 2); return T[l] ? l : 'en'; };
  window.KoiReport = { button: () => `<button type="button" class="rpt" data-rpt>${esc(T[lang()][0])}</button>` };
  document.addEventListener('click', async (e) => {
    const b = e.target.closest && e.target.closest('[data-rpt],[data-rptyes],[data-rptno]'); if (!b) return;
    const msg = b.closest('.msg'), s = T[lang()]; if (!msg) return;
    if (b.hasAttribute('data-rpt')) { b.outerHTML = `<span class="rptq" role="group">${esc(s[1])} <button type="button" data-rptyes>${esc(s[2])}</button> <button type="button" data-rptno>${esc(s[3])}</button></span>`; const n = msg.querySelector('.rptq'); if (n && n.scrollIntoView) n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
    const q = msg.querySelector('.rptq'); if (b.hasAttribute('data-rptno')) { q.outerHTML = window.KoiReport.button(); return; }
    const C = window.KOI_EMAIL; let p = msg.previousElementSibling; while (p && !p.classList.contains('user')) p = p.previousElementSibling;
    const a = msg.querySelector('.bb').cloneNode(true); a.querySelectorAll('.rpt,.rptq').forEach((n) => n.remove());
    b.disabled = true;
    try {
      const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ service_id: C.service, template_id: C.template, user_id: C.publicKey, template_params: { to_email: TO, to_name: 'Koi Oracle', subject: '[Report] Ming Xin (' + lang() + ')', html: '<h3>Question</h3><p>' + esc(p ? p.innerText : '-') + '</p><h3>Answer</h3><p>' + esc(a.innerText).replace(/\n/g, '<br>') + '</p>' } }) });
      if (!r.ok) throw new Error(r.status); q.textContent = s[4];
    } catch (x) { q.textContent = s[5] + TO; }
  });
})();
