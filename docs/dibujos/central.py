# Tileset «Central Abandonada» (Mundo Misterioso): una fábrica eléctrica en ruinas, dibujada entera aquí, sin copiar de ningún juego.
# Deja img/mazmorras/tilesets/central.png y js/mazmorra/tiles-central.js (dónde está cada pieza). Uso: python3 docs/dibujos/central.py
# Va por capas: texturas grandes para muros, suelo y líquido; encima, los 47 bordes de cada uno; y encima, adornos sueltos.
# Cada borde se calcula píxel a píxel a partir de las casillas vecinas: por eso casan todos. La luz viene de arriba a la izquierda.
import math,random,os,json
from PIL import Image
T=24;G=96
def H(c): c=c.lstrip('#'); return tuple(int(c[i:i+2],16) for i in (0,2,4))
# ---------- Paleta ----------
W=[H(c) for c in ('#0a0d17','#121725','#1a2132','#263044','#3c4961','#5d6f86','#8598a8','#b9c8cc')]      # acero
P=[H(c) for c in ('#0f2027','#183238','#244c4e','#326763','#478478','#74a890')]                            # chapa pintada de verde
R=[H(c) for c in ('#27161a','#47241f','#703724','#a0522a','#cf803a')]                                       # óxido
Y=[H(c) for c in ('#3b2b12','#7c5d1c','#c4931f','#f0c53a','#fff0a0')]                                       # amarillo
F=[H(c) for c in ('#23242b','#33343b','#404148','#4a4b52','#54555b','#616268','#75767a')]                 # hormigón
A=[H(c) for c in ('#05121f','#08213a','#0c3858','#11557a','#1f86a8','#5cc8d8','#d4fff6')]                  # líquido
V=[H(c) for c in ('#1f2f1f','#35502a','#54762f','#86a341')]                                                 # hierbajos
LUZ=H('#ffe9a0');ROJO=H('#ff5340')
def mez(a,b,t): return tuple(round(a[i]+(b[i]-a[i])*t) for i in range(3))

class L:   # lienzo de píxeles con transparencia
    def __init__(s,w,h,f=None): s.im=Image.new('RGBA',(w,h),(*f,255) if f else (0,0,0,0));s.p=s.im.load();s.w,s.h=w,h
    def px(s,x,y,c,a=255):
        if 0<=x<s.w and 0<=y<s.h and c is not None:
            if a<255 and s.p[x,y][3]==255: s.p[x,y]=(*mez(s.p[x,y][:3],c,a/255),255)
            else: s.p[x,y]=(*c[:3],a)
    def wx(s,x,y,c,a=255): s.px(x%s.w,y%s.h,c,a)   # dando la vuelta: para texturas que se repiten
    def r(s,x,y,w,h,c,a=255):
        for j in range(y,y+h):
            for i in range(x,x+w): s.px(i,j,c,a)
    def wr(s,x,y,w,h,c,a=255):
        for j in range(y,y+h):
            for i in range(x,x+w): s.wx(i,j,c,a)
    def dib(s,x,y,filas,col):   # dibujo con letras: cada letra, un color
        for j,f in enumerate(filas):
            for i,k in enumerate(f):
                if k in col: s.px(x+i,y+j,col[k])
    def pega(s,o,x,y): s.im.alpha_composite(o.im if isinstance(o,L) else o,(x,y));s.p=s.im.load()

def ruido(n,sem,g=G):   # ruido suave que se repite sin juntas cada g píxeles
    r=random.Random(sem);k=[[r.random() for _ in range(n)] for _ in range(n)];q=g/n
    def f(x,y):
        u,v=x/q,y/q;i,j=int(u),int(v);a,b=u-i,v-j;a=a*a*(3-2*a);b=b*b*(3-2*b)
        z=lambda p,q:k[q%n][p%n]
        return (z(i,j)*(1-a)+z(i+1,j)*a)*(1-b)+(z(i,j+1)*(1-a)+z(i+1,j+1)*a)*b
    return f

HS,HW,HN,B=15,4,3,5   # alto de la pared de abajo, ancho de las de los lados, de la de arriba y del remate
def abiertos(m):
    N,E,S,O=[not m&b for b in (1,4,16,64)]
    return N,E,S,O,(not m&2 and not N and not E),(not m&8 and not S and not E),(not m&32 and not S and not O),(not m&128 and not N and not O)
def zona(m,x,y):
    """Qué es el píxel (x,y) de una casilla de muro: ('S'|'E'|'O'|'N', hondo, a lo largo) o ('T', distancia al borde, lado)"""
    N,E,S,O,ne,se,so,no=abiertos(m)
    fxE=(x+.5-(T-HW))/HW; fxO=(HW-x-.5)/HW; fyS=(y+.5-(T-HS))/HS; fyN=(HN-y-.5)/HN
    enE,enO,enS,enN=fxE>0,fxO>0,fyS>0,fyN>0
    if S and enS:
        if E and enE and fxE>fyS: return ('E',x-(T-HW),y)
        if O and enO and fxO>fyS: return ('O',HW-1-x,y)
        return ('S',y-(T-HS),x)
    if N and enN:
        if E and enE and fxE>fyN: return ('E',x-(T-HW),y)
        if O and enO and fxO>fyN: return ('O',HW-1-x,y)
        return ('N',HN-1-y,x)
    if E and enE: return ('E',x-(T-HW),y)
    if O and enO: return ('O',HW-1-x,y)
    if se and enE and enS: return ('S',y-(T-HS),x) if fxE>fyS else ('E',x-(T-HW),y)
    if so and enO and enS: return ('S',y-(T-HS),x) if fxO>fyS else ('O',HW-1-x,y)
    if ne and enE and enN: return ('N',HN-1-y,x) if fxE>fyN else ('E',x-(T-HW),y)
    if no and enO and enN: return ('N',HN-1-y,x) if fxO>fyN else ('O',HW-1-x,y)
    dE,dO,dS,dN=T-HW-1-x,x-HW,T-HS-1-y,y-HN;c=[]
    if S: c.append((dS,'S'))
    if N: c.append((dN,'N'))
    if E: c.append((dE,'E'))
    if O: c.append((dO,'O'))
    for k,(dx,lx),(dy,ly) in ((se,(dE,'E'),(dS,'S')),(so,(dO,'O'),(dS,'S')),(ne,(dE,'E'),(dN,'N')),(no,(dO,'O'),(dN,'N'))):
        if k: c.append((dx,lx) if dx>dy else (dy,ly))
    return ('T',)+min(c) if c else ('T',99,'')
def cerca(m,x,y):   # distancia (en cuadro) a la casilla distinta más próxima; 0 = pegado. Y en qué lado está
    N,E,S,O,ne,se,so,no=abiertos(m);e,s=T-1-x,T-1-y;c=[]
    if N:c.append((y,'N'))
    if S:c.append((s,'S'))
    if E:c.append((e,'E'))
    if O:c.append((x,'O'))
    for k,dx,dy,lx,ly in((ne,e,y,'E','N'),(se,e,s,'E','S'),(so,x,s,'O','S'),(no,x,y,'O','N')):
        if k:c.append((dx,lx) if dx>dy else (dy,ly))
    return min(c) if c else (99,'')

# ---------- Texturas grandes ----------
GS=192
def t_suelo():   # losas de hormigón de 48x48, manchadas
    l=L(GS,GS,F[3]);a,b,c=ruido(11,3,GS),ruido(25,8,GS),ruido(48,5,GS)
    for y in range(GS):
        for x in range(GS):
            v=.5*a(x,y)+.32*b(x,y)+.18*c(x,y)
            l.px(x,y,F[2] if v<.4 else F[4] if v>.615 else F[3])
    r=random.Random(11)
    for _ in range(520):   # piedrecitas del hormigón
        l.wx(r.randrange(GS),r.randrange(GS),r.choice((F[1],F[2],F[4],F[5])))
    for k in range(0,GS,48):
        for i in range(GS): l.px(i,k+47,F[1]);l.px(k+47,i,F[1])
    for k in range(0,GS,48):
        for i in range(GS):
            if i%48!=47: l.px(i,k,F[4]);l.px(k,i,F[4])
    for _ in range(9):   # esquinas desportilladas
        x,y=48*r.randrange(4),48*r.randrange(4);f=r.randrange(4);n=r.randint(2,4)
        for j in range(n):
            for i in range(n-j): l.wx(x-2-i if f&1 else x+i,y-2-j if f&2 else y+j,F[1] if i+j<n-1 else F[2])
    return l
