// VOLTIO CRUEL (wild-charge) en pixel art: carga salvaje. Una punta de electricidad abre camino delante del cuerpo y deja jirones detrás;
// al chocar revienta, y parte de la descarga rebota en el atacante (como en los juegos). Con el nivel, el choque es mayor.
(()=>{
  const C=AnimMD.ELEC,FINO=[[C.r,4],[C.a,2]],MEDIO=[[C.r,6],[C.a,4],[C.b,2]],GOLPE=.4,SALTO=.75;let S=null;
  ANIM_MD['wild-charge']={
    golpe:GOLPE,llega:.18,salto:SALTO,dur:1,
    dibuja(g,f,t){
      S=S||[12,18,21].map((R,i)=>AnimMD.estrella(R,10,i*.3,[C.r,C.a,C.b]));
      const F=Math.floor(t*18),[X,Y0]=AnimMD.cuerpo(f,t,GOLPE,SALTO),Y=Y0-3,m=Math.hypot(f.dx,f.dy),ux=f.dx/m,uy=f.dy/m,an=Math.atan2(uy,ux),mas=f.nv>=5?2:f.nv>=3?1:0,toca=f.hay||f.pared;
      g.save();g.imageSmoothingEnabled=false;
      if(t<.24){const k=Math.min(1,t/.08),av=t>.04;AnimMD.luz(g,X,Y,15*k,C.a,.45);
        const P=[];for(let j=-5;j<=5;j++){const a=an+j*.27*k,r=(13+(j%2?2:-1)*(F%2?1:-1)+4*(1-Math.abs(j)/5));P.push([X+Math.cos(a)*r,Y+Math.sin(a)*r])}
        AnimMD.linea(g,P,MEDIO);   // punta de choque
        if(av)for(let i=-2;i<=2;i++){const ox=-uy*i*5.5,oy=ux*i*5.5,L=(i%2?16:26)-Math.abs(i)*2;AnimMD.linea(g,AnimMD.zigzag(X+ox-ux*7,Y+oy-uy*7,X+ox-ux*(7+L),Y+oy-uy*(7+L),F*3+i+9,4,6),i?FINO:MEDIO)}}   // jirones
      const e=Math.floor(t*30)/30-.17,cx=Math.round(f.x1-ux*(f.hay?4:0)),cy=Math.round(f.y1-uy*(f.hay?4:0)-3);
      if(toca&&e>=0){const i=e<.04?0:e<.1?1:e<.16?2:-1;if(i>=0){AnimMD.luz(g,cx,cy,26+mas*4,C.a,.5);const s=S[i];g.drawImage(s,cx-(s.width>>1),cy-(s.height>>1))}
        if(e>.04&&e<.34){const k=(e-.04)/.3,n=9+mas*2;for(let j=0;j<n;j++){const a=(j+AnimMD.azar(j*5)*.6)/n*Math.PI*2,L=16+AnimMD.azar(j*9)*14+mas*5,r0=8+L*k*1.1,r1=8+L*Math.min(1,k*2.4);if(r1-r0<3)continue;
          AnimMD.linea(g,AnimMD.zigzag(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0,cx+Math.cos(a)*r1,cy+Math.sin(a)*r1,F+j,4,6),j%2?FINO:MEDIO)}}
        if(f.hay&&e>.24&&e<.7)AnimMD.restos(g,f.x1,f.y1-3,F,e<.45?4:2,FINO);
        if(e>.2&&e<.5){const k=(e-.2)/.3;AnimMD.linea(g,AnimMD.zigzag(cx,cy,cx+(f.x0-cx)*Math.min(1,k*2.5),cy+(f.y0-3-cy)*Math.min(1,k*2.5),F,4,6),[[C.r,3],[C.c,1]]);if(k>.4)AnimMD.restos(g,f.x0,f.y0-3,F+9,3,FINO)}}   // retroceso
      g.restore();
    }
  };
})();
