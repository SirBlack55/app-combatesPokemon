// Rodillo de Púas (steamroller) — como en Blanco y Negro: el Pokémon se enrosca en una rueda erizada de púas verdes y
// sale rodando contra el rival, aplastándolo; al pasar por encima lo deja chafado y suelta astillas verdes (puede hacer
// retroceder: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.18,DUR=1.5;
CUSTOM['steamroller']={
 mv:{cu:'steamroller',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Rodillo de Púas',key:'steamroller',p:65,cd:3.4,c:1,r:300,u:0,tk:1,t:'bug',cat:'phy',acc:100,sty:'hit',cu:'steamroller',est:'contacto'}),
 start(m,tg,p){m.sc={id:'steamroller',t:0,p,gi:0};nuevaFx('steamroller',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.7,sep:20,sqz:.3,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T,tg};tg.flash=.12;tg.sqz=-.4;shk=Math.max(shk,10);imp(C.x,C.y,'bug',1.4);
   for(let i=0;i<14;i++){const a=R(0,7);pt({x:C.x,y:C.y+10,vx:Math.cos(a)*R(100,260),vy:-R(60,200),gy:500,l:.6,c:i%2?'#84cc16':'#3f6212',s:R(2,4),sh:'d',r:a,vr:R(-8,8)})}}});
  if(!s.go&&s.t>CARGA*.3&&!m.dead){s.gi+=dt*(s.t<CARGA?14:30)}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){if(e.go&&e.go.tg&&!e.des){e.des=1;e.go.tg.sqz=0}e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go&&!e.go){e.go=o.sc.go}const g=e.go;if(g&&g.tg&&!g.tg.dead&&T-g.T0>.35&&!e.des){e.des=1;g.tg.sqz=0}},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'sepia(1) saturate(3) hue-rotate(40deg)');const s=o.sc;
  if(!e.go||T-e.go.T0<.15){const k=clamp01(e.t/.2)*(e.go?1-(T-e.go.T0)/.15:1),rot=s&&s.gi?s.gi:0;if(k>0){cx.save();cx.translate(C.x,C.y+6);cx.rotate(rot);cx.globalAlpha=k;
   cx.strokeStyle='#365314';cx.fillStyle='#84cc16';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,30,0,7);cx.globalAlpha=k*.35;cx.fill();cx.globalAlpha=k;cx.stroke();
   for(let i=0;i<12;i++){const an=i/12*PI*2;cx.save();cx.rotate(an);cx.fillStyle=i%2?'#a3e635':'#65a30d';cx.beginPath();cx.moveTo(28,-5);cx.lineTo(42,0);cx.lineTo(28,5);cx.closePath();cx.fill();cx.stroke();cx.restore()}cx.restore()}}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){estrella4(g.x,g.y,52*(1-u*.4),'#ecfccb',1-u,u);elipse(g.x,g.y+20,20+u*50,'#84cc16',1-u,4*(1-u)+1,.4)}}}
};
})();
