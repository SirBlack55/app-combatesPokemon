// Llave Corsé (storm-throw) — como en los juegos: el Pokémon se lanza, agarra al rival, lo voltea en el aire describiendo
// un arco y lo estampa contra el suelo con un golpe tremendo que agrieta el suelo y levanta polvo (siempre es golpe
// crítico: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.12,VOLTEA=.32,DUR=1.6;
CUSTOM['storm-throw']={
 mv:{cu:'storm-throw',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Llave Corsé',key:'storm-throw',p:60,cd:3.2,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'hit',cu:'storm-throw',est:'contacto'}),
 start(m,tg,p){m.sc={id:'storm-throw',t:0,p};nuevaFx('storm-throw',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:VOLTEA+.35,rebote:0,sep:28,alGolpe(tg){s.ag={T0:T,tg,x:tg.x,y:tg.y,lado:Math.cos(m.a)>=0?1:-1}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){if(e.A&&!e.ok&&e.A.tg){e.A.tg.z=0;e.A.tg.tilt=0}e.life=0;return}const s=o.sc;if(s&&s.ag&&!e.A)e.A=s.ag;const A=e.A;if(!A)return;const t=A.tg,d=T-A.T0;
  if(t&&!t.dead&&d<VOLTEA){const u=d/VOLTEA;t.z=Math.sin(u*PI)*70;t.tilt=A.lado*u*PI;t.flash=.03}
  if(d>=VOLTEA&&!e.ok){e.ok=1;if(t&&!t.dead){t.z=0;t.tilt=0;golpe(t,o,e.p);t.flash=.14;const C=cen(t);imp(C.x,C.y,'fighting',1.7);humo(t.x,t.y,'#a8a29e',6,22);escombros(t.x,t.y,'#78716c',8,220)}shk=Math.max(shk,15);destello(A.x,A.y,'#fff',60);
   o.kx=(o.kx||0)-Math.cos(o.a)*120;o.ky=(o.ky||0)-Math.sin(o.a)*50}},
 esuelo(e){const A=e.A;if(!A||!e.ok)return;const u=clamp01((T-A.T0-VOLTEA)/1);cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#292524';cx.lineWidth=3;cx.lineCap='round';
  for(let i=0;i<6;i++){const an=i/6*PI*2+.4;cx.beginPath();cx.moveTo(A.x,A.y+4);cx.lineTo(A.x+Math.cos(an)*26,A.y+4+Math.sin(an)*10);cx.lineTo(A.x+Math.cos(an+.2)*44,A.y+4+Math.sin(an+.2)*17);cx.stroke()}cx.restore();
  for(let i=0;i<2;i++){const q=clamp01(u*1.6-i*.2);elipse(A.x,A.y+4,20+q*80,'#d6d3d1',1-q,6*(1-q)+1,.4)}},
 edraw(e){const A=e.A;if(!A)return;const d=T-A.T0;
  if(d<VOLTEA){const u=d/VOLTEA,t=A.tg;if(t&&!t.dead){const C=cen(t);cx.save();cx.globalAlpha=.7*(1-u*.5);cx.strokeStyle='#fdba74';cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.arc(A.x,A.y-30,50,-PI/2-A.lado*1.4,-PI/2-A.lado*1.4+A.lado*2.8*u,A.lado<0);cx.stroke();cx.restore()}}
  else{const u=(d-VOLTEA)/.45;if(u<1){estrella4(A.x,A.y-10,74*(1-u*.4),'#fff',1-u,u);estrella5(A.x,A.y-10,40*(1-u*.3),'#fb923c',1-u,u*2)}}}
};
})();
