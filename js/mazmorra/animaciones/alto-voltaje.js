// ALTO VOLTAJE (rising-voltage) en pixel art: la corriente corre por el suelo hasta el rival y sale de debajo hacia arriba, peldaño a peldaño, como un transformador.
// Con el nivel la torre es más alta.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);
  ANIM_MD['rising-voltage']={
    golpe:.55,llega:.3,dur:1.25,
    dibuja(g,f,t){
      const F=Math.floor(t*18),x=f.x1,y=f.y1+7,x0=f.x0,y0=f.y0+7,H0=f.nv>=5?74:f.nv>=3?64:54;g.save();M.noche(g,f,t,1.05,.25);
      if(t<.12)M.restos(g,x0,y0-10,F,3,L);
      if(t<.46){const q=Math.min(1,t/.26),c=Math.max(0,(t-.26)/.2),P=[x0+(x-x0)*c,y0+(y-y0)*c,x0+(x-x0)*q,y0+(y-y0)*q];if(q>c){M.linea(g,M.zigzag(...P,F,5,8),G);M.linea(g,M.zigzag(...P,F+5,8,11),H);for(let i=0;i<4;i++){const u=c+(q-c)*i/4;M.punto(g,x0+(x-x0)*u,y0+(y-y0)*u-4-M.azar(F+i)*7,C.c,2)}M.pum(g,P[2],P[3],3,C)}}
      const e=t-.28;if((f.hay||f.pared)&&e>=0){const s=Math.min(1,e/.24),va=e>.55?Math.max(0,1-(e-.55)/.2):1;g.globalAlpha=va;
        M.luz(g,x,y,26,C.a,.55*va,.5);M.anillo(g,x,y,14+4*(F%2),.45,L,F,2);
        const w=h=>13+h*.13;for(const z of[-1,1])if(s>0&&va>0)M.linea(g,M.zigzag(x+z*w(0),y,x+z*w(H0*s),y-H0*s,F+z,3,8),G);   // dos postes que se abren
        for(let i=0;i<5;i++){const h=((e*1.7+i/5)%1)*H0;if(h<H0*s&&va>0)M.linea(g,M.zigzag(x-w(h),y-h,x+w(h),y-h-3,F*3+i,4,5),i%2?L:M.capas(C,4))}   // arcos que suben
        g.globalAlpha=1;if(e<.3)M.trozos(g,x,y-4,e/.3,9,38,C,8)}
      if(f.hay&&e>.6&&e<.92)M.restos(g,x,y-10,F,3,L);
      g.restore();
    }
  };
})();
