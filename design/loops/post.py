import cv2,os,glob,subprocess
o='/home/claude/vladipech/oracle/img/m/';os.makedirs(o,exist_ok=True)
Y={'sleep':(110,240),'anxiety':(110,240),'abundance':(230,300),'love':(330,430),'energy':(170,250),'relax':(220,330),'roots':(110,330),'mantra':(110,230),'gratitude':(330,330),'emotions':(130,240),'sound':(300,330),'inner':(300,400),'decision':(330,330),'women':(110,560),'falls':(180,560),'tea':(300,360)}
for f in glob.glob('out/*.png'):
    n=os.path.basename(f)[:-4];
    if not os.path.exists(f'out/{n}.mp4'):continue
    im=cv2.imread(f);cv2.imwrite(o+n+'.jpg',im,[cv2.IMWRITE_JPEG_QUALITY,80,cv2.IMWRITE_JPEG_PROGRESSIVE,1])
    ys,yw=Y[n];h=int(720*106/84);ys=max(0,ys-90);cv2.imwrite(o+n+'_s.jpg',cv2.resize(im[ys:ys+h],(252,318),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,80])
    h=int(720*42/78);cv2.imwrite(o+n+'_w.jpg',im[yw:yw+h] if h<=im.shape[0] else im,[cv2.IMWRITE_JPEG_QUALITY,82]);os.system(f'cp fin/{n}.mp4 {o}{n}.mp4')
