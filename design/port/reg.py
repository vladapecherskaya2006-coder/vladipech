import re
s=open('js/reg.js').read()
def r(a,b,n=1):
    global s
    assert a in s,a[:90]; s=s.replace(a,b,n)
r("  Object.keys(MAILS).forEach(l =>","""  /* wording of the new screens: e-mail first, then the code, then the date of birth */
  const NEW = {
    ru: { lead: 'Введи почту, и мы пришлём код', codeT: 'Письмо уже у тебя', codeL: 'Мы отправили шесть цифр на {email}. Введи их здесь или нажми кнопку в самом письме.', valid: 'Код действует 10 минут. Письма нет? Загляни в спам.', acc: 'Посмотреть аккаунт', cta: 'Открыть приложение', year: 'Год', sun: 'Солнце' },
    uk: { lead: 'Введи пошту, і ми надішлемо код', codeT: 'Лист уже в тебе', codeL: 'Ми надіслали шість цифр на {email}. Введи їх тут або натисни кнопку в самому листі.', valid: 'Код дійсний 10 хвилин. Листа немає? Зазирни в спам.', acc: 'Переглянути акаунт', cta: 'Відкрити застосунок', year: 'Рік', sun: 'Сонце' },
    de: { lead: 'Gib deine E-Mail ein, wir senden dir einen Code', codeT: 'Post für dich', codeL: 'Wir haben sechs Ziffern an {email} geschickt. Gib sie hier ein oder tippe auf den Knopf in der E-Mail.', valid: 'Der Code gilt 10 Minuten. Keine E-Mail? Schau im Spam nach.', acc: 'Konto ansehen', cta: 'App öffnen', year: 'Jahr', sun: 'Sonne' },
    en: { lead: 'Enter your e-mail and we’ll send you a code', codeT: 'Your letter is here', codeL: 'We sent six digits to {email}. Enter them here or tap the button in the letter.', valid: 'The code is valid for 10 minutes. No letter? Check your spam.', acc: 'See my account', cta: 'Open the app', year: 'Year', sun: 'Sun' },
    es: { lead: 'Escribe tu correo y te enviaremos un código', codeT: 'Tu carta ya ha llegado', codeL: 'Hemos enviado seis cifras a {email}. Escríbelas aquí o pulsa el botón de la carta.', valid: 'El código es válido 10 minutos. ¿No ha llegado? Mira en el spam.', acc: 'Ver mi cuenta', cta: 'Abrir la app', year: 'Año', sun: 'Sol' },
    it: { lead: 'Scrivi la tua e-mail e ti invieremo un codice', codeT: 'La lettera è arrivata', codeL: 'Abbiamo inviato sei cifre a {email}. Scrivile qui o tocca il pulsante nella lettera.', valid: 'Il codice è valido 10 minuti. Non c’è? Guarda nello spam.', acc: 'Vedi il mio account', cta: 'Apri l’app', year: 'Anno', sun: 'Sole' }
  };
  Object.keys(MAILS).forEach(l =>""")
