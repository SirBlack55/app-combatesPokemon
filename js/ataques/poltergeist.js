// Poltergeist (poltergeist) — como en Espada y Escudo: el Pokémon mueve con su poder fantasma el objeto que lleva el
// rival: el objeto (una bolsita dibujada) sale flotando envuelto en un aura morada, gira encima del rival cada vez más
// deprisa y se estrella contra él. Si el rival no lleva objeto falla (eso lo pone el motor).
(()=>{
const SUBE=.4,GIRA=.75,DUR=1.6;
function bolsa(x,y,s,rot,a){cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.fillStyle='#a16207';cx.strokeStyle='#422006';cx.lineWidth=2;cx.beginPath();cx.moveTo(-s*.8,-s*.3);cx.quadraticCurveTo(-s,s,0,s);cx.quadraticCurveTo(s,s,s*.8,-s*.3);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='#ca8a04';cx.beginPath();cx.ellipse(0,-s*.45,s*.5,s*.25,0,0,7);cx.fill();cx.stroke();cx.restore()}
CUSTOM['poltergeist']={
 mv:{cu:'poltergeist',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Poltergeist',key:'poltergeist',p:110,cd:5,c:1,r:260,u:0,tk:0,t:'ghost',cat:'phy',acc:90,sty:'orb',cu:'poltergeist',est:'distancia'}),
 start(m,tg,p){m.sc={id:'poltergeist',t:0};nuevaFx('poltergeist',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=.08+.06*Math.sin(s.t*14);return s.t>=GIRA+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(t.dead&&!e.ok)||(o.dead&&!e.ok)){e.life=0;return}const C=cen(t);e.cx=C.x;e.cy=C.y;
  if(e.t<GIRA&&Math.random()<.5){const a=R(0,7);pt({x:C.x+Math.cos(a)*30,y:C.y-50+Math.sin(a)*20,vx:0,vy:-30,l:.5,c:Math.random()<.5?'#7c3aed':'#c4b5fd',s:R(3,5)})}
  if(e.t>=GIRA&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.12;shk=Math.max(shk,11);imp(C.x,C.y,'ghost',1.5);destello(C.x,C.y,'#ede9fe',56)}},
 edraw(e){if(e.cx==null)return;const x=e.cx,y0=e.cy;
  if(e.t<GIRA){const up=suave(clamp01(e.t/SUBE)),gi=clamp01((e.t-SUBE)/(GIRA-SUBE)),an=e.t*(6+gi*30),r=gi*26,
    bx=x+Math.cos(an)*r,by=y0-up*60+Math.sin(an)*r*.4+gi*gi*60;
   aura(bx,by,30,30,'#7c3aed',.5);glow(bx,by,18,'#c4b5fd',.6);bolsa(bx,by,13,an*.7,1);
   // hilos de energía fantasmal que lo sostienen
   cx.save();cx.strokeStyle='rgba(196,181,253,.6)';cx.lineWidth=2;for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(bx,by);cx.quadraticCurveTo(bx+Math.sin(T*5+i)*20,by-30,bx+(i-1)*16,by-56);cx.stroke()}cx.restore();return}
  const u=(e.t-GIRA)/.5;if(u<1){aura(x,y0,40+u*40,46+u*40,'#4c1d95',.55*(1-u));estrella4(x,y0,70*(1-u*.4),'#ede9fe',1-u,u);bolsa(x+u*30,y0-u*20,13,u*8,1-u)}}
};
})();
