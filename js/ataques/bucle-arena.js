// Bucle Arena (sand-tomb) — como en los juegos: el Pokémon levanta arena y alrededor del rival se forma un remolino de
// arena que gira cada vez más deprisa y lo encierra como en una tumba; al cerrarse le golpea (el atrapado y el daño de
// cada turno los pone el motor).
(()=>{
const SUBE=.4,DUR=1.8;
CUSTOM['sand-tomb']={
 mv:{cu:'sand-tomb',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Bucle Arena',key:'sand-tomb',p:35,cd:3,c:1,r:260,u:0,t:'ground',cat:'phy',acc:85,sty:'orb',cu:'sand-tomb'}),
 start(m,tg,p){m.sc={id:'sand-tomb',t:0};nuevaFx('sand-tomb',m,tg,{life:DUR,p,gr:Array.from({length:40},()=>({an:R(0,7),h:R(0,1),r:R(.7,1.1),s:R(2,4)}))})},
 run(m,dt,s){m.sqz=s.t<.25?.25:0;m.tilt=s.t<.25?.2:0;return s.t>=.4||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!t.dead){e.x=t.x;e.y=t.y}
  if(e.t>=SUBE&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.1;shk=Math.max(shk,7);const C=cen(t);imp(C.x,C.y,'ground',1.1)}
  if(e.t<1.3&&Math.random()<.6){const a=R(0,7);pt({x:e.x+Math.cos(a)*40,y:e.y+Math.sin(a)*14,vx:-Math.sin(a)*120,vy:-R(30,90),l:.4,c:Math.random()<.5?'#d6a550':'#fde68a',s:R(2,3)})}},
 esuelo(e){if(e.x==null)return;const a=clamp01(e.t/.2)*clamp01((DUR-e.t)/.5);aura(e.x,e.y+2,56,22,'#a16207',.45*a)},
 edraw(e){if(e.x==null)return;const k=suave(clamp01(e.t/SUBE)),a=clamp01((DUR-e.t)/.5),H=70*k,sp=6+k*10;
  cx.save();cx.lineCap='round';for(let i=0;i<5;i++){const y=e.y-i*H/5,r=40-i*3+Math.sin(T*6+i)*2;cx.globalAlpha=a*.6;cx.strokeStyle=i%2?'#d6a550':'#a16207';cx.lineWidth=6;const an=T*sp+i;cx.beginPath();cx.ellipse(e.x,y,r,r*.35,0,an,an+PI*1.3);cx.stroke()}cx.restore();
  for(const g of e.gr){const an=g.an+T*sp*g.r,y=e.y-g.h*H,r=(40-g.h*15)*g.r;if(Math.sin(an)<0)continue;cx.save();cx.globalAlpha=a*.9;cx.fillStyle='#fde68a';cx.beginPath();cx.arc(e.x+Math.cos(an)*r,y+Math.sin(an)*r*.35,g.s,0,7);cx.fill();cx.restore()}}
};
})();
