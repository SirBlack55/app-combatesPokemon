// Garra Metal (metal-claw) — como en los juegos: las garras del Pokémon brillan como el acero; se lanza y araña al
// rival con tres zarpazos plateados paralelos que sueltan chispas metálicas (puede subir su Ataque: lo pone el motor).
// Choca como embestida.
(()=>{
const CARGA=.24,VIAJE=.12,DUR=1.3;
CUSTOM['metal-claw']={
 mv:{cu:'metal-claw',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Garra Metal',key:'metal-claw',p:50,cd:3,c:1,r:300,u:0,tk:1,t:'steel',cat:'phy',acc:95,sty:'slash',cu:'metal-claw',est:'contacto'}),
 start(m,tg,p){m.sc={id:'metal-claw',t:0,p};nuevaFx('metal-claw',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T,sg:Math.cos(m.a)>=0?1:-1};tg.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'steel',1.2);
   for(let i=0;i<12;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300),l:.3,c:i%2?'#fde047':'#fff',s:R(2,3),sh:'v',g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;if(!e.go){if(e.t<CARGA+VIAJE){const C=cen(o),k=clamp01(e.t/CARGA),x=C.x+Math.cos(o.a)*24,y=C.y+6;for(let i=0;i<3;i++)estrella4(x+(i-1)*6,y-8+i*3,8*k,'#f1f5f9',k*(.5+.5*Math.sin(T*20+i)),T*4)}return}
  const g=e.go,d=T-g.T0,u=d/.45;if(u>=1)return;const L=60;cx.save();cx.lineCap='round';
  for(let i=0;i<3;i++){const q=clamp01((d-i*.03)/.08);if(q<=0)continue;const ox=(i-1)*14;const x0=g.x+ox-g.sg*L*.4,y0=g.y-L*.5,x1=g.x+ox+g.sg*L*.4,y1=g.y+L*.5;
   for(const [lw,c] of [[10,'rgba(148,163,184,.5)'],[4,'#e2e8f0'],[1.5,'#fff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.4);cx.beginPath();cx.moveTo(x0,y0);cx.quadraticCurveTo(g.x+ox+g.sg*8,g.y,lerp(x0,x1,q),lerp(y0,y1,q));cx.stroke()}}
  cx.restore();estrella4(g.x,g.y,44*(1-u*.4),'#f8fafc',1-u,u)}
};
})();
