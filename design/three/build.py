import base64,json,subprocess,re
b=lambda f:base64.b64encode(open(f'/home/claude/fig/serve/{f}','rb').read()).decode()
s=open('med.src.js').read().replace('__DATA__',json.dumps(dict(kohaku=b('kohaku_b.webp'),ogon=b('ogon_b.webp'),coin=b('coin.webp'))))
import cv2,numpy as np
a=cv2.imread('/home/claude/fig/serve/kohaku_b.webp',-1)[:200,:,3];o=[]
for i in range(41):
    x=min(659,int(i/40*659));c=a[:,max(0,x-2):x+3].max(1);ys=np.where(c>110)[0];o.append(round(float(ys[-1]-ys[0])/2/790,4) if len(ys) else .003)
o[0]=.012;s=s.replace('__HW__',json.dumps(o));open('med.gen.js','w').write(s)
print(subprocess.run(['npx','esbuild','med.gen.js','--bundle','--minify','--format=iife','--target=es2020','--outfile=../med3d.js'],capture_output=True,text=True).stderr)
