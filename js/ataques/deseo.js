// Deseo (wish) — como en los juegos y el anime (Jirachi, Togepi): el campo se hace de noche, el Pokémon junta su deseo en una
// estrella y la manda al cielo. Se queda brillando sobre él y, cuando el deseo se cumple (3 s después), baja como una
// estrella fugaz y lo cura en una lluvia de estrellitas (los PS los da el motor).
(()=>{
const JUNTA=.5,SUBE=.45,DUR=JUNTA+SUBE+.35,ALTO=152;
function estrellon(x,y,r,rot,a){if(r<1||a<=0)return;aura(x,y,r*2.7,r*2.7,'#ca8a04',.5*a);aura(x,y,r*1.6,r*1.6,'#fde047',.6*a);cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.lineJoin='round';for(const [k,c] of [[1,'#facc15'],[.66,'#fef08a'],[.34,'#fffef0']]){cx.fillStyle=c;cx.beginPath();for(let i=0;i<10;i++){const q=(i%2?.5:1)*r*k,b=-PI/2+i*PI/5;cx.lineTo(Math.cos(b)*q,Math.sin(b)*q)}cx.closePath();cx.fill();if(k===1){cx.strokeStyle='#a16207';cx.lineWidth=2.4;cx.stroke()}}cx.restore()}
function cola(H,w,a){if(H.length<2||a<=0)return;cx.save();cx.lineCap='round';for(const [k,c,q] of [[1.6,'#a16207',.45],[1,'#facc15',.85],[.4,'#fffbe0',1]]){cx.strokeStyle=c;for(let i=1;i<H.length;i++){const u=i/H.length;cx.globalAlpha=q*a*u;cx.lineWidth=Math.max(.5,w*k*u);cx.beginPath();cx.moveTo(H[i-1][0],H[i-1][1]);cx.lineTo(H[i][0],H[i][1]);cx.stroke()}}cx.restore()}
const chisp=(x,y,n,v)=>{for(let i=0;i<n;i++){const a=R(0,7);pt({x,y,vx:Math.cos(a)*R(.3,1)*v,vy:Math.sin(a)*R(.3,1)*v-20,gy:110,l:R(.5,1),c:['#fde047','#fff','#f9a8d4','#a5f3fc'][i%4],s:R(3,6),sh:'s',r:a,vr:R(-5,5)})}};
CUSTOM['wish']={
 mv:{cu:'wish'},
 fallback:()=>({n:'Deseo',key:'wish',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{v:'wish',yo:1,d:'Se cura el 50% de sus PS en 3 s'},acc:0,cu:'wish'}),
 visual(m){m.sc={id:'wish',t:0};nuevaFx('wish',m,null,{life:DUR,H:[],Q:Array.from({length:26},()=>({x:R(-150,150),y:-R(66,220),s:R(1.4,3.4),f:R(0,7)}))})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=t<JUNTA+SUBE?9*suave(t/.35):0;m.sqz=t<JUNTA?.14*t/JUNTA:t<JUNTA+.14?-.24:0;const f=t>=JUNTA+SUBE||m.dead;if(f){m.z=0;m.sqz=0}return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o),u=clamp01((e.t-JUNTA)/SUBE);e.x=C.x+Math.sin(u*PI)*34;e.y=lerp(C.y-40,o.y-ALTO,suave(u));
  if(e.t<JUNTA){const a=R(0,7);pt({x:C.x+Math.cos(a)*76,y:C.y-34+Math.sin(a)*60,vx:-Math.cos(a)*180,vy:-Math.sin(a)*142,l:.38,c:['#fde047','#fff','#f9a8d4'][Math.floor(R(0,3))],s:R(3,5),sh:'s',r:a})}
  else if(!e.sa){e.sa=1;destello(e.x,e.y,'#fef9c3',46);onda(e.x,e.y,'#fde047',70);chisp(e.x,e.y,12,150)}
  if(u>0){e.H.push([e.x,e.y]);if(e.H.length>15)e.H.shift()}
  if(u>=1&&!e.ar){e.ar=1;destello(e.x,e.y,'#fff',50);chisp(e.x,e.y,10,110);const w=o.vol&&o.vol.wish;if(w&&!ents.some(q=>q.cu==='_deseo'&&q.o===o&&!q.fin))nuevaFx('_deseo',o,null,{deco:true,life:9,w,x:e.x,y:e.y,H:[]})}},
 esuelo(e){const k=suave(e.t/.3)*clamp01((DUR-e.t)/.3),o=e.o;cx.save();cx.globalAlpha=.55*k;cx.fillStyle='#0b1033';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();aura(o.x,o.y+6,60*k,26*k,'#ca8a04',.6*k)},
 edraw(e){const o=e.o;if(o.dead)return;const k=suave(e.t/.3)*clamp01((DUR-e.t)/.3);for(const q of e.Q){const b=.4+.6*Math.abs(Math.sin(T*3+q.f));cx.save();cx.globalAlpha=k*b;cx.fillStyle='#fef9c3';cx.beginPath();cx.arc(o.x+q.x,o.y+q.y,q.s,0,7);cx.fill();cx.restore();if(q.s>3)estrella4(o.x+q.x,o.y+q.y,9*b,'#e0f2fe',k*b,0)}
  if(e.x==null)return;cola(e.H,15,1);if(e.t<JUNTA){const u=suave(e.t/JUNTA);cx.save();cx.lineWidth=2.2;for(let i=0;i<2;i++){cx.globalAlpha=.8*u;cx.strokeStyle=i?'#f9a8d4':'#fde047';cx.beginPath();cx.ellipse(e.x,e.y,(28+i*9)*u,(10+i*4)*u,T*2+i*1.4,0,7);cx.stroke()}cx.restore()}if(!e.ar||e.t<DUR)estrellon(e.x,e.y,20*suave(e.t/JUNTA)*(1+.08*Math.sin(T*13)),e.t<JUNTA?Math.sin(T*4)*.2:T*7,e.ar?clamp01((DUR-e.t)/.3):1)}
};
// La estrella que espera en el cielo hasta que el deseo se cumple (decoración: mira m.vol.wish)
CUSTOM['_deseo']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){const o=e.o,w=o.vol&&o.vol.wish;e.t+=dt;if(e.fin){e.fin-=dt;e.life=Math.max(0,e.fin);return}e.life=9;if(o.dead){e.fin=.3;e.ap=1;return}
  if(w!==e.w||!w){e.fin=.7;const C=cen(o);e.x=C.x;e.y=C.y-20;shk=Math.max(shk,5);destello(C.x,C.y-20,'#fef9c3',62);onda(C.x,C.y,'#fde047',105);luz(o.x,o.y,'#fde047',170,.7);chisp(C.x,C.y-24,30,240);return}
  const u=clamp01(1-w.l/.42),X=o.x,Y=o.y-ALTO+Math.sin(T*2.4)*4,C=cen(o);if(u>0){if(!e.ca){e.ca=1;destello(e.x,e.y,'#fff',34)}e.x=lerp(X,C.x,u)+Math.sin(u*PI)*46*(o.side?-1:1);e.y=lerp(Y,C.y-20,u*u);e.H.push([e.x,e.y]);if(e.H.length>14)e.H.shift()}else{e.x=lerp(e.x,X,.2);e.y=lerp(e.y,Y,.2);if(Math.random()<.16)pt({x:e.x+R(-8,8),y:e.y+R(-4,8),vx:R(-8,8),vy:R(14,40),l:.7,c:Math.random()<.5?'#fde047':'#fff',s:R(2.4,4),sh:'s',r:R(0,3)})}},
 esuelo(e){if(e.fin&&!e.ap){const u=1-e.fin/.7,o=e.o;elipse(o.x,o.y+6,20+suave(u)*70,'#fde047',1-u,6*(1-u)+1,.42);aura(o.x,o.y+6,58,25,'#ca8a04',.6*(1-u))}},
 edraw(e){if(e.o.hide&&!e.fin)return;if(e.fin){if(!e.ap){const u=1-e.fin/.7;cx.save();cx.globalAlpha=1-u;for(let i=0;i<8;i++){const b=i/8*PI*2+u,r=20+suave(u)*52;estrella5(e.x+Math.cos(b)*r,e.y+14+Math.sin(b)*r*.9,8*(1-u*.5),i%2?'#fde047':'#fff',1-u,b+u*5)}cx.restore()}else estrellon(e.x,e.y,13*e.fin/.3,0,e.fin/.3);return}
  const cae=e.H.length>0;if(cae)cola(e.H,17,1);estrellon(e.x,e.y,(cae?19:12.5)*(1+.1*Math.sin(T*6)),cae?T*12:Math.sin(T*1.7)*.25,1)}};
})();
