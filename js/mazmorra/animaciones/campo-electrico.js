// CAMPO ELÉCTRICO (electric-terrain) en pixel art: el Pokémon descarga contra el suelo y las casillas se van encendiendo en onda, una a una,
// con calambres que saltan entre ellas. Con el nivel llega más lejos.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);
  ANIM_MD['electric-terrain']={
    golpe:.65,dur:1.5,
    dibuja(g,f,t){
      const F=Math.floor(t*14),x=f.x0,y=f.y0,N=f.nv>=5?6:f.nv>=3?5:4;g.save();M.noche(g,f,t,1.4,.24);
      if(t<.16)for(let i=0;i<3;i++)M.linea(g,M.zigzag(x+(i-1)*16,y-44+40*Math.max(0,.06-t)*8,x+(i-1)*3,y+6,F+i,5,7),i===1?G:L);
      for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const d=Math.max(Math.abs(i),Math.abs(j)),e=t-.1-d*.085;if(e<0)continue;const X=Math.round(x+i*24-12),Y=Math.round(y+j*24-12),v=e<.1?1:Math.max(0,.55-(e-.1)*.45),s=i*7+j*13+99;
        g.globalAlpha=.55*v;g.fillStyle=C.a;g.fillRect(X+1,Y+1,22,22);g.globalAlpha=Math.min(1,v*1.5);g.fillStyle=e<.1?C.b:C.a;g.fillRect(X+1,Y+1,22,1);g.fillRect(X+1,Y+22,22,1);g.fillRect(X+1,Y+1,1,22);g.fillRect(X+22,Y+1,1,22);
        if(e<.1){g.fillStyle=C.c;g.fillRect(X+5,Y+5,14,14)}
        g.globalAlpha=Math.min(1,v*2.2);if(v>0&&M.azar(F*31+s)<.13)M.linea(g,M.zigzag(X+4,Y+4+M.azar(s)*14,X+20,Y+4+M.azar(s+1)*14,F+s,4,5),L);
        if(e<.35&&(s&1)){const h=e/.35;M.punto(g,X+4+M.azar(s)*16,Y+16-20*h,C.r,3);M.punto(g,X+5+M.azar(s)*16,Y+17-20*h,C.c,1)}}
      g.globalAlpha=1;if(t>.12&&t<.7)M.restos(g,x,y-3,F,3,L);
      g.restore();
    }
  };
})();
