// AMPLIFICADOR (overdrive) en pixel art: un acorde a todo volumen. Salen ondas cuadradas de sonido por toda la sala, con notas, y a cada rival le retumba.
// Con el nivel salen más ondas.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const Z=M.VIOLA,ZL=M.capas(Z,2);let S=null;
  ANIM_MD.overdrive={
    golpe:.5,llega:.34,dur:1.3,
    dibuja(g,f,t){
      S=S||[['.rrrrrrr','.raaaaar','.rarrrar','.rar.rar','rrar.rar','raarraar','raarraar','.rr..rr.'],['...rrr..','...raar.','...rarar','...rarrr','.rrrar..','raaaar..','raaaar..','.rrrr...']].map((s,i)=>M.sprite(s,i?{r:Z.r,a:Z.c}:{r:C.r,a:C.a}));
      const F=Math.floor(t*16),x=f.x0,y=f.y0-3,n=f.nv>=5?6:f.nv>=3?5:4,O=f.objs||[];g.save();g.imageSmoothingEnabled=false;M.noche(g,f,t,1.1,.22);
      for(let i=0;i<n;i++){const q=(t-.06-i*.11)/.55;if(q<=0||q>=1)continue;const R=8+92*q,P=[],m=40;g.globalAlpha=q>.6?(1-q)/.4:1;for(let j=0;j<=m;j++){const a=j/m*Math.PI*2,r=R+((j>>1)%2?4:-4);P.push([x+Math.cos(a)*r,y+Math.sin(a)*r*.75])}M.linea(g,P,i%2?ZL:q<.4?G:L)}   // onda cuadrada
      g.globalAlpha=1;if(t<.7){const b=F%2;for(const s of[-1,1])for(let j=0;j<3;j++){const h=3+Math.floor(M.azar(F*5+j+s*9)*10);g.fillStyle=C.r;g.fillRect(Math.round(x+s*(13+j*4))-1,Math.round(y+9-h)-1,4,h+2);g.fillStyle=j===b?C.b:s<0?C.a:Z.a;g.fillRect(Math.round(x+s*(13+j*4)),Math.round(y+9-h),2,h)}}   // ecualizador
      for(let i=0;i<7;i++){const q=(t-.1-i*.07)/.6;if(q<=0||q>=1)continue;const a=i*2.4,r=12+50*q;g.globalAlpha=q>.7?(1-q)/.3:1;M.pon(g,S[i%2],x+Math.cos(a)*r,y+Math.sin(a)*r*.7-6*Math.sin(q*9))}g.globalAlpha=1;
      const e=t-.34;if(e>=0&&e<.6)for(const[a,b]of O.slice(0,12)){const z=F%2?2:-2;if(e<.4)for(const s of[-1,1])for(let j=0;j<2;j++){const X=a+s*(13+j*5+e*8)+z*.5,Y=b-3;M.linea(g,[[X-s*2,Y-6-j*2],[X+s,Y],[X-s*2,Y+6+j*2]],j?ZL:G)}if(e<.08)M.pum(g,a,b-3,7,C);if(e>.3)M.restos(g,a,b-3,F,2,L)}
      g.restore();
    }
  };
})();
