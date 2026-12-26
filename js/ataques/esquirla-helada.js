// Esquirla Helada (ice-shard) — como en los juegos: en un parpadeo el aire se congela alrededor del Pokémon en un abanico de
// puñales de hielo que salen disparados casi a la vez y se le clavan al rival antes de que reaccione. Proyectil (puede chocar).
(()=>{
const SALE=.17,VEL=980,N=5,CAD=.035;
function punal(x,y,L,an,a){if(a<=0||L<2)return;const w=L*.22;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.fillStyle='#38bdf8';cx.strokeStyle='#0c4a6e';cx.lineWidth=1.8;cx.beginPath();cx.moveTo(L*.6,0);cx.lineTo(L*.05,w);cx.lineTo(-L*.4,w*.4);cx.lineTo(-L*.4,-w*.4);cx.lineTo(L*.05,-w);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#e0f2fe';cx.beginPath();cx.moveTo(L*.6,0);cx.lineTo(L*.05,-w);cx.lineTo(-L*.4,-w*.4);cx.lineTo(-L*.05,0);cx.closePath();cx.fill();cx.restore()}
CUSTOM['ice-shard']={
 mv:{cu:'ice-shard',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Esquirla Helada',key:'ice-shard',p:40,cd:2.6,c:1,r:260,u:0,tk:0,pr:1,t:'ice',cat:'phy',acc:100,sty:'orb',cu:'ice-shard',est:'distancia'}),
 start(m,tg,p){m.sc={id:'ice-shard',t:0};nuevaFx('ice-shard',m,tg,{life:3,p,dm:p.p,a:Math.atan2(tg.y-m.y,tg.x-m.x),K:Array.from({length:N},(_,i)=>({q:i-(N-1)/2,d:Math.abs(i-(N-1)/2)*CAD,f:0}))})},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*16);m.sqz=t<SALE?.22*t/SALE:t<SALE+.12?-.24:0;const f=t>=SALE+.22||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let v=0;if(e.t<SALE&&o.dead){e.life=0;return}const A=cen(o);if(e.t<SALE&&t){const C=cen(t);e.a=Math.atan2(C.y-A.y,C.x-A.x);const b=R(0,7);pt({x:A.x+Math.cos(b)*46,y:A.y+Math.sin(b)*42,vx:-Math.cos(b)*240,vy:-Math.sin(b)*220,l:.16,c:'#e0f2fe',s:3,sh:'d',r:b})}
  if(e.t>=SALE&&!e.sa){e.sa=1;shk=Math.max(shk,5);destello(A.x+Math.cos(e.a)*26,A.y+Math.sin(e.a)*26,'#e0f2fe',36)}
  for(const k of e.K){if(k.f===0){v++;const b=e.a+k.q*.42,r=34+Math.abs(k.q)*3;k.x=A.x+Math.cos(b)*r;k.y=A.y+Math.sin(b)*r*.95;k.an=e.a+k.q*.1;if(e.t>=SALE+k.d){k.f=1}}
   else if(k.f===1){v++;const C=t&&!t.dead?cen(t):null;if(C)k.an=turn(k.an,Math.atan2(C.y+k.q*6-k.y,C.x-k.x),dt*14);k.x+=Math.cos(k.an)*VEL*dt;k.y+=Math.sin(k.an)*VEL*dt;if(Math.random()<.6)pt({x:k.x,y:k.y,vx:R(-30,30),vy:R(-30,30),l:.25,c:'#bae6fd',s:R(2,4),sh:'d',vr:6});
    if(C&&Math.hypot(C.x-k.x,C.y+k.q*6-k.y)<24){k.f=2;k.T0=T;if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.08;luz(t.x,t.y,'#7dd3fc',130,.5)}shk=Math.max(shk,7);for(let i=0;i<6;i++){const a=k.an+R(-1.3,1.3);pt({x:k.x,y:k.y,vx:Math.cos(a)*R(80,260),vy:Math.sin(a)*R(80,240)-40,gy:420,l:R(.3,.6),c:i%2?'#fff':'#7dd3fc',s:R(3,5),sh:'d',r:a,vr:R(-9,9)})}}
    else if(k.x<-60||k.x>AW+60||k.y<-90||k.y>AH+60||e.t>1.6)k.f=3}
   if(k.f===2&&T-k.T0<.5)v++}
  const f=e.K.find(k=>k.f===1);e.bola=f&&!e.ok?{x:f.x,y:f.y+34}:null;e.life=v?3:0},
 esuelo(e){const o=e.o;if(e.t<SALE+.2&&!o.dead)aura(o.x,o.y+5,52,22,'#0369a1',.55*clamp01((SALE+.2-e.t)/.2));for(const k of e.K)if(k.f===1)sombra(k.x,k.y+38,8,.18);const k=e.K.find(k=>k.f===2);if(k&&e.tg){const u=(T-k.T0)/.4;if(u<1)elipse(e.tg.x,e.tg.y+5,16+suave(u)*70,'#bae6fd',1-u,6*(1-u)+1,.42)}},
 edraw(e){for(const k of e.K){if(k.f===0){const u=suave((e.t-.02-k.d*.6)/.1);punal(k.x,k.y,36*u,k.an,1);if(u>=1)estrella4(k.x+Math.cos(k.an)*18,k.y+Math.sin(k.an)*18,12,'#fff',.8,T*8)}else if(k.f===1){cx.save();cx.globalAlpha=.55;cx.strokeStyle='#e0f2fe';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(k.x-Math.cos(k.an)*14,k.y-Math.sin(k.an)*14);cx.lineTo(k.x-Math.cos(k.an)*62,k.y-Math.sin(k.an)*62);cx.stroke();cx.restore();punal(k.x,k.y,40,k.an,1)}else if(k.f===2&&e.tg&&!e.tg.dead){const u=(T-k.T0)/.5,C=cen(e.tg);if(u<1){punal(C.x-Math.cos(k.an)*15,C.y+k.q*9-Math.sin(k.an)*15,34,k.an,clamp01((1-u)*3));if(u<.4)estrella4(k.x,k.y,30*(1-u*2.5),'#e0f2fe',1-u*2.5,k.q)}}}}
};
})();
