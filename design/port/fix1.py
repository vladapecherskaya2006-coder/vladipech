import re,os
os.chdir('/home/claude/vladipech/oracle')
def ed(p,*rs):
    s=open(p).read()
    for a,b in rs:
        assert a in s,(p,a[:80]); s=s.replace(a,b)
    open(p,'w').write(s)
# engine: sides of the wide pictures continue the outer edge of the picture
ed('/home/claude/port/engine.py',("for (const d of [-1, 1]) { c.save(); c.translate(d < 0 ? 0 : 960, 0); c.scale(-1, 1); c.drawImage(g, 0, 0, 480.6, 600); c.restore(); }","{ const z = W / k; c.drawImage(g, 1, 0, 5, 600, 240 - z / 2, 0, z / 2 - 239, 600); if (i === 4) c.drawImage(g, 1, 0, 5, 600, 479, 0, z / 2 - 239, 600); else c.drawImage(g, 474, 0, 5, 600, 479, 0, z / 2 - 239, 600); }"))
os.system('python3 /home/claude/port/engine.py >/dev/null')
ed('js/v15.js',("title = (A && A.U && A.U.sec && A.U.sec[v]) ? A.U.sec[v][0] : '';","title = v === 'profile' && window.KoiV13 && KoiV13.accTitle ? KoiV13.accTitle() : (A && A.U && A.U.sec && A.U.sec[v]) ? ((A.U.navShort || {})[v] || A.U.sec[v][0]) : '';"))
s=open('js/v13.js').read()
i=s.index('window.KoiV13 = {');s=s[:i]+'window.KoiV13 = { accTitle: () => AC().t,'+s[i+len('window.KoiV13 = {'):]
for l,w in dict(ru='Твой год',uk='Твій рік',de='Dein Jahr',en='Your year',es='Tu año',it='Il tuo anno').items(): s=s.replace("    %s: { t: '"%l,"    %s: { yr: '%s', t: '"%(l,w),1)
s=s.replace("<h3>${esc(s.wrappedCta)}</h3>","<h3>${esc(a.yr)}</h3>").replace("<b>2026</b><small>${esc(s.wrappedSub)}","<b>${esc(s.wrappedCta)}</b><small>${esc(s.wrappedSub)}")
open('js/v13.js','w').write(s)
ed('js/app.js',("<h2>${t('oracleTitle')} · 易</h2><p>","<h2>${t('oracleTitle')}</h2><p>"))
OFF={'ru':'Пока отвечаю по знаниям приложения, без живого ИИ','uk':'Поки відповідаю зі знань застосунку, без живого ШІ','de':'Zurzeit antworte ich aus dem Wissen der App, ohne Live-KI','en':'For now I answer from the app’s own knowledge, without live AI','es':'Por ahora respondo con lo que sabe la app, sin IA en vivo','it':'Per ora rispondo con le conoscenze dell’app, senza IA dal vivo'}
AIN={'ru':'Мин Синь это ИИ, она может ошибаться','uk':'Мін Сінь це ШІ, вона може помилятися','de':'Ming Xin ist eine KI und kann sich irren','en':'Ming Xin is an AI and can be wrong','es':'Ming Xin es una IA y puede equivocarse','it':'Ming Xin è un’IA e può sbagliare'}
SUB={'ru':'Твоя проводница','uk':'Твоя провідниця','de':'Deine Begleiterin','en':'Your guide','es':'Tu guía','it':'La tua guida'}
import json
s=open('js/app2.js').read()
def r(a,b):
    global s
    assert a in s,a[:80]; s=s.replace(a,b)
