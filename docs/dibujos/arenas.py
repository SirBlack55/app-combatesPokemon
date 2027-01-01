# Los siete campos de Duelo de Torres, vistos desde arriba. Deja img/torres/campo-<tema>.webp. Uso: python3 docs/dibujos/arenas.py [tema…]   (necesita Pillow)
# El campo de verdad (18 x 28 casillas de 16) está en el centro, empezando en X0,Y0; lo de alrededor solo se ve en pantallas anchas o muy altas.
# Una arena nueva: su entrada en T, con el mismo nombre que su tema en js/torres/cartas.js (y sus piedras en castillo.py).
from px import *
from piezas import *
from castillo import PIEDRA,MAD,ORO,muro,almenas,O,poli
import math,random,sys
AN,AL,X0,Y0,Q=1000,600,356,90,16
W,H=288,448; RIO=(13*Q,15*Q); PUE=(3.5*Q,14.5*Q)
def ruido(sem,esc):   # manchas suaves, de 0 a 1
    r=random.Random(sem); n=64; V=[[r.random() for _ in range(n)] for _ in range(n)]
    def f(x,y):
        x/=esc; y/=esc; i,j=int(x)%n,int(y)%n; a,b=x-int(x),y-int(y); a=a*a*(3-2*a); b=b*b*(3-2*b); k,l=(i+1)%n,(j+1)%n
        return (V[j][i]*(1-a)+V[j][k]*a)*(1-b)+(V[l][i]*(1-a)+V[l][k]*a)*b
    return f
# ---------- Piezas ----------
ROCA=['#4f4a5c','#726c82','#9a94aa','#c2bccf','#e8e4ef']
def roca(w,h,P=ROCA,sem=1):
    r=random.Random(sem); o=L(w+4,h+4); cx,cy=w/2+2,h/2+2; pr=[r.uniform(.84,1) for _ in range(9)]
    for j in range(h+4):
        for i in range(w+4):
            dx,dy=(i+.5-cx)/(w/2),(j+.5-cy)/(h/2); a=(math.atan2(dy,dx)+math.pi)/(2*math.pi)*9; k=int(a)%9; m=pr[k]+(pr[(k+1)%9]-pr[k])*(a-int(a)); d=max(abs(dx)*.88+abs(dy)*.5,abs(dy)*.95+abs(dx)*.3)
            if d<m and dy<.82: t=.62-.30*(dx*.7+dy*1.1)+(.12 if dx+dy<-.35 else 0)-(.14 if dx>.25 and dy>-.1 else 0); o.px(i,j,tono(P,max(.05,min(.96,t))))
    return contorno(o,O)
def palmera(sem,h=34,P=None):
    P=P or ['#1c5a3a','#2c7d48','#48a654','#7acb60','#b8ec84']; r=random.Random(sem); o=L(38,h+16); cx=19+r.randint(-2,2)
    for j in range(h):
        x=19+(cx-19)*(1-j/h)*2+2.4*math.sin(j/h*1.6)-1; o.r(x-2,12+j,4,1,'#6b4326' if j%4==3 else '#a8764a'); o.px(x-2,12+j,'#d0a070' if j%4!=3 else '#8a5c38')
    tx=cx+ (cx-19)
    for k in range(7):
        a=-math.pi*(.02+k/6*.96); l=13+r.random()*3
        for t in range(int(l*2)):
            d=t/2; X=tx+math.cos(a)*d; Y=12+math.sin(a)*d*.62+(d/l)**2*9; g=2.3*(1-d/l)+.8
            for q in range(int(-g),int(g)+1): o.px(X,Y+q,tono(P,max(.08,min(.95,.70+.24*(-math.sin(a))*(1-d/l)-.16*q-(.16 if t%3==2 else 0)))))
    o.circ(tx-2,15,1.9,'#8a5c38'); o.circ(tx+2,16,1.9,'#6b4326'); return contorno(o,'#143c2c')
def farola():
    o=L(14,38); o.r(6,10,2,26,'#3a3560'); o.r(6,10,1,26,'#7a74a8'); o.r(4,34,6,3,'#3a3560'); o.r(4,34,6,1,'#7a74a8'); o.r(3,3,8,8,'#ffe9a0'); o.r(4,4,3,5,'#ffffff'); o.r(2,2,10,2,'#3a3560'); o.r(4,0,6,2,'#5a5488'); o.r(2,10,10,1,'#3a3560'); return contorno(o,O)
