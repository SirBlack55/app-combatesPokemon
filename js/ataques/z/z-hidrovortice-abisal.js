// Movimiento Z · AGUA · Hidrovórtice Abisal: un remolino gigante atrapa al rival
// Tipo water. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.water={dur:1.75,golpe:1.1,flash:'#bae6fd',
 up(e,dt){if(e.t<1.3)for(let i=0;i<4;i++){const a=R(0,7),r=R(40,110);zP(e.X+Math.cos(a)*r,e.Y+30+Math.sin(a)*r*.35,-Math.sin(a)*200,Math.cos(a)*70-40,.4,['#38bdf8','#e0f2fe','#0ea5e9'][i%3],R(3,6),{sh:'o'})}},
 draw(e){const t=e.t,fin=t>1.4?Math.max(0,(1.75-t)/.35):1;cx.lineWidth=6;
  for(let i=0;i<6;i++){const r=(110-i*14)*Math.min(1,t/.4),c=i%2?'#38bdf8':'#e0f2fe';cx.globalAlpha=.75*fin;cx.strokeStyle=c;cx.beginPath();cx.ellipse(e.X,e.Y+30-i*14*Math.min(1,t/.9),r,r*.32,0,t*(6+i)+i,t*(6+i)+i+4.2);cx.stroke()}
  if(t>.75&&t<1.4){const u=Math.min(1,(t-.75)/.3),h=190*u;cx.globalAlpha=.6*fin;const g=cx.createLinearGradient(e.X-60,0,e.X+60,0);g.addColorStop(0,'rgba(14,165,233,.2)');g.addColorStop(.5,'rgba(224,242,254,.8)');g.addColorStop(1,'rgba(14,165,233,.2)');
   cx.fillStyle=g;cx.fillRect(e.X-55,e.Y+40-h,110,h)}},
 impacto(e){imp(e.X,e.Y,'water',4);ring(e.X,e.Y+30,'#38bdf8',220,.8,10);for(let i=0;i<46;i++)zP(e.X+R(-40,40),e.Y-R(0,120),R(-260,260),R(-300,-40),R(.6,1.1),['#38bdf8','#e0f2fe','#0284c7'][i%3],R(3,7),{gy:600})}};
zRegistra('water');
