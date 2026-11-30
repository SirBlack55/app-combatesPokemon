// Maxilito (roca) · Rocas gigantes brotan del suelo alrededor del rival. Efecto: tormenta de arena.
MAX_A.rock={dur:1.55,golpe:.95,flash:'#fef3c7',
 init(e){e.ro=Array.from({length:6},(_,i)=>({a:i/6*PI*2+R(-.2,.2),h:R(90,150)}))},
 draw(e){maxInicio(e,'#d6c7a1');const t=e.t;if(t<.55||t>1.4)return;const a=t>1.15?Math.max(0,(1.4-t)/.25):1;
  e.ro.forEach((r,i)=>{const u=Math.min(1,(t-.55-i*.04)/.2);if(u<=0)return;const x=e.X+Math.cos(r.a)*70,y=e.Y+40+Math.sin(r.a)*26,h=r.h*u;
   cx.globalAlpha=a;cx.fillStyle='#78716c';cx.beginPath();cx.moveTo(x-26,y);cx.lineTo(x-14,y-h);cx.lineTo(x+8,y-h-12);cx.lineTo(x+26,y);cx.fill();cx.fillStyle='#a8a29e';cx.beginPath();cx.moveTo(x-14,y-h);cx.lineTo(x+8,y-h-12);cx.lineTo(x,y);cx.fill()})},
 impacto(e){blast(e.X,e.Y,'#a8a29e',220,60);ring(e.X,e.Y+40,'#78716c',260,.9,12);imp(e.X,e.Y,'rock',5);
  for(let i=0;i<26;i++)zP(e.X,e.Y,R(-380,380),R(-380,-40),R(.6,1.2),['#78716c','#a8a29e','#d6c7a1'][i%3],R(5,11),{gy:700,sh:'k',r:R(0,6),vr:6})}};
maxRegistra('rock');
