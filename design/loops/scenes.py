from core import *
def mk_sleep():
    hz=640;sky=vgrad([(0,'#100a10'),(.18,'#24131a'),(.34,'#5a2a26'),(.42,'#8c4a35')]);moon=ball('#fbf0d2','#d9b87e',.34)
    ms=mounts([(118,44,3,'#6b3a34','#8a5140','#c99a68',3,3),(72,40,8,'#472026','#6b3530','#b98052',3,3),(24,26,15,'#251016','#32161a','#a8704a',4,3)],hz)
    pg=layer(pagoda(640,hz+2,.95,'#2a1014','#c08a4e'));pn=layer(pine(132,hz+20,1.25,2,'#a87c44','#0e0708')+pine(236,hz+16,.8,5,'#a87c44','#0e0708')+f'<path d="M0,{hz-24} Q120,{hz-40} 220,{hz-4} Q300,{hz+14} 350,{hz+18} L0,{hz+30}Z" fill="#0e0708"/><path d="M0,{hz-24} Q120,{hz-40} 220,{hz-4} Q300,{hz+14} 350,{hz+18}" fill="none" stroke="#a8784a" stroke-width="1.4"/>')
    lk=Lake(hz,'#0d0709','#3a1a1c',(.78,.62,.56));mi=Mist();st=rng(90,4,5);lp=layer(leaf(90,60,86,26,'#1d2018')+lot(96,52,.24,('#a5483c','#bb5e4c','#d58a70','#eab597')),190,100)
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();mx,my=372,268-6*c
        for x,y,s,p,q in st:
            b=.35+.65*max(0,ss(t,1+int(q*3),p));glow(im,x*W,y*470,2+2.6*s*s,(255,236,205),b*.9,pw=1.6)
        glow(im,mx,my,520,(214,130,84),.42);glow(im,mx,my,250,(255,214,150),.5+.06*ss(t));disc(im,mx,my,124,moon)
        mi.draw(im,my+70,70,(120,66,58),.45,t,9,300);z=1+.018*c
        full(im,ms[0],-3*ss(t),0,z);mi.draw(im,hz-118,62,(168,98,74),.62,t,10);full(im,ms[1],-6*ss(t),0,1+.026*c);mi.draw(im,hz-60,54,(130,66,56),.66,t,-13,500);full(im,ms[2],-9*ss(t),0,1+.034*c)
        full(im,pg,-9*ss(t),0,1+.034*c)
        for k in range(4):glow(im,640-PAD-9*ss(t)+20*c*.4,hz-26-k*47,34,(255,170,80),.5+.1*ss(t,5,k*.3))
        lk.draw(im,t,mx,(255,216,150),64,1.0)
        swim(im,'plat',t,190,lambda u:(-190+1150*u,772+34*math.sin(u*7)),.95,.0,.8,tint=(.95,.84,.74));swim(im,'kohaku',t,220,lambda u:(930-1200*u,1010-150*u+30*math.sin(u*6)),.8,.45,.8,tint=(.86,.7,.64));swim(im,'shiro',t,170,lambda u:(-160+1050*u,1300-120*u+26*math.sin(u*8)),.7,.7,.8,tint=(.8,.68,.62))
        for x,y,s,p in((600,742,1,.1),(70,860,1.25,.5),(655,1130,1.4,.8)):over(im,lp,place(x+5*ss(t,1,p),y+2*ss(t,2,p),s,.03*ss(t,1,p),190,100))
        full(im,pn,-16*ss(t),0,1+.05*c);mi.draw(im,hz+8,34,(150,90,72),.4,t,16,900);motes(im,t,22,6,(255,206,110),540,900,.75,(8,20));return finish(im,t)
    return f
