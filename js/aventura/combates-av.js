// LA AVENTURA, ANTES Y DESPUÉS DE CADA COMBATE: el salvaje que te sale al paso, la presentación, el puente con el motor de combate, la captura, lo que se gana y las evoluciones.
// M = lo que presta el armazón (js/modos/aventura.js): run, pon(pantalla), ir(pantalla,dato), guardar(), nm(id), ctx(), xpDe(p), barraXp(p), lugar(), region()
//   lucha('salvaje' | 'e0' | 'gim') lo hace todo: presentación → combate → evoluciones → captura o resultado · captura() la de un salvaje ya vencido (run.pendCaptura)
// Los combates usan el motor del Simulador: cada Pokémon se registra en TY con sus estadísticas de ese nivel (clave 'p25@12').
const CombatesAV=M=>{
const{esc,ic,cosa,obj,cuantos,dinero,medalla,retrato,persona,quien,pies,tipo,tono,genero,ventana,pregunta,avisa,suena,BOLA}=PiezasAV;
const rapida=()=>Ajustes.valor('av-escenas')==='rapida';   // Ajustes → Aventura → Escenas
const G=()=>document.getElementById('mm-aventura'),q=s=>M.cajon().querySelector(s),espera=ms=>new Promise(ok=>setTimeout(ok,ms)),quieto=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const Z=()=>innerWidth>=1850&&innerHeight>=900?4:innerWidth>=1200&&innerHeight>=600||innerWidth<=560&&innerHeight>=640||innerWidth>=600&&innerHeight>=900?3:2,tope=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),suave=t=>t*t*(3-2*t);   // Z: de cerca donde hay sitio (móvil de pie y monitores grandes)

// ---------- Los Pokémon de los juegos (96 × 96), recortados para que pisen el suelo ----------
const FR={};
function frente(id,detras=false){const K=(detras?'back/':'')+id;return FR[K]=FR[K]||new Promise(ok=>{const i=new Image();i.crossOrigin='anonymous';i.onerror=()=>{delete FR[K];ok(null)};
 i.onload=()=>{let a=0,b=0,c=95,d=95;try{const v=Object.assign(document.createElement('canvas'),{width:96,height:96}),g=v.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,96,96);const D=g.getImageData(0,0,96,96).data;a=b=95;c=d=0;for(let y=0;y<96;y++)for(let x=0;x<96;x++)if(D[(y*96+x)*4+3]>60){a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);d=Math.max(d,y)}if(c<a){a=b=0;c=d=95}}catch(e){}ok({im:i,x:a,y:b,w:c-a+1,h:d-b+1})};
 i.src=SPR+K+'.png'})}
const tmp=Object.assign(document.createElement('canvas'),{width:96,height:96});
// Con los pies en x,y · s = tamaño · tinte = color que lo cubre, con fuerza k
function posa(g,F,x,y,s=1,tinte,k=1){const w=Math.round(F.w*s),h=Math.round(F.h*s);if(w<1||h<1)return;let im=F.im;if(tinte&&k>0){const t=tmp.getContext('2d');t.globalCompositeOperation='source-over';t.clearRect(0,0,96,96);t.drawImage(F.im,0,0);t.globalCompositeOperation='source-atop';t.globalAlpha=k;t.fillStyle=tinte;t.fillRect(0,0,96,96);t.globalAlpha=1;im=tmp}
 g.drawImage(im,F.x,F.y,F.w,F.h,Math.round(x-w/2),Math.round(y-h),w,h)}
const estrella=(g,x,y,c,r=1)=>{x=Math.round(x);y=Math.round(y);g.fillStyle=c;g.fillRect(x-r,y,2*r+1,1);g.fillRect(x,y-r,1,2*r+1)};
const sombra=(g,e,x,y,r)=>e.elipse(x,y,r,Math.max(2,r*.28),'rgba(26,18,48,.30)');

