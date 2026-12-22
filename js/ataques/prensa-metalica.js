// Prensa Metálica (hard-press) — como en Espada y Escudo: el Pokémon se echa encima del rival y lo aplasta con su cuerpo
// metálico: dos placas de acero se cierran sobre él como una prensa, con chispas y un golpe seco de metal. Cuantos más
// PS le queden al rival más pega (lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.14,CIERRA=.16,DUR=1.6;
function placa(x,y,w,h,a){if(a<=0)return;cx.save();cx.globalAlpha=clamp01(a);const g=cx.createLinearGradient(x,y-h/2,x,y+h/2);g.addColorStop(0,'#f1f5f9');g.addColorStop(.5,'#94a3b8');g.addColorStop(1,'#475569');
 cx.fillStyle=g;cx.strokeStyle='#1e293b';cx.lineWidth=2;cx.beginPath();cx.roundRect(x-w/2,y-h/2,w,h,4);cx.fill();cx.stroke();cx.fillStyle='#334155';for(const dx of [-w*.35,w*.35])for(const dy of [-h*.3,h*.3]){cx.beginPath();cx.arc(x+dx,y+dy,2.2,0,7);cx.fill()}cx.restore()}
CUSTOM['hard-press']={
 mv:{cu:'hard-press',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Prensa Metálica',key:'hard-press',p:100,cd:4.5,c:1,r:300,u:0,tk:1,t:'steel',cat:'phy',acc:100,sty:'hit',cu:'hard-press',est:'contacto'}),
 start(m,tg,p){m.sc={id:'hard-press',t:0,p};nuevaFx('hard-press',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:CIERRA+.35,rebote:.6,sep:30,alGolpe(tg){s.go={T0:T,tg}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const s=o.sc;if(s&&s.go&&!e.G)e.G=s.go;const G=e.G;if(!G)return;const t=G.tg;
  if(t&&!t.dead){const C=cen(t);G.x=C.x;G.y=C.y}
  if(T-G.T0>=CIERRA&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12;t.sqz=.4}shk=Math.max(shk,13);imp(G.x,G.y,'steel',1.6);destello(G.x,G.y,'#f8fafc',50);
   for(let i=0;i<18;i++){const sg=i%2?1:-1;pt({x:G.x+sg*R(30,44),y:G.y+R(-20,20),vx:sg*R(120,300),vy:R(-160,60),l:R(.3,.5),c:i%3?'#fde047':'#fff',s:R(2,3.5),sh:'v',g:1})}}},
 edraw(e){const G=e.G;if(!G){if(e.t<CARGA){const C=cen(e.o),k=e.t/CARGA;aura(C.x,C.y,40,44,'#94a3b8',.4*k)}return}
  const d=T-G.T0,a=d<.06?d/.06:d>CIERRA+.25?1-(d-CIERRA-.25)/.3:1;if(a<=0)return;const sep=d<CIERRA?lerp(80,30,(d/CIERRA)**2):30;
  placa(G.x-sep,G.y,22,74,a);placa(G.x+sep,G.y,22,74,a);if(d>=CIERRA){const u=(d-CIERRA)/.35;if(u<1){estrella4(G.x,G.y,60*(1-u*.4),'#f1f5f9',1-u,u);elipse(G.x,G.y,20+u*60,'#cbd5e1',1-u,4*(1-u)+1,.7)}}}
};
})();
