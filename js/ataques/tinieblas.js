// Tinieblas (night-shade) — como en los juegos y el anime: se hace de noche de golpe y la sombra del Pokémon crece a su
// espalda hasta volverse un gigante de ojos rojos; se desliza por el suelo hasta el rival, se alza detrás de él con la
// boca abierta mientras unas manos negras lo agarran, y se lo traga (daño fijo: lo pone el motor).
(()=>{
const CRECE=.55,VA=.35,ACECHA=.3,GOLPE=CRECE+VA+ACECHA,DUR=GOLPE+.8;
// Silueta gigante del propio Pokémon, con ojos y boca. x,y = pies
function gigante(o,x,y,k,a,boca,ojos){if(a<=0||k<=.05)return;y-=13*(k-1);cx.save();cx.translate(x,y);cx.scale(k,k);const z=o.z,s=o.sqz,f=o.flash,ti=o.tilt;o.z=0;o.sqz=0;o.flash=0;o.tilt=Math.sin(T*5)*.05;
 copiaSprite(o,-1.6,0,a*.5,'brightness(0) invert(.35) sepia(1) saturate(9) hue-rotate(215deg)');copiaSprite(o,0,0,a,'brightness(0)');o.z=z;o.sqz=s;o.flash=f;o.tilt=ti;cx.restore();
 if(ojos>0){cx.save();cx.translate(x,y-36*k);cx.globalAlpha=clamp01(a*ojos);for(const sg of [-1,1]){aura(sg*9*k,0,9*k,7*k,'#dc2626',.75*a*ojos);cx.fillStyle='#fecaca';cx.beginPath();cx.moveTo(sg*3.5*k,2*k);cx.quadraticCurveTo(sg*8*k,-1*k,sg*15*k,-5.5*k);cx.quadraticCurveTo(sg*12*k,4*k,sg*3.5*k,2*k);cx.fill();cx.fillStyle='#ef4444';cx.beginPath();cx.ellipse(sg*8.5*k,.2*k,1.7*k,2.2*k,0,0,7);cx.fill()}
  if(boca>0){const w=14*k,h=10*boca*k,y0=7*k,D=8,arr=q=>y0+(1-q*q)*3.2*k,aba=q=>y0+(1-q*q)*(3.2*k+h);cx.fillStyle='#7f1d1d';cx.strokeStyle='#ef4444';cx.lineWidth=1.6;cx.lineJoin='round';cx.beginPath();for(let i=0;i<=12;i++){const q=i/6-1;cx.lineTo(q*w,arr(q))}for(let i=12;i>=0;i--){const q=i/6-1;cx.lineTo(q*w,aba(q))}cx.closePath();cx.fill();cx.stroke();
   cx.fillStyle='#fee2e2';for(let i=1;i<D-1;i++){const a=i/D*2-1,b=(i+1)/D*2-1,m=(a+b)/2,al=(aba(m)-arr(m))*.42;cx.beginPath();cx.moveTo(a*w,arr(a));cx.lineTo(m*w,arr(m)+al);cx.lineTo(b*w,arr(b));cx.fill();cx.beginPath();cx.moveTo(a*w,aba(a));cx.lineTo(m*w,aba(m)-al);cx.lineTo(b*w,aba(b));cx.fill()}}cx.restore()}}
CUSTOM['night-shade']={
 mv:{cu:'night-shade',r:270},
 fallback:()=>({n:'Tinieblas',key:'night-shade',p:50,cd:3,c:1,r:270,u:0,t:'ghost',cat:'spe',acc:100,sty:'orb',fx:{k:'fijo',pct:.2,p:50},cu:'night-shade'}),
 start(m,tg,p){m.sc={id:'night-shade',t:0};nuevaFx('night-shade',m,tg,{life:DUR,p,x:tg.x,y:tg.y,x0:m.x,y0:m.y,ma:Array.from({length:7},(_,i)=>({a:i/7*PI*2+.3,h:R(44,66),f:R(0,7)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CRECE?.18*s.t/CRECE:0;return s.t>=CRECE+VA+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<CRECE){e.life=0;return}if(e.t<CRECE){e.x0=o.x;e.y0=o.y}if(t&&!t.dead&&!e.ok){e.x=t.x;e.y=t.y}
  if(e.t<GOLPE&&Math.random()<.6){const q=e.t<CRECE?0:clamp01((e.t-CRECE)/VA);pt({x:lerp(e.x0,e.x,q)+R(-46,46),y:lerp(e.y0,e.y,q)+R(-8,8),vx:R(-10,10),vy:-R(40,110),l:R(.4,.8),c:Math.random()<.5?'#1e1b4b':'#4c1d95',s:R(4,8)})}
  if(e.t>=CRECE+VA&&!e.ok&&t&&!t.dead)t.x+=Math.sin(T*90)*.5;
  if(e.t>=GOLPE&&!e.ok){e.ok=1;shk=Math.max(shk,13);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.1}for(let i=0;i<24;i++){const a=R(0,7),v=R(120,340);pt({x:e.x,y:e.y-30,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:R(.5,.9),c:['#0f0a1e','#4c1d95','#7c3aed'][i%3],s:R(4,9)})}}},
 esuelo(e){const n=suave(e.t/.35)*clamp01((DUR-e.t)/.5);cx.save();cx.globalAlpha=.62*n;cx.fillStyle='#070314';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();
  // la sombra corre por el suelo
  const q=clamp01((e.t-CRECE*.6)/(VA+CRECE*.4)),f=clamp01((DUR-e.t)/.4);if(q>0){const N=16;cx.save();cx.globalAlpha=.9*f;cx.fillStyle='#05020d';cx.beginPath();const P=[];for(let i=0;i<=N;i++){const s=i/N*q,w=(6+10*s)*(1+.3*Math.sin(s*22-T*14));P.push([lerp(e.x0,e.x,s),lerp(e.y0,e.y,s)+6,w])}P.forEach(p=>cx.lineTo(p[0],p[1]-p[2]*.6));for(let i=N;i>=0;i--)cx.lineTo(P[i][0],P[i][1]+P[i][2]*.6);cx.closePath();cx.fill();cx.restore()}
  if(e.t>CRECE+VA*.6){const k=suave((e.t-CRECE-VA*.6)/.25)*f;aura(e.x,e.y+5,78*k,34*k,'#05020d',.95);cx.save();cx.globalAlpha=.8*k;cx.strokeStyle='#7c3aed';cx.lineWidth=2.2;for(let i=0;i<3;i++){const an=T*6+i*2.1;cx.beginPath();cx.ellipse(e.x,e.y+5,Math.max(.1,(60-i*12)*k),Math.max(.1,(25-i*5)*k),0,an,an+1.6);cx.stroke()}cx.restore()}
  if(e.o.dead)return;
  if(e.t<CRECE+VA){const k=lerp(1,2.1,suave(e.t/CRECE)),v=suave((e.t-CRECE)/VA);gigante(e.o,lerp(e.x0,e.x,v),lerp(e.y0-4,e.y-6,v),k*(1-.35*Math.sin(v*PI)),.92*clamp01(e.t/.2),0,clamp01((e.t-.25)/.15))}
  else if(e.t<GOLPE){const u=(e.t-CRECE-VA)/ACECHA;gigante(e.o,e.x,e.y-6,lerp(2.1,2.7,suave(u)),.95,suave(u*1.4),1)}},
 edraw(e){const o=e.o,f=clamp01((DUR-e.t)/.4);
  // manos negras que salen del suelo y agarran
  if(e.t>CRECE+VA*.7&&e.t<GOLPE+.35){const k=suave((e.t-CRECE-VA*.7)/.22)*clamp01((GOLPE+.35-e.t)/.2);cx.save();cx.lineCap='round';cx.lineJoin='round';for(const h of e.ma){const bx=e.x+Math.cos(h.a)*40,by=e.y+8+Math.sin(h.a)*14,H=h.h*k,tx=lerp(bx,e.x,.45)+Math.sin(T*7+h.f)*4,ty=by-H,mx=bx+(bx-e.x)*.35;if(H<3)continue;
    for(const [w,c] of [[11,'#6d28d9'],[8,'#0a0518']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(bx,by);cx.quadraticCurveTo(mx,by-H*.6,tx,ty);cx.stroke();cx.lineWidth=w*.42;for(let i=-1;i<=1;i++){const an=Math.atan2(ty-(by-H*.6),tx-mx)+i*.55;cx.beginPath();cx.moveTo(tx,ty);cx.lineTo(tx+Math.cos(an)*12*k,ty+Math.sin(an)*12*k);cx.stroke()}}}cx.restore()}
  if(e.ok&&!o.dead){const u=(e.t-GOLPE)/.45;if(u<1){if(u<.3)gigante(o,e.x,e.y+4,lerp(2.7,1.3,u/.3),.9*(1-u),1,1-u*2);aura(e.x,e.y-30,60+u*50,54+u*44,'#0f0a1e',.85*(1-u));aura(e.x,e.y-30,34+u*46,30+u*40,'#7c3aed',.6*(1-u));elipse(e.x,e.y-30,24+suave(u*1.4)*90,'#a78bfa',1-u,7*(1-u)+1,.8)}}}
};
})();
