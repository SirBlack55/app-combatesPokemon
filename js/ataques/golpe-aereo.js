// Golpe Aéreo (aerial-ace) — como en los juegos: el Pokémon se agacha y sale disparado a una velocidad que casi no se
// ve (copias blancas de sí mismo y rayas de viento), pasa junto al rival y le deja un tajo blanco limpio y brillante en
// diagonal; nunca falla (lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.18,VIAJE=.08,DUR=1.05,FILTRO='brightness(3) saturate(0)';
CUSTOM['aerial-ace']={
 mv:{cu:'aerial-ace',r:320,tk:1,est:'contacto'},
 fallback:()=>({n:'Golpe Aéreo',key:'aerial-ace',p:60,cd:3.2,c:1,r:320,u:0,tk:1,t:'flying',cat:'phy',acc:0,sty:'slash',cu:'aerial-ace',est:'contacto'}),
 start(m,tg,p){m.sc={id:'aerial-ace',t:0,p};nuevaFx('aerial-ace',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:.9,sep:24,sqz:.45,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'flying',1.2)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,7);if(o.sc&&o.sc.go&&!e.go){e.go=o.sc.go;const g=e.go;
   for(let i=0;i<14;i++){const a=g.an+R(-.5,.5);pt({x:g.x,y:g.y,vx:Math.cos(a)*R(200,420),vy:Math.sin(a)*R(200,420),l:R(.25,.45),c:'#fff',s:R(2,3.5),sh:'k',r:a})}}},
 edraw(e){const o=e.o;dibujaRastro(e,o,FILTRO);
  // rayas de viento mientras sale disparado
  if(o.embiste){const a=o.a,C=cen(o);cx.save();cx.lineCap='round';cx.strokeStyle='#fff';for(let i=0;i<6;i++){const off=(i-2.5)*9,L=40+R(0,40),x=C.x-Math.cos(a)*(20+R(0,30))-Math.sin(a)*off,y=C.y-Math.sin(a)*(20+R(0,30))+Math.cos(a)*off;cx.globalAlpha=.75;cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-Math.cos(a)*L,y-Math.sin(a)*L);cx.stroke()}cx.restore()}
  // el tajo blanco en diagonal
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){const k=clamp01(u*6),L=92*k,an=-.75,w=7*(1-u*.6);cx.save();cx.translate(g.x,g.y);cx.rotate(an);
    for(const [ww,c,al] of [[w*2.4,'rgba(186,230,253,.55)',1],[w,'#ffffff',1]]){cx.globalAlpha=al*(1-u);cx.fillStyle=c;cx.beginPath();cx.moveTo(-L,0);cx.quadraticCurveTo(0,-ww,L,0);cx.quadraticCurveTo(0,ww,-L,0);cx.closePath();cx.fill()}
    cx.globalAlpha=(1-u)*.6;cx.fillStyle='#fff';cx.beginPath();cx.moveTo(-L*.7,8);cx.quadraticCurveTo(0,8-w*.6,L*.7,8);cx.quadraticCurveTo(0,8+w*.6,-L*.7,8);cx.fill();cx.restore();
    estrella4(g.x+Math.cos(an)*L,g.y+Math.sin(an)*L,22*(1-u),'#fff',1-u,u*4)}}}
};
})();
