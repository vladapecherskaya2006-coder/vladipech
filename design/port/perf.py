import asyncio,sys
sys.path.insert(0,'/home/claude/port')
from playwright.async_api import async_playwright
import shot
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h in[(390,844),(1440,900)]:
          for rm in ['no-preference','reduce']:
            ctx=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if w<500 else 1,service_workers='block',reduced_motion=rm);await ctx.add_init_script(f"localStorage.setItem('koi:user',{shot.U!r});localStorage.setItem('koi:birth',{shot.B!r});localStorage.setItem('koi:lang','\"ru\"')")
            pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]));await pg.goto('http://localhost:8766/index.html?nosplash');await pg.wait_for_timeout(3000)
            for v,sc in [('home',0),('home',900),('natal',0),('aff',0),('med',0)]:
                await pg.evaluate(f"__koi.go('{v}');document.querySelector('#main').scrollTop={sc}");await pg.wait_for_timeout(2500)
                r=await pg.evaluate("""()=>{const t=performance.now();for(let i=0;i<20;i++)KoiFX.tick(1/60);const ms=(performance.now()-t)/20;
                 let loops=0,stop=0,n=0,minr=9;const F=KoiFX.fish,acc=F.map(()=>0),pa=F.map(f=>f.a);for(let i=0;i<2400;i++){KoiFX.tick(1/24);F.forEach((f,k)=>{acc[k]=acc[k]*.997+(f.a-pa[k]);pa[k]=f.a;if(Math.abs(acc[k])>6.0){loops++;acc[k]=0}n++;if(f.s<5)stop++;if(Math.abs(f.w)>.05)minr=Math.min(minr,f.s/Math.abs(f.w)/f.L)})}
                 return {ms:+ms.toFixed(1),loops,stopPct:+(stop/n*100).toFixed(2),minR:+minr.toFixed(2),items:KoiFX.items.length}}""") if rm=='no-preference' else await pg.evaluate("({items:KoiFX.items.length})")
                print(w,rm,v,sc,r)
            await pg.evaluate("__koi.go('home')");await pg.wait_for_timeout(600);await pg.screenshot(path=f'/tmp/rm_{w}_{rm}.png');print(errs);await ctx.close()
        await b.close()
asyncio.run(main())
