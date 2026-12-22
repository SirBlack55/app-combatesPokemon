// Placaje Eléctrico (volt-tackle) — como en los juegos: el Pokémon se carga de electricidad hasta brillar entero, echa
// a correr envuelto en una bola de rayos dejando un reguero eléctrico y embiste al rival con una explosión de
// descargas; luego le saltan unas chispas de retroceso (el daño de retroceso y la parálisis los pone el motor). Choca
// como embestida.
(()=>{
const CARGA=.45,VIAJE=.18,DUR=1.7;
CUSTOM['volt-tackle']={
 mv:{cu:'volt-tackle',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Placaje Eléctrico',key:'volt-tackle',p:120,cd:5.6,c:1,r:300,u:0,tk:1,t:'elec',cat:'phy',acc:100,sty:'hit',cu:'volt-tackle',est:'contacto'}),
 start(m,tg,p){m.sc={id:'volt-tackle',t:0,p};nuevaFx('volt-tackle',m,tg,{life:DUR,p,pts:[]})},
 run(m,dt,s){if(s.t<CARGA&&!m.dead)m.flash=Math.floor(s.t*20)%2?.06:0;return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.9,sep:28,sqz:.3,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.14;shk=Math.max(shk,14);imp(C.x,C.y,'elec',1.8);destello(C.x,C.y,'#fef9c3',80);luz(tg.x,tg.y,'#facc15',200,.5);
   for(let i=0;i<22;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,380),vy:Math.sin(a)*R(150,380),l:R(.3,.5),c:i%2?'#fde047':'#fff',s:R(2,3.5),sh:'v',g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;rastro(e,o,5);
  if(e.t>CARGA*.6&&!e.go){const C=cen(o);e.pts.push({x:C.x,y:C.y+10,T0:T});if(e.pts.length>14)e.pts.shift()}},
 esuelo(e){const P=e.pts.filter(p=>T-p.T0<.5);if(P.length<2)return;cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';cx.lineJoin='round';
  for(const [lw,c] of [[10,'rgba(250,204,21,.35)'],[3,'#fef08a']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();P.forEach((p,i)=>{const j=(i%2?6:-6)*(1-(T-p.T0)/.5);i?cx.lineTo(p.x,p.y+j):cx.moveTo(p.x,p.y+j)});cx.stroke()}cx.restore()},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'brightness(2) sepia(1) saturate(5) hue-rotate(10deg)');
  const k=e.go?clamp01(1-(T-e.go.T0)/.2):clamp01(e.t/CARGA);if(k>0){aura(C.x,C.y,44+8*k,48+8*k,'#facc15',.45*k*(.7+.3*Math.sin(T*40)));glow(C.x,C.y,18*k,'#fef9c3',.5*k);
   if(Math.floor(T*30)%2)for(let i=0;i<4;i++){const an=R(0,7),r=R(30,46);relampago(C.x+Math.cos(an)*14,C.y+Math.sin(an)*14,C.x+Math.cos(an)*r,C.y+Math.sin(an)*r,{n:4,amp:7,w:2,a:k})}}
  const g=e.go;if(g){const d=T-g.T0,u=d/.5;if(u<1){aura(g.x,g.y,60+u*50,60+u*50,'#facc15',.6*(1-u));if(u<.6)for(let i=0;i<7;i++){const an=i/7*PI*2+g.T0;relampago(g.x,g.y,g.x+Math.cos(an)*(60+u*60),g.y+Math.sin(an)*(50+u*40),{n:6,amp:14,w:2.5,a:1-u/.6})}estrella4(g.x,g.y,80*(1-u*.4),'#fff',1-u,u)}
   // retroceso: chispas sobre el propio Pokémon
   if(d>.15&&d<.75&&Math.floor(T*20)%2){const q=(d-.15)/.6;for(let i=0;i<2;i++){const an=R(0,7);relampago(C.x,C.y,C.x+Math.cos(an)*30,C.y+Math.sin(an)*30,{n:3,amp:6,w:1.6,a:1-q})}}}}
};
})();
