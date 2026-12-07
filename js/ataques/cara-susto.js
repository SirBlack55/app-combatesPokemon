// Cara Susto (scary-face) — como en los juegos: sobre el Pokémon aparece una cara enorme y terrorífica hecha de sombra
// (ojos rojos rasgados y una sonrisa de dientes afilados) que se abalanza sobre el rival y se le queda encima; el rival
// tiembla, suda y pega un respingo. La bajada de Velocidad la enseñan las flechas automáticas de _fx.js.
(()=>{
const DUR=1.4,SALE=.25,VA=.55,QUEDA=.95;
function cara(x,y,s,a){if(a<=0)return;aura(x,y,70*s,64*s,'#1e1b4b',.55*a);cx.save();cx.translate(x,y);cx.scale(s,s);cx.globalAlpha=clamp01(a);
 // cabeza de sombra con picos arriba
 cx.fillStyle='#0f0a1e';cx.beginPath();cx.moveTo(-46,10);for(let i=0;i<=8;i++){const u=i/8,px=-46+92*u,py=-30-(i%2?18:4)*Math.sin(u*PI+.3)+Math.sin(T*8+i)*2;cx.lineTo(px,py)}cx.lineTo(46,10);cx.quadraticCurveTo(40,48,0,52);cx.quadraticCurveTo(-40,48,-46,10);cx.closePath();cx.fill();
 cx.strokeStyle='#4c1d95';cx.lineWidth=3;cx.stroke();
 // ojos rojos rasgados
 for(const sg of[-1,1]){cx.save();cx.scale(sg,1);cx.fillStyle='#dc2626';cx.beginPath();cx.moveTo(8,-6);cx.lineTo(34,-18);cx.lineTo(28,0);cx.closePath();cx.fill();cx.fillStyle='#fde047';cx.beginPath();cx.moveTo(16,-8);cx.lineTo(28,-13);cx.lineTo(25,-5);cx.closePath();cx.fill();cx.restore()}
 // sonrisa de dientes afilados
 cx.fillStyle='#450a0a';cx.beginPath();cx.moveTo(-30,14);cx.quadraticCurveTo(0,44,30,14);cx.quadraticCurveTo(0,26,-30,14);cx.closePath();cx.fill();
 cx.fillStyle='#f8fafc';for(let i=0;i<7;i++){const u=(i+.5)/7,px=-28+56*u,py=14+Math.sin(u*PI)*11;cx.beginPath();cx.moveTo(px-4,py-2);cx.lineTo(px,py+7);cx.lineTo(px+4,py-2);cx.closePath();cx.fill()}
 cx.restore();for(const sg of[-1,1])glow(x+sg*22*s,y-10*s,12*s,'#ef4444',.7*a)}
CUSTOM['scary-face']={
 mv:{cu:'scary-face'},
 fallback:()=>({n:'Cara Susto',key:'scary-face',p:0,cd:9,c:1,r:320,u:0,t:'normal',cat:'sta',ef:{o:{spe:-2},d:'Rival: −2 Velocidad'},acc:100,cu:'scary-face'}),
 visual(m,tg){m.sc={id:'scary-face',t:0};nuevaFx('scary-face',m,tg,{life:DUR})},
 start(){},
 run(m,dt,s){if(m.tg&&s.t<.1)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*12);m.sqz=s.t<SALE?.25*s.t/SALE:0;return s.t>=.8||m.dead},
 eup(e,dt){const t=e.tg;e.t+=dt;e.life=DUR-e.t;if(e.o.dead||!t||t.dead){e.life=0;return}
  if(e.t>VA&&e.t<QUEDA+.2){t.x+=Math.sin(e.t*130)*.8;dim=Math.max(dim,.3);if(!e.ok){e.ok=1;shk=Math.max(shk,5);t.flash=.08}}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t);let x,y,s,a=1;
  if(e.t<SALE){const k=suave(e.t/SALE);x=A.x;y=A.y-40;s=.4+.5*k;a=k}
  else if(e.t<VA){const k=suave((e.t-SALE)/(VA-SALE));x=lerp(A.x,C.x,k);y=lerp(A.y-40,C.y-64,k);s=.9+.4*k}
  else{x=C.x+Math.sin(T*30)*2;y=C.y-64;s=1.3+.05*Math.sin(T*12);a=e.t<QUEDA?1:clamp01(1-(e.t-QUEDA)/.3)}
  cara(x,y,s,a);
  // gota de sudor y respingo del rival
  if(e.t>VA&&e.t<QUEDA+.3){const f=clamp01(1-(e.t-QUEDA)/.3);cx.save();cx.globalAlpha=f;cx.fillStyle='#7dd3fc';cx.strokeStyle='#0369a1';cx.lineWidth=1.5;const dx=C.x+24,dy=C.y-14+((e.t-VA)*30%14);
   cx.beginPath();cx.moveTo(dx,dy-9);cx.quadraticCurveTo(dx+7,dy+2,dx,dy+5);cx.quadraticCurveTo(dx-7,dy+2,dx,dy-9);cx.fill();cx.stroke();
   cx.strokeStyle='#fff';cx.lineWidth=3;cx.lineCap='round';for(let i=0;i<3;i++){const b=-PI/2+(i-1)*.55;cx.beginPath();cx.moveTo(C.x+Math.cos(b)*32,C.y+Math.sin(b)*32);cx.lineTo(C.x+Math.cos(b)*44,C.y+Math.sin(b)*44);cx.stroke()}cx.restore()}}
};
})();
