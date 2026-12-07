// Puño Hielo (ice-punch): el puño del Pokémon se cubre de un bloque de hielo con cristales y vaho frío, embiste y golpea:
// el hielo revienta en esquirlas, sale un copo de escarcha y el suelo bajo el rival queda escarchado.
(()=>{
const CARGA=.34,VIAJE=.17,DUR=1.4;
function puno(x,y,s,rot,a){cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);aura(0,0,s*1.6,s*1.6,'#38bdf8',.5);
 cx.fillStyle='rgba(186,230,253,.9)';cx.strokeStyle='#f0f9ff';cx.lineWidth=2;cx.lineJoin='round';cx.beginPath();
 for(let i=0;i<8;i++){const an=i/8*PI*2,q=s*(i%2?.75:1.05);cx.lineTo(Math.cos(an)*q,Math.sin(an)*q)}cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='rgba(255,255,255,.8)';cx.beginPath();cx.moveTo(-s*.5,-s*.6);cx.lineTo(0,-s*.95);cx.lineTo(-s*.1,-s*.2);cx.closePath();cx.fill();
 for(let i=0;i<3;i++){const an=-1+i;cx.fillStyle='#e0f2fe';cx.beginPath();cx.moveTo(Math.cos(an)*s*.9,Math.sin(an)*s*.9);cx.lineTo(Math.cos(an)*s*1.5,Math.sin(an)*s*1.5);cx.lineTo(Math.cos(an+.25)*s*.9,Math.sin(an+.25)*s*.9);cx.closePath();cx.fill()}
 cx.restore()}
CUSTOM['ice-punch']={
 mv:{cu:'ice-punch',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Puño Hielo',key:'ice-punch',p:75,cd:3.6,c:1,r:300,u:0,tk:0,t:'ice',cat:'phy',acc:100,sty:'hit',cu:'ice-punch',est:'contacto'}),
 start(m,tg,p){m.sc={id:'ice-punch',t:0,p};nuevaFx('ice-punch',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:.7,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);shk=Math.max(shk,11);imp(C.x,C.y,'ice',1.5);destello(C.x,C.y,'#f0f9ff',52);s.go={x:C.x,y:C.y,yb:tg.y,T0:T};
   typeof marcaSuelo==='function'&&marcaSuelo(tg.x,tg.y+6,'ice',1.2);
   for(let i=0;i<24;i++){const a=R(0,7),v=R(150,380);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,gy:600,l:R(.5,.9),c:i%3?'#e0f2fe':'#7dd3fc',s:R(3,6),sh:'d',r:a,vr:R(-10,10),g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE){const C=cen(o),x=C.x+Math.cos(o.a)*24,y=C.y+6;pt({x:x+R(-10,10),y:y+R(-10,10),vx:R(-20,20),vy:R(10,50),l:.5,c:'#f1f5f9',s:R(3,6)});if(Math.random()<.4)pt({x:x+R(-14,14),y:y+R(-14,14),l:.3,c:'#fff',s:R(2,3),sh:'s',g:1})}},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA);
  if(e.t<CARGA+VIAJE+.02)puno(C.x+Math.cos(o.a)*(24+(o.embiste?10:0)),C.y+6,14*k+2,T*.5,1);
  const g=e.go;if(g){const u=(T-g.T0)/.55;if(u>0&&u<1){estrella4(g.x,g.y,60*(1-u*.3),'#bae6fd',1-u,u);elipse(g.x,g.yb+4,20+u*90,'#e0f2fe',1-u,5*(1-u)+1)}}}
};
})();
