// CORTINA PLASMA (ion-deluge) en pixel art: cae una cortina de plasma ondulante y llueven iones + y − por toda la zona.
// Con el nivel caen más iones.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);
  ANIM_MD['ion-deluge']={
    golpe:.6,dur:1.3,
    dibuja(g,f,t){
      const F=Math.floor(t*14),x=f.x0,y=f.y0,n=f.nv>=5?34:f.nv>=3?28:22,va=t>1?1-(t-1)/.3:Math.min(1,t/.1);g.save();M.noche(g,f,t,1.25,.26);
      const baja=Math.min(1,t/.38);
      for(let i=-11;i<=11;i++){const o=Math.sin(i*.75+t*7),X=Math.round(x+i*8),h=(62+o*9)*baja,Y=y-66+Math.abs(i)*.8;   // pliegues de la cortina, detrás del Pokémon
        g.globalAlpha=(.20+.13*o)*va;g.fillStyle=o>0?C.a:'#ff9a30';g.fillRect(X-4,Y,8,h);g.globalAlpha=(.5+.3*o)*va;g.fillStyle=o>.4?C.b:C.c;g.fillRect(X-4,Y+h-3,8,2);if(o>.6)g.fillRect(X,Y,1,h)}
      for(let i=0;i<n;i++){const q=(t*1.5+M.azar(i*3))%1;if(t<.12||q>t*2.2)continue;const X=Math.round(x+(M.azar(i*7+1)-.5)*176),Y=Math.round(y-58+q*92+(M.azar(i*5)-.5)*14),mas=i%2;g.globalAlpha=va*(q>.85?(1-q)/.15:1);
        const col=mas?C.a:M.AZUL.c;g.fillStyle=mas?C.r:M.AZUL.r;g.fillRect(X-3,Y-1,7,3);if(mas)g.fillRect(X-1,Y-3,3,7);g.fillStyle=col;g.fillRect(X-2,Y,5,1);if(mas)g.fillRect(X,Y-2,1,5)}
      g.globalAlpha=va;if(t>.35){const q=((t-.35)*1.8)%1;g.globalAlpha=va*(1-q);M.anillo(g,x,y+8,10+62*q,.45,H,F,2);g.globalAlpha=va}
      if(t<.5)M.restos(g,x,y-3,F,3,L);
      g.restore();
    }
  };
})();
