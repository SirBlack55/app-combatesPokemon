// Golpe Mordaza (throat-chop) — como en Sol y Luna: el Pokémon se lanza y le da un golpe seco de canto de mano al
// cuello del rival: un tajo oscuro horizontal con un destello, y al rival le sale un bocadillo tachado (no puede usar
// ataques de sonido un rato: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.12,DUR=1.5;
CUSTOM['throat-chop']={
 mv:{cu:'throat-chop',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Golpe Mordaza',key:'throat-chop',p:80,cd:3.9,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:100,sty:'hit',cu:'throat-chop',est:'contacto'}),
 start(m,tg,p){m.sc={id:'throat-chop',t:0,p};nuevaFx('throat-chop',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y-10,T0:T};tg.flash=.1;shk=Math.max(shk,10);imp(C.x,C.y,'dark',1.3)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const g=e.go;if(!g)return;const d=T-g.T0;
  if(d<.4){const u=d/.4,L=60*clamp01(u*6);cx.save();cx.lineCap='round';for(const [lw,c] of [[16,'rgba(30,27,75,.6)'],[6,'#7c3aed'],[2,'#f5f3ff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.4);cx.beginPath();cx.moveTo(g.x-L,g.y+4);cx.lineTo(g.x+L,g.y-4);cx.stroke()}cx.restore();estrella4(g.x,g.y,44*(1-u),'#ede9fe',1-u,u)}
  // bocadillo tachado: no puede hablar
  const t=e.tg;if(t&&!t.dead&&d>.1&&d<1.1){const C=cen(t),a=clamp01((d-.1)/.1)*clamp01((1.1-d)/.2),x=C.x+22,y=C.y-46;cx.save();cx.globalAlpha=a;cx.fillStyle='#fff';cx.strokeStyle='#1e293b';cx.lineWidth=2;
   cx.beginPath();cx.ellipse(x,y,14,10,0,0,7);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(x-6,y+8);cx.lineTo(x-12,y+16);cx.lineTo(x-1,y+9);cx.fill();
   cx.strokeStyle='#dc2626';cx.lineWidth=3;cx.beginPath();cx.moveTo(x-8,y-6);cx.lineTo(x+8,y+6);cx.moveTo(x+8,y-6);cx.lineTo(x-8,y+6);cx.stroke();cx.restore()}}
};
})();
