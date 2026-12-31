# El mapa de Kanto de la Aventura, visto desde arriba. Deja img/aventura/kanto.png y js/aventura/mapa-kanto.js (dónde está cada lugar y por dónde van los caminos).
# Están dibujados también los sitios que todavía no se pueden visitar: en el juego los tapan las nubes hasta que el lugar exista en js/aventura/regiones.js.
# Uso: python3 docs/dibujos/kanto.py   (necesita Pillow, numpy y scipy). Luz desde arriba a la izquierda.
from px import *
from piezas import *
import numpy as np, math, random, json, sys
from PIL import Image, ImageDraw
W,H=592,520

# ---------- Lugares y caminos: el juego usa estos mismos números ----------
N={'paleta':(128,414),'ruta1':(128,352),'verde':(128,290),'ruta22':(62,290),'ruta2':(128,228),'bosque':(128,168),'plateada':(128,104),
 'ruta3':(196,104),'mtmoon':(262,84),'ruta4':(328,104),'celeste':(396,104),'ruta24':(396,42),'ruta25':(466,30),'ruta5':(396,164),
 'azafran':(396,222),'azulona':(312,222),'lavanda':(506,222),'carmin':(396,322),'fucsia':(338,436),'canela':(128,484),'anil':(58,58)}
C={'paleta-ruta1':[(128,382)],'ruta1-verde':[(120,322)],'verde-ruta22':[(96,294)],'verde-ruta2':[(134,258)],'ruta2-bosque':[(124,198)],'bosque-plateada':[(134,136)],
 'plateada-ruta3':[(162,108)],'ruta3-mtmoon':[(224,112),(242,100)],'mtmoon-ruta4':[(284,98),(304,112)],'ruta4-celeste':[(362,108)],'celeste-ruta24':[(396,72)],'ruta24-ruta25':[(420,34),(444,38)],'celeste-ruta5':[(400,134)],
 'ruta5-azafran':[(396,194)],'azafran-azulona':[(354,226)],'azafran-lavanda':[(450,226)],'azafran-carmin':[(400,272)],'carmin-lavanda':[(450,318),(500,300),(508,262)],'lavanda-fucsia':[(516,300),(510,380),(430,440)],
 'azulona-fucsia':[(262,226),(252,300),(254,400),(288,440)],'ruta22-anil':[(44,240),(56,180),(50,120)],'paleta-canela':[]}

# ---------- Ruido ----------
rng=np.random.default_rng(7)
def ruido(t,sem):   # ruido suave de tamaño t, de 0 a 1
    r=np.random.default_rng(sem); a,b=int(W/t)+3,int(H/t)+3; g=r.random((b,a)); y,x=np.mgrid[0:H,0:W]; u,v=x/t,y/t; i,j=u.astype(int),v.astype(int); f=lambda k:k*k*(3-2*k); p,q=f(u-i),f(v-j)
    return (g[j,i]*(1-p)+g[j,i+1]*p)*(1-q)+(g[j+1,i]*(1-p)+g[j+1,i+1]*p)*q
ruido_flor=ruido(26,77); azar=np.random.default_rng(3).random((H,W)); r5,r9,r18,r30=ruido(5,1),ruido(9,2),ruido(18,3),ruido(30,4)
yy,xx=np.mgrid[0:H,0:W]
def mancha(polis,amp=7,sem=11,ancho=None):   # polígonos (o líneas de cierto ancho) con el borde irregular
    m=Image.new('L',(W+80,H+80)); d=ImageDraw.Draw(m)
    for p in polis:
        p=[(x+40,y+40) for x,y in p]
        if ancho:
            d.line(p,fill=255,width=ancho,joint='curve')
            for x,y in p: d.ellipse([x-ancho/2,y-ancho/2,x+ancho/2,y+ancho/2],fill=255)
        else: d.polygon(p,fill=255)
    a=np.array(m)>0; dx=((ruido(17,sem)-.5)*2*amp+(ruido(6,sem+1)-.5)*amp*.7).astype(int); dy=((ruido(17,sem+2)-.5)*2*amp+(ruido(6,sem+3)-.5)*amp*.7).astype(int)
    return a[np.clip(yy+dy+40,0,H+79),np.clip(xx+dx+40,0,W+79)]
