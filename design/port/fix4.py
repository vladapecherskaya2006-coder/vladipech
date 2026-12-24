import os
os.chdir('/home/claude/vladipech/oracle')
def ed(p,*rs):
    s=open(p).read()
    for a,b in rs:
        assert a in s,(p,a[:80]); s=s.replace(a,b)
    open(p,'w').write(s)
ed('/home/claude/port/engine.py',("const edge = (g, x) => { const o = document.createElement('canvas'); o.width = 1; o.height = 200;","const edge = (g, x, n) => { const o = document.createElement('canvas'); o.width = 1; o.height = n;"),("c.drawImage(g, x, 0, 5, 600, 0, 0, 1, 200); return o;","c.drawImage(g, x, 0, 5, 600, 0, 0, 1, n); return o;"),
 ("side = [edge(g, i === 1 ? 474 : 1), edge(g, i === 4 ? 1 : 474)]","side = [edge(g, i === 1 ? 474 : 1, sn), edge(g, i === 4 ? 476 : 474, sn)]"),("let side = null; const i = +cv.dataset.i,","let side = null; const i = +cv.dataset.i, sn = [1, 7, 11].includes(i) ? 200 : 16,"),("c.drawImage(side[0], 0, 0, 1, 200,","c.drawImage(side[0], 0, 0, 1, sn,"),("c.drawImage(side[1], 0, 0, 1, 200,","c.drawImage(side[1], 0, 0, 1, sn,"))
os.system('python3 /home/claude/port/engine.py >/dev/null')
ed('js/app.js',("    KoiFX.words = [U.inhale, U.exhale];\n",""))
ed('js/shop.js',("${row(s.g[0], 0, 3)}${row(s.g[1], 3, 6)}${row(s.g[2], 6, 12)}",'<div class="two28">${row(s.g[0], 0, 3)}${row(s.g[1], 3, 6)}</div>${row(s.g[2], 6, 12)}'))
ed('css/koi28.css',("  .hs:nth-of-type(2),.hs:nth-of-type(3){display:inline-block;vertical-align:top;width:calc(50% - 64px)}.hs:nth-of-type(3){margin-left:12px}\n  .hs:nth-of-type(4) .stamps{","  .two28{display:grid;grid-template-columns:1fr 1fr;gap:44px;margin:0 var(--g)}.two28 .hs{margin-left:0;margin-right:0}\n  .two28~.hs .stamps{"),
 ("overflow-wrap:anywhere;hyphens:auto}\n.stamp small","overflow-wrap:break-word;hyphens:manual}\n.stamp small"),
 (".top .brand,.top.solid .brand{display:block}",".top .brand{display:block!important}"),
 (".mplay:before{height:60%!important;background:linear-gradient(rgba(31,14,10,0),rgba(31,14,10,.84) 46%,rgba(31,14,10,.94))!important}",".mplay:before{height:74%!important;background:linear-gradient(rgba(31,14,10,0),rgba(31,14,10,.42) 22%,rgba(31,14,10,.8) 46%,rgba(31,14,10,.95))!important}"),
 (".pbtns{display:flex",".pickwrap .link{margin:0 11px}.pickwrap .link:first-of-type{margin-left:0}\n.pbtns{display:flex"))