# ---- letters on warm paper
i=s.index("  const LBL = `font:");j=s.index("  const PRIV = {")
s=s[:i]+r'''  const LBL = `font:400 15px/1.5 ${SERIF};color:#8a251c;`;
  const RULE = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td height="1" style="height:1px;line-height:1px;font-size:1px;background-color:#b79f78;">&nbsp;</td></tr></table>`;
  const A28 = 'color:#8a251c;text-decoration:underline;';
  function shell(l, pre, inner) {
    return `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>Koi Oracle</title></head>
<body style="margin:0;padding:0;background-color:#ead9b8;" bgcolor="#ead9b8">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(pre)}${'&#847;&zwnj;&nbsp;'.repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ead9b8" style="background-color:#ead9b8;"><tr><td align="center" style="padding:24px 12px 40px;">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" bgcolor="#dfcca6" style="width:100%;max-width:560px;background-color:#dfcca6;border:1px dashed #b79f78;">
<tr><td style="padding:14px 14px 0;"><a href="${APP_URL}" target="_blank"><img src="${APP_URL}img/d/mail.jpg" width="532" alt="Koi Oracle" style="display:block;width:100%;height:auto;border:0;font:600 30px ${SERIF};color:#8a251c;text-align:center;"></a></td></tr>
${inner}
<tr><td style="padding:0 28px;">${RULE}</td></tr>
<tr><td align="center" style="padding:20px 28px 28px;font:400 15px/1.7 ${SERIF};color:#55423a;"><a href="https://www.instagram.com/koioracle.shop/" style="${A28}">@koioracle.shop</a><br><a href="mailto:koioracle774@gmail.com" style="${A28}">koioracle774@gmail.com</a><br><span style="font-size:13px;line-height:1.6;">${esc(R[l].mail.foot)}</span><br><a href="${APP_URL}legal/privacy.html#${l}" style="${A28}font-size:13px;">${esc(PRIV[l] || PRIV.en)}</a></td></tr>
</table></td></tr></table></body></html>`;
  }
  const BTN = (t, u) => `<table role="presentation" align="center" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" bgcolor="#8e2a20" style="background-color:#8e2a20;border-radius:6px;"><a href="${u}" target="_blank" style="display:block;padding:17px 20px;font:500 17px/1 ${SANS};color:#f3e4c4;text-decoration:none;">${t}</a></td></tr></table>`;
'''+s[j:]
r("const SERIF = \"'Cormorant Garamond',Georgia,'Times New Roman',serif\"","const SERIF = \"'EB Garamond',Garamond,Georgia,'Times New Roman',serif\"")
r("font:400 32px/1.25 ${SERIF};color:#f8ecda;","font:600 33px/1.2 'Cormorant Garamond',${SERIF};color:#2a1c17;")
r("margin:16px 0 0;font:400 16px/1.7 ${SANS};color:#d9c3b0;","margin:10px 0 0;font:400 18px/1.5 ${SERIF};color:#55423a;")
i=s.index("    const inner = `<tr><td align=\"center\" style=\"padding:14px 40px 0;\">${name ?");j=s.index("    return { subject: fmt(M.codeSubj",i)
s=s[:i]+r'''    const inner = `<tr><td align="center" style="padding:24px 28px 0;">${name ? `<div style="${LBL}">${esc(name)}</div>` : ''}${H1(esc(M.codeH))}${P(esc(M.codeP))}</td></tr>
<tr><td style="padding:20px 28px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" bgcolor="#ead9b8" style="background-color:#ead9b8;border-radius:6px;padding:20px 8px 20px 16px;font:600 42px/1 'Cormorant Garamond',${SERIF};letter-spacing:8px;color:#8a251c;white-space:nowrap;">${esc(code)}</td></tr></table></td></tr>
<tr><td style="padding:16px 28px 0;">${BTN(esc(NEW[l].cta), APP_URL + '?code=' + code)}</td></tr>
<tr><td align="center" style="padding:16px 32px 26px;font:400 15px/1.5 ${SERIF};color:#55423a;">${esc(M.codeNote)}</td></tr>`;
'''+s[j:]
i=s.index("      const cell = (g, a, b, c, br)");j=s.index("    return { subject: fmt(M.welSubj",i)
s=s[:i]+r'''      const cell = (a, b) => `<td width="50%" align="center" bgcolor="#ead9b8" style="width:50%;padding:14px 8px;background-color:#ead9b8;border-radius:6px;"><div style="${LBL}">${esc(a)}</div><div style="font:600 24px/1.2 'Cormorant Garamond',${SERIF};color:#2a1c17;">${esc(b)}</div></td>`;
      signs = `<tr><td style="padding:20px 28px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${cell(NEW[l].sun, n.sign)}<td width="8" style="width:8px;">&nbsp;</td>${cell(NEW[l].year, n.animal)}</tr></table></td></tr>`;
    }
    const list = M.tryList.map(x => `<div style="font:400 18px/1.4 ${SERIF};color:#2a1c17;padding:7px 0;">${esc(x)}</div>`).join('');
    const inner = `<tr><td align="center" style="padding:24px 28px 0;">${H1(esc(fmt(M.welH, { name })))}${P(esc(M.welP1))}</td></tr>${signs}
<tr><td style="padding:20px 28px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#6b1b15" style="background-color:#6b1b15;border-radius:6px;"><tr><td align="center" style="padding:24px 20px 26px;">
<div style="font:400 16px/1.5 ${SERIF};color:#ecc995;">${esc(GIFT[l].h)}</div><div style="font:600 54px/1.1 'Cormorant Garamond',${SERIF};color:#f3e4c4;margin:4px 0 6px;">&minus;10&nbsp;%</div><div style="font:400 17px/1.5 ${SERIF};color:#ecd8b2;">${esc(GIFT[l].p)}</div>
<table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:16px auto 12px;"><tr><td align="center" style="border:1px dashed #e0c08a;border-radius:6px;padding:14px 24px;font:500 18px/1 ${SANS};letter-spacing:1px;color:#f6e8c9;white-space:nowrap;">${esc(SHOP.code)}</td></tr></table>
<div style="font:400 15px/1.5 ${SERIF};color:#ecd8b2;">${esc(SHOP.open ? GIFT[l].open : GIFT[l].soon)}</div><div style="margin-top:12px;"><a href="${shopUrl(l)}" target="_blank" style="font:400 17px/1.5 ${SERIF};color:#f3e4c4;text-decoration:underline;">${esc(GIFT[l].shop)}</a></div></td></tr></table></td></tr>
<tr><td align="center" style="padding:24px 28px 0;"><div style="${LBL}margin:0 0 4px;">${esc(M.tryH)}</div>${list}</td></tr>
<tr><td style="padding:18px 28px 0;">${BTN(esc(M.cta), APP_URL)}</td></tr>
<tr><td align="center" style="padding:22px 28px 26px;font:400 17px/1.5 ${SERIF};color:#55423a;">${esc(M.bye)}<br>${esc(M.team)}</td></tr>`;
'''+s[j:]
# ---- flow: e-mail, code, about you, welcome
r("let el = null, step = 'lang', slide = 0,","let el = null, step = 'email',")
r("const FORM_STEPS = ['about', 'email', 'code'];","const FORM_STEPS = ['email', 'code', 'about'];")
i=s.index("  function topbar(showBack) {");j=s.index("  function regionOptions(sel) {")
s=s[:i]+r'''  function topbar(showBack) {
    const l = lang();
    return `<div class="rtop">${showBack ? `<button type="button" class="rback" data-back aria-label="${esc(T().back)}"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>` : '<span class="rch" aria-hidden="true">锦鲤神谕</span>'}
      <select class="rln" aria-label="${esc(T().langTitle)}">${LANGS.map(([c, n]) => `<option value="${c}" ${c === l ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></div>`;
  }
  const steps = () => mode === 'change' ? '' : `<p class="rstep">${esc(fmt(T().step, { a: FORM_STEPS.indexOf(step) + 1, b: 3 }))}</p>`;
  const bindTop = keep => { const x = $('.rln', el); if (x) x.onchange = () => { if (keep) keep(); setAppLang(x.value); render(); }; };
'''+s[j:]
i=s.index("  function regionOptions(sel) {");j=s.index("  function guessRegion()")
s=s[:i]+s[j:]
i=s.index("    const S = T(), O = ((window.UI2 || {})[lang()]");j=s.index("    if (step === 'about') return renderAbout();")
s=s[:i]+"    if (!draft.region) draft.region = guessRegion();\n"+s[j:]
# about
r("${topbar(true)}<form class=\"rwrap rfade rform\" novalidate autocomplete=\"on\">\n      <h1>${esc(S.aboutTitle)}</h1>${b.note ? `<p class=\"rnote\">✓ ${esc(b.note)}</p>` : `<p class=\"rlead\">${esc(S.aboutLead)}</p>`}","${topbar(false)}<form class=\"rwrap rfade rform\" novalidate autocomplete=\"on\">\n      ${steps()}<h1>${esc(S.aboutTitle)}</h1><p class=\"rlead\">${esc(S.aboutLead)}</p>")
r('''      <div class="rerr" id="rErr" role="alert"></div>
      <button class="btn rbtn" type="submit">${esc(S.cont)} →</button></form>`;''','''      <label class="rcheck"><input type="checkbox" id="rOk" ${b.ok ? 'checked' : ''}><span>${esc(S.consent)}</span></label>
      <div class="rerr" id="rErr" role="alert"></div>
      <button class="btn rbtn" type="submit">${esc(S.cont)}</button></form>`;
    bindTop(() => keepAbout());''')
