// DUELO DE TORRES · Tu colección: copas, arenas, Poké Balls, niveles y torneos. Código puro, sin pantallas (se puede probar en Node).
//  · Nada está asegurado: cada carta de una Poké Ball se sortea por separado con los porcentajes de PROB.
//  · Solo tocan cartas de la arena de la Poké Ball o de las anteriores.
// Va después de cartas.js.
const ColeccionTorres=(()=>{
const CFG={
 gana:30,pierde:20,          // copas (nunca bajas de una arena a la que ya has llegado)
 oroGana:25,oroPierde:8,
 tipo:{poke:73,super:21,ultra:6},   // qué Poké Ball te dan al ganar, en %
 num:{poke:3,super:5,ultra:8,torneo:6},
 oroBola:{poke:10,super:25,ultra:60,torneo:80},
 PROB:{poke:{c:76,r:20,e:3.7,l:.3},super:{c:62,r:29,e:8.2,l:.8},ultra:{c:47,r:36,e:15.5,l:1.5},torneo:{c:47,r:36,e:16.5,l:.5}},   // rareza de cada carta, en %
 torneo:{copas:450,entrada:100,rondas:3,suerte:15},   // suerte = % de que en su Poké Ball venga el legendario del torneo
 copias:{c:[3,6,12,20,30],r:[2,4,8,12,18],e:[1,2,4,6,8],l:[1,1,2,2,3]},oro:[20,50,100,200,400],nivelMax:6,oroSobra:{c:3,r:10,e:40,l:200}};
const BOLAS={poke:'Poké Ball',super:'Super Ball',ultra:'Ultra Ball',torneo:'Ball del torneo'};
const LEG=CARTAS.filter(c=>c.r_==='l').map(c=>c.k);
const nueva=()=>({v:2,cartas:Object.fromEntries(MAZO_INICIAL.map(k=>[k,{n:1,c:0}])),mazo:[...MAZO_INICIAL],copas:0,max:0,oro:0,bolas:[],torneo:null,g:0,p:0,e:0,nivel:'normal'});
// Rellena lo que falte y quita lo que no valga (también convierte las partidas de la primera prueba)
function completa(g){const b=nueva();if(!g||typeof g!=='object')return b;for(const k in b)if(g[k]==null||typeof g[k]!==typeof b[k]&&b[k]!==null)g[k]=b[k];g.v=2;
 for(const k in g.cartas)if(!CARTA[k])delete g.cartas[k];else{const q=g.cartas[k];q.n=Math.max(1,Math.min(CFG.nivelMax,q.n|0||1));q.c=Math.max(0,q.c|0)}
 for(const k of MAZO_INICIAL)if(!g.cartas[k])g.cartas[k]={n:1,c:0};
 for(const k of['copas','max','oro','g','p','e'])g[k]=Math.max(0,g[k]|0);g.max=Math.max(g.max,g.copas);if(!Array.isArray(g.bolas))g.bolas=[];g.bolas=g.bolas.filter(x=>x&&BOLAS[x.t]&&ARENAS[x.a-1]);
 if(g.torneo&&!LEG.includes(g.torneo.leg))g.torneo=null;
 if(!Array.isArray(g.mazo)||g.mazo.length!==8||new Set(g.mazo).size!==8||!g.mazo.every(k=>g.cartas[k]))g.mazo=[...MAZO_INICIAL];return g}
const arena=copas=>{let a=1;ARENAS.forEach((q,i)=>{if(copas>=q.c)a=i+1});return a};
const elige=(P,az)=>{let t=0;for(const k in P)t+=P[k];let r=az()*t;for(const k in P)if((r-=P[k])<0)return k;return Object.keys(P)[0]};
const posibles=(a,r)=>CARTAS.filter(c=>c.ar<=a&&(!r||c.r_===r));
// Porcentajes de verdad en esa arena: si aún no hay cartas de una rareza, su parte pasa a la de debajo
function prob(t,a){const P={...CFG.PROB[t]};for(const[x,y]of[['l','e'],['e','r'],['r','c']])if(!posibles(a,x).length){P[y]+=P[x];P[x]=0}return P}
function fin(g,gana,az=Math.random){const a0=arena(g.max),r={copas:0,oro:0,bola:null,arena:null};g[gana===0?'g':gana===1?'p':'e']++;
 if(gana===0){r.copas=CFG.gana;r.oro=CFG.oroGana;r.bola={t:elige(CFG.tipo,az),a:a0};g.bolas.push(r.bola)}
 else if(gana===1){const suelo=ARENAS[arena(g.max)-1].c;r.copas=Math.max(suelo,g.copas-CFG.pierde)-g.copas;r.oro=CFG.oroPierde}else r.oro=CFG.oroPierde;
 g.copas+=r.copas;g.oro+=r.oro;g.max=Math.max(g.max,g.copas);const a1=arena(g.max);if(a1>a0)r.arena=a1;return r}
function mete(g,k){const q=g.cartas[k];if(!q){g.cartas[k]={n:1,c:0};return{k,nueva:true}}if(q.n>=CFG.nivelMax){const o=CFG.oroSobra[CARTA[k].r_];g.oro+=o;return{k,oro:o}}q.c++;return{k}}
function abre(g,i,az=Math.random){const b=g.bolas.splice(i,1)[0];if(!b)return null;const L=[],P=prob(b.t,b.a),n=CFG.num[b.t],leg=b.t==='torneo'&&az()*100<CFG.torneo.suerte;
 for(let j=0;j<n;j++){let k;if(leg&&j===n-1)k=b.leg;else{const q=posibles(b.a,elige(P,az));k=q[az()*q.length|0].k}L.push(k)}
 const ord={c:0,r:1,e:2,l:3},oro=CFG.oroBola[b.t];g.oro+=oro;L.sort((x,y)=>ord[CARTA[x].r_]-ord[CARTA[y].r_]);return{bola:b,oro,cartas:L.map(k=>mete(g,k))}}
const falta=(g,k)=>{const q=g.cartas[k];if(!q||q.n>=CFG.nivelMax)return null;return{copias:CFG.copias[CARTA[k].r_][q.n-1],oro:CFG.oro[q.n-1]}};
const puedeSubir=(g,k)=>{const f=falta(g,k);return!!f&&g.cartas[k].c>=f.copias&&g.oro>=f.oro};
function sube(g,k){if(!puedeSubir(g,k))return false;const f=falta(g,k),q=g.cartas[k];q.c-=f.copias;g.oro-=f.oro;q.n++;return true}
const niveles=g=>Object.fromEntries(Object.entries(g.cartas).map(([k,q])=>[k,q.n]));
// ---- Rivales ----
// leg: lleva ese legendario (final de un torneo). El mazo sale de las cartas de su arena o anteriores, con uno o dos hechizos
function rival(copas,leg,az=Math.random){const a=arena(copas),mez=L=>{L=[...L];for(let i=L.length-1;i>0;i--){const j=az()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}return L},P=posibles(a).filter(c=>c.r_!=='l'),h=mez(P.filter(c=>c.hechizo)).slice(0,az()<.35?2:1),m=[];
 if(leg)m.push(CARTA[leg]);const caros=c=>m.filter(q=>q.coste>=5).length>=3&&c.coste>=5;
 for(const c of mez(P.filter(c=>!c.hechizo)))if(m.length<8-h.length&&!caros(c))m.push(c);
 const n=1+Math.min(4,copas/480|0);return{mazo:[...m,...h].map(c=>c.k),v:Math.min(2,.15+copas/1100),nivel:n}}
// ---- Torneos: cada día, el de un legendario (fecha del aparato). Se paga la entrada; hay que ganar las tres rondas seguidas ----
const deHoy=(d=new Date())=>LEG[Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)%LEG.length];
function entra(g,leg){if(g.torneo||g.max<CFG.torneo.copas||g.oro<CFG.torneo.entrada)return false;g.oro-=CFG.torneo.entrada;g.torneo={leg,ronda:1};return true}
function rivalTorneo(g,az){const r=g.torneo.ronda,q=rival(Math.max(CFG.torneo.copas,g.max)+(r-1)*120,r===CFG.torneo.rondas?g.torneo.leg:null,az);q.ronda=r;return q}
function finTorneo(g,gana){const t=g.torneo,r={torneo:true,ronda:t.ronda,leg:t.leg,oro:0,bola:null};g[gana===0?'g':gana===1?'p':'e']++;
 if(gana<0)return r;   // un empate se repite
 if(gana===1){g.torneo=null;return r}
 r.oro=CFG.oroGana;g.oro+=r.oro;if(t.ronda>=CFG.torneo.rondas){r.bola={t:'torneo',a:arena(g.max),leg:t.leg};g.bolas.push(r.bola);g.torneo=null}else t.ronda++;return r}
return{CFG,BOLAS,LEG,nueva,completa,arena,prob,posibles,fin,abre,falta,puedeSubir,sube,niveles,rival,deHoy,entra,rivalTorneo,finTorneo};
})();
