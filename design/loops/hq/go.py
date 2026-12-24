import sys,time
from core import *
import scenes,scenes2,scenes3
MK={**scenes.MK,**scenes2.MK,**scenes3.MK}
for n in sys.argv[1].split(','):
    t=time.time();f=MK[n]();render(n,f);cv2.imwrite(f'out/{n}.png',f(3.0));print(n,round(time.time()-t),round(os.path.getsize(f'out/{n}.mp4')/1e6,2),flush=True)
print('done',flush=True)
