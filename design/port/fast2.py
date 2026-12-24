import re
exec(open('/home/claude/port/fast.py').read().split("s=open(R+'js/koifx.js')")[0])
s=open(R+'js/koifx.js').read()
for n in('waves','hills','breath'):s=re.sub(r"  const "+n+r" = .*\n","",s,count=1)
open(R+'js/koifx.js','w').write(s)
ed('js/app.js',[
("if (!I18N[lang]) lang = 'en';","if (!['ru', 'uk', 'en', 'de', 'es', 'it'].includes(lang)) lang = 'en';"),
("let L = I18N[lang], C, U;","let L = I18N[lang] || I18N.en, C, U;\n  /* the big text packs of the other languages are loaded only when somebody uses that language */\n  const PACK = { de: 'lang_de', uk: 'lang_uk', es: 'lang_es', it: 'lang_it' }, packs = {};\n  const pack = l => !PACK[l] ? Promise.resolve() : packs[l] || (packs[l] = new Promise((yes, no) => { const s = document.createElement('script'); s.src = `js/${PACK[l]}.js`; s.onload = yes; s.onerror = () => { delete packs[l]; no(); }; document.head.appendChild(s); }));\n  let wish = 0;\n  function setLang(l) { const n = ++wish; if (!PACK[l] || CONTENT[l]) return useLang(l); return pack(l).then(() => { if (n === wish) useLang(l); }, () => { $('#lang').value = lang; }); }"),
("  function setLang(l) {\n    lang = l;","  function useLang(l) {\n    lang = l;"),
("    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { });","    /* the offline copy is saved later, when the first screens are already calm */\n    const reg = () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { });\n    had ? setTimeout(reg, 1500) : setTimeout(reg, 12000);"),
("  setLang(lang);\n  startWater();\n","  const first = pack(lang).catch(() => { lang = 'en'; }).then(() => { useLang(lang); startWater(); begin(); });\n  function begin() {\n"),
("  window.__koi = { go, castLine","  }\n  window.__koi = { ready: first, go, castLine"),
("const wait = Math.max(0, 2200 - (Date.now() - (window.__splashT0 || 0))); const hide = () => {","const age = () => Date.now() - (window.__splashT0 || 0); let gone = 0; const hide = () => { if (gone) return; gone = 1;"),
("else { const tm = setTimeout(hide, wait); boot.onclick = () => { clearTimeout(tm); hide(); }; }","else { /* the first screen opens only when its pictures are ready */ const look = () => { if ((age() > 1500 && KoiFX.first) || age() > 6000) hide(); else setTimeout(look, 90); }; look(); boot.onclick = hide; }"),
])
h=open(R+'index.html').read()
h=re.sub(r'<script defer src="js/lang_\w+\.js"></script>\n','',h)
h=h.replace('<script defer src="js/medfx.js"></script>','<script defer src="js/medfilm.js"></script>')
a="document.getElementById('spTag').textContent=T[l]||T.en;";assert h.count(a)==1
h=h.replace(a,a+"if({de:1,uk:1,es:1,it:1}[l]){var p=document.createElement('link');p.rel='preload';p.as='script';p.href='js/lang_'+l+'.js';document.head.appendChild(p)}")
if 'hm.jpg' not in h:h=h.replace('</head>','<link rel="preload" href="img/d/hm.jpg" as="fetch" crossorigin media="(max-width:640px)">\n</head>')
open(R+'index.html','w').write(h)
