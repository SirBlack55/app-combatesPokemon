// Sofoco (overheat) — como en los juegos: el Pokémon se va poniendo al rojo, al naranja y al blanco mientras el suelo se
// resquebraja en lava a sus pies y el aire ondula; cuando no puede más lo suelta todo de golpe: una llamarada en abanico
// que arrasa medio campo y deja la tierra ardiendo. Se queda agotado, echando humo (le baja mucho el At. Esp.: lo pone
// el motor).
(()=>{
const CARGA=.92,VEL=620,DUR=2.5;
function lengua(x,y,an,l,w,c,a){if(l<2||a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.beginPath();cx.moveTo(-l*.25,0);cx.quadraticCurveTo(0,-w,l*.45,-w*.55);cx.quadraticCurveTo(l*.75,-w*.1,l,0);cx.quadraticCurveTo(l*.6,w*.25,l*.4,w*.6);cx.quadraticCurveTo(0,w,-l*.25,0);cx.closePath();cx.fill();cx.restore()}
CUSTOM['overheat']={
 mv:{cu:'overheat',r:300,c:1},
 fallback:()=>({n:'Sofoco',key:'overheat',p:130,cd:8.4,c:1,r:300,u:0,t:'fire',cat:'spe',acc:90,sty:'orb',cu:'overheat'}),
 start(m,tg,p){m.sc={id:'overheat',t:0};nuevaFx('overheat',m,tg,{life:DUR,p,x:m.x,y:m.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),R:0,gr:Array.from({length:9},(_,i)=>({a:i/9*PI*2+R(-.2,.2),l:R(36,64),q:R(-.4,.4)})),ll:Array.from({length:34},(_,i)=>({q:(i+.5)/34*2-1+R(-.02,.02),r:R(.55,1.05),f:R(0,7),w:R(15,25),l:R(44,78)}))})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg&&t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);if(t<CARGA){const k=t/CARGA;m.x+=Math.sin(t*105)*1.3*k*k;m.sqz=.32*k;m.escFx=1+.1*k*k}else if(t<CARGA+.16){m.sqz=-.32;m.escFx=1.14}else{m.sqz=.22+.05*Math.sin(t*12);m.escFx=1}const f=t>=CARGA+.75||m.dead;if(f)m.escFx=1;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<CARGA){e.life=0;return}
  if(e.t<CARGA){e.x=o.x;e.y=o.y;e.an=o.a;const k=e.t/CARGA;shk=Math.max(shk,4*k*k);const C=cen(o);for(let i=0;i<2;i++)pt({x:o.x+R(-44,44),y:o.y+R(-6,14),vx:R(-12,12),vy:-R(60,190)*(.5+k),l:R(.35,.7),c:['#fde047','#f97316','#ef4444'][Math.floor(R(0,3))],s:R(2,5)});if(Math.random()<k*.5){const a=R(0,7);pt({x:C.x+Math.cos(a)*70,y:C.y+Math.sin(a)*60,vx:-Math.cos(a)*220,vy:-Math.sin(a)*190,l:.28,c:'#fb923c',s:4})}return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,20);sfl=.2;sfc='#fed7aa';destello(e.x,e.y-34,'#fef3c7',80);const L=t?Math.hypot(t.x-e.x,t.y-e.y):200;e.D=L;e.max=L+120;if(t)e.an=Math.atan2(t.y-e.y,t.x-e.x);rastroFuego(o,e.x+Math.cos(e.an)*20,e.y+Math.sin(e.an)*20,e.x+Math.cos(e.an)*(L+50),e.y+Math.sin(e.an)*(L+50),{w:30,dura:6});luz(e.x,e.y,'#f97316',260,.7)}
  if(e.R<e.max){e.R=Math.min(e.max,e.R+VEL*dt);for(let i=0;i<4;i++){const b=e.an+R(-.62,.62);pt({x:e.x+Math.cos(b)*e.R,y:e.y-22+Math.sin(b)*e.R*.8,vx:Math.cos(b)*R(60,260),vy:Math.sin(b)*R(60,200)-R(20,120),l:R(.35,.7),c:['#fff7ed','#fde047','#f97316','#dc2626'][i],s:R(4,8)})}}
  if(!e.ok&&e.R>=e.D-10){e.ok=1;if(t&&!t.dead){const C=cen(t);golpe(t,o,e.p);t.flash=.16;imp(C.x,C.y,'fire',1.5);t.kx=(t.kx||0)+Math.cos(e.an)*180;t.ky=(t.ky||0)+Math.sin(e.an)*90}shk=Math.max(shk,18)}
  if(e.t>CARGA+.3&&!o.dead&&Math.random()<.45){const C=cen(o);pt({x:C.x+R(-18,18),y:C.y+R(-26,6),vx:R(-10,10),vy:-R(36,80),l:R(.7,1.1),c:Math.random()<.6?'#57534e':'#a8a29e',s:R(4,8)})}},
 esuelo(e){const c=e.t<CARGA?suave(e.t/CARGA):clamp01(1-(e.t-CARGA)/1.1);cx.save();cx.globalAlpha=.3*c;cx.fillStyle='#7c2d12';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();const a=clamp01((DUR-e.t)/.5);
  aura(e.x,e.y+6,84*c,35*c,'#ea580c',.7*c);const k=suave(e.t/(CARGA*.8));cx.save();cx.lineJoin='round';
  // grietas en zigzag que se afinan hacia la punta
  for(const [w,col,al] of [[1,'#1c1008',.9*a],[.55,'#ea580c',c],[.22,'#fde047',c]]){if(al<=0)continue;cx.globalAlpha=al;cx.fillStyle=col;for(const q of e.gr){const P=[],n=5,L=q.l*1.35*k;for(let i=0;i<=n;i++){const u=i/n,b=q.a+(i%2?1:-1)*.13*(i?1:0)+q.q*.5*u,r=12*k+L*u,h=(1-u)*8.5*w+.25;P.push([e.x+Math.cos(b)*r,e.y+6+Math.sin(b)*r*.42,-Math.sin(b)*h*.5,Math.cos(b)*h*.5])}cx.beginPath();P.forEach(p=>cx.lineTo(p[0]+p[2],p[1]+p[3]));for(let i=n;i>=0;i--)cx.lineTo(P[i][0]-P[i][2],P[i][1]-P[i][3]);cx.closePath();cx.fill()}}cx.restore()},
 edraw(e){const o=e.o;
  if(e.t<CARGA&&!o.dead){const k=e.t/CARGA,s=o.escFx||1,C=cen(o);aura(C.x,C.y,(34+k*40),(34+k*40),'#dc2626',.6*k);cx.save();cx.translate(o.x,o.y);cx.scale(s,s);copiaSprite(o,0,0,clamp01(k*1.25),`grayscale(1) brightness(${(.75+k*1.15).toFixed(2)}) sepia(1) saturate(${(9-k*4).toFixed(1)}) hue-rotate(${(-32+k*34).toFixed(0)}deg)`);cx.restore();
   for(let i=0;i<7;i++){const b=i/7*PI*2,f=Math.sin(T*17+i*1.9);lengua(C.x+Math.cos(b)*22,C.y+20+Math.sin(b)*10,-PI/2+Math.cos(b)*.3+f*.12,(28+k*46)*(1+.2*f),8+k*7,i%2?'#ef4444':'#fb923c',.72*k)}
   cx.save();cx.lineWidth=2.6;for(let i=0;i<3;i++){const q=(e.t*1.8+i/3)%1;cx.globalAlpha=(1-q)*k*.8;cx.strokeStyle='#fed7aa';cx.beginPath();for(let j=0;j<=30;j++){const b=j/30*PI*2,r=30+q*66+Math.sin(b*9+T*14)*3.4;cx.lineTo(C.x+Math.cos(b)*r,C.y+Math.sin(b)*r*.9)}cx.stroke()}cx.restore();if(k>.8)estrella4(C.x,C.y,70*(k-.8)/.2,'#fff7ed',1,T*3);return}
  if(!e.sal)return;const d=e.t-CARGA,f=clamp01(1-(d-e.max/VEL-.05)/.5);if(f<=0)return;const ox=e.x,oy=e.y-24,A=.62;
  // cuerpo del abanico y lenguas de fuego
  cx.save();const sec=(r0,r1,am,c,al)=>{if(r1<=r0+1)return;cx.globalAlpha=al*f;cx.fillStyle=c;cx.beginPath();const n=20;for(let i=0;i<=n;i++){const b=e.an+lerp(-am,am,i/n),r=r1*(1+.05*Math.sin(i*2.3+T*26));cx.lineTo(ox+Math.cos(b)*r,oy+Math.sin(b)*r*.8)}for(let i=n;i>=0;i--){const b=e.an+lerp(-am,am,i/n);cx.lineTo(ox+Math.cos(b)*r0,oy+Math.sin(b)*r0*.8)}cx.closePath();cx.fill()};
  const r0=e.R*clamp01((d-.28)/.5)*.8,g=clamp01(1-(d-.22)/.22);if(g>0){sec(0,e.R,A,'#991b1b',.6*g);sec(0,e.R*.92,A*.9,'#ea580c',.7*g);sec(0,e.R*.74,A*.68,'#fb923c',.75*g);sec(0,e.R*.5,A*.42,'#fde68a',.8*g)}cx.restore();
  for(const [c,kl,kw,al] of [['#b91c1c',1.25,1.2,.85],['#f97316',.95,.9,.9],['#fde047',.55,.52,.95]])for(const q of e.ll){const b=e.an+q.q*A,r=e.R*q.r;if(r<r0)continue;const fl=1+.22*Math.sin(T*21+q.f);lengua(ox+Math.cos(b)*r,oy+Math.sin(b)*r*.8,b-.18*Math.sin(T*9+q.f),q.l*kl*fl*f,q.w*kw*f,c,al*f)}
  // estallido alrededor del propio Pokémon
  const u=d/.45;if(u<1){for(let i=0;i<14;i++){const b=i/14*PI*2+.2;lengua(ox+Math.cos(b)*(20+u*40),oy+Math.sin(b)*(18+u*32),b,(60+(i%3)*18)*(1-u*.4),15*(1-u*.6),i%2?'#dc2626':'#fb923c',1-u)}glow(ox,oy,60*(1-u),'#fef3c7',.85*(1-u))}}
};
})();
