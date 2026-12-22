// Machada (hammer-arm) — como en los juegos: el Pokémon se lanza, levanta el brazo como un martillo y lo deja caer con
// todo su peso sobre el rival: un puño gigante que baja desde arriba con estelas, un golpe tremendo que agrieta el suelo
// (después el usuario va más lento: baja su Velocidad, las flechas salen solas). Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.12,CAE=.18,DUR=1.6;
CUSTOM['hammer-arm']={
 mv:{cu:'hammer-arm',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Machada',key:'hammer-arm',p:100,cd:4.5,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:90,sty:'punch',cu:'hammer-arm',est:'contacto'}),
 start(m,tg,p){m.sc={id:'hammer-arm',t:0,p};nuevaFx('hammer-arm',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:CAE+.35,rebote:.5,sep:30,alGolpe(tg){s.ma={T0:T,tg,x:tg.x,y:tg.y}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){if(e.ok&&!e.des&&e.M&&e.M.tg){e.des=1;e.M.tg.sqz=0}e.life=0;return}const s=o.sc;if(s&&s.ma&&!e.M)e.M=s.ma;const M=e.M;if(!M)return;const t=M.tg;if(t&&!t.dead){const C=cen(t);M.cx=C.x;M.cy=C.y;M.x=t.x;M.y=t.y}
  if(T-M.T0>=CAE&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.14;t.sqz=.35;imp(M.cx,M.cy,'fighting',1.7)}shk=Math.max(shk,15);humo(M.x,M.y,'#a8a29e',6,22);escombros(M.x,M.y,'#78716c',10,260)}
  if(e.ok&&t&&!t.dead&&!e.des&&T-M.T0>CAE+.25){e.des=1;t.sqz=0}},
 esuelo(e){const M=e.M;if(!M||!e.ok)return;const u=clamp01((T-M.T0-CAE)/1);cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#292524';cx.lineWidth=3;cx.lineCap='round';
  for(let i=0;i<7;i++){const an=i/7*PI*2+.3;cx.beginPath();cx.moveTo(M.x,M.y+4);cx.lineTo(M.x+Math.cos(an)*28,M.y+4+Math.sin(an)*11);cx.lineTo(M.x+Math.cos(an+.25)*48,M.y+4+Math.sin(an+.25)*18);cx.stroke()}cx.restore();
  for(let i=0;i<2;i++){const q=clamp01(u*1.6-i*.2);elipse(M.x,M.y+4,20+q*90,'#d6d3d1',1-q,6*(1-q)+1,.4)}},
 edraw(e){const M=e.M;if(!M||M.cx==null)return;const d=T-M.T0;
  if(d<CAE+.1){const u=clamp01(d/CAE),y=lerp(M.cy-150,M.cy-16,u*u),a=d<CAE?1:1-(d-CAE)/.1;
   cx.save();cx.globalAlpha=a*.5;cx.fillStyle='#fdba74';for(let i=1;i<4;i++){cx.beginPath();cx.ellipse(M.cx,y-i*16,20-i*3,10,0,0,7);cx.fill()}cx.restore();
   cx.save();cx.globalAlpha=a;cx.fillStyle='#fb923c';cx.strokeStyle='#7c2d12';cx.lineWidth=2.5;cx.beginPath();cx.roundRect(M.cx-24,y-22,48,40,12);cx.fill();cx.stroke();cx.strokeStyle='#9a3412';for(let i=1;i<4;i++){cx.beginPath();cx.moveTo(M.cx-24+i*12,y+6);cx.lineTo(M.cx-24+i*12,y+18);cx.stroke()}cx.restore()}
  if(d>=CAE){const u=(d-CAE)/.45;if(u<1){estrella5(M.cx,M.cy-10,70*(1-u*.4),'#fb923c',1-u,u);estrella4(M.cx,M.cy-10,46*(1-u*.4),'#fff',1-u,-u)}}}
};
})();
