// Colmillo Veneno (poison-fang) — como en los juegos: el Pokémon se lanza y unas fauces moradas con colmillos que
// gotean veneno se cierran sobre el rival; al morder salpica veneno y salen burbujas tóxicas (alta probabilidad de
// envenenar gravemente: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.24,VIAJE=.13,ABRE=.12,CIERRA=.07,DUR=1.4;
function mandibula(x,y,w,dir,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);
 const enc=()=>{cx.beginPath();cx.moveTo(-w/2,0);cx.quadraticCurveTo(0,dir*w*.4,w/2,0);cx.quadraticCurveTo(0,dir*w*.06,-w/2,0);cx.closePath()};
 cx.fillStyle='rgba(126,34,206,.55)';enc();cx.fill();cx.strokeStyle='#e9d5ff';cx.lineWidth=2.5;enc();cx.stroke();
 const n=6;for(let i=0;i<n;i++){const u=(i+.5)/n,bx=-w/2+w*u,by=dir*w*.06*4*u*(1-u),L=(i==1||i==n-2?24:13),hw=w/n*.42;
  cx.fillStyle='#faf5ff';cx.strokeStyle='#7e22ce';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(bx-hw,by);cx.lineTo(bx,by-dir*L);cx.lineTo(bx+hw,by);cx.closePath();cx.fill();cx.stroke();
  if(i==1||i==n-2){cx.fillStyle='#c026d3';cx.beginPath();cx.arc(bx,by-dir*(L+3),2.6,0,7);cx.fill()}}
 cx.restore()}
CUSTOM['poison-fang']={
 mv:{cu:'poison-fang',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Colmillo Veneno',key:'poison-fang',p:50,cd:3,c:1,r:300,u:0,tk:1,t:'poison',cat:'phy',acc:100,sty:'bite',cu:'poison-fang',est:'contacto'}),
 start(m,tg,p){m.sc={id:'poison-fang',t:0,p};nuevaFx('poison-fang',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:ABRE+CIERRA+.3,rebote:0,sep:30,alGolpe(tg){s.mord={T0:T,tg}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const s=o.sc;if(s&&s.mord&&!e.M)e.M=s.mord;
  const M=e.M;if(M){const d=T-M.T0,t=M.tg;if(t&&!t.dead){const C=cen(t);M.x=C.x;M.y=C.y}
   if(d<ABRE+CIERRA&&Math.random()<.3&&M.x!=null)pt({x:M.x+R(-30,30),y:M.y,vx:0,vy:R(40,90),gy:300,l:.4,c:'#a855f7',s:R(2,3)});
   if(d>=ABRE+CIERRA&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12}shk=Math.max(shk,9);imp(M.x,M.y,'poison',1.3);
    for(let i=0;i<16;i++){const a=R(0,7);pt({x:M.x,y:M.y,vx:Math.cos(a)*R(100,260),vy:Math.sin(a)*R(100,260)-40,gy:500,l:R(.4,.7),c:i%2?'#c084fc':'#7e22ce',s:R(3,5)})}
    o.kx=(o.kx||0)-Math.cos(o.a)*120;o.ky=(o.ky||0)-Math.sin(o.a)*50}}},
 edraw(e){const M=e.M;if(!M){if(e.t<CARGA+VIAJE){const C=cen(e.o);aura(C.x,C.y,36,40,'#9333ea',.35*clamp01(e.t/CARGA))}return}if(M.x==null)return;
  const d=T-M.T0,w=88;let ab;if(d<ABRE)ab=lerp(10,46,suave(d/ABRE));else if(d<ABRE+CIERRA){const u=(d-ABRE)/CIERRA;ab=lerp(46,4,u*u)}else ab=4;
  const a=d<.05?d/.05:d>ABRE+CIERRA+.12?1-(d-ABRE-CIERRA-.12)/.25:1;if(a<=0)return;aura(M.x,M.y,w*.7,w*.55,'#7e22ce',.35*a);
  mandibula(M.x,M.y-ab,w,1,a);mandibula(M.x,M.y+ab,w,-1,a);
  if(d>=ABRE+CIERRA){const u=(d-ABRE-CIERRA)/.5;if(u<1){aura(M.x,M.y,40+u*30,40+u*30,'#6b21a8',.5*(1-u));for(let i=0;i<6;i++){const an=i/6*PI*2,r=18+u*40;cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#e9d5ff';cx.fillStyle='rgba(168,85,247,.35)';cx.lineWidth=1.5;cx.beginPath();cx.arc(M.x+Math.cos(an)*r,M.y+Math.sin(an)*r-u*16,3+u*4,0,7);cx.fill();cx.stroke();cx.restore()}}}}
};
})();
