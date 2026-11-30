// Movimiento Z · VENENO · Diluvio Corrosivo: pantano tóxico y un géiser de ácido
// Tipo poison. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.poison={dur:1.6,golpe:1.0,flash:'#f5d0fe',
 up(e,dt){const t=e.t;if(t<1.3&&Math.random()<.8){const a=R(0,7),r=R(0,Math.min(90,t*120));zP(e.X+Math.cos(a)*r,e.Y+40+Math.sin(a)*r*.35,0,R(-90,-40),R(.4,.8),['#c084fc','#a855f7','#e9d5ff'][Math.floor(R(0,3))],R(3,7),{sh:'o'})}
  if(t>.85&&t<1.35)for(let i=0;i<3;i++)zP(e.X+R(-30,30),e.Y-R(60,150),R(-120,120),R(-60,40),R(.6,1),'#a855f7',R(3,6),{gy:500})},
 draw(e){const t=e.t,r=Math.min(1,t/.8)*95,fin=t>1.3?Math.max(0,(1.6-t)/.3):1;cx.globalAlpha=.7*fin;
  const g=cx.createRadialGradient(e.X,e.Y+40,4,e.X,e.Y+40,r||1);g.addColorStop(0,'rgba(126,34,206,.9)');g.addColorStop(.8,'rgba(168,85,247,.7)');g.addColorStop(1,'rgba(88,28,135,0)');
  cx.fillStyle=g;cx.beginPath();cx.ellipse(e.X,e.Y+40,r,r*.38,0,0,7);cx.fill();
  if(t>.8&&t<1.45){const u=Math.min(1,(t-.8)/.2),h=170*u,w=46+Math.sin(T*30)*6;cx.globalAlpha=.85*(t>1.25?(1.45-t)/.2:1);
   const c=cx.createLinearGradient(0,e.Y+40,0,e.Y+40-h);c.addColorStop(0,'rgba(126,34,206,.95)');c.addColorStop(1,'rgba(232,121,249,.2)');cx.fillStyle=c;
   cx.beginPath();cx.moveTo(e.X-w,e.Y+40);cx.quadraticCurveTo(e.X-w*.6,e.Y+40-h*.6,e.X-w*.3,e.Y+40-h);cx.lineTo(e.X+w*.3,e.Y+40-h);cx.quadraticCurveTo(e.X+w*.6,e.Y+40-h*.6,e.X+w,e.Y+40);cx.fill()}},
 impacto(e){imp(e.X,e.Y,'poison',3.5);ring(e.X,e.Y+40,'#a855f7',170,.8,8);blast(e.X,e.Y,'#e9d5ff',120)}};
zRegistra('poison');
