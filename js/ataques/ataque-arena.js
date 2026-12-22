// Ataque Arena (sand-attack) — como en los juegos: el Pokémon escarba y le lanza un puñado de arena a la cara al rival:
// un chorro de granos de arena que vuela en abanico y lo envuelve en una nube de polvo; el rival se frota los ojos. La
// bajada de Precisión la enseñan las flechas automáticas de _fx.js.
(()=>{
const ESCARBA=.25,VIAJE=.3,DUR=1.4;
CUSTOM['sand-attack']={
 mv:{cu:'sand-attack'},
 fallback:()=>({n:'Ataque Arena',key:'sand-attack',p:0,cd:9,c:1,r:320,u:0,t:'ground',cat:'sta',ef:{o:{acc:-1},d:'Rival: −1 Precisión'},acc:100,cu:'sand-attack'}),
 visual(m,tg){m.sc={id:'sand-attack',t:0};nuevaFx('sand-attack',m,tg,{life:DUR})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg&&t<.1)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*12);m.sqz=t<ESCARBA?.2+.15*Math.sin(t*60):0;m.tilt=t<ESCARBA?.2:t<ESCARBA+.1?-.2:0;return t>=ESCARBA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t||t.dead){e.life=0;return}
  if(e.t<ESCARBA&&Math.random()<.6)pt({x:o.x+R(-10,10),y:o.y+2,vx:-Math.cos(o.a)*R(60,140),vy:-R(40,120),gy:600,l:.4,c:'#d6a550',s:R(2,3)});
  if(e.t>ESCARBA&&e.t<ESCARBA+VIAJE){const A=cen(o),C=cen(t);for(let i=0;i<4;i++){const an=Math.atan2(C.y-A.y,C.x-A.x)+R(-.2,.2),v=Math.hypot(C.x-A.x,C.y-A.y)/VIAJE*R(.9,1.2);pt({x:A.x+Math.cos(o.a)*14,y:o.y-8,vx:Math.cos(an)*v,vy:Math.sin(an)*v-40,gy:200,l:R(.3,.5),c:['#d6a550','#fde68a','#a16207'][i%3],s:R(2,3.5)})}}
  if(e.t>=ESCARBA+VIAJE&&!e.ok){e.ok=1;humo(t.x,t.y-30,'#d6a550',6,20);const C=cen(t);destello(C.x,C.y-10,'#fef3c7',24)}
  if(e.ok&&e.t<ESCARBA+VIAJE+.6)t.x+=Math.sin(e.t*80)*.4},
 edraw(e){const t=e.tg;if(!t||!e.ok)return;const u=(e.t-ESCARBA-VIAJE)/.8;if(u>=1)return;const C=cen(t);aura(C.x,C.y-6,40,34,'#a16207',.5*(1-u));
  // el rival se frota los ojos: rayitas de molestia
  cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#fff';cx.lineWidth=2.5;cx.lineCap='round';for(const sg of[-1,1]){cx.beginPath();cx.moveTo(C.x+sg*10,C.y-14);cx.lineTo(C.x+sg*16,C.y-10);cx.stroke()}cx.restore()}
};
})();
