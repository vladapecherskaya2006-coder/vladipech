import os,re
os.chdir('/home/claude/vladipech/oracle')
s=open('js/medfx.js').read()
def r(a,b):
    global s
    assert a in s,a[:80]; s=s.replace(a,b,1)
P={"sleep":"'#120a09', '#4a241c', '#fff3dc'","women":"'#1a090c', '#6e2c36', '#ffdccf'","gratitude":"'#160907', '#5c2517', '#ffd38a'","relax":"'#1f0f0b', '#8a4a38', '#f6dfc4'","anxiety":"'#1d1210', '#6e4a3c', '#f3e2cc'","sound":"'#160a09', '#5e2a22', '#f2d3ac'","emotions":"'#241512', '#8a5f4c', '#f5e6d2'","decision":"'#150b0a', '#54291f', '#f6e3c0'","love":"'#1c0708', '#7e2b30', '#ffd6c8'","mantra":"'#16060a', '#6e1a1a', '#ffd7a0'"}
for k,v in P.items():
    s,n=re.subn(r"(\n    %s:\s*\[\d, )'#\w+', '#\w+', '#\w+'"%k,lambda m:m.group(1)+v,s,1);assert n,k
r("mix(vec3(.15,1.,.62),vec3(.55,.35,1.),fi*.45)","mix(vec3(1.,.66,.34),vec3(.86,.34,.24),fi*.45)")
r("  function start(canvas, th) {\n    stop();","""  /* the four main themes have their own 3D worlds (js/med3d.js), drawn by the common loop in koifx.js */
  const WORLD = { sleep: 0, anxiety: 1, abundance: 2, love: 3 };
  function start(canvas, th) {
    stop();
    if (th in WORLD && window.KoiFX) { document.body.classList.add('medfull'); canvas.dataset.fx = 'med'; canvas.dataset.start = WORLD[th]; requestAnimationFrame(() => KoiFX.scan()); return; }""")
open('js/medfx.js','w').write(s)
