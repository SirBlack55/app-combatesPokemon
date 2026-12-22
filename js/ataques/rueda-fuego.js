// Rueda Fuego (flame-wheel) — como en los juegos: el Pokémon se envuelve en un anillo de fuego que gira a su alrededor
// y sale rodando contra el rival como una rueda en llamas, dejando un rastro ardiendo; al chocar estalla en llamas
// (puede quemar y descongela al usuario: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.32,VIAJE=.2,DUR=1.5;
CUSTOM['flame-wheel']={
 mv:{cu:'flame-wheel',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Rueda Fuego',key:'flame-wheel',p:60,cd:3.2,c:1,r:300,u:0,tk:1,t:'fire',cat:'phy',acc:100,sty:'hit',cu:'flame-wheel',est:'contacto'}),
 start(m,tg,p){m.sc={id:'flame-wheel',t:0,p,fx0:m.x,fy0:m.y};nuevaFx('flame-wheel',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,9);imp(C.x,C.y,'fire',1.4);luz(tg.x,tg.y,'#f97316',140,.4);
   rastroFuego(m,s.fx0,s.fy0,m.x,m.y,{w:16,dura:2.5});for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(100,260),vy:Math.sin(a)*R(100,260)-60,l:R(.4,.7),c:['#fde047','#f97316','#dc2626'][i%3],s:R(3,6),g:1})}}});
  if(!s.go&&s.t<CARGA){s.fx0=m.x;s.fy0=m.y}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(!e.go&&e.t>CARGA*.4&&Math.random()<.8){const C=cen(o),a=R(0,7);pt({x:C.x+Math.cos(a)*34,y:C.y+Math.sin(a)*34,vx:R(-20,20),vy:-R(40,100),l:.35,c:Math.random()<.5?'#fb923c':'#fde047',s:R(3,5),g:1})}},
 edraw(e){const o=e.o,C=cen(o);if(!e.go||T-e.go.T0<.25){const k=clamp01(e.t/CARGA)*(e.go?1-(T-e.go.T0)/.25:1);if(k>0){aura(C.x,C.y,48,48,'#f97316',.45*k);
   cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';for(let i=0;i<10;i++){const an=-T*14+i/10*PI*2;for(const [lw,c,rr] of [[12,'rgba(220,38,38,.55)',36],[7,'#f97316',36],[3,'#fde047',35]]){cx.globalAlpha=k*(.5+.5*Math.sin(i*1.7+T*20));cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.arc(C.x,C.y,rr+Math.sin(i+T*30)*3,an,an+.45);cx.stroke()}}cx.restore()}}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){aura(g.x,g.y,50+u*40,50+u*40,'#ea580c',.6*(1-u));glow(g.x,g.y,26*(1-u),'#fde047',1-u);for(let i=0;i<8;i++){const an=i/8*PI*2,d=20+u*50;cx.save();cx.globalAlpha=1-u;cx.fillStyle=i%2?'#f97316':'#fde047';cx.beginPath();cx.ellipse(g.x+Math.cos(an)*d,g.y+Math.sin(an)*d-u*20,6*(1-u)+2,12*(1-u)+3,an+PI/2,0,7);cx.fill();cx.restore()}}}}
};
})();
