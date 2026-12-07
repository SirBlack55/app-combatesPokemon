// Psicocolmillo (psychic-fangs) — como en Sol y Luna: el Pokémon se lanza y unas fauces de energía psíquica (rosas y
// translúcidas, con colmillos brillantes) se cierran sobre el rival; al morder estallan en ondas psíquicas y cristales
// rotos (rompe Reflejo y Pantalla de Luz: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.26,VIAJE=.14,ABRE=.12,CIERRA=.07,DUR=1.4;
function mandibula(x,y,w,dir,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);
 const enc=()=>{cx.beginPath();cx.moveTo(-w/2,0);cx.quadraticCurveTo(0,dir*w*.42,w/2,0);cx.quadraticCurveTo(0,dir*w*.06,-w/2,0);cx.closePath()};
 cx.fillStyle='rgba(236,72,153,.55)';enc();cx.fill();cx.strokeStyle='#fbcfe8';cx.lineWidth=2.5;enc();cx.stroke();
 const n=7;for(let i=0;i<n;i++){const u=(i+.5)/n,bx=-w/2+w*u,by=dir*w*.06*4*u*(1-u),L=(i==1||i==n-2?22:12),hw=w/n*.42;
  cx.fillStyle='#fdf2f8';cx.strokeStyle='#db2777';cx.lineWidth=1.3;cx.beginPath();cx.moveTo(bx-hw,by);cx.lineTo(bx,by-dir*L);cx.lineTo(bx+hw,by);cx.closePath();cx.fill();cx.stroke()}
 cx.restore()}
CUSTOM['psychic-fangs']={
 mv:{cu:'psychic-fangs',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Psicocolmillo',key:'psychic-fangs',p:85,cd:4,c:1,r:300,u:0,tk:1,t:'psychic',cat:'phy',acc:100,sty:'bite',cu:'psychic-fangs',est:'contacto'}),
 start(m,tg,p){m.sc={id:'psychic-fangs',t:0,p};nuevaFx('psychic-fangs',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:ABRE+CIERRA+.3,rebote:0,sep:30,alGolpe(tg){s.mord={T0:T,tg}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const s=o.sc;if(s&&s.mord&&!e.M)e.M=s.mord;
  const M=e.M;if(M){const d=T-M.T0,t=M.tg;if(t&&!t.dead){const C=cen(t);M.x=C.x;M.y=C.y}
   if(d>=ABRE+CIERRA&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12}shk=Math.max(shk,12);imp(M.x,M.y,'psychic',1.5);destello(M.x,M.y,'#fce7f3',56);
    for(let i=0;i<16;i++){const a=R(0,7);pt({x:M.x,y:M.y,vx:Math.cos(a)*R(150,340),vy:Math.sin(a)*R(150,340),l:R(.4,.7),c:i%2?'#f9a8d4':'#e0f2fe',s:R(3,5),sh:'d',r:a,vr:R(-10,10),g:1})}
    o.kx=(o.kx||0)-Math.cos(o.a)*140;o.ky=(o.ky||0)-Math.sin(o.a)*60}}},
 edraw(e){const M=e.M;if(!M){if(e.t<CARGA+VIAJE){const C=cen(e.o);aura(C.x,C.y,36,40,'#ec4899',.35*clamp01(e.t/CARGA))}return}
  const d=T-M.T0,w=96;let ab;if(d<ABRE)ab=lerp(10,50,suave(d/ABRE));else if(d<ABRE+CIERRA){const u=(d-ABRE)/CIERRA;ab=lerp(50,4,u*u)}else ab=4;
  const a=d<.05?d/.05:d>ABRE+CIERRA+.12?1-(d-ABRE-CIERRA-.12)/.25:1;if(a<=0)return;aura(M.x,M.y,w*.7,w*.55,'#db2777',.4*a);
  mandibula(M.x,M.y-ab,w,1,a);mandibula(M.x,M.y+ab,w,-1,a);
  if(d>=ABRE+CIERRA){const u=(d-ABRE-CIERRA)/.4;if(u<1)for(let i=0;i<3;i++){const q=clamp01(u*1.5-i*.15);elipse(M.x,M.y,12+q*70,i%2?'#fbcfe8':'#ec4899',1-q,5*(1-q)+1,.8)}}}
};
})();
