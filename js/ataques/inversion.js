// Inversión (reversal) — como en los juegos: cuanto menos vida le queda al Pokémon, más fuerte golpea; se envuelve en un
// aura naranja que crece y se vuelve roja cuanto más herido está, embiste y suelta un contragolpe que estalla en un
// remolino de energía (más grande cuanto más poder). Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.13,DUR=1.4;
CUSTOM['reversal']={
 mv:{cu:'reversal',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Inversión',key:'reversal',p:80,cd:4,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'punch',cu:'reversal',est:'contacto'}),
 start(m,tg,p){m.sc={id:'reversal',t:0,p};const f=clamp01(1-(m.hp||1)/(m.max||1));nuevaFx('reversal',m,tg,{life:DUR,p,f,c:f>.6?'#dc2626':f>.3?'#f97316':'#fb923c'})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;const e=ents.find(x=>x.o===m&&x.cu==='reversal');const f=e?e.f:0;shk=Math.max(shk,8+f*10);imp(C.x,C.y,'fighting',1.2+f*.8);destello(C.x,C.y,'#fff7ed',50+f*40)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE){const C=cen(o);for(let i=0;i<1+Math.round(e.f*2);i++)pt({x:C.x+R(-24,24),y:C.y+R(-10,30),vx:R(-15,15),vy:-R(60,150),l:R(.3,.5),c:i%2?e.c:'#fed7aa',s:R(3,5+e.f*3)})}},
 esuelo(e){const o=e.o;if(e.t<CARGA+VIAJE)aura(o.x,o.y+2,50+e.f*20,22+e.f*8,e.c,.5*clamp01(e.t/CARGA))},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE){const C=cen(o),k=clamp01(e.t/CARGA);aura(C.x,C.y,40+e.f*20,50+e.f*20,e.c,(.3+.3*e.f)*k)}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){const R0=30+e.f*30;cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const an=i*2.1-u*8;for(const [lw,c] of [[8,'rgba(234,88,12,.45)'],[3.5,e.c],[1.2,'#fff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.arc(g.x,g.y,R0*(.6+u*.8),an,an+1.6);cx.stroke()}}cx.restore();
   estrella4(g.x,g.y,(60+e.f*40)*(1-u*.4),'#fff7ed',1-u,u)}}}
};
})();
