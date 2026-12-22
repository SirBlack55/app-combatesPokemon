// Semilladora (bullet-seed) — como en los juegos: el Pokémon dispara una ráfaga rápida de semillas verdes, una tras otra
// como una ametralladora, que rebotan en el rival con pequeños estallidos. Golpea de 2 a 5 veces (los golpes extra los
// pone el motor cada 0,11 s; aquí se ven las semillas de toda la ráfaga). La primera semilla es proyectil (puede chocar).
(()=>{
const CARGA=.18,VEL=760,N=5,CAD=.11;
function semilla(x,y,an,a){cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.fillStyle='#65a30d';cx.strokeStyle='#ecfccb';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(0,0,8,5,0,0,7);cx.fill();cx.stroke();
 cx.fillStyle='#a3e635';cx.beginPath();cx.ellipse(2,-1.5,3,1.6,0,0,7);cx.fill();cx.globalAlpha*=.5;cx.strokeStyle='#bef264';cx.lineWidth=3;cx.beginPath();cx.moveTo(-8,0);cx.lineTo(-26,0);cx.stroke();cx.restore()}
CUSTOM['bullet-seed']={
 mv:{cu:'bullet-seed',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Semilladora',key:'bullet-seed',p:25,cd:3.2,c:1,r:260,u:0,t:'leaf',cat:'phy',acc:100,sty:'orb',cu:'bullet-seed'}),
 start(m,tg,p){m.sc={id:'bullet-seed',t:0};nuevaFx('bullet-seed',m,tg,{life:3,p,dm:p.p,s:Array.from({length:N},(_,i)=>({f:0,d:i*CAD,o:R(-6,6)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*12);m.sqz=s.t>CARGA&&s.t<CARGA+N*CAD?.12*Math.sin(s.t*55):0;return s.t>=CARGA+N*CAD+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let vivas=0;
  for(const s of e.s){if(s.f===0&&e.t>=CARGA+s.d){if(o.dead){s.f=3;continue}const d=dirA(o,t||o);s.x=d.A.x+d.ux*20;s.y=d.A.y-4+s.o;s.an=Math.atan2(d.uy,d.ux);s.f=1}
   if(s.f===0){vivas++;continue}
   if(s.f===1){vivas++;if(t&&!t.dead){const C=cen(t);s.an=turn(s.an,Math.atan2(C.y-s.y,C.x-s.x),dt*6)}s.x+=Math.cos(s.an)*VEL*dt;s.y+=Math.sin(s.an)*VEL*dt;
    const C=t&&!t.dead?cen(t):null;if(C&&Math.hypot(C.x-s.x,C.y-s.y)<22){s.f=2;s.T0=T;
     if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.06;imp(C.x,C.y,'leaf',.9)}
     for(let i=0;i<5;i++){const a=s.an+PI+R(-1,1);pt({x:s.x,y:s.y,vx:Math.cos(a)*R(80,180),vy:Math.sin(a)*R(80,180)-40,gy:500,l:.35,c:i%2?'#a3e635':'#ecfccb',s:R(2,3)})}}
    else if(s.x<-60||s.x>AW+60||s.y<-80||s.y>AH+60)s.f=3}
   if(s.f===2&&T-s.T0<.25)vivas++}
  const f=e.s.find(s=>s.f===1);e.bola=f&&!e.ok?{x:f.x,y:f.y+34}:null;e.life=vivas?3:0},
 edraw(e){const o=e.o;if(e.t<CARGA+N*CAD&&!o.dead){const d=dirA(o,e.tg||o),x=d.A.x+d.ux*22,y=d.A.y-4,on=e.t>CARGA&&Math.floor(e.t/CAD*2)%2==0;if(on)glow(x,y,10,'#d9f99d',.8)}
  for(const s of e.s){if(s.f===1)semilla(s.x,s.y,s.an,1);if(s.f===2){const u=(T-s.T0)/.25;if(u<1){estrella4(s.x,s.y,20*(1-u),'#ecfccb',1-u,u*3);elipse(s.x,s.y,6+u*18,'#a3e635',1-u,2,.8)}}}}
};
})();
