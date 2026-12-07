// Maquinación (nasty-plot): el Pokémon trama algo: una sombra oscura le envuelve, se le encienden unos ojos rojos
// malvados encima y una espiral de pensamientos siniestros gira sobre su cabeza (engranajes y signos de interrogación
// oscuros); al final todo se concentra en un destello morado. Sube el At. Esp. (x2).
(()=>{
const DUR=1.55,FIN=.95;
function engranaje(x,y,r,rot,c,a){cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.beginPath();
 for(let i=0;i<16;i++){const an=i/16*PI*2,q=i%2?r*.78:r;cx.lineTo(Math.cos(an)*q,Math.sin(an)*q)}cx.closePath();cx.fill();cx.fillStyle='#0f0a1e';cx.beginPath();cx.arc(0,0,r*.35,0,7);cx.fill();cx.restore()}
CUSTOM['nasty-plot']={
 mv:{cu:'nasty-plot'},
 fallback:()=>({n:'Maquinación',key:'nasty-plot',p:0,cd:12.6,c:1,r:999,u:0,t:'dark',cat:'sta',ef:{s:{spa:2},d:'+2 At. Esp.'},acc:0,cu:'nasty-plot'}),
 visual(m){m.sc={id:'nasty-plot',t:0};nuevaFx('nasty-plot',m,null,{life:DUR})},
 start(){},run(m,dt,s){m.sqz=.1*Math.sin(s.t*5);return s.t>=FIN+.2||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t<FIN&&Math.random()<.5)pt({x:o.x+R(-30,30),y:o.y+R(-4,6),vx:R(-10,10),vy:-R(30,70),l:R(.7,1.1),c:'#1e1b4b',s:R(5,9)});
  if(e.t>=FIN&&!e.fl){e.fl=1;destello(C.x,C.y-60,'#e9d5ff',46);onda(C.x,C.y-60,'#a855f7',100);flechasStat(o,['spa','spa'])}},
 esuelo(e){const o=e.o,a=Math.sin(clamp01(e.t/1.4)*PI),C=cen(o);cx.globalAlpha=.7*a;cx.drawImage(humoSpr('#0f0a1e'),o.x-60,o.y-20,120,44);
  for(let i=0;i<6;i++){const f=Math.sin(T*6+i*1.2)*5;aura(C.x+Math.sin(i*1.05-2.6)*28,C.y-2-(i%3)*12+f,18,36,i%2?'#1e1b4b':'#3b0764',.65*a)}},
 edraw(e){const o=e.o,C=cen(o),t=e.t,a=Math.sin(clamp01(t/(FIN+.3))*PI),cy=C.y-62;if(a<=0)return;
  // espiral de pensamientos siniestros
  for(let i=0;i<5;i++){const an=t*3+i/5*PI*2,r=36+Math.sin(t*4+i)*5,x=o.x+Math.cos(an)*r,y=cy+Math.sin(an)*r*.45;
   if(i%2)engranaje(x,y,12,t*5*(i%3?1:-1),'#6d28d9',a);else{cx.save();cx.globalAlpha=a;cx.font='900 26px system-ui';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='#0f0a1e';cx.strokeText('?',x,y+6);cx.fillStyle='#a855f7';cx.fillText('?',x,y+6);cx.restore()}}
  // ojos rojos que se abren y brillan
  const ab=clamp01((t-.2)/.25);if(ab>0){for(const sg of[-1,1]){const x=o.x+sg*16,y=cy-2;cx.save();cx.globalAlpha=a;cx.fillStyle='#0f0a1e';cx.beginPath();cx.ellipse(x,y,13,6.5*ab+.5,sg*-.3,0,7);cx.fill();cx.restore();glow(x,y,10*ab,'#ef4444',a);cx.save();cx.globalAlpha=a;cx.fillStyle='#fecaca';cx.beginPath();cx.ellipse(x,y,3,2.5*ab,0,0,7);cx.fill();cx.restore()}}
  if(t>FIN){const u=(t-FIN)/.5;if(u<1)estrella4(o.x,cy,40*(1-u)+10,'#d8b4fe',1-u,u)}}
};
})();
