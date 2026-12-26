// Divide Dolor (pain-split) — como en los juegos: de cada Pokémon sale su dolor en forma de corazón agrietado; los dos quedan
// unidos por un hilo rojo que late, chocan en el centro y se funden en uno enorme, que se parte en dos mitades iguales:
// una para cada uno (los PS los reparte el motor).
(()=>{
const SALE=.35,JUNTA=.5,LATE=.38,PARTE=SALE+JUNTA+LATE,VUELVE=.42,FIN=PARTE+VUELVE,DUR=FIN+.5;
function cora(x,y,s,rot,c,a,mitad,gr){if(s<=.02||a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineJoin='round';if(mitad){cx.beginPath();const z=[[1,-24],[-4,-12],[4,-3],[-4,7],[2,24]];z.forEach(p=>cx.lineTo(p[0],p[1]));cx.lineTo(mitad*30,24);cx.lineTo(mitad*30,-24);cx.closePath();cx.clip()}
 const P=()=>{cx.beginPath();cx.moveTo(0,17);cx.bezierCurveTo(-26,-1,-19,-20,-8,-18);cx.quadraticCurveTo(-2,-17,0,-10);cx.quadraticCurveTo(2,-17,8,-18);cx.bezierCurveTo(19,-20,26,-1,0,17);cx.closePath()};P();cx.fillStyle=c[1];cx.fill();cx.save();P();cx.clip();cx.fillStyle=c[0];cx.beginPath();cx.ellipse(6,12,22,17,-.5,0,7);cx.fill();cx.fillStyle='#fff';cx.globalAlpha*=.75;cx.beginPath();cx.ellipse(-9,-10,4,2.6,-.7,0,7);cx.fill();cx.restore();P();cx.strokeStyle='#3b0a1e';cx.lineWidth=2.6;cx.stroke();
 if(gr>0||mitad){cx.strokeStyle='#3b0a1e';cx.lineWidth=mitad?3.4:2.2;const z=[[1,-10],[-4,-4],[4,1],[-3,8],[1,15]],n=mitad?5:Math.ceil(gr*5);cx.beginPath();z.slice(0,n).forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke();if(!mitad&&gr>.7){cx.lineWidth=1.6;cx.beginPath();cx.moveTo(4,1);cx.lineTo(11,-2);cx.moveTo(-4,-4);cx.lineTo(-11,0);cx.stroke()}}cx.restore()}
const CA=['#6d28d9','#a78bfa'],CB=['#9f1239','#fb7185'],CM=['#86198f','#e879f9'];
CUSTOM['pain-split']={
 mv:{cu:'pain-split',r:320},
 fallback:()=>({n:'Divide Dolor',key:'pain-split',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{pd:1,d:'Reparte los PS entre los dos'},acc:0,cu:'pain-split'}),
 visual(m,tg){m.sc={id:'pain-split',t:0};if(!tg)return;nuevaFx('pain-split',m,tg,{life:DUR,A:cen(m),B:cen(tg)})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.sqz=t<PARTE?.14+.07*Math.sin(t*16):0;const f=t>=PARTE+.1||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t||t.dead){e.life=0;return}e.A={x:o.x,y:o.y-34};e.B={x:t.x,y:t.y-34};e.M={x:(e.A.x+e.B.x)/2,y:Math.min(e.A.y,e.B.y)-26};
  if(e.t<SALE+JUNTA){o.x+=Math.sin(T*70)*.6;t.x+=Math.sin(T*70+2)*.6;for(const [C,c] of [[e.A,'#a78bfa'],[e.B,'#fb7185']])if(Math.random()<.5)pt({x:C.x+R(-20,20),y:C.y+R(-26,26),vx:R(-10,10),vy:-R(40,90),l:.45,c,s:R(3,5)})}
  if(e.t>=SALE+JUNTA&&!e.ju){e.ju=1;shk=Math.max(shk,8);destello(e.M.x,e.M.y,'#fce7f3',58);onda(e.M.x,e.M.y,'#e879f9',105);luz(e.M.x,e.M.y+40,'#e879f9',170,.6)}
  if(e.t>=PARTE&&!e.pa){e.pa=1;shk=Math.max(shk,14);hs=Math.max(hs,.05);destello(e.M.x,e.M.y,'#fff',66);for(let i=0;i<26;i++){const a=R(0,7);pt({x:e.M.x,y:e.M.y,vx:Math.cos(a)*R(80,300),vy:Math.sin(a)*R(80,260),gy:200,l:R(.35,.7),c:['#fb7185','#a78bfa','#fff'][i%3],s:R(3,6),sh:'d',r:a,vr:R(-8,8)})}}
  if(e.t>=FIN&&!e.ok){e.ok=1;shk=Math.max(shk,5);o.flash=t.flash=.1;for(const C of [e.A,e.B]){destello(C.x,C.y,'#fce7f3',40);onda(C.x,C.y,'#f0abfc',80);for(let i=0;i<9;i++){const a=i/9*PI*2;pt({x:C.x+Math.cos(a)*16,y:C.y+Math.sin(a)*20,vx:Math.cos(a)*80,vy:Math.sin(a)*70-40,l:.55,c:i%2?'#f0abfc':'#fff',s:4,sh:'s',r:a})}}}},
 esuelo(e){const k=suave(e.t/.25)*clamp01((DUR-e.t)/.35);cx.save();cx.globalAlpha=.42*k;cx.fillStyle='#1c0a1e';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();aura(e.A.x,e.A.y+40,58*k,25*k,'#5b21b6',.7*k);aura(e.B.x,e.B.y+40,58*k,25*k,'#9f1239',.7*k)},
 edraw(e){if(!e.M)return;const t=e.t,lat=1+.13*Math.max(0,Math.sin(T*15)),s0=suave(t/.2),u=suave((t-SALE)/JUNTA),arr=C=>({x:C.x,y:C.y-lerp(0,30,suave(t/SALE))}),pA=arr(e.A),pB=arr(e.B);
  if(t<SALE+JUNTA){const v=u*u,X={x:lerp(pA.x,e.M.x,v),y:lerp(pA.y,e.M.y,v)},Y={x:lerp(pB.x,e.M.x,v),y:lerp(pB.y,e.M.y,v)};
   // hilo que los une: tiembla y se tensa
   const h=suave((t-.12)/.2);if(h>0){cx.save();cx.lineCap='round';cx.lineJoin='round';for(const [w,c,q] of [[9,'#4c0519',.5],[4.6,'#f43f5e',1],[1.6,'#ffe4e6',1]]){cx.globalAlpha=q*h;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(let i=0;i<=24;i++){const z=i/24,b=Math.sin(z*PI),p=((z-T*1.6)%1+1)%1,l=p<.12?Math.sin(p/.12*PI*2)*15*b:0;cx.lineTo(lerp(X.x,Y.x,z),lerp(X.y,Y.y,z)+b*16*(1-u)+Math.sin(z*17+T*21)*2.4*b-l)}cx.stroke()}cx.restore()}
   for(const [P,D,c,g] of [[X,e.A,CA,'#6d28d9'],[Y,e.B,CB,'#be123c']]){aura(P.x,P.y,44*s0,42*s0,g,.6);cora(P.x,P.y,1.25*s0*lat,Math.sin(T*17+D.x)*.07,c,1,0,clamp01(t/(SALE+.2)))}return}
  if(t<PARTE){const d=(t-SALE-JUNTA)/LATE,q=2.35*(1+.35*Math.exp(-d*7))*lat;aura(e.M.x,e.M.y,94,88,'#86198f',.65);cora(e.M.x+Math.sin(T*80)*2*d,e.M.y,q,Math.sin(T*50)*.05*d,CM,1,0,d*1.2);for(let i=0;i<3;i++){const v=(T*2+i/3)%1;cx.save();cx.globalAlpha=(1-v)*.8;cx.strokeStyle=i%2?'#fb7185':'#a78bfa';cx.lineWidth=3;cx.beginPath();cx.arc(e.M.x,e.M.y,40+v*44,0,7);cx.stroke();cx.restore()}return}
  const w=(t-PARTE)/VUELVE;if(w<1){const iz=e.A.x<=e.B.x,s=suave(w);for(const [D,m] of [[e.A,iz?-1:1],[e.B,iz?1:-1]]){const x=lerp(e.M.x+m*Math.sin(w*PI)*20,D.x,s),y=lerp(e.M.y,D.y,s)-Math.sin(w*PI)*26;aura(x,y,40,40,'#a21caf',.6);cora(x,y,lerp(2.35,1,s),m*Math.sin(w*PI)*.5,CM,1,m,1)}if(w<.35){const v=1-w/.35;cx.save();cx.translate(e.M.x,e.M.y);cx.rotate(.12);for(const [z,c] of [[11,'#f0abfc'],[4.5,'#fff']]){cx.globalAlpha=v;cx.fillStyle=c;cx.beginPath();cx.moveTo(0,-104);cx.quadraticCurveTo(z*v,0,0,104);cx.quadraticCurveTo(-z*v,0,0,-104);cx.fill()}cx.restore()}}
  else{const v=clamp01((t-FIN)/.45);for(const C of [e.A,e.B])cora(C.x,C.y-18-v*26,.72*(1+.3*Math.sin(clamp01(v*3)*PI)),0,CM,1-v*v,0,0)}}
};
})();
