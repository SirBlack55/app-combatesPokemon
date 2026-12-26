// Salmuera (brine) — como en los juegos: el Pokémon levanta agua de mar en un remolino y la lanza hecha una esfera llena de
// cristales de sal; al reventar sobre el rival el agua salta en corona y la sal cristaliza sobre su cuerpo y le escuece.
// Si el rival está a menos de la mitad de PS (pega el doble: lo pone el motor) los cristales son enormes y estallan.
// Proyectil (puede chocar).
(()=>{
const CARGA=.42,VEL=560,TRAS=1.15;
function sal(x,y,s,rot,a){if(a<=0||s<1)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.fillStyle='#e0f2fe';cx.strokeStyle='#0c4a6e';cx.lineWidth=1.3;cx.beginPath();cx.moveTo(-s*.5,0);cx.lineTo(-s*.42,-s*1.1);cx.lineTo(0,-s*1.6);cx.lineTo(s*.42,-s*1.05);cx.lineTo(s*.5,0);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.moveTo(-s*.42,-s*1.1);cx.lineTo(0,-s*1.6);cx.lineTo(0,-s*.85);cx.closePath();cx.fill();cx.fillStyle='rgba(56,189,248,.5)';cx.beginPath();cx.moveTo(0,-s*.85);cx.lineTo(s*.42,-s*1.05);cx.lineTo(s*.5,0);cx.lineTo(0,0);cx.closePath();cx.fill();cx.restore()}
function esfera(x,y,r,a){if(r<2||a<=0)return;aura(x,y,r*1.8,r*1.8,'#0284c8',.5*a);cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);const g=cx.createRadialGradient(-r*.3,-r*.4,r*.05,0,0,r);g.addColorStop(0,'#e0f2fe');g.addColorStop(.45,'#38bdf8');g.addColorStop(1,'#075985');cx.fillStyle=g;cx.beginPath();for(let i=0;i<=26;i++){const b=i/26*PI*2,q=r*(1+.06*Math.sin(b*4+T*18));cx.lineTo(Math.cos(b)*q,Math.sin(b)*q)}cx.closePath();cx.fill();cx.strokeStyle='#0c4a6e';cx.lineWidth=2;cx.stroke();
 cx.lineCap='round';cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=r*.1;for(let i=0;i<3;i++){cx.beginPath();cx.arc(0,0,r*(.35+i*.2),T*9+i*2,T*9+i*2+1.5);cx.stroke()}cx.restore();for(let i=0;i<6;i++){const b=T*6+i*PI/3,q=r*.62;sal(x+Math.cos(b)*q,y+Math.sin(b)*q*.8+3,r*.2,b,a)}}
CUSTOM['brine']={
 mv:{cu:'brine',r:260,c:1},
 fallback:()=>({n:'Salmuera',key:'brine',p:65,cd:3.4,c:1,r:260,u:0,t:'water',cat:'spe',acc:100,sty:'orb',fx:{k:'pot',f:'brine',p:65},cu:'brine'}),
 start(m,tg,p){m.sc={id:'brine',t:0};nuevaFx('brine',m,tg,{life:4,p,dm:p.p,x:m.x,y:m.y-34,cr:Array.from({length:11},(_,i)=>({x:-26+i*5.2+R(-2,2),y:R(-6,34),s:R(6,11),r:(i-5)*.17+R(-.15,.15),d:R(0,.18)}))})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=t<CARGA?.25*t/CARGA:t<CARGA+.12?-.25:0;return t>=CARGA+.22||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.go){e.life=TRAS-(e.t-e.go.t);const d=e.t-e.go.t;if(t&&!t.dead){e.go.x=t.x;e.go.y=t.y}if(d>.62&&!e.go.b){e.go.b=1;const n=e.go.f?34:16;shk=Math.max(shk,e.go.f?13:5);if(e.go.f){destello(e.go.x,e.go.y-34,'#e0f2fe',58);onda(e.go.x,e.go.y-34,'#7dd3fc',110)}for(let i=0;i<n;i++){const a=R(0,7),v=R(80,e.go.f?380:220);pt({x:e.go.x+R(-14,14),y:e.go.y-34+R(-20,20),vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,gy:360,l:R(.4,.8),c:i%3?'#fff':'#7dd3fc',s:R(2.5,4.5),sh:'d',r:a,vr:R(-8,8)})}}return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const C=cen(o);e.x=C.x+Math.cos(o.a)*30;e.y=C.y-10+Math.sin(o.a)*12;const a=R(0,7);for(let i=0;i<2;i++)pt({x:e.x+Math.cos(a+i*3)*50,y:e.y+Math.sin(a+i*3)*44,vx:-Math.cos(a+i*3)*170-Math.sin(a+i*3)*90,vy:-Math.sin(a+i*3)*150+Math.cos(a+i*3)*90,l:.28,c:i?'#fff':'#38bdf8',s:R(2.5,4.5)});e.a=o.a;return}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),e.t<CARGA+.05?9:dt*5)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  for(let i=0;i<2;i++)pt({x:e.x+R(-12,12),y:e.y+R(-12,12),vx:-Math.cos(e.a)*R(40,120),vy:-Math.sin(e.a)*R(40,120),gy:240,l:.45,c:i?'#e0f2fe':'#0ea5e9',s:R(3,5.5)});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<28){e.bola=null;e.go={t:e.t,x:t.x,y:t.y,f:t.hp<t.max/2};golpe(t,o,e.p,e.dm);t.flash=.1;shk=Math.max(shk,10);luz(t.x,t.y,'#38bdf8',150,.5);for(let i=0;i<24;i++){const a=R(-PI,0);pt({x:C.x,y:C.y+14,vx:Math.cos(a)*R(80,260),vy:Math.sin(a)*R(140,320),gy:700,l:R(.45,.8),c:i%3?'#38bdf8':'#fff',s:R(3,6)})}return}}
  if(e.t>3||e.x<-60||e.x>AW+60||e.y<-90||e.y>AH+60)e.life=0},
 esuelo(e){if(!e.go){if(e.t>=CARGA)sombra(e.x,e.y+38,13,.25);return}const g=e.go,d=e.t-g.t,a=clamp01(e.life/.4);aura(g.x,g.y+6,66*suave(d/.2),27*suave(d/.2),'#0369a1',.55*a);for(let i=0;i<2;i++){const q=clamp01(d/.55-i*.18);if(q>0&&q<1)elipse(g.x,g.y+5,20+suave(q)*84,i?'#7dd3fc':'#fff',1-q,7*(1-q)+1,.42)}},
 edraw(e){if(!e.go){esfera(e.x,e.y,e.t<CARGA?22*suave(e.t/CARGA):22,1);return}const g=e.go,d=e.t-g.t,k=g.f?1.7:1;
  if(d<.4){const u=d/.4;cx.save();cx.translate(g.x,g.y+2);for(let i=0;i<9;i++){const b=lerp(-PI+.3,-.3,i/8),h=(44+(i%2)*26)*Math.sin(clamp01(u*1.1+.1)*PI);if(h<3)continue;cx.save();cx.rotate(b);cx.globalAlpha=.85*(1-u*.6);cx.fillStyle=i%2?'#38bdf8':'#0284c8';cx.beginPath();cx.moveTo(12,-9);cx.quadraticCurveTo(12+h*.7,-7,12+h,0);cx.quadraticCurveTo(12+h*.7,7,12,9);cx.closePath();cx.fill();cx.fillStyle='#e0f2fe';cx.beginPath();cx.arc(12+h,0,4,0,7);cx.fill();cx.restore()}cx.restore()}
  if(d>.12&&d<.62)for(const c of e.cr){const q=suave((d-.12-c.d)/.14);sal(g.x+c.x,g.y-34+c.y,c.s*k*q,c.r+Math.sin(T*50)*.03,1);if(q>=1&&Math.sin(T*13+c.x)>.96)estrella4(g.x+c.x,g.y-44+c.y,12*k,'#fff',1,T)}}
};
})();
