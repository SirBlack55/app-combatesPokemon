// Movimiento Z · DRAGÓN · Dracoaliento Devastador: una energía con forma de dragón cae sobre el rival
// Tipo dragon. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.dragon={dur:1.7,golpe:1.0,flash:'#ddd6fe',
 draw(e){const t=e.t,o=e.o;if(t>1.05)return;const N=26,u=Math.min(1,t/.95),cab=Math.min(1,u*1.15);
  const pos=k=>{const s=Math.max(0,cab-k*.5);   // recorrido: sale del atacante, sube en curva y cae sobre el rival
   const x=zMez(o.x,e.X,s),y=zMez(o.y-40,e.Y,s)-Math.sin(s*PI)*220,w=Math.sin(s*14-T*10)*18*(1-s*.5);return[x+w,y]};
  for(let i=N;i>=0;i--){const k=i/N,[x,y]=pos(k),r=(1-k)*24+6;cx.globalAlpha=.85*(1-k*.6);cx.fillStyle=i%3?'#7c3aed':'#60a5fa';cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
  const[hx,hy]=pos(0),[px,py]=pos(.04),a=Math.atan2(hy-py,hx-px);cx.globalAlpha=1;cx.save();cx.translate(hx,hy);cx.rotate(a);
  cx.fillStyle='#a78bfa';cx.beginPath();cx.moveTo(36,0);cx.lineTo(-10,-22);cx.lineTo(-4,0);cx.lineTo(-10,22);cx.fill();
  cx.fillStyle='#fff';cx.beginPath();cx.arc(10,-7,4,0,7);cx.arc(10,7,4,0,7);cx.fill();cx.strokeStyle='#e0e7ff';cx.lineWidth=4;cx.beginPath();cx.moveTo(-6,-18);cx.lineTo(-26,-34);cx.moveTo(-6,18);cx.lineTo(-26,34);cx.stroke();cx.restore()},
 impacto(e){blast(e.X,e.Y,'#7c3aed',220,60);ring(e.X,e.Y,'#60a5fa',240,.9,12);imp(e.X,e.Y,'dragon',4.5)}};
zRegistra('dragon');
