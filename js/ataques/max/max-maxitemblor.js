// Maxitemblor (tierra) · El suelo se abre bajo el rival y salen columnas de tierra. Efecto: +1 Def. Esp. propia.
MAX_A.ground={dur:1.55,golpe:.95,flash:'#fde68a',
 init(e){e.col=Array.from({length:7},(_,i)=>({a:i/7*PI*2,d:R(40,90),h:R(70,140)}))},
 draw(e){maxInicio(e,'#d97706');const t=e.t;if(t<.55||t>1.4)return;const u=Math.min(1,(t-.55)/.25),a=t>1.15?Math.max(0,(1.4-t)/.25):1;
  cx.globalAlpha=a;cx.strokeStyle='#451a03';cx.lineWidth=4;for(let i=0;i<8;i++){const an=i/8*PI*2;cx.beginPath();cx.moveTo(e.X,e.Y+40);cx.lineTo(e.X+Math.cos(an)*140*u,e.Y+40+Math.sin(an)*50*u);cx.stroke()}
  for(const c of e.col){const x=e.X+Math.cos(c.a)*c.d,y=e.Y+40+Math.sin(c.a)*c.d*.35,h=c.h*Math.min(1,(t-.7)/.2);if(h<=0)continue;cx.fillStyle='#92400e';cx.fillRect(x-14,y-h,28,h);cx.fillStyle='#b45309';cx.fillRect(x-14,y-h,10,h)}},
 impacto(e){blast(e.X,e.Y+20,'#d97706',230,60);ring(e.X,e.Y+40,'#92400e',280,1,14);imp(e.X,e.Y,'ground',5);shk=Math.max(shk,24);
  for(let i=0;i<30;i++)zP(e.X+R(-60,60),e.Y+40,R(-300,300),R(-380,-80),R(.6,1.1),['#92400e','#b45309','#78350f'][i%3],R(5,10),{gy:700})}};
maxRegistra('ground');
