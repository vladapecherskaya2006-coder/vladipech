# landscapes on top of the sections, one family with the home page and the boat: sky, light, hills, water. 1400x640
import re,asyncio
_s=open('art3.py').read();exec(_s[:_s.index('async def main')])
W,H=1400,640
def wd(n,bg,b):S[n]=(W,H,f'<defs><linearGradient id="low" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{bg}" stop-opacity="0"/><stop offset="1" stop-color="#c98a63" stop-opacity=".5"/></linearGradient><radialGradient id="ha"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".85"/><stop offset=".45" stop-color="#ffe0a4" stop-opacity=".34"/><stop offset="1" stop-color="#ffe0a4" stop-opacity="0"/></radialGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a2a20"/><stop offset="1" stop-color="#541411"/></linearGradient></defs><rect width="{W}" height="{H}" fill="{bg}"/><rect width="{W}" height="{H}" fill="url(#lt)"/>'+b,False)
def far(y,amp,seed,c1,c2,ln='#ecc995',pk=5,v=3):return mount(W,H,y,amp,seed,c1,c2,ln,1.8,peaks=pk,veins=v)
def halo(x,y,r):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#ha)"/>'
def lake(y,cx,hw,n=17,seed=3,op=.75,fill='url(#wt)'):
    r=random.Random(seed);o=f'<rect x="0" y="{y}" width="{W}" height="{H-y}" fill="{fill}"/>'
    for i in range(16):
        Y=y+14+i*(H-y)/16;x=r.uniform(-60,W*.7);l=r.uniform(260,620);o+=f'<path d="M{x:.0f},{Y:.0f} q{l/4:.0f},{r.uniform(-5,5):.1f} {l/2:.0f},0 t{l/2:.0f},0" fill="none" stroke="#d98a5e" stroke-width="1.3" opacity="{r.uniform(.12,.3):.2f}"/>'
    for i in range(n):
        u=i/n;l=hw*(1-.55*u)*r.uniform(.5,1);o+=f'<path d="M{cx-l+r.uniform(-14,14)*(1+u):.0f},{y+7+u*(H-y)*.72:.0f} h{2*l:.0f}" stroke="#f6d9a4" stroke-width="{2.6-u*1.4:.1f}" stroke-linecap="round" opacity="{op*(1-.75*u):.2f}"/>'
    return o
def cloud(x,y,s,c=GOLD,op=.7,f='none'):
    return f'<g transform="translate({x},{y}) scale({s})" fill="{f}" stroke="{c}" stroke-width="2.4" stroke-linecap="round" opacity="{op}"><path d="M-120,22 H118 M-70,22 a26,26 0 1 1 10,-40 a38,38 0 0 1 70,-10 a28,28 0 0 1 40,34 a15,15 0 1 1 -22,14 M-34,2 a18,18 0 1 1 18,16 M10,-6 a20,20 0 1 1 14,24 M-160,34 H40 M70,34 H150"/></g>'
