// Onda Ígnea (heat-wave) — como en los juegos: el Pokémon sopla una ola de aire abrasador: un frente ancho de calor naranja
// y rojo con el aire ondulando (calima) que barre hacia los rivales (los dos en 2v2: dobles-area.js) y los envuelve en
// llamas pequeñas. Puede quemar (lo pone el motor).
(()=>{
const CARGA=.25,VIAJE=.5,DUR=1.5;
CUSTOM['heat-wave']={
 mv:{cu:'heat-wave',est:'area'},
 fallback:()=>({n:'Onda Ígnea',key:'heat-wave',p:95,cd:4.2,c:1,r:260,u:0,t:'fire',cat:'spe',acc:90,sty:'storm',cu:'heat-wave'}),
 start(m,tg,p){m.sc={id:'heat-wave',t:0};nuevaFx('heat-wave',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.3*s.t/CARGA:0;return s.t>=CARGA+.4||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.A={x:A.x+Math.cos(o.a)*16,y:A.y}}if(!t.dead)e.C=cen(t);
  if(e.A&&e.C&&e.t>CARGA&&e.t<CARGA+VIAJE){const u=(e.t-CARGA)/VIAJE,x=lerp(e.A.x,e.C.x,u),y=lerp(e.A.y,e.C.y,u);for(let i=0;i<3;i++)pt({x:x+R(-40,40),y:y+R(-30,30),vx:R(-30,30),vy:-R(30,90),l:R(.3,.6),c:['#fde047','#fb923c','#ef4444'][i],s:R(2.5,5),g:1})}
  if(!e.ok&&e.t>=CARGA+VIAJE*.85&&!t.dead){e.ok=1;golpe(t,o,e.p);t.flash=.1;imp(e.C.x,e.C.y,'fire',1.3);shk=Math.max(shk,7)}
  if(e.ok&&e.t<CARGA+VIAJE+.5&&!t.dead&&Math.random()<.7)pt({x:t.x+R(-24,24),y:t.y-R(0,30),vx:R(-10,10),vy:-R(60,140),l:R(.3,.5),c:Math.random()<.5?'#fb923c':'#fde047',s:R(4,7),g:1})},
 edraw(e){if(!e.A||!e.C||e.t<CARGA)return;const A=e.A,C=e.C,an=Math.atan2(C.y-A.y,C.x-A.x),L=Math.hypot(C.x-A.x,C.y-A.y),nx=-Math.sin(an),ny=Math.cos(an),u=clamp01((e.t-CARGA)/VIAJE),f=e.t<CARGA+VIAJE+.25?1:clamp01(1-(e.t-CARGA-VIAJE-.25)/.3);if(f<=0)return;
  // frente de calor: varias líneas onduladas anchas que avanzan
  const x=A.x+Math.cos(an)*L*u,y=A.y+Math.sin(an)*L*u,w=40+u*50;aura(x,y,w*1.1,w*.9,'#ea580c',.45*f);
  cx.save();cx.lineCap='round';for(let i=0;i<4;i++){const back=i*16;for(const [lw,c] of [[8,'rgba(220,38,38,.45)'],[3,'#fdba74'],[1,'#fff7ed']]){cx.globalAlpha=f*(1-i*.2);cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();
   for(let j=-10;j<=10;j++){const q=j/10,ww=q*w,ox=Math.sin(q*6+T*16+i)*5;cx.lineTo(x-Math.cos(an)*back+nx*ww+Math.cos(an)*ox,y-Math.sin(an)*back+ny*ww+Math.sin(an)*ox)}cx.stroke()}}cx.restore()}
};
})();
