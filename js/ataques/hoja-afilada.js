// Hoja Afilada (razor-leaf) — como en los juegos y el anime: las hojas brotan alrededor del Pokémon y giran en un anillo
// cada vez más rápido; de golpe salen disparadas una tras otra en abanico, cortando el aire, y cada una abre un tajo
// verde en el rival al atravesarlo (crítico fácil y, en 2v2, a los dos rivales: lo pone el motor). La primera es
// proyectil (puede chocar).
(()=>{
const CARGA=.5,VEL=700,N=9,CAD=.045;
function hoja(x,y,an,s,a){cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);const g=cx.createLinearGradient(0,-s*.5,0,s*.5);g.addColorStop(0,'#bbf7d0');g.addColorStop(.45,'#22c55e');g.addColorStop(1,'#14532d');cx.fillStyle=g;cx.strokeStyle='#052e16';cx.lineWidth=1.4;
 cx.beginPath();cx.moveTo(s*1.25,0);cx.quadraticCurveTo(s*.2,-s*.72,-s,0);cx.quadraticCurveTo(s*.2,s*.72,s*1.25,0);cx.closePath();cx.fill();cx.stroke();
 cx.strokeStyle='#dcfce7';cx.lineWidth=1.1;cx.beginPath();cx.moveTo(-s*1.25,0);cx.lineTo(s*.95,0);for(const q of [-.35,.05,.45]){cx.moveTo(q*s,0);cx.lineTo((q+.24)*s,-s*.24);cx.moveTo(q*s,0);cx.lineTo((q+.24)*s,s*.24)}cx.stroke();cx.restore()}
CUSTOM['razor-leaf']={
 mv:{cu:'razor-leaf',r:270,tk:0,est:'distancia'},
 fallback:()=>({n:'Hoja Afilada',key:'razor-leaf',p:55,cd:3.1,c:1,r:270,u:0,tk:0,t:'leaf',cat:'phy',acc:95,sty:'orb',cu:'razor-leaf',est:'distancia'}),
 start(m,tg,p){m.sc={id:'razor-leaf',t:0};nuevaFx('razor-leaf',m,tg,{life:4,p,dm:p.p,H:Array.from({length:N},(_,i)=>({f:0,d:i*CAD,b:i/N*PI*2,ab:(i%2?1:-1)*(.25+(i%3)*.2),s:R(11,14)})),co:[]})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.22*s.t/CARGA:s.t<CARGA+.12?-.16:0;m.z=s.t<CARGA?0:Math.max(0,Math.sin((s.t-CARGA)/.3*PI))*10;return s.t>=CARGA+N*CAD+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let viv=0,pri=null;
  for(const h of e.H){if(h.f===0){viv++;if(o.dead){h.f=3;continue}const C=cen(o),k=suave(e.t/.3),w=e.t*(5+e.t*16)+h.b;h.x=C.x+Math.cos(w)*44*k;h.y=C.y+8+Math.sin(w)*17*k-k*4;h.an=w+PI/2;h.z=Math.sin(w);
    if(Math.random()<.05)pt({x:h.x,y:h.y,vx:R(-20,20),vy:R(-30,10),l:.4,c:'#86efac',s:2.5,g:1});
    if(e.t>=CARGA+h.d){const d=t?cen(t):{x:C.x+Math.cos(o.a)*200,y:C.y};h.f=1;h.an=Math.atan2(d.y-h.y,d.x-h.x)+h.ab}continue}
   if(h.f===1){viv++;if(t&&!t.dead&&!h.da){const C=cen(t);h.an=turn(h.an,Math.atan2(C.y-h.y,C.x-h.x),dt*(5+(e.t-CARGA)*14))}
    h.x+=Math.cos(h.an)*VEL*dt;h.y+=Math.sin(h.an)*VEL*dt;if(!pri&&!h.da)pri=h;
    if(t&&!t.dead&&!h.da){const C=cen(t);if(Math.hypot(C.x-h.x,C.y-h.y)<26){h.da=1;h.v=.16;e.co.push({x:C.x+R(-12,12),y:C.y+R(-14,14),an:h.an+R(-.5,.5),T0:T});t.flash=.05;shk=Math.max(shk,5);if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);shk=Math.max(shk,8)}
      for(let i=0;i<3;i++){const a=h.an+R(-.8,.8);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(90,240),vy:Math.sin(a)*R(90,240),gy:160,l:.6,c:i%2?'#4ade80':'#15803d',s:R(3,5),sh:'l',r:a,vr:R(-9,9)})}}}
    if(h.da&&(h.v-=dt)<=0)h.f=3;if(h.x<-60||h.x>AW+60||h.y<-90||h.y>AH+60)h.f=3}}
  e.co=e.co.filter(c=>T-c.T0<.32);e.bola=pri&&!e.ok?{x:pri.x,y:pri.y+34}:null;e.life=viv||e.co.length?3:0},
 esuelo(e){if(e.t<CARGA+.2&&!e.o.dead){const k=clamp01(e.t/.2)*clamp01((CARGA+.2-e.t)/.2);aura(e.o.x,e.o.y+4,58,24,'#22c55e',.45*k);cx.save();cx.globalAlpha=.7*k;cx.strokeStyle='#bbf7d0';cx.lineWidth=2;for(let i=0;i<3;i++){const an=e.t*(6+e.t*14)+i*2.1;cx.beginPath();cx.ellipse(e.o.x,e.o.y+4,50,20,0,an,an+1.3);cx.stroke()}cx.restore()}},
 edraw(e){for(const h of e.H){if(h.x==null||h.f===3)continue;if(h.f===1){cx.save();cx.lineCap='round';for(const [lw,c,a] of [[7,'#16a34a',.3],[2.5,'#dcfce7',.75]]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(h.x-Math.cos(h.an)*10,h.y-Math.sin(h.an)*10);cx.lineTo(h.x-Math.cos(h.an)*52,h.y-Math.sin(h.an)*52);cx.stroke()}cx.restore()}
   hoja(h.x,h.y,h.an,h.s*(h.f===0?.75+.2*h.z:1),clamp01(e.t/.15))}
  for(const c of e.co){const u=(T-c.T0)/.32,L=46*suave(u*4),w=5*(1-u);cx.save();cx.translate(c.x,c.y);cx.rotate(c.an);for(const [k,col] of [[2,'#16a34a'],[1,'#f0fdf4']]){cx.globalAlpha=(1-u)*(k===2?.75:1);cx.fillStyle=col;cx.beginPath();cx.moveTo(-L,0);cx.quadraticCurveTo(0,-w*k,L,0);cx.quadraticCurveTo(0,w*k,-L,0);cx.fill()}cx.restore()}}
};
})();
