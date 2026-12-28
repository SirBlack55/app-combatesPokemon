// ELECTROPALMAS (double-shock) en pixel art: dos manos enormes de electricidad se cierran de golpe sobre el rival en una palmada.
// El que lo usa se queda apagado, soltando humo, porque ha gastado toda su electricidad. Con el nivel las manos aprietan más.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const GOLPE=.5,DA=.27;let S=null;
  ANIM_MD['double-shock']={
    golpe:GOLPE,llega:DA,salto:.45,dur:1.35,
    dibuja(g,f,t){
      S=S||M.sprite(['...rr.rr.rr...','..raarcarcar..','..raarcarcar..','..raarcarcarr.','..raarcarcarar','..raaracaraaar','r.raaaaaaaaaar','arraaaaaaaaar.','aaraaaaaaaaar.','raaaaaaaaaaar.','.raaaaaaaaar..','..raaaaaaaar..','...raaaaaar...','....rrrrrr....'],{r:C.r,a:C.a,c:C.c});
      const F=Math.floor(t*17),[ux,uy]=M.hacia(f),x=f.x1-(f.hay?0:ux*8),y=f.y1-3-(f.hay?0:uy*8),w=22;g.save();g.imageSmoothingEnabled=false;M.noche(g,f,t,.85,.26);
      if(t<.6){const k=Math.min(1,t/.12),q=t<DA-.07?0:Math.min(1,(t-DA+.07)/.07),d=(34+4*Math.sin(t*20))*(1-q)+11*q,va=t>.44?1-(t-.44)/.16:1;g.globalAlpha=k*va;
        for(const s of[-1,1]){const X=Math.round(x+s*d);M.luz(g,X,y,17,C.a,.5*k*va);g.save();g.translate(X,Math.round(y));if(s<0)g.scale(-1,1);g.drawImage(S,-w/2,-w/2,w,w);g.restore();if(!q)M.chispa(g,X+s*4+(M.azar(F)-.5)*16,y+(M.azar(F+s)-.5)*22,F+s,L)}
        if(!q)M.linea(g,M.zigzag(x-d+10,y,x+d-10,y,F,5,7),H);g.globalAlpha=1}   // la corriente salta de mano a mano
      const e=t-DA;if((f.hay||f.pared)&&e>=0&&e<.5){const k=e/.5;if(e<.08){M.luz(g,x,y,34,'#fff',.6);M.pum(g,x,y,10,C)}
        for(let i=0;i<3;i++){const q=(e-i*.05)/.34;if(q>0&&q<1){g.save();g.translate(x,y);M.anillo(g,0,0,6+34*Math.sqrt(q),1.25-.5*q,q<.4?G:H,F+i,4);g.restore()}}
        for(const s of[-1,1])if(k<.6)M.linea(g,M.zigzag(x+3*s,y+s*(8+20*k),x-3*s,y+s*(26+26*k),F+s,6,7),M.capas(C,5));M.trozos(g,x,y,k,9,38,C,3)}
      if(f.hay&&e>.36&&e<.7)M.restos(g,x,y,F,3,L);
      if(e>.3&&(f.hay||f.pared)){const k=Math.min(1,(e-.3)/.75);for(let i=0;i<5;i++){const q=(k*1.5+i*.2)%1,r=3.5*(1-q);if(r>1){g.globalAlpha=.65*(1-k);M.bola(g,f.x0+(M.azar(i)-.5)*16,f.y0-6-24*q,r,'#8c8794')}}g.globalAlpha=1}
      g.restore();
    }
  };
})();