def antorcha():
    o=L(14,30); o.r(6,13,3,15,MAD[2]); o.r(6,13,1,15,MAD[4]); o.r(4,11,7,3,ORO[1]); o.r(4,11,7,1,ORO[3])
    for j in range(11):
        m=(3.4*math.sin((j+1)/12*3.14))**1.0
        for i in range(14):
            d=abs(i+.5-7.5-.8*math.sin(j*.9))
            if d<m: o.px(i,j+1,'#fff6c0' if d<m-2.1 and j>4 else '#ffd84a' if d<m-1.1 else '#ff8a2c')
    return contorno(o,O)
def barril():
    o=L(14,18)
    for j in range(15):
        m=5+1.1*math.sin(j/14*3.14)
        for i in range(14):
            d=i+.5-7
            if abs(d)<=m: o.px(i,2+j,'#5b5468' if j in(3,11) else tono(MAD,max(.1,min(.95,.80-(d+m)/(2*m)*.6-(.12 if int(d+20)%3==0 else 0)))))
    o.r(3,1,8,2,MAD[4]); return contorno(o,O)
def caja(q=15):
    o=L(q+2,q+2)
    for j in range(q):
        for i in range(q): b=i in(0,1,q-1,q-2) or j in(0,1,q-1,q-2); o.px(1+i,1+j,tono(MAD,(.82 if b else .60)-.22*i/q-(.14 if not b and j%4==1 else 0)-(.2 if i in(2,) or j==q-1 else 0)))
    for k in range(3,q-3): o.px(1+k,1+k,MAD[4]); o.px(2+k,1+k,MAD[1])
    return contorno(o,O)
def seto(w,P,sem=2):
    r=random.Random(sem); o=L(w+2,17)
    for j in range(14):
        for i in range(w): o.px(1+i,2+j,tono(P,max(.1,min(.95,(.88 if j<4 else .48)-.10*(i/w)+(r.random()-.5)*.26-(.16 if j>11 else 0)))))
    return contorno(o,P[0])
