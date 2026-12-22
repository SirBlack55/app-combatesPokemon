// Picadura (bug-bite) — como en los juegos: el Pokémon se lanza y le da varios mordiscos rápidos al rival: unas
// mandíbulas de insecto verdes (como pinzas) se cierran sobre él dos veces seguidas con destellos (si el rival lleva una
// baya, se la come: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.12,DUR=1.3;
function pinzas(x,y,ab,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.lineCap='round';
 for(const sg of[-1,1]){cx.save();cx.scale(sg,1);cx.rotate(-ab);for(const [lw,c] of [[9,'#14532d'],[5,'#84cc16'],[1.5,'#ecfccb']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(30,-10);cx.quadraticCurveTo(26,-34,4,-30);cx.lineTo(-2,-22);cx.stroke()}cx.restore()}cx.restore()}
CUSTOM['bug-bite']={
 mv:{cu:'bug-bite',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Picadura',key:'bug-bite',p:60,cd:3.2,c:1,r:300,u:0,tk:1,t:'bug',cat:'phy',acc:100,sty:'bite',cu:'bug-bite',est:'contacto'}),
 start(m,tg,p){m.sc={id:'bug-bite',t:0,p};nuevaFx('bug-bite',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.45,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'bug',1.2)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;const g=e.go;
  if(g&&!e.seg&&T-g.T0>.18){e.seg=1;shk=Math.max(shk,5);destello(g.x,g.y,'#ecfccb',30);if(e.tg&&!e.tg.dead)e.tg.flash=.06}},
 edraw(e){const g=e.go;if(!g)return;const d=T-g.T0;
  for(const [t0,dy] of [[0,-4],[.18,6]]){const q=d-t0;if(q<0||q>.3)continue;const ab=q<.08?.7*(1-q/.08)+.05:.05;pinzas(g.x,g.y+dy,ab,q<.2?1:1-(q-.2)/.1);if(q>.08&&q<.2)estrella4(g.x,g.y+dy-10,26,'#f7fee7',1-(q-.08)/.12,q*8)}}
};
})();
