# Objetos, estados y trampas de Mundo Misterioso, en casillas de 20 x 20 (10 por fila). Deja img/mazmorras/objetos.png
from px import *
import math,random
O='#1d1530'
def borde(s,c=O):
    b=[(i,j) for j in range(s.h) for i in range(s.w) if s.p[i,j][3]==0 and any(0<=i+a<s.w and 0<=j+e<s.h and s.p[i+a,j+e][3]>200 for a,e in ((1,0),(-1,0),(0,1),(0,-1)))]
    for i,j in b: s.px(i,j,c)
    return s
def bola(s,cx,cy,rx,ry,P,k=0):   # P = 5 tonos de oscuro a claro
    for j in range(20):
        for i in range(20):
            x,y=(i+.5-cx)/rx,(j+.5-cy)/ry; d=math.hypot(x,y)
            if d<=1: t=.56-.34*(x*.75+y)-(.16 if d>.82 and x+y>.2 else 0); s.px(i,j,P[max(0,min(4,int(t*5)))])
ROJ=['#7d1230','#b81f35','#e5394a','#ff6b66','#ffa79a']; AZU=['#1c2f86','#2b4fc4','#3f78e8','#6fa6ff','#b3d3ff']; AMA=['#9a5a10','#d18a1a','#f5b928','#ffdc55','#fff3a8']; VER=['#1d5a2c','#2f8a3c','#4fb84a','#86de62','#c8f79a']; GRI=['#3d4058','#666b88','#9297b3','#bfc4da','#eef0fb']; MOR=['#3f1d78','#6a33b8','#9455e6','#bd8bff','#e6d1ff']; NAR=['#7a2a10','#b8481a','#ea7426','#ffa34a','#ffd595']; MAR=['#4a2a1c','#6b3d22','#8a5229','#b3763a','#dba868']
def hoja(s,x,y,c=VER): s.r(x,y,4,1,c[3]); s.r(x-1,y+1,4,1,c[2]); s.px(x+3,y-1,c[4])
def manzana(g=False):
    s=L(20,20)
    if g: bola(s,7.2,11.8,5.4,6,ROJ); bola(s,12.6,11.8,5.6,6,ROJ); s.r(9,5,2,2,ROJ[0]); s.r(5,8,2,3,'#ffffff'); s.r(9,2,2,4,MAR[2]); hoja(s,12,3); s.r(4,14,1,1,ROJ[1])
    else: bola(s,8,12.4,4.2,4.6,ROJ); bola(s,11.8,12.4,4.3,4.6,ROJ); s.r(9,7,2,1,ROJ[0]); s.r(6,10,1,2,'#ffffff'); s.r(9,4,2,3,MAR[2]); hoja(s,12,5)
    return borde(s)
def aranja():
    s=L(20,20); bola(s,10,11.4,5.6,5.6,AZU); s.r(7,8,2,2,'#e6f0ff'); 
    for x,y in ((12,9),(8,14),(13,13)): s.px(x,y,AZU[1])
    s.r(8,5,4,2,VER[2]); s.r(9,4,2,1,VER[3]); s.px(7,6,VER[1]); s.px(12,6,VER[1]); return borde(s)
def zidra():
    s=L(20,20); bola(s,10,13,5.6,5,AMA); bola(s,10,8.6,3.2,3.6,AMA); s.r(7,11,2,2,'#fffbe0'); s.r(8,4,5,2,VER[2]); s.r(9,3,3,1,VER[3]); s.px(7,6,VER[1]); s.px(13,5,VER[1])
    for x,y in ((12,15),(9,16),(13,11)): s.px(x,y,AMA[1])
    return borde(s)
def elixir():
    s=L(20,20); s.r(8,2,4,2,MAR[3]); s.r(8,2,2,1,MAR[4]); s.r(8,4,4,3,'#cfe6ff'); s.r(8,4,1,3,'#ffffff')
    for j in range(7,18):
        m=min(6,2+(j-7)*1.2) if j<12 else 6 if j<16 else 5 if j<17 else 4
        for i in range(int(10-m),int(10+m)):
            t=(i-10)/m; q=j>=10; s.px(i,j,(MOR[4] if t<-.6 else MOR[3] if t<-.1 else MOR[2] if t<.55 else MOR[1]) if q else ('#ffffff' if t<-.5 else '#cfe6ff'))
    s.r(6,10,8,1,MOR[4]); s.r(6,12,1,3,'#ffffff'); s.px(12,13,MOR[4]); s.px(10,15,MOR[4]); return borde(s)
