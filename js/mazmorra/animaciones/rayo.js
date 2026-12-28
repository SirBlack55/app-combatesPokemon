// RAYO (thunderbolt) en pixel art: el Pokémon se carga y suelta una descarga gruesa y sostenida, con dos rayos finos enroscados.
// El objetivo queda encerrado en una bola eléctrica. Con el nivel del ataque la descarga es más gruesa (Nv 3 y Nv 5) y salta más.
(()=>{
  const C={r:'#a85000',a:'#ffd018',c:'#fff490',b:'#ffffff'},PASO=1/15,FINO=[[C.r,4],[C.a,2]],MEDIO=[[C.r,5],[C.a,3],[C.b,1]];
  ANIM_MD.thunderbolt={
    golpe:.44,llega:.27,dur:1,
    dibuja(g,f,t){
      const F=Math.floor(t/PASO),{x0,y0,x1,dx,dy}=f,y1=f.y1-3,CARGA=.2,FIN=.62,w=f.nv>=5?9:f.nv>=3?7:5;
      const bx=x0+dx*9,by=y0+dy*6-3,toca=f.hay||f.pared;
      g.save();g.globalAlpha=1;
      // carga: chispas que se juntan en el cuerpo y una bola que crece delante
      if(t<CARGA){const k=t/CARGA;for(let i=0;i<4;i++){const a=(i/4+AnimMD.azar(F*5+i)*.2)*Math.PI*2,R=17-8*k;AnimMD.chispa(g,x0+Math.cos(a)*R,y0-3+Math.sin(a)*R*.8,F*9+i,FINO,4)}
        const r=1+4*k;AnimMD.bola(g,bx,by,r+1,C.r);AnimMD.bola(g,bx,by,r,C.a);if(r>2)AnimMD.bola(g,bx,by,r-2,C.b)}
      // descarga: la punta sale rápido, se mantiene parpadeando y se afina al final
      if(t>=CARGA&&t<FIN){
        const q=Math.min(1,(t-CARGA)/.07),ex=bx+(x1-bx)*q,ey=by+(y1-by)*q,fin=t>FIN-PASO*1.5,W=fin?3:w+(F%2?0:-1)*(w>5?2:0);
        for(const s of[1,2])AnimMD.linea(g,AnimMD.zigzag(bx,by,ex,ey,F*3+s*11,9,12),FINO);   // rayos finos enroscados
        AnimMD.linea(g,AnimMD.zigzag(bx,by,ex,ey,F,4,10),fin?MEDIO:[[C.r,W+2],[C.a,W],[C.c,W-2],[C.b,Math.max(1,W-4)]]);
        if(!fin){AnimMD.bola(g,bx,by,4+F%2,C.r);AnimMD.bola(g,bx,by,3+F%2,C.c)}
      }
      // bola eléctrica en el objetivo
      const e=t-CARGA-.07;
      if(toca&&e>0&&t<FIN+.06){const R=10+(w>5?2:0)+F%2;
        for(let i=0;i<6;i++){const a=(i+(F%2)*.5)*Math.PI/3,b=a+Math.PI/3;   // jaula: arcos en zigzag que rodean al Pokémon
          AnimMD.linea(g,AnimMD.zigzag(x1+Math.cos(a)*R,y1+Math.sin(a)*R,x1+Math.cos(b)*R,y1+Math.sin(b)*R,F*7+i,3,5),FINO)}
        if(F%3!==2){const r=4+F%2;AnimMD.bola(g,x1,y1,r+1,C.r);AnimMD.bola(g,x1,y1,r,C.a);AnimMD.bola(g,x1,y1,r-2,C.b)}
        for(let i=0;i<3+(w>5?2:0);i++){const a=AnimMD.azar(F*11+i)*Math.PI*2,L=8+AnimMD.azar(F*13+i)*8;   // descargas que se escapan
          AnimMD.linea(g,AnimMD.zigzag(x1+Math.cos(a)*R,y1+Math.sin(a)*R,x1+Math.cos(a)*(R+L),y1+Math.sin(a)*(R+L),F+i*5,3,5),[[C.r,3],[C.c,1]])}}
      // restos de electricidad
      if(f.hay&&t>=FIN){const n=t<.76?4:t<.88?2:1;for(let i=0;i<n;i++){const a=(i/n+AnimMD.azar(F*3+i)*.25)*Math.PI*2;AnimMD.chispa(g,x1+Math.cos(a)*10,y1+Math.sin(a)*9,F*5+i+40,FINO,4)}}
      g.restore();
    }
  };
})();
