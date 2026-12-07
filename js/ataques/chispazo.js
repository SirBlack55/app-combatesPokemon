// Chispazo (discharge) — como en los juegos: el Pokémon se encoge cargándose de electricidad (chispas y arcos alrededor
// del cuerpo) y la suelta de golpe en todas direcciones: rayos en zigzag salen disparados alrededor y una esfera eléctrica
// se expande por el campo. Da a todos los que alcanza (en 2v2 también al aliado: dobles-area.js).
(()=>{
const CARGA=.32,VEL=620,RMAX=340,DUR=1.25;
CUSTOM['discharge']={
 mv:{cu:'discharge',est:'area'},
 fallback:()=>({n:'Chispazo',key:'discharge',p:80,cd:3.9,c:1,r:260,u:0,t:'elec',cat:'spe',acc:100,sty:'storm',cu:'discharge'}),
 start(m,tg,p){m.sc={id:'discharge',t:0};nuevaFx('discharge',m,tg,{life:DUR,p,D:Math.hypot(tg.x-m.x,tg.y-m.y),ra:Array.from({length:10},(_,i)=>i/10*PI*2+R(-.2,.2))})},
 run(m,dt,s){const t=s.t;m.sqz=t<CARGA?.4*t/CARGA:0;if(t<CARGA)m.x+=Math.sin(t*90)*.8;m.z=t>CARGA&&t<CARGA+.16?Math.sin((t-CARGA)/.16*PI)*9:0;return t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}const C=cen(o);
  if(e.t<CARGA){if(Math.random()<.7){const a=R(0,7);pt({x:C.x+Math.cos(a)*R(20,36),y:C.y+Math.sin(a)*R(20,36),vx:R(-50,50),vy:R(-50,50),l:.15,c:Math.random()<.5?'#fde047':'#fff',s:R(2,3.5),sh:'s',g:1})}return}
  if(!e.sal){e.sal=1;e.x0=C.x;e.y0=C.y;e.gx=o.x;e.gy=o.y;shk=Math.max(shk,8);destello(C.x,C.y,'#fefce8',64);luz(o.x,o.y,'#facc15',220,.5);
   for(let i=0;i<26;i++){const a=R(0,7),v=R(220,440);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,l:R(.3,.6),c:i%2?'#fde047':'#fff',s:R(2,4),sh:'v',g:1})}}
  const r=(e.t-CARGA)*VEL;
  if(!e.ok&&t&&!t.dead&&r>=e.D-10){e.ok=1;golpe(t,o,e.p);t.flash=.1;const D=cen(t);imp(D.x,D.y,'elec',1.3);shk=Math.max(shk,9)}},
 esuelo(e){if(e.t<CARGA){aura(e.o.x,e.o.y+2,50,22,'#ca8a04',.55*e.t/CARGA);return}const r=(e.t-CARGA)*VEL,a=clamp01(1-r/RMAX);if(a<=0)return;
  elipse(e.gx,e.gy+2,r,'#facc15',a*.85,7);elipse(e.gx,e.gy+2,r*.93,'#fff',a*.7,2)},
 edraw(e){const o=e.o,C=cen(o);
  if(e.t<CARGA){const k=e.t/CARGA;aura(C.x,C.y,44,50,'#facc15',.4*k);
   for(let i=0;i<3;i++){const a=R(0,7),b=a+R(.7,1.5),rr=24+k*10;relampago(C.x+Math.cos(a)*rr,C.y+Math.sin(a)*rr,C.x+Math.cos(b)*rr,C.y+Math.sin(b)*rr,{n:4,amp:7,w:1.8})}return}
  const u=e.t-CARGA,r=u*VEL,a=clamp01(1-r/RMAX);if(a<=0)return;
  // rayos que salen disparados en todas direcciones
  if(u<.36)for(const an of e.ra){const r1=Math.max(14,Math.min(r,RMAX*.8));relampago(e.x0+Math.cos(an)*12,e.y0+Math.sin(an)*9,e.x0+Math.cos(an)*r1,e.y0+Math.sin(an)*r1*.75,{n:7,amp:13,w:2.6,a:1-u/.36,ramas:1})}
  // esfera eléctrica que se expande
  cx.save();cx.globalAlpha=a*.9;cx.lineWidth=5;cx.strokeStyle='#fde047';cx.beginPath();cx.ellipse(e.x0,e.y0,r,r*.75,0,0,7);cx.stroke();cx.lineWidth=1.6;cx.strokeStyle='#fff';cx.stroke();cx.restore();
  if(u<.22)glow(e.x0,e.y0,70*(1-u/.22)+20,'#fef08a',.9*(1-u/.22))}
};
})();
