// Movimiento Z exclusivo · Incineroar · Hiper Plancha Oscura (malicious-moonsault): aparece un ring de lucha, salta desde las cuerdas y cae en plancha
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['malicious-moonsault']={t:'dark',dur:2,golpe:1.3,flash:'#fecaca',
 run(m,dt,s){const tg=s.tg;if(!s.d0){s.d0=1;s.x0=m.x;s.y0=m.y}
  if(s.t<.5){const u=zSuave(s.t/.5);m.x=zMez(s.x0,tg.x-110,u);m.y=zMez(s.y0,tg.y-60,u);m.z=60*u;return}   // sube a la esquina del ring
  if(s.t<1.3){const u=(s.t-.5)/.8;m.x=zMez(tg.x-110,tg.x,u);m.y=zMez(tg.y-60,tg.y-4,u);m.z=60+200*Math.sin(u*PI)*(1-u*.3)-60*u;m.tilt=u*PI*2}
  else{m.z=0;m.tilt=0}},
 draw(e){const t=e.t,fin=t>1.7?Math.max(0,(2-t)/.3):1,a=Math.min(1,t/.35)*fin,X=e.X,Y=e.Y+40,S=120;
  cx.globalAlpha=.35*a;cx.fillStyle='#1c1917';cx.fillRect(X-S,Y-S*.6,S*2,S*1.2);   // lona
  cx.globalAlpha=a;for(let k=0;k<3;k++){cx.strokeStyle=k%2?'#fde047':'#dc2626';cx.lineWidth=3;cx.strokeRect(X-S-k*4,Y-S*.6-k*10-k*4,S*2+k*8,S*1.2+k*8)}   // cuerdas
  cx.fillStyle='#78716c';for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]]){cx.fillRect(X+sx*(S+6)-5,Y+sy*S*.6-34,10,40)}
  if(t>.5&&t<1.3){const o=e.o;cx.globalAlpha=.5;cx.fillStyle='#f97316';for(let i=0;i<5;i++){cx.beginPath();cx.arc(o.x+R(-16,16),o.y-30-(o.z||0)+R(-16,16),R(4,9),0,7);cx.fill()}}},
 impacto(e){blast(e.X,e.Y+20,'#ef4444',230,60);ring(e.X,e.Y+40,'#1c1917',250,.9,14);ring(e.X,e.Y+40,'#f97316',200,.6,8);imp(e.X,e.Y,'dark',4.5);imp(e.X,e.Y,'fire',2)}};
zRegistraX('malicious-moonsault');
