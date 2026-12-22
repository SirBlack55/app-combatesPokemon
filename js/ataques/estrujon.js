// Estrujón (wring-out) — como en los juegos: unas bandas de energía blanca rodean al rival y se enroscan a su alrededor
// estrujándolo cada vez más fuerte (el rival se aplasta y tiembla), hasta que estallan. Cuantos más PS le queden al
// rival más pega (lo pone el motor).
(()=>{
const CARGA=.2,APRIETA=.55,DUR=1.6;
CUSTOM['wring-out']={
 mv:{cu:'wring-out'},
 fallback:()=>({n:'Estrujón',key:'wring-out',p:80,cd:3.9,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'orb',cu:'wring-out'}),
 start(m,tg,p){m.sc={id:'wring-out',t:0};nuevaFx('wring-out',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA+APRIETA?.08*Math.sin(s.t*30):0;return s.t>=CARGA+APRIETA||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}const C=cen(t);e.x=C.x;e.y=C.y;
  const k=(e.t-CARGA)/APRIETA;if(k>0&&k<1){t.sqz=-.25*k;t.x+=Math.sin(e.t*80)*k*.8}
  if(k>=1&&!e.ok){e.ok=1;t.sqz=0;golpe(t,o,e.p);t.flash=.14;shk=Math.max(shk,10);imp(C.x,C.y,'normal',1.5);destello(C.x,C.y,'#fff',50);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(140,300),vy:Math.sin(a)*R(140,300),l:.4,c:i%2?'#fff':'#e2e8f0',s:R(2,3.5),sh:'v',g:1})}}},
 edraw(e){if(e.x==null||e.t<CARGA*.5)return;const k=clamp01((e.t-CARGA)/APRIETA);
  if(!e.ok){const a=clamp01(e.t/CARGA),r=lerp(58,26,suave(k));aura(e.x,e.y,r+14,r+18,'#e2e8f0',.3*a);cx.save();cx.lineCap='round';
   for(let i=0;i<3;i++){const y=e.y-22+i*22,giro=T*(8+k*14)*(i%2?1:-1);for(const [lw,c] of [[9,'rgba(148,163,184,.6)'],[4,'#f8fafc']]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.ellipse(e.x,y,r,r*.32,(i-1)*.18,giro,giro+PI*1.6);cx.stroke()}}cx.restore();
   for(let i=0;i<4;i++){const an=T*9+i*PI/2;estrella4(e.x+Math.cos(an)*r,e.y+Math.sin(an)*r*.4,6,'#fff',a*k,an)}return}
  const u=(e.t-CARGA-APRIETA)/.45;if(u<1){estrella4(e.x,e.y,64*(1-u*.4),'#fff',1-u,u);for(let i=0;i<3;i++){const q=clamp01(u*1.4-i*.15);elipse(e.x,e.y-22+i*22,26+q*70,'#f1f5f9',1-q,5*(1-q)+1,.32)}}}
};
})();
