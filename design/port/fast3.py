exec(open('/home/claude/port/fast.py').read().split("s=open(R+'js/koifx.js')")[0])
s=open(R+'js/shop.js').read();import re
s=re.sub(r"\n  /\* the 3D scenes of the meditations.*\n.*load3d.*\n","\n",s);s=s.replace("let A = null, med = 0;","let A = null;").replace("      if (v === 'med') load3d();\n","")
s=s.replace("const k = { natal: 'natal', ts: 'ts', med: 'med', runes: 'runes' }[id];","if (id === 'med') return `<div class=\"xart med\">${KoiScene.top()}</div>`;\n    const k = { natal: 'natal', ts: 'ts', runes: 'runes' }[id];").replace("fx(k, k === 'med' ? 'data-start=\"0\"' : '')","fx(k)")
open(R+'js/shop.js','w').write(s)
ed('js/app2.js',[("KoiScene.start($('#mScene', h), m.scene);","KoiScene.start($('#mScene', h), m.scene, m.id);"),
("""<span class="lp">${on ? '❚❚' : '▶'}</span></button>`; }).join('')}</div>`;""","""<span class="lp" style="background-image:url(${KoiScene.thumb(m.scene, m.id)})"><i>${on ? '❚❚' : '▶'}</i></span></button>`; }).join('')}</div>`;""")])
