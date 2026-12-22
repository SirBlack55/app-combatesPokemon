// Presa Maxilar (jaw-lock) — como en Espada y Escudo: el Pokémon se lanza y unas fauces oscuras enormes muerden al rival
// y NO lo sueltan: se quedan cerradas un rato apretando mientras unas cadenas oscuras los unen (ninguno de los dos puede
// huir: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.24,VIAJE=.13,ABRE=.12,CIERRA=.07,DUR=1.8;
function mandibula(x,y,w,dir,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);
 const enc=()=>{cx.beginPath();cx.moveTo(-w/2,0);cx.quadraticCurveTo(0,dir*w*.42,w/2,0);cx.quadraticCurveTo(0,dir*w*.06,-w/2,0);cx.closePath()};
 cx.fillStyle='rgba(30,27,75,.75)';enc();cx.fill();cx.strokeStyle='#a78bfa';cx.lineWidth=2.5;enc();cx.stroke();
 const n=8;for(let i=0;i<n;i++){const u=(i+.5)/n,bx=-w/2+w*u,by=dir*w*.06*4*u*(1-u),L=(i==1||i==n-2?26:14),hw=w/n*.42;
  cx.fillStyle='#f5f3ff';cx.strokeStyle='#4c1d95';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(bx-hw,by);cx.lineTo(bx,by-dir*L);cx.lineTo(bx+hw,by);cx.closePath();cx.fill();cx.stroke()}
 cx.restore()}
CUSTOM['jaw-lock']={
 mv:{cu:'jaw-lock',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Presa Maxilar',key:'jaw-lock',p:80,cd:3.9,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:100,sty:'bite',cu:'jaw-lock',est:'contacto'}),
 start(m,tg,p){m.sc={id:'jaw-lock',t:0,p};nuevaFx('jaw-lock',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:ABRE+CIERRA+.3,rebote:.4,sep:30,alGolpe(tg){s.mord={T0:T,tg}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const s=o.sc;if(s&&s.mord&&!e.M)e.M=s.mord;
  const M=e.M;if(M){const d=T-M.T0,t=M.tg;if(t&&!t.dead){const C=cen(t);M.x=C.x;M.y=C.y}
   if(d>=ABRE+CIERRA&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12}shk=Math.max(shk,10);imp(M.x,M.y,'dark',1.4)}
   if(e.ok&&t&&!t.dead&&d<ABRE+CIERRA+.6)t.x+=Math.sin(d*70)*.6}},
 edraw(e){const M=e.M;if(!M){if(e.t<CARGA+VIAJE){const C=cen(e.o);aura(C.x,C.y,36,40,'#4c1d95',.4*clamp01(e.t/CARGA))}return}if(M.x==null)return;
  const d=T-M.T0,w=100;let ab;if(d<ABRE)ab=lerp(10,52,suave(d/ABRE));else if(d<ABRE+CIERRA){const u=(d-ABRE)/CIERRA;ab=lerp(52,4,u*u)}else ab=4+Math.sin(d*40)*1.5;
  const a=d<.05?d/.05:d>ABRE+CIERRA+.7?1-(d-ABRE-CIERRA-.7)/.3:1;if(a<=0)return;aura(M.x,M.y,w*.7,w*.55,'#1e1b4b',.45*a);
  mandibula(M.x,M.y-ab,w,1,a);mandibula(M.x,M.y+ab,w,-1,a);
  // cadenas que unen a los dos
  const o=e.o;if(e.ok&&!o.dead){const A=cen(o),k=clamp01((d-ABRE-CIERRA)/.15);cx.save();cx.globalAlpha=a*k;cx.strokeStyle='#6d28d9';cx.lineWidth=2.5;const n=8;for(let i=0;i<n;i++){const q=(i+.5)/n,x=lerp(A.x,M.x,q),y=lerp(A.y,M.y,q)+Math.sin(q*PI)*10;cx.beginPath();cx.ellipse(x,y,6,3.5,Math.atan2(M.y-A.y,M.x-A.x)+(i%2?PI/2:0),0,7);cx.stroke()}cx.restore()}}
};
})();
