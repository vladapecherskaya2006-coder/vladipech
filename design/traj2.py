import asyncio,json,re,sys,math
src=open('exp3.py').read().split('async def main')[0].replace('sys.argv','[]');exec(src.replace('import json','import sys,json',1))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for n in ['Home','Desktop','Natal']:
            k=n+'.dc.html';v=B[k];pg=await b.new_page(viewport={'width':v['w'],'height':v['h']},reduced_motion='reduce');h=open('cv/project/'+k).read();h=re.sub(r'<script src[^>]*></script>','',h).replace('<helmet>','').replace('</helmet>','')
            for u,f in M.items():h=h.replace(u,'http://localhost:8767/'+f)
            await pg.goto('http://localhost:8767/');await pg.set_content(h);await pg.evaluate(open('koi.js').read());r=await pg.evaluate('''()=>{const c=document.querySelector('x-dc>div:last-of-type')||document.querySelector('[data-perch]').closest('x-dc>div');const fx=KoiFX.mount(document.querySelector('x-dc')),P=fx.items.find(i=>i.cv.dataset.fx==='pond').fx;const st=P.fish.map(f=>({k:f.k,L:f.L,rot:0,mx:0,loops:0,win:[],dry:0,vis:0,mv:1e9,j:0,pw:0}));const N=24*150;for(let i=0;i<N;i++){P.step(1/24);P.fish.forEach((f,j)=>{const s=st[j],h=f.p[0];s.mx=Math.max(s.mx,Math.abs(f.w)/Math.max(f.s,1)*f.L);s.mv=Math.min(s.mv,f.s);s.j=Math.max(s.j,Math.abs(f.w-s.pw)*24);s.pw=f.w;s.win.push(f.w/24);s.rot+=f.w/24;if(s.win.length>24*14)s.rot-=s.win.shift();if(Math.abs(s.rot)>6.2){s.loops++;s.rot=0;s.win=[]}const m=f.p[10];if(P.dry.some(r=>m[0]>r[0]&&m[0]<r[2]&&m[1]>r[1]&&m[1]<r[3]))s.dry+=f.dive<.6?1:0;if(m[0]>0&&m[0]<innerWidth&&!P.card.some(r=>m[0]>r[0]&&m[0]<r[2]&&m[1]>r[1]&&m[1]<r[3]))s.vis++})}return st.map(s=>[s.k,s.L,'R/L '+(1/s.mx).toFixed(2),'loops',s.loops,'text%',(s.dry/N*100).toFixed(1),'vis%',Math.round(s.vis/N*100),'vmin',s.mv.toFixed(0)].join(' '))}''');print(n);print('\n'.join(r));await pg.close()
        await b.close()
asyncio.run(main())
