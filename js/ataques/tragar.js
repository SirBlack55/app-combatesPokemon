// Tragar (swallow) — como en los juegos y el anime (Swalot, Pelipper): las bolas de energía que guardó con Reserva dan una vuelta, saltan de una en una a su boca, «¡glup!», «¡glup!», y se ve bajar cada bulto hasta la barriga; allí se
// deshacen en una luz verde que lo cura (cuántas más, más cura: lo pone el motor). Sin nada guardado, traga en seco: «¿…?».
(()=>{
const FIN=1.02,DUR=1.8;
function orbe(x,y,r,a){if(r<1||a<=0)return;aura(x,y,r*2.3,r*2.3,'#fb923c',.65*a);cx.save();cx.globalAlpha=clamp01(a);for(const [q,c,d] of [[1.2,'#7c2d12',0],[1,'#fb923c',0],[.72,'#fed7aa',.12],[.36,'#fff',.3]]){cx.fillStyle=c;cx.beginPath();cx.arc(x-r*d,y-r*d,r*q,0,7);cx.fill()}cx.restore()}
CUSTOM['swallow']={
da:FIN,mv:{cu:'swallow'},
 fallback:()=>({n:'Tragar',key:'swallow',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:EFX['swallow'],acc:0,cu:'swallow'}),
 visual(m){m.sc={id:'swallow',t:0,n:Math.min(3,m.stk||0)};nuevaFx('swallow',m,null,{life:DUR,x:m.x,y:m.y,n:m.sc.n,s:Math.cos(m.a)<0?-1:1})},
 start(){},
 G(i){return .42+i*.17},
 run(m,dt,s){const t=s.t;let q=0;for(let i=0;i<Math.max(1,s.n);i++){const d=t-this.G(i);if(d>0&&d<.16)q=Math.sin(d/.16*PI)}m.sqz=-.16*q;m.escFx=1+.1*q;const sg=Math.cos(m.a)<0?-1:1;m.tilt=-sg*.16*suave(t/.25)*clamp01((FIN-t)/.12);const f=t>=FIN+.12||m.dead;if(f){m.sqz=m.tilt=0;m.escFx=1}return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;for(let i=0;i<e.n;i++)if(e.t>=this.G(i)&&(e.g||0)<=i){e.g=i+1;shk=Math.max(shk,4+i*2);destello(e.x+e.s*13,e.y-50,'#fff7ed',26);txt.push({x:e.x+(i%2?30:-30),y:e.y-86-i*10,s:'¡glup!',c:'#fed7aa',l:.45,sm:1})}
  if(e.t>=FIN&&!e.ok){e.ok=1;if(!e.n){txt.push({x:e.x,y:e.y-96,s:'¿…?',c:'#cbd5e1',l:.7});return}const C=cen(o);destello(C.x,C.y+8,'#f0fdf4',52+e.n*18);onda(C.x,C.y+8,'#4ade80',96+e.n*36);luz(o.x,o.y,'#4ade80',150+e.n*24,.65);txt.push({x:e.x,y:e.y-104,s:['','¡Ñam!','¡ÑAM!','¡QUÉ RICO!'][e.n],c:'#bbf7d0',l:.8});for(let i=0;i<10+e.n*9;i++){const a=R(0,7);pt({x:C.x,y:C.y+8,vx:Math.cos(a)*R(50,180),vy:Math.sin(a)*R(50,160)-60,l:R(.45,.8),c:['#4ade80','#fff','#fde68a'][i%3],s:R(3,6),sh:i%2?'s':'v',r:a,g:1})}}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,60*k,27*k,e.ok&&e.n?'#166534':'#7c2d12',.7);if(e.ok&&e.n)for(let i=0;i<e.n;i++){const u=(e.t-FIN)/.5-i*.13;if(u>0&&u<1)elipse(e.x,e.y+6,20+suave(u)*(70+e.n*14),i%2?'#fde68a':'#bbf7d0',1-u,8*(1-u)+1,.42)}},
 edraw(e){const o=e.o;if(o.dead)return;const X=o.x+e.s*13,Y=o.y-50;for(let i=0;i<e.n;i++){const g=this.G(i),u=clamp01((e.t-g+.2)/.2),b=e.t*7+i/e.n*PI*2,ox=o.x+Math.cos(b)*50,oy=o.y-34+Math.sin(b)*16;if(e.t<g)orbe(lerp(ox,X,u*u),lerp(oy,Y,u*u)-Math.sin(u*PI)*42,12*suave(e.t/.15)*(1-u*.35),1);else{const v=clamp01((e.t-g)/.24);if(v<1)aura(lerp(X,o.x,v),lerp(Y,o.y-18,v),24,20,'#fb923c',1);}}
  if(e.g&&!e.ok){aura(o.x,o.y-18,(18+e.g*7)*(1+.12*Math.sin(T*18)),(16+e.g*6),'#fbbf24',.85)}if(e.ok&&e.n){const d=e.t-FIN,a=clamp01((DUR-e.t)/.35),C=cen(o);copiaSprite(o,o.x,o.y,.5*a,'brightness(1.3) sepia(1) saturate(4) hue-rotate(60deg)');if(d<.35)estrella4(C.x,C.y,(60+e.n*18)*(1-d),'#f0fdf4',1-d/.35,.3);cx.save();cx.lineCap='round';for(let i=0;i<3+e.n;i++){const u=(d*1.4+i/(3+e.n))%1,x=o.x+Math.sin(i*2.4)*32,y=o.y-u*84;for(const [w,c] of [[9,'#14532d'],[5,'#86efac']]){cx.globalAlpha=a*Math.sin(u*PI);cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x-6,y);cx.lineTo(x+6,y);cx.moveTo(x,y-6);cx.lineTo(x,y+6);cx.stroke()}}cx.restore()}if(!e.n&&e.t<FIN){cx.save();cx.globalAlpha=.8;cx.fillStyle='#7dd3fc';const v=(e.t*1.6)%1;cx.beginPath();cx.ellipse(o.x-e.s*22,o.y-66+v*18,3.6,5.6,0,0,7);cx.fill();cx.restore()}}
};
})();
