// Onda Anómala (eerie-impulse) — como en X e Y: el cuerpo del Pokémon emite ondas eléctricas extrañas, de color amarillo
// verdoso, que se expanden en anillos raros y parpadeantes hasta el rival y lo envuelven en chispas (baja mucho su
// At. Esp.: las flechas salen solas).
(()=>{
const CARGA=.25,VIAJE=.5,DUR=1.6;
CUSTOM['eerie-impulse']={
 mv:{cu:'eerie-impulse'},
 fallback:()=>({n:'Onda Anómala',key:'eerie-impulse',p:0,cd:9,c:1,r:320,u:0,t:'elec',cat:'sta',ef:{o:{spa:-2},d:'Rival: −2 At. Esp.'},acc:100,cu:'eerie-impulse'}),
 visual(m,tg){m.sc={id:'eerie-impulse',t:0};nuevaFx('eerie-impulse',m,tg,{life:DUR})},
 start(){},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.flash=s.t<CARGA+VIAJE&&Math.floor(s.t*16)%2?.04:0;return s.t>=CARGA+VIAJE||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x;e.oy=A.y}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}if(e.ox==null||e.cx==null){e.life=0;return}
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;if(!t.dead)t.flash=.08}},
 edraw(e){if(e.ox==null||e.cx==null)return;const an=Math.atan2(e.cy-e.oy,e.cx-e.ox),D=Math.hypot(e.cx-e.ox,e.cy-e.oy);
  if(e.t<CARGA+VIAJE){const k=clamp01(e.t/CARGA);aura(e.ox,e.oy,40,44,'#a3e635',.35*k);
   for(let i=0;i<4;i++){const q=(e.t-CARGA*.5-i*.1)/VIAJE;if(q<0||q>1)continue;const x=lerp(e.ox,e.cx,q),y=lerp(e.oy,e.cy,q),r=16+q*20;cx.save();cx.globalAlpha=(Math.floor(T*20+i)%2?.9:.5)*(1-q*.3);cx.strokeStyle=i%2?'#d9f99d':'#facc15';cx.lineWidth=3;cx.setLineDash([5,4]);cx.lineDashOffset=T*60;cx.beginPath();cx.ellipse(x,y,r*.45,r,an,0,7);cx.stroke();cx.restore()}}
  if(e.ok){const u=(e.t-CARGA-VIAJE)/.8;if(u<1){aura(e.cx,e.cy,44,48,'#84cc16',.4*(1-u));if(Math.floor(T*25)%2)for(let i=0;i<3;i++){const a=R(0,7);relampago(e.cx+Math.cos(a)*10,e.cy+Math.sin(a)*10,e.cx+Math.cos(a)*36,e.cy+Math.sin(a)*36,{n:3,amp:6,w:1.6,c:'#d9f99d',a:1-u})}}}}
};
})();
