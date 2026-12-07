// Psicocorte (psycho-cut) — como en los juegos: el Pokémon materializa con su mente unas cuchillas de energía psíquica
// en forma de media luna (rosa y moradas, con borde brillante) y las lanza girando hacia el rival; cortan en cruz y
// dejan destellos psíquicos. Proyectil (puede chocar).
(()=>{
const CARGA=.3,VEL=600,N=2;
function cuchilla(x,y,an,r,a){if(a<=0)return;aura(x,y,r*1.6,r*1.6,'#c026d3',.4*a);cx.save();cx.globalAlpha=clamp01(a);
 cx.translate(x,y);cx.rotate(an);const G=cx.createLinearGradient(-r,0,r,0);G.addColorStop(0,'#f0abfc');G.addColorStop(1,'#a21caf');cx.fillStyle=G;
 cx.beginPath();cx.arc(0,0,r,-1.25,1.25);cx.arc(-r*.45,0,r*.85,1.1,-1.1,true);cx.closePath();cx.fill();cx.strokeStyle='#fdf4ff';cx.lineWidth=2;cx.stroke();cx.restore()}
CUSTOM['psycho-cut']={
 mv:{cu:'psycho-cut',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Psicocorte',key:'psycho-cut',p:70,cd:3.4,c:1,r:260,u:0,tk:0,t:'psychic',cat:'phy',acc:100,sty:'slash',cu:'psycho-cut',est:'distancia'}),
 start(m,tg,p){m.sc={id:'psycho-cut',t:0};nuevaFx('psycho-cut',m,tg,{life:4,p,dm:p.p,c:Array.from({length:N},(_,i)=>({f:0,x:m.x,y:m.y-34,of:i?1:-1}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.2:0;m.tilt=s.t<CARGA?-.2:s.t<CARGA+.12?.25:0;return s.t>=CARGA+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let vivas=0;
  for(let i=0;i<N;i++){const c=e.c[i];
   if(c.f===0){if(o.dead){c.f=3;continue}const C=cen(o),an=o.a+c.of*1.3;c.x=C.x+Math.cos(an)*30;c.y=C.y-6+Math.sin(an)*14;vivas++;if(e.t>=CARGA+i*.08){c.f=1;c.vx=Math.cos(o.a)*VEL;c.vy=Math.sin(o.a)*VEL*.6}continue}
   if(c.f===1){vivas++;if(t&&!t.dead){const C=cen(t),an=Math.atan2(C.y-c.y,C.x-c.x);c.vx=lerp(c.vx,Math.cos(an)*VEL,Math.min(1,dt*9));c.vy=lerp(c.vy,Math.sin(an)*VEL,Math.min(1,dt*9))}
    c.x+=c.vx*dt;c.y+=c.vy*dt;if(Math.random()<.6)pt({x:c.x,y:c.y,vx:R(-30,30),vy:R(-30,30),l:.3,c:Math.random()<.5?'#f0abfc':'#fff',s:R(2,3),sh:'s',g:1});
    const C=t&&!t.dead?cen(t):null;if(C&&Math.hypot(C.x-c.x,C.y-c.y)<22){c.f=2;c.T0=T;c.an=Math.atan2(c.vy,c.vx)+(i?.8:-.8);if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.1;imp(C.x,C.y,'psychic',1.2)}shk=Math.max(shk,6);destello(C.x,C.y,'#fae8ff',40)}
    else if(!C&&e.t>3)c.f=3}
   if(c.f===2&&T-c.T0<.35)vivas++}
  const f=e.c.find(c=>c.f===1);e.bola=f?{x:f.x,y:f.y+34}:null;e.life=vivas?4:0},
 edraw(e){for(const c of e.c){
  if(c.f===0){const k=clamp01(e.t/CARGA);cuchilla(c.x,c.y,e.o.a+c.of*.4,10+k*12,k);continue}
  if(c.f===1){cuchilla(c.x,c.y,T*22,28,1);continue}
  if(c.f===2){const u=(T-c.T0)/.35;if(u<1){cx.save();cx.translate(c.x,c.y);cx.rotate(c.an);cx.globalAlpha=1-u;cx.lineCap='round';for(const [lw,col] of [[10,'rgba(192,38,211,.5)'],[4,'#f0abfc'],[1.5,'#fff']]){cx.strokeStyle=col;cx.lineWidth=lw*(1-u*.5);cx.beginPath();cx.moveTo(-44,0);cx.lineTo(44,0);cx.stroke()}cx.restore();estrella4(c.x,c.y,30*(1-u),'#fdf4ff',1-u,u*3)}}}}
};
})();
