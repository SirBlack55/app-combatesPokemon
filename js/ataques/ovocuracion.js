// Ovocuración (soft-boiled) — como en los juegos y el anime (Chansey, Blissey): un huevo reluciente aparece sobre el Pokémon, da saltitos, se
// resquebraja y se abre: una yema de luz se derrama sobre él y lo cura (los PS los da el motor).
(()=>{
const CAE=.35,ROMPE=.95,DUR=1.9;
function forma(s){cx.beginPath();cx.moveTo(0,-27*s);cx.bezierCurveTo(15*s,-27*s,21*s,-4*s,20*s,5*s);cx.bezierCurveTo(18*s,24*s,-18*s,24*s,-20*s,5*s);cx.bezierCurveTo(-21*s,-4*s,-15*s,-27*s,0,-27*s);cx.closePath()}
const ZZ=[[-24,1],[-14,-6],[-7,3],[1,-6],[8,3],[15,-5],[24,1]];
function huevo(x,y,s,rot,ab,cr,a){if(a<=0||s<.05)return;for(const m of ab>0?[-1,1]:[0]){cx.save();cx.translate(x+m*ab*24,y+(m<0?-ab*10:ab*16)*Math.abs(m));cx.rotate(rot+m*ab*.75);cx.globalAlpha=clamp01(a);if(m){cx.beginPath();ZZ.forEach(p=>cx.lineTo(p[0]*s,p[1]*s));cx.lineTo(40*s,m*60*s);cx.lineTo(-40*s,m*60*s);cx.closePath();cx.clip()}cx.lineJoin='round';cx.fillStyle='#fff7ed';forma(s);cx.fill();cx.save();forma(s);cx.clip();cx.fillStyle='#fbcfe8';cx.beginPath();cx.ellipse(9*s,12*s,22*s,17*s,.4,0,7);cx.fill();cx.fillStyle='#fff7ed';cx.beginPath();cx.ellipse(-2*s,-1*s,17*s,18*s,0,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.ellipse(-8*s,-12*s,4*s,7*s,.5,0,7);cx.fill();cx.restore();cx.strokeStyle='#9d5c63';cx.lineWidth=2.6;forma(s);cx.stroke();if(cr>0){cx.beginPath();ZZ.forEach((p,i)=>{if(i/6<=cr)cx.lineTo(p[0]*s*.86,p[1]*s)});cx.stroke()}cx.restore()}}
CUSTOM['soft-boiled']={
 mv:{cu:'soft-boiled'},
 fallback:()=>({n:'Ovocuración',key:'soft-boiled',p:0,cd:25.2,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{h:.5,d:'Cura 50% PS'},acc:0,cu:'soft-boiled'}),
 visual(m){m.sc={id:'soft-boiled',t:0};nuevaFx('soft-boiled',m,null,{life:DUR,x:m.x,y:m.y})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t>ROMPE&&t<ROMPE+.4?-.14*Math.sin((t-ROMPE)/.4*PI):0;const f=t>=ROMPE+.45||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=Math.min(e.life,.15);return}e.x=o.x;e.y=o.y;if(e.t<CAE)pt({x:e.x+R(-26,26),y:e.y-100+R(-20,20),vx:0,vy:R(10,50),l:.4,c:Math.random()<.5?'#fde68a':'#fbcfe8',s:R(2.5,4),g:1});
  if(e.t>=ROMPE&&!e.ok){e.ok=1;const y=e.y-100;shk=Math.max(shk,4);destello(e.x,y,'#fffbeb',70);onda(e.x,y,'#fde68a',95);luz(e.x,e.y,'#fde68a',190,.7);for(let i=0;i<14;i++){const a=R(0,7);pt({x:e.x,y,vx:Math.cos(a)*R(50,190),vy:Math.sin(a)*R(50,160)-40,gy:380,l:R(.4,.7),c:i%2?'#fff7ed':'#fbcfe8',s:R(3,6),sh:'c',r:a,vr:7})}}
  if(e.ok&&e.t<ROMPE+.65){pt({x:e.x+R(-40,40),y:e.y-R(0,80),vx:0,vy:-R(20,70),l:R(.5,.9),c:['#86efac','#fde68a','#fff'][Math.floor(R(0,3))],s:R(3,5),sh:Math.random()<.4?'s':'d',g:1})}},
 esuelo(e){const k=clamp01(e.t/.25)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,62*k,28*k,'#b45309',.5);if(e.ok){const d=e.t-ROMPE-.18;for(let i=0;i<3;i++){const u=clamp01(d/.6-i*.18);if(u>0&&u<1)elipse(e.x,e.y+6,18+suave(u)*78,['#fde68a','#86efac','#fff'][i],1-u,6*(1-u)+1,.42)}}},
 edraw(e){const o=e.o,Y=e.y-100;if(e.t<ROMPE){const u=clamp01(e.t/CAE),b=Math.max(0,(e.t-CAE)/(ROMPE-CAE)),h=Math.abs(Math.sin(b*PI*3))*13*(1-b*.4),s=1.02*suave(u*1.4);aura(e.x,Y,52*s,52*s,'#f59e0b',.35+.35*b);cx.save();cx.strokeStyle='#fef3c7';cx.lineCap='round';cx.lineWidth=3;for(let i=0;i<8;i++){const q=i/8*PI*2+T*.8;cx.globalAlpha=.8*u;cx.beginPath();cx.moveTo(e.x+Math.cos(q)*36,Y+Math.sin(q)*36);cx.lineTo(e.x+Math.cos(q)*(43+4*Math.sin(T*9+i)),Y+Math.sin(q)*(43+4*Math.sin(T*9+i)));cx.stroke()}cx.restore();huevo(e.x,Y-h-26*(1-suave(u)),s,Math.sin(b*PI*6)*.22*b,0,clamp01((b-.25)/.6),1);return}
  const d=e.t-ROMPE,a=clamp01((.75-d)/.3),v=suave(d/.45);if(!o.dead)copiaSprite(o,o.x,o.y,.7*Math.sin(clamp01((d-.1)/.75)*PI),'brightness(1.7) sepia(.8) saturate(2)');
  // la yema de luz se derrama desde el huevo hasta los pies
  const f=clamp01((.85-d)/.35);if(f>0){cx.save();for(const [w,c,al] of [[27,'#f59e0b',.45],[18,'#fde047',.8],[8,'#fffbeb',1]]){cx.globalAlpha=al*f;cx.fillStyle=c;const y1=lerp(Y,e.y+2,v);cx.beginPath();cx.moveTo(e.x-w*.5,Y);cx.quadraticCurveTo(e.x-w*.4,(Y+y1)/2,e.x-w*(.5+v*.9),y1);cx.quadraticCurveTo(e.x,y1+w*.6,e.x+w*(.5+v*.9),y1);cx.quadraticCurveTo(e.x+w*.4,(Y+y1)/2,e.x+w*.5,Y);cx.closePath();cx.fill()}cx.fillStyle='#fbbf24';cx.strokeStyle='#b45309';cx.lineWidth=2.4;cx.globalAlpha=clamp01((.4-d)/.12);cx.beginPath();cx.arc(e.x,lerp(Y,e.y-40,v),14,0,7);cx.fill();cx.stroke();cx.fillStyle='#fffbeb';cx.beginPath();cx.arc(e.x-5,lerp(Y,e.y-40,v)-5,4,0,7);cx.fill();cx.restore()}huevo(e.x,Y,1.02,0,suave(d/.3),1,a)}
};
})();
