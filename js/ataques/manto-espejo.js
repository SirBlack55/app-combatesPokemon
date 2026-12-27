// Manto Espejo (mirror-coat) — como en los juegos y el anime (Wobbuffet, Milotic): el Pokémon se cubre de rombos de espejo irisados que giran a
// su alrededor mientras está en guardia; si le llega un golpe especial, los espejos se encaran y lo devuelven en un rayo de colores
// (el daño de vuelta lo pone el motor).
(()=>{
const DUR=.95,N=10,IRIS=['#f0abfc','#67e8f9','#fde68a','#a5b4fc','#f9a8d4'];
function rombo(x,y,s,f,c,a,br){if(a<=0||s<1)return;cx.save();cx.translate(x,y);cx.scale(Math.max(.16,Math.abs(f)),1);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.fillStyle=c;cx.strokeStyle='#4c1d95';cx.lineWidth=2.2;cx.beginPath();cx.moveTo(0,-s*1.35);cx.lineTo(s*.85,0);cx.lineTo(0,s*1.35);cx.lineTo(-s*.85,0);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#fff';cx.globalAlpha*=br?1:.8;cx.beginPath();cx.moveTo(0,-s*1.1);cx.lineTo(br?s*.6:s*.1,0);cx.lineTo(0,br?s*1.1:s*.2);cx.lineTo(-s*.62,0);cx.closePath();cx.fill();cx.restore()}
CUSTOM['mirror-coat']={
 mv:{cu:'mirror-coat'},
 fallback:()=>({n:'Manto Espejo',key:'mirror-coat',p:0,cd:14,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{c:{k:'contra',cat:'spe',m:2,t:2},d:'Devuelve x2 el daño especial recibido (2 s)'},acc:0,cu:'mirror-coat'}),
 visual(m){m.sc={id:'mirror-coat',t:0};nuevaFx('mirror-coat',m,null,{life:DUR,x:m.x,y:m.y});for(const q of ents)if(q.cu==='_manto'&&q.o===m)q.life=0;nuevaFx('_manto',m,null,{deco:true,life:9,x:m.x,y:m.y,cn:m.cnt})},
 start(){},
 run(m,dt,s){m.sqz=s.t<.35?-.1*Math.sin(s.t/.35*PI):0;const f=s.t>=.45||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;if(e.t<.4){const a=R(0,7);pt({x:e.x+Math.cos(a)*76,y:e.y-34+Math.sin(a)*62,vx:-Math.cos(a)*170,vy:-Math.sin(a)*140,l:.32,c:IRIS[Math.floor(R(0,5))],s:R(3,4.5),sh:'d',g:1})}if(e.t>=.42&&!e.ok){e.ok=1;const C=cen(o);destello(C.x,C.y,'#fdf4ff',54);onda(C.x,C.y,'#c084fc',95);luz(o.x,o.y,'#c084fc',160,.5)}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.3);aura(e.x,e.y+6,62*k,28*k,'#581c87',.6);if(e.ok){const u=(e.t-.42)/.5;if(u<1)elipse(e.x,e.y+6,28+suave(u)*80,'#f0abfc',1-u,6*(1-u)+1,.42)}},
 edraw(e){const o=e.o;if(!o.dead)copiaSprite(o,o.x,o.y,.55*Math.sin(clamp01(e.t/DUR)*PI),'brightness(1.8) hue-rotate('+((T*300)%360|0)+'deg)')}
};
CUSTOM['_manto']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){const o=e.o;e.t+=dt;if(e.fin!=null){e.fin-=dt;e.life=Math.max(0,e.fin);return}e.life=9;const c=o.cnt;if(c&&c===e.cn){e.x=o.x;e.y=o.y-(o.z||0);e.ul=c.l;return}
  if(e.ul>.05&&!o.dead&&e.cn&&e.t>.05){e.fin=.6;e.dev=1;const t=o.tg;e.A={x:e.x,y:e.y-34};e.B=t?cen(t):{x:e.x+200,y:e.y-34};shk=Math.max(shk,12);destello(e.A.x,e.A.y,'#fff',74);destello(e.B.x,e.B.y,'#fdf4ff',64);onda(e.B.x,e.B.y,'#c084fc',110);for(let i=0;i<24;i++){const a=R(0,7);pt({x:e.B.x,y:e.B.y,vx:Math.cos(a)*R(80,280),vy:Math.sin(a)*R(80,240),l:R(.3,.6),c:IRIS[i%5],s:R(3,5),sh:'d',r:a,vr:7,g:1})}}else e.fin=.25},
 rombos(e,del){const k=suave(e.t/.35)*(e.fin!=null?clamp01(e.fin/.25):1);for(let i=0;i<N;i++){const b=i/N*PI*2+T*2.1,z=Math.sin(b);if((z>=0)!==del)continue;const r=lerp(96,46,suave(e.t/.35)),h=(i%2?16:-16);rombo(e.x+Math.cos(b)*r,e.y-36+z*15+h,11*k+1,z*.8+(z>0?.2:-.2),IRIS[(i+Math.floor(T*4))%5],k*(del?.95:.6),Math.sin(T*7+i*2.2)>.75)}},
 esuelo(e){this.rombos(e,false)},
 edraw(e){this.rombos(e,true);if(e.dev&&e.A){const f=clamp01(e.fin/.45),dx=e.B.x-e.A.x,dy=e.B.y-e.A.y,L=Math.hypot(dx,dy)||1;cx.save();cx.lineCap='round';for(let i=0;i<5;i++){const q=(i-2)*7*f;cx.globalAlpha=f*.95;cx.strokeStyle=IRIS[i];cx.lineWidth=8*f;cx.beginPath();cx.moveTo(e.A.x-dy/L*q,e.A.y+dx/L*q);cx.lineTo(e.B.x-dy/L*q*.4,e.B.y+dx/L*q*.4);cx.stroke()}cx.strokeStyle='#fff';cx.lineWidth=9*f;cx.beginPath();cx.moveTo(e.A.x,e.A.y);cx.lineTo(e.B.x,e.B.y);cx.stroke();cx.restore();estrella4(e.B.x,e.B.y,74*f,'#fff',f,T*4);estrella4(e.A.x,e.A.y,58*f,'#fdf4ff',f,0)}}};
})();
