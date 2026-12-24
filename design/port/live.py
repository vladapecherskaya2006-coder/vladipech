import asyncio,sys,json
from playwright.async_api import async_playwright
from PIL import Image
U=json.dumps({"name":"Влада","first":"Влада","last":"","email":"vlada@mail.com","verified":True,"birthDate":"1995-03-13","birthTime":"13:10","lang":"ru"})
B=json.dumps({"date":"1995-03-13","time":"13:10","place":{"name":"Киев, UA","lat":50.45,"lon":30.52,"tz":"Europe/Kiev"}})
async def main(views,lang='ru',w=390,h=844,full=True,tag='m'):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        ctx=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1)
        await ctx.add_init_script(f"localStorage.setItem('koi:user',{U!r});localStorage.setItem('koi:birth',{B!r});localStorage.setItem('koi:lang','\"{lang}\"')")
        pg=await ctx.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append('ERR '+str(e)[:200]));pg.on('console',lambda m:errs.append(m.type+' '+m.text[:160]) if m.type=='error' else None);pg.on('requestfailed',lambda r:errs.append('REQ '+r.url[-60:]));pg.on('response',lambda r:errs.append(str(r.status)+' '+r.url[-70:]) if r.status>=400 else None)
        await pg.goto('https://vladapecherskaya2006-coder.github.io/vladipech/oracle/index.html?nosplash');await pg.wait_for_timeout(2500)
        for v in views:
            await pg.evaluate(f"__koi.go('{v}')");await pg.wait_for_timeout(1500)
            sh=await pg.evaluate("document.querySelector('#main').scrollHeight")
            print(v,sh,await pg.evaluate("[...document.querySelectorAll('.view.on *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+2&&!e.closest('.chips,.seg,svg')}).slice(0,3).map(e=>e.tagName+'.'+e.className)"))
            if full:
                ims=[];y=0
                while y<sh and len(ims)<(full if full>1 else 4):
                    await pg.evaluate(f"document.querySelector('#main').scrollTop={y}");await pg.wait_for_timeout(350)
                    f=f'/tmp/_{tag}{len(ims)}.png';await pg.screenshot(path=f);ims.append(Image.open(f).convert('RGB'));y+=h-170
                c=Image.new('RGB',((w+10)*len(ims),h),'#888')
                for k,i in enumerate(ims):c.paste(i,(k*(w+10),0))
                c.save(f'/tmp/k_{tag}_{v}.png')
            else: await pg.screenshot(path=f'/tmp/k_{tag}_{v}.png')
        print('errors',errs[:12]);await b.close()
if __name__=='__main__':
    a=sys.argv;asyncio.run(main(a[1].split(','),a[2] if len(a)>2 else 'ru',int(a[3]) if len(a)>3 else 390,int(a[4]) if len(a)>4 else 844,int(a[5]) if len(a)>5 else 1,a[6] if len(a)>6 else 'm'))
