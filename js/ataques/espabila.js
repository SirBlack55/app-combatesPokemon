// Espabila (wake-up-slap) — como en Diamante y Perla: el Pokémon se lanza y le da al rival un bofetón con la mano
// abierta: una palma blanca se estampa contra él con un «¡PLAF!» y un «!» de sobresalto. Si el rival estaba dormido
// pega el doble y lo despierta (lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.24,VIAJE=.12,DUR=1.4;
function palma(x,y,s,an,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.fillStyle='#fef3c7';cx.strokeStyle='#92400e';cx.lineWidth=2;
 cx.beginPath();cx.ellipse(0,0,s*.55,s*.6,0,0,7);cx.fill();cx.stroke();for(let i=0;i<4;i++){const fx=(i-1.5)*s*.26;cx.beginPath();cx.ellipse(fx,-s*.75,s*.12,s*.3,0,0,7);cx.fill();cx.stroke()}
 cx.beginPath();cx.ellipse(s*.6,-s*.05,s*.28,s*.12,-.6,0,7);cx.fill();cx.stroke();cx.restore()}
CUSTOM['wake-up-slap']={
 mv:{cu:'wake-up-slap',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Espabila',key:'wake-up-slap',p:70,cd:3.6,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'hit',cu:'wake-up-slap',est:'contacto'}),
 start(m,tg,p){m.sc={id:'wake-up-slap',t:0,p};nuevaFx('wake-up-slap',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T,tg,sg:Math.cos(m.a)>=0?1:-1};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'fighting',1.2)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const g=e.go;if(!g)return;const d=T-g.T0,u=d/.5;
  if(u<1){const pop=1+.3*Math.max(0,1-d/.08);palma(g.x-g.sg*6,g.y-4,34*pop,g.sg*.3,1-clamp01((u-.5)*2));for(let i=0;i<6;i++){const an=i/6*PI*2;cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#fde68a';cx.lineWidth=3;cx.lineCap='round';cx.beginPath();cx.moveTo(g.x+Math.cos(an)*30,g.y+Math.sin(an)*30);cx.lineTo(g.x+Math.cos(an)*(42+u*20),g.y+Math.sin(an)*(42+u*20));cx.stroke();cx.restore()}}
  const t=g.tg;if(t&&!t.dead&&d>.05&&d<1){const C=cen(t),a=clamp01((d-.05)/.08)*clamp01((1-d)/.25),y=C.y-50-Math.min(1,d/.1)*6;cx.save();cx.globalAlpha=a;cx.font='900 30px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.lineWidth=5;cx.strokeStyle='#7f1d1d';cx.fillStyle='#fde047';cx.strokeText('!',C.x+18,y);cx.fillText('!',C.x+18,y);cx.restore()}}
};
})();
