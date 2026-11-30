// Movimiento Z · PSÍQUICO · Disruptor Psíquico: lo eleva con la mente y lo estrella contra el suelo
// Tipo psychic. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.psychic={dur:1.7,golpe:1.02,flash:'#fbcfe8',
 run(m,dt,s){const g=s.tg,t=s.t;if(!g||g.dead)return;if(t>.3&&t<.85)g.z=130*zSuave((t-.3)/.45)+Math.sin(t*20)*4;else if(t>=.85&&t<1.02)g.z=130*(1-((t-.85)/.17)**2);else g.z=0},
 draw(e){const t=e.t,o=e.o,X=e.tg?e.tg.x:e.X,Yg=e.tg?e.tg.y+6:e.Y+40;cx.lineWidth=4;
  for(let i=0;i<4;i++){const k=(t*1.5+i/4)%1;cx.globalAlpha=(1-k)*.8*(t<1.1?1:0);cx.strokeStyle=i%2?'#f472b6':'#e879f9';cx.beginPath();cx.ellipse(X,Yg,30+k*90,(30+k*90)*.3,0,0,7);cx.stroke()}
  if(t<1.05){cx.globalAlpha=.5;cx.strokeStyle='#f9a8d4';cx.lineWidth=3;for(let i=-1;i<=1;i++){cx.beginPath();cx.moveTo(o.x,o.y-50);cx.quadraticCurveTo((o.x+X)/2,Math.min(o.y,Yg)-160+i*30,X,e.Y);cx.stroke()}
   cx.globalAlpha=.35;cx.fillStyle='#f0abfc';cx.beginPath();cx.arc(e.X,e.Y,50+Math.sin(t*20)*4,0,7);cx.fill()}},
 impacto(e){blast(e.X,e.Y+20,'#f472b6',200);ring(e.X,e.Y+40,'#e879f9',240,.9,12);imp(e.X,e.Y,'psychic',4);for(let i=0;i<24;i++)zP(e.X+R(-30,30),e.Y+40,R(-280,280),R(-360,-80),R(.6,1),'#a8a29e',R(4,8),{gy:700})}};
zRegistra('psychic');
