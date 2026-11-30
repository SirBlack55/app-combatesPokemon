// Movimiento Z · SINIESTRO · Agujero Negro Aniquilador: un agujero negro se traga al rival
// Tipo dark. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.dark={dur:1.8,golpe:1.12,flash:'#c4b5fd',
 up(e,dt){const t=e.t;if(t<1.1){for(let i=0;i<4;i++){const a=R(0,7),r=R(120,180);zP(e.X+Math.cos(a)*r,e.Y+Math.sin(a)*r,-Math.cos(a)*r*1.6-Math.sin(a)*120,-Math.sin(a)*r*1.6+Math.cos(a)*120,.6,['#a78bfa','#312e81','#e9d5ff'][i%3],R(2,5),{g:i%3==2?1:0})}
  if(e.tg&&!e.tg.dead){e.tg.kx+=R(-25,25);e.tg.ky+=R(-25,25)}}},
 draw(e){const t=e.t;if(t>1.15)return;const r=t<1?60*zSuave(t/.6):60*(1-(t-1)/.15);if(r<1)return;
  const g=cx.createRadialGradient(e.X,e.Y,r*.6,e.X,e.Y,r*1.6);g.addColorStop(0,'rgba(124,58,237,.9)');g.addColorStop(1,'rgba(76,29,149,0)');cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(e.X,e.Y,r*1.6,0,7);cx.fill();
  cx.lineWidth=3;for(let i=0;i<3;i++){cx.strokeStyle=i%2?'#c4b5fd':'#7c3aed';cx.beginPath();cx.ellipse(e.X,e.Y,r*(1.2+i*.2),r*(.35+i*.08),t*2+i,t*5+i,t*5+i+4);cx.stroke()}
  cx.fillStyle='#000';cx.beginPath();cx.arc(e.X,e.Y,r,0,7);cx.fill()},
 impacto(e){ring(e.X,e.Y,'#7c3aed',260,.9,14);ring(e.X,e.Y,'#000',180,.6,10);blast(e.X,e.Y,'#c4b5fd',150);imp(e.X,e.Y,'dark',4)}};
zRegistra('dark');
