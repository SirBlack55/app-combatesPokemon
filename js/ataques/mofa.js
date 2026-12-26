// Mofa (taunt) — como en los juegos: el Pokémon saca una mano enorme y le hace burla al rival moviendo el dedo de lado a
// lado («¡Je, je!»); el rival va calentándose hasta que estalla de rabia: se pone rojo, echa vapor por la cabeza y le
// late la vena del enfado (deja de poder usar ataques de estado: lo pone el motor).
(()=>{
const SALE=.22,BURLA=.8,ESTALLA=SALE+BURLA,DUR=ESTALLA+.95;
function mano(x,y,s,rot,sg,a){if(s<=.02||a<=0)return;cx.save();cx.translate(x,y);cx.scale(s*sg,s);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.lineCap='round';cx.strokeStyle='#1e1033';cx.lineWidth=3;
 const P=(c,f)=>{cx.fillStyle=c;cx.beginPath();f();cx.fill();cx.stroke()};
 P('#4c1d95',()=>cx.roundRect(-13,14,26,15,5));P('#e9d5ff',()=>cx.roundRect(-16,9,32,9,4));        // manga y puño
 P('#a78bfa',()=>cx.roundRect(-15,-46,13,38,6.5));                                                   // el índice
 P('#a78bfa',()=>cx.roundRect(-17,-16,35,28,10));                                                     // palma
 for(let i=0;i<3;i++)P('#c4b5fd',()=>cx.roundRect(-3+i*7.4,-17+i*1.5,8.4,17,4.2));                    // dedos doblados
 P('#c4b5fd',()=>{cx.ellipse(-3,3,11,5.4,-.25,0,7)});                                                 // pulgar
 cx.strokeStyle='#ede9fe';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(-11,-38);cx.lineTo(-11,-22);cx.stroke();cx.restore()}
function vena(x,y,s,a){if(s<=0||a<=0)return;cx.save();cx.translate(x,y);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineCap='round';for(const [w,c] of [[8,'#450a0a'],[4.6,'#ef4444'],[1.6,'#fecaca']]){cx.strokeStyle=c;cx.lineWidth=w;for(let q=0;q<4;q++){cx.rotate(PI/2);cx.beginPath();cx.moveTo(4,14);cx.quadraticCurveTo(4,4,14,4);cx.stroke()}}cx.restore()}
CUSTOM['taunt']={
 mv:{cu:'taunt',r:320},
 fallback:()=>({n:'Mofa',key:'taunt',p:0,cd:12.6,c:1,r:320,u:0,t:'dark',cat:'sta',ef:{v:'taunt',of:1,d:'El rival no usa ataques de estado 4 s'},acc:100,cu:'taunt'}),
 visual(m,tg){m.sc={id:'taunt',t:0};nuevaFx('taunt',m,tg,{life:DUR,sg:tg.x>=m.x?1:-1,x:tg.x,y:tg.y})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.tilt=t>SALE&&t<ESTALLA?Math.sin((t-SALE)*23.5)*.09:0;m.z=t>SALE&&t<ESTALLA?Math.abs(Math.sin((t-SALE)*11.8))*5:0;const f=t>=ESTALLA+.1||m.dead;if(f){m.tilt=0;m.z=0}return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&e.t<ESTALLA)){e.life=0;return}e.x=t.x;e.y=t.y-(t.z||0);
  const n=Math.floor((e.t-SALE)/(BURLA/3));if(e.t>=SALE&&n<3&&n!==e.n){e.n=n;const C=cen(o);txt.push({x:C.x+e.sg*(n%2?52:12),y:C.y-46-n*7,s:['¡Je!','¡Je, je!','¡Ja, ja!'][n],c:'#d8b4fe',l:.65,sm:1})}
  if(e.t>SALE&&e.t<ESTALLA){const u=(e.t-SALE)/BURLA;t.x+=Math.sin(T*80)*1.1*u;if(Math.random()<u*.6)pt({x:e.x+R(-16,16),y:e.y-62+R(-6,6),vx:R(-14,14),vy:-R(30,70),l:.45,c:'#fca5a5',s:R(3,5)})}
  if(e.t>=ESTALLA&&!e.ok){e.ok=1;shk=Math.max(shk,11);onda(e.x,e.y-40,'#ef4444',105);destello(e.x,e.y-58,'#fecaca',42);luz(e.x,e.y,'#ef4444',160,.7);for(let i=0;i<16;i++){const a=R(-PI,0);pt({x:e.x,y:e.y-54,vx:Math.cos(a)*R(90,240),vy:Math.sin(a)*R(90,220),gy:180,l:R(.3,.6),c:i%2?'#ef4444':'#fb923c',s:R(3,5)})}}
  if(e.ok&&e.t<DUR-.3){t.x+=Math.sin(T*95)*1.3;for(const q of [-1,1])pt({x:e.x+q*20,y:e.y-56,vx:q*R(120,210),vy:-R(20,70),l:R(.3,.5),c:Math.random()<.6?'#f8fafc':'#cbd5e1',s:R(4,8)})}},
 esuelo(e){const o=e.o;if(!o.dead&&e.t<ESTALLA+.2){const k=suave(e.t/.2)*clamp01((ESTALLA+.2-e.t)/.2);aura(o.x,o.y+5,62*k,27*k,'#3b0764',.7*k);aura(o.x,o.y-30,50*k,56*k,'#4c1d95',.4*k)}if(e.ok){const k=clamp01((DUR-e.t)/.35);aura(e.x,e.y+6,60*k,26*k,'#991b1b',.65*k);const u=(e.t-ESTALLA)/.4;if(u<1)elipse(e.x,e.y+5,18+suave(u)*82,'#f87171',1-u,6*(1-u)+1,.42)}},
 edraw(e){const o=e.o,t=e.tg;if(!o.dead&&e.t<ESTALLA+.22){const C=cen(o),q=clamp01(e.t/SALE),s=e.t<ESTALLA?q*(1+.55*Math.sin(q*PI)):clamp01((ESTALLA+.22-e.t)/.22),x=C.x+e.sg*46,y=C.y-22,v=e.t-SALE,rot=v>0&&v<BURLA?Math.sin(v*23.5)*.42:0;aura(x,y-4,46*s,50*s,'#2e1065',.5*s);
   if(v>0&&v<BURLA){cx.save();cx.lineCap='round';cx.strokeStyle='#e9d5ff';cx.lineWidth=2.6;for(const k of [-1,1]){cx.globalAlpha=clamp01(.3+k*rot*1.9);for(let i=0;i<2;i++){cx.beginPath();cx.arc(x,y+18,60+i*8,-PI/2+k*e.sg*(.44+i*.04)-.12,-PI/2+k*e.sg*(.44+i*.04)+.12);cx.stroke()}}cx.restore()}mano(x,y,s*1.05,rot,e.sg,1)}
  const u=clamp01((e.t-SALE)/BURLA),f=clamp01((DUR-e.t)/.3);if(t&&!t.dead&&u>0){copiaSprite(t,t.x,t.y,(e.ok?.62:.5*u*u)*f,'sepia(1) saturate(9) hue-rotate(-42deg) brightness(.85)');if(!e.ok)vena(e.x+18,e.y-70,.55*suave(u*1.5)*(1+.12*Math.sin(T*22)),1);else{const d=e.t-ESTALLA,k=1+.9*Math.exp(-d*9)+.16*Math.sin(T*26);vena(e.x+20,e.y-76,k,f);vena(e.x-24,e.y-62,k*.55,f);
    cx.save();cx.lineCap='round';for(let i=0;i<9;i++){const b=-PI/2+(i-4)*.34,r0=52+6*Math.sin(T*40+i*2),l=(15+(i%2)*9)*f;cx.globalAlpha=f;cx.strokeStyle=i%2?'#fb923c':'#ef4444';cx.lineWidth=4;cx.beginPath();cx.moveTo(e.x+Math.cos(b)*r0,e.y-40+Math.sin(b)*r0);cx.lineTo(e.x+Math.cos(b)*(r0+l),e.y-40+Math.sin(b)*(r0+l));cx.stroke()}cx.restore()}}}
};
})();
