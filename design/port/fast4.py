exec(open('/home/claude/port/fast.py').read().split("s=open(R+'js/koifx.js')")[0])
ed('js/app.js',[("hello: user ? U.onb.hello.replace('{name}', user.name) : ''","hello: KoiShop.hello(lang, user && user.name)"),
("new MutationObserver(later).observe(document.body","new MutationObserver(ms => { if (ms.some(m => m.type === 'childList' || !/^(CANVAS|VIDEO|IMG|INPUT)$/.test(m.target.tagName))) later(); }).observe(document.body"),
])
ed('js/app2.js',[("  function openMedItem(id) {","  window.KoiMeds = { list: () => (A ? medLib() : []), min: m => medMin(m), open(id) { medTab = 'listen'; A.go('med'); const b = $(`.view[data-v=\"med\"] [data-mid=\"${id}\"]`); if (b) b.click(); } };\n  function openMedItem(id) {")])
ed('js/shop.js',[
("  let A = null;","""  /* the greeting knows the time of day and the Chinese double hour */
  const HI = {
    ru: { h: ['Доброй ночи', 'Доброе утро', 'Добрый день', 'Добрый вечер'], z: 'Сейчас час {a}', a: ['Крысы', 'Быка', 'Тигра', 'Кролика', 'Дракона', 'Змеи', 'Лошади', 'Козы', 'Обезьяны', 'Петуха', 'Собаки', 'Свиньи'], m: ['Перед сном', 'Начать день', 'Минута тишины', 'Отпустить день'], min: 'мин', b: 'Слушать' },
    uk: { h: ['Доброї ночі', 'Доброго ранку', 'Добрий день', 'Добрий вечір'], z: 'Зараз година {a}', a: ['Щура', 'Бика', 'Тигра', 'Кролика', 'Дракона', 'Змії', 'Коня', 'Кози', 'Мавпи', 'Півня', 'Собаки', 'Свині'], m: ['Перед сном', 'Почати день', 'Хвилина тиші', 'Відпустити день'], min: 'хв', b: 'Слухати' },
    de: { h: ['Gute Nacht', 'Guten Morgen', 'Guten Tag', 'Guten Abend'], z: 'Es ist die Stunde {a}', a: ['der Ratte', 'des Büffels', 'des Tigers', 'des Hasen', 'des Drachen', 'der Schlange', 'des Pferdes', 'der Ziege', 'des Affen', 'des Hahns', 'des Hundes', 'des Schweins'], m: ['Vor dem Schlafen', 'In den Tag starten', 'Eine Minute Stille', 'Den Tag loslassen'], min: 'Min', b: 'Anhören' },
    en: { h: ['Good night', 'Good morning', 'Good afternoon', 'Good evening'], z: 'It is the hour of the {a}', a: ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'], m: ['Before sleep', 'Start the day', 'A minute of quiet', 'Let the day go'], min: 'min', b: 'Listen' },
    es: { h: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Buenas noches'], z: 'Es la hora {a}', a: ['de la Rata', 'del Buey', 'del Tigre', 'del Conejo', 'del Dragón', 'de la Serpiente', 'del Caballo', 'de la Cabra', 'del Mono', 'del Gallo', 'del Perro', 'del Cerdo'], m: ['Antes de dormir', 'Empezar el día', 'Un minuto de silencio', 'Soltar el día'], min: 'min', b: 'Escuchar' },
    it: { h: ['Buonanotte', 'Buongiorno', 'Buon pomeriggio', 'Buonasera'], z: 'È l’ora {a}', a: ['del Topo', 'del Bue', 'della Tigre', 'del Coniglio', 'del Drago', 'del Serpente', 'del Cavallo', 'della Capra', 'della Scimmia', 'del Gallo', 'del Cane', 'del Maiale'], m: ['Prima di dormire', 'Iniziare la giornata', 'Un minuto di silenzio', 'Lasciare andare la giornata'], min: 'min', b: 'Ascolta' }
  };
  const CN = '子丑寅卯辰巳午未申酉戌亥';
  const part = h => (h < 5 || h >= 22 ? 0 : h < 12 ? 1 : h < 18 ? 2 : 3);
  function hello(l, name) { const s = HI[l] || HI.en, h = new Date().getHours(), z = Math.floor((h + 1) / 2) % 12; return `<p class="hello">${esc(s.h[part(h)])}${name ? ', ' + esc(name) : ''}</p><p class="zh"><i>${CN[z]}</i>${esc(s.z.replace('{a}', s.a[z]))}</p>`; }
  /* one meditation that fits this time of day */
  const FIT = [['old0', 'old7', 'old6'], ['old4', 'energy_sun', 'gratitude_lanterns'], ['relax_wave', 'old1', 'sound_bath', 'emotions_clouds'], ['relax_wave', 'gratitude_lanterns', 'mantra_soham', 'old3']];
  function moment(l) {
    const s = HI[l] || HI.en, d = new Date(), p = part(d.getHours()), all = window.KoiMeds ? KoiMeds.list() : [], id = FIT[p][d.getDate() % FIT[p].length], m = all.find(x => x.id === id); if (!m) return '';
    return `<button class="card28 mom28" data-perch data-mom="${id}"><span class="mp"><img src="${KoiScene.wide(m.scene, m.id)}" alt="" decoding="async"></span><span class="mt"><small>${esc(s.m[p])} · ${KoiMeds.min(m)} ${esc(s.min)}</small><b>${esc(m.t)}</b></span><span class="mg" aria-hidden="true">▶</span></button>`;
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-mom]'); if (b) KoiMeds.open(b.dataset.mom); });

  let A = null;"""),
("${o.hello ? `<p class=\"hello\">${esc(o.hello)}</p>` : ''}","${o.hello || ''}"),
("<section class=\"card28 today\" data-perch>${o.today}</section>","<section class=\"card28 today\" data-perch>${o.today}</section>\n      ${moment(o.lang)}"),
("window.KoiShop = { home,","window.KoiShop = { home, hello,"),
])
ed('js/medfilm.js',[("thumb: (theme, id)","wide: (theme, id) => `img/m/${name(theme, id)}_w.jpg`, thumb: (theme, id)")])
s=open(R+'css/koi28.css').read()
s=s.replace(".view.on{animation:vIn .45s var(--ease)}@keyframes vIn{from{opacity:0}to{opacity:1}}",".view.on{animation:vIn .4s var(--ease)}@keyframes vIn{from{opacity:0}to{opacity:1}}")
s+="""
/* pictures come in softly, one after another */
.fxw{opacity:0;transition:opacity .7s ease}.fxw.fxon{opacity:1}
.stamp .pic,.xart{background:linear-gradient(160deg,#8e2f25,#6b1b15)}
.stamp,.mom28,.today .tcard,.lcard{-webkit-tap-highlight-color:transparent}.stamp,.mom28{transition:transform .25s var(--ease)}.stamp:active,.mom28:active{transform:scale(.97)}
/* the greeting with the Chinese hour */
.hero28 .hello{font-size:19px;line-height:24px}
.hero28 .zh{display:flex;align-items:center;gap:8px;margin:2px 0 6px;font:400 16.5px/22px var(--txt);color:#e2c08a}
.hero28 .zh i{display:grid;place-items:center;width:24px;height:24px;border:1px solid #c79a55;border-radius:3px;font:600 15px/1 var(--cn);font-style:normal;color:#f0d6a4}
/* a meditation for this hour */
.mom28{display:block;width:calc(100% - 2*var(--g));margin:26px var(--g) 0;padding:12px 12px 16px;cursor:pointer;max-width:none}
.mom28 .mp{display:block;position:relative;overflow:hidden;aspect-ratio:78/42;background:#5c1612}.mom28 .mp img{display:block;width:100%;height:100%;object-fit:cover;animation:momZ 26s ease-in-out infinite alternate}@keyframes momZ{from{transform:scale(1)}to{transform:scale(1.09) translateY(-1.5%)}}
.mom28 .mt{display:block;padding:13px 76px 0 10px}.mom28 small{display:block;font:400 16px/20px var(--txt);color:var(--rd)}.mom28 b{display:block;margin-top:2px;font:600 24px/28px var(--ser);color:var(--ik)}
.mom28 .mg{position:absolute;right:24px;bottom:22px;display:grid;place-items:center;width:52px;height:52px;border-radius:26px;background:var(--fl);color:var(--cr);font-size:16px;padding-left:3px;box-sizing:border-box}
@media(min-width:900px){.mom28{display:grid;grid-template-columns:5fr 7fr;align-items:center;margin-top:40px;padding:16px}.mom28 .mp{aspect-ratio:auto;height:230px}.mom28 .mt{padding:0 120px 0 36px}.mom28 b{font-size:36px;line-height:40px}.mom28 .mg{right:44px;bottom:calc(50% - 30px);width:60px;height:60px;border-radius:30px}}
/* films of the meditations */
.xart.med{position:relative}.xart.med img,.xart.med video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%}
.mplay .mfilm{position:absolute!important;inset:0;z-index:0!important;overflow:hidden;background:#1f0e0a}
.mfilm .mb{display:none}.mfilm .mf,.mfilm .mf img,.mfilm .mf video{position:absolute;inset:0;width:100%;height:100%}.mfilm .mf img,.mfilm .mf video{object-fit:cover;object-position:50% 0}
.mfilm .mf video{opacity:0;transition:opacity .8s ease}.mfilm .mf video.on{opacity:1}.mfilm{animation:vIn .7s ease}
@media(min-aspect-ratio:3/4){.mfilm .mb{display:block;position:absolute;inset:-60px;width:calc(100% + 120px);height:calc(100% + 120px);object-fit:cover;object-position:50% 25%;filter:blur(38px) brightness(.62)}.mfilm .mf{left:50%;right:auto;width:min(100%,62vh);transform:translateX(-50%);-webkit-mask:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent);mask:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent)}}
.mplay:before{height:70%!important;background:linear-gradient(rgba(31,12,9,0),rgba(31,12,9,.5) 26%,rgba(31,12,9,.8) 50%,rgba(31,12,9,.93))!important}
/* the list shows the place of every meditation */
.lcard,.lcard[class*="k-"]{grid-template-columns:84px 1fr;column-gap:16px;padding:16px 0}
.lcard .lp{width:84px;height:106px;border-radius:3px;background:#5c1612 center/cover no-repeat;place-items:end end;box-shadow:0 4px 10px rgba(40,14,8,.3)}
.lcard .lp i{display:grid;place-items:center;width:32px;height:32px;margin:0 6px 6px 0;border-radius:16px;background:var(--fl);color:var(--cr);font:normal 11px/1 var(--ui);padding-left:2px;box-sizing:border-box}
.lcard.playing .lp{background-color:#5c1612}.lcard .ld{-webkit-line-clamp:3}
@media(prefers-reduced-motion:reduce){.fxw{opacity:1;transition:none}.mom28 .mp img,.mfilm{animation:none}}
"""
open(R+'css/koi28.css','w').write(s)
