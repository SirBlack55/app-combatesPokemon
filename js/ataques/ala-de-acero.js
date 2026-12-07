// Ala de Acero (steel-wing) — como en los juegos: las alas del Pokémon se vuelven de acero brillante (destellos
// plateados), se lanza contra el rival y le golpea con un ala dejando un tajo plateado en arco y plumas metálicas.
// Choca como embestida.
(()=>{
const CARGA=.26,VIAJE=.13,DUR=1.3;
function ala(x,y,an,s,a,lado){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.scale(1,lado);cx.globalAlpha=clamp01(a);
 const G=cx.createLinearGradient(0,-s,0,0);G.addColorStop(0,'#f8fafc');G.addColorStop(1,'#64748b');cx.fillStyle=G;cx.beginPath();cx.moveTo(-4,0);
 for(let i=0;i<4;i++){const q=i/3;cx.lineTo(-s*.2-q*s*.4,-s*(.6+q*.4));cx.lineTo(-s*.05-q*s*.4,-s*(.45+q*.4))}cx.lineTo(s*.2,-4);cx.closePath();cx.fill();cx.strokeStyle='#e2e8f0';cx.lineWidth=1.5;cx.stroke();cx.restore()}
CUSTOM['steel-wing']={
 mv:{cu:'steel-wing',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Ala de Acero',key:'steel-wing',p:70,cd:3.5,c:1,r:300,u:0,tk:1,t:'steel',cat:'phy',acc:90,sty:'hit',cu:'steel-wing',est:'contacto'}),
 start(m,tg,p){m.sc={id:'steel-wing',t:0,p};nuevaFx('steel-wing',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.85,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'steel',1.3);
   for(let i=0;i<10;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(100,240),vy:Math.sin(a)*R(100,240)-40,gy:200,l:R(.6,1),c:i%2?'#cbd5e1':'#f8fafc',s:R(3,5),sh:'f',r:a,vr:R(-6,6)})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE+.05){const k=suave(e.t/CARGA),C=cen(o),bat=Math.sin(T*(o.embiste?40:14))*.3;
   for(const l of[-1,1])ala(C.x-Math.cos(o.a)*6,C.y-4,o.a+PI/2+l*.15,40*k,k,l*(1+bat*.3));const q=(T*3)%1;estrella4(C.x+(q-.5)*50,C.y-24,10*k,'#fff',k,q*4)}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<3;i++)mediaLuna(g.x,g.y,g.an-.4+u*1.2-i*.25,48,12,i?'rgba(203,213,225,.5)':'#f8fafc',(1-u)*(1-i*.3));cx.restore();estrella4(g.x,g.y,50*(1-u*.4),'#fff',1-u,u)}}}
};
})();
