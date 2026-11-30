// Pikachu · Un rayo gigantesco cae del cielo sobre el rival (lo paraliza).
// Movimiento G-Max (g-max-volt-crash). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-volt-crash']={t:'elec',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#facc15');const t=e.t,a=gFase(t,.65,1.25,.05);if(!a)return;cx.lineCap='round';
  for(const[w,c]of[[46,'rgba(250,204,21,.45)'],[22,'#fde047'],[8,'#fff']]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=w;zRayo(e.X+R(-10,10),-40,e.X,e.Y,9,20)}
  cx.globalAlpha=.4*a;cx.fillStyle='#fef9c3';cx.fillRect(-2000,-2000,6000,6000)},
 impacto(e){blast(e.X,e.Y,'#facc15',260,70);ring(e.X,e.Y+30,'#fde047',280,.9,12);imp(e.X,e.Y,'elec',5);shk=Math.max(shk,24)}};
gmaxRegistra('g-max-volt-crash');
