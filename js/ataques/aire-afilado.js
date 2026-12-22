// Aire Afilado (air-cutter) — como en los juegos: el Pokémon bate las alas y suelta varias cuchillas de viento en forma
// de media luna (blancas y azuladas, con rayas de aire) que vuelan girando hasta el rival (en 2v2 llegan a los dos:
// dobles-area.js) y cortan con un destello. Proyectil (la primera cuchilla puede chocar).
(()=>{
const CARGA=.22,VEL=640,N=3;
function cuchilla(x,y,an,r,a){if(a<=0)return;cx.save();cx.globalAlpha=clamp01(a);cx.translate(x,y);cx.rotate(an);
 for(const [k,c] of [[1.25,'rgba(186,230,253,.45)'],[1,'#f0f9ff']]){cx.fillStyle=c;cx.beginPath();cx.arc(0,0,r*k,-1.2,1.2);cx.arc(-r*.5*k,0,r*.9*k,1.05,-1.05,true);cx.closePath();cx.fill()}
 cx.strokeStyle='rgba(125,211,252,.8)';cx.lineWidth=1.5;cx.beginPath();cx.arc(0,0,r*.8,-1,1);cx.stroke();cx.restore()}
CUSTOM['air-cutter']={
 mv:{cu:'air-cutter'},
 fallback:()=>({n:'Aire Afilado',key:'air-cutter',p:60,cd:3.2,c:1,r:260,u:0,t:'flying',cat:'spe',acc:95,sty:'slash',cu:'air-cutter'}),
 start(m,tg,p){m.sc={id:'air-cutter',t:0};nuevaFx('air-cutter',m,tg,{life:4,p,dm:p.p,c:Array.from({length:N},(_,i)=>({f:0,of:(i-1)*.5,x:m.x,y:m.y-34}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.2+.1*Math.sin(s.t*60):0;m.z=s.t<CARGA+.2?Math.abs(Math.sin(s.t*30))*5:0;return s.t>=CARGA+.25||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let vivas=0;
  for(let i=0;i<N;i++){const c=e.c[i];
   if(c.f===0){if(o.dead){c.f=3;continue}vivas++;const C=cen(o);c.x=C.x+Math.cos(o.a)*20;c.y=C.y-4;if(e.t>=CARGA+i*.06){c.f=1;const an=o.a+c.of;c.vx=Math.cos(an)*VEL;c.vy=Math.sin(an)*VEL}continue}
   if(c.f===1){vivas++;if(t&&!t.dead){const C=cen(t),an=Math.atan2(C.y-c.y,C.x-c.x);c.vx=lerp(c.vx,Math.cos(an)*VEL,Math.min(1,dt*7));c.vy=lerp(c.vy,Math.sin(an)*VEL,Math.min(1,dt*7))}
    c.x+=c.vx*dt;c.y+=c.vy*dt;if(Math.random()<.5)pt({x:c.x,y:c.y,vx:-c.vx*.2,vy:-c.vy*.2,l:.25,c:'#fff',s:2,sh:'k',r:Math.atan2(c.vy,c.vx)});
    const C=t&&!t.dead?cen(t):null;if(C&&Math.hypot(C.x-c.x,C.y-c.y)<22){c.f=2;c.T0=T;c.an=Math.atan2(c.vy,c.vx)+PI/2;if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.1;imp(C.x,C.y,'flying',1.1)}shk=Math.max(shk,5)}
    else if(!C&&e.t>3)c.f=3}
   if(c.f===2&&T-c.T0<.3)vivas++}
  const f=e.c.find(c=>c.f===1);e.bola=f?{x:f.x,y:f.y+34}:null;e.life=vivas?4:0},
 edraw(e){for(const c of e.c){
  if(c.f===1){cuchilla(c.x,c.y,Math.atan2(c.vy,c.vx),20,1);continue}
  if(c.f===2){const u=(T-c.T0)/.3;if(u<1){cx.save();cx.translate(c.x,c.y);cx.rotate(c.an);cx.globalAlpha=1-u;cx.strokeStyle='#fff';cx.lineWidth=4*(1-u)+1;cx.lineCap='round';cx.beginPath();cx.moveTo(-34,0);cx.lineTo(34,0);cx.stroke();cx.restore()}}}}
};
})();
