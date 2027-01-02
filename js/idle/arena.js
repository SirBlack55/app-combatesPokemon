// LA ARENA DEL MODO IDLE: monta sus combates en el motor de siempre, con opciones del motor que ya existen (js/combate/modo-ligero.js) y que al salir
// deja como estaban. No sabe de experiencia, dinero ni pantallas: eso es de reglas.js y de js/modos/idle.js, a quienes avisa con ArenaIdle.on.
//  · ruta()    combates seguidos contra los salvajes de P.zona. Los PS de tu equipo se conservan; quien cae descansa y, si caen los seis, van al
//              Centro Pokémon. Entre combate y combate se tira todo lo del anterior menos la animación del último golpe.
//  · reta(r)   gimnasio o jefe, r = {eq:[Pokémon], vida, atq (multiplican sus PS y lo que pega), campo}: motor completo (transformaciones, anuncios, velocidad normal) y, si quieres, manual.
//              Los tuyos se transforman con lo que hayas comprado (Idle.permisos); los rivales, solo los que llevan tr (js/gacha/cartas-tr.js).
//              Se ve en la pantalla de combate de siempre (js/ui/consola.js). Al acabar sigue solo a los pocos segundos, o con «Continuar».
//  · oculta(v) con el campo tapado (en el móvil, las demás pestañas) el combate sigue igual, pero no se dibuja: gasta mucho menos
//  · cambia()  hay que llamarla si cambia el equipo o sus ataques; con true empieza un combate nuevo ya (al viajar).
// Los Pokémon del Idle se registran en TY con claves propias (i1, g1, w0, l0…), sin pisar los de otros modos.
// Va DESPUÉS de reglas.js y ANTES de js/modos/idle.js.
const ArenaIdle=(()=>{
const CFG={
 espera:.35,esperaCompleto:1.3,   // s entre que cae un salvaje y sale el siguiente (sin / con transformaciones)
 centro:4,                        // s en el Centro Pokémon cuando caen los seis
 vuelve:.5,                       // quien ha caído vuelve a luchar cuando recupera esta parte de sus PS
 atasco:60,                       // s: un combate en ruta que dure más se salta y no cuenta
 final:3200};                     // ms que se ve el resultado de un reto antes de seguir solo
// Avisos: salvaje(w) al salir uno · gana(w) (devuelve true si lo atrapas) · pierde() si caen los seis · vuelve() del Centro Pokémon · fin(ganas) de un reto · rinde() si te rindes ·
//   mano(v) si en un reto tomas o sueltas el mando
const on={salvaje(){},gana(){},pierde(){},vuelve(){},fin(){},rinde(){},mano(){}};
let P=null,vivo=false,modo='ruta',mano=false,ligero=false,transf=false,vel=1,tapado=false,seguir=null;
let w=null,espera=null,sigue=null,dur=0,real=0,sucio=false,turnoW=0;
const PS=new Map(),KO=new Set();      // en la ruta: PS de cada uno de los tuyos (de 0 a 1) y quién está descansando
const seguido=()=>LIGERO.on||!RUTAS.transf;

// ---------- Datos: de las tablas de Kanto a lo que entiende el motor ----------
const TIPO=Object.fromEntries(Object.entries(TN).map(([a,b])=>[b,a])),CLASE={phy:'physical',spe:'special',sta:'status'},nm=v=>({name:v});
// Un ataque tal como lo da la PokéAPI, para pasarlo por el conversor de siempre
const crudo=([k,n,t,c,p,a,,x={}])=>({name:k,names:[{language:nm('es'),name:n}],type:nm(TIPO[t]),damage_class:nm(CLASE[c]),power:p||null,accuracy:a||null,priority:x.p||0,target:nm(x.g||'selected-pokemon'),
 meta:{ailment:nm(x.a||'none'),ailment_chance:x.ac||0,flinch_chance:x.f||0,drain:x.d||0,healing:x.h||0,stat_chance:x.sc||0,crit_rate:x.cr||0,min_hits:x.m1||null,max_hits:x.m2||null},
 stat_changes:(x.s||[]).map(([q,v])=>({change:v,stat:nm(q)}))});
const MOVS={};
function mov(k){if(MOVS[k])return MOVS[k];const v=conv(crudo(KANTO_MOV[Idle.IX[k]]));
 if(v.fx&&(v.fx.k==='fijo'||v.fx.k==='mitad')){v.p=v.fx.k==='mitad'?70:60;delete v.fx}   // los que quitan un % de los PS romperían a los jefes: aquí tienen potencia normal
 return MOVS[k]=v}
const BOLSA={};   // ataques de cada especie según se van usando (el "pool" del motor)
const indices=(e,ks)=>{const B=BOLSA[e]=BOLSA[e]||{k:[],mv:[]};return ks.map(k=>{let i=B.k.indexOf(k);if(i<0){i=B.k.length;B.k.push(k);B.mv.push(mov(k))}return i})};
const IMG={};
function imagen(e,sh){const k=e+(sh?'s':'');if(IMG[k])return IMG[k];const s=sh?'shiny/':'',I=IMG[k]={src:SPR+s+e+'.png',f:new Image(),b:new Image()};I.f.src=I.src;I.b.src=SPR+'back/'+s+e+'.png';return I}
const lista=I=>I.f.complete||new Promise(r=>{for(const s of['load','error'])I.f.addEventListener(s,r,{once:true});setTimeout(r,5000)});
const precarga=L=>Promise.all(L.map(([e,sh])=>lista(imagen(e,sh))));
// Registra un Pokémon con la clave dada y devuelve su casilla de equipo. o = {ps, atq (multiplicadores), vida (0–1), ko, mv, obj, tera, gmax, piedra, mec (permisos.js)}
function casilla(key,p,o={}){const e=p.e,E=KANTO_ESP[e],I=imagen(e,p.sh),s=Idle.stats(p,o),[a,b,c,d,f,g]=E.s,st={hp:a,atk:s.atk,def:s.def,spa:s.spa,spd:s.spd,spe:s.spe};
 TY[key]=Object.assign(TY[key]||{},{n:E.n,e:'',c:[TCOL[E.t[0]],'#fff','#334155'],st,H:s.ps,types:E.t,ds:[0],api:1,learn:{},img:I.src,fi:I.f,bi:I.b,idp:e,esp:e,nv:p.n});
 if(!FORMA_OK[e])FORMA_OK[e]={nombre:E.k,types:E.t,base:{hp:a,atk:b,def:c,spa:d,spd:f,spe:g},fi:imagen(e).f,bi:imagen(e).b,img:imagen(e).src,hab:null};   // así el motor no la descarga
 const i=indices(e,o.mv||p.mv);TY[key].pool=BOLSA[e].mv;const v=o.vida==null?1:o.vida;
 return{t:key,s:i,hab:p.hab||null,obj:o.obj||null,tera:o.tera,gmax:o.gmax,piedra:o.piedra,mec:o.mec||{},genero:p.g||'N',sh:p.sh,ctrl:'ia',used:false,dead:!!o.ko,uid:p.u,vida:v<1&&!o.ko?{hp:Math.max(1,Math.round(v*s.ps)),ail:null,obj:null,objPropio:false,objGK:null,objGDyo:false,mc:null,liv:0}:null}}

// ---------- Rutas ----------
const vida=u=>PS.has(u)?PS.get(u):1;
const mio=p=>casilla('i'+p.u,p,{mv:Idle.ataques(P,p),vida:vida(p.u),ko:KO.has(p.u),obj:transf?Idle.megapiedra(P,p):null,mec:Idle.permisos(P,p)});
// Apunta cómo ha quedado cada uno de los tuyos
function recoge(){for(const u of team[0]||[]){if(!u.uid)continue;const m=mons.find(x=>x.u===u&&!x.dead);if(m)PS.set(u.uid,Math.max(0,m.hp)/m.max);else if(u.dead){if(!KO.has(u.uid)){KO.add(u.uid);PS.set(u.uid,0)}}else if(u.vida)PS.set(u.uid,Math.max(0,u.vida.hp)/MH(u.t))}}
function descansa(){const c=Idle.cura(P);for(const p of Idle.equipo(P)){const v=Math.min(1,vida(p.u)+c);PS.set(p.u,v);if(KO.has(p.u)&&v>=CFG.vuelve)KO.delete(p.u)}}
const cayeron=()=>Idle.equipo(P).every(p=>KO.has(p.u));
function curaTodo(){PS.clear();KO.clear()}
// Deja listos los equipos del siguiente combate; el motor no los saca hasta que lo diga nuevo()
function prepara(){if(cayeron())curaTodo();w=Idle.salvaje(P);w.mv=Idle.ataquesSalvaje(w);const S=Idle.CFG.salvaje;
 team=[Idle.equipo(P).map(mio),[casilla('w'+(turnoW=(turnoW+1)%4),w,{ps:S.ps,atq:S.atq})]];send=[1e9,1e9];sucio=false;
 const s=team[0].find(u=>u.uid===sigue&&!u.dead);if(s)s.used=true;else sigue=null}
function fin(g){if(modo==='reto'){let tm=0;$('#ban').innerHTML='<button id="id-ok">Continuar</button>';seguir=()=>{clearTimeout(tm);seguir=null;on.fin(g===0)};tm=setTimeout(()=>{if(seguir)seguir()},CFG.final);return}$('#ban').style.display='none';
 over=false;recoge();Idle.apuntaRitmo(P,real,g===0);P.total.tiempo+=real;real=0;let centro=false;
 if(g===0){const m=mons.find(x=>x.side===0&&!x.dead);sigue=m?m.u.uid:null;descansa();const t=mons.find(x=>x.side===1);if(on.gana(w)&&t)lanza(m||t,t)}
 else{sigue=null;Idle.derrota(P);centro=true;on.pierde()}
 prepara();espera={t:centro?CFG.centro:seguido()?CFG.espera:CFG.esperaCompleto,centro}}
const suelto=m=>!m.sc&&!(m.lunge>0)&&!(m.lw>0)&&!(m.z>0)&&!m.inv&&!m.hide;   // no está a mitad de un ataque
function limpia(todo){scars=[];pulsos.length=0;estPend=[];MEGA_ANIM=null;campo=nuevoCampo();hs=cz=dim=shk=sfl=0;bn=null;logs=[];send=[0,0];over=false;
 if(!todo)return;ps=[];txt=[];rg=[];for(const k of['luces','humos','dest','ondas','esc'])FXK[k]=[];FXK.cintas.clear();CAM.ok=false;ESPV.avisos=[];ESPV.anun=null}
// Empieza un combate en la ruta. corte = sin nada que ver con el anterior (al entrar, al viajar o al volver del Centro)
function nuevo(corte){{const z=Idle.zona(P.zona);Campos.usa(Campos.paraZona(z.b,z.id))}if(sucio||!team[1]||!team[1].length)prepara();const viejo=mons.find(m=>m.side===0&&!m.dead),lig=seguido()&&!corte;espera=null;dur=0;
 // Se deja que acaben solas la animación del último golpe, la caída del derrotado y la Poké Ball; lo demás, fuera
 const caidos=lig?mons.filter(m=>m.dead&&m.fade>0):[],finales=lig?ents.filter(e=>e.life>0&&(e.cu==='_bola'||!e._fin&&(e.k==='v'||(e.k==='u'&&!e.deco&&e.cu[0]!=='_'&&e.o===viejo)))):[];
 mons=[];ents=[];limpia(!lig);ESPV.inicio=!lig&&!seguido();modoManual=false;
 spawn(1,team[1][0]);
 const u=team[0].find(x=>x.uid===sigue&&!x.dead)||siguienteDe(0)||team[0].find(x=>!x.dead);if(!u){curaTodo();sucio=true;return nuevo(true)}
 const n=ps.length;u.used=false;spawn(0,u);
 const m=mons[1];if(lig&&viejo&&sigue!=null&&viejo.u.uid===u.uid){ps.length=n;for(const k of['x','y','a','dir','sx','fl','ph'])m[k]=viejo[k];m.enter=0}   // el que ha ganado sigue donde estaba
 for(const e of finales){e._fin=1;if(e.o===viejo)e.o=m;ents.push(e)}
 sigue=null;mons=[m,mons[0],...caidos];if(w.sh)brilla(mons[1]);ui();on.salvaje(w)}
function paso(dt){real+=dt/spd;if(seguido())CAM.m0=mons[0];   // la cámara no da saltos al cambiar de Pokémon
 if(!espera){dur+=dt;if(dur<CFG.atasco)return;recoge();Idle.apuntaRitmo(P,real,false);real=0;sigue=null;sucio=true;nuevo(true);return}
 espera.t-=dt;if(espera.t>0)return;const m=mons.find(x=>x.side===0&&!x.dead);if(m&&!suelto(m)&&espera.t>-1.5)return;const c=espera.centro;nuevo(c);if(c)on.vuelve()}

// ---------- Gimnasios y jefes ----------
document.addEventListener('click',e=>{if(e.target&&e.target.id==='id-ok'&&seguir)seguir()});
function reta(r){alSalirCombate=()=>{seguir=null;on.rinde()};if(r.campo)Campos.usa(r.campo);recoge();if(!espera){sigue=null;real=0}espera=null;modo='reto';ponLigero(false);RUTAS.on=false;RUTAS.transf=true;aplicaRendi();ponTope();ponVelocidad(RENDI.vel);
 const G=Idle.CFG.lider.ps;team=[Idle.equipo(P).map(p=>casilla('g'+p.u,p,{mv:Idle.ataques(P,p),ps:G,obj:Idle.megapiedra(P,p),tera:Idle.teratipo(P,p,r.eq),mec:Idle.permisos(P,p)})),r.eq.map((p,i)=>casilla('l'+i,p,{ps:G*(r.vida||1),atq:r.atq||1,...CartaTr.casilla(p.tr,!p.tr||Math.random()<(p.tr.prob??1))}))];
 mons=[];ents=[];limpia(true);ESPV.marcas=[];ESPV.inicio=true;modoManual=mano;paused=false;$('#ban').style.display='none';spawn(0,team[0][0]);spawn(1,team[1][0]);ui()}
function ruta(corte=true){modo='ruta';alSalirCombate=null;seguir=null;modoManual=false;RUTAS.on=true;RUTAS.transf=transf;ponLigero(ligero);aplicaRendi();ponTope();ponVelocidad(vel);$('#ban').style.display='none';sigue=null;sucio=true;paused=false;if(corte){mons=[];ents=[]}nuevo(true);if(typeof pintaManual==='function')pintaManual()}
// Control manual, solo en los retos y sin tocar el ajuste del simulador: ahí, los botones de tomar y soltar el mando llaman aquí
{const p0=ponManual;ponManual=function(v){if(!vivo)return p0(v);if(modo==='reto'){ponMano(v);on.mano(mano)}}}
function ponMano(v){mano=!!v;if(modo!=='reto')return;modoManual=mano;for(const m of mons)if(m.side===0){m.ctrl=mano?'jugador':'ia';if(!mano)m.plan=null}JUG.menu=false;pintaManual()}

// ---------- Para las barras de la pantalla ----------
// como(u) = cómo está ahora el Pokémon u de tu equipo: v = PS de 0 a 1 · ko · act = está en el campo
function como(u){const m=mons.find(x=>x.side===0&&!x.dead&&x.u.uid===u);if(modo==='ruta')return{v:m&&!espera?Math.max(0,m.hp)/m.max:vida(u),ko:KO.has(u),act:!!m};
 const c=(team[0]||[]).find(x=>x.uid===u);return c?{v:m?Math.max(0,m.hp)/m.max:c.dead?0:c.vida?Math.max(0,c.vida.hp)/MH(c.t):1,ko:!!c.dead,act:!!m}:{v:1,ko:false,act:false}}

// ---------- Se engancha al motor ----------
const oculta=v=>{tapado=!!v};
{const d0=draw;draw=function(){if(vivo&&tapado&&modo==='ruta')return;return d0.apply(this,arguments)}}
{const s0=step;step=function(dt){s0(dt);if(vivo&&modo==='ruta')paso(dt)}}
{const p0=spawn;spawn=function(side,u){const r=p0.apply(this,arguments);if(vivo&&!(side===0&&modoManual))mons[mons.length-1].ctrl='ia';return r}}
// Mientras hay alguien luchando no hace falta preguntar quién sería el siguiente (en manual abriría el menú de cambio)
{const s0=siguienteDe;siguienteDe=function(s){return vivo&&mons.some(m=>m.side===s&&!m.dead)?null:s0(s)}}
// El marcador de las rutas lo pinta js/modos/idle.js; el de siempre (hud.js) no hace falta
{const v0=mvui;mvui=function(){if(!vivo||modo==='reto')return v0.apply(this,arguments)}}

// ---------- Poké Ball y brillo de los shiny ----------
// La bola va de tu Pokémon al que acaba de caer, lo absorbe, se menea dos veces y se cierra. Va aparte del combate: el siguiente salvaje no espera
CUSTOM['_bola']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;const t=e.t;if(!e.ab&&t>=.3){e.ab=1;e.tg.fade=0;ring(e.x1,e.y1-26,'#fecaca',46,.35);burst(e.x1,e.y1-26,'#fff',10,150,true)}
  if(!e.fin&&t>=1.25){e.fin=1;for(let i=0;i<3;i++)pt({x:e.x1,y:e.y1-8,vx:(i-1)*70,vy:-110,gy:260,l:.55,c:'#fde047',s:5,g:1,sh:'s'});txt.push({x:e.x1,y:e.y1-24,s:e.sh?'¡Shiny atrapado!':'¡Atrapado!',c:e.sh?'#fde047':'#fff',l:1.1,sm:1})}
  e.life=1.5-t},
 edraw(e){const t=e.t,v=clamp01(t/.3),c=clamp01((t-.42)/.2);let x=lerp(e.x0,e.x1,v),y=lerp(e.y0-30,e.y1-26,v)-Math.sin(v*PI)*70,g=v*9;
  if(t>.42){y=e.y1-26+c*c*20;const m=(t-.68)/.52;g=m>0&&m<1?Math.sin(m*PI*4)*.55:0}
  cx.save();cx.globalAlpha=clamp01((1.5-t)/.18);if(c>=1){cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(e.x1,e.y1+7,14,5,0,0,7);cx.fill()}
  cx.translate(x,y);cx.rotate(g);const r=14;cx.lineWidth=3;cx.strokeStyle='#111827';cx.fillStyle='#f8fafc';cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();cx.fillStyle=e.fin?'#b91c1c':'#ef4444';cx.beginPath();cx.arc(0,0,r,PI,0);cx.fill();
  cx.beginPath();cx.arc(0,0,r,0,7);cx.moveTo(-r,0);cx.lineTo(r,0);cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,4.5,0,7);cx.fill();cx.stroke();cx.restore()}};
