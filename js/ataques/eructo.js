// Eructo (belch) — como en los juegos: la barriga del Pokémon ruge y se hincha como un globo, tiembla intentando
// aguantarlo... y suelta un eructo descomunal: un cono de gas tóxico verde y morado que lo arrastra todo, con las ondas
// del sonido deformando el aire, y que envuelve al rival en una nube apestosa (solo tras comerse una baya: lo pone el motor).
(()=>{
const CARGA=.7,SOPLA=.75,DUR=CARGA+SOPLA+.75;
const COL=['#4d7c0f','#65a30d','#7e22ce','#a3e635'];
CUSTOM['belch']={
 mv:{cu:'belch',c:1},
 fallback:()=>({n:'Eructo',key:'belch',p:120,cd:8.4,c:1,r:300,u:0,t:'poison',cat:'spe',acc:90,sty:'orb',cu:'belch'}),
 start(m,tg,p){m.sc={id:'belch',t:0};nuevaFx('belch',m,tg,{life:DUR,p,N:[],an:Math.atan2(tg.y-m.y,tg.x-m.x)})},
 run(m,dt,s){const t=s.t;if(m.tg&&t<CARGA)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);
  if(t<CARGA){const k=t/CARGA;m.escFx=1+.3*k*k+.035*Math.sin(t*52)*k;m.sqz=.18*Math.abs(Math.sin(t*13))*k;m.x+=Math.sin(t*90)*.7*k}
  else{const k=clamp01((t-CARGA)/.12);m.escFx=lerp(1.3,.94,k);m.sqz=t<CARGA+SOPLA?.12+.06*Math.sin(t*60):0;if(t<CARGA+SOPLA){m.x-=Math.cos(m.a)*18*dt;m.tilt=.06*Math.sin(t*50)}else m.tilt=0}
  const fin=t>=CARGA+SOPLA+.1||m.dead;if(fin)m.escFx=1;return fin},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<CARGA+SOPLA){e.t=CARGA+SOPLA}
  if(e.t<CARGA){e.an=o.a;for(const q of [.18,.42])if(e.t>=q&&!e['g'+q]){e['g'+q]=1;const C=cen(o);txt.push({x:C.x+R(-14,14),y:C.y-34,s:q<.3?'grrr…':'¡GRRR!',c:'#bef264',l:.6,sm:1});for(let i=0;i<4;i++)pt({x:C.x+R(-14,14),y:C.y-20,vx:R(-14,14),vy:-R(20,50),l:.6,c:'#a3e635',s:R(3,5),sh:'o'})}return}
  const D=dirA(o,refRayo(e));if(e.ap==null){fijaRayo(e,70);shk=Math.max(shk,14);const B={x:D.A.x+D.ux*22,y:D.A.y+D.uy*8};destello(B.x,B.y,'#d9f99d',70);txt.push({x:B.x,y:B.y-52,s:'¡BUUURP!',c:'#a3e635',l:1.1})}
  if(e.t<CARGA+SOPLA&&!o.dead){shk=Math.max(shk,6);const n=3;for(let i=0;i<n&&e.N.length<150;i++){const a=Math.atan2(D.uy,D.ux)+R(-.3,.3)*R(.4,1),v=R(460,760);e.N.push({x:D.A.x+D.ux*20,y:D.A.y+D.uy*6+4,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:R(8,13),l:0,m:R(.7,1.15),c:COL[Math.floor(R(0,4))],w:R(0,7)})}}
  for(const q of e.N){q.l+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;const f=Math.pow(.13,dt);q.vx*=f;q.vy=q.vy*f-14*dt;q.r+=dt*42}e.N=e.N.filter(q=>q.l<q.m);
  const kk=clamp01((e.t-CARGA)/.42);if(!e.ok&&e.t<CARGA+SOPLA&&rayoToca(e,D.A,kk,t,52)){e.ok=1;e.T0=T;golpe(t,o,e.p);t.flash=.14;shk=Math.max(shk,13)}
  if(e.ok&&t&&!t.dead&&e.t<CARGA+SOPLA){t.x+=Math.sin(T*80)*.9;if(Math.random()<.35){const C=cen(t);pt({x:C.x+R(-24,24),y:C.y+R(-10,24),vx:D.ux*40+R(-20,20),vy:-R(30,80),l:.8,c:Math.random()<.5?'#d8b4fe':'#bef264',s:R(4,7),sh:'o'})}}},
 esuelo(e){if(e.t<CARGA)return;for(const q of e.N)if(q.w<2.2)sombra(q.x,q.y+42,q.r*.9,.07*(1-q.l/q.m))},
 edraw(e){const o=e.o;if(e.t<CARGA&&!o.dead){const C=cen(o),k=e.t/CARGA;cx.save();cx.lineWidth=2.4;for(let i=0;i<2;i++){const q=(e.t*2.6+i*.5)%1;cx.globalAlpha=(1-q)*k;cx.strokeStyle='#a3e635';cx.beginPath();for(let j=0;j<=26;j++){const an=j/26*PI*2,r=(18+q*30)*(1+.07*Math.sin(an*7+T*20));cx.lineTo(C.x+Math.cos(an)*r,C.y+12+Math.sin(an)*r*.8)}cx.stroke()}cx.restore();aura(C.x,C.y+12,30*k,26*k,'#84cc16',.45*k);return}
  for(const q of e.N){const u=q.l/q.m;aura(q.x,q.y,q.r*1.5,q.r*1.35,q.c,.62*Math.sin(Math.min(1,u*5)*PI/2)*(1-u*u))}
  // brillo de los bordes del gas: volumen
  for(const q of e.N)if(q.w>4){const u=q.l/q.m;aura(q.x-q.r*.3,q.y-q.r*.4,q.r*.6,q.r*.5,'#ecfccb',.38*(1-u))}
  if(e.t<CARGA+SOPLA+.25&&e.ap){const d=dirA(o,refRayo(e)),an=Math.atan2(d.uy,d.ux),f=clamp01((CARGA+SOPLA+.25-e.t)/.25);cx.save();cx.lineCap='round';for(let i=0;i<5;i++){const q=((e.t-CARGA)*1.9+i/5)%1;if((e.t-CARGA)*1.9<q-.02&&e.t-CARGA<.5)continue;const r=30+q*(d.L+30);for(const [lw,c,al] of [[7,'#3f6212',.35],[2.6,'#ecfccb',.9]]){cx.globalAlpha=al*f*(1-q);cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();for(let j=-8;j<=8;j++){const b=an+j/8*.34,rr=r+Math.sin(j*1.7+T*40)*2.5;cx.lineTo(d.A.x+Math.cos(b)*rr,d.A.y+Math.sin(b)*rr)}cx.stroke()}}cx.restore()}}
};
})();
