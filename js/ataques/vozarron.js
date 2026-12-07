// Vozarrón (hyper-voice) — como en los juegos: el Pokémon toma aire y suelta un grito tremendo; de su boca salen, uno
// tras otro, anillos de sonido enormes (blancos con halo azulado y borde que vibra) que barren toda la arena. El aire se
// ondula entre anillo y anillo, la hierba levanta polvo al paso de la onda, la pantalla tiembla y el rival recibe el
// impacto de lleno. Es de área: en 2v2 alcanza a los dos rivales (dobles-area.js).
(()=>{
const DUR=1.55,AIRE=.2,N=5,SEP=.11,VEL=660,RMAX=720;
function boca(o){const C=cen(o);return{x:C.x+Math.cos(o.a)*16,y:C.y-6+Math.sin(o.a)*6}}
CUSTOM['hyper-voice']={
 mv:{cu:'hyper-voice',est:'area'},
 fallback:()=>({n:'Vozarrón',key:'hyper-voice',p:90,cd:4,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'wave',cu:'hyper-voice'}),
 start(m,tg,p){m.sc={id:'hyper-voice',t:0};const B=boca(m);nuevaFx('hyper-voice',m,tg,{life:DUR,p,bx:B.x,by:B.y,D:Math.hypot(cen(tg).x-B.x,cen(tg).y-B.y)})},
 run(m,dt,s){const t=s.t,tg=m.tg;if(tg&&t<AIRE)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);
  if(t<AIRE){m.sqz=.4*t/AIRE;m.tilt=-.14*t/AIRE}                       // toma aire (se encoge y echa la cabeza atrás)
  else if(t<AIRE+N*SEP){m.tilt=.08*Math.sin(t*50);m.sqz=.1+.1*Math.sin(t*70);m.x+=Math.sin(t*95)*1.1}   // grita: tiembla entero
  else{m.tilt=0;m.sqz=0}
  return t>=AIRE+N*SEP+.12||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}
  if(e.t<AIRE){const a=R(0,7),r=R(40,70);pt({x:e.bx+Math.cos(a)*r,y:e.by+Math.sin(a)*r,vx:-Math.cos(a)*r*3,vy:-Math.sin(a)*r*3,l:.22,c:'#e0f2fe',s:R(2,3),g:1});return}
  if(e.t<AIRE+N*SEP)shk=Math.max(shk,6);
  // polvo y briznas que levanta cada anillo al pasar por el suelo
  for(let k=0;k<N;k++){const r=(e.t-AIRE-k*SEP)*VEL;if(r<30||r>RMAX)continue;if(Math.random()<.6){const a=R(0,7);pt({x:o.x+Math.cos(a)*r,y:o.y+4+Math.sin(a)*r*.5,vx:Math.cos(a)*R(40,90),vy:-R(30,90),gy:160,l:.45,c:Math.random()<.5?'#e7e5e4':'#bbf7d0',s:R(2,3.5)})}}
  if(!e.ok&&t&&!t.dead&&(e.t-AIRE)*VEL>=e.D-24){e.ok=1;golpe(t,o,e.p);const C=cen(t);shk=Math.max(shk,10);imp(C.x,C.y,'normal',1.3);t.flash=.12;
   for(let i=0;i<10;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(250,420),vy:Math.sin(a)*R(250,420),l:.22,c:'#fff',s:R(5,9),sh:'k',r:a})}}
  if(e.ok&&t&&!t.dead&&e.t<AIRE+N*SEP+.25)t.x+=Math.sin(e.t*120)*.9},     // el rival vibra mientras le llegan los anillos
 esuelo(e){const o=e.o;
  // la onda también recorre el suelo (anillos aplastados por la perspectiva)
  for(let k=0;k<N;k++){const r=(e.t-AIRE-k*SEP)*VEL;if(r<=0||r>RMAX)continue;const a=1-r/RMAX;elipse(o.x,o.y+4,r,'#ffffff',a*.35,6);elipse(o.x,o.y+4,r-5,'#bae6fd',a*.3,2)}},
 edraw(e){const x=e.bx,y=e.by;
  if(e.t<AIRE){const k=e.t/AIRE;glow(x,y,10+k*16,'#e0f2fe',k*.8);return}
  // boca: destello y rayas de grito alrededor
  const grita=e.t<AIRE+N*SEP;if(grita){glow(x,y,30,'#ffffff',.85);cx.save();cx.strokeStyle='#fff';cx.lineCap='round';
   for(let i=0;i<10;i++){const a=i/10*PI*2+Math.sin(T*40+i)*.2,r0=20+Math.random()*6,r1=r0+16+Math.random()*16;cx.globalAlpha=.9;cx.lineWidth=3;cx.beginPath();cx.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);cx.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);cx.stroke()}cx.restore()}
  // anillos de sonido: halo azulado ancho, anillo blanco con borde que vibra y aire ondulado detrás
  cx.save();cx.lineJoin='round';
  for(let k=0;k<N;k++){const r=(e.t-AIRE-k*SEP)*VEL;if(r<=8||r>RMAX)continue;const a=Math.pow(1-r/RMAX,.8),ond=(an)=>r+Math.sin(an*7+T*34+k)*3.5+Math.sin(an*13-T*21)*1.5;
   const anillo=(w,c,al,md)=>{cx.globalCompositeOperation=md||'source-over';cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(let i=0;i<=64;i++){const an=i/64*PI*2,q=ond(an);cx.lineTo(x+Math.cos(an)*q,y+Math.sin(an)*q)}cx.closePath();cx.stroke()};
   anillo(26,'rgba(186,230,253,.35)',1);anillo(11,'#ffffff',.85);anillo(3,'#e0f2fe',1,'lighter');
   const r2=r-30;if(r2>10){cx.globalCompositeOperation='source-over';cx.globalAlpha=.25*a;cx.strokeStyle='#fff';cx.lineWidth=1.5;cx.beginPath();cx.arc(x,y,r2,0,7);cx.stroke()}}
  cx.restore()}
};
})();
