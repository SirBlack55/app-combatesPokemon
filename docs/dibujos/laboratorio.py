# Los dibujos del Laboratorio (js/ui/laboratorio-pantalla.js y css/laboratorio.css): los iconos de sus botones. Uso: python3 docs/dibujos/laboratorio.py   (necesita Pillow)
# Deja img/lab/iconos.png (casillas de 18 x 18, en fila, en el orden de ICO).
from px import *
from piezas import contorno
import math
O='#16243a'; BL='#ffffff'
def punto(o,x,y,c): o.px(int(x),int(y),c)
def linea(o,x0,y0,x1,y1,c,g=1):
    n=int(max(abs(x1-x0),abs(y1-y0))*3)+1
    for k in range(n+1):
        t=k/n; x,y=x0+(x1-x0)*t,y0+(y1-y0)*t
        if g==1: o.px(round(x),round(y),c)
        else: o.r(round(x-g/2+.5),round(y-g/2+.5),g,g,c)
def estrella(o,cx,cy,R,r,n,c,giro=0):   # estrella de n puntas
    P=[(cx+math.cos(a)*q,cy+math.sin(a)*q) for k in range(n*2) for a,q in ((giro+math.pi*k/n,R if k%2==0 else r),)]; poli(o,P,c)
def poli(o,P,c):
    for j in range(o.h):
        for i in range(o.w):
            x,y=i+.5,j+.5; d=False; k=len(P)-1
            for q in range(len(P)):
                (xa,ya),(xb,yb)=P[q],P[k]
                if (ya>y)!=(yb>y) and x<(xb-xa)*(y-ya)/(yb-ya)+xa: d=not d
                k=q
            if d: o.px(i,j,c)
N=18
def ataques():   # un golpe: estallido de ocho puntas
    o=L(N,N); estrella(o,9,9,8.2,4.4,8,'#ff6a3c',.2); estrella(o,9,9,5.9,3.5,8,'#ffb52e',.2); estrella(o,9,9,3.9,2.4,8,'#fff3b8',.2); return contorno(o,O)
def choques():   # dos ataques que se encuentran
    o=L(N,N)
    for j,(a,b) in enumerate(((0,3),(0,5),(0,6),(0,7),(0,6),(0,5),(0,3))): o.r(1,6+j-1,b,1,'#4d8dff'); o.r(17-b,6+j-1,b,1,'#ff5964')
    o.r(1,6,4,1,'#a9c8ff'); o.r(1,7,3,1,'#a9c8ff'); o.r(13,6,4,1,'#ffb3b8'); o.r(14,7,3,1,'#ffb3b8')
    for x,y in ((9,1),(8,2),(9,2),(9,3),(8,3),(9,15),(8,15),(8,14),(9,14),(8,13)): o.px(x,y,'#ffcb3d')
    o.r(8,4,2,9,'#fff3b8'); o.px(5,2,'#ffcb3d'); o.px(12,2,'#ffcb3d'); o.px(5,14,'#ffcb3d'); o.px(12,14,'#ffcb3d'); return contorno(o,O)
def transformar():   # doble hélice
    o=L(N,N)
    for j in range(16):
        a=j/16*math.pi*2.05+.5; x,y=9+5.2*math.sin(a),1+j; u=9-5.2*math.sin(a)
        if j%3==1: o.r(min(x,u),y,abs(x-u),1,'#c4d4e1')
    for j in range(16):
        a=j/16*math.pi*2.05+.5; d=math.cos(a)>0
        for s in ((1,-1) if d else (-1,1)): o.r(round(9+s*5.2*math.sin(a)-1.5),1+j,3,1,'#35d6bd' if s>0 else '#b46cff'); o.r(round(9+s*5.2*math.sin(a)-1.5),1+j,1,1,'#b6fff0' if s>0 else '#e3c6ff')
    return contorno(o,O)
