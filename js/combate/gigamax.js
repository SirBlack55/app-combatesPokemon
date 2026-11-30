// GIGAMAX. Va DESPUÉS de dinamax.js. Animaciones de los movimientos G-Max en js/ataques/gmax/ (una por movimiento).
//  · La carta necesita el FACTOR GIGAMAX (u.gmax; en el simulador, la casilla "Factor Gigamax" en las especies que lo tienen).
//  · Al dinamaxizarse, si tiene el factor, se GIGAMAXIZA: toma la forma Gigamax (sprite de la PokéAPI) y los ataques de daño de SU tipo G-Max
//    se convierten en su movimiento G-Max (el resto, Maxiataques normales). Todo lo demás es igual que el Dinamax (3 ataques, doble de PS, quieto...).
//  · Cada movimiento G-Max tiene su efecto (tabla GMX). Los de daño continuo (Gigalianas, Gigallamarada, Gigacañonazo, Gigarroca Ígnea)
//    quitan 1/6 de los PS al Pokémon rival en el campo cada GMX_CFG.dot segundos, 4 veces, salvo que sea de ese tipo.
//  · Gigarredoble, Gigaesfera Ígnea y Gigadisparo: 160 de potencia e ignoran habilidades. Gigagolpe Brusco y Gigagolpe Fluido atraviesan del todo
//    Protección y Maxibarrera.
const GMX_CFG={dot:2.5,dotN:4};
const GMX={};   // especie (o especie:variante) → datos
const gx=(esp,f,t,k,n,ef,ex)=>{GMX[esp]={f,t,k,n,ef,...(ex||{})}};
const gEst=(L)=>(o,g)=>{if(g&&!g.dead)aplicarEst(g,L[Math.floor(rnd()*L.length)],o,true)};
const gVol=k=>(o,g)=>{if(g&&!g.dead)aplicarEst(g,k,o,true)};
const gDot=(tipo,col)=>(o,g)=>{if(!g)return;campo.gdot=campo.gdot||[null,null];campo.gdot[g.side]={tipo,col,n:GMX_CFG.dotN,next:GMX_CFG.dot};
 txt.push({x:g.x,y:g.y-80,s:'¡Le rodea un efecto G-Max!',c:col,l:1.4,sm:1})};
const gAviso=(m,s,c)=>txt.push({x:m.x,y:m.y-80,s,c:c||'#fecaca',l:1.4,sm:1});
gx(3,'venusaur-gmax','leaf','g-max-vine-lash','Gigalianas',gDot('leaf','#4ade80'));
gx(6,'charizard-gmax','fire','g-max-wildfire','Gigallamarada',gDot('fire','#f97316'));
gx(9,'blastoise-gmax','water','g-max-cannonade','Gigacañonazo',gDot('water','#38bdf8'));
gx(12,'butterfree-gmax','bug','g-max-befuddle','Gigaestupor',gEst(['psn','par','slp']));
gx(25,'pikachu-gmax','elec','g-max-volt-crash','Gigatronada',gEst(['par']));
gx(52,'meowth-gmax','normal','g-max-gold-rush','Gigamonedas',(o,g)=>{gVol('cnf')(o,g);gAviso(o,'¡Llueven monedas!','#fde047')});
gx(68,'machamp-gmax','fighting','g-max-chi-strike','Gigapuñición',o=>{if(!aplicarEst(o,'focus',o))gAviso(o,'¡Ya está concentrado!')});
gx(94,'gengar-gmax','ghost','g-max-terror','Gigaaparición',gVol('net'));
gx(99,'kingler-gmax','water','g-max-foam-burst','Gigaespuma',(o,g)=>{if(g&&!g.dead)stg(g,{spe:-2},true)});
gx(131,'lapras-gmax','ice','g-max-resonance','Gigamelodía',o=>aplicarEst(o,'aveil',o,true));
gx(133,'eevee-gmax','normal','g-max-cuddle','Gigaternura',gVol('inf'));
gx(143,'snorlax-gmax','normal','g-max-replenish','Gigarreciclaje',o=>{if(!o.obj&&o.objGastadoK&&/berry/.test(o.objGastadoK)&&rnd()<.5){o.obj=o.objGastadoK;o.objGastadoK=null;gAviso(o,'¡Recupera su baya!','#86efac')}});
gx(569,'garbodor-gmax','poison','g-max-malodor','Gigapestilencia',gEst(['psn']));
gx(809,'melmetal-gmax','steel','g-max-meltdown','Gigafundido',gVol('torment'));
gx(812,'rillaboom-gmax','leaf','g-max-drum-solo','Gigarredoble',null,{p:160});
gx(815,'cinderace-gmax','fire','g-max-fireball','Gigaesfera Ígnea',null,{p:160});
gx(818,'inteleon-gmax','water','g-max-hydrosnipe','Gigadisparo',null,{p:160});
gx(823,'corviknight-gmax','flying','g-max-wind-rage','Gigahuracán',(o,g)=>{if(!g)return;campo.haz[g.side]={};if(g.vol)for(const k of['reflect','lscreen','aveil','mist','safe'])delete g.vol[k];
 if(campo.te)campo.te=null;gAviso(g,'¡El viento se lo lleva todo!','#e0f2fe')});
