# Los sellos del modo Idle: un paisaje pequeño por cada zona de Kanto. Deja img/idle/sellos.png y js/idle/sellos-datos.js (qué sello es cada uno, por el id de la zona en kanto.js).
# Uso: python3 docs/dibujos/sellos.py   (necesita Pillow). Una zona nueva: su función en ZONAS, con el mismo id. Cada dibujo mide 72 × 50; el borde dentado lo pone el programa.
from px import *
from piezas import *
import math,random
W,H=72,50
# ---------- Cielos, suelos y agua ----------
DIA=['#63b8f0','#86cdf7','#aee0fb','#d8f3ff']; ALBA=['#86c5ee','#b9dcf2','#f6e3cb','#ffd2a2']; OCASO=['#5b4f9a','#a05e9f','#ea8886','#ffbd7c','#ffe2a0']; NOCHE=['#141a44','#1f2a62','#2e3c82','#45569e']
GRISES=['#5d6a86','#7b88a2','#9fabbf','#c6cfda']; FRIO=['#7cb4e4','#a3cff0','#c9e6f8','#ecf9ff']; ROJIZO=['#431a30','#7a2436','#b93c36','#ea7440','#ffb35c']
def franjas(o,y0,y1,C):
    n=len(C); a=(y1-y0)/n
    for i,c in enumerate(C):
        y=round(y0+a*i); o.r(0,y,W,round(y0+a*(i+1))-y,c)
        if i:
            for x in range(i%2,W,2): o.px(x,y-1,c)
def sol(o,x,y,r=4,c='#fffbe0',h='#ffe58a'): o.circ(x,y,r+2,lambda a,b,d: h if (int(a+x)+int(b+y))%2 else None); o.circ(x,y,r,c)
def luna(o,x,y,r=5,c='#fff6d0',s='#ead9a4'): o.circ(x,y,r,lambda a,b,d: s if a+b>r*.7 or math.hypot(a+r*.3,b-r*.2)<r*.22 or math.hypot(a-r*.2,b+r*.4)<r*.18 else c)
def estrellas(o,n,y1,sem):
    r=random.Random(sem)
    for _ in range(n): o.px(r.randrange(W),r.randrange(y1),'#ffffff' if r.random()<.4 else '#a9b6ee')
def nube(o,x,y,w,c='#ffffff',s='#d3e6f6'):
    for j,(a,b) in enumerate(((.30,.70),(.12,.86),(0,1),(.06,.94))): o.r(x+w*a,y+j,w*(b-a),1,c if j<3 else s)
def perfil(amp,sem,f=1.0,pico=False):
    r=random.Random(sem); F=[(q*f*(1+r.random()*.3),r.random()*6.3) for q in (.055,.13,.24)]
    def h(x):
        v=0
        for i,(a,b) in enumerate(F): u=x*a+b; v+=((abs(((u/math.pi)%2)-1)*2-1) if pico else math.sin(u))/(i+1.3)
        return amp*(.62+.36*v)
    return h
def lomas(o,y,amp,C,sem,f=1.0,hasta=None):   # C = [sombra, color, luz]
    h=perfil(amp,sem,f)
    for x in range(W):
        a=round(y-h(x))
        for j in range(a,hasta or H): o.px(x,j,C[2] if j==a else C[0] if (x*3+j*5)%11==0 and j>a+2 else C[1])
def sierra(o,y,amp,C,sem,f=1.0,nieve=0):   # montes a lo lejos: la cara de la izquierda, a la luz
    h=perfil(amp,sem,f,True)
    for x in range(W):
        a=round(y-h(x)); s=h(x+1)-h(x-1)
        for j in range(a,H): o.px(x,j,('#ffffff' if s>0 else '#cfd9ee') if nieve and j<a+nieve+(x%3) else C[2] if s>0 and j<a+9+(x*5)%7 else C[0] if s<0 and j<a+9+(x*3)%7 else C[1])
def suelo(o,y,C,sem,n=46,M=None):   # M = motas
    franjas(o,y,H,C); r=random.Random(sem); M=M or [mez(C[0],'#ffffff',.35),mez(C[-1],'#000000',.18)]
    for _ in range(n): j=y+1+int((H-y-1)*r.random()**.8); o.r(r.randrange(W),j,1+int(r.random()*3*(j-y)/(H-y)),1,M[int(r.random()*len(M))])
PRADO=['#a5e06c','#8fd45c','#7bc64f','#68b544']; ARENA=['#f3e0a8','#ead294','#dfc381','#d2b26f']; TIERRA=['#dcbc88','#cfab74','#c19a63','#b18853']
def senda(o,P,a0,a1,C=('#f4e2b4','#e0c68c','#b9975c')):   # camino: de lejos (a0 de ancho) a cerca (a1)
    L_=[]
    for (x0,y0),(x1,y1) in zip(P,P[1:]):
        for j in range(int(y0),int(y1)): t=(j-y0)/(y1-y0); t=t*t*(3-2*t); L_.append((j,x0+(x1-x0)*t))
    for j,x in L_:
        t=(j-P[0][1])/max(1,P[-1][1]-P[0][1]); m=(a0+(a1-a0)*t)/2
        for i in range(int(x-m),int(x+m)+1): o.px(i,j,C[2] if i==int(x+m) else C[0] if i<x+m*.3 else C[1])
def agua(o,y0,y1,C,sem,n=16,c='#dff6ff'):
    franjas(o,y0,y1,C); r=random.Random(sem)
    for _ in range(n): j=y0+1+int((y1-y0-1)*r.random()); o.r(r.randrange(W),j,2+int(r.random()*4*(j-y0+3)/(y1-y0+3)),1,c)
MAR=['#8fd8f2','#58b8e8','#3a9ddb','#2a82c4']
def flores(o,y,n,sem,C=('#ff8fb0','#fff3a0','#ffffff')):
    r=random.Random(sem)
    for _ in range(n): x,j=r.randrange(W),y+r.randrange(H-y); o.px(x,j,C[r.randrange(len(C))]); o.px(x,j+1,'#4c9a3a')
