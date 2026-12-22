// Alud (avalanche) — como en los juegos: sobre el rival se forma una masa de nieve y bloques de hielo que se le viene
// encima rodando desde lo alto: los bloques caen uno tras otro con una nube de nieve que lo cubre todo (pega más fuerte
// si al usuario le han golpeado antes: lo pone el motor).
(()=>{
const DUR=1.7,N=7,CAE=.35;
function bloque(x,y,s,rot,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);const G=cx.createLinearGradient(-s,-s,s,s);G.addColorStop(0,'#f0f9ff');G.addColorStop(1,'#7dd3fc');cx.fillStyle=G;
 cx.beginPath();cx.moveTo(-s,-s*.6);cx.lineTo(-s*.2,-s);cx.lineTo(s,-s*.5);cx.lineTo(s*.8,s*.7);cx.lineTo(-s*.6,s);cx.closePath();cx.fill();cx.strokeStyle='#e0f2fe';cx.lineWidth=1.5;cx.stroke();
 cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();cx.ellipse(-s*.2,-s*.6,s*.6,s*.25,-.3,0,7);cx.fill();cx.restore()}
CUSTOM['avalanche']={
 mv:{cu:'avalanche',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Alud',key:'avalanche',p:60,cd:3.6,c:1,r:260,u:0,tk:0,t:'ice',cat:'phy',acc:100,sty:'hit',cu:'avalanche',est:'distancia'}),
 start(m,tg,p){m.sc={id:'avalanche',t:0};nuevaFx('avalanche',m,tg,{life:DUR,p,x:tg.x,y:tg.y,b:Array.from({length:N},(_,i)=>({d:CAE+i*.06,dx:R(-40,40),dy:R(-8,10),s:R(16,26),r:R(0,6)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<.3?.25:0;m.tilt=s.t<.3?-.2:0;return s.t>=.5||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(t&&!t.dead&&e.t<CAE){e.x=t.x;e.y=t.y}
  for(const b of e.b)if(!b.ok&&e.t>=b.d+.18){b.ok=1;shk=Math.max(shk,6);for(let i=0;i<8;i++)pt({x:e.x+b.dx,y:e.y+b.dy,vx:R(-120,120),vy:-R(80,220),gy:600,l:R(.4,.7),c:i%2?'#fff':'#e0f2fe',s:R(3,6)})}
  if(!e.ok&&e.t>=CAE+.2){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'ice',1.5)}}
  if(e.t>CAE&&e.t<CAE+N*.06+.4&&Math.random()<.25)humo(e.x+R(-50,50),e.y+R(0,8),'#f1f5f9',1,10)},
 esuelo(e){const k=clamp01((e.t-.1)/CAE);if(e.t<CAE+N*.06+.2)sombra(e.x,e.y+4,40*k,.35*k);if(e.ok){const u=clamp01((e.t-CAE-.2)/1);cx.save();cx.globalAlpha=.7*(1-u);cx.fillStyle='#f8fafc';cx.beginPath();cx.ellipse(e.x,e.y+4,50,18,0,0,7);cx.fill();cx.restore()}},
 edraw(e){if(e.ok){const u=(e.t-CAE-.2)/.8;if(u<1)aura(e.x,e.y-20,70+u*40,50+u*30,'#f1f5f9',.35*(1-u))}
  for(const b of e.b){const u=(e.t-b.d)/.18,x=e.x+b.dx,y=e.y+b.dy;if(e.t<b.d-.25)continue;
  if(u<1){const yy=y-26-(1-Math.max(0,u))*220;bloque(x,yy,b.s,b.r+e.t*3,clamp01((e.t-b.d+.25)/.1))}else{const q=(u-1)*.18/1;if(q<1)bloque(x,y-b.s*.5,b.s,b.r,1-q)}}}
};
})();
