// Copperajah · Una lluvia de púas de acero se clava en el campo rival (trampa de Acero: daña al entrar).
// Movimiento G-Max (g-max-steelsurge). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-steelsurge']={t:'steel',dur:1.6,golpe:.95,flash:'#fff',
 init(e){e.p=Array.from({length:14},(_,i)=>({x:R(-160,160),y:R(-20,60),t0:.5+i*.035}))},
 draw(e){maxInicio(e,'#cbd5e1');const t=e.t;for(const p of e.p){const u=Math.min(1,(t-p.t0)/.25);if(u<=0)continue;const x=e.X+p.x,y=zMez(e.Y-300,e.Y+p.y,u);
  cx.globalAlpha=t>1.3?Math.max(0,(1.55-t)/.25):1;const g=cx.createLinearGradient(x-8,0,x+8,0);g.addColorStop(0,'#64748b');g.addColorStop(.5,'#f8fafc');g.addColorStop(1,'#475569');cx.fillStyle=g;
  cx.beginPath();cx.moveTo(x-9,y-34);cx.lineTo(x,y+4);cx.lineTo(x+9,y-34);cx.fill();cx.strokeStyle='#0f766e';cx.lineWidth=1.5;cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#cbd5e1',220,50);ring(e.X,e.Y+40,'#94a3b8',240,.9,10);imp(e.X,e.Y,'steel',5)}};
gmaxRegistra('g-max-steelsurge');