// ---------- El salvaje que te sale al paso: en su paisaje, dando botes. Al tocarlo, ataca ----------
function encuentro(cv,s,n,sem){
 let sp=null,F=null,a='Idle',t0=0;SpritesMD.cargar(s.id).then(x=>{sp=x;if(!x)frente(s.id).then(f=>F=f)});
 const P=Paisajes.vista(cv,{zona:n.zona,sem,hor:.40,pie:[.27,.74],base:24,vivo:()=>a!=='Idle',alPintar(g,e){const b=quieto()?0:Math.max(0,Math.sin(e.t*2.4))*((e.t*.38|0)%3?0:5),y=e.y-b;sombra(g,e,e.x,e.y,11-b*.6);
  const A=sp&&SpritesMD.fotograma(sp,a,a==='Idle'?0:1,a==='Idle'?e.t:e.t-t0,a==='Idle');if(A){if(A.fin&&a!=='Idle')a='Idle';g.drawImage(A.im,A.sx,A.sy,A.fw,A.fh,Math.round(e.x-A.fw/2),Math.round(y-A.fh/2-5),A.fw,A.fh)}else if(F)posa(g,F,e.x,y,.6);P._t=e.t}});
 return{para:P.para,salta(){a='Attack';t0=P._t||0;suena('pop',.4);P.ahora()}}}

// ---------- El laboratorio: tres Poké Balls en la mesa. La elegida se abre y sale el Pokémon ----------
function laboratorio(cv,ids){
 const F={};let el=null,t0=0,ya=0;for(const id of ids)frente(id).then(f=>{F[id]=f;P&&P.ahora()});
 const P=Paisajes.vista(cv,{z:Z(),zona:'laboratorio',sem:'oak',hor:.50,pie:[.5,.90],base:36,vivo:()=>el!=null&&ya-t0<1.2,alPintar(g,e){ya=e.t;const m=Math.round(e.H*.52),w=Math.min(170,e.W-20),x0=e.x-w/2;
  if(e.H>=110||el==null){g.fillStyle='#2a2140';g.fillRect(Math.round(x0)-1,m-1,w+2,20);g.fillStyle='#b97a45';g.fillRect(Math.round(x0),m,w,7);g.fillStyle='#e0a869';g.fillRect(Math.round(x0),m,w,2);g.fillStyle='#8a5430';g.fillRect(Math.round(x0),m+7,w,11);g.fillStyle='#6d3f22';for(let i=0;i<4;i++)g.fillRect(Math.round(x0+w*(i+.5)/4)-9,m+9,18,7);
   ids.forEach((id,i)=>{const x=x0+w*(i+.5)/ids.length,on=id===el,b=!quieto()&&el==null&&((e.t*1.1|0)%ids.length)===i?Math.sin(e.t*22)*1.1:0;if(on){g.fillStyle='rgba(255,246,200,.55)';g.fillRect(Math.round(x-4),m-44,9,40)}e.pieza(on?'pokeA':b>.5?'pokeD':b<-.5?'pokeI':'poke0',x,m+3)})}
  if(el!=null&&F[el]){const k=tope((e.t-t0)/.42);sombra(g,e,e.x,e.y+1,24*k);posa(g,F[el],e.x,e.y,suave(k),'#ffffff',1-tope((e.t-t0-.25)/.45));if(e.t-t0<.9)for(let i=0;i<8;i++){const a=i*Math.PI/4+.3,r=(e.t-t0)*70;estrella(g,e.x+Math.cos(a)*r,e.y-34+Math.sin(a)*r*.8,i%2?'#fff6c8':'#ffd23f',1)}}}});
 return{para:P.para,elige(id){el=id;t0=ya;P.ahora()}}}

// ---------- Registrar los Pokémon en el motor ----------
const pide={};
async function claveNivel(id,nv){   // una versión de la especie con las estadísticas de ese nivel
 const base=await(pide[id]=pide[id]||loadSp(id).catch(e=>{delete pide[id];throw e})),key=base+'@'+nv;if(!TY[key]){const b=TY[base],e=Aventura.escalar(b.st,b.H,nv);TY[key]={...b,st:e.st,H:e.H,n:b.n+' Nv '+nv,bst0:Aventura.bst(b.st)}}return key}
// Mientras miras el mapa se va descargando lo que va a hacer falta: así el combate empieza antes
function precarga(E){for(const p of Aventura.equipo(M.run)){claveNivel(p.especieId,p.nivel).catch(()=>{});frente(p.especieId,true)}for(const e of E){claveNivel(e.id,e.nv).catch(()=>{});frente(e.id)}}

