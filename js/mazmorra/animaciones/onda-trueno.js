// ONDA TRUENO (thunder-wave) en pixel art: ondas eléctricas suaves que avanzan hasta el rival y se le cierran alrededor como anillos.
// Es un ataque de estado (paraliza): no hay golpe ni estallido. Con el nivel salen más ondas.
(()=>{
  const C=AnimMD.ELEC;
  ANIM_MD['thunder-wave']={
    golpe:.52,llega:.26,salto:0,dur:1.05,
    dibuja(g,f,t){
      const F=Math.floor(t*15),m=Math.hypot(f.dx,f.dy),ux=f.dx/m,uy=f.dy/m,an=Math.atan2(uy,ux),y0=f.y0-3,y1=f.y1-3,L=Math.hypot(f.x1-f.x0,y1-y0),n=f.nv>=5?5:f.nv>=3?4:3;
      g.save();
      if(t<.12)for(let i=0;i<2;i++){const a=(i/2+AnimMD.azar(F*7+i)*.4)*Math.PI*2;AnimMD.chispa(g,f.x0+Math.cos(a)*10,y0+Math.sin(a)*9,F*9+i,[[C.r,4],[C.a,2]],4)}
      // ondas: arcos dentados que se abren según avanzan
      for(let i=0;i<n;i++){const k=(t-.05-i*.075)/.24;if(k<=0||k>=1)continue;const cx=f.x0+ux*2,cy=y0+uy*2,R=7+(L-4)*k,ab=.95-.25*k,P=[];
        for(let j=0;j<=12;j++){const a=an-ab+2*ab*j/12,r=R+(j%2?1.6:-1.6)*(F%2?1:-1);P.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}
        g.globalAlpha=k>.8?1-(k-.8)/.2:1;AnimMD.linea(g,P,[[C.r,4],[C.a,2]]);}
      g.globalAlpha=1;
      // anillos que rodean al rival: suben y bajan, y se aprietan
      const e=t-.26;
      if(f.hay&&e>0&&e<.76){const v=e>.58?1-(e-.58)/.18:1;
        for(let i=0;i<3;i++){const k=Math.min(1,Math.max(0,(e-i*.07)/.12));if(k<=0)continue;
          const R=(20-8*k)+Math.sin(t*22+i*2)*.8,yy=f.y1+5-i*8-Math.sin(t*7+i)*1.5,P=[];for(let j=0;j<=16;j++){const a=j/16*Math.PI*2;P.push([f.x1+Math.cos(a)*(R+(j%2?1:-1)),yy+Math.sin(a)*(R*.36)+(j%2?1:-1)*(F%2?.8:-.8)])}
          g.globalAlpha=v;AnimMD.linea(g,P,[[C.r,3],[i===1?C.c:C.a,1]])}
        if(e>.2)for(let j=0;j<2;j++){const a=(j/2+AnimMD.azar(F*3+j)*.4)*Math.PI*2;AnimMD.chispa(g,f.x1+Math.cos(a)*12,y1+Math.sin(a)*10,F*5+j+30,[[C.r,4],[C.a,2]],4)}}
      g.restore();
    }
  };
})();
