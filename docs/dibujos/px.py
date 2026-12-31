# Ayudas para dibujar en píxel: formas con sombreado por tonos, sin suavizado. Necesita Pillow (pip install pillow).
# Los demás archivos de esta carpeta dibujan las imágenes propias del juego y las dejan en img/. Uso: python3 docs/dibujos/campamento.py
import os
IMG=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','img')
from PIL import Image
import math,random
def H(c): c=c.lstrip('#'); return tuple(int(c[i:i+2],16) for i in (0,2,4))+((int(c[6:8],16),) if len(c)==8 else (255,))
def X(c): return '#%02x%02x%02x'%tuple(c[:3])
def mez(a,b,t): a,b=H(a),H(b); return '#%02x%02x%02x'%tuple(round(a[i]+(b[i]-a[i])*t) for i in range(3))
class L:
    def __init__(s,w,h,f=None): s.im=Image.new('RGBA',(w,h),H(f) if f else (0,0,0,0)); s.p=s.im.load(); s.w,s.h=w,h
    def px(s,x,y,c):
        if 0<=x<s.w and 0<=y<s.h and c: s.p[int(x),int(y)]=H(c) if isinstance(c,str) else c
    def r(s,x,y,w,h,c):
        for j in range(int(y),int(y+h)):
            for i in range(int(x),int(x+w)): s.px(i,j,c)
    def marco(s,x,y,w,h,c,g=1): s.r(x,y,w,g,c); s.r(x,y+h-g,w,g,c); s.r(x,y,g,h,c); s.r(x+w-g,y,g,h,c)
    # rectángulo con esquinas escalonadas: k = cuántos píxeles se come en cada fila de la esquina
    def rr(s,x,y,w,h,c,k=(2,1)):
        for j in range(h):
            d=k[j] if j<len(k) else k[h-1-j] if h-1-j<len(k) else 0
            s.r(x+d,y+j,w-2*d,1,c)
    def pega(s,o,x,y): s.im.alpha_composite(o.im if isinstance(o,L) else o,(int(x),int(y))); s.p=s.im.load()
    def circ(s,cx,cy,r,f):   # f(dx,dy,d) -> color o None; centro en medio píxel
        for j in range(int(cy-r)-1,int(cy+r)+2):
            for i in range(int(cx-r)-1,int(cx+r)+2):
                dx,dy=i+.5-cx,j+.5-cy; d=math.hypot(dx,dy)
                if d<=r: s.px(i,j,f(dx,dy,d) if callable(f) else f)
    def guarda(s,f): s.im.save(f,optimize=True)
    def ve(s,f,k=6,fondo='#5b3fae'):
        b=Image.new('RGBA',s.im.size,H(fondo)); b.alpha_composite(s.im); b.convert('RGB').resize((s.w*k,s.h*k),Image.NEAREST).save(f)
