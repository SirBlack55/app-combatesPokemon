// Martillo Hielo (ice-hammer) — como en Sol y Luna: el Pokémon se lanza, alza el puño envuelto en un bloque de hielo
// como un martillo y lo deja caer sobre el rival: el bloque baja desde arriba y se hace añicos en esquirlas y escarcha
// (después el usuario va más lento: baja su Velocidad, las flechas salen solas). Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.12,CAE=.18,DUR=1.6;
CUSTOM['ice-hammer']={
 mv:{cu:'ice-hammer',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Martillo Hielo',key:'ice-hammer',p:100,cd:4.5,c:1,r:300,u:0,tk:1,t:'ice',cat:'phy',acc:90,sty:'punch',cu:'ice-hammer',est:'contacto'}),
 start(m,tg,p){m.sc={id:'ice-hammer',t:0,p};nuevaFx('ice-hammer',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:CAE+.35,rebote:.5,sep:30,alGolpe(tg){s.ma={T0:T,tg,x:tg.x,y:tg.y}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){if(e.ok&&!e.des&&e.M&&e.M.tg){e.des=1;e.M.tg.sqz=0}e.life=0;return}const s=o.sc;if(s&&s.ma&&!e.M)e.M=s.ma;const M=e.M;if(!M)return;const t=M.tg;if(t&&!t.dead){const C=cen(t);M.cx=C.x;M.cy=C.y;M.x=t.x;M.y=t.y}
  if(T-M.T0>=CAE&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.14;t.sqz=.35;imp(M.cx,M.cy,'ice',1.7)}shk=Math.max(shk,15);destello(M.cx,M.cy,'#e0f2fe',60);
   for(let i=0;i<22;i++){const a=R(0,7),v=R(150,360);pt({x:M.cx,y:M.cy-10,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,gy:600,l:R(.4,.8),c:i%2?'#bae6fd':'#fff',s:R(3,7),sh:'d',r:a,vr:R(-12,12)})}}
  if(e.ok&&t&&!t.dead&&!e.des&&T-M.T0>CAE+.25){e.des=1;t.sqz=0}},
 esuelo(e){const M=e.M;if(!M||!e.ok)return;const u=clamp01((T-M.T0-CAE)/1.1);cx.save();cx.globalAlpha=.6*(1-u);cx.fillStyle='#e0f2fe';cx.beginPath();cx.ellipse(M.x,M.y+4,60,22,0,0,7);cx.fill();cx.restore();elipse(M.x,M.y+4,20+u*90,'#bae6fd',1-u,5*(1-u)+1,.4)},
 edraw(e){const M=e.M;if(!M||M.cx==null)return;const d=T-M.T0;
  if(d<CAE+.06){const u=clamp01(d/CAE),y=lerp(M.cy-160,M.cy-24,u*u),a=d<CAE?1:1-(d-CAE)/.06;cx.save();cx.globalAlpha=a*.4;cx.fillStyle='#bae6fd';for(let i=1;i<4;i++)cx.fillRect(M.cx-22+i*2,y-26-i*18,44-i*4,14);cx.restore();
   cx.save();cx.globalAlpha=a;const g=cx.createLinearGradient(M.cx-30,y-30,M.cx+30,y+24);g.addColorStop(0,'#f0f9ff');g.addColorStop(.5,'#7dd3fc');g.addColorStop(1,'#0284c7');cx.fillStyle=g;cx.strokeStyle='#e0f2fe';cx.lineWidth=2;cx.beginPath();cx.moveTo(M.cx-28,y-28);cx.lineTo(M.cx+24,y-32);cx.lineTo(M.cx+30,y+18);cx.lineTo(M.cx-24,y+24);cx.closePath();cx.fill();cx.stroke();
   cx.globalAlpha=a*.7;cx.strokeStyle='#fff';cx.beginPath();cx.moveTo(M.cx-18,y-20);cx.lineTo(M.cx-6,y+14);cx.stroke();cx.restore()}
  if(d>=CAE){const u=(d-CAE)/.5;if(u<1){estrella4(M.cx,M.cy-10,74*(1-u*.4),'#fff',1-u,u);for(let i=0;i<4;i++){const an=i/4*PI*2+.4;estrella4(M.cx+Math.cos(an)*(24+u*50),M.cy-10+Math.sin(an)*(24+u*40),12*(1-u),'#e0f2fe',1-u,an)}}}}
};
})();
