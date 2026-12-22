// Magnitud (magnitude) — como en los juegos: sale el cartel «Magnitud N» y la tierra tiembla con una fuerza al azar
// (de 4 a 10): grietas que salen del Pokémon, ondas de choque por el suelo y rocas saltando; cuanto mayor el número,
// más grandes las grietas y la sacudida. El número se sortea aquí y el motor usa esa misma potencia (o._mag en
// especiales.js). Alcanza a todos (como Terremoto).
(()=>{
const CARGA=.35,DUR=2;
CUSTOM['magnitude']={
 mv:{cu:'magnitude',est:'area'},
 fallback:()=>({n:'Magnitud',key:'magnitude',p:70,cd:4,c:1,r:260,u:0,t:'ground',cat:'phy',acc:100,sty:'quake',cu:'magnitude'}),
 start(m,tg,p){m.sc={id:'magnitude',t:0};const P=[10,30,50,70,90,110,150],i=typeof pickP==='function'?P.indexOf(pickP(P,[5,10,20,30,20,10,5])):3,n=4+i,k=(n-3)/7;m._mag=P[i];
  nuevaFx('magnitude',m,tg,{life:DUR,p,n,kk:k,x:m.x,y:m.y,gr:Array.from({length:5+Math.round(k*5)},(_,i)=>{const an=i/(5+Math.round(k*5))*PI*2+R(-.3,.3),L=R(90,160)*(.6+k*.6),P=[[0,0]];let x=0,y=0;for(let j=1;j<=6;j++){const q=j/6;x=Math.cos(an+R(-.35,.35))*L*q;y=Math.sin(an+R(-.35,.35))*L*q*.45;P.push([x,y])}return P})})},
 run(m,dt,s){m.z=s.t<CARGA?Math.sin(s.t/CARGA*PI)*24:0;m.sqz=s.t>CARGA&&s.t<CARGA+.12?.4:0;return s.t>=CARGA+.4||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(e.t<CARGA){e.x=o.x;e.y=o.y;return}
  if(!e.ok){e.ok=1;shk=Math.max(shk,6+e.kk*16);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'ground',1+e.kk)}escombros(e.x,e.y,'#78716c',8+Math.round(e.kk*14),260+e.kk*200);humo(e.x,e.y,'#a8a29e',4+Math.round(e.kk*6),20)}
  if(e.t<CARGA+.8)shk=Math.max(shk,(3+e.kk*8)*(1-(e.t-CARGA)/.8));
  if(e.t<CARGA+.6&&Math.random()<.3+e.kk*.5)pt({x:e.x+R(-160,160)*(.5+e.kk),y:e.y+R(-50,50),vx:R(-30,30),vy:-R(120,260),gy:700,l:.6,c:['#78716c','#a8a29e','#57534e'][Math.floor(R(0,3))],s:R(3,6)})},
 esuelo(e){if(e.t<CARGA)return;const u=clamp01((e.t-CARGA)/(DUR-CARGA)),g=clamp01((e.t-CARGA)/.25),a=1-clamp01((u-.6)/.4);
  for(let i=0;i<2;i++){const q=clamp01((e.t-CARGA-i*.15)/.7);if(q>0&&q<1)elipse(e.x,e.y+2,20+q*(180+e.kk*140),'#a8a29e',(1-q)*.8,8*(1-q)+1,.4)}
  cx.save();cx.globalAlpha=a;cx.lineCap='round';cx.lineJoin='round';for(const P of e.gr){const n=Math.max(1,Math.round(P.length*g));for(const [lw,c] of [[5+e.kk*4,'#292524'],[1.5,'#a8a29e']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();for(let j=0;j<n;j++)cx.lineTo(e.x+P[j][0],e.y+P[j][1]);cx.stroke()}}cx.restore()},
 edraw(e){const d=e.t-CARGA*.4;if(d<0||d>1.4)return;const a=clamp01(d/.12)*clamp01((1.4-d)/.3),pop=1+.25*Math.max(0,1-d/.15),x=e.o.dead?e.x:cen(e.o).x,y=e.y-92;
  cx.save();cx.globalAlpha=a;cx.translate(x,y);cx.scale(pop,pop);cx.fillStyle='rgba(41,37,36,.85)';cx.strokeStyle='#fbbf24';cx.lineWidth=2;cx.beginPath();cx.roundRect(-58,-15,116,30,8);cx.fill();cx.stroke();
  cx.fillStyle='#fde68a';cx.font='bold 16px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('Magnitud '+e.n,0,1);cx.restore()}
};
})();
