// Tormenta de Diamantes (diamond-storm) — como en Rubí Omega y Zafiro Alfa (Diancie): del suelo brotan diamantes rosas y
// blancos que giran alrededor del Pokémon en un remolino centelleante; el remolino entero se lanza contra el rival, lo
// encierra girando a toda velocidad y estalla en mil esquirlas de luz (en 2v2 a los dos rivales; puede subir mucho la
// Defensa: lo pone el motor).
(()=>{
const CARGA=.62,VIAJE=.4,GIRA=.42,GOLPE=CARGA+VIAJE,BUM=GOLPE+GIRA,DUR=BUM+.75,N=34;
const COL=[['#fdf2f8','#f9a8d4','#be185d'],['#ffffff','#bae6fd','#0369a1'],['#ffffff','#fbcfe8','#9d174d']];
// Diamante tallado: s = tamaño, g = giro (lo estrecha, como si rotara sobre su eje)
function diamante(x,y,s,rot,g,c,a){if(a<=0||s<1)return;const C=COL[c],w=s*(.45+.55*Math.abs(Math.cos(g)));cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.lineJoin='round';const P=[[-w*.55,-s*.62],[w*.55,-s*.62],[w,-s*.18],[0,s],[-w,-s*.18]];
 cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.fillStyle=C[1];cx.fill();cx.fillStyle=C[0];cx.beginPath();cx.moveTo(-w*.55,-s*.62);cx.lineTo(0,-s*.18);cx.lineTo(-w,-s*.18);cx.closePath();cx.fill();cx.beginPath();cx.moveTo(-w*.3,-s*.18);cx.lineTo(w*.3,-s*.18);cx.lineTo(0,s);cx.closePath();cx.fill();cx.globalAlpha*=.55;cx.fillStyle=C[2];cx.beginPath();cx.moveTo(w,-s*.18);cx.lineTo(w*.3,-s*.18);cx.lineTo(0,s);cx.closePath();cx.fill();cx.globalAlpha=clamp01(a);cx.strokeStyle=C[2];cx.lineWidth=1.3;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.moveTo(-w,-s*.18);cx.lineTo(w,-s*.18);cx.stroke();cx.restore()}
CUSTOM['diamond-storm']={
 mv:{cu:'diamond-storm',r:290,tk:0,c:1,est:'area'},
 fallback:()=>({n:'Tormenta de Diamantes',key:'diamond-storm',p:100,cd:4.5,c:1,r:290,u:0,tk:0,t:'rock',cat:'phy',acc:95,sty:'storm',cu:'diamond-storm',est:'area'}),
 start(m,tg,p){m.sc={id:'diamond-storm',t:0};nuevaFx('diamond-storm',m,tg,{life:DUR,p,x:m.x,y:m.y,w:0,D:Array.from({length:N},(_,i)=>({f:i/N*PI*2*3.02,h:i/N,r:R(.82,1.22),s:R(7,13),c:i%3,d:i/N*.3,g:R(0,7),v:R(5,11),ro:R(-.4,.4)}))})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=t<CARGA?.12:t<CARGA+.15?-.25:0;m.z=t<CARGA?Math.sin(t/CARGA*PI/2)*12:12*clamp01(1-(t-CARGA)/.25);return t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<CARGA){e.life=0;return}e.w+=dt*(e.t<CARGA?lerp(3,9,e.t/CARGA):e.t<GOLPE?11:15);
  if(e.t<CARGA){e.x=o.x;e.y=o.y;e.x0=o.x;e.y0=o.y}else if(!e.ok){const u=clamp01((e.t-CARGA)/VIAJE);if(t&&!t.dead){e.X=t.x;e.Y=t.y}if(e.X!=null){e.x=lerp(e.x0,e.X,u*u);e.y=lerp(e.y0,e.Y,u*u)}}else if(t&&!t.dead&&e.t<BUM){e.x=lerp(e.x,t.x,.3);e.y=lerp(e.y,t.y,.3)}
  if(e.t<BUM){if(Math.random()<.8){const b=R(0,7),r=R(30,62);pt({x:e.x+Math.cos(b)*r,y:e.y-R(0,80)+Math.sin(b)*r*.35,vx:-Math.sin(b)*90,vy:-R(0,40),l:R(.25,.5),c:Math.random()<.5?'#fce7f3':'#fff',s:R(2,4),sh:'s',r:b,g:1})}if(e.t>CARGA&&Math.random()<.4)humo(e.x+R(-30,30),e.y+5,'#fbcfe8',1,10)}
  if(e.t>=GOLPE&&!e.ok){e.ok=1;shk=Math.max(shk,11);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.1}}
  if(e.ok&&e.t<BUM){shk=Math.max(shk,5);if(t&&!t.dead){t.x+=Math.sin(T*90)*1.1;t.kx*=.7;if(Math.floor(T*15)%2)t.flash=.03}}
  if(e.t>=BUM&&!e.bo){e.bo=1;shk=Math.max(shk,17);destello(e.x,e.y-34,'#fdf2f8',66);onda(e.x,e.y-34,'#f472b6',130);luz(e.x,e.y,'#f9a8d4',220,.6);if(t&&!t.dead)t.flash=.12;for(let i=0;i<34;i++){const a=R(0,7),v=R(140,460);pt({x:e.x,y:e.y-34,vx:Math.cos(a)*v,vy:Math.sin(a)*v-50,gy:380,l:R(.5,.95),c:['#fff','#f9a8d4','#bae6fd'][i%3],s:R(3,5),sh:'d',r:a,vr:R(-9,9)})}}},
 dibuja(e,tras){if(e.t>=BUM)return;const ap=e.ok?lerp(1,.62,suave((e.t-GOLPE)/GIRA)):1;for(const d of e.D){const k=suave((e.t-d.d)/.28);if(k<=0)continue;const b=e.w+d.f,sn=Math.sin(b);if((sn<0)!==tras)continue;const r=(34+d.h*34)*d.r*ap*k,x=e.x+Math.cos(b)*r,y=e.y+6-(d.h*88+4)*k+sn*r*.36;
   if(e.t>CARGA){cx.save();cx.globalAlpha=.4;cx.strokeStyle=COL[d.c][1];cx.lineWidth=d.s*.55;cx.lineCap='round';cx.beginPath();cx.ellipse(e.x,e.y+6-(d.h*88+4),Math.max(.1,r),Math.max(.1,r*.36),0,b-.45,b);cx.stroke();cx.restore()}
   diamante(x,y,d.s*(1+.16*sn),d.ro,T*d.v+d.g,d.c,k*(tras?.8:1));const br=Math.sin(T*d.v+d.g);if(br>.93)estrella4(x,y-d.s*.3,15*(br-.93)/.07,'#fff',1,T)}},
 esuelo(e){const a=clamp01(e.t/.25)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,78*a,32*a,'#be185d',.42*a);if(e.t<CARGA){const k=e.t/CARGA;cx.save();cx.strokeStyle='#fbcfe8';cx.lineWidth=2.4;cx.globalAlpha=k;for(let i=0;i<3;i++){const an=e.w+i*2.1;cx.beginPath();cx.ellipse(e.x,e.y+6,56,23,0,an,an+1.4);cx.stroke()}cx.restore()}this.dibuja(e,true);if(e.bo){const d=e.t-BUM;for(let i=0;i<2;i++){const q=clamp01(d/.6-i*.18);if(q>0&&q<1)elipse(e.x,e.y+6,26+suave(q)*125,i?'#f9a8d4':'#fff',1-q,10*(1-q)+1,.42)}}},
 edraw(e){this.dibuja(e,false);if(!e.bo)return;const u=(e.t-BUM)/.6;if(u>=1)return;const q=suave(u*2.2),x=e.x,y=e.y-34;aura(x,y,50+q*46,46+q*42,'#ec4899',.5*(1-u));
  // corona de cristales que salta en todas direcciones
  for(let i=0;i<14;i++){const b=i/14*PI*2+.2,r=18+q*(86+(i%3)*16);diamante(x+Math.cos(b)*r,y+Math.sin(b)*r*.82,(i%2?17:12)*(1-u*.35),b-PI/2,u*6+i,i%3,1-u*u)}
  cx.save();cx.translate(x,y);cx.globalAlpha=1-u;for(let i=0;i<8;i++){cx.save();cx.rotate(i*PI/4+.2);cx.fillStyle=i%2?'#fbcfe8':'#fff';const l=(i%2?66:112)*q;cx.beginPath();cx.moveTo(0,-5*(1-u));cx.lineTo(l,0);cx.lineTo(0,5*(1-u));cx.closePath();cx.fill();cx.restore()}cx.restore()}
};
})();
