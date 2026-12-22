// Calcinación (incinerate) — como en Blanco y Negro: el Pokémon lanza una oleada de fuego que barre el suelo en abanico
// hacia los rivales (los dos en 2v2), con llamas altas que avanzan; al pasar los calcina (y quema la baya que lleven:
// lo pone el motor). Deja el suelo ardiendo.
(()=>{
const CARGA=.25,VIAJE=.5,DUR=1.7,N=9;
CUSTOM['incinerate']={
 mv:{cu:'incinerate',est:'area'},
 fallback:()=>({n:'Calcinación',key:'incinerate',p:60,cd:3.2,c:1,r:260,u:0,t:'fire',cat:'spe',acc:100,sty:'storm',cu:'incinerate'}),
 start(m,tg,p){m.sc={id:'incinerate',t:0};nuevaFx('incinerate',m,tg,{life:DUR,p,ll:Array.from({length:N},(_,i)=>({of:(i/(N-1)-.5)*.9,ph:R(0,6)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.3*s.t/CARGA:s.t<CARGA+.15?-.2:0;return s.t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}if(e.t<CARGA&&!o.dead){e.x0=o.x;e.y0=o.y;e.an=Math.atan2(t.y-o.y,t.x-o.x);e.D=Math.hypot(t.x-o.x,t.y-o.y)}if(e.x0==null){e.life=0;return}
  if(e.t>=CARGA+VIAJE*.9&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'fire',1.5);luz(t.x,t.y,'#f97316',160,.5)}shk=Math.max(shk,9);rastroFuego(o,lerp(e.x0,t.x,.5),lerp(e.y0,t.y,.5),t.x,t.y,{w:26,dura:2.5})}},
 edraw(e){if(e.x0==null||e.t<CARGA)return;const u=clamp01((e.t-CARGA)/VIAJE),a=clamp01((DUR-e.t)/.5),r=30+u*(e.D+30);
  cx.save();cx.globalCompositeOperation='lighter';for(const l of e.ll){const b=e.an+l.of,x=e.x0+Math.cos(b)*r,y=e.y0+Math.sin(b)*r*.75,h=(70+Math.sin(T*20+l.ph)*18)*(1-Math.abs(l.of)*.6)*(e.t<CARGA+VIAJE?1:a),w=18;
   const g=cx.createLinearGradient(0,y,0,y-h);g.addColorStop(0,'rgba(220,38,38,.85)');g.addColorStop(.5,'rgba(249,115,22,.8)');g.addColorStop(1,'rgba(253,224,71,0)');cx.fillStyle=g;cx.globalAlpha=a;
   cx.beginPath();cx.moveTo(x-w,y);cx.quadraticCurveTo(x-w,y-h*.4,x+Math.sin(T*14+l.ph)*5,y-h);cx.quadraticCurveTo(x+w,y-h*.4,x+w,y);cx.closePath();cx.fill()}cx.restore();
  cx.save();cx.globalAlpha=.5*a;cx.strokeStyle='#ea580c';cx.lineWidth=10;cx.beginPath();cx.ellipse(e.x0,e.y0,r,r*.75,0,e.an-.5,e.an+.5);cx.stroke();cx.restore()}
};
})();
