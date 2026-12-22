// Disparo Espejo (mirror-shot) — como en Diamante y Perla: el cuerpo del Pokémon brilla como un espejo pulido; un
// destello de luz plateada se concentra delante de él y sale disparado como un disco reluciente que ciega al rival con
// un fogonazo blanco (puede bajar su Precisión: lo pone el motor). Proyectil (puede chocar).
(()=>{
const CARGA=.35,VEL=620;
CUSTOM['mirror-shot']={
 mv:{cu:'mirror-shot'},
 fallback:()=>({n:'Disparo Espejo',key:'mirror-shot',p:65,cd:3.4,c:1,r:260,u:0,t:'steel',cat:'spe',acc:85,sty:'orb',cu:'mirror-shot'}),
 start(m,tg,p){m.sc={id:'mirror-shot',t:0};const d=dirA(m,tg);nuevaFx('mirror-shot',m,tg,{life:4,p,dm:p.p,x:d.A.x+d.ux*24,y:d.A.y-4,a:Math.atan2(d.uy,d.ux)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.15:0;return s.t>=CARGA+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=.6-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t||o);e.x=d.A.x+d.ux*24;e.y=d.A.y-4;e.a=Math.atan2(d.uy,d.ux);return}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*4)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.boom=0;e.x=C.x;e.y=C.y;golpe(t,o,e.p,e.dm);t.flash=.15;shk=Math.max(shk,7);imp(C.x,C.y,'steel',1.2);destello(C.x,C.y,'#fff',80)}}
  if(e.t>4||e.x<-60||e.x>AW+60)e.life=0},
 edraw(e){const o=e.o;if(e.boom!=null){const u=e.boom/.6;glow(e.x,e.y,60*(1-u*.5),'#fff',.9*(1-u));for(let i=0;i<8;i++){const an=i/8*PI*2;cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#f8fafc';cx.lineWidth=2;cx.beginPath();cx.moveTo(e.x+Math.cos(an)*14,e.y+Math.sin(an)*14);cx.lineTo(e.x+Math.cos(an)*(40+u*40),e.y+Math.sin(an)*(40+u*40));cx.stroke();cx.restore()}return}
  if(e.t<CARGA){const k=e.t/CARGA;if(!o.dead)copiaSprite(o,o.x,o.y,.4*k,'grayscale(1) brightness(1.8)');glow(e.x,e.y,8+k*14,'#f8fafc',k);estrella4(e.x,e.y,16+k*26,'#fff',k,e.t*5);return}
  cx.save();cx.translate(e.x,e.y);cx.rotate(e.a);cx.globalAlpha=.5;cx.fillStyle='#e2e8f0';cx.beginPath();cx.moveTo(-6,-10);cx.lineTo(-50,0);cx.lineTo(-6,10);cx.closePath();cx.fill();cx.globalAlpha=1;
  const g=cx.createLinearGradient(-6,-14,6,14);g.addColorStop(0,'#fff');g.addColorStop(.5,'#94a3b8');g.addColorStop(1,'#f1f5f9');cx.fillStyle=g;cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.ellipse(0,0,6,15,0,0,7);cx.fill();cx.stroke();cx.restore();estrella4(e.x,e.y,22,'#fff',.9,T*8)}
};
})();
