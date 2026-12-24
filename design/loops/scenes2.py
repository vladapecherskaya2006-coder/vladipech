from core import *
from scenes import *
IMG='/home/claude/vladipech/oracle/img/'
def pre(fn):
    s=cv2.imread(fn,cv2.IMREAD_UNCHANGED).astype(np.float32);s[...,:3]*=s[...,3:]/255;return s.astype(np.uint8)
def mk_energy():
    hz=900;sky=vgrad([(0,'#7a2117'),(.14,'#c4532b'),(.28,'#f0a350'),(.4,'#ffe0a0'),(.6,'#f3b878')]);sun=ball('#fff6d4','#ffcf6c',.04,3)
    rows=[(400,56,103,'#e8a35f','#f8cf8f','#fff0c4',3,4),(310,62,108,'#cf6f40','#f0b071','#ffe3a6',3,4),(205,62,115,'#a53a26','#d97a4a','#ffd494',3,5),(95,56,122,'#6b1b15','#a63a26','#f0b878',3,5)];ms=mounts(rows,hz,260);bot=texture(layer(mount(W+2*PAD,H,1010,60,133,'#4a100d','#2a0a08','#d99a5c',1.6,peaks=2.4,veins=6)+pine(150,1000,1.5,4,'#d9a04e','#1d0b08')+pine(700,1010,1.2,8,'#d9a04e','#1d0b08')),4);mi=[Mist(60+i) for i in range(3)]
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();sy=372-26*c;glow(im,360,sy,760,(255,190,96),.5);rays(im,360,sy,t,(255,220,140),.75+.25*c,1500);disc(im,360,sy,132,sun);glow(im,360,sy,300,(255,232,170),.45+.15*c)
        for i,(a,h,s) in enumerate([(0,0,.8),(-60,26,.64),(-52,-30,.58),(-116,6,.54),(-120,56,.5)]):
            X=720+90-(t/T*1000)%1000-a;crane(im,X,220+h+9*ss(t,2,i*.2),s,t*.9+i*.3,(74,20,14),-1)
        for i,m in enumerate(ms):
            full(im,m,-(3+4*i)*ss(t),5*i*c,1+.012*(i+1)*c);y=hz-rows[i][0]+118;mi[i%3].draw(im,y,86,[(255,226,170),(252,204,146),(240,164,110),(206,104,72)][i],.95-.1*i,t,(9,-12,15,-19)[i],i*340,.22,.72)
        full(im,bot,-20*ss(t),14*c,1+.07*c);mi[0].draw(im,1180,150,(120,40,30),.55,t,22,500);motes(im,t,30,16,(255,214,130),420,1200,.85,(6,18));return finish(im,t)
    return f
