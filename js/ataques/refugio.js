// Refugio (withdraw) — como en los juegos y el anime (Squirtle): el Pokémon se mete en su caparazón. Aquí sirve para
// cualquiera: un caparazón de energía azul agua se cierra sobre él con un «clac», el Pokémon se encoge dentro, se tambalea
// un par de veces mientras un brillo recorre las placas, y vuelve a asomar con más Defensa.
(()=>{
const CIERRA=.32,ABRE=1.12,DUR=1.5;
// Cúpula (arriba) con placas hexagonales y panza (abajo)
function cupula(w,h,a,luzX){cx.save();cx.globalAlpha=clamp01(a);const g=cx.createLinearGradient(-w,-h,w*.6,0);g.addColorStop(0,'#bae6fd');g.addColorStop(.35,'#38bdf8');g.addColorStop(1,'#1e3a8a');
 const forma=()=>{cx.beginPath();cx.moveTo(-w,0);cx.bezierCurveTo(-w*1.02,-h*.75,-w*.55,-h,0,-h);cx.bezierCurveTo(w*.55,-h,w*1.02,-h*.75,w,0);cx.closePath()};
 forma();cx.fillStyle=g;cx.fill();cx.save();cx.clip();
 cx.lineJoin='round';const s=w*.36;for(let f=0;f<4;f++)for(let c=-2;c<=2;c++){const x=(c+(f%2?.5:0))*s*1.74,y=-h*.12-f*s*1.5;cx.beginPath();for(let i=0;i<6;i++){const an=PI/6+i*PI/3;cx.lineTo(x+Math.cos(an)*s*.94,y+Math.sin(an)*s*.94)}cx.closePath();cx.fillStyle=(f+c)%2?'rgba(255,255,255,.13)':'rgba(8,47,73,.12)';cx.fill();cx.strokeStyle='rgba(12,42,92,.75)';cx.lineWidth=2.4;cx.stroke()}
 if(luzX!=null){const G=cx.createLinearGradient(luzX-16,0,luzX+16,0);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.5,'rgba(255,255,255,.85)');G.addColorStop(1,'rgba(255,255,255,0)');cx.transform(1,0,-.35,1,0,0);cx.fillStyle=G;cx.fillRect(luzX-16,-h*1.1,32,h*1.2)}
 cx.restore();cx.fillStyle='rgba(255,255,255,.5)';cx.beginPath();cx.ellipse(-w*.42,-h*.7,w*.2,h*.1,-.6,0,7);cx.fill();forma();cx.strokeStyle='#0c2a5c';cx.lineWidth=3;cx.stroke();cx.restore()}
function panza(w,h,a){cx.save();cx.globalAlpha=clamp01(a);const g=cx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fef3c7');g.addColorStop(1,'#d6a94f');cx.fillStyle=g;cx.strokeStyle='#5b3a10';cx.lineWidth=2.6;cx.beginPath();cx.moveTo(-w,0);cx.bezierCurveTo(-w*.9,h,w*.9,h,w,0);cx.closePath();cx.fill();cx.stroke();
 cx.lineWidth=1.6;cx.beginPath();for(const q of [-.45,0,.45]){cx.moveTo(w*q,1);cx.lineTo(w*q*.8,h*(q?.6:.74))}cx.stroke();cx.fillStyle='#f8fafc';cx.strokeStyle='#334155';cx.lineWidth=2;cx.beginPath();cx.rect(-w-3,-4,w*2+6,8);cx.fill();cx.stroke();cx.restore()}
CUSTOM['withdraw']={
 mv:{cu:'withdraw'},
 fallback:()=>({n:'Refugio',key:'withdraw',p:0,cd:12,c:1,r:999,u:0,t:'water',cat:'sta',ef:{s:{def:1},d:'+1 Defensa'},acc:0,cu:'withdraw'}),
 visual(m){m.sc={id:'withdraw',t:0};nuevaFx('withdraw',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){const t=s.t;m.escFx=t<CIERRA?1-.45*suave(t/CIERRA):t<ABRE?.55:Math.min(1.1,.55+.55*suave((t-ABRE)/.2));m.invA=t>CIERRA&&t<ABRE?0:null;
  const fin=t>=ABRE+.28||m.dead;if(fin){m.escFx=1;m.invA=null}return fin},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead||(!o.sc&&e.t<ABRE)){o.invA=null;e.life=0;return}
  if(e.t>=CIERRA&&!e.c){e.c=1;shk=Math.max(shk,6);destello(o.x,o.y-26,'#e0f2fe',54);chispas(o.x,o.y-20,'#7dd3fc',14,240);humo(o.x,o.y+6,'#cbd5e1',4,12)}
  if(e.t>=ABRE&&!e.ok){e.ok=1;flechasStat(o,['def']);onda(o.x,o.y-26,'#38bdf8',80);for(let i=0;i<12;i++){const a=i/12*PI*2;pt({x:o.x+Math.cos(a)*26,y:o.y-26+Math.sin(a)*22,vx:Math.cos(a)*150,vy:Math.sin(a)*130,l:.45,c:i%2?'#bae6fd':'#38bdf8',s:R(3,5),sh:'d',r:a})}}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((ABRE+.15-e.t)/.2);aura(e.o.x,e.o.y+6,62,25,'#0284c8',.45*k)},
 edraw(e){const o=e.o,t=e.t,c=suave(t/CIERRA),ab=clamp01((t-ABRE)/.3),a=clamp01(t/.12)*(1-ab),sep=(1-c)*58+ab*46;if(a<=0)return;
  const b=t>CIERRA&&t<ABRE?Math.sin((t-CIERRA)*17)*.2*(1-(t-CIERRA)/(ABRE-CIERRA)):0,gol=t>CIERRA?Math.max(0,1-(t-CIERRA)/.12)*.14:0;
  cx.save();cx.translate(o.x,o.y+8);cx.rotate(b);cx.translate(0,-22);cx.scale(1+gol,1-gol);cx.save();cx.translate(0,sep*.35);panza(37,24,a);cx.restore();cx.save();cx.translate(0,-sep);cupula(39,46,a,t>CIERRA+.12&&t<ABRE?lerp(-60,70,clamp01((t-CIERRA-.12)/.5)):null);cx.restore();cx.restore();
  if(t>CIERRA&&t<CIERRA+.4){const u=(t-CIERRA)/.4;elipse(o.x,o.y+4,34+u*46,'#7dd3fc',1-u,5*(1-u)+1,.4)}}
};
})();
