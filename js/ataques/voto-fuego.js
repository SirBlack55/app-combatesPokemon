// Voto Fuego (fire-pledge) — como en los juegos: el Pokémon toca el suelo y bajo el rival se abre un anillo de fuego
// que estalla en una gran columna de llamas que lo engulle. Deja el suelo calcinado con llamitas que se apagan.
(()=>{
const ABRE=.35,DUR=1.6;
CUSTOM['fire-pledge']={
 mv:{cu:'fire-pledge'},
 fallback:()=>({n:'Voto Fuego',key:'fire-pledge',p:80,cd:4,c:1,r:260,u:0,t:'fire',cat:'spe',acc:100,sty:'orb',cu:'fire-pledge'}),
 start(m,tg,p){m.sc={id:'fire-pledge',t:0};nuevaFx('fire-pledge',m,tg,{life:DUR,p,x:tg.x,y:tg.y})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<.25?.4*s.t/.25:0;m.tilt=s.t<.25?.25:0;return s.t>=.5||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(t&&!t.dead&&e.t<ABRE){e.x=t.x;e.y=t.y}
  if(e.t<ABRE&&Math.random()<.8){const a=R(0,7);pt({x:e.x+Math.cos(a)*40,y:e.y+2+Math.sin(a)*16,vx:0,vy:-R(30,80),l:.4,c:Math.random()<.5?'#f97316':'#fde047',s:R(2,4),g:1})}
  if(e.t>=ABRE&&!e.ok){e.ok=1;shk=Math.max(shk,12);luz(e.x,e.y,'#f97316',200,.7);destello(e.x,e.y-40,'#fff7ed',60);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'fire',1.6)}
   typeof rastroFuego==='function'&&rastroFuego(o,e.x,e.y,e.x,e.y,{w:40})}
  if(e.ok&&e.t<ABRE+.6)for(let i=0;i<3;i++)pt({x:e.x+R(-22,22),y:e.y-R(0,20),vx:R(-20,20),vy:-R(200,380),l:R(.4,.7),c:['#fde047','#fb923c','#ef4444'][i],s:R(4,8),g:1})},
 esuelo(e){const k=e.t<ABRE?suave(e.t/ABRE):clamp01(1-(e.t-ABRE)/.8);if(k<=0)return;aura(e.x,e.y+2,60,24,'#ea580c',.6*k);elipse(e.x,e.y+2,44*Math.min(1,e.t/ABRE+.2),'#fde047',k,4);elipse(e.x,e.y+2,36*Math.min(1,e.t/ABRE+.2),'#f97316',k,6)},
 edraw(e){if(e.t<ABRE)return;const u=(e.t-ABRE)/.8;if(u>=1)return;const h=200*Math.sin(Math.min(1,u*2.5)*PI*.5)*(1-u*.3),w=34*(1-u*.4);
  cx.save();cx.globalAlpha=1-u*u;for(let i=0;i<3;i++){const ww=w*(1-i*.3),hh=h*(1-i*.15),G=cx.createLinearGradient(0,e.y-hh,0,e.y);G.addColorStop(0,'rgba(254,240,138,0)');G.addColorStop(.3,i==2?'#fef9c3':'#fb923c');G.addColorStop(1,i==0?'#dc2626':'#f97316');cx.fillStyle=G;
   cx.beginPath();cx.moveTo(e.x-ww,e.y);for(let j=0;j<=8;j++){const q=j/8;cx.lineTo(e.x-ww*(1-q*.6)+Math.sin(T*20+j+i)*5,e.y-hh*q)}for(let j=8;j>=0;j--){const q=j/8;cx.lineTo(e.x+ww*(1-q*.6)+Math.sin(T*18+j+i)*5,e.y-hh*q)}cx.closePath();cx.fill()}cx.restore();
  glow(e.x,e.y-h*.4,60*(1-u),'#fde68a',.7*(1-u))}
};
})();
