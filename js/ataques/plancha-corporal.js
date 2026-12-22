// Plancha Corporal (body-press) — como en Espada y Escudo: el Pokémon da un gran salto (su sombra crece bajo el rival)
// y cae encima de él con todo su peso: el suelo se hunde con una onda de choque, polvo y piedras (pega con su Defensa:
// lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.25,SALTO=.42,DUR=1.6;
CUSTOM['body-press']={
 mv:{cu:'body-press',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Plancha Corporal',key:'body-press',p:80,cd:4,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'hit',cu:'body-press',est:'contacto'}),
 start(m,tg,p){m.sc={id:'body-press',t:0,p};nuevaFx('body-press',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:SALTO,tras:.4,rebote:.6,sep:14,sqz:.5,
  alGolpe(tg){m.z=0;golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T};tg.flash=.15;shk=Math.max(shk,16);imp(C.x,C.y,'fighting',1.8);
   escombros(tg.x,tg.y,'#78716c',14,320);humo(tg.x,tg.y,'#a8a29e',8,20);m.sqz=.5}});
  if(m.embiste){const u=clamp01((s.t-CARGA)/SALTO);m.z=Math.sin(u*PI)*110;m.sqz=u<.5?-.2:0}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;if(o.sc&&o.sc.x1!=null){e.x1=o.sc.x1;e.y1=o.sc.y1}},
 esuelo(e){const o=e.o;if(o.embiste&&e.x1!=null){const u=clamp01((e.t-CARGA)/SALTO);sombra(e.x1,e.y1+4,10+u*30,.2+u*.3)}
  const g=e.go;if(g){const u=(T-g.T0)/.7;if(u<1){elipse(g.gx,g.gy+4,30+u*120,'#78716c',1-u,10*(1-u)+1);cx.save();cx.globalAlpha=.5*(1-u);cx.fillStyle='rgba(68,48,26,.8)';cx.beginPath();cx.ellipse(g.gx,g.gy+4,46,18,0,0,7);cx.fill();cx.restore()}}},
 edraw(e){const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){estrella4(g.x,g.y+20,100*(1-u*.4),'#fed7aa',1-u,u);elipse(g.x,g.y+20,20+u*80,'#f97316',1-u,5*(1-u)+1,.5)}}}
};
})();
