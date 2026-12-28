// PLACAJE (tackle) en pixel art: el cuerpo entero se lanza levantando polvo y choca con una estrella de impacto.
// Con el nivel del ataque la estrella crece y salen más estrellitas.
(()=>{
  const C=['#803010','#f8c830','#ffffff'],P={r:'#4a443e',a:'#a8a096',b:'#d8d2c8'},GOLPE=.32;   // estrella; polvo
  let S=null;
  const crea=()=>({g:[[9,12,14],[11,14,16],[13,16,18]].map(l=>l.map((R,i)=>AnimMD.estrella(R,8,i*.4,C))),
    mini:[AnimMD.estrella(5,4,0,C),AnimMD.estrella(4,4,.8,C)],
    polvo:[AnimMD.sprite(['..rrr..','.rbbar.','rbbaaar','rbaaaar','.raaar.','..rrr..'],P),AnimMD.sprite(['.rrr.','rbbar','rbaar','.rrr.'],P),AnimMD.sprite(['.r.','rar','.r.'],P)]});
  ANIM_MD.tackle={
    golpe:GOLPE,llega:.15,salto:.62,dur:.65,
    dibuja(g,f,t){
      S=S||crea();
      const{x0,y0,x1,y1,dx,dy}=f,m=Math.hypot(dx,dy),ux=dx/m,uy=dy/m,toca=.14,q=Math.floor(t*30)/30;
      const nv=f.nv>=5?2:f.nv>=3?1:0;
      g.save();g.globalAlpha=1;g.imageSmoothingEnabled=false;
      // polvo a los pies al arrancar
      for(let i=0;i<4;i++){const e=q-i*.03;if(e<0||e>.32)continue;const k=e/.32,s=i%2?1:-1;
        AnimMD.pon(g,S.polvo[k<.35?0:k<.7?1:2],x0-ux*(3+k*13)-uy*s*(3+k*5),y0-uy*(3+k*13)+ux*s*(3+k*5)+10-k*4,i%2)}
      // líneas de velocidad detrás del cuerpo
      if(t>.03&&t<.17)for(let i=-1;i<=1;i++){const cx=x0-uy*i*6-ux*2,cy=y0+ux*i*6-uy*2-3,l=i?9:13;
        AnimMD.linea(g,[[cx-ux*l,cy-uy*l],[cx,cy]],[['#5a5a70',3],['#ffffff',1]])}
      // choque
      const e=q-toca;
      if((f.hay||f.pared)&&e>=0){const cx=x1-ux*(f.hay?5:0),cy=y1-uy*(f.hay?5:0)-3;
        const i=e<.04?0:e<.09?1:e<.17?2:-1;
        if(i>=0){const s=S.g[nv][i];AnimMD.pon(g,s,cx,cy+(s.height>>1)+1)}
        const n=4+nv*2;for(let c=0;c<n&&e>.06&&e<.4;c++){const k=(e-.06)/.34,a=c/n*Math.PI*2+.5,v=12+AnimMD.azar(c*7)*10+nv*2;   // estrellitas que salen despedidas
          const X=cx+Math.cos(a)*(7+v*k),Y=cy+Math.sin(a)*(6+v*.8*k)-6*k+12*k*k;
          if(k<.7)AnimMD.pon(g,S.mini[(Math.floor(t*14)+c)%2],X,Y+5);else AnimMD.punto(g,X,Y,C[1],2)}}
      g.restore();
    }
  };
})();
