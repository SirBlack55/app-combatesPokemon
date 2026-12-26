// Fotosíntesis (synthesis) — como en los juegos: se abre un claro de sol y los rayos bajan sobre el Pokémon; a sus pies brota un
// corro de hojas que se despliegan para beber la luz, las motas doradas entran en su cuerpo convertidas en verde y al
// terminar florece todo a su alrededor (los PS los da el motor, más con sol).
(()=>{
const ABRE=.35,BEBE=.85,FIN=ABRE+BEBE,DUR=FIN+.65;
function hojaG(x,y,L,an,a){if(L<2||a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.strokeStyle='#14532d';cx.lineWidth=2;cx.fillStyle='#16a34a';cx.beginPath();cx.moveTo(0,0);cx.bezierCurveTo(L*.3,-L*.36,L*.8,-L*.28,L,0);cx.bezierCurveTo(L*.8,L*.28,L*.3,L*.36,0,0);cx.fill();cx.stroke();cx.fillStyle='#4ade80';cx.beginPath();cx.moveTo(L*.05,0);cx.bezierCurveTo(L*.3,-L*.3,L*.75,-L*.23,L*.95,0);cx.closePath();cx.fill();cx.strokeStyle='#dcfce7';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(L*.08,0);cx.lineTo(L*.88,0);cx.stroke();cx.restore()}
function flor(x,y,s,rot,c,a){if(s<=.3||a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.strokeStyle='#9d174d';cx.lineWidth=1.2;for(let j=0;j<5;j++){cx.rotate(PI*2/5);cx.beginPath();cx.ellipse(s*.75,0,s*.7,s*.44,0,0,7);cx.fill();cx.stroke()}cx.fillStyle='#fde047';cx.beginPath();cx.arc(0,0,s*.45,0,7);cx.fill();cx.restore()}
CUSTOM['synthesis']={
 mv:{cu:'synthesis'},
 fallback:()=>({n:'Fotosíntesis',key:'synthesis',p:0,cd:25.2,c:1,r:999,u:0,t:'leaf',cat:'sta',ef:{h:.5,d:'Cura 50% PS'},acc:0,cu:'synthesis'}),
 visual(m){m.sc={id:'synthesis',t:0};nuevaFx('synthesis',m,null,{life:DUR,x:m.x,y:m.y,sol:campo.cl&&campo.cl.k==='sun'?1.3:1,H:Array.from({length:12},(_,i)=>({b:i/12*PI*2+R(-.08,.08),l:R(34,46),d:R(0,.16)})),F:Array.from({length:11},(_,i)=>({b:i/11*PI*2+R(-.15,.15),r:R(46,76),s:R(5,8),d:R(0,.14),c:['#f9a8d4','#fff','#fda4af'][i%3]})),M:[]})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=9*suave(t/.4)*clamp01((FIN+.1-t)/.2);m.sqz=t>ABRE&&t<FIN?.06*Math.sin(t*9):0;const f=t>=FIN+.1||m.dead;if(f){m.z=0;m.sqz=0}return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;if(e.t>ABRE*.6&&e.t<FIN-.1)for(let i=0;i<2;i++)e.M.push({x:R(-52,52),y:-R(140,190),t:0,v:R(1.4,2),f:R(0,7)});for(const q of e.M)q.t+=dt*q.v;e.M=e.M.filter(q=>q.t<1);
  if(e.t>=FIN&&!e.ok){e.ok=1;const C=cen(o);shk=Math.max(shk,4);destello(C.x,C.y,'#fef9c3',58);onda(C.x,C.y,'#4ade80',110);luz(o.x,o.y,'#86efac',170,.6);for(let i=0;i<22;i++){const a=i/22*PI*2;pt({x:C.x+Math.cos(a)*20,y:C.y+Math.sin(a)*20,vx:Math.cos(a)*R(90,210),vy:Math.sin(a)*R(80,170)-50,gy:90,sw:70,l:R(.6,1.1),c:['#4ade80','#f9a8d4','#fde047'][i%3],s:R(3,5),sh:'l',r:a,vr:R(-6,6)})}}},
 esuelo(e){const k=suave(e.t/ABRE),a=clamp01((DUR-e.t)/.4),x=e.x,y=e.y+6;cx.save();cx.globalAlpha=.26*k*a;cx.fillStyle='#0f2a12';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();cx.save();cx.globalAlpha=.5*k*a;cx.fillStyle='#fef08a';cx.beginPath();cx.ellipse(x,y,86*k,36*k,0,0,7);cx.fill();cx.restore();aura(x,y,70*k,30*k,'#16a34a',.7*a);
  for(const h of e.H.filter(h=>Math.sin(h.b)<0.02).sort((p,q)=>Math.sin(p.b)-Math.sin(q.b)))this.hoja1(e,h,a);for(const f of e.F)if(Math.sin(f.b)<0)flor(x+Math.cos(f.b)*f.r,y+Math.sin(f.b)*f.r*.42,f.s*suave((e.t-FIN-f.d+.1)/.18),f.b,f.c,a)},
 hoja1(e,h,a){const q=suave((e.t-.12-h.d)/.3),r=20,c=Math.cos(h.b),s=Math.sin(h.b),bebe=e.t>ABRE&&e.t<FIN?.06*Math.sin(T*9+h.b*3):0;hojaG(e.x+c*r,e.y+6+s*r*.42,h.l*q*(1+bebe),Math.atan2(s*.42-.42*q,c),a)},
 edraw(e){const o=e.o,k=suave(e.t/ABRE)*clamp01((FIN+.25-e.t)/.25),x=e.x,y=e.y+6,a=clamp01((DUR-e.t)/.4);if(o.dead)return;
  if(k>0){const sy=y-206,sx=x+38;cx.save();for(let i=0;i<6;i++){const u=(i-2.5)/2.5,w=11+(i%2)*7,al=(.17+.09*Math.sin(T*3+i*1.7))*k*e.sol,g=cx.createLinearGradient(0,sy,0,y);g.addColorStop(0,`rgba(254,240,138,${al*2.1})`);g.addColorStop(1,`rgba(253,224,71,${al})`);cx.fillStyle=g;cx.beginPath();cx.moveTo(sx+u*16-4,sy);cx.lineTo(sx+u*16+4,sy);cx.lineTo(x+u*64+w,y+9);cx.lineTo(x+u*64-w,y+9);cx.closePath();cx.fill()}cx.restore();
   // el sol
   aura(sx,sy,54*k,54*k,'#facc15',.75);cx.save();cx.translate(sx,sy);cx.globalAlpha=k;for(let i=0;i<12;i++){cx.save();cx.rotate(i/12*PI*2+T*.6);cx.fillStyle=i%2?'#fb923c':'#facc15';cx.beginPath();cx.moveTo(21,-4.5);cx.lineTo(31+(i%2)*6,0);cx.lineTo(21,4.5);cx.closePath();cx.fill();cx.restore()}cx.fillStyle='#fde047';cx.strokeStyle='#ea580c';cx.lineWidth=2.5;cx.beginPath();cx.arc(0,0,18*k,0,7);cx.fill();cx.stroke();cx.fillStyle='#fef9c3';cx.beginPath();cx.arc(-5,-5,7*k,0,7);cx.fill();cx.restore()}
  const g=e.t<FIN?suave((e.t-ABRE)/BEBE)*.6:.6*clamp01((FIN+.3-e.t)/.3);if(g>0)copiaSprite(o,o.x,o.y,g*(.75+.25*Math.sin(T*9)),'sepia(1) saturate(7) hue-rotate(62deg) brightness(1.05)');
  for(const q of e.M){const u=q.t,X=x+q.x*(1-u*u)+Math.sin(u*9+q.f)*7,Y=lerp(y+q.y,y-42,u),v=u>.62;aura(X,Y,9,9,v?'#22c55e':'#eab308',.8*Math.sin(u*PI));cx.save();cx.globalAlpha=Math.sin(u*PI);cx.fillStyle=v?'#dcfce7':'#fffbe0';cx.beginPath();cx.arc(X,Y,2.8,0,7);cx.fill();cx.restore()}
  for(const h of e.H.filter(h=>Math.sin(h.b)>=.02).sort((p,q)=>Math.sin(p.b)-Math.sin(q.b)))this.hoja1(e,h,a);for(const f of e.F)if(Math.sin(f.b)>=0)flor(x+Math.cos(f.b)*f.r,y+Math.sin(f.b)*f.r*.42,f.s*suave((e.t-FIN-f.d+.1)/.18),f.b,f.c,a)}
};
})();
