# other spellings of the cities (Kiew, Mailand, Leópolis …) and small places, from GeoNames (CC BY 4.0)
import json,re,unicodedata,math,os
import geonamescache
os.chdir('/home/claude/vladipech/oracle/data')
d=json.load(open('cities.json'));C=d['c'];tz=d['tz']
def norm(x):
    x=unicodedata.normalize('NFD',x.lower());x=re.sub('[\u0300-\u036f]','',x).replace('ё','е');x=re.sub("[’'`ʼ]",'',x).replace('-',' ').replace('‐',' ');return re.sub(r'\s+',' ',x).strip()
g=list(geonamescache.GeonamesCache(min_city_population=500).get_cities().values())
grid={}
for i,c in enumerate(C):grid.setdefault((c[1],round(c[2]),round(c[3])),[]).append(i)
LAT=re.compile(r"^[A-Za-zÀ-ɏẞß .'’-]{3,40}$");CYR=re.compile(r"^[А-Яа-яЁёІіЇїЄєҐґ .'’-]{3,40}$")
moved=[];alt=[None]*len(C);small=[];used=0
g.sort(key=lambda x:-x['population'])
for x in g:
    la,lo,cc=x['latitude'],x['longitude'],x['countrycode'];best=None
    names={norm(x['name'])}|{norm(a) for a in x['alternatenames']}
    for a in(-1,0,1):
        for b in(-1,0,1):
            for i in grid.get((cc,round(la)+a,round(lo)+b),[]):
                q=math.hypot(C[i][2]-la,(C[i][3]-lo)*math.cos(math.radians(la)))
                if q<(.7 if x['population']>50000 else .25) and any(norm(n) in names for n in C[i][0].split('|')) and(best is None or q<best[0]):best=(q,i)
    if best:
        i=best[1]
        if .1<best[0] and x['population']>50000 and alt[i] is None:C[i][2]=round(x['latitude'],2);C[i][3]=round(x['longitude'],2);moved.append(C[i][0]+C[i][1])
        if alt[i] is not None:continue
        have=[norm(n) for n in C[i][0].split('|')];o=[]
        big=x['population']>60000
        for a in x['alternatenames']:
            if not(LAT.match(a) or CYR.match(a)):continue
            n=norm(a)
            if any(h==n or (h.startswith(n) and len(n)<3) for h in have):continue
            have.append(n)
            # capitalised spelling only: transliterations are written small there
            if a[0].isupper() and not a.isupper():o.append(a)
        alt[i]='|'.join(o[:70 if x['population']>150000 else 40 if big else 12])
    else:
        # is it already there under another name, right next door?
        near=any(math.hypot(C[i][2]-la,(C[i][3]-lo)*math.cos(math.radians(la)))<.012 for a in(-1,0,1) for b in(-1,0,1) for i in grid.get((cc,round(la)+a,round(lo)+b),[]))
        if near:continue
        cy=[a for a in x['alternatenames'] if CYR.match(a) and a[0].isupper()][:3]
        if x['timezone'] not in tz:tz.append(x['timezone'])
        small.append(['|'.join([x['name']]+cy),cc,round(la,2),round(lo,2),tz.index(x['timezone'])])
