import asyncio,re,sys
from playwright.async_api import async_playwright
import sys;sys.path.insert(0,'/home/claude/port');from shot import U,B
EN=re.compile(r"\b(the|your|you|and|with|of|is|are|this|for|from|what|when|not|in the|to the|read|open|day|today|year|card|house|here|my|how|free|save|loading)\b",re.I)
CY=re.compile(r'[а-яА-ЯёіїєґЁІЇЄҐ]{3,}')
VIEWS=['home','chat','chinese','natal','matrix','tarot','runes','oracle','dreams','ts','med','aff','witch','minerals','profile','y2027']
async def run(l):
    CY=re.compile({'uk':r'[а-яіїєґ]*[ыэъёЫЭЪЁ][а-яіїєґ]*','ru':r'[а-яё]*[іїєґІЇЄҐ][а-яё]*'}.get(l,r'[а-яА-ЯёіїєґЁІЇЄҐ]{3,}'))
    EN=globals()['EN'] if l!='de' else re.compile(r"\b(the|your|you|and|with|of|is|are|this|for|from|what|when|in the|read|open|day|today|year|card|house|here|my|how|free|save|loading)\b",re.I)
    if l=='en': EN=re.compile(r'\b(der|die|das|und|nicht|dein|deine|para|que|della)\b')
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':390,'height':844},service_workers='block')
        await ctx.add_init_script(f"localStorage.setItem('koi:user',{U!r});localStorage.setItem('koi:birth',{B!r});localStorage.setItem('koi:lang','\"{l}\"');")
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8766/index.html?nosplash'); await pg.wait_for_timeout(2500)
        seen=set()
        async def scan(tag):
            r=await pg.evaluate("""()=>{const o=[],f=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,p=n.parentElement;if(!p||['SCRIPT','STYLE','OPTION'].includes(p.tagName))continue;const v=p.closest('.view');if(v&&!v.classList.contains('on'))continue;const t=n.textContent.trim();if(t)o.push(t)}
             document.querySelectorAll('.view.on input,.view.on textarea,.view.on [aria-label]').forEach(e=>{if(e.placeholder)o.push(e.placeholder)});
             const M=document.documentElement.clientWidth;const v=document.querySelector('.view.on');if(v)v.querySelectorAll('button,h1,h2,h3,h5,b,p').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>M+3&&!e.closest('.chips,.seg,[style*=scroll]'))f.push(e.className+':'+e.textContent.slice(0,40))});
             return [o,f.slice(0,4),(v||document.body).innerText.length]}""")
            for t in r[0]:
                if (EN.search(t) or CY.search(t) or 'undefined' in t or re.search(r'\{\w+\}',t)) and t not in seen:
                    if l=='it' and not CY.search(t) and set(x.lower() for x in re.findall(EN,t))<={'of','is'} : pass
                    seen.add(t); print(' ',l,tag,'>>',t[:150])
            if r[1]: print('  OVER',l,tag,r[1])
            return r[2]
        out=[]
        for v in VIEWS:
            try:
                await pg.evaluate(f"window.__koi.go('{v}')"); await pg.wait_for_timeout(700)
                await pg.evaluate("document.querySelectorAll('.view.on details').forEach(d=>d.open=true)")
                n=await scan(v)
                # click primary buttons & a few cards
                for i in range(6):
                    ok=await pg.evaluate("""i=>{const bs=[...document.querySelectorAll('.view.on .btn:not(a),.view.on .seg button,.view.on .chips button,.view.on .medi,.view.on .lcard')].filter(b=>b.offsetParent&&!b.dataset.zz);const b=bs[0];if(!b)return 0;b.dataset.zz=1;b.click();return 1}""",i)
                    if not ok: break
                    await pg.wait_for_timeout(350); await pg.evaluate("document.querySelectorAll('.view.on details').forEach(d=>d.open=true)"); await scan(v+'#%d'%i)
                out.append(f'{v}:{n}')
            except Exception as e: print('EXC',v,str(e)[:150])
        print(l,out); print(l,'errors',errs); await b.close()
for l in sys.argv[1:] or ['es','it']: asyncio.run(run(l))
