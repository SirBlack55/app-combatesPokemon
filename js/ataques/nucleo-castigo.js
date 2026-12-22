// Núcleo Castigo (core-enforcer) — como en Sol y Luna: el Pokémon dispara un rayo verde que traza una «Z» enorme sobre
// el campo, por donde están los rivales (los dos en 2v2); la Z brilla y estalla en una explosión verde (anula la
// habilidad si el rival ya ha actuado: lo pone el motor).
(()=>{
const CARGA=.4,TRAZA=.45,DUR=2;
CUSTOM['core-enforcer']={
 mv:{cu:'core-enforcer',est:'area'},
 fallback:()=>({n:'Núcleo Castigo',key:'core-enforcer',p:100,cd:4.5,c:1,r:260,u:0,t:'dragon',cat:'spe',acc:100,sty:'beam',cu:'core-enforcer'}),
 start(m,tg,p){m.sc={id:'core-enforcer',t:0};nuevaFx('core-enforcer',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.25:0;return s.t>=CARGA+TRAZA+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x+Math.cos(o.a)*20;e.oy=A.y}if(e.Z==null&&e.t>=CARGA){const C=cen(t);e.Z=[[C.x-60,C.y-40],[C.x+60,C.y-40],[C.x-60,C.y+40],[C.x+60,C.y+40]]}
  if(e.t>=CARGA+TRAZA&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.14;const C=cen(t);imp(C.x,C.y,'dragon',1.7)}shk=Math.max(shk,14);const C=cen(t);destello(C.x,C.y,'#dcfce7',80);luz(t.x,t.y,'#22c55e',200,.6)}},
 edraw(e){if(e.ox==null)return;if(e.t<CARGA){const k=e.t/CARGA;glow(e.ox,e.oy,8+k*16,'#86efac',.9*k);return}if(!e.Z)return;
  const Z=e.Z,u=clamp01((e.t-CARGA)/TRAZA),fin=e.ok?clamp01(1-(e.t-CARGA-TRAZA)/.7):1;if(fin<=0)return;const segs=[[Z[0],Z[1]],[Z[1],Z[2]],[Z[2],Z[3]]],tot=u*3;
  if(!e.ok){const i=Math.min(2,Math.floor(tot)),q=tot-i,P=segs[i],x=lerp(P[0][0],P[1][0],q),y=lerp(P[0][1],P[1][1],q);rayoCapas(e.ox,e.oy,x,y,[[14,'rgba(34,197,94,.4)',1],[6,'#86efac',.9],[2,'#fff',1,'lighter']],1,.05)}
  cx.save();cx.lineCap='round';cx.lineJoin='round';cx.globalCompositeOperation='lighter';for(const [lw,c] of [[22,'rgba(22,163,74,.4)'],[10,'#4ade80'],[3,'#f0fdf4']]){cx.globalAlpha=fin;cx.strokeStyle=c;cx.lineWidth=lw*(e.ok?1+(1-fin)*.6:1);cx.beginPath();cx.moveTo(Z[0][0],Z[0][1]);
   for(let i=0;i<3;i++){const q=clamp01(tot-i);if(q<=0)break;const P=segs[i];cx.lineTo(lerp(P[0][0],P[1][0],q),lerp(P[0][1],P[1][1],q))}cx.stroke()}cx.restore();
  if(e.ok){const w=1-fin;const C=[(Z[0][0]+Z[3][0])/2,(Z[0][1]+Z[3][1])/2];aura(C[0],C[1],80+w*60,60+w*40,'#16a34a',.5*fin);estrella4(C[0],C[1],90*fin,'#f0fdf4',fin,w)}}
};
})();
