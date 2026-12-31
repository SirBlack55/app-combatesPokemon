# La máquina de cápsulas del Gacha: capa de atrás (fondo del cristal), capa de delante (mueble y reflejos) y la manivela en 8 posturas
from px import *
O='#1d1530'; R1,R2,R3,R4='#ff7d9c','#e23d6d','#b02a58','#7d1a3f'; Y1,Y2,Y3,Y4='#fff0b0','#ffd666','#f0b43c','#c47a1c'
C1,C2,C3,C4='#ffffff','#cfd6ee','#8f97c4','#565d94'; P1,P2,P3='#ffd5dd','#ffb3c6','#ff7d9c'; N1,N2,N3='#4b2a94','#33196b','#22104c'
W,HH=128,176; VX,VY,VW,VH=15,44,98,70       # ventana del cristal
# ---- atrás ----
a=L(W,HH)
a.r(VX-2,VY-2,VW+4,VH+4,'#3f86b4')
for j in range(VH):
    t=j/VH; c='#c9f0fb' if t<.10 else '#b4e6f6' if t<.34 else '#9bd8ef' if t<.62 else '#84c8e6' if t<.86 else '#6db4d8'
    a.r(VX,VY+j,VW,1,c)
for (x,y) in [(24,54),(70,50),(98,62),(46,60),(84,72)]:   # brillitos del fondo
    a.r(x-1,y,3,1,'#ffffff'); a.r(x,y-1,1,3,'#ffffff')

# ---- delante ----
f=L(W,HH)
# Cartel de arriba
f.rr(20,1,88,32,O,(4,2,1,1)); f.rr(21,2,86,30,Y2,(4,2,1)); f.rr(21,2,86,4,Y1,(4,2,1)); f.r(22,5,84,1,Y2)
f.r(23,28,82,3,Y3); f.r(25,31,78,1,Y4); f.r(104,6,3,23,Y3)
f.rr(27,7,74,20,O,(1,)); f.r(28,8,72,18,N2); f.r(28,8,72,2,N3); f.r(28,24,72,2,N1)
# remaches donde van las bombillas (se encienden desde el juego)
# Cuello
f.r(34,33,60,3,O); f.r(35,33,58,2,R4)
# Mueble de arriba
f.rr(5,35,118,10,O,(3,1)); f.rr(6,36,116,8,R2,(3,1)); f.rr(6,36,116,2,R1,(3,1)); f.r(7,42,114,2,R3)
# Columnas del cristal
for x,luz in ((5,1),(113,0)):
    f.r(x,44,10,72,O); f.r(x+1,44,8,72,R2); f.r(x+1,44,2,72,R1); f.r(x+7,44,2,72,R3)
f.r(14,43,100,2,O); f.r(15,44,98,1,R4)
f.r(14,113,100,3,O)
# Reflejos del cristal
def refl(x0,ancho,al):
    for j in range(VH-2):
        x=x0-j//2
        for i in range(ancho):
            if VX<=x+i<VX+VW and f.p[x+i,VY+1+j][3]==0: f.p[x+i,VY+1+j]=(255,255,255,al)
