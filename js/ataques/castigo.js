// Castigo (punishment) — como en Diamante y Perla: el Pokémon se lanza y castiga al rival con una ráfaga de golpes
// oscuros (tres impactos seguidos con tajos negros y morados) que acaba en un estallido. Cuantas más mejoras de
// características tenga el rival más pega (lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.12,DUR=1.5,RAF=[0,.1,.2];
CUSTOM['punishment']={
 mv:{cu:'punishment',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Castigo',key:'punishment',p:60,cd:3.4,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:100,sty:'hit',cu:'punishment',est:'contacto'}),
 start(m,tg,p){m.sc={id:'punishment',t:0,p};nuevaFx('punishment',m,tg,{life:DUR,p,ra:RAF.map(()=>({an:R(0,PI),dx:R(-14,14),dy:R(-14,14)}))})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.45,rebote:.7,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T,tg};tg.flash=.08}});
  if(s.go&&!m.dead){const d=T-s.go.T0;if(d<.25)m.x+=Math.sin(d*90)*1.4}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;const g=e.go;if(!g)return;const d=T-g.T0;
  RAF.forEach((q,i)=>{if(d>=q&&!e['r'+i]){e['r'+i]=1;const r=e.ra[i];imp(g.x+r.dx,g.y+r.dy,'dark',.9);shk=Math.max(shk,7+i*2);if(g.tg&&!g.tg.dead)g.tg.flash=.06}});
  if(d>=.32&&!e.fin){e.fin=1;shk=Math.max(shk,12);destello(g.x,g.y,'#ddd6fe',50)}},
 edraw(e){const g=e.go;if(!g){if(e.t<CARGA){const C=cen(e.o);aura(C.x,C.y,36,40,'#4c1d95',.4*e.t/CARGA)}return}const d=T-g.T0;
  RAF.forEach((q,i)=>{const u=(d-q)/.25;if(u<0||u>=1)return;const r=e.ra[i],x=g.x+r.dx,y=g.y+r.dy,L=44;cx.save();cx.lineCap='round';for(const [lw,c] of [[14,'rgba(30,27,75,.6)'],[5,'#7c3aed'],[2,'#f5f3ff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(x-Math.cos(r.an)*L,y-Math.sin(r.an)*L);cx.lineTo(x+Math.cos(r.an)*L*clamp01(u*6),y+Math.sin(r.an)*L*clamp01(u*6));cx.stroke()}cx.restore()});
  if(d>=.32){const u=(d-.32)/.5;if(u<1){aura(g.x,g.y,50+u*40,50+u*40,'#1e1b4b',.6*(1-u));estrella4(g.x,g.y,64*(1-u*.4),'#ede9fe',1-u,u);elipse(g.x,g.y,16+u*70,'#8b5cf6',1-u,5*(1-u)+1,.8)}}}
};
})();