// ---------- El combate ----------
let ocupado=false,corta_=null,alContinuar=null;
document.addEventListener('click',e=>{if(e.target&&e.target.id==='av-ok'&&alContinuar)alContinuar()});
const campoDe=(n,id,g)=>g?Campos.paraTipo(g.tipo):Campos.paraZona(n.zona,id);
// Lanza un combate (equipos = listas de {t,s,uid}) y devuelve {ganaJugador, huyo, usados:[uid]}. Al acabar sigue solo a los pocos segundos
function lanzar(eqJ,eqR,campo){return new Promise(res=>{let tm=0;
 const cierra=r=>{if(!corta_)return;corta_=null;clearTimeout(tm);alContinuar=null;alTerminarCombate=null;alSalirCombate=null;over=true;inGame=false;verEquipos(true);$('#ban').style.display='none';   // como toSetup(), para no romper el simulador
  document.body.classList.remove('av-combate');$('#rs').textContent='Equipos';res(r)};
 const huye=()=>cierra({ganaJugador:false,huyo:true,usados:[]});corta_=huye;
 alTerminarCombate=w=>{const r={ganaJugador:w===0,huyo:false,usados:team[0].filter(u=>u.used).map(u=>u.uid)};$('#ban').innerHTML=`${r.ganaJugador?'¡Victoria!':'Derrota'}<div style="margin-top:10px"><button id="av-ok">Continuar</button></div>`;alContinuar=()=>cierra(r);corta_=()=>cierra(r);tm=setTimeout(()=>cierra(r),rapida()?1300:3200)};
 alSalirCombate=ya=>{if(ya===true||confirm('¿Huir del combate?'))huye()};
 document.body.classList.add('av-combate');$('#rs').textContent='Huir';iniciarCombate([eqJ,eqR]);Campos.usa(campo)})}
const corta=()=>{if(corta_)corta_();ocupado=false;for(const e of G().querySelectorAll('.av-evo'))e.remove()};
const bolas=(n,v=n)=>`<span class="av-bols" aria-label="${n===1?'1 Pokémon':n+' Pokémon'}">${Array.from({length:Math.min(6,n)},(_,i)=>cosa('poke0',1,i<v?'':'gas')).join('')}</span>`;
async function lucha(clave){
 if(ocupado)return;const run=M.run,R=M.region(),n=M.lugar(),nodo=run.nodo,a=Aventura.accion(run,R,clave);if(!a)return;
 const sal=a.tipo==='salvaje',gim=a.tipo==='gimnasio'?n.gimnasio:null,riv=sal?null:gim||n.entrenadores[+clave.slice(1)],mios=Aventura.equipo(run),yo0=mios[0],campo=campoDe(n,nodo,gim);ocupado=true;Campos.usa(campo);
 let P,listo;const visto=new Promise(ok=>listo=ok),nombre=esc(sal?M.nm(a.enemigos[0].id):a.titulo);
 const yo=M.pon({t:esc(n.nombre),c:'vs',solo:true,atras:()=>{ocupado=false;M.ir('mapa')},fin:()=>P&&P.para(),k:{salta:()=>listo()},h:`<canvas data-k="salta"></canvas>
  <div class="av-pl riv"><b>${nombre}</b>${sal?`<span>Nivel ${a.enemigos[0].nv}</span>`:bolas(a.enemigos.length)}</div><div class="av-pl mio"><b>${esc(M.nm(yo0.especieId))}</b><span>Nivel ${yo0.nivel}</span>${mios.length>1?bolas(mios.length):''}</div>
  <div class="av-txt" role="status"><p>${sal?`¡Un <b>${nombre}</b> salvaje!`:gim?`¡El líder <b>${esc(gim.nombre)}</b> acepta tu reto!`:`¡<b>${nombre}</b> quiere luchar!`}</p><i class="av-ba"></i></div>`});
 {const c=q('canvas'),t=q('.av-txt');c._pie=c.clientHeight-t.offsetTop}
 P=presenta(q('canvas'),{n,nodo,gim,sal,rival:sal?a.enemigos[0].id:quien(riv),mio:yo0.especieId});suena(gim?'rugido':'sale',gim?.4:0);
 setTimeout(listo,quieto()||rapida()?700:gim?2300:1700);let jug,ene;
 const carga=(L,f)=>Promise.all(L.map(async x=>{const o=f(x),t=await claveNivel(o.id,o.nv);return{t,s:[...TY[t].ds],...o.mas}}));
 try{[jug,ene]=await Promise.all([carga(mios,p=>({id:p.especieId,nv:p.nivel,mas:{uid:p.uid}})),carga(a.enemigos,e=>({id:e.id,nv:e.nv}))]);const c=q('.av-txt');if(M.vez===yo&&c)c.classList.add('ya');await visto}
 catch(e){ocupado=false;if(M.vez===yo){M.ir('mapa');avisa(ERR,'mal')}return}
 if(M.vez!==yo){ocupado=false;return}
 q('.av-txt').remove();M.cajon().classList.add('va');await espera(quieto()?0:260);if(M.vez!==yo){ocupado=false;return}
 Sonido.jefe=!!gim;const r=await lanzar(jug,ene,campo);Sonido.jefe=false;let inf=null;
 if(r.ganaJugador)inf=Aventura.victoria(run,R,{clave,enemigos:a.enemigos.map((e,i)=>({...e,bst:TY[ene[i].t].bst0})),usados:r.usados},M.ctx());else if(!r.huyo)inf=Aventura.derrota(run);
 await M.guardar();ocupado=false;if(document.body.dataset.modo!=='aventura'||M.run!==run)return;
 if(r.huyo)return M.ir('mapa',sal?`Has huido. ${nombre} sigue por aquí.`:'Has huido. Puedes volver cuando quieras.');
 if(sal&&r.ganaJugador)return captura(inf);
 return resultado(r,inf,a,riv,gim,clave)}
