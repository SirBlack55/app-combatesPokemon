// Envite Ígneo (flare-blitz): el Pokémon se prende entero en llamas como un cometa de fuego, carga dejando una estela
// de fuego y quemaduras en el suelo, y estalla contra el rival en una explosión de llamas (el retroceso lo pone el motor).
(()=>{
const CARGA=.36,VIAJE=.2,DUR=1.5;
CUSTOM['flare-blitz']={
 mv:{cu:'flare-blitz',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Envite Ígneo',key:'flare-blitz',p:120,cd:4.5,c:1,r:300,u:0,tk:0,t:'fire',cat:'phy',acc:100,sty:'hit',cu:'flare-blitz',est:'contacto'}),
 start(m,tg,p){m.sc={id:'flare-blitz',t:0,p};nuevaFx('flare-blitz',m,tg,{life:DUR,p,q:[]})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:1.2,sqz:.4,
  alGolpe(tg){golpe(tg,m,s.p);rastroFuego(m,tg.x,tg.y,tg.x,tg.y,{w:30});const C=cen(tg);shk=Math.max(shk,14);imp(C.x,C.y,'fire',1.8);luz(C.x,C.y+20,'#f97316',150,.7);destello(C.x,C.y,'#fef3c7',60);
   for(let i=0;i<30;i++){const a=R(0,7),v=R(150,380);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,l:R(.4,.8),c:['#fde047','#f97316','#dc2626'][i%3],s:R(4,8),g:i%3==0?1:0})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  const on=e.t<CARGA+VIAJE+.25;
  if(on)for(let i=0;i<3;i++)pt({x:C.x+R(-20,20),y:C.y+R(-10,26),vx:R(-30,30)-(o.embiste?Math.cos(o.a)*300:0),vy:-R(80,180),l:R(.3,.5),c:['#fde047','#f97316','#dc2626'][i],s:R(4,8),g:i==0?1:0});
  // rastro calcinado con llamas por donde pasa la carga
  const s=o.sc;if(o.embiste&&s&&s.x0!=null){if(!e.rastro)e.rastro=rastroFuego(o,s.x0,s.y0,s.x1,s.y1,{w:16,rev:0});const L=Math.hypot(s.x1-s.x0,s.y1-s.y0)||1;e.rastro.rev=Math.max(e.rastro.rev,clamp01(Math.hypot(o.x-s.x0,o.y-s.y0)/L))}
  if(s&&s.h&&e.rastro)e.rastro.rev=1},
 esuelo(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE+.25?1:clamp01(1-(e.t-CARGA-VIAJE-.25)/.3);aura(o.x,o.y+2,64,30,'#c2410c',.5*a);
  // la mayor parte del fuego va detrás del cuerpo (cola de cometa al cargar)
  const back=o.embiste?1:0,ax=-Math.cos(o.a),ay=-Math.sin(o.a);
  for(let i=0;i<12;i++){const f=(T*3+i/12)%1,x=C.x+Math.sin(i*2.3)*26+ax*back*f*80,y=C.y+18-f*62+ay*back*f*40,r=(26-f*14)*k;cx.save();cx.globalAlpha=(1-f)*.9*a;cx.drawImage(humoSpr(i%2?'#dc2626':'#f97316'),x-r,y-r*1.4,r*2,r*2.8);cx.restore()}},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE+.25?1:clamp01(1-(e.t-CARGA-VIAJE-.25)/.3);if(a<=0)return;
  // el Pokémon envuelto en fuego: capas de llamas (rojo/naranja normal, núcleo amarillo sumado) + cola de cometa al cargar
  const back=o.embiste?1:0,ax=-Math.cos(o.a),ay=-Math.sin(o.a);
  for(let i=0;i<4;i++){const f=(T*3+i/4)%1,x=C.x+Math.sin(i*2.3)*26+ax*back*f*70,y=C.y+22-f*40+ay*back*f*40,r=(16-f*9)*k;cx.save();cx.globalAlpha=(1-f)*.6*a;cx.drawImage(humoSpr(i%2?'#dc2626':'#f97316'),x-r,y-r*1.4,r*2,r*2.8);cx.restore()}
  cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const f=(T*3.6+i/5)%1,x=C.x+Math.sin(i*1.9)*14,y=C.y+12-f*46,r=13-f*8;cx.globalAlpha=(1-f)*.8*a*k;cx.drawImage(glowSpr('#fde047'),x-r,y-r*1.3,r*2,r*2.6)}cx.restore()}
};
})();
