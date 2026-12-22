// Fachada (facade) — como en los juegos: el Pokémon se enfada, se le marca la vena de enfado y se lanza contra el rival
// con un golpe brutal que estalla en una estrella naranja con ondas. Si el usuario está quemado, envenenado o
// paralizado pega el doble (lo pone el motor) y entonces se lanza envuelto en un aura roja. Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.13,DUR=1.4;
function vena(x,y,s,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.strokeStyle='#dc2626';cx.lineWidth=3;cx.lineCap='round';
 for(let i=0;i<4;i++){cx.save();cx.rotate(i*PI/2+PI/4);cx.beginPath();cx.moveTo(s*.25,-s*.15);cx.quadraticCurveTo(s*.45,0,s*.25,s*.15);cx.stroke();cx.restore()}cx.restore()}
CUSTOM['facade']={
 mv:{cu:'facade',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Fachada',key:'facade',p:70,cd:3.6,c:1,r:300,u:0,tk:1,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'facade',est:'contacto'}),
 start(m,tg,p){m.sc={id:'facade',t:0,p};nuevaFx('facade',m,tg,{life:DUR,p,ira:!!m.ail})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,sqz:.3,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,11);imp(C.x,C.y,'normal',1.5);destello(C.x,C.y,'#fed7aa',50)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,e.ira?'sepia(1) saturate(6) hue-rotate(-40deg)':'brightness(1.4) sepia(.6)');
  if(e.ira&&e.t<CARGA+VIAJE+.2)aura(C.x,C.y,44,48,'#dc2626',.45*(.7+.3*Math.sin(T*30)));
  if(e.t<CARGA+.4){const a=clamp01(e.t/.1)*clamp01((CARGA+.4-e.t)/.15),pop=1+.3*Math.max(0,Math.sin(e.t*20))*clamp01(1-e.t/CARGA);vena(C.x+20,C.y-30,16*pop,a)}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){estrella5(g.x,g.y,56*(1-u*.4),'#fb923c',1-u,u);estrella5(g.x,g.y,32*(1-u*.4),'#fff',1-u,u);for(let i=0;i<2;i++){const q=clamp01(u*1.4-i*.2);elipse(g.x,g.y,14+q*64,'#fdba74',1-q,4*(1-q)+1,.75)}}}}
};
})();
