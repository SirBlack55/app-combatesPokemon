// Infortunio (hex) — como en los juegos: bajo el rival aparece un círculo de maldición morado con runas que gira; de él
// suben llamas fantasmales y jirones de sombra que se enroscan alrededor del rival y estallan en una llamarada espectral.
// Si el rival tiene un problema de estado, la maldición es mucho más fuerte (el motor dobla el daño) y se nota: el círculo
// es mayor y salen calaveras de humo.
(()=>{
const SUBE=.42,DUR=1.6;
CUSTOM['hex']={
 mv:{cu:'hex'},
 fallback:()=>({n:'Infortunio',key:'hex',p:65,cd:3.4,c:1,r:260,u:0,t:'ghost',cat:'spe',acc:100,sty:'orb',cu:'hex'}),
 start(m,tg,p){m.sc={id:'hex',t:0};nuevaFx('hex',m,tg,{life:DUR,p,fuerte:!!(tg.ail&&tg.ail.k)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=.1+.05*Math.sin(s.t*20);return s.t>=SUBE+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(t.dead&&!e.ok)){e.life=0;return}if(o.dead&&!e.ok){e.life=0;return}
  e.x=t.x;e.y=t.y;const C=cen(t);
  if(e.t<SUBE+.3&&Math.random()<.9){const a=R(0,7),r=R(14,36);pt({x:t.x+Math.cos(a)*r,y:t.y+2+Math.sin(a)*r*.4,vx:R(-15,15),vy:-R(60,150),l:R(.4,.8),c:['#7c3aed','#c4b5fd','#4c1d95'][Math.floor(R(0,3))],s:R(3,7),g:Math.random()<.4?1:0})}
  if(e.t>=SUBE&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.12;shk=Math.max(shk,e.fuerte?12:8);imp(C.x,C.y,'ghost',e.fuerte?1.8:1.3);destello(C.x,C.y,'#ede9fe',e.fuerte?70:48)}},
 esuelo(e){const k=suave(e.t/.25)*(e.t<SUBE+.6?1:clamp01(1-(e.t-SUBE-.6)/.4)),R0=(e.fuerte?58:44)*k;if(R0<=1)return;
  aura(e.x,e.y+2,R0*1.6,R0*.7,'#4c1d95',.5*k);cx.save();cx.translate(e.x,e.y+2);cx.scale(1,.42);cx.rotate(T*1.5);cx.globalAlpha=k;cx.lineCap='round';
  cx.strokeStyle='#a78bfa';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,R0,0,7);cx.stroke();cx.beginPath();cx.arc(0,0,R0*.72,0,7);cx.stroke();
  cx.strokeStyle='#ddd6fe';cx.lineWidth=2;for(let i=0;i<5;i++){const a=i/5*PI*2,b=a+PI*4/5;cx.beginPath();cx.moveTo(Math.cos(a)*R0*.72,Math.sin(a)*R0*.72);cx.lineTo(Math.cos(b)*R0*.72,Math.sin(b)*R0*.72);cx.stroke()}
  cx.fillStyle='#c4b5fd';for(let i=0;i<10;i++){const a=i/10*PI*2;cx.save();cx.translate(Math.cos(a)*R0*.86,Math.sin(a)*R0*.86);cx.rotate(a);cx.fillRect(-2,-4,4,8);cx.restore()}cx.restore()},
 edraw(e){const t=e.tg;if(!t)return;const C=cen(t);
  // jirones de sombra que se enroscan alrededor del rival
  if(e.t<SUBE+.15){const k=clamp01(e.t/SUBE);cx.save();cx.lineCap='round';for(let j=0;j<3;j++){cx.strokeStyle=j%2?'#c4b5fd':'#6d28d9';cx.lineWidth=5-j;cx.globalAlpha=.85;cx.beginPath();
    for(let i=0;i<=24;i++){const u=i/24*k,an=u*PI*4+j*2.1+T*4,r=30-u*8;cx.lineTo(C.x+Math.cos(an)*r,t.y-u*70+Math.sin(an)*r*.35)}cx.stroke()}cx.restore()}
  // llamarada espectral
  if(e.ok){const u=(e.t-SUBE)/.6;if(u<1){aura(C.x,C.y-10,40+u*30,60+u*40,'#6d28d9',.6*(1-u));for(let i=0;i<5;i++){const x=C.x+(i-2)*12,h=(50+Math.sin(i*1.7)*16)*(1-u*.4);
     cx.save();cx.globalAlpha=(1-u)*.9;const G=cx.createLinearGradient(0,C.y+20-h,0,C.y+20);G.addColorStop(0,'rgba(221,214,254,0)');G.addColorStop(.4,'#a78bfa');G.addColorStop(1,'#4c1d95');cx.fillStyle=G;
     cx.beginPath();cx.moveTo(x-9,C.y+20);cx.quadraticCurveTo(x-10,C.y+20-h*.5,x+Math.sin(T*12+i)*5,C.y+20-h);cx.quadraticCurveTo(x+10,C.y+20-h*.5,x+9,C.y+20);cx.closePath();cx.fill();cx.restore()}}
   // con estado alterado: calavera de humo que sube
   if(e.fuerte){const q=(e.t-SUBE)/.9;if(q<1){const x=C.x,y=C.y-50-q*40;cx.save();cx.globalAlpha=(1-q)*.85;cx.fillStyle='#ddd6fe';cx.beginPath();cx.arc(x,y,13,0,7);cx.fill();cx.fillRect(x-7,y+6,14,8);cx.fillStyle='#2e1065';cx.beginPath();cx.arc(x-5,y-1,3.5,0,7);cx.arc(x+5,y-1,3.5,0,7);cx.fill();cx.restore()}}}}
};
})();
