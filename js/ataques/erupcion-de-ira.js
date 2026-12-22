// Erupción de Ira (raging-fury) — como en Leyendas Arceus: el Pokémon estalla de rabia envuelto en llamas que suben como
// una hoguera, se lanza desbocado contra el rival y lo arrolla con una explosión de fuego, dejando el suelo ardiendo.
// Se repite 2-3 usos y luego acaba confuso (lo pone el motor: rep). Choca como embestida.
(()=>{
const CARGA=.38,VIAJE=.16,DUR=1.7;
CUSTOM['raging-fury']={
 mv:{cu:'raging-fury',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Erupción de Ira',key:'raging-fury',p:120,cd:4.5,c:1,r:300,u:0,tk:0,t:'fire',cat:'phy',acc:100,sty:'hit',cu:'raging-fury',est:'contacto'}),
 start(m,tg,p){m.sc={id:'raging-fury',t:0,p,fx0:m.x,fy0:m.y};nuevaFx('raging-fury',m,tg,{life:DUR,p})},
 run(m,dt,s){if(s.t<CARGA&&!m.dead){m.x+=Math.sin(s.t*80)*1;s.fx0=m.x;s.fy0=m.y}return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.6,sep:30,sqz:.4,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.14;shk=Math.max(shk,14);imp(C.x,C.y,'fire',1.8);destello(C.x,C.y,'#fed7aa',70);luz(tg.x,tg.y,'#f97316',200,.6);
   rastroFuego(m,s.fx0,s.fy0,m.x,m.y,{w:20,dura:3});for(let i=0;i<24;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,360),vy:Math.sin(a)*R(150,360)-60,l:R(.4,.8),c:['#fde047','#f97316','#dc2626'][i%3],s:R(4,7),g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;rastro(e,o,5);
  if(!e.go||T-e.go.T0<.3){const C=cen(o);for(let i=0;i<2;i++)pt({x:C.x+R(-26,26),y:C.y+R(0,24),vx:R(-20,20),vy:-R(120,240),l:R(.3,.5),c:['#fde047','#f97316','#dc2626'][Math.floor(R(0,3))],s:R(4,7),g:1})}},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'sepia(1) saturate(6) hue-rotate(-20deg) brightness(1.2)');const k=e.go?clamp01(1-(T-e.go.T0)/.3):clamp01(e.t/CARGA);
  if(k>0){aura(C.x,C.y,48,56,'#ea580c',.5*k);cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x=C.x+(i-3)*9,h=(40+Math.sin(T*20+i*1.7)*14)*k,w=9;const g=cx.createLinearGradient(0,C.y+26,0,C.y+26-h-30);g.addColorStop(0,'rgba(220,38,38,.8)');g.addColorStop(.5,'rgba(249,115,22,.7)');g.addColorStop(1,'rgba(253,224,71,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(x-w,C.y+26);cx.quadraticCurveTo(x-w,C.y-h*.3,x+Math.sin(T*15+i)*6,C.y-h);cx.quadraticCurveTo(x+w,C.y-h*.3,x+w,C.y+26);cx.closePath();cx.fill()}cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.6;if(u<1){aura(g.x,g.y,70+u*60,60+u*50,'#ea580c',.6*(1-u));aura(g.x,g.y,40+u*30,36+u*26,'#fde047',.6*(1-u)*(1-u));for(let i=0;i<2;i++){const q=clamp01(u*1.3-i*.2);elipse(g.x,g.y+20,20+q*100,'#fb923c',1-q,6*(1-q)+1,.4)}}}}
};
})();
