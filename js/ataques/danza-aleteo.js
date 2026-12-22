// Danza Aleteo (quiver-dance) — como en los juegos: el Pokémon baila con gracia agitando las alas; suelta escamas
// brillantes de todos los colores que giran a su alrededor en espiral como polvo de mariposa, y termina con un destello
// de arcoíris: sube el At. Esp., la Def. Esp. y la Velocidad.
(()=>{
const DUR=1.6,FIN=1,COL=['#f472b6','#c084fc','#60a5fa','#34d399','#facc15'];
CUSTOM['quiver-dance']={
 mv:{cu:'quiver-dance'},
 fallback:()=>({n:'Danza Aleteo',key:'quiver-dance',p:0,cd:14,c:1,r:999,u:0,t:'bug',cat:'sta',ef:{s:{spa:1,spd:1,spe:1},d:'+1 At. Esp., Def. Esp. y Velocidad'},acc:0,cu:'quiver-dance'}),
 visual(m){m.sc={id:'quiver-dance',t:0};nuevaFx('quiver-dance',m,null,{life:DUR,es:Array.from({length:30},(_,i)=>({a:R(0,7),h:R(0,1),c:COL[i%5],s:R(2.5,4.5),v:R(2,4)}))})},
 start(){},
 run(m,dt,s){const t=s.t;m.a+=t<FIN?dt*5:0;m.z=t<FIN?6+Math.sin(t*12)*5:0;m.tilt=t<FIN?Math.sin(t*16)*.15:0;return t>=FIN+.15||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}
  if(e.t>=FIN&&!e.ok){e.ok=1;const C=cen(o);destello(C.x,C.y,'#fff',60);flechasStat(o,['spa','spd','spe']);for(let i=0;i<20;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,260),vy:Math.sin(a)*R(120,260),l:.6,c:COL[i%5],s:R(3,5),sh:'s',r:a,g:1})}}},
 esuelo(e){const o=e.o,a=e.t<FIN+.3?clamp01(e.t/.3):clamp01(1-(e.t-FIN-.3)/.3);aura(o.x,o.y+2,56,24,'#a855f7',.35*a)},
 edraw(e){const o=e.o,C=cen(o),a=e.t<FIN+.1?clamp01(e.t/.2):clamp01(1-(e.t-FIN-.1)/.4);if(a<=0)return;
  for(const q of e.es){const an=q.a+e.t*q.v,h=((q.h+e.t*.5)%1),r=40-h*14;const x=C.x+Math.cos(an)*r,y=o.y-h*90+Math.sin(an)*r*.35;glow(x,y,q.s*2,q.c,.6*a*Math.sin(h*PI));estrella4(x,y,q.s*1.6,'#fff',a*Math.sin(h*PI),an)}
  if(e.ok){const u=(e.t-FIN)/.5;if(u<1)for(let i=0;i<5;i++)elipse(C.x,C.y,20+u*60+i*5,COL[i],(1-u)*.8,2,.8)}}
};
})();
