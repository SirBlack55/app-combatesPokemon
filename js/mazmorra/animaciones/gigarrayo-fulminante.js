// GIGARRAYO FULMINANTE (10-000-000-volt-thunderbolt) en pixel art: siete rayos de colores giran alrededor del Pokémon, se juntan en una bola
// y salen trenzados en un rayo gigante. Es un movimiento Z: de momento solo se ve en el Mundo de Pruebas.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const K=['#ff5050','#ff9a30','#ffe030','#50e060','#40d0ff','#5078ff','#c060ff'];
  ANIM_MD['10-000-000-volt-thunderbolt']={
    golpe:.86,llega:.58,dur:1.75,
    dibuja(g,f,t){
      const F=Math.floor(t*18),[ux,uy,D]=M.hacia(f),px=-uy,py=ux,x0=f.x0,y0=f.y0-4,x=f.x1,y=f.y1-3,bx=x0+ux*13,by=y0+uy*13-3,CARGA=.5,FIN=1.12;g.save();M.noche(g,f,t,1.55,.5);
      if(t<CARGA){const k=t/CARGA,R=34*(1-k*k)+3;K.forEach((c,i)=>{const a=i*Math.PI*2/7+t*(4+k*12),X=x0+(bx-x0)*k+Math.cos(a)*R,Y=y0+(by-y0)*k+Math.sin(a)*R*.8;M.linea(g,M.zigzag(X,Y,X-Math.cos(a+1.5)*15,Y-Math.sin(a+1.5)*13,F+i,3,5),[['#20103c',5],[c,3],['#fff',1]]);M.bola(g,X,Y,3,c);M.bola(g,X,Y,1,'#fff')})}
      const r=t<CARGA?9*Math.pow(t/CARGA,2):t<FIN?10+F%2:0;if(r>1){M.luz(g,bx,by,r+8,K[F%7],.7);M.bola(g,bx,by,r+1,'#20103c');M.bola(g,bx,by,r,K[F%7]);M.bola(g,bx,by,r*.65,'#fff')}
      if(t>=CARGA&&t<FIN){const q=Math.min(1,(t-CARGA)/.08),v=t>FIN-.15?(FIN-t)/.15:1,ex=bx+(x-bx)*q,ey=by+(y-by)*q,w=Math.max(1,Math.round(13*v));
        M.linea(g,[[bx,by],[ex,ey]],[['#20103c',w+8],['#ffffff',w]]);
        K.forEach((c,i)=>{const P=[];for(let j=0;j<=12;j++){const u=j/12,o=Math.sin(u*D*.09+i*Math.PI*2/7-t*26)*(w+2)*.95;P.push([bx+(ex-bx)*u+px*o,by+(ey-by)*u+py*o])}M.linea(g,P,[[c,3]])});   // trenza de siete colores
        M.linea(g,[[bx,by],[ex,ey]],[['#ffffff',Math.max(1,w-7)]])}
      const e=t-.58;if((f.hay||f.pared)&&e>=0){if(t<FIN){M.luz(g,x,y,30+4*(F%2),'#fff',.6);M.pum(g,x,y,12+F%3,{r:'#20103c',a:K[F%7],c:'#fff',b:'#fff'});K.forEach((c,i)=>{const a=i*Math.PI*2/7+t*7,l=17+M.azar(F*3+i)*14;M.linea(g,M.zigzag(x+Math.cos(a)*12,y+Math.sin(a)*12,x+Math.cos(a)*(12+l),y+Math.sin(a)*(12+l),F+i,5,6),[['#20103c',4],[c,2]])})}
        const z=t-FIN+.05;K.forEach((c,i)=>{const q=(z-i*.035)/.4;if(q>0&&q<1)M.anillo(g,x,y+3,10+58*Math.sqrt(q),.7,[['#20103c',4],[c,2]],F,3)});if(f.hay&&z>.15&&z<.55)M.restos(g,x,y,F,4,[['#20103c',4],[K[F%7],2]])}
      g.restore();
    }
  };
})();
