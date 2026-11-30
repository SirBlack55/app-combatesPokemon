// Movimiento Z exclusivo · Lycanroc · Tempestad Rocosa (splintered-stormshards): una hilera de agujas de roca brota hasta el rival y lo lanza por los aires (quita el terreno)
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['splintered-stormshards']={t:'rock',dur:1.9,golpe:1.15,flash:'#fde68a',
 init(e,m,tg){e.ag=Array.from({length:9},(_,i)=>({u:(i+1)/9,ox:R(-14,14),h:R(50,90)+i*8,t0:.35+i*.08}))},
 run(m,dt,s){if(s.t<.35)m.sqz=.3;else m.sqz=0;const g=s.tg;if(s.t>1.0&&s.t<1.5)g.z=Math.sin((s.t-1)/.5*PI)*90},
 draw(e){const t=e.t,o=e.o,fin=t>1.55?Math.max(0,(1.9-t)/.35):1;
  for(const a of e.ag){const u=Math.min(1,(t-a.t0)/.12);if(u<=0)continue;const x=zMez(o.x,e.X,a.u)+a.ox,y=zMez(o.y,e.Y+34,a.u)+10,h=a.h*u*(a.u===1?1.6:1);
   cx.globalAlpha=fin;cx.fillStyle='#92400e';cx.beginPath();cx.moveTo(x-16,y);cx.lineTo(x-4,y-h);cx.lineTo(x+16,y);cx.fill();
   cx.fillStyle='#d97706';cx.beginPath();cx.moveTo(x-4,y-h);cx.lineTo(x+16,y);cx.lineTo(x+4,y);cx.fill();cx.strokeStyle='#fde68a';cx.lineWidth=1.5;cx.stroke()}},
 up(e,dt){if(e.t>.35&&e.t<1.1&&Math.random()<.7){const u=Math.min(1,(e.t-.35)/.72);zP(zMez(e.o.x,e.X,u),zMez(e.o.y,e.Y+34,u),R(-120,120),R(-200,-60),.7,['#a16207','#78350f'][Math.floor(R(0,2))],R(4,8),{gy:500})}},
 impacto(e){blast(e.X,e.Y,'#d97706',220,50);ring(e.X,e.Y+30,'#92400e',240,.8,12);imp(e.X,e.Y,'rock',5);
  for(let i=0;i<36;i++){const a=R(0,7),v=R(150,420);zP(e.X,e.Y,Math.cos(a)*v,Math.sin(a)*v-100,R(.6,1.2),['#d97706','#92400e','#fde68a'][i%3],R(4,10),{gy:600,sh:'k',r:R(0,6),vr:6})}}};
zRegistraX('splintered-stormshards');
