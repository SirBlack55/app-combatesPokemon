# Duelo de Torres: castillos, torres del campo, banderas, hechizos, Poké Balls grandes y demás piezas. Deja img/torres/piezas.png y js/torres/piezas-datos.js (dónde cae cada una).
# Uso: python3 docs/dibujos/castillo.py   (necesita Pillow). Los campos de batalla los dibuja arenas.py. Una arena nueva: sus colores en PIEDRA, con el mismo nombre que su tema en cartas.js.
from px import *
from piezas import *
import math,random
O='#2a1526'   # el contorno de todo el modo
PIEDRA={'roca':['#4b465a','#6b657c','#8d86a0','#b0a9c0','#d2cddd','#f2eff8'],'agua':['#42688c','#6592b8','#8ebbd8','#b8dbee','#dcf1fb','#ffffff'],'arena':['#7a5234','#a67a4a','#cca168','#e6c68c','#f6dfb0','#fff5da'],
 'flores':['#575f58','#7a8578','#a0ab99','#c5cdb8','#e2e7d3','#fbfcf0'],'ciudad':['#413a66','#5d5590','#7f77b2','#a39cd0','#c8c3e8','#ecebfa'],'lava':['#2a1822','#45292f','#66403f','#8c5b52','#b37e6a','#dca98c'],'noche':['#1d2352','#2f3a7c','#4655a2','#6676c4','#93a2e0','#ccd6f8']}
