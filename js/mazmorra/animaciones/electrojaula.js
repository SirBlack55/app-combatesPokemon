// ELECTROJAULA (thunder-cage) en pixel art: caen barrotes de rayo alrededor del rival, se cierra la cúpula y salta la corriente entre ellos.
// Con el nivel hay más barrotes.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);
  ANIM_MD['thunder-cage']={
    golpe:.62,llega:.35,dur:1.5,
    dibuja(g,f,t){
      const F=Math.floor(t*16),x=f.x1,y=f.y1+7,x0=f.x0,y0=f.y0-4,n=f.nv>=5?10:8,HH=30,RX=19,RY=9;g.save();M.noche(g,f,t,1.3,.25);
      if(t<.24){const q=Math.min(1,t/.16);M.linea(g,M.zigzag(x0,y0,x0+(x-x0)*q,y0+(y-HH-10-y0)*q,F,5,9),L);M.pum(g,x0+(x-x0)*q,y0+(y-HH-10-y0)*q,4,C)}
      const va=t>1.25?Math.max(0,1-(t-1.25)/.2):1;g.globalAlpha=va;
      const barra=i=>{const e=t-.16-i*.03;if(e<0)return;const a=i/n*Math.PI*2+.39,X=x+Math.cos(a)*RX,Y=y+Math.sin(a)*RY,c=Math.max(0,1-e/.07)*46;M.linea(g,[[X,Y-c],[X+(F+i)%2,Y-HH*.5-c],[X,Y-HH-c]],G);if(e>.07&&e<.16)M.anillo(g,X,Y,3+30*(e-.07),.5,H)
        if(e>.2)M.linea(g,[[X,Y-HH],[x+(X-x)*.6,Y-HH-7],[x,y-HH-11]],L)};
      const O=[...Array(n).keys()].sort((a,b)=>Math.sin(a/n*Math.PI*2+.39)-Math.sin(b/n*Math.PI*2+.39));for(const i of O)barra(i);
      if(t>.3){M.anillo(g,x,y,RX,RY/RX,L);if(t>.4)M.anillo(g,x,y-HH,RX,RY/RX,L);if(t>.42)M.pum(g,x,y-HH-12,3+F%2,C)}
      if((f.hay||f.pared)&&t>.45&&t<1.2){M.luz(g,x,y-14,20,C.a,.3+.3*(F%2));for(let i=0;i<3;i++){const a=M.azar(F*3+i)*7,b=a+2+M.azar(F+i);M.linea(g,M.zigzag(x+Math.cos(a)*RX,y+Math.sin(a)*RY-M.azar(F*5+i)*HH,x+Math.cos(b)*RX,y+Math.sin(b)*RY-M.azar(F*7+i)*HH,F+i,5,6),i?H:M.capas(C,4))}}
      g.globalAlpha=1;if(t>1.25)M.trozos(g,x,y-12,(t-1.25)/.25,10,30,C,5);
      g.restore();
    }
  };
})();
