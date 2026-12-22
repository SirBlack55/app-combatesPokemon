// Humareda (lava-plume) — como en los juegos: el Pokémon entra en erupción: de su cuerpo sale disparada lava y fuego en
// todas direcciones y un anillo de llamas escarlata con humo negro se expande alrededor, golpeando a todos los que
// alcanza (en 2v2 también al aliado: dobles-area.js). Puede quemar (lo pone el motor).
(()=>{
const CARGA=.3,VEL=420,RMAX=320,DUR=1.6;
CUSTOM['lava-plume']={
 mv:{cu:'lava-plume',est:'area'},
 fallback:()=>({n:'Humareda',key:'lava-plume',p:80,cd:3.9,c:1,r:260,u:0,t:'fire',cat:'spe',acc:100,sty:'storm',cu:'lava-plume'}),
 start(m,tg,p){m.sc={id:'lava-plume',t:0};nuevaFx('lava-plume',m,tg,{life:DUR,p,D:Math.hypot(tg.x-m.x,tg.y-m.y),x0:m.x,y0:m.y})},
 run(m,dt,s){const t=s.t;m.sqz=t<CARGA?.4*t/CARGA:0;if(t<CARGA)m.x+=Math.sin(t*90)*1;m.z=t>CARGA&&t<CARGA+.15?Math.sin((t-CARGA)/.15*PI)*8:0;return t>=CARGA+.35||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(e.t<CARGA){e.x0=o.x;e.y0=o.y;return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,10);luz(o.x,o.y,'#ef4444',220,.7);destello(o.x,o.y-30,'#fed7aa',70);
   for(let i=0;i<30;i++){const a=R(-PI,0)+R(-.3,.3),v=R(200,420);pt({x:o.x,y:o.y-30,vx:Math.cos(a)*v,vy:Math.sin(a)*v,gy:800,l:R(.6,1.1),c:['#fde047','#f97316','#dc2626','#7f1d1d'][i%4],s:R(3,7)})}}
  const r=(e.t-CARGA)*VEL;if(r<RMAX)for(let i=0;i<3;i++){const a=R(0,7);pt({x:e.x0+Math.cos(a)*r,y:e.y0+Math.sin(a)*r*.5,vx:0,vy:-R(60,160),l:R(.3,.6),c:i==2?'rgba(41,37,36,.7)':i?'#f97316':'#fde047',s:R(4,8),g:i<2?1:0})}
  if(!e.ok&&t&&!t.dead&&r>=e.D-10){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'fire',1.3)}},
 esuelo(e){if(e.t<CARGA){aura(e.x0,e.y0+2,50,22,'#dc2626',.6*e.t/CARGA);return}const r=(e.t-CARGA)*VEL,a=clamp01(1-r/RMAX);if(a<=0)return;
  elipse(e.x0,e.y0+2,r,'#7f1d1d',a*.8,14);elipse(e.x0,e.y0+2,r,'#f97316',a,6);elipse(e.x0,e.y0,r+3,'#fde047',a*.8,2)},
 edraw(e){if(e.t<CARGA)return;const u=(e.t-CARGA)/.5;if(u<1){aura(e.x0,e.y0-30,50+u*50,50+u*40,'#dc2626',.6*(1-u));glow(e.x0,e.y0-30,50*(1-u)+10,'#fde68a',1-u)}}
};
})();