stars=lambda n,seed,y1,c=PALE:(lambda r:''.join(f'<circle cx="{r.uniform(20,W-20):.0f}" cy="{r.uniform(20,y1):.0f}" r="{r.uniform(1,2.6):.1f}" fill="{c}" opacity="{r.uniform(.35,.9):.2f}"/>' for _ in range(n)))(random.Random(seed))
G=lambda y,seed,pk=4,a=22:mount(W,H,y,a,seed,INK,'#33241e',GOLD,2,peaks=pk,veins=2)
DUSK='#a8553d';SKY='#d9bf92'
P1,P2,P3=('#d8b987','#e2c896',PALE),('#c08a5f','#d3a475',PALE),('#a8402f','#8a2a20','#ecc995')
wd('l01',PAP,halo(520,220,330)+sun(520,220,104)+far(350,44,31,*P1)+far(420,36,38,*P2)+mist(W,440,24,PALE,.6)+far(500,30,45,*P3)+pagoda(960,508,1.0)+pine(1150,520,1.0,7)+pine(300,556,1.25,2)+G(560,12))
wd('l02',BOR,stars(120,21,380)+f'<path d="M890,110 a92,92 0 1 0 74,140 a78,78 0 1 1 -74,-140Z" fill="{PALE}"/>'+f'<g fill="none" stroke="{GOLD}" stroke-width="1.3" opacity=".55"><path d="M300,150 L390,110 L470,190 L430,280 L320,250Z M470,190 L590,150"/></g>'+''.join(f'<circle cx="{x}" cy="{y}" r="4.6" fill="{PALE}"/>' for x,y in[(300,150),(390,110),(470,190),(430,280),(320,250),(590,150)])+far(400,42,23,'#74211a','#64180f','#c98a4e')+mist(W,440,22,'#c98a63',.35)+far(490,32,27,'#541411','#43100d','#a8703f')+G(570,31))
wd('l03',DUSK,halo(700,330,420)+sun(700,330,150,PAP)+far(376,34,19,'#97402f','#852c20')+f'<g opacity="1">{lake(420,700,190,20,5,.85)}</g>'+G(596,9,3,16))
wd('l04',PAP,halo(860,250,430)+sun(860,250,140)+far(380,52,5,*P1,pk=4)+far(450,40,17,*P2)+mist(W,470,24,PALE,.6)+far(530,26,61,*P3)+pine(420,560,1.35,12)+pine(560,566,.85,5)+G(566,22))
wd('l05',SKY,halo(960,200,320)+sun(960,200,84)+far(300,70,81,'#dcc292','#e4cd9d',PALE,6)+mist(W,360,30,PALE,.7)+far(390,60,31,*P2,pk=5)+mist(W,440,30,'#ecd0a0',.6)+far(500,40,38,*P3)+pine(330,560,1.1,7)+G(568,45))
wd('l07','#5f1a15',stars(90,8,330)+halo(700,220,380)+sun(700,220,118,PAP)+far(376,30,29,'#74211a','#64180f','#c98a4e')+lake(420,700,150,20,8,.8)+cloud(330,250,.8,PALE,.42)+cloud(1080,180,.7,PALE,.42))
wd('l09',PAP,halo(640,250,400)+sun(640,250,112,'#f6e3b4')+far(340,36,33,*P1)+far(392,26,40,*P2)+lake(430,640,190,20,11,.8)+pagoda(1010,436,.72)+pine(1130,440,.7,5)+pine(230,556,1.4,2)+mount(W,H,590,24,66,INK,'#33241e',GOLD,2,peaks=3,veins=2))
wd('l10','#e0c08a',halo(700,400,640)+''.join(f'<path d="M700,400 L{700+900*math.cos(a-.035):.0f},{400+900*math.sin(a-.035):.0f} L{700+900*math.cos(a+.035):.0f},{400+900*math.sin(a+.035):.0f}Z" fill="#fff0c8" opacity=".2"/>' for a in [math.pi+math.pi*i/12 for i in range(13)])+sun(700,400,128)+far(430,46,61,*P2,pk=4)+mist(W,470,24,PALE,.6)+far(520,34,64,*P3)+G(592,15,3))
wd('l11','#4c1410',stars(70,15,300)+halo(500,220,400)+sun(500,220,130,PAP)+far(390,50,73,'#64180f','#541411','#a8703f')+mist(W,440,26,'#c98a63',.4)+far(490,34,77,'#451009','#380c09','#a8703f')+pine(920,560,1.5,2)+pine(1080,566,1.05,7)+pine(1200,560,.75,5)+G(562,12))
wd('l12',PAP,halo(420,210,330)+sun(420,210,92)+far(330,110,84,*P1,pk=8,v=6)+far(420,96,93,*P2,pk=7,v=7)+mist(W,480,24,PALE,.5)+far(520,70,88,*P3,pk=6,v=8)+G(590,45,3))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=await b.new_page(device_scale_factor=2,viewport={'width':W,'height':H})
        for n in sys.argv[1:] or [k for k in S if re.fullmatch(r'l\d\d',k)]:
            await pg.set_content('<style>body{margin:0}svg{display:block}</style>'+svg(W,H,S[n][2]));await pg.wait_for_timeout(200)
            im=cv2.imdecode(np.frombuffer(await pg.screenshot(),np.uint8),1).astype(np.float32);im=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA);cv2.imwrite(f'/home/claude/vladipech/oracle/img/d/{n}.jpg',grain(im,None,.6),[cv2.IMWRITE_JPEG_QUALITY,82])
        await b.close()
asyncio.run(main())
