// Choque Anímico (spirit-break) — como en Sol y Luna: el Pokémon se envuelve en un aura rosa brillante, se lanza y
// golpea al rival con todas sus fuerzas; el golpe estalla en estrellas y corazones rotos rosas que quiebran su ánimo
// (baja su At. Esp.: las flechas salen solas). Choca como embestida.
(()=>{
const CARGA=.28,VIAJE=.12,DUR=1.5;
function corazonRoto(x,y,s,a,sep){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.fillStyle='#f472b6';cx.strokeStyle='#fff';cx.lineWidth=1.3;
 for(const sg of [-1,1]){cx.save();cx.translate(sg*sep,0);cx.rotate(sg*sep*.04);cx.beginPath();cx.moveTo(0,s*.35);if(sg<0){cx.bezierCurveTo(-s*1.1,-s*.3,-s*.5,-s*1.05,0,-s*.45);cx.lineTo(-s*.15,-s*.1);cx.lineTo(s*.1,s*.1)}else{cx.lineTo(s*.1,s*.1);cx.lineTo(-s*.15,-s*.1);cx.lineTo(0,-s*.45);cx.bezierCurveTo(s*.5,-s*1.05,s*1.1,-s*.3,0,s*.35)}cx.closePath();cx.fill();cx.stroke();cx.restore()}cx.restore()}
CUSTOM['spirit-break']={
 mv:{cu:'spirit-break',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Choque Anímico',key:'spirit-break',p:75,cd:3.8,c:1,r:300,u:0,tk:1,t:'fairy',cat:'phy',acc:100,sty:'hit',cu:'spirit-break',est:'contacto'}),
 start(m,tg,p){m.sc={id:'spirit-break',t:0,p};nuevaFx('spirit-break',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,sqz:.3,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T,tg};tg.flash=.12;shk=Math.max(shk,11);imp(C.x,C.y,'fairy',1.5);destello(C.x,C.y,'#fce7f3',60);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300),l:R(.4,.7),c:i%2?'#f9a8d4':'#fff',s:R(2,4),sh:'s',r:a,g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'sepia(1) saturate(4) hue-rotate(280deg) brightness(1.3)');const k=e.go?clamp01(1-(T-e.go.T0)/.2):clamp01(e.t/CARGA);if(k>0)aura(C.x,C.y,42,48,'#ec4899',.45*k*(.7+.3*Math.sin(T*25)));
  const g=e.go;if(g){const d=T-g.T0,u=d/.6;if(u<1){estrella4(g.x,g.y,64*(1-u*.4),'#fdf2f8',1-u,u);for(let i=0;i<2;i++){const q=clamp01(u*1.4-i*.2);elipse(g.x,g.y,14+q*70,'#f472b6',1-q,5*(1-q)+1,.8)}}
   const t=g.tg;if(t&&!t.dead&&d<1.1){const C2=cen(t);corazonRoto(C2.x,C2.y-44-d*10,14,clamp01(d/.1)*clamp01((1.1-d)/.3),clamp01((d-.2)/.3)*6)}}}
};
})();
