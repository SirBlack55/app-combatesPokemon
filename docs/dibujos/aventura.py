# Lo que se mueve por el mapa de la Aventura (nubes), las Poké Balls, las medallas, los objetos clave y las piezas de los paisajes. Deja img/aventura/cosas.png y js/aventura/cosas-datos.js
# (dónde cae cada una). Uso: python3 docs/dibujos/aventura.py
from px import *
from piezas import *
import math,random
# ---------- Nubes ----------
NU=['#8fb0dc','#b4cdee','#d5e5f8','#eef6ff','#ffffff']
def nube(w,h,sem):   # bultos de atrás hacia delante, cada uno con su luz
    r=random.Random(sem); s=L(w,h); B=[]; n=max(4,round(w/9))
    for k in range(n):
        u=(k+.5)/n; c=math.sin(math.pi*u); q=h*(.17+.13*c)+r.uniform(-.8,.8); x=q+1+(w-2-2*q)*u
        B.append((x,max(q+1,h*(.66-.34*c)+r.uniform(-1.5,1.5)),q)); 
    for k in range(n+1):
        u=(k+.2)/(n+.4); c=math.sin(math.pi*u); q=h*(.15+.11*c)+r.uniform(-.6,.6); B.append((q+1+(w-2-2*q)*u,h-1.5-q*.8,q))
    s.r(w*.16,h*.62,w*.68,h*.26,NU[3])
    for cx,cy,q in sorted(B,key=lambda b:b[1]):
        def f(dx,dy,d,q=q,cy=cy): t=.86-.34*(dx*.55+dy)/q-(.16 if d>q-1.2 and dy>0 else 0)-.30*max(0,(cy+dy-h*.6)/(h*.4)); return tono(NU,max(.02,min(.99,t)))
        s.circ(cx,cy,q,f)
    return s
# ---------- Poké Balls: girando de octavo en octavo, inclinadas (al moverse en el suelo) y abiertas ----------
BL=['#8f8ba6','#bdbad0','#e2e1ec','#ffffff']; NEG='#2a2140'
BOLAS={'poke':['#8e1f33','#c4304a','#ec4a56','#ff8a86','#ffd0c8'],'super':['#1d3f8a','#2b5fc0','#3f86ea','#7ab6ff','#cfe6ff'],'ultra':['#1f1c30','#33304a','#4c4866','#767294','#b8b4d0']}
def bola(tipo,a=0,R=7.4):
    P=BOLAS[tipo]; o=L(17,17); ca,sa=math.cos(a),math.sin(a)
    def f(dx,dy,d):
        u,v=dx*ca+dy*sa,-dx*sa+dy*ca; t=.50-.30*(dx*.6+dy*.95)/R+(.34 if math.hypot(dx+2.9,dy+3.3)<1.7 else 0)-(.12 if d>R-2 and dx+dy>3 else 0); b=math.hypot(u,v)
        if d>R-.9: return NEG
        if b<1.7: return '#ffffff' if dx+dy<.4 else '#c9c6da'
        if b<3.1: return NEG
        if abs(v)<1.0: return NEG
        if v>0: return tono(BL,max(.05,min(.97,t+.24)))
        if tipo=='super' and 3.2<abs(u)<5.4 and -5.6<v<-1.4: return tono(BOLAS['poke'],max(.1,min(.9,t)))
        if tipo=='ultra' and 2.6<abs(u)<4.8 and v<-1.4: return tono(['#a8761a','#e0a82a','#ffd23f','#ffe98a','#fff6c8'],max(.1,min(.9,t)))
        return tono(P,max(.05,min(.97,t)))
    o.circ(8.5,8.5,R,f); return o
def abierta(tipo):
    a,b=bola(tipo),bola(tipo); o=L(19,25)
    for j in range(17):
        for i in range(17):
            if j<8 and a.p[i,j][3]: o.px(i+1,j,a.p[i,j])
            if j>9 and b.p[i,j][3]: o.px(i+1,j+8,b.p[i,j])
    o.r(3,8,13,1,NEG); o.r(3,17,13,1,NEG); o.r(4,9,11,2,'#fff6c8'); o.r(4,15,11,2,'#fff6c8'); o.r(3,11,13,4,'#ffffff'); return o
