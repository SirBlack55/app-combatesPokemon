// Grimmsnarl · Una melena oscura gigante envuelve al rival y le da sueño (Bostezo 50 %).
// Movimiento G-Max (g-max-snooze). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-snooze']={t:'dark',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#a78bfa');const t=e.t,a=gFase(t,.45,1.55,.2);if(!a)return;const u=Math.min(1,(t-.45)/.4);
  for(let i=0;i<9;i++){const an=-PI+i/8*PI,L=150*u;cx.globalAlpha=a;cx.fillStyle=i%2?'#312e81':'#1e1b4b';cx.beginPath();cx.moveTo(e.X+Math.cos(an)*30,e.Y+Math.sin(an)*20);
   cx.quadraticCurveTo(e.X+Math.cos(an)*L*.6+Math.sin(t*4+i)*12,e.Y+Math.sin(an)*L*.4,e.X+Math.cos(an+.12)*L,e.Y+Math.sin(an+.12)*L*.7);cx.lineTo(e.X+Math.cos(an+.25)*30,e.Y+Math.sin(an+.25)*20);cx.fill()}
  cx.fillStyle='#ddd6fe';cx.font='bold 26px system-ui';for(let i=0;i<3;i++){cx.globalAlpha=a*(.5+.5*Math.sin(t*4+i));cx.fillText('Z',e.X+40+i*22,e.Y-70-i*24-((t*30)%20))}},
 impacto(e){blast(e.X,e.Y,'#4338ca',210,50);ring(e.X,e.Y,'#a78bfa',220,.8,8);imp(e.X,e.Y,'dark',5)}};
gmaxRegistra('g-max-snooze');
