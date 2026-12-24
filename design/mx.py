import asyncio
from playwright.async_api import async_playwright
Q={'ru':['хочу умереть','Я боюсь, что потеряла ребёнка','Мама умерла','Мне снилось, что я умерла','Мне снилось, что мама умерла','Как дела?','Привет'],'de':['Der Akku ist gestorben','Meine Oma ist gestorben','Wie geht es dir?'],'en':['my dream died','My dad died yesterday','How are you?'],'es':['Mi abuela murió'],'it':['È morto mio nonno']}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for l,qs in Q.items():
            pg=await b.new_page();await pg.goto('http://localhost:8766/');await pg.evaluate(f"localStorage.setItem('koi:lang',JSON.stringify('{l}'))");await pg.reload();await pg.wait_for_timeout(1500)
            for q in qs:print(f'[{l}] Q:',q,'\n  A:',(await pg.evaluate("q=>{KoiExtTest.setTopic('general');return KoiExtTest.offlineReply(q)}",q)).replace('\n',' / ')[:110])
            await pg.close()
        await b.close()
asyncio.run(main())
