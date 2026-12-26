// Otra Vez (encore) — como en los juegos: el Pokémon aplaude pidiendo un bis. A espaldas del rival cae un telón rojo que se
// abre de golpe, se encienden las candilejas, el público corea «¡Otra! ¡Otra!» y dos flechas de repetición se ponen a girar
// a su alrededor: no le queda otra que repetir su último ataque (lo pone el motor).
(()=>{
const CAE=.3,ABRE=.5,DUR=2.15,W=66,H=122;
function flechaRep(x,y,rx,ry,an,c,a,w){cx.save();cx.globalAlpha=clamp01(a);cx.lineCap='round';cx.lineJoin='round';const f=an+2.2,px=x+Math.cos(f)*rx,py=y+Math.sin(f)*ry,ta=Math.atan2(Math.cos(f)*ry,-Math.sin(f)*rx);for(const [k,col] of [[w+4,'#4a044e'],[w,c],[w*.3,'#fdf4ff']]){cx.strokeStyle=col;cx.lineWidth=k;cx.beginPath();cx.ellipse(x,y,rx,ry,0,an,f);cx.stroke()}cx.translate(px,py);cx.rotate(ta);cx.fillStyle=c;cx.strokeStyle='#4a044e';cx.lineWidth=2;cx.beginPath();cx.moveTo(15,0);cx.lineTo(-4,-10);cx.lineTo(-1,0);cx.lineTo(-4,10);cx.closePath();cx.fill();cx.stroke();cx.restore()}
CUSTOM['encore']={
 mv:{cu:'encore',r:320},
 fallback:()=>({n:'Otra Vez',key:'encore',p:0,cd:12.6,c:1,r:320,u:0,t:'normal',cat:'sta',ef:{v:'encore',of:1,d:'El rival repite su último ataque 3 s'},acc:100,cu:'encore'}),
 visual(m,tg){m.sc={id:'encore',t:0};nuevaFx('encore',m,tg,{life:DUR,x:tg.x,y:tg.y})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.z=t<.9?Math.abs(Math.sin(t*14))*11:0;m.tilt=t<.9?Math.sin(t*14)*.12:0;return t>=.95||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead){e.life=0;return}e.x=lerp(e.x,t.x,.3);e.y=lerp(e.y,t.y,.3);
  for(let i=0;i<5;i++)if(e.t>=.1+i*.2&&!e['a'+i]){e['a'+i]=1;if(!o.dead){const C=cen(o),x=C.x+Math.cos(o.a)*26,y=C.y;destello(x,y,'#fde68a',18);for(let j=0;j<5;j++){const a=j/5*PI*2+i;pt({x,y,vx:Math.cos(a)*140,vy:Math.sin(a)*140,l:.22,c:'#fef08a',s:3,sh:'k',r:a})}}if(i>1)txt.push({x:e.x+[-52,54,0][i-2],y:e.y-[70,82,122][i-2],s:'¡Otra!',c:['#f0abfc','#fde047','#f9a8d4'][i-2],l:.95,sm:i<4})}
  if(e.t>=ABRE&&!e.ab){e.ab=1;shk=Math.max(shk,5);luz(e.x,e.y,'#fde68a',170,.6);for(let i=0;i<14;i++)pt({x:e.x+R(-W,W),y:e.y-R(60,H),vx:R(-50,50),vy:-R(0,60),gy:150,sw:90,l:R(.7,1.2),c:['#f0abfc','#fde047','#67e8f9'][i%3],s:R(2.5,4),sh:'d',vr:R(-6,6)})}
  if(e.t>ABRE&&e.t<DUR-.3){t.z=Math.abs(Math.sin((e.t-ABRE)*10))*7;e.bo=1}else if(e.bo){e.bo=0;t.z=0}},
 esuelo(e){const k=clamp01(e.t/CAE),f=clamp01((DUR-e.t)/.3),x=e.x,y=e.y-4,ca=lerp(-H-60,0,1-Math.pow(1-k,3)),ap=suave((e.t-ABRE)/.28)*(1-suave((e.t-DUR+.55)/.3));cx.save();cx.globalAlpha=.3*k*f;cx.fillStyle='#0b0716';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.globalAlpha=f;cx.translate(x,y+ca);
  // fondo del escenario
  cx.fillStyle='#2e1065';cx.fillRect(-W,-H,W*2,H);const g=cx.createLinearGradient(0,-H,0,0);g.addColorStop(0,'rgba(250,232,255,.0)');g.addColorStop(1,'rgba(240,171,252,.6)');cx.fillStyle=g;cx.beginPath();cx.moveTo(-14,-H);cx.lineTo(14,-H);cx.lineTo(W*.85,0);cx.lineTo(-W*.85,0);cx.closePath();cx.fill();
  // las dos hojas del telón
  for(const s of [-1,1]){const an=lerp(W,W*.27,ap);cx.save();cx.scale(s,1);const n=5;for(let i=0;i<n;i++){const a=W-an*(i+1)/n,w=an/n,q=cx.createLinearGradient(a,0,a+w,0);q.addColorStop(0,'#7f1d1d');q.addColorStop(.45,'#ef4444');q.addColorStop(1,'#991b1b');cx.fillStyle=q;cx.beginPath();cx.moveTo(a,-H);cx.lineTo(a+w+.6,-H);cx.lineTo(a+w+.6,-3+Math.sin(T*6+i)*2);cx.quadraticCurveTo(a+w/2,5+Math.sin(T*6+i)*2,a,-3+Math.sin(T*6+i+1)*2);cx.closePath();cx.fill()}cx.restore()}
  // bambalina con flecos dorados
  cx.fillStyle='#b91c1c';cx.strokeStyle='#450a0a';cx.lineWidth=2;cx.beginPath();cx.moveTo(-W-7,-H-9);cx.lineTo(W+7,-H-9);cx.lineTo(W+7,-H+10);for(let i=5;i>=0;i--){const a=-W-7+(W*2+14)/6*i,b=(W*2+14)/6;cx.quadraticCurveTo(a+b/2,-H+28,a,-H+10)}cx.closePath();cx.fill();cx.stroke();cx.strokeStyle='#facc15';cx.lineWidth=3;cx.beginPath();cx.moveTo(W+7,-H+10);for(let i=5;i>=0;i--){const a=-W-7+(W*2+14)/6*i,b=(W*2+14)/6;cx.quadraticCurveTo(a+b/2,-H+28,a,-H+10)}cx.stroke();cx.restore();
  if(ap>0){cx.save();cx.globalAlpha=.8*f*ap;cx.fillStyle='#fef3c7';cx.beginPath();cx.ellipse(e.x,e.y+6,50,21,0,0,7);cx.fill();cx.restore()}
  if(e.t>ABRE)flechaRepMitad(e,false)},
 edraw(e){const f=clamp01((DUR-e.t)/.3),k=clamp01((e.t-CAE)/.15);
  // candilejas
  if(k>0)for(let i=0;i<7;i++){const x=e.x-54+i*18,y=e.y+24-Math.abs(i-3)*1.6,on=(Math.floor(T*7)+i)%2;cx.save();cx.globalAlpha=k*f;cx.fillStyle=on?'#fef08a':'#ca8a04';cx.strokeStyle='#713f12';cx.lineWidth=1.5;cx.beginPath();cx.arc(x,y,4.4,0,7);cx.fill();cx.stroke();cx.restore();if(on)glow(x,y,13,'#fde047',.7*k*f)}
  if(e.t>ABRE)flechaRepMitad(e,true)}
};
// Dos flechas de «repetir» girando: la que pasa por detrás se pinta bajo el Pokémon
function flechaRepMitad(e,del){const f=clamp01((e.t-ABRE)/.15)*clamp01((DUR-e.t)/.3);for(let i=0;i<2;i++){const an=(T*5.4+i*PI)%(PI*2),m=(an+1.1)%(PI*2);if((Math.sin(m)>=0)!==del)continue;flechaRep(e.x,e.y-26,47,19,an,i?'#facc15':'#e879f9',f,6)}}
})();
