// Mil Flechas (thousand-arrows) — como en Sol y Luna (Zygarde): de la tierra brotan alrededor del Pokémon cientos de células
// de luz verde que se afilan en flechas y salen disparadas al cielo; allí se ordenan en un enorme panal hexagonal sobre
// el rival y caen en una lluvia cerrada que lo acribilla y deja el suelo erizado de flechas (en 2v2, a los dos rivales; y
// hace bajar al suelo a los que flotan: lo pone el motor).
(()=>{
const BROTA=.45,SUBE=.28,PANAL=.3,CAEN=BROTA+SUBE+PANAL,V=.17,N=46,DUR=CAEN+1.65;
function flecha(x,y,an,s,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.lineCap='round';cx.lineJoin='round';cx.strokeStyle='#14532d';cx.lineWidth=5*s;cx.beginPath();cx.moveTo(-24*s,0);cx.lineTo(4*s,0);cx.stroke();cx.strokeStyle='#a7f3d0';cx.lineWidth=2.8*s;cx.stroke();cx.fillStyle='#fff';cx.strokeStyle='#14532d';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(15*s,0);cx.lineTo(0,-6*s);cx.lineTo(4*s,0);cx.lineTo(0,6*s);cx.closePath();cx.fill();cx.stroke();cx.strokeStyle='#22c55e';cx.lineWidth=2;for(const q of [-24,-19]){cx.beginPath();cx.moveTo(q*s,0);cx.lineTo((q-5)*s,-4*s);cx.moveTo(q*s,0);cx.lineTo((q-5)*s,4*s);cx.stroke()}cx.restore()}
function hexa(x,y,r,k){cx.beginPath();for(let i=0;i<6;i++){const b=i*PI/3;cx.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r*(k||1))}cx.closePath()}
// Como en los juegos, es el único ataque de Tierra que alcanza a los que no tocan el suelo: a los de tipo Volador les da con
// daño normal y también ignora Levitación, Levitón y el Globo Helio (solo mientras dura este golpe).
let alcanza=false;
{const e0=efTipo;efTipo=function(t,tg){if(alcanza&&t==='ground'&&tg){if(tg.types.includes('flying'))return 1;const q=e0(t,tg);return q===0?tEff('ground',tg.types):q}return e0(t,tg)}}
function flechazo(t,o,p){alcanza=true;try{golpe(t,o,p)}finally{alcanza=false}}
CUSTOM['thousand-arrows']={
 mv:{cu:'thousand-arrows',r:300,tk:0,est:'area'},
 fallback:()=>({n:'Mil Flechas',key:'thousand-arrows',p:90,cd:4.2,c:1,r:300,u:0,tk:0,t:'ground',cat:'phy',acc:100,sty:'orb',cu:'thousand-arrows',est:'area'}),
 start(m,tg,p){m.sc={id:'thousand-arrows',t:0};const hx=[];for(let q=-3;q<=3;q++)for(let r=-2;r<=2;r++)if(Math.abs(q+r)<=3)hx.push([q*1.5,(r+q/2)*Math.sqrt(3)]);
  nuevaFx('thousand-arrows',m,tg,{life:DUR,p,x:tg.x,y:tg.y,hx,ce:Array.from({length:26},()=>({a:R(0,7),r:R(18,92),d:R(0,.28),s:R(3.5,7.5)})),F:Array.from({length:N},(_,i)=>{const a=R(0,7),r=i<9?R(0,16):Math.sqrt(Math.random())*88;return{x:Math.cos(a)*r,y:Math.sin(a)*r*.42,d:i/N*.72+R(0,.03),i:R(-.12,.12),s:R(.8,1.12)}}).sort((a,b)=>a.y-b.y)})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=t<BROTA?.3*t/BROTA:t<BROTA+.15?-.28:0;return t>=BROTA+SUBE+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<BROTA){e.life=0;return}if(t&&!t.dead&&e.t<CAEN){e.x=t.x;e.y=t.y}if(e.t<BROTA){e.ox=o.x;e.oy=o.y;shk=Math.max(shk,2)}
  if(e.t>=BROTA&&!e.sb){e.sb=1;shk=Math.max(shk,8);onda(o.x,o.y-10,'#4ade80',110);luz(o.x,o.y,'#22c55e',150,.5)}
  for(const f of e.F){if(!f.c&&e.t>=CAEN+f.d+V){f.c=e.t;shk=Math.max(shk,4);if(Math.random()<.75){const x=e.x+f.x,y=e.y+5+f.y;pt({x,y,vx:R(-50,50),vy:-R(40,130),gy:300,l:.45,c:Math.random()<.5?'#a16207':'#d6a550',s:R(3,6)});pt({x,y,vx:R(-70,70),vy:-R(60,160),l:.3,c:'#86efac',s:3,sh:'v',g:1})}if(t&&!t.dead&&Math.hypot(t.x-e.x-f.x,(t.y-e.y-f.y)*2)<40)t.flash=.03}}
  if(!e.ok&&e.t>=CAEN+V+.05){e.ok=1;if(t&&!t.dead){flechazo(t,o,e.p);t.flash=.1}shk=Math.max(shk,13);humo(e.x,e.y,'#d6a550',5,20)}if(e.t>CAEN+1.05)e.deco=true},
 esuelo(e){const o=e.o;if(e.t<BROTA+.2&&e.ox!=null){const k=suave(e.t/.2)*clamp01((BROTA+.2-e.t)/.2);aura(e.ox,e.oy+5,96*k,40*k,'#15803d',.55*k);cx.save();cx.strokeStyle='#4ade80';cx.lineWidth=2.4;for(let i=0;i<3;i++){cx.globalAlpha=k*(.9-i*.22);hexa(e.ox,e.oy+5,(34+i*30)*k,.42);cx.stroke()}cx.restore()}
  if(e.t>BROTA+SUBE){const k=suave((e.t-BROTA-SUBE)/.2)*clamp01((CAEN+.95-e.t)/.3);if(k>0){aura(e.x,e.y+5,104*k,44*k,'#14532d',.5*k);cx.save();cx.globalAlpha=.85*k;cx.strokeStyle='#86efac';cx.lineWidth=2.4;cx.setLineDash([10,7]);cx.lineDashOffset=-T*40;hexa(e.x,e.y+5,100*k,.42);cx.stroke();cx.restore()}}
  this.clavadas(e,true)},
 clavadas(e,tras){const a=clamp01((DUR-e.t)/.45);for(const f of e.F)if(f.c&&(f.y<0)===tras){const d=e.t-f.c;flecha(e.x+f.x,e.y+f.y-7,PI/2+f.i+Math.sin(d*60)*.12*Math.exp(-d*9),f.s,a)}},
 edraw(e){const o=e.o;
  if(e.t<BROTA&&!o.dead){for(const c of e.ce){const u=clamp01((e.t-c.d)/.2);if(u<=0)continue;const x=o.x+Math.cos(c.a)*c.r,y=o.y+5+Math.sin(c.a)*c.r*.42-u*26-Math.sin(T*8+c.a)*3;cx.save();cx.globalAlpha=u;cx.fillStyle='#4ade80';cx.strokeStyle='#14532d';cx.lineWidth=1.6;hexa(x,y,c.s*u);cx.fill();cx.stroke();cx.fillStyle='#f0fdf4';hexa(x-1,y-1,c.s*.42*u);cx.fill();cx.restore()}return}
  if(e.t<BROTA+SUBE+.05&&e.ox!=null){const u=(e.t-BROTA)/SUBE;for(const c of e.ce)flecha(e.ox+Math.cos(c.a)*c.r*(1-u*.3)+(e.x-e.ox)*u*.4,e.oy-24+Math.sin(c.a)*c.r*.42-u*u*430,-PI/2+(e.x-e.ox)*.0008,1.05,clamp01(1.4-u))}
  // el panal en el cielo
  const Y=Math.max(34,e.y-196),k=suave((e.t-BROTA-SUBE*.6)/.25)*clamp01((CAEN+.8-e.t)/.25);if(k>0){aura(e.x,Y,150*k,46*k,'#22c55e',.45*k);cx.save();cx.lineJoin='round';e.hx.forEach((h,i)=>{const q=suave((e.t-BROTA-SUBE*.6-i*.007)/.15);if(q<=0)return;const x=e.x+h[0]*19,y=Y+h[1]*19*.34;cx.globalAlpha=.42*k*q;cx.fillStyle=(i*7+Math.floor(T*14))%5===0?'#f0fdf4':'#16a34a';hexa(x,y,17*q,.34);cx.fill();cx.globalAlpha=.95*k*q;cx.strokeStyle='#bbf7d0';cx.lineWidth=1.8;cx.stroke()});cx.restore()}
  this.clavadas(e,false);
  for(const f of e.F){const u=(e.t-CAEN-f.d)/V;if(u<=0||f.c)continue;const x=e.x+f.x-Math.sin(f.i)*-0,y=lerp(Y,e.y+f.y-7,clamp01(u));cx.save();cx.globalAlpha=.5;cx.strokeStyle='#bbf7d0';cx.lineWidth=2.6;cx.beginPath();cx.moveTo(x,y-22);cx.lineTo(x,y-92*clamp01(u*2));cx.stroke();cx.restore();flecha(x,y,PI/2+f.i,f.s,1)}
  if(e.ok){const u=(e.t-CAEN-V-.05)/.4;if(u<1){elipse(e.x,e.y+4,30+suave(u)*110,'#fde68a',1-u,9*(1-u)+1,.42);estrella4(e.x,e.y-32,48*(1-u*.4),'#dcfce7',1-u,u)}}}
};
})();
