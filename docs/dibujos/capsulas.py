from px import *
O='#1d1530'
COL=dict(N='#9aa3b8',R='#4fc46a',SR='#3f9bf0',SSR='#a35cf0',UR='#ffb92e',LR='#ff5fa8')
def capsula(d,col,ang=0.0,borde=None):
    s=L(d,d); r=d/2; ca,sa=math.cos(ang),math.sin(ang); b=borde or mez(col,O,.62); g=max(1,round(d/17))
    for j in range(d):
        for i in range(d):
            x,y=i+.5-r,j+.5-r; e=math.hypot(x,y)
            if e>r: continue
            v=-x*sa+y*ca                      # distancia a la junta (negativo = mitad de arriba)
            luz=(-(x*.55+y*.83))/r            # de -1 (abajo a la derecha) a 1
            if e>r-g*1.0: c=b
            elif abs(v)<=g*.75: c=mez(col,O,.42)
            elif v<0: c=mez(col,'#ffffff',.90 if luz>.62 else .74 if luz>.2 else .6 if luz>-.3 else .46)
            else: c=mez(col,'#ffffff',.22) if luz>.25 else col if luz>-.35 else mez(col,O,.22) if luz>-.68 else mez(col,O,.38)
            s.px(i,j,c)
    # brillo fijo arriba a la izquierda
    k=d/17
    for (x,y,w,h) in ((4,3,4,1),(3,4,3,2),(3,6,1,2)):
        for q in range(round(h*k)):
            for p in range(round(w*k)):
                X_,Y_=round(x*k)+p,round(y*k)+q
                if math.hypot(X_+.5-r,Y_+.5-r)<r-g: s.px(X_,Y_,'#ffffff')
    return s
