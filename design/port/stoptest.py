import asyncio
from playwright.async_api import async_playwright
import sys;sys.path.insert(0,"/home/claude/port");from shot import U,B
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,service_workers='block')
        await ctx.add_init_script(f"localStorage.setItem('koi:user',{U!r});localStorage.setItem('koi:birth',{B!r});localStorage.setItem('koi:lang','\"ru\"');")
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8766/index.html?nosplash'); await pg.wait_for_timeout(2000)
        print('hidden at start', await pg.evaluate("document.querySelector('.xstop').hidden"))
        await pg.evaluate("window.__koi.go('med')"); await pg.wait_for_timeout(800)
        await pg.click('[data-mid]'); await pg.wait_for_timeout(500); await pg.click('#mpPlay'); await pg.wait_for_timeout(1500)
        await pg.evaluate("window.__koi.go('aff')"); await pg.wait_for_timeout(1200)
        print('visible while playing', not await pg.evaluate("document.querySelector('.xstop').hidden"), 'playing', await pg.evaluate("KoiStop.playing()"))
        await pg.screenshot(path='/tmp/stop1.png')
        await pg.click('.xstop'); await pg.wait_for_timeout(800)
        print('after click playing', await pg.evaluate("KoiStop.playing()"), 'hidden', await pg.evaluate("document.querySelector('.xstop').hidden"))
        # pond soundscape
        await pg.evaluate("KoiSound.play('rain',0.5)"); await pg.wait_for_timeout(800)
        print('soundscape visible', not await pg.evaluate("document.querySelector('.xstop').hidden"))
        await pg.click('.xstop'); await pg.wait_for_timeout(1200)
        print('soundscape stopped', await pg.evaluate("KoiSound.playing"))
        print('errs',errs); await b.close()
asyncio.run(main())
