// Ascenso Draco (dragon-ascent) — como en Rubí Omega y Zafiro Alfa: el Pokémon sube al cielo envuelto en energía
// verde esmeralda y baja en picado como un meteoro contra el rival, con una estela verde enorme, y estalla en una onda
// esmeralda (le bajan la Defensa y la Def. Esp.: las flechas salen solas). Choca como embestida.
(()=>{
const SUBE=.45,VIAJE=.2,DUR=1.8;
CUSTOM['dragon-ascent']={
 mv:{cu:'dragon-ascent',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Ascenso Draco',key:'dragon-ascent',p:120,cd:5,c:1,r:300,u:0,tk:1,t:'flying',cat:'phy',acc:100,sty:'hit',cu:'dragon-ascent',est:'contacto'}),
 start(m,tg,p){m.sc={id:'dragon-ascent',t:0,p};nuevaFx('dragon-ascent',m,tg,{life:DUR,p,pts:[]})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:SUBE,viaje:VIAJE,tras:.4,rebote:.7,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T,gx:tg.x,gy:tg.y};tg.flash=.15;shk=Math.max(shk,16);imp(C.x,C.y,'dragon',1.9);destello(C.x,C.y,'#d1fae5',80);luz(tg.x,tg.y,'#10b981',200,.5)}});
  if(!m.dead){if(s.t<SUBE)m.z=Math.sin(clamp01(s.t/SUBE)*PI*.5)*90;else if(m.embiste){const u=clamp01((s.t-SUBE)/VIAJE);m.z=90*(1-u)}else m.z=Math.max(0,(m.z||0)-dt*600)}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;if(!e.go){const C=cen(o);e.pts.push({x:C.x,y:C.y-(o.z||0),T0:T});if(e.pts.length>18)e.pts.shift()}},
 esuelo(e){const g=e.go;if(!g)return;const u=clamp01((T-g.T0)/1);for(let i=0;i<2;i++){const q=clamp01(u*1.5-i*.2);elipse(g.gx,g.gy+4,20+q*110,'#34d399',1-q,7*(1-q)+1,.4)}},
 edraw(e){const P=e.pts.filter(p=>T-p.T0<.4);if(P.length>1){cx.save();cx.lineCap='round';cx.lineJoin='round';cx.globalCompositeOperation='lighter';for(const [lw,c] of [[40,'rgba(16,185,129,.3)'],[20,'#34d399'],[6,'#ecfdf5']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.stroke()}cx.restore()}
  const o=e.o;if(!e.go){const C=cen(o),y=C.y-(o.z||0),k=clamp01(e.t/.2);aura(C.x,y,44,50,'#10b981',.5*k);glow(C.x,y,16*k,'#a7f3d0',.6*k)}
  const g=e.go;if(g){const u=(T-g.T0)/.6;if(u<1){aura(g.x,g.y,70+u*60,60+u*50,'#059669',.6*(1-u));estrella4(g.x,g.y,90*(1-u*.4),'#ecfdf5',1-u,u)}}}
};
})();