def semilla(P,adorno):
    s=L(20,20)
    for j in range(20):
        for i in range(20):
            u,v=((i+.5-10)-(j+.5-10.5))*.7071,((i+.5-10)+(j+.5-10.5))*.7071   # almendra inclinada
            a,b=abs(u)/4.3,v/7.2
            if abs(b)<1 and a<=(1-b*b)**.8: t=.56-.3*(u/4.3)*-1*0-.3*((i-10)*.8+(j-10))/9; s.px(i,j,P[max(0,min(4,int(t*5)))])
    adorno(s); return borde(s)
def revivir():
    def a(s): s.r(8,8,2,5,'#ffffff'); s.r(6,10,6,1,'#ffffff'); s.px(14,4,'#fff6c8'); s.r(13,5,3,1,'#fff6c8'); s.px(14,6,'#fff6c8')
    return semilla(AMA,a)
def explosiva():
    def a(s):
        for x,y in ((9,8),(12,11),(8,13)): s.r(x,y,2,1,NAR[4]); s.px(x,y+1,ROJ[0])
        for x,y in ((4,5),(15,15),(16,7),(4,15)): s.px(x,y,'#ffd23f')
    return semilla(ROJ,a)
def cura():
    def a(s): s.r(9,7,2,6,'#e8ffd8'); s.r(7,9,6,2,'#e8ffd8')
    return semilla(VER,a)
def gravilla():
    s=L(20,20); bola(s,10,12,6.4,5.4,GRI); 
    for x,y,w,h,c in ((5,9,4,1,GRI[4]),(12,8,3,1,GRI[3]),(9,12,3,1,GRI[1]),(12,13,2,2,GRI[1]),(7,14,2,1,GRI[1]),(8,8,2,2,GRI[4])): s.r(x,y,w,h,c)
    return borde(s)
def poke():
    s=L(20,20); s.circ(10,10.5,7,lambda dx,dy,d: AMA[1] if d>5.8 and dx+dy>0 else AMA[4] if d>5.8 else AMA[2] if d>4.6 else AMA[3] if dx+dy<2 else AMA[2])
    s.r(8,7,2,8,AMA[0]); s.r(10,7,2,1,AMA[0]); s.r(12,8,1,3,AMA[0]); s.r(10,11,2,1,AMA[0]); s.r(7,5,3,1,'#ffffff'); s.r(5,7,1,2,'#ffffff'); return borde(s)
# ---- estados ----
def zeta():
    s=L(20,20)
    for x,y,k,c in ((3,9,7,'#8fb4ff'),(11,3,6,'#cfe0ff')):
        s.r(x,y,k,2,c); s.r(x,y+k,k,2,c)
        for q in range(k-2): s.r(x+k-2-q,y+2+q,2,1,c)
    return borde(s)
def hielo():
    s=L(20,20)
    for j in range(20):
        for i in range(20):
            x,y=abs(i+.5-10),abs(j+.5-10)
            if x/5.6+y/8<1: s.px(i,j,'#ffffff' if i<9 and j<9 else '#9be7ff' if i<10 else '#4fbdf0' if j<13 else '#2f86d6')
    s.r(9,4,1,12,'#dff8ff'); return borde(s)
def rayo():
    s=L(20,20)
    for j,(a,b) in enumerate(((10,15),(9,14),(8,13),(7,12),(6,11),(5,14),(5,14),(8,13),(7,12),(6,11),(6,10),(5,9),(5,8),(5,7))): s.r(a,3+j,b-a,1,'#ffe36b' if j<5 else '#ffc53d' if j<9 else '#e89a28')
    s.r(10,4,2,2,'#ffffff'); return borde(s)
def burbujas(P):
    s=L(20,20); bola(s,8,12.5,5,5,P); bola(s,14.2,7,3.2,3.2,P); s.r(6,9,2,2,'#ffffff'); s.px(13,5,'#ffffff'); s.r(4,4,2,2,P[3]); return borde(s)
def llama():
    s=L(20,20)
    for alto,an,c in ((14,6.4,'#d63a26'),(11,4.8,'#ff7a26'),(7.5,3.2,'#ffc23a'),(4,1.8,'#fff3b8')):
        for y in range(20):
            t=(17-y)/alto
            if 0<=t<=1:
                m=an*(1-t)**.6*(1-.3*math.exp(-(t/.16)**2)); cx=10+math.sin(t*4+.6)*1.8*t
                for x in range(20):
                    if abs(x+.5-cx)<=m: s.px(x,y,c)
    return borde(s)
