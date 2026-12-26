// Trampa Rocas (stealth-rock) — como en los juegos: del suelo se arrancan piedras afiladas, salen volando en arco hacia el
// lado rival y se quedan flotando alrededor de la zona por la que entran sus Pokémon. Siguen ahí, medio ocultas, mientras
// dure la trampa, y cada vez que entra un rival se le clavan todas de golpe (el daño lo pone el motor). Se van con Giro
// Rápido, Despejar, etc.
(()=>{
const SALE=.42,CAD=.05,VUELO=.6,N=9,DUR=SALE+N*CAD+VUELO+.35;
const PX=lado=>lado?AW-130*CAMPO_ESC:130*CAMPO_ESC,PY=()=>230*CAMPO_ESC;
const sitio=(i,lado)=>{const b=i/N*PI*2+.35;return{x:PX(lado)+Math.cos(b)*(78+(i%3)*14),y:PY()+Math.sin(b)*(62+(i%2)*18),z:16+(i%3)*9}};
// Roca afilada (puñal de piedra)
function puntal(x,y,s,rot,a,br){if(a<=0||s<1)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.strokeStyle='#1c1917';cx.lineWidth=.13;cx.fillStyle='#78716c';cx.beginPath();cx.moveTo(0,-1.5);cx.lineTo(.55,-.45);cx.lineTo(.7,.35);cx.lineTo(.12,.95);cx.lineTo(-.5,.6);cx.lineTo(-.62,-.3);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#d6d3d1';cx.beginPath();cx.moveTo(0,-1.5);cx.lineTo(.08,-.2);cx.lineTo(-.5,.6);cx.lineTo(-.62,-.3);cx.closePath();cx.fill();cx.fillStyle='#57534e';cx.beginPath();cx.moveTo(.08,-.2);cx.lineTo(.7,.35);cx.lineTo(.12,.95);cx.lineTo(-.5,.6);cx.closePath();cx.fill();if(br>0){cx.globalAlpha=clamp01(br*a);cx.strokeStyle='#fdba74';cx.lineWidth=.16;cx.beginPath();cx.moveTo(-.62,-.3);cx.lineTo(0,-1.5);cx.lineTo(.55,-.45);cx.stroke()}cx.restore()}
CUSTOM['stealth-rock']={
 mv:{cu:'stealth-rock'},
 fallback:()=>({n:'Trampa Rocas',key:'stealth-rock',p:0,cd:12.6,c:1,r:999,u:0,t:'rock',cat:'sta',ef:{ha:'rocks',d:'Rocas en el lado rival'},acc:0,cu:'stealth-rock'}),
 visual(m){m.sc={id:'stealth-rock',t:0};nuevaFx('stealth-rock',m,null,{life:DUR,lado:1-m.side,x0:m.x,y0:m.y,R:Array.from({length:N},(_,i)=>({a:i/N*PI*2,s:R(12,17),v:R(-9,9),r:R(-.4,.4)}))})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t<SALE?.35*t/SALE:t<SALE+.15?-.25:0;m.z=t>SALE&&t<SALE+.3?Math.sin((t-SALE)/.3*PI)*12:0;return t>=SALE+.4||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(e.t<SALE){if(o.dead){e.life=0;return}e.x0=o.x;e.y0=o.y;shk=Math.max(shk,3);if(Math.random()<.7)pt({x:o.x+R(-54,54),y:o.y+R(-12,18),vx:R(-20,20),vy:-R(50,130),gy:260,l:.5,c:Math.random()<.5?'#a8a29e':'#92400e',s:R(3,5)})}
  else if(!e.sa){e.sa=1;shk=Math.max(shk,8);humo(e.x0,e.y0+6,'#a8a29e',5,16);escombros(e.x0,e.y0,'#78716c',9,220)}
  e.R.forEach((r,i)=>{if(!r.l&&e.t>=SALE+i*CAD+VUELO){r.l=1;const S=sitio(i,e.lado);shk=Math.max(shk,3);destello(S.x,S.y-S.z,'#fed7aa',18);pt({x:S.x,y:S.y-S.z,vx:R(-60,60),vy:-R(20,80),gy:200,l:.4,c:'#a8a29e',s:4})}});
  if(!e.pu&&e.t>=SALE+N*CAD+VUELO-.05){e.pu=1;const h=campo.haz[e.lado];if(h&&h.rocks&&!ents.some(q=>q.cu==='_rocas'&&q.lado===e.lado&&q.life>0&&!q.adios))nuevaFx('_rocas',o,null,{deco:true,life:9,lado:e.lado,R:e.R,v:new Set(mons),G:[]})}},
 esuelo(e){if(e.t<SALE){const k=e.t/SALE;aura(e.x0,e.y0+6,66*k,28*k,'#44403c',.6*k)}e.R.forEach((r,i)=>{const u=(e.t-SALE-i*CAD)/VUELO;if(u>0){const S=sitio(i,e.lado),v=clamp01(u);sombra(lerp(e.x0,S.x,v),lerp(e.y0,S.y,v)+4,10,.22)}})},
 edraw(e){e.R.forEach((r,i)=>{const u=(e.t-SALE-i*CAD)/VUELO,S=sitio(i,e.lado);if(u<=0){const k=suave((e.t-i*.03)/.25);if(k>0)puntal(e.x0+Math.cos(r.a)*46,e.y0+4+Math.sin(r.a)*20-k*26-Math.sin(T*9+i)*3,r.s*k,r.r+Math.sin(T*30+i)*.08,k,0);return}
   const v=clamp01(u),x=lerp(e.x0+Math.cos(r.a)*46,S.x,v),y=lerp(e.y0-22,S.y-S.z,v)-Math.sin(v*PI)*104;if(v<1){cx.save();cx.globalAlpha=.35;cx.strokeStyle='#d6d3d1';cx.lineWidth=r.s*.7;cx.lineCap='round';const v2=Math.max(0,v-.09);cx.beginPath();cx.moveTo(x,y);cx.lineTo(lerp(e.x0+Math.cos(r.a)*46,S.x,v2),lerp(e.y0-22,S.y-S.z,v2)-Math.sin(v2*PI)*104);cx.stroke();cx.restore()}
   puntal(x,y+(v>=1?Math.sin(T*2.6+i)*3:0),r.s,v<1?r.r+r.v*v*1.4:r.r+r.v*1.4*(1-suave((u-1)*4)),e.pu?0:1,v>=1?clamp01(2-u):0)})}
};
// Las rocas que se quedan flotando (decoración: no cuenta como ataque en curso). Miran campo.haz para saber si siguen puestas.
CUSTOM['_rocas']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;const h=campo.haz[e.lado];if(!e.adios&&!(h&&h.rocks)){e.adios=.6;e.R.forEach((r,i)=>{const S=sitio(i,e.lado);for(let j=0;j<3;j++)pt({x:S.x,y:S.y-S.z,vx:R(-120,120),vy:-R(20,140),gy:320,l:.6,c:j?'#a8a29e':'#78716c',s:R(3,6)})})}
  if(e.adios){e.adios-=dt;e.life=Math.max(0,e.adios)}else e.life=9;
  for(const m of mons)if(!e.v.has(m)){e.v.add(m);if(m.side===e.lado&&!e.adios)e.G.push({m,t:0})}
  for(const g of e.G){g.t+=dt;if(g.t>=.3&&!g.h){g.h=1;if(!g.m.dead){const C=cen(g.m);shk=Math.max(shk,10);imp(C.x,C.y,'rock',1.2);escombros(g.m.x,g.m.y,'#78716c',10,260);g.m.flash=.1}}}e.G=e.G.filter(g=>g.t<.75)},
 // u: 0 en su sitio, 1 clavada en el que entra
 pinta(e,del){const g=e.G[0],a=e.adios!=null&&e.adios!==undefined&&e.adios?clamp01(e.adios/.6):1;e.R.forEach((r,i)=>{const S=sitio(i,e.lado),bx=S.x,by=S.y-S.z+Math.sin(T*2.2+i*1.7)*4;let x=bx,y=by,rot=r.r+Math.sin(T*1.3+i)*.12,al=.5+.12*Math.sin(T*1.9+i*2),br=0;if(g){const C=cen(g.m),u=g.t<.3?Math.pow(g.t/.3,2):1-suave((g.t-.3)/.45);x=lerp(bx,C.x,u*.82);y=lerp(by,C.y,u*.82);rot=lerp(rot,Math.atan2(C.y-by,C.x-bx)+PI/2,clamp01(g.t/.1)*(g.t<.3?1:u));al=.95;br=u}if((S.y>=PY())!==del)return;puntal(x,y,r.s,rot,al*a,br)})},
 esuelo(e){const a=e.adios?clamp01(e.adios/.6):1;e.R.forEach((r,i)=>{const S=sitio(i,e.lado);sombra(S.x,S.y+4,9,.16*a)});this.pinta(e,false)},
 edraw(e){this.pinta(e,true)}};
})();
