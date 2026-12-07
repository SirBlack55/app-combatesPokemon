// Pulimento (rock-polish): piedrecitas giran alrededor del Pokémon puliéndolo; su cuerpo brilla con destellos que
// recorren la silueta, salen líneas de velocidad y sube la Velocidad (x2).
(()=>{
const DUR=1.4,N=7;
CUSTOM['rock-polish']={
 mv:{cu:'rock-polish'},
 fallback:()=>({n:'Pulimento',key:'rock-polish',p:0,cd:12.6,c:1,r:999,u:0,t:'rock',cat:'sta',ef:{s:{spe:2},d:'+2 Velocidad'},acc:0,cu:'rock-polish'}),
 visual(m){m.sc={id:'rock-polish',t:0};nuevaFx('rock-polish',m,null,{life:DUR})},
 start(){},run(m,dt,s){m.sqz=.06*Math.sin(s.t*30);return s.t>=.9||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t<.85&&Math.random()<.5)pt({x:C.x+R(-24,24),y:C.y+R(-28,28),l:.25,c:'#fff',s:R(3,5),sh:'s',g:1});
  if(e.t>=.85&&!e.fl){e.fl=1;destello(C.x,C.y,'#fff',44);ring(o.x,o.y,'#e7e5e4',80,.4,4);for(let i=0;i<10;i++){const y=o.y-R(10,60);pt({x:o.x+R(-20,20),y,vx:(Math.random()<.5?-1:1)*R(300,520),l:.2,c:'#f5f5f4',s:R(3,6),sh:'k',g:1})}flechasStat(o,['spe','spe'])}},
 piedras(e,delante){const o=e.o,C=cen(o);if(e.t>=.9)return;const a=Math.min(1,e.t/.1)*(e.t>.75?1-(e.t-.75)/.15:1);
  for(let i=0;i<N;i++){const th=i/N*PI*2+e.t*(9+i%3),r=34+Math.sin(i*1.7)*6,y=C.y+8+Math.sin(th)*r*.42-i%3*10,x=o.x+Math.cos(th)*r;if((Math.sin(th)>0)!==delante)continue;
   roca(x,y,5+i%3*1.5,th*2,i,a);if(Math.random()<.3&&delante)pt({x,y,vx:R(-30,30),vy:R(-30,10),l:.2,c:'#fafaf9',s:1.5,g:1})}},
 esuelo(e){const o=e.o,a=Math.sin(clamp01(e.t/1.3)*PI);aura(o.x,o.y+2,56,26,'#a8a29e',a*.4);elipse(o.x,o.y+4,42,'#f5f5f4',a*.6,2);CUSTOM['rock-polish'].piedras(e,false)},
 edraw(e){const o=e.o,C=cen(o);CUSTOM['rock-polish'].piedras(e,true);
  // brillo que recorre el cuerpo (franja diagonal) y destellos
  const u=(e.t*1.6)%1;if(e.t<1.1){cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.5*Math.sin(u*PI);cx.translate(C.x,C.y);cx.rotate(-.6);const G=cx.createLinearGradient(-40,0,40,0),p=u;
   G.addColorStop(Math.max(0,p-.15),'rgba(255,255,255,0)');G.addColorStop(p,'rgba(255,255,255,.9)');G.addColorStop(Math.min(1,p+.15),'rgba(255,255,255,0)');cx.fillStyle=G;cx.beginPath();cx.ellipse(0,0,30,40,.6,0,7);cx.fill();cx.restore()}
  for(let i=0;i<3;i++){const q=(e.t*2.2+i/3)%1;if(e.t<1.1)estrella4(C.x+Math.sin(i*2.4+e.t)*22,C.y+Math.cos(i*1.7)*24,10*Math.sin(q*PI),'#fff',Math.sin(q*PI),q)}}
};
})();
