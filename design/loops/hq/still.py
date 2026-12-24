import sys,time
from core import *
import scenes,scenes2,scenes3
MK={**scenes.MK,**scenes2.MK,**scenes3.MK};o=[];ts=[float(x) for x in (sys.argv[2] if len(sys.argv)>2 else '3,7.5').split(',')]
for n in sys.argv[1].split(','):
    f=MK[n]();t0=time.time();q=[f(t) for t in ts];print(n,round((time.time()-t0)/len(ts),2),'s/frame',q[0].shape);o+=q
cv2.imwrite('st_full.png',o[0]);cv2.imwrite('st.jpg',np.hstack([cv2.resize(x,(400,867),interpolation=cv2.INTER_AREA) for x in o]))
