// Estoicismo (struggle-bug) — como en los juegos: el Pokémon forcejea y suelta a su alrededor una ráfaga de energía de
// bicho: arcos verdes y amarillos que se retuercen como patitas de insecto y se abren hacia los rivales (a los dos en
// 2v2: dobles-area.js). La bajada de At. Esp. la enseñan las flechas automáticas de _fx.js.
(()=>{
const CARGA=.2,VEL=470,RMAX=330,DUR=1.3;
CUSTOM['struggle-bug']={
 mv:{cu:'struggle-bug',est:'area'},
 fallback:()=>({n:'Estoicismo',key:'struggle-bug',p:50,cd:3,c:1,r:260,u:0,t:'bug',cat:'spe',acc:100,sty:'storm',cu:'struggle-bug'}),
 start(m,tg,p){m.sc={id:'struggle-bug',t:0};nuevaFx('struggle-bug',m,tg,{life:DUR,p,D:Math.hypot(tg.x-m.x,tg.y-m.y),x:m.x,y:m.y-34,pa:Array.from({length:10},(_,i)=>i/10*PI*2+R(-.15,.15))})},
 run(m,dt,s){m.x+=Math.sin(s.t*70)*1.2;m.tilt=Math.sin(s.t*40)*.15;return s.t>=.6||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}
  const r=(e.t-CARGA)*VEL;if(!e.ok&&t&&!t.dead&&r>=e.D-10){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'bug',1.1)}},
 edraw(e){if(e.t<CARGA){const C=cen(e.o);aura(C.x,C.y,40,46,'#65a30d',.4*e.t/CARGA);return}const r=(e.t-CARGA)*VEL;if(r>RMAX)return;const a=1-r/RMAX;
  cx.save();cx.lineCap='round';for(const an of e.pa){for(const [lw,c] of [[10,'rgba(63,98,18,.55)'],[4,'#bef264']]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();
   for(let i=0;i<=8;i++){const q=i/8,rr=r*(.6+q*.4),b=an+Math.sin(q*PI*3+T*20)*.12;cx.lineTo(e.x+Math.cos(b)*rr,e.y+Math.sin(b)*rr*.6)}cx.stroke()}
   const x=e.x+Math.cos(an)*r,y=e.y+Math.sin(an)*r*.6;cx.fillStyle='#fde047';cx.globalAlpha=a;cx.beginPath();cx.arc(x,y,3.5,0,7);cx.fill()}cx.restore()}
};
})();