def hierbas(o,y,L_,c='#3f8f34',d='#b2ea78'):
    for x in L_: o.px(x,y,d); o.px(x-1,y+1,c); o.px(x+1,y+1,c); o.px(x,y+1,c); o.px(x-2,y,c); o.px(x+2,y,c)
def valla(o,x,y,w,c='#fff6de',s='#a98a62'):
    o.r(x,y+2,w,1,c); o.r(x,y+5,w,1,c); o.r(x,y+3,w,1,s)
    for i in range(x,x+w,5): o.r(i,y,2,8,c); o.r(i+1,y+1,1,7,s)
def boca(o,cx,y,w,h,C=('#1a1026','#2c1d3a','#4a3558')):   # entrada de una cueva, con los pies en y
    for j in range(h):
        m=w/2*math.sqrt(max(0,1-max(0,(h*.55-j)/(h*.55))**2)) if j<h*.55 else w/2
        for i in range(int(cx-m)-1,int(cx+m)+2): o.px(i,y-h+j,C[2] if i<cx-m+1 or i>cx+m-1 or j==0 else C[0] if j<h*.6 else C[1])
def bruma(o,y0,y1,c,p=2):
    for j in range(y0,y1):
        for x in range(W):
            if (x+j*(3 if p>2 else 1))%p==0: o.px(x,j,c)
CUEVA=['#241a3a','#332650','#453566','#5a4880']
def interior(o,sem,C=CUEVA,y=30,S=('#6c5a92','#5f4e85','#524276','#463867')):
    franjas(o,0,y,C[:3]); sierra(o,y+3,15,[C[0],C[1],C[2]],sem,1.4); suelo(o,y,list(S),sem,34)
    r=random.Random(sem+1)
    for _ in range(6):
        x,h=r.randrange(W),5+r.randrange(9)
        for j in range(h):
            m=(1-j/h)*3
            for i in range(int(x-m),int(x+m)+1): o.px(i,j,C[3] if i<x-m*.2 else C[0])
def edificio(o,x,y,w,h,P,v='#ffe9a0',a='#8cc6ea',az=True,sem=1):   # bloque con ventanas, con los pies en y
    r=random.Random(sem+x); o.r(x-1,y-h-1,w+2,h+1,O)
    for j in range(h):
        for i in range(w): o.px(x+i,y-h+j,P[3] if i<w*.35 else P[2] if i<w*.75 else P[1])
    if az: o.r(x,y-h,w,1,P[4] if len(P)>4 else P[3])
    for j in range(y-h+3,y-2,4):
        for i in range(x+1,x+w-2,4): o.r(i,j,2,2,v if r.random()<.55 else a)

ZONAS={}
def zona(f): ZONAS[f.__name__.rstrip('_')]=f; return f

@zona
def ruta1(o):   # sale el sol en el camino que deja el pueblo
    franjas(o,0,28,ALBA); sol(o,54,17,5); nube(o,8,7,17); nube(o,34,4,11); lomas(o,29,11,['#7dbf98','#95d0a6','#b8e6bd'],3); lomas(o,32,7,['#5fa964','#76c071','#a0dc86'],9)
    suelo(o,29,PRADO,4); senda(o,[(44,29),(36,35),(30,42),(38,50)],2,15); o.pega(casa(ROJO,20,.5,True,8,9),4,13); o.pega(arbol(5,7),54,17); o.pega(arbol(8,5.5),45,18); hierbas(o,41,[9,15,58,64,61]); hierbas(o,46,[6,12,62]); flores(o,37,8,3)
@zona
def ruta22(o):   # el paso hacia la Liga, entre riscos
    franjas(o,0,30,DIA); nube(o,44,5,18); sierra(o,31,24,['#8d86a8','#a59fbe','#c9c5da'],5,.9,3); suelo(o,29,PRADO,6)
    o.pega(monte(34,30,7),-10,8); o.pega(monte(30,26,3),49,12); o.r(27,17,18,14,O); o.r(28,18,16,13,'#e9dcc0'); o.r(28,18,16,2,'#fffaf0'); o.r(40,20,4,11,'#bfa98a'); boca(o,36,31,8,9); o.r(25,14,22,4,O); o.r(26,15,20,2,'#d8574a'); o.r(26,15,20,1,'#f59a86')
    senda(o,[(36,31),(33,38),(38,50)],6,20); hierbas(o,42,[8,14,60,66]); hierbas(o,47,[11,57,63])
@zona
def ruta2(o):   # la linde del bosque
    franjas(o,0,26,DIA); nube(o,6,5,16); nube(o,50,8,14); lomas(o,27,9,['#62ad7c','#74bc86','#9ad8a0'],14)
    for x,s in ((-5,1),(7,2),(18,3),(44,5),(55,6),(65,4)): o.pega(arbol(s,7.5),x,9)
    suelo(o,29,PRADO,8); senda(o,[(36,27),(40,34),(33,42),(30,50)],5,16); valla(o,0,34,20); valla(o,52,38,20); hierbas(o,45,[6,12,18,52,58,64]); flores(o,32,7,6)
@zona
def bosque(o):   # árboles muy juntos y rayos de luz
    franjas(o,0,34,['#123a22','#1a4d2b','#276537','#3b8246'])
    for x,s in ((-6,1),(6,4),(17,7),(30,2),(42,9),(53,3),(64,6)): o.pega(arbol(s,8,['#123a22','#1a5230','#256a3a','#338246','#4c9c54','#74ba6c']),x,7+s%3)
    suelo(o,33,['#5fae48','#519c40','#458b38','#397a30'],3)
    for k,x in enumerate((16,30,47)):
        for j in range(38):
            for i in range(5+k): 
                X=int(x-j*.42+i); 
                if 0<=X<W and (X+j)%2==0: o.px(X,j,mez(X_(o,X,j),'#fff6c0',.45))
    for x0,w in ((2,9),(58,11)):
        for j in range(50):
            for i in range(w): o.px(x0+i+(1 if j>44 and i==0 else 0),j,'#3a2418' if i>w*.7 else '#5f3d2a' if i>w*.3 else '#8a5e3e')
    senda(o,[(38,34),(34,41),(40,50)],4,15,('#c9a870','#a98a56','#6d5a34')); hierbas(o,43,[16,22,51],'#2c6a2a','#8fd05c'); hierbas(o,47,[20,54,49],'#2c6a2a','#8fd05c')
