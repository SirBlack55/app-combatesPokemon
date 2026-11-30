// Maxichorro (agua) · Un géiser gigante sale del suelo y lanza al rival hacia arriba. Efecto: lluvia.
MAX_A.water={dur:1.6,golpe:.95,flash:'#e0f2fe',
 run(m,dt,s){const g=s.tg;if(g&&s.t>.75&&s.t<1.35)g.z=Math.sin((s.t-.75)/.6*PI)*80},
 draw(e){maxInicio(e,'#38bdf8');const t=e.t;if(t<.55||t>1.45)return;const u=Math.min(1,(t-.55)/.22),a=t>1.2?Math.max(0,(1.45-t)/.25):1,H=320*u;
  const g=cx.createLinearGradient(e.X-70,0,e.X+70,0);g.addColorStop(0,'rgba(14,165,233,.3)');g.addColorStop(.5,'rgba(224,242,254,.95)');g.addColorStop(1,'rgba(14,165,233,.3)');
  cx.globalAlpha=a;cx.fillStyle=g;cx.fillRect(e.X-60+Math.sin(t*30)*3,e.Y+40-H,120,H);cx.fillStyle='#e0f2fe';cx.beginPath();cx.ellipse(e.X,e.Y+40-H,80,26,0,0,7);cx.fill()},
 up(e){if(e.t>.6&&e.t<1.35)for(let i=0;i<3;i++)zP(e.X+R(-60,60),e.Y-250,R(-260,260),R(-120,60),.8,['#7dd3fc','#e0f2fe','#38bdf8'][i],R(4,8),{gy:600})},
 impacto(e){blast(e.X,e.Y,'#38bdf8',230,60);ring(e.X,e.Y+40,'#0ea5e9',240,.9,10);imp(e.X,e.Y,'water',5)}};
maxRegistra('water');
