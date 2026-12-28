// CHISPA (spark) en pixel art: el Pokémon se envuelve en electricidad y embiste; al chocar, la descarga salta al rival.
// Con el nivel del ataque lleva más chispas y el choque es mayor.
(()=>{
  const C=AnimMD.ELEC,FINO=[[C.r,4],[C.a,2]],GOLPE=.34,SALTO=.62;let S=null;
  ANIM_MD.spark={
    golpe:GOLPE,llega:.16,salto:SALTO,dur:.75,
    dibuja(g,f,t){
      S=S||[9,13,15].map((R,i)=>AnimMD.estrella(R,8,i*.4,[C.r,C.a,C.b]));
      const F=Math.floor(t*16),[X,Y]=AnimMD.cuerpo(f,t,GOLPE,SALTO),m=Math.hypot(f.dx,f.dy),ux=f.dx/m,uy=f.dy/m,mas=f.nv>=5?2:f.nv>=3?1:0,toca=f.hay||f.pared;
      g.save();g.imageSmoothingEnabled=false;
      // aura que envuelve el cuerpo y estela por detrás
      if(t<GOLPE){const n=4+mas;for(let i=0;i<n;i++){const a=(i+F*.37)/n*Math.PI*2,b=a+Math.PI*1.5/n;AnimMD.linea(g,AnimMD.zigzag(X+Math.cos(a)*12,Y-3+Math.sin(a)*11,X+Math.cos(b)*12,Y-3+Math.sin(b)*11,F*5+i,3,5),FINO)}
        if(t>.05&&t<.2)for(const s of[-1,0,1]){const bx=X-ux*12-uy*s*7,by=Y-3-uy*12+ux*s*7;AnimMD.linea(g,AnimMD.zigzag(bx,by,bx-ux*(s?12:18),by-uy*(s?12:18),F+s*3+9,3,6),[[C.r,3],[C.c,1]])}}
      const e=t-.15;
      if(toca&&e>=0){const cx=Math.round(f.x1-ux*(f.hay?5:0)),cy=Math.round(f.y1-uy*(f.hay?5:0)-3),i=e<.04?0:e<.1?1:e<.17?2:-1;
        if(i>=0){const s=S[i];g.drawImage(s,cx-(s.width>>1),cy-(s.height>>1))}
        if(e>.04&&e<.26){const n=5+mas*2,k=(e-.04)/.22;for(let j=0;j<n;j++){const a=j/n*Math.PI*2+.4,r0=8+12*k,r1=r0+8+mas*2;AnimMD.linea(g,AnimMD.zigzag(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0,cx+Math.cos(a)*r1,cy+Math.sin(a)*r1,F+j,3,4),FINO)}}
        if(f.hay&&e>.2&&e<.56){const n=e<.38?3:2;for(let j=0;j<n;j++){const a=(j/n+AnimMD.azar(F*3+j)*.3)*Math.PI*2;AnimMD.chispa(g,f.x1+Math.cos(a)*10,f.y1-3+Math.sin(a)*9,F*5+j+30,FINO,4)}}}
      g.restore();
    }
  };
})();
