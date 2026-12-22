// Sable Místico (secret-sword) — como en Blanco y Negro: de la cabeza del Pokémon sale un sable largo de energía
// mística azul y blanca; se lanza y le da al rival un tajo largo y luminoso que deja una estela de runas brillantes (es
// especial pero calcula el daño con la Defensa del rival: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.35,VIAJE=.14,DUR=1.6;
function sable(x,y,an,k,a){if(a<=0||k<=0)return;const L=110*k,w=8*k;cx.save();cx.translate(x,y);cx.rotate(an);aura(L*.5,0,L*.6,w*3,'#38bdf8',.4*a);cx.globalAlpha=clamp01(a);cx.globalCompositeOperation='lighter';
 const g=cx.createLinearGradient(0,-w,0,w);g.addColorStop(0,'#bae6fd');g.addColorStop(.5,'#fff');g.addColorStop(1,'#0ea5e9');cx.fillStyle=g;cx.beginPath();cx.moveTo(0,-w*.5);cx.quadraticCurveTo(L*.5,-w,L,0);cx.quadraticCurveTo(L*.5,w,0,w*.5);cx.closePath();cx.fill();cx.restore()}
CUSTOM['secret-sword']={
 mv:{cu:'secret-sword',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Sable Místico',key:'secret-sword',p:85,cd:4,c:1,r:300,u:0,tk:1,t:'fighting',cat:'spe',acc:100,sty:'slash',cu:'secret-sword',est:'contacto'}),
 start(m,tg,p){m.sc={id:'secret-sword',t:0,p};nuevaFx('secret-sword',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.45,rebote:.7,sep:36,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.14;shk=Math.max(shk,12);imp(C.x,C.y,'fighting',1.6);destello(C.x,C.y,'#e0f2fe',70)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);if(!e.go)sable(C.x,C.y-30,o.a-.8+(o.embiste?.8:0),clamp01(e.t/CARGA),1);
  const g=e.go;if(g){const d=T-g.T0,u=d/.7;if(u<1){const L=90,an=g.an+PI/2.8,x0=g.x-Math.cos(an)*L,y0=g.y-Math.sin(an)*L,q=clamp01(d/.1);cx.save();cx.lineCap='round';cx.globalCompositeOperation='lighter';
    for(const [lw,c] of [[22,'rgba(14,165,233,.35)'],[8,'#7dd3fc'],[3,'#fff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.5);cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x0+Math.cos(an)*2*L*q,y0+Math.sin(an)*2*L*q);cx.stroke()}cx.restore();
    for(let i=0;i<6;i++){const s=(i+.5)/6,x=lerp(x0,g.x+Math.cos(an)*L,s),y=lerp(y0,g.y+Math.sin(an)*L,s)-u*20;cx.save();cx.globalAlpha=(1-u)*q;cx.strokeStyle='#e0f2fe';cx.lineWidth=1.5;cx.beginPath();cx.arc(x,y,5,0,7);cx.moveTo(x-5,y);cx.lineTo(x+5,y);cx.moveTo(x,y-5);cx.lineTo(x,y+5);cx.stroke();cx.restore()}
    estrella4(g.x,g.y,60*(1-u*.4),'#f0f9ff',1-u,u)}}}
};
})();