# ---------- Medallas ----------
def forma(f,P,w=24,luz=1.0):   # f(x,y) de -1 a 1 → distancia: <0 dentro. Bisel metálico alrededor
    o=L(w,w)
    for j in range(w):
        for i in range(w):
            x,y=(i+.5-w/2)/(w/2-1.5),(j+.5-w/2)/(w/2-1.5); d=f(x,y)
            if d>=0: continue
            e=.17; gx=f(x+.05,y)-f(x-.05,y); gy=f(x,y+.05)-f(x,y-.05); n=math.hypot(gx,gy) or 1; k=-(gx*.6+gy*.8)/n
            t=.52+.40*k if d>-e else .60-.26*(x*.6+y*.9)*luz
            if -e-.07<d<=-e: t-=.22
            o.px(i,j,tono(P,max(.03,min(.97,t))))
    return contorno(o)
def pol(n_,r=1,g=0): return lambda x,y: max(x*math.cos(g+2*math.pi*k/n_)+y*math.sin(g+2*math.pi*k/n_) for k in range(n_))-r*math.cos(math.pi/n_)
def estre(n_,a,b,g=0):
    def f(x,y): t=(math.atan2(y,x)-g)/(2*math.pi/n_)%1; m=b+(a-b)*abs(t*2-1); return (math.hypot(x,y)-m)*.8
    return f
circ_=lambda cx,cy,r: lambda x,y: math.hypot(x-cx,y-cy)-r
uni=lambda *F: lambda x,y: min(f(x,y) for f in F)
def gota(x,y): y=y-.12; q=math.hypot(x,y-.22)-.70; t=max(abs(x)*1.0+(-y)*.62-.62+.0,-(y+1.1)) if y<.1 else 9; return min(q,t*.8)
def corazon(x,y): x=abs(x); y=-y+.12; return (math.hypot(x-.42,y-.34)-.50) if y>.30-.55*(x-.42) and y>.05 else max((x*.72-y*.62-.62)*1.0,-y-1.02) if False else min(math.hypot(x-.42,y-.34)-.50,max(x+ -y*.86-.84,y-.42,-x-.2))
def llama_(x,y): q=math.hypot(x,(y-.28)*.95)-.68; a=max(abs(x-.10*math.sin(y*5))*1.25-(y+1.02)*.62,y-.3); return min(q,a)
def hoja_(x,y): u,v=(x+y)*.707,(x-y)*.707; return max(math.hypot(u*.62,v+.55)-1.02,math.hypot(u*.62,v-.55)-1.02)*.95
MED={'roca':(pol(8,.98,math.pi/8),['#5b5468','#7d768c','#a49db4','#cbc5d6','#f0edf5']),'cascada':(gota,['#1c4f9e','#2f83ea','#56b0f5','#9adcff','#e6f9ff']),
 'trueno':(estre(8,.98,.60),['#b0541a','#e88a22','#ffb93a','#ffdf6e','#fff8c8']),'arcoiris':(uni(*[circ_(.55*math.cos(k*math.pi/3),.55*math.sin(k*math.pi/3),.40) for k in range(6)],circ_(0,0,.5)),['#2c7a3a','#46a84e','#72cf62','#b2ee86','#efffd0']),
 'alma':(corazon,['#9c2a63','#d64a8a','#f57fb0','#ffb3d2','#ffe6f1']),'pantano':(circ_(0,0,.95),['#9a6a14','#d0982a','#f2c24a','#ffe28a','#fff8d6']),
 'volcan':(llama_,['#96222c','#d8402f','#f5742f','#ffb04a','#ffe9a0']),'tierra':(hoja_,['#245f3a','#36894a','#58b45c','#94dc84','#dcf8c4'])}
