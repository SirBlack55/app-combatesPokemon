// Lariat Oscuro (darkest-lariat) — como en Sol y Luna: el Pokémon gira sobre sí mismo con los brazos extendidos como
// un torbellino de energía oscura y llamas negras y rojas, avanza girando hasta el rival y lo arrolla con el brazo
// (ignora los cambios de Defensa y Evasión del rival: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.22,DUR=1.6;
CUSTOM['darkest-lariat']={
 mv:{cu:'darkest-lariat',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Lariat Oscuro',key:'darkest-lariat',p:85,cd:4,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:100,sty:'hit',cu:'darkest-lariat',est:'contacto'}),
 start(m,tg,p){m.sc={id:'darkest-lariat',t:0,p,gi:0};nuevaFx('darkest-lariat',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.14;shk=Math.max(shk,13);imp(C.x,C.y,'dark',1.7);
   for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,340),vy:Math.sin(a)*R(150,340),l:R(.3,.6),c:i%3?'#1e1b4b':'#dc2626',s:R(3,6),g:1})}}});
  if(!s.go&&!m.dead)s.gi+=dt*(s.t<CARGA?16:26);return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o),s=o.sc,gi=s&&s.gi?s.gi:0;const k=e.go?clamp01(1-(T-e.go.T0)/.25):clamp01(e.t/.2);
  if(k>0){aura(C.x,C.y,50,50,'#1e1b4b',.5*k);cx.save();cx.lineCap='round';
   for(let j=0;j<2;j++){const an=gi+j*PI;for(let i=0;i<5;i++){const b=an-i*.22;for(const [lw,c] of [[18,'rgba(15,10,30,.6)'],[8,i?'#b91c1c':'#ef4444'],[2.5,i?'#7f1d1d':'#fecaca']]){cx.globalAlpha=k*(1-i*.18);cx.strokeStyle=c;cx.lineWidth=lw*(1-i*.12);cx.beginPath();cx.ellipse(C.x,C.y,52,28,0,b-.25,b);cx.stroke()}}
    const x=C.x+Math.cos(an)*52,y=C.y+Math.sin(an)*28;glow(x,y,9*k,'#f87171',.9*k)}cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){aura(g.x,g.y,60+u*40,54+u*36,'#0f0a1e',.6*(1-u));for(let i=0;i<2;i++){const q=clamp01(u*1.3-i*.2);elipse(g.x,g.y,16+q*76,i?'#dc2626':'#4c1d95',1-q,6*(1-q)+1,.75)}estrella4(g.x,g.y,62*(1-u*.4),'#fecaca',1-u,u)}}}
};
})();