gx(826,'orbeetle-gmax','psychic','g-max-gravitas','Gigabóveda',o=>{if(!(campo.grav>0)){campo.grav=typeof REST_CFG!=='undefined'?REST_CFG.gravedad:15;gAviso(o,NOM_CAMPO.gravedad||'Gravedad','#c4b5fd')}});
gx(834,'drednaw-gmax','water','g-max-stonesurge','Gigatrampa Rocas',(o,g)=>{if(g){campo.haz[g.side].rocks=1;gAviso(g,'¡Rocas en el campo rival!','#d6c7a1')}});
gx(839,'coalossal-gmax','rock','g-max-volcalith','Gigarroca Ígnea',gDot('rock','#f97316'));
gx(841,'flapple-gmax','leaf','g-max-tartness','Gigacorrosión',(o,g)=>{if(g&&!g.dead)stg(g,{eva:-1},true)});
gx(842,'appletun-gmax','leaf','g-max-sweetness','Giganéctar',o=>{let n=0;if(o.ail){o.ail=null;n++}for(const u of team[o.side]||[])if(u.vida&&u.vida.ail){u.vida.ail=null;n++}gAviso(o,n?'¡El néctar cura a su equipo!':'¡Néctar dulce!','#fde68a')});
gx(844,'sandaconda-gmax','ground','g-max-sandblast','Gigapolvareda',gVol('trap'));
gx('849','toxtricity-amped-gmax','elec','g-max-stun-shock','Gigadescarga',gEst(['psn','par']));
gx('849:low-key','toxtricity-low-key-gmax','elec','g-max-stun-shock','Gigadescarga',gEst(['psn','par']));
gx(851,'centiskorch-gmax','fire','g-max-centiferno','Gigacienfuegos',gVol('trap'));
gx(858,'hatterene-gmax','fairy','g-max-smite','Gigacastigo',gVol('cnf'));
gx(861,'grimmsnarl-gmax','dark','g-max-snooze','Gigasopor',(o,g)=>{if(g&&!g.dead&&rnd()<.5)aplicarEst(g,'yawn',o,true)});
gx(869,'alcremie-gmax','fairy','g-max-finale','Gigacolofón',o=>{const c=Math.round(o.max/6);if(o.hp<o.max){o.hp=Math.min(o.max,o.hp+c);txt.push({x:o.x,y:o.y-40,s:'+'+c,c:'#4ade80',l:1})}});
gx(879,'copperajah-gmax','steel','g-max-steelsurge','Gigatrampa Acero',(o,g)=>{if(g){campo.haz[g.side].steel=1;gAviso(g,'¡Púas de acero en el campo rival!','#cbd5e1')}});
gx(884,'duraludon-gmax','dragon','g-max-depletion','Gigadesgaste',(o,g)=>{if(g&&!g.dead&&g.pi!=null&&g.mc){g.mc[g.pi]=Math.max(0,g.mc[g.pi]||0)+4;gAviso(g,'¡Se le agota el ataque!','#a5b4fc')}});
gx('892','urshifu-single-strike-gmax','dark','g-max-one-blow','Gigagolpe Brusco',null,{rompeProt:1});
gx('892:rapid','urshifu-rapid-strike-gmax','water','g-max-rapid-flow','Gigagolpe Fluido',null,{rompeProt:1});
NOM_HAZ.steel='Púas de acero';
for(const k of['g-max-drum-solo','g-max-fireball','g-max-hydrosnipe'])ROMPE_MOV.add(k);
// Datos G-Max de un luchador o de una carta del simulador (null si su especie/forma no tiene)
function gmaxDe(m){const esp=especieDe(m),id=idPoke(m),n=typeof nomB==='function'?(nomB(m)||''):'';
 if(esp===849)return id===10184||/low-key/.test(n)?GMX['849:low-key']:GMX['849'];
 if(esp===892)return id===10191||/rapid/.test(n)?GMX['892:rapid']:GMX['892'];
 const e=GMX[esp];if(!e)return null;
 if(id!==esp&&id>10000&&id!==10199)return null;   // formas regionales, Pikachu con gorra...: sin Gigamax
 return e}
