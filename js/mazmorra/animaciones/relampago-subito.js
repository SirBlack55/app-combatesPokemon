// RELÁMPAGO SÚBITO (thunderclap) en pixel art: todo se oscurece un instante y el rayo ya ha dado, casi antes de verlo: un tajo negro y dorado, y luego el estampido.
// Con el nivel el tajo es más ancho.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);
  ANIM_MD.thunderclap={
    golpe:.22,llega:.1,dur:.9,
    dibuja(g,f,t){
      const F=Math.floor(t*18),[ux,uy]=M.hacia(f),x0=f.x0,y0=f.y0-4,x=f.x1+ux*16*(f.hay?1:0),y=f.y1-3+uy*16*(f.hay?1:0),cx=f.x1,cy=f.y1-3,px=-uy,py=ux,W=f.nv>=5?8:f.nv>=3?7:6;g.save();
      const os=t<.05?t/.05:t<.2?1:Math.max(0,1-(t-.2)/.25);g.globalAlpha=.5*os;g.fillStyle='#05060f';g.fillRect(x0-700,y0-700,1400,1400);g.globalAlpha=1;
      if(t>=.07&&t<.36){const v=t<.17?1:1-(t-.17)/.19,w=W*v,A=[[0,0],[.3,6],[.38,-4],[.66,5],[.74,-5],[1,0]].map(([u,o])=>[x0+(x-x0)*u+px*o,y0+(y-y0)*u+py*o]);   // un solo quiebro grande, siempre igual
        const T=k=>{const P=[],Q=[];A.forEach((p,i)=>{const z=(i===0||i===5?0:w)*k;P.push([p[0]+px*z,p[1]+py*z]);Q.unshift([p[0]-px*z,p[1]-py*z])});return[...P,...Q]};
        M.poli(g,T(1.5),'#120a04');M.poli(g,T(1),C.a);M.poli(g,T(.45),C.b);if(v===1)M.linea(g,A,[[C.b,1]])}
      const e=t-.1;if((f.hay||f.pared)&&e>=0){if(e<.05){M.luz(g,cx,cy,30,'#fff',.7)}
        for(let i=0;i<3;i++){const q=(e-.08-i*.09)/.32;if(q>0&&q<1){g.globalAlpha=1-q*.6;M.anillo(g,cx,cy,8+36*Math.sqrt(q),.85,q<.3?G:H,F+i,i?1:5)}}g.globalAlpha=1;   // estampido
        if(e>.06&&e<.4){const k=(e-.06)/.34;for(let i=0;i<6;i++){const a=i*Math.PI/3+.4,r=8+22*k;M.chispa(g,cx+Math.cos(a)*r,cy+Math.sin(a)*r,F+i,k<.5?G:H,6-2*k)}M.trozos(g,cx,cy,k,7,32,C,2)}
        if(f.hay&&e>.35&&e<.7)M.restos(g,cx,cy,F,2,L)}
      g.restore();
    }
  };
})();
