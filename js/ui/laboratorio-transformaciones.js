// TRANSFORMACIONES en el laboratorio: una fila de botones para ver la megaevolución, el Dinamax, el Gigamax, la Tera, el Poder Z y los
// cambios de forma del "Atacante". Va DESPUÉS de js/ui/laboratorio.js y de js/transformaciones/. Cada botón empieza con los Pokémon recién
// puestos y, al acabar la escena, el Pokémon se queda transformado para probar ataques con él. "Quitar" lo deja como estaba.
(()=>{
const lq=$('#lq');if(!lq)return;
lq.insertAdjacentHTML('beforebegin','<style>#ltt{padding:7px;border-radius:8px;border:2px solid var(--bd);background:var(--card);color:var(--fg);font-size:13px}</style><div class="lr" id="ltr"></div>');
let tipo='water';   // el tipo elegido en la lista: vale para la Tera y para el Poder Z
// Cambios de forma que tienen escena: nº de Pokédex -> [forma, tema de TEMAS, texto del botón]
const FORMAS={658:['greninja-ash','ash','💧 Greninja Ash'],718:['zygarde-complete','completo','🟢 Forma Completa'],746:['wishiwashi-school','banco','🐟 Banco'],964:['palafin-hero','heroe','🦸 Forma Heroica'],10155:['necrozma-ultra','ultra','☀️ Ultra'],10156:['necrozma-ultra','ultra','☀️ Ultra']};
const boton=(k,t)=>`<button data-tr="${k}">${t}</button>`;
function pinta(){const m=lab&&mons[labSide];if(!m||m.dead){$('#ltr').innerHTML='';return}
 const id=especieDe(m),F=FORMAS[idPoke(m)]||FORMAS[id],B=[];
 for(const[k,S]of Object.entries(MEGA))if(S[0]===id){const f=S[1];B.push(boton('mega:'+k,'💎 Mega'+(/-x$/.test(f)?' X':/-y$/.test(f)?' Y':/-z$/.test(f)?' Z':'')))}
 if(id===384)B.push(boton('mega:','💎 Mega'));
 for(const[k,P]of Object.entries(PRIMAL))if(P[0]===id)B.push(boton('primal:'+k,'🌋 Primigenio'));
 if(F)B.push(boton('forma',F[2]));
 if(esEternatus(m))B.push(boton('dmx','🌌 Eternamax'));else if(!NO_DMX.includes(id)){B.push(boton('dmx','🔴 Dinamax'));if(gmaxDe(m))B.push(boton('gmax','🟣 Gigamax'))}
 if(typeof ZX!=='undefined')for(const[k,X]of Object.entries(ZX))if(X.es(m))B.push(boton('zx:'+k,'💠 '+X.zn));   // su movimiento Z exclusivo, si tiene
 $('#ltr').innerHTML='<b>✨ Transformar</b>'+B.join('')+boton('tera','💠 Tera')+boton('z','⚡ Poder Z')+`<select id="ltt" title="Tipo de la Tera y del Poder Z">${TERA_TIPOS.map(t=>`<option value="${t}"${t===tipo?' selected':''}>${NT[t]}</option>`).join('')}</select>`+boton('quitar','↩ Quitar')}
// Los Pokémon del laboratorio no pueden transformarse solos: se les quita la marca un momento y se usan las funciones de verdad
async function transforma(k){if(!lab||MEGA_ANIM)return;await labStart();const m=mons[labSide];if(!m)return;pinta();if(k==='quitar')return;
 const[t,x]=k.split(':'),L=m.lab,mv=m.mv,F=t==='forma'&&(FORMAS[idPoke(m)]||FORMAS[especieDe(m)]);m.lab=0;over=false;syncMega();syncTera();syncDmx();syncZ();megaUsada[m.side]=teraUsada[m.side]=dmxUsado[m.side]=zUsado[m.side]=0;m.megaYa=0;let ok=false;
 try{if(t==='mega'){m.obj=x||null;if(!x)m.mv=[{key:'dragon-ascent'}];const f=megaDe(m);if(f){await Promise.all([cargaForma(f),cargaForma(idPoke(m))]);ok=megaEvoluciona(m)}}
  else if(t==='primal'){m.obj=x;await Promise.all([cargaForma(PRIMAL[x][1]),cargaForma(idPoke(m))]);ok=regresion(m)}
  else if(F){await Promise.all([cargaForma(F[0]),cargaForma(idPoke(m))]);if(F[1]==='ultra'){m.obj='ultranecrozium-z';ok=ultraestallido(m)}else{cinematica(m,F[0],F[1]);ok=!!MEGA_ANIM}}
  else if(t==='tera'){m.u.tera=tipo;ok=teracristaliza(m)}
  else if(t==='zx'){const X=ZX[x];m.obj=x;m.tg=labObj();m.mv=[{n:X.base,key:X.base,t:X.t,cat:X.cat,p:90,acc:100,c:1,r:999,tk:0}];m.mc=[0];m.freeze=0;const z=movZX(m.mv[0],X);ok=usarZ(m);if(ok)MEGA_ANIM.alFinal=()=>labLanza(m,labObj(),z)}
  else if(t==='z'){if(ZT[tipo]){m.obj=ZT[tipo][0];m.tg=labObj();m.mv=[{n:'Ataque Z',key:'z',t:tipo,cat:'spe',p:90,acc:100,c:1,r:999,tk:0}];m.mc=[0];m.freeze=0;const z=movZ(m.mv[0],tipo);ok=usarZ(m);if(ok)MEGA_ANIM.alFinal=()=>labLanza(m,labObj(),z)}}   // al acabar lanza el movimiento Z de ese tipo
  else{m.u.gmax=t==='gmax';const g=t==='gmax'&&gmaxDe(m),f=g?g.f:esEternatus(m)?'eternatus-eternamax':null;if(f)await Promise.all([cargaForma(f),cargaForma(idPoke(m))]);ok=dinamaxiza(m)}
 }finally{m.lab=L;over=true;if(t==='z'||t==='zx'||!m.mv.length||m.mv[0]&&m.mv[0].key==='dragon-ascent')m.mv=mv}
 $('#lst').textContent=!ok?(t==='z'?'No hay cristal Z de ese tipo.':'Este Pokémon no puede hacer esa transformación.'):t==='z'?'Al acabar la escena lanza el movimiento Z del tipo elegido.':t==='zx'?'Al acabar la escena lanza su movimiento Z exclusivo.':'Al acabar la escena, el Pokémon se queda transformado. Con «↩ Quitar» vuelve a como estaba.'}
$('#ltr').onclick=e=>{const b=e.target.closest('button[data-tr]');if(b)transforma(b.dataset.tr)};
$('#ltr').onchange=e=>{if(e.target.id==='ltt')tipo=e.target.value};
{const s0=labStart;labStart=async function(){await s0();pinta()}}
$('#labb').onclick=()=>labStart();for(const i of['#la','#lb'])$(i).onchange=()=>labStart();
{const p0=labPinta;labPinta=function(){p0();pinta()}}
{const f0=labFire;labFire=function(){if(MEGA_ANIM)return;return f0()}}   // el ataque automático espera a que acabe la escena
})();