def campo():   # un paisaje con su pista
    o=L(N,N); o.rr(1,2,16,14,'#8fdcf5',(2,1)); o.rr(1,2,16,1,'#d3f4ff',(2,1))
    for j in range(6):   # montes
        o.r(5-j,3+j,2+2*j if j<5 else 11,1,'#6f8fc0' if j>1 else '#ffffff'); o.r(12-j+1,5+j if j<4 else 8,2+2*j if j<4 else 6,1,'#8fa9d6')
    for j in range(7): d=1 if j==6 else 0; o.r(1+d,9+j,16-2*d,1,'#8fdc6a' if j==0 else '#5cb845' if j<5 else '#3b8a2f')
    for a in range(0,360,5): o.px(9+4.9*math.cos(math.radians(a)),12+1.9*math.sin(math.radians(a)),BL)
    return contorno(o,O)
def placa(c,l,s): o=L(N,N); o.rr(1,2,16,14,c,(2,1)); o.rr(1,2,16,2,l,(2,1)); o.r(2,15,14,1,s); return o
def fisico(): o=placa('#c93a26','#ff8a5c','#8a2018'); estrella(o,9,9,6.6,2.9,8,'#ffb52e',.2); estrella(o,9,9,4,2.1,8,'#fff3b8',.2); return contorno(o,O)
def especial():
    o=placa('#4257b8','#8ea2f2','#2b3a86')
    for R,c in ((5.9,'#c9d4ff'),(4.6,'#4257b8'),(3.3,BL),(1.9,'#4257b8')): o.circ(9,9,R,c)
    o.r(8,8,2,2,'#c9d4ff'); return contorno(o,O)
def estado():
    o=placa('#77828f','#b9c4cf','#505a66'); o.circ(9,9,5.3,lambda dx,dy,d: BL if (dx<0 and math.hypot(dx,dy+2.6)>2.6) or math.hypot(dx,dy-2.6)<=2.6 else '#3a444f'); o.r(8,6,2,1,BL) ; o.r(8,11,2,1,'#3a444f'); return contorno(o,O)
def rayo():
    o=L(N,N); linea(o,2,14,14,4,'#1fb4e8',5); linea(o,2,14,14,4,'#8fe9ff',3); linea(o,2,14,14,4,BL,1); estrella(o,14,4,3.6,1.5,4,'#8fe9ff',0); o.r(13,3,2,2,BL); return contorno(o,O)
def proyectil():
    o=L(N,N)
    for (x,y,l) in ((1,5,6),(2,9,6),(1,13,6)): o.r(x,y,l,1,'#ffd25a'); o.r(x+2,y,l-2,1,'#ff9a3c')
    o.circ(12,9,4.6,lambda dx,dy,d: '#fff3b8' if math.hypot(dx+1.3,dy+1.4)<1.7 else '#ffb52e' if math.hypot(dx+.8,dy+.9)<3.3 else '#e8632c'); return contorno(o,O)
def embestida():
    o=L(N,N); poli(o,[(6,3),(11,3),(17,9),(11,15),(6,15),(11,9)],'#e04a5c'); poli(o,[(6,3),(11,3),(17,9),(11.5,9)],'#ff929b')
    for (x,y,l) in ((1,5,5),(1,9,7),(1,13,5)): o.r(x,y,l,1,'#8fa6bd'); o.r(x,y-1,l-2,1,'#dce8f2')
    return contorno(o,O)
def onda():
    o=L(N,N)
    for R,c in ((4,'#b6fff0'),(8,'#35d6bd'),(12,'#1b8f8c')):
        for a in range(-58,59,2):
            for q in (0,.7,1.4): o.px(2.4+(R+q)*math.cos(math.radians(a)),9+(R+q)*math.sin(math.radians(a))*.82,c)
    o.r(1,8,2,2,BL); return contorno(o,O)
def temblor():
    o=L(N,N); o.rr(1,7,16,9,'#a8764a',(1,)); o.r(1,7,16,2,'#d9a86c'); o.r(1,15,16,1,'#6b4326')
    for x,y in ((9,7),(9,8),(8,9),(8,10),(9,11),(10,12),(10,13),(9,14),(9,15),(7,10),(6,11),(5,11),(11,11),(12,10),(13,10)): o.px(x,y,'#3a2430')
    for x,y in ((4,2),(5,2),(4,3),(5,3),(12,1),(13,1),(12,2),(13,2),(8,3),(9,3),(8,4),(9,4)): o.px(x,y,'#d9a86c')
    return contorno(o,O)
