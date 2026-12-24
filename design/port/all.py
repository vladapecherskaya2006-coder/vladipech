import asyncio,sys,json
sys.path.insert(0,'/home/claude/port')
from playwright.async_api import async_playwright
import shot
V=['home','chat','chinese','natal','matrix','tarot','runes','oracle','dreams','ts','med','aff','witch','minerals','profile','settings']
JS="""()=>{const v=document.querySelector('.view.on'),o=[];const W=innerWidth;for(const e of [...v.querySelectorAll('*'),...document.querySelectorAll('nav.tabs button.on *,header.top *')]){if(e.closest('svg')&&e.tagName!=='svg')continue;const r=e.getBoundingClientRect();if(!r.width||e.closest('.chips.topics,.mcats,.backpick,.fan'))continue;if(r.right>W+1||r.left<-1)o.push('OUT '+e.tagName+'.'+e.className+' '+(e.textContent||'').slice(0,30));if(e.children.length===0&&e.textContent.trim()&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&e.clientWidth)o.push('CUT '+e.tagName+'.'+e.className+' '+e.textContent.slice(0,40))}
 // small stamps: text inside card
 for(const b of v.querySelectorAll('.stamp')){const R=b.getBoundingClientRect();for(const c of b.children){const r=c.getBoundingClientRect();if(r.width>R.width-6)o.push('WIDE '+b.textContent)}}
 return [...new Set(o)].slice(0,6)}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for l in ['ru','uk','de','en','es','it']:
            for w,h in [(360,740),(1440,900)]:
                ctx=await b.new_context(viewport={'width':w,'height':h},service_workers='block');await ctx.add_init_script(f"localStorage.setItem('koi:user',{shot.U!r});localStorage.setItem('koi:birth',{shot.B!r});localStorage.setItem('koi:lang','\"{l}\"')")
                pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:160]))
                await pg.goto('http://localhost:8766/index.html?nosplash');await pg.wait_for_timeout(1500)
                for v in V:
                    await pg.evaluate(f"__koi.go('{v}')");await pg.wait_for_timeout(260);r=await pg.evaluate(JS)
                    if r:print(l,w,v,r)
                if errs:print('ERR',l,w,errs[:3])
                await ctx.close()
        await b.close()
asyncio.run(main())
