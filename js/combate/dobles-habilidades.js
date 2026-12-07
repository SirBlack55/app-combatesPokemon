// 2v2 · HABILIDADES DE DOBLES. Va DESPUÉS de dobles-area.js.
//  · Las que afectan "a los rivales" alcanzan a los DOS: Intimidación, Jarabe Dulce, Inspección, Mal Sueño.
//  · Pararrayos / Colector: atraen los ataques Eléctricos / de Agua de los rivales (y los absorben, como ya hacían).
//  · Acérrimo y Hélice Caudal: no se dejan atraer (ni por Señuelo, Polvo Ira, Foco, Pararrayos o Colector).
//  · De aliado: Guardia Amiga (el aliado recibe un 25 % menos), Telepatía (los ataques del aliado no le dañan), Más/Menos (x1,5 At. Esp. si el aliado
//    tiene Más o Menos), Fuente Energía (ataques del aliado x1,3), Batería (ataques especiales del aliado x1,3), Alma Acerada (ataques de Acero suyos y
//    del aliado x1,5; la suya también en 1v1), Velo Flor (a los de tipo Planta de su lado no les bajan estadísticas), Sanador (a veces cura el estado
//    del aliado), Simbiosis (pasa su objeto al aliado cuando este gasta el suyo), Receptor / Reacción Química (copian la habilidad del aliado que cae),
//    Unión (copia los cambios de estadísticas del aliado al entrar), Hospitalidad (cura 1/4 al aliado al entrar), Medicina Extraña (quita los cambios
//    de estadísticas del aliado al entrar).
//  · Comandar: Tatsugiri con un Dondozo aliado se mete en su boca (no se le puede atacar ni ataca) y Dondozo gana +2 en todo; sale cuando Dondozo cae.
//  · Iluminación (como en los juegos actuales): no le bajan la Precisión y sus ataques ignoran la Evasión (también en 1v1).
//  · Fuga, Recogemiel y Recogebolas siguen sin efecto: son para fuera de combate.
const avD2=(m,s,c)=>txt.push({x:m.x,y:m.y-58,s,c:c||'#fbbf24',l:1.3,sm:1});
const tieneAl=(m,k)=>{const al=dob()&&aliadoDe(m);return!!(al&&al.hab===k)};
const HDB='Combates 2 contra 2';
// ---- Las que afectan a todos los rivales ----
{const H=HAB['intimidate'],e0=H.entra;H.entra=function(m){if(!dob())return e0.call(this,m);const R=rivalesDe(m);if(!R.length)return'espera';
 avD2(m,'¡Intimidación!');for(const o of R)stg(o,{atk:-1},'intimidate')}}
{const H=HAB['supersweet-syrup'],e0=H.entra;H.entra=function(m){if(!dob())return e0.call(this,m);const R=rivalesDe(m);if(!R.length)return'espera';
 avD2(m,'¡Jarabe Dulce!');for(const o of R)stg(o,{eva:-1},true)}}
{const H=HAB['frisk'],e0=H.entra;H.entra=function(m){if(!dob())return e0.call(this,m);const R=rivalesDe(m);if(!R.length)return'espera';
 avD2(m,'Inspección: '+R.map(o=>o.obj&&OBJ_EQ[o.obj]?OBJ_EQ[o.obj].n:'sin objeto').join(' · '),'#e2e8f0')}}
{const H=HAB['bad-dreams'],s0=H.seg;H.seg=function(m){if(!dob())return s0.call(this,m);for(const o of rivalesDe(m))if(o.ail&&o.ail.k==='slp')dotDano(o,P8,'#6d28d9')}}
// ---- Atraer y no dejarse atraer ----
const NO_ATRAE=['stalwart','propeller-tail'];
{const u0=upM;upM=function(m,dt){if(dob()&&!m.dead&&!m.lab&&!m.oculto&&m.plan&&m.plan.cat!=='sta'&&!NO_ATRAE.includes(m.hab)&&!m.sc&&!(m.lw>0)&&!(m.lunge>0)){
  const k=m.plan.t==='elec'?'lightning-rod':m.plan.t==='water'?'storm-drain':null,c=k&&rivalesDe(m).find(r=>r.hab===k&&!r.oculto);
  if(c&&m.tg!==c&&!(rivalesDe(m).some(r=>r.centroT>T))){m.tg=c;m.tgT=T+.5;if(m.ctrl==='jugador'&&typeof JUG!=='undefined')JUG.obj=c}}
 return u0(m,dt)}}
