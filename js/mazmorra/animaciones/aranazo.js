// ARAÑAZO (scratch) en pixel art: tres zarpazos curvos que cruzan al objetivo y saltan esquirlas.
// Desde el Nv 3 del ataque da un segundo zarpazo cruzado, y en Nv 5 son cuatro garras.
(()=>{
  const C={r:'#483040',g:'#f0c878',b:'#ffffff'};   // contorno, borde, blanco
  // un zarpazo: x,y centro, m espejo, de a hasta h (0-1) lo que se ve de la curva
  const garra=(g,x,y,m,a,h)=>{
    const N=26,P=[];for(let i=0;i<=N;i++){const k=i/N;if(k<a||k>h)continue;
      P.push([Math.round(x+m*(9-18*k+Math.sin(k*Math.PI)*4)),Math.round(y-11+22*k),Math.sin(k*Math.PI)>.6?2:1])}
    g.fillStyle=C.r;for(const[px,py,w]of P)g.fillRect(px-1,py-1,w+2,3);
    g.fillStyle=C.g;for(const[px,py,w]of P)g.fillRect(px,py,w+(w>1?1:0),1);
    g.fillStyle=C.b;for(const[px,py,w]of P)g.fillRect(px,py,w,1);
  };
  ANIM_MD.scratch={
    golpe:.26,llega:.17,dur:.6,
    dibuja(g,f,t){
      const x=f.x1,y=f.y1-4,m0=f.dx<0?-1:1,n=f.nv>=5?4:3,q=Math.floor(t*30)/30;   // 30 fps: el zarpazo es muy rápido
      g.save();g.globalAlpha=1;
      for(let z=0;z<(f.nv>=3?2:1);z++){
        const m=z?-m0:m0,ini=.08+z*.17;
        for(let i=0;i<n;i++){const e=q-ini-i*.02;if(e<=0||e>.26)continue;
          garra(g,x+(i-(n-1)/2)*8,y+(i-(n-1)/2)*m*2,m,Math.max(0,(e-.14)/.12),Math.min(1,e/.09))}
        // esquirlas
        const s=q-ini-.09;
        if(f.hay&&s>0&&s<.25){const k=s/.25;for(let c=0;c<5;c++){const a=AnimMD.azar(z*50+c)*Math.PI*2,v=10+AnimMD.azar(z*70+c+9)*9,px=x+Math.cos(a)*(11+v*k),py=y+Math.sin(a)*(10+v*k)+8*k*k;
          if(k<.6)AnimMD.punto(g,px-1,py-1,C.r,4);AnimMD.punto(g,px,py,k<.6?C.b:C.g,k<.6?2:1)}}
      }
      g.restore();
    }
  };
})();
