// Meditación (meditate) — como en los juegos: el Pokémon cierra los ojos y medita; flota un poco en el aire, le rodea un
// aura serena que late despacio y unos anillos de energía suben a su alrededor; al terminar suelta un destello: sube su
// Ataque.
(()=>{
const DUR=1.6,FIN=1.05;
CUSTOM['meditate']={
 mv:{cu:'meditate'},
 fallback:()=>({n:'Meditación',key:'meditate',p:0,cd:10,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{s:{atk:1},d:'+1 Ataque'},acc:0,cu:'meditate'}),
 visual(m){m.sc={id:'meditate',t:0};nuevaFx('meditate',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=t<FIN?Math.sin(clamp01(t/.3)*PI*.5)*14+Math.sin(t*4)*2:Math.max(0,14*(1-(t-FIN)/.15));m.tilt=0;return t>=FIN+.2||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}
  if(e.t>=FIN&&!e.ok){e.ok=1;const C=cen(o);destello(C.x,C.y,'#ffedd5',56);flechasStat(o,['atk']);for(let i=0;i<14;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(100,220),vy:Math.sin(a)*R(100,220),l:.5,c:i%2?'#fdba74':'#fff',s:R(3,5),sh:'s',r:a,g:1})}}},
 esuelo(e){const o=e.o,a=e.t<FIN+.3?clamp01(e.t/.3):clamp01(1-(e.t-FIN-.3)/.3);sombra(o.x,o.y+2,22,.25*a);aura(o.x,o.y+2,50,22,'#ea580c',.3*a)},
 edraw(e){const o=e.o,C=cen(o),a=e.t<FIN+.1?clamp01(e.t/.3):clamp01(1-(e.t-FIN-.1)/.3);if(a<=0)return;const lat=.75+.25*Math.sin(T*4);
  aura(C.x,C.y,48,56,'#fdba74',.4*a*lat);glow(C.x,C.y,28,'#ffedd5',.35*a*lat);
  // anillos de energía que suben despacio
  for(let i=0;i<3;i++){const q=(e.t*.8+i/3)%1;elipse(C.x,o.y-q*90,34-q*10,'#fed7aa',a*Math.sin(q*PI),3,.35)}
  for(let i=0;i<4;i++){const an=T*1.5+i*PI/2;estrella4(C.x+Math.cos(an)*36,C.y+Math.sin(an)*14,6,'#fff7ed',a*.8,an)}}
};
})();