def plancha(l,x,y,w,h,c=1,tornillos=True):
    l.wr(x,y,w,h,W[c]);l.wr(x,y,w,1,W[c+1]);l.wr(x,y,1,h,W[c+1]);l.wr(x,y+h-1,w,1,W[0]);l.wr(x+w-1,y,1,h,W[0])
    if tornillos:
        for a,b in ((2,2),(w-4,2),(2,h-4),(w-4,h-4)): l.wx(x+a,y+b,W[c+2]);l.wx(x+a+1,y+b+1,W[0])
def rejilla(l,x,y,w,h):
    l.wr(x,y,w,h,W[0])
    for j in range(1,h-1,3): l.wr(x+1,y+j,w-2,1,W[3]);l.wr(x+1,y+j+1,w-2,1,W[1])
def tubo_h(l,y,g,x0=0,x1=G,c=0,uniones=(20,68)):
    ton=([W[0],W[2],W[4],W[3],W[2],W[1],W[0]] if g==7 else [W[0],W[3],W[2],W[1],W[0]] if g==5 else [W[0],W[3],W[1],W[0]])
    if c: ton=[W[0],R[1],R[3],R[2],R[1],R[0],W[0]] if g==7 else [W[0],R[2],R[1],R[0],W[0]]
    for j,t in enumerate(ton): l.wr(x0,y+j,x1-x0,1,t)
    for u in uniones:
        if x0<=u<x1:
            l.wr(u,y-1,5,g+2,W[0])
            for j in range(g): l.wr(u+1,y+j,3,1,(W[2],W[4],W[5],W[4],W[3],W[2],W[1])[j if g==7 else min(j+1,6)])
def tubo_v(l,x,g,y0=0,y1=G,uniones=(12,60)):
    ton=[W[0],W[3],W[4],W[3],W[2],W[1],W[0]] if g==7 else [W[0],W[3],W[2],W[1],W[0]]
    for i,t in enumerate(ton): l.wr(x+i,y0,1,y1-y0,t)
    for u in uniones:
        if y0<=u<y1:
            l.wr(x-1,u,g+2,5,W[0])
            for i in range(g): l.wr(x+i,u+1,1,3,(W[2],W[4],W[5],W[4],W[3],W[2],W[1])[i if g==7 else min(i+1,6)])
