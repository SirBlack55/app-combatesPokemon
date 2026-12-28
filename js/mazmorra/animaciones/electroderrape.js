// ELECTRODERRAPE (electro-drift) en pixel art: dos estelas de neón violeta y cian salen derrapando en curva, se cruzan y atropellan al rival.
// Con el nivel las estelas son más gruesas.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const V=M.VIOLA,Z={r:'#0c4870',a:'#28d8ff',c:'#c0f8ff',b:'#ffffff'};
  ANIM_MD['electro-drift']={
    golpe:.52,llega:.36,dur:1.2,
    dibuja(g,f,t){
      const F=Math.floor(t*18),[ux,uy,D]=M.hacia({...f}),px=-uy,py=ux,x=f.x1,y=f.y1-3,x0=f.x0,y0=f.y0,W=f.nv>=5?6:f.nv>=3?5:4;g.save();M.noche(g,f,t,1.05,.34);
      const A=Math.min(26,D*.45),pos=(u,s)=>{const o=Math.sin(u*Math.PI*2)*A*s*(1-u*.35);return[x0+ux*D*u+px*o,y0+uy*D*u+py*o+2-3*u]};
      const q=Math.min(1,Math.max(0,(t-.06)/.3)),c=Math.max(0,(t-.36)/.35);
      if(t<.14){M.anillo(g,x0,y0+4,20-90*t,.6,M.capas(V,2));M.anillo(g,x0,y0+4,14-60*t,.6,M.capas(Z,2))}
      if(c<1)for(const[s,P]of[[1,V],[-1,Z]]){const L2=[];for(let i=0;i<=16;i++)L2.push(pos(c+(q-c)*i/16,s));if(q>c){M.linea(g,L2,M.capas(P,t<.42?W:2));
        if(q<1){const h=L2[16];M.luz(g,h[0],h[1],13,P.a,.9);M.anillo(g,h[0],h[1],6,1,M.capas(P,3));for(let i=0;i<3;i++){const b=L2[13-i*3];M.punto(g,b[0]+(M.azar(F+i)-.5)*12,b[1]-M.azar(F*3+i)*9,P.c,2)}}}}   // ruedas de neón
      const e=t-.36;if((f.hay||f.pared)&&e>=0&&e<.6){const k=e/.6;if(e<.1){M.pum(g,x,y,11,V);M.bola(g,x,y,5,'#fff')}
        for(let s=0;s<2;s++){const P=[],r=12+26*Math.sqrt(k)+s*5,a0=e*13*(s?-1:1)+s*2;for(let i=0;i<=10;i++){const a=a0+i*.3;P.push([x+Math.cos(a)*r,y+3+Math.sin(a)*r*.6])}g.globalAlpha=k>.6?(1-k)/.4:1;M.linea(g,P,M.capas(s?Z:V,k<.5?4:2))}   // marcas del trompo
        g.globalAlpha=1;if(k<.55)for(let i=0;i<6;i++){const a=i*Math.PI/3+k,r=9+24*k;M.linea(g,M.zigzag(x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(a)*(r+12),y+Math.sin(a)*(r+12),F+i,4,5),M.capas(i%2?V:Z,2))}M.trozos(g,x,y,k,9,36,k<.4?Z:V,4)}
      if(f.hay&&e>.42&&e<.78)M.restos(g,x,y,F,3,M.capas(F%2?V:Z,2));
      g.restore();
    }
  };
})();
