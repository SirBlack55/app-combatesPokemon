// Puño Fuego (fire-punch) — como en los juegos: el puño del Pokémon se envuelve en llamas, embiste y le da un puñetazo
// al rival que estalla en una bola de fuego con chispas (puede quemar: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.26,VIAJE=.13,DUR=1.3;
CUSTOM['fire-punch']={
 mv:{cu:'fire-punch',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Puño Fuego',key:'fire-punch',p:75,cd:3.7,c:1,r:300,u:0,tk:1,t:'fire',cat:'phy',acc:100,sty:'punch',cu:'fire-punch',est:'contacto'}),
 start(m,tg,p){m.sc={id:'fire-punch',t:0,p};nuevaFx('fire-punch',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.85,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,10);imp(C.x,C.y,'fire',1.5);luz(tg.x,tg.y,'#f97316',140,.5);
   for(let i=0;i<20;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300)-60,l:R(.4,.7),c:['#fde047','#fb923c','#ef4444'][i%3],s:R(3,6),g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE){const C=cen(o),x=C.x+Math.cos(o.a)*24,y=C.y+6;for(let i=0;i<2;i++)pt({x:x+R(-6,6),y:y+R(-6,6),vx:R(-20,20)-Math.cos(o.a)*(o.embiste?200:0),vy:-R(60,140),l:R(.25,.45),c:i?'#fde047':'#f97316',s:R(3,6),g:1})}},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE+.05){const k=suave(e.t/CARGA),C=cen(o),x=C.x+Math.cos(o.a)*24,y=C.y+6;aura(x,y,26*k,26*k,'#ea580c',.6*k);glow(x,y,16*k,'#fde68a',.9*k);
   cx.save();cx.translate(x,y);cx.rotate(o.a);cx.globalAlpha=k;cx.fillStyle='#fff7ed';cx.strokeStyle='#ea580c';cx.lineWidth=2.5;cx.beginPath();cx.roundRect(-9,-7,18,14,6);cx.fill();cx.stroke();cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){aura(g.x,g.y,40+u*40,40+u*40,'#ea580c',.6*(1-u));glow(g.x,g.y,50*(1-u)+10,'#fde68a',1-u);estrella4(g.x,g.y,64*(1-u*.4),'#fff7ed',1-u,u)}}}
};
})();