ROJO_T=['#701a2c','#a82a40','#d84656','#f37c80','#ffc0ba']; AZUL_T=['#1d367e','#2d57b8','#4880e6','#7cafff','#c6e0ff']; ORO=['#8a5212','#c98420','#f5b52c','#ffd95a','#fff4b4']; MAD=['#4a2817','#6e4024','#935b34','#b97a48','#dca068','#f6c890']
EQ=[AZUL_T,ROJO_T]
# ---------- Piedra ----------
def muro(o,x,y,w,h,P,sem=1,redondo=True,sillar=(8,5),luz=.80,caida=.56):   # pared de sillares; redonda = la luz resbala hacia la derecha
    r=random.Random(sem); sw,sh=sillar; B={}
    for j in range(h):
        f=j//sh
        for i in range(w):
            u=(i+.5)/w; c=(i+(f%2)*(sw//2))//sw; k=B.setdefault((f,c),r.uniform(-.07,.07))
            t=(luz-abs(u-.26)*caida*(1.35 if u>.26 else .9) if redondo else luz-.20*u)+k-.06*(j/h)
            if j%sh==sh-1: t-=.15
            elif (i+(f%2)*(sw//2))%sw==sw-1: t-=.13
            elif j%sh==0: t+=.07
            o.px(x+i,y+j,tono(P,max(.02,min(.98,t))))
def almenas(o,x,y,w,P,m=5,g=3,h=5,luz=.9):   # dientes de la muralla, empezando y acabando en diente
    n=max(2,round((w+g)/(m+g))); 
    for k in range(n):
        a=round(x+(w-m)*k/(n-1)); u=(k+.5)/n
        for j in range(h):
            for i in range(m): o.px(a+i,y+j,tono(P,max(.05,min(.98,luz-.42*abs(u-.25)+(.10 if j==0 else 0)-(.24 if i==m-1 else 0)))))
def cono(o,cx,y,w,h,P,panza=1.15):   # tejado de punta, con tejas
    for j in range(h):
        m=(w/2)*((j+1)/h)**panza
        for i in range(int(cx-m),int(cx+m)+(1 if (cx+m)%1 else 0)):
            u=(i+.5-cx+m)/(2*m+.01); t=.86-.66*abs(u-.24)*1.2-(.14 if (h-1-j)%4==0 else 0)-(.08 if ((i+((h-1-j)//4)*2)%4==0 and j>5) else 0); o.px(i,y+j,tono(P,max(.04,min(.97,t))))
def ventana(o,x,y,w=4,h=7,v='#ffe08a',P=None):   # ventana con arco, encendida
    for j in range(h):
        d=1 if j==0 and w>2 else 0
        o.r(x+d,y+j,w-2*d,1,v if j>1 else '#fff6c8')
    o.r(x-1,y+1,1,h,O); o.r(x+w,y+1,1,h,O); o.r(x,y-1,w,1,O) if w<4 else o.r(x+1,y-1,w-2,1,O); o.px(x,y,O) if w>3 else None; o.px(x+w-1,y,O) if w>3 else None; o.r(x-1,y+h,w+2,1,P[4] if P else '#ffffff')
def pendon(o,x,y,w,h,P,emb=True,oro=True):   # tela colgada, acabada en dos puntas
    for j in range(h):
        for i in range(w):
            u=i/w; c=(w-1)/2; d=abs(i-c)
            if j>=h-4 and d<(j-(h-5))*.95*(w/2)/4: continue
            t=.74-.34*u+(.10*math.sin(i*1.1)); o.px(x+i,y+j,tono(P,max(.1,min(.9,t))))
            if oro and (i in(0,w-1) or j in(0,)): o.px(x+i,y+j,ORO[3] if i==0 or j==0 else ORO[2])
    o.r(x-1,y-1,w+2,1,ORO[2]); o.r(x-1,y-1,1,2,ORO[3])
    if emb:   # una bola, como emblema
        q=min(w,h)*.27; cx,cy=x+w/2,y+h*.42
        o.circ(cx,cy,q,lambda dx,dy,d: '#ffffff' if d<q*.34 else P[0] if d<q*.62 or abs(dy)<.55 else '#ffffff')
def porton(o,cx,y,w,h,P):   # puerta con arco y rastrillo a medio subir; pies en y+h
    for j in range(h):
        k=h*.42; m=w/2*math.sqrt(max(0,1-max(0,(k-j)/k)**2)) if j<k else w/2
        for i in range(int(cx-m)-2,int(cx+m)+2):
            d=abs(i+.5-cx)
            o.px(i,y+j,tono(P,.95-(i-cx+m)/(2*m+4)*.35-(.18 if (j%4)==3 else 0)) if d>m-.2 else '#1a0c18' if j>h*.5 else ('#b98a50' if (i-int(cx))%4==0 or j%4==0 else '#1a0c18'))
# ---------- El castillo de la portada: torreón con el rey, dos agujas y una torre a cada lado ----------
CW,CH=154,118
def castillo(tema,eq=0,sem=4):
    P=PIEDRA[tema]; T=EQ[eq]; o=L(CW,CH); c=CW/2; B=CH-2
    def aguja(x,w,y0,y1,hc):   # torre alta con tejado de punta
        s=L(CW,CH); muro(s,x,y0,w,y1-y0,P,sem+x); s.r(x-1,y0-2,w+2,3,tono(P,.9)); s.r(x-1,y0+1,w+2,1,tono(P,.25)); cono(s,x+w/2,y0-2-hc,w+6,hc,T); s.r(x+w//2-1,y0-2-hc-3,2,4,ORO[2]); ventana(s,x+w//2-2,y0+8,4,7,P=P); contorno(s,O); o.pega(s,0,0)
    aguja(33,20,44,92,26); aguja(CW-53,20,44,92,26)
    s=L(CW,CH)   # lienzos de muralla
    for a,w in ((20,34),(CW-54,34)): muro(s,a,B-30,w,30,P,sem+a,False,luz=.70); almenas(s,a,B-35,w,P,5,4,5,.84)
    contorno(s,O); o.pega(s,0,0)
    s=L(CW,CH)   # torreón del rey
    muro(s,int(c)-25,56,50,B-56,P,sem,True,(9,6),.84,.44); s.r(int(c)-28,52,56,5,tono(P,.88)); s.r(int(c)-28,57,56,1,tono(P,.2))
    for i in range(int(c)-28,int(c)+28): s.px(i,56,tono(P,.62-.3*(i-c+28)/56))
    for k in range(7): s.r(int(c)-26+k*8,58,4,2,tono(P,.42))
    almenas(s,int(c)-28,46,56,P,6,4,6,.95); contorno(s,O); o.pega(s,0,0)
    pendon(o,int(c)-20,63,10,22,T,False); pendon(o,int(c)+10,63,10,22,T,False); pendon(o,int(c)-7,60,14,24,T); porton(o,c,B-29,20,29,P)
    for a in (2,CW-30):   # torres de los lados, de frente
        s=L(CW,CH); muro(s,a+2,72,24,B-72,P,sem+a+3,True,(7,5),.84,.60); s.r(a,67,28,5,tono(P,.9)); s.r(a,72,28,1,tono(P,.2)); 
        for i in range(28): s.px(a+i,71,tono(P,.60-.3*i/28))
        almenas(s,a,61,28,P,5,3,6,.95); contorno(s,O); o.pega(s,0,0); pendon(o,a+8,76,12,20,T); 
    return o
# ---------- Torres del campo: desde arriba y de frente. El Pokémon se pone entre la torre y su almena de delante ----------
def plataforma(o,x,y,w,ry,P):   # suelo ovalado de arriba, con su borde
    cx,cy=x+w/2,y+ry; 
    for j in range(int(ry*2)):
        for i in range(w):
            dx,dy=(i+.5-w/2)/(w/2),(j+.5-ry)/ry; d=math.hypot(dx,dy)
            if d<=1: o.px(x+i,y+j,tono(P,.90-.10*dx-.12*dy) if d>.84 else tono(P,.30+.10*(dx+dy)) if d>.72 and dy<0 else tono(P,.56-.05*((i//5+j//3)%2)-.10*dy-.08*dx))
def corona_al(o,x,y,w,ry,P,atras,m=5,h=6):   # almenas siguiendo el borde del óvalo: las de atrás o las de delante
    n=9 if w<50 else 11
    for k in range(n):
        a=math.pi*(k+.5)/n; u=(1-math.cos(a))/2; X=x+w/2-math.cos(a)*(w/2-m/2-.2); Y=y+ry+(-1 if atras else 1)*math.sin(a)*(ry-.6); q=max(2,round(m*(.55+.45*math.sin(a))))
        for j in range(h):
            for i in range(q): o.px(X-q/2+i,Y-h+j+1,tono(P,max(.06,min(.98,(.66 if atras else .97)-.46*abs(u-.25)+(.08 if j==0 else 0)-(.22 if i==q-1 else 0)))))
def torre_campo(tema,eq,rey):
    P=PIEDRA[tema]; T=EQ[eq]; w,ry,alto=(58,11,34) if rey else (42,8,27); W_,H_=w+(20 if rey else 6),alto+ry*2+(16 if rey else 10); x=(W_-w)//2; y=(14 if rey else 8)
    a=L(W_,H_); f=L(W_,H_)
    for j in range(ry*2+alto):   # cuerpo: un cilindro
        for i in range(w):
            dx=(i+.5-w/2)/(w/2); borde=ry*math.sqrt(max(0,1-dx*dx)); 
            if ry-borde<=j<alto+ry+borde-1:
                fila=j-borde; u=(i+.5)/w; sil=int(fila//5); t=.80-abs(u-.26)*(.78 if u>.26 else .5)-(.14 if int(fila)%5==4 else 0)-(.11 if int(math.asin(max(-1,min(1,dx)))*9+(sil%2)*1.5)%3==0 and (int(math.asin(max(-1,min(1,(i-.5-w/2)/(w/2))))*9+(sil%2)*1.5)%3!=0) else 0)-.10*(fila/alto)
                a.px(x+i,y+j,tono(P,max(.02,min(.97,t))))
    if rey:   # torretas con tejado, una a cada lado
        for s_,xx in ((0,x-8),(1,x+w-8)):
            s=L(W_,H_); muro(s,xx,y+8,16,alto+6,P,7+s_,True,(6,5)); s.r(xx-1,y+5,18,3,tono(P,.92)); s.r(xx-1,y+8,18,1,tono(P,.22)); cono(s,xx+8,y-11,20,17,T); s.r(xx+7,y-13,2,3,ORO[2]); contorno(s,O); a.pega(s,0,0)
    plataforma(a,x,y,w,ry,P); corona_al(a,x,y,w,ry,P,True); a=contorno(a,O)
    corona_al(f,x,y,w,ry,P,False); 
    # cornisa de delante
    for i in range(w):
        dx=(i+.5-w/2)/(w/2); borde=ry*math.sqrt(max(0,1-dx*dx)); u=(i+.5)/w
        for j,t in ((0,.95),(1,.86),(2,.24)): a.px(x+i,y+ry+borde+j,tono(P,max(.05,t-.34*abs(u-.25)))) if a.p[x+i,min(H_-1,int(y+ry+borde+j))][3] else None
    g=12 if rey else 10; pendon(a,W_//2-g//2-(1 if rey else 0),y+ry*2+4,g+(2 if rey else 0),alto-ry-(1 if rey else 2)+(4 if rey else 4),T)
    fr=L(W_,H_); fr.pega(f,0,0); contorno(fr,O)
    return a,fr
CAS=['#6b4326','#94633a','#c08a56']
def ruina(tema,rey,sem=5):   # lo que queda de una torre
    P=PIEDRA[tema]; r=random.Random(sem+rey); w,h=(66,34) if rey else (48,26); o=L(w,h); cx=w/2
    for i in range(w):   # muro roto
        dx=(i+.5-cx)/(w/2-3); 
        if abs(dx)>=1: continue
        b=6*math.sqrt(1-dx*dx); al=(9 if rey else 7)*(.5+.5*abs(math.sin(i*.55+sem)))+(3 if i%7<3 else 0)
        for j in range(int(al)): o.px(i,h-9+b-j,tono(P,max(.05,min(.95,.74-.55*abs((i/w)-.26)+(.16 if j>=int(al)-1 else 0)-(.14 if j%5==4 else 0)))))
    for k in range(26 if rey else 17):   # cascotes
        a=r.random()*6.28; d=r.random()**.6; x,y=cx+math.cos(a)*d*(w/2-5),h-10+math.sin(a)*d*7; q=r.choice((2,3,3,4,5)); 
        for j in range(q):
            for i in range(q+1): o.px(x+i-q/2,y+j-q/2,tono(P,max(.06,min(.96,.9-.16*j-.10*i+r.uniform(-.06,.06)))))
        o.r(x-q/2,y+q/2,q+1,1,tono(P,.05))
    return contorno(o,O)
def bandera(eq,f):   # ondea: 4 dibujos
    T=EQ[eq]; o=L(20,26); o.r(2,1,2,24,MAD[3]); o.r(3,1,1,24,MAD[1]); o.r(1,0,4,2,ORO[3])
    for i in range(14):
        d=round(1.7*math.sin(i*.55-f*math.pi/2)*(i/13)); h=11-(0 if i<11 else (i-10)*0)
        for j in range(h):
            if i>=10 and abs(j-5)<(i-9): continue
            o.px(4+i,2+j+d,tono(T,max(.08,min(.94,.66+.26*math.sin(i*.55-f*math.pi/2+1.0)-.05*j/2))))
    return contorno(o,O)
# ---------- Hechizos: el dibujo de su carta, 40 × 40 ----------
def banda(o,C,curva=0):   # fondo a franjas con el borde punteado
    n=len(C)
    for j in range(o.h):
        for i in range(o.w):
            v=(j+curva*math.cos(i/o.w*math.pi*2))/o.h*n; k=max(0,min(n-1,int(v)))
            if v-int(v)>.72 and (i+j)%2 and k<n-1: k+=1
            o.px(i,j,C[k])
def poli(o,P,c):   # polígono relleno
    ys=[p[1] for p in P]
    for y in range(int(min(ys)),int(max(ys))+1):
        X=[]
        for (x0,y0),(x1,y1) in zip(P,P[1:]+P[:1]):
            if (y0<=y+.5<y1) or (y1<=y+.5<y0): X.append(x0+(y+.5-y0)/(y1-y0)*(x1-x0))
        X.sort()
        for q in range(0,len(X)-1,2):
            for x in range(round(X[q]),round(X[q+1])): o.px(x,y,c(x,y) if callable(c) else c)
def brillo(o,x,y,r=2,c='#ffffff'): o.r(x-r,y,2*r+1,1,c); o.r(x,y-r,1,2*r+1,c)
def h_terremoto():
    o=L(40,40); banda(o,['#ffd98a','#f7bd62','#e89c48','#d07f3a']); r=random.Random(3)
    for k,(x,y,q) in enumerate(((7,9,5),(31,7,6),(20,12,4),(35,19,3),(4,20,3))):   # rocas que saltan
        b=L(16,16); b.circ(8,8,q,lambda dx,dy,d: tono(['#4f3020','#7a4e30','#a87448','#d8a468','#f6d49a'],.62-(dx+dy*1.2)/(q*2.6)) if abs(dx)+abs(dy)<q*1.25 else None); contorno(b,'#3a1e14'); o.pega(b,x-8,y-8)
        for j in range(3): o.px(x-1+j,y+q+3+j*2,'#fff0c0')
    for i in range(40):   # suelo que se abre
        h=14+int(3*math.sin(i*.5)+2*math.sin(i*1.3)); lado=abs(i-20); h+=max(0,6-lado)//2
        for j in range(h): o.px(i,39-j,tono(['#4f3020','#6e4428','#8f5e36','#b47e4a','#dcac6c'],max(.05,.25+.62*(j/h)-(.2 if (i*2+j*3)%11==0 else 0))))
        o.px(i,39-h,'#3a1e14')
    for (x0,y0,x1,y1,w) in ((20,24,17,40,5),(18,31,6,36,3),(19,29,33,35,3)):
        n=20
        for k in range(n): 
            x=x0+(x1-x0)*k/n+1.4*math.sin(k*1.1); y=y0+(y1-y0)*k/n; m=w*(.35+.65*k/n) if x1==17 else w*(1-.8*k/n); o.r(x-m/2-1,y,m+2,1,'#3a1e14'); o.r(x-m/2,y,m,1,'#ff8a3c' if k%3 else '#ffd45a')
    return o
def h_ventisca():
    o=L(40,40); banda(o,['#3f78d0','#4f92e2','#68b2f0','#92d2fa','#c4eefe'],2); r=random.Random(8)
    for k in range(26): x,y=r.randrange(40),r.randrange(40); o.px(x,y,'#ffffff'); (o.px(x+1,y,'#e6f9ff') if k%2 else None)
    for k in range(5):   # rachas
        y=5+k*8; n=14+k%3*4; x=(k*17)%22
        for i in range(n): o.px(x+i,y+round(1.6*math.sin(i*.4+k)),'#e6f9ff')
    s=L(40,40)
    for q in range(6):   # copo
        a=q*math.pi/3+math.pi/2; ca,sa=math.cos(a),math.sin(a)
        for d in range(0,30): t=d/2; s.r(20+ca*t-1,20+sa*t-1,2,2,'#ffffff')
        for t,l in ((8,5),(12,4)):
            for g in (-1,1):
                b=a+g*.95
                for d in range(l*2): s.r(20+ca*t+math.cos(b)*d/2-1,20+sa*t+math.sin(b)*d/2-1,2,2,'#ffffff')
    s.circ(20,20,3.4,'#bdeaff'); contorno(s,'#2a5aa8'); o.pega(s,0,0); return o
def h_trueno():
    o=L(40,40); banda(o,['#2a2150','#3a2f6e','#50448e','#6c5fae']); r=random.Random(5)
    for cx,cy,q in ((5,4,9),(18,2,10),(33,5,10),(25,8,7),(11,9,6)): o.circ(cx,cy,q,lambda dx,dy,d,q=q: tono(['#4a4470','#68628e','#8c86b0','#b6b0d0'],.5-(dx+dy*1.6)/(q*2.4)))
    Z=[(23,8),(11,23),(18,23),(12,38),(31,18),(23,18),(29,8)]; s=L(40,40); poli(s,Z,lambda x,y: '#fff8c8' if x-y*-.55<30 and y<22 else '#ffd93c' if y<30 else '#ffb52e'); contorno(s,'#7a3c10'); g=L(40,40)
    for j in range(40):
        for i in range(40):
            if s.p[i,j][3]==0 and any(0<=i+a<40 and 0<=j+b<40 and s.p[i+a,j+b][3] for a in range(-3,4) for b in range(-3,4) if abs(a)+abs(b)<4) and (i+j)%2: g.px(i,j,'#ffe98a')
    o.pega(g,0,0); o.pega(s,0,0)
    for x,y in ((5,26),(34,28),(7,34),(33,36)): brillo(o,x,y,1,'#ffe98a')
    return o
def h_deseo():
    o=L(40,40); banda(o,['#5a3f9a','#8a52b4','#c26ac0','#f08cc0','#ffb8cc']); r=random.Random(2)
    for k in range(16): o.px(r.randrange(40),r.randrange(28),'#ffe6f6')
    for k in range(26):   # estela
        t=k/26; x,y=3+22*t,37-20*t; w=1+5*t
        for j in range(int(w)+1): o.px(x,y-w/2+j,('#fff6c0','#ffd6ec','#bdf0ff')[j%3] if (k+j)%5 else '#ffffff')
    s=L(40,40); cx,cy=25,16
    P=[]
    for k in range(10): a=-math.pi/2+k*math.pi/5; q=12.5 if k%2==0 else 5.8; P.append((cx+math.cos(a)*q,cy+math.sin(a)*q))
    poli(s,P,lambda x,y: '#fffbe0' if (x-cx)+(y-cy)<-4 else '#ffe066' if (x-cx)+(y-cy)<7 else '#ffb93a'); contorno(s,'#8a3c6a'); o.pega(s,0,0); brillo(o,22,12,2)
    for x,y,q in ((7,8,2),(35,31,2),(11,20,1),(37,5,1)): brillo(o,x,y,q)
    return o
def h_cometa():
    o=L(40,40); banda(o,['#1e1446','#33206a','#56308e','#8446a8','#b860b0']); r=random.Random(9)
    for k in range(14): o.px(r.randrange(40),r.randrange(24),'#d8c8ff')
    for cx,cy,q in ((12,27,8.5),(29,17,6),(33,34,4.5),(5,9,3)):
        n=int(q*3.4)
        for k in range(n,0,-1):   # cola de fuego hacia arriba a la derecha
            t=k/n; x,y=cx+k*.75,cy-k*.95; m=q*(1-t)**.8
            o.circ(x,y,max(.6,m),('#fff3b0' if t<.18 else '#ffc04c' if t<.36 else '#ff7a5a' if t<.58 else '#d84aa0' if t<.8 else '#8a46c8'))
        b=L(24,24); b.circ(12,12,q,lambda dx,dy,d,q=q: tono(['#3a1c58','#5c2f88','#8452b8','#b48ae0','#e6d0ff'],.58-(dx+dy)/(q*2.2)) if d<q-.2 else None)
        for a,c in ((-.3,.2),(.35,-.25),(.1,.5)): b.circ(12+a*q,12+c*q,max(.8,q*.22),'#4a2472')
        contorno(b,'#ffdc7a'); o.pega(b,cx-12,cy-12)
    return o
HECH={'terremoto':h_terremoto,'ventisca':h_ventisca,'trueno':h_trueno,'deseo':h_deseo,'cometa-draco':h_cometa}
# ---------- Poké Balls grandes, para abrirlas: entera, inclinada y en dos mitades ----------
NE='#22182e'; BLA=['#8a86a4','#b6b3ca','#dcdbe9','#f4f4fb','#ffffff']
BOLON={'poke':['#8a1a30','#c02c44','#ea4858','#ff8a88','#ffd2cc'],'super':['#1b3a88','#2a5cc0','#3f88ec','#7cb8ff','#d2e8ff'],'ultra':['#1a1828','#2e2b42','#484460','#726e90','#b4b0d0'],'torneo':['#4a1a7c','#6f2fae','#9a52dc','#c68cff','#ecd6ff']}
def bolon(t,a=0,r=23,parte=None):   # r = radio · parte: 'a' la mitad de arriba, 'b' la de abajo
    P=BOLON[t]; R=23; W_=int(r*2+4); o=L(W_,W_); ca,sa=math.cos(a),math.sin(a)
    def f(dx,dy,d):
        dx,dy,d=dx*R/r,dy*R/r,d*R/r
        u,v=dx*ca+dy*sa,-dx*sa+dy*ca; b=math.hypot(u,v); luz=.43-.36*(dx*.62+dy*.92)/R-(.14 if d>R-4 and dx+dy>8 else 0)+(.20 if math.hypot(dx+9,dy+10)<5.5 else 0)+(.22 if math.hypot(dx+10.5,dy+11.5)<2.4 else 0)
        if parte=='a' and v>-1.6 or parte=='b' and v<1.6: return None
        if d>R-R/r: return NE
        if b<3.4 and not parte: return '#ffffff' if dx+dy<1 else '#cfcddd'
        if b<4.6 and not parte: return '#8a86a4'
        if b<7.2: return NE
        if abs(v)<1.9: return NE
        if v>0: return tono(BLA,max(.04,min(.97,luz+.34)))
        if t=='super' and 9<abs(u)<14.5 and -17<v<-4 and abs(u)-9>(v+17)*.12: return tono(BOLON['poke'],max(.1,min(.9,luz)))
        if t=='ultra' and (7<abs(u)<12 and v<-3.5 ): return tono(['#a8701a','#e0a22a','#ffcf3f','#ffe98a','#fff8d0'],max(.1,min(.95,luz)))
        if t=='torneo':
            if math.hypot(abs(u)-13,v+10)<4.6: return tono(['#8a1a6a','#d23a9a','#ff74c4','#ffb4e0'],max(.1,min(.95,luz)))
            if -14<v<-8 and abs(abs(u)-(2.2 if v<-11 else 1.0+(-8-v)*.4))<.9 and False: return '#ffffff'
        return tono(P,max(.04,min(.97,luz)))
    o.circ(W_/2,W_/2,r,f); return o
# ---------- Piezas sueltas ----------
def corona(P,w=15,h=12):
    o=L(w,h); 
    for i in range(1,w-1):
        u=i/(w-1); pico=min(abs(u-.08),abs(u-.5),abs(u-.92))*w; al=max(4,(h-3)-pico*1.35)
        for j in range(int(al)): o.px(i,h-2-j,tono(P,max(.08,min(.96,.80-.5*u-(.22 if j==2 else 0)+(.1 if j>al-2 else 0)))))
    for x in (1,w//2,w-2): o.px(x,h-2-int(h-3),P[4]); 
    for x in (4,w//2,w-5): o.px(x,h-3,'#ffffff')
    return contorno(o,O)
def energia():   # cristal de energía
    P=['#6a1a8a','#9a2fc0','#d050ec','#f08cff','#ffd6ff']; o=L(15,17); c=7.5
    for j in range(1,16):
        m=(j*.95 if j<7 else (16-j)*.72)+.2; m=min(m,6.2)
        for i in range(15):
            d=i+.5-c
            if abs(d)<=m: o.px(i,j,tono(P,max(.06,min(.97,.90-(d+m)/(2*m+.1)*.62-(.10 if j>9 else 0)+(.1 if j<5 else 0)))))
    return contorno(o,O)
def muneco():   # para practicar
    o=L(26,34); o.r(12,24,3,8,MAD[2]); o.r(12,24,1,8,MAD[4]); o.r(7,31,13,2,MAD[1]); o.r(2,14,22,3,MAD[3]); o.r(2,14,22,1,MAD[5]); o.r(2,16,22,1,MAD[1])
    o.circ(13,19,6.6,lambda dx,dy,d: tono(['#9a6a34','#c8944e','#e8be74','#f8dca0'],.60-(dx+dy)/15-(.16 if int(dy)%3==0 else 0))); o.circ(13,8,6,lambda dx,dy,d: tono(['#9a6a34','#c8944e','#e8be74','#f8dca0'],.64-(dx+dy*1.2)/13))
    o.circ(13,19,3.6,'#fff1d2'); o.circ(13,19,2.4,'#d84656'); o.circ(13,19,1,'#fff1d2'); o.r(10,7,2,3,O); o.r(15,7,2,3,O); o.r(7,12,12,2,'#d84656'); return contorno(o,O)
def copa():
    P=ORO; o=L(28,30)
    for j in range(15):
        m=9.5 if j<9 else 9.5-(j-8)*1.15
        for i in range(28):
            d=i+.5-14
            if abs(d)<=m: o.px(i,2+j,tono(P,max(.06,min(.97,.92-(d+m)/(2*m)*.72-(.1 if j==0 else 0)+(.1 if j==1 else 0)))))
    for s in (-1,1):
        for k in range(22): a=-1.2+k*.13; X=14+s*(9.5+4.6*math.cos(a)); Y=8+4.8*math.sin(a); o.r(X-1,Y-1,2,2,P[3] if s<0 else P[1])
    o.r(12,17,4,5,P[2]); o.r(12,17,1,5,P[4]); o.r(15,17,1,5,P[0]); o.r(8,22,12,2,P[3]); o.r(6,24,16,4,P[1]); o.r(6,24,16,1,P[4]); brillo(o,10,7,2); return contorno(o,O)
def carpa():   # la del torneo: toldo a rayas
    o=L(64,46); R_=['#8a1f34','#c23348','#ec5a66','#ff9a98']; B_=['#b8a8b8','#dccfd8','#f6eef2','#ffffff']
    for j in range(24):   # techo
        t=j/23; m=4+27*t**.8
        for i in range(64):
            d=i+.5-32
            if abs(d)<=m: f=int((d/m+1)*3.999); q=R_ if f%2==0 else B_; o.px(i,4+j,tono(q,max(.08,min(.95,.86-(d+m)/(2*m)*.55-.15*t))))
    for k in range(8):   # picos
        x0=1+k*7.75
        for j in range(5):
            for i in range(8):
                if abs(i-3.5)<4.2-j*.9: o.px(x0+i,28+j,tono(R_ if k%2==0 else B_,.62-.05*k))
    for j in range(13):   # lona y entrada
        for i in range(7,57): d=abs(i-32+.5); o.px(i,32+j,'#2a1526' if d<7-(0 if j>3 else (3-j)) else tono(B_ if (i//6)%2 else R_,.62-.008*i) )
    o.r(31,0,2,5,MAD[3]); return contorno(o,O)
def pedestal():
    o=L(76,24); P=PIEDRA['roca']
    for w,y,h in ((60,2,7),(72,9,13)):
        muro(o,(76-w)//2,y,w,h,P,w,False,(9,6),luz=.72); o.r((76-w)//2,y,w,2,P[5]); o.r((76-w)//2,y+h-1,w,1,P[0])
    o.r(8,5,60,2,ORO[2]); return contorno(o,O)
if __name__=='__main__':
    L_=[]
    for t in PIEDRA:
        L_.append(('cas-'+t,castillo(t))); 
        for rey,n in ((0,'lat'),(1,'rey')):
            for e in (0,1): a,f=torre_campo(t,e,rey); L_.append((f'{n}{e}-{t}',a))
            L_+=[(f'{n}F-{t}',f),(f'{n}R-{t}',ruina(t,rey))]
    for e in (0,1): L_+=[(f'ban{e}{f}',bandera(e,f)) for f in range(4)]
    L_+=[('h-'+k,f()) for k,f in HECH.items()]
    for b in BOLON: L_+=[('bola-'+b,bolon(b)),('bolaI-'+b,bolon(b,-.35)),('bolaD-'+b,bolon(b,.35)),('bolaA-'+b,bolon(b,parte='a')),('bolaM-'+b,bolon(b,r=14))]
    L_+=[('bolaB',bolon('poke',parte='b')),('coronaA',corona(AZUL_T)),('coronaR',corona(ROJO_T)),('coronaO',corona(ORO)),('energia',energia()),('muneco',muneco()),('copa',copa()),('carpa',carpa()),('pedestal',pedestal())]
    x=y=alto=0; pos={}; ANCHO=640; hoja=L(ANCHO,1400)
    for n,o in sorted(L_,key=lambda t:(-t[1].h,-t[1].w)):
        if x+o.w>ANCHO: x=0; y+=alto+1; alto=0
        hoja.pega(o,x,y); pos[n]=[x,y,o.w,o.h]; x+=o.w+1; alto=max(alto,o.h)
    hoja.im=hoja.im.crop((0,0,ANCHO,y+alto)); sal=os.path.join(IMG,'torres','piezas.png'); hoja.im.save(sal,optimize=True)
    open(os.path.join(IMG,'..','js','torres','piezas-datos.js'),'w').write('// DUELO DE TORRES · Dónde cae cada dibujo en img/torres/piezas.png: [x, y, ancho, alto]. Generado por docs/dibujos/castillo.py: no se cambia a mano.\n//  · cas-<tema> el castillo de la portada · lat0/lat1/rey0/rey1-<tema> torres del campo (0 azul, 1 roja), latF/reyF su almena de delante y latR/reyR sus ruinas\n//  · ban<bando><0-3> banderas · h-<hechizo> · bola, bolaI, bolaD (inclinadas) y bolaA (mitad de arriba) y bolaM (mediana) de cada Poké Ball, bolaB la mitad de abajo · lo demás, piezas sueltas\nconst PIEZAS_TO={w:%d,h:%d,%s};\n'%(ANCHO,hoja.im.height,','.join(f"'{k}':{v}".replace(' ','') for k,v in sorted(pos.items()))))
    print(hoja.im.size,os.path.getsize(sal),'bytes',len(pos),'piezas')
