import re,os,glob
os.chdir('/home/claude/vladipech/oracle')
s=open('sw.js').read();i=s.index('const FILES = [');j=s.index('];',i)
h=open('index.html').read()
f=['./','index.html','manifest.webmanifest']+sorted(re.findall(r'href="(css/[\w.]+)"',h))+sorted(re.findall(r'src="(js/[\w.]+)"',h))+['fonts/'+x for x in sorted(os.listdir('fonts'))]+[ 'icons/'+x for x in sorted(os.listdir('icons')) if x!='og.jpg']+['img/'+x for x in sorted(os.listdir('img')) if os.path.isfile('img/'+x) and 'mail' not in x]+['img/d/'+x for x in sorted(os.listdir('img/d')) if x!='mail.jpg']+['img/r/'+x for x in sorted(os.listdir('img/r'))]+['img/m/'+x for x in sorted(os.listdir('img/m')) if x.endswith(('_s.jpg','_w.jpg')) ]+['legal/'+x for x in sorted(os.listdir('legal'))]
for x in f[1:]: assert os.path.exists(x),x
s=s[:i]+'const FILES = [\n'+',\n'.join("  '%s'"%x for x in f)+'\n'+s[j:]
s=s.replace("res.status === 200) {","res.status === 200 && !/[?&]code=/.test(req.url)) {") if '[?&]code=' not in s else s
open('sw.js','w').write(s);print(len(f),sum(os.path.getsize(x) for x in f[1:])//1024,'KB')
