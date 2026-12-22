// Viento Plata (silver-wind) — como en los juegos: el Pokémon bate las alas y levanta una ráfaga de escamas plateadas
// brillantes que vuelan en remolino hacia el rival y lo envuelven centelleando (puede subir todas las características
// del usuario: lo pone el motor).
(()=>{
const CARGA=.25,VIAJE=.5,DUR=1.7,N=40;
CUSTOM['silver-wind']={
 mv:{cu:'silver-wind'},
 fallback:()=>({n:'Viento Plata',key:'silver-wind',p:60,cd:3.2,c:1,r:260,u:0,t:'bug',cat:'spe',acc:100,sty:'storm',cu:'silver-wind'}),
 start(m,tg,p){m.sc={id:'silver-wind',t:0};nuevaFx('silver-wind',m,tg,{life:DUR,p,es:Array.from({length:N},()=>({d:R(0,.25),o:R(-30,30),f:R(0,6),s:R(2.5,4.5),w:R(8,16)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA+.3?.12*Math.sin(s.t*40):0;return s.t>=CARGA+.35||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x;e.oy=A.y}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.1;shk=Math.max(shk,6);imp(e.cx,e.cy,'bug',1.2)}},
 edraw(e){if(e.ox==null||e.cx==null||e.t<CARGA*.5)return;const an=Math.atan2(e.cy-e.oy,e.cx-e.ox),nx=-Math.sin(an),ny=Math.cos(an);
  for(const s of e.es){const q=(e.t-CARGA-s.d)/VIAJE;let x,y,a;
   if(q<1){if(q<0)continue;x=lerp(e.ox,e.cx,q)+nx*(s.o*(1-q*.5)+Math.sin(q*12+s.f)*s.w);y=lerp(e.oy,e.cy,q)+ny*(s.o*(1-q*.5)+Math.sin(q*12+s.f)*s.w);a=1}
   else{const w=q-1;if(w>1.4)continue;const b=s.f+w*10,r=24+Math.sin(s.f)*10;x=e.cx+Math.cos(b)*r;y=e.cy+Math.sin(b)*r*.6-w*10;a=1-w/1.4}
   const fl=.5+.5*Math.sin(T*20+s.f);cx.save();cx.globalAlpha=a;cx.translate(x,y);cx.rotate(T*6+s.f);cx.fillStyle=fl>.7?'#fff':'#cbd5e1';cx.beginPath();cx.moveTo(0,-s.s);cx.lineTo(s.s*.6,0);cx.lineTo(0,s.s);cx.lineTo(-s.s*.6,0);cx.closePath();cx.fill();cx.restore()}
  if(e.ok){const u=(e.t-CARGA-VIAJE)/.8;if(u<1)aura(e.cx,e.cy,44,48,'#e2e8f0',.35*(1-u))}}
};
})();
