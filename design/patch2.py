import re
g=open('gen3.bak2.py').read()
def q(a,b,n=1):
    global g
    assert a in g,a[:90];g=g.replace(a,b) if n==0 else g.replace(a,b,n)
q("font-weight: 500\";CN=","font-weight: 600\";CN=")
q("family=Cormorant+Garamond:wght@400;500;600&","family=Cormorant+Garamond:wght@600&family=EB+Garamond:wght@400;500&")
q("""background: #5c1612; font-family: Jost, sans-serif; color: #2a1c17">""","""background: #5c1612; font-family: 'EB Garamond', serif; font-variant-numeric: lining-nums; color: #2a1c17">""")
# один шрифт для чтения: EB Garamond, крупнее, чем был гротеск; кнопки и вкладки остаются Jost
q("def page(name,title,w,h,body,fish=None,state='',vals=''):\n    import re\n","""def fonts(b):
    import re
    parts=re.split(r'(<nav .*?</nav>)',b,flags=re.S);o=[]
    def fix(m):
        s=m.group(1);z=re.search(r'font-size: ([\\d.]+)px',s)
        if not z or 'font-family' in s:return m.group(0)
        n=float(z.group(1))
        if n>22:return m.group(0)
        N=round(n*1.13*2)/2;s=s.replace(z.group(0),f'font-size: {N:g}px')
        l=re.search(r'line-height: ([\\d.]+)px',s)
        if l and float(l.group(1))<N*1.2:s=s.replace(l.group(0),f'line-height: {round(N*1.24)}px')
        return 'style="'+s+'"'
    def inp(m):
        s=m.group(0).replace('font-family: Jost, sans-serif',"font-family: 'EB Garamond', serif");return re.sub(r'font-size: ([\\d.]+)px',lambda z:f'font-size: {round(float(z.group(1))*1.12*2)/2:g}px',s)
    for p in parts:
        if p.startswith('<nav '):o.append(p.replace('<nav ','<nav ',1).replace('style="position: absolute;','style="font-family: Jost, sans-serif; position: absolute;',1));continue
        p=re.sub(r'<input [^>]*>',inp,p);o.append(re.sub(r'style="([^"]*)"',fix,p))
    return ''.join(o)
def page(name,title,w,h,body,fish=None,state='',vals=''):
    import re
    body=fonts(body)
""")
q('font-weight: 500; font-size: 16.5px; text-decoration: none; color: {"#8a251c" if alt else "#f3e4c4" if red else "#2a1c17"}">{t}</a>','font-family: Jost, sans-serif; font-weight: 500; font-size: 16.5px; text-decoration: none; color: {"#8a251c" if alt else "#f3e4c4" if red else "#2a1c17"}">{t}</a>')
q('background: #8e2a20; font-weight: 500; font-size: 16.5px; color: #f3e4c4; text-decoration: none">Слушать','background: #8e2a20; font-family: Jost, sans-serif; font-weight: 500; font-size: 16.5px; color: #f3e4c4; text-decoration: none">Слушать')
for a in("text-align: left; font-family: Jost, sans-serif;","font-family: Jost, sans-serif; text-align: left;","font-family: Jost, sans-serif; text-align: center; color: #2a1c17; cursor"):q(a,a.replace("Jost, sans-serif","\\'EB Garamond\\', serif" if "f'''" not in a else ""),0)
# профиль открывает аккаунт
q('<button aria-label="Профиль" style="width: 40px; height: 40px; padding: 0;','<a href="Account.dc.html" aria-label="Аккаунт" style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; box-sizing: border-box; text-decoration: none;');q('line-height: 20px; color: {c}">鲤</button>','line-height: 20px; color: {c}">鲤</a>')
# трансерфинг: на рисунке лодка, блокнот отдельно на бордовом
i=g.index("shopT=f'");j=g.index("\n",i)
g=g[:i]+'''shopT=f'<a href="{BOOK}" style="position: relative; display: block; width: 338px; height: 212px; margin: 12px -10px 0; overflow: hidden; background: #6b1b15; text-decoration: none; color: #f3e4c4"><img src="{U["book.webp"]}" alt="Красный блокнот с золотым лотосом" data-rot="-4" style="position: absolute; left: 24px; top: 21px; width: 109px; height: 170px; transform: rotate(-4deg)">{fx("book",0,0,158,212)}<span style="position: absolute; left: 162px; top: 24px; width: 164px; display: block"><span style="display: block; font-size: 14px; line-height: 19px; color: #ecc995">Из магазина Koi Oracle</span><span style="display: block; margin-top: 4px; {SER}; font-size: 25px; line-height: 27px">Дневник намерений</span><span style="display: block; margin-top: 6px; font-size: 14.5px; line-height: 20px; color: #ecd8b2">Запиши свой слайд от руки. 120 страниц, 17,90&nbsp;€</span><span style="display: block; margin-top: 8px; font-size: 15px; line-height: 21px; text-decoration: underline">Посмотреть</span></span></a>\''''+g[j:]
q("# DESKTOP\n",open('new2.py').read()+"# DESKTOP\n")
q("('Premium',1100,'16. Что бесплатно, что Premium')","('Premium',1100,'16. Что бесплатно, что Premium'),('Code',844,'17. Код из письма'),('Mail',878,'18. Письмо с кодом'),('Welcome',884,'19. Профиль готов'),('Account',1520,'20. Аккаунт'),('Fonts',1412,'21. Шрифт на всех языках')")
q("NEW2='hm.jpg","NEW2='s01.jpg g01.jpg s28.jpg hm.jpg")
q("sheet(148,850,'s28.jpg'","sheet(148,876,'s28.jpg'");q("side(1048)+nav('ts',390,1048,560)","side(1074)+nav('ts',390,1074)");q("page('Transurfing','Трансерфинг',390,1132","page('Transurfing','Трансерфинг',390,1158");q('(2820,390,1132,','(2820,390,1158,')
import re as _r
m=_r.search(r'<button style="display: block; width: 302px; height: 54px[^>]*>Продолжить</button>',g);g=g.replace(m.group(0),'<a href="Code.dc.html" style="display: flex; align-items: center; justify-content: center; width: 302px; height: 54px; margin: 12px 0 0; border-radius: 6px; background: #8e2a20; font-family: Jost, sans-serif; font-weight: 500; font-size: 17px; text-decoration: none; color: #f3e4c4">Продолжить</a>')
i=g.index("page('Onboarding'");j=g.rindex('lbtn("Продолжить",318,"Home.dc.html",True)',0,i);g=g[:j]+'lbtn("Продолжить",318,"Welcome.dc.html",True)'+g[j+len('lbtn("Продолжить",318,"Home.dc.html",True)'):]
open('gen3.py','w').write(g)