def medalla(k):
    f,P=MED[k]; o=forma(f,P)
    if k=='roca':   # tallada: una cara por lado
        for j in range(24):
            for i in range(24):
                x,y=i+.5-12,j+.5-12
                if f(x/10.5,y/10.5)>-.10: continue
                a=math.floor((math.atan2(y,x)+math.pi)/(math.pi/4)); g=(a+.5)*math.pi/4-math.pi; o.px(i,j,tono(P,max(.05,min(.95,.55-.42*(math.cos(g)*.6+math.sin(g)*.8)))) if math.hypot(x,y)>4.6 else '#cbc5d6' if x+y<-1 else '#a49db4')
    if k=='arcoiris':
        for q,c in enumerate(('#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#b197fc')): a=q*math.pi/3; o.circ(12+5.8*math.cos(a),12+5.8*math.sin(a),2.6,lambda dx,dy,d,c=c: mez(c,'#ffffff',.45) if dx+dy<-1 else c)
    if k=='pantano': o.circ(12,12,4.4,lambda dx,dy,d: '#9a6a14' if d>3.4 else '#fff8d6' if dx+dy<-1.6 else '#f2c24a')
    if k=='trueno': o.circ(12,12,3.8,lambda dx,dy,d: '#b0541a' if d>2.9 else '#fff8c8' if dx+dy<-1 else '#ff7a3a')
    if k=='tierra':
        for q in range(4,20): o.px(q,q,'#245f3a')
        for a,b in ((8,5),(11,8),(14,11)):
            for t in range(3): o.px(a+t-1,b-t+2,'#36894a')
    if k in ('roca','cascada'): 
        for a,b in ((7,7),(8,6),(7,8),(9,6)): o.px(a if k=='roca' else a+1,b if k=='roca' else b+6,'#ffffff')
    return o
# ---------- Objetos clave: la Megapulsera, el Orbe Teracristal y la Maximuñequera ----------
ARCO=['#ff5d6c','#ffa23c','#ffe052','#5fd96a','#4fb4ea','#8a6cf0','#f078c8']
def aro(o,cx,cy,rx,ry,al,P,dentro):   # una pulsera ancha, vista algo desde arriba: por detrás se le ve la cara de dentro
    for i in range(o.w):
        x=(i+.5-cx)/rx
        if abs(x)>=1: continue
        s=math.sqrt(1-x*x)*ry
        for j in range(o.h):
            y=j+.5
            if cy-s-al*.72<=y<=cy+s-al+1: o.px(i,j,tono(dentro,.18+.7*(x+1)/2))
            if cy+s-al<=y<=cy+s: o.px(i,j,tono(P,max(.03,min(.97,.62-.40*x-(0 if y<cy+s-1.2 else .22)+(.24 if y<cy+s-al+1 else 0)))))
def gema(o,cx,cy,r,f): o.circ(cx,cy,r+1,NEG); o.circ(cx,cy,r,f)
def megapulsera():
    o=L(22,20); aro(o,11,9.5,9.6,4.6,6.4,['#3a3560','#575190','#7f7ac0','#aaa8e0','#dcdcfa'],['#1f1a3a','#2c2650','#3a3366']); contorno(o)
    def arco(dx,dy,d):
        if d<1.5: return '#ffffff'
        c=ARCO[int((math.atan2(dy,dx)/(2*math.pi)+.5+d*.055)%1*7)%7]; return mez(c,'#ffffff',.45) if dx+dy<-2.4 else mez(c,NEG,.18) if dx+dy>3.2 else c
    gema(o,11,12.2,4.3,arco); o.px(9,10,'#ffffff'); o.px(10,9,'#ffffff'); return o
