# La pared del salón: seis máquinas pequeñas (44x60) en penumbra. El resto del salón (suelo, luces) lo pinta el juego
from px import *
from capsulas import capsula,COL
O='#1d1530'; W,HH=44,60
PAL=[('#e23d6d','#ff7d9c','#8f2149'),('#2f83ea','#8fc4ff','#1c4f9c'),('#f0a030','#ffd98a','#a35f14'),('#35ad6a','#92e6b0','#1d6b45'),('#a35cf0','#d6b4ff','#5f2fa6'),('#22b6c6','#96f0f4','#12707e')]
def mini(i,sem):
    A,B,C=PAL[i]; random.seed(sem); s=L(W,HH)
    s.rr(1,0,W-2,HH-1,O,(2,1)); s.rr(2,1,W-4,HH-3,A,(1,)); s.r(2,2,2,HH-5,B); s.r(3,1,W-7,2,B); s.r(W-4,3,2,HH-6,C)
    # letrero
    s.r(7,4,30,6,O); s.r(8,5,28,4,'#fff0b0'); s.r(8,8,28,1,'#e8b450')
    for q in range(3): s.r(12+q*8,6,4,1,C)
    # cristal
    s.r(5,12,34,25,O); s.r(6,13,32,23,'#8fd0ea'); s.r(6,13,32,5,'#b9e8f7'); s.r(6,30,32,6,'#6fb2d6')
    cs=list(COL.values())
    for (x,y) in ((6,28),(14,28),(22,28),(30,28),(10,21),(18,20),(27,21))[:random.choice([5,6,7])]: s.pega(capsula(9,random.choice(cs[:5]),random.random()*6.28),x,y)
    for j in range(22):   # reflejo
        for k in range(4):
            x=24-j//2+k
            if 6<=x<38: p=s.p[x,13+j]; s.p[x,13+j]=tuple(round(v+(255-v)*.3) for v in p[:3])+(255,)
    # abajo: manivela y salida
    s.r(2,38,W-4,1,C); s.r(3,39,W-7,1,B)
    s.circ(13,47,5.6,lambda dx,dy,d:O if d>4.6 else '#cfd6ee' if dy<1 else '#8f97c4'); s.r(9,46,8,2,'#ffd666'); s.r(9,47,8,1,'#c47a1c'); 
    s.rr(24,42,14,12,O,(1,)); s.r(25,43,12,10,'#22104c'); s.r(25,43,12,4,'#c9b2f2'); s.r(25,43,12,1,'#ffffff')
    s.r(4,HH-1,6,1,O); s.r(W-10,HH-1,6,1,O)
    return s
def noche(s,t=.52,c='#24154f'):
    n=H(c)
    for j in range(s.h):
        for i in range(s.w):
            p=s.p[i,j]
            if p[3]:
                g=(p[0]*.3+p[1]*.59+p[2]*.11); q=[p[k]*.8+g*.2 for k in range(3)]
                s.p[i,j]=tuple(round(q[k]+(n[k]-q[k])*t) for k in range(3))+(255,)
    return s
if __name__=='__main__':
    a=L(W*6,HH)
    for i in range(6): a.pega(noche(mini(i,i*7+1)),i*W,0)
    a.guarda(os.path.join(IMG,'gacha','salon.png'))
