// Paliza (beat-up) — como en los juegos: el Pokémon llama a sus compañeros de equipo: unas siluetas oscuras aparecen
// alrededor del rival una tras otra y le dan un golpe cada una (puños de sombra con estallidos), y al final el
// Pokémon remata. Golpe a distancia sin moverse del sitio.
(()=>{
const CARGA=.25,CAD=.14,N=4,DUR=1.7;
CUSTOM['beat-up']={
 mv:{cu:'beat-up',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Paliza',key:'beat-up',p:60,cd:3.6,c:1,r:260,u:0,tk:0,t:'dark',cat:'phy',acc:100,sty:'hit',cu:'beat-up',est:'distancia'}),
 start(m,tg,p){m.sc={id:'beat-up',t:0};nuevaFx('beat-up',m,tg,{life:DUR,p,si:Array.from({length:N},(_,i)=>({an:i/N*PI*2+R(-.3,.3)+PI/4}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.tilt=s.t<CARGA?-.2:Math.sin(s.t*20)*.06;return s.t>=CARGA+N*CAD+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}
  e.si.forEach((s,i)=>{const tt=CARGA+i*CAD+.08;if(e.t>=tt&&!s.ok){s.ok=1;shk=Math.max(shk,6+i*1.5);const x=e.cx+Math.cos(s.an)*12,y=e.cy+Math.sin(s.an)*10;imp(x,y,'dark',.9);if(!t.dead)t.flash=.05;if(!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.1}}})},
 edraw(e){if(e.cx==null)return;e.si.forEach((s,i)=>{const d=e.t-CARGA-i*CAD;if(d<0||d>.5)return;const k=clamp01(d/.08),a=clamp01((.5-d)/.2),r=lerp(50,22,clamp01(d/.1)),x=e.cx+Math.cos(s.an)*r,y=e.cy+Math.sin(s.an)*r*.8;
  cx.save();cx.globalAlpha=a*.85*k;cx.fillStyle='#1e1b4b';cx.beginPath();cx.ellipse(x,y-6,14,20,0,0,7);cx.fill();cx.beginPath();cx.arc(x,y-30,10,0,7);cx.fill();cx.fillStyle='#ef4444';cx.beginPath();cx.arc(x-3,y-31,1.6,0,7);cx.arc(x+3,y-31,1.6,0,7);cx.fill();cx.restore();
  if(d>=.08&&d<.35){const u=(d-.08)/.27;estrella4(e.cx+Math.cos(s.an)*12,e.cy+Math.sin(s.an)*10,30*(1-u),'#ddd6fe',1-u,u+i)}})}
};
})();
