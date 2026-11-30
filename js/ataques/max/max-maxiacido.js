// Maxiácido (veneno) · Un géiser de veneno brota bajo el rival. Efecto: +1 At. Esp. propio.
MAX_A.poison={dur:1.55,golpe:.95,flash:'#f5d0fe',
 draw(e){maxInicio(e,'#d946ef');const t=e.t;if(t<.6||t>1.4)return;const u=Math.min(1,(t-.6)/.3),a=t>1.15?Math.max(0,(1.4-t)/.25):1,H=260*u;
  const g=cx.createLinearGradient(0,e.Y+40-H,0,e.Y+40);g.addColorStop(0,'rgba(217,70,239,.2)');g.addColorStop(1,'rgba(126,34,206,.9)');cx.globalAlpha=a;cx.fillStyle=g;
  cx.beginPath();cx.moveTo(e.X-60,e.Y+40);cx.quadraticCurveTo(e.X-40,e.Y-H*.5,e.X-20+Math.sin(t*20)*8,e.Y+40-H);cx.lineTo(e.X+20+Math.sin(t*18)*8,e.Y+40-H);cx.quadraticCurveTo(e.X+40,e.Y-H*.5,e.X+60,e.Y+40);cx.fill();
  cx.fillStyle='#f0abfc';for(let i=0;i<6;i++){cx.beginPath();cx.arc(e.X+Math.sin(i*2+t*9)*40,e.Y+40-H*((i/6+t)%1),6+i%3*3,0,7);cx.fill()}},
 up(e){if(e.t>.7&&e.t<1.3)zP(e.X+R(-20,20),e.Y-150,R(-180,180),R(-200,-50),.7,['#a855f7','#e879f9'][Math.floor(R(0,2))],R(4,8),{gy:500})},
 impacto(e){blast(e.X,e.Y,'#a855f7',210,50);ring(e.X,e.Y+40,'#d946ef',220,.8,10);imp(e.X,e.Y,'poison',4.5)}};
maxRegistra('poison');