def X_(o,x,y): p=o.p[x,y]; return '#%02x%02x%02x'%p[:3]
@zona
def ruta3(o):   # cuestas de piedra
    franjas(o,0,28,DIA); nube(o,28,4,20); sierra(o,30,22,['#94705c','#b38f72','#e0c69a'],21,.8); suelo(o,28,TIERRA,5)
    o.pega(monte(40,26,9),40,9)
    for y,a,b in ((30,0,46),(37,18,72),(44,0,40)):
        o.r(a,y,b-a,1,'#f6e2b4'); o.r(a,y+1,b-a,3,'#9a7448'); o.r(a,y+4,b-a,1,'#7b5836')
        for x in range(a+3,b,6): o.r(x,y+1,1,3,'#7b5836')
    o.pega(pino(3,19),6,11); o.pega(pino(6,15),17,16); hierbas(o,42,[52,58],'#6a9a3a','#c6e884'); hierbas(o,35,[10],'#6a9a3a','#c6e884')
@zona
def mtmoon(o):   # la luna llena detrás del monte
    franjas(o,0,40,NOCHE); estrellas(o,34,26,2); luna(o,48,14,11); o.pega(monte(66,38,5,['#1c1a3c','#2a2854','#3c3a70','#55548e','#7a7ab2','#b0b2dc']),2,2)
    suelo(o,39,['#3a4a72','#334166','#2c395a'],4,20,['#56689a','#232e4c']); boca(o,34,42,15,15,('#0d0a1c','#1a1430','#8f93c8')); senda(o,[(34,42),(32,50)],11,18,('#7a86b4','#5f6c9a','#3c4870'))
    for x,y in ((20,24),(46,30),(28,16)): o.px(x,y,'#ffffff'); o.px(x-1,y,'#c0b6ff'); o.px(x+1,y,'#c0b6ff'); o.px(x,y-1,'#c0b6ff'); o.px(x,y+1,'#c0b6ff')
@zona
def ruta4(o):   # bajando del monte, la ciudad junto al agua
    franjas(o,0,27,OCASO); sol(o,18,18,5,'#fff6c8','#ffd884'); agua(o,25,33,['#f2a98e','#c07fa0','#8a6cae'],3,12,'#ffe7b8')
    for x,w,h in ((34,6,9),(41,5,13),(47,7,8),(55,5,11)): edificio(o,x,29,w,h,['#3f3a72','#54508c','#6e6aa8','#8d88c4'],'#ffe48a','#c9c2ee',False,4)
    suelo(o,31,['#c9a06a','#b98e5c','#a67b4e','#8f6742'],7); o.pega(monte(38,34,11,['#3c2a44','#563a54','#744d60','#946470','#bd8880','#ecb890']),46,14); o.pega(monte(26,18,4,['#3c2a44','#563a54','#744d60','#946470','#bd8880','#ecb890']),-9,20)
    senda(o,[(30,32),(36,38),(26,44),(22,50)],3,14,('#f6d6a0','#d8ae78','#9a7048')); hierbas(o,45,[8,40,46],'#7a6a34','#d8c86a')
@zona
def ruta24(o):   # el puente dorado
    franjas(o,0,22,DIA); nube(o,4,4,15); nube(o,52,7,16); lomas(o,24,10,['#62ad7c','#74bc86','#9ad8a0'],22); agua(o,22,50,MAR,5,22)
    for x,y,s in ((-6,13,2),(60,12,4),(66,20,7)): o.pega(arbol(s,7),x,y)
    for j in range(20,50):   # puente, de frente
        t=(j-20)/30; m=4+t*15; cx=36
        for i in range(int(cx-m),int(cx+m)+1): o.px(i,j,'#ffcf4a' if int((j-20)*(1.6-t))%4 else '#c98a24')
        for a in (int(cx-m)-1,int(cx+m)+1): o.px(a,j,'#8a5a18')
        for a in (int(cx-m),int(cx+m)): o.px(a,j,'#fff0a8')
    for k in range(5):
        y=22+k*k*1.35+k*1.6; m=4+(y-20)/2; h=3+k*1.5
        for a in (36-m-1,36+m): o.r(a,y-h,2,h+1,'#fff0a8'); o.r(a+1,y-h+1,1,h,'#c98a24')
@zona
def ruta5(o):   # prado en flor y la caseta del camino
    franjas(o,0,27,DIA); sol(o,12,9,4); nube(o,40,6,20); lomas(o,29,10,['#8fcf8a','#a4dc98','#c6efb0'],31); suelo(o,28,['#b4e878','#a0dd66','#8ccf57','#77be4a'],6)
    o.pega(casa(AZUL,24,.5,False,9,9),40,11); senda(o,[(53,32),(44,38),(30,44),(24,50)],5,14); flores(o,31,40,8,('#ff8fb0','#ffd84a','#ffffff','#c79bff')); o.pega(arbol(11,7),6,14); o.pega(arbol(6,5.5),18,18)
