// Vendetta (payback) — como en Diamante y Perla: el Pokémon espera agazapado entre sombras, y se devuelve: se lanza y
// le da al rival un golpe oscuro con un puño de sombra; el impacto suelta un anillo negro y morado. Si el rival ya ha
// actuado pega el doble (lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.32,VIAJE=.12,DUR=1.4;
CUSTOM['payback']={
 mv:{cu:'payback',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Vendetta',key:'payback',p:50,cd:3,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:100,sty:'punch',cu:'payback',est:'contacto'}),
 start(m,tg,p){m.sc={id:'payback',t:0,p};nuevaFx('payback',m,tg,{life:DUR,p})},
 run(m,dt,s){if(s.t<CARGA&&!m.dead)m.sqz=.3;return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,10);imp(C.x,C.y,'dark',1.4)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'brightness(.3)');
  if(!e.go){const k=clamp01(e.t/CARGA);aura(o.x,o.y,50,22,'#0f0a1e',.6*k);for(let i=0;i<5;i++){const an=i/5*PI*2+T*2;cx.save();cx.globalAlpha=.5*k;cx.fillStyle='#1e1b4b';cx.beginPath();cx.ellipse(C.x+Math.cos(an)*30,C.y+10+Math.sin(an)*10,10,6,an,0,7);cx.fill();cx.restore()}
   const x=C.x+Math.cos(o.a)*26,y=C.y+6;glow(x,y,12*k,'#4c1d95',.9*k);return}
  const g=e.go,u=(T-g.T0)/.45;if(u<1){cx.save();cx.globalAlpha=(1-u)*.85;cx.fillStyle='#1e1b4b';cx.beginPath();cx.arc(g.x,g.y,22*(1-u*.3),0,7);cx.fill();cx.restore();for(let i=0;i<2;i++){const q=clamp01(u*1.3-i*.2);elipse(g.x,g.y,16+q*66,i?'#8b5cf6':'#0f0a1e',1-q,6*(1-q)+1,.8)}estrella4(g.x,g.y,46*(1-u*.4),'#ddd6fe',1-u,u)}}
};
})();
