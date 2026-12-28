// RUEDA AURAL (aura-wheel) en pixel art: el Pokémon corre dentro de una rueda de energía que gira cada vez más rápido y arrolla al rival rascando chispas.
// Con el nivel la rueda es mayor.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const GOLPE=.6,SALTO=.75;
  ANIM_MD['aura-wheel']={
    golpe:GOLPE,llega:.24,salto:SALTO,dur:1.15,
    dibuja(g,f,t){
      const F=Math.floor(t*18),[X,Y0]=M.cuerpo(f,t,GOLPE,SALTO),Y=Y0-3,[ux,uy]=M.hacia(f),R=(f.nv>=5?21:f.nv>=3?19:17)*Math.min(1,t/.12),x=f.x1-(f.hay?0:ux*4),y=f.y1-3-(f.hay?0:uy*4);g.save();
      const va=t>.62?Math.max(0,1-(t-.62)/.18):1,gi=t*t*46*(ux<0?-1:1);
      if(va>0&&R>2){g.globalAlpha=va;M.luz(g,X,Y,R+6,C.a,.45*va);M.anillo(g,X,Y,R,1,G);M.anillo(g,X,Y,R-5,1,[['#7a3cc0',2]]);
        for(let i=0;i<8;i++){const a=gi+i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);M.linea(g,[[X+c*(R-4),Y+s*(R-4)],[X+c*(R+4)-s*3,Y+s*(R+4)+c*3]],L)}   // dientes
        for(let i=0;i<3;i++){const a=gi+i*Math.PI*2/3;M.linea(g,M.zigzag(X+Math.cos(a)*7,Y+Math.sin(a)*7,X+Math.cos(a+.5)*(R-3),Y+Math.sin(a+.5)*(R-3),F+i,3,5),H)}
        if(t<.3)for(let i=1;i<4;i++)M.luz(g,X-ux*i*11,Y-uy*i*11,R-i*4,C.a,.22);g.globalAlpha=1}
      const e=t-.24;if((f.hay||f.pared)&&e>=0&&e<.6){const a0=Math.atan2(-uy,-ux);
        if(e<.3)for(let i=0;i<9;i++){const q=((e*6+M.azar(i*3))%1),a=a0+(M.azar(i*7)-.5)*2.4,r=6+30*q,X=x-ux*9+Math.cos(a)*r,Y=y-uy*9+Math.sin(a)*r-6*q;M.linea(g,[[X,Y],[X-Math.cos(a)*6,Y-Math.sin(a)*6]],q<.6?L:H)}   // chispazos de rozadura
        if(e<.3&&F%2)M.pum(g,x-ux*7,y-uy*7,5,C);if(e>.28)M.anillo(g,x,y,10+50*(e-.28),1,e<.4?L:H,F,3);M.trozos(g,x,y,e/.6,8,34,C,6)}
      if(f.hay&&e>.42&&e<.78)M.restos(g,x,y,F,3,L);
      g.restore();
    }
  };
})();
