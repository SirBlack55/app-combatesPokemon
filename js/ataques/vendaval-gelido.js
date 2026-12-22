// Vendaval Gélido (bleakwind-storm) — como en Leyendas Arceus: el Pokémon desata una tormenta de viento helado: ráfagas
// blancas y azuladas con copos de nieve y escarcha barren el campo en remolinos hacia los rivales (los dos en 2v2) y los
// envuelven en un torbellino gélido (puede congelar: lo pone el motor).
(()=>{
const CARGA=.3,VIAJE=.5,DUR=2,N=36;
CUSTOM['bleakwind-storm']={
 mv:{cu:'bleakwind-storm',est:'area'},
 fallback:()=>({n:'Vendaval Gélido',key:'bleakwind-storm',p:100,cd:4.5,c:1,r:260,u:0,t:'flying',cat:'spe',acc:80,sty:'storm',cu:'bleakwind-storm'}),
 start(m,tg,p){m.sc={id:'bleakwind-storm',t:0};nuevaFx('bleakwind-storm',m,tg,{life:DUR,p,co:Array.from({length:N},()=>({d:R(0,.3),o:R(-60,60),f:R(0,6),s:R(2,4)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.tilt=s.t<CARGA+.4?Math.sin(s.t*24)*.12:0;return s.t>=CARGA+.45||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x;e.oy=A.y}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}if(e.ox==null||e.cx==null){e.life=0;return}
  if(e.t>CARGA&&e.t<CARGA+.8)shk=Math.max(shk,3);
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.12;imp(e.cx,e.cy,'ice',1.5)}shk=Math.max(shk,9)}},
 edraw(e){if(e.ox==null||e.cx==null||e.t<CARGA*.5)return;const an=Math.atan2(e.cy-e.oy,e.cx-e.ox),nx=-Math.sin(an),ny=Math.cos(an),a=clamp01((DUR-e.t)/.4);
  cx.save();cx.lineCap='round';for(let i=0;i<6;i++){const q=((e.t-CARGA)*1.6+i/6)%1;if(e.t<CARGA)break;const x=lerp(e.ox,e.cx+Math.cos(an)*40,q),y=lerp(e.oy,e.cy,q)+ny*Math.sin(i*2.3)*40,L=60;cx.globalAlpha=a*(1-q)*.7;cx.strokeStyle=i%2?'#e0f2fe':'#fff';cx.lineWidth=4;cx.beginPath();cx.moveTo(x-Math.cos(an)*L,y-Math.sin(an)*L+nx*0);cx.quadraticCurveTo(x,y-14,x+Math.cos(an)*L*.4,y+Math.sin(an)*L*.4);cx.stroke()}cx.restore();
  for(const c of e.co){const q=(e.t-CARGA-c.d)/VIAJE;let x,y,al;if(q<0)continue;
   if(q<1){x=lerp(e.ox,e.cx,q)+nx*c.o*(1-q*.6)+Math.sin(q*10+c.f)*10;y=lerp(e.oy,e.cy,q)+ny*c.o*(1-q*.6);al=1}
   else{const w=q-1;if(w>1.6)continue;const b=c.f+w*12,r=26+Math.abs(c.o)*.4;x=e.cx+Math.cos(b)*r;y=e.cy+Math.sin(b)*r*.6-w*12;al=1-w/1.6}
   cx.save();cx.globalAlpha=a*al;cx.strokeStyle='#fff';cx.lineWidth=1.3;cx.translate(x,y);cx.rotate(T*3+c.f);for(let j=0;j<3;j++){cx.rotate(PI/3);cx.beginPath();cx.moveTo(-c.s,0);cx.lineTo(c.s,0);cx.stroke()}cx.restore()}
  if(e.ok){const u=(e.t-CARGA-VIAJE)/1.1;if(u<1){aura(e.cx,e.cy,56,60,'#bae6fd',.45*(1-u));cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#f0f9ff';cx.lineWidth=3;for(let i=0;i<3;i++){const an2=T*10+i*2.1;cx.beginPath();cx.ellipse(e.cx,e.cy,40+i*6,18+i*3,0,an2,an2+2);cx.stroke()}cx.restore()}}}
};
})();
