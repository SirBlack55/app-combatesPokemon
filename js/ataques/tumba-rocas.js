// Tumba Rocas (rock-tomb) — como en los juegos: caen del cielo rocas grandes alrededor del rival, una tras otra, y se
// quedan clavadas en círculo encerrándolo como una tumba (polvo en cada caída); luego se desmoronan. La bajada de
// Velocidad la enseñan las flechas automáticas de _fx.js.
(()=>{
const DUR=1.9,N=6,CAE=.3,SEP=.07,QUEDA=1.3;
CUSTOM['rock-tomb']={
 mv:{cu:'rock-tomb',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Tumba Rocas',key:'rock-tomb',p:60,cd:3.4,c:1,r:260,u:0,tk:0,t:'rock',cat:'phy',acc:95,sty:'hit',cu:'rock-tomb',est:'distancia'}),
 start(m,tg,p){m.sc={id:'rock-tomb',t:0};nuevaFx('rock-tomb',m,tg,{life:DUR,p,x:tg.x,y:tg.y,ro:Array.from({length:N},(_,i)=>({a:i/N*PI*2+R(-.15,.15),d:CAE+i*SEP,s:R(22,28),k:i%6,r:R(-.3,.3)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<.25?.3:0;m.z=s.t<.25?Math.sin(s.t/.25*PI)*8:0;return s.t>=.45||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(t&&!t.dead&&e.t<CAE){e.x=t.x;e.y=t.y}
  for(const r of e.ro)if(!r.ok&&e.t>=r.d+.15){r.ok=1;shk=Math.max(shk,5);const x=e.x+Math.cos(r.a)*40,y=e.y+Math.sin(r.a)*16;escombros(x,y,'#78716c',5,180);humo(x,y,'#a8a29e',2,12)}
  if(!e.ok&&e.t>=CAE+.2){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'rock',1.3)}}
  if(e.t>=QUEDA&&!e.rompe){e.rompe=1;for(const r of e.ro)escombros(e.x+Math.cos(r.a)*40,e.y+Math.sin(r.a)*16,'#78716c',4,160)}},
 esuelo(e){for(const r of e.ro){const x=e.x+Math.cos(r.a)*40,y=e.y+Math.sin(r.a)*16;if(e.t<r.d+.15){const k=clamp01((e.t-r.d+.25)/.4);sombra(x,y+2,r.s*k,.35*k)}else if(e.t<QUEDA)sombra(x,y+2,r.s,.35)}},
 edraw(e){for(const r of [...e.ro].sort((a,b)=>Math.sin(a.a)-Math.sin(b.a))){const x=e.x+Math.cos(r.a)*40,y=e.y+Math.sin(r.a)*16;if(e.t<r.d-.1)continue;
  const u=clamp01((e.t-r.d+.1)/.25),yy=y-r.s*.7-(1-u)*(1-u)*220,a=e.t<QUEDA?1:clamp01(1-(e.t-QUEDA)/.3);roca(x,yy,r.s,r.r,r.k,a)}}
};
})();
