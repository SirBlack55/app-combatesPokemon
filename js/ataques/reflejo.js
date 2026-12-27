// Reflejo (reflect) — como en los juegos: delante del Pokémon se levanta un gran espejo de cristal azulado en el que se ve a sí mismo; un
// brillo lo cruza, se parte en tres espejos que giran a su alrededor y se funden en una barrera (la defensa la pone el motor).
(()=>{
const SUBE=.4,PARTE=.85,DUR=1.8;
function espejo(e,x,y,an,k,a,br){if(k<=.02||a<=0)return;const o=e.o,W=30,H=43,f=Math.max(.12,Math.abs(an));cx.save();cx.translate(x,y);cx.scale(f,k);const cara=()=>{cx.beginPath();cx.moveTo(-W+8,-H);cx.lineTo(W-8,-H);cx.lineTo(W,-H+10);cx.lineTo(W,H-10);cx.lineTo(W-8,H);cx.lineTo(-W+8,H);cx.lineTo(-W,H-10);cx.lineTo(-W,-H+10);cx.closePath()};cx.lineJoin='round';cx.globalAlpha=a*.72;cx.fillStyle='#7dd3fc';cara();cx.fill();cx.save();cara();cx.clip();cx.globalAlpha=a;cx.scale(-.8,.8);if(!o.dead)copiaSprite(o,0,46,a*.6,'brightness(1.35) saturate(.6) hue-rotate(15deg)');cx.scale(-1.25,1.25);cx.globalAlpha=a*.55;cx.fillStyle='#e0f7ff';for(const [X,w] of [[-26,13],[-6,5]]){cx.beginPath();cx.moveTo(X,H);cx.lineTo(X+38,-H);cx.lineTo(X+38+w,-H);cx.lineTo(X+w,H);cx.closePath();cx.fill()}if(br>0&&br<1){cx.globalAlpha=a*.95;cx.fillStyle='#fff';const X=lerp(-90,70,br);cx.beginPath();cx.moveTo(X,H);cx.lineTo(X+40,-H);cx.lineTo(X+62,-H);cx.lineTo(X+22,H);cx.closePath();cx.fill()}cx.restore();cx.globalAlpha=a;for(const [q,c] of [[7,'#1e3a8a'],[3.4,'#f9a8d4']]){cx.strokeStyle=c;cx.lineWidth=q;cara();cx.stroke()}cx.restore()}
CUSTOM['reflect']={
 mv:{cu:'reflect'},
 fallback:()=>({n:'Reflejo',key:'reflect',p:0,cd:12.6,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{v:'reflect',yo:1,d:'Reduce el daño físico recibido 10 s'},acc:0,cu:'reflect'}),
 visual(m){m.sc={id:'reflect',t:0};nuevaFx('reflect',m,null,{life:DUR,x:m.x,y:m.y,sg:m.tg?(m.tg.x>=m.x?1:-1):m.side?-1:1})},
 start(){},
 run(m,dt,s){m.sqz=s.t<SUBE?.12*Math.sin(s.t/SUBE*PI):0;const f=s.t>=PARTE+.1||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=Math.min(e.life,.15);return}e.x=o.x;e.y=o.y;if(e.t<SUBE)pt({x:e.x+e.sg*46+R(-26,26),y:e.y+6,vx:0,vy:-R(60,190),l:.35,c:Math.random()<.5?'#bae6fd':'#fbcfe8',s:R(2.5,4),sh:'d',g:1});
  if(e.t>=PARTE&&!e.pa){e.pa=1;shk=Math.max(shk,4);destello(e.x+e.sg*46,e.y-36,'#fff',56);for(let i=0;i<14;i++){const a=R(0,7);pt({x:e.x+e.sg*46,y:e.y-36,vx:Math.cos(a)*R(50,190),vy:Math.sin(a)*R(50,170),l:.5,c:['#fff','#7dd3fc','#f9a8d4'][i%3],s:R(3,5),sh:'d',r:a,vr:6})}}
  if(e.t>=PARTE+.55&&!e.ok){e.ok=1;const C=cen(o);destello(C.x,C.y,'#e0f7ff',58);onda(C.x,C.y,'#38bdf8',115);onda(C.x,C.y,'#f9a8d4',85);luz(o.x,o.y,'#38bdf8',180,.6)}},
 gira(e,del){if(e.t<PARTE)return;const u=(e.t-PARTE)/.55,a=clamp01((DUR-e.t)/.4),r=lerp(46,38,suave(u)),k=e.t>PARTE+.55?1-.25*(e.t-PARTE-.55)/.4:1;for(let i=0;i<3;i++){const b=(e.sg>0?0:PI)+i*PI*2/3*suave(u*1.6)+suave(u)*PI*2.6+(e.t-PARTE)*1.4,z=Math.sin(b);if((z>=0)!==del)continue;espejo(e,e.x+Math.cos(b)*r*1.15,e.y-36+z*17,Math.abs(z)*.8+.12,.92*k,a*(del?.75:.9),0)}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,68*k,30*k,'#1e40af',.6);if(e.t<PARTE)elipse(e.x+e.sg*46,e.y+8,34*suave(e.t/SUBE),'#7dd3fc',k,4,.3);if(e.ok){const u=(e.t-PARTE-.55)/.4;if(u<1)elipse(e.x,e.y+6,34+suave(u)*84,'#e0f7ff',1-u,7*(1-u)+1,.42)}this.gira(e,false)},
 edraw(e){if(e.t<PARTE){const u=suave(e.t/SUBE);espejo(e,e.x+e.sg*46,e.y-36+44*(1-u),.86,u*(1+.1*Math.sin(clamp01(e.t/SUBE)*PI)),1,(e.t-SUBE)/.35)}else this.gira(e,true)}
};
})();
