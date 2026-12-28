// ELECTRIFICACIÓN (electrify) en pixel art: un cable de luz se enchufa al rival, le corre la corriente y le queda un sello con un rayo encima.
// Con el nivel pasan más pulsos.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);let S=null;
  ANIM_MD.electrify={
    golpe:.6,llega:.2,dur:1.3,
    dibuja(g,f,t){
      S=S||M.sprite(['...rrrrrrr...','..rnnnnnnnr..','.rnnnnaannnr.','rnnnnaannnnnr','rnnnaaannnnnr','rnnaaaaaannnr','rnnnnnaaannnr','rnnnnaaannnnr','rnnnnaannnnnr','.rnnnannnnnr.','..rnnnnnnnr..','...rrrrrrr...'],{r:C.r,n:'#4a2c08',a:C.c});
      const F=Math.floor(t*16),x=f.x1,y=f.y1-3,x0=f.x0,y0=f.y0-3,q=Math.min(1,t/.2),fin=t>.62?Math.min(1,(t-.62)/.14):0,n=f.nv>=5?4:f.nv>=3?3:2;g.save();g.imageSmoothingEnabled=false;
      const pt=u=>[x0+(x-x0)*u+Math.sin(u*Math.PI*2+t*12)*(-f.dy)*5,y0+(y-y0)*u+Math.sin(u*Math.PI)*7+Math.sin(u*Math.PI*2+t*12)*f.dx*3];
      if(fin<1){const P=[];for(let i=0;i<=12;i++)P.push(pt(fin+(q-fin)*i/12));M.linea(g,P,[['#2c1c10',5],[C.r,3],[C.a,1]]);   // cable
        if(t>.2)for(let i=0;i<n;i++){const u=(t*3+i/n)%1;if(u>fin){const p=pt(u);M.bola(g,p[0],p[1],3,C.a);M.bola(g,p[0],p[1],2,C.b)}}
        const h=pt(q);M.bola(g,h[0],h[1],4,'#2c1c10');M.bola(g,h[0],h[1],3,C.a)}
      if(f.hay){if(t>.2&&t<.75){const k=(t-.2)/.55;M.luz(g,x,y,17,C.a,.45+.25*(F%2));for(let s=0;s<3;s++){const a=t*13+s*2.1,P=[];for(let i=0;i<6;i++)P.push([x+Math.cos(a+i*.32)*14,y+9-(s*7+i)*1.0*k+Math.sin(a+i*.32)*5]);M.linea(g,P,s%2?H:L)}}   // corriente que lo rodea
        const e=t-.55;if(e>0){const k=Math.min(1,e/.12),b=e<.12?(1-k)*-10:0,Y=y-15+b;g.globalAlpha=e>.6?Math.max(0,1-(e-.6)/.15):Math.min(1,k*2);M.pon(g,S,x,Y);if(e>.12&&e<.34)M.anillo(g,x,Y-6,8+16*(e-.12)/.22,1,e<.22?L:H,F,1);g.globalAlpha=1;if(e<.6)M.restos(g,x,y,F,2,L)}}
      g.restore();
    }
  };
})();
