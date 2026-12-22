// As Oculto (trump-card) — como en Diamante y Perla: delante del Pokémon aparece una carta brillante que gira mostrando
// su as; la lanza girando como un shuriken hacia el rival y al llegar estalla en un destello con símbolos de picas,
// corazones, tréboles y diamantes. Proyectil (puede chocar).
(()=>{
const CARGA=.35,VEL=560,PALOS=['♠','♥','♣','♦'];
function carta(x,y,s,rot,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.fillStyle='#fffbeb';cx.strokeStyle='#b45309';cx.lineWidth=2;cx.beginPath();cx.roundRect(-s*.7,-s,s*1.4,s*2,3);cx.fill();cx.stroke();
 cx.strokeStyle='#fbbf24';cx.lineWidth=1;cx.strokeRect(-s*.55,-s*.85,s*1.1,s*1.7);cx.fillStyle='#dc2626';cx.font=`900 ${s}px serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText('A',0,0);cx.restore()}
CUSTOM['trump-card']={
 mv:{cu:'trump-card'},
 fallback:()=>({n:'As Oculto',key:'trump-card',p:80,cd:3.9,c:1,r:260,u:0,t:'normal',cat:'spe',acc:0,sty:'orb',cu:'trump-card'}),
 start(m,tg,p){m.sc={id:'trump-card',t:0};const d=dirA(m,tg);nuevaFx('trump-card',m,tg,{life:3,p,dm:p.p,x:d.A.x+d.ux*26,y:d.A.y-16,a:Math.atan2(d.uy,d.ux)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.tilt=s.t<CARGA?-.2:s.t<CARGA+.1?.25:0;return s.t>=CARGA+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=.7-e.boom;return}if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t||o);e.x=d.A.x+d.ux*26;e.y=d.A.y-16;e.a=Math.atan2(d.uy,d.ux);return}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*5)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  if(Math.random()<.5)pt({x:e.x,y:e.y,vx:R(-30,30),vy:R(-30,30),l:.4,c:'#fde68a',s:2,sh:'s',r:R(0,7)});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.boom=0;e.x=C.x;e.y=C.y;golpe(t,o,e.p,e.dm);t.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'normal',1.3);destello(C.x,C.y,'#fef3c7',50)}}
  if(e.t>3||e.x<-60||e.x>AW+60)e.life=0},
 edraw(e){if(e.x==null)return;if(e.boom!=null){const u=e.boom/.7;estrella4(e.x,e.y,56*(1-u*.4),'#fffbeb',1-u,u);cx.save();cx.font='900 18px serif';cx.textAlign='center';cx.textBaseline='middle';
   PALOS.forEach((p,i)=>{const an=i/4*PI*2+.4,r=16+u*46;cx.globalAlpha=1-u;cx.fillStyle=i%2?'#dc2626':'#1e293b';cx.strokeStyle='#fff';cx.lineWidth=3;cx.strokeText(p,e.x+Math.cos(an)*r,e.y+Math.sin(an)*r-u*10);cx.fillText(p,e.x+Math.cos(an)*r,e.y+Math.sin(an)*r-u*10)});cx.restore();return}
  if(e.t<CARGA){const k=e.t/CARGA;glow(e.x,e.y,20*k,'#fde68a',.5*k);cx.save();cx.translate(e.x,e.y);cx.scale(Math.cos(e.t*14),1);carta(0,0,18*k,0,k);cx.restore();return}
  carta(e.x,e.y,18,T*18,1)}
};
})();
