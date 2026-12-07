// Aullido (howl) — como en los juegos: el Pokémon echa la cabeza atrás y aúlla; de su cabeza salen hacia arriba ondas de
// sonido rojas y naranjas en abanico, un resplandor rojo late detrás de él y suben flechas de Ataque (a los aliados también
// se las pone el motor, y las flechas automáticas de _fx.js las enseñan).
(()=>{
const DUR=1.45,EMPIEZA=.18,FIN=.95;
CUSTOM['howl']={
 mv:{cu:'howl'},
 fallback:()=>({n:'Aullido',key:'howl',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{s:{atk:1},d:'+1 Ataque'},acc:0,cu:'howl'}),
 visual(m){m.sc={id:'howl',t:0};nuevaFx('howl',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){const t=s.t;if(t<EMPIEZA){m.tilt=-.28*t/EMPIEZA;m.sqz=.25*t/EMPIEZA}else if(t<FIN){m.tilt=-.28+.04*Math.sin(t*40);m.sqz=0;m.z=Math.sin(clamp01((t-EMPIEZA)/.2)*PI*.5)*6}else{m.tilt=0;m.z=0}return t>=FIN+.1||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t>EMPIEZA&&e.t<FIN){shk=Math.max(shk,2);for(let i=0;i<2;i++)pt({x:C.x+R(-26,26),y:C.y+R(0,32),vx:R(-12,12),vy:-R(70,140),l:R(.35,.6),c:i?'#ef4444':'#fb923c',s:R(3,5)})}
  if(e.t>=FIN&&!e.fl){e.fl=1;flechasStat(o,['atk']);destello(C.x,C.y-40,'#fed7aa',36)}},
 esuelo(e){const o=e.o,C=cen(o),a=Math.sin(clamp01(e.t/(FIN+.3))*PI);aura(o.x,o.y+2,58,26,'#b91c1c',.4*a);
  // resplandor rojo que late detrás del cuerpo
  const lat=.75+.25*Math.sin(T*16);for(let i=0;i<6;i++){aura(C.x+Math.sin(i*1.05-2.6)*24,C.y-4-(i%3)*12,18,34,i%2?'#dc2626':'#f97316',.55*a*lat)}},
 edraw(e){const o=e.o,C=cen(o);if(e.t<EMPIEZA)return;const hx=C.x+Math.cos(o.a)*8,hy=C.y-26;
  // ondas de sonido en abanico hacia arriba
  cx.save();cx.lineCap='round';for(let k=0;k<7;k++){const q=e.t-EMPIEZA-k*.1;if(q<0||q>.7||e.t>FIN+.4)continue;const r=16+q*210,a=1-q/.7;
   for(const [lw,c,al] of [[16,'rgba(220,38,38,.5)',.8],[7,'#fb923c',1],[2.4,'#fff7ed',1]]){cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=lw*(1-q*.5);cx.beginPath();cx.arc(hx,hy,r,-PI/2-.7,-PI/2+.7);cx.stroke()}}
  cx.restore();if(e.t<FIN)glow(hx,hy,18,'#fed7aa',.7)}
};
})();