def cualquiera():
    o=L(N,N); o.rr(2,2,14,14,'#8a5be0',(2,1)); o.rr(2,2,14,2,'#c4a6ff',(2,1)); o.r(3,15,12,1,'#5b32a6')
    for x,y in ((7,5),(8,5),(9,5),(10,5),(6,6),(11,6),(7,6),(10,6),(11,7),(10,7),(10,8),(9,8),(9,9),(8,9),(8,10),(9,10),(8,12),(9,12),(8,13),(9,13)): o.px(x,y,BL)
    return contorno(o,O)
def dos():   # dos contra dos
    o=L(N,N)
    def peon(x,y,c,l,s): o.circ(x+2.5,y+2.5,2.4,c); o.px(x+1,y+1,l); o.px(x+2,y+1,l); o.rr(x-.5+.5,y+5,5,3,c,(1,)); o.r(x,y+7,5,1,s)
    peon(1,2,'#2f5fc0','#6f9ff2','#244a94'); peon(12,2,'#b02c40','#f0707c','#861c2e'); o=contorno(o,O); peon(4,7,'#4d8dff','#a9c8ff','#2f5fc0'); peon(9,7,'#ff5964','#ffb3b8','#b02c40'); return contorno(o,O)
def pixel():   # de liso a cuadrados
    o=L(N,N); C=['#ff6a3c','#ffb52e','#35d6bd','#4d8dff','#b46cff']
    for j in range(5):
        for i in range(5): o.r(2+i*3,2+j*3,3,3,mez(C[(i+j)%5],'#ffffff',.25 if (i*7+j*3)%4==0 else 0))
    return contorno(o,O)
def escoba():
    o=L(N,N); linea(o,14,2,8,9,'#b98252',2); linea(o,14,2,8,9,'#e0b080',1); poli(o,[(5,7),(11,12),(8,17),(1,13)],'#ffcb3d'); linea(o,5,8,10,12,'#e04a5c',2)
    for k in range(4): linea(o,4+k*1.3,11+k*.8,2.6+k*1.5,14+k*.7,'#d98b1f')
    return contorno(o,O)
def maxi():   # las nubes del Dinamax
    o=L(N,N)
    for cx,cy,R in ((5,11,3.6),(13,11,3.6),(9,8,4.6),(9,12,3.8)): o.circ(cx,cy,R,lambda dx,dy,d,R=R: '#ff8fa0' if dx+dy<-R*.55 else '#d6244a' if dx+dy<R*.6 else '#8f1238')
    o.r(4,15,11,1,'#8f1238'); estrella(o,9,8.5,3.2,1.3,4,BL,0); return contorno(o,O)
def cerca():   # la mira: a quién va
    o=L(N,N)
    for a in range(0,360,4):
        for q in (5.2,5.9): o.px(9+q*math.cos(math.radians(a)),9+q*math.sin(math.radians(a)),'#ff5964')
    for x,y,w,h in ((8,1,2,4),(8,13,2,4),(1,8,4,2),(13,8,4,2)): o.r(x,y,w,h,BL)
    o.r(8,8,2,2,'#ff5964'); return contorno(o,O)
ICO=dict(ataques=ataques,choques=choques,transformar=transformar,campo=campo,phy=fisico,spe=especial,sta=estado,R=rayo,P=proyectil,E=embestida,O=onda,S=temblor,X=cualquiera,dos=dos,pixel=pixel,escoba=escoba,maxi=maxi,mira=cerca)
if __name__=='__main__':
    os.makedirs(IMG+'/lab',exist_ok=True); h=L(N*len(ICO),N)
    for i,f in enumerate(ICO.values()): h.pega(f(),i*N,0)
    h.guarda(IMG+'/lab/iconos.png'); print(len(ICO),'iconos:',' '.join(ICO))
