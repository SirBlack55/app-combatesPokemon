// Sacrificio (final-gambit) — como en los juegos: el Pokémon se rodea de un aura roja intensa, se lanza con todo lo que
// le queda contra el rival y le hace tanto daño como PS tenía; tras el golpe se desploma debilitado (lo pone el motor).
// Choca como embestida.
(()=>{
const CARGA=.5,VIAJE=.14,DUR=1.6;
CUSTOM['final-gambit']={
 mv:{cu:'final-gambit',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Sacrificio',key:'final-gambit',p:1,cd:8,c:1,r:300,u:0,tk:1,t:'fighting',cat:'spe',acc:100,sty:'hit',cu:'final-gambit',est:'contacto'}),
 start(m,tg,p){m.sc={id:'final-gambit',t:0,p};const C=cen(m);nuevaFx('final-gambit',m,tg,{life:DUR,p,x:C.x,y:C.y})},
 run(m,dt,s){if(s.t<CARGA&&!m.dead)m.flash=Math.floor(s.t*16)%2?.06:0;return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:.6,sep:28,sqz:.3,
  alGolpe(tg){const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};shk=Math.max(shk,16);imp(C.x,C.y,'fighting',1.8);destello(C.x,C.y,'#fecaca',80);luz(tg.x,tg.y,'#dc2626',180,.5);
   for(let i=0;i<24;i++){const a=R(0,7),v=R(150,400);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:R(.4,.8),c:i%2?'#ef4444':'#fff',s:R(3,6),g:1})}golpe(tg,m,s.p)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.sc&&o.sc.go)e.go=o.sc.go;if(!o.dead){const C=cen(o);e.x=C.x;e.y=C.y;rastro(e,o,5)}else if(!e.go)e.life=0},
 edraw(e){const o=e.o;if(!o.dead){dibujaRastro(e,o,'sepia(1) saturate(8) hue-rotate(-50deg)');if(!e.go){const k=clamp01(e.t/CARGA);aura(e.x,e.y,40+20*k,46+20*k,'#dc2626',.5*k*(.7+.3*Math.sin(T*25)));
   for(let i=0;i<5;i++){const q=(T*1.6+i/5)%1;cx.save();cx.globalAlpha=k*(1-q);cx.fillStyle='#fca5a5';cx.beginPath();cx.ellipse(e.x+Math.sin(i*2.1)*26,e.y+20-q*70,3,8,0,0,7);cx.fill();cx.restore()}}}
  const g=e.go;if(g){const u=(T-g.T0)/.6;if(u<1){aura(g.x,g.y,60+u*60,60+u*50,'#dc2626',.6*(1-u));estrella4(g.x,g.y,90*(1-u*.3),'#fff',1-u,u);for(let i=0;i<3;i++){const q=clamp01(u*1.3-i*.15);elipse(g.x,g.y,20+q*110,i%2?'#fecaca':'#ef4444',1-q,6*(1-q)+1,.7)}}}}
};
})();
