// Movimiento Z exclusivo · Decidueye · Lluvia de Flechas Sombrías (sinister-arrow-raid): se eleva y dispara una lluvia de flechas de sombra
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['sinister-arrow-raid']={t:'ghost',dur:1.9,golpe:1.2,flash:'#ddd6fe',
 init(e){e.fl=Array.from({length:22},(_,i)=>({a:R(0,PI*2),d:R(160,260),t0:.45+i*.03}))},
 run(m,dt,s){m.z=zMez(0,110,s.t/.4);if(s.t>1.4)m.z=zMez(110,0,(s.t-1.4)/.3)},
 draw(e){const t=e.t,o=e.o,Ox=o.x,Oy=o.y-30-(o.z||0);
  if(t<1.3){cx.globalAlpha=.5*Math.min(1,t/.3);const g=cx.createRadialGradient(Ox,Oy,4,Ox,Oy,70);g.addColorStop(0,'#c4b5fd');g.addColorStop(1,'rgba(76,29,149,0)');cx.fillStyle=g;cx.beginPath();cx.arc(Ox,Oy,70,0,7);cx.fill()}
  cx.lineCap='round';for(const f of e.fl){const u=(t-f.t0)/.3;if(u<0||u>1)continue;const sx=e.X+Math.cos(f.a)*f.d,sy=e.Y+Math.sin(f.a)*f.d*.6-120,x=zMez(sx,e.X,u),y=zMez(sy,e.Y,u),an=Math.atan2(e.Y-sy,e.X-sx);
   cx.globalAlpha=.9;cx.strokeStyle='#4c1d95';cx.lineWidth=7;cx.beginPath();cx.moveTo(x-Math.cos(an)*40,y-Math.sin(an)*40);cx.lineTo(x,y);cx.stroke();
   cx.strokeStyle='#a78bfa';cx.lineWidth=2;cx.stroke();cx.fillStyle='#ede9fe';cx.beginPath();cx.moveTo(x+Math.cos(an)*10,y+Math.sin(an)*10);cx.lineTo(x+Math.cos(an+2.5)*8,y+Math.sin(an+2.5)*8);cx.lineTo(x+Math.cos(an-2.5)*8,y+Math.sin(an-2.5)*8);cx.fill()}
  if(t>1.0&&t<1.22){const u=(t-1)/.2,x=zMez(Ox,e.X,u),y=zMez(Oy,e.Y,u),an=Math.atan2(e.Y-Oy,e.X-Ox);   // la flecha final, enorme
   cx.globalAlpha=1;cx.strokeStyle='#2e1065';cx.lineWidth=16;cx.beginPath();cx.moveTo(x-Math.cos(an)*110,y-Math.sin(an)*110);cx.lineTo(x,y);cx.stroke();cx.strokeStyle='#c4b5fd';cx.lineWidth=5;cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#7c3aed',200,50);ring(e.X,e.Y,'#c4b5fd',220,.8,10);imp(e.X,e.Y,'ghost',4.5);
  for(let i=0;i<24;i++){const a=R(0,7),v=R(120,360);zP(e.X,e.Y,Math.cos(a)*v,Math.sin(a)*v,R(.5,1),i%2?'#4c1d95':'#a78bfa',R(5,9))}}};
zRegistraX('sinister-arrow-raid');
