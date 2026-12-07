// Corpulencia (bulk-up): el Pokémon saca músculo: se ensancha dos veces, a cada tensión revienta un aura roja de lucha
// con líneas de fuerza, el suelo se agrieta bajo sus pies y saltan piedrecitas. Suben el Ataque y la Defensa.
(()=>{
const DUR=1.35,TENSA=[.15,.5];
CUSTOM['bulk-up']={
 mv:{cu:'bulk-up'},
 fallback:()=>({n:'Corpulencia',key:'bulk-up',p:0,cd:12.6,c:1,r:999,u:0,t:'fighting',cat:'sta',ef:{s:{atk:1,def:1},d:'+1 Ataque, +1 Defensa'},acc:0,cu:'bulk-up'}),
 visual(m){m.sc={id:'bulk-up',t:0};nuevaFx('bulk-up',m,null,{life:DUR,n:0,gr:Array.from({length:6},()=>({a:R(0,7),l:R(20,40)}))})},
 start(){},
 run(m,dt,s){let q=0;for(const p of TENSA){const d=s.t-p;if(d>-.12&&d<.2)q=Math.max(q,d<0?(.12+d)/.12:1-d/.2)}m.sqz=q*.45;m.escFx=1+q*.08;if(s.t>=.95||m.dead){m.escFx=1;return true}return false},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.n<TENSA.length&&e.t>=TENSA[e.n]){e.n++;shk=Math.max(shk,4+e.n*3);destello(C.x,C.y,'#fecaca',36);
   for(let i=0;i<10;i++){const a=R(0,7);pt({x:o.x+Math.cos(a)*24,y:o.y+4+Math.sin(a)*10,vx:Math.cos(a)*R(80,180),vy:-R(120,260),gy:800,l:.6,c:'#78716c',s:R(2,4),sh:'r',r:a,vr:R(-8,8)})}
   for(let i=0;i<12;i++){const a=R(0,7);pt({x:C.x+Math.cos(a)*30,y:C.y+Math.sin(a)*36,vx:Math.cos(a)*260,vy:Math.sin(a)*260,l:.2,c:'#fff',s:R(4,7),sh:'k',r:a})}
   if(e.n==TENSA.length)flechasStat(o,['atk','def'],.1)}},
 esuelo(e){const o=e.o,a=Math.sin(clamp01(e.t/1.3)*PI),u=clamp01((e.t-TENSA[0])/.2);aura(o.x,o.y+2,60,28,'#b91c1c',a*.45);
  if(e.t>TENSA[0]){cx.globalAlpha=a;cx.strokeStyle='rgba(41,24,10,.85)';cx.lineWidth=3;cx.lineCap='round';for(const g of e.gr){cx.beginPath();cx.moveTo(o.x,o.y+6);cx.lineTo(o.x+Math.cos(g.a)*g.l*u,o.y+6+Math.sin(g.a)*g.l*.5*u);cx.stroke()}}},
 edraw(e){const o=e.o,C=cen(o);
  for(const p of TENSA){const u=(e.t-p)/.4;if(u>0&&u<1){
   // estallido del aura detrás/alrededor del sprite: llamas rojas hacia arriba y anillo
   for(let i=0;i<6;i++){const x=C.x+Math.sin(i*1.05+p)*28*(1+u*.5),y=C.y+6-(i%3)*12-u*20;aura(x,y,18+u*10,34+u*14,i%2?'#dc2626':'#f87171',(1-u)*.55)}
   elipse(o.x,o.y+4,30+u*70,'#ef4444',(1-u),6*(1-u)+1)}}}
};
})();
