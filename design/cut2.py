import cv2,numpy as np
def rd(f):return cv2.imread(f+'.jpg')
def quad(im,box,k,mask):
    x0,y0,x1,y1=[int(v*k) for v in box];c=im[y0:y1,x0:x1];m=mask(c);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((25,25),np.uint8))
    cn,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);C=cv2.convexHull(max(cn,key=cv2.contourArea));
    e=.02
    for e in np.linspace(.01,.08,15):
        q=cv2.approxPolyDP(C,e*cv2.arcLength(C,True),True)
        if len(q)==4:break
    if len(q)!=4:q=cv2.boxPoints(cv2.minAreaRect(C))
    q=np.array(q,np.float32).reshape(4,2);s=q.sum(1);d=q[:,1]-q[:,0];return c,np.array([q[s.argmin()],q[d.argmin()],q[s.argmax()],q[d.argmax()]],np.float32)
def warp(c,q,w,h,ins=4):
    ctr=q.mean(0);q=q+(ctr-q)/np.linalg.norm(ctr-q,axis=1,keepdims=True)*ins*1.4
    return cv2.warpPerspective(c,cv2.getPerspectiveTransform(q.astype(np.float32),np.float32([[0,0],[w,0],[w,h],[0,h]])),(w,h),flags=cv2.INTER_AREA)
def rnd(im,r):
    h,w=im.shape[:2];s=4;a=np.zeros((h*s,w*s),np.uint8);R=r*s;cv2.rectangle(a,(R,0),(w*s-R,h*s),255,-1);cv2.rectangle(a,(0,R),(w*s,h*s-R),255,-1)
    for x in(R,w*s-R-1):
        for y in(R,h*s-R-1):cv2.circle(a,(x,y),R,255,-1)
    return np.dstack([im,cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)])
nb=rd('nb1');K=nb.shape[0]/380
c,q=quad(nb,(96,44,286,318),K,lambda c:(((c[...,2].astype(int)-c[...,1])>70)&(c[...,2]>120)).astype(np.uint8)*255);print('nb',q.tolist())
cv2.imwrite('notebook.png',rnd(warp(c,q,700,1090,6),10))
o=rd('or3');K=o.shape[0]/500
for n,b in(('card1',(126,226,217,326)),('card2',(214,222,299,324)),('card3',(292,218,386,322))):
    pap=np.median(o[int(340*K):int(360*K),int(180*K):int(300*K)].reshape(-1,3),0)
    c,q=quad(o,b,K,lambda c:((np.abs(c.astype(int)-pap).sum(2)>42)).astype(np.uint8)*255);print(n,q.tolist());cv2.imwrite(n+'.png',rnd(warp(c,q,420,520,5),20))
# coin
a=rd('arm2');K=a.shape[0]/500;cx,cy,r=int(249*K),int(281*K),int(63*K);c=a[cy-r-20:cy+r+20,cx-r-20:cx+r+20];cv2.imwrite('coinraw.png',c)
def grab(n,im,box,k,out,sure=None,it=8,W=1000):
    x0,y0,x1,y1=[int(v*k) for v in box];c=im[y0:y1,x0:x1];s=W/max(c.shape[:2]);d=cv2.resize(c,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);h,w=d.shape[:2]
    m=np.full((h,w),cv2.GC_PR_BGD,np.uint8);sure(m,w,h,d);b=np.zeros((1,65));f=np.zeros((1,65));cv2.grabCut(d,m,None,b,f,it,cv2.GC_INIT_WITH_MASK);al=((m==1)|(m==3)).astype(np.uint8)
    al=cv2.morphologyEx(al,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));nn,lab,st,_=cv2.connectedComponentsWithStats(al);al=(lab==1+st[1:,4].argmax()).astype(np.uint8);cn,_=cv2.findContours(al,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);z=np.zeros_like(al);cv2.drawContours(z,[max(cn,key=cv2.contourArea)],-1,255,-1)
    z=cv2.GaussianBlur(cv2.erode(z,np.ones((3,3),np.uint8)),(0,0),1.5);ys,xs=np.where(z>10);cv2.imwrite(out+'.png',np.dstack([d,z])[ys.min():ys.max()+1,xs.min():xs.max()+1])
def sb(m,w,h,d):
    r=d[...,2].astype(int);g=d[...,1].astype(int);red=(r-g>42);m[red]=cv2.GC_PR_FGD;m[:12]=m[-12:]=0;m[:,:12]=m[:,-12:]=0;m[(r-g>75)]=1
    cv2.ellipse(m,(int(w*.5),int(h*.79)),(int(w*.44),int(h*.10)),0,0,360,1,-1)
b2=rd('bud2');K=b2.shape[0]/380;grab('bud',b2,(52,84,328,280),K,'buddha',sb)
# dome: known silhouette
dm=rd('dome1');K=dm.shape[0]/380;x0,y0,x1,y1=[int(v*K) for v in(104,36,282,322)];c=dm[y0:y1,x0:x1];cv2.imwrite('domeraw.png',cv2.resize(c,None,fx=1000/c.shape[0],fy=1000/c.shape[0],interpolation=cv2.INTER_AREA))
