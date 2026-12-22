// Legado (memento) — como en los juegos: el Pokémon se sacrifica: su cuerpo se oscurece y de él sale una sombra negra
// con ojos que sube, cruza el campo y cae sobre el rival envolviéndolo en oscuridad (baja mucho su Ataque y su
// Ataque Especial: flechas automáticas). El usuario se debilita (lo pone el motor antes de esta animación, así que
// la animación no depende de que siga vivo).
(()=>{
const SUBE=.45,VIAJE=.5,DUR=2;
CUSTOM['memento']={
 mv:{cu:'memento'},
 fallback:()=>({n:'Legado',key:'memento',p:0,cd:10,c:1,r:320,u:0,t:'dark',cat:'sta',ef:{o:{atk:-2,spa:-2},d:'Rival: −2 Ataque y −2 At. Esp.; el atacante se debilita'},acc:100,cu:'memento'}),
 visual(m,tg){const A=cen(m);m.sc={id:'memento',t:0};nuevaFx('memento',m,tg,{life:DUR,x0:A.x,y0:A.y,gx:m.x,gy:m.y})},
 start(){},
 run(m,dt,s){return true},
 eup(e,dt){const t=e.tg;e.t+=dt;e.life=DUR-e.t;if(t&&!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}if(e.cx==null){e.life=0;return}
  if(e.t<SUBE&&Math.random()<.7)pt({x:e.x0+R(-20,20),y:e.y0+R(-10,20),vx:R(-10,10),vy:-R(40,90),l:.6,c:'#1e1b4b',s:R(3,6)});
  if(e.t>=SUBE+VIAJE&&!e.ok){e.ok=1;if(t&&!t.dead)t.flash=.1;humo(t?t.x:e.cx,t?t.y:e.cy,'#1e1b4b',6,24);shk=Math.max(shk,5)}},
 esuelo(e){const u=clamp01(e.t/SUBE),a=clamp01(1-(e.t-SUBE)/.8);if(a<=0)return;aura(e.gx,e.gy+2,50,20,'#1e1b4b',.5*u*a)},
 edraw(e){if(e.cx==null)return;let x,y,s;
  if(e.t<SUBE){const u=suave(e.t/SUBE);x=e.x0;y=e.y0-u*50;s=.4+.6*u}
  else if(e.t<SUBE+VIAJE){const u=suave((e.t-SUBE)/VIAJE);x=lerp(e.x0,e.cx,u);y=lerp(e.y0-50,e.cy-10,u)-Math.sin(u*PI)*40;s=1}
  else{const u=(e.t-SUBE-VIAJE)/(DUR-SUBE-VIAJE);if(u>=1)return;aura(e.cx,e.cy,50,54,'#312e81',.6*(1-u));for(let i=0;i<5;i++){const an=i/5*PI*2+T*2,r=34*(1-u*.5);cx.save();cx.globalAlpha=.7*(1-u);cx.fillStyle='#0f0a1e';cx.beginPath();cx.ellipse(e.cx+Math.cos(an)*r,e.cy+Math.sin(an)*r*.7,14,10,an,0,7);cx.fill();cx.restore()}return}
  // la sombra: cuerpo de humo negro con dos ojos rojos
  cx.save();cx.translate(x,y);cx.scale(s,s);cx.globalAlpha=.9;const g=cx.createRadialGradient(0,0,0,0,0,34);g.addColorStop(0,'rgba(15,10,30,.95)');g.addColorStop(1,'rgba(49,46,129,0)');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,34,0,7);cx.fill();
  cx.fillStyle='#0f0a1e';cx.beginPath();cx.moveTo(-18,0);cx.quadraticCurveTo(-18,-24,0,-24);cx.quadraticCurveTo(18,-24,18,0);for(let i=0;i<4;i++)cx.lineTo(18-i*12,14+Math.sin(T*12+i)*4);cx.closePath();cx.fill();
  cx.fillStyle='#ef4444';for(const sg of [-1,1]){cx.beginPath();cx.ellipse(sg*7,-10,3.5,2.2,sg*.3,0,7);cx.fill()}cx.restore()}
};
})();
