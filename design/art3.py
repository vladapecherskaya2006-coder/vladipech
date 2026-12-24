import random,math,asyncio,base64,sys
import numpy as np, cv2
from playwright.async_api import async_playwright
PAP='#dcc7a0';PAP2='#cdb488';RED='#9a2c22';RED2='#741d18';RED3='#541411';INK='#1f1613';GOLD='#c79a55';PALE='#efdcb4'
IMG='/home/claude/vladipech/oracle/img/'
b64=lambda f:'data:image/webp;base64,'+base64.b64encode(open(IMG+f,'rb').read()).decode()
def ridge(w,y,amp,seed,rough=.5,n=8,peaks=None):
    r=np.random.default_rng(seed);k=peaks or 4;xs=np.linspace(0,w,181);v=np.zeros(181)
    for o,a in((1,1.),(2.1,.42),(4.3,.13)):
        for _ in range(2):v+=a*np.sin(xs/w*math.pi*k*o*r.uniform(.75,1.1)+r.uniform(0,6.28))
    v=v/np.abs(v).max()*amp*.95
    return list(zip(xs.tolist(),(y+v).tolist()))
P=lambda pts:'M'+' L'.join(f'{x:.1f},{y:.1f}' for x,y in pts)
def mount(w,h,y,amp,seed,c1,c2,line=GOLD,lw=1.6,peaks=None,veins=5,gid=[0]):
    p=ridge(w,y,amp,seed,peaks=peaks);gid[0]+=1;g=f'm{gid[0]}';r=random.Random(seed+99);s=f'<defs><linearGradient id="{g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient></defs><path d="{P(p)} L{w},{h} L0,{h}Z" fill="url(#{g})"/><path d="{P(p)}" fill="none" stroke="{line}" stroke-width="{lw}" stroke-linejoin="round" opacity=".85"/>'
    for q in range(1,veins//2+1):
        d=amp*.2*q;a=r.uniform(0,.35)*w;b=a+r.uniform(.35,.6)*w
        pts=[(x,yy+d+amp*.05*math.sin(x/w*9+q)) for x,yy in p if a<=x<=b]
        if len(pts)>3:s+=f'<path d="{P(pts)}" fill="none" stroke="{line}" stroke-width="{lw*.7}" stroke-linecap="round" opacity="{.5-.09*q:.2f}"/>'
    return s
def pine(x,y,s,seed=1,leaf=GOLD,tr=INK):
    r=random.Random(seed);o=f'<g transform="translate({x},{y}) scale({s})"><path d="M-5,0 C-2,-40 10,-70 -2,-110 C-8,-140 4,-160 2,-185 L5,-185 C10,-155 0,-140 6,-110 C16,-70 6,-40 7,0Z" fill="{tr}"/>'
    for (cx,cy,rx) in [(2,-190,44),(-38,-152,38),(42,-134,42),(-34,-104,34),(36,-82,30)]:
        o+=f'<path d="M3,{cy+22} Q{cx*.5},{cy+16} {cx},{cy+4}" stroke="{tr}" stroke-width="4" fill="none"/>'
        o+=f'<path d="M{cx-rx},{cy+4} Q{cx-rx*.7},{cy-16} {cx-rx*.25},{cy-14} Q{cx},{cy-28} {cx+rx*.35},{cy-14} Q{cx+rx*.85},{cy-14} {cx+rx},{cy+4} Q{cx},{cy+12} {cx-rx},{cy+4}Z" fill="{tr}" opacity=".85"/>'
        for _ in range(110):
            a=r.uniform(-1,1);px=cx+a*rx;py=cy+4-r.random()*22*(1-a*a)**.5;t=r.uniform(-2.7,-.4);l=r.uniform(3,8)
            o+=f'<path d="M{px:.1f},{py:.1f} l{l*math.cos(t):.1f},{l*math.sin(t):.1f}" stroke="{leaf}" stroke-width="1" opacity="{r.uniform(.5,1):.2f}"/>'
    return o+'</g>'
def pagoda(x,y,s,fill=RED3,line=GOLD,n=4):
    o=f'<g transform="translate({x},{y}) scale({s})" stroke="{line}" stroke-width="1.6" stroke-linejoin="round" fill="{fill}">';yy=0;w=62
    o+=f'<path d="M-{w+14},0 h{2*w+28} v-9 h-{2*w+28}Z"/>';yy=-9
    for i in range(n):
        h=38-i*2;o+=f'<rect x="-{w*.72:.1f}" y="{yy-h}" width="{w*1.44:.1f}" height="{h}"/>'
        for k in range(-3,4):o+=f'<path d="M{k*w*.2:.1f},{yy} v-{h}" stroke-width="1"/>'
        o+=f'<path d="M-{w*.8:.1f},{yy-9} h{w*1.6:.1f}" stroke-width="1.2"/>'
        t=yy-h;e=w*1.28
        o+=f'<path d="M-{e:.1f},{t-1} Q-{w*.8:.1f},{t-4} -{w*.5:.1f},{t-22} H{w*.5:.1f} Q{w*.8:.1f},{t-4} {e:.1f},{t-1} Q{w*.9:.1f},{t+6} {w*.7:.1f},{t+6} H-{w*.7:.1f} Q-{w*.9:.1f},{t+6} -{e:.1f},{t-1}Z" fill="{INK}"/>'
        for k in range(-5,6):o+=f'<path d="M{k*w*.09:.1f},{t-21} L{k*w*.155:.1f},{t+5}" stroke-width=".8"/>'
        yy=t-20;w*=.84
    return o+f'<path d="M-9,{yy} L-3,{yy-16} V{yy-46} H3 V{yy-16} L9,{yy}Z" fill="{INK}"/><circle cx="0" cy="{yy-50}" r="4" fill="{line}"/></g>'
def cranes(l,c=INK):
    o=''
    for x,y,s,r in l:o+=f'<g transform="translate({x},{y}) rotate({r}) scale({s})" fill="{c}"><path d="M-22,2 Q-8,-3 2,0 Q14,2 30,-5 L31,-4 Q16,4 2,4 Q-8,3 -22,2Z"/><path d="M-2,1 Q-8,-16 -24,-25 Q-4,-20 7,1Z"/><path d="M0,2 Q4,-12 -2,-30 Q12,-14 9,2Z" opacity=".85"/></g>'
    return o
def lily(x,y,s,seed=1,stem=300,c=RED,c2='#c4493a',ln=RED3,st='#d98a6a',rot=0):
    r=random.Random(seed);o=f'<g transform="translate({x},{y}) rotate({rot}) scale({s})"><path d="M-4,0 Q-14,{stem*.5} -2,{stem} L5,{stem} Q-4,{stem*.5} 5,0Z" fill="{RED3}"/>'
    for i in range(24):
        a=math.radians(-172+i*7.1+r.uniform(-4,4));L=r.uniform(120,185);mx=math.cos(a)*L*.62;my=math.sin(a)*L*.35+12;ex=math.cos(a)*L*1.03;ey=math.sin(a)*L-24
        o+=f'<path d="M0,0 Q{mx:.0f},{my:.0f} {ex:.0f},{ey:.0f}" fill="none" stroke="{st}" stroke-width="1.7"/><ellipse cx="{ex:.0f}" cy="{ey:.0f}" rx="4" ry="2" fill="{PALE}"/>'
    pet=[(-168,96),(-12,96),(-150,104),(-30,104),(-128,100),(-52,100),(-104,92),(-78,92),(172,78),(8,78),(-160,70),(-20,70),(-92,74),(-120,70),(-60,70),(-140,62),(-40,62)]
    for a,L in pet:
        L*=r.uniform(.9,1.1);b=r.choice([-1,1]) if -100<a<-80 else (-1 if abs(a)>90 else 1);W=13
        o+=f'<g transform="rotate({a})"><path d="M0,0 C{L*.35:.0f},{-W} {L*.7:.0f},{-W-3} {L:.0f},{-b*24:.0f} C{L*1.12:.0f},{-b*46:.0f} {L*.86:.0f},{-b*54:.0f} {L*.8:.0f},{-b*36:.0f} C{L*.95:.0f},{-b*38:.0f} {L*.7:.0f},{W-2} 0,0Z" fill="{r.choice([c,c2,c])}" stroke="{ln}" stroke-width="1.6"/><path d="M8,0 Q{L*.5:.0f},-6 {L*.86:.0f},{-b*18:.0f}" fill="none" stroke="{ln}" stroke-width="1"/></g>'
    return o+'</g>'
def bamboo(x,h,w,seed,c=INK,gap=RED,lean=0):
    r=random.Random(seed);o=f'<g transform="rotate({lean},{x},{h})">';y=h
    while y>-40:
        l=r.uniform(105,140);o+=f'<path d="M{x-w/2},{y} Q{x-w/2+2},{y-l/2} {x-w/2},{y-l+5} H{x+w/2} Q{x+w/2-2},{y-l/2} {x+w/2},{y}Z" fill="{c}"/><rect x="{x-w/2-2}" y="{y-l+1}" width="{w+4}" height="3" fill="{c}"/>'
        y-=l
        if r.random()<.8:
            d=r.choice([-1,1])
            bx,by=x+d*r.uniform(50,95),y-r.uniform(10,60);o+=f'<path d="M{x},{y+3} L{bx},{by}" stroke="{c}" stroke-width="2.4"/>'
            for k in range(8):
                a=r.uniform(15,85);L=r.uniform(42,78);o+=f'<path transform="translate({x+(bx-x)*r.uniform(.5,1):.0f},{y+(by-y)*r.uniform(.5,1):.0f}) rotate({a if d>0 else 180-a})" d="M0,0 Q{L*.4},-8 {L},0 Q{L*.4},7 0,0Z" fill="{c}"/>'
    return o+'</g>'
def sea(w,y,h,c,bg,R=26):
    o=f'<rect y="{y}" width="{w}" height="{h}" fill="{bg}"/>';j=0;yy=y+R*.6
    while yy<y+h+R:
        x=-(R if j%2 else 0)
        while x<w+R:
            o+=''.join(f'<circle cx="{x}" cy="{yy}" r="{R*k}" fill="{bg}" stroke="{c}" stroke-width="1.5"/>' for k in(1,.72,.44,.18));x+=2*R
        yy+=R*.5;j+=1
    return f'<g clip-path="url(#sea{y})"><clipPath id="sea{y}"><rect y="{y}" width="{w}" height="{h}"/></clipPath>{o}</g>'
def mist(w,y,h,c=PAP,op=.8):return f'<ellipse cx="{w*.3}" cy="{y}" rx="{w*.6}" ry="{h}" fill="{c}" opacity="{op}" filter="url(#bl)"/><ellipse cx="{w*.85}" cy="{y+h*.4}" rx="{w*.45}" ry="{h*.8}" fill="{c}" opacity="{op*.8}" filter="url(#bl)"/>'
def koi(f,x,y,w,rot):
    h=w*{'kohaku':309/790,'sanke':330/791,'ogon':300/793}[f];return f'<g transform="translate({x},{y}) rotate({rot})"><image href="{b64(f+"_sh.webp")}" x="{-w/2+12}" y="{-h/2+22}" width="{w}" height="{h}" opacity=".5"/><image href="{b64(f+".webp")}" x="{-w/2}" y="{-h/2}" width="{w}" height="{h}"/></g>'
def svg(w,h,b):return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs><filter id="bl" x="-50%" y="-150%" width="200%" height="400%"><feGaussianBlur stdDeviation="26"/></filter><filter id="b3" x="-60%" y="-200%" width="220%" height="500%"><feGaussianBlur stdDeviation="34"/></filter><filter id="b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter><radialGradient id="gr" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="#b8473a"/><stop offset="1" stop-color="#8a251c"/></radialGradient><radialGradient id="gp" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#f0deb8"/><stop offset="1" stop-color="#d6bd90"/></radialGradient><radialGradient id="lt" cx=".42" cy=".3" r=".9"><stop offset="0" stop-color="#ffe9c0" stop-opacity=".2"/><stop offset=".55" stop-color="#ffe9c0" stop-opacity="0"/><stop offset="1" stop-color="#1a0805" stop-opacity=".22"/></radialGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdae7a"/><stop offset=".6" stop-color="#dfc99f"/><stop offset="1" stop-color="#d2b482"/></linearGradient><radialGradient id="sun" cx=".6" cy=".35"><stop offset="0" stop-color="#f7e9c6"/><stop offset="1" stop-color="#e6c98f"/></radialGradient><linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d211a"/><stop offset="1" stop-color="#5c1612"/></linearGradient></defs>{b}</svg>'
sun=lambda x,y,r,c=RED:f'<circle cx="{x}" cy="{y}" r="{r*1.22}" fill="{c}" opacity=".16" filter="url(#b2)"/><circle cx="{x}" cy="{y}" r="{r}" fill="{dict([(RED,chr(117)+"rl(#gr)"),(PAP,"url(#gp)")]).get(c,c)}"/>'
def hero(w,h,hz,sunx,suny,sr,rsx,rsy,rr,pagx,k=1):
    b=f'<rect width="{w}" height="{h}" fill="url(#sky)"/><circle cx="{sunx}" cy="{suny}" r="{sr*1.5}" fill="#f8e6bb" opacity=".5" filter="url(#bl)"/><circle cx="{sunx}" cy="{suny}" r="{sr}" fill="url(#sun)"/>'
    b+=mount(w,h,hz-215*k,34*k,3,'#d0ab78','#dfc697','#f3e0b4',1.4,peaks=3,veins=2)+mist(w,hz-165*k,30*k,'#e3cb9c',.75)
    b+=mount(w,h,hz-160*k,40*k,8,'#bd7f57','#d4ac7c','#ecc995',1.5,peaks=3,veins=4)+mist(w,hz-104*k,30*k,'#ddbb8b',.7)
    b+=mount(w,h,hz-98*k,42*k,15,'#9c3a2c','#a8503a','#e6bd80',1.6,peaks=3,veins=4)+mist(w,hz-42*k,24*k,'#cc8f63',.5)
    b+=mount(w,h,hz-44*k,28*k,26,'#7d241b','#6b1b15','#d8a86a',1.5,peaks=3,veins=4)
    b+=pagoda(pagx,hz+4,1.15*k)+f'<rect y="{hz}" width="{w}" height="{h-hz}" fill="url(#wat)"/>'
    b+=f'<ellipse cx="{sunx}" cy="{hz+70*k}" rx="{sr*1.5}" ry="{40*k}" fill="#e0a06c" opacity=".3" filter="url(#b3)"/>'
    r=random.Random(9)
    for q in range(17):
        yy=hz+12+q*13*k;L=sr*(1.05-q*.045)*r.uniform(.5,1);x=sunx+r.uniform(-.25,.25)*sr;b+=f'<path d="M{x-L},{yy} Q{x-L/2},{yy-3} {x},{yy} T{x+L},{yy}" fill="none" stroke="#f0c98f" stroke-width="{2.2-q*.07:.1f}" stroke-linecap="round" opacity="{.42-q*.021:.2f}"/>'
    return b
def lines(w,y0,y1,seed=4):
    r=random.Random(seed);o=''
    for i in range(int((y1-y0)/34)):
        y=y0+16+i*34;x=r.uniform(-60,60);o+=f'<path d="M{x},{y} '+' '.join(f'q{40+r.uniform(0,30):.0f},{r.uniform(-14,14):.0f} {120+r.uniform(0,60):.0f},{r.uniform(-7,7):.0f}' for _ in range(int(w/140)+1))+f'" fill="none" stroke="#d99a72" stroke-width="1.1" opacity=".22"/>'
    return o
A={}
# hero phone 780x1180
W,H=780,1560;hz=560
A['hero_m']=(W,H,hero(W,H,hz,360,250,140,610,150,56,590)+pine(120,hz+22,1.15,2)+pine(238,hz+20,.8,5)+f'<path d="M0,{hz-30} Q120,{hz-44} 210,{hz-4} Q290,{hz+22} 330,{hz+26} L0,{hz+46}Z" fill="{INK}"/><path d="M0,{hz-30} Q120,{hz-44} 210,{hz-4} Q290,{hz+22} 330,{hz+26}" fill="none" stroke="{GOLD}" stroke-width="1.6"/>'+cranes([(170,170,1,-8),(100,215,.8,-14),(70,150,.7,-4)])+lines(W,hz+30,H))
W,H=2160,1160;hz=560
A['hero_d']=(W,H,hero(W,H,hz,1130,250,190,1560,170,74,1760,1.15)+pine(200,hz+26,1.6,2)+pine(390,hz+20,1.15,5)+pine(1980,hz+22,1.1,9)+f'<path d="M0,{hz-50} Q230,{hz-70} 420,{hz-8} Q560,{hz+26} 640,{hz+30} L0,{hz+60}Z" fill="{INK}"/><path d="M0,{hz-50} Q230,{hz-70} 420,{hz-8} Q560,{hz+26} 640,{hz+30}" fill="none" stroke="{GOLD}" stroke-width="1.8"/>'+cranes([(640,130,1.3,-8),(740,190,1,-14),(560,230,.9,-4),(840,120,.8,-10)])+lines(W,hz+30,H))
# plain pond tile
A['pond']=(780,1700,f'<rect width="780" height="1700" fill="#64180f"/><rect width="780" height="1700" fill="url(#wat)"/>'+lines(780,0,1700,8)+koi('ogon',640,330,230,120)+koi('kohaku',110,900,260,-70)+koi('sanke',660,1420,260,200))
# stamps 480x600
W,H=480,600
def st(bg,b):return (W,H,f'<rect width="{W}" height="{H}" fill="{bg}"/><rect width="{W}" height="{H}" fill="url(#lt)"/>'+b)
A['s01']=st(RED,sun(240,270,150,PAP)+koi('kohaku',240,275,300,-58)+sea(W,470,130,RED,PAP,30))
pol=lambda n,r,cx,cy,a0=-90:[(cx+r*math.cos(math.radians(a0+i*360/n)),cy+r*math.sin(math.radians(a0+i*360/n))) for i in range(n)]
wh=''.join(f'<path d="M{a[0]:.1f},{a[1]:.1f} L{b[0]:.1f},{b[1]:.1f}"/>' for a,b in zip(pol(12,150,240,235),pol(12,112,240,235)))
q=pol(12,112,240,235)
A['s02']=st(PAP,sun(240,235,150)+f'<g fill="none" stroke="{PALE}" stroke-width="2.4"><circle cx="240" cy="235" r="140"/><circle cx="240" cy="235" r="112"/><circle cx="240" cy="235" r="34"/>{wh}<path d="M{q[1][0]},{q[1][1]} L{q[5][0]},{q[5][1]} L{q[9][0]},{q[9][1]}Z M{q[3][0]},{q[3][1]} L{q[8][0]},{q[8][1]}"/></g>'+''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="{PALE}"/>' for x,y in (q[1],q[5],q[9],q[3],q[8]))+mount(W,H,470,44,7,INK,'#33241e',GOLD,2,peaks=4))
o1=pol(4,140,240,280);o2=pol(4,140,240,280,-45);pp=lambda a:' '.join(f'{x:.0f},{y:.0f}' for x,y in a)
A['s03']=st(INK,f'<g fill="none" stroke="{GOLD}" stroke-width="2.4"><circle cx="240" cy="280" r="172" opacity=".5"/><polygon points="{pp(o1)}"/><polygon points="{pp(o2)}" stroke="#c4493a"/></g>'+sun(240,280,50)+''.join(f'<circle cx="{x}" cy="{y}" r="20" fill="{PAP}" stroke="{RED}" stroke-width="3"/>' for x,y in o1+o2)+koi('ogon',240,280,86,-30))
card=lambda x,r,f:f'<g transform="translate({x},330) rotate({r})"><rect x="-72" y="-125" width="144" height="250" rx="6" fill="{f}" stroke="{GOLD}" stroke-width="2"/><rect x="-60" y="-113" width="120" height="226" fill="none" stroke="{GOLD}" stroke-width="1.2"/></g>'
A['s04']=st(RED,card(165,-17,INK)+card(315,17,INK)+card(240,0,PAP)+sun(240,300,34)+f'<path d="M190,392 Q206,362 218,366 Q230,384 240,364 Q256,340 266,364 Q276,384 290,392Z" fill="{INK}"/>'+lily(420,590,.62,4,60))
rn=lambda x,y,r,d:f'<g transform="translate({x},{y}) rotate({r})"><path d="M-46,-60 Q0,-80 44,-58 Q60,0 46,62 Q0,80 -48,60 Q-60,0 -46,-60Z" fill="#b9a27c" stroke="{INK}" stroke-width="2.4"/><path d="{d}" fill="none" stroke="{RED2}" stroke-width="8" stroke-linecap="round"/></g>'
A['s05']=st(PAP,mount(W,H,250,60,31,'#b98b5c','#cda873',PALE,2,peaks=4)+rn(140,400,-9,'M-12,36 V-36 M-12,-8 L20,-34 M-12,14 L20,-12')+rn(340,410,10,'M-14,36 V-36 L18,-18 L-14,0 L18,36')+rn(240,300,3,'M-22,36 L18,-8 L0,-36 L-18,-8 L22,36')+sun(380,110,44))
hx=lambda x,y,w,ls,c:''.join(f'<rect x="{x}" y="{y+i*36}" width="{w}" height="18" fill="{c}"/>' if l else f'<rect x="{x}" y="{y+i*36}" width="{w*.42}" height="18" fill="{c}"/><rect x="{x+w*.58}" y="{y+i*36}" width="{w*.42}" height="18" fill="{c}"/>' for i,l in enumerate(ls))
A['s06']=st(RED,mount(W,H,390,70,44,RED2,RED3,GOLD,2,peaks=4)+sun(240,235,140,PAP)+hx(160,136,160,[1,0,1,1,0,0],INK)+pine(400,600,1.2,8))
A['s07']=st(INK,f'<path d="M300,90 a140,140 0 1 0 90,214 a118,118 0 1 1 -90,-214Z" fill="{PALE}"/>'+''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{GOLD}"/>' for x,y,r in[(340,150,4),(400,110,3),(390,210,5),(330,240,3),(90,80,3),(60,180,2),(430,300,3)])+sea(W,430,170,GOLD,'#2b1d18',34)+cranes([(330,200,1.2,-10)],PAP))
A['s08']=st(PAP,sun(330,150,74)+mount(W,H,300,70,52,'#a63a2c',RED2,'#e8c58a',2,peaks=1.6)+mist(W,400,30,PAP,.7)+mount(W,H,470,40,57,INK,'#33241e',GOLD,2,peaks=4)+f'<path d="M210,600 C250,540 180,510 240,470 C300,430 230,400 262,360 C280,330 250,310 262,285" fill="none" stroke="{PALE}" stroke-width="9" stroke-linecap="round"/>')
pet=lambda a,L,W_,c:f'<path transform="translate(240,395) rotate({a})" d="M0,0 C{-W_},{-L*.35} {-W_*.8},{-L*.75} 0,{-L} C{W_*.8},{-L*.75} {W_},{-L*.35} 0,0Z" fill="{c}" stroke="{RED2}" stroke-width="2.4"/>'
A['s09']=st(RED,sun(240,250,140,PAP)+pet(-72,170,44,'#d9b487')+pet(72,170,44,'#d9b487')+pet(-46,200,50,'#e3c698')+pet(46,200,50,'#e3c698')+pet(-22,215,52,PALE)+pet(22,215,52,PALE)+pet(0,205,48,'#f3e2bd')+sea(W,410,190,'#cf7a58',RED2,34))
A['s10']=st(PAP,bamboo(80,600,22,3,INK)+f'<path d="M290,0 V120" stroke="{INK}" stroke-width="4"/><rect x="240" y="116" width="100" height="20" fill="{INK}"/><path d="M225,140 Q180,240 225,340 H355 Q400,240 355,140Z" fill="{RED}" stroke="{RED3}" stroke-width="3"/>'+''.join(f'<path d="M{x},140 Q{290+(x-290)*1.75},240 {x},340" fill="none" stroke="{RED3}" stroke-width="1.6"/>' for x in(250,270,310,330))+f'<rect x="240" y="340" width="100" height="18" fill="{INK}"/><path d="M270,358 V450 M290,358 V480 M310,358 V450" stroke="{RED}" stroke-width="4"/><text x="290" y="268" text-anchor="middle" font-size="84" font-weight="700" fill="{PALE}" font-family="KSC">愿</text>')
A['s11']=st(INK,sun(240,250,130,RED)+f'<path d="M206,250 Q240,242 274,250 V480 H206Z" fill="{PAP}"/><path d="M206,262 q8,34 14,4 q6,60 14,6 q6,20 12,-4" fill="{PALE}"/><path d="M240,248 V226" stroke="{INK}" stroke-width="5"/><path d="M240,130 C274,172 268,220 240,228 C212,220 208,172 240,130Z" fill="{GOLD}"/><path d="M240,172 C256,194 252,218 240,222 C228,218 226,194 240,172Z" fill="{PALE}"/><ellipse cx="240" cy="484" rx="112" ry="22" fill="#3a2821" stroke="{GOLD}" stroke-width="2.4"/>'+lily(98,470,.5,6,130)+lily(392,430,.5,9,170))
cr=lambda x,y,s,r,a,b,c:f'<g transform="translate({x},{y}) rotate({r}) scale({s})" stroke="{INK}" stroke-width="2.2" stroke-linejoin="round"><path d="M-40,0 L-46,-190 L-6,-250 L2,0Z" fill="{a}"/><path d="M2,0 L-6,-250 L40,-196 L44,0Z" fill="{b}"/><path d="M-46,-190 L-10,-176 L-6,-250Z M-10,-176 L40,-196 L-6,-250Z" fill="{c}"/><path d="M-10,-176 L2,0"/></g>'
A['s12']=st(PAP,sun(250,220,140)+cr(130,500,.8,-20,'#c9ab7b','#a8885a',PALE)+cr(360,500,.86,20,'#c9ab7b','#a8885a',PALE)+cr(245,510,1.25,0,PALE,'#d3b88a','#fbeecd')+mount(W,H,515,20,71,INK,'#33241e',GOLD,2,peaks=5))
# banners 780x420
A['b02']=(780,420,f'<rect width="780" height="420" fill="{INK}"/><rect width="780" height="420" fill="url(#lt)"/>'+f'<g transform="translate(150,-55) scale(1)">'+A['s02'][2].replace('<rect width="480" height="600" fill="url(#lt)"/>',"").split(f'fill="{PAP}"/>',1)[1].split('<defs>')[0]+'</g>'+mount(780,420,356,30,14,RED2,RED3,GOLD,2,peaks=2.4)+cranes([(130,110,1.1,-8),(190,150,.8,-12)],PAP))
A['b09']=(780,420,f'<rect width="780" height="420" fill="{RED}"/><rect width="780" height="420" fill="url(#lt)"/>'+f'<g transform="translate(150,-60)">'+A['s09'][2].replace('<rect width="480" height="600" fill="url(#lt)"/>',"").split(f'fill="{RED}"/>',1)[1].split('<g clip')[0]+'</g>'+sea(780,330,90,'#cf7a58',RED2,34))
A['lily']=(620,860,lily(330,250,1.35,12,640,rot=4))
def grain(im,alpha,k=1):
    h,w=im.shape[:2];rg=np.random.default_rng(5);n=rg.normal(0,1,(h,w)).astype(np.float32)
    f=cv2.GaussianBlur(n,(3,3),.8)*1.3
    v=cv2.GaussianBlur(rg.normal(0,1,(h,w)).astype(np.float32),(1,31),sigmaX=.4,sigmaY=9)*3.2;hz=cv2.GaussianBlur(rg.normal(0,1,(h,w)).astype(np.float32),(31,1),sigmaX=9,sigmaY=.4)*3.2
    bl=cv2.resize(cv2.GaussianBlur(rg.normal(0,1,(h//20+2,w//20+2)).astype(np.float32),(0,0),2),(w,h))*6
    t=(f*2.2+v*1.5+hz*1.1+bl*2.4)*k;out=im.astype(np.float32)+t[...,None];sp=rg.random((h,w));sp=cv2.GaussianBlur((sp>.9985).astype(np.float32),(3,3),.7)
    return np.clip(out+sp[...,None]*22*k,0,255).astype(np.uint8)

import os
p64=lambda f:'data:image/png;base64,'+base64.b64encode(open('shop/'+f,'rb').read()).decode()
def pim(f,x,y,w,h,rot=0,sh=True):
    s=f'<g transform="translate({x},{y}) rotate({rot})">'
    if sh:s+=f'<image href="{p64(f)}" x="{-w/2+6}" y="{-h/2+16}" width="{w}" height="{h}" style="filter:brightness(0) blur(9px);opacity:.42"/>'
    return s+f'<image href="{p64(f)}" x="{-w/2}" y="{-h/2}" width="{w}" height="{h}"/></g>'
wheel=f'<g fill="none" stroke="{PALE}" stroke-width="2.4"><circle cx="240" cy="235" r="140"/><circle cx="240" cy="235" r="112"/><circle cx="240" cy="235" r="34"/>{wh}<path d="M{q[1][0]},{q[1][1]} L{q[5][0]},{q[5][1]} L{q[9][0]},{q[9][1]}Z M{q[3][0]},{q[3][1]} L{q[8][0]},{q[8][1]}"/></g>'+''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="{PALE}"/>' for x,y in (q[1],q[5],q[9],q[3],q[8]))
S={}   # name:(w,h,svg,alpha)
def base(n,b):S[n]=(*b,False)
H0=lambda W,H,*a:(W,H,hero(W,H,560,*a)+lines(W,590,H))
S['hm']=(*H0(780,1560,360,250,140,610,150,56,590),False);S['hd']=(*H0(2160,1160,1130,250,190,1560,170,74,1760,1.15),False)
W,H=480,600
base('g01',st(RED,sun(240,270,150,PAP)+sea(W,470,130,RED,PAP,30)))
base('g02',st(PAP,sun(240,235,150)+mount(W,H,470,44,7,INK,'#33241e',GOLD,2,peaks=4)))
BOR='#4c130f'
base('g03',st(BOR,A['s03'][2].split('url(#lt)"/>',1)[1].rsplit('<g transform="translate(240,280)',1)[0]))
base('g04',st(RED,lily(420,590,.62,4,60)))
rs=[('rune1.png',142,408,150,167,-8),('rune2.png',342,420,144,167,10),('rune3.png',242,262,196,180,0)]
g5=mount(W,H,250,60,31,'#b98b5c','#cda873',PALE,2,peaks=4)+sun(380,100,44)
base('g05',st(PAP,g5));base('s05',st(PAP,g5+''.join(pim(*r) for r in rs)))
base('g06',st(RED,mount(W,H,390,70,44,RED2,RED3,GOLD,2,peaks=4)+sun(240,235,140,PAP)+pine(400,600,1.2,8)))
base('g07',st(BOR,f'<path d="M300,90 a140,140 0 1 0 90,214 a118,118 0 1 1 -90,-214Z" fill="{PALE}"/>'+sea(W,430,170,GOLD,'#35100c',34)))
base('g08',A['s08'])
base('g09',st(RED,sun(240,250,140,PAP)+sea(W,410,190,'#cf7a58',RED2,34)))
base('g10',st(PAP,bamboo(80,600,22,3,INK)))
g=A['s11'][2];i=g.index('<path d="M240,130');j=g.index('<ellipse cx="240"')
base('g11',(W,H,g[:i]+g[j:]))
g12=sun(240,250,150)+mount(W,H,520,20,71,INK,'#33241e',GOLD,2,peaks=5)
base('g12',st(PAP,g12));base('s12',st(PAP,g12+pim('tree2.png',240,318,258,429)))
base('g22',(780,420,f'<rect width="780" height="420" fill="{BOR}"/><rect width="780" height="420" fill="url(#lt)"/><g transform="translate(150,-55)">{sun(240,235,150)}</g>'+mount(780,420,356,30,14,RED2,RED3,GOLD,2,peaks=2.4)))
S['wheel']=(300,300,f'<g transform="translate(-90,-85)">{wheel}</g>',True)
S['pine']=(360,470,pine(180,460,2,2),True)
S['cardd']=(160,266,f'<g transform="translate(80,-197)">'+card(0,0,INK)+'</g>',True)
S['cardl']=(160,266,f'<g transform="translate(-160,-197)">'+card(240,0,PAP)+sun(240,300,34)+f'<path d="M190,392 Q206,362 218,366 Q230,384 240,364 Q256,340 266,364 Q276,384 290,392Z" fill="{INK}"/></g>',True)
g=A['s10'][2];S['lantern']=(180,490,'<g transform="translate(-200,0)">'+g[g.index('<path d="M290,0'):]+'</g>',True)
S['lily2']=(*A['lily'],True)
W,H=480,600
gnd=lambda y,seed:mount(W,H,y,16,seed,INK,'#33241e',GOLD,2,peaks=3)
base('g01',st(RED,sun(240,262,168,PAP)+mist(W,470,26,'#c98a63',.45)+gnd(545,31)))
base('g06',st(RED,sun(240,196,150,PAP)+mount(W,H,430,54,44,RED2,RED3,GOLD,2,peaks=4)))
base('g08',st(PAP,sun(330,130,74)+mount(W,H,250,70,52,'#a63a2c',RED2,'#e8c58a',2,peaks=1.6)+mist(W,370,30,PAP,.7)+mount(W,H,455,34,57,INK,'#33241e',GOLD,2,peaks=4)))
base('g11',st(RED,sun(240,236,168,PAP)+gnd(478,12)))
base('g12',(W,H,f'<rect width="{W}" height="{H}" fill="{BOR}"/><circle cx="240" cy="290" r="215" fill="#8a251c" opacity=".8" filter="url(#bl)"/><circle cx="240" cy="286" r="196" fill="none" stroke="{GOLD}" stroke-width="1.6" opacity=".6"/>'+mount(W,H,540,14,71,'#33241e','#2a1c17',GOLD,2,peaks=3)))

def roof(cx,y,hw,h,lift,ov=1.0):
    # изогнутая крыша с поднятыми углами
    L,R=cx-hw,cx+hw;t=hw*.46
    d=f'M{L},{y-lift} Q{cx-hw*.72},{y+3} {cx-t*1.18:.0f},{y-h*.42:.0f} Q{cx-t:.0f},{y-h*.72:.0f} {cx-t:.0f},{y-h} H{cx+t:.0f} Q{cx+t:.0f},{y-h*.72:.0f} {cx+t*1.18:.0f},{y-h*.42:.0f} Q{cx+hw*.72},{y+3} {R},{y-lift} Q{cx+hw*.8:.0f},{y+15} {cx+hw*.5:.0f},{y+15} H{cx-hw*.5:.0f} Q{cx-hw*.8:.0f},{y+15} {L},{y-lift}Z'
    o=f'<path d="{d}" fill="{INK}" stroke="{GOLD}" stroke-width="2.4" stroke-linejoin="round"/>'
    for k in range(-9,10):
        a=k/9;o+=f'<path d="M{cx+a*t*.97:.1f},{y-h+3} Q{cx+a*t*1.08:.1f},{y-h*.5:.1f} {cx+a*hw*.74:.1f},{y+12-abs(a)**5*9:.1f}" fill="none" stroke="{GOLD}" stroke-width="1" opacity=".5"/>'
    o+=f'<rect x="{cx-t-7:.0f}" y="{y-h-9}" width="{2*t+14:.0f}" height="10" rx="3" fill="{RED3}" stroke="{GOLD}" stroke-width="1.8"/><path d="M{cx-t-7:.0f},{y-h-3} q-13,-3 -13,-17 q8,8 17,8 M{cx+t+7:.0f},{y-h-3} q13,-3 13,-17 q-8,8 -17,8" fill="{RED3}" stroke="{GOLD}" stroke-width="1.8"/>'
    return o
lat=lambda x,y,w,h,n=3:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#f0c98a" stroke="{GOLD}" stroke-width="2"/>'+''.join(f'<path d="M{x+w*i/n:.1f},{y} v{h}" stroke="{RED3}" stroke-width="2.4"/>' for i in range(1,n))+''.join(f'<path d="M{x},{y+h*i/4:.1f} h{w}" stroke="{RED3}" stroke-width="2.4"/>' for i in range(1,4))+f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" stroke="{RED3}" stroke-width="4"/>'
col=lambda x,y,h:f'<rect x="{x-7}" y="{y}" width="14" height="{h}" fill="{RED}" stroke="{RED3}" stroke-width="1.6"/><path d="M{x-2},{y} v{h}" stroke="#d98a6a" stroke-width="1.6" opacity=".6"/>'
house=f'<rect x="176" y="222" width="128" height="46" fill="{RED2}" stroke="{RED3}" stroke-width="2"/>'+''.join(lat(x,230,30,32,2) for x in(184,225,266))+roof(240,222,136,54,20)
house+=f'<rect x="98" y="336" width="284" height="122" fill="{RED2}" stroke="{RED3}" stroke-width="2"/>'+lat(112,356,50,84)+lat(318,356,50,84)+f'<circle cx="240" cy="402" r="54" fill="#f6d79b" stroke="{GOLD}" stroke-width="5"/><circle cx="240" cy="402" r="59" fill="none" stroke="{RED3}" stroke-width="3"/><path d="M202,440 Q214,404 226,410 Q240,384 252,408 Q266,398 278,440Z" fill="{INK}" opacity=".8"/>'+''.join(col(x,334,126) for x in(100,172,308,380))+roof(240,334,196,72,28)
house+=f'<path d="M70,458 H410 V474 H70Z" fill="#cdb488" stroke="{INK}" stroke-width="2"/><path d="M54,474 H426 V492 H54Z" fill="#b99c6c" stroke="{INK}" stroke-width="2"/><path d="M196,458 H284 L300,520 H180Z" fill="#dcc7a0" stroke="{INK}" stroke-width="2"/>'+''.join(f'<path d="M{196-i*4},{458+i*15.5:.0f} H{284+i*4}" stroke="{INK}" stroke-width="1.6"/>' for i in range(1,4))
W,H=480,600
base('g01',st(RED,sun(240,232,172,PAP)+mist(W,452,26,'#c98a63',.4)+house+pine(54,560,.95,12)+gnd(545,31).replace('<rect','<rect')))
base('b28',(780,420,f'<rect width="780" height="420" fill="{PAP}"/><rect width="780" height="420" fill="url(#lt)"/>'+sun(610,92,58)+mount(780,420,215,56,52,'#a63a2c',RED2,'#e8c58a',2,peaks=2)+mist(780,290,26,PAP,.6)+mount(780,420,345,26,57,INK,'#33241e',GOLD,2,peaks=4)))
sc=lambda x0,y0,w,h,R=17:(lambda o:o)(''.join(f'<circle cx="{x0+i*2*R+(R if j%2 else 0)}" cy="{y0+j*R*.5+R}" r="{R*k:.1f}" fill="#8e2a20" stroke="#d9ab62" stroke-width="1.3"/>' for j in range(int(h/(R*.5))+2) for i in range(-1,int(w/(2*R))+2) for k in(1,.7,.4)))
rb='M190,46 L62,62 Q32,66 28,96 L10,264 Q9,277 24,279 L112,287 Q125,287 127,273 L139,200 L128,396 Q128,408 140,409 L300,409 Q312,408 312,396 L301,200 L313,273 Q315,287 328,287 L416,279 Q431,277 430,264 L412,96 Q408,66 378,62 L250,46 Q220,64 190,46Z'
robe=f'<defs><linearGradient id="rs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1a17"/><stop offset=".55" stop-color="#3a1613"/><stop offset="1" stop-color="#5c1a14"/></linearGradient><clipPath id="rc"><path d="{rb}"/></clipPath></defs><rect x="2" y="26" width="436" height="13" rx="6.5" fill="#3b2219" stroke="{GOLD}" stroke-width="1.6"/><circle cx="8" cy="32" r="10" fill="{GOLD}"/><circle cx="432" cy="32" r="10" fill="{GOLD}"/><path d="M190,46 Q190,30 197,22 H243 Q250,30 250,46 Q220,64 190,46Z" fill="#efdcb4" stroke="{GOLD}" stroke-width="1.6"/><path d="{rb}" fill="url(#rs)"/><g clip-path="url(#rc)">{sc(120,352,200,70)}<g transform="rotate(-4,60,280)">{sc(-10,236,82,60)}</g><g transform="rotate(4,380,280)">{sc(345,236,100,60)}</g>'+''.join(f'<path d="M{x},{y} Q{x+dx},{(y+z)/2} {x+dx*.6},{z}" fill="none" stroke="#120a08" stroke-width="{lw}" opacity=".38" filter="url(#b1)"/><path d="M{x+5},{y} Q{x+dx+5},{(y+z)/2} {x+dx*.6+5},{z}" fill="none" stroke="#c98a63" stroke-width="{lw*.5}" opacity=".16" filter="url(#b1)"/>' for x,y,dx,z,lw in((80,70,-14,270,9),(104,74,-6,280,7),(56,80,-16,262,7),(360,70,14,270,9),(336,74,6,280,7),(386,80,16,262,7),(160,210,-6,400,9),(196,230,4,404,7),(246,230,-3,404,7),(282,210,6,400,9)))+f'</g><path d="M190,46 Q172,120 139,200 M250,46 Q268,120 301,200" fill="none" stroke="{GOLD}" stroke-width="1.3" opacity=".7"/><path d="M190,46 Q220,64 250,46 L256,56 Q220,76 184,56Z" fill="{GOLD}"/><path d="{rb}" fill="none" stroke="{GOLD}" stroke-width="2.6" stroke-linejoin="round"/>'

def lot(x,y,sc,cols=('#b8473a','#c9604c','#dd8a6c','#eeb291'),op=1):
    o=f'<g transform="translate({x},{y}) scale({sc})">'
    for a,L,w,c in((-80,150,40,0),(80,150,40,0),(-62,182,46,0),(62,182,46,0),(-40,205,50,1),(40,205,50,1),(-19,220,52,2),(19,220,52,2),(0,205,46,3)):
        o+=f'<g transform="rotate({a*op})"><path d="M0,0 C{-w},{-L*.35} {-w*.8},{-L*.75} 0,{-L} C{w*.8},{-L*.75} {w},{-L*.35} 0,0Z" fill="{cols[c]}" stroke="#741d18" stroke-width="2.4"/><path d="M0,-12 V{-L*.8:.0f} M0,-14 Q{-w*.42:.0f},{-L*.4:.0f} {-w*.24:.0f},{-L*.74:.0f} M0,-14 Q{w*.42:.0f},{-L*.4:.0f} {w*.24:.0f},{-L*.74:.0f}" fill="none" stroke="#741d18" stroke-width="1.1" opacity=".45"/></g>'
    return o+'</g>'
def leaf(x,y,rx,ry,c='#33241e'):
    v=''.join(f'<path d="M{x},{y-ry*.12:.0f} L{x+rx*.93*math.cos(a):.0f},{y+ry*.93*math.sin(a):.0f}"/>' for a in [i*math.pi/7 for i in range(14)])
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" stroke="{GOLD}" stroke-width="2"/><g stroke="{GOLD}" stroke-width="1" opacity=".55">{v}</g>'
base('g04',st(RED,leaf(410,592,92,30)+lot(412,582,.5)))
S['lotus']=(620,860,f'<path d="M306,330 C292,520 330,640 300,860" stroke="#5c1612" stroke-width="13" fill="none"/><path d="M470,640 C462,720 482,800 470,860" stroke="#5c1612" stroke-width="9" fill="none"/>'+leaf(456,622,150,46,'#4a2219')+leaf(150,768,132,38,'#33241e')+lot(306,342,1.36)+lot(520,470,.42,('#a83a2e','#b8473a','#c9604c','#dd8a6c'),.42)+'<path d="M516,470 C520,540 500,590 492,612" stroke="#5c1612" stroke-width="7" fill="none"/>',True)
base('hero_m',A['hero_m']);base('hero_d',A['hero_d'])
W,H=480,760
base('cday',(W,H,f'<rect width="480" height="760" fill="#4c130f"/><rect width="480" height="760" fill="url(#lt)"/><circle cx="240" cy="236" r="210" fill="#a8503a" opacity=".5" filter="url(#bl)"/>'+mount(480,760,430,50,52,'#8a2a20','#6b1b15','#d8a86a',2,peaks=2)+mist(480,470,24,'#c98a63',.4)+f'<rect y="488" width="480" height="272" fill="#64180f"/>'+lines(480,492,760,6)+leaf(70,716,96,26)+leaf(424,560,60,14)+lot(84,708,.42)))
S['robe']=(440,440,'<defs><filter id="b1" x="-200%" y="-20%" width="500%" height="140%"><feGaussianBlur stdDeviation="4"/></filter></defs>'+robe,True)
async def main():
    want=sys.argv[1:] or list(S)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=await b.new_page(device_scale_factor=2)
        for n in want:
            w,h,s,al=S[n];await pg.set_viewport_size({'width':w,'height':h});await pg.goto('http://localhost:8767/')
            await pg.set_content(f'<style>@font-face{{font-family:KSC;src:url(http://localhost:8767/noto-serif-sc-koi-600.woff2)}}body{{margin:0;background:transparent}}svg{{display:block}}</style>'+svg(w,h,s));await pg.wait_for_timeout(250)
            raw=await pg.screenshot(omit_background=True);im=cv2.imdecode(np.frombuffer(raw,np.uint8),cv2.IMREAD_UNCHANGED).astype(np.float32)
            if al and im.shape[2]==4:   # premultiply before shrinking: clean edges
                a=im[...,3:]/255;pm=cv2.resize(im[...,:3]*a,(w,h),interpolation=cv2.INTER_AREA);a=cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)[...,None]
                g=grain(np.clip(pm/np.maximum(a,1e-3),0,255),None);cv2.imwrite(f'art3/{n}.webp',np.dstack([g,(a*255).astype(np.uint8)]),[cv2.IMWRITE_WEBP_QUALITY,88])
            else:
                im=cv2.resize(im[...,:3],(w,h),interpolation=cv2.INTER_AREA);g=grain(im,None)
                if n in('hm','hd','hero_m','hero_d'):
                    t=np.clip((np.arange(h)-(h-220))/200,0,1)[:,None,None];g=(g*(1-t)+np.array([0x12,0x16,0x5c])*t).astype(np.uint8)
                cv2.imwrite(f'art3/{n}.jpg',g,[cv2.IMWRITE_JPEG_QUALITY,87])
        await b.close()
asyncio.run(main())