i=s.index("    $('[data-back]', el).onclick = () => { keepAbout();");j=s.index("\n",i);s=s[:i]+s[j+1:]
r("      if (draft.verifiedEmail) return finish(draft.verifiedEmail);","      if (!draft.ok) { err.textContent = S.errConsent; return; }\n      if (draft.verifiedEmail) return finish(draft.verifiedEmail);")
r("    function keepAbout() {","    function keepAbout() {\n      draft.ok = $('#rOk', el).checked;")
# email
i=s.index("    el.innerHTML = `${topbar(mode !== 'change')}<form");j=s.index("    const inp = $('#rMail', el), ty",i)
s=s[:i]+r'''    el.innerHTML = `${topbar(false)}<form class="rwrap rfade rform low" novalidate>
      <h1 class="big">Koi Oracle</h1><p class="rlead c">${esc(NEW[lang()].lead)}</p>
      <label class="rfield"><span>${esc(S.email)}</span><input id="rMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="${esc(S.emailPh)}" value="${esc(draft.email || '')}"></label>
      <button type="button" class="rtypo" id="rTypo" hidden></button>
      <div class="rerr" id="rErr" role="alert"></div>
      <button class="btn rbtn" type="submit" id="rSend">${esc(S.cont)}</button>
      <p class="rpriv">${esc(S.privacy)} <a href="legal/privacy.html#${lang()}" target="_blank" rel="noopener">${esc(PRIV[lang()] || PRIV.en)}</a></p></form>`;
    bindTop(() => { draft.email = $('#rMail', el).value.trim(); });
'''+s[j:]
i=s.index("    const bk = $('[data-back]', el); if (bk) bk.onclick = () => { draft.email");j=s.index("\n",i);s=s[:i]+s[j+1:]
i=s.index("      const ok = $('#rOk', el); if (ok) { draft.ok = ok.checked;");j=s.index("\n",i);s=s[:i]+s[j+1:]
r("btn.textContent = (mode === 'login' ? S.loginBtn : S.sendCode) + ' →';","btn.textContent = S.cont;")
# pend is kept so that the button in the letter works in the same browser
r("    mailDown = false;\n","    set('pend', pend); mailDown = false;\n")
r("mailDown = true; pend = null;","mailDown = true; pend = null; localStorage.removeItem('koi:pend');")
r("const email = pend.email; pend = null;","const email = pend.email; pend = null; localStorage.removeItem('koi:pend');")
# code
i=s.index("    el.innerHTML = `${topbar(true)}<form class=\"rwrap rfade rform\" novalidate>\n      <div class=\"rseal\">印");j=s.index("    const inp = $('#rCode', el), cells",i)
s=s[:i]+r'''    const N = NEW[lang()];
    el.innerHTML = `${topbar(true)}<form class="rwrap rfade rform" novalidate>
      <h1>${esc(N.codeT)}</h1><p class="rlead">${fmt(esc(N.codeL), { email: `<b>${esc(pend.email)}</b>` })}</p>
      <div class="rcode" id="rCodeBox">${[...Array(6)].map(() => '<i></i>').join('')}<input id="rCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" aria-label="${esc(S.codeTitle)}"></div>
      <p class="rhint">${esc(N.valid)}</p><div class="rerr" id="rErr" role="alert"></div>
      <button class="btn rbtn" type="submit" id="rVer">${esc(S.welBtn)}</button>
      <div class="rlinks"><button type="button" class="link" id="rRe"></button><button type="button" class="link" id="rChg">${esc(S.changeMail)}</button></div></form>`;
    bindTop();
'''+s[j:]
r("      mode = 'signup'; draft.email = email; draft.verifiedEmail = email; draft.note = T().noProfile; step = 'about'; render(); return;","      mode = 'signup'; draft.email = email; draft.verifiedEmail = email; step = 'about'; render(); return;")
# welcome
i=s.index("    let sig = '';\n    if (u.birthDate)");j=s.index("    bindGift(el);\n    const nb",i)
s=s[:i]+r'''    let sig = ''; const N = NEW[l];
    if (u.birthDate) { const [y, m, d] = u.birthDate.split('-').map(Number), n = signNames(signsOf(y, m, d), l); sig = `<div class="tri28 two"><div><small>${esc(N.sun)}</small><b>${esc(n.sign)}</b></div><div><small>${esc(N.year)}</small><b>${esc(n.animal)}</b></div></div>`; }
    const showNotif = 'Notification' in window && Notification.permission === 'default';
    el.innerHTML = `${topbar(false)}<div class="rwrap rfade rwel"><h1>${esc(fmt(R[l].mail.welSubj, { name: u.first || u.name }))}</h1>
      <p class="rlead">${mailDown ? esc(S.welNoMail) : fmt(esc(S.welText), { email: `<b>${esc(u.email)}</b>` })}</p>${sig}
      ${giftCard()}
      <button class="btn rbtn" id="rGo">${esc(S.welBtn)}</button><button class="btn ghost rbtn2" id="rAcc">${esc(N.acc)}</button>
      ${showNotif ? `<button class="link rnotif" id="rNot">${esc(S.notif)}</button>` : ''}</div>`;
    bindTop(); $('#rAcc', el).onclick = () => { close(); window.dispatchEvent(new Event('koi:user')); if (window.__koi) window.__koi.go('profile'); };
'''+s[j:]
# gift card like the design
i=s.index("    return `<div class=\"rgift\">");j=s.index("  function bindGift",i)
s=s[:i]+r'''    return `<div class="rgift"><small>${esc(g.h)}</small><div class="rgrow"><strong>−10${l === 'en' || l === 'it' ? '' : '\u00a0'}%</strong><p>${esc(g.p)}</p></div>
      <button type="button" class="rgcode" data-gcopy><b>${esc(SHOP.code)}</b><span>${esc(g.copy)}</span></button>
      <p class="rgn">${esc(SHOP.open ? g.open : g.soon)}</p>${SHOP.open ? `<a class="rgshop" href="${shopUrl(l)}" target="_blank" rel="noopener">${esc(g.shop)}</a>` : ''}</div>`;
  }
'''+s[j:]
# open
i=s.index("  function open(at) {");j=s.index("  function changeEmail(")
s=s[:i]+r'''  /* one door for everybody: a known e-mail opens the profile, a new one goes on to the date of birth */
  function open(at) {
    const u = get('user', null);
    mode = at === 'about' && u ? 'signup' : 'login'; onDone = null; ensure();
    draft = u ? { first: u.first || u.name, last: u.last, email: u.email, region: u.region, ok: true } : {};
    if (at === 'about' && u) { step = 'about'; draft.verifiedEmail = u.email; mailDown = !u.verified; return render(); }
    step = 'email'; const c = (location.search.match(/[?&]code=(\d{6})\b/) || [])[1], p = get('pend', null);
    if (c) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { } }
    if (p && p.exp > Date.now()) { pend = p; step = 'code'; render(); if (c) { const i = $('#rCode', el); i.value = c; i.oninput(); } return; }
    render();
  }
'''+s[j:]
r("KoiOnb = { open,","KoiOnb = { shop: SHOP, open,")
s=re.sub(r"\n   Without EmailJS keys[^\n]*",'*/' if False else "\n   Without a mail service people get in without a code; a code is never shown on screen. */",s,1)
open('js/reg.js','w').write(s)
