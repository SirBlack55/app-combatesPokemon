// ELECTRORRAYO (electro-shot) en pixel art: el disparo de un cañón de raíles. Dos raíles de luz apuntan al rival, se cargan y sale un hilo blanco a toda velocidad
// que deja aros de aire por el camino. Con el nivel el disparo es más grueso.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const Z=M.AZUL,ZL=M.capas(Z,2),ZH=M.capas(Z,1);
  ANIM_MD['electro-shot']={
    golpe:.52,llega:.36,dur:1.2,
    dibuja(g,f,t){
      const F=Math.floor(t*18),[ux,uy,D]=M.hacia(f),px=-uy,py=ux,x0=f.x0,y0=f.y0-4,x=f.x1,y=f.y1-3,W=f.nv>=5?11:f.nv>=3?9:7,SALE=.32;g.save();M.noche(g,f,t,1,.36);
      const R0=Math.min(34,D*.6);
      if(t<.5){const k=Math.min(1,t/.14),va=t>.4?1-(t-.4)/.1:1;g.globalAlpha=va;for(const s of[-1,1]){const a=[x0+ux*8+px*s*9,y0+uy*8+py*s*9],b=[a[0]+ux*R0*k,a[1]+uy*R0*k];M.linea(g,[a,b],[[Z.r,5],['#5870a0',3],[Z.c,1]]);const u=(t*7)%1;M.bola(g,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,2,'#fff')}
        if(t>.12&&t<SALE)for(let i=0;i<4;i++){const u=8+R0*(i+.5)/4;M.linea(g,M.zigzag(x0+ux*u+px*8,y0+uy*u+py*8,x0+ux*u-px*8,y0+uy*u-py*8,F+i,3,4),i%2?H:ZH)}M.pum(g,x0+ux*9,y0+uy*9,Math.min(5,t*18),t<SALE?C:Z);g.globalAlpha=1}
      const e=t-SALE;if(e>=0&&e<.42){const q=Math.min(1,e/.04),v=e<.12?1:1-(e-.12)/.3,w=Math.max(1,Math.round(W*v)),a=[x0+ux*10,y0+uy*10],b=[a[0]+(x-a[0])*q,a[1]+(y-a[1])*q];
        M.linea(g,[a,b],w>4?[[C.r,w+4],[C.a,w+2],[Z.c,w],[C.b,w-2]]:w>2?[[C.a,w],[C.b,w-2]]:[[C.c,w]]);
        for(let i=1;i<5;i++){const u=i/5,k=(e-u*.04)/.3;if(k<=0||k>=1)continue;const X=a[0]+(x-a[0])*u,Y=a[1]+(y-a[1])*u,r=5+13*Math.sqrt(k),P=[];for(let j=0;j<=14;j++){const g0=j/14*Math.PI*2;P.push([X+px*Math.cos(g0)*r+ux*Math.sin(g0)*r*.35,Y+py*Math.cos(g0)*r+uy*Math.sin(g0)*r*.35])}M.linea(g,P,k<.4?ZL:ZH)}}   // aros de aire
      const z=t-.36;if((f.hay||f.pared)&&z>=0&&z<.5){const k=z/.5;if(z<.1){M.luz(g,x,y,30,'#fff',.5);M.pum(g,x,y,12,C)}for(let i=0;i<9;i++){const s=(i/8-.5)*1.7,a=Math.atan2(uy,ux)+s,r0=9+34*k,r1=r0+18*(1-k);if(k<.75)M.linea(g,[[x+Math.cos(a)*r0,y+Math.sin(a)*r0],[x+Math.cos(a)*r1,y+Math.sin(a)*r1]],i%2?G:ZL)}M.anillo(g,x,y,10+22*Math.sqrt(k),1,k<.4?G:H,F,3)}   // sale en abanico por detrás
      if(f.hay&&z>.38&&z<.7)M.restos(g,x,y,F,3,L);
      g.restore();
    }
  };
})();
