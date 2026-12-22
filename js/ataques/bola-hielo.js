// Bola Hielo (ice-ball) — como en Oro y Plata: el Pokémon se envuelve en una bola de hielo brillante y sale rodando
// contra el rival dejando escarcha en el suelo; al chocar la bola estalla en esquirlas. Se repite varios usos seguidos
// y cada vez pega más fuerte (lo pone el motor: rep). Choca como embestida.
(()=>{
const CARGA=.28,VIAJE=.2,DUR=1.4;
CUSTOM['ice-ball']={
 mv:{cu:'ice-ball',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Bola Hielo',key:'ice-ball',p:30,cd:2,c:1,r:300,u:0,tk:1,t:'ice',cat:'phy',acc:90,sty:'hit',cu:'ice-ball',est:'contacto'}),
 start(m,tg,p){m.sc={id:'ice-ball',t:0,p,gi:0};nuevaFx('ice-ball',m,tg,{life:DUR,p,es:[]})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:1.1,sep:28,sqz:.3,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'ice',1.3);
   for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300)-60,gy:500,l:.6,c:i%2?'#bae6fd':'#fff',s:R(3,6),sh:'d',r:a,vr:R(-10,10)})}}});
  if(!s.go&&!m.dead)s.gi+=dt*(s.t<CARGA?14:30);return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;if(!e.go&&o.embiste){const L=e.es[e.es.length-1];if(!L||Math.hypot(o.x-L.x,o.y-L.y)>12)e.es.push({x:o.x,y:o.y,T0:T})}},
 esuelo(e){for(const p of e.es){const a=clamp01(1-(T-p.T0)/1.2);if(a<=0)continue;cx.save();cx.globalAlpha=.5*a;cx.fillStyle='#e0f2fe';cx.beginPath();cx.ellipse(p.x,p.y+2,14,6,0,0,7);cx.fill();cx.restore()}},
 edraw(e){const o=e.o,C=cen(o),s=o.sc,gi=s&&s.gi?s.gi:0;if(!e.go||T-e.go.T0<.1){const k=clamp01(e.t/.18)*(e.go?1-(T-e.go.T0)/.1:1);if(k>0){cx.save();cx.translate(C.x,C.y+4);cx.rotate(gi);cx.globalAlpha=.75*k;
   const g=cx.createRadialGradient(-10,-10,0,0,0,36);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.6,'rgba(125,211,252,.5)');g.addColorStop(1,'rgba(14,165,233,.7)');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,36,0,7);cx.fill();
   cx.globalAlpha=k;cx.strokeStyle='#f0f9ff';cx.lineWidth=2;cx.stroke();cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=1.5;for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(Math.cos(i*2.1)*10,Math.sin(i*2.1)*10);cx.lineTo(Math.cos(i*2.1)*32,Math.sin(i*2.1)*32);cx.stroke()}cx.restore()}}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){estrella4(g.x,g.y,58*(1-u*.4),'#fff',1-u,u);for(let i=0;i<4;i++){const an=i/4*PI*2+.4;estrella4(g.x+Math.cos(an)*(20+u*40),g.y+Math.sin(an)*(20+u*30),10*(1-u),'#e0f2fe',1-u,an)}}}}
};
})();
