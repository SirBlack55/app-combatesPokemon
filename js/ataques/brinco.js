// Brinco (pounce) — como en Escarlata y Púrpura: el Pokémon se agacha como un insecto y da un salto rápido sobre el
// rival, cayéndole encima con las patas por delante; el golpe suelta un anillo verde y el rival queda frenado (baja su
// Velocidad: las flechas salen solas). Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.18,DUR=1.3;
CUSTOM['pounce']={
 mv:{cu:'pounce',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Brinco',key:'pounce',p:50,cd:3,c:1,r:300,u:0,tk:1,t:'bug',cat:'phy',acc:100,sty:'hit',cu:'pounce',est:'contacto'}),
 start(m,tg,p){m.sc={id:'pounce',t:0,p};nuevaFx('pounce',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:.8,sep:24,sqz:.45,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T};tg.flash=.1;tg.sqz=.3;shk=Math.max(shk,8);imp(C.x,C.y,'bug',1.2);humo(tg.x,tg.y,'#d6d3d1',3,12)}});
  if(!m.dead){if(m.embiste){const u=clamp01((s.t-CARGA)/VIAJE);m.z=Math.sin(u*PI)*44}else if(s.go)m.z=Math.max(0,(m.z||0)-dt*400)}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){if(e.go&&!e.des){e.des=1;const t=e.tg;if(t&&!t.dead)t.sqz=0}e.life=0;return}if(o.sc&&o.sc.go&&!e.go){e.go=o.sc.go}const g=e.go;if(g&&!e.des&&T-g.T0>.2){e.des=1;const t=e.tg;if(t&&!t.dead)t.sqz=0}},
 esuelo(e){const g=e.go;if(!g)return;const u=clamp01((T-g.T0)/.6);for(let i=0;i<2;i++){const q=clamp01(u*1.4-i*.2);elipse(g.gx,g.gy+4,14+q*60,'#84cc16',1-q,5*(1-q)+1,.4)}},
 edraw(e){const g=e.go;if(!g)return;const u=(T-g.T0)/.4;if(u<1)estrella4(g.x,g.y,50*(1-u*.4),'#ecfccb',1-u,u)}
};
})();
