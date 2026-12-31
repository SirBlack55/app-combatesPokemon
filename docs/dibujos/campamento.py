# Objetos del campamento de Mundo Misterioso: carpa, tablón, puesto, baúl, hoguera, poste, muñeco, troncos y farol.
# Deja img/mazmorras/campamento.png y dice dónde cae cada uno (para js/mazmorra/campamento.js). Luz desde arriba a la izquierda.
from px import *
import math,random,sys
O='#241733'
def contorno(s,c=O,dentro=None):   # borde de 1 píxel alrededor de lo dibujado
    b=[(i,j) for j in range(s.h) for i in range(s.w) if s.p[i,j][3]==0 and any(0<=i+a<s.w and 0<=j+e<s.h and s.p[i+a,j+e][3]>200 for a,e in ((1,0),(-1,0),(0,1),(0,-1)))]
    for i,j in b: s.px(i,j,c)
def tono(P,t):   # P = de más oscuro a más claro; t de 0 a 1
    return P[max(0,min(len(P)-1,int(t*len(P))))]
MAD=['#4a2a1c','#6b3d22','#8a5229','#a96c34','#c78c47','#e0ae66']   # madera
def tabla(s,x,y,w,h,semilla=1,P=MAD,ver=False,base=3):   # tablón con vetas
    r=random.Random(semilla)
    for j in range(h):
        for i in range(w):
            a,b=(i,j) if not ver else (j,i); A,B=(w,h) if not ver else (h,w)
            k=base
            if b==0: k=base+1
            if b==B-1: k=base-2
            if a==0: k=min(k,base)
            if a==A-1: k=base-1
            if 0<b<B-1 and r.random()<.0: k-=1
            s.px(x+i,y+j,P[max(0,min(5,k))])
    for _ in range(max(1,(w*h)//60)):   # vetas
        if ver:
            i=x+r.randint(1,max(1,w-2)); j=y+r.randint(2,max(2,h-6)); s.r(i,j,1,min(r.randint(3,max(3,h//4)),y+h-1-j),P[base-1])
        else:
            j=y+r.randint(1,max(1,h-2)); i=x+r.randint(2,max(2,w-6)); s.r(i,j,min(r.randint(3,max(3,w//4)),x+w-1-i),1,P[base-1])

# ---------- La carpa ----------
IND=['#232a6b','#313b91','#4a58bd','#6b7ad8','#95a2f0','#c3ccff']; CRE=['#8d7490','#b59a9c','#dcc6ac','#f2e3c4','#fff5dd','#ffffff']; ORO=['#8a4a12','#c4741a','#e89a28','#ffc53d','#ffe27a','#fff6c8']
def carpa():
    W,H=92,84; s=L(W,H); cx=46; ap=8; bajo=48; R=41; pie=73
    borde=lambda x: bajo+7.5*math.sqrt(max(0,1-((x+.5-cx)/R)**2))   # curva de abajo del techo
    # pared
    RP=34
    for x in range(W):
        u=(x+.5-cx)/RP
        if abs(u)>1: continue
        yb=pie+6*math.sqrt(1-u*u)-2
        for y in range(bajo-2,int(yb)):
            an=math.asin(u); fr=(an/math.pi*2*5.5+50.25)%1; t=.62-.42*u-.12*(y-bajo)/(pie-bajo)+(.12 if .1<fr<.3 else -.12 if fr>.85 else 0)
            s.px(x,y,tono(IND[:5],t*.92))
    # entrada
    for y in range(bajo+2,pie+5):
        k=(y-bajo-2)/(pie+3-bajo); m=5+9.5*min(1,k*1.25)
        for x in range(int(cx-m),int(cx+m)):
            d=abs(x+.5-cx)/m; s.px(x,y,'#150d2a' if d<.62 else '#221541' if d<.8 else '#2f2057')
        for lado in (-1,1):   # solapas recogidas
            g=5.2 if k<.55 else 5.2-(k-.55)*6
            for q in range(int(g)):
                x=cx+lado*(m+q)-(1 if lado>0 else 0); s.px(int(x),y,CRE[3] if q==1 and lado<0 else CRE[2] if q<3 else CRE[1] if lado<0 else CRE[0])
    for lado in (-1,1): s.r(int(cx+lado*13.5)-(2 if lado<0 else 1),bajo+13,4,2,ORO[3]); s.r(int(cx+lado*13.5)-(2 if lado<0 else 1),bajo+15,4,1,ORO[1])
    # techo: gajos que salen de la punta
    n=9
    for x in range(W):
        yb=borde(x)
        for y in range(ap,int(yb)+1):
            f=(y-ap)/(bajo-ap); r=3+(R-3)*(f**1.12) if f<=1 else R
            u=(x+.5-cx)/r
            if abs(u)>1: continue
            an=math.asin(max(-1,min(1,u))); g=an/math.pi*n+n*4+.5; k=int(g); fr=g-k
            P=CRE if k%2 else IND; t=.66-.40*u+.10*(1-f)+(.10 if .12<fr<.34 else 0)-(.16 if fr>.84 else 0)-(.10 if yb-y<3 else 0)
            s.px(x,y,tono(P[:5] if P is IND else P[:5],t*.95))
    # faldón con picos y ribete dorado
    for x in range(W):
        u=(x+.5-cx)/R
        if abs(u)>1: continue
        yb=borde(x); an=math.asin(u); g=an/math.pi*n+n*4+.5; k=int(g); fr=g-k; largo=2.5+4.5*math.sin(math.pi*fr)
        P=CRE if k%2==0 else IND
        for y in range(int(yb)+1,int(yb+largo)+1): s.px(x,y,tono(P[:5],.5-.34*u-(.2 if y>=int(yb+largo) else 0)))
        s.px(x,int(yb),ORO[4 if u<-.2 else 3 if u<.5 else 2]); s.px(x,int(yb)-1,ORO[2 if u<.5 else 1])
    # remate y banderín
    s.r(cx-4,ap-1,8,3,ORO[3]); s.r(cx-4,ap+1,8,1,ORO[1]); s.r(cx-3,ap-1,3,1,ORO[5]); s.r(cx-1,0,2,ap,MAD[4]); s.r(cx,0,1,ap,MAD[2])
    contorno(s); return s
def bandera(f):   # banderín que ondea, 4 fotogramas
    s=L(22,14)
    for x in range(18):
        d=round(math.sin(x*.42-f*math.pi/2)*(x/18)*1.8); alto=9-int(x*.0)
        for y in range(alto):
            if x>13 and abs(y-4)<(x-13)*1.0: continue
            t=math.sin(x*.42-f*math.pi/2+.8); s.px(1+x,2+y+d,'#ff7a86' if t>.45 else '#e04a5c' if t>-.5 else '#b02c40')
    contorno(s); return s

# ---------- El tablón ----------
def tablon():
    W,H=62,60; s=L(W,H)
    for x in (7,50): tabla(s,x,12,5,45,3+x,ver=True,base=3)
    tabla(s,5,15,52,31,9,base=2)
    for y in (22,30,38): s.r(6,y,50,1,MAD[1]); s.r(6,y+1,50,1,MAD[3])
    s.marco(5,15,52,31,MAD[4],2); s.r(5,44,52,2,MAD[2]); s.r(55,16,2,29,MAD[2]); s.r(7,17,48,1,MAD[1]); s.r(7,17,1,27,MAD[1])
    # tejadillo
    for y in range(9):
        m=int(y*.9)
        for x in range(31-22-m,31+22+m):
            u=(x-31)/(22+m); k=((x+ (y//3)*3)//6); s.px(x,4+y,('#e2705a' if y%3==0 else '#c44a3f' if y%3==1 else '#8f2f36') if u<.55 else ('#c44a3f' if y%3==0 else '#a33a3a' if y%3==1 else '#74262f'))
    s.r(9,3,44,1,'#f0927a'); s.r(1,13,60,1,'#5e1f2b')
    # papeles
    def papel(x,y,w,h,c,sello,torc=0):
        s.r(x+1,y+2,w,h,'#3a2016')
        s.r(x,y,w,h,c[0]); s.r(x,y+h-1,w,1,c[1]); s.r(x+w-1,y,1,h,c[1])
        for j in range(y+3,y+h-2,2): s.r(x+2,j,w-4-((j*7+x)%3),1,c[2])
        s.r(x+w//2-1,y-1,2,2,sello); s.px(x+w//2-1,y-1,'#ffffff')
    c1=('#fff3d2','#d9c094','#b89a72'); c2=('#e6f0ff','#aebfe0','#8398c4'); c3=('#ffe0dc','#dfa7a4','#bd7f80')
    papel(10,20,11,14,c1,'#e04a5c'); papel(24,19,12,11,c2,'#ffc53d'); papel(39,21,13,14,c1,'#4a58bd'); papel(23,33,13,10,c3,'#e04a5c'); papel(11,37,10,6,c2,'#5fb53c'); papel(41,38,10,6,c1,'#ffc53d')
    contorno(s); return s

# ---------- El puesto ----------
VER=['#1f5a3a','#2f7a45','#46a354','#6cc76a','#a2e58c','#d6f8bd']
def puesto():
    W,H=80,72; s=L(W,H)
    for x in (8,67): tabla(s,x,18,5,48,x,ver=True,base=2)
    s.r(13,24,54,22,'#2b1a26'); s.r(13,24,54,3,'#1c1020')
    # estante de detrás con frascos
    s.r(13,36,54,2,MAD[2]); s.r(13,38,54,1,MAD[0])
    for i,(x,c,d) in enumerate(((17,'#6fd6f2','#2f83ea'),(24,'#ff9f6b','#d9552e'),(31,'#b58cff','#7443c4'),(45,'#8fe08a','#33934c'),(52,'#ffe27a','#d98b1f'),(59,'#ff9ec0','#c43f7a'))):
        s.r(x,30,5,6,d); s.r(x,30,2,5,c); s.px(x,30,'#ffffff'); s.r(x+1,28,3,2,'#e8dcc8')
    # mostrador
    tabla(s,5,46,70,5,5,base=4); s.r(5,50,70,1,MAD[1])
    tabla(s,7,51,66,15,8,base=2)
    for x in range(7,73,11): s.r(x,51,1,15,MAD[0]); s.r(x+1,51,1,15,MAD[3])
    s.r(7,51,66,2,MAD[0])
    # fruta y monedas en el mostrador
    def bola(x,y,r,c): 
        o=mez(c,O,.45); l=mez(c,'#ffffff',.5)
        s.circ(x,y,r,lambda dx,dy,d: o if (dx+dy)>r*.75 else l if dx<-r*.15 and dy<-r*.2 else c)
    for x,y in ((14,44),(19,44),(16.5,40.5)): bola(x,y,3,'#e5394a'); s.px(int(x),int(y)-3,'#33934c')
    for x,y in ((27,45),(32,45),(29.5,42)): bola(x,y,2.6,'#3f78e8')
    for k,(x,y) in enumerate(((58,45),(62,45),(60,43),(66,45))): s.r(x-2,y-1,5,3,ORO[3]); s.r(x-2,y-1,4,1,ORO[5]); s.r(x-2,y+1,5,1,ORO[1])
    # toldo a rayas
    n=9
    for y in range(17):
        m=int(y*.55); x0,x1=8-m,W-8+m
        for x in range(x0,x1):
            g=(x-x0)/(x1-x0)*n; k=int(g); fr=g-k; P=CRE if k%2 else VER; t=.72-.022*y-.26*((x-x0)/(x1-x0))+(.12 if y<2 else 0)-(.14 if fr>.86 else 0); s.px(x,6+y,tono(P[:5],t))
    x0,x1=8-9,W-8+9
    for x in range(max(0,x0),min(W,x1)):
        g=(x-x0)/(x1-x0)*n; k=int(g); fr=g-k; P=CRE if k%2 else VER; largo=3+4.2*math.sin(math.pi*fr)
        for y in range(int(largo)): s.px(x,23+y,tono(P[:5],.5-.2*((x-x0)/(x1-x0))-(.22 if y>=int(largo)-1 else 0)))
    s.r(8,5,W-16,1,VER[5])
    contorno(s); return s

# ---------- El baúl y la caja ----------
def almacen():
    W,H=60,48; s=L(W,H)
    # caja de detrás
    tabla(s,30,6,25,24,21,base=3); s.marco(30,6,25,24,MAD[4],3); s.r(30,27,25,3,MAD[2]); s.r(52,8,3,20,MAD[2])
    for k in range(17): s.r(33+k,9+k,2,1,MAD[4]); s.px(33+k,10+k,MAD[1])
    # saco
    s.circ(49,34,8.5,lambda dx,dy,d: '#8d6f4a' if dx+dy>7 else '#e8cf9c' if dx+dy<-4 else '#c9a972'); s.r(45,24,8,4,'#c9a972'); s.r(45,24,3,3,'#e8cf9c'); s.r(44,28,10,2,'#a03a3a'); s.r(44,28,4,1,'#d9605a'); s.r(41,40,16,3,'#a58455')
    # baúl
    x,y,w=3,17,34
    for j in range(11):   # tapa curva
        d={0:4,1:2,2:1}.get(j,0); 
        for i in range(d,w-d): s.px(x+i,y+j,tono(MAD,.86-.05*j-.18*(i/w)))
    tabla(s,x,y+11,w,17,33,base=2); s.r(x,y+11,w,2,MAD[0]); s.r(x,y+19,w,1,MAD[1])
    GR=['#3b4060','#5d668c','#8b95bd','#bcc6e6','#e8eeff']
    for i in (4,w-8):
        s.r(x+i,y+1,4,27,GR[2]); s.r(x+i,y+1,1,27,GR[3]); s.r(x+i+3,y+1,1,27,GR[1]); s.r(x+i,y,4,1,GR[4])
        for j in (4,15,23): s.px(x+i+1,y+j,GR[4]); s.px(x+i+2,y+j+1,GR[0])
    s.r(x+w//2-4,y+8,8,9,ORO[2]); s.r(x+w//2-4,y+8,8,1,ORO[5]); s.r(x+w//2-4,y+8,1,9,ORO[4]); s.r(x+w//2+3,y+9,1,8,ORO[0]); s.r(x+w//2-1,y+11,2,4,O)
    contorno(s); return s

# ---------- La hoguera ----------
def lena():
    W,H=40,26; s=L(W,H); r=random.Random(4)
    for k in range(12):   # piedras
        a=k/12*2*math.pi; x,y=20+15.5*math.cos(a),15+7.2*math.sin(a); q=2.7+r.random()*.9
        s.circ(x,y,q,lambda dx,dy,d: '#5f5a72' if dx+dy>1.6 else '#c4bfd4' if dx+dy<-1.6 else '#928ca6')
    s.circ(20,14,9,lambda dx,dy,d: None if abs(dy)>5.2 else '#2b1420' if d>7 else '#4a1d1c' if d>4 else '#7a2a1a')
    for (x0,y0,x1,y1) in ((10,18,28,9),(12,9,30,18)):   # leños cruzados
        n=22
        for i in range(n):
            t=i/(n-1); x,y=x0+(x1-x0)*t,y0+(y1-y0)*t
            for q in range(-2,3): s.px(round(x),round(y+q),MAD[4] if q==-2 else MAD[3] if q==-1 else MAD[2] if q<2 else MAD[0])
        s.circ(x1,y1,2.4,lambda dx,dy,d: MAD[5] if d<1.2 else MAD[3])
    contorno(s); return s
def llama(f,n=6):
    W,H=28,36; s=L(W,H); ph=f/n*2*math.pi
    def capa(alto,ancho,c,des,k):
        for y in range(H):
            t=(H-2-y)/alto
            if t<0 or t>1: continue
            m=ancho*(1-t)**.62*(1-.28*math.exp(-((t-.0)/.16)**2)); cx=14+math.sin(t*4.2+ph+des)*2.6*t+math.sin(t*9-ph*2+des)*1.0*t
            m*=1+.16*math.sin(t*11-ph*2+des)
            for x in range(W):
                if abs(x+.5-cx)<=m: s.px(x,y,c)
    a=[1,.93,1.04,.96,1.02,.9][f]
    capa(30*a,11.2,'#d63a26',0,0); capa(25*a,9,'#ff7a26',.5,1); capa(17.5*a,6.4,'#ffc23a',1.1,2); capa(10*a,3.8,'#fff3b8',1.7,3)
    # lengua suelta
    y=int(3+(f*3)%7); x=14+round(math.sin(ph+1)*4); s.r(x,y,2,3,'#ff7a26'); s.px(x,y+3,'#ffc23a')
    return s

# ---------- Lo pequeño ----------
def poste():
    s=L(40,40); tabla(s,17,8,5,29,2,ver=True,base=3)
    def flecha(x,y,w,h,der,sem):
        tabla(s,x,y,w,h,sem,base=4)
        for j in range(h):
            k=h//2-abs(j-h//2); 
            for q in range(k+1): s.px(x+w+q if der else x-1-q,y+j,MAD[4] if j<h//2 else MAD[2])
    flecha(8,9,24,9,True,5); flecha(9,21,19,8,False,6)
    for x in (12,17,22): s.r(x,13,3,1,MAD[1])
    for x in (13,18): s.r(x,24,3,1,MAD[1])
    contorno(s); return s
def muneco():
    s=L(34,44); PA=['#8a5f2c','#b8863c','#dcae55','#f3d07c','#fff0b8']
    tabla(s,15,24,4,18,7,ver=True,base=2); tabla(s,3,20,28,4,8,base=3)
    s.circ(17,23,8.5,lambda dx,dy,d: tono(PA,.62-(dx+dy)/26+(.1 if int(dx*2+dy)%4==0 else 0)))
    s.circ(17,10,7.5,lambda dx,dy,d: tono(PA,.66-(dx+dy)/24+(.1 if int(dx-dy*2)%5==0 else 0)))
    for a,c in ((6.2,'#e04a5c'),(4.3,'#fff5dd'),(2.4,'#e04a5c')): s.circ(17,24,a,c)
    s.r(11,16,13,2,'#a03a3a'); s.r(11,16,6,1,'#d9605a')
    for x in (13,19): s.r(x,8,2,3,O)
    s.r(15,13,5,1,O)
    for x in (2,30): 
        for q in range(4): s.r(x-(1 if x<9 else 0)+(q%2),18+q*2,3,1,PA[3])
    contorno(s); return s
def tronco():
    s=L(34,18)
    for j in range(11):
        d={0:2,1:1,10:1}.get(j,0)
        for i in range(4+d,31): s.px(i,4+j,tono(MAD,.9-.075*j-(.12 if (i*3+j)%11==0 else 0)))
    s.circ(6,9.5,5.4,lambda dx,dy,d: MAD[1] if d>4.5 else MAD[5] if d>3.2 else MAD[4] if d>2 else MAD[5] if d>1 else MAD[3])
    s.r(20,3,5,2,'#5fb53c'); s.r(21,2,3,1,'#8be05e')
    contorno(s); return s
def farol():
    s=L(18,42); tabla(s,8,12,3,28,3,ver=True,base=2); s.r(5,38,9,3,'#5f5a72'); s.r(5,38,5,1,'#c4bfd4')
    s.r(4,2,11,2,'#5d668c'); s.r(6,1,7,1,'#8b95bd'); s.r(4,12,11,2,'#3b4060'); s.r(5,4,9,8,'#ffc23a'); s.r(6,5,6,6,'#fff3b8'); s.r(5,4,1,8,'#8b95bd'); s.r(13,4,1,8,'#3b4060'); s.r(9,4,1,8,'#c4741a')
    contorno(s); return s
def cartel_mata(): 
    s=L(14,10)
    for x,h,c in ((2,5,'#2f8a12'),(4,8,'#4fb81e'),(6,6,'#7ee03a'),(8,9,'#4fb81e'),(10,6,'#2f8a12'),(11,4,'#4fb81e')): s.r(x,10-h,1,h,c); s.px(x+(1 if x>6 else -1),10-h,c)
    return s


# Copas de árbol para el bosque de alrededor, con los verdes de los setos del tileset
HOJ=['#0f3606','#1c560b','#2f7d10','#4aa81a','#74cf2c','#a9ee55']
def arbol(sem,W=50,H=56):
    s=L(W,H); r=random.Random(sem); R_=lambda x,y: random.Random(x*92821+y*68917+sem*77).random()
    tabla(s,W//2-4,H-14,8,13,sem,ver=True,base=2); s.r(W//2-7,H-3,14,2,MAD[1])
    D=[(W*.5,H*.60,15.5),(W*.27,H*.55,11.5),(W*.74,H*.55,11.5),(W*.36,H*.36,12.5),(W*.65,H*.36,12.5),(W*.5,H*.24,11.5),(W*.5,H*.44,13.5)]
    D=[(x+r.uniform(-1.6,1.6),y+r.uniform(-1.4,1.4),q+r.uniform(-.8,.8)) for x,y,q in D]
    for cx,cy,q in D:
        for j in range(int(cy-q)-1,int(cy+q)+2):
            for i in range(int(cx-q)-1,int(cx+q)+2):
                x,y=i+.5-cx,j+.5-cy; d=math.hypot(x,y)+math.sin(math.atan2(y,x)*9+sem+q)*.8
                if d>q: continue
                n=R_(i//2,j//2)*.5+R_(i//3+9,j//2+4)*.5; t=.50-.32*(x*.7+y*1.1)/q+(n-.5)*.62-(.26 if d>q-1.5 and y>-q*.2 else 0)
                s.px(i,j,tono(HOJ,min(.99,max(.17,t))))
    contorno(s,HOJ[0]); return s
L_=[('carpa',carpa()),('tablon',tablon()),('puesto',puesto()),('almacen',almacen()),('lena',lena()),('poste',poste()),('muneco',muneco()),('tronco',tronco()),('farol',farol()),('mata',cartel_mata()),('arbol0',arbol(3)),('arbol1',arbol(8)),('arbol2',arbol(15,44,50))]+[(f'llama{i}',llama(i)) for i in range(6)]+[(f'bandera{i}',bandera(i)) for i in range(4)]
# hoja: se colocan en filas
x=y=alto=0; pos={}; ANCHO=256; sitios=[]
for n,o in sorted(L_,key=lambda t:-t[1].h):
    if x+o.w>ANCHO: x=0; y+=alto+1; alto=0
    sitios.append((n,o,x,y)); pos[n]=(x,y,o.w,o.h); x+=o.w+1; alto=max(alto,o.h)
hoja=L(ANCHO,y+alto)
for n,o,a,b in sitios: hoja.pega(o,a,b)
sal=os.path.join(IMG,'mazmorras','campamento.png'); hoja.guarda(sal)
print(hoja.w,hoja.h); print('{'+','.join(f"{n}:[{','.join(map(str,v))}]" for n,v in sorted(pos.items()))+'}')
