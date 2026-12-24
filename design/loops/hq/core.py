import cv2,numpy as np,math,random,asyncio,os,hashlib,subprocess,sys
cv2.setNumThreads(1)
W,H,T,FPS=720,1560,12.0,30
PAD=60
os.chdir('/home/claude/fig');_s=open('art3.py').read();exec(_s[:_s.index('async def main')]);os.chdir('/home/claude/loops/hq')
W,H=720,1560
S=float(os.environ.get('SC','1.5'));PW,PH=int(W*S),int(H*S)
class L_(np.ndarray):pass   # a sprite drawn at the physical size
class low:
    """soft effects are drawn at the logical size and only their change is added to the big picture"""
    def __init__(s,im):s.im=im
    def __enter__(s):s.a=cv2.resize(s.im,(W,H),interpolation=cv2.INTER_AREA);s.b=s.a.copy();return s.a
    def __exit__(s,*e):s.im+=cv2.resize(s.a-s.b,(PW,PH),interpolation=cv2.INTER_CUBIC)
TAU=2*math.pi
def hexc(h):h=h.lstrip('#');return np.array([int(h[i:i+2],16) for i in(4,2,0)],np.float32)
_page=[None]
def layer(body,w=W+2*PAD,h=H,k=2):
    """svg body -> premultiplied BGRA uint8 (cached)"""
    key=hashlib.md5((body+f'{w},{h},{k},{S}').encode()).hexdigest();fn=f'cache/{key}.png';os.makedirs('cache',exist_ok=True)
    if not os.path.exists(fn):
        async def go():
            async with async_playwright() as p:
                b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=await b.new_page(device_scale_factor=k,viewport={'width':w,'height':h})
                await pg.set_content('<style>body{margin:0;background:transparent}svg{display:block}</style>'+svg(w,h,body));await pg.wait_for_timeout(150);raw=await pg.screenshot(omit_background=True);await b.close();return raw
        raw=asyncio.run(go());im=cv2.imdecode(np.frombuffer(raw,np.uint8),cv2.IMREAD_UNCHANGED)
        if im.shape[2]==3:im=np.dstack([im,np.full(im.shape[:2],255,np.uint8)])
        im=im.astype(np.float32);im[...,:3]*=im[...,3:]/255;im=cv2.resize(im,(int(w*S),int(h*S)),interpolation=cv2.INTER_AREA);cv2.imwrite(fn,np.clip(im+.5,0,255).astype(np.uint8))
    return cv2.imread(fn,cv2.IMREAD_UNCHANGED).view(L_)
