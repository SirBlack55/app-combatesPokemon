// Remolino (whirlwind) — como en los juegos y el anime (Pidgeot, Lugia): el Pokémon bate dos alas de aire enormes y levanta un
// torbellino tumbado que cruza el campo arrancando hojas y tierra; envuelve al rival, lo hace girar como una peonza y se lo
// lleva volando fuera de la arena (el cambio de Pokémon lo pone el motor cuando le llega).
(()=>{
const BATE=.5,CRUZA=.36,GIRA=.34,LLEGA=BATE+CRUZA+GIRA,DUR=LLEGA+.85;
function ala(x,y,s,q,ab,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.scale(q*s,s);cx.rotate(-ab);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.lineCap='round';for(let i=0;i<5;i++){const L=88-i*11,b=-.5+i*.3;cx.save();cx.rotate(b);cx.fillStyle=i%2?'rgba(186,230,253,.8)':'rgba(224,242,254,.85)';cx.strokeStyle='#0369a1';cx.lineWidth=1.8;cx.beginPath();cx.moveTo(4,0);cx.quadraticCurveTo(L*.55,-14,L,2);cx.quadraticCurveTo(L*.55,13,4,7);cx.closePath();cx.fill();cx.stroke();cx.restore()}cx.restore()}
CUSTOM['whirlwind']={
 da:LLEGA,mv:{cu:'whirlwind'},
 fallback:()=>({n:'Remolino',key:'whirlwind',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{sw:'rival',d:'Obliga al rival a ser sustituido (si le queda equipo)'},acc:0,cu:'whirlwind'}),
 visual(m,tg){m.sc={id:'whirlwind',t:0};nuevaFx('whirlwind',m,tg,{life:DUR,sg:tg&&tg.x<m.x?-1:1,x0:m.x,y0:m.y,x:tg?tg.x:m.x+200,y:tg?tg.y:m.y,H:Array.from({length:22},(_,i)=>({f:R(0,7),q:R(-1,1),r:R(.5,1.15),c:['#4ade80','#a3e635','#a8a29e','#d6d3d1'][i%4],s:R(4,7)}))})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.z=t<BATE+CRUZA?13*suave(t/.2)+4*Math.sin(t*25):13*clamp01(1-(t-BATE-CRUZA)/.2);const f=t>=BATE+CRUZA+.22||m.dead;if(f)m.z=0;return f},
 cen(e){const u=suave((e.t-BATE*.55)/(CRUZA+BATE*.45));return{x:lerp(e.x0+e.sg*46,e.x,u),y:lerp(e.y0,e.y,u),u,s:lerp(.35,1,u)}},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<BATE||(!e.ok&&(!t||t.dead))){this.suelta(e);e.life=0;return}if(!o.dead&&e.t<BATE){e.x0=o.x;e.y0=o.y;if(Math.random()<.8)pt({x:o.x+e.sg*R(20,60),y:o.y-R(0,70),vx:e.sg*R(180,380),vy:R(-30,30),l:.3,c:'#e0f2fe',s:3,sh:'k',r:0})}
  if(t&&!t.dead&&!e.ok){e.x=t.x;e.y=t.y}if(e.t>BATE*.5)shk=Math.max(shk,4);const d=e.t-BATE-CRUZA;
  if(d>=0&&!e.ok&&t&&!escond(t)){e.ga=1;if(e.ti0==null)e.ti0=1;if(!t.sc&&!t.lw&&!t.lunge){const q=clamp01(d/GIRA);e.ti=1;t.a+=dt*26*q;t.tilt=Math.sin(d*24)*.3*q;t.escFx=1}t.x+=Math.sin(d*40)*1.2}
  const P=this.cen(e);for(let i=0;i<2;i++){const a=R(0,7);if(e.t>BATE*.6&&e.t<LLEGA+.3)pt({x:P.x+Math.cos(a)*50*P.s,y:P.y+8,vx:-Math.sin(a)*170+e.sg*50,vy:-R(40,170),gy:120,l:R(.3,.6),c:['#a8a29e','#84cc16','#e7e5e4'][Math.floor(R(0,3))],s:R(3,5.5),sh:i?'l':'r',vr:9})}
  if(e.t>=LLEGA&&!e.ok){e.ok=1;this.suelta(e);shk=Math.max(shk,12);onda(e.x,e.y-34,'#bae6fd',130);humo(e.x,e.y+4,'#d6d3d1',7,17)}
  // si de verdad se ha ido, sale volando
  if(e.ok&&e.vu==null&&t)e.vu=!mons.includes(t)||t.dead?0:-1;if(e.ok&&e.vu===-1&&e.t<LLEGA+.12&&t&&(!mons.includes(t)||t.dead))e.vu=0;if(e.vu>=0)e.vu+=dt},
 suelta(e){const t=e.tg;if(t&&e.ti){t.tilt=0;e.ti=0}},
 anillos(e,de){const P=this.cen(e),a=suave((e.t-BATE*.5)/.2)*clamp01((LLEGA+.45-e.t)/.4);if(a<=0)return;const sub=e.ok?(e.t-LLEGA)*170:0,ax=e.ok?e.sg*(e.t-LLEGA)*150:0;cx.save();cx.lineCap='round';for(let i=0;i<9;i++){const q=i/8,r=(20+42*q)*P.s*(1+.06*Math.sin(T*20+i)),x=P.x+ax*(.5+q*.5)+Math.sin(T*9+q*5)*7*q,y=P.y+8-q*108*P.s-sub*.6*q,b=T*(17-q*6)+i*1.3;for(let j=0;j<2;j++){const s0=b+j*PI,md=Math.sin(s0+1.1)>0;if(md!==de)continue;for(const [w,c,z] of [[8,'#64748b',.35],[4,'#bae6fd',.8],[1.6,'#fff',1]]){cx.globalAlpha=a*z;cx.strokeStyle=c;cx.lineWidth=w*(.6+.6*q);cx.beginPath();cx.ellipse(x,y,r,r*.32,0,s0,s0+2.2);cx.stroke()}}}cx.restore();for(const h of e.H){const b=T*11*(1.2-h.r*.4)+h.f,md=Math.sin(b)>0;if(md!==de)continue;const q=(h.q+1)/2,r=(26+44*q)*P.s*h.r;cx.save();cx.translate(P.x+ax*(.5+q*.5)+Math.cos(b)*r,P.y+4-q*108*P.s-sub*.6*q+Math.sin(b)*r*.32);cx.rotate(b*2);cx.globalAlpha=a;cx.fillStyle=h.c;cx.strokeStyle='#1c1917';cx.lineWidth=.9;cx.beginPath();cx.ellipse(0,0,h.s,h.s*.45,0,0,7);cx.fill();cx.stroke();cx.restore()}},
 esuelo(e){const o=e.o,k=suave(e.t/.2)*clamp01((BATE+CRUZA-e.t)/.25);if(!o.dead)aura(o.x,o.y+6,62*k,27*k,'#0c4a6e',.55);if(!o.dead&&k>0){const ab=.5*Math.sin(e.t*25);for(const q of [-1,1])ala(o.x+q*12,o.y-(o.z||0)-36,1,q,ab+.25,.95*k)}const P=this.cen(e);if(e.t>BATE*.5){const a=clamp01((LLEGA+.4-e.t)/.3);aura(P.x,P.y+8,62*P.s,27*P.s,'#44403c',.6*a)}this.anillos(e,false)},
 edraw(e){this.anillos(e,true);const o=e.o;if(e.t<BATE+CRUZA){cx.save();cx.lineCap='round';for(let i=0;i<9;i++){const u=(e.t*2.1+i*.37)%1,y=e.y0-64+i*9,x=e.x0+e.sg*(30+u*270);cx.globalAlpha=.75*Math.sin(u*PI);cx.strokeStyle=i%2?'#e0f2fe':'#fff';cx.lineWidth=i%3?2:3.4;cx.beginPath();cx.moveTo(x,y);cx.quadraticCurveTo(x+e.sg*26,y-5,x+e.sg*52,y+Math.sin(i)*5);cx.stroke()}cx.restore()}
  if(e.vu>=0&&e.vu<.8&&e.tg){const u=e.vu/.8,t=e.tg;cx.save();cx.translate(e.x+e.sg*u*360,e.y-30-Math.sin(u*PI*.6)*190);cx.rotate(e.sg*u*13);cx.scale(1-u*.6,1-u*.6);copiaSprite(t,0,30,clamp01((1-u)*3));cx.restore();estrella4(e.x+e.sg*360,e.y-210,u>.85?36*(1-u)/.15:0,'#fff',1,0)}}
};
function escond(t){return!!(t.inv||t.hide||(t.z||0)>70)}
})();
