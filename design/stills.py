import asyncio,json,os
from playwright.async_api import async_playwright
U={f.rsplit('.',1)[0]:f'http://localhost:8767/{f}' for f in os.listdir('serve') if f.endswith(('.webp','.jpg'))}
JS=open('koi.src.js').read().replace('/*URL*/{}',json.dumps(U));ids=[3,4,5,7,10,12]
H='<body style="margin:0"><div id=r style="width:2400px">'+''.join(f'<div style="float:left"><canvas id=c{k} data-fx=stamp data-i={k} style="display:block;width:480px;height:600px"></canvas></div>' for k in ids)+'<div style="float:left"><canvas id=c22 data-fx=natal style="display:block;width:780px;height:420px"></canvas></div></div>'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=await b.new_page(viewport={'width':2400,'height':1100},reduced_motion='reduce')
        await pg.set_content(H);await pg.add_script_tag(content=JS);await pg.evaluate("window.fx=KoiFX.mount(document.getElementById('r'))");await pg.wait_for_timeout(2500);await pg.evaluate("for(let i=0;i<40;i++)fx.tick(.05)")
        for k in ids+[22]:await pg.locator(f'#c{k}').screenshot(path='serve/b02.jpg' if k==22 else 'serve/b02.jpg' if k==22 else 'serve/b02.jpg' if k==22 else f'serve/s{k:02d}.jpg',type='jpeg',quality=88)
        await b.close()
asyncio.run(main())
