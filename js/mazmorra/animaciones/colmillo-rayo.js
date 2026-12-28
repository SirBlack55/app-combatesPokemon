// COLMILLO RAYO (thunder-fang) en pixel art: dos mandíbulas de colmillos eléctricos se cierran sobre el rival y sueltan la descarga.
// Desde el Nv 3 del ataque muerde dos veces, y en Nv 5 tres.
(()=>{
  const C=AnimMD.ELEC,FINO=[[C.r,4],[C.a,2]],LARGO=[8,11,7,7,11,8];
  // mandíbula: x centro, y = punta de los colmillos largos; s=1 la de arriba (apunta hacia abajo), s=-1 la de abajo
  // Los colmillos salen de una encía curva, como una boca abierta vista de frente.
  const mandibula=(g,x,y,s)=>{
    x=Math.round(x);y=Math.round(y);
    const D=LARGO.map((L,i)=>{const u=(i-2.5)/2.5;return[Math.round(x+u*14),y-s*(13-Math.round(u*u*6)),L]});   // x, base y largo de cada colmillo
    const pinta=(ce,cd,m)=>{g.fillStyle=ce;for(let k=-18;k<=18;k++){const u=k/15,b=y-s*(14-Math.round(u*u*6));g.fillRect(x+k-m,b-(s>0?3:0)-m,1+m*2,4+m*2)}   // encía
      g.fillStyle=cd;for(const[cx,b,L]of D)for(let k=0;k<L+m;k++){const w=Math.max(1,Math.round(5*(1-k/L)))+m*2;g.fillRect(cx-(w>>1),b+s*k,w,1)}};
    pinta(C.r,C.r,1);pinta(C.a,C.b,0);
    g.fillStyle=C.c;for(const[cx,b,L]of D)g.fillRect(cx+1,s>0?b:b-L+5,1,L-4);
  };
  ANIM_MD['thunder-fang']={
    golpe:.4,llega:.2,salto:.3,dur:.95,
    dibuja(g,f,t){
      const F=Math.floor(t*16),n=f.nv>=5?3:f.nv>=3?2:1,x=f.x1,y=f.y1-3,q=Math.floor(t*30)/30;
      g.save();
      for(let i=0;i<n;i++){const e=q-.02-i*.19;if(e<0||e>.3)continue;
        const ab=e<.09?15:e<.18?15*(1-(e-.09)/.09)**2:e<.23?0:(e-.23)*90,ox=i===1?-4:i===2?4:0;   // abre, muerde y se retira
        g.globalAlpha=e<.05?.6:e>.24?Math.max(0,1-(e-.24)/.06):1;
        mandibula(g,x+ox,y+1-ab,1);mandibula(g,x+ox,y-1+ab,-1);g.globalAlpha=1;
        if(e<.18)for(let j=0;j<3;j++){const u=AnimMD.azar(F*5+j+i*9)*2-1,sy=j%2?1:-1;AnimMD.chispa(g,x+ox+u*18,y+sy*(16+ab),F*7+j,FINO,3)}   // chispas en las encías
        if(e>=.18){const k=(e-.18)/.12;for(let j=0;j<8;j++){const a=j*Math.PI/4+.2,r0=9+8*k,r1=r0+9;AnimMD.linea(g,AnimMD.zigzag(x+ox+Math.cos(a)*r0,y+Math.sin(a)*r0,x+ox+Math.cos(a)*r1,y+Math.sin(a)*r1,F+j,3,4),FINO)}
          if(k<.4){AnimMD.bola(g,x+ox,y,6,C.r);AnimMD.bola(g,x+ox,y,5,C.a);AnimMD.bola(g,x+ox,y,3,C.b)}}}
      const r=t-(.02+n*.19+.1);
      if(f.hay&&r>0&&r<.32){const m=r<.18?4:2;for(let j=0;j<m;j++){const a=(j/m+AnimMD.azar(F*3+j)*.3)*Math.PI*2;AnimMD.chispa(g,f.x1+Math.cos(a)*10,y+Math.sin(a)*9,F*5+j+30,FINO,4)}}
      g.restore();
    }
  };
})();
