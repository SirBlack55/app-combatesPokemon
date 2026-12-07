// Enrosque (coil) — como en los juegos: el Pokémon se enrosca sobre sí mismo; unas espirales de energía (como anillos de
// serpiente) suben enroscándose a su alrededor, se aprietan y sueltan un destello: sube el Ataque, la Defensa y la
// Precisión.
(()=>{
const DUR=1.5,APRIETA=.7;
CUSTOM['coil']={
 mv:{cu:'coil'},
 fallback:()=>({n:'Enrosque',key:'coil',p:0,cd:12,c:1,r:999,u:0,t:'poison',cat:'sta',ef:{s:{atk:1,def:1,acc:1},d:'+1 Ataque, Defensa y Precisión'},acc:0,cu:'coil'}),
 visual(m){m.sc={id:'coil',t:0};nuevaFx('coil',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t<APRIETA?.35*t/APRIETA:t<APRIETA+.1?-.15:0;m.a+=t<APRIETA?dt*3:0;return t>=APRIETA+.25||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}
  if(e.t>=APRIETA&&!e.ok){e.ok=1;const C=cen(o);destello(C.x,C.y,'#f5d0fe',60);shk=Math.max(shk,4);flechasStat(o,['atk','def','acc'],.05);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,260),vy:Math.sin(a)*R(120,260),l:.5,c:i%2?'#c084fc':'#fff',s:R(3,5),sh:'s',r:a,g:1})}}},
 esuelo(e){const o=e.o,a=e.t<APRIETA+.4?1:clamp01(1-(e.t-APRIETA-.4)/.4);aura(o.x,o.y+2,54,24,'#7e22ce',.45*a)},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/APRIETA),f=e.t<APRIETA?1:clamp01(1-(e.t-APRIETA)/.4);if(f<=0)return;
  // espirales que suben enroscándose y se van apretando
  const r=44-k*16,top=o.y-(10+k*70);cx.save();cx.lineCap='round';
  for(let j=0;j<2;j++)for(const [lw,c,al] of [[9,'rgba(88,28,135,.5)',1],[4.5,'#c084fc',1],[1.6,'#faf5ff',1]]){cx.globalAlpha=al*f;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();
   for(let i=0;i<=40;i++){const u=i/40,an=u*PI*6+j*PI+T*6,y=lerp(o.y+4,top,u);if(u>k+.05)break;cx.lineTo(o.x+Math.cos(an)*r*(1-u*.25),y+Math.sin(an)*r*.3)}cx.stroke()}
  cx.restore();if(e.t>=APRIETA){const u=(e.t-APRIETA)/.4;estrella4(C.x,C.y,60*(1-u*.4),'#f5d0fe',1-u,u)}}
};
})();