GT=192
def t_techo():   # lo alto de los muros: planchas de distinto tamaño, rejillas y tuberías que se cruzan sin orden
    l=L(GT,GT,W[1]);r=random.Random(23)
    def relleno(x0,y0,w,h):   # parte un hueco en planchas
        if w>46 or (w>26 and w>=h and r.random()<.8):
            k=r.randint(max(10,w//3),min(w-10,w*2//3));relleno(x0,y0,k,h);relleno(x0+k,y0,w-k,h);return
        if h>34 or (h>20 and r.random()<.6):
            k=r.randint(max(9,h//3),min(h-9,h*2//3));relleno(x0,y0,w,k);relleno(x0,y0+k,w,h-k);return
        plancha(l,x0,y0,w,h,1,w>=12 and h>=10);q=r.random()
        if w>=16 and h>=11 and q<.3: rejilla(l,x0+4,y0+3,w-8,(h-5)//3*3)
        elif w>=24 and h>=16 and q<.5:
            for i in range((w-8)//7): l.wr(x0+4+i*7,y0+3,5,h-7,W[0]);l.wr(x0+5+i*7,y0+4,3,h-9,W[2]);l.wr(x0+5+i*7,y0+4,1,h-9,W[3])
        elif w>=20 and h>=12 and q<.72:
            l.wr(x0+5,y0+h//2-1,10,1,W[3]);l.wr(x0+5,y0+h//2+1,6,1,W[3])
    # franjas de tuberías: dos a lo ancho y tres a lo alto, cada una en su sitio
    for z in ((0,0,62,40),(71,0,78,40),(158,0,34,40),(0,54,118,37),(127,54,65,37),(0,91,118,41),(127,91,65,41),(0,141,38,51),(47,141,102,51),(158,141,34,51)): relleno(*z)
    l.wr(0,40,GT,14,W[0]);l.wr(0,132,GT,9,W[0]);l.wr(62,141,9,GT-141+40,W[0]);l.wr(118,54,9,78,W[0]);l.wr(149,141,9,GT-141+40,W[0])
    for z in ((38,141,9,51),): l.wr(*z,W[1]);plancha(l,*z,1,False)
    tubo_v(l,63,7,141,GT+40,(160,222));tubo_v(l,119,7,54,132,(70,110));tubo_v(l,150,7,141,GT+40,(184,))
    tubo_h(l,41,7,0,GT,0,(14,88,140));tubo_h(l,49,4,0,GT,0,());tubo_h(l,133,7,0,GT,0,(30,100,172))
    a,b=ruido(13,21,GT),ruido(44,4,GT)   # óxido
    for y in range(GT):
        for x in range(GT):
            v=.62*a(x,y)+.38*b(x,y);c=l.p[x,y][:3];t=c in (W[3],W[4],W[5])
            if c!=W[0] and v>(.74 if t and y%(GT) not in range(41,48) else .69): l.px(x,y,R[2 if t and v>.78 else 1 if t or v>.77 else 0])
    return l
NAG=8   # fotogramas del líquido
def t_agua(k=0):   # las ondas bajan un píxel por fotograma y las manchas se mecen; tras el último vuelve a empezar sin salto
    l=L(G,G,A[2]);a,b,c,d=ruido(6,2),ruido(14,6),ruido(8,15),ruido(8,33);f=math.tau*k/NAG
    for y in range(G):
        for x in range(G):
            u,v=(x+16*(c(x,y)-.5)+1.7*math.cos(f))%G,(y+16*(d(x,y)-.5)+1.7*math.sin(f))%G   # se tuerce para que las manchas no salgan cuadradas
            q=.62*a(u,v)+.38*b(u,v);w=math.sin((y+2.5*math.sin(x*math.tau/48)+6*a(x,y))*math.tau/8-f)
            l.px(x,y,A[1] if q<.41 else A[3] if w>.86 and q>.5 else A[2])
    r=random.Random(5)
    for _ in range(30):   # brillos que crecen y se apagan, cada uno a su hora
        x,y,n,o=r.randrange(G),r.randrange(G),r.randint(3,6),r.random()*math.tau;n=round(n*max(0,math.sin(f+o)))
        if n: l.wr(x-n//2,y,n,1,A[4]);l.wr(x-n//2+1,y+1,max(0,n-2),1,A[3])
    for _ in range(12):
        x,y,o=r.randrange(G),r.randrange(G),r.randrange(NAG)
        if (k+o)%NAG<2: l.wx(x,y,A[5] if (k+o)%NAG else A[6])
    return l

# ---------- Bordes ----------
def remate(d,l,x,y,v):   # viga de acero que bordea los muros
    a=x if l in 'NS' else y
    if d==4: return W[0]
    if a==0: return W[4]
    c=W[7] if d==0 and l=='S' else W[6] if d<2 else W[5]
    if a%12==6 and d in (1,2): c=W[7] if d==1 else W[3]
    q=VIGA[v].get((a,d))
    return R[q] if q else c
VIGA=[{},{},{},{},{}]
for v,x,f in ((1,13,('.22..','2332.','.2332','..22.')),(3,2,('..2..','.232.','.22..','.....')),(4,15,('.....','.22..','2322.','.2...'))):
    for d,q in enumerate(f):
        for i,k in enumerate(q):
            if k!='.': VIGA[v][x+i,d]=int(k)
NV=5   # versiones de cada borde de muro: cambian las manchas
OX=[]
for v in range(NV):   # óxido de la chapa: sube desde el suelo. En los extremos todas las versiones acaban igual, para que casen
    f,g=ruido(5,90+v,24),ruido(9,60+v,24);o={};al=(-.12,.02,.34,.12,-.04)[v]
    for x in range(24):
        bo=min(1,min(x,23-x)/5)
        for j in range(HS-3):   # j = altura desde el suelo
            q=.5*f(x,j*1.3)+.5*g(x,j*1.3)+al*bo-j*.085-.28
            if j==0 or q>.0: o[x,HS-3-j]=3 if q>.3 else 2 if q>.12 else 1
    r=random.Random(70+v)
    for _ in range((1,2,0,2,1)[v]):   # chorretones que bajan del tubo
        x=r.randrange(3,21);n=r.randint(2,5)
        for j in range(n): o.setdefault((x,6+j),2 if j<n-2 else 1)
    OX.append(o)
ONDA=(4,3,3,2,1,2)
def cara(a,x,v):   # chapa de nave industrial: una onda cada 6 píxeles, con un tubo de cables por encima
    if a==0: return W[0]
    if a==HS-1: return F[0]
    if a==HS-2: return F[5] if x%12 else F[3]
    k=ONDA[x%6]
    if a==1: return P[max(0,k-3)]
    if a==3: return W[6] if x in (11,12) else W[5]
    if a==4: return W[4] if x in (11,12) else W[3]
    if a in (2,5): k-=1
    o=OX[v].get((x,a))
    if o: return R[max(0,min(3,k-3+o))]
    return P[max(0,k)]
def lado(a,y,l):
    k=(2,2,2,1,1,1)[y%6] if l=='E' else (4,4,3,3,2,3)[y%6]
    if a==0: return W[0]
    if a==HW-1: return F[1] if l=='E' else F[4]
    if a==1: return W[3] if l=='E' else W[4]
    return P[k]
def b_muro(m,v=0):
    l=L(T,T)
    for y in range(T):
        for x in range(T):
            z,a,b=zona(m,x,y)
            if z=='T':
                if a<B: l.px(x,y,remate(a,b,x,y,v))
                elif a==B and b in 'NO': l.px(x,y,(0,0,0),90)
            elif z=='S': l.px(x,y,cara(a,b,v))
            elif z=='N': l.px(x,y,(W[0],W[2],F[1])[a])
            else: l.px(x,y,lado(a,b,z))
    return l
GAS=[ruido(9,31+i,48) for i in range(2)]
def b_suelo(m,v=0):   # sombra al pie de los muros y la línea amarilla de seguridad, gastada. v = posición par o impar (2x2)
    l=L(T,T);vx,vy=v%2*24,v//2*24
    for y in range(T):
        for x in range(T):
            d,q=cerca(m,x,y)
            if d in (6,7,8):
                g=GAS[0](x+vx,y+vy)*.7+GAS[1](x+vx,y+vy)*.3+(0 if d==7 else -.06)
                if g>.36: l.px(x,y,Y[2] if d<8 else Y[1],165 if g>.5 else 95)
            s=0
            if q=='N' and d<5: s=(165,135,95,55,25)[d]
            elif q=='O' and d<3: s=(125,80,35)[d]
            elif d<1: s=95
            if s: l.px(x,y,(6,6,18),s)
    return l
def b_agua(m,v=0):
    l=L(T,T)
    for y in range(T):
        for x in range(T):
            d,q=cerca(m,x,y)
            if d<4:
                am=(x+y)%8<4
                c=(Y[3] if am else W[3]) if d==0 else (Y[2] if am else W[1]) if d<3 else W[0]
                l.px(x,y,c)
            elif q=='N' and d<9: l.px(x,y,(F[1],F[2],F[1],A[1],A[4])[d-4])
            elif q in 'OE' and d<5: l.px(x,y,A[0])
            elif q=='S' and d<5: l.px(x,y,A[1])
    return l

# ---------- Adornos ----------
CH=[H(c) for c in ('#3a1418','#6b1f22','#a5362f','#d9604a')]   # pintura roja
CE=[H(c) for c in ('#5b4a44','#8d7566','#bfa88f','#e6d8bd')]   # cerámica
N=(6,6,18)
def sombra(l,x,y,w,h,a=90): l.r(x,y,w,h,N,a)
TRI=('....o....','...ono...','...o0n...','..oo0on..','..o00on..','.ooo0oon.','.oo0ooon.','ooooooonn')   # peligro: alta tensión
def cartel(l,x,y):
    l.dib(x+1,y+1,[f.replace('o','x').replace('n','x').replace('0','x') for f in TRI],{'x':P[0]})
    l.dib(x,y,TRI,{'o':Y[3],'n':Y[2],'0':W[0]})
def led(l,x,y,c): l.px(x,y,c);l.px(x,y+1,mez(c,W[0],.45))

# ---- En las paredes: 24 de ancho; la fila 0 es lo alto de la casilla del muro (la chapa va de la 9 a la 23) ----
def a_cuadro():   # cuadro eléctrico con cartel
    l=L(24,24)
    l.r(4,11,16,11,W[0]);l.r(5,12,14,9,W[4]);l.r(5,12,14,1,W[6]);l.r(5,12,1,9,W[5]);l.r(18,13,1,8,W[3]);l.r(5,20,14,1,W[3])
    l.r(14,13,1,7,W[2]);l.r(15,14,3,1,W[3]);l.r(15,16,3,1,W[3])
    for i in (7,16): l.r(i,9,2,2,W[5]);l.px(i+1,9,W[3]);l.px(i+1,10,W[3])
    cartel(l,5,12);led(l,16,18,ROJO);sombra(l,4,22,16,1,110);l.px(6,19,R[2]);l.px(5,20,R[3]);l.px(6,20,R[2])
    return l
def a_ventilador(k=0):   # 4 aspas: 4 fotogramas dan un cuarto de vuelta
    l=L(24,24);cx,cy=12,16
    l.r(5,10,14,13,W[0]);l.r(6,11,12,11,W[3]);l.r(6,11,12,1,W[5]);l.r(6,11,1,11,W[4])
    for y in range(10,23):
        for x in range(5,19):
            dx,dy=x+.5-cx,y+.5-cy-.5;d=math.hypot(dx,dy);an=(math.atan2(dy,dx)+d*.16+.5-k*math.pi/8)%(math.pi/2)
            if d<5.2: l.px(x,y,W[1] if d>4.4 else (W[5] if an<.35 else W[4] if an<.8 else W[0]))
            if d<1.5: l.px(x,y,W[6] if dx+dy<0 else W[4])
    for a,b in ((6,11),(17,11),(6,21),(17,21)): l.px(a,b,W[6])
    l.px(7,21,R[2]);l.px(8,21,R[2]);l.px(6,20,R[3]);l.px(7,20,R[2])
    return l
def a_ventana():   # ventanal con los cristales rotos
    l=L(24,24)
    l.r(2,10,20,12,W[0]);l.r(3,11,18,10,W[5]);l.r(3,11,18,1,W[6]);l.r(3,20,18,1,W[3])
    for i,t in enumerate((0,2,1,3)):
        x=4+i*4+(i>1);y=12
        l.r(x,y,4,8,W[0] if t else A[1])
        if t==0:
            l.r(x,y,4,8,A[2]);l.px(x+2,y,A[4]);l.px(x+1,y+1,A[4]);l.px(x,y+2,A[4]);l.px(x+3,y+3,A[3]);l.px(x+2,y+4,A[3]);l.px(x+1,y+5,A[3])
        elif t==1: l.dib(x,y,('GG..','G...','....','....','...G','..GG','.GGG','GGGG'),{'G':A[3]})
        elif t==2: l.dib(x,y,('.GGG','..GG','...G','....','....','....','G...','GG..'),{'G':A[3]})
        else: l.dib(x,y,('GGGG','GGG.','GG..','G...','....','....','...G','..GG'),{'G':A[3]})
    l.r(3,16,18,1,W[4]);l.r(12,11,1,10,W[5]);sombra(l,2,22,20,1,110)
    return l
def a_valvula():   # tubería que baja, con su rueda
    l=L(24,24)
    for i,c in enumerate((W[0],W[4],W[6],W[5],W[3],W[0])): l.r(5+i,9,1,14,c)
    for y in (10,19): l.r(4,y,8,3,W[0]);l.r(5,y+1,6,1,W[6]);l.px(10,y+1,W[3]);l.px(4,y+1,W[3]);l.px(11,y+1,W[3])
    l.r(11,15,3,2,W[0]);l.r(11,15,3,1,W[5])
    l.dib(13,11,('..222..','.20302.','2003002','2333332','2003001','.10301.','..111..'),{'0':None,'1':CH[1],'2':CH[2],'3':CH[3]})
    for y in range(7):
        for x in range(7):
            if ('..222..','.20302.','2003002','2333332','2003001','.10301.','..111..')[y][x]=='0': l.px(13+x,11+y,P[1])
    l.px(7,14,R[2]);l.px(7,15,R[3]);l.px(8,15,R[2]);l.px(7,16,R[2]);l.px(8,17,R[1])
    return l
LAMP=('....00....','...0660...','.00566500.','0L0LLLL0L0','0L0L**L0L0','0o0L**L0o0','.00oLLo00.','...0000...')
def a_lampara():   # aplique apagado
    l=L(24,24);l.dib(7,9,LAMP,{'0':W[0],'5':W[5],'6':W[6],'L':W[3],'*':W[4],'o':W[2]});l.px(11,13,W[6]);return l
def luz_lampara():   # encendido: el resplandor en la chapa y el charco de luz en el suelo (72x72, tres casillas de ancho)
    l=L(72,72);cx=36
    for y in range(9,24):
        for x in range(72):
            d=math.hypot((x+.5-cx)*.8,y-13);a=74 if d<7 else 46 if d<11 else 23 if d<15 else 0
            if a: l.px(x,y,LUZ,a)
    for y in range(24,70):
        for x in range(72):
            d=math.hypot((x+.5-cx)/1.25,(y-36)/.82);a=50 if d<11 else 33 if d<17 else 17 if d<23 else 0
            if a: l.px(x,y,LUZ,a)
    l.dib(cx-5,9,LAMP,{'0':W[0],'5':W[5],'6':W[6],'L':Y[4],'*':(255,255,255),'o':Y[3]})
    return l
def a_rotura():   # chapa reventada, con cables colgando y chispas
    l=L(24,24)
    l.dib(3,9,('......0000........','....00111100......','...0111111110.....','..01111111111000..','.0112112112111110.','.01121121121111110','..0111111111111100','..01111111111110..','...00111111100....','.....00000........'),{'0':W[0],'1':W[1],'2':W[2]})
    for x,y in ((7,10),(8,9),(4,13),(5,12),(4,14),(19,14),(20,13),(18,12),(6,17),(12,19),(16,17)): l.px(x,y,P[5])
    for x,y in ((6,11),(19,15),(5,15),(14,18),(9,18)): l.px(x,y,R[3])
    for i,(x,y) in enumerate(((9,10),(9,11),(8,12),(8,13),(8,14),(9,15),(9,16),(9,17),(10,18),(10,19))): l.px(x,y,CH[2] if i%4 else CH[3])
    for i,(x,y) in enumerate(((14,11),(15,12),(15,13),(15,14),(14,15),(14,16),(14,17),(13,18),(13,19),(13,20))): l.px(x,y,Y[2] if i%4 else Y[3])
    return l
def chispa(l,x,y,n):
    for d in range(1,n+1):
        for a,b in ((d,0),(-d,0),(0,d),(0,-d)): l.px(x+a,y+b,Y[4] if d<n else Y[3])
    l.px(x,y,(255,255,255))
def a_relojes():   # panel de medida: tres esferas con la aguja caída y una fila de palancas
    l=L(24,24);l.r(1,10,22,12,W[0]);l.r(2,11,20,10,W[3]);l.r(2,11,20,1,W[5]);l.r(2,11,1,10,W[4]);l.r(2,20,20,1,W[2]);sombra(l,1,22,22,1,110)
    for i in range(3):
        x=3+i*6;l.dib(x,12,('00000','0cdc0','0ccc0','0bcb0','00000'),{'0':W[0],'d':CE[3],'c':CE[2],'b':CE[1]})
        for a,b in (((1,3),(2,2)),((2,3),(3,2)),((1,3),(2,3)))[i]: l.px(x+a,12+b,CH[2])
        l.px(x+3,13,(255,255,255))
    for i in range(6): l.r(3+i*3,18,2,2,W[1]);l.px(3+i*3+(i*7%3>0),18,W[6])
    l.r(21,12,1,8,W[2]);l.px(3,19,R[2]);l.px(2,19,R[3]);l.px(2,18,R[2])
    return l
def a_hierbas():   # enredadera seca que baja por la chapa
    l=L(24,24);r=random.Random(3)
    for x,n in ((5,9),(8,13),(12,7),(16,11),(19,6)):
        y=9;a=x
        for j in range(n):
            l.px(a,y+j,V[1 if j<n-3 else 2]);
            if j%3==1: l.px(a+r.choice((-1,1)),y+j,V[2]);
            if j%4==2: l.px(a+r.choice((-1,1)),y+j,V[3])
            if r.random()<.25: a+=r.choice((-1,1))
    for x in range(3,22):
        if r.random()<.7: l.px(x,8,V[1]);
        if r.random()<.4: l.px(x,7,V[2])
    return l

# ---- En el suelo: 24x24 (alguno, 48x24) ----
def rayas(l,pts,c,luz=None):
    s=set(pts)
    for a,b in pts: l.px(a,b,c)
    if luz:
        for a,b in pts:
            if (a+1,b+1) not in s and (a,b+1) not in s: l.px(a,b+1,luz,130)
def anda(x,y,dx,dy,n,sem,q=.5):
    r=random.Random(sem);p=[]
    for _ in range(n):
        p.append((round(x),round(y)));x+=dx+r.uniform(-q,q);y+=dy+r.uniform(-q,q)
    o=[]
    for (a,b),(c,d) in zip(p,p[1:]):
        k=max(abs(c-a),abs(d-b),1)
        o+=[(round(a+(c-a)*i/k),round(b+(d-b)*i/k)) for i in range(k)]
    return o
def s_grieta(sem=1,hierba=False):
    l=L(24,24);r=random.Random(sem);an=r.uniform(0,math.pi);c,z=math.cos(an),math.sin(an)
    tronco=anda(12-c*9,12-z*9,c*1.9,z*1.9,10,sem*9,1.15);P_=list(tronco)
    for k in (3,6):   # ramas
        x,y=tronco[min(len(tronco)-1,k*len(tronco)//9)];g=an+r.choice((-1,1))*r.uniform(.7,1.2)
        P_+=anda(x,y,1.5*math.cos(g),1.5*math.sin(g),r.randint(3,5),sem*9+k,.8)
    P_=[(a,b) for a,b in P_ if 1<=a<23 and 1<=b<22];rayas(l,P_,F[0],F[5])
    for a,b in tronco[len(tronco)//3:len(tronco)//2]: l.px(a+1,b,F[1])
    if hierba:
        for a,b in P_[::4]:
            l.px(a,b,V[1]);l.px(a,b-1,V[1]);l.px(a-1,b-1,V[2])
            if r.random()<.5: l.px(a,b-2,V[2]);l.px(a+1,b-2,V[3])
            if r.random()<.35: l.px(a+1,b,V[0]);l.px(a+1,b-1,V[2])
    return l
def s_mancha(sem=1):   # aceite
    l=L(24,24);f=ruido(6,sem,24);D={}
    for y in range(24):
        for x in range(24): D[x,y]=math.hypot((x-11.5)/10,(y-12)/7)+.9*(f(x,y)-.5)
    for (x,y),d in D.items():
        if d<.86: l.px(x,y,W[0],128 if d<.7 else 78)
        if .44<d<.54 and y<12: l.px(x,y,W[4],110)
    r=random.Random(sem+2)
    for _ in range(3): x,y=r.randint(3,20),r.randint(3,20);l.px(x,y,W[0],110);l.px(x+1,y,W[0],110)
    return l
def s_rejilla():   # sumidero a ras de suelo, en los tonos del hormigón: que no se confunda con la escalera
    l=L(24,24);l.r(3,5,18,14,F[1]);l.r(4,6,16,12,F[2]);l.r(3,19,18,1,F[5]);l.r(21,5,1,15,F[5])
    for x in range(5,19,3): l.r(x,7,2,10,F[0]);l.px(x,7,W[0]);l.px(x+1,16,F[1])
    for a,b in ((3,18),(4,18),(3,17),(20,5),(20,6)): l.px(a,b,R[2])
    l.px(4,17,R[1]);l.px(19,6,R[1])
    return l
def s_tapa():   # registro redondo con un rayo
    l=L(24,24);cx,cy=12,12
    for y in range(24):
        for x in range(24):
            dx,dy=x+.5-cx,y+.5-cy;d=math.hypot(dx,dy)
            if d<8.6: l.px(x,y,F[0] if d>7.8 else (F[5] if dx+dy<-3 else F[2] if dx+dy>4 else F[4]) if d>6.5 else F[0] if d>5.8 else F[2] if (x+y)%4 or (x-y)%4 else F[4])
    l.dib(9,8,('..oo','.oo.','ooo.','.ooo','.oo.','oo..','o...'),{'o':Y[1]});l.dib(9,8,('..n.','.n..','n...','....','.n..','n...','....'),{'n':Y[2]})
    return l
def s_emblema():   # 144x144: la plataforma de la sala del jefe, pintada en el suelo y muy gastada
    n=144;l=L(n,n);c=n/2;g,f=ruido(13,31,n),ruido(36,7,n)
    rayo=((84,18),(44,78),(69,78),(56,126),(102,60),(76,60))
    def en(x,y):
        d=False
        for (a,b),(e,h) in zip(rayo,rayo[1:]+rayo[:1]):
            if (b>y)!=(h>y) and x<(e-a)*(y-b)/(h-b)+a: d=not d
        return d
    for y in range(n):
        for x in range(n):
            dx,dy=x+.5-c,y+.5-c;d=math.hypot(dx,dy);q=.6*g(x,y)+.4*f(x,y)
            an=(math.atan2(dy,dx)/math.tau*36)%1;k=None
            if 60<d<69: k=Y[2] if (an+ (d-60)/22)%1<.5 else W[0]
            elif 69<=d<70.5 or 58.5<d<=60: k=Y[2]
            elif en(x+.5,y+.5): k=Y[2]
            elif en(x-2.5,y-2.5) and d<58: k=W[0]
            if k and q>.33: l.px(x,y,k,(190 if q>.43 else 110) if k!=W[0] else (130 if q>.43 else 70))
    return l
def s_tornillos(sem=1):
    l=L(24,24);r=random.Random(sem)
    for k in range(4):
        x,y=4+(k%2)*9+r.randint(0,5),5+(k//2)*8+r.randint(0,5);sombra(l,x,y+2,3,1,110)
        if r.random()<.5: l.r(x,y,2,2,W[5]);l.px(x+1,y+1,W[2]);l.px(x,y,W[6])
        else: l.r(x,y+1,3,1,W[4]);l.px(x,y,W[6]);l.px(x,y+1,W[5])
    for _ in range(2): x,y=r.randint(3,20),r.randint(4,20);l.px(x,y,A[4]);l.px(x+1,y+1,A[3])
    return l
def s_cable(sem=1):   # cable pelado que suelta chispas
    l=L(24,24);p=[]
    for i in range(60):
        t=i/59;p.append((round(2+15*t+2.6*math.sin(t*9+sem)),round(13+4*math.sin(t*6.5+sem)-3*t)))
    q=[]
    for a in p:
        if a not in q: q.append(a)
    for a,b in q: l.px(a,b+2,N,90)
    for a,b in q: l.px(a,b+1,W[0])
    for i,(a,b) in enumerate(q): l.px(a,b,W[3] if i%6 else W[5])
    x,y=p[-1];l.px(x+1,y,R[4]);l.px(x+1,y-1,R[3]);l.punta=(x+2,y-1)
    return l
def s_quemado():   # donde cayó un rayo
    l=L(24,24);f=ruido(8,9,24)
    for y in range(24):
        for x in range(24):
            d=math.hypot(x-11.5,(y-11.5)*1.2)+5*(f(x,y)-.5)
            if d<8: l.px(x,y,W[0],190 if d<3 else 120 if d<5.5 else 60)
    for k in range(6):
        an=k*math.tau/6+.4;q=anda(11.5+2*math.cos(an),11.5+2*math.sin(an),1.7*math.cos(an),1.7*math.sin(an),5+k%2,k+3,1.2)
        for a,b in q:
            if 1<=a<23 and 1<=b<23: l.px(a,b,W[0],200)
    for a,b in ((11,11),(12,11),(11,12),(13,10),(9,12)): l.px(a,b,R[2])
    l.px(12,12,R[3])
    return l
def s_rayo():   # símbolo de alta tensión pintado en el suelo, gastado
    l=L(24,24);g=ruido(10,17,24)
    f=('.........ooo....','........oooo....','.......oooo.....','......oooo......','.....oooo.......','....oooooooo....','...oooooooo.....','......oooo......','.....oooo.......','....oooo........','...oooo.........','...ooo..........','...oo...........','...o............')
    for j,q in enumerate(f):
        for i,k in enumerate(q):
            if k=='o' and g(i+4,j+5)>.33: l.px(i+4,j+5,Y[2],175 if g(i+4,j+5)>.45 else 105)
    return l
# al pie de la pared de arriba
def p_hierba(sem=1):   # 24x36: crecen en el suelo y tapan el pie de la pared
    l=L(24,36);r=random.Random(sem)
    for k in range(3+sem%3):
        x=3+k*6+r.randint(-1,2);y=26+r.randint(0,2)
        l.r(x-2,y+1,6,1,N,90)
        for a,h in ((-2,2),(-1,4),(0,6+r.randint(0,2)),(1,4),(2,5),(3,2)):
            for j in range(h):
                u=a+(1 if a>1 and j>2 else -1 if a<0 and j>1 else 0)
                l.px(x+u,y-j,V[0 if j==0 else 1 if j<h*.5 else 2 if j<h-1 else 3])
    return l
def p_escombro(sem=1):   # cascotes caídos
    l=L(24,36);r=random.Random(sem)
    for k in range(6):
        x,y=2+k*3+r.randint(0,3),24+r.randint(-3,4);w=r.randint(3,5);h=r.randint(2,4);l.r(x,y+h,w+1,1,N,120)
        l.r(x,y,w,h,F[3]);l.r(x,y,w,1,F[6]);l.px(x,y+1,F[5]);l.r(x+w-1,y+1,1,h-1,F[1]);l.r(x,y+h-1,w,1,F[1])
    for _ in range(7): l.px(r.randint(1,22),r.randint(26,34),r.choice((F[5],F[1],R[2])))
    return l
def p_charco(sem=1):   # óxido y agua que bajan de la pared
    l=L(24,36);f=ruido(6,sem+20,24)
    for y in range(24,35):
        for x in range(24):
            d=math.hypot((x-11.5)/8.5,(y-27)/5)+.8*(f(x,y%24)-.5)
            if d<.9: l.px(x,y,A[2] if d<.72 else R[1],150 if d<.72 else 120)
            if .3<d<.46 and y<28: l.px(x,y,A[5],120)
    for x in (9,10,13): 
        for y in range(13+x%3,24): l.px(x,y,R[2] if (y+x)%4 else R[1])
    return l
# ---- En el líquido ----
def zig(a,b,q,r,cabe=None):   # camino quebrado entre dos puntos, como una descarga
    p=[a,b]
    while q>.9:
        n=[p[0]]
        for u,v in zip(p,p[1:]): n+=[((u[0]+v[0])/2+r.uniform(-q,q)*.55,(u[1]+v[1])/2+r.uniform(-q,q)),v]
        p=n;q*=.55
    o=[]
    for (a,b),(c,d) in zip(p,p[1:]):
        a,b,c,d=map(round,(a,b,c,d));k=max(abs(c-a),abs(d-b),1)
        for i in range(k+1):
            t=(round(a+(c-a)*i/k),round(b+(d-b)*i/k))
            if t not in o and (not cabe or cabe(*t)): o.append(t)
    return o
def halo(l,cx,cy,c,pasos,ax=1,ay=1):   # luz por escalones: pasos = (radio, opacidad)
    for y in range(l.h):
        for x in range(l.w):
            d=math.hypot((x+.5-cx)/ax,(y+.5-cy)/ay)
            for r,a in pasos:
                if d<r: l.px(x,y,c,a);break
def entero(o): return len(o)>13 and all(max(abs(a-c),abs(b-d))<2 for (a,b),(c,d) in zip(o,o[1:]))
def arcos(n):   # semillas cuya descarga no se sale de la casilla
    b=[];v=0
    while len(b)<n:
        v+=1;r=random.Random(v);p,q=(17,r.randint(19,24)),(30,r.randint(19,24));cabe=lambda x,y:17<=x<31 and 17<=y<27
        if all(entero(zig(p,q,4.6,random.Random(v*7+k),cabe)) for k in (0,1)): b.append(v)
    return b
def g_arco(sem,k):   # descarga sobre el líquido, 5 fotogramas de 48x44: la descarga cabe dentro de una casilla; su luz, no. La casilla empieza en (12,7)
    l=L(48,44);r=random.Random(sem);cabe=lambda x,y:17<=x<31 and 17<=y<27
    a,b=(17,r.randint(19,24)),(30,r.randint(19,24));r2=random.Random(sem*7+(0,0,1,1,1)[k]);T_=zig(a,b,4.6,r2,cabe);m=T_[len(T_)//2]
    q=zig(m,(m[0]+r2.choice((-4,4)),26 if m[1]<22 else 17),2.2,r2,cabe)
    if k in (1,2,3): halo(l,24,22,A[5],((8,46),(13,26),(19,12)) if k<3 else ((8,24),(13,12)),1.1,.9)
    if k==0: T_=T_[:len(T_)//3];q=[]
    if k==3: T_=[t for i,t in enumerate(T_) if i%7>1];q=q[:len(q)//2]
    if k==4:
        for i,(x,y) in enumerate(T_+q):
            if i%3: l.px(x,y,A[4] if i%2 else A[5],170)
        return l
    for x,y in T_+q:
        for i in (-1,0,1):
            for j in (-1,0,1):
                if (x+i,y+j) not in T_+q and cabe(x+i,y+j): l.px(x+i,y+j,A[4],150)
    for x,y in q: l.px(x,y,A[6])
    for i,(x,y) in enumerate(T_): l.px(x,y,(255,255,255) if k==2 or i%4==0 else Y[4])
    for _ in range(3 if k else 0):
        x,y=r2.choice(T_);l.px(x+r2.choice((-2,2)),max(18,y-2),Y[3])
    return l
def g_burbujas(sem,k):   # suben, se hinchan y revientan: 8 fotogramas
    l=L(24,24);S=((5,11),(13,9),(10,16),(16,15)) if sem==1 else ((7,15),(15,12),(11,10),(5,9))
    for i,(x,y) in enumerate(S):
        e=(k+(0,5,2,6)[i])%8
        if e==0: l.px(x+1,y+2,A[4])
        elif e==1: l.px(x+1,y+1,A[5]);l.px(x+1,y+2,A[3])
        elif e in (2,3): l.dib(x,y,('.5.','5.4','.4.'),{'5':A[5],'4':A[3]})
        elif e==4: l.dib(x,y-1,('.65.','5..4','5..4','.44.'),{'6':A[6],'5':A[5],'4':A[3]})
        elif e==5: l.dib(x-1,y-2,('5...5','.....','.....','.....','4...4'),{'5':A[5],'4':A[4]})
    return l
ARCOS=arcos(5)
def chispas(sem,k):   # 8 fotogramas de 40x40: salta la chispa en (20,14) y caen las pavesas
    l=L(40,40);r=random.Random(sem);P_=[(r.uniform(-1.9,1.9),r.uniform(-2.3,.2),r.randint(4,7)) for _ in range(8)]
    if k<3: halo(l,20,15,LUZ,((5,60),(9,32),(14,14)) if k==1 else ((5,38),(9,16)))
    for vx,vy,vida in P_:
        for e in (1,0):   # primero la estela
            t=k-1-e*.5
            if 0<=t<vida and k>0:
                x,y=20+vx*t*1.25,14+vy*t+.42*t*t;f=t/vida
                if y<38: l.px(round(x),round(y),((255,255,255) if f<.2 else Y[4] if f<.45 else Y[3] if f<.7 else R[4] if f<.9 else R[3]),255 if not e else 130)
    if k<3: chispa(l,20,14,(1,3,2)[k])
    return l
# ---- Máquinas sobre los muros ----
def sombra_bajo(l,x,y,w,h):   # sombra al lado derecho y debajo
    l.r(x+w,y+3,3,h-1,N,130);l.r(x+3,y+h,w,3,N,130)
def m_transformador():
    l=L(48,48);sombra_bajo(l,5,17,38,27)
    l.r(4,16,40,28,W[0]);l.r(5,17,38,9,W[4]);l.r(5,17,38,1,W[6]);l.r(5,17,1,9,W[5]);l.r(42,18,1,8,W[3]);l.r(5,25,38,1,W[2])
    for x in range(5,43):   # aletas de refrigeración
        k=(x-5)%4;l.r(x,26,1,17,(W[4],W[3],W[1],W[0])[k])
    l.r(5,26,38,1,W[1]);l.r(5,41,38,2,W[2]);l.r(5,41,38,1,W[3])
    l.r(17,28,14,12,W[0]);l.r(18,29,12,10,W[3]);l.r(18,29,12,1,W[5]);cartel(l,19,30)
    for i,x in enumerate((8,20,32)):   # aisladores
        for j in range(4): y=4+j*3;l.r(x,y,8,3,W[0]);l.r(x+1,y,6,2,CE[1]);l.r(x+1,y,3,1,CE[3]);l.px(x+4,y,CE[2]);l.r(x+5,y+1,2,1,CE[0])
        l.r(x+1,16,6,4,W[0]);l.r(x+2,16,4,3,W[5]);l.px(x+2,16,W[7]);l.r(x+2,1,4,3,W[0]);l.r(x+3,1,2,2,W[6]);l.px(x+3,1,W[7])
    for a,b in ((6,38),(7,39),(7,40),(8,40),(40,36),(41,37),(41,38),(40,39),(6,19),(38,24),(39,24),(39,23)): l.px(a,b,R[3])
    for a,b in ((6,39),(6,40),(8,41),(9,41),(41,39),(41,40),(40,38),(7,19),(37,24),(40,24)): l.px(a,b,R[2])
    led(l,40,21,ROJO)
    return l
def m_turbina():   # generador: cilindro tumbado
    l=L(72,48);sombra_bajo(l,5,10,60,32)
    l.r(8,36,56,6,W[0]);l.r(9,37,54,4,W[3]);l.r(9,37,54,1,W[5])
    for x in (13,31,49): l.r(x,38,6,3,W[1])
    G_=(W[0],W[3],W[4],W[5],W[6],W[6],W[5],W[5],W[4],W[4],W[4],W[3],W[3],W[3],W[2],W[2],W[2],W[1],W[1],W[1],W[1],W[1],W[0])
    for j,c in enumerate(G_): l.r(12,13+j,42,1,c)
    for x in range(14,54,8):   # nervios
        for j,c in enumerate(G_): l.r(x,12+j if j<11 else 14+j,2,2,mez(c,W[7],.28) if 0<j<22 else W[0])
    for j in range(23):   # tapa de la izquierda y guarda amarilla a la derecha
        q=round(4*math.sqrt(max(0,1-((j-11)/11.5)**2)));l.r(12-q,13+j,q,1,W[0] if j in (0,22) else W[4] if j<11 else W[2]);l.px(12-q-1,13+j,W[0])
        l.r(50,13+j,6,1,W[0] if j in (0,22) else None)
        for x in range(50,56):
            if 0<j<22: l.px(x,13+j,mez(Y[2] if (x+j)%8<4 else W[1],W[0],0 if j<12 else .35))
    l.r(56,18,9,14,W[0]);l.r(56,19,8,12,W[4]);l.r(56,19,8,1,W[6]);l.r(63,20,1,11,W[2])
    l.dib(57,21,('.000.','03330','03310','03330','.000.'),{'0':W[0],'3':CE[3],'1':CH[2]});led(l,58,28,Y[3]);led(l,61,28,ROJO)
    f=ruido(14,5,72)
    for y in range(13,36):
        for x in range(9,50):
            if f(x,y)>.72 and l.p[x,y][:3] not in (W[0],): l.px(x,y,R[2] if f(x,y)>.78 else R[1])
    l.r(24,9,10,4,W[0]);l.r(25,9,8,3,W[4]);l.r(25,9,8,1,W[6]);l.r(27,2,6,8,W[0])
    for i,c in enumerate((W[3],W[5],W[4],W[2])): l.r(28+i,0,1,9,c)
    return l
def m_bobina():   # torre de bobina. Los rayos van aparte (rayos)
    l=L(48,72);cx=24
    l.r(12,58,26,10,N,130)
    l.r(9,52,30,13,W[0]);l.r(10,53,28,5,W[5]);l.r(10,53,28,1,W[6]);l.r(10,58,28,6,W[3]);l.r(10,58,28,1,W[1])
    for x in range(10,38):
        for y in (61,62): l.px(x,y,Y[2] if (x+y)%8<4 else W[1])
    for j in range(20,54):   # bobinado de cobre
        w=6 if j<46 else 7+(j-46)//3;l.r(cx-w-1,j,2*w+2,1,W[0])
        for i in range(-w,w):
            t=(i+w)/(2*w);k=(4 if t<.3 else 3 if t<.6 else 2)-(1 if j%2 else 0);l.px(cx+i,j,R[max(0,k)])
    for y in range(8,23):   # toroide
        for x in range(cx-15,cx+15):
            dx,dy=(x+.5-cx)/14.5,(y+.5-15)/6.6;d=dx*dx+dy*dy
            if d<1: l.px(x,y,W[0] if d>.84 else W[7] if dy<-.35 and dx<.25 and d>.3 else W[6] if dy<-.1 else W[5] if dy<.3 else W[3] if dy<.6 else W[2])
    return l
GRUPOS=(((215,19,0),(325,20,0),(160,17,1),(25,20,0)),((250,17,1),(345,23,0),(140,24,0)),((200,23,0),(300,18,1),(50,23,0),(120,15,1)),((235,20,0),(5,20,0),(270,15,1)),((180,22,0),(330,18,0),(95,20,1),(35,22,0),(285,15,1)))
def rayos(g,k):   # 72x72, con el toroide en (36,27). g = adónde saltan; k = tres variantes que tiemblan
    l=L(72,72);r=random.Random(g*31+k)
    for an,largo,fino in GRUPOS[g]:
        c,z=math.cos(math.radians(an)),math.sin(math.radians(an))
        a=(36+14*c,27+6*z);b=(36+(14+largo)*c+r.uniform(-2,2),27+(6+largo)*z+r.uniform(-2,2));o=zig(a,b,largo*.24,r);n=len(o)
        for x,y in o:   # contorno azulado
            for i,j in ((1,0),(-1,0),(0,1),(0,-1)):
                if (x+i,y+j) not in o: l.px(x+i,y+j,A[4],90)
        if not fino:
            for x,y in o[:n*3//4]: l.px(x+1,y,Y[3])
            q=zig(o[n//2],(o[n//2][0]+(5 if c>0 else -5)*r.uniform(.6,1.2),o[n//2][1]+r.uniform(-7,7)),2,r)
            for x,y in q: l.px(x,y,Y[3])
        for i,(x,y) in enumerate(o): l.px(x,y,(255,255,255) if i<n*.55 else Y[4] if i<n*.85 else Y[3])
        x,y=o[0];l.px(x,y,(255,255,255));l.px(x+1,y,(255,255,255))
    return l
def resplandor():   # 128x112, con el toroide en (64,56)
    l=L(128,112);halo(l,64,56,A[5],((12,62),(17,40),(24,23),(35,12),(50,6)),1.1,.95);return l
def m_deposito():   # depósito redondo visto desde arriba
    l=L(48,48);cx,cy,r=23,23,19
    for y in range(48):
        for x in range(48):
            if math.hypot(x+.5-cx-3,y+.5-cy-3)<r+1: l.px(x,y,N,130)
    for y in range(48):
        for x in range(48):
            dx,dy=x+.5-cx,y+.5-cy;d=math.hypot(dx,dy);an=math.atan2(dy,dx)
            if d<r+1:
                q=-(dx*.6+dy*.8)/r
                c=W[0] if d>r else (W[6] if q>.45 else W[5] if q>0 else W[3]) if d>r-2 else W[0] if d>r-3 else (W[4] if q>.35 else W[3] if q>-.15 else W[2] if q>-.5 else W[1])
                if 5<d<r-3 and abs((an*8/math.tau)%1-.5)>.46-.0: c=W[1]
                l.px(x,y,c)
            if r-1.2<d<r-.2 and int(an*16/math.tau*1+40)%1==0 and abs((an*16/math.tau)%1-.5)<.12: l.px(x,y,W[7])
    l.r(cx-5,cy-5,10,10,W[0]);l.r(cx-4,cy-4,8,8,W[4]);l.r(cx-4,cy-4,8,1,W[6]);l.r(cx-4,cy-4,1,8,W[5]);l.r(cx-2,cy-1,4,2,W[1]);l.r(cx-2,cy-1,4,1,W[6])
    f=ruido(10,8,48)
    for y in range(48):
        for x in range(48):
            if math.hypot(x+.5-cx,y+.5-cy)<r-3 and f(x,y)>.66 and l.p[x,y][:3]!=W[0]: l.px(x,y,R[2] if f(x,y)>.75 else R[1])
    return l
def m_consola():   # pupitre de control
    l=L(48,24);sombra_bajo(l,2,3,42,18)
    l.r(1,2,44,19,W[0]);l.r(2,3,42,11,W[3]);l.r(2,3,42,1,W[5]);l.r(2,14,42,6,W[2]);l.r(2,14,42,1,W[6]);l.r(2,19,42,1,W[1])
    l.r(4,5,12,8,W[0]);l.r(5,6,10,6,H('#0f2b26'));
    for i,h in enumerate((3,2,4,1,3,2,4,2,1,3)): l.px(5+i,11-h,H('#3fa37c'))
    l.px(12,6,W[0]);l.px(11,7,W[0]);l.px(12,8,W[0]);l.px(13,9,W[0])
    for i in range(3): l.dib(18+i*6,5,('.000.','03330','03130','03330','.000.'),{'0':W[0],'3':CE[3],'1':CH[2]})
    for i,c in enumerate((ROJO,W[1],Y[3],W[1],W[1],ROJO)): l.r(18+i*3,11,2,2,c)
    l.r(37,5,6,8,W[0])
    for i,h in enumerate((1,4,2)): l.r(38+i*2,6,1,6,W[2]);l.px(38+i*2,6+h,W[7]);l.px(38+i*2,7+h,W[5])
    for x in (8,20,32): l.r(x,16,6,2,W[1])
    return l
def pantalla(k):   # 10x6: la señal corre y de vez en cuando se pierde
    l=L(10,6,H('#0f2b26'));r=random.Random(k)
    for i in range(10):
        y=r.randint(0,5) if k==7 else round(2.5+2.2*math.sin(i*.9+k*math.tau/7)*(1 if i%7 else .4))
        l.px(i,max(0,min(5,y)),H('#63d6a4') if i!=9 else H('#c9ffe2'));
        if k!=7 and i: l.px(i-1,max(0,min(5,y)),H('#2c7a5c'),150)
    for x,y in ((7,0),(6,1),(7,2),(8,3)): l.px(x,y,W[0])
    return l
def m_ventilacion(k=0):   # extractor grande. 5 aspas: 6 fotogramas dan un quinto de vuelta
    l=L(48,48);sombra_bajo(l,4,4,38,38);cx,cy=23,23
    l.r(3,3,40,40,W[0]);l.r(4,4,38,38,W[3]);l.r(4,4,38,1,W[5]);l.r(4,4,1,38,W[4]);l.r(4,41,38,1,W[1]);l.r(41,4,1,38,W[1])
    for y in range(5,41):
        for x in range(5,41):
            dx,dy=x+.5-cx,y+.5-cy;d=math.hypot(dx,dy);an=(math.atan2(dy,dx)+d*.055-k*math.tau/30)%(math.tau/5)
            if d<17.5: l.px(x,y,W[0] if d>16.6 or d<16.6 and d>14.6 and dy<0 else W[1] if d>15.6 else (W[5] if an<.13 else W[4] if an<.42 else W[3] if an<.72 else W[0]))
            if d<4.3: l.px(x,y,W[0] if d>3.5 else W[6] if dx+dy<-1 else W[4])
    for k in range(6,41,7): 
        for i in range(6,41):
            if math.hypot(i+.5-cx,k+.5-cy)<16.6: l.px(i,k,W[2])
    for a,b in ((6,6),(39,6),(6,39),(39,39)): l.px(a,b,W[6]);l.px(a+1,b+1,W[0])
    f=ruido(9,12,48)
    for y in range(4,42):
        for x in range(4,42):
            if math.hypot(x+.5-cx,y+.5-cy)>17.5 and f(x,y)>.6 and l.p[x,y][:3]!=W[0]: l.px(x,y,R[2] if f(x,y)>.7 else R[1])
    return l
PARED=[('cuadro',a_cuadro()),('ventilador',a_ventilador()),('ventana',a_ventana()),('valvula',a_valvula()),('rotura',a_rotura()),('relojes',a_relojes()),('hierbas',a_hierbas()),('lampara',a_lampara())]
SUELO=[('grieta1',s_grieta(1)),('grieta2',s_grieta(4)),('grieta3',s_grieta(6)),('grietaH1',s_grieta(2,True)),('grietaH2',s_grieta(5,True)),('mancha1',s_mancha(1)),('mancha2',s_mancha(4)),('rejilla',s_rejilla()),('tapa',s_tapa()),('tornillos1',s_tornillos(1)),('tornillos2',s_tornillos(3)),('cable',s_cable(1)),('quemado',s_quemado()),('rayo',s_rayo())]
PIE=[('hierba1',p_hierba(1)),('hierba2',p_hierba(2)),('hierba3',p_hierba(6)),('escombro1',p_escombro(1)),('escombro2',p_escombro(4)),('charco',p_charco(1))]
LIQ=[('arco',L(24,24)),('burbujas1',L(24,24)),('burbujas2',L(24,24))]   # se pintan solo con sus fotogramas
def apaga(l,t=.16):
    for y in range(l.h):
        for x in range(l.w):
            c=l.p[x,y]
            if c[3]==255 and sum(c[:3])<640 and c[:3] not in (ROJO,Y[3],Y[4]): l.p[x,y]=(*mez(c[:3],W[1],t),255)
    return l
MAQ=[('transformador',apaga(m_transformador())),('turbina',apaga(m_turbina())),('bobina',m_bobina()),('deposito',apaga(m_deposito())),('consola',apaga(m_consola())),('ventilacion',apaga(m_ventilacion()))]

# ---------- La hoja ----------
MASC=[m for m in range(256) if all(not m>>b&1 or (m>>(b-1)&1 and m>>((b+1)%8)&1) for b in (1,3,5,7))]   # las 47 combinaciones de vecinas
# cuánto sale cada adorno
PESO={'cuadro':3,'ventilador':3,'ventana':4,'valvula':3,'rotura':2,'relojes':2,'hierbas':2,'grieta1':5,'grieta2':5,'grieta3':5,'grietaH1':2,'grietaH2':2,'mancha1':4,'mancha2':4,'rejilla':3,'tapa':2,'tornillos1':4,'tornillos2':4,'cable':2,'quemado':3,'rayo':2,
 'hierba1':3,'hierba2':3,'hierba3':3,'escombro1':2,'escombro2':2,'charco':2,'arco':9,'burbujas1':2,'burbujas2':2,'turbina':3,'transformador':3,'bobina':2,'deposito':3,'ventilacion':3,'consola':2}
ANCHO=len(MASC)*T
class Estante:   # coloca piezas en la hoja, de izquierda a derecha y de arriba abajo
    def __init__(s,o,y): s.o=o;s.x=s.al=0;s.y=y
    def pon(s,filas):   # filas de fotogramas iguales. Devuelve [x, y, ancho, alto, fotogramas, filas]
        w,h=filas[0][0].w,filas[0][0].h;a,b=w*len(filas[0]),h*len(filas)
        if s.x+a>ANCHO: s.x=0;s.y+=s.al;s.al=0
        for j,f in enumerate(filas):
            for i,l in enumerate(f): s.o.paste(l.im,(s.x+i*w,s.y+j*h))
        r=[s.x,s.y,w,h,len(filas[0]),len(filas)];s.x+=a;s.al=max(s.al,b);return r
def hoja():
    bor=[(b_muro,NV),(b_suelo,4),(b_agua,1)];o=Image.new('RGBA',(ANCHO,2400));D={'tex':[],'bordes':[]}
    te,su=t_techo(),t_suelo();o.paste(te.im,(0,0));o.paste(su.im,(te.w,0));D['tex']=[[0,0,te.w,1],[te.w,0,su.w,1]];x=te.w+su.w
    for k in range(NAG): o.paste(t_agua(k).im,(x+k%4*G,k//4*G))
    D['tex'].append([x,0,G,NAG,4]);D['emblema']=[x+4*G,0,144,144];o.paste(s_emblema().im,(x+4*G,0));y=max(te.h,su.h)
    for f,n in bor:
        D['bordes'].append([y,n])
        for v in range(n):
            for i,m in enumerate(MASC): o.paste(f(m,v).im,(i*T,y))
            y+=T
    E=Estante(o,y)
    for g,l in (('maquinas',MAQ),('pared',PARED),('pie',PIE),('suelo',SUELO),('liquido',LIQ)):
        D[g]={}
        for k,a in l:
            if k=='lampara': D[k]=E.pon([[a]])[:4]
            elif g=='liquido': D[g][k]=[0,0,T,T,PESO[k]]
            else: D[g][k]=E.pon([[a]])[:4]+[PESO[k]]
    # Lo que se mueve, por adorno. x, y = dónde cae respecto al adorno · s = su sitio en la hoja · f = fotogramas por segundo
    #  tira: se repite sin parar (q = parte de ellos que está parada) · rafaga: se ve una vez y espera entre c[0] y c[1] segundos · led: se apaga a ratos
    #  luz: una lámpara (q = parte de ellas que falla) · rayos: la bobina, con su resplandor (h)
    ch=E.pon([[chispas(v,k) for k in range(8)] for v in (3,5,9)]);pu=dict(SUELO)['cable'].punta
    led=lambda x,y,w,h,c,p:{'t':'led','x':x,'y':y,'w':w,'h':h,'c':c,'p':p}
    rojo,ama='#3a1418','#4a3510'
    D['vivo']={
     'arco':[{'t':'rafaga','s':E.pon([[g_arco(v,k) for k in range(5)] for v in ARCOS]),'x':-12,'y':-7,'f':13,'c':[.5,2.1]}],
     'burbujas1':[{'t':'tira','s':E.pon([[g_burbujas(1,k) for k in range(8)]]),'x':0,'y':0,'f':5}],
     'burbujas2':[{'t':'tira','s':E.pon([[g_burbujas(2,k) for k in range(8)]]),'x':0,'y':0,'f':4}],
     'rotura':[{'t':'rafaga','s':ch,'x':-10,'y':6,'f':15,'c':[1.2,3.6]},{'t':'rafaga','s':ch,'x':-7,'y':7,'f':15,'c':[2.5,6]}],
     'cable':[{'t':'rafaga','s':ch,'x':pu[0]-20,'y':pu[1]-14,'f':15,'c':[1,3]}],
     'lampara':[{'t':'luz','s':E.pon([[luz_lampara()]]),'x':-24,'y':0,'q':.4}],
     'bobina':[{'t':'rayos','s':E.pon([[rayos(g,k) for k in range(3)] for g in range(len(GRUPOS))]),'x':-12,'y':-12,'h':E.pon([[resplandor()]]),'hx':-40,'hy':-41}],
     'ventilacion':[{'t':'tira','s':E.pon([[apaga(m_ventilacion(k)) for k in range(6)]]),'x':0,'y':0,'f':9,'q':.3}],
     'ventilador':[{'t':'tira','s':E.pon([[a_ventilador(k) for k in range(4)]]),'x':0,'y':0,'f':10,'q':.35}],
     'consola':[{'t':'tira','s':E.pon([[pantalla(k) for k in (0,1,2,3,4,5,6,0,1,2,3,7,5,6)]]),'x':5,'y':6,'f':7},led(18,11,2,2,rojo,1.7),led(24,11,2,2,ama,.9),led(33,11,2,2,rojo,2.6)],
     'transformador':[led(40,21,1,2,rojo,1.4)],'turbina':[led(58,28,1,2,ama,1),led(61,28,1,2,rojo,1.9)],'cuadro':[led(16,18,1,2,rojo,1.2)]}
    return o.crop((0,0,ANCHO,E.y+E.al)),D
if __name__=='__main__':
    R_=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');o,D=hoja()
    o.save(os.path.join(R_,'img/mazmorras/tilesets/central.png'),optimize=True)
    with open(os.path.join(R_,'js/mazmorra/tiles-central.js'),'w',encoding='utf-8') as f:
        f.write('// GENERADO por docs/dibujos/central.py: dónde está cada pieza en img/mazmorras/tilesets/central.png. No se cambia a mano.\n')
        f.write('// tex = [x, y, lado, fotogramas, cuántos por fila] de muros, suelo y líquido · bordes = [y, versiones] · adornos = [x, y, ancho, alto, cuánto sale] · vivo = lo que se mueve de cada adorno\n')
        f.write('const TILES_CENTRAL='+json.dumps(D,separators=(',',':'),ensure_ascii=False)+';\nif(typeof module!==\'undefined\')module.exports=TILES_CENTRAL;\n')
    print(o.size,len(MASC),'bordes')