r("  function updateStatus() {","  const CHT = "+json.dumps({l:[SUB[l],AIN[l],OFF[l]] for l in OFF},ensure_ascii=False)+";\n  const cht = () => CHT[A.lang] || CHT.en;\n  function updateStatus() {")
i=s.index("    const s = $('#chatStatus')") if "    const s = $('#chatStatus')" in s else s.index("const s = $('#chatStatus');")
j=s.index("n.hidden = !!ai; }",i)+len("n.hidden = !!ai; }")
s=s[:i]+"const n = $('#offNote'); if (n) n.textContent = cht()[ai ? 1 : 2]; }"+s[j:]
r("<span id=\"chatStatus\" class=\"cst\">${esc(ai ? U.aiOn : U.aiOff)}</span>","<span class=\"cst\">${esc(cht()[0])}</span>")
r("      <p class=\"note\" id=\"offNote\" ${ai ? 'hidden' : ''}>${esc(CH.offlineNote)}</p>\n","")
r("aria-label=\"${esc(U.send)}\">➤</button></div></div>`;","aria-label=\"${esc(U.send)}\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 19V5M6 11l6-6 6 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></button></div><p class=\"note\" id=\"offNote\">${esc(cht()[ai ? 1 : 2])}</p></div>`;")
r("title=\"${esc(U.photo)}\">📷<input","title=\"${esc(U.photo)}\" ${ai ? '' : 'hidden'}><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"><path d=\"M4 8h3.5L9 5.5h6L16.5 8H20v11H4z\"/><circle cx=\"12\" cy=\"13\" r=\"3.4\"/></svg><input")
r("    setTimeout(scroll, 30);","    if (log.length) setTimeout(scroll, 30);")
open('js/app2.js','w').write(s)
ed('js/v16.js',("['runes', 'matrix', 'dreams', 'chat', 'witch', 'ts']","['runes', 'matrix', 'dreams', 'witch', 'ts']"))
c=open('css/koi28.css').read()
c=c.replace(".acc28{padding-top:28px!important}",".sheet.acc28:not(.mplay){padding-top:30px!important}")
c=c.replace("@media(prefers-reduced-motion:reduce){*{scroll","""*{font-variant-numeric:lining-nums!important}
/* meditations: name, theme and two lines of text */
.lcard .ld{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.affcard{margin-top:38px}.affbtns{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}.affbtns .btn{width:100%;margin:0;padding:8px 10px}.affbtns .btn:not(.ghost){grid-column:1/-1;order:-1}
.nowh .dot{display:none}.search{margin:0 0 14px}
.v13set{grid-template-columns:minmax(0,1fr)}.v13set select{width:100%;min-width:0;box-sizing:border-box}
.chead h2,.chead .cst,.chead .link{white-space:nowrap}.chead .sp{display:none}.sheet.chat #offNote{margin:10px 0 0;text-align:center;font-size:15.5px!important}
.sheet.chat .chips.topics{margin:10px 0 12px;-webkit-mask:linear-gradient(90deg,#000 88%,transparent);mask:linear-gradient(90deg,#000 88%,transparent);padding-right:36px}
.goat27 h4.g27sub,.goat27 .g27sub{color:#ecc995}.v13st{color:#c79a55}.v13st i{color:rgba(120,90,50,.3)}.goat27 .g27grid .v13st{color:#ecc995}.g27yrs{padding:12px 16px}.g27h{align-items:flex-start}.g27h h3{margin:0}
/* tarot: the fan */
.backpick{margin:10px 0 4px}.backpick>small{display:block;margin:0 0 8px}.backpick>div{display:flex;gap:12px;overflow-x:auto;padding:4px 4px 8px;scrollbar-width:none}
.backpick button{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:6px;padding:0;border:0;background:none;color:var(--sf);cursor:pointer;font:400 15px/18px var(--txt)}.backpick button svg{display:block;width:52px;height:auto;border-radius:4px;box-shadow:0 5px 9px rgba(40,14,8,.35);outline:2px solid transparent;outline-offset:2px}.backpick button.on{color:var(--rd)}.backpick button.on svg{outline-color:var(--fl)}
.pslots{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin:14px 0 10px}.pslot,.sheet .pslot{position:relative;width:58px;aspect-ratio:140/230;margin-bottom:22px;border:1.5px dashed var(--gold);border-radius:5px;background:var(--pap2)}.pslots.n1 .pslot{width:86px}.pslot svg{position:absolute;inset:0;width:100%;height:100%;border-radius:5px;box-shadow:0 6px 10px rgba(40,14,8,.35);animation:pIn .4s var(--ease) both}@keyframes pIn{from{opacity:0;transform:translateY(20px)}}.pslot small{position:absolute;left:-14px;right:-14px;top:calc(100% + 4px);text-align:center;font-size:14.5px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.phint,.pickwrap>p{display:block;margin:12px 0}.phint b,.phint span,.phint small{display:block}
.fan{position:relative;height:236px;max-width:440px;margin:6px auto 0;transform:scale(.84);transform-origin:50% 30%}
.fc{position:absolute;left:50%;bottom:48px;width:58px;margin-left:-29px;padding:0;border:0;background:none;cursor:pointer;transform-origin:50% 340%;transform:rotate(var(--a));transition:transform .25s var(--ease),opacity .3s}.fc svg{display:block;width:100%;height:auto;border-radius:4px;box-shadow:-3px 4px 8px rgba(40,14,8,.4)}
.fc:focus-visible{outline:0}.fc:focus-visible svg{box-shadow:0 0 0 2px var(--fl)}@media(hover:hover){.fc:hover{transform:rotate(var(--a)) translateY(-14px)}}.fc.gone{opacity:0;pointer-events:none;transform:rotate(var(--a)) translateY(-90px)}
@media(max-width:380px){.fc{width:50px;margin-left:-25px}}
@media(prefers-reduced-motion:reduce){*{scroll""")
open('css/koi28.css','w').write(c)
