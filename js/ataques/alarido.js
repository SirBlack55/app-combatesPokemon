// Alarido (snarl) — como en los juegos: el Pokémon gruñe con rabia y suelta ondas de sonido siniestras: anillos negros y
// morados en zigzag que se expanden y golpean a los rivales (a los dos en 2v2: dobles-area.js). La bajada de At. Esp.
// la enseñan las flechas automáticas de _fx.js.
(()=>{
const CARGA=.18,VEL=520,RMAX=360,DUR=1.3;
CUSTOM['snarl']={
 mv:{cu:'snarl',est:'area'},
 fallback:()=>({n:'Alarido',key:'snarl',p:55,cd:3.2,c:1,r:260,u:0,t:'dark',cat:'spe',acc:95,sty:'storm',cu:'snarl'}),
 start(m,tg,p){m.sc={id:'snarl',t:0};const A=cen(m);nuevaFx('snarl',m,tg,{life:DUR,p,D:Math.hypot(tg.x-m.x,tg.y-m.y),x:A.x,y:A.y-6})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.tilt=s.t<.6?Math.sin(s.t*50)*.08-.12:0;m.x+=s.t<.6?Math.sin(s.t*90)*.6:0;return s.t>=.65||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}
  const r=(e.t-CARGA)*VEL;if(!e.ok&&t&&!t.dead&&r>=e.D-10){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'dark',1.2);shk=Math.max(shk,6)}},
 edraw(e){if(e.t<CARGA)return;cx.save();cx.lineJoin='miter';
  for(let k=0;k<4;k++){const r=(e.t-CARGA-k*.08)*VEL;if(r<10||r>RMAX)continue;const a=1-r/RMAX;
   for(const [lw,c] of [[9,'rgba(30,27,75,.55)'],[4,'#7c3aed'],[1.3,'#ddd6fe']]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();
    for(let i=0;i<=40;i++){const an=i/40*PI*2,w=r+(i%2?7:-5);cx.lineTo(e.x+Math.cos(an)*w,e.y+Math.sin(an)*w*.55)}cx.closePath();cx.stroke()}}
  cx.restore();if(e.t<.6){const o=e.o,C=cen(o);aura(C.x,C.y,40,46,'#1e1b4b',.4)}}
};
})();
