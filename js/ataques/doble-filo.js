// Doble Filo (double-edge): el Pokémon se envuelve en energía blanca a toda potencia, carga con imágenes residuales y
// líneas de velocidad, choca con una explosión en estrella y sale rebotado él también (el daño de retroceso lo pone el motor).
(()=>{
const CARGA=.32,VIAJE=.18,DUR=1.3;
CUSTOM['double-edge']={
 mv:{cu:'double-edge',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Doble Filo',key:'double-edge',p:120,cd:4.5,c:1,r:300,u:0,tk:0,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'double-edge',est:'contacto'}),
 start(m,tg,p){m.sc={id:'double-edge',t:0,p};nuevaFx('double-edge',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:1.4,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);shk=Math.max(shk,13);imp(C.x,C.y,'normal',1.6);destello(C.x,C.y,'#fff',60);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(220,420),vy:Math.sin(a)*R(220,420),l:.3,c:'#fff',s:R(4,8),sh:'k',r:a})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,7);
  if(e.t<CARGA){const a=R(0,7);pt({x:o.x+Math.cos(a)*50,y:o.y-30+Math.sin(a)*40,vx:-Math.cos(a)*200,vy:-Math.sin(a)*160,l:.25,c:'#fff',s:R(2,3.5),g:1})}
  if(o.embiste)for(let i=0;i<3;i++)pt({x:o.x+R(-30,30),y:o.y-R(5,60),vx:-Math.cos(o.a)*R(300,500),vy:-Math.sin(o.a)*R(300,500),l:.15,c:'#fff',s:R(4,7),sh:'k',r:o.a,g:1})},
 esuelo(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE?1:clamp01(1-(e.t-CARGA-VIAJE)/.3);aura(o.x,o.y+2,56,26,'#e5e7eb',.45*a);elipse(o.x,o.y+4,40,'#fff',.7*a,3);
  // aura blanca a toda potencia detrás del cuerpo (se ve por los bordes)
  for(let i=0;i<7;i++){const f=Math.sin(T*16+i*1.7)*5;aura(C.x+Math.sin(i*.9-2.7)*28,C.y-4-(i%3)*12+f,20,36,'#f8fafc',.7*a*k)}},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE+.05?1:clamp01(1-(e.t-CARGA-VIAJE-.05)/.25);if(a<=0)return;
  dibujaRastro(e,o,'brightness(3) saturate(0)');
  for(let i=0;i<3;i++){const q=(T*2+i/3)%1;cx.save();cx.globalAlpha=.7*a*k*(1-q);cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.ellipse(C.x,C.y+10,30+q*14,(30+q*14)*1.2,0,0,7);cx.stroke();cx.restore()}}
};
})();
