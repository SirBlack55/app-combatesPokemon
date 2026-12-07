// Ataque Aéreo (sky-attack) — como en los juegos: el Pokémon se concentra y empieza a brillar (un resplandor dorado que
// crece, plumas de luz que suben); luego alza el vuelo y se lanza en picado contra el rival envuelto en un aura de fuego
// blanco y dorado con forma de ave, dejando una estela, y el choque estalla en luz. Con animación propia la carga va aquí
// (conversor.js no le pone el "dos turnos"). Choca como embestida.
(()=>{
const CARGA=.75,SUBE=.18,VIAJE=.16,DUR=2;
CUSTOM['sky-attack']={
 mv:{cu:'sky-attack',r:320,tk:1,est:'contacto'},
 fallback:()=>({n:'Ataque Aéreo',key:'sky-attack',p:140,cd:6,c:1,r:320,u:0,tk:1,t:'flying',cat:'phy',acc:90,sty:'hit',cu:'sky-attack',est:'contacto'}),
 start(m,tg,p){m.sc={id:'sky-attack',t:0,p};nuevaFx('sky-attack',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA+SUBE,viaje:VIAJE,tras:.45,rebote:1,sep:30,sqz:.2,
  alCargar(u){const t=u*(CARGA+SUBE);m.z=t<CARGA?Math.sin(t*6)*3:((t-CARGA)/SUBE)*70},
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.15;shk=Math.max(shk,16);imp(C.x,C.y,'flying',1.8);destello(C.x,C.y,'#fff',90);luz(tg.x,tg.y,'#fde68a',200,.6);
   for(let i=0;i<24;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,380),vy:Math.sin(a)*R(150,380),l:R(.4,.8),c:i%2?'#fde68a':'#fff',s:R(3,6),sh:i%3?'s':'f',r:a,g:1})}}});
  if(m.embiste)m.z=Math.max(0,m.z-dt*70/VIAJE);if(s.h)m.z=0;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,7);if(o.sc&&o.sc.go)e.go=o.sc.go;const C=cen(o);
  if(e.t<CARGA&&Math.random()<.6)pt({x:C.x+R(-30,30),y:o.y-R(0,10),vx:R(-10,10),vy:-R(60,140),l:.6,c:Math.random()<.5?'#fef3c7':'#fff',s:R(3,5),sh:'f',r:-PI/2,g:1})},
 esuelo(e){const o=e.o;if(e.t<CARGA+SUBE+VIAJE)aura(o.x,o.y+2,60,26,'#ca8a04',.5*clamp01(e.t/CARGA))},
 edraw(e){const o=e.o;dibujaRastro(e,o,'brightness(2.5) sepia(1) saturate(2)');
  if(e.t<CARGA+SUBE+VIAJE+.05){const k=clamp01(e.t/CARGA),C=cen(o);aura(C.x,C.y,44+k*20,50+k*20,'#fbbf24',.4*k);glow(C.x,C.y,20+k*30,'#fffbeb',.6*k);
   // aura con forma de ave mientras se lanza
   if(e.t>CARGA){const a=o.a;cx.save();cx.translate(C.x,C.y);cx.rotate(a);cx.globalAlpha=.75;cx.globalCompositeOperation='lighter';cx.fillStyle='#fde68a';
    for(const l of[-1,1]){cx.beginPath();cx.moveTo(20,0);cx.quadraticCurveTo(-10,l*30,-50,l*50);cx.quadraticCurveTo(-30,l*16,-40,0);cx.closePath();cx.fill()}
    cx.beginPath();cx.moveTo(34,0);cx.lineTo(-60,10);cx.lineTo(-60,-10);cx.closePath();cx.fill();cx.restore()}}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){estrella4(g.x,g.y,110*(1-u*.4),'#fffbeb',1-u,u);elipse(g.x,g.y,20+u*100,'#fde68a',1-u,6*(1-u)+1,1)}}}
};
})();
