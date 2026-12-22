// Antiaéreo (smack-down) — como en Blanco y Negro: el Pokémon lanza una piedra hacia arriba en arco que cae en picado
// sobre el rival y lo estampa contra el suelo (si estaba volando o levitando lo derriba: lo pone el motor); el impacto
// deja una flecha hacia abajo y polvo. Proyectil (puede chocar).
(()=>{
const CARGA=.25,VIAJE=.55;
CUSTOM['smack-down']={
 mv:{cu:'smack-down',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Antiaéreo',key:'smack-down',p:50,cd:3,c:1,r:260,u:0,t:'rock',cat:'phy',acc:100,sty:'orb',cu:'smack-down'}),
 start(m,tg,p){m.sc={id:'smack-down',t:0};nuevaFx('smack-down',m,tg,{life:3,p,dm:p.p,tr:Array.from({length:7},(_,i)=>({an:R(PI,PI*2),v:R(80,200),s:R(4,8),i}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.25:s.t<CARGA+.1?-.2:0;m.tilt=s.t<CARGA?.2:0;return s.t>=CARGA+.25||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=.9-e.boom;return}if(!t){e.life=0;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const A=cen(o);e.x0=A.x;e.y0=A.y-20;e.x=e.x0;e.y=e.y0;return}
  const C=t.dead?{x:e.x1,y:e.y1}:cen(t);e.x1=C.x;e.y1=C.y;const u=clamp01((e.t-CARGA)/VIAJE);e.x=lerp(e.x0,C.x,u);e.y=lerp(e.y0,C.y,u)-Math.sin(u*PI*.9)*150;e.bola={x:e.x,y:e.y+34};
  if(u>=1){e.bola=null;e.boom=0;e.gy=t.dead?C.y+20:t.y;if(!t.dead){golpe(t,o,e.p,e.dm);t.flash=.12;imp(C.x,C.y,'rock',1.4);humo(t.x,t.y,'#a8a29e',5,18)}shk=Math.max(shk,10)}},
 edraw(e){if(e.x==null)return;if(e.boom!=null){const u=e.boom/.9;for(const p of e.tr){const x=e.x+Math.cos(p.an)*p.v*u,y=e.y+Math.sin(p.an)*p.v*u+u*u*300;roca(x,y,p.s,u*6+p.i,p.i,1-u)}
   const a=clamp01(1-u*1.3);cx.save();cx.globalAlpha=a;cx.fillStyle='#fbbf24';cx.strokeStyle='#78350f';cx.lineWidth=2;cx.translate(e.x+26,e.y-30+u*16);cx.beginPath();cx.moveTo(-6,-14);cx.lineTo(6,-14);cx.lineTo(6,0);cx.lineTo(12,0);cx.lineTo(0,14);cx.lineTo(-12,0);cx.lineTo(-6,0);cx.closePath();cx.fill();cx.stroke();cx.restore();
   elipse(e.x,(e.gy||e.y)+4,14+u*50,'#a8a29e',1-u,5*(1-u)+1,.4);return}
  const k=e.t<CARGA?clamp01(e.t/CARGA):1;sombra(e.x,(e.y1||e.y)+30,10,.3);roca(e.x,e.y,13*k,T*8,2,1)}
};
})();
