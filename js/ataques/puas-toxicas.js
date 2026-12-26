// Púas Tóxicas (toxic-spikes) — como en los juegos: el Pokémon escupe hacia arriba un racimo de púas moradas que chorrean
// veneno; caen en la zona de entrada del rival y cada una deja un charquito que burbujea. Se quedan ahí mientras dure la
// trampa (más con la segunda capa) y salpican al que entra pisándolas; si entra uno de tipo Veneno se las bebe (todo eso
// lo pone el motor).
(()=>{
const LANZA=.32,VUELO=.62,CAD=.035,N=7,DUR=LANZA+N*CAD+VUELO+.5;
const PX=lado=>lado?AW-130*CAMPO_ESC:130*CAMPO_ESC,PY=()=>230*CAMPO_ESC;
const az=n=>{const s=Math.sin(n*91.3+4.1)*24634.63;return s-Math.floor(s)};
const sitio=(i,lado)=>{const b=i*2.399+1.2,r=.4+.6*Math.sqrt((i%N+.5)/N)*(1-.1*az(i));return{x:PX(lado)+Math.cos(b)*88*r,y:PY()+Math.sin(b)*112*r,r:az(i+20)*PI}};
function pua(x,y,s,rot,a,br){if(a<=0||s<1)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.strokeStyle='#2e0a45';cx.lineWidth=1.6;for(let i=0;i<5;i++){const b=i<4?.5+i*PI/2+rot:-PI/2,L=i<4?s*.95:s*1.45,k=i<4?.55:1,ux=Math.cos(b),uy=Math.sin(b)*k;cx.fillStyle=i===4?'#d8b4fe':i%2?'#7e22ce':'#a855f7';cx.beginPath();cx.moveTo(-uy*s*.32,ux*s*.32);cx.quadraticCurveTo(ux*L*.5-uy*s*.1,uy*L*.5,ux*L,uy*L);cx.quadraticCurveTo(ux*L*.5+uy*s*.1,uy*L*.5,uy*s*.32,-ux*s*.32);cx.closePath();cx.fill();cx.stroke()}cx.fillStyle='#c084fc';cx.beginPath();cx.arc(0,-s*.1,s*.3,0,7);cx.fill();cx.restore();if(br>0)estrella4(x,y-s*1.3,s*1.2*br,'#f3e8ff',br*a,0)}
function charco(x,y,s,i,a){if(a<=0||s<1)return;cx.save();cx.globalAlpha=.75*clamp01(a);cx.fillStyle='#4a044e';cx.beginPath();for(let j=0;j<=14;j++){const b=j/14*PI*2,r=s*(1+.18*Math.sin(b*3+i*2)+.05*Math.sin(T*3+j));cx.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r*.45)}cx.closePath();cx.fill();cx.globalAlpha=.7*clamp01(a);cx.fillStyle='#9333ea';cx.beginPath();cx.ellipse(x-s*.15,y-s*.06,s*.62,s*.24,0,0,7);cx.fill();const u=(T*.8+az(i+3))%1,bx=x+(az(i)-.5)*s;cx.globalAlpha=clamp01(a)*(1-u);cx.strokeStyle='#e9d5ff';cx.lineWidth=1.3;cx.fillStyle='rgba(192,132,252,.6)';cx.beginPath();cx.arc(bx,y-u*15,1.5+u*3.2,0,7);cx.fill();cx.stroke();cx.restore()}
CUSTOM['toxic-spikes']={
 mv:{cu:'toxic-spikes'},
 fallback:()=>({n:'Púas Tóxicas',key:'toxic-spikes',p:0,cd:12.6,c:1,r:999,u:0,t:'poison',cat:'sta',ef:{ha:'tspikes',d:'Púas tóxicas en el lado rival (hasta 2 capas)'},acc:0,cu:'toxic-spikes'}),
 visual(m){m.sc={id:'toxic-spikes',t:0};const lado=1-m.side,h=campo.haz[lado]||{},n=h.tspikes||1,ya=ents.find(q=>q.cu==='_ptox'&&q.lado===lado&&!q.adios);nuevaFx('toxic-spikes',m,null,{life:DUR,lado,b:(n-1)*N,n,nueva:!ya||ya.n<n,x0:m.x,y0:m.y-50})},
 start(){},
 run(m,dt,s){const t=s.t;m.a=turn(m.a,m.side?PI:0,dt*10);m.sqz=t<LANZA?.36*t/LANZA:t<LANZA+.16?-.3:0;m.escFx=t<LANZA?1+.08*t/LANZA:1;const f=t>=LANZA+.35||m.dead;if(f){m.sqz=0;m.escFx=1}return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(e.t<LANZA){if(o.dead){e.life=0;return}const C=cen(o);e.x0=C.x;e.y0=C.y-20;if(Math.random()<.6)pt({x:C.x+R(-24,24),y:C.y+R(-20,20),vx:R(-10,10),vy:-R(20,60),l:.45,c:'#a855f7',s:R(3,5)})}else if(!e.la){e.la=1;shk=Math.max(shk,5);destello(e.x0,e.y0,'#e9d5ff',32);for(let i=0;i<12;i++){const a=R(-PI,0);pt({x:e.x0,y:e.y0,vx:Math.cos(a)*R(60,170),vy:Math.sin(a)*R(100,230),gy:420,l:.55,c:i%2?'#a855f7':'#7e22ce',s:R(3,6)})}}
  for(let i=0;i<N;i++){const u=(e.t-LANZA-i*CAD)/VUELO;if(u>0&&u<1&&Math.random()<.35){const S=sitio(e.b+i,e.lado);pt({x:lerp(e.x0,S.x,u),y:lerp(e.y0,S.y,u)-Math.sin(u*PI)*120,vx:0,vy:20,gy:160,l:.35,c:'#a855f7',s:3})}
   if(!e['c'+i]&&u>=1){e['c'+i]=1;const S=sitio(e.b+i,e.lado);shk=Math.max(shk,2.5);for(let j=0;j<6;j++){const a=R(-PI,0);pt({x:S.x,y:S.y,vx:Math.cos(a)*R(30,90),vy:Math.sin(a)*R(50,130),gy:380,l:.4,c:j%2?'#c084fc':'#7e22ce',s:R(2.5,4.5)})}}}
  if(!e.pu&&e.t>=LANZA+N*CAD+VUELO){e.pu=1;const h=campo.haz[e.lado];if(h&&h.tspikes){const q=ents.find(q=>q.cu==='_ptox'&&q.lado===e.lado&&!q.adios);if(q)q.n=Math.max(q.n,e.n);else nuevaFx('_ptox',o,null,{deco:true,life:9,lado:e.lado,n:e.n,v:new Set(mons),G:null})}}},
 esuelo(e){if(e.t<LANZA&&!e.o.dead)aura(e.o.x,e.o.y+5,56*e.t/LANZA,24*e.t/LANZA,'#6b21a8',.7);for(let i=0;i<N;i++){const u=(e.t-LANZA-i*CAD)/VUELO,S=sitio(e.b+i,e.lado);if(u<=0)continue;if(u<1)sombra(lerp(e.x0,S.x,u),lerp(e.y0+50,S.y,u)+3,7,.22);else if(e.nueva&&!e.pu){charco(S.x,S.y+3,19*suave((u-1)*4),e.b+i,1);pua(S.x,S.y,11,S.r,1,clamp01(1-(u-1)*3))}}},
 edraw(e){for(let i=0;i<N;i++){const u=(e.t-LANZA-i*CAD)/VUELO;if(u<=0||u>=1)continue;const S=sitio(e.b+i,e.lado);pua(lerp(e.x0,S.x,u),lerp(e.y0,S.y,u)-Math.sin(u*PI)*120,12,u*13+i,1,Math.max(0,Math.sin(u*20+i)-.6))}}
};
// Las púas que se quedan (decoración). Miran campo.haz para saber cuántas capas siguen puestas.
CUSTOM['_ptox']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;const h=campo.haz[e.lado],n=h&&h.tspikes||0;
  if(!n&&!e.adios){e.adios=.5;const v=mons.find(m=>m.side===e.lado&&!e.v.has(m)&&(m.types||[]).includes('poison'));for(let i=0;i<e.n*N;i++){const S=sitio(i,e.lado);for(let j=0;j<3;j++){if(v)pt({x:S.x,y:S.y,vx:(v.x-S.x)*2+R(-20,20),vy:(v.y-20-S.y)*2+R(-20,20),l:.48,c:j?'#a855f7':'#e9d5ff',s:R(3,6),g:1});else pt({x:S.x,y:S.y,vx:R(-120,120),vy:-R(50,190),gy:340,l:.6,c:j?'#a855f7':'#d8b4fe',s:R(3,5)})}}}
  if(e.adios){e.adios-=dt;e.life=Math.max(0,e.adios)}else{e.life=9;e.n=Math.min(e.n,n)}
  for(const m of mons)if(!e.v.has(m)){e.v.add(m);if(m.side===e.lado&&!e.adios&&!(m.types||[]).includes('flying'))e.G={m,t:0}}
  if(e.G){e.G.t+=dt;if(e.G.t>.25&&!e.G.h){e.G.h=1;const m=e.G.m;if(!m.dead){shk=Math.max(shk,6);humo(m.x,m.y-12,'#7e22ce',7,18);for(let i=0;i<20;i++){const a=R(-PI,0);pt({x:m.x,y:m.y,vx:Math.cos(a)*R(60,190),vy:Math.sin(a)*R(120,280),gy:560,l:R(.4,.8),c:i%3?'#a855f7':'#e9d5ff',s:R(3,6)})}}}if(e.G.t>.7)e.G=null}},
 esuelo(e){const a=e.adios?clamp01(e.adios/.5):1,g=e.G,k=g?Math.sin(clamp01((g.t-.15)/.4)*PI):0;for(let i=0;i<e.n*N;i++){const S=sitio(i,e.lado);charco(S.x,S.y+3,19*(1+k*.3)*a,i,a);if(!e.adios)pua(S.x,S.y-k*7,11*(1+k*.35),S.r,1,k*.5)}},
 edraw(){}};
})();