// La presentación: cada uno entra por su lado
function presenta(cv,o){
 let F=null,B=null,T=null,t0=null;frente(o.mio,true).then(f=>{B=f;if(!f)frente(o.mio).then(x=>B=x)});if(o.sal)frente(o.rival).then(f=>F=f);else{const i=new Image();i.onload=()=>T=i;i.onerror=()=>{i.onerror=null;i.src=asset('img/inicio/silueta.png')};i.src=ENTRENADORES.url(o.rival)}
 const alto=innerHeight>innerWidth;
 const P=Paisajes.vista(cv,{z:Z(),zona:o.gim?'gimnasio':o.n.zona,tipo:o.gim&&o.gim.tipo,sem:o.nodo,hor:alto?.33:.34,pie:alto?[.68,.50]:[.70,.58],base:alto?48:58,alta:false,vivo:()=>true,alPintar(g,e){if(t0==null)t0=e.t;const t=e.t-t0,k=quieto()?0:1-suave(tope(t/.62)),X=alto?e.W*.31:e.W*.27,Y=e.H-(cv._pie||0)/P.z-(alto?4:8),dx=k*e.W*.8;
  e.elipse(X,Y,Math.min(e.W*.34,70)+2,17,'rgba(26,18,48,.28)');e.elipse(X,Y-1,Math.min(e.W*.34,70),15,'rgba(255,255,255,.30)');const b=k?0:Math.round(Math.sin(t*4)*.8);
  sombra(g,e,e.x+dx,e.y+1,26);if(F)posa(g,F,e.x+dx,e.y+1-b,1);else if(T)g.drawImage(T,Math.round(e.x+dx-40),Math.round(e.y-77+pies(o.rival)),80,80);if(B)posa(g,B,X-dx,Y+4+b,1)}});return P}

