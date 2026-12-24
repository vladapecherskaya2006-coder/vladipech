a=open('js/app.js').read()
i=a.index("  const pond = $('#pond');");j=a.index("  /* ---------- navigation ---------- */")
a=a[:i]+open('/home/claude/port/water.js').read()+a[j:]
def r(x,y):
    global a
    assert x in a,x; a=a.replace(x,y,1)
r("  setLang(lang);\n","  setLang(lang);\n  startWater();\n") if a.count("  setLang(lang);\n")==1 else None
r("    C.chat = Object.assign({}, (CONTENT[l] || CONTENT.en).chat, U.chat || {});","    KoiFX.words = [U.inhale, U.exhale];\n    C.chat = Object.assign({}, (CONTENT[l] || CONTENT.en).chat, U.chat || {});")
r("if (scene) { const r = cb.getBoundingClientRect(); scene.pointerDown(r.left + r.width / 2, r.top - 120); }","const r = cb.getBoundingClientRect(); KoiFX.tap(r.left + r.width / 2, r.top - 120);")
assert 'startWater();' in a
open('js/app.js','w').write(a)
h=open('index.html').read()
def q(x,y):
    global h
    assert x in h,x; h=h.replace(x,y,1)
q('<div id="pond"><canvas class="bg"></canvas><canvas class="fg"></canvas></div>','<div id="pond" aria-hidden="true"><canvas id="sky"></canvas><canvas id="water"></canvas></div>')
q('<script defer src="js/scene.js"></script>','<script defer src="js/koifx.js"></script>')
q('fonts/jost-cyrillic-400-normal.woff2','fonts/eb-garamond-cyrillic-400-normal.woff2');q('content="#0e0d0c"','content="#dfcca6"')
open('index.html','w').write(h)