def lejos(m,n):   # a cuántos píxeles queda lo que no es m (hasta n)
    d=np.where(m,n+1,0); a=m.copy()
    for k in range(1,n+1):
        b=a.copy(); b[1:]&=a[:-1]; b[:-1]&=a[1:]; b[:,1:]&=a[:,:-1]; b[:,:-1]&=a[:,1:]
        if k%2==0: b[1:,1:]&=a[:-1,:-1]; b[:-1,:-1]&=a[1:,1:]; b[1:,:-1]&=a[:-1,1:]; b[:-1,1:]&=a[1:,:-1]
        d[a&~b]=k; a=b
    return d

# ---------- Tierra y mar ----------
TIERRA=[[(26,34),(70,16),(150,18),(240,20),(330,14),(400,8),(470,8),(540,16),(566,44),(560,90),(568,150),(560,220),(566,290),(548,360),(528,420),(480,462),(430,474),(380,470),(330,478),(290,470),(262,440),(236,420),(232,360),(240,320),(214,300),
  (196,306),(186,340),(186,392),(182,430),(160,448),(110,450),(84,434),(76,392),(80,340),(62,322),(34,320),(20,280),(24,210),(14,150),(18,80)]]
BAHIA=[[(410,342),(440,340),(470,336),(492,352),(486,392),(450,414),(400,410),(352,404),(300,402),(220,410),(220,352),(300,350),(338,350),(366,344)]]
ISLAS=[[(100,474),(120,466),(150,468),(166,482),(156,500),(124,506),(98,496)],[(212,478),(226,472),(236,484),(222,494),(208,490)],[(252,488),(268,486),(272,498),(256,502)]]
RIO=[[(600,66),(520,70),(450,74),(396,74),(352,70),(330,58)]]
tierra=mancha(TIERRA,8,11)&~mancha(BAHIA,6,31)&~mancha(RIO,3,51,19); tierra|=mancha(ISLAS,4,41)
from scipy import ndimage as ndi
def sin_migas(m,n_=140):   # fuera los trocitos sueltos
    l,k=ndi.label(m); t=ndi.sum(m,l,range(1,k+1)); return m&~np.isin(l,[i+1 for i,v in enumerate(t) if v<n_])