def espiral(P=('#ff86b8','#ffe0ee')):
    s=L(20,20)
    for k in range(400):
        a=k/400*math.pi*5.2; r=.4+a*.50; x,y=10+math.cos(a+1)*r,10+math.sin(a+1)*r; s.px(round(x-.5),round(y-.5),P[0] if r>3 else P[1]); s.px(round(x+.3),round(y-.5),P[0] if r>3 else P[1])
    return borde(s)
def aviso():
    s=L(20,20); s.rr(4,1,12,13,'#ffffff',(2,1)); s.r(8,14,4,1,'#ffffff'); s.r(9,15,2,1,'#ffffff'); s.r(9,3,3,6,'#e5394a'); s.r(9,10,3,3,'#e5394a'); return borde(s)
def corona():
    s=L(20,20)
    for x in range(3,17):
        a=[6,8,10,9,8,6,4,4,6,8,9,10,8,6][x-3]; s.r(x,a,1,15-a,AMA[3] if x<8 else AMA[2] if x<13 else AMA[1])
    s.r(3,13,14,2,AMA[1]); s.r(3,13,7,1,AMA[4])
    for x,y,c in ((3,4,ROJ[3]),(9,2,AZU[3]),(15,4,ROJ[3])): s.r(x,y,2,2,c)
    s.r(9,10,2,2,ROJ[2]); return borde(s)
def estrella():
    s=L(20,20)
    for j,(a,b) in enumerate(((9,11),(9,11),(8,12),(8,12),(2,18),(3,17),(4,16),(5,15),(5,15),(4,16),(4,16),(4,8),(4,6))): s.r(a,3+j,b-a,1,AMA[3] if j<6 else AMA[2])
    s.r(12,14,4,1,AMA[2]); s.r(14,15,2,1,AMA[2]); s.r(4,14,4,1,AMA[2]); s.r(4,15,2,1,AMA[2]); s.r(9,5,1,3,AMA[4]); return borde(s)
# ---- trampas: una losa con su dibujo ----
def losa(P,dib):
    s=L(20,20); s.r(1,1,18,18,'#2a1d4a'); s.r(2,2,16,16,P[1]); s.r(2,2,16,1,P[2]); s.r(2,2,1,16,P[2]); s.r(2,17,16,1,P[0]); s.r(17,2,1,16,P[0]); s.marco(4,4,12,12,P[0]); 
    for x,y in ((3,3),(16,3),(3,16),(16,16)): s.px(x,y,P[3])
    dib(s); return s
L1=['#3f2a73','#5c43a0','#7d63c8','#c8b4ff']
def pon(o,x=0,y=0,k=.62):
    im=o.im.crop(o.im.getbbox()); w,h=max(1,round(im.width*k)),max(1,round(im.height*k)); im=im.resize((w,h),Image.NEAREST); return lambda s:s.pega(im,10-w//2+x,10-h//2+y)
def bomba():
    s=L(20,20); bola(s,9.5,12,5.6,5.6,['#15102a','#2a2448','#433b6b','#7d74a8','#d9d4f0']); s.r(12,5,3,3,'#8b95bd'); s.r(14,3,2,2,MAR[3]); s.r(16,1,2,2,'#ffc23a'); s.px(17,0,'#ff7a26'); return borde(s)
def hambre():
    s=L(20,20); bola(s,10,11,6,6,['#8d86a6','#b9b4cc','#dcd8ea','#f2f0fa','#ffffff']); s.circ(10,11,3.6,'#b9b4cc'); s.r(2,4,1,12,'#ffd23f'); s.r(1,4,3,3,'#ffd23f'); s.r(17,4,1,12,'#ffd23f'); s.r(17,4,2,5,'#ffd23f'); return borde(s)
F=[manzana(),manzana(True),aranja(),zidra(),elixir(),revivir(),explosiva(),gravilla(),cura(),poke(),
   zeta(),hielo(),rayo(),burbujas(MOR),burbujas(['#4a1060','#7a1f8f','#b03fc4','#e07af0','#ffd0ff']),llama(),espiral(),aviso(),corona(),estrella(),
   losa(L1,pon(burbujas(MOR))),losa(L1,pon(zeta(),k=.7)),losa(L1,pon(rayo())),losa(L1,pon(espiral(('#7fd8ff','#e0f7ff')))),losa(L1,pon(bomba())),losa(L1,pon(hambre()))]
h=L(200,20*((len(F)+9)//10))
for i,o in enumerate(F): h.pega(o,20*(i%10),20*(i//10))
h.guarda(os.path.join(IMG,'mazmorras','objetos.png')); print(h.w,h.h)
