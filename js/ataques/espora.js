// Espora (spore) — como en los juegos (Breloom, Amoonguss): a los pies del Pokémon brota en un segundo una seta gigante que se
// hincha y resopla; suelta un anillo de esporas doradas que flotan como pompas hasta el rival, se le posan encima y le crecen
// unas setitas mientras se queda dormido como un tronco (el sueño lo pone el motor).
(()=>{
const BROTA=.35,PUFF=.55,VUELO=.65,LLEGA=PUFF+VUELO,DUR=LLEGA+1.05,N=30;
function seta(x,y,s,c,a,sq){if(s<=.02||a<=0)return;cx.save();cx.translate(x,y);cx.scale(s*(1+(sq||0)*.5),s*(1-(sq||0)));cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.strokeStyle='#3b2a14';cx.lineWidth=2.6;cx.fillStyle='#fef3c7';cx.beginPath();cx.moveTo(-9,-26);cx.quadraticCurveTo(-7,-8,-12,0);cx.quadraticCurveTo(0,5,12,0);cx.quadraticCurveTo(7,-8,9,-26);cx.closePath();cx.fill();cx.stroke();cx.fillStyle=c[1];cx.beginPath();cx.ellipse(0,-27,25,7,0,0,7);cx.fill();cx.stroke();cx.fillStyle=c[0];cx.beginPath();cx.moveTo(-29,-27);cx.bezierCurveTo(-30,-60,30,-60,29,-27);cx.quadraticCurveTo(0,-20,-29,-27);cx.fill();cx.stroke();cx.fillStyle='#fffbeb';for(const [X,Y,r] of [[-13,-40,5],[4,-46,5.6],[17,-36,4],[-2,-32,3]]){cx.beginPath();cx.ellipse(X,Y,r,r*.78,0,0,7);cx.fill()}cx.restore()}
const C1=['#dc6a2c','#fcd9a5'],C2=['#7ca34a','#dff0b8'];
CUSTOM['spore']={
 da:LLEGA,mv:{cu:'spore',r:320},
 fallback:()=>({n:'Espora',key:'spore',p:0,cd:12.6,c:1,r:320,u:0,t:'leaf',cat:'sta',ef:{a:{k:'slp',yo:0},d:'Duerme'},acc:100,cu:'spore'}),
 visual(m,tg){m.sc={id:'spore',t:0};nuevaFx('spore',m,tg,{life:DUR,sg:tg.x>=m.x?1:-1,x0:m.x,y0:m.y,x:tg.x,y:tg.y,E:Array.from({length:N},(_,i)=>({b:i/N*PI*2,r:R(26,50),d:R(0,.12),X:R(-30,30),Y:R(-70,4),f:R(0,7),s:R(3.4,6.6)})),M:Array.from({length:5},(_,i)=>({x:[-20,14,-6,22,-14][i],y:[-14,-24,-50,-46,-66][i],s:R(.26,.4),d:i*.07,c:i%2?C2:C1}))})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.z=t>.08&&t<BROTA+.1?Math.sin((t-.08)/(BROTA+.02)*PI)*16:0;const f=t>=PUFF+.2||m.dead;if(f)m.z=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&e.t<PUFF)){if(t&&e.ti)t.tilt=0;e.life=0;return}if(!o.dead&&e.t<PUFF){e.x0=o.x+e.sg*40;e.y0=o.y+12}e.x=t.x;e.y=t.y-(t.z||0);if(e.t<.2)pt({x:e.x0+R(-20,20),y:e.y0,vx:R(-50,50),vy:-R(30,110),gy:300,l:.4,c:'#92400e',s:R(3,5)});
  if(e.t>=PUFF&&!e.pf){e.pf=1;shk=Math.max(shk,7);destello(e.x0,e.y0-40,'#fef9c3',48);onda(e.x0,e.y0-34,'#fde047',85);humo(e.x0,e.y0-46,'#fde68a',6,16)}
  if(e.t>=LLEGA&&!e.ok){e.ok=1;luz(e.x,e.y,'#fde047',150,.6);humo(e.x,e.y-40,'#fde68a',5,16)}const d=e.t-LLEGA;if(d>.05&&d<.8&&!t.sc&&!t.lw&&!t.lunge){e.ti=1;t.tilt=.2*Math.sin(d*7)*clamp01((.8-d)/.2)}else if(e.ti){e.ti=0;t.tilt=0}},
 esuelo(e){const a=clamp01((DUR-e.t)/.35),k=suave(e.t/.2)*clamp01((PUFF+.7-e.t)/.3);aura(e.x0,e.y0+2,50*k,21*k,'#3f2a0a',.7);if(e.ok)aura(e.x,e.y+6,60,26,'#854d0e',.55*a);const s=(1.3*suave((e.t-.06)/.2)*(1+.3*Math.sin(clamp01((e.t-.06)/BROTA)*PI)))*clamp01((PUFF+.75-e.t)/.2),sq=e.t>BROTA&&e.t<PUFF?.24*suave((e.t-BROTA)/(PUFF-BROTA)):e.t<PUFF+.35?-.22*Math.exp(-(e.t-PUFF)*9)*Math.cos((e.t-PUFF)*30):0;if(e.t<PUFF+.75)seta(e.x0,e.y0,s,C1,1,e.t<BROTA?0:sq);if(e.pf){const u=(e.t-PUFF)/.45;if(u<1)elipse(e.x0,e.y0-34,24+suave(u)*70,'#fef9c3',1-u,6*(1-u)+1,.6)}},
 edraw(e){if(e.pf)for(const q of e.E){const u=clamp01((e.t-PUFF-q.d)/VUELO),v=suave(u),sale=suave(u*3.4),ox=e.x0+Math.cos(q.b)*q.r*sale,oy=e.y0-46+Math.sin(q.b)*q.r*.8*sale,x=lerp(ox,e.x+q.X,v)+Math.sin(T*3+q.f)*8*Math.sin(u*PI),y=lerp(oy,e.y+q.Y,v)-Math.sin(u*PI)*26+Math.cos(T*2.6+q.f)*5*Math.sin(u*PI),a=clamp01(u*8)*clamp01((LLEGA+.55-e.t)/.35);if(a<=0)continue;aura(x,y,q.s*2.6,q.s*2.6,'#ca8a04',.5*a);cx.save();cx.globalAlpha=a;cx.fillStyle='#fde68a';cx.strokeStyle='#92400e';cx.lineWidth=1.3;cx.beginPath();cx.arc(x,y,q.s*(1+.12*Math.sin(T*8+q.f)),0,7);cx.fill();cx.stroke();cx.fillStyle='#fffef0';cx.beginPath();cx.arc(x-q.s*.3,y-q.s*.35,q.s*.3,0,7);cx.fill();cx.restore()}
  const t=e.tg;if(e.ok&&t&&!t.dead){const d=e.t-LLEGA,a=clamp01((DUR-e.t)/.3);for(const m of e.M){const s=m.s*suave((d-.1-m.d)/.16)*(1+.35*Math.sin(clamp01((d-.1-m.d)/.22)*PI));seta(e.x+m.x,e.y+m.y+8,s,m.c,a,.06*Math.sin(T*6+m.x))}}}
};
})();
