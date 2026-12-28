// CARGA PARÁBOLA (parabolic-charge) en pixel art: el Pokémon abre una parábola de energía, los rayos suben y caen en arco sobre cada rival,
// y vuelve energía verde que lo cura. Con el nivel los arcos son más gruesos.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const V={r:'#145428',a:'#48d868',c:'#c8ffc0',b:'#ffffff'};
  ANIM_MD['parabolic-charge']={
    golpe:.55,llega:.42,dur:1.4,
    dibuja(g,f,t){
      const F=Math.floor(t*16),x=f.x0,y=f.y0-4,O=(f.objs||[]).slice(0,10),K=f.nv>=5?M.capas(C,5):f.nv>=3?G:L;g.save();
      const D=O.length?O:[0,1,2,3].map(i=>[x+Math.cos(i*Math.PI/2+.8)*52,f.y0+Math.sin(i*Math.PI/2+.8)*40]),arco=(a,b,q)=>[x+(a-x)*q,y-16+(b-y+13)*q-Math.sin(q*Math.PI)*34];
      const va=t<.12?t/.12:t>.6?Math.max(0,1-(t-.6)/.15):1;
      if(va>0){for(let s=0;s<3;s++){const w=(17-s*4)*va,P=[];for(let i=-6;i<=6;i++){const u=i/6;P.push([x+u*w,y-10-9*u*u+s*3-Math.sin(t*30)*.6])}M.linea(g,P,s?H:G)}M.pum(g,x,y-20,(t<.3?2+t*10:4)*va+(F%2),C)}   // antena parabólica
      if(t>=.18&&t<.72)for(const[a,b]of D){const q=Math.min(1,(t-.18)/.24),c=Math.max(0,(t-.45)/.24),P=[];for(let i=0;i<=10;i++){const u=c+(q-c)*i/10,p=arco(a,b,u);P.push([p[0]+(M.azar(F*7+i)-.5)*(i%10?5:0),p[1]+(M.azar(F*9+i)-.5)*(i%10?5:0)])}if(q>c){M.linea(g,P,K);M.pum(g,P[10][0],P[10][1],3,C)}}
      const e=t-.42;if(e>=0)for(const[a,b]of O){if(e<.3){const R=9+14*e/.3;M.anillo(g,a,b-3,R,.9,e<.12?G:H,F,4);if(e<.1)M.pum(g,a,b-3,7,C)}
        if(e>.18){const q=(e-.18)/.5;for(let i=0;i<4;i++){const u=Math.min(1,Math.max(0,q*1.35-i*.1));if(u<=0||u>=1)continue;const X=a+(x-a)*u*u+Math.sin(u*6+i*2)*7*(1-u),Y=b-3+(y-b+4)*u*u-Math.sin(u*Math.PI)*14;M.pum(g,X,Y,2,V)}}}   // energía que vuelve
      if(O.length&&t>.95&&t<1.35){const k=(t-.95)/.4;M.luz(g,x,y,18,V.a,.6*(1-k));for(let i=0;i<5;i++){const X=Math.round(x+(M.azar(i*3)-.5)*22),Y=Math.round(y+8-26*k-M.azar(i)*8);g.globalAlpha=1-k;g.fillStyle=V.r;g.fillRect(X-3,Y-1,7,3);g.fillRect(X-1,Y-3,3,7);g.fillStyle=V.a;g.fillRect(X-2,Y,5,1);g.fillRect(X,Y-2,1,5)}}
      g.restore();
    }
  };
})();
