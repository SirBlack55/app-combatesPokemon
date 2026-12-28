// MOFLETE ESTÁTICO (nuzzle) en pixel art: el Pokémon frota los mofletes contra el rival. Es un ataque flojito y simpático que paraliza:
// chispitas a cada frote, dos mofletes brillantes y un corazón con calambre. Con el nivel frota más veces.
(()=>{
  const C=AnimMD.ELEC,FINO=[[C.r,4],[C.a,2]],HILO=[[C.r,3],[C.c,1]],GOLPE=.5,SALTO=.45;let S=null;
  ANIM_MD.nuzzle={
    golpe:GOLPE,llega:.2,salto:SALTO,dur:1.15,
    dibuja(g,f,t){
      S=S||AnimMD.sprite(['.rrr.rrr.','raaarbaar','rababaaar','raaaaaaar','.raaaaar.','..raaar..','...rar...','....r....'],{r:'#a83000',a:'#ffd838',b:'#ffffff'});
      const F=Math.floor(t*16),[X,Y0]=AnimMD.cuerpo(f,t,GOLPE,SALTO),Y=Y0-3,m=Math.hypot(f.dx,f.dy),ux=f.dx/m,uy=f.dy/m,n=f.nv>=5?4:f.nv>=3?3:2,toca=f.hay||f.pared,cx=f.x1-ux*10,cy=f.y1-uy*9-4;
      g.save();g.imageSmoothingEnabled=false;
      // mofletes que brillan al acercarse
      if(t<GOLPE)for(const s of[-1,1]){const a=X+ux*5-uy*s*6,b=Y+uy*4+ux*s*6;AnimMD.bola(g,a,b,2.5,'#ff5a3c');AnimMD.luz(g,a,b,7+F%2,'#ff6a40',.8);if((F+s)%3===0)AnimMD.chispa(g,a+s*5,b-3,F+s,HILO,3)}
      // un chisporroteo por frote, a un lado y a otro
      if(toca)for(let i=0;i<n;i++){const e=t-.14-i*.09;if(e<0||e>.2)continue;const s=i%2?1:-1,k=e/.2,x=cx-uy*s*5,y=cy+ux*s*5;
        AnimMD.luz(g,x,y,11*(1-k)+3,C.a,.7*(1-k));if(e<.06){AnimMD.bola(g,x,y,4,C.r);AnimMD.bola(g,x,y,3,C.a);AnimMD.bola(g,x,y,1,C.b)}
        for(let j=0;j<5;j++){const a=j/5*Math.PI*2+i,r0=4+8*k,r1=r0+5;AnimMD.linea(g,AnimMD.zigzag(x+Math.cos(a)*r0,y+Math.sin(a)*r0,x+Math.cos(a)*r1,y+Math.sin(a)*r1,F+j,2,3),j%2?HILO:FINO)}}
      if(f.hay){const e=t-.36;if(e>0&&e<.62){const y=f.y1-20-12*e,x=f.x1+Math.sin(e*14)*2.5;g.globalAlpha=e>.45?1-(e-.45)/.17:1;AnimMD.pon(g,S,x,y+4);if(F%3===0)for(const s of[-1,1])AnimMD.chispa(g,x+s*9,y-1,F+s,HILO,3);g.globalAlpha=1}
        if(t>.42&&t<1.05)AnimMD.restos(g,f.x1,f.y1-3,F,2,FINO,11)}
      g.restore();
    }
  };
})();
