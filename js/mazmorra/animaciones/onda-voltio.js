// ONDA VOLTIO (shock-wave) en pixel art: un rayo azul rapidísimo que avanza en ángulos rectos, como por un circuito, y nunca falla.
// Al llegar, marca al objetivo con rombos que se abren. Con el nivel salen dos circuitos (Nv 3) y tres (Nv 5).
(()=>{
  const Z={r:'#164878',a:'#38b8ff',c:'#a8ecff',b:'#ffffff'},FINO=[[Z.r,4],[Z.a,2]],GORDO=[[Z.r,5],[Z.a,3],[Z.b,1]];
  const LADO=[1,-1,.45];
  // recorrido en ángulos rectos de a hasta b; o = cuánto se separa de la línea recta
  const ruta=(ax,ay,bx,by,o)=>{const X=bx-ax,Y=by-ay;
    if(Math.abs(Y)<9)return[[ax,ay],[ax,ay-17*o],[ax+X*.42,ay-17*o],[ax+X*.42,ay-7*o],[ax+X*.72,ay-7*o],[ax+X*.72,ay-20*o],[bx,ay-20*o],[bx,by]];
    if(Math.abs(X)<9)return[[ax,ay],[ax+17*o,ay],[ax+17*o,ay+Y*.42],[ax+7*o,ay+Y*.42],[ax+7*o,ay+Y*.72],[ax+20*o,ay+Y*.72],[ax+20*o,by],[bx,by]];
    const P=[[ax,ay]];let x=ax,y=ay;for(let i=0;i<4;i++){if((i%2===0)===(o>0)){x=ax+X*(i+1)/4;P.push([x,y]);y=ay+Y*(i+1)/4}else{y=ay+Y*(i+1)/4;P.push([x,y]);x=ax+X*(i+1)/4}P.push([x,y])}return P};
  const tramo=(P,d0,d1)=>{   // trozo de la ruta entre dos distancias
    const R=[];let d=0;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,e]=P[i],L=Math.hypot(c-a,e-b);if(L&&d+L>d0&&d<d1){const k0=Math.max(0,(d0-d)/L),k1=Math.min(1,(d1-d)/L);R.push([a+(c-a)*k0,b+(e-b)*k0],[a+(c-a)*k1,b+(e-b)*k1])}d+=L}return R};
  const largo=P=>P.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-P[i][0],p[1]-P[i][1]),0);
  const rombo=(g,x,y,r,capas)=>AnimMD.linea(g,[[x,y-r],[x+r,y],[x,y+r],[x-r,y],[x,y-r]],capas);
  ANIM_MD['shock-wave']={
    golpe:.34,llega:.24,dur:.85,
    dibuja(g,f,t){
      const F=Math.floor(t*18),{x0,x1}=f,y0=f.y0-4,y1=f.y1-3,n=f.nv>=5?3:f.nv>=3?2:1,toca=f.hay||f.pared;
      g.save();
      if(t<.12)rombo(g,x0,y0,12-60*t,FINO);
      for(let i=0;i<n;i++){const P=ruta(x0,y0,x1,y1,LADO[i]),L=largo(P),q=(t-.04)/.2,c=(t-.3)/.2;if(q<=0||c>=1)continue;
        const T=tramo(P,L*Math.max(0,c),L*Math.min(1,q));if(T.length>1){AnimMD.linea(g,T,i?FINO:GORDO);
          for(const p of P.slice(1,-1)){const vis=T.some(z=>Math.hypot(z[0]-p[0],z[1]-p[1])<.6);if(vis){g.fillStyle=Z.r;g.fillRect(Math.round(p[0])-3,Math.round(p[1])-3,6,6);g.fillStyle=Z.c;g.fillRect(Math.round(p[0])-2,Math.round(p[1])-2,4,4)}}   // nudos del circuito
          const h=T[T.length-1];if(q<1){AnimMD.bola(g,h[0],h[1],4,Z.r);AnimMD.bola(g,h[0],h[1],3,Z.b)}
          else for(let d=(F*13)%26;d<L;d+=26){const u=tramo(P,d,d+5);if(d>L*Math.max(0,c)&&u.length>1)AnimMD.linea(g,u,[[Z.b,3]])}}}   // pulsos que corren
      const e=t-.24;
      if(toca&&e>=0&&e<.42){if(e<.09){AnimMD.luz(g,x1,y1,20,Z.a,.6);AnimMD.bola(g,x1,y1,8,Z.r);AnimMD.bola(g,x1,y1,7,Z.a);AnimMD.bola(g,x1,y1,4,Z.b)}
        for(let i=0;i<3;i++){const k=(e-i*.07)/.26;if(k>0&&k<1){g.globalAlpha=1-k*.7;rombo(g,x1,y1,7+18*Math.sqrt(k),k<.5?GORDO:FINO)}}g.globalAlpha=1}
      if(f.hay&&e>.28&&e<.56)AnimMD.restos(g,x1,y1,F,3,FINO);
      g.restore();
    }
  };
})();
