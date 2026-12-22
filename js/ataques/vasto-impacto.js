// Vasto Impacto (breaking-swipe) — como en Espada y Escudo: el Pokémon gira sobre sí mismo y barre a su alrededor con la
// cola (o el cuerpo) en un arco enorme de energía dracónica morada y azul que golpea a los rivales cercanos (los dos en
// 2v2) y les baja el Ataque (las flechas salen solas).
(()=>{
const CARGA=.25,GIRO=.3,DUR=1.4,RAD=120;
CUSTOM['breaking-swipe']={
 mv:{cu:'breaking-swipe',est:'area'},
 fallback:()=>({n:'Vasto Impacto',key:'breaking-swipe',p:60,cd:3.2,c:1,r:200,u:0,t:'dragon',cat:'phy',acc:100,sty:'storm',cu:'breaking-swipe'}),
 start(m,tg,p){m.sc={id:'breaking-swipe',t:0,a0:m.a};nuevaFx('breaking-swipe',m,tg,{life:DUR,p,a0:tg?Math.atan2(tg.y-m.y,tg.x-m.x):m.a})},
 run(m,dt,s){if(s.t<CARGA){m.sqz=.25*s.t/CARGA;m.tilt=-.3*s.t/CARGA}else if(s.t<CARGA+GIRO){m.sqz=0;m.tilt=Math.sin((s.t-CARGA)/GIRO*PI*2)*.4}else m.tilt=0;return s.t>=CARGA+GIRO+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(!o.dead){e.x=o.x;e.y=o.y}
  if(e.t>=CARGA+GIRO*.5&&!e.ok){e.ok=1;shk=Math.max(shk,10);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'dragon',1.5);for(let i=0;i<12;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,280),vy:Math.sin(a)*R(120,280),l:.5,c:i%2?'#818cf8':'#c4b5fd',s:R(3,5),g:1})}}}},
 esuelo(e){if(e.x==null||e.t<CARGA)return;const u=clamp01((e.t-CARGA)/(DUR-CARGA));elipse(e.x,e.y+2,30+u*RAD*1.2,'#6366f1',(1-u)*.7,6*(1-u)+1,.4)},
 edraw(e){if(e.x==null)return;const cx0=e.x,cy0=e.y-16;
  if(e.t<CARGA){const k=e.t/CARGA;aura(cx0,cy0,40,44,'#4f46e5',.4*k);return}
  const u=clamp01((e.t-CARGA)/GIRO),f=e.t<CARGA+GIRO?1:clamp01(1-(e.t-CARGA-GIRO)/.5);if(f<=0)return;const fin=e.a0-PI+u*PI*2.2,ini=Math.max(e.a0-PI,fin-2.4);
  cx.save();cx.lineCap='round';for(const [lw,c,r] of [[34,'rgba(79,70,229,.35)',RAD*.75],[18,'#818cf8',RAD*.75],[7,'#e0e7ff',RAD*.75],[10,'rgba(56,189,248,.5)',RAD*.5]]){cx.globalAlpha=f;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.ellipse(cx0,cy0,r,r*.55,0,ini,fin);cx.stroke()}cx.restore();
  for(let i=0;i<5;i++){const an=fin-i*.3,r=RAD*.75;estrella4(cx0+Math.cos(an)*r,cy0+Math.sin(an)*r*.55,10-i*1.5,'#eef2ff',f*(1-i*.18),T*6+i)}}
};
})();