def orbe():
    o=L(21,21); A=['#0f3f78','#1f6fb8','#3fa4e8','#86d8ff','#d8f6ff']; B=['#3a3a78','#5b5fb0','#8a92dc','#bcc6f8','#eef2ff']; C='#1b2340'
    def f(dx,dy,d):
        if d>7.8: return NEG
        if abs(dy)<1.3 and d>3.2 or 3.0<=d<3.9: return C
        if d<3.0: return ['#ffffff','#bff2ff','#ffd6f4','#fff3b0','#c8ffd8','#d9ccff'][int((math.atan2(dy,dx)/(2*math.pi)+.5)*6)%6] if d>1.1 else '#ffffff'
        k=math.floor((math.atan2(dy,dx)+math.pi)/(math.pi/5)); g=(k+.5)*math.pi/5-math.pi   # tallado en facetas
        return tono(A if dy<0 else B,max(.03,min(.97,.50-.40*(math.cos(g)*.6+math.sin(g)*.7)+(.16 if k%2 else -.10))))
    o.circ(10.5,10.5,8.8,f)
    for x,y in ((17,2),(3,17)):
        for a,b in ((1,0),(-1,0),(0,1),(0,-1)): o.px(x+a,y+b,'#bff2ff')
        o.px(x,y,'#ffffff')
    return o
def maximunequera():
    o=L(22,20); aro(o,11,9.5,9.6,4.6,6.4,['#5a1230','#96203c','#d23a4a','#f2646a','#ffb0a8'],['#260d1c','#3a1426','#521c34']); v=None
    for i in range(22):   # una raya blanca a lo largo de la tira
        x=(i+.5-11)/9.6
        if abs(x)<1:
            y=int(9.5+math.sqrt(1-x*x)*4.6-3.2)
            for q in range(min(y,v if v is not None else y),max(y,v if v is not None else y)+1): o.px(i,q,tono(['#b9b4cc','#e6e2f0','#ffffff'],.75-.5*x))
            v=y
    contorno(o); gema(o,11,12.2,4.3,lambda dx,dy,d: tono(['#a01860','#e0308c','#ff5fb0','#ff9ed0','#ffe0f2'],max(.03,min(.97,.58-.42*(dx*.6+dy*.9)/4.2))))
    for a,b in ((11,9),(11,10),(10,11),(11,11),(12,11),(9,12),(10,12),(11,12),(12,12),(13,12),(10,13),(11,13),(12,13),(10,14),(12,14)): o.px(a,b,'#fff6fb')
    return o
# ---------- Piezas de los paisajes ----------
GR=['#2c7a2c','#3f9a35','#5bb843','#86d65a','#b6f07e']
def mechon(sem,w,h,P=GR):   # hierba alta: hojas en abanico, dos fotogramas (se mece)
    def uno(v):
        r=random.Random(sem); o=L(w,h)
        for k in range(int(w*1.1)):
            x=2+r.random()*(w-5); al=h*(.45+.5*r.random())*(1-.45*abs(x/w-.5)*2); inc=(x/w-.5)*5+r.uniform(-1.6,1.6)+v*1.2; c=r.random()
            for j in range(int(al)):
                t=j/al; X=x+inc*t*t; y=h-1-j; o.px(int(X),y,tono(P,min(.96,.10+.62*t+.26*c)))
                if t<.55: o.px(int(X)+1,y,tono(P,min(.9,.04+.5*t+.2*c)))
        return o
    return [uno(-1),uno(1)]
def estalactita(w,h,sem,P):
    r=random.Random(sem); o=L(w+2,h+2); c=w*.5
    for y in range(h):
        m=(w/2)*(1-(y/h)**.8)+r.uniform(-.4,.4)
        for x in range(int(c-m),int(c+m)+1): o.px(x+1,y,tono(P,max(.04,min(.96,.72-.55*(x-c+m)/(2*m+.1)-.12*(y/h)))))
    return contorno(o,P[0])
def cristal(sem,P):
    r=random.Random(sem); o=L(22,24)
    for cx,h_,w_,inc in ((7,13,5,-.14),(15,12,5,.18),(11,20,7,0)):
        for j in range(h_):
            m=w_/2 if j<h_-w_ else max(.5,(h_-j)/2); X=cx+inc*j
            for i in range(int(X-m),int(X+m)+1): o.px(i,22-j,tono(P,.92 if i<X-m*.3 else .6 if i<X+m*.35 else .28))
    return contorno(o)
