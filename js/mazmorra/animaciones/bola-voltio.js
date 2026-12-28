// BOLA VOLTIO (electro-ball) en pixel art: una esfera eléctrica crece sobre la cabeza, sale girando y estalla en el rival.
// Con el nivel del ataque la bola es más grande.
(()=>{
  const C=AnimMD.ELEC,FINO=[[C.r,3],[C.b,1]],SALE=.24,LLEGA=.46;
  function esfera(g,x,y,r,F){   // bola con brillo y arcos que giran por dentro y por fuera
    x=Math.round(x);y=Math.round(y);AnimMD.bola(g,x,y,r+1,C.r);AnimMD.bola(g,x,y,r,'#f0a010');AnimMD.bola(g,x,y,r-1.5,C.a);if(r>4)AnimMD.bola(g,x-r*.25,y-r*.25,r*.5,C.c);if(r>5)AnimMD.bola(g,x-r*.35,y-r*.35,r*.22,C.b);
    if(r>3){for(let i=0;i<4;i++){const a=i*Math.PI/2+F*.8,P=[];for(let k=0;k<=4;k++){const b=a+k*.2,d=r+3+(k%2?1.8:-1);P.push([x+Math.cos(b)*d,y+Math.sin(b)*d])}AnimMD.linea(g,P,FINO)}   // arcos cortos que giran alrededor
      const a=F*1.3;AnimMD.linea(g,AnimMD.zigzag(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8,x-Math.cos(a)*r*.8,y-Math.sin(a)*r*.8,F,3,4),[[C.b,1]])}
  }
  ANIM_MD['electro-ball']={
    golpe:.54,llega:LLEGA,dur:1,
    dibuja(g,f,t){
      const F=Math.floor(t*16),{x0,y0,x1}=f,y1=f.y1-4,R=f.nv>=5?11:f.nv>=3?9:7,ax=x0,ay=y0-20-R*.5,toca=f.hay||f.pared;
      g.save();
      if(t<SALE){const k=t/SALE;for(let i=0;i<4;i++){const a=(i/4+AnimMD.azar(F*7+i)*.2)*Math.PI*2,d=R+14*(1-k)+3;AnimMD.chispa(g,ax+Math.cos(a)*d,ay+Math.sin(a)*d*.8,F*9+i,[[C.r,4],[C.a,2]],4)}
        esfera(g,ax,ay,1+(R-1)*k,F)}
      else if(t<LLEGA){const q=(t-SALE)/(LLEGA-SALE),pos=k=>[ax+(x1-ax)*k,ay+(y1-ay)*k-Math.sin(k*Math.PI)*6];
        for(let i=4;i>0;i--){const p=pos(Math.max(0,q-i*.08)),r=R*(1-i*.19);if(q>i*.08){AnimMD.bola(g,p[0],p[1],r,i%2?C.a:C.c)}}   // estela
        const p=pos(q);esfera(g,p[0],p[1],R,F)}
      const e=t-LLEGA;
      if(e>=0&&e<.34){   // estallido: la bola se hincha, se rompe en arcos y deja un anillo
        if(e<.1&&toca){const r=R+(e<.05?3:6);AnimMD.bola(g,x1,y1,r+1,C.r);AnimMD.bola(g,x1,y1,r,C.a);AnimMD.bola(g,x1,y1,r-3,C.b)}
        const k=e/.34,rr=R+4+20*Math.sqrt(k),n=Math.ceil(rr*2.4);for(let j=0;j<n;j++){const a=j/n*Math.PI*2;AnimMD.punto(g,x1+Math.cos(a)*rr,y1+Math.sin(a)*rr,j%2?C.a:C.b,k<.5?2:1)}
        if(k>.1&&k<.85)for(let j=0;j<8;j++){const a=j*Math.PI/4+.3,r0=6+16*k,r1=r0+R;AnimMD.linea(g,AnimMD.zigzag(x1+Math.cos(a)*r0,y1+Math.sin(a)*r0,x1+Math.cos(a)*r1,y1+Math.sin(a)*r1,F+j,3,4),[[C.r,4],[C.a,2]])}}
      if(f.hay&&e>.28&&e<.52)for(let j=0;j<3;j++){const a=(j/3+AnimMD.azar(F*3+j)*.3)*Math.PI*2;AnimMD.chispa(g,x1+Math.cos(a)*10,y1+Math.sin(a)*9,F*5+j+30,[[C.r,4],[C.a,2]],4)}
      g.restore();
    }
  };
})();
