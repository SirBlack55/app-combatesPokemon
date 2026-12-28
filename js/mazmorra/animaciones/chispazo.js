// CHISPAZO (discharge) en pixel art: el Pokémon descarga electricidad en todas direcciones; a cada rival de la sala le llega su propio rayo.
// Con el nivel del ataque salen más rayos y llegan más lejos.
(()=>{
  const C=AnimMD.ELEC,FINO=[[C.r,4],[C.a,2]],CARGA=.2,FIN=.62;
  ANIM_MD.discharge={
    golpe:.44,llega:.3,dur:.95,
    dibuja(g,f,t){
      const F=Math.floor(t*15),x=f.x0,y=f.y0-3,mas=f.nv>=5?2:f.nv>=3?1:0;
      g.save();
      if(t<CARGA){const k=t/CARGA;for(let i=0;i<6;i++){const a=(i/6+AnimMD.azar(F*7+i)*.15)*Math.PI*2,R=22-12*k;AnimMD.chispa(g,x+Math.cos(a)*R,y+Math.sin(a)*R*.85,F*9+i,FINO,4)}}
      const e=t-CARGA;
      if(e>=0&&t<FIN){const q=Math.min(1,e/.09),fin=t>FIN-.1;
        // dos ondas redondas por el suelo
        for(const d of[0,.14]){const k=(e-d)/.32;if(k<=0||k>=1)continue;const R=12+(62+mas*14)*Math.sqrt(k),n=Math.ceil(R*1.6);for(let j=0;j<n;j++){const a=j/n*Math.PI*2;AnimMD.punto(g,x+Math.cos(a)*R,y+6+Math.sin(a)*R*.75,j%2?C.a:C.b,k<.6?2:1)}}
        // rayos sueltos alrededor, que cambian de sitio
        const n=7+mas*2;for(let i=0;i<n;i++){const a=(i+AnimMD.azar(F*3+i)*.7)/n*Math.PI*2,L=(24+AnimMD.azar(F*5+i)*(22+mas*8))*q;AnimMD.linea(g,AnimMD.zigzag(x+Math.cos(a)*9,y+Math.sin(a)*8,x+Math.cos(a)*(9+L),y+Math.sin(a)*(8+L*.85),F+i,5,7),i%3||fin?FINO:[[C.r,5],[C.a,3],[C.b,1]])}
        // un rayo grueso a cada rival alcanzado
        (f.objs||[]).forEach(([ox,oy],i)=>{const ex=x+(ox-x)*q,ey=y+(oy-3-y)*q;AnimMD.linea(g,AnimMD.zigzag(x,y,ex,ey,F+i*3,6,10),fin?FINO:[[C.r,7],[C.a,5],[C.c,3],[C.b,1]]);
          if(q>=1){const r=5+F%2;AnimMD.bola(g,ox,oy-3,r+1,C.r);AnimMD.bola(g,ox,oy-3,r,C.a);AnimMD.bola(g,ox,oy-3,r-2,C.b);for(let j=0;j<4;j++){const a=(j+(F%2)*.5)*Math.PI/2;AnimMD.linea(g,AnimMD.zigzag(ox+Math.cos(a)*8,oy-3+Math.sin(a)*8,ox+Math.cos(a)*15,oy-3+Math.sin(a)*15,F+j,3,4),FINO)}}});
        if(!fin){const r=8+F%2;for(let i=0;i<5;i++){const a=(i+F*.4)/5*Math.PI*2,b=a+1.2;AnimMD.linea(g,AnimMD.zigzag(x+Math.cos(a)*(r+4),y+Math.sin(a)*(r+3),x+Math.cos(b)*(r+4),y+Math.sin(b)*(r+3),F*3+i,3,5),FINO)}}
      }
      if(t>=FIN&&t<.9)for(const[ox,oy]of f.objs||[]){const n=t<.76?3:2;for(let j=0;j<n;j++){const a=(j/n+AnimMD.azar(F*3+j)*.3)*Math.PI*2;AnimMD.chispa(g,ox+Math.cos(a)*10,oy-3+Math.sin(a)*9,F*5+j+30,FINO,4)}}
      g.restore();
    }
  };
})();
