// Movimiento Z · ELÉCTRICO · Gigavoltio Destructor: una lanza de electricidad y relámpagos
// Tipo elec. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.elec={dur:1.7,golpe:1.0,flash:'#fef9c3',
 draw(e){const t=e.t,o=e.o;cx.lineCap='round';
  if(t<1.0){const X=t<.8?o.x:zMez(o.x,e.X,(t-.8)/.2),Y=t<.8?o.y-130:zMez(o.y-130,e.Y,(t-.8)/.2),r=t<.8?45*zSuave(t/.7):40;
   if(r>2){const g=cx.createRadialGradient(X,Y,2,X,Y,r*1.4);g.addColorStop(0,'#fff');g.addColorStop(.4,'#fde047');g.addColorStop(1,'rgba(250,204,21,0)');cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,r*1.4,0,7);cx.fill();
    cx.strokeStyle='#fef08a';cx.lineWidth=2.5;for(let i=0;i<5;i++){const a=R(0,7);zRayo(X,Y,X+Math.cos(a)*r*2,Y+Math.sin(a)*r*2,5,8)}
    if(t>.8){cx.strokeStyle='#fde047';cx.lineWidth=6;zRayo(o.x,o.y-130,X,Y,8,10)}}}
  if(t>.95&&t<1.45){const n=7;cx.globalAlpha=Math.max(0,1-(t-.95)/.5);for(let i=0;i<n;i++){const x=e.X+R(-90,90);cx.strokeStyle=i%2?'#fff':'#facc15';cx.lineWidth=i%2?3:7;zRayo(x+R(-40,40),-40,e.X+R(-20,20),e.Y,9,16)}}},
 impacto(e){blast(e.X,e.Y,'#facc15',220,60);ring(e.X,e.Y,'#fff',160,.5,8);imp(e.X,e.Y,'elec',4.5)}};
zRegistra('elec');
