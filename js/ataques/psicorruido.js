// Psicorruido (psychic-noise) — como en los juegos: el Pokémon suelta un chirrido mental; unas ondas rosas quebradas y
// desafinadas cruzan el campo en abanico y al rival se le llena la cabeza de interferencias: se ve doble, con franjas de
// ruido, y la cruz de curarse se le parte en dos (no puede curarse durante un rato).
(()=>{
const CARGA=.42,VEL=560,N=8,CAD=.075,AM=.5,DUR=2.35;
function arco(x,y,r,an,am,w,c,a,des){if(a<=0||r<3)return;cx.save();cx.globalAlpha=clamp01(a);cx.strokeStyle=c;cx.lineWidth=w;cx.lineJoin='bevel';cx.beginPath();const n=22;for(let i=0;i<=n;i++){const u=i/n*2-1,b=an+u*am,z=(i%2?1:-1)*(3+r*.022)*(.5+.8*Math.abs(Math.sin(i*2.7+Math.floor(T*24)*1.9+des)));cx.lineTo(x+Math.cos(b)*(r+z)+des,y+Math.sin(b)*(r+z)*.86)}cx.stroke();cx.restore()}
function cruz(x,y,s,sep,rot,a){if(a<=0||s<=0)return;for(const q of [-1,1]){cx.save();cx.translate(x+q*sep,y+Math.abs(sep)*.5);cx.rotate(q*rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.beginPath();cx.moveTo(2,-20);cx.lineTo(-3,-8);cx.lineTo(4,0);cx.lineTo(-3,9);cx.lineTo(2,20);cx.lineTo(q*26,20);cx.lineTo(q*26,-20);cx.closePath();cx.clip();cx.fillStyle='#4ade80';cx.strokeStyle='#14532d';cx.lineWidth=2.6;cx.beginPath();for(const [X,Y] of [[-5,-15],[5,-15],[5,-5],[15,-5],[15,5],[5,5],[5,15],[-5,15],[-5,5],[-15,5],[-15,-5],[-5,-5]])cx.lineTo(X,Y);cx.closePath();cx.fill();cx.stroke();cx.restore()}}
CUSTOM['psychic-noise']={
 mv:{cu:'psychic-noise',r:260,c:1,sec:{a:'hblock',pa:100}},
 fallback:()=>({n:'Psicorruido',key:'psychic-noise',p:75,cd:3.7,c:1,r:260,u:0,t:'psychic',cat:'spe',acc:100,sty:'orb',cu:'psychic-noise',sec:{a:'hblock',pa:100}}),
 start(m,tg,p){m.sc={id:'psychic-noise',t:0};nuevaFx('psychic-noise',m,tg,{life:DUR,p,x:m.x,y:m.y-34,an:Math.atan2(tg.y-m.y,tg.x-m.x)})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=t<CARGA?.28*t/CARGA:t<CARGA+N*CAD?-.12+.08*Math.sin(t*90):0;if(t>CARGA&&t<CARGA+N*CAD)m.x+=Math.sin(t*120)*.8;const f=t>=CARGA+N*CAD+.1||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}
  if(e.t<CARGA+.05){const C=cen(o);e.x=C.x+Math.cos(o.a)*12;e.y=C.y;if(t){const A=cen(t);e.an=Math.atan2(A.y-e.y,A.x-e.x);e.L=Math.hypot(A.x-e.x,A.y-e.y)}if(e.t<CARGA){const a=R(0,7);pt({x:C.x+Math.cos(a)*54,y:C.y-10+Math.sin(a)*46,vx:-Math.cos(a)*190,vy:-Math.sin(a)*165,l:.26,c:Math.random()<.5?'#f0abfc':'#67e8f9',s:3,sh:'v'})}}
  else if(e.t<CARGA+N*CAD)shk=Math.max(shk,4);
  if(!e.ok&&e.t-CARGA>=(e.L||200)/VEL){e.ok=1;e.T0=e.t;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.1;const C=cen(t);destello(C.x,C.y-14,'#fae8ff',46);luz(t.x,t.y,'#e879f9',150,.6)}shk=Math.max(shk,10)}
  if(e.ok&&t&&!t.dead&&e.t<e.T0+.85){t.x+=Math.sin(T*130)*1.5;if(Math.random()<.4){const C=cen(t);pt({x:C.x+R(-30,30),y:C.y+R(-38,20),vx:R(-90,90),vy:R(-60,60),l:.2,c:['#f0abfc','#67e8f9','#fff'][Math.floor(R(0,3))],s:R(3,6),sh:'c'})}}},
 esuelo(e){const o=e.o;if(e.t<CARGA+N*CAD&&!o.dead){const k=suave(e.t/CARGA);aura(o.x,o.y+5,60*k,26*k,'#86198f',.65*k)}if(e.ok&&e.tg){const a=clamp01((DUR-e.t)/.4),t=e.tg;aura(t.x,t.y+6,56,24,'#86198f',.6*a);for(let i=0;i<2;i++){const u=clamp01((e.t-e.T0-i*.12)/.45);if(u>0&&u<1)elipse(t.x,t.y+5,16+suave(u)*82,i?'#67e8f9':'#f0abfc',1-u,6*(1-u)+1,.42)}}},
 edraw(e){const o=e.o,t=e.tg;if(e.t<CARGA&&!o.dead){const C=cen(o),k=e.t/CARGA;for(let i=0;i<3;i++){const r=lerp(74,14,(e.t*2.6+i/3)%1);cx.save();cx.globalAlpha=k*.9;cx.strokeStyle=i%2?'#67e8f9':'#e879f9';cx.lineWidth=2.4;cx.beginPath();for(let j=0;j<=26;j++){const b=j/26*PI*2,z=(j%2?1:-1)*3;cx.lineTo(C.x+Math.cos(b)*(r+z),C.y-8+Math.sin(b)*(r+z)*.85)}cx.stroke();cx.restore()}}
  const fin=(e.L||200)+70;for(let i=0;i<N;i++){const d=e.t-CARGA-i*CAD;if(d<=0)continue;const r=14+d*VEL;if(r>fin)continue;const a=clamp01(d/.05)*clamp01((fin-r)/70),w=5+r*.012;arco(e.x,e.y,r,e.an,AM,w*2.1,'#701a75',a*.45,0);arco(e.x,e.y,r,e.an,AM,w*.7,'#22d3ee',a*.85,4);arco(e.x,e.y,r,e.an,AM,w,'#e879f9',a,0);arco(e.x,e.y,r,e.an,AM,w*.35,'#fdf4ff',a,0)}
  if(!e.ok||!t||t.dead)return;const d=e.t-e.T0,q=clamp01(1-(d-.55)/.35),C=cen(t);
  // interferencias: se ve doble y con franjas de ruido
  if(q>0){const z=(7+5*Math.sin(T*61))*q;copiaSprite(t,t.x-z,t.y,.55*q,'sepia(1) saturate(9) hue-rotate(250deg)');copiaSprite(t,t.x+z,t.y,.5*q,'sepia(1) saturate(9) hue-rotate(130deg)');cx.save();for(let i=0;i<7;i++){cx.globalAlpha=R(.35,.85)*q;cx.fillStyle=['#fdf4ff','#e879f9','#22d3ee','#3b0764'][i%4];cx.fillRect(C.x-R(18,46),C.y+R(-46,34),R(26,74),R(1.5,5))}cx.restore()}
  // la cruz de curarse, rota
  const k=(d-.25)/.18;if(k>0){const s=1.05*suave(k)*(1+.35*Math.sin(clamp01(k)*PI)),r=clamp01((d-.62)/.35);if(d>=.62&&!e.ro){e.ro=1;shk=Math.max(shk,5);destello(C.x,C.y-54,'#f0abfc',26)}cruz(C.x,C.y-62+r*r*26,s,r*13,r*.7,clamp01((1.35-d)/.3));if(r>0&&r<.5){cx.save();cx.globalAlpha=1-r*2;cx.strokeStyle='#fdf4ff';cx.lineWidth=4;cx.lineJoin='round';cx.beginPath();for(const [X,Y] of [[6,-26],[-5,-8],[6,2],[-6,24]])cx.lineTo(C.x+X,C.y-62+Y);cx.stroke();cx.restore()}}}
};
})();
