// Movimiento Z · TIERRA · Barrena Telúrica: el suelo se agrieta y estallan columnas de tierra
// Tipo ground. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.ground={dur:1.7,golpe:1.0,flash:'#fde68a',
 init(e,m,g){const n=14;e.gr=[];for(let i=0;i<=n;i++)e.gr.push([i/n,R(-14,14)]);e.col=[[0,0,1.0],[-60,-14,.62],[58,-8,.72],[-36,26,.82],[44,30,.9]]},
 up(e,dt){if(e.t<1.3&&Math.random()<.6)zP(e.X+R(-80,80),e.Y+40,R(-50,50),R(-160,-60),.7,'#a16207',R(3,6),{gy:400});if(e.t<.7)shk=Math.max(shk,3)},
 draw(e){const t=e.t,o=e.o,u=Math.min(1,t/.6),x0=o.x,y0=o.y+6,x1=e.X,y1=e.Y+40;cx.strokeStyle='#422006';cx.lineWidth=4;cx.globalAlpha=t>1.4?Math.max(0,(1.7-t)/.3):1;
  cx.beginPath();e.gr.forEach(([k,d],i)=>{if(k>u)return;const x=zMez(x0,x1,k),y=zMez(y0,y1,k)+d;i?cx.lineTo(x,y):cx.moveTo(x,y)});cx.stroke();
  for(const[dx,dy,t0]of e.col){const a=t-t0+.25;if(a<0||a>.6)continue;const h=a<.15?a/.15*130:130*(1-(a-.15)/.45),x=e.X+dx,y=e.Y+40+dy;
   cx.globalAlpha=1;cx.fillStyle='#92400e';cx.beginPath();cx.moveTo(x-26,y);cx.lineTo(x-14,y-h);cx.lineTo(x+14,y-h);cx.lineTo(x+26,y);cx.fill();
   cx.fillStyle='#b45309';cx.beginPath();cx.moveTo(x-14,y-h);cx.lineTo(x,y-h-16);cx.lineTo(x+14,y-h);cx.fill()}},
 impacto(e){imp(e.X,e.Y,'ground',3.5);ring(e.X,e.Y+40,'#a16207',200,.8,10);for(let i=0;i<30;i++)zP(e.X+R(-30,30),e.Y+30,R(-280,280),R(-460,-120),R(.7,1.2),['#78350f','#a16207','#d6d3d1'][i%3],R(4,10),{gy:700,sh:'r',r:R(0,6),vr:R(-6,6)})}};
zRegistra('ground');
