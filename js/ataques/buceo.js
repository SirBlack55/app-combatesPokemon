// Buceo (dive) — como en los juegos: el Pokémon salta y se zambulle de cabeza en un charco de agua que se abre bajo él
// (gran salpicón); bajo el agua no se le puede golpear (salvo con Surf o Torbellino) y su estela de ondas avanza por el
// suelo hasta el rival; allí revienta hacia arriba en una columna de agua y le golpea desde abajo. Deja un charco.
// Con animación propia el ataque entero va aquí (conversor.js no le pone el "dos turnos" de dosturnos.js).
(()=>{
const SALTA=.32,LLEGA=.85,DUR=1.8;
CUSTOM['dive']={
 mv:{cu:'dive',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Buceo',key:'dive',p:80,cd:5,c:1,r:300,u:0,tk:0,t:'water',cat:'phy',acc:100,sty:'hit',cu:'dive',est:'contacto'}),
 start(m,tg,p){const s={id:'dive',t:0,p,x0:m.x,y0:m.y};m.sc=s;nuevaFx('dive',m,tg,{life:DUR,p,sc:s,x0:m.x,y0:m.y})},
 run(m,dt,s){const t=s.t,tg=m.tg,fuera=()=>{m.hide=false;m.inv=null};
  if(m.dead){fuera();return true}
  if(s.h){const u=clamp01((t-LLEGA)/.45);m.z=Math.sin(u*PI)*70;m.tilt=u<.6?Math.sin(u*PI*2)*.3:0;return t>=LLEGA+.5}
  if(!tg||tg.dead){fuera();m.z=0;return t>.05}
  if(t<SALTA){const u=t/SALTA;m.z=Math.sin(u*PI)*36;m.sqz=u>.8?.3:0;m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);return false}
  m.hide=true;m.inv='dive';m.z=0;m.sqz=0;
  if(t<LLEGA){if(s.xa==null){s.xa=m.x;s.ya=m.y}const u=suave((t-SALTA)/(LLEGA-SALTA-.08));m.x=lerp(s.xa,tg.x,u);m.y=lerp(s.ya,tg.y+2,u);return false}
  s.h=1;fuera();m.x=tg.x;m.y=tg.y+2;golpe(tg,m,s.p);tg.flash=.12;shk=Math.max(shk,12);s.go={x:tg.x,y:tg.y,T0:T};const C=cen(tg);imp(C.x,C.y+20,'water',1.6);
  for(let i=0;i<30;i++)pt({x:tg.x+R(-16,16),y:tg.y,vx:R(-110,110),vy:-R(300,560),gy:1000,l:R(.6,1),c:['#38bdf8','#bae6fd','#fff','#0ea5e9'][i%4],s:R(3,6)});
  return false},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){o.hide=false;o.inv=null;e.life=0;return}const s=o.sc===e.sc?e.sc:null;
  if(!s&&!e.sc.h&&!e.suelto){e.suelto=1;if(o.inv==='dive'){o.inv=null;o.hide=false}}   // si algo cortó el ataque, que no se quede bajo el agua
  if(e.t>=SALTA&&!e.zam){e.zam=1;shk=Math.max(shk,5);for(let i=0;i<20;i++)pt({x:e.x0+R(-14,14),y:e.y0,vx:R(-120,120),vy:-R(150,380),gy:900,l:R(.5,.8),c:i%2?'#38bdf8':'#e0f2fe',s:R(3,5)})}
  if(e.sc.go&&!e.go){e.go=e.sc.go;nuevaFx('_charcoV',o,null,{deco:true,life:5,x:e.go.x,y:e.go.y+4})}
  if(e.t>SALTA&&e.t<LLEGA&&Math.random()<.5)pt({x:o.x+R(-16,16),y:o.y+R(-4,6),vx:R(-20,20),vy:-R(20,60),l:.3,c:'#bae6fd',s:R(2,3)})},
 esuelo(e){
  // charco donde se zambulle
  const k=e.t<SALTA?suave(e.t/.2):clamp01(1-(e.t-SALTA)/.4);if(k>0){cx.save();cx.globalAlpha=k;cx.fillStyle='rgba(14,116,144,.75)';cx.beginPath();cx.ellipse(e.x0,e.y0+4,34,14,0,0,7);cx.fill();cx.strokeStyle='#bae6fd';cx.lineWidth=2.5;cx.stroke();cx.restore()}
  if(e.t>=SALTA){const u=(e.t-SALTA)/.5;if(u<1)elipse(e.x0,e.y0+4,20+u*60,'#e0f2fe',1-u,4*(1-u)+1)}
  // bajo el rival: el agua se arremolina antes de reventar
  const o=e.o,g=e.go;if(!g&&e.t>LLEGA-.25&&e.t<LLEGA){const q=(e.t-LLEGA+.25)/.25;elipse(o.x,o.y+2,30+q*10,'#38bdf8',q,4)}
  if(g){const u=(T-g.T0)/.6;if(u<1)elipse(g.x,g.y+4,24+u*80,'#bae6fd',1-u,6*(1-u)+1)}},
 edraw(e){
  // salpicón de la zambullida
  if(e.t>=SALTA&&e.t<SALTA+.4){const u=(e.t-SALTA)/.4;cx.save();cx.globalAlpha=1-u;cx.fillStyle='#bae6fd';for(let i=0;i<9;i++){const an=-PI+i/8*PI,L=(18+u*34)*(i%2?1:.7);cx.beginPath();cx.ellipse(e.x0+Math.cos(an)*L,e.y0-8+Math.sin(an)*L*1.2,3,8*(1-u)+2,an+PI/2,0,7);cx.fill()}cx.restore()}
  // columna de agua que revienta bajo el rival
  const g=e.go;if(g){const u=(T-g.T0)/.6;if(u<1){const h=150*Math.sin(Math.min(1,u*2)*PI*.5)*(1-u*.5),w=24*(1-u*.3);cx.save();cx.globalAlpha=1-u*u;
    const G=cx.createLinearGradient(0,g.y-h,0,g.y);G.addColorStop(0,'rgba(224,242,254,.9)');G.addColorStop(1,'rgba(14,165,233,.85)');cx.fillStyle=G;
    cx.beginPath();cx.moveTo(g.x-w,g.y);cx.quadraticCurveTo(g.x-w*.8,g.y-h*.6,g.x-w*.5+Math.sin(T*20)*3,g.y-h);cx.quadraticCurveTo(g.x,g.y-h-14,g.x+w*.5,g.y-h);cx.quadraticCurveTo(g.x+w*.8,g.y-h*.6,g.x+w,g.y);cx.closePath();cx.fill();
    cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=2;cx.beginPath();cx.moveTo(g.x-w*.4,g.y-6);cx.lineTo(g.x-w*.25,g.y-h*.9);cx.stroke();cx.restore()}}}
};
})();
