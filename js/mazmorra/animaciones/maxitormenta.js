// MAXITORMENTA (max-lightning) en pixel art: nubes rojizas de energía Dinamax cubren el cielo y cae un rayo colosal que deja el suelo cargado.
// Es un Maxiataque: de momento solo se ve en el Mundo de Pruebas.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const X2={r:'#5c0c38',a:'#ff3c78',c:'#ffb0c8',b:'#ffffff'},CAE=.5;
  ANIM_MD['max-lightning']={
    golpe:.78,llega:CAE+.05,salto:0,dur:1.7,
    dibuja(g,f,t){
      const F=Math.floor(t*17),[ux,uy]=M.hacia(f),x=f.x1-(f.hay?0:ux*5),y=f.y1+6-(f.hay?0:uy*5),cy=y-88,va=Math.max(0,Math.min(1,t/.25,(1.45-t)/.3));g.save();M.noche(g,f,t,1.55,.5);
      const e=t-CAE;
      if(e>=0&&e<.42){const q=Math.min(1,e/.05),W=e<.28?17:Math.max(3,Math.round(17*(1-(e-.28)/.14)));for(const s of[-1,1])M.linea(g,M.zigzag(x+s*34,cy,x+s*16*q,cy+(y-cy)*q,F+s*3,12,11),M.capas(X2,4));
        const P=M.zigzag(x-10,cy,x,cy+(y-cy)*q,F>>1,14,17);M.linea(g,P,[[X2.r,W+7],[X2.a,W+5],[C.a,W],[C.c,Math.max(1,W-5)],[C.b,Math.max(1,W-10)]])}   // rayo colosal
      g.globalAlpha=va;for(let i=0;i<13;i++){const a=i*2.4+t*1.4,r=10+i*5,X=x+Math.cos(a)*r,Y=cy+Math.sin(a)*r*.22;M.bola(g,X,Y,12,X2.r)}for(let i=0;i<13;i++){const a=i*2.4+t*1.4,r=10+i*5,X=x+Math.cos(a)*r,Y=cy+Math.sin(a)*r*.22;M.bola(g,X,Y-2,10,i%3?'#8c2050':'#b83068');if(i%3===0)M.bola(g,X-2,Y-5,5,'#e86890')}g.globalAlpha=1;
      if(t>.15&&t<CAE)for(let i=0;i<4;i++)M.chispa(g,x+(M.azar(F+i)-.5)*100,cy+12+M.azar(F*3+i)*10,F+i,i%2?L:M.capas(X2,2),6);
      if((f.hay||f.pared)&&e>.04){const z=e-.04;if(z<.12){M.luz(g,x,y-6,50,'#fff',.65);M.pum(g,x,y-6,17,C)}for(let i=0;i<3;i++){const q=(z-i*.12)/.6;if(q>0&&q<1)M.anillo(g,x,y,16+66*Math.sqrt(q),.5,M.capas(i%2?X2:C,q<.4?4:q<.7?2:1),F+i,5)}
        for(let i=0;i<10;i++){const a=i*Math.PI/5,q=z/.7;if(q<.8){const r=20+44*Math.sqrt(q);M.linea(g,M.zigzag(x+Math.cos(a)*r,y+Math.sin(a)*r*.5,x+Math.cos(a)*(r+18),y+Math.sin(a)*(r+18)*.5,F+i,5,6),M.capas(i%2?X2:C,2))}}M.trozos(g,x,y-5,z/.8,14,60,z<.3?C:X2,8,30)}
      if(f.hay&&e>.55&&e<1.05)M.restos(g,f.x1,f.y1-3,F,4,F%2?L:M.capas(X2,2));
      g.restore();
    }
  };
})();
