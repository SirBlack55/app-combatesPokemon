// CHISPAZO (discharge) en pixel art: el Pokémon se carga y suelta un anillo de electricidad que barre la sala.
// Cada rival chispea cuando el anillo le pasa por encima. No se dibujan rayos hasta cada uno, para que se entienda con muchos rivales.
// Con el nivel del ataque salen más anillos: dos en Nv 3 y tres en Nv 5.
(()=>{
  const C=AnimMD.ELEC,FINO=[[C.r,4],[C.a,2]],CARGA=.2,BARRE=.3,PLANO=.8;   // PLANO = el anillo es algo más ancho que alto
  ANIM_MD.discharge={
    golpe:.44,llega:.3,dur:1,
    dibuja(g,f,t){
      const F=Math.floor(t*15),x=f.x0,y=f.y0-3,O=f.objs||[],dist=([a,b])=>Math.hypot(a-x,(b-3-y)/PLANO);
      const RM=Math.min(260,Math.max(64,...O.map(dist))+14),n=f.nv>=5?3:f.nv>=3?2:1,radio=e=>10+(RM-10)*(1-(1-e)*(1-e));
      g.save();
      if(t<CARGA){const k=t/CARGA;for(let i=0;i<4;i++){const a=(i/4+AnimMD.azar(F*7+i)*.2)*Math.PI*2,R=20-10*k;AnimMD.chispa(g,x+Math.cos(a)*R,y+Math.sin(a)*R*.85,F*9+i,FINO,4)}}
      else if(t<CARGA+.1){const r=t<CARGA+.05?11:7;AnimMD.bola(g,x,y,r+1,C.r);AnimMD.bola(g,x,y,r,C.a);AnimMD.bola(g,x,y,r-3,C.b)}   // fogonazo al soltarla
      // anillos: el primero es el grueso; los demás, ecos más finos
      for(let i=0;i<n;i++){const e=(t-CARGA-i*.11)/BARRE;if(e<=0||e>=1)continue;
        const R=radio(e),m=2*Math.max(9,Math.round(R/3.6)),P=[];
        for(let j=0;j<=m;j++){const a=j/m*Math.PI*2,r=R+(j%2?1:-1)*(1.5+AnimMD.azar(F*31+(j%m))*4.5)*Math.min(1,.45+R/60);P.push([x+Math.cos(a)*r,y+Math.sin(a)*r*PLANO])}
        g.globalAlpha=e>.75?1-(e-.75)/.25*.8:1;AnimMD.linea(g,P,i?[[C.r,3],[C.c,1]]:e<.6?[[C.r,5],[C.a,3],[C.b,1]]:FINO)}
      g.globalAlpha=1;
      // cada rival: un chasquido corto al pasarle el anillo y un par de chispas
      for(let i=0;i<O.length;i++){const[ox,oy]=O[i],q=Math.min(1,(dist(O[i])-10)/(RM-10)),pasa=CARGA+BARRE*(1-Math.sqrt(Math.max(0,1-q))),e=t-pasa;
        if(e<0||e>.36)continue;const X=ox,Y=oy-3;
        if(e<.08){AnimMD.bola(g,X,Y,5,C.r);AnimMD.bola(g,X,Y,4,C.a);AnimMD.bola(g,X,Y,2,C.b)}
        const c=e<.2?3:2;for(let j=0;j<c;j++){const a=(j/c+AnimMD.azar(F*3+j+i*7)*.25)*Math.PI*2;AnimMD.chispa(g,X+Math.cos(a)*10,Y+Math.sin(a)*9,F*5+j+i*3,FINO,4)}}
      g.restore();
    }
  };
})();
