// Desquite (revenge) — como en los juegos: el Pokémon aguanta el golpe y se devuelve con rabia: se le encienden unas
// marcas de enfado rojas, se lanza y le da al rival un puñetazo tremendo con un estallido rojo y naranja. Si le han
// golpeado justo antes pega el doble (lo pone el motor) y entonces el aura es más intensa. Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.12,DUR=1.4;
CUSTOM['revenge']={
 mv:{cu:'revenge',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Desquite',key:'revenge',p:60,cd:3.4,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'punch',cu:'revenge',est:'contacto'}),
 start(m,tg,p){m.sc={id:'revenge',t:0,p};nuevaFx('revenge',m,tg,{life:DUR,p,doble:T-(m.dmgT==null?-99:m.dmgT)<3})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,sqz:.35,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,11);imp(C.x,C.y,'fighting',1.5);destello(C.x,C.y,'#fed7aa',56)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o),f=e.doble?1.4:1;const k=e.go?clamp01(1-(T-e.go.T0)/.2):clamp01(e.t/CARGA);
  if(k>0){aura(C.x,C.y,40*f,46*f,'#dc2626',.45*k*(.7+.3*Math.sin(T*25)));const x=C.x+Math.cos(o.a)*26,y=C.y+6;glow(x,y,14*k*f,'#fb923c',.9*k);
   cx.save();cx.globalAlpha=k;cx.strokeStyle='#ef4444';cx.lineWidth=3;cx.lineCap='round';for(let i=0;i<4;i++){cx.save();cx.translate(C.x+22,C.y-30);cx.rotate(i*PI/2+PI/4);cx.beginPath();cx.moveTo(4,-3);cx.quadraticCurveTo(8,0,4,3);cx.stroke();cx.restore()}cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){aura(g.x,g.y,50+u*40,50+u*40,'#ea580c',.55*(1-u));estrella5(g.x,g.y,58*f*(1-u*.4),'#fb923c',1-u,u);estrella4(g.x,g.y,40*(1-u*.4),'#fff',1-u,-u);for(let i=0;i<2;i++){const q=clamp01(u*1.4-i*.2);elipse(g.x,g.y,14+q*70,'#fdba74',1-q,4*(1-q)+1,.8)}}}}
};
})();
