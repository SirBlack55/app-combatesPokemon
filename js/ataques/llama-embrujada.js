// Llama Embrujada (mystical-fire) — como en los juegos: el Pokémon conjura un fuego mágico: llamas rosas, moradas y
// naranjas con destellos arcanos giran en un anillo alrededor del rival, se cierran sobre él y lo envuelven en una
// llamarada encantada. La bajada de At. Esp. la enseñan las flechas automáticas de _fx.js.
(()=>{
const CIERRA=.5,DUR=1.5,COL=['#f472b6','#c084fc','#fb923c'];
CUSTOM['mystical-fire']={
 mv:{cu:'mystical-fire'},
 fallback:()=>({n:'Llama Embrujada',key:'mystical-fire',p:75,cd:3.7,c:1,r:260,u:0,t:'fire',cat:'spe',acc:100,sty:'orb',cu:'mystical-fire'}),
 start(m,tg,p){m.sc={id:'mystical-fire',t:0};nuevaFx('mystical-fire',m,tg,{life:DUR,p,ll:Array.from({length:8},(_,i)=>({a:i/8*PI*2,c:COL[i%3]}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=.1+.06*Math.sin(s.t*20);return s.t>=CIERRA+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}if(!t.dead){e.x=t.x;e.y=t.y}
  if(e.t<CIERRA&&!o.dead&&Math.random()<.6){const A=cen(o),a=R(0,7);pt({x:A.x+Math.cos(a)*26,y:A.y+Math.sin(a)*26,vx:0,vy:-40,l:.4,c:COL[Math.floor(R(0,3))],s:R(2,4),sh:'s',r:a,g:1})}
  if(e.t>=CIERRA&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'fire',1.4);destello(C.x,C.y,'#fae8ff',60);shk=Math.max(shk,9)}}
  if(e.ok&&e.t<CIERRA+.5)for(let i=0;i<2;i++)pt({x:e.x+R(-20,20),y:e.y-R(0,30),vx:R(-20,20),vy:-R(100,220),l:R(.3,.6),c:COL[Math.floor(R(0,3))],s:R(4,7),g:1})},
 esuelo(e){if(e.x==null)return;const k=clamp01(e.t/.2)*(e.t<CIERRA+.4?1:clamp01(1-(e.t-CIERRA-.4)/.4));aura(e.x,e.y+2,60,26,'#a21caf',.5*k)},
 edraw(e){if(e.x==null)return;const C={x:e.x,y:e.y-34};
  if(e.t<CIERRA+.1){const k=clamp01(e.t/CIERRA),r=70-k*k*55;
   for(const l of e.ll){const an=l.a+e.t*5,x=C.x+Math.cos(an)*r,y=C.y+10+Math.sin(an)*r*.45;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(e.t/.15);
    const G=cx.createLinearGradient(0,-26,0,8);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.4,l.c);G.addColorStop(1,'#7e22ce');cx.fillStyle=G;
    cx.beginPath();cx.moveTo(-9,6);cx.quadraticCurveTo(-11,-10,Math.sin(T*16+l.a)*4,-28);cx.quadraticCurveTo(11,-10,9,6);cx.closePath();cx.fill();cx.restore();estrella4(x,y-30,6,'#fdf4ff',1,T*5+l.a)}}
  else{const u=(e.t-CIERRA)/.7;if(u<1){aura(C.x,C.y,50+u*20,60+u*20,'#c026d3',.55*(1-u));for(let i=0;i<5;i++){const x=C.x+(i-2)*12,h=(60+Math.sin(i*1.7)*16)*(1-u*.4);cx.save();cx.globalAlpha=(1-u)*.9;
    const G=cx.createLinearGradient(0,C.y+30-h,0,C.y+30);G.addColorStop(0,'rgba(253,244,255,0)');G.addColorStop(.4,COL[i%3]);G.addColorStop(1,'#7e22ce');cx.fillStyle=G;
    cx.beginPath();cx.moveTo(x-10,C.y+30);cx.quadraticCurveTo(x-11,C.y+30-h*.5,x+Math.sin(T*14+i)*6,C.y+30-h);cx.quadraticCurveTo(x+11,C.y+30-h*.5,x+10,C.y+30);cx.closePath();cx.fill();cx.restore()}}}}
};
})();
