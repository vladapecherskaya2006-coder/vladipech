import os
os.chdir('/home/claude/vladipech/oracle')
def ed(p,*rs):
    s=open(p).read()
    for a,b in rs:
        assert a in s,(p,a[:80]); s=s.replace(a,b)
    open(p,'w').write(s)
ed('/home/claude/port/engine.py',("c.drawImage(g, 1, 0, 5, 600, 240 - z / 2, 0, z / 2 - 239, 600); if (i === 4) c.drawImage(g, 1, 0, 5, 600, 479, 0, z / 2 - 239, 600); else c.drawImage(g, 474, 0, 5, 600, 479, 0, z / 2 - 239, 600);","if (!side) side = [edge(g, i === 1 ? 474 : 1), edge(g, i === 4 ? 1 : 474)]; c.drawImage(side[0], 0, 0, 1, 200, 240 - z / 2, 0, z / 2 - 239, 600); c.drawImage(side[1], 0, 0, 1, 200, 479, 0, z / 2 - 239, 600);"),
 ("  function Wide(cv) { const i","  const edge = (g, x) => { const o = document.createElement('canvas'); o.width = 1; o.height = 200; const c = o.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(g, x, 0, 5, 600, 0, 0, 1, 200); return o; };\n  function Wide(cv) { let side = null; const i"))
os.system('python3 /home/claude/port/engine.py >/dev/null')
N={'ru':'Поставь галочку, чтобы мы могли сохранить профиль.','uk':'Постав галочку, щоб ми могли зберегти профіль.','de':'Setz bitte das Häkchen, damit wir dein Profil speichern können.','en':'Please tick the box so we can save your profile.','es':'Marca la casilla para que podamos guardar tu perfil.','it':'Spunta la casella, così possiamo salvare il tuo profilo.'}
s=open('js/reg.js').read()
i=s.index('  const NEW = {')
for l,t in N.items():
    a="    %s: { lead: '"%l;assert a in s;s=s.replace(a,"    %s: { needOk: '%s', lead: '"%(l,t),1)
a="if (!draft.ok) { err.textContent = S.errConsent; return; }";assert a in s;s=s.replace(a,"if (!draft.ok) { err.textContent = NEW[l].needOk; return; }")
open('js/reg.js','w').write(s)
ed('js/app2.js',("${bubble({ role: 'assistant', text: CH.welcome })}","${bubble({ role: 'assistant', text: ai ? CH.welcome : CH.welcome.replace(/[^.!?\\n]*(фото|photo|foto)[^.!?]*[.!?]/gi, '').trim() })}"))
c=open('css/koi28.css').read()
c=c.replace("/* meditations: name, theme","""[hidden]{display:none!important}
#reg .rform h1.big{text-align:center}
#reg .rlinks{flex-wrap:wrap;gap:0 16px}#reg .rlinks .link{white-space:nowrap}
.rgcode{gap:8px!important;padding:0 14px!important}.rgcode b,.rgcode span{white-space:nowrap}.rgcode span{font-size:14.5px}
.chead{flex:none;margin-bottom:10px}
svg.tcard{display:block;padding:0;border-radius:6px;background:none;box-shadow:none}
.pbtns{display:flex;flex-wrap:wrap;justify-content:center;gap:0 22px;margin:0}
/* meditations: name, theme""")
open('css/koi28.css','w').write(c)
