// PIKATURBO (zippy-zap) en pixel art: el Pokémon sale disparado haciendo eses, golpea a toda velocidad por varios lados y deja estelas.
// Con el nivel cruza más veces.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const GOLPE=.4;
  ANIM_MD['zippy-zap']={
    golpe:GOLPE,llega:.17,salto:.7,dur:.95,
    dibuja(g,f,t){
      const F=Math.floor(t*20),D=Math.max(Math.abs(f.x1-f.x0),Math.abs(f.y1-f.y0))/24,SA=D>1.1&&f.hay?D-.62:.7,[X,Y0]=M.cuerpo(f,t,GOLPE,SA),Y=Y0-3,[ux,uy]=M.hacia(f),px=-uy,py=ux,x=f.x1-(f.hay?0:ux*4),y=f.y1-3-(f.hay?0:uy*4),n=f.nv>=5?6:f.nv>=3?5:4;g.save();
      if(t<.36){const bx=f.x0-ux*20,by=f.y0-3-uy*20,m=Math.hypot(X-bx,Y-by),nz=m>40?5:3,P=[[bx,by]];for(let i=1;i<=nz;i++){const u=i/(nz+1);P.push([bx+ux*m*u+px*(i%2?12:-12),by+uy*m*u+py*(i%2?12:-12)])}P.push([X,Y]);M.linea(g,P,t<.22?G:L);if(t<.2)for(const s of[-1,1])M.linea(g,[[X-ux*12+px*s*9,Y-uy*12+py*s*9],[X-ux*(26+F%2*6)+px*s*9,Y-uy*(26+F%2*6)+py*s*9]],H);M.luz(g,X,Y,14,C.a,.7)}   // carrera en zigzag
      const e=t-.17;if((f.hay||f.pared)&&e>=0){
        for(let i=0;i<n;i++){const q=(e-i*.055)/.12;if(q<0||q>=1)continue;const a=i*2.4+.5,c=Math.cos(a),s=Math.sin(a),l=30,u0=Math.max(-1,q*3-2),u1=Math.min(1,q*3-1);   // cruces relámpago
          const w=4*(1-q*.6),mu=(u0+u1)/2,T=z=>[[x+c*l*u0,y+s*l*u0],[x+c*l*mu-s*(w+z),y+s*l*mu+c*(w+z)],[x+c*l*u1,y+s*l*u1],[x+c*l*mu+s*(w+z),y+s*l*mu-c*(w+z)]];M.poli(g,T(2),C.r);M.poli(g,T(0),C.a);M.poli(g,T(-2),C.b)}
        const k=(e-.1)/.45;if(k>0&&k<1)for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2,r=10+20*Math.sqrt(k),X=Math.round(x+Math.cos(a)*r),Y=Math.round(y+Math.sin(a)*r);g.fillStyle=C.r;g.fillRect(X-3,Y-1,7,3);g.fillRect(X-1,Y-3,3,7);g.fillStyle=k<.6?C.b:C.a;g.fillRect(X-2,Y,5,1);g.fillRect(X,Y-2,1,5)}   // destellos
        if(f.hay&&e>.3&&e<.65)M.restos(g,x,y,F,2,L)}
      g.restore();
    }
  };
})();
