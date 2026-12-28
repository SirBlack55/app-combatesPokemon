// ATAQUE FULGOR (bolt-strike) en pixel art: el ataque de Zekrom. El Pokémon se envuelve en una punta de electricidad azul y al chocar se abre
// una cúpula con ocho rayos que corren por el suelo. Con el nivel la cúpula es mayor.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const Z=M.AZUL,ZL=M.capas(Z,2),ZG=M.capas(Z,3),ZH=M.capas(Z,1),GOLPE=.54,SALTO=.8,CHOCA=.27;
  ANIM_MD['bolt-strike']={
    golpe:GOLPE,llega:.28,salto:SALTO,dur:1.25,
    dibuja(g,f,t){
      const F=Math.floor(t*17),[X,Y0]=M.cuerpo(f,t,GOLPE,SALTO),Y=Y0-3,[ux,uy]=M.hacia(f),px=-uy,py=ux,x=f.x1-(f.hay?0:ux*3),y=f.y1-(f.hay?3:uy*3);g.save();M.noche(g,f,t,1,.36);
      if(t<CHOCA+.03){const k=Math.min(1,t/.12);
        const P=q=>[[X+ux*(20+q)*k,Y+uy*(20+q)*k],[X+px*(12+q),Y+py*(12+q)],[X-ux*(20+q*2)*k+px*7,Y-uy*(20+q*2)*k+py*7],[X-ux*(11+q),Y-uy*(11+q)],[X-ux*(20+q*2)*k-px*7,Y-uy*(20+q*2)*k-py*7],[X-px*(12+q),Y-py*(12+q)]];   // punta de lanza con cola partida
        g.globalAlpha=.5;M.poli(g,P(3),Z.r);g.globalAlpha=.55;M.poli(g,P(1),Z.a);g.globalAlpha=1;const p=P(2);M.linea(g,[...p,p[0]],ZL);
        for(const s of[-1,1])M.linea(g,M.zigzag(X+ux*20*k,Y+uy*20*k,X-ux*26+px*s*14,Y-uy*26+py*s*14,F+s,5,6),s>0?ZG:L)}
      const e=t-CHOCA;
      if((f.hay||f.pared)&&e>=0&&e<.6){const k=e/.6,R=(f.nv>=5?34:f.nv>=3?30:26)*Math.min(1,.35+e/.1*.65),v=k<.45?1:1-(k-.45)/.55;
        M.luz(g,x,y,R+5,Z.a,.75*v);M.luz(g,x,y,R*.6,'#ffffff',.5*v);
        for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,r0=R*.75+22*k,r1=r0+20*(1-k*.4);if(k<.7)M.linea(g,M.zigzag(x+Math.cos(a)*r0,y+7+Math.sin(a)*r0*.6,x+Math.cos(a)*r1,y+7+Math.sin(a)*r1*.6,F+i,5,6),i%2?L:ZG)}
        if(k<.75){M.anillo(g,x,y,R,1,k<.35?ZG:ZL,F,3);if(e<.12)M.pum(g,x,y,11-e*40,Z);
          for(let i=0;i<4;i++){const a=i*1.6+F*.6;M.linea(g,M.zigzag(x+Math.cos(a)*R,y+Math.sin(a)*R,x+Math.cos(a+2.4)*R,y+Math.sin(a+2.4)*R,F*3+i,7,7),i%2?ZH:H)}}
        M.trozos(g,x,y,k,10,40,Z,3)}
      if(f.hay&&e>.42&&e<.85)M.restos(g,f.x1,f.y1-3,F,3,F%2?ZL:L);
      g.restore();
    }
  };
})();
