// Veneno X (cross-poison) — como en los juegos: el Pokémon se lanza y corta al rival con dos tajos venenosos en forma de
// X, morados y brillantes, que gotean veneno; la X queda marcada un instante y estalla en burbujas tóxicas (alta
// probabilidad de crítico y puede envenenar: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.12,DUR=1.4;
CUSTOM['cross-poison']={
 mv:{cu:'cross-poison',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Veneno X',key:'cross-poison',p:70,cd:3.6,c:1,r:300,u:0,tk:1,t:'poison',cat:'phy',acc:100,sty:'slash',cu:'cross-poison',est:'contacto'}),
 start(m,tg,p){m.sc={id:'cross-poison',t:0,p};nuevaFx('cross-poison',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'poison',1.3)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go&&!e.go){e.go=o.sc.go;const g=e.go;
  for(let i=0;i<14;i++){const sg=i%2?1:-1,q=R(-1,1);pt({x:g.x+q*40,y:g.y+sg*q*40,vx:R(-40,40),vy:R(20,120),gy:500,l:R(.5,.9),c:i%3?'#a855f7':'#e9d5ff',s:R(2.5,4.5)})}}},
 edraw(e){const g=e.go;if(!g){if(e.t<CARGA){const C=cen(e.o);aura(C.x,C.y,36,40,'#9333ea',.35*e.t/CARGA)}return}const d=T-g.T0;
  const tajo=(s0,an)=>{const u=clamp01((d-s0)/.09);if(u<=0)return;const L=56,a=d<.35?1:clamp01(1-(d-.35)/.35);cx.save();cx.translate(g.x,g.y);cx.rotate(an);cx.lineCap='round';
   for(const [lw,c] of [[18,'rgba(88,28,135,.5)'],[8,'#a855f7'],[3,'#f5f3ff']]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(-L,0);cx.lineTo(-L+2*L*u,0);cx.stroke()}cx.restore()};
  tajo(0,.75);tajo(.1,-.75);
  if(d>.19&&d<.7){const u=(d-.19)/.51;aura(g.x,g.y,40+u*30,40+u*30,'#7e22ce',.5*(1-u));estrella4(g.x,g.y,50*(1-u*.5),'#f3e8ff',1-u,PI/4);
   for(let i=0;i<6;i++){const an=i/6*PI*2,r=20+u*44;cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#e9d5ff';cx.fillStyle='rgba(168,85,247,.35)';cx.lineWidth=1.5;cx.beginPath();cx.arc(g.x+Math.cos(an)*r,g.y+Math.sin(an)*r-u*14,4+u*4,0,7);cx.fill();cx.stroke();cx.restore()}}}
};
})();
