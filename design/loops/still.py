import sys,time
from core import *
import scenes,importlib
MK=dict(scenes.MK)
try:
    import scenes2;MK.update(scenes2.MK)
except ImportError:pass
o=[]
for n in sys.argv[1].split(','):
    f=MK[n]();t0=time.time();a=f(3.0);b=f(7.5);print(n,round((time.time()-t0)/2,2),'s/frame');o+=[a,b]
im=np.hstack([cv2.resize(x,(360,780),interpolation=cv2.INTER_AREA) for x in o]);cv2.imwrite('st.jpg',im)
