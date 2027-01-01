// TRANSFORMACIONES en el laboratorio: la megaevolución, el Dinamax, el Gigamax, la Tera, el Poder Z y los cambios de forma del que ataca.
// Va DESPUÉS de js/ui/laboratorio.js y de js/transformaciones/. Cada una empieza con los Pokémon recién puestos y, al acabar la escena, el Pokémon
// se queda transformado para probar ataques con él. Los botones los pone js/ui/laboratorio-pantalla.js:
//  · LabTransf.lista() = las que puede hacer el que ataca: [{k, n: su nombre, d: con qué, obj: el objeto de la PokéAPI con el que se dibuja, o t: el tipo, o ic: un icono}]
//  · LabTransf.haz(k) la hace ('quitar' = como estaba) · LabTransf.puesta = la que lleva ('' si ninguna) · LabTransf.tipo = el de la Tera y el Poder Z
const LabTransf=(()=>{
let tipo='water',puesta='';
// Cambios de forma que tienen escena: nº de Pokédex -> [forma, tema de TEMAS, nombre]
const FORMAS={658:['greninja-ash','ash','Greninja Ash'],718:['zygarde-complete','completo','Forma Completa'],746:['wishiwashi-school','banco','Forma Banco'],964:['palafin-hero','heroe','Forma Heroica'],10155:['necrozma-ultra','ultra','Ultra-Necrozma'],10156:['necrozma-ultra','ultra','Ultra-Necrozma']};
const suForma=m=>FORMAS[idPoke(m)]||FORMAS[especieDe(m)];
function lista(){const m=lab&&mons[labSide];if(!m||m.dead)return[];const id=especieDe(m),F=suForma(m),B=[];
 for(const[k,S]of Object.entries(MEGA))if(S[0]===id){const r=/-([xyz])$/.exec(S[1]);B.push({k:'mega:'+k,n:'Mega'+(r?' '+r[1].toUpperCase():'evolución'),d:S[2],obj:k})}
 if(id===384)B.push({k:'mega:',n:'Megaevolución',d:'Ascenso Draco',obj:'meteorite'});
 for(const[k,P]of Object.entries(PRIMAL))if(P[0]===id)B.push({k:'primal:'+k,n:'Primigenio',d:P[2],obj:k});
 if(F)B.push({k:'forma',n:F[2],ic:'transformar'});
 if(esEternatus(m))B.push({k:'dmx',n:'Eternamax',ic:'maxi'});else if(!NO_DMX.includes(id)){B.push({k:'dmx',n:'Dinamax',ic:'maxi'});const g=gmaxDe(m);if(g)B.push({k:'gmax',n:'Gigamax',d:g.n,obj:'max-mushrooms'})}
 if(typeof ZX!=='undefined')for(const[k,X]of Object.entries(ZX))if(X.es(m))B.push({k:'zx:'+k,n:'Su Poder Z',d:X.zn,obj:k+'--bag'});   // su movimiento Z exclusivo, si tiene
 B.push({k:'tera',n:'Teracristal',d:NT[tipo],t:tipo});if(ZT[tipo])B.push({k:'z',n:'Poder Z',d:ZT[tipo][3],obj:ZT[tipo][0]+'--bag'});
 return B}
// Los Pokémon del laboratorio no pueden transformarse solos: se les quita la marca un momento y se usan las funciones de verdad
async function haz(k){if(!lab)return false;if(MEGA_ANIM){labDice('Espera a que acabe la escena');return false}if(!await labStart())return false;const m=mons[labSide];if(!m||k==='quitar'){labPinta();return true}labDice('Cargando…','a');
 const[t,x]=k.split(':'),L=m.lab,mv=m.mv,F=t==='forma'&&suForma(m);m.lab=0;over=false;syncMega();syncTera();syncDmx();syncZ();megaUsada[m.side]=teraUsada[m.side]=dmxUsado[m.side]=zUsado[m.side]=0;m.megaYa=0;let ok=false;
 try{if(t==='mega'){m.obj=x||null;if(!x)m.mv=[{key:'dragon-ascent'}];const f=megaDe(m);if(f){await Promise.all([cargaForma(f),cargaForma(idPoke(m))]);ok=megaEvoluciona(m)}}
  else if(t==='primal'){m.obj=x;await Promise.all([cargaForma(PRIMAL[x][1]),cargaForma(idPoke(m))]);ok=regresion(m)}
  else if(F){await Promise.all([cargaForma(F[0]),cargaForma(idPoke(m))]);if(F[1]==='ultra'){m.obj='ultranecrozium-z';ok=ultraestallido(m)}else{cinematica(m,F[0],F[1]);ok=!!MEGA_ANIM}}
  else if(t==='tera'){m.u.tera=tipo;ok=teracristaliza(m)}
  else if(t==='zx'){const X=ZX[x];m.obj=x;m.tg=labObj();m.mv=[{n:X.base,key:X.base,t:X.t,cat:X.cat,p:90,acc:100,c:1,r:999,tk:0}];m.mc=[0];m.freeze=0;const z=movZX(m.mv[0],X);ok=usarZ(m);if(ok)MEGA_ANIM.alFinal=()=>labLanza(m,labObj(),z)}
  else if(t==='z'){if(ZT[tipo]){m.obj=ZT[tipo][0];m.tg=labObj();m.mv=[{n:'Ataque Z',key:'z',t:tipo,cat:'spe',p:90,acc:100,c:1,r:999,tk:0}];m.mc=[0];m.freeze=0;const z=movZ(m.mv[0],tipo);ok=usarZ(m);if(ok)MEGA_ANIM.alFinal=()=>labLanza(m,labObj(),z)}}   // al acabar lanza el movimiento Z de ese tipo
  else{m.u.gmax=t==='gmax';const g=t==='gmax'&&gmaxDe(m),f=g?g.f:esEternatus(m)?'eternatus-eternamax':null;if(f)await Promise.all([cargaForma(f),cargaForma(idPoke(m))]);ok=dinamaxiza(m)}
 }catch(e){ok=false}finally{m.lab=L;over=true;if(t==='z'||t==='zx'||!m.mv.length||m.mv[0]&&m.mv[0].key==='dragon-ascent')m.mv=mv}
 // El Poder Z no deja al Pokémon cambiado: lanza su movimiento y ya está
 if(ok&&t!=='z'&&t!=='zx')puesta=k;if(ok)labDice('');else labDice('No se ha podido transformar','r');labPinta();return ok}
{const s0=labStart;labStart=async function(){puesta='';return s0.apply(this,arguments)}}
{const f0=labFire;labFire=function(){if(MEGA_ANIM)return;return f0()}}   // el ataque automático espera a que acabe la escena
return{lista,haz,get puesta(){return puesta},get tipo(){return tipo},set tipo(t){if(TERA_TIPOS.includes(t)){tipo=t;labPinta()}}};
})();
