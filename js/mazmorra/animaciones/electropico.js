// ELECTROPICO (bolt-beak) en pixel art: un pico enorme de electricidad se abre delante del Pokémon y se clava en el rival.
// Con el nivel el pico es mayor.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const GOLPE=.46,SALTO=.6,CHOCA=.24;
  ANIM_MD['bolt-beak']={
    golpe:GOLPE,llega:.24,salto:SALTO,dur:1,
    dibuja(g,f,t){
      const F=Math.floor(t*17),[X,Y0]=M.cuerpo(f,t,GOLPE,SALTO),Y=Y0-3,[ux,uy]=M.hacia(f),px=-uy,py=ux,K=f.nv>=5?1.3:f.nv>=3?1.15:1,x=f.x1-(f.hay?0:ux*3),y=f.y1-3-(f.hay?0:uy*3);g.save();
      if(t<.36){const k=Math.min(1,t/.1),ab=t<.17?k*.75:Math.max(0,.75-(t-.17)/.06*.75),va=t>.28?1-(t-.28)/.08:1,l=30*K*k,w=11*K*k,B=[X+ux*4,Y+uy*4];g.globalAlpha=va;
        for(const s of[-1,1]){const c=Math.cos(s*ab*.55),z=Math.sin(s*ab*.55),vx=ux*c-uy*z,vy=uy*c+ux*z,P=q=>[[B[0]-ux*q,B[1]-uy*q],[B[0]+px*s*(w+q)-ux*q,B[1]+py*s*(w+q)-uy*q],[B[0]+vx*l*.6+px*s*(w*.75+q),B[1]+vy*l*.6+py*s*(w*.75+q)],[B[0]+vx*(l+q*2),B[1]+vy*(l+q*2)]];
          M.poli(g,P(2),C.r);M.poli(g,P(0),s<0?C.a:'#ff9a18');M.linea(g,[[B[0]+px*s*w*.65,B[1]+py*s*w*.65],[B[0]+vx*l*.65+px*s*w*.4,B[1]+vy*l*.65+py*s*w*.4]],[[s<0?C.b:C.c,2]])}
        for(let i=0;i<2;i++)M.chispa(g,B[0]+ux*l*M.azar(F+i)+px*14*(i?1:-1),B[1]+uy*l*M.azar(F+i)+py*14*(i?1:-1),F+i,L);g.globalAlpha=1}
      const e=t-CHOCA;if((f.hay||f.pared)&&e>=0&&e<.5){const k=e/.5;
        for(const s of[-.7,-.35,0,.35,.7]){const a=Math.atan2(uy,ux)+s,r0=6+24*k,r1=r0+(s?14:22)*(1-k);M.linea(g,M.zigzag(x+Math.cos(a)*r0,y+Math.sin(a)*r0,x+Math.cos(a)*r1,y+Math.sin(a)*r1,F,3,5),k<.5?M.capas(C,s?3:5):L)}   // la descarga sale por detrás del rival
        if(e<.1)M.pum(g,x,y,10-e*30,C);if(k<.6)M.anillo(g,x,y,8+20*k,1,L,F,3);M.trozos(g,x,y,k,7,30,C,2)}
      if(f.hay&&e>.26&&e<.62)M.restos(g,x,y,F,3,L);
      g.restore();
    }
  };
})();
