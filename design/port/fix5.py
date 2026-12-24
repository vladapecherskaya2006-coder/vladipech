p='/home/claude/vladipech/oracle/js/koifx.js'
s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:50]); s=s.replace(a,b)
r("  function Wide(cv) { let side = null;","  const soft = (g, n) => { const o = document.createElement('canvas'); o.width = 480; o.height = 600; const c = o.getContext('2d'); c.drawImage(g, 0, 0, 480, 600); c.globalCompositeOperation = 'destination-in'; const q = c.createLinearGradient(0, 0, 480, 0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(n / 480, '#000'); q.addColorStop(1 - n / 480, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = q; c.fillRect(0, 0, 480, 600); return o; };\n  function Wide(cv) { let side = null, mid = null;")
r("c.drawImage(side[1], 0, 0, 1, sn, 479, 0, z / 2 - 239, 600); } c.drawImage(g, 0, 0, 480, 600);","c.drawImage(side[1], 0, 0, 1, sn, 479, 0, z / 2 - 239, 600); if (i === 1 && !mid) { mid = soft(g, 70); side[2] = 1; } if (mid) { c.drawImage(side[0], 0, 0, 1, sn, -1, 0, 242, 600); c.drawImage(side[1], 0, 0, 1, sn, 240, 0, 241, 600); } } c.drawImage(mid || g, 0, 0, 480, 600);")
s=s.replace("mid = soft(g, 70); side[2] = 1;","mid = soft(g, 70);")
open(p,'w').write(s)
