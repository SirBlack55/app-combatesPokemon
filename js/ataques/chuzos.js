// Chuzos (icicle-crash) — como en los juegos: sobre el rival se forman en el aire unos carámbanos enormes (su sombra
// crece en el suelo) y caen en picado uno tras otro; el grande se clava y revientan en esquirlas de hielo y escarcha.
(()=>{
const DUR=1.6,CAE=[.4,.52,.62],ALT=220;
function chuzo(x,y,s,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);const G=cx.createLinearGradient(-s*.4,0,s*.4,0);G.addColorStop(0,'#7dd3fc');G.addColorStop(.45,'#f0f9ff');G.addColorStop(1,'#38bdf8');
 cx.fillStyle=G;cx.beginPath();cx.moveTo(-s*.45,-s*1.6);cx.lineTo(s*.45,-s*1.6);cx.lineTo(s*.12,s*.4);cx.lineTo(0,s*1.1);cx.lineTo(-s*.12,s*.4);cx.closePath();cx.fill();
 cx.strokeStyle='#e0f2fe';cx.lineWidth=1.5;cx.stroke();cx.strokeStyle='rgba(255,255,255,.9)';cx.beginPath();cx.moveTo(-s*.2,-s*1.5);cx.lineTo(-s*.05,s*.5);cx.stroke();cx.restore()}
CUSTOM['icicle-crash']={
 mv:{cu:'icicle-crash',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Chuzos',key:'icicle-crash',p:85,cd:4,c:1,r:260,u:0,tk:0,t:'ice',cat:'phy',acc:90,sty:'hit',cu:'icicle-crash',est:'distancia'}),
 start(m,tg,p){m.sc={id:'icicle-crash',t:0};nuevaFx('icicle-crash',m,tg,{life:DUR,p,x:tg.x,y:tg.y,ch:CAE.map((c,i)=>({c,dx:i==2?0:(i?26:-28),dy:i==2?4:(i?-6:6),s:i==2?28:18}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<.3?.2:0;m.z=s.t<.3?Math.sin(s.t/.3*PI)*10:0;return s.t>=.45||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(t&&!t.dead&&e.t<CAE[0]){e.x=t.x;e.y=t.y}
  for(const c of e.ch)if(!c.ok&&e.t>=c.c){c.ok=1;const x=e.x+c.dx,y=e.y+c.dy;shk=Math.max(shk,c.s>15?13:6);destello(x,y-20,'#f0f9ff',c.s*2.5);
   for(let i=0;i<14;i++){const a=R(-PI,0);pt({x,y:y-10,vx:Math.cos(a)*R(100,260),vy:Math.sin(a)*R(100,260),gy:700,l:R(.4,.7),c:i%3?'#e0f2fe':'#7dd3fc',s:R(3,5),sh:'d',r:a,vr:R(-10,10),g:1})}
   if(c.s>15&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'ice',1.6)}}}},
 esuelo(e){for(const c of e.ch){const x=e.x+c.dx,y=e.y+c.dy;if(e.t<c.c){const k=clamp01((e.t-.1)/(c.c-.1));sombra(x,y+2,c.s*.9*k,.35*k)}else{const u=(e.t-c.c)/.7;if(u<1){elipse(x,y+2,c.s+u*40,'#bae6fd',1-u,4*(1-u)+1);cx.save();cx.globalAlpha=.5*(1-u);cx.fillStyle='#e0f2fe';cx.beginPath();cx.ellipse(x,y+2,c.s*1.2,c.s*.45,0,0,7);cx.fill();cx.restore()}}}},
 edraw(e){for(const c of e.ch){const x=e.x+c.dx,y=e.y+c.dy;
  if(e.t<c.c){const ap=clamp01((e.t-.08)/.15),u=clamp01((e.t-(c.c-.2))/.2),yy=y-ALT+u*u*(ALT-c.s*.6);chuzo(x,yy,c.s,ap);if(u>0){cx.save();cx.strokeStyle='rgba(240,249,255,.6)';cx.lineWidth=2;cx.beginPath();cx.moveTo(x,yy-c.s*1.6);cx.lineTo(x,yy-c.s*1.6-50*u);cx.stroke();cx.restore()}}
  else{const u=(e.t-c.c)/.35;if(u<1){chuzo(x,y-c.s*.6,c.s,1-u);estrella4(x,y-14,c.s*3*(1-u*.4),'#f0f9ff',1-u,u)}}}}
};
})();
