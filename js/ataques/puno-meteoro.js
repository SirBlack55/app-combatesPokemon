// Puño Meteoro (meteor-mash) — como en los juegos: el puño del Pokémon se convierte en un meteoro plateado con una cola
// de luz y estrellas; se lanza y golpea al rival con un impacto como el de un cometa que estalla en estrellas brillantes
// (puede subir su Ataque: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.32,VIAJE=.15,DUR=1.5;
CUSTOM['meteor-mash']={
 mv:{cu:'meteor-mash',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Puño Meteoro',key:'meteor-mash',p:90,cd:4.2,c:1,r:300,u:0,tk:1,t:'steel',cat:'phy',acc:90,sty:'punch',cu:'meteor-mash',est:'contacto'}),
 start(m,tg,p){m.sc={id:'meteor-mash',t:0,p};nuevaFx('meteor-mash',m,tg,{life:DUR,p,pts:[]})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.14;shk=Math.max(shk,13);imp(C.x,C.y,'steel',1.6);destello(C.x,C.y,'#f8fafc',64);
   for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,320),vy:Math.sin(a)*R(120,320),l:R(.5,.9),c:i%2?'#fde68a':'#fff',s:R(3,5),sh:'s',r:a,g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;if(!e.go&&e.t>CARGA*.5){const C=cen(o);e.pts.push({x:C.x+Math.cos(o.a)*26,y:C.y+6,T0:T});if(e.pts.length>14)e.pts.shift()}},
 edraw(e){const o=e.o;const P=e.pts.filter(p=>T-p.T0<.3);if(P.length>1){cx.save();cx.lineCap='round';cx.globalCompositeOperation='lighter';for(const [lw,c] of [[26,'rgba(148,163,184,.35)'],[12,'#e2e8f0'],[4,'#fff']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.stroke()}cx.restore()}
  if(!e.go){const C=cen(o),k=clamp01(e.t/CARGA),x=C.x+Math.cos(o.a)*26,y=C.y+6;aura(x,y,24*k,24*k,'#cbd5e1',.6*k);glow(x,y,12*k,'#fff',k);for(let i=0;i<3;i++){const an=T*6+i*2.1;estrella5(x+Math.cos(an)*18*k,y+Math.sin(an)*18*k,5,'#fde68a',k,T*4)}}
  const g=e.go;if(g){const u=(T-g.T0)/.55;if(u<1){aura(g.x,g.y,60+u*40,60+u*40,'#94a3b8',.5*(1-u));estrella4(g.x,g.y,80*(1-u*.4),'#fff',1-u,u);for(let i=0;i<6;i++){const an=i/6*PI*2+u*2,r=20+u*60;estrella5(g.x+Math.cos(an)*r,g.y+Math.sin(an)*r,9*(1-u),'#fde68a',1-u,an)}}}}
};
})();
