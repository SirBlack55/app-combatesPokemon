// Disparo Demora (string-shot) — como en los juegos: el Pokémon escupe hilos de seda blanca que vuelan ondulando hasta
// el rival (los dos rivales en 2v2) y se le enrollan alrededor del cuerpo, dejándolo atado un momento. La bajada de
// Velocidad la enseñan las flechas automáticas de _fx.js.
(()=>{
const VIAJE=.26,DUR=1.5,NH=3;
CUSTOM['string-shot']={
 mv:{cu:'string-shot'},
 fallback:()=>({n:'Disparo Demora',key:'string-shot',p:0,cd:9,c:1,r:320,u:0,t:'bug',cat:'sta',ef:{o:{spe:-2},d:'Rival: −2 Velocidad'},acc:95,cu:'string-shot'}),
 visual(m,tg){m.sc={id:'string-shot',t:0};const L=(typeof dob==='function'&&dob()&&typeof rivalesDe==='function')?rivalesDe(m):[tg];
  for(const t of L.filter(Boolean))nuevaFx('string-shot',m,t,{life:DUR,sem:R(0,9)})},
 start(){},
 run(m,dt,s){if(m.tg&&s.t<.1)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*12);m.sqz=s.t<.12?.3:s.t<.35?.1:0;return s.t>=.55||m.dead},
 eup(e,dt){const t=e.tg;e.t+=dt;e.life=DUR-e.t;if(e.o.dead||!t||t.dead){e.life=0;return}if(e.t>VIAJE&&e.t<VIAJE+.5)t.x+=Math.sin(e.t*90)*.4},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t),an=Math.atan2(C.y-A.y,C.x-A.x),bx=A.x+Math.cos(an)*18,by=A.y-4,nx=-Math.sin(an),ny=Math.cos(an);
  const f=e.t<1.05?1:clamp01(1-(e.t-1.05)/.4);if(f<=0)return;cx.save();cx.lineCap='round';cx.lineJoin='round';
  // hilos que vuelan ondulando
  for(let j=0;j<NH;j++){const k=clamp01((e.t-j*.04)/VIAJE),L=Math.hypot(C.x-bx,C.y-by);if(k<=0)continue;
   for(const [lw,c,al] of [[3.2,'rgba(100,116,139,.45)',1],[1.6,'#f8fafc',1]]){cx.globalAlpha=al*f*(e.t>VIAJE+.35?.6:1);cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();
    for(let i=0;i<=20;i++){const u=i/20*k,w=Math.sin(u*PI)*(j-1)*12+Math.sin(u*L*.08+e.t*30+j*2+e.sem)*3*(1-u);cx.lineTo(lerp(bx,C.x,u)+nx*w,lerp(by,C.y,u)+ny*w)}cx.stroke()}}
  // vueltas de seda alrededor del rival
  if(e.t>VIAJE){const w=clamp01((e.t-VIAJE)/.3);for(let i=0;i<4;i++){const y=C.y-20+i*13,rx=24-Math.abs(i-1.5)*3,q=clamp01(w*4-i);if(q<=0)continue;
    for(const [lw,c] of [[4,'rgba(100,116,139,.4)'],[2,'#f8fafc']]){cx.globalAlpha=f;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.ellipse(C.x,y,rx,6,-.15,0,PI*2*q);cx.stroke()}}}
  cx.restore()}
};
})();
