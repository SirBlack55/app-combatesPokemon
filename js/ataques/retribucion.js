// Retribución (return) — como en los juegos: el Pokémon, lleno de cariño por su entrenador, brilla con destellos y
// corazones, embiste con todas sus ganas dejando una estela de brillos y el golpe estalla en estrellas y destellos de
// colores. Choca como embestida.
(()=>{
const CARGA=.32,VIAJE=.13,DUR=1.4;
function corazon(x,y,s,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.fillStyle='#fb7185';cx.strokeStyle='#be123c';cx.lineWidth=1.3;cx.beginPath();
 cx.moveTo(0,s*.35);cx.bezierCurveTo(-s*1.1,-s*.3,-s*.5,-s*1.05,0,-s*.45);cx.bezierCurveTo(s*.5,-s*1.05,s*1.1,-s*.3,0,s*.35);cx.closePath();cx.fill();cx.stroke();cx.restore()}
CUSTOM['return']={
 mv:{cu:'return',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Retribución',key:'return',p:102,cd:4.4,c:1,r:300,u:0,tk:1,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'return',est:'contacto'}),
 start(m,tg,p){m.sc={id:'return',t:0,p};nuevaFx('return',m,tg,{life:DUR,p,co:[]})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,alCargar(u){m.z=Math.abs(Math.sin(u*PI*2))*10},
  alGolpe(tg){m.z=0;golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,11);imp(C.x,C.y,'normal',1.4);destello(C.x,C.y,'#fff',56);
   for(let i=0;i<20;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,340),vy:Math.sin(a)*R(150,340),l:R(.4,.7),c:['#fde047','#f9a8d4','#93c5fd','#fff'][i%4],s:R(3,5),sh:'s',r:a,g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;const C=cen(o);
  if(e.t<CARGA&&Math.random()<.12)e.co.push({x:C.x+R(-24,24),y:C.y-20,T0:T});e.co=e.co.filter(c=>T-c.T0<.7);
  if(e.t<CARGA+VIAJE&&Math.random()<.7)pt({x:C.x+R(-22,22),y:C.y+R(-20,26),vx:R(-20,20),vy:-R(20,60),l:.4,c:Math.random()<.5?'#fde047':'#fff',s:R(2.5,4),sh:'s',r:R(0,6),g:1})},
 edraw(e){const o=e.o;for(const c of e.co){const u=(T-c.T0)/.7;corazon(c.x,c.y-u*40,7,1-u)}
  if(e.t<CARGA+VIAJE){const C=cen(o);glow(C.x,C.y,30,'#fef9c3',.4*clamp01(e.t/CARGA))}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){for(let i=0;i<5;i++){const an=i/5*PI*2+u*2;estrella5(g.x+Math.cos(an)*u*50,g.y+Math.sin(an)*u*40,10*(1-u*.5),['#fde047','#f9a8d4','#93c5fd','#86efac','#fdba74'][i],1-u,an)}estrella4(g.x,g.y,66*(1-u*.4),'#fff',1-u,u)}}}
};
})();