CUE=['#241a3a','#382b58','#524478','#74659c','#9c8ec2']; VIO=['#3a2a8a','#5a4ad0','#8a7cf5','#c0b6ff','#ffffff']
L_=[('nube0',nube(58,31,3)),('nube1',nube(44,25,8)),('nube2',nube(72,37,14)),('nube3',nube(30,17,21))]
for t in BOLAS: L_+=[(f'{t}{k}',bola(t,k*math.pi/4)) for k in range(8)]+[(f'{t}I',bola(t,-.42)),(f'{t}D',bola(t,.42)),(f'{t}A',abierta(t))]
L_+=[('m_'+k,medalla(k)) for k in MED]
L_+=[('o_mega',megapulsera()),('o_tera',orbe()),('o_dmx',maximunequera())]
L_+=[('arbol0',arbol(3,11.5)),('arbol1',arbol(8,13.5)),('arbol2',arbol(12,10)),('pino0',pino(4,34)),('pino1',pino(9,27)),('mata',mata())]
L_+=[('roca0',None),('rocon',None),('casa0',casa(ROJO,24,.3)),('casa1',casa(CIAN,24,.7)),('casa2',casa(VERD,22,.5)),('casa3',casa(NARA,24,.5)),('tienda',tienda(AZUL)),('gimR',gimnasio(GRIS,('#9a7a4c','#e8cf94'))),('gimA',gimnasio(CIAN,('#2f83ea','#a9e4ff')))]
ROC=['#5b5468','#8d86a0','#b9b3c8','#e3deee']
def roca(w,h):
    o=L(w+2,h+2); o.circ(w/2+1,h/2+1.5,w/2,lambda dx,dy,d: tono(ROC,.62-(dx+dy*1.4)/w) if abs(dy)<h/2 else None); return contorno(o)
L_=[(k,v if v else roca(20,14) if k=='roca0' else roca(38,26)) for k,v in L_]+[('roca1',roca(12,9))]
for k,(sem,w,h) in enumerate(((3,30,17),(11,22,13),(19,40,22))): a,b=mechon(sem,w,h); L_+=[(f'hierba{k}a',a),(f'hierba{k}b',b)]
SEC=['#7a5a2c','#a67c3a','#cfa450','#ecca78','#fff0b8']; a,b=mechon(31,24,14,SEC); L_+=[('secaa',a),('secab',b)]
L_+=[('est0',estalactita(16,34,3,CUE)),('est1',estalactita(12,22,7,CUE)),('est2',estalactita(22,46,11,CUE)),('cristal',cristal(3,VIO))]
x=y=alto=0; pos={}; ANCHO=256; hoja=L(ANCHO,900)
for n,o in sorted(L_,key=lambda t:-t[1].h):
    if x+o.w>ANCHO: x=0; y+=alto+1; alto=0
    hoja.pega(o,x,y); pos[n]=[x,y,o.w,o.h]; x+=o.w+1; alto=max(alto,o.h)
hoja.im=hoja.im.crop((0,0,ANCHO,y+alto)); sal=os.path.join(IMG,'aventura','cosas.png'); hoja.im.save(sal,optimize=True)
open(os.path.join(IMG,'..','js','aventura','cosas-datos.js'),'w').write('// DÓNDE CAE CADA DIBUJO en img/aventura/cosas.png: [x, y, ancho, alto]. Generado por docs/dibujos/aventura.py: no se cambia a mano.\n//  · poke0…7 la Poké Ball girando, pokeI y pokeD inclinada, pokeA abierta (también super y ultra) · m_ medallas · o_ objetos clave · lo demás, para los paisajes y el mapa\nconst COSAS_AV={w:%d,h:%d,'%(ANCHO,y+alto)+','.join(f"{n}:[{','.join(map(str,v))}]" for n,v in sorted(pos.items()))+'};\n')
print(hoja.im.size,os.path.getsize(sal),'bytes',len(pos),'piezas')
