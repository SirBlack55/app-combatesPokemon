// Espada Santa (sacred-sword) — como en Blanco y Negro: el Pokémon hace aparecer una espada de luz blanca y dorada (con
// destellos), se lanza contra el rival y le da un tajo enorme y luminoso; el corte deja una línea brillante y estalla en
// destellos dorados (ignora los cambios de Defensa y Evasión del rival: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.32,VIAJE=.13,DUR=1.5;
function espada(x,y,an,k,a){if(a<=0||k<=0)return;const L=84*k,w=9*k;cx.save();cx.translate(x,y);cx.rotate(an);aura(L*.5,0,L*.6,w*3,'#fde68a',.4*a);cx.globalAlpha=clamp01(a);
 const g=cx.createLinearGradient(0,-w,0,w);g.addColorStop(0,'#fefce8');g.addColorStop(.5,'#fff');g.addColorStop(1,'#fde68a');cx.fillStyle=g;cx.strokeStyle='#facc15';cx.lineWidth=1.5;
 cx.beginPath();cx.moveTo(10,-w*.6);cx.lineTo(L-12,-w*.6);cx.lineTo(L,0);cx.lineTo(L-12,w*.6);cx.lineTo(10,w*.6);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='#ca8a04';cx.fillRect(6,-w*1.6,5,w*3.2);cx.fillRect(-10,-w*.3,16,w*.6);cx.restore()}
CUSTOM['sacred-sword']={
 mv:{cu:'sacred-sword',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Espada Santa',key:'sacred-sword',p:90,cd:4.2,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'slash',cu:'sacred-sword',est:'contacto'}),
 start(m,tg,p){m.sc={id:'sacred-sword',t:0,p};nuevaFx('sacred-sword',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.7,sep:34,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.12;shk=Math.max(shk,11);imp(C.x,C.y,'fighting',1.5);destello(C.x,C.y,'#fefce8',64);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(100,280),vy:Math.sin(a)*R(100,280),l:R(.4,.8),c:i%2?'#fde047':'#fff',s:R(2,4),sh:'s',r:a,g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;if(!e.go&&e.t<CARGA&&Math.random()<.5){const C=cen(o);pt({x:C.x+R(-30,30),y:C.y+R(-30,30),vx:0,vy:-40,l:.4,c:'#fef9c3',s:2,sh:'s',r:R(0,7),g:1})}},
 edraw(e){const o=e.o,C=cen(o);if(!e.go)espada(C.x+Math.cos(o.a)*8,C.y+2,o.a-1+(o.embiste?.7:0),clamp01(e.t/CARGA),1);
  const g=e.go;if(g){const d=T-g.T0,u=d/.5;if(u<1){const sw=g.an-1.4+clamp01(d/.1)*2.8;cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<4;i++)mediaLuna(g.x,g.y,sw-i*.35,62,14,i?'rgba(253,230,138,.5)':'#fffbeb',(1-u)*(1-i*.22));cx.restore();
   cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#fff';cx.lineWidth=3*(1-u)+1;cx.lineCap='round';const L=70;cx.beginPath();cx.moveTo(g.x-Math.cos(g.an+PI/2.6)*L,g.y-Math.sin(g.an+PI/2.6)*L);cx.lineTo(g.x+Math.cos(g.an+PI/2.6)*L,g.y+Math.sin(g.an+PI/2.6)*L);cx.stroke();cx.restore();estrella4(g.x,g.y,64*(1-u*.4),'#fef9c3',1-u,u)}}}
};
})();
