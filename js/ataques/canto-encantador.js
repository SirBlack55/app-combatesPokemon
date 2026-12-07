// Canto Encantador (alluring-voice) — como en Escarlata y Púrpura: el Pokémon canta con una voz preciosa; salen ondas de
// sonido rosas en forma de corazón y notas musicales brillantes que flotan hasta el rival y lo envuelven en destellos.
// (Si el rival subió alguna característica este turno se queda confuso: lo pone el motor.)
(()=>{
const CARGA=.2,VIAJE=.42,N=4,SEP=.1,DUR=1.4;
function nota(x,y,s,c,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.strokeStyle='#fff';cx.lineWidth=1.5;
 cx.beginPath();cx.ellipse(0,0,s*.55,s*.4,-.4,0,7);cx.fill();cx.stroke();cx.fillRect(s*.42,-s*1.5,s*.16,s*1.5);cx.beginPath();cx.moveTo(s*.58,-s*1.5);cx.quadraticCurveTo(s*1.2,-s*1.1,s*.9,-s*.6);cx.lineWidth=2;cx.strokeStyle=c;cx.stroke();cx.restore()}
function corazonOnda(x,y,s,an,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an+PI/2);cx.globalAlpha=clamp01(a);cx.lineCap='round';
 for(const [lw,c] of [[6,'rgba(219,39,119,.45)'],[2.5,'#fbcfe8'],[1,'#fff']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(0,s*.35);cx.bezierCurveTo(-s*1.1,-s*.3,-s*.5,-s*1.05,0,-s*.45);cx.bezierCurveTo(s*.5,-s*1.05,s*1.1,-s*.3,0,s*.35);cx.stroke()}cx.restore()}
CUSTOM['alluring-voice']={
 mv:{cu:'alluring-voice'},
 fallback:()=>({n:'Canto Encantador',key:'alluring-voice',p:80,cd:3.9,c:1,r:260,u:0,t:'fairy',cat:'spe',acc:100,sty:'orb',cu:'alluring-voice'}),
 start(m,tg,p){m.sc={id:'alluring-voice',t:0};nuevaFx('alluring-voice',m,tg,{life:DUR,p,no:Array.from({length:6},(_,i)=>({d:i*.07,w:R(-1,1),c:['#f472b6','#c084fc','#fb7185'][i%3]}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.tilt=Math.sin(s.t*8)*.08;m.z=Math.abs(Math.sin(s.t*7))*4;return s.t>=CARGA+N*SEP+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}
  if(!e.ok&&e.t>=CARGA+VIAJE&&!t.dead){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'fairy',1.2);destello(C.x,C.y,'#fce7f3',44);
   for(let i=0;i<14;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(80,200),vy:Math.sin(a)*R(80,200)-40,l:.6,c:i%2?'#f9a8d4':'#fff',s:R(3,5),sh:'s',r:a,g:1})}}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t),an=Math.atan2(C.y-A.y,C.x-A.x),bx=A.x+Math.cos(an)*18,by=A.y-6,nx=-Math.sin(an),ny=Math.cos(an);
  for(let k=0;k<N;k++){const q=(e.t-CARGA-k*SEP)/VIAJE;if(q<0||q>1.15)continue;const u=Math.min(1,q),a=q<1?1:1-(q-1)/.15;corazonOnda(lerp(bx,C.x,u),lerp(by,C.y,u),12+u*10,an,a)}
  for(const n of e.no){const q=(e.t-CARGA-n.d)/(VIAJE+.1);if(q<0||q>1.2)continue;const u=Math.min(1,q),w=Math.sin(u*PI)*n.w*34+Math.sin(u*12)*5;nota(lerp(bx,C.x,u)+nx*w,lerp(by,C.y,u)+ny*w-Math.sin(u*PI)*20,9,n.c,q<1?1:1-(q-1)/.2)}
  if(e.t<CARGA+N*SEP+.2)glow(bx,by,14,'#fbcfe8',.6)}
};
})();
