import cv2,numpy as np,math,os
src=cv2.imread('c.jpg').astype(np.float32);HH,WW=src.shape[:2]
# gold engraving -> mask -> filled from the stone around it
hsv=cv2.cvtColor(src.astype(np.uint8),cv2.COLOR_BGR2HSV).astype(int);h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
gold=((h>11)&(h<30)&(s>105)&(v>165)).astype(np.uint8)
n,l,st,_=cv2.connectedComponentsWithStats(gold,8);gold=np.isin(l,[i for i in range(1,n) if st[i,4]>25]).astype(np.uint8)
gold=cv2.dilate(gold,np.ones((9,9),np.uint8));cv2.fillPoly(gold,[np.array([[462,440],[520,385],[545,400],[545,500],[520,510]])],1);clean=cv2.inpaint(src.astype(np.uint8),gold,11,cv2.INPAINT_TELEA)
cv2.imwrite('clean.jpg',clean)
S=480
#  cx cy rx ry angle  : the part of each real stone that the photo shows fully
ST=dict(dark=(438,428,152,186,-4),grey=(752,392,128,150,-6),band=(436,752,150,118,30),ing=(742,716,160,134,38),carn=(692,948,104,78,20),olive=(972,584,84,116,-8),milk=(424,952,88,62,24),lilac=(944,846,58,70,24))
def noise(sh,sig,seed):
    g=np.random.default_rng(seed).normal(0,1,sh).astype(np.float32);g=cv2.GaussianBlur(g,(0,0),sig);return g/g.std()
def stone(k,seed,flip=1,rot=0,shape=(1.,1.)):
    cx,cy,rx,ry,an=ST[k];r=np.random.default_rng(seed)
    q=(np.mgrid[0:S,0:S].astype(np.float32)-S/2)/(S/2);y,x=q[0],q[1];ax,ay=.80*shape[0],.93*shape[1]
    th=np.arctan2(y/ay,x/ax);w=1+.028*np.sin(th*2+r.uniform(0,6))+.02*np.sin(th*3+r.uniform(0,6));p=2.35
    d=((np.abs(x/ax)**p+np.abs(y/ay)**p)**(1/p))/w
    a=math.radians(rot);u=(x*math.cos(a)-y*math.sin(a))/ax*.97*flip;t=(x*math.sin(a)+y*math.cos(a))/ay*.97
    if rx>ry:u,t=t,u      # keep the long side of the stone upright
    # disc of the tile -> ellipse in the photo
    m=np.maximum(1,np.sqrt(u*u+t*t));u/=m;t/=m;b=math.radians(an);X=cx+rx*u*math.cos(b)-ry*t*math.sin(b);Y=cy+rx*u*math.sin(b)+ry*t*math.cos(b)
    im=cv2.remap(clean,X.astype(np.float32),Y.astype(np.float32),cv2.INTER_CUBIC).astype(np.float32)
    im+=noise((S,S),1.1,seed)[...,None]*2.2
    rim=np.clip((d-.62)/.38,0,1)**2.2;im*=(1-.5*rim)[...,None];lit=np.clip(-(x*.5+y*.85)+.1,0,1);im*=(1+.16*lit*(1-rim))[...,None]
    g=np.exp(-(((x+.26)/.2)**2+((y+.62)/.07)**2)**1.3);im+=(g*70)[...,None]
    e=np.exp(-((d-.9)/.045)**2)*np.clip(y*1.2-.1,0,1);im+=(e*34)[...,None]*np.array([.72,.88,1.],np.float32)
    al=np.clip((1-d)*S/2/1.6,0,1);return im,al
