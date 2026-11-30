// Movimiento Z exclusivo · Eevee · Novena Potencia (extreme-evoboost): sus ocho evoluciones le prestan su poder (+2 a Ataque, Defensa, At. Esp., Def. Esp. y Velocidad)
// Movimiento Z de estado: no golpea. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['extreme-evoboost']={t:'normal',dur:2,golpe:1.4,flash:'#fef3c7',
 init(e){e.col=['#3b82f6','#facc15','#f97316','#c084fc','#1e1b4b','#4ade80','#7dd3fc','#f9a8d4']},   // agua, eléctrico, fuego, psíquico, siniestro, planta, hielo, hada
 draw(e){const t=e.t,o=e.o,X=o.x,Y=o.y-34,fin=t>1.7?Math.max(0,(2-t)/.3):1;
  const r=t<.9?150:150*(1-zSuave((t-.9)/.5)),a=Math.min(1,t/.4)*fin;
  cx.globalAlpha=.4*a;cx.strokeStyle='#fef3c7';cx.lineWidth=2;cx.beginPath();cx.arc(X,Y,Math.max(4,r),0,7);cx.stroke();
  for(let i=0;i<8;i++){const an=t*2+i*PI/4,x=X+Math.cos(an)*r,y=Y+Math.sin(an)*r*.7,c=e.col[i];
   const g=cx.createRadialGradient(x,y,2,x,y,24);g.addColorStop(0,'#fff');g.addColorStop(.4,c);g.addColorStop(1,'rgba(0,0,0,0)');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.arc(x,y,24,0,7);cx.fill();
   if(t>.9&&t<1.4){cx.globalAlpha=.6*a;cx.strokeStyle=c;cx.lineWidth=4;cx.beginPath();cx.moveTo(x,y);cx.lineTo(X,Y);cx.stroke()}}
  if(t>1.35){const u=Math.min(1,(t-1.35)/.4);const g=cx.createRadialGradient(X,Y,4,X,Y,90);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(254,243,199,0)');cx.globalAlpha=(1-u)*fin;cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,90,0,7);cx.fill()}},
 impacto(e,g,o){ring(o.x,o.y-30,'#fff',160,.7,10);for(let i=0;i<8;i++)ring(o.x,o.y-30,e.col[i],60+i*14,.6,4);
  for(let i=0;i<32;i++){const a=R(0,7),v=R(100,300);zP(o.x,o.y-30,Math.cos(a)*v,Math.sin(a)*v,R(.5,1),e.col[i%8],R(3,7))}}};
zRegistraX('extreme-evoboost');
