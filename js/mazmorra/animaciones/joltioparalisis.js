// JOLTIOPARÁLISIS (buzzy-buzz) en pixel art: una bola de pelo erizado llena de estática va dando botes, se pega al rival y lo deja agarrotado.
// Con el nivel la bola es mayor.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);
  ANIM_MD['buzzy-buzz']={
    golpe:.5,llega:.42,dur:1.35,
    dibuja(g,f,t){
      const F=Math.floor(t*16),x=f.x1,y=f.y1-3,R=f.nv>=5?9:f.nv>=3?8:7;g.save();
      const pelos=(X,Y,r,l,s=0)=>{for(let i=0;i<16;i++){const a=i/16*Math.PI*2+s,L2=l*(i%2?1:.6)*(.8+.4*M.azar(F*3+i)),p=[[X+Math.cos(a)*(r-1),Y+Math.sin(a)*(r-1)],[X+Math.cos(a+.12)*(r+L2),Y+Math.sin(a+.12)*(r+L2)]];M.linea(g,p,[[C.r,3]]);M.linea(g,p,[[i%2?C.a:C.c,1]])}M.pum(g,X,Y,r,C)};
      if(t<.42){const k=t<.12?t/.12:1,q=Math.max(0,(t-.12)/.3),b=Math.abs(Math.sin(q*Math.PI*2.5))*15,X=f.x0+f.dx*10+(x-f.x0-f.dx*10)*q,Y=f.y0-4+(f.y1-f.y0+1)*q-b*(q<1?1:0);g.globalAlpha=.3;g.fillStyle='#000';g.beginPath();g.ellipse(X,Y+b+R+3,R,3,0,0,7);g.fill();g.globalAlpha=1;pelos(X,Y,R*k,5*k,t*9)}
      const e=t-.42;if((f.hay||f.pared)&&e>=0){if(e<.16)pelos(x,y,R+9*e/.16,12,1);
        if(e>=.1&&e<.8){const v=e<.6?1:1-(e-.6)/.2;g.globalAlpha=v;   // agarrotado: rayitas que tiemblan pegadas y dos arcos que lo atan
          for(let i=0;i<10;i++){const a=i/10*Math.PI*2,r=13+(F%2),q=r+4+(i+F)%2*3;M.linea(g,[[x+Math.cos(a)*r,y+Math.sin(a)*r],[x+Math.cos(a)*q,y+Math.sin(a)*q]],i%2?H:L)}
          for(const s of[-5,5])M.linea(g,M.zigzag(x-13,y+s,x+13,y+s*.4,F+s,3,4),G);M.luz(g,x,y,15,C.a,.35*v);g.globalAlpha=1}
        if(e<.35)M.trozos(g,x,y,e/.35,8,30,C,4)}
      g.restore();
    }
  };
})();
