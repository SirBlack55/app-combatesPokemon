// Venusaur · Lianas gigantes azotan al rival una y otra vez (daño continuo a los que no son Planta).
// Movimiento G-Max (g-max-vine-lash). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-vine-lash']={t:'leaf',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#4ade80');const t=e.t,a=gFase(t,.5,1.45);if(!a)return;cx.lineCap='round';
  for(let i=0;i<5;i++){const s=i%2?1:-1,an=Math.sin(t*9+i)*.9*s,ox=e.X+s*(90+i*12),oy=e.Y+40;cx.globalAlpha=a;cx.strokeStyle='#166534';cx.lineWidth=13;
   cx.beginPath();cx.moveTo(ox,oy);cx.quadraticCurveTo(ox,oy-150,e.X+Math.cos(an)*40,e.Y-20+Math.sin(an)*30);cx.stroke();cx.strokeStyle='#4ade80';cx.lineWidth=4;cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#4ade80',220,60);ring(e.X,e.Y+40,'#166534',240,.9,12);imp(e.X,e.Y,'leaf',5)}};
gmaxRegistra('g-max-vine-lash');