estanque=mancha([[(64,250),(80,244),(95,249),(92,262),(70,265)],[(318,44),(340,40),(352,52),(344,66),(322,62)]],3,61); tierra&=~estanque; tierra=sin_migas(tierra); tierra=~sin_migas(~tierra,60)
dt=lejos(tierra,9); da=lejos(~tierra,14)
SEA=['#2f8fd4','#3a9ddf','#55b3ea','#86d3f4','#c4eefb','#f2fdff']
hx=lambda c: np.array(H_(c),dtype=np.uint8); H_=lambda c: H0(c)[:3]
from px import H as H0
A=np.zeros((H,W,3),dtype=np.uint8)
def pinta(m,c): A[m]=hx(c)
agua=~tierra; pinta(agua,SEA[1])
hondo=r30*.7+r18*.3; pinta(agua&(hondo>.62),SEA[0]); pinta(agua&(hondo>.595)&(hondo<=.62)&((xx+yy)%2==0),SEA[0])
ola=((yy%9==0)&(((xx+((yy//9)*13))%31)<5+(yy//9)%3)); pinta(agua&ola&(da>9),SEA[2])
pinta(agua&(da<=7),SEA[2]); pinta(agua&(da<=5)&(azar>.08),SEA[3]); pinta(agua&(da<=2),SEA[4]); pinta(agua&(da<=1)&((xx+yy)%7<5),SEA[5])
# hierba
HI=['#4c9a34','#5fb23f','#74c64c','#88d75b','#a5e874']
pinta(tierra,HI[2]); n=r18*.55+r9*.45; pinta(tierra&(n>.60),HI[3]); pinta(tierra&(n>.585)&(n<=.60)&((xx+yy)%2==0),HI[3]); pinta(tierra&(n<.36),HI[1]); pinta(tierra&(n>=.36)&(n<.378)&((xx+yy)%2==0),HI[1])
# playa
AR=['#cfae6c','#ecd394','#fbeebc']
pl=tierra&(dt<=5)&(r30*.6+r9*.4>.30); pinta(pl,AR[1]); pinta(pl&(dt<=2),AR[2]); pinta(tierra&(dt==6)&(r30*.6+r9*.4>.30)&((xx+yy)%2==0),AR[1]); pinta(tierra&(dt<=1)&~pl,HI[0]); pinta(pl&(azar>.965),AR[0])
# suelos distintos
BOSQUE=[[(66,146),(100,134),(150,138),(192,150),(196,188),(166,204),(110,202),(70,192)]]
MONTE=[[(172,56),(214,38),(270,30),(316,46),(352,78),(350,130),(300,146),(240,150),(190,146),(172,122)]]
NIEVE=[[(20,36),(56,20),(88,26),(92,62),(80,110),(74,160),(68,198),(40,214),(20,170)]]
bos=mancha(BOSQUE,7,71)&tierra; mon=mancha(MONTE,9,81)&tierra&(dt>4); nie=mancha(NIEVE,8,91)&tierra&(dt>3)
pinta(bos,'#3f8c34'); pinta(bos&(n>.52),'#4c9c3c'); pinta(bos&(n<.36),'#347a30')
TI=['#a87a4c','#c4975f','#d9b27a','#eacb95']; pinta(mon,TI[2]); pinta(mon&(n>.58),TI[3]); pinta(mon&(n<.40),TI[1]); pinta(mon&(azar>.985),TI[0])
RO=['#8d86a0','#a9a3ba','#c3bed0','#dcd8e6']; pinta(nie,RO[1]); pinta(nie&(n>.55),RO[2]); pinta(nie&(n<.40),RO[0])
borde=lambda m: m&~(np.roll(m,1,0)&np.roll(m,-1,0)&np.roll(m,1,1)&np.roll(m,-1,1))
pinta(borde(mon)&(azar>.2),TI[0]); pinta(borde(nie)&(azar>.2),'#766f8c')

# ---------- Caminos ----------
def curva(ps,k=10):   # línea suave que pasa por todos los puntos
    if len(ps)<3: ps=[ps[0],((ps[0][0]+ps[-1][0])/2,(ps[0][1]+ps[-1][1])/2),ps[-1]]
    P=[ps[0]]+list(ps)+[ps[-1]]; R=[]
    for i in range(1,len(P)-2):
        a,b,c,d=P[i-1],P[i],P[i+1],P[i+2]
        for t in range(k):
            t/=k; R.append(tuple(.5*((2*b[q])+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t**3) for q in (0,1)))
    return R+[ps[-1]]
CAM={k:curva([N[k.split('-')[0]],*v,N[k.split('-')[1]]]) for k,v in C.items()}
tierras=[CAM[k] for k in C if k!='paleta-canela']; cam=mancha(tierras,1.6,101,8); fuera=mancha(tierras,1.6,101,11)
for x,y in N.values():
    d=((xx-x)/10.5)**2+((yy-y-1)/7.2)**2; cam|=d<=1; fuera|=((xx-x)/12.2)**2+((yy-y-1)/8.8)**2<=1
rio=mancha(RIO,3,51,19)
PC=['#b98d50','#dcbb7e','#efd79e','#f8e8bd']; ca=cam&tierra; pinta(fuera&tierra&~cam,PC[0]); pinta(ca,PC[2]); pinta(ca&(r9>.62),PC[3]); pinta(ca&(azar>.94),PC[1])
s=L(W,H); s.im=Image.fromarray(A).convert('RGBA'); s.p=s.im.load()

def puente(x0,y0,x1,y1,v=True):   # tablones
    for y in range(y0,y1):
        for x in range(x0,x1):
            a=(y-y0) if v else (x-x0); b=(x-x0) if v else (y-y0); n_=(x1-x0) if v else (y1-y0)
            s.px(x,y,'#5e3a26' if b in (0,n_-1) else '#f0c98a' if b in (1,n_-2) and a%6==0 else '#8a5a36' if a%4==3 else '#d9a869' if a%4==0 else '#c08c52')
# ---------- Colocar: de atrás hacia delante ----------
COSAS=[]; EDIF=[]   # (pie, dibujo, x centro)
def pon(o,x,y,som=True): COSAS.append((y,o,x,som))
libre=lambda x,y,m=8: not any(((x-a)/(m+6))**2+((y-b)/(m+2))**2<1 for a,b in N.values())
lejoscam=lejos(~fuera,16)   # a cuántos píxeles queda el camino más cercano
def cabe(x,y,m,med=6): return 0<=x<W and 0<=y<H and tierra[y,x] and dt[y,x]>=4 and lejoscam[y,x]>=min(16,med)
# montañas entre Plateada y Celeste
for x,y,w,h in ((190,72,30,26),(214,58,38,32),(312,58,38,34),(336,74,28,24),(212,88,26,20),(322,90,26,18),(192,142,26,18),(218,150,30,20),(248,144,26,20),(278,150,30,22),(308,146,26,18),(334,136,22,16)): pon(monte(w,h,x),x,y)
pon(cueva(),262,74)
# la meseta, nevada
for x,y,w,h in ((34,96,28,28),(84,84,28,28),(30,132,26,24),(74,124,24,22),(30,172,26,24),(72,166,22,20),(34,206,20,16),(24,62,22,22),(90,48,24,22)): pon(monte(w,h,x+y,NV[:1]+['#6a6488','#8a86a6','#aeabc6','#cfcde0','#efeefa'],.42),x,y)
# lugares
def gr(*L_):
    for o,x,y in L_: pon(o,x,y); EDIF.append((x,y,o.w,o.h))
X=lambda k,dx,dy: (N[k][0]+dx,N[k][1]+dy)
gr((casa(ROJO,24,.3),*X('paleta',-26,-6)),(casa(CREMA,24,.7),*X('paleta',25,-8)),(lab(),*X('paleta',30,24)))
gr((casa(VERD,22,.5),*X('verde',-28,-12)),(gimnasio(VERD,('#8d7a5a','#d9c48e'),False),*X('verde',30,-6)),(tienda(AZUL),*X('verde',-30,33)),(casa(VERD,24,.6),*X('verde',30,23)))
gr((gimnasio(GRIS,('#9a7a4c','#e8cf94')),*X('plateada',-30,-4)),(casa(GRIS,24,.5),*X('plateada',26,-8)),(tienda(AZUL),*X('plateada',31,34)),(casa(GRIS,20,.5),*X('plateada',-30,21)))
gr((gimnasio(CIAN,('#2f83ea','#a9e4ff')),*X('celeste',32,-5)),(casa(CIAN,24,.5),*X('celeste',-28,-8)),(tienda(AZUL),*X('celeste',-31,34)),(casa(CIAN,22,.4),*X('celeste',31,22)))
gr((casa(ROSA,24,.5),*X('ruta25',30,-2)))
gr((torre(20,46,AMAR,7),*X('azafran',-32,0)),(torre(24,56,GRIS,9),*X('azafran',30,-4)),(gimnasio(AMAR,('#ee4a80','#ffc0d6')),*X('azafran',-4,-10)),(casa(AMAR,24,.5),*X('azafran',30,24)),(casa(AMAR,22,.5),*X('azafran',-30,24)))
gr((torre(38,40,VERD,6),*X('azulona',-28,-4)),(gimnasio(VERD,('#44a62d','#c8f29a')),*X('azulona',30,-4)),(casa(VERD,24,.5),*X('azulona',-26,23)),(casa(VERD,22,.4),*X('azulona',28,23)))
gr((torre(24,54,MORA,7),*X('lavanda',28,0)),(casa(MORA,24,.5),*X('lavanda',-28,-4)),(casa(MORA,22,.5),*X('lavanda',-28,24)),(casa(MORA,22,.5),*X('lavanda',30,24)))
gr((gimnasio(NARA,('#f2b90f','#fff2a8')),*X('carmin',-32,-4)),(casa(NARA,24,.5),*X('carmin',28,-6)),(casa(NARA,24,.4),*X('carmin',34,18)))
gr((gimnasio(ROSA,('#9346cc','#e0b2ff')),*X('fucsia',30,-6)),(casa(ROSA,24,.5),*X('fucsia',-28,-8)),(casa(ROSA,22,.5),*X('fucsia',-30,22)),(casa(ROSA,22,.5),*X('fucsia',30,22)))
gr((monte(34,28,9,['#4a2c30','#6d3c3a','#935046','#b56c55','#d38f6c','#f0b98c']),118,482),(casa(ROJO,20,.5),152,488))
gr((gimnasio(ROJO,('#ffcb3d','#fff3b8')),58,50))
# el bosque
r=random.Random(5); P_=[]
for y in range(136,212,7):
    for x in range(62,204,9):
        a,b=x+r.randint(-2,2)+(y//7%2)*4,y+r.randint(-2,2)
        if 0<=b<H and bos[b,a] and lejoscam[min(H-1,b-2),a]>=7 and libre(a,b-3,11) and not any(abs(a-x_)<w_/2+7 and y_-h_-3<b<y_+19 for x_,y_,w_,h_ in EDIF): pon(arbol(r.randint(0,99),6.6+r.random()*1.2),a,b)
# hierba alta: en casillas de 8 x 7 junto a los caminos
HA={'o':'#3f9638','m':'#54b044','c':'#7ed058','l':'#b4ee7c'}
MATA=['..c...l.','.lm..cm.','cmo.lmo.','mmocmmoc','omommomm','oooooooo','.o.oo.o.']
alta=np.zeros((H,W),bool); TUF=[]
for x0,y0,c,f in ((146,332,4,4),(90,352,3,3),(142,366,3,2),(92,328,2,2),(146,212,4,3),(88,226,3,3),(146,238,3,2),(28,300,3,2),(74,302,3,2),(74,272,2,2),(178,114,4,3),(206,88,3,2),(302,112,5,2),(334,84,3,2),(410,48,4,2),(362,38,2,4),(440,44,5,2),(484,40,3,2),(410,150,3,3),(366,166,2,3)):
    for j in range(f):
        for i in range(c):
            x,y=x0+i*8+(j%2)*4,y0+j*6
            if (i in (0,c-1) and j in (0,f-1) and c>3 and f>3) or not(0<=x<W-8 and 0<=y<H-8) or not tierra[y+3,x+4] or dt[y+3,x+4]<5 or fuera[y:y+8,x:x+8].any(): continue
            TUF.append((x,y)); alta[y:y+7,x:x+8]=True
lejosalta=lejos(~alta,14)
# árboles sueltos por el resto
def bosquecillo(x0,y0,x1,y1,n_,sem,tipo=arbol,med=9):
    r=random.Random(sem); T_=[]
    for _ in range(n_*30):
        if len(T_)>=n_: break
        x,y=r.randint(x0,x1),r.randint(y0,y1)
        if cabe(x,y,0,med) and libre(x,y,24) and lejosalta[y,x]>=7 and lejosalta[max(0,y-9),x]>=5 and not any(abs(x-a)<w/2+9 and b-h-3<y<b+21 for a,b,w,h in EDIF) and not mon[y,x] and not nie[y,x] and not bos[y,x] and all((x-a)**2+((y-b)*1.4)**2>95 for a,b in T_): T_.append((x,y)); pon(tipo(r.randint(0,99)),x,y)
bosquecillo(82,318,184,446,30,1); bosquecillo(150,206,240,300,34,2); bosquecillo(66,210,112,282,16,3); bosquecillo(28,226,60,318,12,4,pino); bosquecillo(26,300,100,322,6,41)
bosquecillo(140,22,170,92,10,5,pino); bosquecillo(92,30,118,80,5,51,pino); bosquecillo(84,120,112,150,5,52,pino); bosquecillo(350,14,384,60,9,6,pino); bosquecillo(410,8,560,58,30,7,pino); bosquecillo(420,86,566,214,48,8); bosquecillo(240,150,380,214,34,9); bosquecillo(244,240,384,336,34,10); bosquecillo(414,236,560,330,34,11); bosquecillo(256,410,540,470,44,12); bosquecillo(500,330,560,420,16,13)
r=random.Random(21); FL=[]
for _ in range(9000):   # flores
    x,y=r.randint(6,W-7),r.randint(6,H-7)
    if dt[y,x]>6 and not fuera[y-3:y+4,x-3:x+4].any() and not mon[y,x] and not nie[y,x] and not bos[y,x] and not alta[y-2:y+3,x-2:x+3].any() and ruido_flor[y,x]>.62 and all(abs(x-a)+abs(y-b)>6 for a,b in FL):
        FL.append((x,y)); c_=r.choice(['#ffffff','#ffe05a','#ff9ab8','#ffffff','#c9a4ff'])
        for a,b in ((0,-1),(-1,0),(1,0),(0,1)): s.px(x+a,y+b,c_)
        s.px(x,y,'#f2a02c' if c_!='#ffe05a' else '#e07a2a'); s.px(x+1,y+2,'#4c9a34'); s.px(x-1,y+2,'#4c9a34')
ROC=['#5b5468','#8d86a0','#b9b3c8','#e3deee']
def roca(w,h):
    o=L(w+2,h+2); o.circ(w/2+1,h/2+1.5,w/2,lambda dx,dy,d: tono(ROC,.62-(dx+dy*1.4)/w) if abs(dy)<h/2 else None); return contorno(o)
for x,y,w,h in ((176,92,9,7),(236,122,10,8),(288,118,9,7),(344,112,8,6),(214,128,7,6),(300,96,8,6),(44,304,8,6)): pon(roca(w,h),x,y)
def valla(x,y,n_):
    o=L(n_*7+3,9)
    for k_ in range(n_+1): o.r(k_*7,1,3,8,'#fff6de'); o.r(k_*7+2,1,1,8,'#c9b18a'); o.r(k_*7,0,2,1,'#fffdf4')
    o.r(1,3,n_*7,1,'#fff6de'); o.r(1,6,n_*7,1,'#dcc69c'); return contorno(o,'#6e5a48')
for x,y,n_ in ((160,366,2),): 
    if n_: pon(valla(x,y,n_),x,y)
for x,y in sorted(TUF,key=lambda t:t[1]):
    for j,f in enumerate(MATA):
        for i,c_ in enumerate(f):
            if c_!='.': s.px(x+i,y+j,HA[c_])
COSAS.sort(key=lambda t:t[0])
for y,o,x,som in COSAS:
    if som:
        w=o.w*.5
        for j in range(-2,4):
            m=w*math.sqrt(max(0,1-(j/4)**2))
            for i in range(int(x-m)+2,int(x+m)+4):
                if 0<=i<W and 0<=y+j<H and tierra[y+j,i]: a=s.p[i,y+j]; s.p[i,y+j]=tuple(int(v*.78) for v in a[:3])+(255,)
for y,o,x,som in COSAS: s.pega(o,round(x-o.w/2),round(y-o.h+1))
puente(390,63,403,87); puente(247,340,260,414)
# ---------- Guardar ----------
im=s.im.convert('RGB'); col=im.getcolors(1<<20); print(len(col),'colores')
if len(col)>256:   # caben 256: los más raros pasan al más parecido
    col.sort(reverse=True); fijos=[c for _,c in col[:236]]+[H(c)[:3] for c in ('#5aa6d8','#c6efff','#8cc6ea','#ffe9a0')]; F=np.array(list(dict.fromkeys(fijos)),dtype=int); B=np.array(im).reshape(-1,3).astype(int); u,inv=np.unique(B,axis=0,return_inverse=True)
    cerca=F[((u[:,None,:]-F[None])**2*np.array([2,4,3])).sum(2).argmin(1)]; im=Image.fromarray(cerca[inv.reshape(-1)].reshape(H,W,3).astype(np.uint8))
im=im.quantize(256,dither=Image.Dither.NONE); sal=os.path.join(IMG,'aventura','kanto.png'); im.save(sal,optimize=True); print(os.path.getsize(sal),'bytes')
def simple(L_):   # la curva, con los puntos justos
    R=[L_[0]]
    for a in L_[1:-1]:
        if math.hypot(a[0]-R[-1][0],a[1]-R[-1][1])>=6: R.append(a)
    return [[round(x),round(y)] for x,y in R+[L_[-1]]]
# Las ventanas (de noche se encienden) y qué casillas de 8 x 8 son todo mar, leídas del dibujo ya acabado: el juego no puede mirar los píxeles de una imagen si se abre con doble clic
fin=np.array(im.convert('RGB')).astype(int); clave=fin[:,:,0]<<16|fin[:,:,1]<<8|fin[:,:,2]
from scipy.ndimage import label,find_objects
ven=[[int(b.start),int(a.start),int(b.stop-b.start),int(a.stop-a.start)] for a,b in find_objects(label(np.isin(clave,[0x5aa6d8,0xc6efff,0x8cc6ea,0xffe9a0]))[0])]; ven=[v for v in ven if 2<=v[2]<=14 and 2<=v[3]<=14]
agua=np.isin(clave,[0x2f8fd4,0x3a9ddf,0x55b3ea,0x86d3f4,0xc4eefb,0xf2fdff]); filas=[]
for y in range(0,H,8):
    b=''.join('1' if agua[y:y+8,x:x+8].all() else '0' for x in range(0,W,8)); b+='0'*(-len(b)%4); filas.append(''.join('%x'%int(b[i:i+4],2) for i in range(0,len(b),4)))
print(len(ven),'ventanas',sum(bin(int(f,16)).count('1') for f in filas),'casillas de mar')
js='// DÓNDE ESTÁ CADA COSA EN EL MAPA DE KANTO (img/aventura/kanto.png). Generado por docs/dibujos/kanto.py: no se cambia a mano.\n//  · nodos: [x, y] de cada lugar, en píxeles del dibujo · caminos: por dónde se anda de uno a otro · ventanas: [x, y, ancho, alto]\n//  · mar: una fila de casillas de 8 x 8 por texto, en hexadecimal: 1 = todo agua\n// Ya están los lugares que faltan por hacer: basta con añadirlos en regiones.js con el mismo nombre.\nconst MAPAS={kanto:'+json.dumps({'img':'img/aventura/kanto.png','w':W,'h':H,'nodos':{k:list(v) for k,v in N.items()},'caminos':{k:simple(CAM[k]) for k in C},'ventanas':ven,'mar':filas},separators=(',',':'))+'};\n'
open(os.path.join(IMG,'..','js','aventura','mapa-kanto.js'),'w').write(js)