refl(46,9,70); refl(60,3,70); refl(112,5,52)
f.r(VX,VY+1,1,VH-2,(255,255,255,120)); f.r(VX+VW-1,VY+1,1,VH-2,(30,60,110,70)); f.r(VX,VY+VH-2,VW,1,(20,40,90,90))
# Franja del medio
f.rr(3,115,122,8,O,(1,)); f.r(4,116,120,6,P2); f.r(4,116,120,2,P1); f.r(4,120,120,2,P3)
# Cuerpo de abajo
f.r(5,122,118,42,O); f.r(6,123,116,40,R2); f.r(6,123,2,40,R1); f.r(119,123,3,40,R3); f.r(6,160,116,3,R3)
for j in range(37):   # rayas en diagonal, muy suaves
    for i in range(111):
        if ((i+j)//7)%2==0 and f.p[8+i,123+j][:3]==H(R2)[:3]: f.p[8+i,123+j]=H('#d9366a')
# Placa de la manivela
f.rr(14,126,34,34,O,(4,2,1,1)); f.rr(15,127,32,32,C3,(4,2,1)); f.rr(15,127,32,30,C2,(4,2,1)); f.rr(16,128,30,2,C1,(3,1)); f.r(17,155,28,1,C3)
for x,y in ((19,131),(42,131),(19,154),(42,154)): f.r(x,y,2,2,C4)
f.circ(31,143,12.6,lambda dx,dy,d:O if d>11.7 else '#6f3bc9' if dy<-6 else '#5a2bb0' if dy<5 else '#451f8c')
# Ranura de las monedas y precio
f.rr(54,126,16,18,O,(1,)); f.r(55,127,14,16,C2); f.r(55,127,14,1,C1); f.r(55,141,14,2,C3); f.r(60,130,4,9,O); f.r(61,131,2,7,'#3a2a5e'); f.r(66,129,2,2,'#7dff6a')
f.rr(54,147,16,12,O,(1,)); f.r(55,148,14,10,Y2); f.r(55,148,14,1,Y1); f.r(55,156,14,2,Y3)
# Salida de las cápsulas
f.rr(76,125,40,36,O,(5,3,2,1,1)); f.rr(77,126,38,34,P2,(5,3,2,1)); f.rr(77,126,38,3,P1,(5,3,2)); f.r(112,130,2,28,P3); f.r(78,157,36,2,P3)
f.rr(81,130,30,27,O,(4,2,1,1)); f.rr(82,131,28,25,N3,(4,2,1)); f.r(83,150,26,6,N2); f.r(83,154,26,2,N1)
# Base
f.rr(1,162,126,12,O,(1,)); f.r(2,163,124,10,P2); f.r(2,163,124,3,P1); f.r(2,169,124,4,P3); f.r(8,173,16,3,O); f.r(104,173,16,3,O)

# ---- tapa de la salida (se levanta) ----
t=L(28,20)
t.rr(0,0,28,20,'#c4a6f2',(4,2,1)); t.rr(0,0,28,2,'#f4ecff',(4,2)); t.r(1,17,26,3,'#8f66d8'); t.r(4,5,3,9,'#efe4ff'); t.r(9,5,2,5,'#e2d2fb'); t.r(10,16,8,2,O)

# ---- manivela: 8 posturas en 180 grados ----
m=L(27*8,27)
for k in range(8):
    an=math.pi*k/8; ca,sa=math.cos(an),math.sin(an)
    def forma(dx,dy,g=0):
        u,v=dx*ca+dy*sa,-dx*sa+dy*ca; u2=max(-8.2,min(8.2,u)); return math.hypot(u-u2,v)<=3.6+g
    for j in range(27):
        for i in range(27):
            dx,dy=i+.5-13.5,j+.5-13.5; d=math.hypot(dx,dy)
            if forma(dx,dy): 
                arr=not forma(dx,dy-1.6); ab=not forma(dx,dy+1.6)
                m.px(27*k+i,j,Y1 if arr else Y4 if ab else Y2)
            elif forma(dx,dy,1.1): m.px(27*k+i,j,O)
            if d<=3.4: m.px(27*k+i,j,O if d>2.5 else R1 if dy<0 else R2)

hoja=L(W*2+108,HH); hoja.pega(a,0,0); hoja.pega(f,W,0)
for k in range(8): hoja.im.alpha_composite(m.im.crop((27*k,0,27*k+27,27)),(W*2+27*(k%4),27*(k//4)))
hoja.pega(t,W*2,54); hoja.guarda(os.path.join(IMG,'gacha','maquina.png'))
if __name__=='__main__':
    v=L(W,HH); v.pega(a,0,0)
    import capsulas
    random.seed(4)
    for i,(x,y) in enumerate([(15,97),(31,97),(47,97),(63,97),(79,97),(95,97),(23,84),(39,83),(55,84),(71,83),(87,84),(31,70),(47,70),(66,70),(82,70),(97,81),(15,82),(56,57)]):
        v.pega(capsulas.capsula(17,list(capsulas.COL.values())[random.choice([0,0,1,1,1,2,2,3,4,5])],random.random()*6.28),x,y)
    v.pega(f,0,0); v.pega(t,82,131); v.im.alpha_composite(m.im.crop((0,0,27,27)),(18,130))