Object.assign(HAB,{
 'stalwart':{n:'Acérrimo',g:HDB,d:'No se deja atraer (Señuelo, Polvo Ira, Foco, Pararrayos, Colector): ataca a quien quiere.'},
 'propeller-tail':{n:'Hélice Caudal',g:HDB,d:'No se deja atraer (Señuelo, Polvo Ira, Foco, Pararrayos, Colector): ataca a quien quiere.'},
 'friend-guard':{n:'Guardia Amiga',g:HDB,d:'Su aliado recibe un 25 % menos de daño.'},
 'telepathy':{n:'Telepatía',g:HDB,d:'Los ataques de su aliado no le hacen daño.'},
 'plus':{n:'Más',g:HDB,d:'Si su aliado tiene Más o Menos, su At. Esp. sube un 50 %.',statMul(m,k){return k==='spa'&&(tieneAl(m,'plus')||tieneAl(m,'minus'))?1.5:1}},
 'minus':{n:'Menos',g:HDB,d:'Si su aliado tiene Más o Menos, su At. Esp. sube un 50 %.',statMul(m,k){return k==='spa'&&(tieneAl(m,'plus')||tieneAl(m,'minus'))?1.5:1}},
 'power-spot':{n:'Fuente Energía',g:HDB,d:'Los ataques de su aliado hacen un 30 % más.'},
 'battery':{n:'Batería',g:HDB,d:'Los ataques especiales de su aliado hacen un 30 % más.'},
 'steely-spirit':{n:'Alma Acerada',g:HDB,d:'Sus ataques de tipo Acero y los de su aliado hacen un 50 % más.'},
 'flower-veil':{n:'Velo Flor',g:HDB,d:'A los Pokémon de tipo Planta de su lado (él incluido) los rivales no les pueden bajar estadísticas.'},
 'healer':{n:'Sanador',g:HDB,d:'De vez en cuando cura el problema de estado de su aliado.'},
 'symbiosis':{n:'Simbiosis',g:HDB,d:'Cuando su aliado gasta su objeto, le pasa el suyo.'},
 'receiver':{n:'Receptor',g:HDB,d:'Cuando su aliado cae, copia su habilidad.'},
 'power-of-alchemy':{n:'Reacción Química',g:HDB,d:'Cuando su aliado cae, copia su habilidad.'},
 'costar':{n:'Unión',g:HDB,d:'Al entrar, copia los cambios de estadísticas de su aliado.',entra(m){if(!dob())return;const al=aliadoDe(m);if(!al)return'espera';
  if(ST.slice(1).some(([k])=>al.stg[k])){for(const[k]of ST.slice(1))m.stg[k]=al.stg[k]||0;avD2(m,'¡Unión!')}}},
 'hospitality':{n:'Hospitalidad',g:HDB,d:'Al entrar, cura 1/4 de los PS de su aliado.',entra(m){if(!dob())return;const al=aliadoDe(m);if(!al)return'espera';
  if(al.hp<al.max){const c=Math.round(al.max/4);al.hp=Math.min(al.max,al.hp+c);txt.push({x:al.x,y:al.y-40,s:'+'+c,c:'#4ade80',l:1});avD2(m,'¡Hospitalidad!','#86efac')}}},
 'curious-medicine':{n:'Medicina Extraña',g:HDB,d:'Al entrar, deja a cero los cambios de estadísticas de su aliado.',entra(m){if(!dob())return;const al=aliadoDe(m);if(!al)return'espera';
  for(const[k]of ST.slice(1))al.stg[k]=0;avD2(m,'¡Medicina Extraña!','#c4b5fd')}},
 'commander':{n:'Comandar',g:HDB,d:'Con un Dondozo aliado, se mete en su boca: no se le puede atacar y Dondozo gana +2 en todas sus estadísticas.'},
 'illuminate':{...HAB['keen-eye'],n:'Iluminación',g:'Precisión y crítico',d:'No le pueden bajar la Precisión y sus ataques ignoran la Evasión del rival.'},
});
// ---- Daño: Guardia Amiga, Telepatía, Fuente Energía, Batería, Alma Acerada; Comandar (no se le puede atacar) ----
{const h0=hit;hit=function(tg,dm,t,o,e){
 if(tg&&tg.oculto&&tg!==o)return;
 if(dob()&&tg&&o&&tg!==o&&tg.side===o.side&&tg.hab==='telepathy'){txt.push({x:tg.x,y:tg.y-50,s:'¡Telepatía!',c:'#e9d5ff',l:1,sm:1});return}
 if(o&&tg&&tg!==o){
  if(tieneAl(tg,'friend-guard'))dm*=.75;
  if(tieneAl(o,'power-spot'))dm*=1.3;
  if(tieneAl(o,'battery')&&((e&&e.cat)||(o.last&&o.last.cat))==='spe')dm*=1.3;
  if(t==='steel'&&(o.hab==='steely-spirit'||tieneAl(o,'steely-spirit')))dm*=1.5}
 return h0(tg,dm,t,o,e)}}
