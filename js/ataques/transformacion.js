// Transformación (transform) — como en los juegos y el anime (Mew): el Pokémon se derrite en metal líquido, estira una lente hacia el rival para
// copiarlo, ondula cogiendo su forma y ¡plop!, ya es igual que él (el cambio lo pone el motor justo entonces).
(()=>{
const DERR=.4,COPIA=.55,DA=DERR+COPIA,DUR=DA+.6;
function masa(x,y,w,h,f,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.lineJoin='round';const g=cx.createLinearGradient(-w,-h,w,10),q=(T*.5)%1;['#cbd5e1','#67e8f9','#e2e8f0','#c4b5fd','#94a3b8'].forEach((c,i)=>g.addColorStop(i/4,c));cx.fillStyle=g;cx.strokeStyle='#334155';cx.lineWidth=2.8;cx.beginPath();const n=30;for(let i=0;i<=n;i++){const b=PI+i/n*PI,k=1+.07*Math.sin(b*7+f*9)+.05*Math.sin(b*4-f*7);cx.lineTo(Math.cos(b)*w*k,Math.sin(b)*h*k)}cx.quadraticCurveTo(w*.75,11,0,10);cx.quadraticCurveTo(-w*.75,11,-w,0);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.ellipse(-w*.42,-h*.62,w*.17,h*.12,-.5,0,7);cx.fill();cx.restore()}
CUSTOM['transform']={
 da:DA,mv:{cu:'transform',r:320},
 fallback:()=>({n:'Transformación',key:'transform',p:0,cd:12.6,c:1,r:320,u:0,t:'normal',cat:'sta',ef:EFX['transform'],acc:0,cu:'transform'}),
 visual(m,tg){m.sc={id:'transform',t:0};nuevaFx('transform',m,tg,{life:DUR,x:m.x,y:m.y,x1:tg.x,y1:tg.y})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.sqz=t<DERR?.7*suave(t/DERR):t<DA?.7:0;m.invA=t<DERR?1-suave((t-DERR*.4)/(DERR*.6)):t<DA?.001:null;const f=t>=DA+.02||m.dead;if(f){m.sqz=0;m.invA=null}return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(e.t<DA&&(o.dead||!t||t.dead)){o.invA=null;e.life=0;return}if(e.t<DA){e.x=o.x;e.y=o.y;e.x1=t.x;e.y1=t.y;if(Math.random()<.3)pt({x:e.x+R(-28,28),y:e.y-R(4,30),vx:R(-10,10),vy:-R(20,60),l:.5,c:'#cffafe',s:R(3,5)})}
  if(e.t>=DA&&!e.ok){e.ok=1;o.invA=null;shk=Math.max(shk,6);destello(e.x,e.y-34,'#ecfeff',80);onda(e.x,e.y-34,'#67e8f9',130);luz(e.x,e.y,'#67e8f9',180,.6);txt.push({x:e.x,y:e.y-88,s:'¡Plop!',c:'#cffafe',l:.7,sm:1});for(let i=0;i<24;i++){const a=R(0,7);pt({x:e.x,y:e.y-32,vx:Math.cos(a)*R(70,230),vy:Math.sin(a)*R(60,200)-40,gy:380,l:R(.4,.75),c:['#cbd5e1','#fff','#67e8f9'][i%3],s:R(3,7)})}}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.35);aura(e.x,e.y+6,60*k,27*k,'#334155',.6);if(e.ok){const u=(e.t-DA)/.5;if(u<1)elipse(e.x,e.y+6,20+suave(u)*84,'#cffafe',1-u,7*(1-u)+1,.42)}},
 edraw(e){const o=e.o,t=e.tg;if(e.t<DA){if(o.dead||!t)return;const u=clamp01(e.t/DERR),c=clamp01((e.t-DERR)/COPIA),sg=e.x1>=e.x?1:-1,ab=suave((u-.25)/.6),su=suave((c-.45)/.55),h=lerp(lerp(62,26,ab),70,su)*(1+.05*Math.sin(T*18)),wd=lerp(lerp(20,42,ab),30,su);
   // ojo que se estira para mirar al rival
   const m=Math.sin(clamp01(c/.62)*PI);if(m>.02){const X=lerp(e.x+sg*20,e.x1-sg*46,m),Y=lerp(e.y-20,e.y1-58,m);cx.save();cx.lineCap='round';for(const [w,q] of [[15,'#334155'],[10,'#cbd5e1']]){cx.strokeStyle=q;cx.lineWidth=w;cx.beginPath();cx.moveTo(e.x+sg*10,e.y-16);cx.quadraticCurveTo((e.x+X)/2,Math.min(e.y,Y)-50*m,X,Y);cx.stroke()}cx.fillStyle='#fff';cx.strokeStyle='#334155';cx.lineWidth=2.6;cx.beginPath();cx.arc(X,Y,12,0,7);cx.fill();cx.stroke();cx.fillStyle='#0891b2';cx.beginPath();cx.arc(X+sg*4,Y+2,5,0,7);cx.fill();cx.restore();cx.save();cx.globalAlpha=.4*m;cx.fillStyle='#cffafe';const b=(T*2)%1;cx.fillRect(e.x1-30,e.y1-74+b*76,60,4);cx.restore()}
   masa(e.x,e.y+3,wd,h,e.t,clamp01(ab*3));if(su>.15&&t&&!t.dead){cx.save();const f0=t.fl;cx.restore();copiaSprite(t,e.x,e.y+(1-su)*14,su*.75,'brightness(1.5) grayscale(.7) hue-rotate(20deg)')}return}
  const d=e.t-DA;if(d<.35){const u=d/.35;estrella4(e.x,e.y-34,82*(1-u*.4),'#ecfeff',1-u,.3);if(!o.dead)copiaSprite(o,o.x,o.y,.7*(1-u),'brightness(2) grayscale(.6)')}}
};
})();
