import json,re,os
os.chdir('/home/claude/vladipech/oracle/js')
cats=['money','love','protect','wish']
F=dict(ru='content_ru.js',en='content_en.js',de='lang_de.js',uk='lang_uk.js',es='lang_es.js',it='lang_it.js')
q=lambda s:json.dumps(s,ensure_ascii=False)
for l,f in F.items():
    s=open(f).read()
    s=re.sub(r"\n /\* phase rituals \*/.*?/\* end \*/",'',s,flags=re.S)
    ph=eval(re.search(r'moonPhases: (\[.*?\])',s)[1])
    rows=[]
    for i,x in enumerate(open(f'/home/claude/port/rit/{l}.txt').read().strip().split('\n')):
        t,n,st,nt=x.split('|');n=[a[0].upper()+a[1:] for a in n.split(';')];p,c=divmod(i,4)
        rows.append(f" [{q(cats[c])}, {q(t)}, {q(ph[p])}, {q(n)}, {q([z.strip() for z in st.split(';')])}, {q(nt)}, ['{p}']]")
        assert len(st.split(';')) in(3,4,5),(l,i,st)
    i=s.index('witchCats:',s.index('witch: ['));j=s.rindex('\n],',0,i)
    s=s[:j].rstrip().rstrip(',')+',\n /* phase rituals */\n'.replace(',\n',',\n',1)+',\n'.join(rows)+'\n /* end */'+s[j:]
    s=s.replace(',\n /* phase rituals */',',\n /* phase rituals */')
    open(f,'w').write(s)
s=open('app2.js').read()
a=s.index("  function ritualsFor(group, cat)");b=s.index("  function nextPhaseChange()")
s=s[:a]+"""  const PH_GROUP = [[0], [1, 2, 3], [4], [5, 6, 7]];
  const lunation = t => Math.floor(((t || Date.now()) / 864e5 + 2440587.5 - 2451550.1) / 29.530588853);
  /* rituals of one of the eight phases: four of its own, plus a share of the older ones; the order moves on with every new cycle */
  function ritualsFor(ph, cat, t) {
    const own = A.C.witch.filter(w => w[6][0] === String(ph)), gi = PH_GROUP.findIndex(x => x.includes(ph)), g = GROUP_ORDER[gi], n = PH_GROUP[gi].length, at = PH_GROUP[gi].indexOf(ph);
    const old = A.C.witch.filter(w => w[6].includes(g)).filter((w, i) => i % n === at), any = A.C.witch.filter(w => w[6].includes('any'));
    const turn = (x, k) => x.length ? x.slice(k % x.length).concat(x.slice(0, k % x.length)) : x, L = lunation(t);
    return turn(own, L).concat(turn(old, L), any).filter(w => !cat || cat === 'all' || w[0] === cat);
  }
"""+s[b:]
s=s.replace("const g0 = phaseGroup(Math.floor((elong(new Date()) + 22.5) / 45) % 8);","const g0 = Math.floor((elong(new Date()) + 22.5) / 45) % 8;")
s=s.replace("g = phaseGroup(Math.floor((elong(d) + 22.5) / 45) % 8);","g = Math.floor((elong(d) + 22.5) / 45) % 8;")
s=s.replace("until the phase group changes","until the next of the eight phases begins")
a=s.index("    const h = host('witch'), C = A.C");b=s.index("    $$('.chips button', h).forEach(b => b.onclick = () => { witchCat")
o=s[a:b]
o=o.replace("g = phaseGroup(m.phase);","g = m.phase;").replace("ritualsFor(g, witchCat)","ritualsFor(g, witchCat)").replace("esc(U.phaseG[nx.group])","esc(C.moonPhases[nx.group])").replace("esc(U.phaseG[g])","esc(C.moonPhases[g])")
k=o.index("      <details class=\"src other\">")
o=o[:k]+"""      ${nx ? `<div class="card nextr"><small>${esc(U.newFrom.replace('{d}', fmt(nx.date)))}</small><h5>${esc(C.moonPhases[nx.group])}</h5><p>${ritualsFor(nx.group, witchCat, +nx.date).slice(0, 4).map(w => '« ' + w[1] + ' »').map(x => esc(x.slice(2, -2))).join(' · ')}</p></div>` : ''}
      <details class="src other"><summary>${esc(U.otherPhases)}</summary>${[1, 2, 3, 4, 5, 6, 7].map(i => (g + i) % 8).map(x => `<h4>${esc(C.moonPhases[x])}</h4>${ritualsFor(x, witchCat).filter(w => !w[6].includes('any')).map(w => ritualCard(w)).join('')}`).join('')}</details>`);
"""
s=s[:a]+o+s[b:]
s=s.replace(".map(w => '« ' + w[1] + ' »').map(x => esc(x.slice(2, -2)))",".map(w => esc(w[1]))")
s=s.replace("ritualsFor(phaseGroup(m.phase), 'money')","ritualsFor(m.phase, 'money')").replace("ritualsFor(phaseGroup(m.phase), 'love')","ritualsFor(m.phase, 'love')")
s=re.sub(r"  const phaseGroup = .*\n","",s)
open('app2.js','w').write(s)
s=open('i18n2.js').read()
if 'newFrom' not in s:
    for l,t in dict(ru='С {d} появятся новые ритуалы',en='New rituals appear on {d}',de='Neue Rituale ab {d}',uk='Нові ритуали з’являться {d}',es='Nuevos rituales a partir del {d}',it='Nuovi rituali dal {d}').items():
        s=s.replace(f"Object.assign(window.UI2.{l}, {{ nowFits:",f"Object.assign(window.UI2.{l}, {{ newFrom: '{t}', nowFits:",1)
    assert s.count('newFrom')==6
    open('i18n2.js','w').write(s)
