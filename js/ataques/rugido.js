// Rugido (roar) — como en los juegos y el anime (Arcanine, Entei): el Pokémon toma aire, detrás se alza la cabeza de una fiera
// de energía que abre las fauces y ruge; las ondas barren el campo, levantan el suelo y al rival se lo llevan por delante (el
// cambio de Pokémon lo pone el motor cuando le llega).
(()=>{
const TOMA=.42,LLEGA=.62,DUR=1.65;
function fiera(x,y,s,sg,ab,a){if(a<=0||s<=.02)return;cx.save();cx.translate(x,y);cx.scale(s*sg,s);cx.globalAlpha=clamp01(a);cx.lineJoin='round';for(const [k,c] of [[1.12,'#7c2d12'],[1,'#ea580c'],[.82,'#fdba74']]){cx.fillStyle=c;cx.beginPath();const n=15;for(let i=0;i<n*2;i++){const b=1.05+i/(n*2)*(PI*2-1.75),r=(i%2?46:68+7*Math.sin(T*16+i))*k;cx.lineTo(Math.cos(b)*r-8,Math.sin(b)*r*.95)}cx.closePath();cx.fill()}cx.strokeStyle='#431407';cx.lineWidth=3;cx.fillStyle='#fff7ed';
 cx.save();cx.rotate(-ab*.34);cx.beginPath();cx.moveTo(-26,2);cx.quadraticCurveTo(-24,-34,8,-32);cx.lineTo(40,-19);cx.quadraticCurveTo(50,-12,44,-1);cx.lineTo(-8,4);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#431407';cx.beginPath();cx.ellipse(43,-13,5,4,0,0,7);cx.fill();cx.beginPath();cx.moveTo(6,-22);cx.lineTo(23,-15);cx.lineTo(8,-12);cx.closePath();cx.fill();cx.fillStyle='#fde047';cx.beginPath();cx.arc(13,-15.5,2.6,0,7);cx.fill();cx.fillStyle='#fff';cx.strokeStyle='#431407';cx.lineWidth=1.8;for(const q of [36,24,13]){cx.beginPath();cx.moveTo(q-4,0);cx.lineTo(q,q>30?14:9);cx.lineTo(q+4,0);cx.closePath();cx.fill();cx.stroke()}cx.restore();
 cx.save();cx.rotate(ab*.42);cx.fillStyle='#ffedd5';cx.lineWidth=3;cx.beginPath();cx.moveTo(-22,6);cx.lineTo(34,8);cx.quadraticCurveTo(36,20,20,22);cx.lineTo(-10,24);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#fff';cx.lineWidth=1.8;for(const q of [28,17]){cx.beginPath();cx.moveTo(q-3.5,8);cx.lineTo(q,-3);cx.lineTo(q+3.5,8);cx.closePath();cx.fill();cx.stroke()}cx.restore();cx.restore()}
CUSTOM['roar']={
 da:LLEGA,mv:{cu:'roar'},
 fallback:()=>({n:'Rugido',key:'roar',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{sw:'rival',d:'Obliga al rival a ser sustituido (si le queda equipo)'},acc:0,cu:'roar'}),
 visual(m,tg){m.sc={id:'roar',t:0};nuevaFx('roar',m,tg,{life:DUR,sg:tg&&tg.x<m.x?-1:1,x0:m.x,y0:m.y-34,x:tg?tg.x:m.x+200,y:tg?tg.y:m.y})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.sqz=t<TOMA?.3*suave(t/TOMA):t<1.15?-.24+.06*Math.sin(t*80):0;m.escFx=t<TOMA?1+.08*t/TOMA:t<1.15?1.12:1;const f=t>=1.2||m.dead;if(f){m.sqz=0;m.escFx=1}return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);e.x0=C.x;e.y0=C.y;if(t&&!t.dead){e.x=t.x;e.y=t.y}e.an=Math.atan2(e.y-34-e.y0,e.x-e.x0);
  if(e.t<TOMA){const a=R(0,7);pt({x:C.x+Math.cos(a)*86,y:C.y+Math.sin(a)*70,vx:-Math.cos(a)*260,vy:-Math.sin(a)*210,l:.28,c:'#fed7aa',s:3,sh:'k',r:a});return}
  if(!e.ru){e.ru=1;shk=Math.max(shk,16);destello(C.x+e.sg*20,C.y-10,'#fff7ed',60);txt.push({x:C.x+e.sg*36,y:C.y-86,s:'¡¡GROOAAR!!',c:'#fdba74',l:1})}
  if(e.t<1.15){shk=Math.max(shk,9);for(let i=0;i<4;i++){const b=e.an+R(-.6,.6),r=R(30,300);pt({x:C.x+Math.cos(b)*r,y:C.y+20+Math.sin(b)*r*.7,vx:Math.cos(b)*R(300,620),vy:Math.sin(b)*R(200,420)-R(0,50),l:R(.25,.5),c:['#fff','#fdba74','#a8a29e','#84cc16'][i],s:R(3,6),sh:i<2?'k':'r',r:b,vr:i<2?0:9})}}
  if(e.t>=LLEGA&&!e.ok){e.ok=1;humo(e.x,e.y+4,'#d6d3d1',7,17);onda(e.x,e.y-30,'#fdba74',110)}if(e.ok&&t&&!t.dead&&e.t<1.15){t.x+=Math.sin(T*100)*1.6+Math.cos(e.an)*.7;t.kx=(t.kx||0)+Math.cos(e.an)*9}},
 esuelo(e){const o=e.o,k=suave(e.t/TOMA)*clamp01((1.45-e.t)/.3);aura(o.x,o.y+6,74*k,32*k,'#7c2d12',.7);if(e.ru)for(let i=0;i<5;i++){const u=clamp01((e.t-TOMA-i*.13)/.6);if(u>0&&u<1)elipse(o.x,o.y+6,24+suave(u)*280,i%2?'#fff7ed':'#fb923c',(1-u)*.8,9*(1-u)+1,.42)}
  // la cabeza de fiera, detrás
  const a=suave((e.t-.12)/.22)*clamp01((1.4-e.t)/.25);fiera(o.x-e.sg*6,o.y-86-(o.z||0),1.02*(.6+.4*suave((e.t-.12)/.3))*(e.ru&&e.t<1.15?1+.05*Math.sin(T*70):1),e.sg,e.ru?clamp01((e.t-TOMA)/.07)*clamp01((1.3-e.t)/.15):0,.9*a)},
 edraw(e){if(!e.ru)return;const x=e.x0+e.sg*18,y=e.y0-8;for(let i=0;i<7;i++){const d=e.t-TOMA-i*.09;if(d<0||i*.09>.62)continue;const r=22+d*640,a=clamp01(1-r/430);if(a<=0)continue;for(const [w,c,q] of [[17,'#9a3412',.4],[9,'#fb923c',.85],[3.4,'#fff',1]]){cx.save();cx.globalAlpha=a*q;cx.strokeStyle=c;cx.lineWidth=w*(.5+.5*a);cx.lineCap='round';cx.beginPath();for(let j=0;j<=20;j++){const b=e.an+(j/20-.5)*1.25,z=r+5*Math.sin(j*2.1+T*50);cx.lineTo(x+Math.cos(b)*z,y+Math.sin(b)*z*.86)}cx.stroke();cx.restore()}}}
};
})();