@zona
def diglett(o):   # túneles de tierra con montoncitos
    C=['#2f1f1a','#4a3026','#6a4634','#8a6046']; interior(o,8,C,28,('#a87a54','#98693f','#875c38','#744d2f')); o.circ(37,22,10,lambda a,b,d: '#fff3c4' if d<7 else '#f2cf8a' if d<8.6 else '#c99a5c')
    franjas_=[(14,40,7),(54,42,8),(34,46,9)]
    for x,y,r in franjas_:
        for j in range(r):
            m=r*math.sqrt(max(0,1-((r-j)/r)**2))
            for i in range(int(x-m),int(x+m)+1): o.px(i,y-r+j+2,'#d9a877' if i<x-m*.2 else '#b07f54' if i<x+m*.5 else '#7d5335')
        o.r(x-r*.45,y-r*.62+1,r*.9,2,'#2a1812')
@zona
def puerto(o):   # un barco grande en el muelle
    franjas(o,0,28,DIA); nube(o,2,6,16); nube(o,54,3,14); agua(o,27,42,MAR,7,16)
    o.r(14,23,50,1,O); o.r(13,24,52,9,O)
    for j in range(9): a=j*.7; o.r(14+a,24+j,50-a*1.6,1,'#d84a4a' if j>6 else '#33548f' if j>1 else '#ffffff')
    for j,(x,w) in enumerate(((22,34),(25,28),(29,20))): y=19-j*5; o.r(x-1,y-1,w+2,6,O); o.r(x,y,w,5,'#fffaf0'); o.r(x+w*.7,y,w*.3,5,'#cfd6e2'); [o.r(q,y+1,2,2,'#4d9df2') for q in range(x+2,x+w-2,4)]
    for x in (33,42): o.r(x-1,1,6,8,O); o.r(x,2,4,7,'#f2c24a'); o.r(x,2,4,2,'#2a2140'); o.r(x,4,1,5,'#fff0a8')
    for k in range(3): nube(o,38+k*9,1+k%2,8-k,'#f4f8ff','#cbd8e8')
    for x in range(0,W): 
        for j in range(41,50): o.px(x,j,'#c99a64' if (x+(j-41)//3*5)%12 else '#8a6240')
    o.r(0,41,W,1,'#f0cf9a'); [o.r(x,37,4,7,'#8a6240') or o.r(x,37,4,1,'#f0cf9a') or o.r(x,38,1,6,'#c99a64') for x in (4,30,60)]
@zona
def ruta11(o):   # campos al atardecer
    franjas(o,0,28,OCASO); sol(o,36,24,7,'#fff8d0','#ffdc8c'); lomas(o,29,8,['#8a6a7c','#a27c84','#c89a8c'],41); suelo(o,28,['#e2c25c','#cfae50','#b99a48','#9c8440'],5)
    for k in range(7):   # surcos
        for j in range(30,50): x=36+(k-3)*(j-26)*1.1; o.px(int(x),j,'#8a7236'); o.px(int(x)+1,j,'#f6e08a')
    o.pega(arbol(3,8,['#3a3a2c','#56502e','#756a34','#98883c','#c0ac4e','#ecd878']),2,11); o.pega(arbol(9,6,['#3a3a2c','#56502e','#756a34','#98883c','#c0ac4e','#ecd878']),58,15); valla(o,0,38,24,'#f6dcae','#8a6240'); valla(o,50,38,24,'#f6dcae','#8a6240')
@zona
def ruta9(o):   # el río entre las peñas
    franjas(o,0,24,DIA); nube(o,20,5,18); sierra(o,27,20,['#94705c','#b38f72','#dcc096'],44,1.0); suelo(o,26,TIERRA,8); o.pega(monte(32,28,2),-6,4); o.pega(monte(34,32,14),46,2)
    for j in range(8,50):   # cascada y río
        t=max(0,(j-24)/26); m=3.5 if j<26 else 4+t*12; cx=36 if j<26 else 36-t*6
        for i in range(int(cx-m),int(cx+m)+1): o.px(i,j,('#e6f9ff' if (i*3+j)%5==0 else '#8fd8f2' if (i+j//3)%3 else '#58b8e8') if j<26 else ('#dff6ff' if (i*2+j*5)%17==0 else '#58b8e8' if i<cx else '#3a9ddb'))
    o.r(31,25,11,2,'#ffffff'); hierbas(o,40,[56,62],'#6a9a3a','#c6e884'); o.pega(pino(8,15),60,24); o.pega(pino(2,13),6,26)
@zona
def tunel(o):   # oscuridad y un farol
    interior(o,17,['#0f0c1e','#191430','#262044','#3a325e'],31,('#3f3763','#372f58','#2f284d','#272141'))
    for j in range(H):
        for i in range(W):
            d=math.hypot(i+.5-25,(j+.5-29)*1.1)
            if d<21 and ((i+j)%2==0 or d<14): o.px(i,j,mez(X_(o,i,j),'#ffcf6a',.55 if d<9 else .38 if d<14 else .24))
    o.r(24,16,2,24,'#5f3d2a'); o.r(21,19,8,1,O); o.r(21,20,8,9,O); o.r(22,21,6,7,'#ffe89a'); o.r(23,22,3,4,'#ffffff'); o.r(20,18,10,2,'#8a6240'); boca(o,57,33,12,13,('#06040e','#0d0a1c','#4a4170'))
    for x in (40,46,52): o.r(x,38+(x%3),5,2,'#8f7cc0'); o.r(x,40+(x%3),5,1,'#1e1836')
@zona
def torre(o):   # una torre entre la niebla
    franjas(o,0,40,['#2c1f52','#46316f','#6a4688','#98669c']); luna(o,14,11,6,'#f6e6ff','#d3b8ec'); estrellas(o,14,18,8); lomas(o,40,9,['#3a2a5a','#46346a','#5c4680'],5)
    for k,(w,h) in enumerate(((26,9),(22,9),(18,8),(14,8))):   # pisos, de abajo arriba
        y=42-k*8; x=40-w/2; o.r(x-1,y-h,w+2,h+1,O); 
        for i in range(w): o.r(x+i,y-h+1,1,h-1,'#b9a3d6' if i<w*.3 else '#937bb8' if i<w*.7 else '#6c5592')
        o.r(x-2,y-h-1,w+4,3,O); o.r(x-1,y-h,w+2,1,'#8a4a7c'); [o.r(q,y-h+4,2,3,'#ffd97a') for q in range(int(x)+3,int(x+w)-3,5)]
    o.r(38,4,4,5,O); o.r(39,2,2,6,'#8a4a7c'); suelo(o,42,['#54447a','#493a6c','#3d305c'],3,18,['#7a68a4','#2e2448'])
    for x,y in ((8,38),(19,42),(62,40),(56,45)): o.r(x-1,y-1,8,9,O); o.r(x,y,6,8,'#a99cc8'); o.r(x+4,y,2,8,'#7a6c9c'); o.r(x+1,y+2,3,1,'#5c4f80'); o.r(x+1,y+4,3,1,'#5c4f80')
    bruma(o,36,39,'#b79cd0',3); bruma(o,46,48,'#9a84bc',3)
@zona
def ruta8(o):   # campos con la ciudad al fondo
    franjas(o,0,28,DIA); nube(o,50,4,16); nube(o,6,10,12)
    for x,w,h in ((16,7,12),(24,6,18),(31,8,14),(40,6,22),(47,8,13),(56,6,9)): edificio(o,x,29,w,h,['#7d9cc4','#94b2d6','#abc6e4','#c3d9f0'],'#eaf6ff','#7ea4cc',False,6)
    suelo(o,28,PRADO,9); lomas(o,33,4,['#6fb04a','#84c45a','#b2e67c'],8,.8,38); senda(o,[(38,30),(44,36),(36,43),(40,50)],3,16); o.pega(arbol(7,7.5),-3,13); o.pega(arbol(2,6.5),58,17); hierbas(o,44,[10,16,22,58,64]); flores(o,38,8,2)
@zona
def ruta12(o):   # pasarelas de madera sobre el mar
    franjas(o,0,24,OCASO); sol(o,52,18,5,'#fff6c8','#ffd884'); agua(o,23,50,['#f4b494','#d08c9c','#8f74ae','#5c64ae','#4258a2'],12,26,'#ffe9c0')
    for j in range(24,50):
        if (j+1)%3: o.r(50-(j%2),j,5,1,'#ffe2a0')
    for j in range(26,50):
        t=(j-26)/24; x=24-t*16; w=7+t*19
        for i in range(int(x),int(x+w)): o.px(i,j,'#7d5335' if int((j-26)*(1.5-t*.8))%3==0 else '#c99a64' if i<x+w*.6 else '#a87c50')
    for y,x,h in ((28,22,8),(34,18,11),(42,12,14),(29,31,8),(36,31,11),(44,33,14)): o.r(x,y-h+4,2,h,'#8a6240'); o.r(x,y-h+4,2,1,'#f6dcae'); o.px(x+1,y-h+6,'#5f3d2a')
    o.pega(casa(NARA,18,.5,True,7,8),0,5)
@zona
def bicis(o):   # la cuesta abajo sobre el agua
    franjas(o,0,26,DIA); sol(o,58,9,4); nube(o,24,5,18); agua(o,24,50,MAR,14,18); lomas(o,26,6,['#62ad7c','#74bc86','#9ad8a0'],3,1,27)
    for j in range(10,50):
        t=(j-10)/40; y=j; x0=-6+t*6; x1=20+t*64
        for i in range(int(x0),int(x1)): 
            if i<W: o.px(i,y,'#b8bccb' if (i-int(x1*.5))%40 else '#8f94a8')
        o.px(int(x1),y,'#ffffff'); o.px(int(x1)+1,y,'#6d7288'); o.px(int(x1)+2,y,'#4f5468')
    for k in range(5): t=.12+k*.19; y=int(10+40*t); x=int(8+t*36); o.r(x,y,2+k,1+k//2,'#ffffff')
    for k in range(5): t=.1+k*.2; y=int(10+40*t); x=int(20+t*64); o.r(x,y-6-k,2,7+k,'#d8574a'); o.r(x,y-6-k,2,2,'#ffffff')
    bx,by=22,30   # una bici
    for cx in (bx-6,bx+6): o.circ(cx,by+5,4,lambda a,b,d: '#2a2140' if d>2.8 else '#dfe4f0' if (int(a*2)+int(b*2))%3==0 else None)
    for (x0,y0),(x1,y1) in (((bx-6,by+5),(bx-2,by-1)),((bx-2,by-1),(bx+5,by-1)),((bx+5,by-1),(bx,by+5)),((bx,by+5),(bx-2,by-1)),((bx-6,by+5),(bx,by+5)),((bx+4,by-4),(bx+6,by+5))):
        n=int(max(abs(x1-x0),abs(y1-y0))); [o.px(round(x0+(x1-x0)*k/n),round(y0+(y1-y0)*k/n),'#e5344a') for k in range(n+1)]
    o.r(bx-4,by-3,4,1,O); o.r(bx+2,by-5,4,1,O)
@zona
def safari(o):   # sabana con acacias
    franjas(o,0,27,['#7cc6e8','#a9dcea','#e6ecc8','#fbe0a0']); sol(o,16,14,5); sierra(o,28,9,['#b0a080','#c4b492','#dccfa8'],61,.7); suelo(o,27,['#ecd680','#dfc66c','#cfb35a','#ba9d4c'],5,60,['#fff0b0','#a58a3e'])
    def acacia(x,y,h,w): 
        o.r(x-1,y-h,2,h,'#6b4326'); [o.px(x+s*k,y-h+3-k,'#6b4326') for s in (-1,1) for k in range(4)]
        for j,(a,c) in enumerate(((.55,'#9ac04a'),(.85,'#7fa83e'),(1,'#688f36'),(.8,'#4c6e2c'))): o.r(x-w*a/2,y-h-4+j*1.4,w*a,2,c)
    acacia(48,34,15,26); acacia(64,31,10,16); acacia(12,32,9,15)
    for j in range(7):   # charca
        m=15*math.sqrt(max(0,1-((j-3.2)/3.8)**2)); o.r(26-m,40+j,2*m,1,'#8a7236' if j in (0,) else '#58b8e8' if j<4 else '#3a9ddb')
    o.r(20,42,6,1,'#dff6ff'); o.r(28,44,5,1,'#dff6ff'); hierbas(o,38,[44,50,58],'#8a7a34','#fff0a0'); hierbas(o,46,[46,54,62,4],'#8a7a34','#fff0a0')
@zona
def azafran(o):   # rascacielos
    franjas(o,0,46,['#f0a070','#f8bd80','#ffd898','#ffedc0']); nube(o,2,8,14,'#fff4dc','#f6cf9c')
    for x,w,h in ((0,8,18),(9,7,24),(50,8,22),(59,7,16),(66,8,26)): edificio(o,x,42,w,h,['#a8789a','#c090a8','#d8acb4','#ecc8c0'],'#fff6d8','#9a7098',False,3)
    for x,w,h,P in ((16,11,30,AZUL),(40,11,26,VERD),(56,10,20,ROJO)): edificio(o,x,44,w,h,P,'#ffe9a0','#dcefff',True,8)
    edificio(o,27,45,14,40,['#4f5a86','#7480b0','#9aa6d2','#c0cbee','#eef3ff'],'#ffe9a0','#5aa6d8',True,2); o.r(33,1,2,4,'#e5344a'); suelo(o,45,['#c9c3d2','#b5aec2'],2,10)
    for x in range(3,W,9): o.r(x,47,4,1,'#ffffff')
@zona
def central(o):   # la central, con tormenta
    franjas(o,0,37,['#1e2440','#2f3658','#474e74','#6c7292']); 
    for x,y,w in ((2,2,26),(30,0,30),(52,6,20)): nube(o,x,y,w,'#5b628a','#3d4468')
    for P in ([(50,5),(46,13),(50,13),(44,24)],[(15,7),(18,13),(14,13),(17,21)]):
        for (x0,y0),(x1,y1) in zip(P,P[1:]):
            n=max(abs(x1-x0),abs(y1-y0)); [(o.px(round(x0+(x1-x0)*k/n),round(y0+(y1-y0)*k/n),'#fff6a8'),o.px(round(x0+(x1-x0)*k/n)+1,round(y0+(y1-y0)*k/n),'#ffd23f')) for k in range(n+1)]
    lomas(o,36,5,['#2c3350','#38405e','#4c5576'],3); suelo(o,35,['#6b7288','#5d647a','#50566c','#434960'],6,26)
    o.r(21,23,32,15,O)
    for i in range(30): o.r(22+i,24,1,13,'#d9dee8' if i<10 else '#b3bacb' if i<22 else '#868ea4')
    o.r(21,21,32,3,O); o.r(22,22,30,1,'#f2c24a'); [o.r(x,27,4,4,'#ffe98a') for x in (25,32,39,46)]; o.r(34,32,6,6,'#3a415c')
    for x in (26,44): o.r(x-3,11,7,11,O); o.r(x-2,12,5,9,'#a9b2c8'); o.r(x-2,12,2,9,'#dfe5f0'); o.circ(x+.5,11,3.4,lambda a,b,d: O if d>2.5 else '#fff6a8')
    for x in (7,64):
        for k in range(20): m=k*.22; o.px(int(x-m),18+k,'#aab2c8'); o.px(int(x+m),18+k,'#7d86a0')
        for y in (21,26): o.r(x-4,y,9,1,'#c6cddd')
@zona
def mar(o):   # mar abierto
    franjas(o,0,20,DIA); sol(o,57,8,4); nube(o,8,5,20); nube(o,36,9,13); agua(o,19,50,['#a4e4f6','#6ec9ee','#45ace2','#2f8fd0','#2276b8'],9,28)
    for cx,w,y in ((20,17,21),): 
        for j in range(5): m=w*math.sqrt(1-((4-j)/5)**2)/2; o.r(cx-m,y-4+j,2*m,1,'#8fcf78' if j<2 else '#f3e0a8')
        o.r(cx-w/2-1,y+1,w+3,1,'#f2fdff')
    for y,a,f in ((31,2.2,.22),(40,3,.17)):   # olas con espuma
        for x in range(W):
            j=round(y+a*math.sin(x*f+y)); o.px(x,j,'#f6fdff'); o.px(x,j+1,'#c8effb'); o.px(x,j+2,'#8fd8f2' if x%2 else '#45ace2')
    for x,y in ((40,13),(47,16),(30,4)): o.px(x,y,'#4f5468'); o.px(x-1,y-1,'#4f5468'); o.px(x+1,y-1,'#4f5468'); o.px(x-2,y-1,'#4f5468'); o.px(x+2,y-1,'#4f5468')
@zona
def espuma(o):   # dos islas heladas
    franjas(o,0,28,FRIO); agua(o,26,50,['#bfe8f6','#86cbe8','#5aaedb','#3f92c6'],4,18,'#ffffff'); HI=['#5c83b8','#7fa6d2','#a5c9e8','#cbe6f7','#eafaff','#ffffff']
    o.pega(monte(34,27,6,HI),-1,4); o.pega(monte(40,31,13,HI),33,1); boca(o,50,33,10,10,('#1c3560','#2a4a7c','#ffffff'))
    for x in range(W): 
        j=32+round(1.2*math.sin(x*.3)); o.r(x,j,1,2,'#ffffff')
    for x,y,w in ((8,40,12),(34,44,15),(56,39,9)): o.r(x,y,w,2,'#ffffff'); o.r(x+1,y+2,w-2,2,'#a5c9e8')
    r=random.Random(5)
    for _ in range(26): o.px(r.randrange(W),r.randrange(H),'#ffffff')
@zona
def mansion(o):   # una mansión en ruinas junto al volcán
    franjas(o,0,38,ROJIZO); o.pega(monte(58,34,3,['#1e1020','#341a28','#502632','#74343a','#a04a40','#d8744a']),22,2); 
    for j in range(6): o.r(47-j*.3,1+j,8,1,'#ffe98a' if j<2 else '#ff9a3c')
    for k in range(18): o.px(50+(k*7%5)-2+k//4,7+k,'#ffb04a'); o.px(51+(k*7%5)-2+k//4,7+k,'#ff6a3a')
    suelo(o,37,['#5a3a38','#4c302f','#3e2728'],3,20,['#7d5148','#2a1a1c'])
    o.r(7,20,38,20,O)
    for i in range(36): o.r(8+i,21,1,18,'#c2a49a' if i<12 else '#9a7c78' if i<26 else '#70585c')
    for x0,w,h in ((8,10,6),(21,11,9),(35,9,4)):   # tejados rotos
        for j in range(h): m=int(j*.5); o.r(x0+h*.5-m,21-h+j,max(1,w-h+2*m),1,'#5b3f6a' if j%3 else '#3d2a4a')
    for x,y,c in ((11,25,'#ffb04a'),(18,25,'#241420'),(31,25,'#241420'),(38,25,'#ff8a3c'),(11,32,'#241420'),(38,32,'#241420')): o.r(x,y,4,5,c); o.r(x,y,4,1,'#4a343c')
    o.r(24,30,6,10,'#241420'); o.r(30,21,2,7,O); [o.px(x,y,O) for x,y in ((16,22),(17,23),(17,24),(18,25),(36,30),(35,31),(35,32),(34,33))]
    for x,w in ((0,14),(50,22)):
        for j in range(3): o.r(x,45+j,w,1,['#ffe98a','#ff9a3c','#d8402f'][j])
@zona
def fosil(o):   # el laboratorio de la isla
    franjas(o,0,26,DIA); nube(o,48,4,18); o.pega(monte(44,26,8),-4,3); [o.px(18+i,2-j,'#d9d3e6') for i in range(4) for j in range(2)]; suelo(o,27,ARENA,4); agua(o,44,50,MAR[1:],3,6); o.r(0,43,W,1,'#f6fdff'); o.pega(lab(),25,9)
    x,y=12,38   # una concha en espiral en la arena
    o.circ(x,y,6,lambda a,b,d: O if d>5 else ('#8a6a8c' if (math.atan2(b,a)/(2*math.pi)+d*.42)%1<.34 else '#e6c9b0' if a+b<2 else '#c9a48e')); o.pega(pino(5,15),62,19); senda(o,[(45,36),(43,43)],6,10)
@zona
def ruta21(o):   # canal con juncos
    franjas(o,0,22,ALBA); sol(o,36,16,4); lomas(o,23,7,['#62ad7c','#74bc86','#9ad8a0'],12); agua(o,21,50,MAR,8,22)
    for j in range(26,50): 
        t=(j-26)/24; a=10+t*10; 
        for i in range(0,int(a)): o.px(i,j,ARENA[min(3,int(t*4))] if i<a-1 else '#fff8dc')
        for i in range(int(W-8-t*14),W): o.px(i,j,ARENA[min(3,int(t*4))] if i>W-8-t*14+1 else '#fff8dc')
    r=random.Random(3)
    for x in (3,7,11,61,65,69,57):   # juncos
        b=44-abs(x-36)*.25+r.random()*6; h=14+r.random()*9
        for k in range(int(h)): o.px(x+round(math.sin(k*.18+x)*1.2),b-k,'#3f8f4c' if k<h*.7 else '#74c46a')
        o.r(x-1+round(math.sin(h*.18+x)*1.2),b-h-3,2,5,'#8a5a34')
    o.r(25,35,20,1,O); [o.r(25+j,36+j,20-2*j,1,'#a86f42' if j<3 else '#7a4a2c') for j in range(4)]; o.r(34,22,1,13,'#7a4a2c')   # una barca
    for j in range(11): o.r(36,23+j,j*.8,1,'#ffffff' if j<8 else '#dfe6f2')
@zona
def rocket(o):   # una guarida bajo tierra
    franjas(o,0,30,['#1b1d30','#262a42','#343a58'])
    for x in range(0,W,12): o.r(x,0,1,30,'#151728'); o.r(x+1,0,1,30,'#434a6c')
    for y in (4,5): o.r(0,y,W,1,'#e5344a' if y==4 else '#7d1f30')
    for j in range(30,50): 
        for i in range(W): o.px(i,j,'#4c5272' if (int((i-36)/(1+(j-30)*.13))//7+int((j-30)**.8*1.4)//3)%2 else '#5d6488')
    o.r(28,10,16,21,O); o.r(29,11,14,20,'#8a92b0'); o.r(35,11,2,20,O); o.r(29,11,14,1,'#c6cddd'); o.r(31,18,2,4,'#ffd23f'); o.r(39,18,2,4,'#ffd23f'); o.circ(36,7,2.4,'#ff5a5a'); o.px(35,6,'#ffd0c8')
    for x,y,c in ((4,34,13),(12,26,10),(54,36,14),(60,27,10)):   # cajas
        o.r(x-1,y-1,c+2,c*.8+2,O); o.r(x,y,c,c*.8,'#c99a64'); o.r(x,y,c,1,'#f0cf9a'); o.r(x+c*.7,y+1,c*.3,c*.8-1,'#9a7046'); [o.r(x,y+k,c,1,'#8a6240') for k in (3,7)]
    for k in range(3): o.r(33-k*2,34+k*5,6+k*4,2,'#ffe98a'); o.r(35-k,36+k*5,2+k*2,1,'#ffe98a')
@zona
def ruta23(o):   # las puertas de las medallas
    franjas(o,0,28,DIA); nube(o,6,4,18); sierra(o,30,25,['#7f7a9c','#9a95b4','#c9c5da'],71,.8,4); suelo(o,28,PRADO,7); agua(o,40,50,MAR,3,10); senda(o,[(36,28),(36,41)],9,16); o.r(26,40,20,10,'#c99a64'); [o.r(26,j,20,1,'#8a6240') for j in (42,45,48)]; o.r(25,40,1,10,O); o.r(46,40,1,10,O)
    for y,w,h in ((29,18,12),(39,34,20)):   # dos arcos, uno detrás de otro
        x=36-w/2; g=max(3,w//7)
        for a in (x,x+w-g): o.r(a-1,y-h,g+2,h+1,O); o.r(a,y-h+1,g,h-1,'#e9dcc0'); o.r(a+g-1,y-h+1,1,h-1,'#b39c7c')
        o.r(x-3,y-h-g,w+6,g+1,O); o.r(x-2,y-h-g+1,w+4,g-1,'#fffaf0'); o.r(x-2,y-h-1,w+4,1,'#c9b18a'); o.circ(36,y-h-g/2+.5,max(1.5,g*.7),lambda a,b,d: '#f2c24a' if a+b>0 else '#fff0a8')
    o.pega(pino(4,17),1,18); o.pega(pino(7,17),58,18)
@zona
def victoria(o):   # la gran escalera, con antorchas
    interior(o,29,['#1c1626','#2c2338','#40334e','#5a4868'],30,('#77647e','#6a5771','#5c4b63','#4d3e54')); o.circ(36,13,9,lambda a,b,d: '#fffbe0' if d<6 else '#ffe58a'); 
    for k in range(9):
        y=18+k*3.5; m=6+k*3.1; o.r(36-m,y,2*m,2,'#d8c6c0' if k%2 else '#e6d6ce'); o.r(36-m,y+2,2*m,2,'#8d7a86'); o.r(36-m-1,y,1,4,O); o.r(36+m,y,1,4,O)
    for x,y in ((12,22),(60,22),(5,34),(67,34)):
        for j in range(-8,9):
            for i in range(-8,9):
                if i*i+j*j<60 and (i+j)%2==0 and 0<=x+i<W and 0<=y+j<H: o.px(x+i,y+j,mez(X_(o,x+i,y+j),'#ff9a3c',.5))
        o.r(x-1,y+2,2,10,'#5f3d2a'); o.circ(x,y,2.6,lambda a,b,d: '#fff0a8' if d<1.4 else '#ff9a3c'); o.px(x-1,y-3,'#ff6a3a')
@zona
def celeste(o):   # cristales que brillan junto al agua
    interior(o,37,['#0d1630','#152448','#20386a','#305090'],28,('#2c5a94','#254e86','#1e4274','#183662')); agua(o,40,50,['#3f7cc4','#2f66ac','#255494'],3,10,'#a9e4ff')
    V=['#1f5aa8','#3a8fe0','#7cc8ff','#c8f0ff','#ffffff']
    for cx,y,h,w,inc in ((14,40,22,7,-.10),(21,41,15,5,.16),(8,42,13,5,-.2),(58,39,25,8,.06),(50,41,16,5,-.16),(65,42,15,5,.2),(36,34,11,4,0)):
        for j in range(h):
            m=w/2 if j<h-w else max(.5,(h-j)/2); X=cx+inc*j
            for i in range(int(X-m)-1,int(X+m)+2): o.px(i,y-j,O if i<X-m or i>X+m else V[4] if i<X-m*.35 else V[2] if i<X+m*.4 else V[1])
        o.px(int(cx+inc*h),y-h,O)
    r=random.Random(9)
    for _ in range(16): x,y=r.randrange(W),r.randrange(38); o.px(x,y,'#c8f0ff')
    o.r(10,45,14,1,'#c8f0ff'); o.r(50,46,16,1,'#c8f0ff'); o.r(30,43,12,1,'#7cc8ff')

# ---------- El papel del sello: borde dentado y una sombra debajo ----------
M=5; AN,AL=W+2*M,H+2*M+2
def sello(f):
    o=L(W,H,'#ffffff'); f(o); s=L(AN,AL); P='#fffdf4'; h=H+2*M
    def dentro(x,y):
        for c,n in ((x,AN),(y,h)):
            e=y if c is x else x; lim=h if c is x else AN; k=(c-2)%6
            if (e<1 or e>=lim-1) and k in (1,2,3): return False
            if (e<2 or e>=lim-2) and k==2: return False
        return True
    for y in range(h):
        for x in range(AN):
            if dentro(x,y): s.px(x,y+2,'#00000038')
    for y in range(h):
        for x in range(AN):
            if dentro(x,y): s.px(x,y,P)
    s.marco(M-1,M-1,W+2,H+2,'#d9d3c0'); s.pega(o,M,M); return s
if __name__=='__main__':
    import sys,json
    IDS='ruta1 ruta22 ruta2 bosque ruta3 mtmoon ruta4 ruta24 ruta5 diglett puerto ruta11 ruta9 tunel torre ruta8 ruta12 bicis safari azafran central mar espuma mansion fosil ruta21 rocket ruta23 victoria celeste'.split()
    COL=6; hoja=L(COL*AN,-(-len(IDS)//COL)*AL)
    for i,k in enumerate(IDS): hoja.pega(sello(ZONAS[k]),i%COL*AN,i//COL*AL)
    d=os.path.join(IMG,'idle'); os.makedirs(d,exist_ok=True); sal=os.path.join(d,'sellos.png'); hoja.im.save(sal,optimize=True)
    open(os.path.join(IMG,'..','js','idle','sellos-datos.js'),'w').write('// LOS SELLOS DEL CUADERNO: qué casilla de img/idle/sellos.png es cada zona. Generado por docs/dibujos/sellos.py: no se cambia a mano.\nconst SELLOS='+json.dumps({'an':AN,'al':AL,'col':COL,'ids':' '.join(IDS)},ensure_ascii=False)+';\n')
    print(hoja.im.size,os.path.getsize(sal),'bytes',len(IDS),'sellos')
    if len(sys.argv)>1: hoja.ve(sys.argv[1],3,'#f4f1e4')