def mk_relax():
    hz=560;sky=vgrad([(0,'#8c3a30'),(.14,'#cf7a55'),(.28,'#f2bd86'),(.37,'#ffe2b2')]);sun=ball('#fff0c8','#f5a860',.04,3);lk=Lake(hz,'#5a1f1c','#d98a62',(.95,.8,.72),1.2);mi=Mist(71);ms=mounts([(30,24,143,'#b0604a','#cf8a66','#f7d0a0',4,2)],hz)
    # swells: long rounded waves drawn as cream-gold contour bands, nearer = larger
    N=8;xs=np.linspace(-20,W+20,121)
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();glow(im,360,430,620,(255,206,140),.45);disc(im,360,430,138,sun);glow(im,360,430,280,(255,234,186),.4+.1*c);mi.draw(im,300,90,(250,200,150),.55,t,9);mi.draw(im,470,60,(255,220,170),.6,t,-7,500)
        for i,(a,h,s) in enumerate([(0,0,.7),(-54,22,.56),(-48,-24,.5)]):crane(im,(t/T*980)%980-90+a,230+h+8*ss(t,2,i*.2),s,t*.8+i*.3,(110,40,30))
        full(im,ms[0],-3*ss(t));lk.draw(im,t,360,(255,226,170),130,1.2)
        for i in range(N):
            u=(i+(t/T*2)%1)/N;d=u**1.75;y=hz+46+d*960;A=6+44*d;L=230+560*d;ph=i*1.7-((t/T*2)//1)*1.7;al=min(1,u*5)*(1 if u<.86 else max(0,(1-u)/.14));nxt=ph
            y_=y+A*(np.sin(xs/L*TAU+ph)*.6+np.sin(xs/L*TAU*.53+ph*1.9+1)*.4)*1.0;pts=np.stack([xs,y_],1);th=26+120*d
            x0=0;ya=max(0,int(y_.min())-3);yb=min(H,int(y_.max()+th)+3)
            if yb<=ya:continue
            q=((np.concatenate([pts,np.stack([xs[::-1],np.full(121,y_.max()+th)],1)])-[0,ya])*16).astype(np.int32);m=np.zeros((yb-ya,W),np.uint8);cv2.fillPoly(m,[q],255,cv2.LINE_AA,4);yy=np.interp(np.arange(W),xs,y_)[None];dd=(np.arange(ya,yb)[:,None]-yy)/th;m=m.astype(np.float32)/255*np.clip(1-dd,0,1)**1.2*al*.8
            col=(np.array([110,150,232],np.float32)*(1-d)+np.array([44,48,150],np.float32)*d);r=im[ya:yb];r*=1-m[...,None];r+=m[...,None]*col
            ln=np.zeros((yb-ya,W),np.uint8)
            for k,(o,wd,b) in enumerate(((0,3,255),(9+16*d,2,120),(19+36*d,1,70))):cv2.polylines(ln,[((pts-[0,ya-o])*16).astype(np.int32)],False,int(b),wd,cv2.LINE_AA,4)
            r+=(ln.astype(np.float32)/255*al)[...,None]*np.array([110,176,232],np.float32)*(.55+.35*d)
        for n,p0,y0,L,dr in(('kohaku',.05,820,230,1),('ogon',.4,1010,210,-1),('beni',.72,1180,200,1)):swim(im,n,t,L,(lambda u,y0=y0,dr=dr:((-200+1140*u) if dr>0 else (920-1140*u),y0+46*math.sin(u*9))),.92,p0,.8)
        motes(im,t,18,19,(255,230,180),480,1000,.6);return finish(im,t)
    return f
def smap(paths,w=W,h=H):
    """paths: list of (pts, s0, s1, width0, width1) -> soft mask + phase along the path"""
    m=np.zeros((h,w),np.float32);s=np.zeros((h,w),np.float32)
    for pts,s0,s1,w0,w1 in paths:
        n=len(pts)
        for i in range(n-1):
            u=i/max(1,n-2);wd=max(1,int(round(w0+(w1-w0)*u)));a=tuple(int(v*8) for v in pts[i]);b=tuple(int(v*8) for v in pts[i+1])
            cv2.line(s,a,b,float(s0+(s1-s0)*u),wd+8,cv2.LINE_8,3);cv2.line(m,a,b,1.,wd,cv2.LINE_AA if False else cv2.LINE_8,3)
    return cv2.GaussianBlur(m,(0,0),.8),s
def bez(p,n=26):
    p=np.array(p,float);t=np.linspace(0,1,n)[:,None];return (1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]
def pulse(im,m,s,t,k,rgb,a,sharp=5,rep=2.,base=.18):
    v=(.5+.5*np.cos(TAU*(s*rep-t/T*k)))**sharp;v=m*(base+v);im+=v[...,None]*np.array(rgb[::-1],np.float32)*a;q=cv2.GaussianBlur(cv2.resize(v,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),5);im+=cv2.resize(q,(W,H))[...,None]*np.array(rgb[::-1],np.float32)*a*1.1;return im
def mk_roots():
    hz=690;sky=vgrad([(0,'#1b0d0d'),(.2,'#4a1c16'),(.36,'#a14e2e'),(.45,'#e0954f')]);sun=ball('#ffe9b4','#f0a04c',.06,3);r=random.Random(4);br=[];rt=[];tips=[];mi=Mist(81)
    def grow(x,y,a,L,w,s,dep,out,up):
        b=a+r.uniform(-.35,.35);x1,y1=x+math.cos(a)*L*.5,y+math.sin(a)*L*.5;x2,y2=x+math.cos(a)*L*.45+math.cos(b)*L*.55,y+math.sin(a)*L*.45+math.sin(b)*L*.55
        out.append((bez([(x,y),(x+math.cos(a)*L*.3,y+math.sin(a)*L*.3),(x1,y1),(x2,y2)],14),s,s+L/900,w,w*.66))
        if dep==0:
            if up:tips.append((x2,y2))
            return
        for k in range(2 if r.random()<.8 else 3):
            q=b+(r.uniform(.25,.75)*(1 if k%2 else -1));q=q*.86+(-math.pi/2 if up else math.pi/2)*.14;grow(x2,y2,q,L*r.uniform(.7,.86),w*.62,s+L/900,dep-1,out,up)
    base=(360,hz+4);grow(360,hz+10,-math.pi/2-.05,150,46,0,6,br,True)
    for a in(.32,.75,1.2,1.62,2.05,2.5,2.86):grow(360+(1.57-a)*34,hz+2,a,150,24,0,5,rt,False)
    def sv(ps,c,extra=0):return ''.join(f'<path d="{P([(x+PAD,y) for x,y in p])}" fill="none" stroke="{c}" stroke-width="{(w0+w1)/2+extra:.1f}" stroke-linecap="round"/>' for p,_,_,w0,w1 in ps)
    leaves=''
    for x,y in tips:
        leaves+=f'<ellipse cx="{x+PAD:.0f}" cy="{y:.0f}" rx="{r.uniform(20,34):.0f}" ry="{r.uniform(9,15):.0f}" fill="#23100c" opacity=".93"/>'
        for _ in range(16):
            px=x+PAD+r.gauss(0,15);py=y-2+r.gauss(0,7);t_=r.uniform(-2.8,-.3);l=r.uniform(4,9);leaves+=f'<path d="M{px:.1f},{py:.1f} l{l*math.cos(t_):.1f},{l*math.sin(t_):.1f}" stroke="{r.choice(["#d9a04e","#f0c069","#b8702e"])}" stroke-width="1.2"/>'
    tree=layer(sv(br,'#c98a48',2.2)+sv(br,'#1d0c09')+leaves)
    earth=texture(layer(f'<defs><linearGradient id="ea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a140f"/><stop offset=".4" stop-color="#220c0a"/><stop offset="1" stop-color="#120606"/></linearGradient></defs><path d="M0,{hz+18} Q200,{hz-14} 420,{hz-6} T840,{hz+16} V{H} H0Z" fill="url(#ea)"/><path d="M0,{hz+18} Q200,{hz-14} 420,{hz-6} T840,{hz+16}" fill="none" stroke="#d9a04e" stroke-width="2"/>'+''.join(f'<path d="M0,{hz+60+k*62+18*math.sin(k)} Q220,{hz+30+k*66} 430,{hz+58+k*60} T840,{hz+52+k*64}" fill="none" stroke="#a8683a" stroke-width="1.1" opacity="{.4-.025*k:.2f}"/>' for k in range(13))+sv(rt,'#8a4a26',2)+sv(rt,'#1a0907')),6,1.1)
    mr,sr=smap([(p,s0,s1,max(1.5,w0*.2),max(1,w1*.2)) for p,s0,s1,w0,w1 in rt]);mb,sb=smap([(p,s0,s1,max(1.5,w0*.13),max(1,w1*.13)) for p,s0,s1,w0,w1 in br]);ms=mounts([(90,40,153,'#a1482c','#d98a50','#ffd08a',3,3),(34,24,158,'#6b2418','#99452a','#e0a060',4,3)],hz)
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();glow(im,360,400,620,(255,170,84),.45);disc(im,360,390,190,sun);glow(im,360,390,340,(255,214,140),.3+.12*c);mi.draw(im,520,80,(236,150,90),.6,t,9);full(im,ms[0],-3*ss(t));mi.draw(im,hz-70,50,(226,136,82),.75,t,12,400);full(im,ms[1],-5*ss(t));full(im,tree,0,0,1);full(im,earth,0,0,1)
        pulse(im,mr,-sr,t,3,(255,186,84),1.25,4,3.,.22);pulse(im,mb,sb,t,3,(255,206,110),.9,6,3.,.05);glow(im,360,hz-4,150,(255,196,100),.35+.25*max(0,ss(t,3)))
        for x,y,s,p,q in rng(70,21,5):
            u=(y+t/T*(1 if s<.5 else 2))%1;X=x*W+16*math.sin(TAU*(u*2+p));glow(im,X,H*.98-(H*.98-hz-40)*u,9+9*q,(255,190,90),.75*math.sin(u*math.pi)*(.5+.5*ss(t,3,p)),pw=3)
        motes(im,t,26,22,(255,220,120),160,hz,.9,(7,18));return finish(im,t)
    return f
def mk_mantra():
    hz=720;sky=vgrad([(0,'#1c0a10'),(.24,'#4f1418'),(.4,'#8a2a22'),(.48,'#b5523a')]);lk=Lake(hz,'#14070a','#4a1518',(.72,.6,.56),.8);mi=Mist(91);C=('#b8473a','#cf6852','#e59a7c','#f7cfae');fl=layer(lot(200,240,.86,C,1),400,300);pad=layer(leaf(200,60,190,44,'#1e130f'),400,120)
    def ring(n,r0,r1,wd,col='#f0c477',sw=2.2,fill='none',fo=.0,inner=True):
        o='<g transform="translate(400,400)">'
        for i in range(n):
            o+=f'<g transform="rotate({i*360/n:.3f})"><path d="M0,{-r0} C{-wd},{-(r0+(r1-r0)*.3):.1f} {-wd*.8:.1f},{-(r0+(r1-r0)*.72):.1f} 0,{-r1} C{wd*.8:.1f},{-(r0+(r1-r0)*.72):.1f} {wd},{-(r0+(r1-r0)*.3):.1f} 0,{-r0}Z" fill="{fill}" fill-opacity="{fo}" stroke="{col}" stroke-width="{sw}"/>'
            if inner:o+=f'<path d="M0,{-(r0+(r1-r0)*.18):.1f} C{-wd*.5:.1f},{-(r0+(r1-r0)*.4):.1f} {-wd*.4:.1f},{-(r0+(r1-r0)*.66):.1f} 0,{-(r0+(r1-r0)*.82):.1f} C{wd*.4:.1f},{-(r0+(r1-r0)*.66):.1f} {wd*.5:.1f},{-(r0+(r1-r0)*.4):.1f} 0,{-(r0+(r1-r0)*.18):.1f}Z" fill="none" stroke="{col}" stroke-width="{sw*.55:.1f}" opacity=".8"/><circle cx="0" cy="{-r1-9}" r="3.4" fill="{col}"/>'
            o+='</g>'
        return layer(o+f'<circle r="{r0}" fill="none" stroke="{col}" stroke-width="{sw}"/><circle r="{r0-6}" fill="none" stroke="{col}" stroke-width="{sw*.5}"/></g>',800,800)
    rs=[ring(24,262,330,34,'#d9a05c',1.7),ring(16,196,268,42,'#e9bb72',2,'#8a251c',.42),ring(12,128,204,40,'#f3cf8c',2.2,'#a8382a',.5),ring(8,58,138,38,'#ffe0a4',2.4,'#c4513c',.6)]
    def f(t):
        b=.5-.5*math.cos(TAU*t/T*2);im=sky.copy();cx,cy=360,372;glow(im,cx,cy,560,(226,96,60),.4);glow(im,cx,cy,330,(255,184,104),.32+.16*b)
        for i,r in enumerate(rs):
            n=(24,16,12,8)[i];over(im,r,place(cx,cy,(.98+.03*math.sin(TAU*(t/T*2-i*.12))),TAU/n*(1 if i%2 else -1)*(2 if n>12 else 1)*t/T,800,800),.96)
        a=((np.arctan2(*np.mgrid[-cy//2:(hz-cy)//2,-cx//2:(W-cx)//2].astype(np.float32))+TAU*t/T)%TAU)/TAU
        glow(im,cx,cy,84,(255,236,190),.85+.15*b);glow(im,cx,cy,200,(255,214,150),.3+.2*b)
        for k in range(3):
            u=(t/T*2+k/3)%1;m=np.zeros((H//2,W//2),np.uint8);cv2.circle(m,(int(cx/2*16),int(cy/2*16)),int((60+300*u)/2*16),255,1,cv2.LINE_AA,4);im+=cv2.resize(m,(W,H)).astype(np.float32)[...,None]/255*np.array([120,190,250],np.float32)*.35*math.sin(math.pi*u)
        mi.draw(im,hz-30,70,(190,90,66),.7,t,11);over(im,fl,place(360,hz+32,1,0,400,300,.5,.8));lk.draw(im,t,360,(255,206,130),90,1.,[(360,hz+50,(t/T*2+k/2)%1*560,42,.9*(1-(t/T*2+k/2)%1)) for k in range(2)]);over(im,pad,place(360,hz+38,1.05,0,400,120));over(im,fl,place(360,hz+32+2*ss(t,2),1+.02*b,0,400,300,.5,.8));glow(im,360,hz-70,170,(255,220,160),.25+.2*b)
        swim(im,'ogon',t,200,lambda u:(-190+1120*u,980+50*math.sin(u*6)),.95,.1,.8);swim(im,'kohaku',t,210,lambda u:(910-1120*u,1180+50*math.sin(u*7)),.85,.6,.8,tint=(.9,.8,.76));motes(im,t,30,23,(255,214,140),120,1000,.8,(6,16));return finish(im,t)
    return f
def mk_gratitude():
    hz=660;sky=vgrad([(0,'#0f0a12'),(.2,'#2b131c'),(.34,'#6b2a24'),(.43,'#b8613a')]);ms=mounts([(110,46,163,'#4a1f24','#7a3a30','#c98a54',3,3),(40,36,168,'#241014','#3a1719','#a8683e',3,4)],hz);lk=Lake(hz,'#0b0609','#3a1518',(.92,.8,.74),1.);mi=Mist(95);st=rng(70,31,4);pg=layer(pagoda(170,hz,.95,'#2a1014','#c08a4e'))
    lan=layer('''<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9602e"/><stop offset=".45" stop-color="#f79a48"/><stop offset=".85" stop-color="#ffe6a4"/><stop offset="1" stop-color="#fff4cf"/></linearGradient></defs><path d="M22,14 Q60,-4 98,14 Q116,60 92,134 L28,134 Q4,60 22,14Z" fill="url(#lg)" stroke="#b8481e" stroke-width="2"/><path d="M46,7 Q32,64 46,134 M74,7 Q88,64 74,134" fill="none" stroke="#c4602c" stroke-width="1.6" opacity=".7"/><ellipse cx="60" cy="135" rx="32" ry="5" fill="#fff6da" stroke="#b8481e" stroke-width="1.6"/>''',120,146,3)
    L=sorted(rng(34,32,6),key=lambda a:a[0])
    def f(t):
        im=sky.copy()
        for x,y,s,p in st:glow(im,x*W,y*430,2+2.4*s*s,(255,230,200),.35+.6*max(0,ss(t,2,p)),pw=1.6)
        glow(im,360,hz-40,560,(230,120,64),.35);full(im,ms[0],-3*ss(t));mi.draw(im,hz-86,56,(170,84,56),.7,t,11);full(im,ms[1],-6*ss(t));full(im,pg,-6*ss(t))
        for k in range(4):glow(im,170-PAD-6*ss(t),hz-26-k*46,34,(255,176,86),.5)
        fr=[]
        for z,x,y,p,v,q in L:
            s=.10+.62*z**2.1;u=(y+t/T*(1 if z<.86 else 1))%1;Y=(hz-20+90*z)-(hz+170*z+120)*u;X=(x*1.1-.05)*W+(14+20*z)*math.sin(TAU*(t/T+p));a=min(1,u*7)*min(1,(1-u)*9);fl=.85+.15*math.sin(TAU*(t/T*17+p*9));fr.append((z,X,Y,s,a,fl,p))
        for z,X,Y,s,a,fl,p in fr:
            if z<=.9:glow(im,X,Y+10*s,150*s+14,(255,150,66),.5*a*fl);over(im,lan,place(X,Y,s,.06*ss(t,1,p),120,146),a)
        lk.draw(im,t,360,(255,190,110),250,.9);swim(im,'kohaku',t,220,lambda u:(-200+1150*u,870+50*math.sin(u*6)),.95,.15,.8,tint=(.95,.78,.66));swim(im,'plat',t,190,lambda u:(910-1130*u,1080+50*math.sin(u*7)),.85,.6,.8,tint=(.95,.76,.62))
        for z,X,Y,s,a,fl,p in fr:
            if z>.9:glow(im,X,Y+10*s,150*s+14,(255,150,66),.5*a*fl);over(im,lan,place(X,Y,s,.06*ss(t,1,p),120,146),a)
        motes(im,t,18,33,(255,200,110),200,900,.6);return finish(im,t)
    return f
def mk_emotions():
    sky=vgrad([(0,'#8e4a44'),(.16,'#c98468'),(.34,'#f0c79a'),(.5,'#f7dfb8'),(1,'#a85a4c')]);sun=ball('#fff3d6','#f7c48a',.04,3)
    cl=[]
    for i,(c0,c1) in enumerate([('#f3d2ae','#c98a6e'),('#fbe6c8','#b87058'),('#fff0d8','#9c4f44'),('#f0c4a2','#6e2a2a')]):
        f0=fbm(1440,760,360,200+i,6,1.5,.62);sh=np.roll(cv2.GaussianBlur(f0,(0,0),9),(26,18),(0,1));lit=np.clip(.5+(f0-sh)*3.2,0,1);cl.append((f0,lit,hexc(c0),hexc(c1)))
    pal=[(330,300,7,.95,.44),(560,330,-9,1.,.42),(850,420,12,1.,.40),(1250,520,-15,1.,.36)]
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();sy=300-8*c;glow(im,360,sy,680,(255,222,170),.42);disc(im,360,sy,126,sun);glow(im,360,sy,300,(255,236,196),.42+.12*c);rays(im,360,sy,t,(255,226,180),.35,1300)
        for i,(y,h,sp,a,lo) in enumerate(pal):
            f0,lit,c0,c1=cl[i];x=int(t*sp*4+i*300)/4%1440;ix=int(x);fx=x-ix;ix_=np.arange(ix,ix+W+1)%1440
            q=f0[:,ix_];q=q[:,:-1]*(1-fx)+q[:,1:]*fx;l=lit[:,ix_];l=l[:,:-1]*(1-fx)+l[:,1:]*fx;q=cv2.resize(q,(W,h*2));l=cv2.resize(l,(W,h*2));yy=np.linspace(-1,1,h*2,dtype=np.float32)[:,None];e=np.clip(1-np.abs(yy)**2.2,0,1) if i<3 else np.clip((yy+1)*1.6,0,1)
            gap=1-.75*(1 if i==0 else .55 if i==1 else 0)*c*np.exp(-((np.arange(W)-360)/210.)**2)[None]
            m=np.clip((q*e*gap-lo*.72)*5.5,0,1);m=m*m*(3-2*m)*a;y0=y-h;a0=max(0,-y0);b0=min(h*2,H-y0);col=c1+(c0-c1)*l[...,None];r=im[y0+a0:y0+b0];mm=m[a0:b0,:,None];r*=1-mm;r+=mm*col[a0:b0]
            if i==1:
                for k,(aa,hh,s) in enumerate([(0,0,1.),(-76,36,.8),(-66,-42,.74),(-146,0,.68)]):crane(im,(t/T*1020)%1020-90+aa,520+hh+12*ss(t,2,k*.2),s,t*.8+k*.3,(90,30,26))
        motes(im,t,16,41,(255,240,210),200,1100,.5);return finish(im,t)
    return f
def mk_sound():
    hz=600;sky=vgrad([(0,'#1a0c10'),(.2,'#4a1a1a'),(.33,'#94402c'),(.39,'#cf7a48')]);ms=mounts([(90,40,173,'#6b2822','#9c4a34','#d9985e',3,3),(30,24,178,'#38130f','#5a201a','#b87446',4,3)],hz);lk=Lake(hz,'#12070a','#5a2018',(.8,.66,.58),.7);mi=Mist(97);sun=ball('#ffe8bd','#ee9c58',.12,3)
    bowl=layer('''<defs><linearGradient id="bw" x1="0" x2="1"><stop offset="0" stop-color="#5a2a12"/><stop offset=".16" stop-color="#c4803a"/><stop offset=".32" stop-color="#ffe2a0"/><stop offset=".46" stop-color="#c98a42"/><stop offset=".74" stop-color="#7a3f1a"/><stop offset=".9" stop-color="#d99a50"/><stop offset="1" stop-color="#4a200e"/></linearGradient><linearGradient id="bi" x1="0" x2="1"><stop offset="0" stop-color="#e0a65a"/><stop offset=".4" stop-color="#5a2a12"/><stop offset="1" stop-color="#a8642c"/></linearGradient><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#2a0f08" stop-opacity="0"/><stop offset="1" stop-color="#1a0805" stop-opacity=".85"/></linearGradient></defs><ellipse cx="250" cy="262" rx="150" ry="30" fill="#7a1f18"/><path d="M96,252 Q104,290 150,298 H350 Q396,290 404,252 Q250,300 96,252Z" fill="#5c1612" stroke="#d9a05c" stroke-width="2"/><path d="M28,72 Q30,210 128,262 Q250,292 372,262 Q470,210 472,72 Q250,126 28,72Z" fill="url(#bw)"/><path d="M28,72 Q30,210 128,262 Q250,292 372,262 Q470,210 472,72 Q250,126 28,72Z" fill="url(#bd)"/><g fill="none" stroke="#5a2a12" stroke-width="2" opacity=".75"><path d="M34,112 Q250,168 466,112"/><path d="M38,128 Q250,186 462,128"/><path d="M62,186 Q250,246 438,186"/></g>'''+''.join(f'<g transform="translate({250+190*math.sin(a):.0f},{151+26*math.cos(a):.0f}) scale({math.cos(a)*.9+.1:.2f},1)" fill="none" stroke="#6b3316" stroke-width="2.2"><circle r="15"/><path d="M0,-12 Q-8,0 0,12 Q8,0 0,-12 M-12,0 Q0,-8 12,0 Q0,8 -12,0"/></g>' for a in np.linspace(-1.05,1.05,9))+'''<ellipse cx="250" cy="72" rx="222" ry="50" fill="#ffe0a0"/><ellipse cx="250" cy="74" rx="208" ry="43" fill="url(#bi)"/><path d="M42,74 A208,43 0 0 1 458,74 A208,34 0 0 0 42,74Z" fill="#2a0f08" opacity=".6"/><ellipse cx="250" cy="72" rx="222" ry="50" fill="none" stroke="#fff2c8" stroke-width="2"/>''',500,310,2);bf=cv2.GaussianBlur(cv2.flip(bowl,0),(0,0),2.5)
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();glow(im,360,330,600,(240,130,72),.4);disc(im,360,330,168,sun);glow(im,360,330,320,(255,206,140),.3+.12*c);mi.draw(im,430,70,(196,100,66),.6,t,9)
        by=560;hit=(t%4)/4;v=math.exp(-hit*3.4);over(im,ms[0],[[1,0,-PAD-3*ss(t)],[0,1,0]]);mi.draw(im,hz-70,46,(200,108,72),.75,t,-11,400);full(im,ms[1],-6*ss(t));R=[]
        for k in range(3):
            q=((t+k*1.33)%4)/4
            R.append((360,hz+116,60+q*760,30+50*q,1.6*(1-q)**1.3))
        sb=.86;jx=1.6*v*math.sin(t*90);up=im
        lk.draw(im,t,360,(255,206,130),110,1.,R)
        for q,a in[(((t+k*1.33)%4)/4,1) for k in range(3)]:
            m=np.zeros((H//2,W//2),np.uint8);cv2.ellipse(m,(int(180*8),int((hz+116)/2*8)),(int((180+560*q)/2*8),int((60+190*q)/2*8)),0,0,360,255,1,cv2.LINE_AA,3);im+=cv2.resize(m,(W,H)).astype(np.float32)[...,None]/255*np.array([110,176,240],np.float32)*.6*(1-q)*min(1,q*8)
        over(im,bf,place(360+jx,734,sb,0,500,310,.5,12/310,1,.8),.34);over(im,bowl,place(360+jx,by+88,sb,0,500,310,.5,.62));glow(im,360,by-62,230,(255,220,150),.25+.45*v,.4)
        for k in range(4):
            q=((t+k)%4)/4;m=np.zeros((H//2,W//2),np.uint8);cv2.ellipse(m,(int(180*8),int((by-100-190*q)/2*8)),(int((150+160*q)/2*8),int((34+32*q)/2*8)),0,0,360,255,1,cv2.LINE_AA,3);im+=cv2.resize(m,(W,H)).astype(np.float32)[...,None]/255*np.array([140,204,255],np.float32)*.5*math.sin(math.pi*q)
        swim(im,'ogon',t,200,lambda u:(-190+1130*u,960+46*math.sin(u*6)),.95,.1,.8);swim(im,'shiro',t,190,lambda u:(910-1130*u,1160+46*math.sin(u*7)),.85,.6,.8,tint=(.92,.8,.74));motes(im,t,28,43,(255,214,140),160,1000,.8);return finish(im,t)
    return f
def smoke(im,x,y,t,h,a,seed=0):
    n=70;q=np.zeros((h+40,260),np.float32)
    for k in range(3):
        pts=[]
        for i in range(n):
            u=i/n;pts.append((130+math.sin(u*7-TAU*t/T*3+k*1.1+seed)*(3+u*40)+math.sin(u*3.1-TAU*t/T*2+seed)*30*u+k*4*u,h+20-u*h))
        for i in range(n-1):
            u=i/n;cv2.line(q,tuple(int(v*8) for v in pts[i]),tuple(int(v*8) for v in pts[i+1]),float((1-u)**1.2*(.9 if k==0 else .5)),1+int(u*7),cv2.LINE_AA if False else 8,3)
    q=cv2.GaussianBlur(q,(0,0),2.2)*.6+cv2.GaussianBlur(q,(0,0),6)*.7;x0,y0=int(x-130),int(y-h-20);r=im[y0:y0+h+40,x0:x0+260];q=q[:r.shape[0],:r.shape[1],None]*a;r+=q*np.array([190,216,236],np.float32)*(1-r/300);return im
def mk_inner():
    sky=vgrad([(0,'#2a100e'),(.24,'#7a2a1c'),(.42,'#c4663a'),(.5,'#8a3420'),(1,'#1a0806')]);moon=ball('#ffeec4','#eea65c',.18,5);bd=pre(IMG+'d/buddha.webp');bh,bw=bd.shape[:2];hz=742;mi=Mist(99);ms=mounts([(150,50,183,'#8a3422','#c06a40','#f0b878',3,3),(84,40,188,'#5a1c14','#8a3a26','#d99a5c',3,4)],hz)
    tab=texture(layer(f'<defs><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a1a12"/><stop offset=".25" stop-color="#2c100c"/><stop offset="1" stop-color="#120605"/></linearGradient></defs><rect y="{hz-6}" width="840" height="{H}" fill="url(#tb)"/><path d="M0,{hz-6} H840" stroke="#d9a05c" stroke-width="2"/>'+''.join(f'<path d="M0,{hz+20+k*k*7} Q300,{hz+14+k*k*7.4} 840,{hz+22+k*k*7}" fill="none" stroke="#8a4a2a" stroke-width="1" opacity=".4"/>' for k in range(1,11))),7,1.2)
    bl=layer(bamboo(70,752,24,3,'#170a08')+bamboo(16,752,18,9,'#170a08'),300,760);br_=layer(bamboo(230,752,24,6,'#170a08')+bamboo(280,752,16,12,'#170a08'),300,760);lt=pre(IMG+'d/lantern.webp')
    def flame(im,x,y,s,t):
        a=.5*math.sin(TAU*t/T*31)+.3*math.sin(TAU*t/T*47+1)+.2*math.sin(TAU*t/T*13);h=62*s*(1+.1*a);w=15*s
        for k,(q,col) in enumerate(((1,(255,150,50)),(.76,(255,206,96)),(.45,(255,246,214)))):
            m=np.zeros((160,100),np.uint8);p=[];
            for i in range(21):
                u=i/20;ww=w*q*math.sin(math.pi*u**.62)**1.1*(1-u*.25);p.append((50-ww+a*5*s*u*u,130-h*q*u))
            for i in range(20,-1,-1):
                u=i/20;ww=w*q*math.sin(math.pi*u**.62)**1.1*(1-u*.25);p.append((50+ww+a*5*s*u*u,130-h*q*u))
            cv2.fillPoly(m,[(np.array(p)*8).astype(np.int32)],255,cv2.LINE_AA,3);m=cv2.GaussianBlur(m,(0,0),1.6-k*.3).astype(np.float32)[...,None]/255;x0,y0=int(x-50),int(y-130);r=im[y0:y0+160,x0:x0+100];r*=1-m;r+=m*np.array(col[::-1],np.float32)*1.05
        glow(im,x,y-24*s,300*s,(255,150,60),.42+.06*a);glow(im,x,y-26*s,90*s,(255,214,130),.5+.08*a)
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();glow(im,380,360,640,(240,130,64),.4);disc(im,380,340,212,moon);glow(im,380,340,360,(255,206,140),.22+.1*c);full(im,ms[0],-3*ss(t));mi.draw(im,hz-110,56,(220,124,76),.75,t,10);full(im,ms[1],-6*ss(t));mi.draw(im,hz-36,50,(190,92,58),.8,t,-12,500)
        over(im,bl,place(-30,752,1,.012*ss(t),300,760,0,752/760));over(im,br_,place(W+30,752,1,-.012*ss(t,1,.2),300,760,1,752/760));full(im,tab);s=.8;x,y=372,hz+66
        q=bd.copy();fl=cv2.flip(q,0);over(im,fl,place(x,y+118,s,0,bw,bh,.5,.5,1,.5),.16);sh=q.copy();sh[...,:3]=0;over(im,cv2.GaussianBlur(sh,(0,0),14),place(x+6,y+14,s*1.02,0,bw,bh,.5,1,1,.22),.8)
        smoke(im,x+w_(bw,.27,s),y-bh*s*.98,t,420,.0);over(im,q,place(x,y,s,0,bw,bh,.5,1));fx=x+(.268-.5)*bw*s;fy=y-bh*s*.715;flame(im,fx,fy+2,1.25,t);smoke(im,x+.285*bw*s,y-bh*s*.35,t,520,.55,2)
        for px,py,k in((190,60,2),(96,40,3)):pass
        im+= (cv2.GaussianBlur(np.zeros((4,4),np.float32),(0,0),1).sum()*0)
        a=.05*ss(t);over(im,lt,place(602,-90,.62,a,180,490,.5,0));lx,ly=602-math.sin(a)*190*.62*1.6,-90+.62*290;glow(im,lx,ly,170,(255,150,70),.5+.06*ss(t,7))
        motes(im,t,26,53,(255,206,120),260,1100,.85);return finish(im,t)
    return f
w_=lambda bw,k,s:k*bw*s
def mk_decision():
    hz=640;sky=vgrad([(0,'#1a0d12'),(.18,'#4f1f22'),(.32,'#b05a3a'),(.41,'#f0b06a')]);w=W+2*PAD;ms=mounts([(150,60,193,'#8a4232','#c98058','#f7c890',2,3),(80,56,198,'#5a1f1c','#8f3e2c','#e0a062',2,4)],hz);mi=Mist(101);st=rng(60,51,4)
    L=np.concatenate([bez([(360,1560),(330,1330),(420,1180),(360,1010)],40),bez([(360,1010),(320,900),(150,880),(150,790)],40)[1:],bez([(150,790),(150,730),(210,720),(176,655)],30)[1:]]);R=np.concatenate([bez([(360,1560),(330,1330),(420,1180),(360,1010)],40),bez([(360,1010),(400,900),(580,880),(575,790)],40)[1:],bez([(575,790),(570,730),(520,720),(552,655)],30)[1:]])
    def rd(P_):
        a=[];b=[]
        for i in range(len(P_)):
            p=P_[i];q=P_[min(i+1,len(P_)-1)]-P_[max(0,i-1)];n=np.array([-q[1],q[0]])/(np.hypot(*q)+1e-6);wd=5+((p[1]-hz)/(H-hz))**1.25*120;n=np.array([1. if n[0]>0 else -1.,n[1]*(.35 if n[0]>0 else .35)]);a.append(p+n*wd);b.append(p-n*wd)
        return a+b[::-1]
    pd=lambda P_:P([(x+PAD,y) for x,y in rd(P_)])+'Z'
    land=texture(layer(f'<defs><linearGradient id="ld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b241a"/><stop offset=".5" stop-color="#3a120e"/><stop offset="1" stop-color="#170807"/></linearGradient><linearGradient id="rdg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7cf90"/><stop offset=".5" stop-color="#c98a54"/><stop offset="1" stop-color="#6b3826"/></linearGradient></defs><path d="M0,{hz-6} Q180,{hz-26} 420,{hz-10} T840,{hz-14} V{H} H0Z" fill="url(#ld)"/><path d="M0,{hz-6} Q180,{hz-26} 420,{hz-10} T840,{hz-14}" fill="none" stroke="#e8b06c" stroke-width="2"/>'+''.join(f'<path d="M0,{hz+30+k*k*5} Q220,{hz+6+k*k*5.4} 430,{hz+34+k*k*5} T840,{hz+26+k*k*5.2}" fill="none" stroke="#c98448" stroke-width="1.2" opacity="{.42-.02*k:.2f}"/>' for k in range(1,14))+f'<path d="{pd(L)}" fill="url(#rdg)"/><path d="{pd(R)}" fill="url(#rdg)"/>'+pagoda(236,hz+16,.92,'#5a1512','#f0c07c')+pine(420,962,1.2,7,'#d9a04e','#150807')+pine(90,890,.9,17,'#d9a04e','#150807')+pine(770,900,1.0,19,'#d9a04e','#150807')),8,1.)
    h2=layer(f'<g transform="translate(-10,0) scale(.46)">{house}</g>',220,250,3);moon=ball('#fbf0d2','#e0c08c',.3);sun=ball('#ffe9b0','#f29a4a',.05,3)
    lam=layer('<path d="M20,8 V0 M12,8 H28 M8,12 Q0,30 8,48 H32 Q40,30 32,12Z" fill="#ffb060" stroke="#7a2a16" stroke-width="2"/><path d="M12,50 H28 M20,50 V60" stroke="#7a2a16" stroke-width="2"/>',40,62,3);LP=[]
    for P_,sd in((L,-1),(R,1)):
        for k in(54,68,80,92,102):
            p=P_[min(k,len(P_)-1)];d=(p[1]-hz)/(H-hz);LP.append((p[0]+sd*(16+150*d),p[1]-4,.35+2.1*d,sd,k))
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);l=smooth(.5+.9*math.cos(TAU*t/T));r=1-l;im=sky.copy()
        for x,y,s,p in st:glow(im,x*W,y*380,2+2.4*s*s,(255,230,200),.4+.5*max(0,ss(t,2,p)),pw=1.6)
        glow(im,170,330,420,(255,214,160),.2+.3*l);disc(im,170,300,72,moon);glow(im,170,300,170,(255,236,200),.2+.4*l);glow(im,556,470,460,(255,160,80),.25+.35*r);disc(im,556,470,88,sun);glow(im,556,470,220,(255,214,140),.2+.45*r)
        full(im,ms[0],-3*ss(t));mi.draw(im,hz-100,60,(224,140,92),.75,t,10);full(im,ms[1],-5*ss(t));mi.draw(im,hz-30,44,(196,104,70),.7,t,-12,400);full(im,land,0,0,1);over(im,h2,place(552,hz+18,.74,0,220,250,.5,.94))
        for k in range(4):glow(im,176,hz-12-k*44,40,(255,190,100),.2+.65*l)
        glow(im,552,hz-52,110,(255,190,100),.15+.65*r)
        for x,y,s,sd,k in LP:
            a=l if sd<0 else r;on=smooth(a*2.2-(k-54)/60);over(im,lam,place(x,y-30*s,s*.6,.05*ss(t,1,k*.1),40,62));glow(im,x,y-30*s,70*s,(255,170,80),.12+.6*on);glow(im,x,y+6*s,90*s,(255,160,80),.3*on,.3)
        u=(t/T)%1;mi.draw(im,1000,120,(120,50,36),.35,t,16,800);motes(im,t,30,55,(255,214,130),500,1300,.85);return finish(im,t)
    return f
def mk_women():
    hz=600;sky=vgrad([(0,'#1c0c16'),(.18,'#4a1a28'),(.31,'#9c4a48'),(.39,'#dc9478')]);moon=ball('#fff3da','#f0c8a4',.26);ms=mounts([(80,40,203,'#7a343a','#b06a5c','#f3c09c',3,3),(28,24,208,'#3a1319','#5a2024','#c4806a',4,3)],hz);lk=Lake(hz,'#16080d','#6b2a2c',(.82,.66,.66),.85);mi=Mist(103);C=('#c9584c','#dd7a68','#eea48e','#fbd3bb');fl=layer(lot(150,170,.6,C,.86),300,200);pd=layer(leaf(150,40,130,30,'#26140f'),300,80);pt=petal('#fbd3bf','#e08a78');st=rng(60,61,4)
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy()
        for x,y,s,p in st:glow(im,x*W,y*380,2+2.4*s*s,(255,232,214),.4+.5*max(0,ss(t,2,p)),pw=1.6)
        glow(im,360,290,600,(236,130,110),.4);disc(im,360,284,150,moon);glow(im,360,284,310,(255,224,190),.35+.12*c);mi.draw(im,400,70,(190,100,96),.6,t,9);full(im,ms[0],-3*ss(t));mi.draw(im,hz-60,46,(224,150,128),.75,t,12,400);full(im,ms[1],-6*ss(t));q=(t/T*2)%1
        lk.draw(im,t,360,(255,214,184),90,1.1,[(360,850,40+q*520,44,1.1*(1-q))])
        swim(im,'kohaku',t,200,lambda u:(360+150*math.cos(TAU*u),850+62*math.sin(TAU*u)),.95,0,.9);swim(im,'plat',t,200,lambda u:(360+150*math.cos(TAU*u),850+62*math.sin(TAU*u)),.95,.5,.9)
        it=[]
        for k in range(7):a=TAU*(k/7+t/T/7);it.append((math.sin(a),360+278*math.cos(a),850+158*math.sin(a),k))
        for d,x,y,k in sorted(it):
            s=.62+.2*d;y+=3*ss(t,2,k*.3);over(im,pd,place(x,y+10*s,s,0,300,80));glow(im,x,y+8,150*s,(255,170,110),.3,.35);over(im,fl,place(x,y+4,s,.03*ss(t,1,k*.2),300,200,.5,.86));b=.8+.2*ss(t,5,k*.31);glow(im,x,y-46*s,120*s,(255,196,130),.5*b);glow(im,x,y-50*s,24*s,(255,244,214),.9*b,1.5,1.4)
        drift(im,t,18,62,pt,-60,H*.7,(.45,1.),.95);motes(im,t,26,63,(255,220,180),300,1200,.7);return finish(im,t)
    return f
def mk_falls():
    hz=930;sky=vgrad([(0,'#2a1014'),(.2,'#7a2c24'),(.38,'#d9854f'),(.5,'#f7cf96')]);sun=ball('#fff0c8','#f5b06a',.06,3);w=W+2*PAD;mi=Mist(107);ms=mounts([(420,60,213,'#c4704a','#eab07c','#ffe3b4',3,3)],hz);r=random.Random(3)
    def cliff(sd):
        pts=[];x0=196 if sd<0 else w-196
        for i in range(25):
            u=i/24;pts.append((x0+(-1 if sd>0 else 1)*(20+58*u+16*math.sin(i*1.3+sd)+r.uniform(-9,9)),236+u*(hz-196)))
        e=0 if sd<0 else w;o=f'<defs><linearGradient id="cf{sd}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e3626"/><stop offset=".6" stop-color="#5a1a14"/><stop offset="1" stop-color="#2a0c0a"/></linearGradient><clipPath id="cc{sd}"><path d="M{e},150 Q{(e+pts[0][0])/2},160 {pts[0][0]},{pts[0][1]} L{P(pts)[1:]} L{e},{hz+60}Z"/></clipPath></defs><path d="M{e},150 Q{(e+pts[0][0])/2},160 {pts[0][0]},{pts[0][1]} L{P(pts)[1:]} L{e},{hz+60}Z" fill="url(#cf{sd})" stroke="#e8b06c" stroke-width="2.2"/><g clip-path="url(#cc{sd})" fill="none" stroke="#e0a060">'
        for k in range(1,12):
            q=[(x-(-1 if sd>0 else 1)*(k*20+12*math.sin(i*.6+k)),y+9*math.sin(i*.9+k*2)) for i,(x,y) in enumerate(pts)];o+=f'<path d="{P(q)}" stroke-width="1.3" opacity="{.6-.04*k:.2f}"/>'
        return o+'</g>'
    cl=texture(layer(cliff(-1)+cliff(1)+pine(96,196,1.3,4,'#e0a650','#1a0908')+pine(w-90,190,1.2,8,'#e0a650','#1a0908')),9)
    gate=layer(f'<g transform="translate(420,250)"><rect x="-190" y="-10" width="16" height="70" fill="{RED}" stroke="#5a1512"/><rect x="174" y="-10" width="16" height="70" fill="{RED}" stroke="#5a1512"/><rect x="-100" y="-20" width="13" height="70" fill="{RED}" stroke="#5a1512"/><rect x="87" y="-20" width="13" height="70" fill="{RED}" stroke="#5a1512"/><rect x="-206" y="-24" width="412" height="16" fill="{RED2}" stroke="{GOLD}" stroke-width="2"/><rect x="-196" y="2" width="392" height="11" fill="{RED2}" stroke="{GOLD}" stroke-width="1.6"/></g><g transform="translate(180,120) scale(1,1)">{roof(240,86,120,46,20)}{roof(66,112,72,34,14)}{roof(414,112,72,34,14)}</g>')
    rock=texture(layer(f'<defs><linearGradient id="rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b2218"/><stop offset="1" stop-color="#3a100d"/></linearGradient></defs><path d="M150,350 H690 V{hz+4} H150Z" fill="url(#rk)"/>'),3)
    lk=Lake(hz,'#1a0a0b','#8a3f30',(.9,.76,.7),1.1);xs=np.repeat(np.arange(W,dtype=np.float32)[None],hz-350,0);yy=np.repeat(np.arange(hz-350,dtype=np.float32)[:,None],W,1);env=np.clip((np.minimum(xs-190,530-xs))/36,0,1);fall=yy**.86
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();glow(im,360,360,620,(255,190,120),.45);disc(im,360,350,170,sun);glow(im,360,350,320,(255,226,170),.35+.1*c);full(im,ms[0],-3*ss(t));mi.draw(im,470,120,(250,206,160),.8,t,10);full(im,rock);full(im,gate,0,52)
        N=noi();a=wrap(N[2],xs*2.4,fall*1.1-t*330);b=wrap(N[1],xs*5.5+200,fall*.8-t*430);v=np.clip(a*.6+b*.6-.12,0,1.1);m=(env*(.72+.28*np.clip((v-.35)*3,0,1)))[...,None];col=np.array([96,112,176],np.float32)*(1-v[...,None])*.8+np.array([226,240,250],np.float32)*v[...,None];r_=im[350:hz];r_*=1-m;r_+=m*col
        full(im,cl);mi.draw(im,hz-40,120,(246,226,200),.95,t,20,0,.1,.6);lk.draw(im,t,360,(255,230,190),150,1.1,[(360,hz+30,((t/T*4+k/2)%1)*520,40,1.2*(1-(t/T*4+k/2)%1)) for k in range(2)])
        # the koi that leaps the fall
        for n,ph,L in(('kohaku',.0,215),('ogon',.5,180)):
            u=(t/T+ph)%1
            if u<.62:
                q=u/.62;P0=lambda q:(300+130*math.sin(q*3.2)+(0 if n=='kohaku' else 40),hz+330-q*(hz+330-210)-70*math.sin(q*math.pi));p=P0(q);a_=P0(min(1,q+.01));e=P0(max(0,q-.01));koi(im,n,p[0],p[1],L*(1.15-.35*q),math.atan2(a_[1]-e[1],a_[0]-e[0]),t+ph*T,min(1,q*8)*min(1,(1-q)*7),1.5,.25)
                for x,y,s,z in rng(16,71,4):
                    k=(x+t*1.3)%1;glow(im,p[0]+(y-.5)*150*k,p[1]+60+(s-.2)*110*k-60*k*(1-k),7+6*z,(255,244,220),.5*(1-k)*min(1,q*6)*(1-q),pw=1.8)
        swim(im,'sanke',t,210,lambda u:(-190+1130*u,1180+40*math.sin(u*6)),.95,.3,.8);swim(im,'beni',t,190,lambda u:(910-1130*u,1330+40*math.sin(u*7)),.9,.75,.8);mi.draw(im,hz+30,70,(250,226,196),.8,t,-24,700,.15,.7);motes(im,t,26,73,(255,236,200),300,1000,.7);return finish(im,t)
    return f
def mk_tea():
    hz=760;sky=vgrad([(0,'#140b10'),(.24,'#3a1a20'),(.42,'#7a3a32'),(.5,'#a85c40')]);ms=mounts([(300,60,223,'#4f2429','#7a3f3a','#b0745a',3,3),(200,56,228,'#3a161a','#5f2a28','#a0624a',3,4)],hz);mi=Mist(109);w=W+2*PAD
    hs=texture(layer(f'<g transform="translate(130,150) scale(1.22)">{house}</g>'+f'<path d="M0,{hz-22} Q120,{hz-34} 260,{hz-14} H600 Q740,{hz-34} 840,{hz-20} V{hz+26} H0Z" fill="#150907"/><path d="M0,{hz-22} Q120,{hz-34} 260,{hz-14} H600 Q740,{hz-34} 840,{hz-20}" fill="none" stroke="#b07a48" stroke-width="1.8"/>'+pine(100,hz-14,1.7,4,'#a87c44','#0e0708')+pine(760,hz-14,1.35,8,'#a87c44','#0e0708')),5);lt=pre(IMG+'d/lantern.webp');lk=Lake(hz,'#0c0709','#33161a',(.9,.74,.66),1.1)
    lx=[(136-PAD+130*1.22-0,0)]
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);fl=1+.05*ss(t,7)+.04*ss(t,11,.3);im=sky.copy();glow(im,360,520,620,(200,96,60),.35);full(im,ms[0],-3*ss(t));mi.draw(im,hz-230,80,(130,70,62),.8,t,10);full(im,ms[1],-5*ss(t));mi.draw(im,hz-130,70,(150,80,66),.85,t,-13,500);full(im,hs,0,0,1)
        for x,y,r,a in((363,640,250,.42),(363,640,96,.5),(222,630,120,.4),(504,630,120,.4),(363,444,130,.35)):glow(im,x,y,r,(255,176,90),a*fl)
        for x,p in((192,.1),(534,.45)):
            a=.07*ss(t,1,p);over(im,lt,place(x,548,.2,a,180,490,.5,.18));glow(im,x,592,100,(255,150,70),.6*fl)
        smoke(im,363,430,t,190,.0)
        R=[]
        for k,(x,y,s,p) in enumerate(rng(7,81,4)):q=(t/T*6+p)%1;R.append((x*W,hz+60+y*330,8+q*90,14,1.1*(1-q)))
        lk.draw(im,t,363,(255,196,120),80,1.,R);swim(im,'kohaku',t,210,lambda u:(-190+1130*u,1000+40*math.sin(u*6)),.9,.15,.8,tint=(.9,.74,.66));swim(im,'ogon',t,190,lambda u:(910-1130*u,1210+40*math.sin(u*7)),.8,.65,.8,tint=(.9,.76,.6))
        ln=np.zeros((H,W),np.float32)
        for x,y,s,p in rng(150,82,4):
            k=8+int(s*5);u=(y+t/T*k*1.0)%1;L=26+44*s;X=x*W*1.1-u*26;Y=-80+(H*.72)*u;cv2.line(ln,(int(X*8),int(Y*8)),(int((X-L*.035)*8),int((Y+L)*8)),float(.16+.3*s),1,8,3)
        ln=cv2.GaussianBlur(ln,(0,0),.7);im+=ln[...,None]*np.array([170,196,220],np.float32)*.9
        for x,y,s,p in rng(40,83,4):
            q=(t/T*9+p)%1;X=x*W;Y=hz+14+y**1.5*560;m=(1-q)*.5;cv2.ellipse(im,(int(X*8),int(Y*8)),(int((3+q*(10+y*26))*8),int((1+q*(3+y*9))*8)),0,0,360,tuple(float(v) for v in im[min(H-1,int(Y)),min(W-1,int(X))]+np.array([120,160,190])*m),1,8,3)
        mi.draw(im,hz+14,40,(120,66,56),.5,t,18,900);motes(im,t,10,85,(255,196,110),500,760,.6);return finish(im,t)
    return f
MK={k[3:]:v for k,v in globals().items() if k.startswith('mk_') and k[3:] not in('sleep','anxiety','love','abundance')}
