// Agilidad (agility): el Pokémon se mueve a toda velocidad de un lado a otro dejando imágenes residuales azuladas y
// líneas de velocidad; vuelve a su sitio con una ráfaga de viento y sube la Velocidad (x2).
(()=>{
const DUR=1.2,MUEVE=.7;
CUSTOM['agility']={
 mv:{cu:'agility',est:'utilidad'},
 fallback:()=>({n:'Agilidad',key:'agility',p:0,cd:12.6,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{s:{spe:2},d:'+2 Velocidad'},acc:0,cu:'agility'}),
 visual(m){m.sc={id:'agility',t:0,x0:m.x,y0:m.y};nuevaFx('agility',m,null,{life:DUR,h:[]})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.dead)return true;
  if(t<MUEVE){const env=Math.sin(clamp01(t/MUEVE)*PI);m.x=s.x0+Math.sin(t*34)*34*env;m.y=s.y0+Math.sin(t*23+1)*12*env;m.tilt=Math.cos(t*34)*.12*env;return false}
  m.x=s.x0;m.y=s.y0;m.tilt=0;return true},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}
  if(e.t<MUEVE){e.h.push({x:o.x,y:o.y,t:e.t});if(e.h.length>7)e.h.shift();
   for(let i=0;i<2;i++){const y=o.y-R(10,60),x=o.x+R(-60,60);pt({x,y,vx:(Math.random()<.5?-1:1)*R(300,520),vy:0,l:.18,c:'#e0f2fe',s:R(3,6),sh:'k',g:1})}}
  else if(!e.fin){e.fin=1;e.h.length=0;ring(o.x,o.y,'#7dd3fc',80,.4,4);onda(o.x,o.y-20,'#bae6fd',100);wind(o.x,o.y-40);wind(o.x+10,o.y-30);flechasStat(o,['spe','spe'])}},
 esuelo(e){const o=e.o;if(e.t<MUEVE+.2){const a=Math.sin(clamp01(e.t/(MUEVE+.2))*PI);elipse(o.x,o.y+4,46,'#7dd3fc',a*.5,3);for(let k=0;k<3;k++){const an=T*12+k*2.1;cx.globalAlpha=a*.7;cx.strokeStyle='#e0f2fe';cx.lineWidth=2;cx.beginPath();cx.ellipse(o.x,o.y+4,52,26,0,an,an+.9);cx.stroke()}}},
 edraw(e){const o=e.o;
  // imágenes residuales (copias del sprite cada vez más transparentes, teñidas de azul)
  const n=e.h.length;for(let i=0;i<n-1;i++){const h=e.h[i],a=(i+1)/n*.45;copiaSprite(o,h.x,h.y,a,'brightness(1.7) sepia(1) hue-rotate(170deg) saturate(3)')}
  if(e.t<MUEVE)glow(o.x,o.y-34,50,'#38bdf8',.35)}
};
})();
