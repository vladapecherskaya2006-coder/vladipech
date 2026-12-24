import cv2,numpy as np
B={}
for k in 'kohaku sanke ogon beni shiro plat'.split():
    im=cv2.imread(f'serve/{k}.webp',-1).astype(np.float32);h,w=im.shape[:2];im=cv2.resize(im,(790,round(h*790/w)));h=im.shape[0];a=im[...,3]
    top=np.full(790,np.nan);bot=top.copy()
    for x in range(790):
        ys=np.where(a[:,x]>128)[0]
        if len(ys):top[x]=ys[0];bot[x]=ys[-1]
    x0,x1=(160 if k!='sanke' else 150),275;xs=np.arange(790.)
    # гладкий контур тела без плавников
    def cont(v):
        keep=np.isfinite(v)&((xs<x0)|(xs>x1))&(xs<628);p=np.polyfit(xs[keep]/790,v[keep],9);f=np.polyval(p,xs/790);b=v.copy();m=(xs>=x0-14)&(xs<=x1+14);g=np.interp(xs,[x0-14,x0,x1,x1+14],[0,1,1,0])
        b=np.where(m,np.nan_to_num(v)*(1-g)+f*g,v);return b
    T,Bt=cont(top),cont(bot);cy=np.nanmean((T+Bt)[100:600])/2
    m=np.zeros_like(a);Y=np.arange(h)[:,None]
    for x in range(790):
        if np.isfinite(T[x]):m[:,x]=np.clip(Y[:,0]-T[x]+.5,0,1)*np.clip(Bt[x]-Y[:,0]+.5,0,1)
    m*=np.clip((660-xs)/40,0,1)[None]   # хвост рисуем живым
    mid=(T+Bt)/2
    body=im.copy();body[...,3]=a*m
    # выравниваем ось тела по центру, высота 200
    out=np.zeros((300,790,4),np.float32);mx=np.tile(xs.astype(np.float32),(200,1));c=np.interp(xs,xs[np.isfinite(mid)],mid[np.isfinite(mid)]);c=cv2.GaussianBlur(c[None].astype(np.float32),(0,0),18)[0]
    my=(np.arange(200)[:,None]-100+c[None]).astype(np.float32);pm=body.copy();pm[...,:3]*=pm[...,3:]/255;r=cv2.remap(pm,mx,my,cv2.INTER_LINEAR);al=np.maximum(r[...,3:],1);r[...,:3]=np.where(r[...,3:]>2,r[...,:3]/al*255,0);out[:200]=r
    # плавник: верхний, отдельно
    fin=im.copy();fin[...,3]=a*np.clip(1-m+0,0,1);yb=int(np.nanmax(T[x0:x1]));f=fin[:yb+8,x0-2:x1+4];ys,xx=np.where(f[...,3]>40);f=f[ys.min():ys.max()+1,xx.min():xx.max()+1];print(k,f.shape,cy)
    fh=96;fw=round(f.shape[1]*96/f.shape[0]);out[202:298,2:2+fw]=cv2.resize(f,(fw,96));B[k]=fw
    cv2.imwrite(f'serve/{k}_b.webp',np.clip(out,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90])
    if k=='kohaku':
        s=np.zeros((200,790,4),np.float32);s[...,:3]=(6,8,24);s[...,3]=cv2.GaussianBlur(out[:200,:,3],(0,0),7);cv2.imwrite('serve/kb_sh.webp',s.astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,70])
print(B)