// ---------- La captura ----------
const FRASES={ini:['¡Está agotado! Lánzale una Poké Ball.','¡Ahora! Es tu oportunidad.'],suelta:['¡Se ha soltado! Vuelve a intentarlo.','¡Casi! Prueba otra vez antes de que escape.','¡Oh, no! ¡Ha roto la bola!']};
async function captura(inf){
 const run=M.run,c=run.pendCaptura;if(!c)return M.ir('mapa');if(inf)await evoluciones(inf);
 const n=M.lugar(),nom=esc(M.nm(c.id)),r=M.ctx().rz(c.id);let E=null,lanza=false;
 const botones=()=>Object.keys(BOLA).filter(k=>k!=='ultraball'||run.objetos[k]).map(k=>{const t=run.objetos[k]||0;return`<button class="rel ${t?'blan':'no'}" data-k="tira:${k}" ${t&&!lanza?'':'disabled'} aria-label="Lanzar ${esc(objetoNombre(k))}: ${Math.round(Aventura.probCaptura(r,k)*100)} por ciento, tienes ${t}">${obj(k)}<span><b>${esc(objetoNombre(k))}</b><small>Te quedan ${t}</small></span><em>${Math.round(Aventura.probCaptura(r,k)*100)} %</em></button>`}).join('');
 const hay=()=>Object.keys(BOLA).some(k=>run.objetos[k]>0),dice_=t=>{const p=q('.av-tir p');if(p)p.innerHTML=`<span>${t}</span>`};
 const pinta=()=>{q('.av-bot').innerHTML=botones();q('[data-k=deja]').disabled=lanza};
 const yo=M.pon({t:nom,c:'cap',solo:true,atras:()=>deja(),fin:()=>E&&E.para(),h:`<div class="av-esc"><canvas data-k="rapido"></canvas><div class="av-pl riv"><b>${nom}</b><span>Nivel ${c.nv}</span>${run.pokes.some(p=>p.especieId===c.id)?`<small>${cosa('poke0',1)} Ya tienes uno</small>`:''}</div>${inf?ganado(inf):''}</div>
  <footer class="av-tir"><p role="status"><span>${hay()?FRASES.ini[Math.random()*2|0]:'No te quedan bolas. En los Poké Mart puedes comprar más.'}</span></p><div class="av-bot"></div><button class="av-enl" data-k="deja">Dejarlo marchar</button></footer>`,k:{
  rapido:()=>E.corre(),deja:()=>deja(),async tira(k){if(lanza||!(run.objetos[k]>0))return;lanza=true;const x=Aventura.lanzarBola(run,M.ctx(),k);await M.guardar();if(M.vez!==yo)return;pinta();dice_(`¡Lanzas una ${esc(objetoNombre(k))}!`);await E.lanza(BOLA[k],x);if(M.vez!==yo)return;
   if(x.capturado)return pillado(x);
   if(x.huyo){dice_(`¡${nom} se ha escapado!`);await espera(1100);if(M.vez===yo)M.ir('mapa',`${nom} se ha escapado.`);return}
   lanza=false;pinta();dice_(hay()?FRASES.suelta[Math.random()*3|0]:'¡Se ha soltado y no te quedan bolas!')}}});
 async function deja(){if(lanza)return;if(hay()&&!await pregunta('¿Dejarlo marchar?',`${nom} volverá a la naturaleza.`,'Dejarlo ir','azul'))return;if(M.vez!==yo)return;Aventura.soltarCaptura(run);await M.guardar();M.ir('mapa')}
 async function pillado(x){const p=x.poke;dice_(`¡Ya está! <b>${nom}</b> es tuyo.`);suena('tachan',0);
  const v=await ventana({t:`¡${nom} capturado!`,c:'cen',b:[['ficha','Ver ficha'],['si','Seguir','oro']],h:`<div class="av-pil" style="${tono(DEX[c.id].t.find(t=>t!=='normal')||'normal')}">${PiezasAV.grande(c.id)}</div><div class="av-pid">${DEX[c.id].t.map(tipo).join('')}<b>Nivel ${p.nivel}</b>${genero(p.genero)}</div><p>${x.enEquipo?'Se une a tu equipo.':'Tu equipo está completo: te espera en la caja.'}</p>`});if(M.vez!==yo)return;if(v==='ficha')M.ir('equipo',p.uid);else M.ir('mapa')}
 pinta();E=escena(q('canvas'),n,run.nodo,c.id,q('.av-gan'));if(inf)animaXp()}
