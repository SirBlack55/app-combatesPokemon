// Al Ataque (attack-order) — como en Diamante y Perla: el Pokémon da la orden y de su panal sale un enjambre de abejas
// pequeñas (amarillas y negras, con alitas que zumban) que vuelan en nube hasta el rival y lo pican por todas partes con
// destellos (alta probabilidad de crítico: lo pone el motor).
(()=>{
const CARGA=.25,VIAJE=.5,PICAN=.45,DUR=1.8,N=12;
function abeja(x,y,an,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.scale(1.7,1.7);cx.globalAlpha=clamp01(a);const fl=Math.sin(T*60)*.5+.5;
 cx.fillStyle='rgba(224,242,254,.8)';cx.beginPath();cx.ellipse(-1,-4,3,4.5*fl+1,-.4,0,7);cx.fill();cx.beginPath();cx.ellipse(-1,4,3,4.5*fl+1,.4,0,7);cx.fill();
 cx.fillStyle='#facc15';cx.beginPath();cx.ellipse(0,0,6,3.6,0,0,7);cx.fill();cx.fillStyle='#1c1917';cx.fillRect(-2,-3.4,1.6,6.8);cx.fillRect(1.4,-3.4,1.6,6.8);cx.beginPath();cx.moveTo(-6,0);cx.lineTo(-9,0);cx.lineWidth=1.2;cx.strokeStyle='#1c1917';cx.stroke();cx.restore()}
CUSTOM['attack-order']={
 mv:{cu:'attack-order',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Al Ataque',key:'attack-order',p:90,cd:4.2,c:1,r:260,u:0,t:'bug',cat:'phy',acc:100,sty:'orb',cu:'attack-order'}),
 start(m,tg,p){m.sc={id:'attack-order',t:0};nuevaFx('attack-order',m,tg,{life:DUR,p,ab:Array.from({length:N},()=>({d:R(0,.2),ox:R(-26,26),oy:R(-20,20),f:R(0,6),w:R(10,24)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.tilt=s.t<CARGA?.2:0;return s.t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x;e.oy=A.y}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}
  const ll=CARGA+VIAJE+.2;if(e.t>=ll&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.1;shk=Math.max(shk,8);imp(e.cx,e.cy,'bug',1.3)}
  if(e.t>CARGA+VIAJE&&e.t<ll+PICAN&&Math.random()<.4){pt({x:e.cx+R(-24,24),y:e.cy+R(-24,24),vx:0,vy:0,l:.15,c:'#fef9c3',s:R(3,5),sh:'s',r:R(0,7)});if(!t.dead&&Math.random()<.3)t.flash=.03}},
 edraw(e){if(e.ox==null||e.cx==null||e.t<CARGA*.4)return;
  for(const b of e.ab){const q=(e.t-CARGA-b.d)/VIAJE;let x,y,an,a=1;
   if(q<0){const k=clamp01(e.t/CARGA);x=e.ox+b.ox*.5*k;y=e.oy-20+b.oy*.4*k;an=T*8+b.f;a=k}
   else if(q<1){x=lerp(e.ox,e.cx,q)+b.ox*(1-q*.3)+Math.sin(T*16+b.f)*6;y=lerp(e.oy-20,e.cy,q)+b.oy*(1-q*.3)-Math.sin(q*PI)*30+Math.cos(T*14+b.f)*6;an=Math.atan2(e.cy-e.oy,e.cx-e.ox)}
   else{const w=q-1;x=e.cx+Math.cos(T*10+b.f)*b.w;y=e.cy+Math.sin(T*12+b.f)*b.w*.8;an=T*10+b.f;a=clamp01(1-(e.t-(DUR-.4))/.4)}
   abeja(x,y,an,a)}}
};
})();
