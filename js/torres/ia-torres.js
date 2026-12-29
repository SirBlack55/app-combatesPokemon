// DUELO DE TORRES · El rival. Juega con las mismas reglas que tú. Con la dificultad cambia lo que tarda en reaccionar, lo bien que elige y un poco la energía
//    (en Fácil gana un 12 % menos; en Difícil, un 10 % más).
//  · IATorres.nueva(lado,nivel,semilla) → una mente · mente.paso(E) en cada paso del combate.
// Va después de motor-torres.js.
const IATorres=(()=>{
// cada = segundos entre decisiones · tino = lo bien que elige la carta · guarda = energía con la que ataca · hech = si mira los hechizos · min = lo que tiene que
// valer un hechizo · ve = lo lejos que defiende (cuanto menos, más espera a que lleguen a sus torres) · apoyo = energía con la que acompaña a los suyos · ritmo = energía que gana
const NIVEL={facil:{n:'Fácil',cada:[2.4,4.2],tino:.1,guarda:9.8,hech:.3,min:.6,ve:15.5,apoyo:8,ritmo:.88},normal:{n:'Normal',cada:[1.1,2.1],tino:.7,guarda:8.8,hech:.7,min:1.1,ve:14,apoyo:5.5,ritmo:1},dificil:{n:'Difícil',cada:[.6,1.2],tino:1,guarda:8.6,hech:1,min:1.35,ve:12.5,apoyo:4,ritmo:1.1}};
// v de 0 (Fácil) a 2 (Difícil), con todo lo intermedio: así el rival sube poco a poco con las copas
const mezcla=v=>{v=Math.max(0,Math.min(2,v));const a=v<1?NIVEL.facil:NIVEL.normal,b=v<1?NIVEL.normal:NIVEL.dificil,k=v<1?v:v-1,o={},m=(x,y)=>x+(y-x)*k;for(const q in a)o[q]=Array.isArray(a[q])?a[q].map((x,i)=>m(x,b[q][i])):typeof a[q]==='number'?m(a[q],b[q]):a[q];return o};
const C=TORRES_CFG,W=C.ancho,H=C.alto;
function nueva(l,nivel,semilla){const N=typeof nivel==='number'?mezcla(nivel):NIVEL[nivel]||NIVEL.normal;let s=semilla|0||7,sig=1.5;
 const az=()=>{let t=s=s+0x6D2B79F5|0;t=Math.imul(t^t>>>15,1|t);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296},ent=(a,b)=>a+(b-a)*az();
 const Y=v=>l?v:H-v;   // distancia a mi fondo → casilla
 const fondo=u=>l?u.y:H-u.y;
 // Lo bien que le va a la carta c contra ese grupo de rivales
 function encaja(c,G){if(c.hechizo)return-9;let p=0,peso=0;for(const u of G){const f=u.max,pega=!u.vuela||c.lejos||c.vuela;let q=pega?1:-1.2;if(c.solo)q=-1;
   q+=(Torres.eficacia(c.a,u.tipos)-1)*2;q-=(Torres.eficacia(u.a,c.t)-1)*1.6;
   if(c.vuela&&!u.lejos&&!u.vuela)q+=.7;if(u.max>2000&&c.dano/c.cad>115)q+=.6;p+=q*f;peso+=f}
  let r=p/peso;if(G.length>=3)r+=c.area?1.1:c.num>1?.4:-.4;return r}
 function hechizo(E,L,min){let m=null;L.mano.forEach((k,i)=>{const c=CARTA[k];if(!c.hechizo||L.e<c.coste)return;
   if(c.cura){for(const o of E.us){if(o.l!==l||o.torre)continue;let v=0;for(const u of E.us)if(u.l===l&&!u.torre&&Math.hypot(u.x-o.x,u.y-o.y)-u.r<c.r)v+=Math.min(c.cura,u.max-u.vida)/330;if(v>=c.coste*Math.min(1.1,min)&&(!m||v/c.coste>m.v))m={i,x:o.x,y:o.y,v:v/c.coste}}return}
   for(const o of E.us){if(o.l===l)continue;let v=0;for(const u of E.us)if(u.l!==l&&!(c.suelo&&u.vuela)&&Math.hypot(u.x-o.x,u.y-o.y)-u.r<c.r){if(u.torre){v+=u.vida<=c.dano*c.aTorre?9:.4;continue}const q=CARTA[u.c],d=c.dano*Torres.eficacia(c.a,u.tipos);v+=q.coste/q.num*Math.min(1,d/u.vida)+(c.hiela&&fondo(u)<13?q.coste/q.num*.45:0)}
    if(v>=c.coste*min&&(!m||v/c.coste>m.v))m={i,x:o.x,y:o.y+(o.torre||!o.mueve?0:(l?-1:1)*.5),v:v/c.coste}}});return m}
 function decide(E){const L=E.lados[l],vis=E.us.filter(u=>!u.torre);
  if(az()<N.hech){const h=hechizo(E,L,N.min);if(h)return Torres.saca(E,l,h.i,h.x,h.y)}
  const cartas=L.mano.map((k,i)=>({i,c:CARTA[k]})).filter(q=>!q.c.hechizo&&L.e>=q.c.coste);if(!cartas.length)return;
  // 1) Defender: rivales en mi mitad que mis defensores no cubren ya
  const malos=vis.filter(u=>u.l!==l&&fondo(u)<N.ve);
  if(malos.length){const x0=malos.reduce((a,u)=>fondo(u)<fondo(a)?u:a).x,izq=x0<W/2,G=malos.filter(u=>(u.x<W/2)===izq),val=G.reduce((a,u)=>a+CARTA[u.c].coste/CARTA[u.c].num*u.vida/u.max,0);
   const mios=vis.filter(u=>u.l===l&&fondo(u)<16&&(u.x<W/2)===izq&&!u.solo).reduce((a,u)=>a+CARTA[u.c].coste/CARTA[u.c].num*u.vida/u.max,0);
   if(val>mios*1.15+.6){let m=null;for(const q of cartas){const p=encaja(q.c,G)*N.tino+az()*(1.6-N.tino*1.3)-Math.max(0,q.c.coste-val-1)*.35;if(!m||p>m.p)m={...q,p}}
    if(m&&(m.p>-.2||val>4)){const cx=G.reduce((a,u)=>a+u.x,0)/G.length,cy=Math.min(...G.map(fondo)),y=m.c.lejos?Math.max(3.4,cy-4.2):Math.max(4.5,cy-1.6);
     return Torres.saca(E,l,m.i,m.c.lejos?cx*.8+W/2*.2:cx,Y(Math.min(12.4,y)))}}}
  // 2) Acompañar a los míos que ya van para allá
  const quedan=C.tiempo-E.t,van=vis.filter(u=>u.l===l&&fondo(u)>8&&u.max>900),prisa=quedan<C.doble?1.4:0;
  if(van.length&&L.e>=N.apoyo-prisa*.5&&az()<.5+N.tino*.4){const g=van.reduce((a,u)=>u.vida>a.vida?u:a),f=fondo(g);if(f<18){let m=null;for(const q of cartas){const p=(q.c.lejos?1.2:0)+(q.c.num>1?.5:0)+(q.c.vuela?.3:0)-(q.c.rol==='tanque'?1:0)+az()*.8;if(!m||p>m.p)m={...q,p}}
    if(m)return Torres.saca(E,l,m.i,g.x+ent(-.8,.8),Y(Math.max(3,Math.min(12.4,f-2.5))))}}
  // 3) Atacar cuando sobra energía: por el lado de la torre más tocada
  if(L.e>=N.guarda-prisa){const T=Torres.laterales(E,1-l),obj=T.length?T.reduce((a,u)=>u.vida<a.vida?u:a):null,igual=T.length===2&&Math.abs(T[0].vida-T[1].vida)<150,x=!obj||igual?C.puentes[az()*2|0]:obj.x;
   let m=null;for(const q of cartas){const gordo=q.c.rol==='tanque'||q.c.solo,p=(gordo?1.5:0)+(q.c.rol==='luchador'||q.c.rol==='artillero'?.6:0)-(q.c.num>1?.3:0)+az()*(1.5-N.tino);if(!m||p>m.p)m={...q,p}}
   if(m){const atras=(m.c.rol==='tanque'||m.c.rol==='artillero')&&quedan>25;return Torres.saca(E,l,m.i,x+ent(-.7,.7),Y(atras?ent(3.5,7):12.4))}}}
 return{paso(E){E.lados[l].ritmo=N.ritmo;if(E.fin||E.t<sig)return;sig=E.t+ent(...N.cada);decide(E)}}}
return{NIVEL,nueva,mezcla};
})();
