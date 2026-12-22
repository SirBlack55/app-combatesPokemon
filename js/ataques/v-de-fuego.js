// V de Fuego (v-create) — como en Blanco y Negro: el Pokémon se envuelve en llamas que forman una enorme «V» ardiente en
// su frente (fuego rojo, naranja y azul en el centro), se lanza contra el rival y lo arrolla con una explosión de fuego
// con forma de V; deja el suelo en llamas (luego bajan su Defensa, Def. Esp. y Velocidad: las flechas salen solas).
// Choca como embestida.
(()=>{
const CARGA=.45,VIAJE=.18,DUR=1.9;
function uve(x,y,an,s,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.globalCompositeOperation='lighter';
 for(const [w,c] of [[18,'rgba(220,38,38,.7)'],[11,'#f97316'],[5,'#fde047'],[2,'#bfdbfe']]){cx.strokeStyle=c;cx.lineWidth=w*s;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();cx.moveTo(-26*s,-34*s);cx.lineTo(18*s,0);cx.lineTo(-26*s,34*s);cx.stroke()}cx.restore()}
CUSTOM['v-create']={
 mv:{cu:'v-create',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'V de Fuego',key:'v-create',p:180,cd:7,c:1,r:300,u:0,tk:1,t:'fire',cat:'phy',acc:95,sty:'hit',cu:'v-create',est:'contacto'}),
 start(m,tg,p){m.sc={id:'v-create',t:0,p,fx0:m.x,fy0:m.y};nuevaFx('v-create',m,tg,{life:DUR,p})},
 run(m,dt,s){if(s.t<CARGA&&!m.dead){s.fx0=m.x;s.fy0=m.y}return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.6,sep:30,sqz:.4,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T,gx:tg.x,gy:tg.y};tg.flash=.15;shk=Math.max(shk,18);imp(C.x,C.y,'fire',2);destello(C.x,C.y,'#fff7ed',90);luz(tg.x,tg.y,'#f97316',240,.7);
   rastroFuego(m,s.fx0,s.fy0,m.x,m.y,{w:24,dura:3});for(let i=0;i<30;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,400),vy:Math.sin(a)*R(150,400)-60,l:R(.4,.9),c:['#fde047','#f97316','#dc2626','#93c5fd'][i%4],s:R(4,8),g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go;if(!e.go){const C=cen(o);for(let i=0;i<2;i++)pt({x:C.x+R(-24,24),y:C.y+R(0,24),vx:R(-20,20),vy:-R(100,220),l:R(.3,.5),c:['#fde047','#f97316','#dc2626'][Math.floor(R(0,3))],s:R(4,7),g:1})}},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'sepia(1) saturate(7) hue-rotate(-20deg) brightness(1.2)');
  if(!e.go){const k=clamp01(e.t/CARGA);aura(C.x,C.y,48,54,'#dc2626',.5*k);uve(C.x+Math.cos(o.a)*16,C.y-4,o.a,.6+.6*k,k)}
  const g=e.go;if(g){const u=(T-g.T0)/.7;if(u<1){uve(g.x+Math.cos(g.an)*u*30,g.y+Math.sin(g.an)*u*15,g.an,1.4+u*1.2,1-u);aura(g.x,g.y,80+u*60,70+u*50,'#ea580c',.6*(1-u));glow(g.x,g.y,34*(1-u),'#fde047',1-u)}}}
};
})();
