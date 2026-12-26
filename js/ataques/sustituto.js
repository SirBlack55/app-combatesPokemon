// Sustituto (substitute) — como en los juegos: el Pokémon gasta parte de su energía, desaparece en una nube de humo y al
// despejarse hay un muñeco de trapo plantado delante de él. El muñeco se queda en el campo mientras aguante: tiembla y se
// descose cuando recibe golpes, y revienta en relleno al romperse (la vida del señuelo la lleva el motor).
(()=>{
const HUMO=.3,CAE=.5,PLANTA=.72,DUR=1.25;
// Muñeco de trapo original: saco con costuras, ojos de botón y pañuelo del color del equipo. ro = 0 nuevo … 1 destrozado
function muneco(x,y,s,rot,a,lado,ro,fl){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.lineCap='round';cx.strokeStyle='#422006';cx.lineWidth=2;const tela=fl?'#fff':'#e7c890',osc=fl?'#fff':'#c99f5c';
 for(const q of [-1,1]){cx.fillStyle=osc;cx.beginPath();cx.ellipse(q*8,-2,6,5,0,0,7);cx.fill();cx.stroke();cx.save();cx.translate(q*13,-20);cx.rotate(q*(.7+.12*Math.sin(T*3)));cx.beginPath();cx.ellipse(q*5,0,8,4.6,0,0,7);cx.fill();cx.stroke();cx.restore()}
 cx.fillStyle=tela;cx.beginPath();cx.moveTo(-12,-4);cx.quadraticCurveTo(-17,-24,-8,-28);cx.lineTo(8,-28);cx.quadraticCurveTo(17,-24,12,-4);cx.quadraticCurveTo(0,1,-12,-4);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle=fl?'#fff':'#a16207';cx.save();cx.translate(5,-13);cx.rotate(.2);cx.fillRect(-4.5,-4.5,9,9);cx.setLineDash([2,1.8]);cx.lineWidth=1.1;cx.strokeRect(-4.5,-4.5,9,9);cx.restore();
 cx.fillStyle=tela;cx.beginPath();cx.ellipse(0,-41,17,15,0,0,7);cx.fill();cx.stroke();cx.fillStyle=osc;cx.beginPath();cx.moveTo(-5,-54);cx.lineTo(-8,-65);cx.lineTo(-1,-60);cx.lineTo(4,-67);cx.lineTo(6,-54);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle=lado?'#ef4444':'#3b82f6';cx.beginPath();cx.moveTo(-13,-30);cx.quadraticCurveTo(0,-24,13,-30);cx.lineTo(11,-25);cx.quadraticCurveTo(0,-19,-11,-25);cx.closePath();cx.fill();cx.stroke();cx.beginPath();cx.moveTo(9,-26);cx.lineTo(18,-20+Math.sin(T*5)*2);cx.lineTo(12,-17);cx.closePath();cx.fill();cx.stroke();
 for(const q of [-1,1]){cx.fillStyle='#1c1917';cx.beginPath();cx.arc(q*6.5,-42,3.6,0,7);cx.fill();cx.strokeStyle='#e7e5e4';cx.lineWidth=1;cx.beginPath();cx.moveTo(q*6.5-1.5,-43.5);cx.lineTo(q*6.5+1.5,-40.5);cx.moveTo(q*6.5+1.5,-43.5);cx.lineTo(q*6.5-1.5,-40.5);cx.stroke()}
 cx.strokeStyle='#422006';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(-6,-34);cx.lineTo(6,-34);for(let i=-2;i<=2;i++){cx.moveTo(i*2.8,-35.8);cx.lineTo(i*2.8,-32.2)}cx.stroke();
 if(ro>.15){cx.fillStyle='#fefce8';cx.lineWidth=1.2;const L=[[-9,-48,5],[8,-9,5],[-8,-17,6],[11,-37,4]];for(let i=0;i<Math.ceil(ro*4);i++){const [a0,b0,r]=L[i];cx.beginPath();for(let j=0;j<8;j++){const b=j/8*PI*2,q=r*(j%2?.6:1.15);cx.lineTo(a0+Math.cos(b)*q,b0+Math.sin(b)*q)}cx.closePath();cx.fill();cx.stroke()}}cx.restore()}
const delante=o=>{const a=o.tg&&!o.tg.dead?Math.atan2(o.tg.y-o.y,o.tg.x-o.x):o.a;return{x:o.x+Math.cos(a)*34,y:o.y+8+Math.sin(a)*22,s:Math.sin(a)}};
CUSTOM['substitute']={
 mv:{cu:'substitute'},
 fallback:()=>({n:'Sustituto',key:'substitute',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{sb:1,d:'Gasta 25% de PS y crea un señuelo que recibe el daño'},acc:0,cu:'substitute'}),
 visual(m){m.sc={id:'substitute',t:0};nuevaFx('substitute',m,null,{life:DUR,hay:!!(m.vol&&m.vol.sub)&&!ents.some(q=>q.cu==='_muneco'&&q.o===m&&q.life>0)})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t<HUMO?.3*t/HUMO:0;m.invA=t>HUMO&&t<PLANTA?clamp01(Math.abs(t-(HUMO+PLANTA)/2)/.2)*.6:null;const f=t>=PLANTA+.1||m.dead;if(f)m.invA=null;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){o.invA=null;e.life=0;return}const C=cen(o);if(e.t<HUMO){const a=R(0,7);pt({x:C.x+Math.cos(a)*14,y:C.y+Math.sin(a)*18,vx:Math.cos(a)*60,vy:Math.sin(a)*60-30,l:.4,c:Math.random()<.5?'#fde68a':'#fca5a5',s:R(3,5),g:1})}
  if(e.t>=HUMO&&!e.h){e.h=1;humo(C.x,C.y+10,'#f1f5f9',14,24);destello(C.x,C.y,'#fff',40);shk=Math.max(shk,5)}
  if(!e.hay)return;const P=delante(o);e.x=P.x;e.y=P.y;if(e.t>=PLANTA&&!e.pl){e.pl=1;shk=Math.max(shk,6);humo(P.x,P.y+4,'#d6d3d1',5,13);const s=o.vol&&o.vol.sub;if(s)nuevaFx('_muneco',o,null,{deco:true,life:9,x:P.x,y:P.y,sb:s,hp:s.hp,mx:s.hp,gt:-9})}},
 esuelo(e){if(e.hay&&e.t>CAE&&!e.pl&&e.x!=null)sombra(e.x,e.y+3,18*(e.t-CAE)/(PLANTA-CAE),.3)},
 edraw(e){const C=cen(e.o);if(e.t>HUMO&&e.t<HUMO+.4){const u=(e.t-HUMO)/.4;for(let i=0;i<9;i++){const b=i/9*PI*2,r=12+suave(u*2)*30;aura(C.x+Math.cos(b)*r,C.y+8+Math.sin(b)*r*.9,28,26,i%2?'#f8fafc':'#cbd5e1',.95*(1-u))}}
  if(e.hay&&!e.pl&&e.t>CAE&&e.x!=null){const u=(e.t-CAE)/(PLANTA-CAE);muneco(e.x,e.y-(1-u*u)*120,1,(1-u)*1.4,clamp01(u*5),e.o.side,0)}
  if(e.pl){const u=(e.t-PLANTA)/.3;if(u<1)elipse(e.x,e.y+3,16+u*42,'#fff',1-u,4*(1-u)+1,.42)}}
};
// El muñeco que se queda delante mientras dure el sustituto (decoración: no cuenta como ataque en curso)
CUSTOM['_muneco']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){const o=e.o,s=o.vol&&o.vol.sub;e.t+=dt;if(e.fin){e.fin-=dt;e.life=Math.max(0,e.fin);return}e.life=9;
  if(o.dead||s!==e.sb){e.fin=.35;const roto=!o.dead;if(roto){shk=Math.max(shk,8);destello(e.x,e.y-30,'#fef3c7',40)}humo(e.x,e.y-26,'#f1f5f9',8,18);for(let i=0;i<20;i++){const a=R(0,7);pt({x:e.x,y:e.y-30,vx:Math.cos(a)*R(60,240),vy:Math.sin(a)*R(60,220)-60,gy:260,l:R(.6,1.1),c:['#fefce8','#fef3c7','#e7c890',o.side?'#ef4444':'#3b82f6'][i%4],s:R(3,6)})}return}
  if(s.hp<e.hp){e.hp=s.hp;e.gt=T;for(let i=0;i<7;i++)pt({x:e.x+R(-10,10),y:e.y-R(14,46),vx:R(-90,90),vy:-R(30,120),gy:240,l:.7,c:'#fefce8',s:R(3,5)})}
  const P=delante(o),k=1-Math.pow(.002,dt);e.x=lerp(e.x,P.x,k);e.y=lerp(e.y,P.y,k);e.s=P.s},
 pinta(e){if(e.fin||e.o.hide||e.o.inv)return;const d=T-e.gt,g=d<.4?Math.sin(d*42)*.32*(1-d/.4):0;muneco(e.x,e.y-Math.abs(Math.sin(T*3.2))*2,1,Math.sin(T*2.1)*.035+g,1,e.o.side,1-clamp01(e.hp/e.mx),d<.07)},
 esuelo(e){if(!e.fin&&!e.o.hide&&!e.o.inv)sombra(e.x,e.y+3,17,.28);if((e.s||0)<-.2)this.pinta(e)},
 edraw(e){if((e.s||0)>=-.2)this.pinta(e)}};
})();
