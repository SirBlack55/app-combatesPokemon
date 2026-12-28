// ELECTROCAÑÓN (zap-cannon) en pixel art: una bala de cañón oscura cargada de electricidad, lenta y pesada, que revienta en una cúpula.
// Con el nivel del ataque la bala y la explosión son mayores.
(()=>{
  const C=AnimMD.ELEC,O={r:'#140c24',a:'#3a2860',c:'#6a4ca8'},FINO=[[C.r,4],[C.a,2]],HILO=[[C.r,3],[C.b,1]],SALE=.32,LLEGA=.64;let S=null;
  const bala=(g,x,y,R,F)=>{AnimMD.luz(g,x,y,R+7,C.a,.4);AnimMD.bola(g,x,y,R+2,C.r);AnimMD.bola(g,x,y,R+1,C.a);AnimMD.bola(g,x,y,R-1,O.r);AnimMD.bola(g,x,y,R-2,O.a);if(R>5)AnimMD.bola(g,x-R*.3,y-R*.3,R*.3,O.c);
    if(R>4){const a=F*1.1;AnimMD.linea(g,AnimMD.zigzag(x+Math.cos(a)*R,y+Math.sin(a)*R,x-Math.cos(a)*R,y-Math.sin(a)*R,F,5,5),HILO);
      for(let i=0;i<3;i++){const b=i*2.1+F*.7;AnimMD.linea(g,AnimMD.zigzag(x+Math.cos(b)*(R+2),y+Math.sin(b)*(R+2),x+Math.cos(b+.5)*(R+9),y+Math.sin(b+.5)*(R+9),F+i,3,4),FINO)}}};
  ANIM_MD['zap-cannon']={
    golpe:.72,llega:LLEGA,dur:1.3,
    dibuja(g,f,t){
      S=S||[AnimMD.estrella(15,8,.2,[C.r,C.a,C.b]),AnimMD.estrella(11,8,.6,[C.r,C.a,C.b])];
      const F=Math.floor(t*16),{x0,y0,dx,dy,x1}=f,y1=f.y1-3,R=f.nv>=5?11:f.nv>=3?9:7,m=Math.hypot(dx,dy),ux=dx/m,uy=dy/m,bx=x0+ux*(9+R),by=y0-4+uy*(7+R);
      g.save();g.imageSmoothingEnabled=false;
      if(t<SALE){const k=t/SALE;
        for(let i=0;i<3;i++){const q=(k*1.6+i/3)%1;if(k<.9)AnimMD.anillo(g,bx,by,R+20*(1-q),1,q>.5?HILO:[[C.r,2],[C.a,1]],F+i,3)}   // aros que se cierran al cargar
        bala(g,bx,by,2+(R-2)*k,F)}
      else if(t<LLEGA){const q=(t-SALE)/(LLEGA-SALE),px=bx+(x1-bx)*q,py=by+(y1-by)*q;
        if(t<SALE+.1){const s=S[t<SALE+.05?0:1];g.drawImage(s,Math.round(bx-ux*4)-(s.width>>1),Math.round(by-uy*4)-(s.height>>1))}   // fogonazo del cañón
        for(let i=1;i<6;i++){const k=q-i*.07;if(k<0)continue;const X=bx+(x1-bx)*k,Y=by+(y1-by)*k;AnimMD.chispa(g,X+(AnimMD.azar(F*3+i)-.5)*10,Y+8+(AnimMD.azar(F*5+i)-.5)*4,F+i,i<3?FINO:[[C.r,3],[C.a,1]],i<3?5:3)}
        g.globalAlpha=.35;g.fillStyle='#000';g.beginPath();g.ellipse(px,py+R+5,R,R*.4,0,0,7);g.fill();g.globalAlpha=1;bala(g,px,py,R,F)}
      const e=t-LLEGA;
      if(e>=0&&e<.5){const k=e/.5,D=(R+16)*Math.min(1,.4+e/.12*.6),v=k<.45?1:1-(k-.45)/.55;
        AnimMD.luz(g,x1,y1,D+4,C.a,.9*v);AnimMD.luz(g,x1,y1,D*.65,'#ffffff',.45*v);
        if(e<.12){AnimMD.bola(g,x1,y1,D*.55+1,C.r);AnimMD.bola(g,x1,y1,D*.55,C.a);AnimMD.bola(g,x1,y1,D*.35,C.b)}
        if(k<.75){AnimMD.anillo(g,x1,y1,D,1,k<.4?[[C.r,5],[C.a,3],[C.b,1]]:FINO,F,2);
          for(let i=0;i<6;i++){const a=i*Math.PI/3+F*.5,b=a+2.2;AnimMD.linea(g,AnimMD.zigzag(x1+Math.cos(a)*D,y1+Math.sin(a)*D,x1+Math.cos(b)*D*.5,y1+Math.sin(b)*D*.5,F*3+i,5,6),i%2?FINO:HILO)}}
        AnimMD.anillo(g,x1,y1+7,14+34*Math.sqrt(k),.5,[[C.r,3],[C.a,1]],F+5,1);
        if(k>.5)for(let i=0;i<7;i++){const a=i*Math.PI*2/7+.4,q=(k-.5)/.5,r=(1-q)*(3+AnimMD.azar(i)*2);if(r>1){const X=x1+Math.cos(a)*(D*.7+8*q),Y=y1+Math.sin(a)*D*.6-12*q;g.globalAlpha=.6*(1-q);AnimMD.bola(g,X,Y,r,'#b8b2c8');g.globalAlpha=1}}}   // humo
      if(f.hay&&e>.34&&e<.66)AnimMD.restos(g,x1,y1,F,3,FINO);
      g.restore();
    }
  };
})();
