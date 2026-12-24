import cv2,numpy as np
def sv(n,im,w,q=88):
    h=round(im.shape[0]*w/im.shape[1]);a=im[...,3:].astype(np.float32)/255;p=cv2.resize(im[...,:3]*a,(w,h),interpolation=cv2.INTER_AREA);A=cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)[...,None]
    cv2.imwrite(f'serve/{n}.webp',np.clip(np.dstack([p/np.maximum(A,1e-3),A*255]),0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q]);print(n,w,h)
def warm(im,s=.82,g=(.88,.97,1.04)):
    o=im.astype(np.float32);l=o[...,:3].mean(2,keepdims=True);o[...,:3]=np.clip((l+(o[...,:3]-l)*s)*np.array(g),0,255);return o.astype(np.uint8)
r=lambda f:cv2.imread(f'shop/{f}.png',-1)
sv('book',warm(r('notebook'),.8,(.62,.86,.9)),420);sv('buddha',r('buddha'),720)
for i in(1,2,3):sv(f'ocard{i}',warm(r(f'card{i}')),300)
c=r('coinraw');h,w=c.shape[:2];Y,X=np.mgrid[:h,:w]
# монета: круг по контуру и ромб внутри, шнур закрываем повтором монеты
S=w/350;R=np.hypot(X-175*S,Y-172*S);m=np.clip((163*S-R)+.5,0,1)
d=np.clip((np.abs(X-172*S)*1.0+np.abs(Y-180*S)*.82)-55*S+.5,0,1)
im=c.astype(np.float32);rot=cv2.warpAffine(im,cv2.getRotationMatrix2D((175*S,172*S),62,1),(w,h))
red=np.clip(((im[...,2]-im[...,1])-42)/14,0,1);red=cv2.GaussianBlur(cv2.dilate(red.astype(np.float32),np.ones((9,9))),(0,0),4);red*=(R>56*S);im=im*(1-red[...,None])+rot*red[...,None]
sv('coin',np.dstack([np.clip(im,0,255),m*d*255]).astype(np.uint8),256)
D=r('domeraw') if r('domeraw').shape[2]==4 else np.dstack([r('domeraw'),np.full(r('domeraw').shape[:2],255,np.uint8)])
h,w=D.shape[:2];print('dome',w,h);k=np.zeros((h,w),np.uint8)
cv2.ellipse(k,(int(.483*w),int(.104*h)),(int(.108*w),int(.064*h)),0,0,360,255,-1);cv2.rectangle(k,(int(.065*w),int(.36*h)),(int(.905*w),int(.86*h)),255,-1);cv2.ellipse(k,(int(.485*w),int(.37*h)),(int(.42*w),int(.235*h)),0,180,360,255,-1);cv2.rectangle(k,(int(.065*w),int(.835*h)),(int(.9*w),int(.9*h)),255,-1);cv2.ellipse(k,(int(.4825*w),int(.9*h)),(int(.418*w),int(.03*h)),0,0,180,255,-1)
D[...,3]=cv2.GaussianBlur(k,(0,0),7);sv('dome',D,420)
