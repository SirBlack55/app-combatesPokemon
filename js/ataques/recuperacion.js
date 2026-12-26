// Recuperación (recover) — como en los juegos y el anime (Starmie, Alakazam): el cuerpo del Pokémon se vuelve de luz y se
// regenera célula a célula: motas doradas y verdes acuden en espiral, una línea de luz sube recomponiéndolo de abajo
// arriba en un mosaico de hexágonos y, al llegar a la cabeza, destella entero (los PS los da el motor).
(()=>{
const JUNTA=.4,SUBE=.6,FIN=JUNTA+SUBE,DUR=FIN+.55;
function hexa(x,y,r){cx.beginPath();for(let i=0;i<6;i++){const b=PI/6+i*PI/3;cx.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r)}cx.closePath()}
CUSTOM['recover']={
 mv:{cu:'recover'},
 fallback:()=>({n:'Recuperación',key:'recover',p:0,cd:25.2,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{h:.5,d:'Cura 50% PS'},acc:0,cu:'recover'}),
 visual(m){m.sc={id:'recover',t:0};const H=[];for(let f=0;f<10;f++)for(let c=-3;c<=3;c++)H.push({x:(c+(f%2?.5:0))*12.4,y:12-f*10.6,q:R(0,.09),v:R(0,1)});nuevaFx('recover',m,null,{life:DUR,H:H.filter(h=>Math.pow(h.x/36,2)+Math.pow((h.y+34)/46,2)<1)})},
 start(){},
 run(m,dt,s){m.z=8*suave(s.t/.35)*clamp01((FIN+.15-s.t)/.2);m.sqz=s.t<JUNTA?.1:0;return s.t>=FIN+.15||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t<FIN-.1)for(let i=0;i<2;i++){const a=R(0,7),r=R(60,105);pt({x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r*.8,vx:-Math.cos(a)*r*2-Math.sin(a)*130,vy:(-Math.sin(a)*r*2+Math.cos(a)*130)*.8,l:.42,c:['#fde68a','#86efac','#fff'][Math.floor(R(0,3))],s:R(2.5,4.5),g:i})}
  if(e.t>=FIN&&!e.ok){e.ok=1;shk=Math.max(shk,4);destello(C.x,C.y-6,'#fef9c3',62);onda(C.x,C.y,'#4ade80',95);luz(o.x,o.y,'#86efac',160,.6);for(let i=0;i<18;i++){const a=i/18*PI*2;pt({x:C.x+Math.cos(a)*28,y:C.y+Math.sin(a)*34,vx:Math.cos(a)*130,vy:Math.sin(a)*130-30,l:R(.45,.8),c:i%2?'#86efac':'#fde68a',s:R(3,5),sh:i%3?'d':'s',r:a})}}},
 esuelo(e){const o=e.o,k=suave(e.t/.25)*clamp01((DUR-e.t)/.4);if(k<=0)return;aura(o.x,o.y+6,62*k,26*k,'#15803d',.5*k);cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const an=T*4+i*2.1;cx.globalAlpha=.9*k;cx.strokeStyle=i?'#86efac':'#fde68a';cx.lineWidth=2.4;cx.beginPath();cx.ellipse(o.x,o.y+6,46+i*5,19+i*2,0,an,an+1.3);cx.stroke()}cx.restore()},
 edraw(e){const o=e.o;if(o.dead)return;const Y0=o.y-(o.z||0),n=e.t<JUNTA?suave(e.t/JUNTA):clamp01((FIN+.12-e.t)/.12);
  // el cuerpo, de luz
  if(n>0)copiaSprite(o,o.x,o.y,.85*n,'brightness(0) invert(.82) sepia(1) saturate(5) hue-rotate(55deg) brightness(1.15)');
  const s=clamp01((e.t-JUNTA)/SUBE),top=lerp(16,-84,s);
  if(e.t>JUNTA*.5&&e.t<FIN+.3){cx.save();cx.translate(o.x,Y0);cx.lineJoin='round';const vis=clamp01((e.t-JUNTA*.5)/.2)*clamp01((FIN+.3-e.t)/.3);for(const h of e.H){const lista=h.y>top,d=Math.max(0,h.y-top)/100;cx.globalAlpha=vis*(lista?clamp01(1-d*3.2)*.95:.35);if(cx.globalAlpha<=.01)continue;const r=lista?6.6*(1+.5*clamp01(1-d*8)):4.2;hexa(h.x,h.y,r);cx.fillStyle=lista?(h.v>.6?'#fef9c3':'#86efac'):'#14532d';cx.fill();cx.strokeStyle=lista?'#16a34a':'#4ade80';cx.lineWidth=1.2;cx.stroke()}cx.restore()}
  if(s>0&&s<1){const y=Y0+top,w=44*Math.sin(clamp01((top+90)/110)*PI)+14;cx.save();cx.globalAlpha=.95;cx.fillStyle='#f0fdf4';cx.beginPath();cx.ellipse(o.x,y,w,2.6,0,0,7);cx.fill();cx.restore();aura(o.x,y,w*1.2,13,'#4ade80',.7);estrella4(o.x-w,y,13,'#fef9c3',1,T*5);estrella4(o.x+w,y,13,'#fef9c3',1,-T*5)}
  if(e.ok){const u=(e.t-FIN)/(DUR-FIN);if(u<1){cx.save();cx.lineJoin='round';for(let i=0;i<2;i++){cx.globalAlpha=1-u;hexa(o.x,Y0-34,(42+i*14)*(1+suave(u*1.5)*.7));cx.strokeStyle=i?'#fde68a':'#86efac';cx.lineWidth=5*(1-u)+1;cx.stroke()}cx.restore()}}}
};
})();
