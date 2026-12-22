// Golpe Cabeza (headbutt) — como en los juegos: el Pokémon echa la cabeza hacia atrás, se lanza de cabeza contra el
// rival y le da un cabezazo seco con una estrella de impacto; al rival le dan vueltas estrellitas sobre la cabeza
// (puede hacerle retroceder: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.28,VIAJE=.13,DUR=1.6;
CUSTOM['headbutt']={
 mv:{cu:'headbutt',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Golpe Cabeza',key:'headbutt',p:70,cd:3.6,c:1,r:300,u:0,tk:1,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'headbutt',est:'contacto'}),
 start(m,tg,p){m.sc={id:'headbutt',t:0,p};nuevaFx('headbutt',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.9,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y-14,T0:T,tg};tg.flash=.1;shk=Math.max(shk,10);imp(C.x,C.y-10,'normal',1.3)}});
  if(!m.dead)m.tilt=s.t<CARGA?-.35*s.t/CARGA*(Math.cos(m.a)>=0?1:-1):m.embiste?.25*(Math.cos(m.a)>=0?1:-1):0;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;dibujaRastro(e,o,'brightness(1.5) saturate(.5)');const g=e.go;if(!g)return;const d=T-g.T0;
  if(d<.4){const u=d/.4;estrella5(g.x,g.y,52*(1-u*.4),'#fde68a',1-u,u);estrella4(g.x,g.y,36*(1-u*.4),'#fff',1-u,-u);elipse(g.x,g.y,14+u*56,'#fff',1-u,4*(1-u)+1,.8)}
  const t=g.tg;if(t&&!t.dead&&d>.1&&d<1.2){const C=cen(t),a=clamp01((d-.1)/.1)*clamp01((1.2-d)/.25);for(let i=0;i<3;i++){const an=T*6+i/3*PI*2;estrella5(C.x+Math.cos(an)*20,C.y-40+Math.sin(an)*6,6,'#facc15',a,T*4)}}}
};
})();
