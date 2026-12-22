// Golpe Calor (heat-crash) — como en Blanco y Negro: el Pokémon se envuelve en llamas, salta alto y cae con todo su peso
// ardiendo sobre el rival: el suelo estalla en una onda de fuego y queda calcinado (más fuerte cuanto más pesa que el
// rival: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.3,SALTO=.42,DUR=1.7;
CUSTOM['heat-crash']={
 mv:{cu:'heat-crash',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Golpe Calor',key:'heat-crash',p:80,cd:4.2,c:1,r:300,u:0,tk:1,t:'fire',cat:'phy',acc:100,sty:'hit',cu:'heat-crash',est:'contacto'}),
 start(m,tg,p){m.sc={id:'heat-crash',t:0,p};nuevaFx('heat-crash',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:SALTO,tras:.45,rebote:.6,sep:14,sqz:.5,
  alGolpe(tg){m.z=0;golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T};tg.flash=.15;shk=Math.max(shk,16);imp(C.x,C.y,'fire',1.8);luz(tg.x,tg.y,'#f97316',200,.6);
   typeof rastroFuego==='function'&&rastroFuego(m,tg.x,tg.y,tg.x,tg.y,{w:50});for(let i=0;i<24;i++){const a=R(-PI,0);pt({x:tg.x,y:tg.y,vx:Math.cos(a)*R(150,360),vy:Math.sin(a)*R(100,280),gy:500,l:R(.5,.9),c:['#fde047','#f97316','#dc2626'][i%3],s:R(4,7),g:1})}}});
  if(m.embiste){const u=clamp01((s.t-CARGA)/SALTO);m.z=Math.sin(u*PI)*110}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;if(o.sc&&o.sc.x1!=null){e.x1=o.sc.x1;e.y1=o.sc.y1}
  if(e.t<CARGA+SALTO){const C=cen(o);for(let i=0;i<3;i++)pt({x:C.x+R(-24,24),y:C.y-(o.z||0)+R(-10,30),vx:R(-15,15),vy:-R(60,150),l:R(.3,.5),c:['#fde047','#f97316','#dc2626'][i],s:R(4,8),g:i<2?1:0})}},
 esuelo(e){const o=e.o;if(o.embiste&&e.x1!=null){const u=clamp01((e.t-CARGA)/SALTO);sombra(e.x1,e.y1+4,10+u*30,.2+u*.3)}
  const g=e.go;if(g){const u=(T-g.T0)/.7;if(u<1){elipse(g.gx,g.gy+4,30+u*130,'#f97316',1-u,8*(1-u)+1);elipse(g.gx,g.gy+4,24+u*100,'#fde047',(1-u)*.8,3)}}},
 edraw(e){const o=e.o;if(e.t<CARGA+SALTO){const C=cen(o);aura(C.x,C.y-(o.z||0),40,50,'#ea580c',.5*clamp01(e.t/CARGA))}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){aura(g.x,g.y,50+u*60,40+u*40,'#dc2626',.6*(1-u));estrella4(g.x,g.y+20,100*(1-u*.4),'#fef3c7',1-u,u)}}}
};
})();
