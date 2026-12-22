// Deslome (fillet-away) — como en Escarlata y Púrpura: el Pokémon se desprende de parte de su cuerpo para aligerarse:
// suelta unos trozos que caen y se desvanecen, se ilumina con un brillo naranja y rosado y queda envuelto en un aura que
// se eleva: gasta la mitad de sus PS y sube mucho su Ataque, At. Esp. y Velocidad (lo pone el motor).
(()=>{
const DUR=1.6,FIN=.9;
CUSTOM['fillet-away']={
 mv:{cu:'fillet-away'},
 fallback:()=>({n:'Deslome',key:'fillet-away',p:0,cd:14,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{s:{atk:2,spa:2,spe:2},d:'Gasta 50% de PS: +2 Ataque, At. Esp. y Velocidad'},acc:0,cu:'fillet-away'}),
 visual(m){m.sc={id:'fillet-away',t:0};nuevaFx('fillet-away',m,null,{life:DUR,tr:Array.from({length:6},()=>({dx:R(-20,20),dy:R(-24,10),vx:R(-60,60),r:R(0,7),s:R(6,10)}))})},
 start(){},
 run(m,dt,s){m.sqz=s.t<.3?.25*Math.sin(s.t/.3*PI):0;return s.t>=FIN+.05||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(!e.C){const C=cen(o);e.C={x:C.x,y:C.y,gy:o.y}}
  if(e.t>=FIN&&!e.ok){e.ok=1;flechasStat(o,['atk','spa','spe']);const C=cen(o);destello(C.x,C.y,'#fed7aa',50)}
  if(e.t>.3&&e.t<FIN&&Math.random()<.7){const C=cen(o);pt({x:C.x+R(-24,24),y:C.y+R(0,30),vx:0,vy:-R(60,140),l:.5,c:Math.random()<.5?'#fdba74':'#f9a8d4',s:R(2,4),sh:'s',r:R(0,7)})}},
 edraw(e){const o=e.o,C=cen(o);if(!e.C)return;
  // trozos que se desprenden y caen
  if(e.t<1){const u=e.t;for(const p of e.tr){const x=e.C.x+p.dx+p.vx*u,y=Math.min(e.C.gy,e.C.y+p.dy-120*u+400*u*u);cx.save();cx.globalAlpha=clamp01(1-u);cx.translate(x,y);cx.rotate(p.r+u*6);cx.fillStyle='#fda4af';cx.strokeStyle='#9f1239';cx.lineWidth=1.2;cx.beginPath();cx.ellipse(0,0,p.s,p.s*.6,0,0,7);cx.fill();cx.stroke();cx.restore()}}
  const k=clamp01((e.t-.25)/.5),a=e.t<FIN?1:clamp01(1-(e.t-FIN)/(DUR-FIN));if(a<=0)return;aura(C.x,C.y,40+10*k,48+10*k,'#fb923c',.4*k*a);aura(C.x,C.y-10,24,30,'#f9a8d4',.3*k*a);
  for(let i=0;i<3;i++){const q=(T*1.5+i/3)%1;elipse(C.x,C.y+24-q*60,40-q*14,i%2?'#fdba74':'#fbcfe8',a*k*(1-q),2.5,.4)}}
};
})();
