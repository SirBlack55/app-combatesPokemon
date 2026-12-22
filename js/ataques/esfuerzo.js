// Esfuerzo (endeavor) — como en los juegos: el Pokémon reúne todas sus fuerzas (tiembla, apretado, con gotas de sudor y
// un aura blanca), se lanza y golpea al rival con un impacto que lo deja con los mismos PS que él (lo pone el motor);
// un anillo enorme marca el golpe. Choca como embestida.
(()=>{
const CARGA=.45,VIAJE=.13,DUR=1.6;
CUSTOM['endeavor']={
 mv:{cu:'endeavor',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Esfuerzo',key:'endeavor',p:1,cd:6,c:1,r:300,u:0,tk:1,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'endeavor',est:'contacto'}),
 start(m,tg,p){m.sc={id:'endeavor',t:0,p};nuevaFx('endeavor',m,tg,{life:DUR,p})},
 run(m,dt,s){if(s.t<CARGA&&!m.dead)m.x+=Math.sin(s.t*100)*.9;return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.8,sep:28,sqz:.4,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.14;shk=Math.max(shk,13);imp(C.x,C.y,'normal',1.6);destello(C.x,C.y,'#fff',60)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(!e.go&&e.t<CARGA&&Math.random()<.25){const C=cen(o);pt({x:C.x+R(-18,18),y:C.y-24,vx:R(-60,60),vy:-R(40,90),gy:400,l:.5,c:'#7dd3fc',s:3})}},
 edraw(e){const o=e.o,C=cen(o),k=e.go?clamp01(1-(T-e.go.T0)/.2):clamp01(e.t/CARGA);if(k>0){aura(C.x,C.y,40+10*k,46+10*k,'#f1f5f9',.45*k);for(let i=0;i<2;i++){const q=(T*2+i/2)%1;elipse(C.x,C.y+20,40-q*30,'#fff',k*q,2,.4)}}
  const g=e.go;if(g){const u=(T-g.T0)/.6;if(u<1){for(let i=0;i<3;i++){const q=clamp01(u*1.3-i*.15);elipse(g.x,g.y,14+q*100,'#f8fafc',1-q,6*(1-q)+1,.75)}estrella4(g.x,g.y,70*(1-u*.4),'#fff',1-u,u);estrella5(g.x,g.y,36*(1-u*.4),'#fde68a',1-u,-u)}}}
};
})();
