// Sandaconda · Un remolino de arena gigante atrapa al rival (lo deja atrapado y le hace daño).
// Movimiento G-Max (g-max-sandblast). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-sandblast']={t:'ground',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#fbbf24');const t=e.t,a=gFase(t,.45,1.55,.2);if(!a)return;
  for(let i=0;i<16;i++){const h=i/16,y=e.Y+50-h*240,r=60+h*90,ph=t*10+i;cx.globalAlpha=.6*a;cx.strokeStyle=i%2?'#fde68a':'#b45309';cx.lineWidth=7-h*3;cx.beginPath();cx.ellipse(e.X,y,r,r*.3,0,ph,ph+3.6);cx.stroke()}},
 up(e){if(e.t>.5&&e.t<1.45)for(let i=0;i<2;i++){const an=R(0,7);zP(e.X+Math.cos(an)*100,e.Y+R(-150,40),-Math.sin(an)*200,R(-60,20),.5,['#fde68a','#b45309'][i],R(2,4))}},
 impacto(e){blast(e.X,e.Y,'#fbbf24',220,50);ring(e.X,e.Y+40,'#b45309',240,.9,10);imp(e.X,e.Y,'ground',5)}};
gmaxRegistra('g-max-sandblast');
