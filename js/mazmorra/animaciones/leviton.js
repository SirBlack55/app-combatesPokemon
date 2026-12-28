// LEVITÓN (magnet-rise) en pixel art: un imán de herradura aparece bajo los pies y empuja hacia arriba con ondas de campo; las piedrecitas flotan.
// Con el nivel salen más ondas.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);let S=null;
  ANIM_MD['magnet-rise']={
    golpe:.55,dur:1.15,
    dibuja(g,f,t){
      S=S||M.sprite(['rrrrr....rrrrr','rwwwr....rwwwr','rwggr....rwggr','rnnnr....rzzzr','rnnnr....rzzzr','rnnmrr..rrzzyr','.rnnnrrrrzzzr.','..rnnnnzzzzr..','...rrnnzzrr...','.....rrrr.....'],{r:'#20182c',w:'#f4f6ff',g:'#a8b0c8',n:'#ff5040',m:'#b82c30',z:'#4890ff',y:'#2858b8'});
      const F=Math.floor(t*14),x=f.x0,y=f.y0+7,n=f.nv>=5?6:f.nv>=3?5:4,va=t>.95?1-(t-.95)/.2:1,k=Math.min(1,t/.14);g.save();g.imageSmoothingEnabled=false;g.globalAlpha=Math.max(0,va)*k;
      M.luz(g,x,y+3,20,M.AZUL.a,.4*va,.5);
      M.pon(g,S,x,y+17-6*k+(F%2?0:1));
      for(let i=0;i<n;i++){const e=((t-.12)*1.7-i*.22);if(e<=0||e>=1)continue;const Y=y+2-32*e,w=7+9*e;g.globalAlpha=(1-e*.7)*va;   // arcos rojos a un lado y azules al otro
        for(const s of[-1,1]){const K=M.capas(s<0?{r:'#701c28',a:'#ff6050',c:'#ffc0a8',b:'#fff'}:M.AZUL,2);M.linea(g,[[x+s*7,Y-3],[x+s*(w*.6+6),Y-1],[x+s*(w+6),Y+4]],K)}}
      for(let i=0;i<7;i++){const s=M.azar(i*5+2),h=Math.min(1,Math.max(0,(t-.15-i*.03)/.35)),X=x+(M.azar(i*3)-.5)*44,Y=y+6+(s-.5)*12-h*(9+s*12)+Math.sin(t*9+i)*1.5;g.globalAlpha=va*k;M.punto(g,X-1,Y-1,'#2b2724',4);M.punto(g,X,Y,'#a8a29e',2)}   // piedrecitas que flotan
      if(t>.2&&t<1&&F%2)M.linea(g,M.zigzag(x-5,y+1,x+5,y+1,F,3,4),H);
      g.restore();
    }
  };
})();
