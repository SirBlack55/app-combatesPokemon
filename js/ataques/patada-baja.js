// Patada Baja (low-kick) — como en los juegos: el Pokémon se agacha, se lanza y le da al rival una patada barrida a ras
// de suelo en las piernas: un arco bajo de energía naranja por el suelo con polvo, y el rival se tambalea. Cuanto más pesa
// el rival más pega (lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.24,VIAJE=.13,DUR=1.4;
CUSTOM['low-kick']={
 mv:{cu:'low-kick',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Patada Baja',key:'low-kick',p:60,cd:3.2,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'kick',cu:'low-kick',est:'contacto'}),
 start(m,tg,p){m.sc={id:'low-kick',t:0,p};nuevaFx('low-kick',m,tg,{life:DUR,p})},
 run(m,dt,s){if(!m.dead&&s.t<CARGA+VIAJE)m.sqz=.3;return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);s.go={x:tg.x,y:tg.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T,tg};tg.flash=.1;shk=Math.max(shk,9);imp(tg.x,tg.y-6,'fighting',1.2);humo(tg.x,tg.y,'#d6d3d1',4,14)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){if(e.go&&e.go.tg&&!e.fin){e.fin=1;e.go.tg.tilt=0}e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;const g=e.go;
  if(g&&g.tg&&!g.tg.dead){const d=T-g.T0;if(d<.5)g.tg.tilt=Math.sin(d*30)*.3*(1-d/.5);else if(!e.fin){e.fin=1;g.tg.tilt=0}}},
 edraw(e){const g=e.go;if(!g)return;const u=(T-g.T0)/.45;if(u>=1)return;cx.save();cx.lineCap='round';for(const [lw,c] of [[14,'rgba(234,88,12,.4)'],[5,'#fdba74'],[2,'#fff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.4);cx.beginPath();cx.ellipse(g.x,g.y+2,50,14,0,g.an+PI-1.4,g.an+PI-1.4+clamp01(u*5)*2.8);cx.stroke()}cx.restore();estrella4(g.x,g.y-4,40*(1-u*.4),'#fff',1-u,u)}
};
})();
