// Viento Hielo (icy-wind) — como en los juegos: el Pokémon sopla un viento helado: una ráfaga en abanico de aire azul
// claro con copos de nieve y escarcha que barre hacia el rival (los dos rivales en 2v2) y lo deja cubierto de escarcha.
// La bajada de Velocidad la enseñan las flechas automáticas de _fx.js.
(()=>{
const CARGA=.2,VIAJE=.45,DUR=1.4;
function copo(x,y,s,rot,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.strokeStyle='#f0f9ff';cx.lineWidth=1.6;cx.lineCap='round';
 for(let i=0;i<3;i++){cx.rotate(PI/3);cx.beginPath();cx.moveTo(-s,0);cx.lineTo(s,0);cx.moveTo(s*.55,0);cx.lineTo(s*.8,-s*.25);cx.moveTo(s*.55,0);cx.lineTo(s*.8,s*.25);cx.stroke()}cx.restore()}
CUSTOM['icy-wind']={
 mv:{cu:'icy-wind',est:'area'},
 fallback:()=>({n:'Viento Hielo',key:'icy-wind',p:55,cd:3.2,c:1,r:260,u:0,t:'ice',cat:'spe',acc:95,sty:'storm',cu:'icy-wind'}),
 start(m,tg,p){m.sc={id:'icy-wind',t:0};nuevaFx('icy-wind',m,tg,{life:DUR,p,co:Array.from({length:22},()=>({d:R(0,.25),w:R(-1,1),s:R(4,8),r:R(0,6),v:R(.85,1.15)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.25*s.t/CARGA:0;return s.t>=CARGA+.35||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}const A=cen(o),C=cen(t);e.A={x:A.x+Math.cos(o.a)*16,y:A.y};if(!t.dead)e.C=C;
  if(e.t>CARGA&&e.t<CARGA+VIAJE&&Math.random()<.8){const u=R(0,(e.t-CARGA)/VIAJE),an=Math.atan2(e.C.y-e.A.y,e.C.x-e.A.x)+R(-.3,.3);pt({x:lerp(e.A.x,e.C.x,u),y:lerp(e.A.y,e.C.y,u),vx:Math.cos(an)*200,vy:Math.sin(an)*200,l:.4,c:'#e0f2fe',s:R(1.5,3),g:1})}
  if(!e.ok&&e.t>=CARGA+VIAJE*.85&&!t.dead){e.ok=1;golpe(t,o,e.p);t.flash=.1;imp(C.x,C.y,'ice',1.1)}},
 edraw(e){if(!e.A||!e.C||e.t<CARGA)return;const A=e.A,C=e.C,an=Math.atan2(C.y-A.y,C.x-A.x),L=Math.hypot(C.x-A.x,C.y-A.y),nx=-Math.sin(an),ny=Math.cos(an),f=e.t<CARGA+VIAJE+.3?1:clamp01(1-(e.t-CARGA-VIAJE-.3)/.3);if(f<=0)return;
  const k=clamp01((e.t-CARGA)/VIAJE);
  // ráfaga en abanico: franjas de viento azul claro
  cx.save();cx.lineCap='round';for(let i=0;i<5;i++){const off=(i-2)*(10+18*k),q=(T*3+i*.23)%1;cx.globalAlpha=.55*f;cx.strokeStyle=i%2?'#bae6fd':'#f0f9ff';cx.lineWidth=4;cx.beginPath();
   for(let j=0;j<=12;j++){const u=j/12*k,w=off*u+Math.sin(u*10+T*12+i)*5;cx.lineTo(A.x+Math.cos(an)*L*u+nx*w,A.y+Math.sin(an)*L*u+ny*w)}cx.stroke()}cx.restore();
  for(const c of e.co){const u=clamp01((e.t-CARGA-c.d)/VIAJE*c.v);if(u<=0||u>=1)continue;const w=c.w*u*40+Math.sin(u*8+c.r)*6;copo(A.x+Math.cos(an)*L*u+nx*w,A.y+Math.sin(an)*L*u+ny*w,c.s,c.r+T*4,f)}
  // escarcha sobre el rival
  if(e.ok){const u=clamp01((e.t-CARGA-VIAJE)/.8);aura(C.x,C.y,40,46,'#bae6fd',.5*(1-u));for(let i=0;i<4;i++)copo(C.x+Math.cos(i*1.6+T)*24,C.y+Math.sin(i*1.6+T)*26,5,i,1-u)}}
};
})();