json.dump(d,open('cities.json','w'),ensure_ascii=False,separators=(',',':'));print('moved',len(moved),moved[:20]);print('alt',sum(1 for a in alt if a),'small',len(small))
json.dump([a or 0 for a in alt],open('alt.json','w'),ensure_ascii=False,separators=(',',':'))
keep=set('UA RU BY MD KZ GE AM AZ LT LV EE PL CZ SK HU RO BG RS HR SI BA ME MK AL GR CY TR AT DE CH LI LU IT ES PT FR BE NL GB IE DK SE NO FI IS UZ KG TJ TM IL MA TN EG US CA MX AR CO CL PE BR VE EC UY PY BO CR CU DO GT HN SV NI PA PR AU NZ MN MT AD MC SM'.split())
lim={'US':1200,'BR':1500,'MX':1500,'FR':700,'CO':1500,'PE':1500}
json.dump({'tz':tz,'c':small},open('/tmp/small_all.json','w'),ensure_ascii=False,separators=(',',':'))
s2=[c for c in small if c[1] in keep]
json.dump({'tz':tz,'c':s2},open('small.json','w'),ensure_ascii=False,separators=(',',':'))
for f in('alt.json','small.json','/tmp/small_all.json'):print(f,os.path.getsize(f)//1024,'KB',len(__import__('gzip').compress(open(f,'rb').read()))//1024,'gz')
k=[i for i,c in enumerate(C) if c[0].startswith('Kyiv|')][0];print(alt[k]);print([ (c[0],alt[i]) for i,c in enumerate(C) if c[0].split('|')[0] in('Milan','Lviv','Kharkiv','Warsaw','Moscow','Bolzano')][:6])

for x in g:
    if x['countrycode']=='UA' and 28.2<x['longitude']<28.7 and 49.1<x['latitude']<49.4 and x['population']>50000:print(x)
EX='''Rome IT:Rom|Roma
Vinnytsia UA:Vinnitsa|Winnyzja|Vinnitsia|Vinnitsya
Kyiv UA:Kiew|Kiev|Kyjiw
Odesa UA:Odessa
Kharkiv UA:Charkiw|Kharkov|Charkow
Dnipro UA:Dnepr|Dnjepr|Dnepropetrovsk|Dnipropetrovsk|Dnjepropetrowsk|Днепропетровск|Дніпропетровськ
Zaporizhzhia UA:Zaporozhye|Zaporizhia|Zaporizhzhya|Saporischschja|Saporoschje|Zaporozhe
Lviv UA:Lvov|Lwiw|Lemberg|Leopoli|Leópolis
Mykolaiv UA:Nikolaev|Nikolayev|Mykolajiw|Nikolajew
Chernihiv UA:Chernigov|Tschernihiw|Tschernigow
Chernivtsi UA:Chernovtsy|Czernowitz|Tscherniwzi
Zhytomyr UA:Zhitomir|Schytomyr|Shitomir
Khmelnytskyi UA:Khmelnitsky|Chmelnyzkyj|Khmelnytsky
Ivano-Frankivsk UA:Ivano-Frankovsk|Iwano-Frankiwsk
Kropyvnytskyi UA:Kirovograd|Kirovohrad|Kirowohrad|Кировоград|Кіровоград
Cherkasy UA:Cherkassy|Tscherkassy
Kryvyi Rih UA:Krivoy Rog|Krywyj Rih|Krivoi Rog
Mariupol UA:Zhdanov|Жданов
Donetsk UA:Donezk
Luhansk UA:Lugansk|Woroschilowgrad
Rivne UA:Rovno|Riwne
Uzhhorod UA:Uzhgorod|Uschhorod
Kherson UA:Cherson
Poltava UA:Poltawa
Sevastopol UA:Sewastopol
Simferopol UA:Simferopol
Moscow RU:Moskau|Moscú|Mosca|Moskva
Saint Petersburg RU:Sankt Petersburg|St Petersburg|Petersburg|Leningrad|Ленинград|Питер|Петербург|San Petersburgo|San Pietroburgo
Yekaterinburg RU:Ekaterinburg|Jekaterinburg|Sverdlovsk|Свердловск
Volgograd RU:Wolgograd|Stalingrad|Сталинград
Samara RU:Kuybyshev|Куйбышев
Nizhny Novgorod RU:Nischni Nowgorod|Nizhniy Novgorod|Gorky|Горький
Kaliningrad RU:Königsberg
Minsk BY:Minsk
Vienna AT:Wien|Viena
Munich DE:München|Muenchen|Múnich|Monaco di Baviera
Cologne DE:Köln|Koeln|Colonia
Nuremberg DE:Nürnberg|Nuernberg|Norimberga|Núremberg
Hanover DE:Hannover
Milan IT:Mailand|Milano|Milán
Venice IT:Venedig|Venezia|Venecia
Florence IT:Florenz|Firenze|Florencia
Naples IT:Neapel|Napoli|Nápoles
Turin IT:Torino|Turín
Genoa IT:Genua|Genova|Génova
Bolzano IT:Bozen
Merano IT:Meran
Trento IT:Trient
Padua IT:Padova
Trieste IT:Triest
Prague CZ:Prag|Praha|Praga
Brno CZ:Brünn
Warsaw PL:Warschau|Warszawa|Varsovia|Varsavia
Krakow PL:Krakau|Kraków|Cracow|Cracovia
Kraków PL:Krakau|Krakow|Cracow|Cracovia
Gdańsk PL:Danzig|Gdansk|Danzica
Wrocław PL:Breslau|Wroclaw|Breslavia
Poznań PL:Posen|Poznan
Szczecin PL:Stettin|Stettino
Bratislava SK:Pressburg|Preßburg
Budapest HU:Budapest
Bucharest RO:Bukarest|București|Bucarest
Belgrade RS:Belgrad|Beograd|Belgrado
Chisinau MD:Kishinev|Chișinău|Kischinau|Kischinjow
Chişinău MD:Kishinev|Chisinau|Kischinau|Kischinjow
Tbilisi GE:Tiflis
Yerevan AM:Eriwan|Jerewan|Ereván
Baku AZ:Bakú
Almaty KZ:Alma-Ata|Алма-Ата
Astana KZ:Nur-Sultan|Tselinograd|Целиноград|Акмола
Tashkent UZ:Taschkent
Bishkek KG:Frunze|Bischkek|Фрунзе
Dushanbe TJ:Duschanbe
Vilnius LT:Wilna|Vilna
Riga LV:Riga
Tallinn EE:Reval|Tallin
Athens GR:Athen|Atenas|Atene
Thessaloniki GR:Salonika|Saloniki|Salónica|Салоники
Istanbul TR:Estambul|Constantinople
Copenhagen DK:Kopenhagen|København|Copenhague|Copenaghen
Stockholm SE:Estocolmo|Stoccolma
Gothenburg SE:Göteborg
Helsinki FI:Helsingfors
Brussels BE:Brüssel|Bruxelles|Bruselas
Antwerp BE:Antwerpen|Amberes
The Hague NL:Den Haag|La Haya|L'Aia
Paris FR:Parigi|París
Nice FR:Nizza|Niza
Strasbourg FR:Straßburg|Estrasburgo|Strasburgo
Marseille FR:Marsella|Marsiglia
London GB:Londres|Londra
Edinburgh GB:Edimburgo
Lisbon PT:Lissabon|Lisboa|Lisbona
Seville ES:Sevilla|Siviglia
Barcelona ES:Barcellona
Zaragoza ES:Saragossa
Geneva CH:Genf|Genève|Ginebra|Ginevra
Zurich CH:Zürich|Zuerich|Zurigo
Zürich CH:Zurich|Zuerich|Zurigo
Basel CH:Basilea|Basle
Lucerne CH:Luzern
Salzburg AT:Salzburgo|Salisburgo
Beijing CN:Peking|Pekín|Pechino
Hong Kong HK:Hongkong
New York City US:New York|Nueva York|NYC|New York City
Los Angeles US:LA|Los Ángeles
Havana CU:La Habana|Havanna|L'Avana
Cairo EG:Kairo|El Cairo|Il Cairo
Jerusalem IL:Jerusalén|Gerusalemme
Tel Aviv IL:Tel-Aviv
New Delhi IN:Neu-Delhi|Nueva Delhi|Nuova Delhi
Tokyo JP:Tokio
Singapore SG:Singapur'''
# first (largest) town of that name in the country
al=json.load(open('alt.json'));miss=[]
for l in EX.split('\n'):
    k,v=l.split(':',1);n,cc=k.rsplit(' ',1)
    i=next((i for i,c in enumerate(C) if c[1]==cc and norm(n) in [norm(z) for z in c[0].split('|')]),None)
    if i is None:miss.append(k);continue
    have={norm(z) for z in v.split('|')}
    al[i]='|'.join(v.split('|')+[z for z in (al[i] or '').split('|') if z and norm(z) not in have])
json.dump(al,open('alt.json','w'),ensure_ascii=False,separators=(',',':'));print('missing',miss)