// La escena: el Pokémon cansado, y el lanzamiento paso a paso
function escena(cv,n,sem,id,tapa){   // tapa = lo que va por delante, abajo: el Pokémon se queda por encima
 const alt0=cv.clientHeight||1,libre=tapa?tapa.offsetTop:alt0,Y0=tope((libre-(tapa?14:alt0*.16))/alt0,.4,.9);
 let F=null,fase=[],i=-1,t0=0,ya=0,fin=null,B='poke',vel=1,vis=1;frente(id).then(f=>{F=f;P.ahora()});
 const P=Paisajes.vista(cv,{z:libre/Z()>=100?Z():2,zona:n.zona,sem,hor:Math.min(.40,Y0*.62),pie:[libre<230&&cv.clientWidth<430?.64:.5,Y0],base:52,vivo:()=>i>=0,alPintar(g,e){pinta(g,e)}});
 function sig(){i++;t0=ya;const f=fase[i];if(!f){i=-1;const k=fin;fin=null;if(k)k();return}if(f.suena)f.suena()}
 function pinta(g,e){ya=e.t;const X=e.x,Y=e.y+2,alt=F?F.h:60,by=Y-Math.max(58,alt*.75);let f=i>=0?fase[i]:null,k=f?tope((ya-t0)*vel/f.d):0;
  if(f&&k>=1){sig();f=i>=0?fase[i]:null;k=0}
  if(!f){if(F&&vis){const b=quieto()?0:Math.round(Math.sin(e.t*2.2));sombra(g,e,X,Y,Math.min(30,F.w*.42));posa(g,F,X+b,Y,1);if(!quieto())for(let j=0;j<3;j++){const a=e.t*3+j*2.1;estrella(g,X+Math.cos(a)*(F.w*.34),Y-alt-4+Math.sin(a)*3,Math.sin(a)>0?'#ffd23f':'#d98b1f',2)}}return}
  const bola=(p,x,y)=>e.pieza(B+p,x,y);
  if(f.n==='vuela'){sombra(g,e,X,Y,Math.min(30,F?F.w*.42:20));if(F)posa(g,F,X,Y,1);const x=X+(1-k)*(e.W*.22),y=(e.H+16)*(1-k)+by*k-Math.sin(Math.PI*k)*46;bola(Math.floor(k*14)%8,x,y+9)}
  else if(f.n==='absorbe'){if(F){sombra(g,e,X,Y,Math.min(30,F.w*.42)*(1-k));const s=1-suave(tope(k*1.15));posa(g,F,X,Y-(Y-by)*suave(k)*.9,Math.max(.04,s),k<.25?'#ffffff':'#ff8a9a',tope(k*4))}g.fillStyle=`rgba(255,240,190,${.5*(1-k)})`;for(let j=-7;j<8;j++)g.fillRect(Math.round(X+j*(.5+k*1.2)),Math.round(by),1,Math.round((Y-by)*(1-k*.6)));bola('A',X,by+12)}
  else if(f.n==='cae'){const y=k<.5?by+(Y-by)*(k/.5)**2:Y-Math.abs(Math.sin((k-.5)/.5*Math.PI*2))*13*(1-(k-.5)/.5);sombra(g,e,X,Y,9);bola(0,X,y+2)}
  else if(f.n==='menea'){sombra(g,e,X,Y,9);const a=k<.55?Math.sin(k/.55*Math.PI*2):0;bola(a>.35?'D':a<-.35?'I':0,X+a*3,Y+2)}
  else if(f.n==='cierra'){sombra(g,e,X,Y,9);bola(0,X,Y+2);for(let j=0;j<5;j++){const a=-Math.PI*(.15+.7*j/4),d=6+k*26;estrella(g,X+Math.cos(a)*d,Y-8+Math.sin(a)*d+k*k*12,j%2?'#fff6c8':'#ffd23f',k<.75?2:1)}}
  else if(f.n==='rompe'){sombra(g,e,X,Y,9);bola('A',X,Y+4);if(F)posa(g,F,X,Y,suave(k),'#ffffff',1-k*.6);g.fillStyle=`rgba(255,255,255,${.7*(1-k)})`;g.fillRect(0,0,e.W,e.H)}
  else if(f.n==='escapa'&&F){const x=X+k*k*e.W*.8,y=Y-Math.abs(Math.sin(k*Math.PI*3))*14;sombra(g,e,x,Y,16);posa(g,F,x,y,1)}}
 return{para:P.para,corre(){if(i>=0)vel=3},
  lanza(b,r){B=b;vel=rapida()?2.2:1;if(quieto()){vis=r.capturado||r.huyo?0:1;P.ahora();return espera(400)}
   const n_=rapida()?1:r.capturado?3:1+(Math.random()*3|0),m={n:'menea',d:.62,suena:()=>suena('clac',.7)};
   fase=[{n:'vuela',d:.52,suena:()=>suena('dash',0)},{n:'absorbe',d:.42,suena:()=>suena('vuelve',0)},{n:'cae',d:.62,suena:()=>suena('clac',.3)},...Array(n_).fill(m),...(r.capturado?[{n:'cierra',d:.8,suena:()=>suena('campana',.2)}]:[{n:'rompe',d:.34,suena:()=>suena('sale',0)},...(r.huyo?[{n:'escapa',d:.7,suena:()=>suena('dash',0)}]:[])])];
   vis=r.capturado||r.huyo?0:1;return new Promise(ok=>{fin=ok;i=-1;sig();P.ahora()})}}}

