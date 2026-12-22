// Poder Oculto (hidden-power) — como en los juegos: el Pokémon se concentra y a su alrededor aparecen esferas de energía
// brillantes (del color del tipo del ataque) que giran en un anillo, se cierran sobre él y salen disparadas una tras otra
// hacia el rival, estallando al llegar. Proyectil (la primera esfera puede chocar).
(()=>{
const FORMA=.5,SEP=.05,VEL=560,N=8;
CUSTOM['hidden-power']={
 mv:{cu:'hidden-power'},
 fallback:()=>({n:'Poder Oculto',key:'hidden-power',p:60,cd:3.3,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'orb',cu:'hidden-power'}),
 start(m,tg,p){m.sc={id:'hidden-power',t:0};nuevaFx('hidden-power',m,tg,{life:4,p,dm:p.p,col:TCOL[p.t]||'#e5e7eb',ty:p.t,g:Array.from({length:N},(_,i)=>({a:i/N*PI*2,f:0,x:m.x,y:m.y}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<FORMA?.2:0;return s.t>=FORMA+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let vivas=0;
  for(let i=0;i<N;i++){const g=e.g[i];
   if(g.f===0){if(o.dead){g.f=3;continue}vivas++;const C=cen(o),an=g.a+e.t*4,k=suave(clamp01(e.t/.25)),r=48*k*(1-.35*clamp01((e.t-.25)/(FORMA-.25)));g.x=C.x+Math.cos(an)*r;g.y=C.y+Math.sin(an)*r*.6;
    if(e.t>=FORMA+i*SEP){g.f=1;g.vx=g.vy=0}continue}
   if(g.f===1){vivas++;if(t&&!t.dead){const C=cen(t),an=Math.atan2(C.y-g.y,C.x-g.x);g.vx=lerp(g.vx,Math.cos(an)*VEL,Math.min(1,dt*10));g.vy=lerp(g.vy,Math.sin(an)*VEL,Math.min(1,dt*10))}
    g.x+=g.vx*dt;g.y+=g.vy*dt;const C=t&&!t.dead?cen(t):null;
    if(C&&Math.hypot(C.x-g.x,C.y-g.y)<20){g.f=2;g.T0=T;if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.1;imp(C.x,C.y,e.ty in TCOL?e.ty:'normal',1.3)}shk=Math.max(shk,4)}
    else if(!C&&e.t>3)g.f=3}
   if(g.f===2&&T-g.T0<.3)vivas++}
  const f=e.g.find(g=>g.f===1);e.bola=f?{x:f.x,y:f.y+34}:null;e.life=vivas?4:0},
 edraw(e){if(e.t<FORMA){const C=cen(e.o);aura(C.x,C.y,50,50,e.col,.3*clamp01(e.t/.25))}
  for(const g of e.g){if(g.f===0||g.f===1){aura(g.x,g.y,18,18,e.col,.55);glow(g.x,g.y,10,'#ffffff',.8);cx.save();cx.fillStyle='#fff';cx.beginPath();cx.arc(g.x,g.y,4,0,7);cx.fill();cx.restore();continue}
   if(g.f===2){const u=(T-g.T0)/.3;if(u<1){estrella4(g.x,g.y,30*(1-u*.4),'#fff',1-u,u*3);elipse(g.x,g.y,8+u*30,e.col,1-u,3,1)}}}}
};
})();
