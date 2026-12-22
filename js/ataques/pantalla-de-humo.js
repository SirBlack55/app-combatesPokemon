// Pantalla de Humo (smokescreen) — como en los juegos: el Pokémon suelta una bola de humo negro que vuela hasta el rival
// y revienta en una nube espesa de humo gris oscuro que lo tapa durante un momento; el rival tose (baja su Precisión:
// las flechas salen solas).
(()=>{
const CARGA=.2,VIAJE=.35,DUR=2.2;
CUSTOM['smokescreen']={
 mv:{cu:'smokescreen'},
 fallback:()=>({n:'Pantalla de Humo',key:'smokescreen',p:0,cd:9,c:1,r:320,u:0,t:'normal',cat:'sta',ef:{o:{acc:-1},d:'Rival: −1 Precisión'},acc:100,cu:'smokescreen'}),
 visual(m,tg){m.sc={id:'smokescreen',t:0};nuevaFx('smokescreen',m,tg,{life:DUR,nu:Array.from({length:9},()=>({dx:R(-40,40),dy:R(-36,14),r:R(18,30),f:R(0,6)}))})},
 start(){},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.25:0;return s.t>=CARGA+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t){e.life=0;return}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}if(e.cx==null){e.life=0;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const A=cen(o);e.x0=A.x+Math.cos(o.a)*18;e.y0=A.y-4;return}
  const u=clamp01((e.t-CARGA)/VIAJE);e.x=lerp(e.x0,e.cx,u);e.y=lerp(e.y0,e.cy,u)-Math.sin(u*PI)*40;if(!e.ok&&Math.random()<.7)pt({x:e.x,y:e.y,vx:R(-20,20),vy:R(-30,0),l:.5,c:'#44403c',s:R(4,7)});
  if(u>=1&&!e.ok){e.ok=1;humo(e.cx,e.cy,'#292524',8,26);if(!t.dead)t.flash=.06}
  if(e.ok&&!t.dead&&e.t<CARGA+VIAJE+1.2)t.x+=Math.sin(e.t*50)*.3},
 edraw(e){if(e.t<CARGA||e.x==null)return;if(!e.ok){glow(e.x,e.y,9,'#1c1917',1);glow(e.x,e.y,5,'#57534e',.8);return}
  const d=e.t-CARGA-VIAJE,k=suave(clamp01(d/.25)),a=clamp01((DUR-CARGA-VIAJE-d)/.8);
  cx.save();for(const n of e.nu){cx.globalAlpha=.85*a;const r=n.r*k*(1+.1*Math.sin(T*2+n.f)),x=e.cx+n.dx*k+Math.sin(T+n.f)*4,y=e.cy+n.dy*k-d*8;const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(41,37,36,.95)');g.addColorStop(.7,'rgba(68,64,60,.7)');g.addColorStop(1,'rgba(87,83,78,0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}cx.restore()}
};
})();
