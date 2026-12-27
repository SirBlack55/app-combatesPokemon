// Batido (milk-drink) — como en los juegos y el anime (Miltank): aparece una botella de leche fresca, se inclina, el Pokémon se la bebe a tragos, ¡glu,
// glu!, y le sube una oleada de salud blanca y rosa con corazones (los PS los da el motor).
(()=>{
const SALE=.3,BEBE=.75,FIN=SALE+BEBE,DUR=FIN+.6;
function botella(x,y,s,rot,ll,a){if(a<=0||s<.05)return;const F=()=>{cx.beginPath();cx.moveTo(-6,-31);cx.lineTo(6,-31);cx.lineTo(6,-19);cx.quadraticCurveTo(15,-12,15,0);cx.lineTo(15,21);cx.quadraticCurveTo(15,27,9,27);cx.lineTo(-9,27);cx.quadraticCurveTo(-15,27,-15,21);cx.lineTo(-15,0);cx.quadraticCurveTo(-15,-12,-6,-19);cx.closePath()};cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.fillStyle='#bae6fd';F();cx.fill();cx.save();F();cx.clip();cx.rotate(-rot);cx.fillStyle='#fff';const Y=lerp(34,-34,ll);cx.beginPath();cx.moveTo(-60,60);for(let i=0;i<=8;i++)cx.lineTo(-60+i*15,Y+Math.sin(T*12+i)*2);cx.lineTo(60,60);cx.closePath();cx.fill();cx.restore();cx.strokeStyle='#1e3a5f';cx.lineWidth=2.6;F();cx.stroke();cx.fillStyle='#f472b6';cx.beginPath();cx.roundRect(-13,2,26,12,2);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.ellipse(-9,-7,2.4,6,.3,0,7);cx.fill();cx.restore()}
CUSTOM['milk-drink']={
 mv:{cu:'milk-drink'},
 fallback:()=>({n:'Batido',key:'milk-drink',p:0,cd:25.2,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{h:.5,d:'Cura 50% PS'},acc:0,cu:'milk-drink'}),
 visual(m){m.sc={id:'milk-drink',t:0};nuevaFx('milk-drink',m,null,{life:DUR,x:m.x,y:m.y,sg:m.tg?(m.tg.x>=m.x?1:-1):m.side?-1:1})},
 start(){},
 run(m,dt,s){const t=s.t,sg=Math.cos(m.a)<0?-1:1;m.tilt=t>SALE&&t<FIN?-sg*.16:0;m.sqz=t>SALE&&t<FIN?.07*Math.sin((t-SALE)*25):t>=FIN?-.14*Math.sin(clamp01((t-FIN)/.25)*PI):0;const f=t>=FIN+.25||m.dead;if(f)m.tilt=m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=Math.min(e.life,.12);return}e.x=o.x;e.y=o.y;const n=Math.floor((e.t-SALE)/.25);if(e.t>SALE&&e.t<FIN&&n!==e.n){e.n=n;txt.push({x:e.x-e.sg*30,y:e.y-62-n*4,s:'¡Glu!',c:'#fff',l:.5,sm:1});for(let i=0;i<4;i++)pt({x:e.x+e.sg*14,y:e.y-50,vx:R(-50,50),vy:-R(20,90),gy:380,l:.4,c:'#fff',s:R(2.5,4)})}
  if(e.t>=FIN&&!e.ok){e.ok=1;shk=Math.max(shk,4);destello(e.x,e.y-34,'#fff',70);onda(e.x,e.y-34,'#fbcfe8',115);luz(e.x,e.y,'#fbcfe8',180,.6);for(let i=0;i<18;i++)pt({x:e.x+R(-34,34),y:e.y-R(0,70),vx:R(-20,20),vy:-R(30,110),l:R(.5,.9),c:['#fff','#f9a8d4','#86efac'][i%3],s:R(3,5),sh:i%2?'d':'s',g:1})}},
 cora(x,y,r,a){if(a<=0||r<1)return;cx.save();cx.translate(x,y);cx.scale(r,r);cx.globalAlpha=clamp01(a);cx.beginPath();cx.moveTo(0,.95);cx.bezierCurveTo(-1.5,-.1,-.85,-1.15,0,-.42);cx.bezierCurveTo(.85,-1.15,1.5,-.1,0,.95);cx.fillStyle='#fb7185';cx.fill();cx.strokeStyle='#fff1f2';cx.lineWidth=.2;cx.stroke();cx.restore()},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,60*k,27*k,'#9d174d',.4);if(e.ok)for(let i=0;i<2;i++){const u=clamp01((e.t-FIN)/.55-i*.2);if(u>0&&u<1)elipse(e.x,e.y+6,18+suave(u)*82,i?'#f9a8d4':'#fff',1-u,7*(1-u)+1,.42)}},
 edraw(e){const o=e.o,s=e.sg;if(e.t<FIN+.15){const u=suave(e.t/SALE),b=clamp01((e.t-SALE)/BEBE),X=e.x+s*(44-14*suave((e.t-SALE*.5)/.25)),Y=e.y-62-24*Math.sin(clamp01(e.t/SALE)*PI);aura(X,Y,34*u,40*u,'#f9a8d4',.4);botella(X,Y,1.05*u,-s*1.95*suave((e.t-SALE*.6)/.2),1-b,clamp01((FIN+.15-e.t)/.12))}
  const l=clamp01((e.t-SALE)/BEBE);if(!o.dead&&l>0){cx.save();cx.beginPath();cx.rect(e.x-70,e.y+14-104*l,140,104*l+6);cx.clip();copiaSprite(o,o.x,o.y,.6*clamp01((DUR-e.t)/.4),'brightness(1.9) saturate(.5)');cx.restore()}if(e.ok){const d=(e.t-FIN)/.6;for(let i=0;i<4;i++)this.cora(e.x+[-32,30,-12,14][i]+Math.sin(d*7+i)*4,e.y-20-d*62-(i%2)*18,(8+i%2*3)*suave(d*6),1-d);if(d<.6)estrella4(e.x,e.y-34,66*(1-d/.6),'#fff',1-d/.6,0)}}
};
})();
