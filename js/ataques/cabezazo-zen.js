// Cabezazo Zen (zen-headbutt) — como en los juegos: el Pokémon concentra energía psíquica en la cabeza (aura rosa y
// anillos que giran alrededor de ella), embiste dejando copias rosadas de sí mismo y el golpe estalla en ondas psíquicas
// rosas. Choca como embestida.
(()=>{
const CARGA=.32,VIAJE=.14,DUR=1.35,FILTRO='sepia(1) saturate(6) hue-rotate(280deg) brightness(1.25)';
CUSTOM['zen-headbutt']={
 mv:{cu:'zen-headbutt',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Cabezazo Zen',key:'zen-headbutt',p:80,cd:3.9,c:1,r:300,u:0,tk:1,t:'psychic',cat:'phy',acc:90,sty:'hit',cu:'zen-headbutt',est:'contacto'}),
 start(m,tg,p){m.sc={id:'zen-headbutt',t:0,p};nuevaFx('zen-headbutt',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.7,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,11);imp(C.x,C.y,'psychic',1.4);destello(C.x,C.y,'#fce7f3',50)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,6);if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE&&Math.random()<.6){const C=cen(o),a=R(0,7);pt({x:C.x+Math.cos(a)*34,y:C.y-14+Math.sin(a)*20,vx:-Math.cos(a)*60,vy:-Math.sin(a)*40,l:.3,c:Math.random()<.5?'#f472b6':'#fbcfe8',s:R(2,3.5),sh:'s',g:1})}},
 esuelo(e){const o=e.o,a=e.t<CARGA+VIAJE?clamp01(e.t/CARGA):0;if(a>0)aura(o.x,o.y+2,52,22,'#db2777',.45*a)},
 edraw(e){const o=e.o;dibujaRastro(e,o,FILTRO);
  if(e.t<CARGA+VIAJE+.05){const k=clamp01(e.t/CARGA),C=cen(o),hx=C.x+Math.cos(o.a)*12,hy=C.y-16;
   aura(hx,hy,30+k*10,26+k*8,'#ec4899',.55*k);glow(hx,hy,16+k*8,'#fbcfe8',.7*k);
   cx.save();cx.lineCap='round';for(let i=0;i<2;i++){const r=20+i*9,an=T*(10-i*4)+i;cx.globalAlpha=k;cx.strokeStyle=i?'#f9a8d4':'#fdf2f8';cx.lineWidth=2.5;cx.beginPath();cx.ellipse(hx,hy,r,r*.4,i*.5-.25,an,an+4);cx.stroke()}cx.restore()}
  const g=e.go;if(g){const d=T-g.T0;for(let i=0;i<3;i++){const u=(d-i*.07)/.45;if(u>0&&u<1)elipse(g.x,g.y,12+u*80,i%2?'#fbcfe8':'#ec4899',1-u,6*(1-u)+1,.8)}
   const u=d/.35;if(u<1)estrella4(g.x,g.y,64*(1-u*.4),'#fce7f3',1-u,u)}}
};
})();
