// DUELO DE TORRES · Reglas del combate: código puro, sin dibujar nada ni tocar la página (se puede probar en Node y valdría para un modo online).
//  · Torres.nueva({mazos:[a,b],semilla,niveles:[{carta:nivel},{…}],reyes:[id,id]}) → E, el estado de la partida · Torres.paso(E) avanza 1/60 s · Torres.saca(E,lado,i,x,y) juega la carta i de la mano.
//  · Misma semilla y mismas jugadas = misma partida exacta.
//  · Lado 0 = tú (abajo), lado 1 = rival (arriba). Medidas en casillas (campo de 18 x 28).
//  · Lo que pasa se va apuntando en E.ev (sale, ataca, golpe, cae, torre, hechizo, fin…); la pantalla lo lee y lo vacía.
// Va después de cartas.js (y usa tEff de js/datos/tipos.js).
const Torres=(()=>{
const C=TORRES_CFG,DT=1/60,W=C.ancho,H=C.alto,AZAR=E=>{let t=E.s=E.s+0x6D2B79F5|0;t=Math.imul(t^t>>>15,1|t);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const baraja=(E,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=AZAR(E)*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const eficacia=(t,tipos)=>{if(!tipos||!tipos.length)return 1;const e=tEff(t,tipos);return C.tipos[e]!=null?C.tipos[e]:e>1?1.5:.65};
function torre(E,l,x,y,rey){const d=rey?C.rey:C.torre;const u={id:++E.n,l,torre:true,rey:!!rey,poke:rey&&E.reyes[l]||d.id,x,y,r:d.r,vida:d.vida,max:d.vida,dano:d.dano,cad:d.cad,alc:d.alc,a:d.t,lejos:true,tipos:null,cd:.5,dir:l?0:4,at:9,golpe:-1,obj:null,hielo:0,lento:0,sale:0,dormida:!!rey};E.us.push(u);return u}
function nueva(o){const E={s:(o.semilla|0)||1,n:0,t:0,fin:null,extra:false,us:[],prs:[],hz:[],ev:[],lados:[],reyes:o.reyes||[]};
 for(const l of[0,1]){const b=baraja(E,o.mazos[l]);E.lados.push({e:C.energia.ini,mano:b.slice(0,C.mano),cola:b.slice(C.mano),coronas:0,usadas:0,danoT:0,niv:(o.niveles||[])[l]||{}});
  const y=v=>l?v:H-v;torre(E,l,C.puentes[0],y(5.5));torre(E,l,C.puentes[1],y(5.5));torre(E,l,W/2,y(2.6),true)}
 return E}
const rey=(E,l)=>E.us.find(u=>u.rey&&u.l===l),laterales=(E,l)=>E.us.filter(u=>u.torre&&!u.rey&&u.l===l);
// ---- Dónde se puede sacar ----
// Tu mitad; y si has tirado una torre de un lado, también el trozo de campo rival que defendía
function zonas(E,l){const z=[[0,C.rio[1]+.4,W,H]],viva=x=>E.us.some(u=>u.torre&&!u.rey&&u.l!==l&&Math.abs(u.x-x)<1);
 if(!viva(C.puentes[0]))z.push([0,8.4,W/2,C.rio[0]-.4]);if(!viva(C.puentes[1]))z.push([W/2,8.4,W,C.rio[0]-.4]);
 return l?z.map(([a,b,c,d])=>[a,H-d,c,H-b]):z}
// El sitio válido más cercano a donde se ha tocado
function ajusta(E,l,k,x,y){if(CARTA[k].hechizo)return{x:Math.max(0,Math.min(W,x)),y:Math.max(0,Math.min(H,y))};let m=null,md=1e9;
 for(const[a,b,c,d]of zonas(E,l)){const p={x:Math.max(a+.8,Math.min(c-.8,x)),y:Math.max(b+(b>1?0:.8),Math.min(d-(d<H-1?0:.8),y))},q=Math.hypot(p.x-x,p.y-y);if(q<md){md=q;m=p}}
 for(const u of E.us)if(u.torre){const q=dist(m,u),r=u.r+.6;if(q<r){const a=q>.01?Math.atan2(m.y-u.y,m.x-u.x):(l?1:-1)*Math.PI/2;m.x=u.x+Math.cos(a)*r;m.y=u.y+Math.sin(a)*r}}
 return m}
function saca(E,l,i,x,y){const L=E.lados[l],k=L.mano[i],c=CARTA[k];if(E.fin||!c||L.e<c.coste)return false;
 const p=ajusta(E,l,k,x,y);L.e-=c.coste;L.usadas++;L.mano[i]=L.cola.shift();L.cola.push(k);const f=fuerzaNivel(L.niv[k]);
 if(c.hechizo){E.hz.push({k,l,x:p.x,y:p.y,t:c.dura,f});E.ev.push({k:'hechizo',c:k,l,x:p.x,y:p.y});return true}
 const N=c.num,q=l?-1:1;for(let j=0;j<N;j++){const a=N>1?j/N*Math.PI*2-Math.PI/2:0,ra=N>1?.85:0;pon(E,l,c,Math.max(.6,Math.min(W-.6,p.x+Math.cos(a)*ra)),p.y+Math.sin(a)*ra*q,f)}
 E.ev.push({k:'sale',c:k,l,x:p.x,y:p.y});return true}
function pon(E,l,c,x,y,f){const vida=Math.round(c.vida*f);E.us.push({id:++E.n,l,c:c.k,poke:c.id,x,y,r:c.r,vida,max:vida,dano:c.dano*f,cad:c.cad,alc:c.alc,area:c.area,lejos:c.lejos,vuela:c.vuela,solo:c.solo,vel:c.vel,tipos:c.t,a:c.a,cd:.2,dir:l?0:4,at:9,golpe:-1,obj:null,hielo:0,lento:0,sale:C.espera,mueve:false})}
// ---- Daño ----
function hiere(E,u,d,t,l){if(u.vida<=0)return;const ef=eficacia(t,u.tipos),v=Math.max(1,Math.round(d*ef));u.vida-=v;u.tocado=E.t;if(u.torre){E.lados[l].danoT+=v;if(u.rey)u.dormida=false}
 E.ev.push({k:'golpe',x:u.x,y:u.y,d:v,ef,t,id:u.id,torre:!!u.torre,l:u.l,vuela:u.vuela});
 if(u.vida<=0){u.vida=0;if(u.torre){const L=E.lados[1-u.l];L.coronas=u.rey?3:Math.min(3,L.coronas+1);const R=rey(E,u.l);if(R)R.dormida=false;E.ev.push({k:'torre',x:u.x,y:u.y,l:u.l,rey:u.rey,id:u.id})}else E.ev.push({k:'cae',x:u.x,y:u.y,l:u.l,id:u.id,poke:u.poke,dir:u.dir,vuela:u.vuela,t:u.tipos[0]})}}
const puede=(a,b)=>b.l!==a.l&&b.vida>0&&(b.torre||!a.solo&&(!b.vuela||a.lejos||a.vuela));
const borde=(a,b)=>dist(a,b)-a.r-b.r;
function impacta(E,l,x,y,d,t,area,obj,o){if(area){for(const u of E.us)if(u.l!==l&&u.vida>0&&(u===obj||Math.hypot(u.x-x,u.y-y)-u.r<area)&&!(o&&o.suelo&&u.vuela))hiere(E,u,d,t,l);E.ev.push({k:'area',x,y,r:area,t})}
 else if(obj&&obj.vida>0)hiere(E,obj,d,t,l)}
// ---- A quién atacar ----
function busca(E,u){const o=u.obj;if(o&&o.vida>0&&puede(u,o)&&borde(u,o)<=u.alc)return o;   // si ya le alcanza, no cambia
 let m=null,md=u.torre?u.alc:C.vista;for(const v of E.us)if(!v.torre&&puede(u,v)){const d=borde(u,v);if(d<md){md=d;m=v}}
 if(m||u.torre)return m;
 md=1e9;for(const v of E.us)if(v.torre&&puede(u,v)){const d=dist(u,v)+(v.rey?1.5:0);if(d<md){md=d;m=v}}return m}
// Hacia dónde andar: los que no vuelan cruzan por el puente que menos rodeo les dé
function rumbo(u,o){const[r0,r1]=C.rio,lado=y=>y<r0?-1:y>r1?1:0,a=lado(u.y),b=lado(o.y);if(u.vuela)return o;
 if(a===0){const px=C.puentes.reduce((p,q)=>Math.abs(q-u.x)<Math.abs(p-u.x)?q:p);if(b===0)return Math.abs(o.x-u.x)<3?o:{x:px,y:u.y<14?r0-.5:r1+.5};return{x:px,y:b<0?r0-.5:r1+.5}}
 if(a===b)return o;
 const px=C.puentes.reduce((p,q)=>{const f=z=>Math.hypot(z-u.x,14-u.y)+Math.hypot(z-o.x,14-o.y);return f(q)<f(p)?q:p}),bo=a<0?r0-.3:r1+.3;
 return Math.abs(u.x-px)<.75&&Math.abs(u.y-bo)<.9?{x:px,y:a<0?r1+.6:r0-.6}:{x:px,y:bo}}
const OCT=[4,3,2,1,0,7,6,5];   // de ángulo a fila del sprite (S, SE, E, NE, N, NO, O, SO)
const mira=(u,x,y)=>{const a=Math.atan2(x-u.x,-(y-u.y));u.dir=OCT[((Math.round(a/(Math.PI/4))%8)+8)%8]};
function mueve(E,u,o,vel){const p=rumbo(u,o);let dx=p.x-u.x,dy=p.y-u.y;const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;
 // Rodear las torres que estén en medio
 if(!u.vuela)for(const v of E.us)if(v.torre&&v.vida>0&&v!==o){const vx=v.x-u.x,vy=v.y-u.y,q=Math.hypot(vx,vy),R=v.r+u.r+.35;if(q<R+.3&&(vx*dx+vy*dy)>0){let tx=-vy/q,ty=vx/q;if(tx*dx+ty*dy<0||(Math.abs(tx*dx+ty*dy)<.05&&u.id%2)){tx=-tx;ty=-ty}dx=tx*.92-vx/q*.15;dy=ty*.92-vy/q*.15}}
 u.x+=dx*vel*DT;u.y+=dy*vel*DT;mira(u,u.x+dx,u.y+dy);u.mueve=true}
function separa(E){const L=E.us;for(let i=0;i<L.length;i++){const a=L[i];if(a.vida<=0)continue;for(let j=i+1;j<L.length;j++){const b=L[j];if(b.vida<=0||a.torre&&b.torre||!!a.vuela!==!!b.vuela)continue;
  const R=(a.r+b.r)*(a.torre||b.torre?1:.92);let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=R)continue;if(d<.01){dx=(a.id%2?.01:-.01);dy=.01;d=.014}
  const f=(R-d)/d*.28,ma=a.torre?0:b.torre?1:b.max/(a.max+b.max),mb=b.torre?0:1-ma;a.x-=dx*f*ma;a.y-=dy*f*ma;b.x+=dx*f*mb;b.y+=dy*f*mb}}
 const[r0,r1]=C.rio;for(const u of L){if(u.torre)continue;u.x=Math.max(u.r*.8,Math.min(W-u.r*.8,u.x));u.y=Math.max(u.r*.8,Math.min(H-u.r*.8,u.y));
  if(!u.vuela&&u.y>r0&&u.y<r1){const p=C.puentes.reduce((p,q)=>Math.abs(q-u.x)<Math.abs(p-u.x)?q:p),m=C.anchoPuente/2-.25;if(Math.abs(u.x-p)>m){if(Math.abs(u.x-p)<m+.8)u.x=p+Math.sign(u.x-p)*m;else u.y=u.y<14?r0:r1}}}}
// ---- Un paso de 1/60 s ----
function paso(E){if(E.fin)return;E.t+=DT;const quedan=C.tiempo-E.t,rit=quedan<=C.doble?2:1;
 for(const L of E.lados)L.e=Math.min(C.energia.max,L.e+DT/C.energia.cada*rit*(L.ritmo||1));
 // Los dos bandos se turnan para ir primero: así ninguno tiene ventaja
 E.par=!E.par;const orden=E.par?E.us:[...E.us].reverse();
 for(const u of orden){if(u.vida<=0)continue;u.at+=DT;u.mueve=false;if(u.sale>0){u.sale-=DT;continue}if(u.hielo>0){u.hielo-=DT;continue}
  const fr=u.lento>0?.6:1;if(u.lento>0)u.lento-=DT;u.cd-=DT*fr;if(u.dormida)continue;
  if(u.golpe>=0){u.golpe-=DT*fr;if(u.golpe<0){const o=u.obj;if(o&&(o.vida>0||u.area)){if(u.lejos)E.prs.push({l:u.l,x:u.x,y:u.y,ox:u.x,oy:u.y,obj:o,tx:o.x,ty:o.y,v:u.area?9:12,d:u.dano,t:u.a,area:u.area||0,c:u.c||'torre',alto:u.torre?u.rey?26:20:u.vuela?14:6});else impacta(E,u.l,o.x,o.y,u.dano,u.a,u.area,o)}}continue}
  const o=u.obj=busca(E,u);if(!o)continue;
  if(borde(u,o)<=u.alc){if(u.cd<=0){u.cd=u.cad;u.golpe=.18;u.at=0;mira(u,o.x,o.y);E.ev.push({k:'ataca',id:u.id,x:u.x,y:u.y,tx:o.x,ty:o.y,c:u.c,t:u.a,torre:!!u.torre,vuela:u.vuela,ov:o.vuela})}}
  else if(!u.torre)mueve(E,u,o,u.vel*fr)}
 for(const p of E.prs){if(p.obj.vida>0){p.tx=p.obj.x;p.ty=p.obj.y}const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy),s=p.v*DT;if(d<=s+.15){p.ya=true;impacta(E,p.l,p.tx,p.ty,p.d,p.t,p.area,p.obj)}else{p.x+=dx/d*s;p.y+=dy/d*s}}
 E.prs=E.prs.filter(p=>!p.ya);
 for(const h of E.hz){h.t-=DT;if(h.t<=0){const c=CARTA[h.k];E.ev.push({k:'cae-hechizo',c:h.k,x:h.x,y:h.y,l:h.l});
  if(c.cura){for(const u of E.us)if(u.l===h.l&&!u.torre&&u.vida>0&&dist(u,h)-u.r<c.r){const v=Math.min(u.max-u.vida,Math.round(c.cura*h.f));if(v>0){u.vida+=v;E.ev.push({k:'cura',x:u.x,y:u.y,d:v,vuela:u.vuela})}}continue}
  for(const u of E.us)if(u.l!==h.l&&u.vida>0&&dist(u,h)-u.r<c.r&&!(c.suelo&&u.vuela)){hiere(E,u,c.dano*h.f*(u.torre?c.aTorre:1),c.a,h.l);if(c.hiela){u.hielo=c.hiela*(u.torre?.5:1);u.lento=c.lento;u.golpe=-1}}}}
 E.hz=E.hz.filter(h=>h.t>0);separa(E);
 if(E.us.some(u=>u.vida<=0))E.us=E.us.filter(u=>u.vida>0);
 // ---- ¿Se acaba? ----
 const[a,b]=E.lados,g=(x,m)=>{E.fin={gana:x,m,coronas:[a.coronas,b.coronas]};E.ev.push({k:'fin',gana:x})};
 if(a.coronas===3||b.coronas===3)return g(a.coronas===b.coronas?-1:a.coronas===3?0:1,'rey');
 if(E.t>=C.tiempo){if(a.coronas!==b.coronas)return g(a.coronas>b.coronas?0:1,E.extra?'extra':'tiempo');
  if(!E.extra){E.extra=true;E.ev.push({k:'extra'})}
  if(E.t>=C.tiempo+C.extra){const v=l=>Math.min(...E.us.filter(u=>u.torre&&u.l===l).map(u=>u.vida/u.max)),d=v(0)-v(1);return g(Math.abs(d)<.005?-1:d>0?0:1,'vida')}}}
return{nueva,paso,saca,ajusta,zonas,eficacia,puede,rey,laterales,DT};
})();