R={'ᚠ':[[(.2,0),(.2,1)],[(.2,.33),(.78,.0)],[(.2,.62),(.8,.27)]],'ᚢ':[[(.16,1),(.16,0),(.84,.32),(.84,1)]],'ᚦ':[[(.3,0),(.3,1)],[(.3,.24),(.78,.5),(.3,.76)]],'ᚨ':[[(.26,0),(.26,1)],[(.26,.0),(.8,.27)],[(.26,.32),(.8,.59)]],'ᚱ':[[(.24,0),(.24,1)],[(.24,.0),(.76,.25),(.24,.5),(.8,1)]],'ᚲ':[[(.74,.12),(.28,.5),(.74,.88)]],'ᚷ':[[(.1,.08),(.9,.92)],[(.9,.08),(.1,.92)]],'ᚹ':[[(.28,0),(.28,1)],[(.28,0),(.76,.25),(.28,.5)]],
'ᚺ':[[(.16,0),(.16,1)],[(.84,0),(.84,1)],[(.16,.34),(.84,.66)]],'ᚾ':[[(.5,0),(.5,1)],[(.18,.34),(.82,.64)]],'ᛁ':[[(.5,0),(.5,1)]],'ᛃ':[[(.56,.08),(.16,.34),(.56,.6)],[(.44,.4),(.84,.66),(.44,.92)]],'ᛇ':[[(.5,0),(.5,1)],[(.5,0),(.82,.25)],[(.5,1),(.18,.75)]],'ᛈ':[[(.18,0),(.18,1)],[(.18,0),(.5,.28),(.82,.02)],[(.18,1),(.5,.72),(.82,.98)]],'ᛉ':[[(.5,0),(.5,1)],[(.5,.46),(.12,.04)],[(.5,.46),(.88,.04)]],'ᛊ':[[(.74,0),(.26,.33),(.74,.64),(.28,1)]],
'ᛏ':[[(.5,0),(.5,1)],[(.14,.32),(.5,0),(.86,.32)]],'ᛒ':[[(.22,0),(.22,1)],[(.22,0),(.76,.25),(.22,.5),(.76,.75),(.22,1)]],'ᛖ':[[(.1,1),(.1,0),(.5,.34),(.9,0),(.9,1)]],'ᛗ':[[(.1,1),(.1,0),(.9,.48)],[(.9,1),(.9,0),(.1,.48)]],'ᛚ':[[(.3,1),(.3,0),(.78,.32)]],'ᛜ':[[(.2,.02),(.8,.5),(.2,.98)],[(.8,.02),(.2,.5),(.8,.98)]],'ᛞ':[[(.08,1),(.08,0),(.92,1),(.92,0),(.08,1)]],'ᛟ':[[(.14,1),(.84,.34),(.5,0),(.16,.34),(.86,1)]]}
NAME=dict(zip(R,'fehu uruz thurisaz ansuz raidho kenaz gebo wunjo hagalaz nauthiz isa jera eihwaz perthro algiz sowilo tiwaz berkano ehwaz mannaz laguz ingwaz dagaz othala'.split()))
def engrave(im,lines,seed,w=170,hh=238,lw=17):
    r=np.random.default_rng(seed);x0,y0=(S-w)/2,(S-hh)/2+4;m=np.zeros((S*2,S*2),np.uint8);
    for L in lines:
        P=[(x0+a*w+r.uniform(-2,2),y0+b*hh+r.uniform(-2,2)) for a,b in L]
        for (a,b),(c,d) in zip(P,P[1:]):
            n=max(3,int(math.hypot(c-a,d-b)/5));nx,ny=-(d-b),(c-a);q=math.hypot(nx,ny);nx/=q;ny/=q;e0=e1=0
            for i in range(n+1):
                k=i/n;e=r.normal(0,1.1);cv2.circle(m,(int((a+(c-a)*k+nx*e)*8*2),int((b+(d-b)*k+ny*e)*8*2)),int(lw*(.44+r.uniform(-.05,.07))*8*2),255,-1,cv2.LINE_AA,3)
    m=cv2.resize(m,(S,S),interpolation=cv2.INTER_AREA).astype(np.float32)/255;j=noise((S,S),1.6,seed+5)
    m=np.clip((cv2.GaussianBlur(m,(0,0),2)+j*.06-.5)*3+.5,0,1)
    M=lambda dx,dy:cv2.warpAffine(m,np.array([[1,0,dx],[0,1,dy]],np.float32),(S,S))
    # carved groove: dark upper edge, light lower edge, gold paint inside
    im*=(1-.5*np.clip(cv2.GaussianBlur(M(-2,-3),(0,0),2.4)-m,0,1))[...,None];im+=(np.clip(cv2.GaussianBlur(M(2,3),(0,0),1.8)-m,0,1)*46)[...,None]
    f=noise((S,S),1.2,seed+9)*.11+noise((S,S),6,seed+3)*.12;dt=cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,5)/(lw*.5);t=np.clip(.42+.42*dt+f,0,1)[...,None]
    A,B,C=[np.array(c[::-1],np.float32) for c in((158,88,20),(228,152,46),(255,222,132))];g=np.where(t<.55,A+(B-A)*t/.55,B+(C-B)*(t-.55)/.45);return im*(1-m[...,None])+g*m[...,None]
if __name__=='__main__':
    use=[('ᚦ','dark',1,0),('ᚱ','grey',1,0),('ᛜ','ing',1,0)]
    tex=['band','carn','dark','olive','grey','milk','lilac','ing','carn','dark','band','olive','carn','grey','ing','milk','lilac','band','dark','olive','band']
    out='/home/claude/vladipech/oracle/img/r';os.makedirs(out,exist_ok=True);tiles=[];k=0
    for i,g in enumerate(R):
        u=[x for x in use if x[0]==g]
        if u:t,fl,ro=u[0][1:]
        else:t=tex[k];fl=1 if k%2 else -1;ro=[0,14,-12,180,8][k%5];k+=1
        im,al=stone(t,i+1,fl,ro,((1.,1.),(1.06,.95),(.95,1.02))[i%3]);im=engrave(im,R[g],i+20)
        o=cv2.resize(np.dstack([np.clip(im,0,255)*al[...,None],al*255]),(230,230),interpolation=cv2.INTER_AREA).astype(np.float32);a=o[...,3:]/255;o=np.dstack([o[...,:3]/np.maximum(a,1e-3),o[...,3]]);tiles.append(np.clip(o,0,255).astype(np.uint8));cv2.imwrite(f'{out}/{NAME[g]}.webp',tiles[-1],[cv2.IMWRITE_WEBP_QUALITY,84])
    im,al=stone('band',99);o=cv2.resize(np.dstack([np.clip(im,0,255)*al[...,None],al*255]).astype(np.float32),(230,230),interpolation=cv2.INTER_AREA);a=o[...,3:]/255;o=np.clip(np.dstack([o[...,:3]/np.maximum(a,1e-3),o[...,3]]),0,255).astype(np.uint8);cv2.imwrite(f'{out}/back.webp',o,[cv2.IMWRITE_WEBP_QUALITY,84]);tiles.append(o)
    c=np.full((3*235,9*235,3),(160,200,222),np.float32)
    for i,o in enumerate(tiles):
        y,x=divmod(i,9);a=o[...,3:]/255.;r=c[y*235:y*235+230,x*235:x*235+230];r[:]=r*(1-a)+o[...,:3]*a
    cv2.imwrite('/tmp/tiles.png',c)
