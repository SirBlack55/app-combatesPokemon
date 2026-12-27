// Golpe Bajo (sucker-punch) — como en los juegos: el Pokémon se funde con su sombra y en un parpadeo aparece delante del
// rival (rastro oscuro por el suelo), y le suelta un golpe por sorpresa desde abajo que estalla en energía siniestra.
// Tiene prioridad (lo pone el motor) y falla si el rival no iba a atacar (efectos-ataques.js). Choca como embestida.
(()=>{
const CARGA=.1,VIAJE=.08,DUR=1.1;
CUSTOM['sucker-punch']={
 mv:{cu:'sucker-punch',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Golpe Bajo',key:'sucker-punch',p:70,cd:3,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:100,sty:'punch',pr:1,cu:'sucker-punch',est:'contacto'}),
 start(m,tg,p){m.sc={id:'sucker-punch',t:0,p};nuevaFx('sucker-punch',m,tg,{life:DUR,p})},
 run(m,dt,s){m.invA=s.t<CARGA?1-.75*s.t/CARGA:null;const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:.7,sep:26,sqz:.4,
  alGolpe(tg){m.invA=null;golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'dark',1.3);destello(C.x,C.y,'#ede9fe',44)}});
  if(r)m.invA=null;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){o.invA=null;e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go;if(o.sc!==null&&o.sc&&o.sc.x0!=null){e.x0=o.sc.x0;e.y0=o.sc.y0;e.x1=o.sc.x1;e.y1=o.sc.y1}
  if(o.embiste)for(let i=0;i<2;i++)pt({x:o.x+R(-10,10),y:o.y-R(0,30),vx:R(-20,20),vy:-R(20,60),l:.4,c:i?'#1e1b4b':'#6d28d9',s:R(4,7)})},
 esuelo(e){if(e.x0!=null&&e.t<CARGA+VIAJE+.4){const a=e.t<CARGA+VIAJE?1:1-(e.t-CARGA-VIAJE)/.4;cx.save();cx.globalAlpha=.5*a;cx.strokeStyle='#1e1b4b';cx.lineWidth=20;cx.lineCap='round';cx.beginPath();cx.moveTo(e.x0,e.y0+2);cx.lineTo(e.x1,e.y1+2);cx.stroke();cx.restore()}},
 edraw(e){const o=e.o;dibujaRastro(e,o,'brightness(.3) sepia(1) hue-rotate(220deg) saturate(3)');
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){aura(g.x,g.y,40+u*30,44+u*30,'#2e1065',.6*(1-u));estrella4(g.x,g.y+10,56*(1-u*.4),'#c4b5fd',1-u,u);
   cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#a78bfa';cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.moveTo(g.x,g.y+30);cx.lineTo(g.x+4,g.y+30-60*clamp01(u*5));cx.stroke();cx.restore()}}}
};
})();
