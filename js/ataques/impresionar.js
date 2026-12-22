// Impresionar (astonish) — como en los juegos: el Pokémon se vuelve medio transparente, se cuela hasta el rival y de
// golpe aparece delante de él con una cara de fantasma enorme y un «¡BU!» que lo asusta (el rival da un respingo; puede
// hacerle retroceder: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.16,DUR=1.5;
CUSTOM['astonish']={
 mv:{cu:'astonish',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Impresionar',key:'astonish',p:30,cd:2.2,c:1,r:300,u:0,tk:1,t:'ghost',cat:'phy',acc:100,sty:'hit',cu:'astonish',est:'contacto'}),
 start(m,tg,p){m.sc={id:'astonish',t:0,p};nuevaFx('astonish',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.7,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T,tg,sg:Math.cos(m.a)>=0?1:-1};tg.flash=.1;shk=Math.max(shk,7);imp(C.x,C.y,'ghost',1.1)}});return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);
  if(!e.go){const k=clamp01(e.t/CARGA);aura(C.x,C.y,40,46,'#6d28d9',.35*k);if(o.embiste)copiaSprite(o,o.x,o.y,.5,'brightness(.6) sepia(1) hue-rotate(220deg) saturate(3)');return}
  const g=e.go,d=T-g.T0,u=d/.8;if(u>=1)return;const pop=d<.08?.6+d/.08*.6:1.2-Math.min(.2,(d-.08)*.5),a=clamp01(1-(u-.6)/.4),x=g.x-g.sg*10,y=g.y-6;
  cx.save();cx.translate(x,y);cx.scale(pop,pop);cx.globalAlpha=a*.92;cx.fillStyle='#4c1d95';cx.beginPath();cx.moveTo(-26,20);cx.quadraticCurveTo(-30,-34,0,-34);cx.quadraticCurveTo(30,-34,26,20);for(let i=0;i<4;i++)cx.lineTo(26-(i+1)*13,(i%2?20:28)+Math.sin(T*14+i)*3);cx.closePath();cx.fill();
  cx.fillStyle='#fff';for(const sg of[-1,1]){cx.beginPath();cx.ellipse(sg*10,-12,7,9,0,0,7);cx.fill()}cx.fillStyle='#0f0a1e';for(const sg of[-1,1]){cx.beginPath();cx.arc(sg*10,-10,3.5,0,7);cx.fill()}
  cx.fillStyle='#0f0a1e';cx.beginPath();cx.ellipse(0,8,9,7,0,0,7);cx.fill();cx.fillStyle='#ef4444';cx.beginPath();cx.ellipse(0,11,5,3,0,0,7);cx.fill();cx.restore();
  cx.save();cx.globalAlpha=a;cx.font='900 22px sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='#1e1b4b';cx.fillStyle='#ede9fe';cx.strokeText('¡BU!',x+g.sg*34,y-38);cx.fillText('¡BU!',x+g.sg*34,y-38);cx.restore()}
};
})();
