// RAYO FUSIÓN (fusion-bolt) en pixel art: una esfera enorme de electricidad gira encima del Pokémon, crece y la estampa contra el rival.
// Con el nivel la esfera es mayor.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const Z=M.AZUL,ZL=M.capas(Z,2),GOLPE=.62,SALTO=.5,CAE=.42;
  ANIM_MD['fusion-bolt']={
    golpe:GOLPE,llega:.5,salto:SALTO,dur:1.25,
    dibuja(g,f,t){
      const F=Math.floor(t*17),R=f.nv>=5?17:f.nv>=3?15:13,[X,Y]=M.cuerpo(f,t,GOLPE,SALTO),x=f.x1-(f.hay?0:f.dx*4),y=f.y1-3-(f.hay?0:f.dy*4),ax=f.x0,ay=f.y0-22-R*.4;g.save();M.noche(g,f,t,1);
      const esfera=(px,py,r)=>{M.luz(g,px,py,r+8,Z.a,.6);M.bola(g,px,py,r+1,Z.r);M.bola(g,px,py,r,Z.a);M.bola(g,px,py,r*.75,Z.c);M.bola(g,px,py,r*.45,'#fff');
        for(let i=0;i<3;i++){const a=t*16+i*Math.PI*2/3;M.linea(g,M.zigzag(px+Math.cos(a)*r*1.35,py+Math.sin(a)*r*1.35,px+Math.cos(a+1.8)*r*.5,py+Math.sin(a+1.8)*r*.5,F+i,3,5),i?L:G)}   // espiral dorada que gira
        M.anillo(g,px,py,r*1.45,.35+.2*Math.sin(t*20),ZL,F,2)};
      if(t<CAE){const k=t/CAE;esfera(ax,ay,2+(R-2)*Math.min(1,k*1.25));if(k<.8)for(let i=0;i<4;i++){const a=i*Math.PI/2+F,q=1-k*.7;M.linea(g,M.zigzag(ax+Math.cos(a)*38*q,ay+Math.sin(a)*30*q,ax+Math.cos(a)*(R+3),ay+Math.sin(a)*(R+3),F+i,4,6),i%2?ZL:H)}
        M.linea(g,M.zigzag(X,Y-10,ax,ay+R*k,F,3,5),L)}
      else if(t<.5){const q=(t-CAE)/.08,u=q*q;for(const d of[.35,.18]){const p=Math.max(0,u-d);M.luz(g,ax+(x-ax)*p,ay+(y-ay)*p,R,Z.a,.6)}esfera(ax+(x-ax)*u,ay+(y-ay)*u,R)}
      const e=t-.5;if((f.hay||f.pared)&&e>=0&&e<.55){const k=e/.55;
        if(e<.14)esfera(x,y,R*(1+e*3));
        for(let i=0;i<2;i++){const q=(e-i*.08)/.4;if(q>0&&q<1){M.anillo(g,x,y+4,R+34*Math.sqrt(q),.6,q<.4?M.capas(i?C:Z,3):M.capas(i?C:Z,1),F+i,4)}}
        if(k<.6)for(let i=0;i<7;i++){const a=i*Math.PI*2/7+k*2,r=R+24*k;M.linea(g,M.zigzag(x+Math.cos(a)*r,y+Math.sin(a)*r*.8,x+Math.cos(a+.5)*(r+15),y+Math.sin(a+.5)*(r+15)*.8,F+i,4,5),i%2?ZL:L)}   // brazos de la espiral que se deshace
        M.trozos(g,x,y,k,9,38,Z,5)}
      if(f.hay&&e>.38&&e<.72)M.restos(g,f.x1,f.y1-3,F,3,F%2?ZL:L);
      g.restore();
    }
  };
})();