// ---------- Lo que se gana ----------
// Una fila por cada Pokémon que ha luchado. La barra sube desde donde estaba
const filaXp=(s,xp)=>{const p=Aventura.poke(M.run,s.uid);if(!p)return'';const x=M.xpDe(p),v=x?x[0]/x[1]:1,sube=s.despues>s.antes,de=sube||!x?0:Math.max(0,(x[0]-xp)/x[1]);
 return`<div class="av-xp${sube?' sube':''}">${retrato(p.especieId,sube?'Joyous':'Normal')}<span><b>${esc(M.nm(p.especieId))}</b><i class="av-ba xp" data-q="${v.toFixed(4)}" style="--q:${de.toFixed(4)}"></i></span><em>${sube?`<span>Nv ${s.antes} ${Pixel.ic('der','#fff')}</span><b>${s.despues}</b>`:`Nv ${s.despues}`}</em></div>`};
const ganado=inf=>`<div class="av-gan${inf.subidas.length>2?' var':''}"><header><span>+${inf.xp} de experiencia</span>${dinero('+'+inf.dinero)}</header>${inf.subidas.map(s=>filaXp(s,inf.xp)).join('')}</div>`;
function animaXp(){const L=[...M.cajon().querySelectorAll('.av-ba[data-q]')];requestAnimationFrame(()=>requestAnimationFrame(()=>{for(const b of L)b.style.setProperty('--q',b.dataset.q)}));if(q('.av-xp.sube'))setTimeout(()=>suena('nivel'),350)}
async function evoluciones(inf){for(const s of inf.subidas||[])for(const e of s.evol)await evolucion(e.de,e.a)}
const PIERDE=['¡Vaya, qué fuerte es tu equipo!','No me lo puedo creer… ¡He perdido!','¡La próxima vez ganaré yo!','Tengo que entrenar mucho más…'],GANA=['¡Ja! Te falta mucho por aprender.','¡Buen combate! Vuelve cuando quieras.','¡Entrena un poco más y lo repetimos!'];
async function resultado(r,inf,a,riv,gim,clave){
 const vic=r.ganaJugador;if(vic)await evoluciones(inf);const n=M.lugar(),fr=L=>L[(M.run.stats.combates+M.run.stats.derrotas)%L.length],P=Object.entries(inf.premio||{});
 const yo=M.pon({t:esc(n.nombre),c:'fin',solo:true,atras:()=>M.ir('mapa'),h:`<div class="av-cu"><div class="av-res ${vic?'bien':'mal'}"${gim?` style="${tono(gim.tipo)}"`:''}>${riv?persona(quien(riv)):retrato(a.enemigos[0].id,'Happy')}<div><h3>${vic?'¡Victoria!':'Has perdido'}</h3><p>${riv?`«${esc(vic?riv.pierde||fr(PIERDE):riv.gana||fr(GANA))}»`:`${esc(M.nm(a.enemigos[0].id))} era demasiado fuerte.`}</p></div></div>
  ${inf.medalla?`<section class="av-hoja med"><div class="av-ray">${medalla(inf.medalla,Z()+3)}</div><h4>¡Medalla ${esc(inf.medalla)}!</h4><p>Ya tienes ${M.run.medallas.length===1?'tu primera medalla':M.run.medallas.length+' medallas'}. ${abre(inf.medalla)}</p></section>`:''}
  ${vic?`<section class="av-hoja"><h4>Tu equipo <small>+${inf.xp} de experiencia</small></h4>${inf.subidas.map(s=>filaXp(s,inf.xp)).join('')}</section><section class="av-hoja"><h4>Premio</h4><div class="av-gana"><span>${ic('dinero',4)}<b>+${inf.dinero}</b></span>${P.map(([k,v])=>`<span>${obj(k,2)}<b>${cuantos(k,v)}</b></span>`).join('')}</div></section>`
   :`<section class="av-hoja"><h4>Tu equipo se retira a descansar</h4><p>No pierdes nada: ya están como nuevos. Puedes subir de nivel con los Pokémon salvajes, dar caramelos o cambiar de equipo.</p></section><section class="av-hoja"><h4>${riv?'Su equipo':'El rival'}</h4>${M.caras(a.enemigos)}</section><section class="av-hoja"><h4>El tuyo <button class="av-enl" data-k="ir:equipo">Cambiar</button></h4>${M.caras(Aventura.equipo(M.run).map(p=>({id:p.especieId,nv:p.nivel})))}</section>`}</div>
  <footer class="av-pie">${vic?`<button class="rel oro" data-k="ir:mapa">Seguir</button>`:`<button class="rel azul" data-k="ir:mapa">Al mapa</button><button class="rel oro" data-k="lucha:${clave}">Otra vez</button>`}</footer>`});
 if(vic){animaXp();suena('tachan',0)}return yo}
