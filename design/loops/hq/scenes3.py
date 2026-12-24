from core import *
from scenes2 import pre
# ---- crisp Chinese clouds: round puffs with one gold contour and scroll lines inside
def clouds(w,h,seed,top,bot,line,rmin,rmax,lw=2.2,base=.55,ends=False):
    """a bank of clouds w by h; puffs along the upper edge, solid below"""
    r=random.Random(seed);c=[];x=-rmax
    while x<w+rmax:
        a=r.uniform(rmin,rmax);y=h*base+r.uniform(-.16,.1)*h-a*.25;c.append((x,y,a));x+=a*r.uniform(.75,1.25)
    if ends:c=[(x,y+h*.34*abs(2*x/w-1)**2.4,a*(1-.5*abs(2*x/w-1)**2)) for x,y,a in c if a<x<w-a]
    for _ in range(int(len(c)*.5)):
        k=r.choice(c);c.append((k[0]+r.uniform(-.5,.5)*k[2],k[1]-k[2]*r.uniform(.45,.8),k[2]*r.uniform(.45,.7)))
    g=f'<defs><linearGradient id="q{seed}" gradientUnits="userSpaceOnUse" x1="0" y1="{h*.05:.0f}" x2="0" y2="{h*.95:.0f}"><stop offset="0" stop-color="{top}"/><stop offset="1" stop-color="{bot}"/></linearGradient><linearGradient id="f{seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="k{seed}"><rect x="-200" y="-200" width="{w+400}" height="{h+200}" fill="url(#f{seed})"/></mask></defs><g mask="url(#k{seed})">'
    o=''.join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{a+lw:.0f}" fill="{line}"/>' for x,y,a in c)+f'<rect x="{w*.2 if ends else -10:.0f}" y="{h*base:.0f}" width="{w*.6 if ends else w+20:.0f}" height="{h}" fill="url(#q{seed})"/>'+''.join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{a:.0f}" fill="url(#q{seed})"/>' for x,y,a in c)
    o+=f'<g fill="none" stroke="{line}" stroke-linecap="round" stroke-width="{lw*.8:.1f}">'
    done=[]
    for x,y,a in c:
        if a<rmin*.7 or any(math.hypot(x-u,y-v)<.8*(a+b) for u,v,b in done):continue
        done.append((x,y,a))
        d=r.choice((-1,1));q=[]
        for i in range(46):
            u=i/45;b=math.pi*(-.95+2.6*u)*d-(math.pi/2 if d>0 else math.pi/2);R=a*(.74-.52*u);q.append((x+R*math.cos(b),y+a*.08+R*math.sin(b)))
        o+=f'<path d="{P(q)}" opacity="{r.uniform(.45,.75):.2f}"/>'
    return layer(g+o+'</g></g>',w,h)
def mk_emotions():
    sky=vgrad([(0,'#7d342c'),(.14,'#bf6d52'),(.3,'#efbf8f'),(.46,'#f8e0b6'),(1,'#a4503f')]);sun=ball('#fff3d6','#f7c48a',.04,3)
    B=[(clouds(1700,330,11,'#f6dcb4','#e0a884','#c98a56',46,84,1.8),1700,330,395,6,.0),(clouds(1700,420,12,'#f3c9a0','#c97a60','#f0cc92',62,112,2.2),1700,420,560,-8,.35),(clouds(1700,520,13,'#dd957a','#a04a3c','#f0c88c',80,146,2.6),1700,520,800,10,.6),(clouds(1900,640,14,'#b9584a','#6f231d','#e6b272',104,190,3.),1900,640,1070,-9,.2),(clouds(1900,700,15,'#7c2a22','#3a0f0d','#cf9656',130,220,3.4),1900,700,1330,7,.8)]
    pg=layer(pagoda(150,300,.8,'#8a2a20','#f0c88c'),300,320);mi=Mist(33)
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();sy=292-10*c;glow(im,360,sy,680,(255,222,170),.38);rays(im,360,sy,t,(255,226,180),.3,1300);disc(im,360,sy,132,sun);glow(im,360,sy,300,(255,236,196),.3+.12*c)
        for k,(aa,hh,s) in enumerate([(0,0,1.),(-76,36,.8),(-66,-42,.74),(-146,0,.68)]):
            if k<4:crane(im,(t/T*1020)%1020-90+aa,300+hh+12*ss(t,2,k*.2),s*.9,t*.8+k*.3,(90,30,26))
        for i,(l,w,h,y,v,p) in enumerate(B):
            x=-(w-W)/2+v*(t-T/2)*1.6+ (22+i*8)*math.sin(TAU*(t/T+p))*.4;over(im,l,[[1,0,x],[0,1,y-h*.5+(5+2*i)*math.sin(TAU*(t/T+p))-8*c]])
            if i==1:over(im,pg,[[1,0,360+4*ss(t)],[0,1,455]])
            if i<4:glow(im,360,y+40,520,(255,214,160),.10*(1-i*.2),.4)
        motes(im,t,14,41,(255,240,210),240,1000,.45);return finish(im,t)
    return f
def mk_relax():
    hz=560;sky=vgrad([(0,'#7d2f27'),(.14,'#c96f4c'),(.28,'#f0b880'),(.37,'#ffe2b2')]);sun=ball('#fff0c8','#f5a860',.04,3);mi=Mist(71);ms=mounts([(58,30,143,'#b0604a','#d59872','#f7d0a0',4,2),(24,15,150,'#7d2a20','#93372a','#e8b47c',5,2)],hz)
    lk=Lake(hz,'#5a1f1c','#d98a62',(.95,.8,.72),.8);C=['#e2a273','#d58a62','#c67454','#b25f47','#9c4a3a','#84372c','#6b281f','#541c16','#3f1310']
    # each swell is a drawn sheet: one smooth crest, a gold edge and thin parallel lines under it
    N=9;SW=1500;L=[]
    for i in range(N):
        d=(i+.6)/N;A=9+34*d;wl=300+430*d;f0=lambda x,i=i,A=A,wl=wl:60+A*(math.sin(TAU*x/wl+i*1.7)+.35*math.sin(TAU*x/(wl*.5)+i*2.9))
        xs=[x for x in range(-20,SW+21,10)];p=[(x,f0(x)) for x in xs];h=int(150+190*d);g=f'<defs><linearGradient id="s{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C[max(0,i-1)]}"/><stop offset="1" stop-color="{C[i]}"/></linearGradient></defs><path d="{P(p)} L{SW+20},{h} L-20,{h}Z" fill="url(#s{i})"/><path d="{P(p)}" fill="none" stroke="#ffdfa6" stroke-width="{1.6+2.2*d:.1f}"/>'
        for k in range(1,5):g+=f'<path d="{P([(x,y+k*(7+12*d)*(1+.12*k)) for x,y in p])}" fill="none" stroke="#f3c48a" stroke-width="{1+.7*d:.1f}" opacity="{.5-.1*k:.2f}"/>'
        L.append((layer(g,SW,h),wl,d))
    boat=layer('<path d="M14,86 Q70,108 132,84 Q124,112 74,114 Q26,112 14,86Z" fill="#241310" stroke="#e8b878" stroke-width="2"/><path d="M72,88 V8" stroke="#241310" stroke-width="3.4"/><path d="M76,12 Q122,40 116,80 L76,84Z" fill="#a8362a" stroke="#f0c88c" stroke-width="2"/><path d="M68,20 Q34,48 34,80 L68,84Z" fill="#8a251c" stroke="#f0c88c" stroke-width="2"/><path d="M80,34 L108,40 M80,56 L115,60 M64,42 L46,48 M64,62 L37,64" stroke="#f0c88c" stroke-width="1.4"/>',146,120,3)
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();glow(im,360,430,620,(255,206,140),.42);disc(im,360,430,138,sun);glow(im,360,430,280,(255,234,186),.32+.1*c);mi.draw(im,300,80,(250,200,150),.45,t,9)
        for i,(a,h,s) in enumerate([(0,0,.8),(-60,24,.62),(-52,-26,.55)]):crane(im,(t/T*980)%980-90+a,230+h+8*ss(t,2,i*.2),s,t*.8+i*.3,(110,40,30))
        full(im,ms[0],-3*ss(t));full(im,ms[1],-5*ss(t));lk.draw(im,t,360,(255,226,170),130,1.1)
        for i,(l,wl,d) in enumerate(L):
            y=hz+50+(H-hz-60)*((i+.35)/N)**1.32;x=-(wl*(1 if i%2 else -1)*(t/T))-(wl if i%2==0 else 0)+0;x=x if i%2==0 else x
            x=-wl+(wl*t/T if i%2 else -wl*t/T+0);x=-wl+((wl*t/T) if i%2 else (wl-wl*t/T))
            over(im,l,[[1,0,x],[0,1,y-60+(4+11*d)*math.sin(TAU*(t/T*2+i*.17))]])
            if i==2:over(im,boat,place(392+16*ss(t),y-46+(4+11*d)*math.sin(TAU*(t/T*2+i*.17)),.92,.05*ss(t,2,.2),146,120,.5,.6))
        motes(im,t,14,19,(255,230,180),480,900,.5);return finish(im,t)
    return f
# ---- a koi seen from the side, as on an old print
def koi_side(bend,wag,L=430):
    n=60;pt=[];a=0.;x=y=0.;th=[]
    for i in range(n+1):
        s=i/n;k=bend*(.25+1.1*s)+wag*max(0,s-.35)**1.1*3.4;pt.append((x,y));th.append(math.pi+k*.9);x+=math.cos(th[-1])*L*.78/n;y+=math.sin(th[-1])*L*.78/n
    wd=lambda s:L*.128*(max(0,min(1,(s+.012)/.24))**.55)*(1-.72*max(0,(s-.3)/.7)**1.25)
    off=lambda i,k:(pt[i][0]-math.sin(th[i])*wd(i/n)*k*-1*-1,pt[i][1]+math.cos(th[i])*wd(i/n)*k)
    # heading left to right: "up" is the back
    up=[off(i,1) for i in range(n+1)];dn=[off(i,-1) for i in range(n+1)]
    if up[20][1]>dn[20][1]:up,dn=dn,up;sg=-1
    else:sg=1
    A=lambda i,k:off(i,k*sg);out=f'M{up[0][0]:.1f},{up[0][1]:.1f} L'+' L'.join(f'{a:.1f},{b:.1f}' for a,b in up)+' L'+' L'.join(f'{a:.1f},{b:.1f}' for a,b in dn[::-1])+'Z'
    o='<defs><linearGradient id="kb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6e2"/><stop offset=".6" stop-color="#f7e3c4"/><stop offset="1" stop-color="#e3b88f"/></linearGradient><linearGradient id="kr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a82318"/><stop offset="1" stop-color="#d8492e"/></linearGradient>'+f'<clipPath id="kc"><path d="{out}"/></clipPath></defs>'
    LN='#7a2018'
    def fin(i,k,ln,ang,wid,m=7,col='#f6d9b4',bow=.25,op=.96):
        x0,y0=A(i,k);b=th[i]+ang*sg*-1 if False else th[i];q=[];r=[]
        base=math.atan2(A(i,k*2)[1]-pt[i][1],A(i,k*2)[0]-pt[i][0])
        for j in range(m+1):
            u=j/m;g=base+(math.pi/2*0)+ (ang+wid*(u-.5))*(1 if k*sg*1>0 else -1);l=ln*(.72+.28*math.sin(math.pi*(.2+.7*u)));q.append((x0+math.cos(g)*l,y0+math.sin(g)*l))
        d=f'M{x0:.1f},{y0:.1f} Q{(x0+q[0][0])/2:.1f},{(y0+q[0][1])/2-ln*.05:.1f} {q[0][0]:.1f},{q[0][1]:.1f} '+' '.join(f'Q{(a[0]+b_[0])/2*1.0+(a[0]-x0)*.06:.1f},{(a[1]+b_[1])/2+(a[1]-y0)*.06:.1f} {b_[0]:.1f},{b_[1]:.1f}' for a,b_ in zip(q,q[1:]))+'Z'
        return f'<path d="{d}" fill="{col}" stroke="{LN}" stroke-width="2" stroke-linejoin="round" opacity="{op}"/>'+''.join(f'<path d="M{x0:.1f},{y0:.1f} L{x0+(a[0]-x0)*.9:.1f},{y0+(a[1]-y0)*.9:.1f}" stroke="{LN}" stroke-width="1" opacity=".55"/>' for a in q[1:-1])
    # tail: two long lobes
    tx,ty=pt[n];ta=th[n];tl=''
    for sd in(-1,1):
        q=[]
        for j in range(8):
            u=j/7;g=ta+sd*(.12+.62*u);l=L*.30*(.62+.42*u-.12*u*u);q.append((tx+math.cos(g)*l,ty+math.sin(g)*l))
        b0=A(n,sd*1.0*(1 if True else 1));tl+=f'<path d="M{pt[n-3][0]:.1f},{pt[n-3][1]:.1f} L{b0[0]:.1f},{b0[1]:.1f} Q{(b0[0]+q[-1][0])/2+math.cos(ta+sd*1.4)*L*.03:.1f},{(b0[1]+q[-1][1])/2+math.sin(ta+sd*1.4)*L*.03:.1f} {q[-1][0]:.1f},{q[-1][1]:.1f} '+' '.join(f'L{a:.1f},{b:.1f}' for a,b in q[::-1])+f'Z" fill="#f4cfa6" stroke="{LN}" stroke-width="2" stroke-linejoin="round"/>'+''.join(f'<path d="M{tx:.1f},{ty:.1f} L{tx+(a-tx)*.94:.1f},{ty+(b-ty)*.94:.1f}" stroke="{LN}" stroke-width="1" opacity=".5"/>' for a,b in q)
    # dorsal: a long sail
    ds=[A(i,.92) for i in range(19,41)];tp=[]
    for j,i in enumerate(range(19,41)):
        u=j/21;l=(1+(.62*math.sin(math.pi*min(1,u*1.5)**.7)*(1-u*.45)+.12)*1.25);a,b=A(min(n,i+3),l);tp.append((a,b))
    o+=tl+f'<path d="{P(ds)} L'+' L'.join(f'{a:.1f},{b:.1f}' for a,b in tp[::-1])+f'Z" fill="#e2694a" stroke="{LN}" stroke-width="2" stroke-linejoin="round"/>'+''.join(f'<path d="M{a[0]:.1f},{a[1]:.1f} L{b[0]:.1f},{b[1]:.1f}" stroke="{LN}" stroke-width="1" opacity=".6"/>' for a,b in list(zip(ds,tp))[2::3])
    o+=fin(31,-.9,L*.15,-.55,.7)+fin(43,-.9,L*.12,-.6,.6)
    o+=f'<path d="{out}" fill="url(#kb)"/><g clip-path="url(#kc)">'
    for i0,i1,dp in((5,13,.15),(18,31,-.2),(38,50,.05)):
        r=random.Random(i0);q=[A(i,1.2) for i in range(i0,i1+1)]+[A(i,dp+.22*math.sin((i-i0)*1.1+i0)) for i in range(i1,i0-1,-1)];o+=f'<path d="{P(q)}Z" fill="url(#kr)" stroke="#8e1d14" stroke-width="1.2" stroke-linejoin="round"/>'
    for i in range(13,54,2):   # scales
        for k in range(-3,4):
            c=k/3.4+(.145 if (i//2)%2 else 0);a,b=A(i,c);R=wd(i/n)*.2;t0=th[i];o+=f'<path d="M{a+math.cos(t0+1.25)*R:.1f},{b+math.sin(t0+1.25)*R:.1f} Q{a+math.cos(t0)*R*1.7:.1f},{b+math.sin(t0)*R*1.7:.1f} {a+math.cos(t0-1.25)*R:.1f},{b+math.sin(t0-1.25)*R:.1f}" fill="none" stroke="#a2583a" stroke-width="1.1" opacity=".55"/>'
    g=[A(i,k) for i,k in((11,.86),(13,.5),(13.0.__int__(),0),(12,-.5),(10,-.9))];o+=f'<path d="{P(g)}" fill="none" stroke="{LN}" stroke-width="2.2" stroke-linejoin="round"/></g><path d="{out}" fill="none" stroke="{LN}" stroke-width="2.6" stroke-linejoin="round"/>'
    ex,ey=A(6,.32);o+=f'<circle cx="{ex:.1f}" cy="{ey:.1f}" r="{L*.0155:.1f}" fill="#f6c65c" stroke="{LN}" stroke-width="1.6"/><circle cx="{ex+1:.1f}" cy="{ey:.1f}" r="{L*.008:.1f}" fill="#1c0d0a"/>'
    m0,m1=A(0,-.2),A(3,-.42);o+=f'<path d="M{m0[0]+L*.012:.1f},{m0[1]:.1f} Q{(m0[0]+m1[0])/2:.1f},{m1[1]-2:.1f} {m1[0]:.1f},{m1[1]:.1f}" fill="none" stroke="{LN}" stroke-width="2"/><path d="M{m0[0]:.1f},{m0[1]+4:.1f} q{L*.012:.1f},{L*.03:.1f} {-L*.01:.1f},{L*.055:.1f} M{m0[0]-9:.1f},{m0[1]+7:.1f} q{L*.006:.1f},{L*.025:.1f} {-L*.012:.1f},{L*.04:.1f}" fill="none" stroke="{LN}" stroke-width="1.8" stroke-linecap="round"/>'
    o+=fin(14,-.55,L*.19,-.75,.85)
    cx,cy=pt[n//2];return f'<g transform="translate({330-cx:.1f},{260-cy:.1f})">{o}</g>'
def mk_falls():
    Y0=432;hz=905;sky=vgrad([(0,'#3a1416'),(.16,'#7f2c22'),(.34,'#d57c4a'),(.5,'#f6cb90')]);sun=ball('#fff0c8','#f3a862',.05,3);w=W+2*PAD;mi=Mist(107)
    ms=mounts([(380,56,213,'#c8744e','#e6aa78','#ffe0ae',3,3),(270,60,221,'#a84a34','#c9704c','#f2c48c',3,4)],hz)
    def cliff(sd):   # stepped rock on both sides
        r=random.Random(7 if sd<0 else 12);x0=272 if sd<0 else w-272;q=[];y=430
        while y<hz+30:q+=[(x0+sd*-1*r.uniform(-4,8)*-1,y),(x0+sd*-1*-r.uniform(8,20),y+r.uniform(22,40)),(x0+sd*-1*-r.uniform(4,16),y+r.uniform(52,76))];y=q[-1][1]+4
        e=-20 if sd<0 else w+20;top=[(e,330+40*(sd>0)),((e+x0)/2,372+20*(sd>0)),(x0-sd*-1*30,410)];d=P(top+q)+f' L{x0},{hz+60} L{e},{hz+60}Z'
        o=f'<defs><linearGradient id="c{sd}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a2f22"/><stop offset=".55" stop-color="#571812"/><stop offset="1" stop-color="#2b0c0a"/></linearGradient><clipPath id="d{sd}"><path d="{d}"/></clipPath></defs><path d="{d}" fill="url(#c{sd})" stroke="#e8b06c" stroke-width="2.4" stroke-linejoin="round"/><g clip-path="url(#d{sd})" fill="none" stroke="#dc9c5c">'
        for k in range(1,9):o+=f'<path d="{P([(x+sd*(k*24+6*math.sin(i+k)),yy+7*math.sin(i*1.3+k)) for i,(x,yy) in enumerate(top[1:]+q)])}" stroke-width="1.4" opacity="{.62-.06*k:.2f}"/>'
        return o+'</g>'
    lip=layer(f'<path d="M160,{Y0-26} Q420,{Y0-44} 680,{Y0-26} L700,{Y0+40} Q{420+155},{Y0+10} {420+150},{Y0+4} Q420,{Y0-12} {420-150},{Y0+4} Q{420-155},{Y0+10} 140,{Y0+40}Z" fill="#6b2118" stroke="#e8b06c" stroke-width="2.2"/><path d="M{420-150},{Y0+4} Q420,{Y0-14} {420+150},{Y0+4} L{420+152},{Y0+26} Q420,{Y0+4} {420-152},{Y0+26}Z" fill="#fff3da" stroke="#d99a62" stroke-width="1.6"/>')
    cl=texture(layer(cliff(-1)+cliff(1)+pine(104,372,1.15,4,'#e0a650','#1a0908')+pine(w-96,392,1.35,8,'#e0a650','#1a0908')+pine(w-190,412,.7,3,'#e0a650','#1a0908')),9)
    gate=layer(f'<g stroke="{GOLD}" stroke-width="2"><rect x="-128" y="0" width="17" height="160" fill="{RED}"/><rect x="111" y="0" width="17" height="160" fill="{RED}"/><rect x="-152" y="26" width="304" height="13" fill="{RED2}"/></g><g transform="translate(-240,-90)">{roof(240,96,178,62,26)}</g><rect x="-34" y="14" width="68" height="40" fill="{RED3}" stroke="{GOLD}" stroke-width="2"/><path d="M-20,34 q10,-14 20,0 t20,0" fill="none" stroke="{GOLD}" stroke-width="2.4"/>'.join(('<g transform="translate(230,150)">','</g>')),460,330)
    # the water: a drawn curtain of long lines that falls without a seam
    FH=600;r=random.Random(5);cw=310;o=f'<rect width="{cw}" height="{FH*2}" fill="#efc39b"/>'
    for i in range(46):
        x=r.uniform(0,cw);col=r.choice(['#fbe9c8','#f6d6ac','#fff3da','#e2a27e','#d58a6a','#fdf0d6','#fff8e6']);wd=r.uniform(2,11);a=r.uniform(2,7);ph=r.uniform(0,6);q=[(x+a*math.sin(TAU*y/FH*r_+ph),y) for r_ in(r.choice((1,2)),) for y in range(-20,FH*2+21,20)];o+=f'<path d="{P(q)}" fill="none" stroke="{col}" stroke-width="{wd:.1f}" opacity="{r.uniform(.55,.95):.2f}"/>'
    for i in range(70):
        x=r.uniform(4,cw-4);y=r.uniform(0,FH);l=r.uniform(40,170);col=r.choice(['#fffaf0','#fff1d6','#b9644c'])
        for k in(-1,0,1):o+=f'<path d="M{x:.0f},{y+k*FH:.0f} v{l:.0f}" stroke="{col}" stroke-width="{1.4+(i%3)*.8:.1f}" stroke-linecap="round" opacity=".9"/>'
    curt=layer(o,cw,FH*2);
    foam=[clouds(620,150,31,'#fff3da','#f0c9a0','#d69a62',26,50,2.,.62,True),clouds(620,130,32,'#fbe3c0','#dfa57f','#c98452',22,42,1.8,.66,True)]
    fishes=[[layer(koi_side(.42-.92*j/11,.32*math.sin(TAU*k/12)),660,520) for k in range(12)] for j in range(12)]
    lk=Lake(hz,'#1f0b0b','#a14c38',(.92,.78,.7),.9);PL=layer(leaf(120,100,112,28,'#4a2219')+lot(116,94,.34),240,140)
    A0,A1=1.6,7.2;B0,B1=(96,hz+60),(664,hz+70)
    arc=lambda q:(B0[0]+(B1[0]-B0[0])*q,hz+70-(4*q*(1-q))**.92*760)
    dr=rng(26,91,6)
    def splash(im,x,y,k):   # drops and rings, k 0..1
        if not 0<k<1:return
        for a,b,c,d,e,g in dr:
            an=-math.pi*(.12+.76*a);v=(150+260*b);X=x+math.cos(an)*v*k*.7;Y=y+math.sin(an)*v*k+430*k*k;z=(3+7*c)*(1-k*.5)
            if Y<y+8:glow(im,X,Y,z*2.6,(255,236,204),.35*(1-k));glow(im,X,Y,z,(255,248,228),1.1*(1-k)**.5,pw=.7)
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();glow(im,360,330,620,(255,190,120),.42);disc(im,360,318,196,sun);glow(im,360,318,360,(255,226,170),.26+.1*c);full(im,ms[0],-3*ss(t));mi.draw(im,560,70,(250,206,160),.7,t,10);full(im,ms[1],-5*ss(t))
        # curtain between the rocks
        y0,y1=int(Y0*S),int(hz*S);x0=int((W-cw)/2*S);sh=int(round((t/T*7%1)*FH*S))%int(FH*S);src=np.asarray(curt);fh=int(FH*S);tile=src[fh-sh:fh-sh+(y1-y0)]
        if tile.shape[0]<y1-y0:tile=np.vstack([tile,src[:y1-y0-tile.shape[0]]])
        g=np.linspace(0,1,y1-y0,dtype=np.float32)[:,None,None];ww=tile.shape[1];e=np.clip(np.minimum(np.arange(ww),np.arange(ww)[::-1])/(10*S),0,1).astype(np.float32)[None,:,None];im[y0:y1,x0:x0+ww]=im[y0:y1,x0:x0+ww]*(1-e)+tile[...,:3].astype(np.float32)*(.98-.2*g)*e
        over(im,gate,place(360,Y0-4,1.18,0,460,330,.5,.86));full(im,lip);full(im,cl)
        q=(t-A0)/(A1-A0);R=[(360,hz+26,((t/T*4+k/2)%1)*480,38,1.*(1-(t/T*4+k/2)%1)) for k in range(2)]
        for x,ts in((B0[0]+30,A0),(B1[0]-30,A1)):
            k=(t-ts+.05)/2.6
            if 0<k<1:R.append((x,hz+66,20+k*300,26,1.8*(1-k)))
        lk.draw(im,t,360,(255,226,180),150,1.,R)
        for i,(l,yy) in enumerate(((foam[0],hz-14),(foam[1],hz+22))):over(im,l,place(360+(10 if i else -10)*ss(t,2),yy+5*ss(t,3,i*.3),(.86,.8)[i]*(1+.02*ss(t,2,i*.5)),0,620,(150,130)[i],.5,.55))
        glow(im,360,hz-20,260,(255,232,196),.16,.4)
        if -.02<q<1.02:
            qq=max(0,min(1,q));p=arc(qq);a=arc(min(1,qq+.01));b=arc(max(0,qq-.01));an=math.atan2(a[1]-b[1],a[0]-b[0]);al=min(1,(q+.02)*16)*min(1,(1.02-q)*16);k=int(t*13)%12;s=.62
            m=place(p[0],p[1],s,an,660,520)
            for j in range(7):   # drops that fall from the fish
                u=(t*1.4+j/7)%1;glow(im,p[0]-math.cos(an)*90+30*math.sin(j*2.4),p[1]-math.sin(an)*90+150*u*u+16*j%40,6,(255,240,210),.8*(1-u)*al,pw=.9)
            clip=None
            if p[1]>hz-120:   # the part under the water stays hidden
                clip=im[int((hz+64)*S):].copy()
            over(im,fishes[int(round(qq*11))][k],m,al)
            if clip is not None:im[int((hz+64)*S):]=clip
        splash(im,B0[0]+36,hz+62,(t-A0+.1)/1.25);splash(im,B1[0]-34,hz+62,(t-A1+.25)/1.25)
        for x,y,s,p in((110,1070,1.1,.1),(618,1010,.9,.5),(560,1290,1.5,.8)):over(im,PL,place(x+5*ss(t,1,p),y+2*ss(t,2,p),s,.03*ss(t,1,p),240,140))
        motes(im,t,18,73,(255,236,200),300,880,.55);return finish(im,t)
    return f
MK={'emotions':mk_emotions,'relax':mk_relax,'falls':mk_falls}
