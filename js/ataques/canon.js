// Canon (round) — como en los juegos: el Pokémon canta y de su boca salen notas musicales de colores que suben y bajan
// en ondas, como un canon cantado en ronda, y caen sobre el rival en destellos.
(()=>{
const CARGA=.2,VIAJE=.5,DUR=1.4,COL=['#60a5fa','#f472b6','#facc15','#34d399','#c084fc'];
function nota(x,y,s,c,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.strokeStyle='#fff';cx.lineWidth=1.5;
 cx.beginPath();cx.ellipse(0,0,s*.55,s*.4,-.4,0,7);cx.fill();cx.stroke();cx.fillRect(s*.42,-s*1.5,s*.16,s*1.5);cx.beginPath();cx.moveTo(s*.58,-s*1.5);cx.quadraticCurveTo(s*1.2,-s*1.1,s*.9,-s*.6);cx.lineWidth=2;cx.strokeStyle=c;cx.stroke();cx.restore()}
CUSTOM['round']={
 mv:{cu:'round'},
 fallback:()=>({n:'Canon',key:'round',p:60,cd:3.2,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'orb',cu:'round'}),
 start(m,tg,p){m.sc={id:'round',t:0};nuevaFx('round',m,tg,{life:DUR,p,no:Array.from({length:8},(_,i)=>({d:i*.05,c:COL[i%5],f:R(0,6)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.tilt=Math.sin(s.t*8)*.1;m.z=Math.abs(Math.sin(s.t*7))*4;return s.t>=CARGA+.5||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}
  if(!e.ok&&e.t>=CARGA+VIAJE&&!t.dead){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'normal',1.1);for(let i=0;i<10;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(80,200),vy:Math.sin(a)*R(80,200),l:.5,c:COL[i%5],s:R(3,5),sh:'s',r:a,g:1})}}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t),bx=A.x+Math.cos(o.a)*18,by=A.y-8;
  for(const n of e.no){const q=(e.t-CARGA-n.d)/VIAJE;if(q<0||q>1.15)continue;const u=Math.min(1,q),x=lerp(bx,C.x,u),y=lerp(by,C.y,u)-Math.sin(u*PI*3+n.f)*22-Math.sin(u*PI)*20;nota(x,y,10,n.c,q<1?1:1-(q-1)/.15)}
  if(e.t<CARGA+.5){for(let i=0;i<2;i++){const q=(e.t*2+i/2)%1;elipse(bx,by,8+q*22,'#e0f2fe',(1-q)*.8,2,1)}}}
};
})();
