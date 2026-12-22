// Pulso Noche (night-daze) — como en Blanco y Negro: el Pokémon libera una onda de oscuridad: el cielo se tiñe de rojo
// sangre y negro un instante y desde él sale una onda expansiva negra y carmesí que barre hasta el rival y lo envuelve
// (puede bajar su Precisión: lo pone el motor).
(()=>{
const CARGA=.35,VIAJE=.35,DUR=1.6;
CUSTOM['night-daze']={
 mv:{cu:'night-daze'},
 fallback:()=>({n:'Pulso Noche',key:'night-daze',p:85,cd:4,c:1,r:260,u:0,t:'dark',cat:'spe',acc:95,sty:'storm',cu:'night-daze'}),
 start(m,tg,p){m.sc={id:'night-daze',t:0};nuevaFx('night-daze',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.3*s.t/CARGA:s.t<CARGA+.1?-.2:0;return s.t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x;e.oy=A.y}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}
  if(e.t>=CARGA&&!e.sal){e.sal=1;shk=Math.max(shk,8)}
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.12;shk=Math.max(shk,10);imp(e.cx,e.cy,'dark',1.5)}},
 edraw(e){if(e.ox==null||e.cx==null)return;
  // el cielo se tiñe de rojo y negro
  const v=e.t<CARGA?clamp01(e.t/CARGA)*.35:clamp01(1-(e.t-CARGA-VIAJE)/.6)*.35;if(v>0){cx.save();cx.globalAlpha=v;const g=cx.createRadialGradient(e.ox,e.oy,20,e.ox,e.oy,700);g.addColorStop(0,'rgba(127,29,29,.9)');g.addColorStop(1,'rgba(10,5,15,1)');cx.fillStyle=g;cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore()}
  if(e.t<CARGA){const k=e.t/CARGA;aura(e.ox,e.oy,40+k*20,44+k*20,'#7f1d1d',.6*k);glow(e.ox,e.oy,14*k,'#0f0a1e',k);return}
  const D=Math.hypot(e.cx-e.ox,e.cy-e.oy)+40,u=(e.t-CARGA)/(VIAJE+.4);if(u>=1)return;
  for(let i=0;i<3;i++){const q=clamp01(u*1.2-i*.1),r=q*D;cx.save();cx.globalAlpha=(1-q)*.9;cx.strokeStyle=i==1?'#dc2626':'#0f0a1e';cx.lineWidth=14*(1-q)+3;cx.beginPath();cx.ellipse(e.ox,e.oy,r,r*.6,0,0,7);cx.stroke();cx.restore()}
  if(e.ok){const w=(e.t-CARGA-VIAJE)/.6;if(w<1){aura(e.cx,e.cy,50,54,'#450a0a',.6*(1-w));aura(e.cx,e.cy,30,34,'#0f0a1e',.7*(1-w))}}}
};
})();
