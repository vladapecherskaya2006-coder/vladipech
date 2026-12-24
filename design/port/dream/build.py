import json,re,os
os.chdir('/home/claude/vladipech/oracle/js')
F=dict(ru='content_ru.js',en='content_en.js',de='lang_de.js',uk='lang_uk.js',es='lang_es.js',it='lang_it.js');q=lambda s:json.dumps(s,ensure_ascii=False)
for l,f in F.items():
    s=open(f).read();s=re.sub(r"\n /\* more dreams \*/.*?/\* end dreams \*/",'',s,flags=re.S)
    s=re.sub(r"dreamWays: \[.*?\],\n",'',s,flags=re.S)
    a,b=open(f'/home/claude/port/dream/{l}.txt').read().strip().split('\n#\n');rows=[];ways=b.split('\n');assert len(ways)==56
    for x in a.split('\n'):
        st,t,m,lo,qu,w=x.split('|');rows.append(f" [{q([z.lower() for z in st.split(';')])}, {q(t)}, {q(m)}, {q(lo)}, {q(qu)}]");ways.append(w)
    i=s.index('\ndreams: [')+1;j=s.index('\n]',i);s=s[:j].rstrip().rstrip(',')+',\n /* more dreams */\n'+',\n'.join(rows)+'\n /* end dreams */'+s[j:]
    i=s.index('\ndreams: [')+1;s=s[:i]+'dreamWays: ['+', '.join(map(q,ways))+'],\n'+s[i:]
    open(f,'w').write(s)
s=open('app2.js').read()
if 'dreamWay(' not in s:
    s=s.replace("  function dreamHTML(res) {","  /* how the picture changes the meaning: “it bit you”, “it was calm” */\n  const dreamWay = d => { const C = A.C, i = C.dreams.indexOf(d); return (C.dreamWays && C.dreamWays[i]) || ''; };\n  function dreamHTML(res) {",1)
    s=s.replace("<p><b>${esc(U.logic)}:</b> ${esc(d[3])}</p>","${dreamWay(d) ? `<p><b>${esc(U.dreamHow)}:</b> ${esc(dreamWay(d))}</p>` : ''}<p><b>${esc(U.logic)}:</b> ${esc(d[3])}</p>",1)
    s=s.replace("`**${d[1]}.** ${d[2]}\\n${U.logic}","`**${d[1]}.** ${d[2]}\\n${dreamWay(d) ? U.dreamHow + ': ' + dreamWay(d) + '\\n' : ''}${U.logic}",1);assert s.count('dreamWay(d)')>=4
    open('app2.js','w').write(s)
s=open('i18n2.js').read()
if 'dreamHow' not in s:
    for l,t in dict(ru='По деталям',en='By detail',de='Je nach Detail',uk='За деталями',es='Según el detalle',it='Secondo i dettagli').items():s=s.replace(f"Object.assign(window.UI2.{l}, {{ newFrom:",f"Object.assign(window.UI2.{l}, {{ dreamHow: '{t}', newFrom:",1)
    assert s.count('dreamHow')==6;open('i18n2.js','w').write(s)
