// Última Baza (last-resort): el Pokémon reúne todo lo que le queda: destellos y estrellas blancas y doradas giran hacia él,
// carga como un cometa brillante y el golpe estalla en una gran estrella de luz con anillos y chispas.
(()=>{
const CARGA=.42,VIAJE=.18,DUR=1.5;
CUSTOM['last-resort']={
 mv:{cu:'last-resort',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Última Baza',key:'last-resort',p:140,cd:5,c:1,r:300,u:0,tk:0,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'last-resort',est:'contacto'}),
 start(m,tg,p){m.sc={id:'last-resort',t:0,p};nuevaFx('last-resort',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);shk=Math.max(shk,13);destello(C.x,C.y,'#fff',64);luz(C.x,C.y+20,'#fde68a',140,.6);s.est={x:C.x,y:C.y,T0:T};
   for(let i=0;i<24;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(160,360),vy:Math.sin(a)*R(160,360),l:R(.4,.8),c:i%2?'#fde68a':'#fff',s:R(4,7),sh:'s',g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);rastro(e,o,6);if(o.sc&&o.sc.est)e.est=o.sc.est;
  if(e.t<CARGA)for(let i=0;i<2;i++){const a=R(0,7),r=R(50,80);pt({x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r*.8,vx:-Math.cos(a)*r*2.6+Math.sin(a)*120,vy:-Math.sin(a)*r*2.2-Math.cos(a)*120,l:.35,c:i?'#fde68a':'#fff',s:R(3,6),sh:'s',g:1})}
  if(o.embiste)pt({x:C.x+R(-10,10),y:C.y+R(-10,10),vx:-Math.cos(o.a)*260,vy:-Math.sin(o.a)*260,l:.35,c:'#fde68a',s:R(3,6),sh:'s',g:1})},
 esuelo(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE?1:clamp01(1-(e.t-CARGA-VIAJE)/.3);aura(o.x,o.y+2,56,26,'#eab308',.4*a);aura(C.x,C.y,48*k,56*k,'#fde68a',.6*a);elipse(o.x,o.y+4,40,'#fef9c3',.7*a,3)},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE?1:clamp01(1-(e.t-CARGA-VIAJE)/.3);
  dibujaRastro(e,o,'brightness(2.4) sepia(.6)');
  if(a>0){for(let i=0;i<3;i++)estrella4(C.x+Math.cos(T*5+i*2.1)*30*k,C.y+Math.sin(T*5+i*2.1)*20*k,10,'#fff',a*k,T*4)}
  // gran estrella del golpe
  const s=e.est;if(s){const u=(T-s.T0)/.6;if(u<1){estrella5(s.x,s.y,30+u*50,'rgba(253,224,71,.85)',1-u,u*1.5);estrella5(s.x,s.y,18+u*30,'#fff',1-u,u*1.5);elipse(s.x,s.y,30+u*80,'#fde68a',1-u,5*(1-u)+1,1)}}}
};
})();
