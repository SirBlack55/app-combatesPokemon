// Onda Vacío (vacuum-wave) — como en los juegos: el Pokémon lanza un puñetazo al aire tan rápido que suelta un remolino
// de vacío: un torbellino de aire azulado y blanco que gira y sale disparado a toda velocidad (tiene prioridad) y revienta
// contra el rival. Proyectil (puede chocar).
(()=>{
const CARGA=.14,VEL=820;
function remolino(x,y,an,r,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.lineCap='round';
 for(let i=0;i<4;i++){const q=i/4,rr=r*(1-q*.25);for(const [lw,c] of [[5,'rgba(56,189,248,.45)'],[2,'#f0f9ff']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.ellipse(-i*9,0,rr*.45,rr,0,T*20+i,T*20+i+4.2);cx.stroke()}}
 cx.restore()}
CUSTOM['vacuum-wave']={
 mv:{cu:'vacuum-wave'},
 fallback:()=>({n:'Onda Vacío',key:'vacuum-wave',p:40,cd:2.2,c:1,r:260,u:0,t:'fighting',cat:'spe',acc:100,sty:'orb',pr:1,cu:'vacuum-wave'}),
 start(m,tg,p){m.sc={id:'vacuum-wave',t:0};const d=dirA(m,tg);nuevaFx('vacuum-wave',m,tg,{life:3,p,dm:p.p,x:d.A.x+d.ux*24,y:d.A.y+d.uy*10,a:Math.atan2(d.uy,d.ux)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*14);m.sqz=s.t<CARGA?.3:0;if(s.t>CARGA&&s.t<CARGA+.08)m.x+=Math.cos(m.a)*80*dt;return s.t>=CARGA+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.45-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*24;e.y=d.A.y+d.uy*10;e.a=Math.atan2(d.uy,d.ux);return}
  if(!e.sal){e.sal=1;destello(e.x,e.y,'#e0f2fe',36);for(let i=0;i<8;i++){const b=e.a+R(-.8,.8);pt({x:e.x,y:e.y,vx:Math.cos(b)*R(150,300),vy:Math.sin(b)*R(150,300),l:.25,c:'#fff',s:2,sh:'k',r:b})}}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*4)}
  e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);t.flash=.1;shk=Math.max(shk,7);imp(C.x,C.y,'fighting',1.1);e.x=C.x;e.y=C.y}}
  if(e.t>2.5||e.x<-60||e.x>AW+60||e.y<-80||e.y>AH+60)e.life=0},
 edraw(e){if(e.t<CARGA)return;if(e.boom!=null){const u=e.boom/.45;remolino(e.x,e.y,e.a,30+u*40,1-u);elipse(e.x,e.y,14+u*60,'#bae6fd',1-u,4*(1-u)+1,1);return}
  // rayas de viento detrás
  cx.save();cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=2;cx.lineCap='round';for(let i=-1;i<=1;i++){const ox=-Math.sin(e.a)*i*10,oy=Math.cos(e.a)*i*10;cx.beginPath();cx.moveTo(e.x+ox-Math.cos(e.a)*30,e.y+oy-Math.sin(e.a)*30);cx.lineTo(e.x+ox-Math.cos(e.a)*70,e.y+oy-Math.sin(e.a)*70);cx.stroke()}cx.restore();
  remolino(e.x,e.y,e.a,24,1)}
};
})();
