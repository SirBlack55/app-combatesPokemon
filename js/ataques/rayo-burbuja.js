// Rayo Burbuja (bubble-beam) — como en los juegos: el Pokémon dispara un chorro de burbujas azules y brillantes, grandes
// y pequeñas, que salen en ráfaga ondulando hacia el rival y revientan sobre él con salpicaduras (puede bajar su
// Velocidad: lo pone el motor). La primera burbuja es proyectil (puede chocar).
(()=>{
const CARGA=.2,N=14,CAD=.035,VEL=420;
function burbuja(x,y,r,a){if(a<=0)return;cx.save();cx.globalAlpha=clamp01(a);const g=cx.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.4,'rgba(186,230,253,.35)');g.addColorStop(1,'rgba(14,165,233,.55)');
 cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.strokeStyle='rgba(224,242,254,.9)';cx.lineWidth=1.2;cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.ellipse(x-r*.35,y-r*.4,r*.25,r*.15,-.5,0,7);cx.fill();cx.restore()}
CUSTOM['bubble-beam']={
 mv:{cu:'bubble-beam'},
 fallback:()=>({n:'Rayo Burbuja',key:'bubble-beam',p:65,cd:3.4,c:1,r:260,u:0,t:'water',cat:'spe',acc:100,sty:'orb',cu:'bubble-beam'}),
 start(m,tg,p){m.sc={id:'bubble-beam',t:0};nuevaFx('bubble-beam',m,tg,{life:3,p,dm:p.p,b:Array.from({length:N},(_,i)=>({f:0,d:i*CAD,r:R(5,11),w:R(10,26),ph:R(0,6),v:VEL*R(.9,1.15)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA+N*CAD?.15:0;return s.t>=CARGA+N*CAD+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let viv=0;
  for(const b of e.b){if(b.f===0&&e.t>=CARGA+b.d){if(o.dead){b.f=3;continue}const d=dirA(o,t||o);b.x0=d.A.x+d.ux*20;b.y0=d.A.y-4;b.an=Math.atan2(d.uy,d.ux);b.s=0;b.f=1}
   if(b.f===0){viv++;continue}
   if(b.f===1){viv++;if(t&&!t.dead){const C=cen(t);b.an=turn(b.an,Math.atan2(C.y-b.y0,C.x-b.x0),dt*2)}b.s+=b.v*dt;const w=Math.sin(b.s*.03+b.ph)*b.w*Math.min(1,b.s/60);b.x=b.x0+Math.cos(b.an)*b.s-Math.sin(b.an)*w;b.y=b.y0+Math.sin(b.an)*b.s+Math.cos(b.an)*w;
    const C=t&&!t.dead?cen(t):null;if(C&&Math.hypot(C.x-b.x,C.y-b.y)<26){b.f=2;b.T0=T;if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.08;imp(C.x,C.y,'water',1.1)}for(let i=0;i<3;i++){const a=R(0,7);pt({x:b.x,y:b.y,vx:Math.cos(a)*R(60,140),vy:Math.sin(a)*R(60,140),l:.3,c:'#e0f2fe',s:2})}}
    else if(b.x<-60||b.x>AW+60||b.y<-80||b.y>AH+60)b.f=3}
   if(b.f===2&&T-b.T0<.2)viv++}
  const f=e.b.find(b=>b.f===1);e.bola=f&&!e.ok?{x:f.x,y:f.y+34}:null;e.life=viv?3:0},
 edraw(e){for(const b of e.b){if(b.f===1)burbuja(b.x,b.y,b.r,1);if(b.f===2){const u=(T-b.T0)/.2;if(u<1)elipse(b.x,b.y,b.r*(1+u*1.5),'#e0f2fe',1-u,2,1)}}}
};
})();
