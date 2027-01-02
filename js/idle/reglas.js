// REGLAS DEL MODO IDLE (código PURO: sin red, sin pantalla y sin motor de combate): niveles, experiencia, dinero, capturas, repetidos, estrellas,
// evoluciones, ataques, medallas, tienda y tiempo fuera. Todo lo ajustable está en CFG; las zonas, los líderes y la tienda, en kanto.js.
// La partida (P) es un objeto que se guarda tal cual en JSON:
//   {v, creada, hora, cont, inicial, zona, dinero, medallas:[id], vencidos:{líder:1}, victorias:{zona:n}, jefes:{id:{int,cap}},
//    pokes:[{u,e,n,x,iv:[6],est,sh,g,hab,slot,mv,obj}], equipo:[u], vistos:{e:1}, dex:{e:capturas}, shinies:{e:n}, caramelos:{línea:n},
//    objetos:{}, mt:{}, mejoras:{}, ritmo:{zona:{c,s}}, avisos:{id:1}, total:{…}}
//   de cada Pokémon: u = su número · e = especie · n = nivel · x = experiencia total · iv = 0–31 [PS, atq, def, ate, dfe, vel] · est = estrellas ·
//   sh = shiny · g = género · hab/slot = habilidad y su hueco · mv = ataques elegidos a mano (null = automático) · obj = megapiedra elegida
//   Los rivales llevan además tr: cómo se transforman, si lo hacen (js/gacha/cartas-tr.js)
// Las funciones que hacen cosas devuelven una lista de sucesos para la pantalla: {k:'nivel'|'evo'|'puede'|'cap'|'zona'|'lider'|'medalla'|'mt'|…}
// Va DESPUÉS de kanto-datos.js y kanto.js. Usa Experiencia, GRUPO_EXP, EVOLUCIONES, GENERO_RATE y HabCarta (carpeta gacha) y la tabla de tipos CH,
// solo como datos y fórmulas.
const Idle=(()=>{
const CFG={
 equipo:6,nivelInicial:5,dineroInicial:500,nivelMax:100,
 // Fuerza en combate. Estadística = base · ((nivel + a)/b)^e · IVs · estrellas. PS = (base·1,6 + 60) · (c + d·nivel) · IVs · estrellas
 nivel:{a:10,b:60,e:1.5,c:.5,d:.017},
 iv:.12,                                   // lo que suma tener los IVs perfectos (0,12 = +12 %)
 estrella:.05,caramelos:[10,30,80,200,500],// cada estrella: +5 % a todo · caramelos que cuesta cada una
 flojo:.55,                                // un ataque que valga menos de esta parte del mejor no se elige solo (salvo el segundo)
 salvaje:{ps:.85,atq:.9},                  // los salvajes aguantan y pegan algo menos que uno tuyo igual
 lider:{ps:1.6},                           // gimnasios y jefes: PS de los dos lados (combates más largos)
 // Subir del nivel n al n+1 cuesta unas a + (n/10)^b victorias contra salvajes de tu nivel. Si estás más de `margen` niveles por encima, cada victoria
 // vale la mitad por cada `caida` niveles; si estás por debajo, un 12 % más por nivel (hasta ×alcanza). lider = cuántas veces más dan líderes y jefes
 xp:{a:8,b:3.4,margen:3,caida:2,alcanza:4,lider:4},
 dinero:{a:3,b:.7},                        // dinero por victoria = a + nivel·b
 dex:.01,                                  // cada especie registrada: +1 % de experiencia y dinero
 captura:{min:.01,max:.11,nueva:3},        // probabilidad = min + max·(ratio de la especie/255) · bolas · (×3 si aún no la tienes registrada)
 hallazgo:.04,                             // probabilidad de que uno de tu equipo encuentre un caramelo de su línea en cada victoria
 shiny:1/4000,
 cura:.36,curaMejora:.15,                  // PS que recupera el equipo tras cada victoria, a repartir entre los que sean (y lo que suma cada nivel de Botiquín)
 fuera:{min:60,tope:8*3600,parte:1},       // tiempo fuera: desde 60 s y hasta 8 h, al 100 % de tu ritmo
 prueba:1,                                 // ×10 con «Experiencia x10» de Ajustes, para probar
 ritmo:{min:3,memoria:600},                // victorias mínimas para fiarse del ritmo · s que recuerda (lo viejo pesa la mitad)
};
const E=KANTO_ESP,MOV=KANTO_MOV,K=KANTO;
K.lideres.forEach((l,i)=>{if(i&&!l.antes)l.antes=K.lideres[i-1].id});       // los gimnasios van en orden
const IX={};MOV.forEach((m,i)=>IX[m[0]]=i);                                  // clave del ataque → posición
const EVO=e=>(EVOLUCIONES[e]||[]).filter(o=>E[o.a]&&(o.t==='nivel'||o.t==='objeto'));   // solo las que acaban en un Pokémon de Kanto
const ANTES={};for(const e in E)for(const o of EVO(e))ANTES[o.a]=+e;         // de quién viene cada uno
const linea=e=>{while(ANTES[e])e=ANTES[e];return+e};                         // primera etapa: los caramelos son de toda la línea
const grupo=e=>GRUPO_EXP[e]||'m',xpNivel=(e,n)=>Experiencia.xpTotal(grupo(e),n);
const zona=id=>K.zonas.find(z=>z.id===id),lider=id=>K.lideres.find(l=>l.id===id),jefe=id=>K.jefes.find(j=>j.id===id);
const nombre=e=>E[e].n,poke=(P,u)=>P.pokes.find(p=>p.u===u),equipo=P=>P.equipo.map(u=>poke(P,u)).filter(Boolean);
const mejora=(P,k)=>P.mejoras[k]||0,objeto=(P,k)=>P.objetos[k]||0,campeon=P=>!!P.vencidos[K.lideres[K.lideres.length-1].id];
const especies=P=>Object.keys(P.dex).length;

// ---------- Pokémon ----------
const iv31=rng=>Math.floor(rng()*32);
function genero(e,rng){const r=GENERO_RATE[e];return r==null||r<0?'N':r===0?'M':r>=8?'F':rng()*8<r?'F':'M'}
function habilidad(e,rng){const h=typeof HabCarta!=='undefined'?HabCarta.sortear(e,rng):null;return h||{hab:null,slot:0}}
function nuevoPoke(P,e,n,o={},rng=Math.random){const h=habilidad(e,rng),p={u:++P.cont,e,n,x:xpNivel(e,n),iv:Array.from({length:6},()=>iv31(rng)),est:0,sh:o.sh?1:0,g:genero(e,rng),hab:h.hab,slot:h.slot,mv:null,obj:null};
 P.pokes.push(p);if(P.equipo.length<CFG.equipo)P.equipo.push(p.u);return p}
function nueva(inicial,rng=Math.random,ahora=Date.now()){const P={v:1,creada:ahora,hora:ahora,cont:0,inicial,zona:K.zonas[0].id,dinero:CFG.dineroInicial,medallas:[],vencidos:{},victorias:{},jefes:{},pokes:[],equipo:[],
  vistos:{},dex:{},shinies:{},caramelos:{},objetos:{},mt:{},mejoras:{},ritmo:{},avisos:{},total:{victorias:0,derrotas:0,capturas:0,shinies:0,tiempo:0,fuera:0}};
 const p=nuevoPoke(P,inicial,CFG.nivelInicial,{},rng);p.iv=p.iv.map(v=>Math.max(v,15));registra(P,inicial);return P}
const registra=(P,e)=>{P.vistos[e]=1;if(!P.dex[e])P.dex[e]=1};

// Estadísticas en combate: {ps,atk,def,spa,spd,spe}. La velocidad casi no crece: en este motor marca cada cuánto ataca
const mulIv=(p,i)=>1+CFG.iv*((p.iv?p.iv[i]:15)/31);
function stats(p,m={}){const B=E[p.e].s,C=CFG.nivel,f=1+CFG.estrella*(p.est||0),k=Math.pow((p.n+C.a)/C.b,C.e)*f,s=i=>B[i]*k*mulIv(p,i),a=m.atq||1;
 return{ps:Math.max(8,Math.round((B[0]*1.6+60)*(C.c+C.d*p.n)*f*mulIv(p,0)*(m.ps||1))),atk:s(1)*a,def:s(2),spa:s(3)*a,spd:s(4),spe:B[5]*mulIv(p,5)*(1+(f-1)/2)}}
const potencial=p=>Math.round(p.iv.reduce((a,b)=>a+b,0)/186*100);          // % de los IVs

// ---------- Ataques ----------
const OHKO=new Set(['fissure','guillotine','horn-drill','sheer-cold']);     // un golpe que mata siempre rompería a los líderes y a los jefes
// Los que sabe: por nivel (también los de sus etapas anteriores) y por MT. Devuelve [[clave, nivel | 'MT']…]
function sabe(P,p){const S=new Map();for(let e=p.e;e;e=ANTES[e])for(const[n,i]of E[e].l)if(n<=p.n&&!OHKO.has(MOV[i][0])&&!S.has(i))S.set(i,n);
 if(P)for(const i of E[p.e].m)if(P.mt[MOV[i][0]]&&!S.has(i))S.set(i,'MT');
 return[...S].map(([i,n])=>[MOV[i][0],n])}
const proximo=p=>{const L=E[p.e].l.filter(([n])=>n>p.n).sort((a,b)=>a[0]-b[0])[0];return L?{n:L[0],k:MOV[L[1]][0]}:null};
const valor=(p,k)=>{const m=MOV[IX[k]];return m[6]*(E[p.e].t.includes(m[2])?1.5:1)*E[p.e].s[m[3]==='phy'?1:3]/80};
// Los mejores de daño (hasta cuatro), sin repetir demasiado el tipo y sin los muy flojos: el motor elige al azar entre los que lleva. Quien no tiene ninguno usa Transformación (Ditto) o Placaje
function mejores(p,ks,fijo){const out=fijo?[fijo]:[],n={};if(fijo)n[MOV[IX[fijo]][2]]=1;const L=ks.filter(k=>MOV[IX[k]][6]>0&&k!==fijo);
 while(out.length<4&&L.length){let b=0,bv=-1;L.forEach((k,i)=>{const v=valor(p,k)*[1,.72,.5,.4,.3][n[MOV[IX[k]][2]]||0];if(v>bv){bv=v;b=i}});const k=L.splice(b,1)[0];
  if(out.length>1&&valor(p,k)<CFG.flojo*Math.max(...out.map(x=>valor(p,x))))continue;n[MOV[IX[k]][2]]=(n[MOV[IX[k]][2]]||0)+1;out.push(k)}
 return out.length?out:ks.includes('transform')?['transform']:['tackle']}
const memo=new Map();
function ataques(P,p){if(p.mv&&p.mv.length)return p.mv;const c=p.e+'·'+p.n+'·'+Object.keys(P.mt).join();let r=memo.get(c);if(!r){if(memo.size>4000)memo.clear();r=mejores(p,sabe(P,p).map(a=>a[0]));memo.set(c,r)}return r}
function ponAtaque(P,p,k){const S=sabe(P,p).map(a=>a[0]);if(!S.includes(k))return false;const L=[...ataques(P,p)].filter(x=>S.includes(x)),i=L.indexOf(k);
 if(i>=0){if(L.length<2)return false;L.splice(i,1)}else{if(L.length>=4)return false;L.push(k)}p.mv=L;return true}
// Un número para comparar: lo que pega, lo que aguanta y sus PS
function poder(P,p){const s=stats(p),A=ataques(P,p),of=A.reduce((a,k)=>{const m=MOV[IX[k]];return a+(m[6]||2)*(E[p.e].t.includes(m[2])?1.5:1)*(m[3]==='phy'?s.atk:s.spa)},0)/A.length/9;
 return Math.round(10*Math.cbrt(of*Math.sqrt(s.spe/80)*(s.def+s.spd)/2*s.ps))}
const cura=P=>(CFG.cura+CFG.curaMejora*mejora(P,'cura'))/Math.max(1,P.equipo.length);
const poderEquipo=P=>equipo(P).reduce((a,p)=>a+poder(P,p),0);

// ---------- Experiencia y evolución ----------
const bonoDex=P=>1+CFG.dex*especies(P),bonoDinero=P=>bonoDex(P)*(1+.1*mejora(P,'mon'));
// Lo que gana el Pokémon p al vencer a w: una parte de lo que le falta para subir un nivel. Las especies que dan mucha experiencia (Chansey…) valen más
function xpDe(w,p){const X=CFG.xp,n=p.n,d=n-w.n,falta=xpNivel(p.e,n+1)-xpNivel(p.e,n),esp=Math.min(2.5,Math.max(.6,Math.pow(E[w.e].x/(45+2*w.n),.6)));
 return Math.max(0,falta)/(X.a+Math.pow(n/10,X.b))*esp*(d>X.margen?Math.pow(2,-(d-X.margen)/X.caida):Math.min(X.alcanza,1+Math.max(0,-d)*.12))}
const dineroDe=n=>CFG.dinero.a+n*CFG.dinero.b;
function puedeEvo(P,p,o){if(o.nivel!=null&&p.n<o.nivel)return{ok:false,falta:'Nivel '+o.nivel,objetos:[]};if(o.g&&p.g!==o.g)return{ok:false,falta:o.g==='M'?'Solo machos':'Solo hembras',objetos:[]};
 const c=o.t==='objeto'?[[o.o,1],...(o.x||[])]:[];   // en este modo, siempre una unidad de cada objeto
 return{ok:c.every(([k,n])=>objeto(P,k)>=n),falta:c.length?c.map(([k])=>objetoNombre(k)).join(' y '):'',objetos:c}}
const evoluciones=(P,p)=>EVO(p.e).map(o=>({o,...puedeEvo(P,p,o)}));
function evoluciona(P,p,a,ev=[]){const r=evoluciones(P,p).find(x=>x.o.a===a);if(!r||!r.ok)return null;for(const[k,n]of r.objetos){P.objetos[k]-=n;if(!P.objetos[k])delete P.objetos[k]}
 const de=p.e;p.e=a;p.x=Math.max(p.x,xpNivel(a,p.n));if(typeof HabCarta!=='undefined'){const h=HabCarta.porSlot(a,p.slot);if(h){p.hab=h.hab;p.slot=h.slot}}
 if(p.mv){const S=sabe(P,p).map(x=>x[0]);p.mv=p.mv.filter(k=>S.includes(k));if(!p.mv.length)p.mv=null}
 const nueva=!P.dex[a];registra(P,a);if(p.sh)P.shinies[a]=P.shinies[a]||1;p.obj=null;ev.push({k:'evo',u:p.u,de,a,nueva});return ev}
// Al subir de nivel evoluciona solo si aún no tienes a la siguiente etapa: así te quedas también con las anteriores
function sube(P,p,xp,ev,auto){if(p.n>=CFG.nivelMax)return;p.x+=xp;const de=p.n;while(p.n<CFG.nivelMax&&p.x>=xpNivel(p.e,p.n+1))p.n++;if(p.n===de)return;ev.push({k:'nivel',u:p.u,de,a:p.n});
 for(let i=0;i<3;i++){const r=evoluciones(P,p).find(x=>x.ok&&x.o.t==='nivel');if(!r)return;
  if(auto&&!P.pokes.some(q=>q!==p&&q.e===r.o.a&&!q.sh===!p.sh))evoluciona(P,p,r.o.a,ev);else{if(de<r.o.nivel)ev.push({k:'puede',u:p.u,a:r.o.a});return}}}
const puedeEstrella=(P,p)=>p.est<CFG.caramelos.length&&(P.caramelos[linea(p.e)]||0)>=CFG.caramelos[p.est];
function subeEstrella(P,p){if(!puedeEstrella(P,p))return false;P.caramelos[linea(p.e)]-=CFG.caramelos[p.est];p.est++;return true}

// ---------- Zonas, líderes y jefes ----------
function requisito(P,z){if(z.med&&P.medallas.length<z.med)return{ok:false,falta:`${z.med} medalla${z.med>1?'s':''}`,med:z.med};
 if(z.antes&&!P.vencidos[z.antes])return{ok:false,falta:'Vence antes a '+lider(z.antes).n};
 if(z.liga&&!campeon(P))return{ok:false,falta:'Sé campeón de Kanto'};
 if(z.dex&&especies(P)<z.dex)return{ok:false,falta:`${especies(P)}/${z.dex} en la Pokédex`,hecho:especies(P),total:z.dex};
 if(z.tras){const[a,n]=z.tras,h=P.victorias[a]||0;if(h<n)return{ok:false,falta:`${h}/${n} victorias en ${zona(a).n}`,zona:a,hecho:h,total:n}}
 return{ok:true}}
const abiertas=P=>K.zonas.filter(z=>requisito(P,z).ok).map(z=>z.id);
function viaja(P,id){const z=zona(id);if(!z||!requisito(P,z).ok)return false;P.zona=id;return true}
function sortea(L,rng){let q=rng()*L.reduce((a,b)=>a+b[1],0);for(const x of L)if((q-=x[1])<0)return x;return L[L.length-1]}
function salvaje(P,rng=Math.random){const z=zona(P.zona),e=sortea(z.enc,rng)[0],n=z.nv[0]+Math.floor(rng()*(z.nv[1]-z.nv[0]+1)),h=habilidad(e,rng);
 return{e,n,sh:rng()<CFG.shiny*(1+mejora(P,'iris'))?1:0,g:genero(e,rng),hab:h.hab,iv:null,est:0}}
// Sus ataques: los últimos de daño que ha aprendido
function ataquesSalvaje(w){const S=sabe(null,w);return mejores(w,(S.filter(a=>MOV[IX[a[0]]][6]>0).sort((a,b)=>b[1]-a[1]).slice(0,4)).concat(S.filter(a=>a[0]==='transform')).map(a=>a[0]))}
const inicialRival=P=>({1:6,4:9,7:3})[P.inicial]||6;                          // el campeón lleva el inicial que le gana al tuyo
const equipoLider=(P,l)=>l.eq.map(([e,n,mt,tr])=>{const p={e:e==='inicial'?inicialRival(P):e,n,iv:[20,20,20,20,20,20],est:0,g:'N'};p.mv=mejores(p,sabe(null,p).map(a=>a[0]),mt||undefined);p.hab=habilidad(p.e,()=>.5).hab;p.tr=tr||(e==='inicial'?{mega:{6:'charizardite-x',9:'blastoisinite',3:'venusaurite'}[p.e]}:null);return p});
const equipoJefe=j=>{const p={e:j.e,n:j.nv,iv:[31,31,31,31,31,31],est:0,g:'N'};p.mv=j.mv||mejores(p,sabe(null,p).map(a=>a[0]));p.hab=habilidad(j.e,()=>.5).hab;p.tr=j.tr||null;return[p]};

// ---------- Capturas ----------
const bolas=P=>1+.5*mejora(P,'bola');
const probCaptura=(P,w)=>w.sh?1:Math.min(1,(CFG.captura.min+CFG.captura.max*E[w.e].c/255)*bolas(P)*(P.dex[w.e]?1:CFG.captura.nueva));
// Si ya tienes uno igual, el repetido da un caramelo de su línea y puede mejorarle una estadística
function captura(P,w,ev,rng,cara=1){const nueva=!P.dex[w.e],Q=P.pokes.filter(p=>p.e===w.e&&(!w.sh||p.sh)).sort((a,b)=>b.n-a.n)[0],l=linea(w.e);
 P.dex[w.e]=(P.dex[w.e]||0)+1;P.vistos[w.e]=1;P.total.capturas++;if(w.sh){P.total.shinies++;P.shinies[w.e]=(P.shinies[w.e]||0)+1}
 if(Q){P.caramelos[l]=(P.caramelos[l]||0)+cara;const i=Math.floor(rng()*6),v=iv31(rng),mejor=v>Q.iv[i];if(mejor)Q.iv[i]=v;ev.push({k:'cap',e:w.e,u:Q.u,rep:1,mejor,sh:w.sh,cara});return Q}
 const p=nuevoPoke(P,w.e,w.n,{sh:w.sh},rng);if(w.hab&&typeof HabCarta!=='undefined'){p.hab=w.hab;p.slot=HabCarta.slotDe(w.e,w.hab)}if(w.g)p.g=w.g;
 ev.push({k:'cap',e:w.e,u:p.u,nueva,sh:w.sh,equipo:P.equipo.includes(p.u)});return p}

// ---------- Ganar ----------
function reparte(P,xpPara,ev,auto){const B=bonoDex(P)*(1+.1*mejora(P,'exp'))*CFG.prueba,g=.1*mejora(P,'guar'),en=new Set(P.equipo);let mia=0;
 for(const p of P.pokes){const f=en.has(p.u)?1:g;if(!f||p.n>=CFG.nivelMax)continue;const x=xpPara(p)*B*f;if(f===1)mia=Math.max(mia,x);sube(P,p,x,ev,auto)}return mia}
const dinero=(P,d)=>{const g=Math.round(d*bonoDinero(P));P.dinero+=g;return g};
// Una victoria contra el salvaje w en la zona actual: experiencia, dinero y tirada de captura
function victoria(P,w,o={}){const rng=o.rng||Math.random,ev=[],antes=abiertas(P),z=P.zona;P.victorias[z]=(P.victorias[z]||0)+1;P.total.victorias++;P.vistos[w.e]=1;
 const r={ev,dinero:dinero(P,dineroDe(w.n)),xp:Math.round(reparte(P,p=>xpDe(w,p),ev,o.auto!==false)),cap:false};
 if(rng()<CFG.hallazgo){const p=poke(P,P.equipo[Math.floor(rng()*P.equipo.length)]),l=linea(p.e);P.caramelos[l]=(P.caramelos[l]||0)+1;ev.push({k:'caramelo',u:p.u,l})}
 if(rng()<probCaptura(P,w)){r.cap=true;captura(P,w,ev,rng)}
 if(!o.rapido)nuevas(P,antes,ev);return r}
function nuevas(P,antes,ev){for(const id of abiertas(P))if(!antes.includes(id))ev.push({k:'zona',id});
 const A=P.avisos;for(const l of K.lideres)if(!A[l.id]&&!P.vencidos[l.id]&&requisito(P,l).ok){A[l.id]=1;ev.push({k:'lider',id:l.id})}
 for(const j of K.jefes)if(!A[j.id]&&requisito(P,j).ok){A[j.id]=1;ev.push({k:'jefe',id:j.id})}
 for(const[o,med]of K.claves)if(!A[o]&&!objeto(P,o)&&P.medallas.length>=med){A[o]=1;ev.push({k:'clave',o})}}
const derrota=P=>{P.total.derrotas++};
// Vencer a un líder: medalla o paso del Alto Mando, dinero, MT, regalo y experiencia (la primera vez)
function vence(P,id,o={}){const l=lider(id),rng=o.rng||Math.random,ev=[],antes=abiertas(P);if(P.vencidos[id])return{ev,repetido:true,xp:0,dinero:0};P.vencidos[id]=1;
 if(l.medalla){P.medallas.push(id);ev.push({k:'medalla',id})}
 const D=l.da||{},T=equipoLider(P,l),r={ev,dinero:dinero(P,D.dinero||0),xp:Math.round(reparte(P,p=>T.reduce((a,w)=>a+xpDe(w,p),0)*CFG.xp.lider,ev,o.auto!==false))};
 if(D.mt&&!P.mt[D.mt]){P.mt[D.mt]=1;ev.push({k:'mt',m:D.mt})}
 if(D.regalo==='inicial'){const e=K.iniciales.find(i=>!P.pokes.some(p=>linea(p.e)===i));if(e){const p=nuevoPoke(P,e,Math.max(5,T[T.length-1].n-5),{},rng);registra(P,e);ev.push({k:'regalo',e,u:p.u})}}
 if(l.campeon)ev.push({k:'campeon'});nuevas(P,antes,ev);return r}
const probJefe=(P,j)=>Math.min(1,.2+.12*((P.jefes[j.id]||{}).int||0));       // cada intento ganado lo pone más fácil
function venceJefe(P,id,o={}){const j=jefe(id),rng=o.rng||Math.random,ev=[],J=P.jefes[id]=P.jefes[id]||{int:0,cap:0},w=equipoJefe(j)[0],q=probJefe(P,j);
 const r={ev,dinero:dinero(P,dineroDe(j.nv)*40),xp:Math.round(reparte(P,p=>xpDe(w,p)*CFG.xp.lider*4,ev,o.auto!==false)),cap:false,prob:q};P.vistos[j.e]=1;
 if(J.cap){P.caramelos[linea(j.e)]=(P.caramelos[linea(j.e)]||0)+5;r.cara=5}
 else if(rng()<q){J.cap=1;r.cap=true;captura(P,{e:j.e,n:j.nv,sh:rng()<CFG.shiny*20?1:0,g:genero(j.e,rng),hab:w.hab},ev,rng)}
 J.int++;return r}

// ---------- Tiempo fuera: no se simulan combates; se multiplica tu ritmo en la ruta por el tiempo ----------
function apuntaRitmo(P,s,gana){const R=P.ritmo[P.zona]=P.ritmo[P.zona]||{c:0,s:0};R.s+=s;if(gana)R.c++;if(R.s>CFG.ritmo.memoria){R.c/=2;R.s/=2}}
function ritmo(P,id=P.zona){const R=P.ritmo[id];return R&&R.c>=CFG.ritmo.min&&R.s>0?R.c/R.s:R&&R.s>90?R.c/R.s:null}   // victorias por segundo real
function fuera(P,seg,o={}){const F=CFG.fuera,t=Math.min(F.tope,Math.max(0,seg));if(t<F.min)return null;const rng=o.rng||Math.random;
 let r=ritmo(P);if(r==null){const L=K.zonas.map(z=>ritmo(P,z.id)).filter(x=>x!=null);r=L.length?Math.min(...L)*.8:.08}   // recién llegado a la ruta: una estimación prudente
 const n=Math.floor(r*t*F.parte),de={},R={seg:t,tope:seg>F.tope,victorias:n,dinero:0,capturas:{},nuevas:[],shinies:[],evos:[],puede:[],zonas:[],niveles:[],lideres:[]},antes=abiertas(P);
 for(const p of P.pokes)de[p.u]=p.n;
 const ev=[];for(let i=0;i<n;i++){const v=victoria(P,salvaje(P,rng),{rng,auto:o.auto,rapido:true});R.dinero+=v.dinero;for(const x of v.ev)if(x.k!=='nivel')ev.push(x)}
 nuevas(P,antes,ev);
 for(const x of ev)if(x.k==='cap'){R.capturas[x.e]=(R.capturas[x.e]||0)+1;if(x.nueva)R.nuevas.push(x.e);if(x.sh)R.shinies.push(x.e)}
  else if(x.k==='evo')R.evos.push(x);else if(x.k==='zona')R.zonas.push(x.id);else if(x.k==='lider')R.lideres.push(x.id);
 R.niveles=equipo(P).filter(p=>de[p.u]&&p.n>de[p.u]).map(p=>({u:p.u,e:p.e,de:de[p.u],a:p.n}));P.total.fuera+=t;return R}

// ---------- Tienda ----------
const precioMejora=(P,m)=>Math.round(m.base*Math.pow(m.por,mejora(P,m.id))/50)*50;
function tienda(P){const M=P.medallas.length,campe=campeon(P),f=(med,liga)=>liga&&!campe?'Sé campeón de Kanto':med>M?`${med} medalla${med>1?'s':''}`:'';
 return{mejoras:K.mejoras.map(m=>({...m,nivel:mejora(P,m.id),precio:mejora(P,m.id)>=m.max?null:precioMejora(P,m),falta:f(m.med||0)})),
  objetos:K.objetos.map(([k,med,precio])=>({k,precio,tengo:objeto(P,k),falta:f(med)})),
  mts:K.mts.map(([k,med,precio])=>({k,precio,tengo:!!P.mt[k],falta:f(med)})),
  claves:K.claves.map(([k,med,precio])=>({k,precio,tengo:!!objeto(P,k),falta:f(med)})),
  megas:K.megas.map(([k,e,med,precio])=>({k,e,precio,tengo:!!objeto(P,k),falta:f(med)}))}}
function compra(P,tipo,id){const L=tienda(P)[tipo],a=L&&L.find(x=>(x.id||x.k)===id);if(!a||a.falta||a.precio==null||a.precio>P.dinero||(tipo!=='objetos'&&tipo!=='mejoras'&&a.tengo))return false;P.dinero-=a.precio;
 if(tipo==='mejoras')P.mejoras[id]=mejora(P,id)+1;else if(tipo==='mts')P.mt[id]=1;else P.objetos[id]=objeto(P,id)+1;return true}
// Cómo puede transformarse uno de los tuyos (permisos del motor, js/combate/permisos.js): con su megapiedra, y los seis con el Orbe Teracristal y la Maximuñequera
const permisos=(P,p)=>({mega:megapiedra(P,p)?1:0,tera:objeto(P,'orbe-tera')?1:0,dmx:objeto(P,'maximunequera')?1:0});
// Megapiedra que lleva puesta: la elegida o la primera que tengas de su especie
const megapiedra=(P,p)=>{const L=K.megas.filter(m=>m[1]===p.e&&objeto(P,m[0])).map(m=>m[0]);return L.includes(p.obj)?p.obj:L[0]||null};

// ---------- Equipo y caja ----------
function alEquipo(P,u,i){if(P.equipo.includes(u)||!poke(P,u))return false;if(i!=null&&P.equipo[i]!=null)P.equipo[i]=u;else if(P.equipo.length<CFG.equipo)P.equipo.push(u);else return false;return true}
function aCaja(P,u){if(P.equipo.length<2||!P.equipo.includes(u))return false;P.equipo=P.equipo.filter(x=>x!==u);return true}
function intercambia(P,a,b){const i=P.equipo.indexOf(a),j=P.equipo.indexOf(b);if(i<0||j<0)return false;P.equipo[i]=b;P.equipo[j]=a;return true}
const equipoAuto=P=>{P.equipo=[...P.pokes].map(p=>[poder(P,p),p.u]).sort((a,b)=>b[0]-a[0]).slice(0,CFG.equipo).map(x=>x[1])};
// Elegir a los mejores contra unos rivales concretos: se calcula el duelo de cada uno con cada rival, es decir, lo que pega cada lado por segundo (sus
// ataques, los tipos y lo que ataca frente a lo que defiende el otro) y lo que aguanta. Comparado con el motor de verdad acierta bastante bien quién rinde más.
const efic=(t,ds)=>ds.reduce((a,d)=>a*((CH[t]||{})[d]??1),1);
const pega=(ks,ta,a,tb,b,tera)=>{const L=ks.map(k=>MOV[IX[k]]).filter(x=>x[6]>0);return L.length?L.reduce((s,x)=>s+x[6]*(x[2]===tera?2:ta.includes(x[2])?1.5:1)*efic(x[2],tb)*(x[3]==='phy'?a.atk/b.def:a.spa/b.spd),0)/L.length*Math.sqrt(a.spe/80):.3};
const duelo=(P,p,q,tera)=>{const a=stats(p),b=stats(q),ta=E[p.e].t,tb=E[q.e].t;return Math.min(6,Math.max(.03,a.ps*pega(ataques(P,p),ta,a,tb,b,tera)/(b.ps*Math.max(.5,pega(q.mv,tb,b,tera?[tera]:ta,a)))))};
// Media de sus duelos: 1 = igualado, 2 = vencería a dos como ellos (sin contar los PS de más que tienen los líderes y los jefes)
const ventaja=(P,p,rivales,tera)=>Math.exp(rivales.reduce((s,q)=>s+Math.log(duelo(P,p,q,tera)),0)/rivales.length);
const mejoresContra=(P,rivales)=>P.pokes.map(p=>[ventaja(P,p,rivales),p.u]).sort((a,b)=>b[0]-a[0]).slice(0,CFG.equipo).map(x=>x[1]),equipoContra=(P,rivales)=>{P.equipo=mejoresContra(P,rivales)};
const teratipo=(P,p,rivales)=>E[p.e].t.map(t=>[ventaja(P,p,rivales,t),t]).sort((a,b)=>b[0]-a[0])[0][1];   // al teracristalizar se queda con el tipo que más le conviene de los suyos
// Transferir: solo si hay otro igual (si no, desaparecería de tu caja). Da caramelos, y devuelve los de sus estrellas
const transferible=(P,p)=>P.pokes.some(q=>q!==p&&q.e===p.e)&&!(P.equipo.includes(p.u)&&P.equipo.length<2);
function transfiere(P,u){const p=poke(P,u);if(!p||!transferible(P,p))return 0;const c=5+CFG.caramelos.slice(0,p.est).reduce((a,b)=>a+b,0),l=linea(p.e);P.caramelos[l]=(P.caramelos[l]||0)+c;P.pokes=P.pokes.filter(q=>q!==p);P.equipo=P.equipo.filter(x=>x!==u);return c}

// Qué toca ahora: lo siguiente que abre camino
function objetivo(P){const l=K.lideres.find(x=>!P.vencidos[x.id]);if(!l){const j=K.jefes.find(x=>!(P.jefes[x.id]||{}).cap&&requisito(P,x).ok);return j?{t:'jefe',id:j.id}:{t:'dex',hecho:especies(P),total:Object.keys(E).length}}
 const r=requisito(P,l);if(r.ok)return{t:'lider',id:l.id};
 // la zona que falta por abrir en el camino hacia ese líder
 const camino=[];for(let z=l.tras&&zona(l.tras[0]);z;z=z.tras&&zona(z.tras[0]))camino.unshift(z);
 for(const z of camino){const q=requisito(P,z);if(!q.ok)return{t:'zona',id:z.id,en:q.zona,hecho:q.hecho,total:q.total,falta:q.falta}}
 return{t:'abre',id:l.id,en:r.zona,hecho:r.hecho,total:r.total,falta:r.falta}}
const donde=e=>K.zonas.filter(z=>z.enc.some(x=>x[0]===e)).map(z=>({id:z.id,n:z.n,p:Math.round(z.enc.find(x=>x[0]===e)[1]/z.enc.reduce((a,b)=>a+b[1],0)*100)}));
return{CFG,IX,OHKO,ANTES,linea,zona,lider,jefe,nombre,poke,equipo,mejora,objeto,campeon,especies,nuevoPoke,nueva,stats,potencial,sabe,proximo,mejores,ataques,ponAtaque,poder,poderEquipo,cura,xpNivel,xpDe,dineroDe,bonoDex,bonoDinero,
 evoluciones,evoluciona,sube,puedeEstrella,subeEstrella,requisito,abiertas,viaja,salvaje,ataquesSalvaje,equipoLider,equipoJefe,probCaptura,captura,victoria,derrota,vence,probJefe,venceJefe,apuntaRitmo,ritmo,fuera,
 tienda,compra,megapiedra,permisos,alEquipo,aCaja,intercambia,equipoAuto,mejoresContra,equipoContra,ventaja,teratipo,transferible,transfiere,objetivo,donde};
})();
if(typeof module!=='undefined')module.exports=Idle;
