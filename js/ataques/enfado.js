// Enfado (outrage): el Pokémon pierde el control: lo envuelve un aura roja y negra de dragón que sube como llamas, ruge
// (onda en el suelo), se lanza contra el rival y le da una ráfaga de golpes con tajos rojos hasta reventar en energía dracónica.
(()=>{
const CARGA=.38,VIAJE=.16,DUR=1.6,RAFAGA=[0,.09,.18];
CUSTOM['outrage']={
 mv:{cu:'outrage',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Enfado',key:'outrage',p:120,cd:4.5,c:1,r:300,u:0,tk:0,t:'dragon',cat:'phy',acc:100,sty:'hit',cu:'outrage',est:'contacto'}),
 start(m,tg,p){m.sc={id:'outrage',t:0,p};nuevaFx('outrage',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.5,sqz:.45,
  alCargar(u){if(u>.5&&!s.rug){s.rug=1;shk=Math.max(shk,6);ring(m.x,m.y,'#dc2626',100,.4,6)}},
  alGolpe(tg){golpe(tg,m,s.p);shk=Math.max(shk,12);s.raf=0}});
  if(s.raf!=null&&s.th!=null){const d=s.t-s.th;m.x+=Math.sin(d*90)*1.5;for(const q of RAFAGA)if(d>=q&&!(s['r'+q])){s['r'+q]=1;const tg=m.tg;if(tg){const C=cen(tg);imp(C.x+R(-12,12),C.y+R(-12,12),'dragon',.8);shk=Math.max(shk,8)}}}
  return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,6);
  if(e.t<CARGA+VIAJE+.35)for(let i=0;i<2;i++)pt({x:o.x+R(-26,26),y:o.y-R(0,50),vx:R(-20,20),vy:-R(90,170),l:R(.3,.5),c:i?'#7f1d1d':'#dc2626',s:R(4,7)});
  const s=o.sc;if(s&&s.th!=null&&!e.fin&&e.t>CARGA+VIAJE+.24){e.fin=1;const t=e.tg;if(t){const C=cen(t);shk=Math.max(shk,12);destello(C.x,C.y,'#fecaca',56);luz(C.x,C.y+30,'#7c3aed',120,.6);
   for(let i=0;i<20;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,360),vy:Math.sin(a)*R(150,360),l:R(.4,.7),c:i%2?'#dc2626':'#7c3aed',s:R(3,5),sh:'v'})}}}},
 esuelo(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE+.4?1:clamp01(1-(e.t-CARGA-VIAJE-.4)/.4);aura(o.x,o.y+2,62,28,'#7f1d1d',.55*a);elipse(o.x,o.y+4,44,'#ef4444',.6*a,3);
  // aura de dragón detrás del cuerpo: llamas rojas y negras que suben
  for(let i=0;i<9;i++){const f=Math.sin(T*18+i*1.3)*6,x=C.x+Math.sin(i*.75-3)*30,y=C.y-4-(i%3)*14+f;aura(x,y,18,40,i%3==0?'#1c0a0a':i%2?'#b91c1c':'#ef4444',.75*a*k)}},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE+.4?1:clamp01(1-(e.t-CARGA-VIAJE-.4)/.4);if(a<=0)return;
  dibujaRastro(e,o,'brightness(.7) sepia(1) saturate(6) hue-rotate(-25deg)');
  // ojos encendidos
  glow(C.x+Math.cos(o.a)*8,C.y-12,10,'#fecaca',a*k);
  // tajos rojos de la ráfaga sobre el rival
  const s=o.sc,t=e.tg;if(s&&s.th!=null&&t){const C2=cen(t),d=s.t-s.th;RAFAGA.forEach((q,i)=>{const u=(d-q)/.18;if(u>0&&u<1){cx.save();cx.translate(C2.x,C2.y);cx.rotate(i*1.1-.6);cx.lineCap='round';
   for(const [lw,c] of [[10,'rgba(127,29,29,.7)'],[4,'#fca5a5'],[1.5,'#fff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(-36*clamp01(u*4),0);cx.lineTo(36*clamp01(u*4),0);cx.stroke()}cx.restore()}})}}
};
})();
