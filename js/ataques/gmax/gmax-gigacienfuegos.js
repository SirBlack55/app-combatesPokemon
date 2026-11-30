// Centiskorch · Un ciempiés de fuego gigante se enrosca alrededor del rival (lo deja atrapado y le hace daño).
// Movimiento G-Max (g-max-centiferno). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-centiferno']={t:'fire',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#f97316');const t=e.t,a=gFase(t,.45,1.55,.2);if(!a)return;
  for(let i=0;i<22;i++){const q=i/22,an=t*5-q*PI*3.2,r=140-q*60,x=e.X+Math.cos(an)*r,y=e.Y+10+Math.sin(an)*r*.45-q*40;cx.globalAlpha=a;cx.fillStyle=i===0?'#fde047':i%2?'#ea580c':'#dc2626';cx.beginPath();cx.arc(x,y,16-q*8,0,7);cx.fill();
   cx.fillStyle='#fde047';cx.beginPath();cx.moveTo(x-6,y-10);cx.quadraticCurveTo(x,y-28,x+6,y-10);cx.fill()}},
 impacto(e){blast(e.X,e.Y,'#f97316',230,60);ring(e.X,e.Y,'#dc2626',240,.9,12);imp(e.X,e.Y,'fire',5)}};
gmaxRegistra('g-max-centiferno');
