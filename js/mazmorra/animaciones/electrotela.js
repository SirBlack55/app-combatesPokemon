// ELECTROTELA (electroweb) en pixel art: el Pokémon lanza ovillos eléctricos; al caer se abren en una telaraña que atrapa a cada rival.
// Cada red se queda en su casilla, así que se entiende con la sala llena. Con el nivel, la red tiene más vueltas.
(()=>{
  const C=AnimMD.ELEC,HILO=[[C.r,3],[C.c,1]],FINO=[[C.r,4],[C.a,2]],SALE=.14,CAE=.36;
  const red=(g,x,y,R,vueltas,F,brillo)=>{   // 8 hilos y varias vueltas con los lados hundidos hacia el centro
    const p=(i,r)=>{const a=i*Math.PI/4+.2;return[x+Math.cos(a)*r,y+Math.sin(a)*r*.86]};
    for(let v=1;v<=vueltas;v++){const r=R*v/(vueltas+.35),P=[];for(let i=0;i<=8;i++){P.push(p(i,r));if(i<8)P.push(p(i+.5,r*.84))}AnimMD.linea(g,P,HILO)}
    for(let i=0;i<8;i++)AnimMD.linea(g,[p(i,0),p(i,R)],i===(F>>1)%8||i===((F>>1)+4)%8?[[C.r,4],[C.b,2]]:HILO);
    if(brillo){const k=(F%6)/6;for(let i=F%2;i<8;i+=2){const q=p(i,R*k);AnimMD.punto(g,q[0]-1,q[1]-1,C.b,3)}}   // pulsos de corriente por los hilos
  };
  ANIM_MD.electroweb={
    golpe:.5,llega:CAE,dur:1.35,
    dibuja(g,f,t){
      const F=Math.floor(t*16),x=f.x0,y=f.y0-4,O=f.objs&&f.objs.length?f.objs:f.hay?[[f.x1,f.y1]]:[],vu=f.nv>=5?4:f.nv>=3?3:2,R=f.nv>=5?17:15;
      g.save();
      if(t<SALE+.06){const r=2+5*Math.min(1,t/SALE);AnimMD.restos(g,x,y-14,F,3,FINO,9);AnimMD.bola(g,x,y-14,r+1,C.r);AnimMD.bola(g,x,y-14,r,C.a);AnimMD.linea(g,AnimMD.zigzag(x-r,y-14,x+r,y-14,F,3,3),[[C.b,1]])}
      O.forEach(([ox,oy],i)=>{const Y=oy-3,q=(t-SALE)/(CAE-SALE);
        if(q>0&&q<1){const X=x+(ox-x)*q,Z=y-14+(Y-y+14)*q-Math.sin(q*Math.PI)*20;AnimMD.bola(g,X,Z,5,C.r);AnimMD.bola(g,X,Z,4,C.a);AnimMD.linea(g,[[X-3,Z+(F%2?2:-2)],[X+3,Z+(F%2?-2:2)]],[[C.b,1]]);AnimMD.punto(g,x+(ox-x)*(q-.08),y-14+(Y-y+14)*(q-.08)-Math.sin((q-.08)*Math.PI)*20,C.a,2)}
        const e=t-CAE;if(e<0||e>.95)return;
        const ab=e<.1?.3+.9*(e/.1):e<.18?1.2-.2*(e-.1)/.08:1-Math.max(0,Math.sin((e-.18)*13))*.07,v=e>.72?1-(e-.72)/.23:1;   // se abre de golpe, se pasa un poco y aprieta
        if(e<.07)AnimMD.luz(g,ox,Y,18,C.a,.7);
        AnimMD.luz(g,ox,Y,R*ab,C.a,.16*v);g.globalAlpha=v;red(g,ox,Y,R*ab,vu,F+i*2,e>.12&&v===1);g.globalAlpha=1;
        if(e>.1&&e<.7&&(F+i)%3===0)AnimMD.restos(g,ox,Y,F+i,2,FINO,13)});
      g.restore();
    }
  };
})();
