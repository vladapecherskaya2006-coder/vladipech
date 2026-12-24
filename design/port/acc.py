import re
s=open('js/v13.js').read()
def r(a,b,n=1):
    global s
    assert a in s,a[:90]; s=s.replace(a,b,n)
i=s.index("  const socialRows = s => `");j=s.index("  function bindSocial(host)")
s=s[:i]+r'''  const ACC = {
    ru: { t: 'Аккаунт', name: 'Имя', date: 'Дата рождения', time: 'Время рождения', city: 'Город рождения', mail: 'Почта', edit: 'Изменить данные', none: 'не указано', gift: 'Подписка и подарок', free: 'Бесплатный план', freeS: 'Что откроет Premium', code: 'Код −10\u00a0% в магазине', con: 'Связаться с нами', c1: 'Вопросы о приложении', c2: 'Заказы и магазин', year: 'год', del: 'Удалить аккаунт', soon: 'Все разделы сейчас бесплатны' },
    uk: { t: 'Акаунт', name: 'Ім’я', date: 'Дата народження', time: 'Час народження', city: 'Місто народження', mail: 'Пошта', edit: 'Змінити дані', none: 'не вказано', gift: 'Підписка й подарунок', free: 'Безкоштовний план', freeS: 'Що відкриє Premium', code: 'Код −10\u00a0% у магазині', con: 'Зв’язатися з нами', c1: 'Питання про застосунок', c2: 'Замовлення й магазин', year: 'рік', del: 'Видалити акаунт', soon: 'Усі розділи зараз безкоштовні' },
    de: { t: 'Konto', name: 'Name', date: 'Geburtsdatum', time: 'Geburtszeit', city: 'Geburtsort', mail: 'E-Mail', edit: 'Daten ändern', none: 'nicht angegeben', gift: 'Abo und Geschenk', free: 'Kostenloser Plan', freeS: 'Was Premium öffnet', code: '−10\u00a0% im Shop', con: 'Kontakt', c1: 'Fragen zur App', c2: 'Bestellungen und Shop', year: 'Jahr', del: 'Konto löschen', soon: 'Zurzeit sind alle Bereiche kostenlos' },
    en: { t: 'Account', name: 'Name', date: 'Date of birth', time: 'Time of birth', city: 'Place of birth', mail: 'E-mail', edit: 'Edit my details', none: 'not given', gift: 'Subscription and gift', free: 'Free plan', freeS: 'What Premium opens', code: '−10% shop code', con: 'Contact us', c1: 'Questions about the app', c2: 'Orders and shop', year: 'year', del: 'Delete account', soon: 'All sections are free right now' },
    es: { t: 'Cuenta', name: 'Nombre', date: 'Fecha de nacimiento', time: 'Hora de nacimiento', city: 'Lugar de nacimiento', mail: 'Correo', edit: 'Cambiar mis datos', none: 'sin indicar', gift: 'Suscripción y regalo', free: 'Plan gratuito', freeS: 'Qué incluye Premium', code: 'Código −10\u00a0% en la tienda', con: 'Contacto', c1: 'Preguntas sobre la app', c2: 'Pedidos y tienda', year: 'año', del: 'Eliminar la cuenta', soon: 'Ahora todas las secciones son gratis' },
    it: { t: 'Account', name: 'Nome', date: 'Data di nascita', time: 'Ora di nascita', city: 'Luogo di nascita', mail: 'E-mail', edit: 'Modifica i dati', none: 'non indicato', gift: 'Abbonamento e regalo', free: 'Piano gratuito', freeS: 'Cosa apre Premium', code: 'Codice −10% nel negozio', con: 'Contatti', c1: 'Domande sull’app', c2: 'Ordini e negozio', year: 'anno', del: 'Elimina l’account', soon: 'Ora tutte le sezioni sono gratuite' }
  };
  const AC = () => ACC[lang()] || ACC.en;
  const CHEV = '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const IC = {
    ig: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.6" cy="7.4" r=".6" fill="currentColor"/></svg>',
    mail: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/></svg>',
    share: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/></svg>',
    star: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 4l2.4 5 5.6.8-4 3.9.9 5.5L12 16.6 7.1 19.2l.9-5.5-4-3.9 5.6-.8z"/></svg>'
  };
  const conRow = (tag, ic, a, b) => `<${tag}><span class="cic">${IC[ic]}</span><span><small>${esc(a)}</small><b>${esc(b)}</b></span>${CHEV}</${tag.split(' ')[0]}>`;
  const socialRows = s => conRow('a class="crow" href="https://www.instagram.com/koioracle.shop/" target="_blank" rel="noopener"', 'ig', 'Instagram', '@koioracle.shop')
    + conRow('a class="crow" href="mailto:koioracle774@gmail.com"', 'mail', AC().c1, 'koioracle774@gmail.com')
    + conRow('a class="crow" href="mailto:service@koioracle.com"', 'mail', AC().c2, 'service@koioracle.com')
    + conRow('button class="crow" type="button" data-share', 'share', 'Koi Oracle', s.share)
    + conRow('button class="crow" type="button" data-rate', 'star', get('rating', 0) ? '★'.repeat(get('rating', 0)) : 'Koi Oracle', s.rate);
'''+s[j:]
i=s.index("    const tiles = sg ? [");j=s.index("    if (window.KoiOnb && KoiOnb.bindGift) KoiOnb.bindGift(host);",i)
s=s[:i]+r'''    const a = AC(), b = A.birth, dm = x => x ? x.split('-').reverse().join('.') : '';
    const bd = (b && b.date) || u.birthDate, bt = b ? b.time : u.birthTime, bp = b && b.place ? b.place.name : u.birthPlace ? u.birthPlace.name : '';
    let animal = sg ? sg.animal : null; if (animal == null && u.birthDate && window.KoiOnb) { try { const [y, m, d] = u.birthDate.split('-').map(Number); animal = KoiOnb.signNames(KoiOnb.signsOf(y, m, d), lang()).animal; } catch (e) { } } else if (animal != null) animal = Lx.animals[animal][0];
    let sun = sg ? Lx.signs[sg.sun][0] : ''; if (!sun && u.birthDate && window.KoiOnb) { try { const [y, m, d] = u.birthDate.split('-').map(Number); sun = KoiOnb.signNames(KoiOnb.signsOf(y, m, d), lang()).sign; } catch (e) { } }
    const line = (k, v) => `<div class="drow"><span>${esc(k)}</span><b>${esc(v || a.none)}</b></div>`;
    const tiles = sg ? [[s.sun, sun], [s.moon, sg.moon != null ? Lx.signs[sg.moon][0] : '?'], [s.lifePath, sg.path]] : null;
    const prem = window.KoiPremium;
    host.innerHTML = `<div class="sheet v13p acc28">
      <div class="ahead"><button class="v13avbtn" data-av aria-label="${esc(s.chooseAvatar)}">${get('avatar', null) ? avatarHTML('big') : '<span class="aseal">鲤</span>'}</button><div><h2 data-x="1">${esc(u.first ? (u.first + (u.last ? ' ' + u.last : '')) : u.name)}</h2><p>${esc([sun, animal].filter(Boolean).join(', '))}</p></div></div>
      <div class="dlist">${line(a.name, u.first || u.name)}${line(a.date, dm(bd))}${line(a.time, bt)}${line(a.city, bp)}${line(a.mail, u.email)}</div>
      <button class="btn ghost aedit" data-edit>${esc(a.edit)}</button>
      <form class="v13edit" hidden><label>${esc(a.name)}<input name="n" autocomplete="given-name" value="${esc(u.first || u.name)}"></label><label>${esc(a.mail)}<input name="e" type="email" autocomplete="email" value="${esc(u.email || '')}"></label>
        <div class="v13row"><button class="btn sm" type="submit">${esc(s.save)}</button><button class="btn ghost sm" type="button" data-cx>${esc(s.cancel)}</button></div></form><div id="abirth" hidden></div>
      ${tiles ? `<div class="tri28">${tiles.map(([k, v]) => `<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}</div>` : ''}
      <h3>${esc(s.language)}</h3><div class="chips alang">${[['ru', 'Русский'], ['en', 'English'], ['de', 'Deutsch'], ['uk', 'Українська'], ['es', 'Español'], ['it', 'Italiano']].map(([v, n]) => `<button type="button" data-al="${v}" class="${lang() === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      <h3>${esc(a.gift)}</h3>
      <button class="crow plain" type="button" data-plan><span><b>${esc(prem && prem.isPremium() ? 'Koi Premium' : a.free)}</b><small>${esc(prem && prem.enforced ? a.freeS : a.soon)}</small></span>${prem && prem.enforced ? CHEV : ''}</button>
      <button class="crow plain" type="button" data-code><span><small>${esc(a.code)}</small></span><b class="acode">KOIORACLE10</b></button>
      <h3>${esc(s.wrappedCta)}</h3>
      <button class="crow plain" type="button" data-wrapped><span><b>2026</b><small>${esc(s.wrappedSub)}</small></span>${CHEV}</button>
      <button class="crow plain" type="button" data-y27><span><b>${esc(s.y2027Cta)}</b><small>${esc(s.y2027Sub)}</small></span>${CHEV}</button>
      <button class="crow plain" type="button" data-go3="settings"><span><b>${esc(s.settings)}</b><small>${esc(s.widgets)}</small></span>${CHEV}</button>
      <h3>${esc(a.con)}</h3><div class="clist">${socialRows(s)}</div>
      <div class="v13legal">${['privacy', 'terms', 'imprint'].map((f, i) => `<a href="legal/${f}.html#${lang()}" target="_blank" rel="noopener">${esc((s.legal || [])[i] || f)}</a>`).join('')}</div>
      <div class="aout"><button class="link" data-out>${esc(s.logout)}</button><button class="link danger" data-del>${esc(a.del)}</button></div>
    </div>`;
    $$('[data-al]', host).forEach(x => x.onclick = () => { const sel = $('#lang'); sel.value = x.dataset.al; sel.dispatchEvent(new Event('change')); });
    $('[data-plan]', host).onclick = () => { if (prem && prem.enforced && !prem.isPremium()) prem.open(); };
    $('[data-code]', host).onclick = async () => { try { await navigator.clipboard.writeText('KOIORACLE10'); toast(s.copied); } catch (e) { } };
    const del = $('[data-del]', host); let armed = false;
    del.onclick = () => { if (!armed) { armed = true; del.textContent = s.confirmReset; return; } const keep = get('lang', null); Object.keys(localStorage).filter(k => k.startsWith('koi:')).forEach(k => localStorage.removeItem(k)); if (keep) set('lang', keep); location.reload(); };
'''+s[j:]
i=s.index("    $('[data-edit]', host).onclick = () => { form.hidden");j=s.index("\n",i)
s=s[:i]+"$('[data-edit]', host).onclick = () => { form.hidden = !form.hidden; $('.dlist', host).hidden = !form.hidden; const h = $('#abirth', host); h.hidden = form.hidden; if (!form.hidden && !h.firstChild) A.birthForm(h, () => { const w = get('user', {}), z = A.birth; set('user', { ...w, birthDate: z.date, birthTime: z.time, birthPlace: z.place }); A.renderAll(); }); };"+s[j:]
r("$('[data-cx]', host).onclick = () => { form.hidden = true; };","$('[data-cx]', host).onclick = () => { form.hidden = true; $('#abirth', host).hidden = true; $('.dlist', host).hidden = false; };")
i=s.index("    const pr = $('[data-prem]', host);");j=s.index("\n",i);s=s[:i]+s[j+1:]
open('js/v13.js','w').write(s)
u=open('js/ui13.js').read()
u=u.replace("widgetDefault: ['wrapped', 'moon', 'mooncal', 'card', 'y2027', 'rune', 'aff']","widgetDefault: ['moon', 'rune', 'aff']");open('js/ui13.js','w').write(u)
a=open('js/app.js').read()
x="KoiShop.home({ lang, hello:";assert x in a;a=a.replace(x,"KoiShop.home({ lang, drawn: !!dc, hello:")
x='<span class="lb">${esc(U.sec[id][0])}</span>';assert x in a;a=a.replace(x,'<span class="lb">${esc((U.navShort || {})[id] || U.sec[id][0])}</span>',1)
open('js/app.js','w').write(a)
