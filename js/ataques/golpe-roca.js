// Golpe Roca (rock-smash) — como en los juegos: el Pokémon se lanza y da un puñetazo tan fuerte que delante del rival
// aparece una roca que se parte en pedazos: la roca se agrieta y revienta en trozos que salen volando con polvo (puede
// bajar la Defensa: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.12,DUR=1.5;
CUSTOM['rock-smash']={
 mv:{cu:'rock-smash',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Golpe Roca',key:'rock-smash',p:40,cd:2.4,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'punch',cu:'rock-smash',est:'contacto'}),
 start(m,tg,p){m.sc={id:'rock-smash',t:0,p};nuevaFx('rock-smash',m,tg,{life:DUR,p,tr:Array.from({length:9},(_,i)=>({an:R(0,7),v:R(120,280),s:R(6,12),r:R(0,7),i}))})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T,an:Math.atan2(tg.y-m.y,tg.x-m.x)};tg.flash=.1;shk=Math.max(shk,10);imp(C.x,C.y,'fighting',1.3);humo(tg.x,tg.y,'#a8a29e',4,16)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,g=e.go;
  if(!g){if(e.t<CARGA+VIAJE){const C=cen(o),k=clamp01(e.t/CARGA),x=C.x+Math.cos(o.a)*24,y=C.y+Math.sin(o.a)*10;glow(x,y,14*k,'#fdba74',.8*k)}return}
  const d=T-g.T0,x=g.x-Math.cos(g.an)*14,y=g.y-Math.sin(g.an)*6;
  if(d<.12){roca(x,y,26,.3,1,1);cx.save();cx.strokeStyle='#1c1917';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-4,y-18);cx.lineTo(x+3,y-4);cx.lineTo(x-6,y+6);cx.lineTo(x+2,y+18);cx.stroke();cx.restore()}
  else if(d<1.2){const u=d-.12;for(const p of e.tr){const px=x+Math.cos(p.an)*p.v*u,py=y+Math.sin(p.an)*p.v*u*.6+u*u*400;roca(px,py,p.s,p.r+u*8,p.i,1-u/1.08)}}
  if(d>.1&&d<.5){const u=(d-.1)/.4;estrella4(x,y,60*(1-u*.4),'#fed7aa',1-u,u);elipse(x,y,14+u*60,'#fdba74',1-u,4*(1-u)+1,.8)}}
};
})();