// ---- Velo Flor ----
{const s0=stg;stg=function(x,o,aj){if(aj&&x&&x.types&&x.types.includes('leaf')&&(x.hab==='flower-veil'||tieneAl(x,'flower-veil'))&&o&&Object.values(o).some(v=>v<0)){
  const o2={};for(const k in o)if(o[k]>0)o2[k]=o[k];txt.push({x:x.x,y:x.y-50,s:'¡Velo Flor!',c:'#f9a8d4',l:1,sm:1});if(!Object.keys(o2).length)return;return s0(x,o2,aj)}
 return s0(x,o,aj)}}
// ---- Cosas de cada momento: Sanador, Simbiosis, Receptor, Comandar ----
const DBH_CFG={sanadorCada:3,sanadorProb:.3};
{const u0=upM;upM=function(m,dt){
 if(dob()&&!m.dead&&!m.lab){const al=aliadoDe(m);
  if(m.hab==='healer'&&al&&al.ail){m.sanT=(m.sanT||0)+dt;if(m.sanT>=DBH_CFG.sanadorCada){m.sanT=0;if(rnd()<DBH_CFG.sanadorProb){al.ail=null;avD2(m,'¡Sanador!','#86efac');txt.push({x:al.x,y:al.y-40,s:'¡Curado!',c:'#86efac',l:1,sm:1})}}}
  if(m.hab==='symbiosis'&&m.obj&&al&&!al.obj&&al.objGastadoK&&al.simbK!==al.objGastadoK){al.simbK=al.objGastadoK;const r=quitarObj(m);if(r){darObj(al,r.k,r.d);avD2(m,'¡Simbiosis!','#86efac')}}
  if((m.hab==='receiver'||m.hab==='power-of-alchemy')){if(al)m.recAl=al;else if(m.recAl&&m.recAl.dead){const h=m.recAl.hab;m.recAl=null;
   if(h&&HAB[h]&&!(typeof NO_CALCO!=='undefined'&&NO_CALCO.includes(h))&&h!=='receiver'&&h!=='power-of-alchemy'){m.hab=h;m.hkE=0;avD2(m,'¡Copia '+HAB[h].n+'!','#c4b5fd')}}}
  if(m.hab==='commander'){
   if(!m.oculto&&al&&especieDe(al)===977&&!al.dead&&!(al.enter>0)&&!(m.enter>0)){m.oculto=al;stg(al,{atk:2,def:2,spa:2,spd:2,spe:2});avD2(m,'¡Comandar!','#fde047');burst(m.x,m.y-20,'#fde047',20,200,true);m.plan=null}
   if(m.oculto&&(m.oculto.dead||!mons.includes(m.oculto))){m.oculto=null;avD2(m,'¡Sale de la boca!','#fde047')}
   if(m.oculto){m.x=m.oculto.x;m.y=m.oculto.y-1;if(m.ctrl==='jugador'&&typeof JUG!=='undefined'){m.ctrl='ia';m.oculto.ctrl='jugador';m.oculto.plan=null}return}}}
 return u0(m,dt)}}
// Comandar: Tatsugiri escondido no se dibuja, no recibe daño (y rivalesDe, en dobles.js, no lo cuenta como objetivo)
{const d0=drawM;drawM=function(m){if(m.oculto)return;return d0(m)}}
