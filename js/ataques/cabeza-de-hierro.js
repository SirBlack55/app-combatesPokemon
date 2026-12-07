// Cabeza de Hierro (iron-head) — como en los juegos: la cabeza del Pokémon se recubre de acero (brillo plateado con
// destellos que la recorren), embiste de cabeza dejando copias metálicas y el golpe suena a hierro: un gran destello
// plateado, chispas y un aro metálico. Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.13,DUR=1.3,FILTRO='grayscale(1) brightness(1.6) contrast(1.2)';
CUSTOM['iron-head']={
 mv:{cu:'iron-head',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Cabeza de Hierro',key:'iron-head',p:80,cd:3.9,c:1,r:300,u:0,tk:1,t:'steel',cat:'phy',acc:100,sty:'hit',cu:'iron-head',est:'contacto'}),
 start(m,tg,p){m.sc={id:'iron-head',t:0,p};nuevaFx('iron-head',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.75,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,12);imp(C.x,C.y,'steel',1.5);destello(C.x,C.y,'#f8fafc',60);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(180,380),vy:Math.sin(a)*R(180,380),l:R(.25,.45),c:i%2?'#fde047':'#f1f5f9',s:R(2,3.5),sh:'v',g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;dibujaRastro(e,o,FILTRO);
  if(e.t<CARGA+VIAJE+.05){const k=clamp01(e.t/CARGA),C=cen(o),hx=C.x+Math.cos(o.a)*12,hy=C.y-16;
   // casco de acero sobre la cabeza con un brillo que lo recorre
   cx.save();cx.globalAlpha=.75*k;const G=cx.createLinearGradient(hx-24,hy-20,hx+24,hy+20);G.addColorStop(0,'#64748b');G.addColorStop(.5,'#f8fafc');G.addColorStop(1,'#475569');cx.fillStyle=G;
   cx.beginPath();cx.ellipse(hx,hy,24*k,18*k,0,0,7);cx.fill();cx.strokeStyle='#e2e8f0';cx.lineWidth=2;cx.stroke();cx.restore();
   const q=(e.t*2.2)%1;estrella4(hx-20+q*40,hy-12+q*8,12*k,'#fff',k*(1-Math.abs(q-.5)*2),q*3)}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){estrella4(g.x,g.y,74*(1-u*.4),'#f1f5f9',1-u,u);elipse(g.x,g.y,16+u*70,'#cbd5e1',1-u,6*(1-u)+1,1);elipse(g.x,g.y,10+u*46,'#fff',1-u,2,1)}}}
};
})();
