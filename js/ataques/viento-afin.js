// Viento Afín (tailwind) — como en los juegos y el anime (Pidgeot, Tornadus): el Pokémon levanta un vendaval que sopla desde su espalda; ráfagas blancas con
// hojas cruzan todo su lado y lo empujan. Mientras dure, se ve el viento corriendo a sus pies (la Velocidad la pone el motor).
(()=>{
const DUR=1.6;
function raf(x,y,L,sg,al,w,c,a){if(a<=0)return;cx.save();cx.lineCap='round';cx.globalAlpha=clamp01(a);cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x-sg*L,y);cx.bezierCurveTo(x-sg*L*.6,y-al,x-sg*L*.3,y+al,x,y);const r=al*.9+5;cx.arc(x,y-r,r,PI/2,PI/2-sg*4.4,sg>0);cx.stroke();cx.restore()}
CUSTOM['tailwind']={
 mv:{cu:'tailwind'},
 fallback:()=>({n:'Viento Afín',key:'tailwind',p:0,cd:12.6,c:1,r:999,u:0,t:'flying',cat:'sta',ef:{v:'tail',yo:1,d:'Velocidad x2 durante 8 s'},acc:0,cu:'tailwind'}),
 visual(m){m.sc={id:'tailwind',t:0};nuevaFx('tailwind',m,null,{life:DUR,x:m.x,y:m.y,sg:m.side?-1:1,V:Array.from({length:20},()=>({y:R(-110,60),d:R(0,.55),L:R(90,190),al:R(5,13),v:R(.4,.6)}))});if(!ents.some(q=>q.cu==='_viento'&&q.o===m&&q.life>0))nuevaFx('_viento',m,null,{deco:true,life:9})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=t<.8?16*Math.sin(clamp01(t/.8)*PI):0;m.tilt=t<.8?(m.side?-1:1)*.14*Math.sin(t/.8*PI):0;const f=t>=.8||m.dead;if(f)m.z=m.tilt=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=Math.min(e.life,.15);return}e.x=o.x;e.y=o.y;if(e.t<1.1)for(let i=0;i<2;i++)pt({x:e.x-e.sg*R(90,210),y:e.y+R(-110,60),vx:e.sg*R(420,680),vy:R(-30,30),sw:60,l:R(.4,.7),c:['#86efac','#fff','#bae6fd'][Math.floor(R(0,3))],s:R(3,5),sh:Math.random()<.5?'l':'k',r:0,vr:4});if(e.t>=.35&&!e.ok){e.ok=1;shk=Math.max(shk,5);const C=cen(o);onda(C.x,C.y,'#e0f2fe',120);destello(C.x,C.y,'#fff',46);luz(o.x,o.y,'#bae6fd',160,.5)}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,66*k,29*k,'#0c4a6e',.55);for(let i=0;i<2;i++){const u=(e.t*1.5+i/2)%1;elipse(e.x,e.y+6,18+u*66,'#e0f2fe',(1-u)*k,4,.42)}},
 edraw(e){for(const q of e.V){const u=(e.t-q.d)/q.v;if(u<=0||u>=1.3)continue;const x=e.x+e.sg*lerp(-260,240,u),a=Math.sin(clamp01(u/1.3)*PI);raf(x,e.y+q.y,q.L,e.sg,q.al,8,'#7dd3fc',.45*a);raf(x,e.y+q.y,q.L,e.sg,q.al,3.6,'#fff',a)}const o=e.o;if(!o.dead){const u=clamp01((e.t-.3)/.8);for(let i=1;i<4;i++)copiaSprite(o,o.x-e.sg*i*15,o.y,.28*Math.sin(u*PI)*(1-i*.2),'brightness(1.8) saturate(.4)')}}
};
// El viento que sigue soplando a sus pies mientras dure el efecto (decoración)
CUSTOM['_viento']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){const o=e.o;e.t+=dt;if(o.dead||(e.t>.3&&!(o.vol&&o.vol.tail)))e.life=0;else e.life=9},
 esuelo(e){const o=e.o,a=clamp01((e.t-1)/.5)*(o.vol&&o.vol.tail?clamp01(o.vol.tail.l/.6):0),s=o.side?-1:1;if(a<=0||o.hide)return;cx.save();cx.lineCap='round';for(let i=0;i<4;i++){const u=(T*1.7+i*.27)%1,x=o.x+s*lerp(-52,46,u),y=o.y+[-3,5,12,1][i];for(const [w,c] of [[5,'#38bdf8'],[2.4,'#fff']]){cx.globalAlpha=a*Math.sin(u*PI)*(w>4?.5:.95);cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x-s*26,y);cx.quadraticCurveTo(x-s*12,y-4,x,y);cx.stroke()}}cx.restore()},
 edraw(){}};
})();