def macizo(C,sem=1,w=26):   # flores en un arriate de piedra
    r=random.Random(sem); o=L(w+2,16)
    for j in range(9):
        for i in range(w): o.px(1+i,2+j,tono(['#2c7a3a','#48a04a','#74c65a'],r.random()))
    for _ in range(w//2): x,y=2+r.randrange(w-3),2+r.randrange(7); c=C[r.randrange(len(C))]; o.r(x,y,2,2,c); o.px(x,y,'#ffffff')
    o.r(1,11,w,3,'#c2bccf'); o.r(1,11,w,1,'#f0edf6'); o.r(1,13,w,1,'#8a849a'); return contorno(o,O)
def columna(P,h=34,oro=False):
    o=L(20,h+2)
    for j in range(h-10):
        for i in range(12): o.px(4+i,6+j,tono(P,max(.06,min(.95,.90-abs(i/11-.25)*.85-(.16 if i%3==2 else 0)))))
    for y,w in ((1,18),(h-5,18)): o.r(1,y,w,5,tono(P,.8)); o.r(1,y,w,1,tono(P,.96)); o.r(1,y+4,w,1,tono(P,.3))
    if oro: o.r(4,7,12,2,ORO[2]); o.r(4,h-8,12,2,ORO[2]); o.r(4,7,12,1,ORO[4])
    return contorno(o,O)
def seco(sem,h=30,C=('#2a1822','#4a2f38','#745058')):   # árbol quemado
    r=random.Random(sem); o=L(30,h+2)
    def rama(x,y,a,l,g):
        for t in range(int(l*2)): X=x+math.cos(a)*t/2; Y=y+math.sin(a)*t/2; q=max(1,g*(1-t/(l*2)*.6)); o.r(X-q/2,Y,q,1,C[1]); o.px(X-q/2,Y,C[2])
        if l>5: [rama(x+math.cos(a)*l*u,y+math.sin(a)*l*u,a+s*r.uniform(.5,.95),l*r.uniform(.45,.62),g*.6) for u,s in ((.55,-1),(.78,1),(1,-.4))]
    rama(15,h,-math.pi/2+r.uniform(-.1,.1),h*.46,4.5); return contorno(o,O)
def fumarola():
    o=L(24,16); o.circ(12,9,7.4,lambda dx,dy,d: tono(['#2a1822','#45292f','#66403f','#8c5b52'],.62-(dx+dy*1.4)/18) if dy>-5 else None); o.r(7,4,10,3,'#ff7a2c'); o.r(8,4,8,2,'#ffd25a'); o.r(10,4,4,1,'#fff6c0'); return contorno(o,O)
def edificio(w,h,P,sem=1,v='#ffe9a0',a='#8cc6ea'):   # bloque de ciudad
    r=random.Random(sem); o=L(w+4,h+6)
    for j in range(h):
        for i in range(w): o.px(2+i,4+j,tono(P,.84-.42*(i/w)-(.1 if j%8==7 else 0)))
    o.r(1,2,w+2,3,tono(P,.95)); o.r(1,4,w+2,1,tono(P,.2))
    for y in range(9,h-6,8):
        for x in range(4,w-3,6): o.r(2+x-1,y,4,5,tono(P,.15)); o.r(2+x,y,3,4,v if r.random()<.5 else a); o.px(2+x,y,'#ffffff')
    o.r(w//2-1,h-5,7,9,'#3a2a4a'); o.r(w//2,h-4,5,8,'#8a6240'); return contorno(o,O)
# ---------- Suelo ----------
def motea(o,x0,y0,x1,y1,n,F,r,veto=None):
    for _ in range(n):
        x,y=x0+r.randrange(int(x1-x0)),y0+r.randrange(int(y1-y0))
        if not veto or not veto(x,y): F(x,y,r)
def brizna(c,d): return lambda o: (lambda x,y,r: (o.px(x,y,c),o.px(x,y-1,d),o.px(x+2,y,c),o.px(x+2,y-1,c),o.px(x+2,y-2,d),o.px(x+1,y,c)))
def en_campo(x,y,m=0): return X0-m<=x<X0+W+m and Y0-m<=y<Y0+H+m
def tipo(x,y):   # qué hay en cada punto: r río, c camino, '' suelo
    u,v=x-X0,y-Y0
    if RIO[0]<=v<RIO[1]: return 'r'
    if en_campo(x,y):
        if any(abs(u-p)<13 for p in PUE) and 30<=v<H-30: return 'c'
        if PUE[0]-13<=u<PUE[1]+13 and (30<=v<50 or H-50<=v<H-30): return 'c'
        if abs(u-W/2)<12 and (v<34 or v>H-34): return 'c'
    return ''
def campo(t,M):
    o=L(AN,AL); r=random.Random(7); n1,n2=ruido(3,46),ruido(5,15); A,B=M['h']; F=M['F']   # A,B = las dos casillas del tablero; F = suelo de fuera (4 tonos)
    for y in range(AL):
        for x in range(AN):
            if en_campo(x,y): k=((x-X0)//Q+(y-Y0)//Q)%2; c=(A,B)[k]
            else: v=n1(x,y)*.66+n2(x,y)*.34; d=v*len(F); i=int(d); c=F[min(len(F)-1,i+(1 if d-i>.8 and (x+y)%2 and i<len(F)-1 else 0))]
            o.p[x,y]=Hx(c)
    r=random.Random(21); fuera=lambda x,y: tipo(x,y)!=''
    for c,d,n in M['b']: motea(o,0,3,AN-3,AL,n,brizna(c,d)(o),r,fuera)
    for C,n in M.get('flor',()): 
        def f(x,y,r,C=C): c=C[r.randrange(len(C))]; o.px(x,y,c); o.px(x+1,y,c); o.px(x,y+1,c); o.px(x+1,y+1,'#fff6c0' if r.random()<.5 else c); o.px(x,y+2,M['b'][0][0])
        motea(o,2,3,AN-4,AL-4,n,f,r,fuera)
    if M.get('antes'): M['antes'](o,M,r)
    caminos(o,M,r); [pie(o,X0+x,Y0+y,q,M) for x,y,q in ((PUE[0],5.5*Q,25),(PUE[1],5.5*Q,25),(W/2,2.6*Q,35),(PUE[0],H-5.5*Q,25),(PUE[1],H-5.5*Q,25),(W/2,H-2.6*Q,35))]; rio(o,M,r); [puente(o,X0+p,M) for p in PUE]; M['deco'](o,M,r); return o
def caminos(o,M,r):
    C=M['c']   # [borde, oscuro, suelo, claro]
    n=ruido(11,9)
    def es(x,y): return tipo(x,y)=='c'
    for y in range(Y0,Y0+H):
        for x in range(X0,X0+W):
            if not es(x,y): continue
            b=not(es(x-1,y) and es(x+1,y) and es(x,y-1) and es(x,y+1)) and not (RIO[0]-1<=y-Y0<=RIO[1]); b2=not(es(x-2,y) and es(x+2,y) and es(x,y-2) and es(x,y+2)) and not (RIO[0]-2<=y-Y0<=RIO[1]+1)
            if M.get('losa'):   # baldosas
                i,j=(x-X0),(y-Y0); f=j//8; s=(i+(f%2)*6)%12; v=C[1] if j%8==7 or s==11 else C[3] if j%8==0 or s==0 else C[2] if n(x*3,y*3)<.72 else mez(C[2],C[1],.35)
            else: q=n(x,y); v=C[2] if .3<q<.74 else C[1] if q<=.3 and (x+y)%2 else C[3] if q>=.74 and (x*3+y)%3 else C[2]
            o.p[x,y]=Hx(C[0] if b else C[1] if b2 else v)
def Hx(c): return tuple(int(c[i:i+2],16) for i in (1,3,5))+(255,)
def pie(o,cx,cy,q,M):   # el enlosado redondo donde va cada torre
    P=PIEDRA[M['piedra']]; cy+=7
    for j in range(int(-q*.62)-1,int(q*.62)+2):
        for i in range(-q-1,q+2):
            d=math.hypot(i,j/.62)
            if d>q: continue
            a=int((math.atan2(j/.62,i)+math.pi)/(2*math.pi)*(14 if d>q*.66 else 8)); b=(math.atan2(j/.62,i)+math.pi)/(2*math.pi)*(14 if d>q*.66 else 8)-a
            o.px(cx+i,cy+j,tono(P,.08 if d>q-1.2 else .30 if d>q-2.6 else .34 if b<.07 or abs(d-q*.66)<.8 else .66-.10*(i+j)/q+(.06 if a%3==0 else 0)))
def rio(o,M,r):
    C=M['a']; y0,y1=Y0+RIO[0],Y0+RIO[1]   # [hondo, medio, claro, espuma, orilla clara, orilla oscura]
    mar={Hx(c) for c in M['mar'][2:]+['#f4fdff']} if M.get('mar') else set(); libre=[x for x in range(AN) if o.p[x,y0-7] in mar or o.p[x,y1+7] in mar]; libre=set(libre)   # en una isla, el río sale al mar
    for x in range(AN):
        if x in libre: continue
        e=round(1.3*math.sin(x*.11)+.9*math.sin(x*.043+2)); g=round(1.2*math.sin(x*.09+1)+1.0*math.sin(x*.05+4))
        for y in range(y0-4+e,y1+4+g):
            d=min(y-(y0-4+e),y1+3+g-y); arr=y-(y0-4+e)<(y1+3+g-y)
            c=C[5] if d==0 else C[4] if d<(3 if arr else 2) else C[5] if d==(3 if arr else 2) else C[0] if arr and d<6 else C[3] if d==(6 if arr else 3) and (x//3+(x*7)%5)%3 else C[1] if (y-y0)<12 else C[1]
            o.p[x,y]=Hx(c)
    for _ in range(AN//5):
        x,y=r.randrange(AN-12),y0+7+r.randrange(y1-y0-11); w=3+r.randrange(9)
        if x in libre: continue
        o.r(x,y,w,1,C[2]); o.r(x+1,y+1,max(1,w-3),1,C[0]) if r.random()<.55 else None
def puente(o,cx,M):
    y0=Y0+RIO[0]-9; h=RIO[1]-RIO[0]+18; x=int(cx-19); K=M.get('puente','madera')
    for j in range(6):   # sombra en el agua
        for i in range(36): 
            a=(x+4+i,Y0+RIO[1]-6+j); 
            if (a[0]+a[1])%2 or j<4: o.p[a]=Hx(mez(X(o.p[a]),'#0a1a3a',.35))
    if K=='madera':
        for j in range(h):
            for i in range(38): t=.70-.16*(i/38)-(.26 if j%6==5 else 0)+(.12 if j%6==0 else 0)+(.07 if ((j//6)*7+i*3)%11==0 else 0); o.px(x+i,y0+j,tono(MAD,max(.05,min(.95,t))))
        for s in (0,34):
            o.r(x+s,y0-3,4,h+4,MAD[1]); o.r(x+s,y0-3,2,h+3,MAD[4]); 
            for j in range(0,h,11): o.r(x+s-1,y0-6+j,6,8,O); o.r(x+s,y0-5+j,4,6,MAD[3]); o.r(x+s,y0-5+j,4,2,MAD[5])
    else:
        P=PIEDRA[K]
        for j in range(h):
            for i in range(38): f=j//7; t=.70-.14*(i/38)-(.22 if j%7==6 else 0)-(.18 if (i+(f%2)*5)%10==9 else 0)+(.1 if j%7==0 else 0); o.px(x+i,y0+j,tono(P,max(.05,min(.95,t))))
        for s in (-1,33):
            o.r(x+s,y0-3,6,h+4,O); o.r(x+s+1,y0-4,4,h+4,tono(P,.62)); o.r(x+s+1,y0-4,2,h+4,tono(P,.92))
            for j in (0,h//2-3,h-5): o.r(x+s-1,y0-8+j,8,11,O); o.r(x+s,y0-7+j,6,9,tono(P,.74)); o.r(x+s,y0-7+j,6,2,tono(P,.96)); o.r(x+s+4,y0-5+j,2,7,tono(P,.4))
# ---------- Reparto de las cosas ----------
def planta(o,L_):   # pinta de arriba abajo: (pieza, x, y de los pies)
    for p,x,y in sorted(L_,key=lambda t:t[2]):
        for j in range(3):   # sombra
            m=p.w*.42-j*1.5
            for i in range(int(-m),int(m)):
                a=(int(x+i),int(y-2+j))
                if 0<=a[0]<AN and 0<=a[1]<AL: o.p[a]=Hx(mez(X(o.p[a]),'#10183a',.28))
        px_=int(x-p.w/2); py=int(y-p.h)
        for j in range(p.h):
            for i in range(p.w):
                c=p.p[i,j]
                if c[3] and 0<=px_+i<AN and 0<=py+j<AL: o.p[px_+i,py+j]=c[:3]+(255,)
def bosque(r,hacer,paso=21,lado=40,fila=17,margen=18,azar=7):   # llena lo de fuera del campo, más claro cerca; respeta el río y las salidas de los caminos
    R=[]; y=20
    while y<AL+40:
        x=-10+r.random()*paso
        while x<AN+10:
            X_,Y_=x+r.uniform(-azar,azar),y+r.uniform(-4,4); d=max(X0-margen-X_,X_-X0-W-margen,Y0-8-Y_,Y_-Y0-H-44)
            if d>0 and not(Y0+RIO[0]-10<Y_<Y0+RIO[1]+30) and r.random()<min(1,.28+d/150): R.append((hacer(r,d),X_,Y_))
            x+=paso
        y+=fila
    return R
def borde(r,hacer,sitios): return [(hacer(r,0),X0+x,Y0+y) for x,y in sitios]
DENTRO=[(7,22),(W-8,25),(27,15),(W-29,16),(5,66),(W-6,72),(5,128),(W-5,134),(4,176),(W-5,182),(5,292),(W-6,298),(5,346),(W-5,338),(5,398),(W-5,392),(27,H-1),(W-25,H),(7,H-14),(W-8,H-16)]   # dentro, pegado a los lados
def lados(o,hacer,paso=18):   # valla a los dos lados del campo
    R=[]
    for s in (-9,W+9):
        y=10
        while y<H+12:
            if not(RIO[0]-10<y<RIO[1]+22): R.append((hacer(),X0+s,Y0+y))
            y+=paso
    return R
def poste(P=MAD):
    o=L(8,16); o.r(1,2,5,13,P[3]); o.r(1,2,2,13,P[5] if len(P)>5 else P[4]); o.r(5,2,1,13,P[1]); o.r(0,1,7,2,P[4]); return contorno(o,O)
# ---------- Las siete arenas ----------
def menos(L_,S,rx=34,ry=24): return [q for q in L_ if not any(abs(q[1]-X0-x)<rx and abs(q[2]-Y0-y)<ry for x,y in S)]   # hace sitio alrededor de cada cosa grande
def d_roca(o,M,r):
    V=['#1c4a34','#2a6444','#3f8458','#62a670','#92c88c','#c4e6b0']; A=[pino(k,34+k%4*3,V) for k in range(5)]; B=[roca(18+k*5,12+k*4,ROCA,k) for k in range(5)]; G=[monte(70+k*10,50+k*6,k+3,['#3f3a4e','#5c566e','#7e7892','#a49eb6','#cac5d6','#eeebf4'],.12) for k in range(3)]; C=casa(GRIS,26),casa(NARA,26)
    S=[(-118,100),(W+124,120),(-128,372),(W+132,366)]; M_=[(-230,120),(W+236,90),(-250,330),(W+250,410),(-170,20),(W+170,470),(-300,470),(W+310,250)]
    L_=menos(bosque(r,lambda r,d: A[r.randrange(5)] if r.random()<.66 else B[r.randrange(5)],25),S); L_=menos(L_,M_,40,34)
    L_+=[(G[k%3],X0+x,Y0+y) for k,(x,y) in enumerate(M_)]+[(C[k%2],X0+x,Y0+y) for k,(x,y) in enumerate(S)]+borde(r,lambda r,d: B[r.randrange(3)] if r.random()<.6 else A[0],DENTRO)+lados(o,lambda: B[r.randrange(3)],24); planta(o,L_)
def mar_(o,M,r):   # el campo es una isla: alrededor, playa y mar
    n=ruido(17,38); C=M['mar']
    for y in range(AL):
        for x in range(AN):
            dx=max(X0-x,x-X0-W+1,0); dy=max(Y0-y-26,y-Y0-H-22,0); d=math.hypot(dx,dy*1.3)-62-46*n(x,y)
            if d>0: o.p[x,y]=Hx(C[0] if d<9 else C[1] if d<14 else '#f4fdff' if d<16.5 else C[2] if d<26 else C[3] if d<46 or (d<52 and (x+y)%2) else C[4])
    for _ in range(900):
        x,y=r.randrange(AN-8),r.randrange(AL); c=o.p[x,y]
        if c==Hx(C[4]) or c==Hx(C[3]): o.r(x,y,2+r.randrange(6),1,C[2] if c==Hx(C[3]) else C[3])
def d_agua(o,M,r):
    A=[palmera(k,30+k*2) for k in range(4)]; B=[arbol(k,11+k%3,['#1a5a4c','#28806a','#3ea688','#68c8a0','#a0e6bc','#d8fadc']) for k in range(3)]; R_=[roca(16+k*4,11+k*3,['#4a6a8a','#6d93b4','#95bcd6','#bcdcec','#e6f6fc'],k) for k in range(4)]; F=[macizo(('#7cc8ff','#ffffff','#ffb0d0'),k) for k in range(3)]; C=casa(CIAN,26)
    def tierra(x,y): 
        x,y=int(x),int(y); return 0<=x<AN and 0<=y-3<AL and o.p[x,min(AL-1,max(0,y-3))] not in [Hx(c) for c in M['mar'][1:]]+[Hx('#f4fdff')]
    L_=[q for q in bosque(r,lambda r,d: A[r.randrange(4)] if r.random()<.6 else B[r.randrange(3)],30) if tierra(q[1],q[2])]
    for _ in range(26):
        x,y=r.randrange(AN),r.randrange(AL)
        if not tierra(x,y) and not en_campo(x,y,20): L_.append((R_[r.randrange(4)],x,y))
    L_+=borde(r,lambda r,d: A[r.randrange(2)] if r.random()<.3 else R_[r.randrange(2)] if r.random()<.5 else mata(['#1a5a4c','#28806a','#3ea688','#68c8a0','#a0e6bc','#d8fadc']),DENTRO)+lados(o,lambda: F[r.randrange(3)],30); planta(o,L_)
def d_arena(o,M,r):
    A=[palmera(k,32+k*2,['#2c6a30','#45903a','#68b34a','#9ad262','#d2f094']) for k in range(4)]; C=[casa(NARA,26),casa(AMAR,26),casa(ROJO,26)]; K=[caja(15),caja(12),barril(),barril()]; R_=[roca(18+k*4,12+k*3,['#7a5234','#a67a4a','#cca168','#e6c68c','#fff0cc'],k) for k in range(3)]; S_=[roca(9,7,['#7a5234','#a67a4a','#cca168','#e6c68c','#fff0cc'],8)]
    S=[(-112,86),(W+116,112),(-122,356),(W+124,386),(-250,210),(W+250,170),(-240,420),(W+262,360),(-200,30),(W+200,20)]
    L_=menos(bosque(r,lambda r,d: A[r.randrange(4)] if r.random()<.42 else R_[r.randrange(3)] if r.random()<.35 else K[r.randrange(4)],36,fila=24),S)
    L_+=[(C[k%3],X0+x,Y0+y) for k,(x,y) in enumerate(S)]+borde(r,lambda r,d: K[r.randrange(4)] if r.random()<.5 else S_[0],DENTRO)+lados(o,lambda: K[r.randrange(4)] if r.random()<.5 else poste(),22); planta(o,L_)
def d_ciudad(o,M,r):
    E=[edificio(44+k%3*8,58+k%4*12,P,k) for k,P in enumerate((['#3a3560','#565088','#7670ae','#9a94ce','#c4c0ea'],['#4a3a5c','#6d5682','#9278a8','#b89ecc','#dcc8ea'],['#2f4468','#476492','#6688b8','#8eaed8','#c0d8f4'],['#5c4450','#866472','#b08a94','#d4b2b6','#f2dcda'],['#35305a','#4e4880','#6c66a4','#8e88c4','#b8b4e4']))]; F=farola(); S_=[seto(30,['#1f4a44','#2e6a5c','#478a74','#70ae8e','#a4d4ae'],k) for k in range(2)]; A=[arbol(k,10,['#1f4a44','#2e6a5c','#478a74','#70ae8e','#a4d4ae','#d4f2d0']) for k in range(3)]
    L_=[]; y=18
    while y<AL+70:
        x=r.randrange(-20,20)
        while x<AN+40:
            d=max(X0-x,x-X0-W,Y0-18-y,y-Y0-H-96)
            if d>46 and not(Y0+RIO[0]-10<y<Y0+RIO[1]+84): L_.append((E[r.randrange(5)],x,y))
            elif d>24 and r.random()<.5 and not(Y0+RIO[0]-10<y<Y0+RIO[1]+30): L_.append((A[r.randrange(3)] if r.random()<.6 else F,x,y))
            x+=58+r.randrange(12)
        y+=52
    L_+=borde(r,lambda r,d: F if r.random()<.4 else A[r.randrange(3)] if r.random()<.3 else mata(['#1f4a44','#2e6a5c','#478a74','#70ae8e','#a4d4ae','#d4f2d0']),DENTRO)+lados(o,lambda: S_[r.randrange(2)],30); planta(o,L_)
BAS=['#1e1018','#38212a','#55343a','#7a4e4c','#a87262']
def d_lava(o,M,r):
    A=[seco(k,30+k*3) for k in range(4)]; R_=[roca(18+k*6,13+k*4,BAS,k) for k in range(5)]; F=fumarola(); G=[monte(84+k*12,62+k*6,k+5,['#1e1018','#34202a','#4c2e38','#6a4248','#8c5c58','#b67e6c']) for k in range(2)]
    M_=[(-200,110),(W+210,80),(-230,370),(W+230,420),(-90+W+250,250),(-290,240)]
    n=ruido(29,30)
    for y in range(AL):   # charcos de lava lejos del campo
        for x in range(AN):
            d=max(X0-34-x,x-X0-W-34,Y0-40-y,y-Y0-H-36); v=n(x,y)
            if d>0 and v>.74: o.p[x,y]=Hx('#38100c' if v<.752 else '#c4380f' if v<.768 else '#ff7a22' if v<.80 else '#ffb83a' if v<.86 else '#ffe98a')
    L_=menos(bosque(r,lambda r,d: A[r.randrange(4)] if r.random()<.34 else R_[r.randrange(5)] if r.random()<.72 else F,34,fila=22),M_,46,40)+[(G[k%2],X0+x,Y0+y) for k,(x,y) in enumerate(M_)]
    L_+=borde(r,lambda r,d: R_[r.randrange(2)] if r.random()<.62 else F if r.random()<.5 else A[0],DENTRO)+lados(o,lambda: R_[r.randrange(3)],24); planta(o,L_)
def d_noche(o,M,r):
    V=['#0e1c44','#1a2f64','#2a4786','#4166a8','#6a90cc','#a4c2ee']; A=[pino(k,34+k%4*4,V) for k in range(5)]; B=[arbol(k,12,V) for k in range(3)]; C=columna(PIEDRA['noche'],38,True); K=antorcha(); S_=[(-60,40),(W+60,40),(-60,150),(W+60,150),(-60,310),(W+60,310),(-60,420),(W+60,420)]
    L_=menos(bosque(r,lambda r,d: A[r.randrange(5)] if r.random()<.72 else B[r.randrange(3)],22),S_,18,26)
    L_+=[(C,X0+x,Y0+y) for x,y in S_]+borde(r,lambda r,d: K if r.random()<.45 else mata(V),DENTRO)+lados(o,lambda: poste(PIEDRA['noche']),20)
    for p,x,y in L_:   # las antorchas alumbran el suelo
        if p is K:
            for j in range(-20,21):
                for i in range(-26,27):
                    d=math.hypot(i,j*1.3); a=(int(x+i),int(y-4+j))
                    if d<26 and 0<=a[0]<AN and 0<=a[1]<AL and (d<15 or (a[0]+a[1])%2): o.p[a]=Hx(mez(X(o.p[a]),'#ffb45a',.34 if d<9 else .2))
    planta(o,L_)
def d_flores(o,M,r):
    PK=['#8c3a6a','#c05a8e','#e884b0','#ffb0d0','#ffd8ea','#ffffff']; A=[arbol(k,12+k%3) for k in range(5)]; B=[arbol(k+9,11+k%3,PK) for k in range(4)]; S=[seto(30,HOJ,k) for k in range(3)]; F=[macizo(('#ff6b9a','#ffd84a','#ffffff','#b58cff'),k) for k in range(4)]; C=casa(ROSA,26),casa(VERD,26)
    L_=bosque(r,lambda r,d: A[r.randrange(5)] if r.random()<.62 else B[r.randrange(4)],23)
    L_+=borde(r,lambda r,d: (A+B)[r.randrange(9)] if r.random()<.55 else mata(),DENTRO)+lados(o,lambda: F[r.randrange(4)],30)
    for x,y in ((-120,90),(W+118,140),(-150,360),(W+150,384)): L_.append((C[r.randrange(2)],X0+x,Y0+y))
    planta(o,[q for q in L_ if not any(q[0] not in C and abs(q[1]-X0-x)<34 and abs(q[2]-Y0-y)<24 for x,y in ((-120,90),(W+118,140),(-150,360),(W+150,384)))])
T={
 'flores':dict(h=('#79c850','#72c04a'),F=['#58a63e','#63b346','#6ebd4d','#7ac856'],b=[('#4f9c38','#a4e26c',520),('#5cab42','#8fd45c',380)],flor=[(('#ffffff','#fff0a0'),150),(('#ff8fb8','#ffc0da'),120),(('#b79cff',),50)],c=['#a8793f','#cfa45f','#e6c27e','#f6dca0'],a=['#2f74c8','#3f92e0','#9adcff','#e6f9ff','#f0dca4','#b98d50'],piedra='flores',deco=d_flores),
 'roca':dict(h=('#a3b96c','#9bb164'),F=['#7d9450','#8a9f5a','#97ab64','#a5b870'],b=[('#748a48','#c2d488',460),('#8a7f6c','#cfc6b4',200)],flor=[(('#ffffff','#fff0a0'),40)],c=['#6e6658','#a89e8c','#c6bdaa','#e2dbcb'],a=['#2f6cb4','#3f88d0','#96cdf4','#e4f6ff','#d8cdb4','#8a7c64'],piedra='roca',deco=d_roca),
 'agua':dict(h=('#6fcfa0','#67c798'),F=['#58b98c','#62c294','#6dcb9e','#7ad6aa'],b=[('#43a07a','#a4ecc4',420)],flor=[(('#ffffff','#bfe8ff'),90),(('#ffb0d0',),30)],c=['#9a8a66','#dccfa8','#efe4c4','#fffaea'],a=['#1f86cc','#36a8e6','#a8ecff','#f2fdff','#fff2cc','#c8ac74'],piedra='agua',puente='agua',mar=['#f2e2ae','#d9c488','#8fe4f4','#46bdea','#2a9ad8'],antes=mar_,deco=d_agua),
 'arena':dict(h=('#ecd08c','#e6c982'),F=['#d8b46a','#dfbd75','#e7c881','#efd28d'],b=[('#a89a48','#d8d478',150),('#c89f58','#f8e4b0',420)],flor=[(('#ffffff',),14)],c=['#9a6e3c','#c49a62','#d9b47c','#f0d4a0'],losa=1,a=['#2580c0','#35a0dc','#9ce4fa','#f0fcff','#fbeac0','#b48a50'],piedra='arena',deco=d_arena),
 'ciudad':dict(h=('#a9a6c8','#a19ec1'),F=['#8f8bb0','#9793b8','#9f9bc0','#a7a4c8'],b=[('#8a86ae','#c0bedc',260)],c=['#5d5886','#b4afd2','#cfcbe6','#ebe8f8'],losa=1,a=['#3a68b0','#4f86cc','#a4d0f4','#e8f6ff','#c8c4e0','#6c6894'],piedra='ciudad',puente='ciudad',deco=d_ciudad),
 'lava':dict(h=('#7c5750','#74504a'),F=['#55363a','#5f3e40','#694646','#744e4c'],b=[('#4c2f34','#9a7064',420),('#c4501c','#ff9a3c',60)],c=['#2a181e','#40282c','#54363a','#6e4a4a'],losa=1,a=['#c43a10','#f06a1c','#ffc84a','#fff0a0','#5a2a26','#24100f'],piedra='lava',puente='lava',deco=d_lava),
 'noche':dict(h=('#4a64a8','#445da0'),F=['#2c4284','#344b8e','#3c5598','#4660a4'],b=[('#2f4688','#7c9ade',460)],flor=[(('#ffe9a0','#c8d8ff'),60)],c=['#2a2f66','#8d86bc','#aaa4d4','#cfcaf0'],losa=1,a=['#1a2a78','#263c98','#6c8cec','#d4e2ff','#7c86c0','#2a2f66'],piedra='noche',puente='noche',deco=d_noche),
}
if __name__=='__main__':
    for t in sys.argv[1:] or T:
        o=campo(t,T[t]); sal=os.path.join(IMG,'torres','campo-'+t+'.webp'); o.im.convert('RGB').save(sal,lossless=True,quality=100,method=6); print(t,o.im.size,os.path.getsize(sal),'bytes',len(o.im.convert('RGB').getcolors(99999) or []),'colores')
