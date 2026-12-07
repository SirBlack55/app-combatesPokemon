// Testarazo (head-smash) — como en los juegos: el Pokémon agacha la cabeza, la endurece como una roca (aura pétrea marrón
// con piedras que se le pegan) y embiste con todo: el choque es brutal, con un estallido de rocas, grietas en el suelo y
// mucha sacudida (el daño de retroceso lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.42,VIAJE=.15,DUR=1.6;
CUSTOM['head-smash']={
 mv:{cu:'head-smash',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Testarazo',key:'head-smash',p:150,cd:6,c:1,r:300,u:0,tk:1,t:'rock',cat:'phy',acc:80,sty:'hit',cu:'head-smash',est:'contacto'}),
 start(m,tg,p){m.sc={id:'head-smash',t:0,p};nuevaFx('head-smash',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.5,rebote:1.1,sep:30,sqz:.5,alCargar(u){m.x+=Math.sin(u*90)*u*1.2},
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T};tg.flash=.15;shk=Math.max(shk,18);imp(C.x,C.y,'rock',2);destello(C.x,C.y,'#fff',80);if(typeof hs!=='undefined')hs=Math.max(hs,.07);
   escombros(tg.x,tg.y,'#78716c',20,380);humo(tg.x,tg.y,'#a8a29e',8,20);typeof marcaSuelo==='function'&&marcaSuelo(tg.x,tg.y+6,'rock',1.4)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;rastro(e,o,5);
  if(e.t<CARGA&&Math.random()<.4){const C=cen(o),a=R(0,7);pt({x:C.x+Math.cos(a)*50,y:C.y+Math.sin(a)*40,vx:-Math.cos(a)*120,vy:-Math.sin(a)*100,l:.35,c:'#a8a29e',s:R(3,5),sh:'r',r:a})}},
 esuelo(e){const o=e.o;if(e.t<CARGA+VIAJE)aura(o.x,o.y+2,56,24,'#78350f',.5*clamp01(e.t/CARGA));const g=e.go;if(g){const u=(T-g.T0)/.6;if(u<1)elipse(g.gx,g.gy+4,24+u*100,'#78716c',1-u,8*(1-u)+1)}},
 edraw(e){const o=e.o;dibujaRastro(e,o,'sepia(.8) brightness(.8)');
  if(e.t<CARGA+VIAJE+.05){const k=clamp01(e.t/CARGA),C=cen(o),hx=C.x+Math.cos(o.a)*14,hy=C.y-12;aura(hx,hy,34*k,30*k,'#a16207',.55*k);
   for(let i=0;i<5;i++){const an=i/5*PI*2+T*2;roca(hx+Math.cos(an)*18*k,hy+Math.sin(an)*12*k,5*k,an,i,k)}}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){estrella4(g.x,g.y,110*(1-u*.4),'#fef3c7',1-u,u);for(let i=0;i<8;i++){const an=i/8*PI*2,r=20+u*80;roca(g.x+Math.cos(an)*r,g.y+Math.sin(an)*r*.7,8*(1-u*.4),an+u*6,i,1-u)}}}}
};
})();
