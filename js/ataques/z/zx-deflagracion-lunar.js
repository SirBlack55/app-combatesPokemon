// Movimiento Z exclusivo · Lunala / Necrozma Alas del Alba · Deflagración Lunar (menacing-moonraze-maelstrom): una luna creciente dispara un rayo gigante (ignora habilidades)
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['menacing-moonraze-maelstrom']={t:'ghost',dur:2.1,golpe:1.3,flash:'#e9d5ff',
 run(m,dt,s){m.z=zMez(0,70,s.t/.5);if(s.t>1.6)m.z=zMez(70,0,(s.t-1.6)/.4)},
 draw(e){const t=e.t,o=e.o,MX=o.x,MY=Math.max(70,o.y-210),fin=t>1.8?Math.max(0,(2.1-t)/.3):1,a=Math.min(1,t/.5)*fin;
  {const g=cx.createRadialGradient(MX,MY,10,MX,MY,220);g.addColorStop(0,'rgba(76,29,149,.55)');g.addColorStop(1,'rgba(15,10,40,0)');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.arc(MX,MY,220,0,7);cx.fill()}
  cx.globalAlpha=a;cx.fillStyle='#f5f3ff';cx.beginPath();cx.arc(MX,MY,52,0,7);cx.fill();cx.globalCompositeOperation='destination-out';cx.beginPath();cx.arc(MX+24,MY-14,46,0,7);cx.fill();cx.globalCompositeOperation='source-over';   // luna creciente
  if(t>.8&&t<1.6){const u=Math.min(1,(t-.8)/.3),fa=t>1.35?Math.max(0,(1.6-t)/.25):1,ex=zMez(MX,e.X,u),ey=zMez(MY,e.Y,u),an=Math.atan2(e.Y-MY,e.X-MX),w=34;
   cx.save();cx.translate(MX,MY);cx.rotate(an);const L=Math.hypot(ex-MX,ey-MY);const g=cx.createLinearGradient(0,-w,0,w);g.addColorStop(0,'rgba(124,58,237,0)');g.addColorStop(.3,'#7c3aed');g.addColorStop(.5,'#fff');g.addColorStop(.7,'#7c3aed');g.addColorStop(1,'rgba(124,58,237,0)');
   cx.globalAlpha=fa;cx.fillStyle=g;cx.fillRect(0,-w,L,w*2);cx.restore()}},
 up(e,dt){if(e.t>.9&&e.t<1.5)for(let i=0;i<3;i++)zP(e.X+R(-30,30),e.Y+R(-30,30),R(-220,220),R(-220,220),.5,['#a78bfa','#fff','#c4b5fd'][i],R(3,6))},
 impacto(e){blast(e.X,e.Y,'#7c3aed',250,70);ring(e.X,e.Y,'#f5f3ff',260,.9,12);ring(e.X,e.Y,'#a78bfa',200,.6,8);imp(e.X,e.Y,'ghost',5)}};
zRegistraX('menacing-moonraze-maelstrom');
