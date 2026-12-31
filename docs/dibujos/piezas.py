# Piezas del mapa y de los paisajes de la Aventura: árboles, pinos, montes, casas, gimnasios… Las usan kanto.py y aventura.py. Luz desde arriba a la izquierda.
from px import *
import math, random
O='#2a2140'
def contorno(s,c=O):
    b=[(i,j) for j in range(s.h) for i in range(s.w) if s.p[i,j][3]==0 and any(0<=i+a<s.w and 0<=j+e<s.h and s.p[i+a,j+e][3]>200 for a,e in ((1,0),(-1,0),(0,1),(0,-1)))]
    for i,j in b: s.px(i,j,c)
    return s
tono=lambda P,t: P[max(0,min(len(P)-1,int(t*len(P))))]
HOJ=['#1d5a24','#2c7a2c','#3f9a35','#5bb843','#86d65a','#b6f07e']; PIN=['#123f33','#1c5a40','#2a7750','#3f9763','#66ba7d','#9be0a4']
def arbol(sem,q=6.4,P=HOJ):
    r=random.Random(sem); w=int(q*2+4); h=int(q*2+7); o=L(w,h); o.r(w//2-1,h-6,3,5,'#6b4326'); o.r(w//2-1,h-6,1,5,'#94633a')
    for cx,cy,k in ((w/2,h-7-q*.55,q*.86),(w/2-q*.42,h-7-q*.25,q*.62),(w/2+q*.42,h-7-q*.25,q*.62),(w/2,h-7-q*1.0,q*.66)):
        def f(dx,dy,d,k=k): t=.55-.34*(dx*.6+dy*1.15)/k+(r.random()-.5)*.22-(.2 if d>k-1.1 and dy>0 else 0); return tono(P,max(.18,min(.98,t)))
        o.circ(cx,cy,k,f)
    return contorno(o,P[0] if P is PIN else '#1a4a22')
def pino(sem,h=19,P=PIN):
    r=random.Random(sem); w=13; o=L(w,h+2); o.r(6,h-3,2,4,'#5f3d2a')
    for y in range(1,h-3):
        t=(y-1)/(h-4); m=.8+5.2*((t*3)%1*.55+t*.55); m=min(m,5.6)
        for x in range(w):
            d=x+.5-w/2-.5
            if abs(d)<=m: o.px(x,y,tono(P,max(.12,min(.95,.62-.09*d-.18*((t*3)%1)+(r.random()-.5)*.16))))
    return contorno(o,'#0f3029')
def mata(P=HOJ):
    o=L(10,8); o.circ(5,4.4,3.4,lambda dx,dy,d: tono(P,.55-(dx+dy*1.4)/9)); return contorno(o,'#1a4a22')
MO=['#4c3543','#6d4d50','#916c5e','#b38f72','#d3b48c','#f1ddb4']; NV=['#5c5a80','#7f80a8','#a9adcf','#d3d8ee','#f4f7ff','#ffffff']
def monte(w,h,sem,P=MO,nieve=0):
    r=random.Random(sem); o=L(w+2,h+2); cx=w*(.46+r.random()*.1); pr=[]; q=0
    for x in range(w): q+=r.uniform(-.8,.8); q=max(-2.2,min(2.2,q)); u=abs(x+.5-cx)/(cx if x<cx else w-cx); pr.append(max(0,(1-u**1.12)*h+q*(1-u)))
    filo=cx; F=[]
    for y in range(h+1): filo+=r.uniform(-.9,1.25)*(1 if y>1 else 0); F.append(filo)
    for x in range(w):
        a=int(pr[x])
        for y in range(h-a,h):
            f=F[y]; d=x-f; t=.66 if d<0 else .30; t+=(-.03*d if d<0 else -.008*d)
            t+=.10*math.sin((x*.9+y*1.7)*.55+sem)-(.10 if (y+int(x*.5))%7==0 else 0); t-=.12*(y/h)
            c=tono(P,max(.02,min(.97,t)))
            if nieve and y<h*nieve+2.4*math.sin(x*1.3+sem): c=tono(NV,max(.1,min(.95,.95 if d<0 else .52)))
            o.px(x+1,y+1,c)
    return contorno(o,'#3a2838')
MU=['#a08a86','#cdb8a6','#eadfc8','#fff8e6']
def cueva():   # Mt. Moon: un monte grande con la boca de la cueva
    o=L(78,60); o.pega(monte(40,38,31),0,20); o.pega(monte(38,36,12),39,22); o.pega(monte(56,52,24),10,5)
    for j in range(17):
        m=8 if j>5 else int(8*math.sqrt(max(0,1-((5.5-j)/6)**2)))
        for i in range(-m-2,m+2): o.px(38+i,43+j,'#f1ddb4' if i<-m and j<14 else '#6d4d50' if i<-m or i>=m else '#1a1026' if j<12 else '#2c1d3a')
        o.px(38-m-2,43+j,O); o.px(38+m+1,43+j,O)
    for i in range(-4,4): o.px(38+i,42,'#d3b48c'); o.px(38+i,41,O)
    return o
def tejado(o,x,y,w,h,P,k=.5):   # tejado a cuatro aguas, con filas de tejas
    for j in range(h):
        m=int((h-1-j)*k)
        for i in range(m,w-m):
            u=i/w; t=.74-.36*u-.16*(j/h)-(.17 if j%3==2 else 0)+(.10 if j==0 else 0); o.px(x+i,y+j,tono(P,max(.05,min(.97,t))))
def casa(P,w=22,puerta=.5,chim=True,h=9,th=10):
    o=L(w+2,th+h+5); y0=4+th-1
    if chim: o.r(w-6,1,3,6,'#a3685a'); o.r(w-6,1,3,1,'#d99a84')
    for j in range(h):
        for i in range(2,w-2): o.px(1+i,y0+j,tono(MU,.86-.42*(i/w)-(.24 if j<2 else 0)))
    px_=int(1+2+(w-9)*puerta); o.r(px_,y0+h-6,5,6,'#7a4a2c'); o.r(px_,y0+h-6,1,6,'#a86f42'); o.px(px_+3,y0+h-3,'#ffd25a')
    for vx in ([4] if puerta>.6 else [w-7] if puerta<.4 else [4,w-7]):
        if abs(vx+1-px_)>4: o.r(vx+1,y0+3,4,4,'#5aa6d8'); o.r(vx+1,y0+3,4,1,'#c6efff'); o.r(vx+1,y0+3,1,4,'#c6efff')
    tejado(o,1,4,w,th,P); return contorno(o)
def tienda(P):
    o=L(28,27); 
    for j in range(11):
        for i in range(3,23): o.px(1+i,14+j,tono(MU,.9-.4*(i/26)-(.22 if j<2 else 0)))
    o.r(5,17,8,6,'#5aa6d8'); o.r(5,17,8,1,'#c6efff'); o.r(9,17,1,6,'#eaf8ff'); o.r(15,17,6,8,'#3d6f9e'); o.r(15,17,1,8,'#8cc6ea'); o.r(18,17,1,8,'#24476e')
    tejado(o,1,5,26,10,P,.4); o.r(8,1,12,7,'#fff6de'); o.r(8,7,12,1,'#c9b18a'); o.circ(14,4.5,2.6,'#ffb52e'); o.r(13,3,2,3,'#fff6de'); return contorno(o)
def gimnasio(P,E,abierto=True):
    w=40; o=L(w+2,37)
    for j in range(13):
        for i in range(3,w-3): o.px(1+i,22+j,tono(MU,.92-.42*(i/w)-(.25 if j<2 else 0)))
    for x in (5,11,w-13,w-7):   # columnas
        o.r(x+1,23,3,12,'#fff8e6'); o.r(x+3,23,1,12,'#a08a86'); o.r(x,34,5,1,'#cdb8a6')
    o.r(w//2-5,24,12,11,'#4a2f4f'); o.r(w//2-4,25,10,10,'#2b1b38' if abierto else '#8a6a4c'); 
    if not abierto:
        for k in range(3): o.r(w//2-4,26+k*3,10,1,'#5e4330')
    for j in range(16):   # cúpula
        t=j/15; m=int((1-math.sqrt(max(0,1-(1-t)**2)))*w*.42)
        for i in range(m,w-m): u=i/w; o.px(1+i,7+j,tono(P,max(.05,min(.97,.84-.46*u-.18*t-(.14 if j%4==3 else 0)))))
    o.r(1,22,w,2,tono(P,.2)); o.circ(w/2+1,14,6.2,'#fff6de'); o.circ(w/2+1,14,4.6,E[0]); o.circ(w/2,13,2.4,E[1]); o.r(w//2,2,2,6,'#d9d3e6'); o.r(w//2+2,2,7,4,E[0]); o.r(w//2+2,2,7,1,E[1]); return contorno(o)
def lab():
    w=36; o=L(w+2,28)
    for j in range(13):
        for i in range(1,w-1): o.px(1+i,14+j,tono(MU,.95-.38*(i/w)-(.2 if j<2 else 0)))
    o.r(4,18,11,6,'#5aa6d8'); o.r(4,18,11,1,'#c6efff'); o.r(9,18,1,6,'#eaf8ff'); o.r(25,18,8,6,'#5aa6d8'); o.r(25,18,8,1,'#c6efff'); o.r(18,19,5,8,'#7a4a2c'); o.r(18,19,1,8,'#a86f42')
    tejado(o,1,5,w,10,['#6b4a3a','#8d6448','#ad8058','#cf9f6c','#eabf86'],.25); o.r(25,1,6,6,'#d9d3e6'); o.r(25,1,6,1,'#ffffff'); o.r(30,1,1,6,'#8d86a0'); return contorno(o)
def torre(w,h,P,pisos):
    o=L(w+2,h+4)
    for j in range(h-6):
        for i in range(w): o.px(1+i,8+j,tono(P,max(.05,min(.95,.80-.5*(i/w)))))
    for k in range(pisos):
        y=12+k*int((h-12)/pisos)
        for x in range(3,w-3,5): o.r(1+x,y,3,3,'#ffe9a0' if (k+x)%3 else '#8cc6ea')
    tejado(o,1,2,w,8,[mez(c,'#000000',.25) for c in P],.6); return contorno(o)
ROJO=['#8d2f3c','#b8434a','#da6054','#f08a6c','#ffb894']; AZUL=['#244a8f','#3368b8','#4a8ada','#74b0f0','#a9d6ff']; VERD=['#23694a','#2f8a55','#46ab62','#74cb7c','#aee8a2']; GRIS=['#4f4c66','#6d6b88','#8f8eaa','#b5b5cc','#dcdcea']
CIAN=['#1c6f96','#2a93bd','#45b6dc','#7ad6f0','#b8f0ff']; MORA=['#54357f','#7449a6','#9465c8','#b78be2','#dcb9f7']; ROSA=['#96356f','#c04d8e','#e070ac','#f59cc8','#ffc9e2']; NARA=['#9a4a1c','#c8692a','#e88f42','#f9b56c','#ffd9a0']; AMAR=['#9a741c','#c79a2c','#e8bf48','#f9da74','#fff0ac']; CREMA=['#9a7a62','#bd9a7a','#dcbb96','#f0d8b4','#fff0d2']

