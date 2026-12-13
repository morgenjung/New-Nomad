import json, os, sys
from PIL import Image
OUT='/tmp/three/out/'; WEB='/tmp/three/web/'
geo=json.load(open(OUT+'geo.json')); einzel=json.load(open(OUT+'einzel.json'))
moebel=json.load(open('/tmp/three/www/moebel.json'))
W,H=geo['rahmen']['w'],geo['rahmen']['h']
def klein(name, size=None):
    im=Image.open(OUT+name+'.png').convert('RGBA')
    return im.resize(size or (im.width//2, im.height//2), Image.LANCZOS)
def maske(im):
    # nur Deckkraft behalten, Farbe schwarz
    a=im.split()[3]; m=Image.new('RGBA', im.size, (0,0,0,0)); m.putalpha(a); return m
def webp(im, name, q=82, lossless=False):
    p=WEB+name+'.webp'; im.save(p,'WEBP',quality=q, alpha_quality=90, method=6, lossless=lossless); return os.path.getsize(p)
man={'rahmen':{'w':W,'h':H},'stuecke':{},'einzel':{}}
import sys; sys.path.insert(0,'/tmp/three')
from van import van_bild
v=van_bild(OUT+'van-id.png',W).resize((W,H)); print('van', webp(v,'van',q=84))
print('van klein', webp(van_bild(OUT+'van-id-s.png',1000).resize((1000,round(H*1000/W))),'van-s',q=84))
for key,g in geo['stuecke'].items():
    m=klein('m-'+key,(W,H)); bb=m.split()[3].getbbox()
    bb=(max(0,bb[0]-2),max(0,bb[1]-2),min(W,bb[2]+2),min(H,bb[3]+2))
    # kleiner Satz: gleicher Ausschnitt, kräftigere Linien im Verhältnis
    WS=1000; HS=round(H*WS/W); ms=klein('m-'+key+'-s',(WS,HS)); f=WS/W
    webp(ms.crop((round(bb[0]*f),round(bb[1]*f),round(bb[2]*f),round(bb[3]*f))),'m-'+key+'-s')
    s1=webp(m.crop(bb),'m-'+key); s2=webp(maske(klein('f-'+key,(W,H)).crop(bb)),'f-'+key,lossless=True); s3=webp(maske(klein('k-'+key,(W,H)).crop(bb)),'k-'+key,lossless=True)
    st=moebel[key]
    man['stuecke'][key]={'titel':st['titel'],'b':st['b'],'t':st['t'],'h':st['h'],'platten':st['platten'],'beschlaege':st['beschlaege'],'kg':st['kg'],
        'l':round(100*bb[0]/W,3),'o':round(100*bb[1]/H,3),'w':round(100*(bb[2]-bb[0])/W,3),'hh':round(100*(bb[3]-bb[1])/H,3),'px':[bb[2]-bb[0],bb[3]-bb[1]], **g}
    print(key,bb,s1,s2,s3)
for key,e in einzel.items():
    m=klein('e-'+key,(e['w'],e['h']))
    s1=webp(m,'e-'+key); s2=webp(maske(klein('ef-'+key,(e['w'],e['h']))),'ef-'+key,lossless=True); s3=webp(maske(klein('ek-'+key,(e['w'],e['h']))),'ek-'+key,lossless=True)
    st=moebel[key]
    man['einzel'][key]={'titel':st['titel'],'b':st['b'],'t':st['t'],'h':st['h'],'platten':st['platten'],'beschlaege':st['beschlaege'],'kg':st['kg'],'w':e['w'],'hh':e['h'],
                        'teile':sorted(set(q['name'] for q in st['parts']))}
    print('einzel',key,s1,s2,s3)
json.dump(man,open(WEB+'manifest.json','w'),ensure_ascii=False,indent=1)
# Probe: alles zusammensetzen, Fronten getönt
def zusammen(keys, front=(193,135,107), korpus=None, datei='probe.jpg'):
    bild=Image.new('RGBA',(W,H),(255,255,255,255)); bild.alpha_composite(Image.open(WEB+'van.webp').convert('RGBA'))
    for k in keys:
        s=man['stuecke'][k]; x=round(s['l']*W/100); y=round(s['o']*H/100)
        m=Image.open(WEB+'m-'+k+'.webp').convert('RGBA')
        for farbe,pre in ((korpus,'k-'),(front,'f-')):
            if not farbe: continue
            a=Image.open(WEB+pre+k+'.webp').convert('RGBA').split()[3]
            from PIL import ImageChops
            t=Image.new('RGB',m.size,farbe); mul=ImageChops.multiply(m.convert('RGB'),t)
            rgb=Image.composite(mul,m.convert('RGB'),a); rgb.putalpha(m.split()[3]); m=rgb
        bild.alpha_composite(m,(x,y))
    bild.convert('RGB').save('/tmp/three/t/'+datei,quality=88)
zusammen(['technik','haenge','nasszelle','sitzbank','technik_bfs'])
zusammen(['technik','haenge_regal','sitzbank','technik_bfs'], front=(40,40,40), korpus=(202,196,176), datei='probe2.jpg')
print(sum(os.path.getsize(WEB+f) for f in os.listdir(WEB))//1024,'KB gesamt')

# 3. Explosionszeichnung
x=json.load(open(OUT+'x-technik.json'))
xm=klein('x-technik',(x['w'],x['h']))
xs=klein('x-technik-s'); print('explo klein', xs.size, webp(xs,'x-technik-s'))
print('explo', webp(xm,'x-technik'), webp(maske(klein('xf-technik',(x['w'],x['h']))),'xf-technik',lossless=True), webp(maske(klein('xk-technik',(x['w'],x['h']))),'xk-technik',lossless=True))
man['explo']={'key':'technik','w':x['w'],'hh':x['h'],'teile':x['teile']}
# 4. Dekore aus der Materialdatenbank (Farbwerte: RAL-Näherung aus nn_kern/farben.py)
dek=json.load(open('/tmp/nnk/out/dekore.json'))
man['dekore']=[{'name':d['dekor'],'c':'#%02x%02x%02x'%tuple(d['rgb'])} for d in dek]
json.dump(man,open(WEB+'manifest.json','w'),ensure_ascii=False,indent=1)
print(sum(os.path.getsize(WEB+f) for f in os.listdir(WEB))//1024,'KB gesamt')
