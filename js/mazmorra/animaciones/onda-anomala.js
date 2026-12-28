// ONDA ANÓMALA (eerie-impulse) en pixel art: ondas violetas y temblorosas, como una señal rota, que envuelven al rival y le apagan la energía.
// Con el nivel salen más ondas.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const Z=M.VIOLA,ZL=M.capas(Z,2),ZH=M.capas(Z,1);
  ANIM_MD['eerie-impulse']={
    golpe:.55,llega:.28,dur:1.15,
    dibuja(g,f,t){
      const F=Math.floor(t*15),[ux,uy]=M.hacia(f),px=-uy,py=ux,n=f.nv>=5?6:f.nv>=3?5:4,x=f.x1,y=f.y1-3;g.save();M.noche(g,f,t,1,.24);
      if(t<.5)M.luz(g,f.x0,f.y0-3,15+3*(F%2),Z.a,.55);
      const D=Math.hypot(f.x1-f.x0,f.y1-f.y0)+12;
      for(let i=0;i<n;i++){const q=(t-.05-i*.085)/.36;if(q<=0||q>=1)continue;const d=6+D*q,w=8+12*q,P=[];g.globalAlpha=q>.75?(1-q)/.25:1;
        for(let j=-6;j<=6;j++){const u=j/6,o=d-u*u*7+((j+F+i)%2?2:-2);P.push([f.x0+ux*o+px*u*w,f.y0-3+uy*o+py*u*w])}M.linea(g,P,i%2?ZH:ZL)}g.globalAlpha=1;
      if(f.hay&&t>.3){const e=t-.3,k=Math.min(1,e/.7),v=e>.6?Math.max(0,1-(e-.6)/.2):1;g.globalAlpha=v;
        for(let s=0;s<2;s++){const P=[],R=20-7*k+s*5;for(let i=0;i<=18;i++){const a=i/18*Math.PI*2,r=R+Math.sin(a*6+t*22+s*2)*3;P.push([x+Math.cos(a)*r,y+Math.sin(a)*r*.85])}M.linea(g,P,s?ZH:ZL)}   // onda que se cierra y vibra
        if(F%4===0){g.globalAlpha=v*.5;for(let i=0;i<3;i++){g.fillStyle=i%2?Z.a:Z.c;g.fillRect(Math.round(x-15+M.azar(F+i)*8),Math.round(y-9+M.azar(F*3+i)*20),18,2)}}   // interferencias
        g.globalAlpha=v;for(let i=0;i<3;i++){const q=(e*2+i/3)%1,X=x-10+i*10,Y=y-12+q*22;M.linea(g,[[X-3,Y],[X,Y+3],[X+3,Y]],ZH)}g.globalAlpha=1}
      g.restore();
    }
  };
})();
