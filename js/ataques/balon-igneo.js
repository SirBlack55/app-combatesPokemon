// Balón Ígneo (pyro-ball) — como en Espada y Escudo: el Pokémon hace botar una piedra a sus pies, que con cada toque se
// prende más, la levanta y le pega un patadón: sale un balón en llamas girando sobre sí mismo, con una espiral de fuego
// detrás, y revienta contra el rival en una corona de llamas que deja el suelo ardiendo (puede quemar: lo pone el motor).
// Proyectil (puede chocar).
(()=>{
const CARGA=.72,VEL=640;
// altura del balón durante los toques: dos botes cortos y uno alto
const bote=t=>{const B=[[0,.2,26],[.2,.42,44],[.42,CARGA,64]];for(const [a,b,h] of B)if(t<b)return Math.sin((t-a)/(b-a)*PI*(b===CARGA?.86:1))*h;return 20};
function balon(x,y,r,rot,k){ // k = 0 piedra, 1 en llamas
 cx.save();cx.translate(x,y);cx.rotate(rot);const g=cx.createRadialGradient(-r*.3,-r*.35,1,0,0,r);g.addColorStop(0,k>.5?'#fff7ed':'#e7e5e4');g.addColorStop(.55,k>.5?'#fb923c':'#a8a29e');g.addColorStop(1,k>.5?'#9a3412':'#44403c');
 cx.fillStyle=g;cx.strokeStyle='#431407';cx.lineWidth=1.6;cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();cx.stroke();
 cx.fillStyle='#431407';for(let i=0;i<5;i++){const a=i/5*PI*2;cx.beginPath();cx.arc(Math.cos(a)*r*.74,Math.sin(a)*r*.74,r*.21,0,7);cx.fill()}cx.beginPath();for(let i=0;i<5;i++){const a=i/5*PI*2+PI/5;cx.lineTo(Math.cos(a)*r*.34,Math.sin(a)*r*.34)}cx.closePath();cx.fill();cx.restore()}
function lengua(x,y,an,l,w,c,a){cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.beginPath();cx.moveTo(0,-w);cx.quadraticCurveTo(l*.5,-w*.9,l,0);cx.quadraticCurveTo(l*.5,w*.9,0,w);cx.closePath();cx.fill();cx.restore()}
CUSTOM['pyro-ball']={
 mv:{cu:'pyro-ball',r:280,tk:0,est:'distancia'},
 fallback:()=>({n:'Balón Ígneo',key:'pyro-ball',p:120,cd:5,c:1,r:280,u:0,tk:0,t:'fire',cat:'phy',acc:90,sty:'orb',cu:'pyro-ball',est:'distancia'}),
 start(m,tg,p){m.sc={id:'pyro-ball',t:0};nuevaFx('pyro-ball',m,tg,{life:4,p,dm:p.p,rot:0,x:m.x,y:m.y})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*12);
  m.z=t>.42&&t<CARGA+.12?Math.sin((t-.42)/(CARGA-.3)*PI)*24:0;m.sqz=t<.42?.12*Math.abs(Math.sin(t/.21*PI)):t<CARGA?-.1:.2*clamp01(1-(t-CARGA)/.2);
  m.tilt=t>CARGA-.12&&t<CARGA+.12?Math.sign(Math.cos(m.a)||1)*-.28:0;return t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=.9-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const k=e.t/CARGA;e.x=o.x+Math.cos(o.a)*26;e.y=o.y+Math.sin(o.a)*8-6-bote(e.t);e.rot+=dt*10;
   for(const [i,q] of [[0,.2],[1,.42]])if(e.t>=q&&!e['b'+i]){e['b'+i]=1;chispas(e.x,e.y,'#fb923c',6+i*6,160+i*80);luz(e.x,o.y,'#f97316',50+i*30,.3)}
   if(Math.random()<k)pt({x:e.x+R(-7,7),y:e.y+R(-6,6),vx:R(-15,15),vy:-R(50,110),l:.35,c:Math.random()<.5?'#fde047':'#f97316',s:R(3,5),g:1});return}
  if(!e.sale){e.sale=1;const A=cen(o);e.x=o.x+Math.cos(o.a)*28;e.y=A.y+8;e.a=t?Math.atan2(cen(t).y-e.y,cen(t).x-e.x):o.a;e.kx=e.x;e.ky=e.y;shk=Math.max(shk,8);destello(e.x,e.y,'#fde047',56);chispas(e.x,e.y,'#fb923c',16,360)}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*4)}
  e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.rot+=dt*24;e.bola={x:e.x,y:e.y+34};
  for(let i=0;i<2;i++){const f=T*34+i*PI;pt({x:e.x-Math.sin(e.a)*Math.sin(f)*18-Math.cos(e.a)*10,y:e.y+Math.cos(e.a)*Math.sin(f)*18-Math.sin(e.a)*10,vx:-Math.cos(e.a)*60,vy:-Math.sin(e.a)*60-20,l:.4,c:i?'#ea580c':'#fbbf24',s:R(5,8)})}
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<28){e.bola=null;e.boom=0;e.x=C.x;e.y=C.y;const gx=t.x,gy=t.y;golpe(t,o,e.p,e.dm);t.flash=.14;shk=Math.max(shk,16);imp(C.x,C.y,'fire',1.8);luz(gx,gy,'#f97316',200,.7);escombros(gx,gy,'#7c2d12',9,300);humo(gx,gy-20,'#44403c',5,20);rastroFuego(o,gx,gy+4,gx,gy+4,{w:30,dura:5});return}}
  if(e.t>3||e.x<-60||e.x>AW+60||e.y<-90||e.y>AH+60)e.life=0},
 esuelo(e){if(e.boom==null&&e.x!=null)sombra(e.x,e.t<CARGA?e.o.y+5:e.y+38,9,.28)},
 edraw(e){if(e.boom!=null){const u=e.boom/.9;if(u>=1)return;const q=suave(u*2.4);
   for(let i=0;i<14;i++){const an=i/14*PI*2+e.rot,l=(46+(i%3)*18)*q*1.25;lengua(e.x+Math.cos(an)*q*22,e.y+Math.sin(an)*q*18,an,l,14*(1-u*.7),i%2?'#ea580c':'#dc2626',.9*(1-u*u));lengua(e.x+Math.cos(an)*q*16,e.y+Math.sin(an)*q*13,an,l*.62,8*(1-u*.7),'#fde047',1-u*1.3)}
   aura(e.x,e.y,46*(1-u)+20,42*(1-u)+18,'#fb923c',.8*(1-u));glow(e.x,e.y,40*(1-u*1.4),'#fef3c7',1-u*1.6);elipse(e.x,e.y+34,30+q*92,'#fb923c',1-u,8*(1-u)+1,.42);return}
  const k=e.t<CARGA?clamp01(e.t/CARGA):1,vuela=e.t>=CARGA,r=11+k*4;
  if(vuela){for(let i=0;i<3;i++)lengua(e.x,e.y,e.a+PI+Math.sin(T*30+i*2)*.12,[74,54,32][i],[17,12,7][i],['#dc2626','#f97316','#fde047'][i],.85)}
  else if(k>.15)for(let i=0;i<3;i++)lengua(e.x,e.y,-PI/2+Math.sin(T*18+i*2)*.2,(40-i*11)*k,(14-i*4)*k,['#dc2626','#f97316','#fde047'][i],.9);
  aura(e.x,e.y,r*2.1*k,r*2.1*k,'#f97316',.6*k);balon(e.x,e.y,r,e.rot,k);
  if(vuela&&e.kx!=null&&e.t<CARGA+.22){const u=(e.t-CARGA)/.22;for(let i=0;i<3;i++)mediaLuna(e.kx,e.ky-8,e.a,34+i*5+u*16,12-i*3,['#ea580c','#fbbf24','#fff'][i],(1-u)*.9)}}
};
})();