def mk_anxiety():
    hz=660;sky=vgrad([(0,'#c79f6c'),(.2,'#e3c793'),(.36,'#f1dcae'),(.44,'#e8bd8a')]);sun=ball('#d65a42','#94281e',.1,9)
    ms=mounts([(190,46,23,'#cfa273','#e6c995','#f6e6bd',3,3),(130,48,28,'#bd7a55','#dcae7e','#f2d3a0',3,4),(66,40,35,'#9b4230','#bf6a4b','#ecc18a',3,4),(20,22,46,'#6b1c16','#7c261c','#dca76c',4,4)],hz)
    lk=Lake(hz,'#4a1410','#b8694a',(.86,.72,.62),.9);mi=Mist(31);pg=layer(pagoda(150,hz-2,.8,'#5a1512','#e0b070'));pn=layer(pine(708,hz+24,1.5,12)+f'<path d="M840,{hz-20} Q720,{hz-36} 630,{hz-2} Q560,{hz+16} 520,{hz+18} L840,{hz+34}Z" fill="{INK}"/><path d="M840,{hz-20} Q720,{hz-36} 630,{hz-2} Q560,{hz+16} 520,{hz+18}" fill="none" stroke="{GOLD}" stroke-width="1.6"/>')
    def f(t):
        u=t%T;b=smooth(u/4.6) if u<4.6 else 1-smooth((u-4.6)/7.4);im=sky.copy();x,y,r=360,300,112+22*b
        glow(im,x,y,560,(255,226,160),.34+.16*b)
        for i in range(4):
            q=r*(1.28+i*.34*(.5+.6*b));m=np.zeros((H//2,W//2),np.float32);cv2.circle(m,(int(x*8),int(y*8)),int(q*8),1.,-1,cv2.LINE_AA,4);m=cv2.resize(cv2.GaussianBlur(m,(0,0),2),(W,H))[...,None]*(.075-.012*i);im=im*(1-m)+np.array([44,66,178],np.float32)*m
        disc(im,x,y,r,sun);d=60*b;mi.draw(im,y+30,120,(240,216,172),.92-.62*b,t,7,100,.2,.7)
        z=1+.03*b
        full(im,ms[0],0,0,1+.012*b);mi.draw(im,hz-184-20*b,74,(243,222,180),.95-.4*b,t,11,0,.2,.75);full(im,ms[1],-4*ss(t),0,1+.02*b);mi.draw(im,hz-116-14*b,64,(236,204,158),.95-.45*b,t,-13,600,.2,.75);full(im,ms[2],-8*ss(t),0,z);full(im,pg,-8*ss(t),0,z);mi.draw(im,hz-52-8*b,46,(214,150,112),.85-.35*b,t,16,300);full(im,ms[3],-11*ss(t),0,1+.04*b)
        for i,(a,h,s) in enumerate([(0,0,1),(-74,34,.8),(-60,-40,.72),(-140,4,.66)]):
            X=(t/T*1000)%1000-90+a;crane(im,X,190+h+10*ss(t,2,i*.2),s*.9,t*.9+i*.35)
        lk.draw(im,t,x,(255,206,150),90,.8);swim(im,'kohaku',t,230,lambda u:(-200+1150*u,800+40*math.sin(u*6)),1,.2,.8);swim(im,'ogon',t,190,lambda u:(920-1150*u,1040+40*math.sin(u*7)),.9,.65,.85);full(im,pn,-18*ss(t),0,1+.06*b);mi.draw(im,hz+10,36,(236,190,148),.5,t,18,900);return finish(im,t)
    return f
def mk_love():
    hz=690;sky=vgrad([(0,'#c77f72'),(.2,'#e3a992'),(.38,'#f7d9bd'),(.45,'#f0bfa3')]);sun=ball('#fff4dc','#f6cfa6',.06,3)
    ms=mounts([(110,40,63,'#d99c86','#ecc0a2','#fae3c8',3,3),(54,34,68,'#b96a5a','#d8957c','#f3cba8',3,4),(16,18,75,'#8c3b34','#a24d40','#e8b089',4,3)],hz)
    lk=Lake(hz,'#5a1a1c','#c37a69',(.9,.74,.7),.85);mi=Mist(41);C=('#c9584c','#dd7a68','#eea48e','#fbd3bb')
    fl=[layer(lot(330,420,1.45,C,.42+.6*i/29),660,520) for i in range(30)];pads=layer(leaf(330,70,300,58,'#5b2a22')+leaf(120,96,110,24,'#46201b'),660,150);bud=layer(lot(150,190,.6,C,.32),300,220);pt=petal('#fbd9c4','#e08a78')
    def f(t):
        b=.5-.5*math.cos(TAU*t/T);im=sky.copy();glow(im,360,360,620,(255,236,200),.42);disc(im,360,330,196+6*b,sun);glow(im,360,330,330,(255,232,196),.35+.12*b)
        mi.draw(im,470,80,(252,222,196),.6,t,8);full(im,ms[0],-3*ss(t),0,1+.01*b);mi.draw(im,hz-100,56,(250,214,190),.8,t,12,200);full(im,ms[1],-6*ss(t),0,1+.02*b);mi.draw(im,hz-40,40,(236,178,152),.7,t,-15,800);full(im,ms[2],-9*ss(t),0,1+.03*b)
        cy=726+3*ss(t,2);q=.0+b;i=q*28.99;k=int(i);s=.92+.03*b;top=im
        glow(im,360,cy-150,360,(255,236,214),.25+.25*b)
        for j,a in((k,1.),(min(29,k+1),i-k)):over(im,fl[j],place(360,cy,s,0,660,520,.5,420/520),a)
        lk.draw(im,t,360,(255,226,200),120,.75,[(360,cy+40,(t/T*3%1)*520,40,.8*(1-(t/T*3%1)))]);swim(im,'kohaku',t,210,lambda u:(-190+1130*u,960+40*math.sin(u*6)),1,.1,.8);swim(im,'plat',t,180,lambda u:(910-1130*u,1180+40*math.sin(u*7)),.9,.55,.8)
        over(im,pads,place(360,cy+8,1.02,.008*ss(t),660,150,.5,.5))
        for j,a in((k,1.),(min(29,k+1),i-k)):over(im,fl[j],place(360,cy,s,0,660,520,.5,420/520),a)
        glow(im,360,cy-120,230,(255,240,206),.16+.22*b)
        for x,y,s2,p in((92,810,.62,.2),(640,860,.8,.6)):over(im,bud,place(x,y+3*ss(t,2,p),s2,.04*ss(t,1,p),300,220,.5,.86))
        drift(im,t,20,8,pt,-60,H*.75,(.45,1.1),.95);motes(im,t,16,9,(255,236,210),420,900,.6,(6,18));return finish(im,t)
    return f
def mk_abundance():
    hz=600;sky=vgrad([(0,'#5a1712'),(.16,'#a5401f'),(.3,'#e58f3a'),(.4,'#ffcf7a')]);sun=ball('#fff3c4','#ffc65a',.05,3)
    ms=mounts([(96,46,83,'#c96a2c','#ee9f4a','#ffe0a0',3,4),(40,34,88,'#8e2f1a','#b84a24','#f7c274',3,5)],hz);w=W+2*PAD
    # river: centre and half width by depth
    d=np.arange(H-hz,dtype=np.float32);u=d/(H-hz);cx=W/2+150*np.sin(u**.62*8.2-.35)*(.12+u*1.0)+0;hw=5+u**1.05*330
    def bank(sd,seed,c1,c2):
        r=random.Random(seed);o='';
        for k in range(9,-1,-1):
            pass
        pts=[(cx[i]+PAD+sd*(hw[i]+6*math.sin(i*.05+seed)),hz+i) for i in range(0,len(d),6)];e=0 if sd<0 else w
        g=f'<defs><linearGradient id="bk{seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient><clipPath id="cb{seed}"><path d="{P(pts)} L{e},{H} L{e},{hz}Z"/></clipPath></defs><path d="{P(pts)} L{e},{H} L{e},{hz}Z" fill="url(#bk{seed})"/><g clip-path="url(#cb{seed})" fill="none" stroke="#e2a458">'
        for k in range(1,16):
            q=[(cx[i]+PAD+sd*(hw[i]*1.0+(k**1.35)*(3+u[i]*30)+8*math.sin(i*.018+k*.5)*u[i]*3),hz+i) for i in range(0,len(d),6)];g+=f'<path d="{P(q)}" stroke-width="{1.7-k*.05:.2f}" opacity="{.75-k*.042:.2f}"/>'
        return g+f'</g><path d="{P(pts)}" fill="none" stroke="#ffd98a" stroke-width="3"/>'
    bk=texture(layer(bank(-1,1,'#a33c1d','#3a0f0b')+bank(1,2,'#a33c1d','#3a0f0b')),5,.8);X=np.repeat(np.arange(W,dtype=np.float32)[None],H-hz,0);cx_=cx[:,None];hw_=hw[:,None];across=(X-cx_)/hw_;z=9000/(d+34);v=np.repeat(z[:,None],W,1)*3.2;edge=np.clip(1-np.abs(across),0,1);mi=Mist(51);sp=rng(60,9,5)
    def f(t):
        c=.5-.5*math.cos(TAU*t/T);im=sky.copy();glow(im,360,410,640,(255,190,90),.4);rays(im,360,420,t,(255,214,130),.55);disc(im,360,420,150+4*c,sun);glow(im,360,420,300,(255,226,150),.45+.1*c)
        mi.draw(im,470,60,(255,196,110),.5,t,9);full(im,ms[0],-3*ss(t),0,1+.01*c);mi.draw(im,hz-60,44,(255,190,110),.7,t,13,300);full(im,ms[1],0,0,1)
        N=noi();a=wrap(N[0],across*150+20*np.sin(v*.02),v*2.-t*70);b=wrap(N[2],across*330,v*3.4-t*140);g=np.clip(a*.62+b*.5-.42,0,1)*1.7;k=np.clip(u[:,None],0,1)[...,None]
        base=np.array([40,120,214],np.float32)*(1-k*.45)+np.array([10,30,30],np.float32)*k;o=base*(.55+.65*a[...,None])+(g**2)[...,None]*np.array([140,214,255],np.float32)*(1.15-k*.35);o+=(np.exp(-(across*1.6)**2)*np.exp(-d[:,None]/260))[...,None]*np.array([90,170,230],np.float32)*.6;o*=(.55+.45*np.clip(edge*5,0,1))[...,None];im[hz:]=o
        def rv(ph,off):
            return lambda q:(float(np.interp((1-q)*(H-hz+320)-0,np.arange(H-hz),cx))+off*float(np.interp((1-q)*(H-hz+320),np.arange(H-hz),hw)),hz+(1-q)*(H-hz+320))
        for n,ph,off,L in(('ogon',.05,-.25,300),('ogon',.42,.3,250),('kohaku',.72,-.05,270)):
            q=(t/T+ph)%1;p=rv(ph,off)(q);dep=max(.0,(p[1]-hz)/(H-hz))
            if dep>.05:swim(im,n,t,L*(.12+.95*dep),rv(ph,off),min(1,(dep-.05)*9),ph,1.3)
        full(im,bk,0,0,1);mi.draw(im,hz+6,40,(244,170,96),.95,t,-10,700,.1,.6)
        for x,y,s,p,q in sp:
            i=int(y**1.6*(H-hz-1));b=max(0,ss(t,2+int(q*4),p))**3;xx=cx[i]+(x*2-1)*hw[i]*.92;r=(5+16*s)*(.4+u[i]);yy=hz+i
            glow(im,xx,yy,r*1.4,(255,226,150),b*.8,pw=2.5);glow(im,xx,yy,r*2.6,(255,240,200),b*.9,.08,1.5);glow(im,xx,yy,r*.22,(255,240,200),b*.9,11,1.5)
        motes(im,t,34,12,(255,214,120),200,1100,.8,(6,18));return finish(im,t)
    return f
MK={'sleep':mk_sleep,'anxiety':mk_anxiety,'love':mk_love,'abundance':mk_abundance}
