// Voltio Cruel (wild-charge) — como en los juegos: el Pokémon se carga de electricidad hasta que los rayos le chisporrotean
// por todo el cuerpo, sale disparado dejando un rastro de relámpagos y choca contra el rival en una explosión eléctrica con
// rayos que salen en todas direcciones. Después la descarga le pasa factura a él (sale rebotado echando chispas: el daño de
// retroceso lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.4,VIAJE=.16,DUR=1.5,AM='#facc15';
CUSTOM['wild-charge']={
 mv:{cu:'wild-charge',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Voltio Cruel',key:'wild-charge',p:90,cd:4,c:1,r:300,u:0,tk:0,t:'elec',cat:'phy',acc:100,sty:'hit',cu:'wild-charge',est:'contacto'}),
 start(m,tg,p){m.sc={id:'wild-charge',t:0,p};nuevaFx('wild-charge',m,tg,{life:DUR,p,h:[]})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.42,rebote:1.3,sqz:.35,
  alCargar(u){if(Math.random()<.5)m.x+=R(-1.5,1.5)},
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);shk=Math.max(shk,14);imp(C.x,C.y,'elec',1.7);destello(C.x,C.y,'#fefce8',70);luz(C.x,C.y+24,'#fde047',150,.7);tg.flash=.15;
   for(let i=0;i<24;i++){const a=R(0,7),v=R(200,460);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:R(.25,.5),c:i%3?'#fde047':'#fff',s:R(2,4),sh:'v',g:1})}
   s.go={x:C.x,y:C.y,T0:T}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(o.sc&&o.sc.go&&!e.go){e.go=o.sc.go;e.reco=T}
  if(o.embiste){e.h.push({x:C.x,y:C.y});if(e.h.length>9)e.h.shift()}else if(e.h.length&&e.go)e.h.shift();
  // chispas que saltan del cuerpo mientras se carga y corre
  if(e.t<CARGA+VIAJE+.05)for(let i=0;i<2;i++){const a=R(0,7);pt({x:C.x+Math.cos(a)*26,y:C.y+Math.sin(a)*30,vx:Math.cos(a)*R(80,200),vy:Math.sin(a)*R(80,200),l:R(.12,.25),c:i?'#fff':'#fde047',s:R(1.5,3),sh:'v',g:1})}
  // retroceso: chispazos sobre él
  if(e.reco!=null&&T-e.reco<.45&&Math.random()<.5)pt({x:C.x+R(-20,20),y:C.y+R(-24,24),vx:R(-90,90),vy:R(-90,90),l:.18,c:'#fde047',s:R(2,3),sh:'v',g:1})},
 esuelo(e){const o=e.o,k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE+.1?1:clamp01(1-(e.t-CARGA-VIAJE-.1)/.3),C=cen(o);
  aura(o.x,o.y+2,58,26,'#ca8a04',.45*a*k);
  // resplandor amarillo detrás del cuerpo
  for(let i=0;i<6;i++){const f=Math.sin(T*30+i*1.7)*4;aura(C.x+Math.sin(i*1.05-2.6)*26,C.y-2-(i%3)*12+f,16,32,i%2?'#eab308':'#fde047',.55*a*k)}},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE+.1?1:clamp01(1-(e.t-CARGA-VIAJE-.1)/.3);
  // rayos que le recorren el cuerpo (más cuanto más cargado)
  if(a>0){const n=1+Math.floor(k*4);for(let i=0;i<n;i++){const a1=R(0,7),a2=a1+R(.8,1.8),r1=R(18,34),r2=R(18,34);
    relampago(C.x+Math.cos(a1)*r1,C.y+Math.sin(a1)*r1*1.15,C.x+Math.cos(a2)*r2,C.y+Math.sin(a2)*r2*1.15,{n:5,amp:9,w:2.2,c:AM,a:a*(.6+.4*k)})}
   glow(C.x,C.y,34*k,'#fef9c3',.35*a)}
  // rastro de relámpagos por donde ha pasado
  if(e.h.length>2){cx.save();for(let i=1;i<e.h.length;i++){const p=e.h[i-1],q=e.h[i];relampago(p.x+R(-6,6),p.y+R(-10,10),q.x+R(-6,6),q.y+R(-10,10),{n:3,amp:10,w:2.5*(i/e.h.length),c:AM,a:i/e.h.length})}cx.restore()}
  // explosión eléctrica en el rival: rayos que salen en estrella y parpadean
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u>=0&&u<1){const n=7;for(let i=0;i<n;i++){const an=i/n*PI*2+R(-.2,.2),L=(60+R(0,60))*(.6+u*.6);relampago(g.x,g.y,g.x+Math.cos(an)*L,g.y+Math.sin(an)*L*.8,{n:6,amp:12,w:3*(1-u*.6),c:AM,a:1-u,ramas:1})}
   estrella4(g.x,g.y,70*(1-u*.5),'#fef08a',1-u,u)}}}
};
})();
