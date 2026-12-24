import cv2,os,glob,subprocess
o='/home/claude/vladipech/oracle/img/m/';c='/home/claude/artc/img/m/'
Y={'sleep':(110,240),'anxiety':(110,240),'abundance':(230,300),'love':(330,430),'energy':(170,250),'relax':(330,400),'roots':(110,330),'mantra':(110,230),'gratitude':(330,330),'emotions':(230,330),'sound':(300,330),'inner':(300,400),'decision':(330,330),'women':(110,560),'falls':(150,190),'tea':(300,360)}
for n in Y:
    if n=='falls':subprocess.run(['ffmpeg','-y','-v','error','-ss','4.4','-i','out/falls.mp4','-frames:v','1','out/falls.png'])
    im=cv2.imread(f'out/{n}.png');assert im.shape[1]==1080
    cv2.imwrite(o+n+'.jpg',im,[cv2.IMWRITE_JPEG_QUALITY,78,cv2.IMWRITE_JPEG_PROGRESSIVE,1]);ys,yw=[int(v*1.5) for v in Y[n]];h=int(1080*106/84);ys=max(0,ys-135)
    cv2.imwrite(o+n+'_s.jpg',cv2.resize(im[ys:ys+h],(336,424),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,80]);h=int(1080*42/78);cv2.imwrite(o+n+'_w.jpg',cv2.resize(im[yw:yw+h],(900,int(900*42/78)),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,80]);os.system(f'cp fin/{n}.mp4 {o}{n}.mp4')
print(sum(os.path.getsize(f) for f in glob.glob(o+'*.mp4'))/1e6,sum(os.path.getsize(f) for f in glob.glob(o+'*.jpg'))/1e6)