def texture(lay,seed=3,amt=1.):
    """paper grain on a layer"""
    h,w=lay.shape[:2];g=np.random.default_rng(seed);n=.55*cv2.GaussianBlur(g.normal(0,1,(h,w)).astype(np.float32),(0,0),.8)*1.6+cv2.GaussianBlur(g.normal(0,1,(h,w)).astype(np.float32),(0,0),sigmaX=8,sigmaY=.5)*5+cv2.resize(cv2.GaussianBlur(g.normal(0,1,(h//24+2,w//24+2)).astype(np.float32),(0,0),2),(w,h))*14
    o=lay.astype(np.float32);o[...,:3]+=n[...,None]*amt*1.6*(o[...,3:]/255);o[...,:3]=np.minimum(np.maximum(o[...,:3],0),o[...,3:]);return o.astype(np.uint8).view(L_)
def over(dst,spr,M,a=1.,add=False):
    """premultiplied BGRA sprite over float32 image with affine M (2x3)"""
    h,w=spr.shape[:2];M=np.array(M,np.float32).copy();M[:,2]*=S
    if isinstance(spr,L_):spr=np.asarray(spr)
    else:M[:,:2]*=S
    c=np.array([[0,0,1],[w,0,1],[w,h,1],[0,h,1]],np.float32)@np.asarray(M,np.float32).T
    x0,y0=np.floor(c.min(0)).astype(int)-1;x1,y1=np.ceil(c.max(0)).astype(int)+1
    x0=max(0,x0);y0=max(0,y0);x1=min(dst.shape[1],x1);y1=min(dst.shape[0],y1)
    if x1<=x0 or y1<=y0 or a<=.003:return dst
    m=np.array(M,np.float32).copy();m[0,2]-=x0;m[1,2]-=y0
    q=cv2.warpAffine(spr,m,(int(x1-x0),int(y1-y0)),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT).astype(np.float32)*a
    r=dst[y0:y1,x0:x1];
    if add:r+=q[...,:3]
    else:r*=1-q[...,3:]/255;r+=q[...,:3]
    return dst
def place(cx,cy,s,rot,w,h,ax=.5,ay=.5,sx=1,sy=1):
    c,n=math.cos(rot)*s,math.sin(rot)*s;return np.array([[c*sx,-n*sy,cx-(c*sx*w*ax-n*sy*h*ay)],[n*sx,c*sy,cy-(n*sx*w*ax+c*sy*h*ay)]],np.float32)
def full(dst,lay,dx=0,dy=0,z=1,cx=W/2,cy=655,a=1):
    return over(dst,lay,[[z,0,cx-(cx+PAD)*z+dx],[0,z,cy-cy*z+dy]],a)
def fbm(w,h,cell,seed,octs=5,ax=1.,ay=1.):
    g=np.random.default_rng(seed);o=np.zeros((h,w),np.float32);a=1.;tot=0
    for i in range(octs):
        nx=max(2,int(round(w/(cell*ax)*2**i)));ny=max(2,int(round(h/(cell*ay)*2**i)))
        if nx>w or ny>h:break
        n=g.random((ny,nx)).astype(np.float32);n=np.pad(n,3,mode='wrap');kx,ky=w/nx,h/ny
        yy,xx=np.mgrid[0:h,0:w].astype(np.float32);o+=a*cv2.remap(n,xx/kx+3,yy/ky+3,cv2.INTER_CUBIC);tot+=a;a*=.52
    o/=tot;return (o-o.min())/(o.max()-o.min())
_glow={}
def glow(dst,x,y,r,rgb,a,sy=1.,pw=2.2):
    if a<=.002 or r<1:return dst
    x*=S;y*=S;r*=S
    k=(round(pw,1));
    if k not in _glow:
        q=np.linspace(-1,1,257,dtype=np.float32);d=np.sqrt(q[None]**2+q[:,None]**2);_glow[k]=np.maximum(0,1-d)**pw
    x0,x1=max(0,int(x-r)),min(dst.shape[1],int(x+r)+1);y0,y1=max(0,int(y-r*sy)),min(dst.shape[0],int(y+r*sy)+1)
    if x1<=x0 or y1<=y0:return dst
    s=256/(2*r);m=np.array([[1/s,0,x-r-x0],[0,sy/s,y-r*sy-y0]],np.float32);g=cv2.warpAffine(_glow[k],m,(x1-x0,y1-y0))
    dst[y0:y1,x0:x1]+=g[...,None]*np.array(rgb[::-1],np.float32)*a;return dst
def vgrad(stops,h=H,w=W):
    h,w=int(h*S),int(w*S)
    ys=np.array([s[0] for s in stops])*h;c=np.array([hexc(s[1]) for s in stops]);y=np.arange(h);col=np.stack([np.interp(y,ys,c[:,i]) for i in range(3)],1).astype(np.float32);return np.repeat(col[:,None],w,1)
def disc(dst,x,y,r,tex,a=1.):
    s=2*r/tex.shape[0];return over(dst,tex,place(x,y,s,0,tex.shape[1],tex.shape[0]),a)
def ball(c0,c1,craters=0,seed=5,n=600,edge=3):
    """painted sun / moon: soft inner light, paper mottling"""
    q=np.linspace(-1,1,n,dtype=np.float32);d=np.sqrt((q[None])**2+(q[:,None])**2);e=np.sqrt((q[None]+.22)**2+(q[:,None]+.28)**2);t=np.clip(e/1.25,0,1)[...,None]**1.3
    im=hexc(c0)*(1-t)+hexc(c1)*t;f=fbm(n,n,n/3.2,seed,6);g=fbm(n,n,n/9,seed+1,5)
    im*=(1-craters*np.clip((f-.42)*2.2,0,1)*.9-craters*.35*np.clip((g-.5)*2,0,1))[...,None];im+=(cv2.GaussianBlur(np.random.default_rng(1).normal(0,1,(n,n)).astype(np.float32),(0,0),1)*3)[...,None]
    a=np.clip((1-d)*n/2/edge,0,1)[...,None];return np.dstack([np.clip(im,0,255)*a,a*255]).astype(np.uint8)
# ---- animated textures
NOI=None
def noi():
    global NOI
    if NOI is None:
        fn='cache/noi.npy'
        if not os.path.exists(fn):np.save(fn,np.stack([fbm(1024,1024,170,11,5),fbm(1024,1024,120,12,5),fbm(1024,1024,46,13,4)]).astype(np.float32))
        NOI=np.load(fn)
    return NOI
def wrap(tex,mx,my):return cv2.remap(tex,(mx%1024).astype(np.float32),(my%1024).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
class Lake:
    """true reflection of the picture above the shore, moved by perspective waves, with light glints"""
    def __init__(s,hz,deep,near,tint=(.62,.5,.46),amp=1.,vis=1.,squash=.62):
        s.hz=hz;s.p=int(round(hz*S));h=PH-s.p;d=(np.arange(h,dtype=np.float32)[:,None]+.5)/S;x=np.arange(PW,dtype=np.float32)[None]/S-W/2;hl=H-hz;s.h=hl;s.d=d
        z=5200/(d+26);s.u=np.repeat(1,h)[:,None]*0+x*z*.034;s.v=np.repeat(z*7.5,PW,1);s.d2=np.repeat(d,PW,1);s.x=np.repeat(x+W/2,h,0);s.amp=amp
        k=np.clip(d/(hl*.75),0,1)**.8;s.deep=(hexc(near)*(1-k)+hexc(deep)*k)[:,None].reshape(h,1,3);s.fr=(np.clip(1-d/(hl*.62),0,1)**1.3*vis)[...,None];s.tint=np.array(tint[::-1],np.float32);s.sq=squash;s.wamp=(1.5+15*(1-np.exp(-d/190)))*amp
    def draw(s,im,t,lx=W/2,lc=(255,220,150),lw=70,la=1.,rings=(),sp=1.):
        N=noi();a=wrap(N[0],s.u+t*7*sp,s.v-t*20*sp);b=wrap(N[1],s.u*1.9-t*9*sp,s.v*1.6-t*28*sp);n=(a+b-1.)
        dx=n*s.wamp*2.6;dy=(b-.5)*s.wamp*.9
        for (cx,cy,r,w,am) in rings:
            ex=s.x-cx;ey=(s.d2+s.hz-cy)/.34;q=np.sqrt(ex*ex+ey*ey)+.01;g=np.exp(-((q-r)/w)**2)*am;dx=dx+g*ex/q*26;dy=dy+g*18;n=n+g*.55
        src=im[:s.p];ry=(s.hz-1-(s.d2*s.sq)-dy);refl=cv2.remap(src,((s.x+dx)*S).astype(np.float32),(np.clip(ry,0,s.hz-1)*S).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
        o=refl*s.tint*s.fr+s.deep*(1-s.fr*.86);o+=(n*16*(1-s.fr*.4)[...,0]*np.clip(s.d2/90,.1,1))[...,None]*np.array([.75,.85,1.],np.float32)
        c=wrap(N[2],s.u*2.6+t*15*sp,s.v*3.1-t*55*sp);w=lw*(.6+s.d2/260);col=np.exp(-((s.x-lx+dx*2.2)/w)**2);gl=np.clip((c*.55+a*.45-.53)*7,0,1)**1.6
        o+=(gl*col*la*np.clip(1.12-s.d2/s.h*2.1,0,1)**1.3*np.clip(s.d2/8,0,1))[...,None]*np.array(lc[::-1],np.float32)
        o+=(col*.13*la*np.exp(-s.d2/230))[...,None]*np.array(lc[::-1],np.float32)
        im[s.p:]=o;return im
class Mist:
    def __init__(s,seed=21,cell=420):s.t=fbm(1440,520,cell,seed,5,1.6,.55)
    def draw(s,im,y,h,rgb,a,t,sp=12,off=0,lo=.28,hi=.85):
        x=(t*sp+off)%1440;i=int(x);f=x-i;tx=np.take(s.t,np.arange(i,i+W+1)%1440,axis=1);tx=tx[:,:-1]*(1-f)+tx[:,1:]*f;hh=int(h*2*S);y0=int((y-h)*S);q=cv2.resize(tx.astype(np.float32),(PW,hh),interpolation=cv2.INTER_CUBIC);e=1-np.linspace(-1,1,hh,dtype=np.float32)**2;m=np.clip((q-lo)/(hi-lo),0,1);m=m*m*(3-2*m)*(e**1.4)[:,None]*a
        a0=max(0,-y0);b0=min(hh,PH-y0);r=im[y0+a0:y0+b0];m=m[a0:b0,:,None];r*=1-m;r+=m*np.array(rgb[::-1],np.float32);return im
KS={}
def koi(im,n,x,y,L,ang,t,a=1.,rate=1.,sh=.35,tint=None):
    if n not in KS:
        s=cv2.imread(f'koi_{n}.png',cv2.IMREAD_UNCHANGED).astype(np.float32);s[...,:3]*=s[...,3:]/255;KS[n]=s.astype(np.uint8)
    k=int(t*rate*12)%24;c=KS[n][k//6*170:k//6*170+170,k%6*400:k%6*400+400];s=L/300;fl=1
    if tint is not None:c=(c.astype(np.float32)*np.array([*tint[::-1],1],np.float32)).astype(np.uint8)
    if sh:
        q=c.copy();q[...,:3]=0;over(im,cv2.GaussianBlur(q,(0,0),7),place(x+L*.03,y+L*.13,s,ang,400,170,.72,.5),a*sh)
    return over(im,c,place(x,y,s,ang,400,170,.72,.5,1,fl),a)
def swim(im,n,t,L,path,a=1.,ph=0.,rate=1.,span=1.,sh=.35,tint=None):
    """fish along a function path(u) u in 0..1 over one loop; off screen at both ends"""
    u=((t/T+ph)%1);p=path(u);q=path(min(1,u+.004));r=path(max(0,u-.004));return koi(im,n,p[0],p[1],L,math.atan2(q[1]-r[1],q[0]-r[0]),t+ph*T,a,rate,sh,tint)
CR=[None]
def crane(im,x,y,s,t,col=(31,22,19),flip=1,a=1.):
    if CR[0] is None:
        c=cv2.imread('crane.png',cv2.IMREAD_UNCHANGED).astype(np.float32);CR[0]=c
    k=int(t*20)%24;c=CR[0][:,k*160:k*160+160];al=c[...,3:]/255;sp=np.dstack([np.repeat(al,3,2)*np.array(col[::-1],np.float32),al*255]).astype(np.uint8);return over(im,sp,place(x,y,s,0,160,160,.5,.56,flip,1),a)
def bloom(im,th=165,k=.34,r=11):
    q=cv2.resize(im,(W//4,H//4),interpolation=cv2.INTER_AREA);q=np.maximum(0,q-th);q=cv2.GaussianBlur(q,(0,0),r)+cv2.GaussianBlur(q,(0,0),r/3.5)*.6;im+=cv2.resize(q,(PW,PH),interpolation=cv2.INTER_LINEAR)*k;return im
_ray={}
def rays(im,cx,cy,t,rgb,a,rmax=1100,seed=2,sp=1.):
    k=(cx,cy)
    if k not in _ray:
        yy,xx=np.mgrid[0:H//4,0:W//4].astype(np.float32);xx=xx*4-cx;yy=yy*4-cy;_ray[k]=(np.arctan2(yy,xx),np.sqrt(xx*xx+yy*yy))
    an,r=_ray[k];g=random.Random(seed);v=np.zeros_like(an)
    for i in range(9):f=g.choice([5,7,9,12,16,21,27]);v+=np.sin(an*f+g.uniform(0,6)+TAU*t/T*g.choice([-2,-1,1,2])*sp)*(1/(1+f*.05))
    v=np.clip(v/3.2,0,1)**1.7*np.exp(-r/rmax*2.2)*np.clip(r/60,0,1);im+=cv2.resize(v,(PW,PH),interpolation=cv2.INTER_LINEAR)[...,None]*np.array(rgb[::-1],np.float32)*a;return im
def rng(n,seed,k):g=random.Random(seed);return [[g.random() for _ in range(k)] for _ in range(n)]
def motes(im,t,n,seed,rgb,y0,y1,a=.8,r=(5,16),up=1.,sway=22):
    for x,y,s,p,v,q in rng(n,seed,6):
        k=1 if v<.6 else 2;u=(y+up*t/T*k*.5)%1 if False else (y-up*.25*math.sin(TAU*(t/T+p))*.15)%1;X=x*W+math.sin(TAU*(t/T*k+p))*sway;Y=y0+(y1-y0)*u-math.sin(TAU*(t/T+q))*16;b=max(0,math.sin(TAU*(t/T*(2+int(q*3))+p*3)))**1.5
        glow(im,X,Y,r[0]+(r[1]-r[0])*s*s,rgb,a*b,pw=3.2);glow(im,X,Y,2.2+1.6*s,(255,246,220),a*b*1.2,pw=1.2)
    return im
def drift(im,t,n,seed,spr,y0=-60,y1=H*.62,s=(.5,1.),a=1.,vx=.25):
    """petals falling, exact loop"""
    h,w=[v/S for v in spr[0].shape[:2]]
    for x,y,z,p,v,q in rng(n,seed,6):
        u=(y+t/T)%1;X=((x+vx*u)%1.2-.1)*W+math.sin(TAU*(u*2+p))*30;Y=y0+(y1-y0)*u;f=math.sin(TAU*(t/T*(2+int(v*2))+q));over(im,spr[int(q*len(spr))],place(X,Y,s[0]+(s[1]-s[0])*z,TAU*(p+t/T*(1 if v<.5 else -1)),w,h,sy=.35+.65*abs(f)),a*min(1,u*8,(1-u)*6))
    return im
def petal(c='#eeb291',c2='#c9604c'):
    return [layer(f'<defs><linearGradient id="pt"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient></defs><path d="M4,16 Q18,0 38,8 Q46,14 40,22 Q22,34 4,16Z" fill="url(#pt)"/>',48,34,3) for a,b in((c,c2),(c2,c))]
def finish(im,t,vig=.0):
    bloom(im);g=np.random.default_rng(int(t*FPS)+7);im+=(g.random((PH,PW,1),dtype=np.float32)-.5)*1.6;x=np.maximum(im-150,0);im=np.minimum(im,150)+np.array([84,95,101],np.float32)*(1-np.exp(-x/92));return np.clip(im,0,255).astype(np.uint8)
smooth=lambda x:max(0,min(1,x))**2*(3-2*max(0,min(1,x)))
ss=lambda t,k=1,p=0:math.sin(TAU*(t/T*k+p))
def mounts(rows,hz,deep=0):
    """list of (dy,amp,seed,c1,c2,line,peaks,veins)"""
    w=W+2*PAD;return [texture(layer(mount(w,hz+6+deep,hz-dy,amp,seed,c1,c2,ln,1.5,peaks=pk,veins=v)),seed) for dy,amp,seed,c1,c2,ln,pk,v in rows]
def render(name,fn,xf=1.6):
    n=int(T*FPS);m=int(xf*FPS);p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{PW}x{PH}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','veryfast','-crf','12','-profile:v','high','-pix_fmt','yuv420p','-x264-params','aq-mode=3:deblock=1,1','-g','90','-movflags','+faststart',f'out/{name}.mp4'],stdin=subprocess.PIPE)
    os.makedirs('out',exist_ok=True)
    for i in range(n):
        f=fn(i/FPS)
        if i<m:   # the end of the loop flows into its start
            k=smooth((i+.5)/m);g=fn(i/FPS+T);f=cv2.addWeighted(f,k,g,1-k,0)
        p.stdin.write(f.tobytes())
    p.stdin.close();p.wait()
