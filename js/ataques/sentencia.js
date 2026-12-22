// Sentencia (judgment) — como en Diamante y Perla: el Pokémon se eleva y brilla; en el cielo sobre el rival se abre un
// círculo de luz dorada y de él llueven lanzas de luz que se clavan alrededor y sobre el rival, estallando en destellos
// (su tipo cambia según la tabla que lleve: aquí luz dorada).
(()=>{
const CARGA=.5,LLUVIA=.6,DUR=2,N=14;
CUSTOM['judgment']={
 mv:{cu:'judgment'},
 fallback:()=>({n:'Sentencia',key:'judgment',p:100,cd:4.5,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'orb',cu:'judgment'}),
 start(m,tg,p){m.sc={id:'judgment',t:0};nuevaFx('judgment',m,tg,{life:DUR,p,la:Array.from({length:N},(_,i)=>({d:i/N*LLUVIA,dx:R(-60,60),dy:R(-24,24),ok:0}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.z=s.t<CARGA?Math.sin(clamp01(s.t/CARGA)*PI*.5)*20:Math.max(0,20-(s.t-CARGA-LLUVIA)*60);return s.t>=CARGA+LLUVIA+.35||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}if(!t.dead){e.x=t.x;e.y=t.y}if(e.x==null){e.life=0;return}
  for(const l of e.la){if(!l.ok&&e.t>=CARGA+l.d+.12){l.ok=1;l.T0=T;shk=Math.max(shk,5);pt({x:e.x+l.dx,y:e.y+l.dy,vx:0,vy:-60,l:.3,c:'#fef9c3',s:5,sh:'s',r:0})}}
  if(e.t>=CARGA+LLUVIA*.5&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.14;const C=cen(t);imp(C.x,C.y,'normal',1.7)}shk=Math.max(shk,12);destello(e.x,e.y-30,'#fffbeb',80);luz(e.x,e.y,'#facc15',200,.6)}},
 esuelo(e){if(e.x==null||e.t<CARGA)return;const a=clamp01((DUR-e.t)/.5);aura(e.x,e.y+2,90,34,'#ca8a04',.4*a);for(const l of e.la)if(l.ok){const u=(T-l.T0)/.6;if(u<1)elipse(e.x+l.dx,e.y+l.dy+2,6+u*24,'#fde68a',1-u,2,.4)}},
 edraw(e){if(e.x==null)return;const o=e.o;if(!o.dead&&e.t<CARGA+LLUVIA){const C=cen(o);aura(C.x,C.y-(o.z||0),40,46,'#facc15',.4*clamp01(e.t/.3))}
  const cy0=e.y-230,k=clamp01((e.t-CARGA*.4)/.3),a=clamp01((CARGA+LLUVIA+.5-e.t)/.3);if(k>0&&a>0){cx.save();cx.globalAlpha=k*a;cx.strokeStyle='#fde68a';cx.lineWidth=4;cx.beginPath();cx.ellipse(e.x,cy0,90*k,26*k,0,0,7);cx.stroke();cx.lineWidth=1.5;cx.strokeStyle='#fff';cx.beginPath();cx.ellipse(e.x,cy0,70*k,20*k,0,T,T+5);cx.stroke();cx.restore();aura(e.x,cy0,110*k,34*k,'#facc15',.4*k*a)}
  for(const l of e.la){const q=(e.t-CARGA-l.d)/.12;if(q<0)continue;const x=e.x+l.dx,yd=e.y+l.dy;if(q<1){const y=lerp(cy0,yd-30,q);cx.save();cx.globalCompositeOperation='lighter';cx.strokeStyle='#fef08a';cx.lineWidth=6;cx.lineCap='round';cx.beginPath();cx.moveTo(x,y-50);cx.lineTo(x,y);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke();cx.restore()}
   else if(l.ok){const u=(T-l.T0)/.5;if(u<1){cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#fef9c3';cx.lineWidth=4;cx.beginPath();cx.moveTo(x,yd-30-30*(1-u));cx.lineTo(x,yd);cx.stroke();cx.restore();estrella4(x,yd-8,18*(1-u),'#fff',1-u,u)}}}}
};
})();
