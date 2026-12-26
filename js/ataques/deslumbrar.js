// Deslumbrar (glare) — como en los juegos y el anime (Arbok, Ekans): detrás del Pokémon se alza una cobra gigante hecha de sombra,
// despliega la capucha con su cara pintada y abre los ojos: la mirada amarilla atraviesa el campo y el rival se queda tieso,
// agarrotado de miedo (la parálisis la pone el motor).
(()=>{
const ALZA=.42,MIRA=.16,LLEGA=ALZA+MIRA,DUR=LLEGA+1;
function cobra(x,y,s,sg,ca,oj,a){if(a<=0||s<=.03)return;cx.save();cx.translate(x,y);cx.scale(s*sg,s);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.lineCap='round';
 for(const [w,c] of [[29,'#1e0b36'],[22,'#5b21b6']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(-26,64);cx.bezierCurveTo(38,62,-34,34,0,-6);cx.stroke()}
 const W=20+36*ca;cx.fillStyle='#6d28d9';cx.strokeStyle='#1e0b36';cx.lineWidth=3.4;cx.beginPath();cx.moveTo(0,-62);cx.bezierCurveTo(W*.8,-62,W*1.25,-34,W,-8);cx.quadraticCurveTo(W*.6,20,0,26);cx.quadraticCurveTo(-W*.6,20,-W,-8);cx.bezierCurveTo(-W*1.25,-34,-W*.8,-62,0,-62);cx.fill();cx.stroke();
 // la cara pintada de la capucha
 if(ca>.4){const k=(ca-.4)/.6;cx.globalAlpha=clamp01(a*k);for(const q of [-1,1]){cx.fillStyle='#1e0b36';cx.beginPath();cx.ellipse(q*W*.58,-20,13*k,16*k,q*.3,0,7);cx.fill();cx.fillStyle='#ef4444';cx.beginPath();cx.ellipse(q*W*.58,-19,8.5*k,11*k,q*.3,0,7);cx.fill();cx.fillStyle='#fde047';cx.beginPath();cx.ellipse(q*W*.58,-17,4*k,6*k,q*.3,0,7);cx.fill()}cx.strokeStyle='#1e0b36';cx.lineWidth=4;cx.beginPath();for(let i=0;i<=8;i++)cx.lineTo((i/8-.5)*W*1.15,7+(i%2?5:-2));cx.stroke();cx.globalAlpha=clamp01(a)}
 cx.fillStyle='#7c3aed';cx.strokeStyle='#1e0b36';cx.lineWidth=3;cx.beginPath();cx.ellipse(0,-58,19,15,0,0,7);cx.fill();cx.stroke();cx.fillStyle='#1e0b36';cx.beginPath();cx.ellipse(0,-49,9,3+3*oj,0,0,7);cx.fill();
 for(const q of [-1,1]){cx.save();cx.translate(q*8.6,-62);cx.rotate(q*.35);cx.fillStyle='#fde047';cx.beginPath();cx.ellipse(0,0,7,Math.max(.4,5*oj),0,0,7);cx.fill();cx.fillStyle='#1e0b36';cx.beginPath();cx.ellipse(0,0,1.6,Math.max(.3,4.6*oj),0,0,7);cx.fill();cx.restore()}
 cx.restore()}
CUSTOM['glare']={
 da:LLEGA,mv:{cu:'glare',r:320},
 fallback:()=>({n:'Deslumbrar',key:'glare',p:0,cd:12.6,c:1,r:320,u:0,t:'normal',cat:'sta',ef:{a:{k:'par',yo:0},d:'Paraliza'},acc:100,cu:'glare'}),
 visual(m,tg){m.sc={id:'glare',t:0};nuevaFx('glare',m,tg,{life:DUR,sg:tg.x>=m.x?1:-1,x:tg.x,y:tg.y,x0:m.x,y0:m.y})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*12);m.sqz=t<ALZA?.18*suave(t/ALZA):0;const f=t>=LLEGA+.45||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&e.t<LLEGA)){e.life=0;return}if(!o.dead){e.x0=o.x;e.y0=o.y}e.x=t.x;e.y=t.y-(t.z||0);
  if(e.t<ALZA)pt({x:e.x0+R(-34,34),y:e.y0+R(-4,10),vx:R(-14,14),vy:-R(50,140),l:.5,c:Math.random()<.5?'#5b21b6':'#1e0b36',s:R(4,7)});
  if(e.t>=ALZA&&!e.mi){e.mi=1;shk=Math.max(shk,8);destello(e.x0,e.y0-124,'#fef08a',50)}
  if(e.t>=LLEGA&&!e.ok){e.ok=1;t.flash=.08;shk=Math.max(shk,8);luz(e.x,e.y,'#facc15',150,.6);onda(e.x,e.y-34,'#facc15',90);txt.push({x:e.x,y:e.y-84,s:'¡…!',c:'#fef08a',l:.7})}
  const d=e.t-LLEGA;if(d>0&&d<.7){t.x+=Math.sin(T*110)*.9;if(Math.random()<.5)pt({x:e.x+R(-26,26),y:e.y-R(0,66),vx:R(-40,40),vy:R(-40,40),l:.25,c:'#fde047',s:R(2.5,4),sh:'d'})}},
 esuelo(e){const o=e.o,n=suave(e.t/.3)*clamp01((LLEGA+.6-e.t)/.4);cx.save();cx.globalAlpha=.42*n;cx.fillStyle='#140726';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();if(!o.dead){aura(e.x0,e.y0+6,72*n,31*n,'#1e0b36',.9);const k=suave((e.t-.06)/(ALZA-.12))*clamp01((LLEGA+.6-e.t)/.25);cobra(e.x0-e.sg*8,e.y0-58,1.12*k,e.sg,suave((e.t-.2)/.18),suave((e.t-ALZA+.05)/.05),.95*clamp01(k*2))}if(e.ok){const a=clamp01((DUR-e.t)/.3);aura(e.x,e.y+6,60,26,'#854d0e',.7*a);elipse(e.x,e.y+6,42+3*Math.sin(T*30),'#fde047',a,2.4,.42)}},
 edraw(e){const t=e.tg;if(e.mi&&e.t<LLEGA+.4){const u=suave((e.t-ALZA)/MIRA),a=clamp01((LLEGA+.4-e.t)/.3),C={x:e.x,y:e.y-38};cx.save();for(const q of [-1,1]){const x=e.x0-e.sg*8+q*9,y=e.y0-128,X=lerp(x,C.x,u),Y=lerp(y,C.y,u),an=Math.atan2(C.y-y,C.x-x),nx=-Math.sin(an),ny=Math.cos(an);for(const [w0,w1,c,al] of [[4,30,'#ca8a04',.4],[2.5,17,'#facc15',.55],[1.2,6,'#fef9c3',.9]]){cx.globalAlpha=al*a*(.85+.15*Math.sin(T*60));cx.fillStyle=c;cx.beginPath();cx.moveTo(x+nx*w0,y+ny*w0);cx.lineTo(X+nx*w1*u,Y+ny*w1*u);cx.lineTo(X-nx*w1*u,Y-ny*w1*u);cx.lineTo(x-nx*w0,y-ny*w0);cx.closePath();cx.fill()}estrella4(x,y,24*a,'#fef08a',a,0)}cx.restore()}
  if(e.ok&&t&&!t.dead){const d=e.t-LLEGA,a=clamp01((DUR-e.t)/.3);copiaSprite(t,t.x,t.y,.55*a,'grayscale(1) sepia(1) saturate(3) brightness(.95)');for(let i=0;i<4;i++){const b=i*1.7+Math.floor(T*14)*1.3,C=cen(t);relampago(C.x+Math.cos(b)*32,C.y+Math.sin(b)*34,C.x+Math.cos(b+1.1)*34,C.y+Math.sin(b+1.1)*34,{n:5,amp:7,w:2,c:'#facc15',a:a*.9})}if(d<.35){cx.save();cx.globalAlpha=1-d/.35;cx.strokeStyle='#fef08a';cx.lineWidth=4;cx.lineCap='round';for(let i=0;i<10;i++){const b=i/10*PI*2,r=44+d*70;cx.beginPath();cx.moveTo(e.x+Math.cos(b)*r,e.y-36+Math.sin(b)*r);cx.lineTo(e.x+Math.cos(b)*(r+13),e.y-36+Math.sin(b)*(r+13));cx.stroke()}cx.restore()}}}
};
})();
