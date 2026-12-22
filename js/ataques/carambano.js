// Carámbano (icicle-spear) — como en los juegos: el Pokémon dispara una ráfaga de carámbanos afilados, uno tras otro,
// que vuelan girando y se clavan en el rival rompiéndose en esquirlas. Golpea de 2 a 5 veces (los golpes extra los pone
// el motor cada 0,11 s; aquí se ven los carámbanos de toda la ráfaga). El primero es proyectil (puede chocar).
(()=>{
const CARGA=.2,VEL=720,N=5,CAD=.11;
function carambano(x,y,an,a){cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);const g=cx.createLinearGradient(-16,0,16,0);g.addColorStop(0,'#0ea5e9');g.addColorStop(.6,'#bae6fd');g.addColorStop(1,'#fff');
 cx.fillStyle=g;cx.strokeStyle='#e0f2fe';cx.lineWidth=1.3;cx.beginPath();cx.moveTo(18,0);cx.lineTo(-10,-6);cx.lineTo(-16,0);cx.lineTo(-10,6);cx.closePath();cx.fill();cx.stroke();cx.globalAlpha*=.5;cx.strokeStyle='#e0f2fe';cx.lineWidth=3;cx.beginPath();cx.moveTo(-16,0);cx.lineTo(-40,0);cx.stroke();cx.restore()}
CUSTOM['icicle-spear']={
 mv:{cu:'icicle-spear',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Carámbano',key:'icicle-spear',p:25,cd:3.2,c:1,r:260,u:0,t:'ice',cat:'phy',acc:100,sty:'orb',cu:'icicle-spear'}),
 start(m,tg,p){m.sc={id:'icicle-spear',t:0};nuevaFx('icicle-spear',m,tg,{life:3,p,dm:p.p,s:Array.from({length:N},(_,i)=>({f:0,d:i*CAD,o:R(-8,8)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*12);m.sqz=s.t>CARGA&&s.t<CARGA+N*CAD?.12*Math.sin(s.t*55):0;return s.t>=CARGA+N*CAD+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let viv=0;
  for(const s of e.s){if(s.f===0&&e.t>=CARGA+s.d){if(o.dead){s.f=3;continue}const d=dirA(o,t||o);s.x=d.A.x+d.ux*20;s.y=d.A.y-6+s.o;s.an=Math.atan2(d.uy,d.ux);s.f=1}
   if(s.f===0){viv++;continue}
   if(s.f===1){viv++;if(t&&!t.dead){const C=cen(t);s.an=turn(s.an,Math.atan2(C.y-s.y,C.x-s.x),dt*6)}s.x+=Math.cos(s.an)*VEL*dt;s.y+=Math.sin(s.an)*VEL*dt;
    const C=t&&!t.dead?cen(t):null;if(C&&Math.hypot(C.x-s.x,C.y-s.y)<22){s.f=2;s.T0=T;if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.06;imp(C.x,C.y,'ice',.9)}
     for(let i=0;i<5;i++){const a=s.an+PI+R(-1,1);pt({x:s.x,y:s.y,vx:Math.cos(a)*R(80,200),vy:Math.sin(a)*R(80,200)-40,gy:500,l:.4,c:i%2?'#bae6fd':'#fff',s:R(2,3.5),sh:'d',r:a,vr:R(-10,10)})}}
    else if(s.x<-60||s.x>AW+60||s.y<-80||s.y>AH+60)s.f=3}
   if(s.f===2&&T-s.T0<.25)viv++}
  const f=e.s.find(s=>s.f===1);e.bola=f&&!e.ok?{x:f.x,y:f.y+34}:null;e.life=viv?3:0},
 edraw(e){const o=e.o;if(e.t<CARGA+N*CAD&&!o.dead){const d=dirA(o,e.tg||o);glow(d.A.x+d.ux*22,d.A.y-6,10,'#e0f2fe',.6+.4*Math.sin(T*30))}
  for(const s of e.s){if(s.f===1)carambano(s.x,s.y,s.an,1);if(s.f===2){const u=(T-s.T0)/.25;if(u<1)estrella4(s.x,s.y,22*(1-u),'#e0f2fe',1-u,u*3)}}}
};
})();
