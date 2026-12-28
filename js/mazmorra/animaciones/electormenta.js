// ELECTORMENTA (wildbolt-storm) en pixel art: el viento gira por toda la sala con nubes negras y va soltando rayos, uno sobre cada rival.
// Con el nivel el viento es más fuerte.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const N={r:'#23263a',s:'#4a5070',m:'#7680a4'};
  ANIM_MD['wildbolt-storm']={
    golpe:.66,llega:.46,dur:1.45,
    dibuja(g,f,t){
      const F=Math.floor(t*16),x=f.x0,y=f.y0,O=(f.objs||[]).slice(0,12),n=f.nv>=5?11:f.nv>=3?9:7,va=Math.max(0,Math.min(1,t/.15,(1.4-t)/.3));g.save();M.noche(g,f,t,1.4,.42);
      for(let i=0;i<n;i++){const R=22+i*11,a=t*(9-i*.4)+i*1.9,P=[];for(let j=0;j<9;j++){const b=a+j*.17;P.push([x+Math.cos(b)*R,y-6+Math.sin(b)*R*.55])}g.globalAlpha=.75*va;M.linea(g,P,[['#8fb4d8',2]]);M.linea(g,P.slice(4),[['#e8f6ff',1]])}   // viento
      for(let i=0;i<6;i++){const a=t*4+i*Math.PI/3,X=x+Math.cos(a)*50,Y=y-46+Math.sin(a)*16;g.globalAlpha=.85*va;for(const[o,p,r]of[[-8,1,6],[0,-2,8],[8,1,6]]){M.bola(g,X+o,Y+p,r+1,N.r)}for(const[o,p,r]of[[-8,1,6],[0,-2,8],[8,1,6]])M.bola(g,X+o,Y+p,r,N.s);M.bola(g,X-1,Y-4,4,N.m)}g.globalAlpha=1;   // nubes en corro
      const cae=(X,Y,e,s,W)=>{if(e<0||e>.42)return;if(e<.15){const q=Math.min(1,e/.04),T=Y-62;M.linea(g,M.zigzag(X+(M.azar(s)-.5)*24,T,X,T+62*q,F+s,8,9),M.capas(C,e>.1?2:W))}if(e>.03){const k=(e-.03)/.39;if(k<.25)M.pum(g,X,Y-6,7,C);M.anillo(g,X,Y+2,6+20*Math.sqrt(k),.5,k<.4?G:H,F+s,3);M.trozos(g,X,Y,k,5,24,C,s)}};
      for(let i=0;i<4;i++)cae(x+(M.azar(i*7+2)-.5)*150,y+(M.azar(i*5+1)-.5)*96,t-.2-i*.17,i+3,3);   // rayos perdidos
      O.forEach(([a,b],i)=>{cae(a,b+5,t-.42-(i%4)*.05,i+11,5);if(t>.85&&t<1.25)M.restos(g,a,b-3,F+i,2,L)});
      g.restore();
    }
  };
})();