const puedeGmax=m=>!!(m&&m.u&&m.u.gmax&&gmaxDe(m));
function movGmax(v,e){const b=movMax(v);return{...b,n:e.n,key:e.k,cu:e.k,p:e.p||b.p,zEf:e.ef||null,gmx:1,rompeProt:e.rompeProt||0}}
// Al dinamaxizarse con el factor: forma Gigamax + movimiento G-Max
{const d0=dinamaxiza;dinamaxiza=function(m){const g=puedeGmax(m)&&gmaxDe(m);if(g){cargaForma(g.f);cargaForma(idPoke(m))}
 const r=d0(m);if(r&&g&&MEGA_ANIM){MEGA_ANIM.temaObj=temaGmax();MEGA_ANIM.gmx=g;log(`${TY[m.t].n} se gigamaxiza`)}return r}}
{const a0=aplicaDmx;aplicaDmx=function(m){const g=puedeGmax(m)&&gmaxDe(m);
 if(g&&!m.dmx&&!m.dead){guardaOrig(m);cambiaForma(m,g.f,{silencio:1})}   // antes de doblar los PS (si no, al volver se duplicarían)
 a0(m);if(g&&m.dmx){m.gmaxOn=g;m.mv=m.mvDmx0.map(v=>v&&v.cat!=='sta'&&v.t===g.t?movGmax(v,g):movMax(v));
  txt.push({x:m.x,y:m.y-130,s:'¡Gigamax!',c:'#f0abfc',l:1.8,sm:1})}}}
{const f0=finDinamax;finDinamax=function(m,sil){const g=m&&m.dmx&&m.gmaxOn;f0(m,sil);if(g){m.gmaxOn=null;vuelveForma(m,{silencio:1})}}}
// Precarga del sprite Gigamax al entrar
{const s0=spawn;spawn=function(side,u){s0(side,u);const m=mons[mons.length-1];if(m&&!m.lab&&u&&u.gmax){const g=gmaxDe(m);if(g){cargaForma(g.f);cargaForma(idPoke(m))}}}}
// Daño continuo G-Max (por lado del campo) y Púas de acero
{const u0=upM;upM=function(m,dt){u0(m,dt);const D=campo.gdot&&campo.gdot[m.side];if(!D||m.dead||m.lab||m.enter>0||MEGA_ANIM)return;
 if((D.next-=dt)>0)return;D.next=GMX_CFG.dot;D.n--;if(!m.types.includes(D.tipo))dotDano(m,1/6,D.col);if(D.n<=0)campo.gdot[m.side]=null}}
{const h0=aplicaHaz;aplicaHaz=function(m){h0(m);const h=campo.haz[m.side];if(h&&h.steel&&!m.dead)dotDano(m,.125*tEff('steel',m.types),'#cbd5e1')}}
// Gigagolpe Brusco / Fluido: atraviesan del todo Protección y Maxibarrera
{const h0=hit;hit=function(tg,dm,t,o,e){if(tg&&o&&tg!==o&&tg.prot&&tg.prot.k!=='endure'&&o.last&&o.last.rompeProt){const pr=tg.prot;tg.prot=null;try{return h0(tg,dm,t,o,e)}finally{if(!tg.dead&&!tg.prot)tg.prot=pr}}return h0(tg,dm,t,o,e)}}
// HUD
{const e0=estadoHud;estadoHud=function(m){const s=e0(m);return m&&m.dmx&&m.gmaxOn?s.replace('🔴 Dinamax','🟣 Gigamax'):s}}
// Cinemática: la del Dinamax con nubes y textos Gigamax
function temaGmax(){const B=temaDmx(),a0=B.antes;return{...B,col:['#ef4444','#a855f7','#f0abfc','#dc2626','#ffffff'],
 s1:n=>`¡${n} libera su factor Gigamax!`,s2:n=>`¡${n} se ha gigamaxizado!`,
 antes(tt,A,CY){a0.call(this,tt,A,CY);if(tt<.6)return;const u=Math.min(1,(tt-.6)/1.2);   // hexágonos de energía Gigamax
  for(let i=0;i<10;i++){const a=i/10*PI*2+tt*.8,d=190*(1-u*.3);cx.save();cx.translate(Math.cos(a)*d,CY+Math.sin(a)*d*.6);cx.rotate(tt*2+i);cx.globalAlpha=.6*u;
   cx.strokeStyle=i%2?'#f0abfc':'#ef4444';cx.lineWidth=3;poligono(6,16,0,0);cx.stroke();cx.restore()}}}}
