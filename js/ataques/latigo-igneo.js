// Látigo Ígneo (fire-lash) — como en Espada y Escudo: el Pokémon hace aparecer un látigo de fuego que ondula en el aire
// y le da al rival un latigazo ardiente con un chasquido de llamas (baja su Defensa: las flechas salen solas). Golpe a
// distancia sin moverse del sitio.
(()=>{
const SALE=.25,DUR=1.4;
CUSTOM['fire-lash']={
 mv:{cu:'fire-lash',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Látigo Ígneo',key:'fire-lash',p:80,cd:3.9,c:1,r:260,u:0,tk:0,t:'fire',cat:'phy',acc:100,sty:'slash',cu:'fire-lash',est:'distancia'}),
 start(m,tg,p){m.sc={id:'fire-lash',t:0};nuevaFx('fire-lash',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.tilt=s.t<SALE?-.25:s.t<SALE+.12?.25:0;return s.t>=SALE+.4||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x;e.oy=A.y}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}
  if(e.t>=SALE+.12&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.12;shk=Math.max(shk,10);imp(e.cx,e.cy,'fire',1.4);luz(t.x,t.y,'#f97316',140,.4);for(let i=0;i<16;i++){const a=R(0,7);pt({x:e.cx,y:e.cy,vx:Math.cos(a)*R(100,260),vy:Math.sin(a)*R(100,260)-60,l:R(.3,.6),c:['#fde047','#f97316','#dc2626'][i%3],s:R(3,6),g:1})}}},
 edraw(e){if(e.ox==null||e.cx==null)return;const an=Math.atan2(e.cy-e.oy,e.cx-e.ox),nx=-Math.sin(an),ny=Math.cos(an),D=Math.hypot(e.cx-e.ox,e.cy-e.oy);
  let k,sw;if(e.t<SALE){k=.35;sw=1}else if(e.t<SALE+.12){k=lerp(.35,1,(e.t-SALE)/.12);sw=1-2*(e.t-SALE)/.12}else{k=clamp01(1-(e.t-SALE-.12)/.35);sw=-1}if(k<=0)return;
  const P=[];for(let i=0;i<=16;i++){const q=i/16,d=q*D*k,curve=Math.sin(q*PI)*50*sw+Math.sin(q*10-T*24)*6*q;P.push([e.ox+Math.cos(an)*d+nx*curve,e.oy-10+Math.sin(an)*d+ny*curve-Math.sin(q*PI)*20])}
  cx.save();cx.lineCap='round';cx.lineJoin='round';cx.globalCompositeOperation='lighter';for(const [lw,c] of [[16,'rgba(220,38,38,.55)'],[8,'#f97316'],[3,'#fde047']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke()}cx.restore();
  if(Math.random()<.6){const p=P[Math.floor(R(4,17))];pt({x:p[0],y:p[1],vx:R(-20,20),vy:-R(40,100),l:.3,c:'#fdba74',s:R(2,4),g:1})}
  if(e.ok){const u=(e.t-SALE-.12)/.4;if(u<1){estrella4(e.cx,e.cy,50*(1-u*.4),'#fff7ed',1-u,u);aura(e.cx,e.cy,40+u*30,40+u*30,'#ea580c',.5*(1-u))}}}
};
})();
