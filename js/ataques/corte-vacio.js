// Corte Vacío (spacial-rend) — como en Diamante y Perla: el Pokémon desgarra el espacio: alrededor del rival aparecen
// unos cortes rosados y nacarados en el aire, como rajas en la realidad por las que se ve un vacío oscuro, que se
// cierran de golpe sobre él en un estallido rosa (alta probabilidad de crítico: lo pone el motor).
(()=>{
const CARGA=.35,ABRE=.35,DUR=1.8,N=5;
CUSTOM['spacial-rend']={
 mv:{cu:'spacial-rend'},
 fallback:()=>({n:'Corte Vacío',key:'spacial-rend',p:100,cd:4.5,c:1,r:260,u:0,t:'dragon',cat:'spe',acc:95,sty:'slash',cu:'spacial-rend'}),
 start(m,tg,p){m.sc={id:'spacial-rend',t:0};nuevaFx('spacial-rend',m,tg,{life:DUR,p,co:Array.from({length:N},(_,i)=>({an:i/N*PI+R(-.2,.2),d:R(-20,20),L:R(50,80),q:i*.06}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.25:0;m.tilt=s.t<CARGA?-.2:s.t<CARGA+.15?.3:0;return s.t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!t.dead){const C=cen(t);e.x=C.x;e.y=C.y}
  if(e.t>=CARGA+ABRE&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.14;shk=Math.max(shk,14);imp(e.x,e.y,'dragon',1.7);destello(e.x,e.y,'#fce7f3',80);
   for(let i=0;i<22;i++){const a=R(0,7);pt({x:e.x,y:e.y,vx:Math.cos(a)*R(150,360),vy:Math.sin(a)*R(150,360),l:R(.4,.8),c:i%2?'#f9a8d4':'#fff',s:R(2,4),sh:'d',r:a,vr:R(-10,10),g:1})}}},
 edraw(e){if(e.x==null||e.t<CARGA*.6)return;
  for(const c of e.co){const k=clamp01((e.t-CARGA*.6-c.q)/.15),cierra=e.ok?clamp01((e.t-CARGA-ABRE)/.15):0,a=1-cierra;if(k<=0||a<=0)continue;const w=10*k*(1-cierra),L=c.L*k,cxx=e.x+Math.cos(c.an+PI/2)*c.d,cyy=e.y+Math.sin(c.an+PI/2)*c.d;
   cx.save();cx.translate(cxx,cyy);cx.rotate(c.an);cx.globalAlpha=a;aura(0,0,L*.7,w*2.5+4,'#ec4899',.4);cx.fillStyle='#0b0616';cx.beginPath();cx.moveTo(-L,0);cx.quadraticCurveTo(0,-w,L,0);cx.quadraticCurveTo(0,w,-L,0);cx.closePath();cx.fill();
   cx.strokeStyle='#fbcfe8';cx.lineWidth=2.5;cx.stroke();cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=1;cx.beginPath();cx.moveTo(-L*.8,0);cx.lineTo(L*.8,0);cx.stroke();cx.restore()}
  if(e.ok){const u=(e.t-CARGA-ABRE)/.6;if(u<1){aura(e.x,e.y,60+u*50,60+u*50,'#db2777',.55*(1-u));estrella4(e.x,e.y,90*(1-u*.4),'#fdf2f8',1-u,u);estrella4(e.x,e.y,60*(1-u*.4),'#f9a8d4',1-u,u+PI/4)}}}
};
})();