function lanza(de,a){if(LIGERO.on)return;nuevaFx('_bola',de,a,{x0:de.x,y0:de.y,x1:a.x,y1:a.y,sh:w.sh,deco:true,life:1.5})}
function brilla(m){txt.push({x:m.x,y:m.y-66,s:'¡Es shiny!',c:'#fde047',l:2,sm:1});for(let i=0;i<14;i++)pt({x:m.x+R(-34,34),y:m.y-R(0,64),vy:-R(10,40),l:R(.5,1.2),c:i%2?'#fde047':'#fff',s:R(3,6),g:1,sh:'s'})}

// ---------- Entrar y salir ----------
function entra(partida,o={}){P=partida;vivo=true;({ligero=ligero,transf=transf,vel=vel}=o);if(typeof enDobles!=='undefined')enDobles=false;curaTodo();espera=null;real=0;mons=[];ents=[];team=[[],[]];
 alTerminarCombate=fin;alSalirCombate=null;inGame=true;$('#game').style.display='block';rs();ruta()}
function sale(){if(!vivo)return;vivo=false;espera=null;RUTAS.on=false;RUTAS.transf=true;ponLigero(false);aplicaRendi();ponTope();ponVelocidad(RENDI.vel);alTerminarCombate=null;MEGA_ANIM=null;paused=false;
 mons=[];ents=[];ps=[];txt=[];rg=[];team=[[],[]];send=[0,0];campo=nuevoCampo();bn=null;for(const k in TY)if(/^[igwl]\d+$/.test(k))delete TY[k];
 try{modoManual=localStorage.getItem('combate-manual')==='1'}catch(e){}toSetup()}
function cambia(ya){sucio=true;if(vivo&&modo==='ruta'&&(ya||espera))if(ya){recoge();sigue=null;nuevo(true)}else prepara()}
function opcion(k,v){if(k==='vel'){vel=v;if(vivo&&modo==='ruta')ponVelocidad(v)}else{if(k==='ligero')ligero=v;else transf=v;if(vivo&&modo==='ruta'){recoge();ruta(false)}}}
return{CFG,on,entra,sale,ruta,reta,cambia,opcion,oculta,ponMano,precarga,como,
 estado:()=>({vivo,modo,mano,w,espera,dur,vel,activo:(mons.find(m=>m.side===0&&!m.dead)||{u:{}}).u.uid,pausa:!!(espera&&espera.centro)})};
})();
