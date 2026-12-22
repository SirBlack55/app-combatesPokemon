// Distorsión (roar-of-time) — como en Diamante y Perla: el Pokémon ruge y distorsiona el tiempo: el campo se tiñe de
// azul y aparecen anillos como esferas de reloj que giran al revés; luego suelta una explosión de energía temporal azul
// y plateada sobre el rival que lo engulle (luego necesita recargar: lo pone el motor).
(()=>{
const CARGA=.7,DUR=2.2;
CUSTOM['roar-of-time']={
 mv:{cu:'roar-of-time'},
 fallback:()=>({n:'Distorsión',key:'roar-of-time',p:150,cd:10,c:1,r:260,u:0,t:'dragon',cat:'spe',acc:90,sty:'orb',cu:'roar-of-time'}),
 start(m,tg,p){m.sc={id:'roar-of-time',t:0};nuevaFx('roar-of-time',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.3*s.t/CARGA:s.t<CARGA+.2?-.25:0;if(s.t>.2&&!s.rug){s.rug=1;onda(m.x,m.y,'#60a5fa',140)}return s.t>=CARGA+.4||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x;e.oy=A.y}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y;e.gx=t.x;e.gy=t.y}
  if(e.t<CARGA)shk=Math.max(shk,3);
  if(e.t>=CARGA&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.15;shk=Math.max(shk,20);imp(e.cx,e.cy,'dragon',2);destello(e.cx,e.cy,'#dbeafe',100);luz(e.gx,e.gy,'#3b82f6',240,.8);
   for(let i=0;i<30;i++){const a=R(0,7),v=R(150,420);pt({x:e.cx,y:e.cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,l:R(.5,1),c:['#fff','#93c5fd','#3b82f6','#cbd5e1'][i%4],s:R(3,6),g:1})}}},
 edraw(e){if(e.ox==null||e.cx==null)return;const v=e.t<CARGA?clamp01(e.t/.3)*.3:clamp01(1-(e.t-CARGA)/.9)*.3;
  if(v>0){cx.save();cx.globalAlpha=v;cx.fillStyle='#1e3a8a';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore()}
  if(e.t<CARGA+.3){const k=clamp01(e.t/CARGA),a=e.t<CARGA?1:1-(e.t-CARGA)/.3;for(let i=0;i<3;i++){const r=40+i*30,cxx=lerp(e.ox,e.cx,.5),cyy=lerp(e.oy,e.cy,.5)-40;cx.save();cx.globalAlpha=a*.7*k;cx.strokeStyle=i%2?'#bfdbfe':'#60a5fa';cx.lineWidth=3;cx.beginPath();cx.arc(cxx,cyy,r,0,7);cx.stroke();
    for(let j=0;j<12;j++){const an=j/12*PI*2;cx.beginPath();cx.moveTo(cxx+Math.cos(an)*(r-5),cyy+Math.sin(an)*(r-5));cx.lineTo(cxx+Math.cos(an)*r,cyy+Math.sin(an)*r);cx.stroke()}
    const h=-T*(3+i)*(i%2?-1:1);cx.lineWidth=4;cx.beginPath();cx.moveTo(cxx,cyy);cx.lineTo(cxx+Math.cos(h)*r*.8,cyy+Math.sin(h)*r*.8);cx.stroke();cx.restore()}
   aura(e.ox,e.oy,50*k,54*k,'#2563eb',.5*k)}
  if(e.ok){const u=(e.t-CARGA)/1.2;if(u<1){const r=suave(clamp01(u*3))*140;aura(e.cx,e.cy,r*1.1,r*.9,'#2563eb',.6*(1-u));aura(e.cx,e.cy,r*.7,r*.6,'#bfdbfe',.6*(1-u)*(1-u));glow(e.cx,e.cy,r*.4,'#fff',1-u);
   for(let i=0;i<3;i++){const q=clamp01(u*1.4-i*.15);elipse(e.cx,e.cy,20+q*180,i%2?'#e0e7ff':'#60a5fa',1-q,8*(1-q)+1,.6)}}}}
};
})();
