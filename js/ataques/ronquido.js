// Ronquido (snore) — como en los juegos: el Pokémon, dormido, suelta un ronquido tremendo: de su boca salen unas «Z»
// gigantes y ondas de sonido que cruzan el campo y golpean al rival haciéndole vibrar (solo se puede usar dormido y
// puede hacer retroceder: lo pone el motor).
(()=>{
const CARGA=.3,VIAJE=.45,DUR=1.5;
CUSTOM['snore']={
 mv:{cu:'snore'},
 fallback:()=>({n:'Ronquido',key:'snore',p:50,cd:3,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'orb',cu:'snore'}),
 start(m,tg,p){m.sc={id:'snore',t:0};nuevaFx('snore',m,tg,{life:DUR,p})},
 run(m,dt,s){m.sqz=s.t<CARGA?-.2*s.t/CARGA:s.t<CARGA+.3?.25:0;return s.t>=CARGA+.35||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x;e.oy=A.y-6}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.1;shk=Math.max(shk,8);imp(e.cx,e.cy,'normal',1.2)}
  if(e.ok&&!t.dead&&e.t<CARGA+VIAJE+.4)t.x+=Math.sin(e.t*90)*.8},
 edraw(e){if(e.ox==null||e.cx==null||e.t<CARGA)return;const an=Math.atan2(e.cy-e.oy,e.cx-e.ox),D=Math.hypot(e.cx-e.ox,e.cy-e.oy);
  for(let i=0;i<3;i++){const q=(e.t-CARGA-i*.09)/VIAJE;if(q<0||q>1.2)continue;const r=Math.min(1,q)*D,a=q<1?1:1-(q-1)/.2;cx.save();cx.globalAlpha=a*.8;cx.strokeStyle=i%2?'#e2e8f0':'#fff';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.arc(e.ox,e.oy,r,an-.4,an+.4);cx.stroke();cx.restore()}
  cx.save();cx.textAlign='center';cx.textBaseline='middle';cx.lineWidth=4;cx.strokeStyle='#1e3a8a';cx.fillStyle='#e0f2fe';
  for(let i=0;i<4;i++){const q=(e.t-CARGA-i*.07)/VIAJE;if(q<0||q>1.1)continue;const u=Math.min(1,q),x=lerp(e.ox,e.cx,u),y=lerp(e.oy,e.cy,u)-Math.sin(u*PI)*30+(i%2?10:-10),s=18+u*16;cx.globalAlpha=q<1?1:1-(q-1)/.1;cx.font=`900 ${s}px sans-serif`;cx.save();cx.translate(x,y);cx.rotate(Math.sin(T*10+i)*.2);cx.strokeText('Z',0,0);cx.fillText('Z',0,0);cx.restore()}cx.restore();
  if(e.ok){const u=(e.t-CARGA-VIAJE)/.5;if(u<1)for(let i=0;i<2;i++){const q=clamp01(u*1.3-i*.2);elipse(e.cx,e.cy,14+q*60,'#fff',1-q,4*(1-q)+1,.8)}}}
};
})();
