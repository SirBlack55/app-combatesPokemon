// Rueda Doble (gear-grind) — como en Blanco y Negro: el Pokémon lanza dos engranajes de acero que giran a toda
// velocidad soltando chispas; uno tras otro se estrellan contra el rival y le muerden con los dientes (golpea dos veces:
// el segundo golpe lo pone el motor). El primer engranaje es proyectil (puede chocar).
(()=>{
const CARGA=.25,VEL=560,SEP=.11;
function engranaje(x,y,r,rot,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);const n=10;
 cx.beginPath();for(let i=0;i<n*2;i++){const an=i/(n*2)*PI*2,q=i%2?r:r*.78;cx.lineTo(Math.cos(an-.08)*q,Math.sin(an-.08)*q);cx.lineTo(Math.cos(an+.08)*q,Math.sin(an+.08)*q)}cx.closePath();
 const g=cx.createRadialGradient(-r*.3,-r*.3,0,0,0,r);g.addColorStop(0,'#f8fafc');g.addColorStop(1,'#64748b');cx.fillStyle=g;cx.fill();cx.strokeStyle='#1e293b';cx.lineWidth=1.5;cx.stroke();
 cx.fillStyle='#334155';cx.beginPath();cx.arc(0,0,r*.28,0,7);cx.fill();cx.restore()}
CUSTOM['gear-grind']={
 mv:{cu:'gear-grind'},
 fallback:()=>({n:'Rueda Doble',key:'gear-grind',p:50,cd:3.6,c:1,r:260,u:0,t:'steel',cat:'phy',acc:85,sty:'orb',cu:'gear-grind'}),
 start(m,tg,p){m.sc={id:'gear-grind',t:0};nuevaFx('gear-grind',m,tg,{life:4,p,dm:p.p,g:[0,1].map(i=>({f:0,d:i*SEP,sg:i?1:-1}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.22:0;return s.t>=CARGA+SEP+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let viv=0;
  for(const g of e.g){if(g.f===0){if(e.t<CARGA+g.d){if(o.dead){g.f=3;continue}const d=dirA(o,t||o);g.x=d.A.x+d.nx*g.sg*22+d.ux*10;g.y=d.A.y+d.ny*g.sg*14;g.an=Math.atan2(d.uy,d.ux);viv++;continue}g.f=1}
   if(g.f===1){viv++;if(t&&!t.dead){const C=cen(t);g.an=turn(g.an,Math.atan2(C.y-g.y,C.x-g.x),dt*6)}g.x+=Math.cos(g.an)*VEL*dt;g.y+=Math.sin(g.an)*VEL*dt;
    if(Math.random()<.6)pt({x:g.x,y:g.y+R(-8,8),vx:-Math.cos(g.an)*120+R(-60,60),vy:R(-80,20),l:.25,c:'#fde047',s:2,sh:'v',g:1});
    const C=t&&!t.dead?cen(t):null;if(C&&Math.hypot(C.x-g.x,C.y-g.y)<24){g.f=2;g.T0=T;g.x=C.x+(g.sg*8);g.y=C.y;shk=Math.max(shk,7);imp(C.x,C.y,'steel',1);
     if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.1}for(let i=0;i<10;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,280),vy:Math.sin(a)*R(120,280),l:.3,c:i%2?'#fde047':'#fff',s:2,sh:'v',g:1})}}
    else if(g.x<-60||g.x>AW+60||g.y<-80||g.y>AH+60)g.f=3}
   if(g.f===2&&T-g.T0<.45)viv++}
  const f=e.g.find(g=>g.f===1);e.bola=f&&!e.ok?{x:f.x,y:f.y+34}:null;e.life=viv?4:0},
 edraw(e){for(const g of e.g){if(g.x==null||g.f===3)continue;if(g.f===2){const u=(T-g.T0)/.45;engranaje(g.x,g.y,16,T*30*g.sg,1-u);if(u<.5)estrella4(g.x,g.y,40*(1-u),'#fff',1-u*2,u);continue}
  const k=g.f===0?clamp01(e.t/CARGA):1;engranaje(g.x,g.y,16*k,T*(g.f?30:12)*g.sg,1)}}
};
})();
