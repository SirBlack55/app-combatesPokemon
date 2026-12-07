// Bruma Explosiva (misty-explosion) — como en los juegos: el Pokémon se hincha de luz rosada, tiembla y estalla en una
// gran explosión de niebla feérica: una bola de luz rosa y blanca que crece de golpe, nubes de bruma que se extienden
// por el campo y destellos. Da a todos los que alcanza; el usuario se debilita (eso lo hace el motor al golpear).
(()=>{
const CARGA=.45,DUR=2.2;
CUSTOM['misty-explosion']={
 mv:{cu:'misty-explosion',est:'area'},
 fallback:()=>({n:'Bruma Explosiva',key:'misty-explosion',p:100,cd:8,c:1,r:200,u:0,t:'fairy',cat:'spe',acc:100,sty:'storm',cu:'misty-explosion'}),
 start(m,tg,p){m.sc={id:'misty-explosion',t:0};const C=cen(m);nuevaFx('misty-explosion',m,tg,{life:DUR,p,x:C.x,y:C.y,gx:m.x,gy:m.y,nu:Array.from({length:12},(_,i)=>({a:i/12*PI*2+R(-.2,.2),v:R(150,240),s:R(30,46)}))})},
 run(m,dt,s){const t=s.t;if(m.dead)return true;m.escFx=1+.25*clamp01(t/CARGA);m.x+=Math.sin(t*100)*clamp01(t/CARGA)*1.2;m.flash=t>CARGA*.6&&Math.random()<.3?.05:0;return t>=CARGA+.05},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;
  if(e.t<CARGA){if(o.dead){e.life=0;return}const C=cen(o);e.x=C.x;e.y=C.y;e.gx=o.x;e.gy=o.y;if(Math.random()<.8){const a=R(0,7);pt({x:C.x+Math.cos(a)*50,y:C.y+Math.sin(a)*40,vx:-Math.cos(a)*120,vy:-Math.sin(a)*100,l:.35,c:Math.random()<.5?'#f9a8d4':'#fff',s:R(2,4),sh:'s',g:1})}return}
  if(!e.boom){e.boom=1;shk=Math.max(shk,18);destello(e.x,e.y,'#fff',150);luz(e.gx,e.gy,'#f472b6',260,.8);onda(e.x,e.y,'#fbcfe8',260);if(typeof hs!=='undefined')hs=Math.max(hs,.06);
   for(let i=0;i<40;i++){const a=R(0,7),v=R(200,520);pt({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,l:R(.5,1),c:['#fff','#f9a8d4','#fbcfe8','#f0abfc'][i%4],s:R(3,6),sh:i%2?'s':undefined,r:a,g:1})}
   // golpea a quien esté dentro (el motor reparte el área en 2v2) y el usuario cae
   if(t&&!t.dead){golpe(t,o,e.p);t.flash=.15;const C=cen(t);imp(C.x,C.y,'fairy',1.6)}}},
 esuelo(e){if(e.t<CARGA){aura(e.gx,e.gy+2,60,26,'#db2777',.5*e.t/CARGA);return}const u=clamp01((e.t-CARGA)/1.4);
  elipse(e.gx,e.gy+2,40+u*260,'#fbcfe8',(1-u)*.8,10*(1-u)+1);aura(e.gx,e.gy,120+u*200,60+u*90,'#f9a8d4',.4*(1-u))},
 edraw(e){if(e.t<CARGA){const k=e.t/CARGA;aura(e.x,e.y,50+k*30,56+k*30,'#ec4899',.5*k);glow(e.x,e.y,20+k*30,'#fdf2f8',.8*k);return}
  const u=(e.t-CARGA)/(DUR-CARGA);
  // bola de luz que crece de golpe
  const b=clamp01((e.t-CARGA)/.35);if(b<1){const r=30+suave(b)*150;aura(e.x,e.y,r*1.3,r*1.1,'#f472b6',.7*(1-b));glow(e.x,e.y,r,'#fff',1-b);estrella4(e.x,e.y,r*1.4,'#fdf2f8',1-b,b)}
  // nubes de bruma rosa que se extienden
  for(const n of e.nu){const d=(e.t-CARGA),x=e.x+Math.cos(n.a)*n.v*(1-Math.exp(-d*2.2))*1.6,y=e.y+20+Math.sin(n.a)*n.v*.6*(1-Math.exp(-d*2.2))*1.6,s=n.s*(1+d*.8);aura(x,y,s,s*.7,'#fbcfe8',.7*(1-u));aura(x-s*.2,y-s*.2,s*.6,s*.4,'#fff1f8',.6*(1-u))}}
};
})();
