// Puño Trueno (thunder-punch) — como en los juegos: el puño del Pokémon se carga de electricidad (chispas que saltan y
// un brillo amarillo), se lanza y golpea al rival; justo en el impacto cae un rayo sobre él desde arriba y estalla en
// descargas (puede paralizar: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.28,VIAJE=.12,DUR=1.4;
CUSTOM['thunder-punch']={
 mv:{cu:'thunder-punch',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Puño Trueno',key:'thunder-punch',p:75,cd:3.8,c:1,r:300,u:0,tk:1,t:'elec',cat:'phy',acc:100,sty:'punch',cu:'thunder-punch',est:'contacto'}),
 start(m,tg,p){m.sc={id:'thunder-punch',t:0,p};nuevaFx('thunder-punch',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.14;shk=Math.max(shk,11);imp(C.x,C.y,'elec',1.5);destello(C.x,C.y,'#fef9c3',60);luz(tg.x,tg.y,'#facc15',160,.4);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(140,320),vy:Math.sin(a)*R(140,320),l:.35,c:i%2?'#fde047':'#fff',s:R(2,3),sh:'v',g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;if(!e.go){if(e.t<CARGA+VIAJE){const C=cen(o),k=clamp01(e.t/CARGA),x=C.x+Math.cos(o.a)*26,y=C.y+6;aura(x,y,22*k,22*k,'#facc15',.5*k);glow(x,y,11*k,'#fef9c3',k);
   if(Math.floor(T*30)%2)for(let i=0;i<3;i++){const an=R(0,7);relampago(x,y,x+Math.cos(an)*24*k,y+Math.sin(an)*24*k,{n:3,amp:5,w:1.5})}}return}
  const g=e.go,d=T-g.T0;if(d<.3){const a=1-d/.3;relampago(g.x+R(-8,8),g.y-240,g.x,g.y,{n:10,amp:22,w:4,a});glow(g.x,g.y,40*a,'#fef08a',a)}
  const u=d/.45;if(u<1){aura(g.x,g.y,50+u*30,50+u*30,'#facc15',.5*(1-u));if(u<.6)for(let i=0;i<5;i++){const an=i/5*PI*2+g.T0;relampago(g.x,g.y,g.x+Math.cos(an)*(40+u*50),g.y+Math.sin(an)*(30+u*40),{n:4,amp:10,w:2,a:1-u/.6})}estrella4(g.x,g.y,54*(1-u*.4),'#fff',1-u,u)}}
};
})();
