// Ataque Ala (wing-attack) — como en los juegos: el Pokémon abre las alas, vuela rasante hacia el rival y le golpea con
// las dos alas a la vez: dos arcos blancos que se cruzan, con plumas que salen volando. Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.15,DUR=1.4;
function ala(x,y,an,sg,ab,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.scale(1,sg);cx.rotate(-ab);cx.globalAlpha=clamp01(a);
 for(let i=0;i<5;i++){const L=40-i*5,w=7;cx.save();cx.rotate(i*.18);cx.fillStyle=i%2?'#f1f5f9':'#e0f2fe';cx.strokeStyle='#94a3b8';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(-L*.4,w,-L,w*.4);cx.quadraticCurveTo(-L*.5,-w*.4,0,0);cx.fill();cx.stroke();cx.restore()}cx.restore()}
function pluma(x,y,an,a){cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.fillStyle='#f8fafc';cx.strokeStyle='#94a3b8';cx.lineWidth=1;cx.beginPath();cx.ellipse(0,0,9,3,0,0,7);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(-9,0);cx.lineTo(9,0);cx.stroke();cx.restore()}
CUSTOM['wing-attack']={
 mv:{cu:'wing-attack',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Ataque Ala',key:'wing-attack',p:60,cd:3.2,c:1,r:300,u:0,tk:1,t:'flying',cat:'phy',acc:100,sty:'slash',cu:'wing-attack',est:'contacto'}),
 start(m,tg,p){m.sc={id:'wing-attack',t:0,p};nuevaFx('wing-attack',m,tg,{life:DUR,p,pl:Array.from({length:8},()=>({an:R(0,7),v:R(60,140),r:R(0,7)}))})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'flying',1.3)}});
  if(m.embiste)m.z=10;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'brightness(1.8) saturate(.3)');
  if(!e.go||T-e.go.T0<.15){const k=e.go?clamp01((T-e.go.T0)/.15):0,ab=e.t<CARGA?.9*clamp01(e.t/CARGA)+Math.sin(T*30)*.15:lerp(.9,-.6,k),a=e.go?1-k:clamp01(e.t/.1);ala(C.x,C.y,o.a+PI,1,ab,a);ala(C.x,C.y,o.a+PI,-1,ab,a)}
  const g=e.go;if(g){const d=T-g.T0,u=d/.45;if(u<1){cx.save();cx.lineCap='round';for(const sg of [1,-1])for(const [lw,c] of [[12,'rgba(186,230,253,.5)'],[4,'#fff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.5);cx.beginPath();cx.arc(g.x-Math.cos(g.an)*20,g.y-Math.sin(g.an)*20,46,g.an+sg*(.2+u*.3),g.an+sg*(1.4+u*.3),sg<0);cx.stroke()}cx.restore();estrella4(g.x,g.y,44*(1-u*.4),'#fff',1-u,u)}
   if(d<1)for(const p of e.pl){const x=g.x+Math.cos(p.an)*p.v*d,y=g.y+Math.sin(p.an)*p.v*d*.6+d*d*60;pluma(x,y,p.r+d*4,1-d)}}}
};
})();
