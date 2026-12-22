// Abrecaminos (trailblaze) — como en Escarlata y Púrpura: el Pokémon sale disparado abriéndose paso entre la hierba: a
// su paso brota hierba que se abre a los lados y vuelan hojas; embiste al rival con un golpe verde y sigue corriendo
// más rápido (sube su Velocidad: las flechas salen solas). Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.16,DUR=1.6;
CUSTOM['trailblaze']={
 mv:{cu:'trailblaze',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Abrecaminos',key:'trailblaze',p:50,cd:3,c:1,r:300,u:0,tk:1,t:'leaf',cat:'phy',acc:100,sty:'hit',cu:'trailblaze',est:'contacto'}),
 start(m,tg,p){m.sc={id:'trailblaze',t:0,p};nuevaFx('trailblaze',m,tg,{life:DUR,p,hi:[]})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,sqz:.3,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'leaf',1.3);
   for(let i=0;i<14;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(100,260),vy:Math.sin(a)*R(100,260)-40,gy:200,l:R(.6,1),c:i%2?'#4ade80':'#a3e635',s:R(4,6),sh:'l',r:a,vr:R(-8,8)})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(o.embiste||(e.t<CARGA+VIAJE&&e.t>CARGA*.5)){const L=e.hi[e.hi.length-1];if(!L||Math.hypot(o.x-L.x,o.y-L.y)>14)e.hi.push({x:o.x,y:o.y,a:o.a,T0:T});
   if(Math.random()<.6)pt({x:o.x+R(-10,10),y:o.y,vx:R(-60,60),vy:-R(60,140),gy:250,l:.7,c:Math.random()<.5?'#4ade80':'#86efac',s:R(3,5),sh:'l',r:R(0,7),vr:R(-8,8)})}},
 esuelo(e){for(const h of e.hi){const d=T-h.T0,k=suave(clamp01(d/.15)),a=clamp01(1-(d-.6)/.5);if(a<=0)continue;cx.save();cx.globalAlpha=a;cx.lineCap='round';
   for(const sg of [-1,1])for(let i=0;i<3;i++){const nx=-Math.sin(h.a)*sg,ny=Math.cos(h.a)*sg*.5,x=h.x+nx*(14+i*5),y=h.y+ny*(14+i*5)+2,L=(14+i*4)*k;cx.strokeStyle=i%2?'#65a30d':'#22c55e';cx.lineWidth=3;cx.beginPath();cx.moveTo(x,y);cx.quadraticCurveTo(x+nx*6,y-L*.5,x+nx*L*.5,y-L);cx.stroke()}cx.restore()}},
 edraw(e){const o=e.o;dibujaRastro(e,o,'sepia(1) saturate(4) hue-rotate(60deg)');const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){estrella4(g.x,g.y,52*(1-u*.4),'#dcfce7',1-u,u);elipse(g.x,g.y,14+u*56,'#4ade80',1-u,4*(1-u)+1,.8)}}}
};
})();
