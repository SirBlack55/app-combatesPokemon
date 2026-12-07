// Avivar (work-up): el Pokémon se tensa dos veces; con cada tensión estalla un aura de energía roja y naranja que sube
// como llamas, una onda de choque levanta polvo y suben el Ataque y el At. Esp.
(()=>{
const DUR=1.25,PULSOS=[.12,.46];
CUSTOM['work-up']={
 mv:{cu:'work-up',est:'utilidad'},
 fallback:()=>({n:'Avivar',key:'work-up',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{s:{atk:1,spa:1},d:'+1 Ataque, +1 At. Esp.'},acc:0,cu:'work-up'}),
 visual(m){m.sc={id:'work-up',t:0};nuevaFx('work-up',m,null,{life:DUR,n:0})},
 start(){},run(m,dt,s){let q=0;for(const p of PULSOS){const d=s.t-p;if(d>-.1&&d<.15)q=Math.max(q,d<0?(.1+d)/.1*.35:.35*(1-d/.15))}m.sqz=q;m.x+=s.t<.6?Math.sin(s.t*90)*.6:0;return s.t>=.8||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}
  if(e.n<PULSOS.length&&e.t>=PULSOS[e.n]+.1){e.n++;for(let i=0;i<10;i++){const a=R(0,7);pt({x:o.x+Math.cos(a)*30,y:o.y+6+Math.sin(a)*14,vx:Math.cos(a)*R(60,140),vy:Math.sin(a)*R(20,50)-R(10,40),gy:120,l:.5,c:'#d6d3d1',s:R(2,4)})}shk=Math.max(shk,3+e.n*2);
   for(let i=0;i<14;i++){const a=R(0,7);pt({x:o.x+Math.cos(a)*18,y:o.y-30+Math.sin(a)*22,vx:Math.cos(a)*R(120,240),vy:Math.sin(a)*R(80,180)-60,l:.45,c:i%2?'#fde047':'#ea580c',s:R(2,3.5),g:i%2,sh:'v'})}
   if(e.n==PULSOS.length)flechasStat(o,['atk','spa'],.1)}
  // llamas del aura subiendo alrededor del cuerpo
  if(e.t>.1&&e.t<1)for(let i=0;i<3;i++){const a=R(-1.3,1.3);pt({x:o.x+Math.sin(a)*26,y:o.y-10-Math.abs(Math.cos(a))*R(0,40),vx:R(-10,10),vy:-R(70,150),l:R(.3,.55),c:['#dc2626','#f97316','#fde047'][i],s:R(3,6),g:i==2?1:0})}},
 esuelo(e){const o=e.o,a=Math.sin(clamp01(e.t/1.1)*PI),C=cen(o);aura(o.x,o.y+2,60,30,'#ea580c',a*.45);elipse(o.x,o.y+4,46,'#fdba74',a*.7,3);
  // aura de llamas detrás del sprite: se ve por los bordes sin taparlo
  for(let i=0;i<7;i++){const f=Math.sin(T*14+i*1.7)*6,x=o.x+Math.sin(i*.9-2.7)*26,y=C.y-2-(i%3)*12+f;aura(x,y,22,40,i%2?'#dc2626':'#f97316',a*.75)}
  for(let i=0;i<5;i++){const q=(T*2.2+i/5)%1;aura(o.x+Math.sin(i*2.5)*20,C.y+10-q*70,12*(1-q)+4,22*(1-q)+6,'#fbbf24',a*(1-q)*.8)}},
 edraw(e){const o=e.o,C=cen(o),a=Math.sin(clamp01(e.t/1.15)*PI);
  // aura grande detrás del sprite (se ve por los bordes) + núcleo caliente
  for(const p of PULSOS){const u=(e.t-p-.1)/.3;if(u>0&&u<1){elipse(o.x,o.y+4,30+u*80,'#f97316',(1-u),6*(1-u)+1);glow(o.x,C.y,24+u*20,'#fde68a',(1-u)*.5)}}}
};
})();
