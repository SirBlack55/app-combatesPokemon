// CARGA (charge) en pixel art: la electricidad del suelo sube por el cuerpo en aros cada vez más rápidos y el Pokémon se llena como una pila.
// Con el nivel suben más aros.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);
  ANIM_MD.charge={
    golpe:.62,dur:.95,
    dibuja(g,f,t){
      const F=Math.floor(t*16),x=f.x0,y=f.y0,n=f.nv>=5?6:f.nv>=3?5:4,k=Math.min(1,t/.6);g.save();
      M.luz(g,x,y-2,8+13*k,C.a,t<.62?.55*k:.9*Math.max(0,1-(t-.62)/.2));
      if(t<.5)for(let i=0;i<7;i++){const a=i*Math.PI*2/7+t*1.5,q=(t*2.2+i*.37)%1,R=34*(1-q)+7;M.chispa(g,x+Math.cos(a)*R,y+7+Math.sin(a)*R*.5,F+i,q<.5?H:L,3+2*q)}   // chispas del suelo que vienen
      for(let i=0;i<n;i++){const e=(t-.04-i*.09)/(.26-i*.02);if(e<=0||e>=1)continue;M.anillo(g,x,y+8-28*e,13-3*e,.38,i%2?L:G,F+i,1.5)}   // aros que suben
      const e=t-.6;if(e>=0){if(e<.3)M.anillo(g,x,y-3,10+26*Math.sqrt(e/.3),.8,e<.12?G:H,F,4);
        for(let i=0;i<6;i++){const a=i*Math.PI/3+.5,r=11+34*e,q=r+8;if(e<.2)M.linea(g,M.zigzag(x+Math.cos(a)*r,y-3+Math.sin(a)*r,x+Math.cos(a)*q,y-3+Math.sin(a)*q,F+i,3,4),L)}M.restos(g,x,y-3,F,e<.2?4:2,L)}
      g.restore();
    }
  };
})();
