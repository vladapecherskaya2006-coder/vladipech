# sprite sheets of the living koi and the crane, straight from the app engine
import asyncio,base64
from playwright.async_api import async_playwright
src=open('/home/claude/vladipech/oracle/js/koifx.js').read().replace("window.KoiFX = {","window.__k={koi,crane,pic,ok}; window.KoiFX = {")
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=await b.new_page()
        await pg.goto('http://localhost:8766/legal/legal.css');await pg.evaluate("document.head.innerHTML='<base href=\"http://localhost:8766/\">'")
        await pg.add_script_tag(content=src)
        for n in ['kohaku','sanke','ogon','beni','shiro','plat']:
            await pg.evaluate(f"__k.pic('{n}_b')")
        await pg.wait_for_timeout(1500)
        for n in ['kohaku','sanke','ogon','beni','shiro','plat']:
            u=await pg.evaluate("""(n)=>{const K=24,L=300,w=400,h=170,c=document.createElement('canvas');c.width=w*6;c.height=h*4;const x=c.getContext('2d');for(let i=0;i<K;i++){x.save();x.beginPath();x.rect(i%6*w,(i/6|0)*h,w,h);x.clip();__k.koi(x,n,L,i%6*w+360,(i/6|0)*h+h/2,0,i/K*Math.PI*4,0,0,.1);x.restore()}return c.toDataURL('image/png')}""",n)
            open(f'koi_{n}.png','wb').write(base64.b64decode(u.split(',')[1]))
        u=await pg.evaluate("""()=>{const K=24,w=160,c=document.createElement('canvas');c.width=w*K;c.height=w;const x=c.getContext('2d');for(let i=0;i<K;i++)__k.crane(x,i*w+80,90,1.9,i/K*Math.PI*2,'#1f1613');return c.toDataURL('image/png')}""")
        open('crane.png','wb').write(base64.b64decode(u.split(',')[1]));await b.close()
asyncio.run(main())
