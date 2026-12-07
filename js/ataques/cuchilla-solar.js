// Cuchilla Solar (solar-blade) — como en los juegos: el Pokémon absorbe la luz del sol (rayos dorados que bajan sobre él
// y motas de luz que se le juntan) y forma una hoja de luz enorme, dorada y verde; se lanza contra el rival y lo corta de
// un tajo luminoso. Con sol la carga es casi instantánea. Con animación propia la carga va aquí (conversor.js no le pone
// el "dos turnos"). Choca como embestida.
(()=>{
const VIAJE=.14,DUR0=1.2;
const sol=()=>typeof campo!=='undefined'&&campo&&campo.cl&&campo.cl.k==='sun';
// Hoja de luz que sostiene el Pokémon: k = tamaño (0-1)
function hoja(x,y,an,k,a){if(a<=0||k<=0)return;const L=100*k,w=17*k;cx.save();cx.translate(x,y);cx.rotate(an);
 aura(L*.5,0,L*.7,w*2.4,'#84cc16',.45*a);cx.globalAlpha=clamp01(a);
 const G=cx.createLinearGradient(0,-w,0,w);G.addColorStop(0,'#fef9c3');G.addColorStop(.5,'#bef264');G.addColorStop(1,'#4d7c0f');cx.fillStyle=G;
 cx.beginPath();cx.moveTo(0,-w*.4);cx.quadraticCurveTo(L*.55,-w*1.25,L,0);cx.quadraticCurveTo(L*.55,w*.9,0,w*.4);cx.closePath();cx.fill();
 cx.strokeStyle='#fefce8';cx.lineWidth=2;cx.stroke();cx.globalCompositeOperation='lighter';cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=2.5;cx.beginPath();cx.moveTo(4,-w*.25);cx.quadraticCurveTo(L*.55,-w*.85,L*.95,0);cx.stroke();cx.restore()}
CUSTOM['solar-blade']={
 mv:{cu:'solar-blade',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Cuchilla Solar',key:'solar-blade',p:125,cd:5.5,c:1,r:300,u:0,tk:1,t:'leaf',cat:'phy',acc:100,sty:'slash',cu:'solar-blade',est:'contacto'}),
 start(m,tg,p){const cg=sol()?.28:.85;m.sc={id:'solar-blade',t:0,p,cg};nuevaFx('solar-blade',m,tg,{life:DUR0+cg,p,cg,ry:Array.from({length:5},()=>({x:R(-40,40),w:R(8,16),ph:R(0,6)}))})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:s.cg,viaje:VIAJE,tras:.4,rebote:.6,sep:34,sqz:.2,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.12;shk=Math.max(shk,13);imp(C.x,C.y,'leaf',1.5);destello(C.x,C.y,'#fefce8',70);luz(tg.x,tg.y,'#facc15',150,.5)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR0+e.cg-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<e.cg){const C=cen(o);for(let i=0;i<2;i++){const a=R(0,7),r=R(50,90);pt({x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r*.7,vx:-Math.cos(a)*r*2.2,vy:-Math.sin(a)*r*1.6,l:.4,c:Math.random()<.5?'#fef08a':'#bef264',s:R(2,3.5),sh:'s',g:1})}}
  if(e.go&&!e.chis){e.chis=1;const g=e.go;for(let i=0;i<20;i++){const a=g.an+R(-1.2,1.2);pt({x:g.x,y:g.y,vx:Math.cos(a)*R(150,360),vy:Math.sin(a)*R(150,360)-40,l:R(.4,.8),c:i%3?'#fef08a':'#a3e635',s:R(3,5),sh:i%2?'s':'l',r:a,g:1})}}},
 esuelo(e){const o=e.o;if(e.t<e.cg+VIAJE)aura(o.x,o.y+2,58,24,'#ca8a04',.5*clamp01(e.t/.2))},
 edraw(e){const o=e.o,C=cen(o);
  // rayos de sol que bajan sobre el Pokémon
  if(e.t<e.cg+.1){const k=clamp01(e.t/.2)*(e.t<e.cg?1:1-(e.t-e.cg)/.1);cx.save();for(const r of e.ry){const x=C.x+r.x*(1-clamp01(e.t/e.cg)*.6),G=cx.createLinearGradient(0,C.y-260,0,C.y+20);G.addColorStop(0,'rgba(254,249,195,0)');G.addColorStop(.6,'rgba(254,240,138,.45)');G.addColorStop(1,'rgba(254,249,195,.1)');
    cx.globalAlpha=k*(.7+.3*Math.sin(T*8+r.ph));cx.fillStyle=G;cx.beginPath();cx.moveTo(x-r.w,C.y-260);cx.lineTo(x+r.w,C.y-260);cx.lineTo(C.x+r.w*.4,C.y+10);cx.lineTo(C.x-r.w*.4,C.y+10);cx.closePath();cx.fill()}cx.restore();
   glow(C.x,C.y-10,30+20*clamp01(e.t/e.cg),'#fef08a',.5*k)}
  // la hoja de luz (en la mano mientras carga y embiste)
  if(!e.go){const k=clamp01(e.t/e.cg),an=o.a-.9+(o.embiste?.6:0);hoja(C.x+Math.cos(o.a)*10,C.y+4,an,k,1)}
  // el tajo
  const g=e.go;if(g){const u=(T-g.T0)/.38;if(u<1){const sw=g.an-1.3+u*2.6;cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const q=i/4;mediaLuna(g.x,g.y,sw-q*.5,58,14,i?'rgba(190,242,100,.5)':'#fefce8',(1-u)*(1-q))}cx.restore();
    estrella4(g.x,g.y,70*(1-u*.4),'#fef9c3',1-u,u)}}}
};
})();