// A dónde deja pasar una medalla
const abre=m=>{const L=Object.values(M.region().nodos).filter(n=>n.requiere&&n.requiere.medalla===m&&!n.proximamente).map(n=>esc(n.nombre));return L.length?`Con ella puedes pasar a ${L.join(' y ')}.`:''};

// ---------- Evolución: como en los juegos, la silueta va cambiando cada vez más deprisa ----------
function evolucion(de,a){return new Promise(ok=>{
 const D=document.createElement('div');D.className='av-evo';D.innerHTML=`<div class="esc"><i class="ray"></i>${PiezasAV.grande(de,'uno')}${PiezasAV.grande(a,'dos')}</div><p role="status"><span>¡Anda! ¡<b>${esc(M.nm(de))}</b> está evolucionando!</span></p>`;G().append(D);
 let vivo=true,hecho=false,tm;const p=D.querySelector('p'),acaba=()=>{if(hecho)return;hecho=true;clearTimeout(tm);D.className='av-evo fin';suena('tachan',0);p.innerHTML=`<span>¡Enhorabuena! Tu <b>${esc(M.nm(de))}</b> ha evolucionado a <b>${esc(M.nm(a))}</b>.</span><button class="rel oro">Seguir</button>`;D.querySelector('button').focus({preventScroll:true})};
 const cierra=()=>{if(!vivo)return;vivo=false;clearTimeout(tm);D.remove();ok()};D.onclick=e=>{e.stopPropagation();if(!hecho)acaba();else if(e.target.closest('button'))cierra()};
 D.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();hecho?cierra():acaba()}});
 if(quieto())return acaba();let v=rapida()?120:520,otro=false;suena('carga',.6);const late=()=>{if(!D.isConnected)return ok();otro=!otro;D.classList.toggle('otro',otro);v*=.86;tm=setTimeout(v<55?acaba:late,Math.max(60,v))};tm=setTimeout(()=>{D.classList.add('sil');tm=setTimeout(late,500)},rapida()?300:900)})}
return{encuentro,laboratorio,precarga,lucha,captura,evolucion,claveNivel,frente,posa,sombra,corta,get ocupado(){return ocupado}};
};
