// Pulso Cura (heal-pulse) — como en los juegos y el anime (Audino, Blissey, Gardevoir): el Pokémon forma un corazón de luz rosa que late y dibuja en el aire la línea de un electrocardiograma, «pi… pi… pi…»; el pulso corre por la línea hasta quien se va a
// curar y lo envuelve en ondas y cruces, «¡bip!» (en 2 contra 2 cura a su compañero; solo, a sí mismo: ver efectos-ataques.js).
(()=>{
const FIN=0.98,DUR=1.95;
function corazon(x,y,s,c,a,an){if(a<=0||s<=0)return;cx.save();cx.translate(x,y);cx.rotate(an||0);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.beginPath();cx.moveTo(0,11);cx.bezierCurveTo(-19,-2,-11,-16,0,-6);cx.bezierCurveTo(11,-16,19,-2,0,11);cx.closePath();cx.fillStyle=c;cx.strokeStyle='#831843';cx.lineWidth=2.6;cx.stroke();cx.fill();cx.fillStyle='rgba(255,255,255,.8)';cx.beginPath();cx.ellipse(-5.6,-5,2.6,1.7,-.6,0,7);cx.fill();cx.restore()}
// a quién cura: en 2 contra 2, al compañero (si no se le necesita, el motor cura a uno mismo)
const curaA=m=>typeof pulsoA==='function'?pulsoA(m):m;
const CARGA=.45;
CUSTOM['heal-pulse']={
da:FIN,mv:{cu:'heal-pulse'},
 fallback:()=>({n:'Pulso Cura',key:'heal-pulse',p:0,cd:25.2,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{h:.5,d:'Cura 50% PS (en 2 contra 2, al compañero)'},acc:0,cu:'heal-pulse'}),
 visual(m){m.sc={id:'heal-pulse',t:0};nuevaFx('heal-pulse',m,null,{life:DUR,x:m.x,y:m.y,s:m.x>AW*.6?-1:1,al:curaA(m)})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=8*suave(t/.3)*clamp01((FIN+.12-t)/.15);const f=t>=FIN+.12||m.dead;if(f)m.z=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;const al=e.al&&!e.al.dead?e.al:o;e.tx=al.x;e.ty=al.y;e.pr=al===o;for(let i=0;i<3;i++)if(e.t>.1+i*.28&&(e.n||0)<=i&&!e.ok){e.n=i+1;onda(e.x+e.s*(e.pr?0:26),e.y-(e.pr?96:44),'#f9a8d4',64);txt.push({x:e.x-e.s*36,y:e.y-104,s:'pi…',c:'#fce7f3',l:.25,sm:1})}if(e.t>=FIN&&!e.ok){e.ok=1;shk=Math.max(shk,4);destello(e.tx,e.ty-36,'#fff',70);onda(e.tx,e.ty-36,'#f472b6',150);luz(e.tx,e.ty,'#f9a8d4',190,.6);txt.push({x:e.tx,y:e.ty-112,s:'¡bip!',c:'#fce7f3',l:.6,sm:1});for(let i=0;i<20;i++)pt({x:e.tx+R(-34,34),y:e.ty-R(0,60),vx:R(-20,20),vy:-R(30,110),l:R(.5,.9),c:['#f9a8d4','#fff','#86efac'][i%3],s:R(3,5),sh:'s'})}},
 // línea del pulso: de la boca a quien se cura (o una vuelta alrededor si es él mismo)
 L(e,u){const z=(((u*5)%1)-.5)*8,p=Math.abs(z)<1?(z<-.4?-(z+1)/.6*8:z<0?lerp(-8,30,(z+.4)/.4):z<.5?lerp(30,-15,z/.5):lerp(-15,0,(z-.5)/.5)):0;if(e.pr){const b=u*PI*2-PI/2;return[e.x+Math.cos(b)*(62+p*.7),e.y-34+Math.sin(b)*(50+p*.6)]}return[lerp(e.x,e.tx,u),lerp(e.y,e.ty,u)-40-p]},
 esuelo(e){if(e.tx==null)return;const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,62*k,28*k,'#9d174d',.65);if(!e.pr)aura(e.tx,e.ty+6,62*k,28*k,'#9d174d',.6*suave((e.t-.6)/.3));if(e.ok)for(let i=0;i<3;i++){const u=(e.t-FIN)/.6-i*.16;if(u>0&&u<1)elipse(e.tx,e.ty+6,18+suave(u)*88,i%2?'#f9a8d4':'#fff',1-u,8*(1-u)+1,.42)}},
 edraw(e){if(e.tx==null)return;const o=e.o,a=clamp01((DUR-e.t)/.35),lat=1+.24*Math.max(0,Math.sin(e.t*22))**3,k=suave(e.t/.2),v=clamp01((e.t-CARGA)/(FIN-CARGA)),f=clamp01((FIN+.3-e.t)/.25),X=e.x,Y=e.y-96-(o.z||0);if(f>0){aura(X,Y,38*k*lat,36*k*lat,'#f472b6',.8*f);corazon(X,Y,1.7*k*lat,'#f472b6',f,0);corazon(X-3,Y-3,.75*k*lat,'#fff',.8*f,0)}if(v>0&&f>0){cx.save();cx.lineCap=cx.lineJoin='round';const n=90;for(const [w,c] of [[10,'#831843'],[6,'#f472b6'],[2.4,'#fff']]){cx.globalAlpha=f;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(let i=0;i<=n*v;i++)cx.lineTo(...this.L(e,i/n));cx.stroke()}cx.restore();const p=this.L(e,v);aura(p[0],p[1],26,26,'#f9a8d4',.9*f);estrella4(p[0],p[1],24,'#fff',f,T*6)}if(e.ok){const q=e.al&&!e.al.dead?e.al:o,d=e.t-FIN;copiaSprite(q,q.x,q.y,.45*a*(.7+.3*Math.sin(T*14)),'brightness(1.4) sepia(1) saturate(3) hue-rotate(290deg)');if(d<.35)estrella4(e.tx,e.ty-38,86*(1-d),'#fff',1-d/.35,.3);cx.save();cx.lineCap='round';for(let i=0;i<5;i++){const u=(d*1.2+i/5)%1,x=e.tx+Math.sin(i*2.4)*36,y=e.ty-u*84;for(const [w,c] of [[9,'#831843'],[5,'#fbcfe8']]){cx.globalAlpha=a*Math.sin(u*PI);cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x-6,y);cx.lineTo(x+6,y);cx.moveTo(x,y-6);cx.lineTo(x,y+6);cx.stroke()}}cx.restore()}}
};
})();
