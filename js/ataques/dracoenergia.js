// Dracoenergía (dragon-energy) — como en Las Nieves de la Corona (Regidrago): el Pokémon transforma su fuerza vital en
// una cabeza de dragón de energía que se forma delante de él, ruge abriendo las fauces y escupe un torrente de energía
// dracónica: tres serpientes de luz trenzadas que se abren en abanico (cuanta más vida tiene más pega y, en 2v2, da a los
// dos rivales: lo pone el motor). No persigue al rival. Choca como rayo.
(()=>{
const CARGA=.75,LLEGA=.12,CORTA=1.55,DUR=2;
function base(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*30,y:d.A.y+d.uy*18-8,d}}
// Cabeza de dragón de perfil mirando a +x. ab = apertura de la boca (0-1)
function cabeza(x,y,an,s,ab,a){if(a<=0||s<=.02)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.scale(s,s*(Math.cos(an)<0?-1:1));cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.strokeStyle='#450a0a';cx.lineWidth=3;
 const G=cx.createLinearGradient(-40,-40,40,30);G.addColorStop(0,'#fca5a5');G.addColorStop(.4,'#dc2626');G.addColorStop(1,'#7f1d1d');
 // cuernos y crin
 cx.fillStyle='#fde68a';for(const [q,l] of [[-.55,50],[-.15,42]]){cx.save();cx.translate(-20,-18);cx.rotate(PI+.45+q*.8);cx.beginPath();cx.moveTo(0,-7);cx.quadraticCurveTo(l*.6,-8,l,7);cx.quadraticCurveTo(l*.5,6,0,7);cx.closePath();cx.fill();cx.stroke();cx.restore()}
 cx.fillStyle='#f97316';for(let i=0;i<4;i++){const f=Math.sin(T*16+i*1.7)*4;cx.beginPath();cx.moveTo(-22,-14+i*11);cx.lineTo(-54-(i%2)*10,-12+i*13+f);cx.lineTo(-22,-2+i*11);cx.closePath();cx.fill();cx.stroke()}
 // mandíbula
 cx.save();cx.translate(-10,10);cx.rotate(ab*.62);cx.fillStyle=G;cx.beginPath();cx.moveTo(-12,-6);cx.lineTo(44,-2);cx.quadraticCurveTo(50,4,42,9);cx.lineTo(4,18);cx.quadraticCurveTo(-14,16,-12,-6);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#fff';for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(12+i*8,-2);cx.lineTo(16+i*8,-11);cx.lineTo(20+i*8,-2);cx.closePath();cx.fill()}cx.restore();
 // cráneo y hocico
 cx.save();cx.translate(-10,4);cx.rotate(-ab*.38);cx.fillStyle=G;cx.beginPath();cx.moveTo(-16,8);cx.quadraticCurveTo(-24,-26,6,-30);cx.quadraticCurveTo(20,-28,30,-17);cx.lineTo(54,-13);cx.quadraticCurveTo(62,-8,56,2);cx.lineTo(8,4);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='#fff';for(let i=0;i<5;i++){cx.beginPath();cx.moveTo(16+i*8,2);cx.lineTo(20+i*8,12);cx.lineTo(24+i*8,1);cx.closePath();cx.fill()}
 cx.fillStyle='#fef08a';cx.beginPath();cx.moveTo(8,-19);cx.lineTo(24,-13);cx.lineTo(10,-10);cx.closePath();cx.fill();cx.lineWidth=2;cx.stroke();cx.fillStyle='#450a0a';cx.beginPath();cx.arc(50,-7,2.4,0,7);cx.fill();cx.restore();cx.restore()}
CUSTOM['dragon-energy']={
 mv:{cu:'dragon-energy',r:300,p:150,c:1},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Dracoenergía',key:'dragon-energy',p:150,cd:8.4,c:1,r:300,u:0,t:'dragon',cat:'spe',acc:100,sty:'beam',fx:{k:'pot',f:'psAtq',p:150},cu:'dragon-energy'}),
 start(m,tg,p){m.sc={id:'dragon-energy',t:0};nuevaFx('dragon-energy',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg&&t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*9);m.flash=t<.4&&Math.floor(t*18)%3===0?.04:0;m.sqz=t<CARGA?.25*t/CARGA:t<CORTA?.1:0;if(t>CARGA&&t<CORTA)m.x-=Math.cos(m.a)*12*dt;return t>=CORTA+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(e.t>=CARGA)fijaRayo(e,70);const B=base(e);e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA){const C=cen(o);for(let i=0;i<2;i++){const a=R(0,7);pt({x:C.x+Math.cos(a)*26,y:C.y+Math.sin(a)*30,vx:(B.x-C.x)*3+R(-30,30),vy:(B.y-C.y)*3+R(-60,0),l:.4,c:i?'#fca5a5':'#22d3ee',s:R(3,5),g:1})}
   if(e.t>.45&&!e.ru){e.ru=1;onda(B.x,B.y,'#f87171',120);shk=Math.max(shk,9)}return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,13);destello(B.x+B.d.ux*30,B.y+B.d.uy*30,'#fff',84)}
  if(e.t<CORTA){shk=Math.max(shk,5);const k=clamp01((e.t-CARGA)/LLEGA);if(!e.ok&&rayoToca(e,B,k,t,48)){e.ok=1;golpe(t,o,e.p);t.flash=.16;const C=cen(t);imp(C.x,C.y,'dragon',1.9);shk=Math.max(shk,16)}
   if(e.ok&&!t.dead&&rayoToca(e,B,k,t,56))t.x+=Math.sin(T*90)*1.2;const s=Math.random(),w=16+s*30;if(k>=1)pt({x:lerp(B.x,B.d.B.x,s)+B.d.nx*R(-w,w),y:lerp(B.y,B.d.B.y,s)+B.d.ny*R(-w,w),vx:B.d.ux*260+R(-40,40),vy:B.d.uy*260+R(-60,20),l:.4,c:['#67e8f9','#fca5a5','#fde047'][Math.floor(R(0,3))],s:R(3,5),g:1})}},
 esuelo(e){const k=clamp01(e.t/.3)*clamp01((CORTA+.2-e.t)/.3);if(k<=0||e.o.dead)return;aura(e.o.x,e.o.y+5,70,28,'#b91c1c',.55*k);cx.save();cx.globalAlpha=k*.9;cx.strokeStyle='#fca5a5';cx.lineWidth=2.4;for(let i=0;i<3;i++){const an=T*4+i*2.1;cx.beginPath();cx.ellipse(e.o.x,e.o.y+5,56,22,0,an,an+1.2);cx.stroke()}cx.restore()},
 edraw(e){const o=e.o,t=e.tg;if(!t||o.dead)return;const B=base(e),d=B.d,an=Math.atan2(d.uy,d.ux),f=e.t<CORTA?1:clamp01(1-(e.t-CORTA)/.3),hx=B.x+d.ux*14,hy=B.y+d.uy*10;
  if(e.t>=CARGA&&f>0){const k=clamp01((e.t-CARGA)/LLEGA),mx=B.x+d.ux*42,my=B.y+d.uy*38+3,fx=lerp(mx,d.B.x,k),fy=lerp(my,d.B.y,k),N=30,W1=46*f;
   // cono del aliento
   cx.save();for(const [q,c,al] of [[1.15,'#7f1d1d',.45],[.92,'#dc2626',.65],[.6,'#fb923c',.75],[.3,'#fff7ed',.95]]){cx.globalAlpha=al*f;cx.fillStyle=c;cx.beginPath();for(let i=0;i<=N;i++){const s=i/N,w=lerp(9,W1,Math.pow(s,.7))*q*(1+.1*Math.sin(s*20-T*40));cx.lineTo(lerp(mx,fx,s)+d.nx*w,lerp(my,fy,s)+d.ny*w)}for(let i=N;i>=0;i--){const s=i/N,w=lerp(9,W1,Math.pow(s,.7))*q*(1+.1*Math.sin(s*20-T*40+2));cx.lineTo(lerp(mx,fx,s)-d.nx*w,lerp(my,fy,s)-d.ny*w)}cx.closePath();cx.fill()}
   // tres serpientes trenzadas
   cx.lineCap='round';cx.lineJoin='round';for(let j=0;j<3;j++){const c=['#22d3ee','#fde047','#f472b6'][j],P=[];for(let i=0;i<=N;i++){const s=i/N,q=Math.sin(s*9-T*22+j*2.09)*lerp(6,W1*.95,Math.pow(s,.8));P.push([lerp(mx,fx,s)+d.nx*q,lerp(my,fy,s)+d.ny*q])}for(const [lw,col] of [[9,'rgba(69,10,10,.6)'],[6,c],[2,'#fff']]){cx.globalAlpha=f;cx.strokeStyle=col;cx.lineWidth=lw;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke()}}
   cx.restore();aura(fx,fy,58*f,54*f,'#ef4444',.6*k*f);glow(fx,fy,40*f,'#fecaca',.7*k*f);if(e.ok)estrella4(fx,fy,60*f,'#fff',f,T*5);glow(mx,my,24*f,'#ffedd5',f)}
  const s=suave(e.t/.45),ab=e.t<.42?0:e.t<.58?suave((e.t-.42)/.16):e.t<CARGA?lerp(1,.45,suave((e.t-.58)/.17)):1;aura(hx,hy,60*s,54*s,'#ef4444',.45*f);cabeza(hx-(e.t<CARGA?d.ux*8*s:0),hy,an,.98*s,ab+(e.t>CARGA?.06*Math.sin(T*50):0),f*.96)}
};
})();
