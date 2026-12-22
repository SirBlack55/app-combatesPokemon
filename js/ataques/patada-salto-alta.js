// Patada Salto Alta (high-jump-kick) — como en los juegos: el Pokémon toma carrerilla, salta muy alto y cae en picado con
// una patada con la rodilla por delante envuelta en energía naranja: el impacto estalla en un destello con ondas (si
// falla, se estrella y se hace daño: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.25,SALTO=.36,DUR=1.5;
CUSTOM['high-jump-kick']={
 mv:{cu:'high-jump-kick',r:320,tk:1,est:'contacto'},
 fallback:()=>({n:'Patada Salto Alta',key:'high-jump-kick',p:130,cd:5.5,c:1,r:320,u:0,tk:1,t:'fighting',cat:'phy',acc:90,sty:'kick',cu:'high-jump-kick',est:'contacto'}),
 start(m,tg,p){m.sc={id:'high-jump-kick',t:0,p};nuevaFx('high-jump-kick',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:SALTO,tras:.4,rebote:.9,sep:24,sqz:.45,
  alGolpe(tg){m.z=0;golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.15;shk=Math.max(shk,15);imp(C.x,C.y,'fighting',1.8);destello(C.x,C.y,'#fff7ed',80)}});
  if(m.embiste){const u=clamp01((s.t-CARGA)/SALTO);m.z=Math.sin(Math.min(u*1.3,1)*PI)*100;m.tilt=u>.5?.5:-.2}else m.tilt=0;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,6);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;dibujaRastro(e,o,'sepia(1) saturate(3) hue-rotate(-20deg) brightness(1.2)');
  if(o.embiste){const C=cen(o),y=C.y-(o.z||0)+20,x=C.x+Math.cos(o.a)*14;aura(x,y,26,26,'#ea580c',.6);glow(x,y,14,'#fed7aa',.9)}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){estrella4(g.x,g.y,100*(1-u*.4),'#fff7ed',1-u,u);for(let i=0;i<3;i++){const q=clamp01(u*1.5-i*.15);elipse(g.x,g.y,14+q*90,i%2?'#fdba74':'#ea580c',1-q,6*(1-q)+1,.8)}}}}
};
})();
