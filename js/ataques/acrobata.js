// Acróbata (acrobatics) — como en Blanco y Negro: el Pokémon da una pirueta en el aire, rebota de un lado a otro en zigzag
// dejando estelas de aire y cae sobre el rival con un golpe ágil (si no lleva objeto pega el doble: lo pone el motor).
// Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.2,DUR=1.4;
CUSTOM['acrobatics']={
 mv:{cu:'acrobatics',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Acróbata',key:'acrobatics',p:55,cd:3.2,c:1,r:300,u:0,tk:1,t:'flying',cat:'phy',acc:100,sty:'hit',cu:'acrobatics',est:'contacto'}),
 start(m,tg,p){m.sc={id:'acrobatics',t:0,p,gi:0};nuevaFx('acrobatics',m,tg,{life:DUR,p,pts:[]})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'flying',1.3)}});
  if(!m.dead){if(s.t<CARGA){const u=s.t/CARGA;m.z=Math.sin(u*PI)*36;m.tilt=u*PI*2}else if(m.embiste){const u=clamp01((s.t-CARGA)/VIAJE);m.z=Math.abs(Math.sin(u*PI*2))*26;m.tilt=0}else{m.tilt=0;m.z=Math.max(0,(m.z||0)-dt*300)}}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;if(!e.go){const C=cen(o);e.pts.push({x:C.x,y:C.y-(o.z||0),T0:T});if(e.pts.length>20)e.pts.shift()}},
 edraw(e){const P=e.pts.filter(p=>T-p.T0<.35);if(P.length>1){cx.save();cx.lineCap='round';cx.lineJoin='round';for(const [lw,c] of [[12,'rgba(186,230,253,.4)'],[3,'#fff']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.stroke()}cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){estrella4(g.x,g.y,50*(1-u*.4),'#fff',1-u,u);for(let i=0;i<4;i++){const an=i/4*PI*2+u*3;estrella4(g.x+Math.cos(an)*(14+u*40),g.y+Math.sin(an)*(14+u*30),8*(1-u),'#e0f2fe',1-u,an)}}}}
};
})();
