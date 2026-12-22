// Voz Cautivadora (disarming-voice) — como en los juegos: el Pokémon suelta un grito encantador: ondas de sonido rosas en
// forma de corazón que se abren en anillo y alcanzan a los rivales (los dos en 2v2: dobles-area.js) sin fallar nunca
// (lo pone el motor).
(()=>{
const CARGA=.18,VEL=460,RMAX=340,DUR=1.3;
function corazon(x,y,s,a,rot){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.fillStyle='#f9a8d4';cx.strokeStyle='#be185d';cx.lineWidth=1.3;cx.beginPath();
 cx.moveTo(0,s*.35);cx.bezierCurveTo(-s*1.1,-s*.3,-s*.5,-s*1.05,0,-s*.45);cx.bezierCurveTo(s*.5,-s*1.05,s*1.1,-s*.3,0,s*.35);cx.closePath();cx.fill();cx.stroke();cx.restore()}
CUSTOM['disarming-voice']={
 mv:{cu:'disarming-voice',est:'area'},
 fallback:()=>({n:'Voz Cautivadora',key:'disarming-voice',p:40,cd:2.8,c:1,r:260,u:0,t:'fairy',cat:'spe',acc:0,sty:'storm',cu:'disarming-voice'}),
 start(m,tg,p){m.sc={id:'disarming-voice',t:0};const A=cen(m);nuevaFx('disarming-voice',m,tg,{life:DUR,p,D:Math.hypot(tg.x-m.x,tg.y-m.y),x:A.x,y:A.y-6})},
 run(m,dt,s){m.tilt=s.t<.5?-.12:0;m.z=s.t<.5?Math.abs(Math.sin(s.t*12))*5:0;return s.t>=.6||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}const r=(e.t-CARGA)*VEL;
  if(!e.ok&&t&&!t.dead&&r>=e.D-10){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'fairy',1.1)}},
 edraw(e){if(e.t<CARGA)return;for(let k=0;k<3;k++){const r=(e.t-CARGA-k*.1)*VEL;if(r<10||r>RMAX)continue;const a=1-r/RMAX;
  elipse(e.x,e.y,r,'#f472b6',a*.8,4,.55);for(let i=0;i<10;i++){const an=i/10*PI*2+k*.3;corazon(e.x+Math.cos(an)*r,e.y+Math.sin(an)*r*.55,7+r*.02,a,an+PI/2)}}}
};
})();
