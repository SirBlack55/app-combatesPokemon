// PIKATORMENTA (pika-papow) en pixel art: lanza al cielo un montón de chispas que se curvan y caen todas sobre el rival, sin fallar ninguna.
// Con el nivel salen más chispas.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);
  ANIM_MD['pika-papow']={
    golpe:.55,llega:.4,dur:1.25,
    dibuja(g,f,t){
      const F=Math.floor(t*17),x=f.x1,y=f.y1-3,x0=f.x0,y0=f.y0-6,n=f.nv>=5?13:f.nv>=3?11:9;g.save();M.noche(g,f,t,1.05,.25);
      if(t<.4){M.luz(g,x0,y0,12+4*(F%2),C.a,.7);M.restos(g,x0,y0,F,2,L)}
      for(let i=0;i<n;i++){const q=(t-.04-i*.028)/.36;if(q<=0)continue;const s=(i%2?1:-1)*(14+M.azar(i*3)*30),h=26+M.azar(i*7)*26,pos=u=>[x0+(x-x0)*u*u+Math.sin(u*Math.PI)*s,y0+(y-y0)*u*u-Math.sin(Math.pow(u,.8)*Math.PI)*h];
        if(q<1){const P=[];for(let j=5;j>=0;j--)P.push(pos(Math.max(0,q-j*.055)));M.linea(g,P,i%3?L:G);const p=P[5];M.bola(g,p[0],p[1],3,C.r);M.bola(g,p[0],p[1],2,C.b)}
        else if(q<1.55){const k=(q-1)/.55,a=M.azar(i*5)*7,X=x+Math.cos(a)*9,Y=y+Math.sin(a)*8;if(k<.35)M.pum(g,X,Y,6-k*6,C);M.anillo(g,X,Y,5+11*k,1,k<.5?L:H,F+i,3)}}
      const e=t-.68;if(e>=0&&e<.35&&(f.hay||f.pared)){const k=e/.35;for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,r=10+26*Math.sqrt(k);M.chispa(g,x+Math.cos(a)*r,y+Math.sin(a)*r,F+i,k<.6?G:H,k<.6?6:4)}M.anillo(g,x,y,12+24*Math.sqrt(k),1,k<.5?G:H,F,2)}
      if(f.hay&&t>.9&&t<1.2)M.restos(g,x,y,F,2,L);
      g.restore();
    }
  };
})();
