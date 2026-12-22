// Envidia Ardiente (burning-jealousy) — como en Espada y Escudo: el Pokémon arde de envidia: de su cuerpo salen llamas
// moradas y rosas que se expanden en un anillo de fuego celoso hacia los rivales (los dos en 2v2: dobles-area.js) y los
// envuelven (quema a quien haya subido características este turno: lo pone el motor).
(()=>{
const CARGA=.3,VEL=420,RMAX=320,DUR=1.5;
CUSTOM['burning-jealousy']={
 mv:{cu:'burning-jealousy',est:'area'},
 fallback:()=>({n:'Envidia Ardiente',key:'burning-jealousy',p:70,cd:3.6,c:1,r:260,u:0,t:'fire',cat:'spe',acc:100,sty:'storm',cu:'burning-jealousy'}),
 start(m,tg,p){m.sc={id:'burning-jealousy',t:0};nuevaFx('burning-jealousy',m,tg,{life:DUR,p,D:Math.hypot(tg.x-m.x,tg.y-m.y),x0:m.x,y0:m.y})},
 run(m,dt,s){m.sqz=s.t<CARGA?.3*s.t/CARGA:0;m.tilt=s.t<CARGA?Math.sin(s.t*40)*.1:0;return s.t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(e.t<CARGA){e.x0=o.x;e.y0=o.y;const C=cen(o);for(let i=0;i<2;i++)pt({x:C.x+R(-22,22),y:C.y+R(-10,30),vx:R(-10,10),vy:-R(60,140),l:.4,c:i?'#c026d3':'#f472b6',s:R(4,7),g:1});return}
  const r=(e.t-CARGA)*VEL;if(r<RMAX)for(let i=0;i<3;i++){const a=R(0,7);pt({x:e.x0+Math.cos(a)*r,y:e.y0+Math.sin(a)*r*.5,vx:0,vy:-R(60,150),l:R(.3,.5),c:['#f0abfc','#c026d3','#7e22ce'][i],s:R(4,8),g:i<2?1:0})}
  if(!e.ok&&t&&!t.dead&&r>=e.D-10){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'fire',1.3)}},
 esuelo(e){if(e.t<CARGA){aura(e.x0,e.y0+2,50,22,'#a21caf',.55*e.t/CARGA);return}const r=(e.t-CARGA)*VEL,a=clamp01(1-r/RMAX);if(a<=0)return;elipse(e.x0,e.y0+2,r,'#7e22ce',a*.8,12);elipse(e.x0,e.y0+2,r,'#e879f9',a,5)},
 edraw(e){if(e.t<CARGA){const C=cen(e.o);aura(C.x,C.y,40,50,'#c026d3',.45*e.t/CARGA)}}
};
})();
