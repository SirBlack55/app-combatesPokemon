// Arremetida (headlong-rush) — como en Leyendas: Arceus: el Pokémon se envuelve en tierra y polvo y carga de cabeza a lo
// bruto, levantando una nube de tierra a su paso y arrasando al rival en una explosión de tierra y piedras (después baja
// su Defensa y Def. Esp.: las flechas salen solas). Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.2,DUR=1.5;
CUSTOM['headlong-rush']={
 mv:{cu:'headlong-rush',r:320,tk:1,est:'contacto'},
 fallback:()=>({n:'Arremetida',key:'headlong-rush',p:120,cd:5.5,c:1,r:320,u:0,tk:1,t:'ground',cat:'phy',acc:100,sty:'hit',cu:'headlong-rush',est:'contacto'}),
 start(m,tg,p){m.sc={id:'headlong-rush',t:0,p};nuevaFx('headlong-rush',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:1,sep:30,sqz:.4,alCargar(u){m.x+=Math.sin(u*70)*1.2},
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T};tg.flash=.15;shk=Math.max(shk,15);imp(C.x,C.y,'ground',1.8);escombros(tg.x,tg.y,'#78350f',18,380);humo(tg.x,tg.y,'#a8a29e',8,22)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE){const n=o.embiste?4:1;for(let i=0;i<n;i++){const b=o.a+PI+R(-.8,.8);pt({x:o.x+R(-12,12),y:o.y+R(-2,4),vx:Math.cos(b)*R(60,200),vy:-R(50,170),gy:500,l:R(.4,.7),c:['#a16207','#d6a550','#78716c'][i%3],s:R(3,6)})}if(o.embiste&&Math.random()<.6)humo(o.x,o.y,'#d6a550',1,16)}},
 esuelo(e){const o=e.o;if(e.t<CARGA+VIAJE)aura(o.x,o.y+2,60,26,'#92400e',.5*clamp01(e.t/CARGA));const g=e.go;if(g){const u=(T-g.T0)/.6;if(u<1)elipse(g.gx,g.gy+4,30+u*110,'#78350f',1-u,9*(1-u)+1)}},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE){const C=cen(o);aura(C.x,C.y,44,50,'#a16207',.4*clamp01(e.t/CARGA))}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){estrella4(g.x,g.y,96*(1-u*.4),'#fef3c7',1-u,u);for(let i=0;i<8;i++){const an=i/8*PI*2,r=20+u*80;roca(g.x+Math.cos(an)*r,g.y+Math.sin(an)*r*.7,8*(1-u*.4),an+u*6,i,1-u)}}}}
};
})();
