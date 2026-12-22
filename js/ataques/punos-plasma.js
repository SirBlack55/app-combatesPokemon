// Puños Plasma (plasma-fists) — como en Ultrasol y Ultraluna: los puños del Pokémon se cargan de plasma eléctrico
// azul y amarillo; se lanza y le da al rival una ráfaga de puñetazos eléctricos seguidos, cada uno con su chispazo,
// y remata con una descarga (los ataques Normal pasan a Eléctrico: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.12,DUR=1.6,RAF=[0,.07,.14,.21,.3];
CUSTOM['plasma-fists']={
 mv:{cu:'plasma-fists',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Puños Plasma',key:'plasma-fists',p:100,cd:4.5,c:1,r:300,u:0,tk:1,t:'elec',cat:'phy',acc:100,sty:'punch',cu:'plasma-fists',est:'contacto'}),
 start(m,tg,p){m.sc={id:'plasma-fists',t:0,p};nuevaFx('plasma-fists',m,tg,{life:DUR,p,ra:RAF.map(()=>({dx:R(-18,18),dy:R(-18,18)}))})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.5,rebote:.7,sep:28,alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T,tg}}});
  if(s.go&&!m.dead){const d=T-s.go.T0;if(d<.35)m.x+=Math.sin(d*110)*1.4}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;const g=e.go;if(!g)return;const d=T-g.T0;
  RAF.forEach((q,i)=>{if(d>=q&&!e['r'+i]){e['r'+i]=1;const r=e.ra[i];imp(g.x+r.dx,g.y+r.dy,'elec',.9);shk=Math.max(shk,6+i*2);if(g.tg&&!g.tg.dead)g.tg.flash=.05}});
  if(d>=.36&&!e.fin){e.fin=1;shk=Math.max(shk,13);destello(g.x,g.y,'#eff6ff',70);luz(g.x,g.y+30,'#60a5fa',180,.5)}},
 edraw(e){const o=e.o,C=cen(o);if(!e.go){const k=clamp01(e.t/CARGA);for(const sg of [-1,1]){const x=C.x+Math.cos(o.a)*20-Math.sin(o.a)*sg*14,y=C.y+6+Math.cos(o.a)*sg*6;aura(x,y,18*k,18*k,'#3b82f6',.6*k);glow(x,y,8*k,'#fde047',k);if(Math.floor(T*30)%2){const an=R(0,7);relampago(x,y,x+Math.cos(an)*20*k,y+Math.sin(an)*20*k,{n:3,amp:5,w:1.5,c:'#93c5fd'})}}return}
  const g=e.go,d=T-g.T0;RAF.forEach((q,i)=>{const u=(d-q)/.2;if(u<0||u>=1)return;const r=e.ra[i],x=g.x+r.dx,y=g.y+r.dy;aura(x,y,22*(1-u),22*(1-u),'#3b82f6',.6*(1-u));relampago(x,y,x+R(-30,30),y+R(-30,30),{n:3,amp:6,w:2,c:i%2?'#fde047':'#93c5fd',a:1-u})});
  const u=(d-.36)/.5;if(u>0&&u<1){aura(g.x,g.y,60+u*40,60+u*40,'#2563eb',.55*(1-u));if(u<.6)for(let i=0;i<6;i++){const an=i/6*PI*2+g.T0;relampago(g.x,g.y,g.x+Math.cos(an)*(50+u*50),g.y+Math.sin(an)*(40+u*40),{n:5,amp:12,w:2.5,c:i%2?'#fde047':'#bfdbfe',a:1-u/.6})}estrella4(g.x,g.y,70*(1-u*.4),'#fff',1-u,u)}}
};
})();
