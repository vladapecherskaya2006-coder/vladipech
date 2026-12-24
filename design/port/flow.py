import asyncio,sys
sys.path.insert(0,'/home/claude/port')
from playwright.async_api import async_playwright
from PIL import Image
import shot
async def main(lang='ru',w=390,h=844,tag='f'):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        ctx=await b.new_context(viewport={'width':w,'height':h},service_workers='block');await ctx.add_init_script(f"localStorage.getItem('koi:lang')||localStorage.setItem('koi:lang','\"{lang}\"')")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]));mails=[]
        async def r(rt):
            mails.append(rt.request.post_data_json);await rt.fulfill(status=200,body='OK')
        await pg.route('**/api.emailjs.com/**',r)
        S=[]
        async def sh(n):
            await pg.screenshot(path=f'/tmp/_{tag}{n}.png');S.append(f'/tmp/_{tag}{n}.png')
        await pg.goto('http://localhost:8766/index.html?nosplash');await pg.wait_for_timeout(2500);await sh('mail')
        await pg.fill('#rMail','vlada@mail.com');await pg.click('#rSend');await pg.wait_for_timeout(1200);await sh('code')
        code=mails[0]['template_params']['subject'][:6] if lang!='x' else '';import re;html=mails[0]['template_params']['html'];open('/tmp/mail_code.html','w').write(html);code=re.search(r'\?code=(\d{6})',html).group(1);print('code',code,mails[0]['template_params']['subject'])
        # open the letter link in a fresh page of the same browser
        pg2=await ctx.new_page();await pg2.route('**/api.emailjs.com/**',r);await pg2.goto(f'http://localhost:8766/index.html?nosplash&code={code}');await pg2.wait_for_timeout(3500);print('link -> about',await pg2.evaluate("!!document.querySelector('#rFirst')"),pg2.url);await pg2.close()
        await pg.fill('#rCode','000000');await pg.wait_for_timeout(600);print('wrong:',await pg.inner_text('#rErr'))
        await pg.fill('#rCode',code);await pg.wait_for_timeout(1500);await sh('about')
        await pg.fill('#rFirst','Влада');await pg.click('#rDate');await pg.keyboard.type('13031995',delay=30);await pg.click('#rTime');await pg.keyboard.type('1310',delay=30)
        await pg.fill('#rCity','Киев' if lang=='ru' else 'Kyiv');await pg.wait_for_timeout(1800);await sh('about2');await pg.click('#rSug div');await pg.wait_for_timeout(300)
        await pg.evaluate("document.querySelector('#reg').scrollTop=9999");await pg.wait_for_timeout(300);await sh('about3')
        await pg.click('#reg button[type=submit]');print('no consent:',await pg.inner_text('#rErr'));await pg.check('#rOk');await pg.click('#reg button[type=submit]');await pg.wait_for_timeout(1500);await sh('wel')
        await pg.evaluate("document.querySelector('#reg').scrollTop=9999");await pg.wait_for_timeout(300);await sh('wel2')
        if len(mails)>1: open('/tmp/mail_wel.html','w').write(mails[-1]['template_params']['html'])
        await pg.click('#rAcc');await pg.wait_for_timeout(900);await sh('acc');await pg.click('[data-edit]');await pg.wait_for_timeout(500);await sh('edit')
        print('user',await pg.evaluate("localStorage.getItem('koi:user')"))
        W=Image.new('RGB',((w+10)*len(S),h),'#888')
        for i,f in enumerate(S):W.paste(Image.open(f).convert('RGB'),(i*(w+10),0))
        n=len(S)//2+1
        W.crop((0,0,(w+10)*n,h)).save(f'/tmp/{tag}1.png');W.crop(((w+10)*n,0,W.width,h)).save(f'/tmp/{tag}2.png')
        # logout, login again
        await pg.evaluate("__koi.go('profile')");await pg.wait_for_timeout(500);await pg.click('[data-out]');await pg.wait_for_timeout(800);await pg.fill('#rMail','vlada@mail.com');await pg.click('#rSend');await pg.wait_for_timeout(900)
        code=re.search(r'\?code=(\d{6})',mails[-1]['template_params']['html']).group(1);await pg.fill('#rCode',code);await pg.wait_for_timeout(1500);print('login again, reg hidden',await pg.evaluate("document.querySelector('#reg').hidden"),await pg.evaluate("JSON.parse(localStorage.getItem('koi:user')).first"))
        # letters
        for n in ['code','wel']:
            q=await ctx.new_page();await q.set_viewport_size({'width':390,'height':800});h2=open(f'/tmp/mail_{n}.html').read().replace('https://vladapecherskaya2006-coder.github.io/vladipech/oracle/img','http://localhost:8766/img');await q.set_content(h2);await q.wait_for_timeout(600);await q.screenshot(path=f'/tmp/mail_{n}.png',full_page=True);await q.close()
        print('errs',errs);await b.close()
asyncio.run(main(*(sys.argv[1:2] or ['ru'])))
