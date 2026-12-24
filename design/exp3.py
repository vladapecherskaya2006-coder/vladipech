import json,re,asyncio,base64,os
from playwright.async_api import async_playwright
M=json.load(open('map.json'));B=json.load(open('cv/project/canvas.json'))['boards']
FONT='''@font-face{font-family:"Cormorant Garamond";font-weight:500;src:url(http://localhost:8767/cormorant-garamond-cyrillic-500-normal.woff2);unicode-range:U+400-4FF}@font-face{font-family:"Cormorant Garamond";font-weight:500;src:url(http://localhost:8767/cormorant-garamond-latin-500-normal.woff2);unicode-range:U+0-2FF}'''+''.join(f'@font-face{{font-family:Jost;font-weight:{w};src:url(http://localhost:8767/jost-{s}-{w}-normal.woff2);unicode-range:{r}}}' for w in(400,500) for s,r in(('cyrillic','U+400-4FF'),('latin','U+0-2FF')))+'@font-face{font-family:"Noto Serif SC";src:url(http://localhost:8767/noto-serif-sc-koi-600.woff2)}'
JS=r'''()=>{const out=[],esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),f=n=>+n.toFixed(2),cv=document.createElement('canvas').getContext('2d');let clip=0;
const perf=(x,y,w,h,c,s,r)=>{const nx=Math.round(w/s),ny=Math.round(h/s),dx=w/nx,dy=h/ny;let d=`M${f(x+r)},${f(y)}`;for(let i=1;i<=nx;i++){d+=` L${f(x+i*dx-r)},${f(y)}`+(i<nx?` A${r},${r} 0 0 0 ${f(x+i*dx+r)},${f(y)}`:'')}d+=` A${r},${r} 0 0 0 ${f(x+w)},${f(y+r)}`;for(let i=1;i<=ny;i++){d+=` L${f(x+w)},${f(y+i*dy-r)}`+(i<ny?` A${r},${r} 0 0 0 ${f(x+w)},${f(y+i*dy+r)}`:'')}d+=` A${r},${r} 0 0 0 ${f(x+w-r)},${f(y+h)}`;for(let i=nx-1;i>=0;i--){d+=` L${f(x+i*dx+r)},${f(y+h)}`+(i?` A${r},${r} 0 0 0 ${f(x+i*dx-r)},${f(y+h)}`:'')}d+=` A${r},${r} 0 0 0 ${f(x)},${f(y+h-r)}`;for(let i=ny-1;i>=0;i--){d+=` L${f(x)},${f(y+i*dy+r)}`+(i?` A${r},${r} 0 0 0 ${f(x)},${f(y+i*dy-r)}`:'')}d+=` A${r},${r} 0 0 0 ${f(x+r)},${f(y)}Z`;return `<path d="${d}" fill="${c}"/>`};
const txt=(s,x,y,cs)=>`<text x="${f(x)}" y="${f(y)}" font-family="${cs.fontFamily.split(',')[0].replace(/["']/g,'')}" font-size="${parseFloat(cs.fontSize)}" font-weight="${cs.fontWeight}" fill="${cs.color}"${(cs.textDecorationLine||'').includes('underline')?' text-decoration="underline"':''} xml:space="preserve">${esc(s)}</text>`;
const walk=(el)=>{const cs=getComputedStyle(el),r=el.getBoundingClientRect();if(!r.width&&!el.children.length)return;const tag=el.tagName.toLowerCase();
if(tag==='svg'){const c=el.cloneNode(true);c.setAttribute('x',f(r.x));c.setAttribute('y',f(r.y));out.push(c.outerHTML);return}
const rot=el.dataset.rot;
if(tag==='canvas'&&el.dataset.fx==='med'){out.push(`<image href="${el.toDataURL('image/jpeg',.9)}" x="${f(r.x)}" y="${f(r.y)}" width="${f(r.width)}" height="${f(r.height)}"/>`);return}
if(tag==='canvas'){for(const[k,x,y,w,a]of JSON.parse(el.dataset.still||'[]')){const h=w*{kohaku:309/790,sanke:330/791,ogon:300/793}[k],X=r.x+x,Y=r.y+y;out.push(`<g id="${k}" transform="rotate(${a} ${f(X)} ${f(Y)})"><image href="http://localhost:8767/${k}_sh.webp" x="${f(X-w/2+5)}" y="${f(Y-h/2+9)}" width="${w}" height="${f(h)}" opacity=".45"/><image href="http://localhost:8767/${k}.webp" x="${f(X-w/2)}" y="${f(Y-h/2)}" width="${w}" height="${f(h)}"/></g>`)}return}
if(tag==='img'){const w=el.offsetWidth,h=el.offsetHeight,cx=r.x+r.width/2,cy=r.y+r.height/2;out.push(`<image href="${el.getAttribute('src')}" x="${f(cx-w/2)}" y="${f(cy-h/2)}" width="${w}" height="${h}" preserveAspectRatio="none"${rot?` transform="rotate(${rot} ${f(cx)} ${f(cy)})"`:''}/>`);return}
const lab=el.getAttribute('aria-label')||(el.children.length>1?(el.querySelector('h1,h2')||{}).textContent:'')||'';const g=['section','nav','header','a','button'].includes(tag);if(g)out.push(`<g id="${esc((lab||el.textContent.trim().slice(0,24)||tag)).replace(/"/g,'')}">`);
const p=el.dataset.perf,m=(el.getAttribute('style')||'').match(/transparent ([\d.]+)px.*\/ (\d+)px \d+px round/);
if(p)out.push(perf(r.x,r.y,r.width,r.height,p,+m[2],+m[1]));
else{const bw=parseFloat(cs.borderTopWidth),all=bw&&parseFloat(cs.borderBottomWidth),bg=cs.backgroundColor,has=bg!=='rgba(0, 0, 0, 0)';const q=[cs.borderTopLeftRadius,cs.borderTopRightRadius,cs.borderBottomRightRadius,cs.borderBottomLeftRadius].map(parseFloat),W=r.width,H=r.height;
if(has||all){const st=`fill="${has?bg:'none'}"${all?` stroke="${cs.borderTopColor}" stroke-width="${bw}"`:''}`;if(new Set(q).size>1){const[a,b,c,d]=q;out.push(`<path d="M${f(r.x+a)},${f(r.y)} H${f(r.x+W-b)} a${b},${b} 0 0 1 ${b},${b} V${f(r.y+H-c)} a${c},${c} 0 0 1 -${c},${c} H${f(r.x+d)} a${d},${d} 0 0 1 -${d},-${d} V${f(r.y+a)} a${a},${a} 0 0 1 ${a},-${a}Z" ${st}/>`)}else{const o=all?bw/2:0;out.push(`<rect x="${f(r.x+o)}" y="${f(r.y+o)}" width="${f(W-2*o)}" height="${f(H-2*o)}" rx="${q[0]}" ${st}/>`)}}
else{if(bw)out.push(`<path d="M${f(r.x)},${f(r.y+.5)} H${f(r.right)}" stroke="${cs.borderTopColor}"/>`);if(parseFloat(cs.borderLeftWidth))out.push(`<path d="M${f(r.x+.5)},${f(r.y)} V${f(r.bottom)}" stroke="${cs.borderLeftColor}"/>`)}}
const cl=cs.overflow==='hidden';if(cl){clip++;out.push(`<clipPath id="c${clip}"><rect x="${f(r.x)}" y="${f(r.y)}" width="${f(r.width)}" height="${f(r.height)}"/></clipPath><g clip-path="url(#c${clip})">`)}
if(tag==='input'){cv.font=`${cs.fontSize} Jost`;out.push(txt(el.placeholder,r.x+17,r.y+r.height/2+parseFloat(cs.fontSize)*.34,{fontFamily:'Jost',fontSize:cs.fontSize,fontWeight:400,color:'#6b5548'}))}
for(const n of el.childNodes){if(n.nodeType===1)walk(n);else if(n.nodeType===3&&n.textContent.trim()){cv.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;const mt=cv.measureText('Нg'),rg=document.createRange(),s=n.textContent;let ln='',top=null,x=0,b=0;const fl=()=>{if(ln.trim())out.push(txt(ln.replace(/\s+$/,''),x,b,cs))};
for(let i=0;i<s.length;i++){rg.setStart(n,i);rg.setEnd(n,i+1);const q=rg.getClientRects()[0];if(!q||(!q.width&&/\s/.test(s[i])))continue;if(top===null||Math.abs(q.top-top)>5){fl();ln='';top=q.top;x=q.left;b=q.top+(q.height-mt.fontBoundingBoxAscent-mt.fontBoundingBoxDescent)/2+mt.fontBoundingBoxAscent}ln+=s[i]}fl()}}
if(cl)out.push('</g>');if(g)out.push('</g>')};
walk(document.querySelector('x-dc>div'));return out.join('\n')}'''
import sys
EXTRA=('Home.dc.html','Desktop.dc.html')
ONLY=sys.argv[1:]
async def main():
    os.makedirs('svg',exist_ok=True);os.makedirs('prev',exist_ok=True);N={}
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for k,v in B.items():
            if ONLY and k[:-8] not in ONLY:continue
            pg=await b.new_page(viewport={'width':v['w'],'height':v['h']});h=open('cv/project/'+k).read();h=re.sub(r'<link rel="stylesheet"[^>]*>|<script src[^>]*></script>','',h).replace('<helmet>','').replace('</helmet>','').replace('<style>','<style>'+FONT+'input::placeholder{color:#6b5548}x-dc{display:block}')
            for u,f in M.items():h=h.replace(u,'http://localhost:8767/'+f)
            await pg.goto('http://localhost:8767/');await pg.set_content(h,wait_until='networkidle');await pg.evaluate('document.fonts.ready')
            js=open('koi.js').read()
            for u,f in M.items():js=js.replace(u,'http://localhost:8767/'+f)
            pg.on('pageerror',lambda x:print('ERR',x))
            if k[:-8] in('Meditations','Player'):await pg.evaluate(open('med3d.js').read())
            await pg.evaluate(js)
            await pg.evaluate('''async()=>{window.DCLogic=class{constructor(){this.props={};this.state={}}setState(s){Object.assign(this.state,s)}};const s=document.querySelector('[data-dc-script]').textContent;const C=(0,eval)('('+s.trim()+')');const c=window.__c=new C();const v=c.renderVals();const x=document.querySelector('x-dc');
              const sub=(h,v)=>h.replace(/\\{\\{ ([\\w.]+) \\}\\}/g,(m,p)=>{const r=p.split('.').reduce((o,k)=>o&&o[k],v);return typeof r==='function'||r===undefined?'':r});
              x.querySelectorAll('sc-if').forEach(n=>{if(n.getAttribute('value').match(/\\boff\\b|\\bno\\b/))n.remove()});
              x.querySelectorAll('sc-for').forEach(n=>{n.outerHTML=v.dots.map(d=>sub(n.innerHTML,{...v,d})).join('')});
              x.innerHTML=sub(x.innerHTML,v);c.el=x.querySelector(':scope>div')||x.firstElementChild;c.componentDidMount();await new Promise(r=>setTimeout(r,200));}''')
            await pg.wait_for_timeout(1500);await pg.screenshot(path=f'prev/{k[:-8]}.png')
            if k in EXTRA:
                for q in range(3):await pg.wait_for_timeout(2300);await pg.screenshot(path=f'prev/{k[:-8]}_t{q}.png')
            print(k,await pg.evaluate("[...document.querySelectorAll('section,nav')].map(e=>{const r=e.getBoundingClientRect();return [r.top|0,r.bottom|0,e.scrollHeight-e.clientHeight,e.scrollWidth-e.clientWidth].join('/')}).join('  ')"))
            s=await pg.evaluate(JS)
            for f in set(re.findall(r'http://localhost:8767/([\w.]+)',s)):
                fn='serve/'+f;mt='jpeg'
                if f.endswith('webp'):os.system(f'convert serve/{f} serve/{f[:-5]}.png');fn=f'serve/{f[:-5]}.png';mt='png'
                s=s.replace('http://localhost:8767/'+f,f'data:image/{mt};base64,'+base64.b64encode(open(fn,'rb').read()).decode())
            t=v['title'].replace(':',' -');sv=f'<svg xmlns="http://www.w3.org/2000/svg" width="{v["w"]}" height="{v["h"]}" viewBox="0 0 {v["w"]} {v["h"]}">{s}</svg>';open(f'svg/{t}.svg','w').write(sv)
            await pg.set_content(f'<style>{FONT}body{{margin:0}}svg{{display:block}}</style>'+sv,wait_until='networkidle');await pg.evaluate('document.fonts.ready');await pg.wait_for_timeout(300);await pg.screenshot(path=f'prev/{k[:-8]}_svg.png');await pg.close()
        await b.close()
asyncio.run(main())
