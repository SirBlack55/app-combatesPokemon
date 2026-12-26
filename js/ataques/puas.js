// Púas (spikes) — como en los juegos: el Pokémon lanza al aire un puñado de abrojos de acero que caen repicando por la zona
// de entrada del rival. Se quedan clavados y brillando en el suelo mientras dure la trampa (más con cada capa, hasta tres)
// y saltan cuando un rival entra pisándolos (el daño lo pone el motor).
(()=>{
const LANZA=.28,VUELO=.58,CAD=.022,N=9,DUR=LANZA+N*CAD+VUELO+.5;
const PX=lado=>lado?AW-130*CAMPO_ESC:130*CAMPO_ESC,PY=()=>230*CAMPO_ESC;
const az=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const sitio=(i,lado)=>{const b=i*2.399,r=.28+.72*Math.sqrt((i%N+.5)/N)*(1-.12*az(i));return{x:PX(lado)+Math.cos(b)*72*r,y:PY()+Math.sin(b)*98*r,r:az(i+40)*PI}};
function abrojo(x,y,s,rot,a,br){if(a<=0||s<1)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.strokeStyle='#0f172a';cx.lineWidth=1.4;for(let i=0;i<4;i++){const b=i<3?PI/6+i*PI*2/3+rot:-PI/2,L=i<3?s*.95:s*1.25,k=i<3?.62:1,ux=Math.cos(b),uy=Math.sin(b)*k;cx.fillStyle=i===3?'#e2e8f0':i%2?'#64748b':'#94a3b8';cx.beginPath();cx.moveTo(-uy*s*.26,ux*s*.26);cx.lineTo(ux*L,uy*L);cx.lineTo(uy*s*.26,-ux*s*.26);cx.closePath();cx.fill();cx.stroke()}cx.restore();if(br>0)estrella4(x,y-s*1.1,s*1.3*br,'#fff',br*a,0)}
CUSTOM['spikes']={
 mv:{cu:'spikes'},
 fallback:()=>({n:'Púas',key:'spikes',p:0,cd:12.6,c:1,r:999,u:0,t:'ground',cat:'sta',ef:{ha:'spikes',d:'Púas en el lado rival (hasta 3 capas)'},acc:0,cu:'spikes'}),
 visual(m){m.sc={id:'spikes',t:0};const lado=1-m.side,h=campo.haz[lado]||{},n=h.spikes||1,ya=ents.find(q=>q.cu==='_puas'&&q.lado===lado&&!q.adios);nuevaFx('spikes',m,null,{life:DUR,lado,b:(n-1)*N,n,nueva:!ya||ya.n<n,x0:m.x,y0:m.y-40})},
 start(){},
 run(m,dt,s){const t=s.t;m.a=turn(m.a,m.side?PI:0,dt*10);m.sqz=t<LANZA?.32*t/LANZA:t<LANZA+.14?-.26:0;m.z=t>LANZA*.6&&t<LANZA+.3?Math.sin((t-LANZA*.6)/(LANZA*.4+.3)*PI)*22:0;const f=t>=LANZA+.35||m.dead;if(f)m.z=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(e.t<LANZA){if(o.dead){e.life=0;return}const C=cen(o);e.x0=C.x;e.y0=C.y-12}else if(!e.la){e.la=1;destello(e.x0,e.y0,'#e2e8f0',30);chispas(e.x0,e.y0,'#cbd5e1',8,200)}
  for(let i=0;i<N;i++)if(!e['c'+i]&&e.t>=LANZA+i*CAD+VUELO){e['c'+i]=1;const S=sitio(e.b+i,e.lado);shk=Math.max(shk,2);pt({x:S.x,y:S.y,vx:R(-50,50),vy:-R(40,110),gy:300,l:.35,c:'#fde68a',s:3,sh:'v',g:1});pt({x:S.x,y:S.y+3,vx:R(-40,40),vy:-R(10,50),l:.4,c:'#d6d3d1',s:4})}
  if(!e.pu&&e.t>=LANZA+N*CAD+VUELO){e.pu=1;const h=campo.haz[e.lado];if(h&&h.spikes){const q=ents.find(q=>q.cu==='_puas'&&q.lado===e.lado&&!q.adios);if(q)q.n=Math.max(q.n,e.n);else nuevaFx('_puas',o,null,{deco:true,life:9,lado:e.lado,n:e.n,v:new Set(mons),G:null})}}},
 esuelo(e){for(let i=0;i<N;i++){const u=(e.t-LANZA-i*CAD)/VUELO,S=sitio(e.b+i,e.lado);if(u<=0)continue;if(u<1)sombra(lerp(e.x0,S.x,u),lerp(e.y0+46,S.y,u)+3,6,.2);else if(e.nueva&&!e.pu)abrojo(S.x,S.y,12,S.r,1,clamp01(1-(u-1)*3))}},
 edraw(e){for(let i=0;i<N;i++){const u=(e.t-LANZA-i*CAD)/VUELO;if(u<=0||u>=1)continue;const S=sitio(e.b+i,e.lado);abrojo(lerp(e.x0,S.x,u),lerp(e.y0,S.y,u)-Math.sin(u*PI)*112,12.5,u*15+i,1,Math.max(0,Math.sin(u*22+i)-.6))}}
};
// Las púas que se quedan en el suelo (decoración). Miran campo.haz para saber cuántas capas siguen puestas.
CUSTOM['_puas']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;const h=campo.haz[e.lado],n=h&&h.spikes||0;if(!n&&!e.adios){e.adios=.45;for(let i=0;i<e.n*N;i++){const S=sitio(i,e.lado),a=R(-PI,0);pt({x:S.x,y:S.y,vx:Math.cos(a)*R(80,240),vy:Math.sin(a)*R(80,200),gy:420,l:.6,c:i%2?'#94a3b8':'#cbd5e1',s:R(3,5),sh:'d',r:a,vr:R(-9,9)})}}
  if(e.adios){e.adios-=dt;e.life=Math.max(0,e.adios)}else{e.life=9;e.n=Math.min(e.n,n)}
  for(const m of mons)if(!e.v.has(m)){e.v.add(m);if(m.side===e.lado&&!e.adios&&!(m.types||[]).includes('flying'))e.G={m,t:0}}
  if(e.G){e.G.t+=dt;if(e.G.t>.25&&!e.G.h){e.G.h=1;const m=e.G.m;if(!m.dead){shk=Math.max(shk,6);m.flash=.08;chispas(m.x,m.y-6,'#e2e8f0',16,300)}}if(e.G.t>.7)e.G=null}},
 esuelo(e){if(e.adios)return;const g=e.G,k=g?Math.sin(clamp01((g.t-.15)/.4)*PI):0;for(let i=0;i<e.n*N;i++){const S=sitio(i,e.lado),b=Math.sin(T*1.4+i*2.3);abrojo(S.x,S.y-k*(8+az(i)*12),12*(1+k*.35),S.r+k,1,b>.985?(b-.985)/.015:k*.5)}},
 edraw(){}};
})();
